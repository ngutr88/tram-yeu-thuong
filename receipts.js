"use strict";
window.tetReceipts=(()=>{
  const enabled=["tramyeuthuong2027.vercel.app","localhost","127.0.0.1"].includes(location.hostname) && !!window.crypto?.randomUUID;
  // Replays, activity updates and retries share the original submission ID.
  function begin({name,text,age=null},flags=0,report){
    const data={action:"record",consent:true,id:crypto.randomUUID(),name,text,age,flags};
    let sent=-1,busy=false;
    async function sync(){
      if(busy || sent===data.flags)return;
      busy=true;
      try{
        for(let attempt=0;sent!==data.flags && attempt<4;attempt++){
          const flags=data.flags;
          try{
            const result=await fetch("/api/receipts",{method:"POST",headers:{"Content-Type":"application/json"},
              body:JSON.stringify(data),keepalive:true});
            if(result.ok){sent=flags;attempt=-1;continue;}
            if(result.status<500)break;
          }catch{}
          await new Promise(resolve=>setTimeout(resolve,700*(attempt+1)));
        }
      }finally{busy=false;report?.(sent===data.flags);}
    }
    void sync();
    function record(flag){data.flags|=flag;void sync();}
    record.reply=async reply=>{
      const response=await fetch("/api/receipts",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...data,reply}),signal:AbortSignal.timeout(12000)});
      return response.ok && (await response.json()).saved===true;
    };
    return record;
  }
  function attach(form){
    if(!enabled)return;
    const musicLine=form.parentElement.querySelector("small");
    const notice=document.createElement("small");
    notice.id="receipt-notice";
    notice.textContent="Khi nhận lời chúc, bạn đồng ý cho người gửi xem tên, tuổi, lời chúc, giờ nhận và trạng thái mở thư, nhận lì xì, xem pháo hoa.";
    musicLine.after(notice);
    const submit=form.querySelector(".primary");
    function updateNotice(){
      const valid=form.matches(":valid");
      notice.hidden=!valid;
      musicLine.hidden=valid;
      if(valid)submit.setAttribute("aria-describedby",notice.id);
      else submit.removeAttribute("aria-describedby");
    }
    form.addEventListener("input",updateNotice);
    form.addEventListener("change",updateNotice);
    window.addEventListener("pageshow",updateNotice);
    updateNotice();
    return card=>begin(card);
  }
  function guest(card,container){
    container.querySelector("[data-receipt]")?.remove();
    if(!enabled || !card?.name)return;
    const button=document.createElement("button");
    button.type="button";button.className="subtle";button.dataset.receipt="";
    button.textContent="Báo đã nhận";
    button.onclick=()=>{
      if(!confirm("Gửi tên trên thiệp, nội dung lời chúc và thời gian mở thiệp cho chủ trang? Bạn vẫn có thể xem thiệp nếu không gửi."))return;
      button.disabled=true;button.textContent="Đang gửi…";
      begin(card,1,ok=>{
        button.disabled=ok;
        button.textContent=ok?"Đã gửi xác nhận":"Gửi lại xác nhận";
      });
    };
    container.append(button);
  }
  return {attach,guest};
})();
