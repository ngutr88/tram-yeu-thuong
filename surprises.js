"use strict";

function createSurprises(lights,getName,burst,playEffect){
  const packet=document.querySelector("#packet");
  const shower=packet.querySelector(".shower");
  const fortunes=[
    ["Như ý","Mong điều ước đêm giao thừa sớm thành tin vui để cả nhà cùng ăn mừng."],
    ["Sum vầy","Chúc nhà mình Tết này phải kê thêm ghế vì ai cũng kịp về!"],
    ["Bình an","Chúc mọi nẻo đường đều bình an, mọi chuyến về đều có người ra tận ngõ đón."],
    ["Tài lộc","Chúc ví rủng rỉnh, hũ tiết kiệm mau đầy, lâu lâu lục túi áo lại thấy tiền!"],
    ["Duyên lành","Chúc đầu năm gặp người hợp ý, trà đã châm ba lượt mà vẫn chưa hết chuyện."],
    ["Khởi sắc","Mong việc ấp ủ từ năm cũ gặp thời thuận lợi ngay đầu xuân."],
    ["An nhiên","Chúc một năm nhiều sáng thảnh thơi, trà còn nóng, nắng vừa lên bên thềm."],
    ["May mắn","Chúc đi chợ chọn trúng quả ngọt, ra đường gặp bạn hiền, về nhà đón tin vui!"]
  ];
  let next=Math.floor(Math.random()*fortunes.length);
  const lean=()=>document.documentElement.hasAttribute("data-lean");
  function animateOnce(node,frames,options){
    const animation=node.animate(frames,{...options,fill:"both"});
    animation.onfinish=()=>node.remove();
    return animation;
  }
  document.querySelector("#lucky").onclick=()=>openPacket(...fortunes[next++%fortunes.length]);
  function openPacket(title,text){
    const luckyNumber=String(1+Math.floor(Math.random()*99)).padStart(2,"0");
    packet.querySelector("#luck-number").textContent="Số may mắn · "+luckyNumber;
    packet.querySelector("h2").textContent=title;
    packet.querySelector("p").textContent=text;
    packet.showModal();
    if(document.documentElement.hasAttribute("data-still") || !packet.animate)return;
    const count=lean()?10:20;
    for(let i=0;i<count;i++){
      const piece=document.createElement("b");
      piece.style.left=(i+Math.random())/count*100+"%";
      shower.append(piece);
      const dir=i%3?1:-1;
      animateOnce(piece,[
        {transform:"translateY(0) rotate(0)"},
        {transform:"translate("+dir*36+"px,48vh) rotate("+dir*130+"deg)"},
        {transform:"translateY(calc(100vh + 60px)) rotate("+dir*320+"deg)"}
      ],{delay:Math.random()*850,duration:1850+Math.random()*1240,easing:"ease-in"});
    }
  };
  packet.onclick=e=>{
    if(e.target===packet || e.target.id==="accept")packet.close();
  };
  packet.onclose=()=>shower.replaceChildren();

  // On slower devices, bake the stars into the lettering instead of rotating a second layer.
  function lettering(){
    const name=getName();
    const width=Math.min(innerWidth,850,innerHeight*1.65),height=width*.56;
    const top=innerHeight*.39-height/2;
    const density=Math.min(devicePixelRatio,lean()?1.25:2);
    function surface(){
      const canvas=document.createElement("canvas");
      canvas.width=width*density;canvas.height=height*density;
      canvas.className="sky-wish";
      canvas.style.cssText="top:"+top+"px;left:"+(innerWidth-width)/2+"px;width:"+width+"px;height:"+height+"px";
      const pen=canvas.getContext("2d");
      pen.translate(canvas.width/2,canvas.height/2);
      pen.scale(canvas.width/600,canvas.width/600);
      return pen;
    }
    const ink=surface();
    ink.save();
    ink.scale(1,.55);
    const veil=ink.createRadialGradient(0,0,65,0,0,300);
    veil.addColorStop(0,"#240e32fa");veil.addColorStop(.64,"#240e32cd");veil.addColorStop(1,"#240e3200");
    ink.fillStyle=veil;ink.fillRect(-300,-300,600,600);
    ink.restore();
    ink.textAlign="center";ink.textBaseline="middle";
    ink.font="italic 600 78px Lora,serif";
    const scale=Math.min(1,510/ink.measureText(name).width);
    const lines=[name];
    if(scale<.53){
      let split=Math.floor(name.length/2);
      const spaces=[...name.matchAll(/ /g)].map(m=>m.index);
      if(spaces.length)split=spaces.reduce((a,b)=>Math.abs(a-split)<Math.abs(b-split)?a:b);
      else split=Array.from(name).slice(0,Math.floor(Array.from(name).length/2)).join("").length;
      lines.splice(0,1,name.slice(0,split),name.slice(split).trim());
    }
    const size=Math.min(lines.length>1?49:78,78*510/Math.max(...lines.map(s=>ink.measureText(s).width)));
    ink.font="italic 600 "+size+"px Lora,serif";
    const fill=ink.createLinearGradient(0,-34,0,42);
    fill.addColorStop(0,"#fff4bf");fill.addColorStop(.45,"#fffbea");fill.addColorStop(1,"#ff99ba");
    ink.fillStyle=fill;ink.shadowColor="#f95788";ink.shadowBlur=10;
    lines.forEach((s,i)=>ink.fillText(s,0,(i-(lines.length-1)/2)*size*1.22,510));
    ink.shadowBlur=0;ink.fillStyle="#ffdda3";ink.font="500 22px Lora,serif";
    ink.fillText("✦    Đ I Ề U   Ư Ớ C   C Ủ A    ✦",0,-86);
    ink.fillText("Mong điều bạn ước sẽ thành hiện thực",0,86);
    const stars=lean()?ink:surface();
    stars.shadowBlur=0;
    for(let i=0;i<130;i++){
      const t=i*Math.PI/65;
      const r=1+Math.random()*.16;
      const x=246*Math.cos(t)*r,y=126*Math.sin(t)*r;
      stars.fillStyle=i%3?"#ffdb85":"#fffaf0";
      stars.globalAlpha=.4+Math.random()*.6;
      if(i%9)stars.fillRect(x,y,2,2);
      else{
        stars.beginPath();
        for(let k=0;k<8;k++){
          const a=k*Math.PI/4,length=k%2?2:8;
          stars.lineTo(x+Math.cos(a)*length,y+Math.sin(a)*length);
        }
        stars.fill();
      }
    }
    return {ink:ink.canvas,stars:stars.canvas};
  }
  function showLettering(){
    if(preparedWish){
      preparedWish.currentTime=0;
      preparedWish.play();
      return;
    }
    const {ink,stars}=lettering();
    lights.append(ink);
    if(stars!==ink)lights.append(stars);
    if(stars!==ink)animateOnce(stars,[
      {opacity:0,transform:"scale(.1) rotate(-65deg)"},
      {opacity:1,transform:"scale(1) rotate(-6deg)",offset:.2},
      {opacity:1,transform:"rotate(5deg)",offset:.78},
      {opacity:0,transform:"rotate(14deg) scale(1.35)"}
    ],{duration:3800});
    animateOnce(ink,wishFrames,wishTiming);
  }
  const wishFrames=[
    {opacity:0,transform:"translateY(16px) scale(.7)"},
    {opacity:1,transform:"none",offset:.14},
    {opacity:1,transform:"none",offset:.82},
    {opacity:0,transform:"translateY(-28px)"}
  ];
  const wishTiming={duration:3600,delay:140,fill:"both"};
  let wishUntil=0,preparedWish;
  // Keep the text sharp on a separate layer. It stays still for most of its
  // lifetime and can be replayed without typesetting or copying pixels again.
  function prepareWish(){
    if(!lean() || preparedWish || lights.querySelector(".sky-wish"))return;
    const {ink}=lettering();
    lights.append(ink);
    preparedWish=ink.animate(wishFrames,wishTiming);
    preparedWish.pause();
    preparedWish.currentTime=0;
  }
  function wish(){
    if(performance.now()<wishUntil)return;
    wishUntil=performance.now()+3740;
    showLettering();
    for(let i=0;i<2;i++)burst(innerWidth*(i?.79:.21),innerHeight*.24,false,.75,2,i,i?"heart":"star");
  }

  let chargeTimer,ring,charging=false;
  function cancelCharge(){
    clearTimeout(chargeTimer);
    if(charging)playEffect("cancelCharge");
    charging=false;
    ring?.remove();ring=null;
  }
  function charge(x,y,onGrant){
    cancelCharge();
    chargeTimer=setTimeout(()=>{
      charging=playEffect("charge",{x,y});
      if(!charging){
        ring=document.createElement("span");
        ring.className="charge";
        ring.style.left=x-37+"px";ring.style.top=y-37+"px";
        lights.append(ring);
        ring.animate([{transform:"scale(.45) rotate(0)"},{transform:"scale(1.55) rotate(155deg)"}],{duration:520});
      }
      chargeTimer=setTimeout(()=>{
        cancelCharge();
        onGrant();
        wish();
      },510);
    },150);
  }

  // Let the browser interpolate a parabolic leap and turn the fish along its tangent.
  function koi(x,water,show){
    if(innerHeight<390 || lights.querySelector(".koi"))return;
    const dir=x<innerWidth/2?1:-1;
    let size=Math.min(168,innerWidth*.27,innerHeight*.19);
    let jump=Math.min(size*1.52,water*.28);
    if(!show){
      water=innerHeight*.924;
      const gap=water-document.querySelector("small").getBoundingClientRect().bottom;
      size=Math.min(size,Math.max(58,gap*.84));
      jump=Math.max(42,Math.min(jump,gap-size*.25));
    }
    const start=Math.max(size*.42,Math.min(innerWidth-size*.42,x));
    const span=Math.min((dir>0?innerWidth-start:start)-size*.38,size*3);
    if(playEffect("koi",{dir,size,water,jump,start,span}))return;
    const fish=makeFish();
    fish.style.cssText="width:"+size+"px;left:"+(start-size/2)+"px;top:"+(water-size*.13)+"px";
    lights.append(fish);
    fly(fish,dir,size,water,jump,start,span);
  }
  function makeFish(){
    const fish=document.createElementNS("http://www.w3.org/2000/svg","svg");
    fish.classList.add("koi");
    fish.setAttribute("viewBox","0 0 160 90");
    fish.innerHTML=`
      <defs>
        <linearGradient id="scales" x2="0" y2="1">
          <stop stop-color="#fff5a8"/><stop offset=".36" stop-color="#ffa238"/>
          <stop offset=".7" stop-color="#f44125"/><stop offset="1" stop-color="#ffbb62"/>
        </linearGradient>
      </defs>
      <g fill="url(#scales)" stroke="#ffdf91" stroke-width="1.5" stroke-linejoin="round">
        <path d="M56 50Q26 12 3 19Q20 29 18 42L35 50Q18 53 5 80Q36 74 56 50Z"/>
        <path d="M62 36Q59 14 48 10Q91 5 109 26M73 56Q48 62 47 79Q70 79 90 61"/>
        <path d="M40 50Q80 13 119 23Q139 26 150 41Q127 85 65 56L40 50Z"/>
        <path fill="#fff2d6" d="M92 23Q111 31 106 40Q91 49 107 65Q125 67 140 53Q115 48 122 39Q127 31 118 23Q108 20 92 23Z"/>
        <path d="M117 51Q99 49 76 81Q105 80 117 51Z"/>
        <path fill="none" d="M80 29q13 6 1 13q10 6-1 13M91 27q12 6 0 13q11 6-1 13M69 36q11 5 1 11M146 44q13 1 10 13M145 46q7 13-6 15"/>
        <circle cx="133" cy="37" r="4" fill="#481632"/>
      </g>`;
    return fish;
  }
  function fly(fish,dir,size,water,jump,start,span){
    const frames=Array.from({length:29},(_,i)=>{
      const t=i/28;
      const tilt=Math.atan2(4*jump*(2*t-1),span);
      return {
        opacity:Math.min(1,9*t,9*(1-t)),
        transform:"translate("+dir*t*span+"px,"+(-4*jump*t*(1-t))+"px) scaleX("+dir+") rotate("+tilt+"rad)"
      };
    });
    animateOnce(fish,frames,{duration:1590});
    const count=lean()?3:10;
    for(let i=1;i<=count;i++){
      const t=i/(count+1);
      const drop=document.createElement("span");
      drop.style.cssText="position:absolute;width:4px;height:4px;border-radius:50%;background:#fffadb;box-shadow:0 0 7px 2px #ffc051;left:"+(start+dir*t*span)+"px;top:"+(water+size*.15-4*jump*t*(1-t))+"px";
      lights.append(drop);
      animateOnce(drop,[{transform:"scale(1.2)",opacity:1},{transform:"translateY(60px) scale(.25)",opacity:0}],{delay:1590*t+135,duration:640});
    }
    for(let i=0;i<2;i++){
      const splash=document.createElement("span");
      splash.style.cssText="position:absolute;left:"+(start+dir*span*i-53)+"px;top:"+(water+size*.1)+"px;width:106px;height:18px;border:2px solid #ffdfa4;border-radius:50%;box-shadow:0 0 10px #ffae56";
      lights.append(splash);
      animateOnce(splash,[{transform:"scale(.15)",opacity:1},{transform:"scale(1.6)",opacity:0}],{delay:i?1440:0,duration:670});
    }
  }
  return {openPacket,charge,cancelCharge,koi,fish:makeFish,prepareWish,reset(){
    preparedWish?.cancel();
    preparedWish=null;
    wishUntil=0;
    cancelCharge();
    shower.replaceChildren();
  }};
}
