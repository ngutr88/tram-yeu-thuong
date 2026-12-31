"use strict";
const {get, put, BlobPreconditionFailedError} = require("@vercel/blob");
const {createHmac, timingSafeEqual, randomUUID} = require("node:crypto");
const {setTimeout: delay} = require("node:timers/promises");

const path = "tet-2027/receipts.json";
const secret = process.env.TET_ADMIN_SECRET?.trim();
const cookie = "__Host-tet-admin";
const lifetime = 8 * 3600;
const idFormat = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const limits = new Map();
function allowed(req, action) {
  const now = Date.now();
  const key = action + ":" + (req.headers["x-real-ip"] || req.socket.remoteAddress);
  if (limits.size > 3000) limits.clear();
  let bucket = limits.get(key);
  if (!bucket || bucket.until < now) {
    bucket = {count:0, until:now + 60000};
    limits.set(key, bucket);
  }
  return ++bucket.count <= (action === "login" ? 8 : 90);
}
function sign(input) {
  return createHmac("sha256",secret).update(input).digest("base64url");
}
function equal(a,b) {
  return timingSafeEqual(Buffer.from(sign("compare:"+a)), Buffer.from(sign("compare:"+b)));
}
function authorized(req) {
  const value = (req.headers.cookie || "").split(/;\s*/).find(v=>v.startsWith(cookie+"="));
  if (!value) return false;
  const [expiry,nonce,mac] = value.slice(cookie.length+1).split(".");
  return Number(expiry) > Date.now() && equal(mac,sign("session:"+expiry+"."+nonce));
}
function setSession(res,login) {
  const payload = (Date.now()+lifetime*1000)+"."+randomUUID();
  const value = login ? payload+"."+sign("session:"+payload) : "";
  res.setHeader("Set-Cookie",cookie+"="+value+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+(login?lifetime:0));
}
async function read() {
  // Compressed responses can have a weak ETag that Blob rejects for ifMatch.
  const file = await get(path,{access:"private",useCache:false,headers:{"Accept-Encoding":"identity"}});
  if (!file) return {rows:[],etag:null};
  if (!file.blob.etag) throw Error("Missing version");
  const rows = await new Response(file.stream).json();
  if (!Array.isArray(rows)) throw Error("Invalid data");
  return {rows,etag:file.blob.etag};
}
// Keep simultaneous opens and late events from overwriting each other.
async function update(change) {
  for (let i=0;i<6;i++) {
    const {rows,etag} = await read();
    if (!change(rows)) return;
    try {
      await put(path,JSON.stringify(rows),{
        access:"private",contentType:"application/json",addRandomSuffix:false,
        ...(etag ? {ifMatch:etag} : {allowOverwrite:false})
      });
      return;
    } catch (error) {
      if (etag && !(error instanceof BlobPreconditionFailedError)) throw error;
      await delay(60*(i+1)+Math.random()*180);
    }
  }
  throw Error("Busy");
}
function valid(b) {
  return b.consent===true && typeof b.id==="string" && idFormat.test(b.id) &&
    typeof b.name==="string" && b.name.trim() && b.name.length<=36 && !/[\x00-\x1f]/.test(b.name) &&
    typeof b.text==="string" && b.text.trim() && b.text.length<=700 &&
    (b.age===null || (Number.isInteger(b.age) && b.age>=1 && b.age<=120)) &&
    Number.isInteger(b.flags) && b.flags>=0 && b.flags<=7;
}
module.exports = async (req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  res.setHeader("X-Content-Type-Options","nosniff");
  const send = (status,data={})=>res.status(status).json(data);
  if (!secret || secret.length<24 || !process.env.BLOB_READ_WRITE_TOKEN) return send(503);
  if (req.method!=="POST") return send(405);
  if (req.headers.origin!=="https://"+req.headers.host ||
      !/^application\/json\b/i.test(req.headers["content-type"]||"")) return send(403);
  if (+req.headers["content-length"]>5000) return send(413);
  const b = req.body;
  if (!b || typeof b!=="object") return send(400);
  try {
    if (b.action==="login") {
      if (!allowed(req,"login")) return send(429);
      if (typeof b.password!=="string" || !equal(b.password,secret)) return send(401);
      setSession(res,true);
      return send(200);
    }
    if (b.action==="logout") {
      setSession(res,false);
      return send(200);
    }
    if (b.action==="record") {
      if (!valid(b)) return send(400);
      const reply=b.reply;
      if (reply!==undefined && (b.age===null || typeof reply!=="string" || !reply.trim() ||
          reply.length>240 || /[\x00-\x08\x0b-\x1f]/.test(reply))) return send(400);
      let conflict=false;
      if (!allowed(req,"record")) return send(429);
      await update(rows=>{
        let row=rows.find(r=>r.id===b.id);
        if (reply && row?.reply && row.reply!==reply) {conflict=true;return false;}
        if (row) {
          if ((row.flags|b.flags)===row.flags && (!reply || row.reply)) return false;
          row.flags|=b.flags;
        } else {
          row={id:b.id,name:b.name.trim(),age:b.age,text:b.text,flags:b.flags,at:Date.now()};
          rows.unshift(row);
        }
        if(reply && !row.reply){row.reply=reply;row.replyAt=Date.now();}
        return true;
      });
      return conflict ? send(409) : send(200,{saved:!!reply});
    }
    if (!authorized(req)) return send(401);
    if (b.action==="list") return send(200,{rows:(await read()).rows});
    if (b.action==="remove" && idFormat.test(b.id)) {
      await update(rows=>{
        const index=rows.findIndex(r=>r.id===b.id);
        if (index<0) return false;
        rows.splice(index,1);
        return true;
      });
      return send(200);
    }
    return send(400);
  } catch {
    return send(503);
  }
};
