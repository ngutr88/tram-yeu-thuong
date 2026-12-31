"use strict";

// Visuals live outside the printable canvas. Downloading a card never captures a particle.
function createFestival(viewer, title) {
  const root = document.documentElement;
  const stage = document.querySelector(".art");
  const reading = document.querySelector("#reading");
  const replay = document.querySelector("#fireworks");
  const layer = (tag, name) => {
    const node = document.createElement(tag);
    node.className = name;
    node.setAttribute("aria-hidden","true");
    return node;
  };
  const drift = layer("div","drift");
  const display = layer("canvas","sky-show");
  const ctx = display.getContext("2d");
  const shimmer = layer("span","foil-light");
  const border = layer("span","card-lights");
  const tau = Math.PI*2;
  let scene = "studio", theme = "", enabled = false, paused = false;
  let frame = 0, bursts = [], lastPaint = 0;
  let lean=leanEffects;
  const shells=new Set();
  root.toggleAttribute("data-lean",lean);
  let palette;
  const themes = {
    "sum-vay": ["#ffce55","#fff4ad","#ed5655","#ff95a4"],
    "trang": ["#80d9ff","#fff0a6","#aac7ff","#408cc4"],
    "mai": ["#fda52e","#ffe24b","#dd5c19","#ffba53"],
    "hoi-an-doc": ["#ffde70","#fff0bd","#ff8838","#d43b31"]
  };
  const random = (lo,hi)=>lo+Math.random()*(hi-lo);
  const seconds = n=>n.toFixed(2)+"s";
  const pct = n=>n.toFixed(2)+"%";

  // Alternating sides keep drifting ornaments away from the greeting and form fields.
  function populate(host, count, outside) {
    const items = [];
    for(let i=0;i<count;i++){
      const star = theme==="trang" || i%3===0;
      const shape = star ? "glint" : theme==="hoi-an-doc" ? "lantern" : "petal";
      const item = layer("span",shape);
      const side = i%2 ? "right" : "left";
      item.style[side] = pct(random(.4,outside?7:8));
      const length = star ? random(2,4) : random(8,16);
      item.style.setProperty("--speed",seconds(length));
      item.style.setProperty("--delay",seconds(-Math.random()*length));
      item.style.setProperty("--turn",random(-36,36)+"deg");
      item.style.setProperty("--sway",random(6,18)+"px");
      item.style.setProperty("--size",random(.5,1.05).toFixed(2));
      if(star) item.style.top = pct(random(4,96));
      items.push(item);
    }
    if(theme==="trang") {
      for(let i=0;i<2;i++){
        const tail = layer("span","comet");
        tail.style.left = i?"41%":"77%";
        tail.style.top = i?"-2%":"3%";
        tail.style.animationDelay = i?"-1s":"-4s";
        items.push(tail);
      }
    }
    host.replaceChildren(...items);
  }

  function ornaments(){
    populate(drift,lean?8:22,true);
    populate(border,lean?6:14,false);
  }
  window.addEventListener("tet-lean",()=>{
    lean=true;
    root.setAttribute("data-lean","");
    if(theme)ornaments();
  },{once:true});

  function themeChange(key) {
    if(theme===key) return;
    const first = !theme;
    theme=key;
    palette=themes[key];
    root.dataset.design=key;
    shimmer.style.setProperty("--ink-mask",'url("'+title.src+'")');
    ornaments();
    if(!first && enabled && scene==="studio") {
      stage.classList.remove("turn-card");
      void stage.offsetWidth;
      stage.classList.add("turn-card");
    }
    sync();
  }

  function clear() {
    for(const shell of shells)shell.remove();
    shells.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    bursts = [];
    display.remove();
    display.width = 0;
  }
  function active() {return enabled && !paused && !document.hidden && scene!=="text";}
  function sync() {
    const live=active();
    replay.hidden=!enabled || scene!=="letter";
    if(!live || !theme) {
      drift.remove();
      border.remove();
      shimmer.remove();
      clear();
      return;
    }
    const container=scene==="studio"?document.body:viewer;
    if(drift.parentNode!==container) container.append(drift);
    if(scene==="envelope") {
      border.remove();
      shimmer.remove();
    } else {
      const parent = scene==="studio" ? stage : reading;
      if(shimmer.parentNode!==parent) parent.append(border,shimmer);
    }
  }
  document.addEventListener("visibilitychange",sync);
  window.addEventListener("resize",clear);

  // The large transparent layer is allocated only while a burst is visible.
  function setup() {
    if(display.isConnected) return;
    const ratio=Math.min(lean?1:1.5,devicePixelRatio,1800/Math.max(innerWidth,innerHeight),
      lean?Math.sqrt(420000/(innerWidth*innerHeight)):Infinity);
    display.width=Math.round(innerWidth*ratio);
    display.height=Math.round(innerHeight*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.lineCap="round";
    viewer.append(display);
  }
  // On slower devices draw each burst just once. The browser can animate
  // these small transparent squares without clearing a screen-sized canvas.
  function flyShell(x,y,radius,delay,duration,sparks){
    const shell=layer("canvas","sky-show");
    const size=Math.ceil(radius*2.2+8);
    shell.width=shell.height=size;
    shell.style.cssText=`inset:auto;left:${x-size/2}px;top:${y-size/2}px;width:${size}px;height:${size}px`;
    const pen=shell.getContext("2d");
    pen.translate(size/2,size/2);
    pen.lineCap="round";
    for(const s of sparks){
      pen.strokeStyle=pen.fillStyle=s.color;
      pen.lineWidth=s.width;
      pen.beginPath();pen.moveTo(s.dx*.85,s.dy*.85);pen.lineTo(s.dx,s.dy);pen.stroke();
      pen.beginPath();pen.arc(s.dx,s.dy,s.width,0,tau);pen.fill();
    }
    shells.add(shell);
    viewer.append(shell);
    const flight=shell.animate(Array.from({length:11},(_,i)=>{
      const t=i/10;
      return {transform:`translateY(${.48*radius*t*t}px) scale(${1-(1-t)**3})`,
        opacity:Math.min(1,(1-t)*1.7)};
    }),{duration,delay,fill:"both"});
    flight.onfinish=()=>{shells.delete(shell);shell.remove();};
  }
  function burst(x,y,radius,delay,small=false) {
    if(!active() || !ctx || !viewer.open || bursts.length+shells.size>=(lean?5:8)) return;
    const count=lean?(small?12:24):small?22:innerWidth<600?48:74;
    const color = palette[Math.floor(random(0,palette.length))];
    const sparks=Array.from({length:count},(_,i)=>{
      const a=tau*i/count+random(-.035,.035);
      const reach=radius*(i%3===0?random(.35,.68):random(.72,1.1));
      return {dx:Math.cos(a)*reach,dy:Math.sin(a)*reach,
        color:i%3?color:palette[i%4],width:random(.9,2.3),phase:random(0,tau)};
    });
    const duration=small?750:1450;
    if(lean && display.animate){flyShell(x,y,radius,delay,duration,sparks);return;}
    setup();
    bursts.push({x,y,start:performance.now()+delay,duration,sparks,radius});
    if(!frame) frame=requestAnimationFrame(draw);
  }
  function draw(now) {
    frame=0;
    if(!active() || !viewer.open) {clear();return;}
    if(now-lastPaint<(lean?31:15)){frame=requestAnimationFrame(draw);return;}
    lastPaint=now;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    bursts=bursts.filter(b=>now<b.start+b.duration);
    for(const b of bursts) {
      const t=(now-b.start)/b.duration;
      if(t<0) continue;
      const trail=Math.max(0,t-.072);
      const d=1-(1-t)**3, prev=1-(1-trail)**3;
      const fall=.48*b.radius*t*t, oldFall=.48*b.radius*trail*trail;
      for(const s of b.sparks){
        const x=b.x+s.dx*d, y=b.y+s.dy*d+fall;
        ctx.globalAlpha=Math.min(1,(1-t)*1.7)*(.76+.24*Math.cos(24*t+s.phase));
        ctx.lineWidth=s.width;
        ctx.strokeStyle=s.color;
        ctx.beginPath();
        ctx.moveTo(b.x+s.dx*prev,b.y+s.dy*prev+oldFall);
        ctx.lineTo(x,y);ctx.stroke();
        ctx.fillStyle=s.color;
        ctx.beginPath();ctx.arc(x,y,s.width,0,tau);ctx.fill();
      }
    }
    if(bursts.length) frame=requestAnimationFrame(draw);
    else clear();
  }
  function celebrate() {
    if(!active() || scene!=="letter") return;
    clear();
    const rect=reading.getBoundingClientRect();
    const spread=Math.min(innerHeight*.18,innerWidth*.21,162);
    const x=Math.max(spread*.45,rect.left*.58);
    // Leave the central text unobstructed, even on narrow phones.
    burst(x,innerHeight*.28,spread,0);
    burst(innerWidth-x,innerHeight*.23,spread*.9,210);
    burst(innerWidth-x,innerHeight*.67,spread,510);
    burst(x,innerHeight*.72,spread*.82,740);
    if(!lean)burst(innerWidth*.5,Math.max(0,rect.top-14),spread*.68,940);
  }
  viewer.addEventListener("click",event=>{
    if(!active() || event.target.closest("button,a,input,textarea") || event.detail===0) return;
    burst(event.clientX,event.clientY,Math.min(innerWidth*.16,96),0,true);
  });
  return {
    lettering(y,width) {
      shimmer.style.top=pct(100*y);
      shimmer.style.width=pct(100*width);
    },
    theme:themeChange,
    enable(on){ enabled=on;sync(); },
    scene(next){clear();scene=next;sync();},
    pause(value){paused=value;sync();},
    unseal(){
      const seal=viewer.querySelector(".seal").getBoundingClientRect();
      burst(seal.x+seal.width/2,seal.y+seal.height/2,seal.width*1.7,0,true);
    },
    celebrate
  };
}
