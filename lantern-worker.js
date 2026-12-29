"use strict";

// Rotate the same full-resolution artwork around the top of the cord.
let pen,image,pad,angle,frame;
function sway(now){
  const t=-Math.cos(now*Math.PI/4800)*Math.PI/36;
  // Near a turning point consecutive poses cover the same subpixel.
  if(angle===undefined || Math.abs(angle-t)*(image.height-2*pad)>.45){
    const x=image.width/2,c=Math.cos(t),s=Math.sin(t);
    pen.resetTransform();
    pen.clearRect(0,0,image.width,image.height);
    pen.setTransform(c,s,-s,c,x,pad);
    pen.drawImage(image,-x,-pad);
    if(angle===undefined)self.postMessage("ready");
    angle=t;
  }
  frame=requestAnimationFrame(sway);
}
self.onmessage=({data})=>{
  if(data.canvas){
    pen=data.canvas.getContext("2d");
    image=data.image;
    pad=data.pad;
  }
  if(data.paused){
    cancelAnimationFrame(frame);
    frame=undefined;
  }else if(frame===undefined)sway(performance.now());
};
