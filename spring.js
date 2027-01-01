"use strict";

function createSpring({lights,burst,surprises,paintMai,getName,isStill,isLean}){
  const el=id=>document.getElementById(id);
  const harvestDialog=el("harvest"),journey=el("journey");
  for(const dialog of [harvestDialog,journey]){
    dialog.querySelector(".spring-close").onclick=()=>dialog.close();
  }

  const lots=[
    [["Duyên lành","Có người nhớ đúng món bạn thích, cả chuyện bạn không ăn hành. Mong hai người có thêm thật nhiều bữa cơm chung."],
     ["Gặp gỡ","Một câu chúc Tết có thể mở đầu cho cả năm ríu rít. Thử nhắn người mà bạn vừa nghĩ tới xem!"]],
    [["Sáng ý","Mong bạn sớm gặp khoảnh khắc gấp sách lại mà vẫn giảng được cả bài cho bạn cùng bàn."],
     ["Đỗ đạt","Chúc bạn bước khỏi phòng thi với nụ cười của người vừa gặp đúng phần mình ôn kỹ nhất!"]],
    [["Thuận buồm","Mong ý tưởng bạn từng viết vội lên góc giấy sẽ trở thành việc khiến bạn tự hào nhất năm nay."],
     ["Khởi sắc","Chúc bạn tìm được những người cùng làm việc ăn ý đến mức nhìn nhau là biết lúc nào nên đi uống cà phê."]],
    [["An nhiên","Chúc bạn có nhiều ngày thức dậy trước cả chuông báo, ngủ đủ giấc và thấy người nhẹ tênh."],
     ["Vững bước","Chúc đôi chân bạn đủ khỏe để đi khắp nơi mình thích, và luôn còn sức chạy ra đón người thương."]]
  ];
  let painted=false;
  function harvest(){
    if(!painted){
      const pen=harvestDialog.querySelector("canvas").getContext("2d");
      pen.scale(2,2);
      paintMai(pen);
      painted=true;
    }
    harvestDialog.showModal();
  }
  el("harvest-open").onclick=harvest;
  for(const button of harvestDialog.querySelectorAll("[data-loc]")){
    button.onclick=()=>{
      const choices=lots[button.dataset.loc];
      harvestDialog.close();
      surprises.openPacket(...choices[Math.floor(Math.random()*choices.length)]);
    };
  }
  el("save-luck").onclick=()=>{
    const canvas=document.createElement("canvas");
    canvas.width=1080;canvas.height=1440;
    const pen=canvas.getContext("2d");
    const wash=pen.createLinearGradient(0,0,0,1440);
    wash.addColorStop(0,"#7d1327");wash.addColorStop(.55,"#d5382b");wash.addColorStop(1,"#710f26");
    pen.fillStyle=wash;pen.fillRect(0,0,1080,1440);
    pen.strokeStyle="#ffc875";pen.lineWidth=3;
    for(const gap of [35,48])pen.strokeRect(gap,gap,1080-gap*2,1440-gap*2);
    pen.fillStyle="#fff2d1";pen.beginPath();pen.roundRect(100,160,880,1110,105);pen.fill();
    pen.save();pen.translate(1160,-15);pen.rotate(-.15);pen.scale(-2.55,1.82);paintMai(pen);pen.restore();
    pen.textAlign="center";pen.fillStyle="#8f3025";pen.font="600 32px system-ui";
    pen.fillText("✦   LỘC ĐẦU NĂM   ✦",540,437);
    pen.fillStyle="#b0182b";pen.font="italic 700 114px Lora,serif";
    pen.fillText(el("luck-title").textContent,540,597,780);
    pen.fillStyle="#5a1d25";pen.font="500 46px Lora,serif";
    const lines=[""];
    for(const word of el("luck-text").textContent.split(" ")){
      const line=(lines.at(-1)+" "+word).trim();
      if(pen.measureText(line).width>735)lines.push(word);
      else lines[lines.length-1]=line;
    }
    lines.forEach((line,i)=>pen.fillText(line,540,845+(i-(lines.length-1)/2)*67));
    pen.font="bold 48px Lora,serif";pen.fillStyle="#ad2030";
    pen.fillText(el("luck-number").textContent,540,1155);
    pen.fillStyle="#ffe6aa";pen.font="600 36px system-ui";
    pen.fillText("TRẠM TẾT   ·   2027",540,1357);
    const link=document.createElement("a");
    link.href=canvas.toDataURL("image/jpeg",.94);
    link.download="loc-dau-nam-2027.jpg";link.click();
  };

  const clues=[
    ["moon","Đánh thức trăng","Chạm vào vầng trăng khuyết."],
    ["dragon","Gọi rồng bay","Chạm nhanh 3 lần lên mặt sông."],
    ["flower","Vẽ hoa trên trời","Vẽ một vòng tròn lớn trên trời."],
    ["lamp","Gửi đèn ước nguyện","Vuốt từ sông lên trời hoặc gửi điều ước."],
    ["stars","Đón mưa sao","Chạm nhanh 3 lần lên bầu trời."]
  ];
  const stillScenes={
    moon:"Trăng khuyết mỉm cười sau làn mây.",
    dragon:"Rồng vàng vươn mình từ sóng nước.",
    flower:"Một đóa mai vừa nở giữa trời đêm.",
    lamp:"Chiếc đèn mang chữ An lên cao.",
    stars:"Mưa sao lấp lánh trên mái phố."
  };
  const found=new Set();
  let noticeTimer;
  function update(){
    el("journey-count").textContent=found.size+"/5";
    el("progress").textContent=found.size===5?"Đã đủ 5 dấu mai. Bạn có quà!":
      "Đã tìm thấy "+found.size+"/5 · "+(isStill()?"Chọn từng bí mật để mở ở chế độ tĩnh.":"Thử các gợi ý sau khi đóng cửa sổ này.");
    el("prize").hidden=found.size!==5;
    for(const row of el("tasks").children){
      const done=found.has(row.dataset.id);
      row.classList.toggle("found",done);
      row.firstChild.textContent=done?"✓":row.dataset.number;
      row.disabled=done || !isStill();
      row.lastChild.textContent=isStill() && done?stillScenes[row.dataset.id]:clues[row.dataset.number-1][2];
    }
  }
  function clearName(){
    cancelAnimationFrame(frame);
    clearTimeout(expiry);
    el("name-sparks")?.remove();
  }
  function clearSky(){
    clearName();clearTimeout(noticeTimer);
    el("discovery").textContent="";
  }
  function find(id){
    if(!getName() || found.has(id))return;
    found.add(id);
    update();
    if(journey.open)return;
    clearSky();
    el("discovery").textContent=found.size===5?"Đủ 5 dấu mai! Mở Menu → Khám phá để nhận quà":
      "✦  "+clues.find(c=>c[0]===id)[1]+"  ·  "+found.size+"/5";
    noticeTimer=setTimeout(()=>el("discovery").textContent="",found.size===5?5200:2200);
  }
  for(const [i,[id,title,hint]] of clues.entries()){
    const row=document.createElement("button");
    row.dataset.id=id;row.dataset.number=i+1;
    const mark=document.createElement("b"),label=document.createElement("span"),text=document.createElement("span");
    label.textContent=title;text.textContent=hint;
    row.append(mark,label,text);
    row.onclick=()=>{if(isStill())find(id);};
    el("tasks").append(row);
  }
  function reset(){
    clearSky();found.clear();update();
    el("reward").querySelector("h3").textContent="";
  }
  el("journey-open").onclick=()=>{
    update();el("quest").hidden=false;el("reward").hidden=true;
    el("journey-title").textContent="Năm điều bí mật";
    journey.showModal();journey.scrollTop=0;
  };
  el("prize").onclick=()=>{
    if(found.size!==5)return;
    el("journey-title").textContent="Ngôi sao thứ năm";
    el("quest").hidden=true;el("reward").hidden=false;
    el("reward").querySelector("h3").textContent=getName()+" ơi,";
    el("encore").textContent=isStill()?"Xem trời sao của bạn":"Bắn pháo hoa mừng xuân";
    el("journey-close").focus();journey.scrollTop=0;
  };
  el("encore").onclick=()=>{journey.close();displayName(true);};
  el("replay-name").onclick=()=>{journey.close();displayName();};

  // Sample a small text mask once. The particles converge on the actual glyphs,
  // then the finished lettering stays still until its brief fade out.
  let frame,expiry;
  function displayName(finale=false){
    const name=getName();
    if(!name || document.querySelector("dialog[open]"))return;
    // A replay from the menu replaces any unfinished opening animation.
    for(const node of lights.querySelectorAll(".star-year,.year-reflection"))node.remove();
    clearSky();
    const width=Math.min(innerWidth*.97,810,innerHeight*1.25);
    const height=width*.46;
    const canvas=document.createElement("canvas");
    canvas.id="name-sparks";
    canvas.setAttribute("role","img");
    const message=finale?"Năm điều kỳ diệu, dành tặng bạn!":"Mong năm 2027 dịu dàng với bạn.";
    canvas.setAttribute("aria-label",name+" ơi! "+message+" — Nguyên");
    const limit=document.querySelector("body>section").getBoundingClientRect().top;
    const top=Math.max(58,Math.min(innerHeight*.41-height/2,limit-height-2));
    canvas.style.cssText="width:"+width+"px;height:"+height+"px;top:"+top+"px;left:"+(innerWidth-width)/2+"px";
    const ratio=isLean()?1:Math.min(2,devicePixelRatio);
    canvas.width=width*ratio;canvas.height=height*ratio;
    const pen=canvas.getContext("2d");
    pen.scale(canvas.width/700,canvas.height/322);
    const mask=document.createElement("canvas");
    mask.width=700;mask.height=190;
    const ink=mask.getContext("2d",{willReadFrequently:true});
    ink.textAlign="center";ink.textBaseline="middle";
    ink.font="700 92px Lora,serif";
    let lines=[name];
    if(ink.measureText(name).width>1020){
      const chars=Array.from(name),mid=chars.length/2;
      let split=Math.round(mid),distance=mid*.45;
      for(let i=1;i<chars.length;i++){
        if(chars[i]===" " && Math.abs(i-mid)<distance){
          split=i;distance=Math.abs(i-mid);
        }
      }
      lines=[chars.slice(0,split).join(""),chars.slice(split).join("").trim()];
    }
    const size=Math.min(lines.length===1?92:58,92*616/Math.max(...lines.map(s=>ink.measureText(s).width)));
    ink.font="700 "+size+"px Lora,serif";
    ink.fillStyle="#ffe8a2";
    lines.forEach((s,i)=>ink.fillText(s,350,97+(i-(lines.length-1)/2)*size*1.32,620));
    const alpha=ink.getImageData(0,0,700,190).data;
    const sparks=[];
    const step=isLean()?6:4;
    for(let y=0;y<190;y+=step)for(let x=0;x<700;x+=step){
      if(alpha[(y*700+x)*4+3]>110)sparks.push([x,y,Math.random()]);
    }
    lights.append(canvas);
    const still=isStill();
    if(!still){
      (finale?[.12,.31,.5,.69,.88]:[.2,.8]).forEach((x,i)=>
        burst(innerWidth*x,top+height*(i%2?.65:.29),false,.7,finale?5:2,i,i%2?"heart":"star"));
    }
    const start=performance.now();
    function draw(t){
      const u=still?1:Math.min(1,Math.max(0,(t-start)/1180));
      pen.clearRect(0,0,700,322);
      pen.globalAlpha=Math.max(0,(u-.55)/.45);
      pen.shadowBlur=8;pen.shadowColor="#ff962c";
      pen.drawImage(mask,0,20);pen.shadowBlur=0;
      pen.textAlign="center";pen.fillStyle="#ffefc5";pen.font="600 27px Lora,serif";
      pen.fillText(message,350,237,634);
      pen.font="italic 600 25px Lora,serif";pen.fillText("— Nguyên —",350,283);
      pen.globalAlpha=1;
      for(const [x,y,r] of sparks){
        const d=(1-u)**2;
        pen.fillStyle=r<.5?"#fffcea":"#ffc15b";
        const radius=1.5+2*r;
        pen.fillRect(x+((x<350?125:575)-x)*d,y+20+(90-y+190*(r-.5))*d-65*Math.sin(u*Math.PI)*r,radius,radius);
      }
      if(u<1)frame=requestAnimationFrame(draw);
    }
    draw(start);
    if(!still)canvas.animate([{opacity:1},{opacity:0}],{delay:4550,duration:650,fill:"forwards"});
    expiry=setTimeout(clearName,5300);
  }
  return {displayName,harvest,find,reset,clearName,clearSky};
}
