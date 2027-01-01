"use strict";
const {get,put,list,del}=require("@vercel/blob");
const {randomUUID,createHash}=require("node:crypto");
const prefix="tet-2027/memories/";
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const digest=value=>createHash("sha256").update(value).digest("hex");
const rates=new Map();
function allow(ip,write){
  const key=(write?"w":"r")+ip,now=Date.now();
  if(rates.size>4000)rates.clear();
  if(!rates.has(key)||rates.get(key).end<=now)rates.set(key,{end:now+60000,n:0});
  return ++rates.get(key).n<=(write?5:80);
}
module.exports=async(req,res)=>{
  res.setHeader("Cache-Control","private, no-store");
  res.setHeader("X-Content-Type-Options","nosniff");
  const send=(code,data={})=>res.status(code).json(data);
  if(req.method!=="POST")return send(405);
  if(req.headers.origin!=="https://"+req.headers.host ||
     !/^application\/json\b/i.test(req.headers["content-type"]||""))return send(403);
  if(+req.headers["content-length"]>2800000)return send(413);
  if(!process.env.BLOB_READ_WRITE_TOKEN)return send(503);
  const {action,consent,unlock,cipher,id,owner}=req.body||{};
  if(!allow(req.headers["x-real-ip"]||req.socket.remoteAddress,action==="save"))return send(429);
  try{
    if(action==="save"){
      if(consent!==true || !Number.isSafeInteger(unlock) || unlock<0 || unlock>Date.now()+3660*86400000 ||
         typeof cipher!=="string" || cipher.length<64 || cipher.length>2700000 ||
         !/^[a-zA-Z0-9+/]+={0,2}$/.test(cipher))return send(400);
      const space=await list({prefix,limit:200});
      if(space.blobs.length>=200)return send(507);
      const key=randomUUID(),token=randomUUID();
      await put(prefix+key+".json",JSON.stringify({unlock,cipher,proof:digest(token)}),{
        access:"private",addRandomSuffix:false,allowOverwrite:false,contentType:"application/json"
      });
      return send(200,{id:key,owner:token});
    }
    if(!["open","delete"].includes(action)||typeof id!=="string"||!uuid.test(id))return send(400);
    const path=prefix+id+".json";
    const file=await get(path,{access:"private",useCache:false});
    if(!file)return send(404);
    const item=await new Response(file.stream).json();
    if(action==="delete"){
      if(typeof owner!=="string"||!uuid.test(owner)||digest(owner)!==item.proof)return send(403);
      await del(path);
      return send(200);
    }
    if(Date.now()<item.unlock)return send(200,{unlock:item.unlock});
    return send(200,{cipher:item.cipher,unlock:item.unlock});
  }catch{return send(503);}
};
