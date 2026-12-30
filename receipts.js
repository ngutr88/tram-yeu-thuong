"use strict";
window.tetReceipts=(()=>{
  const enabled=["tramyeuthuong2027.vercel.app","localhost","127.0.0.1"].includes(location.hostname) && !!window.crypto?.randomUUID;
  // One random receipt per confirmation. Replays and retries share its ID.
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
    return flag=>{data.flags|=flag;void sync();};
  }
  function offer(form){
    if(!enabled)return;
    const musicLine=form.parentElement.querySelector("small");
    const slot=document.createElement("small");
    const button=document.createElement("button");
    button.type="button";
    button.style.cssText="font:inherit;color:inherit;padding:12px 6px;margin:-12px 0;background:none;border:0;text-decoration:underline;text-underline-offset:3px;text-shadow:0 1px 4px #140018";
    slot.append(button);slot.hidden=true;
    musicLine.after(slot);
    let consent=false;
    function set(value){
      consent=value;
      button.textContent=value?"✓ Sẽ báo đã nhận · Hủy":"Báo đã nhận cho người gửi (tùy chọn)";
      button.setAttribute("aria-pressed",String(value));
    }
    button.onclick=()=>set(!consent && confirm("Cho phép chủ trang lưu tên, tuổi, lời chúc, thời gian nhận và trạng thái mở thư, nhận lì xì, ngắm pháo hoa? Bạn vẫn nhận được lời chúc nếu không đồng ý."));
    function reset(){
      set(false);
      slot.hidden=!form.matches(":valid");
      musicLine.hidden=!slot.hidden;
    }
    form.addEventListener("input",reset);
    window.addEventListener("pageshow",reset);
    reset();
    return card=>{
      const agreed=consent;
      set(false);
      return agreed ? begin(card) : undefined;
    };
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
  return {offer,guest};
})();
