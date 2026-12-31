"use strict";

// Draw a burst once at a reference radius. Reuse those pixels for each frame,
// including the moving, vertically compressed highlights below the skyline.
const radius=136, artwork=new Map(), glows=new Map(), active=[];
let ctx,w,h,horizon,sx,sy,frame=0;
function glow(color){
  if(!glows.has(color)){
    const sprite=new OffscreenCanvas(24,24), pen=sprite.getContext("2d");
    const gradient=pen.createRadialGradient(12,12,0,12,12,12);
    gradient.addColorStop(0,"#fff");
    gradient.addColorStop(.14,color+"b0");
    gradient.addColorStop(.42,color+"37");
    gradient.addColorStop(1,color+"00");
    pen.fillStyle=gradient;
    pen.fillRect(0,0,24,24);
    glows.set(color,sprite);
  }
  return glows.get(color);
}
function paintShell(points){
  // Keep the full glow and a guard pixel for bilinear sampling. The outline
  // is often much shorter than it is wide (for example the ringed planet).
  let left=0,right=0,top=0,bottom=0;
  for(const [vx,vy] of points){
    left=Math.min(left,vx);right=Math.max(right,vx);
    top=Math.min(top,vy);bottom=Math.max(bottom,vy);
  }
  const x0=Math.floor(left*radius)-12,y0=Math.floor(top*radius)-12;
  const width=Math.ceil(right*radius)+12-x0,height=Math.ceil(bottom*radius)+12-y0;
  const waterTop=Math.floor(-bottom*radius*.16)-2;
  const rays=new OffscreenCanvas(width,height);
  const water=new OffscreenCanvas(width,Math.ceil(-top*radius*.16)+3-waterTop);
  const pen=rays.getContext("2d"), river=water.getContext("2d");
  pen.translate(-x0,-y0);
  river.translate(-x0,-waterTop);
  pen.lineCap="round";
  pen.lineWidth=1.8;
  for(const [vx,vy,color] of points){
    const x=vx*radius,y=vy*radius;
    pen.strokeStyle=color;
    pen.beginPath();
    pen.moveTo(x*.89,y*.89);pen.lineTo(x,y);pen.stroke();
    pen.drawImage(glow(color),x-11,y-11,22,22);
    pen.fillStyle="#fff7d6";pen.fillRect(x-1,y-1,2,2);
    river.fillStyle=color;
    river.fillRect(x,-y*.16,3+Math.random()*7,1);
  }
  return {rays,water,x0,y0,waterTop};
}
// Each worker owns a surface and receives only the reusable bitmaps it draws.
const sprites=new Map(), effects=[];
let sky,paused=false;
// Install each sprite's complete transform in one call. Keep the unrotated
// scale for the fireworks and text, including non-integer pixel densities.
function place(x,y,angle,dir=1){
  const c=Math.cos(angle),s=Math.sin(angle);
  ctx.setTransform(sx*c*dir,sy*s,-sx*s*dir,sy*c,sx*x,sy*y);
}
function restoreScale(){
  ctx.setTransform(sx,0,0,sy,0,0);
}
function drawSky(now){
  for(const s of sky.stars){
    ctx.globalAlpha=.54-.42*Math.cos(Math.PI*(now+590*s.phase)/1850);
    ctx.drawImage(glow("#fff2c9"),s.x-s.size/2,s.y-s.size/2,s.size,s.size);
  }
  for(const l of sky.lanterns){
    const t=(now*.001*l.speed+l.offset)%1;
    const wave=Math.sin(t*.67/l.speed+l.offset*18);
    place(l.x*w+wave*Math.min(20,w*.03),(.75-.78*t)*h,wave*.16);
    ctx.globalAlpha=.55*Math.min(1,t*8,(1-t)*8);
    ctx.drawImage(sprites.get("lantern"),-l.size/2,-l.size/2,l.size,l.size);
  }
  for(const b of sky.flowers){
    drawFlower(b,.5-.5*Math.cos(Math.PI*(now+b.offset)/7500),.9);
  }
  restoreScale();
  const t=(now%7500)/1275;
  if(t<1){
    ctx.globalAlpha=Math.min(1,t*2,(1-t)*2);
    ctx.drawImage(sprites.get("comet"),.8*w-14-t*Math.min(w*.6,580),.055*h-64+t*Math.min(h*.26,205),138,78);
  }
}
function drawFlower(b,t,alpha){
  const dx=Math.min(36,w*.05)*(b.x<w/2?1:-1);
  place(b.x+t*dx,b.y+3*Math.sin(t*3*Math.PI),.052*Math.sin(t*Math.PI*2));
  ctx.globalAlpha=alpha;
  ctx.drawImage(sprites.get("lotus"),-b.size*.5,-b.size*.58,b.size,b.size*.9);
}
function paintRings(){
  const trail=ctx.createLinearGradient(0,0,0,24);
  trail.addColorStop(0,"#fffde1");trail.addColorStop(.5,"#ffc054");trail.addColorStop(1,"#ffc05400");
  sprites.set("trail",trail);
  const dial=new OffscreenCanvas(240,240),pen=dial.getContext("2d");
  pen.translate(120,120);
  pen.strokeStyle="#ffe899";pen.lineWidth=4;pen.setLineDash([12,12]);
  pen.shadowColor="#ffb94b";pen.shadowBlur=22;
  pen.beginPath();pen.arc(0,0,72,0,Math.PI*2);pen.stroke();pen.stroke();
  pen.fillStyle="#fff4b1";
  pen.beginPath();
  for(let i=0;i<8;i++){
    const r=i%2?5:21;
    pen.lineTo(r*Math.cos(i*Math.PI/4),-72+r*Math.sin(i*Math.PI/4));
  }
  pen.fill();
  sprites.set("charge",dial);
  const ripple=new OffscreenCanvas(284,96),water=ripple.getContext("2d");
  water.strokeStyle="#ffdfa4";water.lineWidth=3;
  water.shadowColor="#ffae56";water.shadowBlur=15;
  water.beginPath();water.ellipse(142,48,104,17,0,0,Math.PI*2);water.stroke();
  sprites.set("ring",ripple);
}
function splash(x,y,t){
  if(t<0 || t>=1)return;
  const s=.15+1.5*t;
  ctx.globalAlpha=1-t;
  ctx.drawImage(sprites.get("ring"),x-71*s,y-24*s,142*s,48*s);
}
function drawKoi(b,age){
  const {start,span,dir,size,water,jump}=b;
  const t=age/1590;
  splash(start,water+size*.1,age/670);
  splash(start+dir*span,water+size*.1,(age-1440)/670);
  for(let i=1;i<=3;i++){
    const u=i/4,fall=(age-1590*u-135)/640;
    if(fall<0 || fall>1)continue;
    const d=30-16*fall;
    ctx.globalAlpha=1-fall;
    const x=start+dir*u*span,y=water+size*.15-4*jump*u*(1-u)+60*fall;
    ctx.drawImage(glow("#ffc051"),x-d/2,y-d/2,d,d);
    ctx.fillStyle="#fffadb";
    ctx.fillRect(x-1.6,y-1.6,3.2,3.2);
  }
  if(t>=1)return;
  place(start+dir*t*span,water+size*.151-4*jump*t*(1-t),Math.atan2(4*jump*(2*t-1),span),dir);
  ctx.globalAlpha=Math.min(1,9*t,9*(1-t));
  ctx.drawImage(sprites.get("koi"),-size/2,-size*.28125,size,size*.5625);
  restoreScale();
}
function drawEffect(b,age){
  const image=sprites.get(b.effect);
  if(b.frames){
    const t=age/b.duration;
    while(b.frames[b.step+1][0]<t)b.step++;
    const a=b.frames[b.step],z=b.frames[b.step+1];
    const u=(t-a[0])/(z[0]-a[0]),v=1-u;
    const scale=v*a[4]+u*z[4],width=b.width*scale,height=b.height*scale;
    ctx.globalAlpha=v*a[1]+u*z[1];
    const x=b.x+v*a[2]+u*z[2],y=b.y+v*a[3]+u*z[3];
    if(b.effect==="moon" && b.step===2 && Math.abs(image.width-width*sx)<1){
      // The rabbit rests on its cloud between the entrance and exit.
      ctx.setTransform(1,0,0,1,0,0);
      ctx.drawImage(image,Math.round((x-width/2)*sx),Math.round((y-height/2)*sy));
    }else{
      place(x,y,(v*a[5]+u*z[5])*Math.PI/180);
      ctx.drawImage(image,-width/2,-height/2,width,height);
    }
    restoreScale();
    return;
  }
  switch(b.effect){
    case "trail":{
      const t=age/b.duration;
      const y=b.y+(horizon-b.y)*(1-t)**1.55;
      if(partial)dirty.push(b.x,y,2,24);
      ctx.setTransform(sx,0,0,sy,sx*b.x,sy*y);
      ctx.globalAlpha=1;
      ctx.fillStyle=image;
      ctx.fillRect(0,0,2,24);
      restoreScale();
      break;
    }
    case "koi":
      drawKoi(b,age);
      break;
    case "charge":{
      const t=age/520,d=120*(.45+1.1*t);
      place(b.x,b.y,t*2.7);
      ctx.globalAlpha=1;
      ctx.drawImage(image,-d/2,-d/2,d,d);
      restoreScale();
      break;
    }
    case "lotus":{
      const t=.5-.5*Math.cos(Math.PI*age/4600);
      splash(b.x,b.y,age/1050);
      drawFlower(b,t,Math.min(1,4*t,4*(1-t)));
      restoreScale();
      break;
    }
  }
}
const lifetimes={charge:520,koi:2110,lotus:4600};
// Draw a segment only when the pointer moves. Composite just the inked
// rectangle, then release the scratch canvas as soon as the trail fades.
let ink;
function trace(data){
  const {x,y}=data;
  if(data.start){
    const canvas=ink?.canvas || new OffscreenCanvas(w,horizon);
    const pen=canvas.getContext("2d");
    pen.clearRect(0,0,w,horizon);
    pen.strokeStyle="#ffe5aecc";
    ink={canvas,pen,x,y,left:x,right:x,top:y,bottom:y};
  }else if(!ink)return;
  else if(data.duration){
    ink.start=performance.now();ink.duration=data.duration;
    return;
  }else{
    const {pen}=ink;
    pen.beginPath();pen.moveTo(ink.x,ink.y);pen.lineTo(x,y);pen.stroke();
    ink.left=Math.min(ink.left,x);ink.right=Math.max(ink.right,x);
    ink.top=Math.min(ink.top,y);ink.bottom=Math.max(ink.bottom,y);
    ink.x=x;ink.y=y;
  }
  ink.pen.drawImage(sprites.get("stroke"),x-16,y-16);
}
function drawInk(now){
  const t=ink.duration?(now-ink.start)/ink.duration:0;
  if(t>=1){ink=null;return;}
  const x=Math.max(0,Math.floor(ink.left)-16),y=Math.max(0,Math.floor(ink.top)-16);
  const width=Math.min(w,Math.ceil(ink.right)+16)-x;
  const height=Math.min(horizon,Math.ceil(ink.bottom)+16)-y;
  ctx.globalAlpha=Math.min(1,(1-t)/.54);
  ctx.drawImage(ink.canvas,x,y,width,height,x,y,width,height);
}
function startEffect(data){
  if(data.effect==="stroke"){
    trace(data);
    if(!paused && !frame)frame=requestAnimationFrame(draw);
    return;
  }
  const now=performance.now();
  if(data.effect==="cancelCharge"){
    const index=effects.findIndex(b=>b.effect==="charge");
    if(index>=0)effects.splice(index,1);
    return;
  }
  if(data.effect==="lotus" && effects.filter(b=>b.effect==="lotus").length>=5)return;
  if(data.effect==="koi" && effects.some(b=>b.effect==="koi" && now-b.at<1590))return;
  effects.push({...data,at:now,step:0});
  if(!paused && !frame)frame=requestAnimationFrame(draw);
}
// Limit full-surface redraws on the lean renderer. Positions use elapsed
// time, so a skipped frame never delays a burst or its reflection.
let nextPaint=0,burstRate=30;
// Keep the previous frame's bounds even if a shell expired or was displaced
// by a tap. Leave two physical pixels around each scaled image for filtering.
const dirty=[];
let partial=false,fullClear=false,guard=0;
function clearPrevious(){
  if(!partial || fullClear){
    ctx.clearRect(0,0,w,h);
  }else{
    for(let i=0;i<dirty.length;i+=4){
      ctx.clearRect(dirty[i]-guard,dirty[i+1]-guard,dirty[i+2]+2*guard,dirty[i+3]+2*guard);
    }
  }
  dirty.length=0;
  // Freehand drawing and rotating illustrations may span the whole screen.
  fullClear=partial && (!!ink || effects.some(b=>b.effect!=="trail"));
}
function draw(now){
  if(now<nextPaint-1){frame=requestAnimationFrame(draw);return;}
  const fps=active.length || effects.length || ink?burstRate:20;
  const interval=1000/fps;
  if(now-nextPaint>=interval)nextPaint=now;
  nextPaint+=interval;
  clearPrevious();
  if(sky)drawSky(now);
  while(active.length && now-active[0].start>=1800)active.shift();
  for(let i=0;i<active.length;i++){
    const b=active[i], t=Math.max(0,(now-b.start)/1000);
    if(t>=1.8)continue;
    const scale=(1-Math.exp(-2.65*t))*b.size/radius;
    const d=b.rays.width*scale, y=b.y+24*t*t;
    const left=b.x+b.x0*scale,top=y+b.y0*scale;
    const waterX=left+5*Math.sin(t*9),waterY=horizon+(horizon-y)*.16+b.waterTop*scale;
    const height=b.rays.height*scale,waterHeight=b.water.height*scale;
    if(partial)dirty.push(left,top,d,height,waterX,waterY,d,waterHeight);
    ctx.globalAlpha=(1-t/1.8)*(.94+.06*Math.cos(17*t));
    ctx.drawImage(b.rays,left,top,d,height);
    ctx.globalAlpha*=.46;
    ctx.drawImage(b.water,waterX,waterY,d,waterHeight);
  }
  let alive=0;
  for(const effect of effects){
    const age=Math.max(0,now-effect.at);
    if(age>=(effect.duration??lifetimes[effect.effect]))continue;
    drawEffect(effect,age);
    effects[alive++]=effect;
  }
  effects.length=alive;
  if(ink)drawInk(now);
  frame=sky || active.length || alive || ink?.duration?requestAnimationFrame(draw):0;
}
self.onmessage=({data})=>{
  if(data.canvas){
    if(data.lowPower)burstRate=24;
    ctx=data.canvas.getContext("2d");
    w=data.width;h=data.height;horizon=data.horizon;
    sx=data.canvas.width/w;sy=data.canvas.height/h;
    partial=!!data.lowPower;
    guard=2/Math.min(sx,sy);
    restoreScale();
    if(!data.overlay)paintRings();
    self.postMessage(typeof requestAnimationFrame==="function"?"ready":"unsupported");
    return;
  }
  if(data.sprite){sprites.set(data.sprite,data.bitmap);return;}
  if(data.sky){sky=data.sky;partial=false;}
  if(data.paused!==undefined)paused=data.paused;
  if(data.sky || data.paused!==undefined){
    if(paused){cancelAnimationFrame(frame);frame=0;nextPaint=0;}
    else if(!frame)frame=requestAnimationFrame(draw);
    return;
  }
  if(data.effect){
    if(data.effect!=="stroke" || data.start)nextPaint=0;
    startEffect(data);
    return;
  }
  const {key,points,x,y,size,age}=data;
  if(points)artwork.set(key,paintShell(points));
  if(data.prepare)return;
  nextPaint=0;
  if(active.length>=5)active.shift();
  active.push({...artwork.get(key),x,y,size,start:performance.now()-age*1000});
  if(!paused && !frame)frame=requestAnimationFrame(draw);
};
