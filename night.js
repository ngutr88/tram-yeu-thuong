"use strict";
const $=s=>document.querySelector(s);
const senderAge=21;
const music=$("audio"), age=$("select"), form=$("form"), sky=$("canvas");
const ctx=sky.getContext("2d"), reduced=matchMedia("(prefers-reduced-motion: reduce)");
let muted=false, scene="home", card;
for(let n=1;n<=120;n++)age.add(new Option(n+" tuổi",n));
function wish(n){
  if(n<senderAge)return "Anh chúc em năm mới thật nhiều niềm vui. Mong em luôn có người lắng nghe những câu chuyện nhỏ, có đủ tự tin để thử điều em thích và có thật nhiều lý do để cười mỗi ngày.\n\nGiờ thì cùng anh ngắm pháo hoa nhé!";
  if(n===senderAge)return "Bằng tuổi nhau, chắc tụi mình cũng có nhiều điều đang háo hức muốn thử. Tớ chúc cậu một năm thật vui, làm được điều cậu ấp ủ và có những buổi hẹn cười đến quên giờ về.\n\nCậu ngắm pháo hoa với tớ nhé!";
  return "Mình chúc bạn một năm mới bình an, đủ sức khỏe để đi những nơi bạn muốn và đủ thời gian cho những người bạn thương. Mong những cố gắng thầm lặng của bạn sớm mang về tin vui.\n\nMình cùng ngắm pháo hoa nhé!";
}
music.volume=.5;
function syncMusic(){
  $("#music").textContent=music.paused?"♫  Bật nhạc":"♫  Tắt nhạc";
  $("#music").setAttribute("aria-pressed",String(!music.paused));
  $("small").textContent=music.paused?(muted?"Đã tắt nhạc":"♫  Nhạc sẽ phát khi mở thiệp"):"♫  Đang phát nhạc giao thừa";
}
music.onplay=syncMusic;
music.onpause=syncMusic;
function play(){music.play().catch(()=>{$("small").textContent="Chạm Bật nhạc để thử lại";});}
$("#music").onclick=()=>{muted=!music.paused;if(muted)music.pause();else play();};
function setScene(next){
  scene=next;
  $("main").hidden=$("footer").hidden=next!=="home";
  $("section").hidden=next!=="show";
  sky.style.cursor=next==="show"?"crosshair":"default";
  scrollTo(0,0);
  resize();
}
function letter(){
  setScene("letter");
  playGreeting(card,proceed=>{
    muted=music.paused;
    syncMusic();
    setScene(proceed?"show":"home");
  },"Ngắm pháo hoa");
}
form.onsubmit=e=>{
  e.preventDefault();
  const name=$("input").value.trim().normalize("NFC");
  if(!name)return;
  card={name,text:wish(Number(age.value)),music};
  $("h2").textContent="Chúc mừng năm mới, "+name+"!";
  if(!muted&&music.paused)play();
  letter();
};
$("#read").onclick=letter;
$("#back").onclick=()=>{setScene("home");$("input").select();};

