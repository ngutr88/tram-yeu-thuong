"use strict";
const $=s=>document.querySelector(s);
const music=$("audio"), age=$("select"), form=$("form"), sky=$("canvas");
const ctx=sky.getContext("2d"), reduced=matchMedia("(prefers-reduced-motion: reduce)");
let muted=false, scene="home", card;
for(let n=1;n<=120;n++)age.add(new Option(n+" tuổi",n));
music.volume=.5;
function syncMusic(){
  $("#music").textContent=music.paused?"♫  Bật nhạc":"♫  Tắt nhạc";
  $("#music").setAttribute("aria-pressed",String(!music.paused));
  $("small").textContent=music.paused?(muted?"Đã tắt nhạc":"♫  Chạm để bật nhạc"):"♫  Rồi ta sẽ ngắm pháo hoa cùng nhau – O.lew";
}
music.onplay=syncMusic;
music.onpause=syncMusic;
function play(){music.play().catch(()=>{$("small").textContent="Chạm Bật nhạc để thử lại";});}
$("#music").onclick=()=>{muted=!music.paused;if(muted)music.pause();else play();};
// Some browsers require a user gesture before audible playback.
function unlockMusic(event){
  if(event.target.closest("#music") || muted || !music.paused)return;
  if(event.type==="keydown" && (event.key==="Tab" || event.repeat))return;
  play();
}
const gestures=["click","keydown","touchend"];
for(const type of gestures)document.addEventListener(type,unlockMusic,true);
music.addEventListener("playing",()=>{
  for(const type of gestures)document.removeEventListener(type,unlockMusic,true);
},{once:true});
music.play().catch(syncMusic);
// Unlock on a real gesture without rerouting the song through Web Audio.
let fx, pop, loadingPop, lastPop=-1;
const activePops=new Set();
function preparePops(){
  const AudioEngine=window.AudioContext || window.webkitAudioContext;
  if(!AudioEngine)return;
  try{
    fx ??= new AudioEngine();
    if(fx.state!=="running")fx.resume().catch(()=>{});
    if(!pop && !loadingPop){
      loadingPop=fetch("assets/phao-hoa.wav")
        .then(r=>r.arrayBuffer()).then(bytes=>fx.decodeAudioData(bytes))
        .then(buffer=>{pop=buffer;}).catch(()=>{loadingPop=null;});
    }
  }catch{ /* The page can still play music without sound effects. */ }
}
document.addEventListener("click",preparePops,true);
function quietPops(){
  for(const source of activePops)source.stop();
  activePops.clear();
  lastPop=-1;
}
music.addEventListener("pause",quietPops);
function playPop(size,group,index){
  if(!pop || fx.state!=="running" || music.paused || music.muted || document.hidden)return;
  const now=fx.currentTime;
  // Stagger the transients and keep simultaneous shells below the vocal.
  if(index===0){
    if(now-lastPop<.11)return;
    lastPop=now;
  }
  if(activePops.size>=8)return;
  const source=fx.createBufferSource(), gain=fx.createGain();
  source.buffer=pop;
  source.playbackRate.value=.92+Math.random()*.18;
  gain.gain.value=.28*music.volume*Math.min(size,1)/Math.sqrt(group);
  source.connect(gain).connect(fx.destination);
  activePops.add(source);
  source.onended=()=>{activePops.delete(source);source.disconnect();gain.disconnect();};
  source.start(now+index*.035);
}
function setScene(next){
  if(scene==="show")quietPops();
  scene=next;
  $("main").hidden=next!=="home";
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
  const name=$("input").value.trim().replace(/\s+/g," ").normalize("NFC");
  if(!name)return;
  card={name,text:newYearWish(name,Number(age.value)),music};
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
  lastCue = null;
  if(scene!=="show" || reduced.matches) for(const x of [.14,.86])burst(x*w,h*(x<.5?.3:.22),true);
  render(performance.now());
}
function burst(x,y,initial=false,scale=1,group=1,index=0){
  if(!initial)playPop(scale,group,index);
  const color=colors[Math.floor(rand()*colors.length)];
  const size=Math.min(w*.32,h*.27)*(scene==="show"?scale:.78);
  const count=scene==="show"?Math.round(138*scale):108;
  for(let i=0;i<count;i++){
    const a=i*2*Math.PI/count, v=size*(i%4===0?.52:.83+rand()*.32);
    particles.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:initial?.68:0,life:1.25+rand()*1.15,color:i%5?color:"#fff2c9"});
  }
  if(particles.length>1800)particles.splice(0,particles.length-1800);
}
// The track's 62 BPM pulse, subdivided for the chorus. Use media time
// for launches and impacts so a seek or a slow frame cannot shift the beat.
const halfBeat=30/62;
const beatOrigin=36.14;
const choruses=[[35.85,69.5],[115.1,148.4],[195.4,222.8],[229,241]];
let lastCue=null;
function salvo(index,time,elapsed){
  const chorus=choruses.some(([start,end])=>time>=start && time<end);
  if(!chorus && index%2!==0)return;
  const accent=chorus && index%4===0;
  const count=accent?3:chorus && index%2===0?2:1;
  for(let i=0;i<count;i++){
    const seed=index*7+i*53;
    const x=w*(count===1?.5+.29*Math.sin(seed*1.21):.18+.64*i/(count-1)+.045*Math.sin(seed));
    const y=h*(.29+.12*Math.sin(seed*.73+1));
    const size=accent && i===1?1.24:count>1?.76:chorus?.68:.94;
    if(elapsed>=0){
      if(lastCue<time && elapsed<.16)burst(x,y,false,size,count,i);
    }else{
      const t=1+elapsed/.62;
      if(t<0)continue;
      const py=y+(horizon-y)*(1-t)**1.6;
      ctx.fillStyle="#ffca87";
      ctx.fillRect(x,py,2,12);
      ctx.fillStyle="#fff9db";
      ctx.fillRect(x-1,py,4,4);
    }
  }
}
function musicShow(){
  const now=music.currentTime;
  if(lastCue===null || now<lastCue || now-lastCue>.3)lastCue=now-.05;
  const index=Math.floor((now-beatOrigin)/halfBeat);
  for(let k=index;k<=index+2;k++){
    const time=beatOrigin+k*halfBeat;
    salvo(k,time,now-time);
  }
  lastCue=now;
}
function render(now){
  const dt=Math.min(.045,(now-last)/1000);last=now;
  ctx.clearRect(0,0,w,h);ctx.drawImage(background,0,0);
  const synced=scene==="show" && !music.paused && !reduced.matches;
  if(synced){
    rockets.length=0;
    if(!music.seeking)musicShow();
  }else lastCue=null;
  if(!synced && now>next&&!reduced.matches){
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
