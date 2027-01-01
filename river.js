"use strict";

function setupRiver(lotus){
  if(!["tramyeuthuong2027.vercel.app","localhost","127.0.0.1"].includes(location.hostname) ||
     !window.crypto?.randomUUID)return;
  const el=id=>document.getElementById(id);
  const dialog=el("river"),deck=el("lotuses"),reader=el("river-reading"),heart=el("heart");
  const status=el("river-status"),text=el("public-text"),consent=el("consent"),send=el("publish");
  let rows=[],start=0,active,version=0,submitId,sending=false;
  const sent=new Set();
  // A random token per wish. No receipt ID, name or age is used on the river.
  const tokens=new Map();
  function token(id){
    if(!tokens.has(id)){
      let value=crypto.randomUUID();
      try{
        const key="tet-heart-"+id;
        value=localStorage.getItem(key)||value;
        localStorage.setItem(key,value);
      }catch{}
      tokens.set(id,value);
    }
    return tokens.get(id);
  }
  async function request(action,data={}){
    const response=await fetch("/api/receipts",{
      method:"POST",headers:{"Content-Type":"application/json"},cache:"no-store",
      credentials:"omit",body:JSON.stringify({action,...data}),signal:AbortSignal.timeout(14000)
    });
    if(!response.ok)throw Error(response.status===429?"Đã đạt giới hạn. Bạn thử lại sau nhé.":
      response.status===404?"Lời ước này đã được gỡ.":"Chưa kết nối được. Bạn thử lại nhé.");
    return response.json();
  }
  function select(row,button){
    active=row;
    for(const node of deck.children)node.setAttribute("aria-pressed",String(node===button));
    reader.hidden=false;
    el("river-hint").hidden=true;
    reader.querySelector("blockquote").textContent=row.text;
    const liked=sent.has(row.id);
    heart.disabled=liked;
    heart.setAttribute("aria-pressed",String(liked));
    heart.textContent=(liked?"♥ Đã gửi":"♡ Gửi tim")+" · "+row.hearts;
    status.textContent="";
  }
  heart.onclick=async()=>{
    const row=active,current=version;
    if(!row || sent.has(row.id))return;
    heart.disabled=true;
    try{
      const result=await request("heart",{id:row.id,viewer:token(row.id)});
      sent.add(row.id);
      row.hearts=result.hearts;
      if(current===version && row===active)select(row,deck.querySelector('[aria-pressed="true"]'));
    }catch(error){
      if(current===version && active===row){
        heart.disabled=false;status.textContent=error.message;
      }
    }
  };
  function spread(){
    active=null;
    deck.replaceChildren();
    reader.hidden=true;
    el("river-hint").hidden=false;
    el("river-hint").textContent=rows.length?"Chạm một hoa đăng để đọc lời ước.":"Chưa có lời ước được duyệt. Bạn có thể gửi lời đầu tiên.";
    el("river-next").hidden=rows.length<=5;
    if(!rows.length)deck.append(lotus.cloneNode(true));
    rows.slice(start,start+5).forEach((row,i)=>{
      const button=document.createElement("button");
      button.setAttribute("aria-label","Đọc lời ước số "+(start+i+1));
      button.setAttribute("aria-pressed","false");
      button.append(lotus.cloneNode(true));
      button.onclick=()=>select(row,button);
      deck.append(button);
    });
  }
  el("river-next").onclick=()=>{
    start=start+5>=rows.length?0:start+5;
    spread();status.textContent="";
  };
  function compose(writing){
    el("river-view").hidden=writing;
    el("river-write").hidden=!writing;
    el("retry-river").hidden=true;
    status.textContent="";
    text.value="";consent.checked=false;
    send.disabled=true;submitId=null;
    sending=false;text.disabled=consent.disabled=false;
    el("river-cancel").disabled=false;
    dialog.scrollTop=0;
  }
  async function load(){
    const current=++version;
    compose(false);
    start=0;rows=[];spread();
    el("river-hint").hidden=true;
    status.textContent="Đang tìm hoa đăng…";
    try{
      const result=await request("river");
      if(current!==version)return;
      rows=result.rows;
      spread();status.textContent="";
    }catch(error){
      if(current!==version)return;
      status.textContent=error.message;
      el("retry-river").hidden=false;
    }
  }
  el("river-open").hidden=false;
  el("river-open").onclick=()=>{dialog.showModal();load();};
  el("river-close").onclick=()=>dialog.close();
  dialog.onclose=()=>{version++;compose(false);active=null;};
  el("retry-river").onclick=el("river-cancel").onclick=load;
  el("compose-wish").onclick=()=>{version++;active=null;compose(true);text.focus();};
  function validate(){send.disabled=sending || !consent.checked || !text.value.trim();}
  text.oninput=()=>{submitId=null;validate();};
  consent.onchange=validate;
  send.onclick=async()=>{
    const value=text.value.trim().replace(/\s+/g," ");
    if(!value || sending || !consent.checked)return;
    const current=version;
    submitId??=crypto.randomUUID();
    sending=send.disabled=text.disabled=consent.disabled=el("river-cancel").disabled=true;
    status.textContent="Đang gửi…";
    try{
      const result=await request("publish",{id:submitId,text:value,consent:true});
      if(current!==version)return;
      if(!result.queued)throw Error("Chưa gửi được lời ước.");
      compose(false);spread();
      status.textContent="Đã gửi Nguyên duyệt. Lời ước chưa công khai.";
    }catch(error){
      if(current!==version)return;
      sending=text.disabled=consent.disabled=el("river-cancel").disabled=false;
      validate();status.textContent=error.message;
    }
  };
  window.addEventListener("pagehide",()=>dialog.close());
}
