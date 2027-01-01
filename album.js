"use strict";
const by=id=>document.getElementById(id);
const write=by("write"),detail=by("detail"),form=document.querySelector("form");
const attachments=memories.attach(write.querySelector(".attachments"));
const online=["tramyeuthuong2027.vercel.app","127.0.0.1","localhost"].includes(location.hostname)&&!!crypto.subtle;
const dateFormat=new Intl.DateTimeFormat("vi-VN",{dateStyle:"long",timeZone:"Asia/Ho_Chi_Minh"});
const date=n=>dateFormat.format(n);
const day=n=>new Date(n+7*3600000).toISOString().slice(0,10);
const locked=item=>item.unlock>Date.now();
const storageError="Không lưu được trong trình duyệt. Kiểm tra dung lượng và quyền lưu dữ liệu.";
let items=[],letters=false,selected,guest=false;
function showGrid(){
  by("all").setAttribute("aria-pressed",String(!letters));
  by("letters").setAttribute("aria-pressed",String(letters));
  const grid=by("grid");
  grid.replaceChildren();
  for(const item of items){
    if(letters&&!item.unlock)continue;
    const button=document.createElement("button");
    button.className="item";
    const title=document.createElement("strong"),caption=document.createElement("small");
    const closed=locked(item);
    const image=!closed&&(item.photo||item.card);
    const cover=document.createElement(image?"img":"span");
    if(image){cover.alt="";cover.loading="lazy";cover.src=image;}
    else{cover.className="cover";cover.textContent=closed?"✦  Thư chưa mở  ✦":item.voice?"Lời nhắn thoại":"Thư đầu xuân";}
    title.textContent=item.title;
    caption.textContent=closed?"Mở từ "+date(item.unlock):date(item.created)+(item.voice?" · Có ghi âm":"");
    button.append(cover,title,caption);
    button.onclick=()=>openItem(item);
    grid.append(button);
  }
  by("empty").hidden=!!grid.childElementCount;
}
async function refresh(){
  try{items=(await memories.all()).sort((a,b)=>b.created-a.created);showGrid();}
  catch{by("status").textContent=storageError;}
}
by("all").onclick=()=>{letters=false;showGrid();};
by("letters").onclick=()=>{letters=true;showGrid();};
function compose(future){
  form.reset();attachments.reset();
  by("write-title").textContent=future?"Thư gửi tương lai":"Thêm kỷ niệm";
  by("subject").placeholder=future?"Gửi mình, mùa xuân sau…":"Bữa cơm tất niên";
  by("date-field").hidden=by("unlock").disabled=by("local-note").hidden=!future;
  const next=day(Date.now()+86400000);
  by("unlock").min=next;
  by("unlock").max=day(Date.now()+3650*86400000);
  by("unlock").value=next<"2028-01-26"?"2028-01-26":next;
  by("write-error").textContent="";
  write.showModal();write.scrollTop=0;
}
by("new-letter").onclick=()=>compose(true);
by("new-memory").onclick=()=>compose(false);
by("write-close").onclick=()=>write.close();
write.onclose=()=>{form.reset();attachments.reset();};
form.onsubmit=async e=>{
  e.preventDefault();
  const media=attachments.read();
  if(!media)return;
  const future=!by("unlock").disabled;
  const text=by("body-text").value.trim();
  if(!text&&(future||!media.voice&&!media.photo)){
    by("write-error").textContent=future?"Bạn viết vài dòng cho mình nhé.":"Thêm lời nhắn, ảnh hoặc âm thanh nhé.";
    return;
  }
  const unlock=future?Date.parse(by("unlock").value+"T00:00:00+07:00"):0;
  if(future&&!(unlock>Date.now())){by("write-error").textContent="Chọn một ngày trong tương lai.";return;}
  const title=by("subject").value.trim()||(future?"Gửi mình, mùa xuân sau":"Kỷ niệm đầu xuân");
  by("store").disabled=true;
  try{
    await memories.save({...media,title,text,unlock});
    write.close();letters=false;await refresh();
    by("status").textContent=future?"Hẹn bạn vào "+date(unlock)+".":"Đã lưu trên máy này.";
  }catch{by("write-error").textContent=storageError;}
  finally{by("store").disabled=false;}
};
function download(url,name){
  const a=document.createElement("a");a.href=url;a.download=name;a.click();
}
by("backup").onclick=()=>{
  const data=JSON.stringify({album:1,item:memories.validate(selected)});
  const url=URL.createObjectURL(new Blob([data],{type:"application/json"}));
  download(url,"Tram-Tet-2027.json");
  setTimeout(()=>URL.revokeObjectURL(url),5000);
};
by("import").onclick=()=>by("restore").click();
by("restore").onchange=async e=>{
  const file=e.target.files[0];e.target.value="";
  if(!file)return;
  try{
    if(file.size>5600000)throw Error();
    const data=JSON.parse(await file.text());
    if(data.album!==1)throw Error();
    const item=memories.validate(data.item);
    await memories.save(item);
    letters=false;await refresh();by("status").textContent="Đã nhập bản sao.";
  }catch{by("status").textContent="Không nhập được. Hãy chọn tệp JSON đã tải từ Album Tết và kiểm tra dung lượng.";}
};
function openItem(item,shared=false,waiting=false){
  selected=item;guest=shared;
  const sealed=waiting||locked(item);
  by("detail-title").textContent=item.title||"Thư gửi tương lai";
  by("stamp").textContent=item.created?"Ngày lưu · "+date(item.created):"Thư hẹn ngày";
  by("locked").hidden=!sealed;
  by("locked").textContent=sealed?"Mở từ 00 giờ ngày "+date(item.unlock)+" (giờ Việt Nam).":"";
  by("letter-copy").textContent=sealed?"":item.text;
  memories.display(by("media"),sealed?{}:item);
  by("backup").hidden=waiting;
  by("erase").hidden=shared;
  by("keep").hidden=!shared||sealed;
  by("online").hidden=!online||shared;
  by("detail-note").textContent=sealed&&!shared?"Bản sao JSON có thể đọc được trước ngày hẹn. Hãy cất riêng.":"";
  links();
  if(!detail.open)detail.showModal();
  detail.scrollTop=0;
}
by("detail-close").onclick=()=>detail.close();
document.addEventListener("visibilitychange",()=>{
  if(document.hidden)return;
  showGrid();
  if(detail.open&&!guest&&selected&&by("locked").hidden===false&&!locked(selected))openItem(selected);
});
detail.onclose=()=>{
  by("media").replaceChildren();by("letter-copy").textContent="";
  if(location.hash)history.replaceState(null,"",location.pathname);
};
by("keep").onclick=async()=>{
  try{
    await memories.save(selected);await refresh();
    by("keep").hidden=true;by("detail-note").textContent="Đã lưu vào album trên máy.";
  }catch{by("detail-note").textContent=storageError;}
};
by("erase").onclick=async()=>{
  if(selected.remote){by("detail-note").textContent="Gỡ liên kết trước khi xóa để không mất quyền quản lý.";return;}
  if(!confirm("Xóa kỷ niệm này khỏi trình duyệt?"))return;
  try{await memories.remove(selected.id);detail.close();await refresh();}
  catch{by("detail-note").textContent=storageError;}
};
async function request(fields){
  const response=await fetch("/api/memory",{method:"POST",credentials:"omit",cache:"no-store",
    headers:{"Content-Type":"application/json"},body:JSON.stringify(fields),signal:AbortSignal.timeout(30000)});
  if(response.status===404&&fields.action==="delete")return {};
  if(!response.ok)throw Error(({404:"Liên kết không còn hiệu lực.",429:"Bạn thử lại sau một phút nhé.",507:"Kho chia sẻ đã đầy."})[response.status]||"Không kết nối được kho chia sẻ.");
  return response.json();
}
function encode(bytes){
  let raw="";
  for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(raw);
}
const decode=value=>Uint8Array.from(atob(value),c=>c.charCodeAt(0));
async function share(item){
  const raw=new TextEncoder().encode(JSON.stringify(memories.validate(item)));
  if(raw.length>2024900)throw Error("Tệp quá lớn để chia sẻ. Hãy tải bản sao hoặc dùng ảnh và đoạn ghi âm ngắn hơn.");
  const key=await crypto.subtle.generateKey({name:"AES-GCM",length:256},true,["encrypt"]);
  const bytes=new Uint8Array(await crypto.subtle.exportKey("raw",key));
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const encrypted=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,raw);
  const payload=new Uint8Array(12+encrypted.byteLength);
  payload.set(iv);payload.set(new Uint8Array(encrypted),12);
  const {id,owner}=await request({action:"save",consent:true,unlock:item.unlock,cipher:encode(payload)});
  item.remote={id,owner,key:encode(bytes)};
  try{await memories.update(item);}
  catch{
    await request({action:"delete",id,owner});delete item.remote;throw Error(storageError);
  }
}
async function receive(fragment){
  const [id,keyText]=fragment.split(".");
  const result=await request({action:"open",id});
  if(!result.cipher){openItem({unlock:result.unlock},true,true);return;}
  const bytes=decode(result.cipher);
  const key=await crypto.subtle.importKey("raw",decode(keyText),"AES-GCM",false,["decrypt"]);
  const raw=await crypto.subtle.decrypt({name:"AES-GCM",iv:bytes.slice(0,12)},key,bytes.slice(12));
  const item=memories.validate(JSON.parse(new TextDecoder().decode(raw)));
  openItem(item,true);
}
function links(){
  const remote=!guest&&selected.remote;
  by("links").hidden=!remote;
  by("make-link").hidden=!!remote;
  by("share-url").value="";
  if(!remote)return;
  const url=new URL("album.html",location.href);
  url.hash="mo="+remote.id+"."+remote.key;
  by("share-url").value=url.href;
  const qr=qrcode(0,"M");qr.addData(url.href);qr.make();
  const count=qr.getModuleCount(),size=(count+8)*12;
  const canvas=by("code"),ctx=canvas.getContext("2d");
  canvas.width=canvas.height=size;ctx.fillStyle="#fff";ctx.fillRect(0,0,size,size);
  ctx.fillStyle="#491427";
  for(let i=0;i<count;i++)for(let j=0;j<count;j++)if(qr.isDark(i,j))ctx.fillRect((j+4)*12,(i+4)*12,12,12);
}
async function changeLink(create){
  if(guest||!selected)return;
  if(!confirm(create?"Tải bản mã hóa lên máy chủ? Ai có liên kết hoặc mã QR đều xem được khi đến ngày mở.":"Gỡ bản chia sẻ? Bản đã lưu trên thiết bị khác vẫn còn."))return;
  const item=selected,button=create?by("make-link"):by("revoke");
  button.disabled=by("erase").disabled=by("detail-close").disabled=true;
  by("detail-note").textContent=create?"Đang tạo liên kết…":"Đang gỡ…";
  try{
    if(create)await share(item);
    else{
      const {id,owner}=item.remote;
      await request({action:"delete",id,owner});
      delete item.remote;await memories.update(item);
    }
    links();
    by("detail-note").textContent=create?"Cất liên kết riêng. Giữ dữ liệu trình duyệt này để có thể gỡ liên kết sau.":"Đã gỡ liên kết.";
    if(create)by("links").scrollIntoView({block:"nearest"});
  }catch(error){by("detail-note").textContent=error.message;}
  finally{button.disabled=by("erase").disabled=by("detail-close").disabled=false;}
}
detail.oncancel=e=>{if(by("detail-close").disabled)e.preventDefault();};
by("make-link").onclick=()=>changeLink(true);
by("revoke").onclick=()=>changeLink(false);
by("qr-download").onclick=()=>download(by("code").toDataURL(),"QR-ky-niem.png");
by("copy-url").onclick=async()=>{
  try{await navigator.clipboard.writeText(by("share-url").value);by("detail-note").textContent="Đã chép liên kết.";}
  catch{by("share-url").select();by("detail-note").textContent="Sao chép phần đã chọn nhé.";}
};
async function start(){
  await refresh();
  if(location.hash.startsWith("#xem=")){
    const item=items.find(row=>row.id===location.hash.slice(5));
    if(item)openItem(item);
  }else if(location.hash.startsWith("#mo=")){
    by("status").textContent="Đang mở kỷ niệm…";
    try{await receive(location.hash.slice(4));by("status").textContent="";}
    catch{by("status").textContent="Không mở được kỷ niệm. Kiểm tra kết nối hoặc xin lại liên kết đầy đủ.";}
  }
}
window.addEventListener("pageshow",event=>{if(event.persisted)refresh();});
window.addEventListener("hashchange",start);
start();
