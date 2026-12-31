"use strict";
const $=s=>document.querySelector(s);
const login=$("#login"), dashboard=$("#dashboard"), dialog=$("dialog"), statusLine=$("#status");
const format=new Intl.DateTimeFormat("vi-VN",{timeZone:"Asia/Ho_Chi_Minh",dateStyle:"short",timeStyle:"short"});
const pageSize=12;
let rows=[],filtered=[],page=0,selected,session=0;
function notice(message=""){
  statusLine.hidden=!message;
  statusLine.textContent=message;
}
function lock(){
  session++;
  rows=filtered=[];selected=null;
  dialog.close();
  $("tbody").replaceChildren();
  for(const key of ["#person","#date","blockquote","#response","#count"])$(key).textContent="";
  $("#query").value="";$("#filter").value="0";
  login.hidden=false;
  dashboard.hidden=$("#logout").hidden=true;
  login.reset();
}
async function request(action,fields={}){
  const response=await fetch("/api/receipts",{
    method:"POST",cache:"no-store",headers:{"Content-Type":"application/json"},
    body:JSON.stringify({action,...fields})
  });
  if(response.status===401){
    const expired=!dashboard.hidden;
    lock();
    notice(action==="login"?"Mật khẩu chưa đúng. Vui lòng thử lại.":expired?"Phiên đã hết hạn. Vui lòng đăng nhập lại.":"");
    return;
  }
  if(!response.ok)throw Error(response.status===429?"Hãy đợi một phút rồi thử lại.":"Chưa kết nối được kho dữ liệu. Vui lòng thử lại.");
  return response.json();
}
function fail(error){
  notice(error instanceof TypeError?"Lỗi kết nối. Vui lòng thử lại.":error.message);
}
function state(row){
  return (row.reply?"Có hồi âm · ":"")+(row.flags&2?"Đã ngắm pháo hoa":row.flags&1?"Đã mở thư":"Đã nhận")+(row.flags&4?" · Đã nhận lì xì":"");
}
function view(row){
  selected=row.id;
  $("#person").textContent=row.name;
  $("#date").textContent=format.format(row.at)+" · "+state(row);
  $("blockquote").textContent=row.text;
  $("#response").hidden=!row.reply;
  $("#response").textContent=row.reply?"Hồi âm · "+format.format(row.replyAt)+"\n"+row.reply:"";
  dialog.showModal();
}
function render(){
  const query=$("#query").value.trim().toLocaleLowerCase("vi").normalize();
  const flag=Number($("#filter").value);
  filtered=rows.filter(row=>row.name.toLocaleLowerCase("vi").normalize().includes(query) &&
    (flag===8 ? !!row.reply : flag<0 ? !(row.flags&1) : (!flag || row.flags&flag)));
  page=Math.min(page,Math.max(0,Math.ceil(filtered.length/pageSize)-1));
  const start=page*pageSize, items=filtered.slice(start,start+pageSize);
  const body=$("tbody");
  body.replaceChildren();
  for(const row of items){
    const line=body.insertRow();
    for(const value of [row.name,row.age??"—",format.format(row.at),state(row)])line.insertCell().textContent=value;
    const button=document.createElement("button");
    button.textContent="Xem thư";
    button.setAttribute("aria-label","Xem lời chúc của "+row.name);
    button.onclick=()=>view(row);
    line.insertCell().append(button);
  }
  $("#prev").disabled=page===0;
  $("#next").disabled=start+pageSize>=filtered.length;
  $("#export").disabled=!items.length;
  $("#count").textContent=filtered.length?(start+1)+"–"+(start+items.length)+" / "+filtered.length+" lượt":"0 lượt";
  $("#empty").hidden=!!items.length;
  $("#empty").textContent=rows.length?"Không có lượt nhận phù hợp.":"Chưa có lượt nhận. Danh sách sẽ hiển thị khi có người bấm “Nhận lời chúc”.";
}
async function load(){
  const current=session;
  $("#refresh").disabled=true;
  try{
    const result=await request("list");
    if(!result || current!==session)return;
    rows=result.rows;
    login.hidden=true;
    $("#logout").hidden=dashboard.hidden=false;
    notice();
    document.querySelectorAll(".metrics strong").forEach((el,i)=>{
      el.textContent=i===0?rows.length:rows.filter(r=>r.flags&(1<<(i-1))).length;
    });
    render();
  }catch(error){
    if(dashboard.hidden)lock();
    fail(error);
  }finally{$("#refresh").disabled=false;}
}
login.onsubmit=async event=>{
  event.preventDefault();
  $("#login button").disabled=true;
  try{
    const password=$("#password").value.trim();
    login.reset();notice("Đang đăng nhập…");
    if(await request("login",{password}))await load();
  }catch(error){fail(error);}
  finally{$("#login button").disabled=false;}
};
$("#logout").onclick=async()=>{
  try{
    await request("logout");lock();notice("Đã đăng xuất.");
  }catch{notice("Chưa đăng xuất được. Vui lòng kiểm tra kết nối và thử lại.");}
};
$("#query").oninput=$("#filter").onchange=()=>{page=0;render();};
$("#prev").onclick=()=>{page--;render();};
$("#next").onclick=()=>{page++;render();};
$("#refresh").onclick=load;
$(".close").onclick=()=>dialog.close();
$("#remove").onclick=async()=>{
  if(!confirm("Xóa vĩnh viễn lượt nhận này?"))return;
  $("#remove").disabled=true;
  try{
    if(await request("remove",{id:selected})){dialog.close();await load();}
  }catch(error){dialog.close();fail(error);}
  finally{$("#remove").disabled=false;}
};
$("#export").onclick=()=>{
  function cell(value){
    let s=String(value??"");
    if(/^\s*[=+\-@]/.test(s))s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  }
  const grid=[["Tên","Tuổi","Thời gian (Việt Nam)","Trạng thái","Lời chúc"],
    ...filtered.map(row=>[row.name,row.age,format.format(row.at),state(row),row.text])];
  const csv="\uFEFF"+grid.map(line=>line.map(cell).join(",")).join("\r\n");
  const link=document.createElement("a");
  link.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));
  link.download="nguoi-nhan-tet-2027.csv";link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
window.addEventListener("pagehide",lock);
window.addEventListener("pageshow",event=>{if(event.persisted)load();});
load();
