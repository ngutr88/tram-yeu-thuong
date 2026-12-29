"use strict";

// Draw a burst once at a reference radius. Reuse those pixels for each frame,
// including the moving, vertically compressed highlights below the skyline.
const radius=136, side=344, artwork=new Map(), glows=new Map(), active=[];
let ctx,w,h,horizon,frame=0;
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
  const rays=new OffscreenCanvas(side,side), water=new OffscreenCanvas(side,58);
  const pen=rays.getContext("2d"), river=water.getContext("2d");
  pen.translate(side/2,side/2);
  river.translate(side/2,29);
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
  return {rays,water};
}
function draw(now){
  ctx.clearRect(0,0,w,h);
  while(active.length && now-active[0].start>=1800)active.shift();
  for(let i=0;i<active.length;i++){
    const b=active[i], t=Math.max(0,(now-b.start)/1000);
    if(t>=1.8)continue;
    const scale=(1-Math.exp(-2.65*t))*b.size/radius;
    const d=side*scale, y=b.y+24*t*t;
    const left=b.x-d/2;
    ctx.globalAlpha=(1-t/1.8)*(.94+.06*Math.cos(17*t));
    ctx.drawImage(b.rays,left,y-d/2,d,d);
    ctx.globalAlpha*=.46;
    const ripple=5*Math.sin(t*9);
    ctx.drawImage(b.water,left+ripple,horizon+(horizon-y)*.16-29*scale,d,58*scale);
  }
  frame=active.length?requestAnimationFrame(draw):0;
}
self.onmessage=({data})=>{
  if(data.canvas){
    ctx=data.canvas.getContext("2d");
    w=data.width;h=data.height;horizon=data.horizon;
    ctx.scale(data.canvas.width/w,data.canvas.height/h);
    self.postMessage(typeof requestAnimationFrame==="function"?"ready":"unsupported");
    return;
  }
  const {key,points,x,y,size,age}=data;
  if(points)artwork.set(key,paintShell(points));
  if(active.length>=5)active.shift();
  active.push({...artwork.get(key),x,y,size,start:performance.now()-age*1000});
  if(!frame)frame=requestAnimationFrame(draw);
};