// Draw the skyline once per resize and reflect the fireworks in the water.
const background=document.createElement("canvas"), bg=background.getContext("2d");
function glow(color){
  const sprite=document.createElement("canvas");
  sprite.width=sprite.height=24;
  const pen=sprite.getContext("2d"), light=pen.createRadialGradient(12,12,0,12,12,12);
  light.addColorStop(0,"#fff");light.addColorStop(.14,color+"b0");light.addColorStop(.42,color+"37");light.addColorStop(1,color+"00");
  pen.fillStyle=light;pen.fillRect(0,0,24,24);
  return sprite;
}
const colors=["#ff879e","#f5bdff","#ffd48d","#90e8ff","#fff1cd","#ff90cf"];
const glows=new Map([...colors,"#fff2c9"].map(c=>[c,glow(c)]));
let w,h,horizon,particles=[],rockets=[],last=0,next=0,raf;
const rand=Math.random;
function resize(){
  cancelAnimationFrame(raf);
  w=innerWidth;h=innerHeight;horizon=Math.floor(.844*h);
  const d=Math.min(devicePixelRatio,2);
  sky.width=w*d;sky.height=h*d;ctx.scale(d,d);
  background.width=w;background.height=h;
  for(let i=0;i<w*h/1800;i++){
    bg.fillStyle="rgba(255,230,220,"+(rand()*.8+.15)+")";
    const x=rand()*w,y=rand()*horizon;
    bg.fillRect(x,y,1.5,1.5);
    if(i%14===0){bg.fillRect(x-2,y,6,1);bg.fillRect(x,y-2,1,6);}
  }
  for(let layer=0;layer<3;layer++){
    for(let x=-10;x<w;){
      const width=12+rand()*38, top=horizon-h*(.018+rand()*(.14-layer*.035));
      bg.fillStyle=["#492445","#281838","#100e24"][layer];
      bg.fillRect(x,top,width+1,horizon-top);
      if(rand()<.25)bg.fillRect(x+width/2,top-14,1,15);
      for(let k=x+4;k<x+width-3;k+=6)for(let y=top+5;y<horizon;y+=8){
        if(rand()<.23){bg.fillStyle=rand()<.5?"#ffcc8677":"#fa927580";bg.fillRect(k,y,2,3);}
      }
      x+=width;
    }
  }
  bg.fillStyle="#100d27dd";bg.fillRect(0,horizon,w,h);
  for(let i=0;i<w;i++){
    const x=rand()*w;
    bg.fillStyle=rand()<.4?"#ffc88e50":"#e18be32b";
    bg.fillRect(x,horizon+(h-horizon)*rand()**2,rand()*16,1);
  }
  particles=[];rockets=[];last=next=0;
  if(scene==="letter")return;
  for(const x of [.14,.86])burst(x*w,h*(x<.5?.3:.22),true);
  render(performance.now());
}
function burst(x,y,initial=false){
  const color=colors[Math.floor(rand()*colors.length)];
  const size=Math.min(w*.32,h*.27)*(scene==="show"?1:.78);
  const count=scene==="show"?190:108;
  for(let i=0;i<count;i++){
    const a=i*2*Math.PI/count, v=size*(i%4===0?.52:.83+rand()*.32);
    particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:initial?.68:0,life:1.25+rand()*1.15,color:i%5?color:"#fff2c9"});
  }
  if(particles.length>1800)particles.splice(0,particles.length-1800);
}
function render(now){
  const dt=Math.min(.045,(now-last)/1000);last=now;
  ctx.clearRect(0,0,w,h);ctx.drawImage(background,0,0);
  if(now>next&&!reduced.matches){
    const x=scene==="show"?.09+rand()*.82:rand()<.5?.13:.87;
    rockets.push({x:x*w,y:horizon,end:h*(.13+rand()*.32)});
    next=now+(scene==="show"?360+rand()*510:2100);
  }
  ctx.globalCompositeOperation="lighter";
  for(const r of rockets){
    r.y-=dt*h*.92;
    ctx.fillStyle="#ffd793";ctx.fillRect(r.x,r.y,2,12);
    if(r.y<=r.end)burst(r.x,r.end);
  }
  rockets=rockets.filter(r=>r.y>r.end);
  ctx.lineWidth=1.6;ctx.lineCap="round";
  for(const p of particles){
    if(!reduced.matches)p.age+=dt;
    const t=p.age, a=1-Math.exp(-2.5*t), b=1-Math.exp(-2.5*(t*.72));
    const x=p.x+p.vx*a, y=p.y+p.vy*a+24*t*t;
    ctx.globalAlpha=Math.max(0,1-t/p.life)*(scene==="show"?1:.72);
    ctx.strokeStyle=ctx.fillStyle=p.color;
    ctx.beginPath();ctx.moveTo(p.x+p.vx*b,p.y+p.vy*b+17*t*t);ctx.lineTo(x,y);ctx.stroke();
    ctx.drawImage(glows.get(p.color),x-9,y-9,18,18);
    ctx.globalAlpha*=.26;
    ctx.fillRect(x+Math.sin(t*22+y)*7,horizon+(horizon-y)*.16,5,1);
  }
  particles=particles.filter(p=>p.age<p.life);
  ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
  if(!reduced.matches)raf=requestAnimationFrame(render);
}
sky.onclick=e=>{
  if(scene!=="show")return;
  burst(e.clientX,e.clientY,reduced.matches);
  if(reduced.matches)render(performance.now());
};
addEventListener("resize",resize);
reduced.addEventListener("change",resize);
resize();
