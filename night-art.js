"use strict";

function createNightArt(sky,lights,surprises,playEffect,bloom,tapSky){
  const patterns=["heart","star","butterfly","planet","bloom","round"];
  const tau=Math.PI*2;
  const gold="#fff2c9",pink="#ff90cf",blue="#90e8ff";
  let w,h,water,lean,show,stroke,pressed;
  const flowers=[];

  // Exactly 100 samples per silhouette, shared by all three firework renderers.
  function point(shape,i){
    if(shape==="heart"){
      const a=i*tau/100,r=i%4===0?.64:1;
      return [r*Math.sin(a)**3,-r*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a)+2)/16,
        i%4===0 || i%7===0?gold:pink];
    }
    if(shape==="star"){
      const k=i%10/10,n=Math.floor(i/10);
      const a=n*tau/10-Math.PI/2,b=a+tau/10;
      const r=n%2?.46:1,s=n%2?1:.46;
      return [(1-k)*r*Math.cos(a)+k*s*Math.cos(b),
        (1-k)*r*Math.sin(a)+k*s*Math.sin(b),i%5?"#ffd48d":gold];
    }
    if(shape==="planet"){
      if(i<52){
        const a=tau*i/52;
        return [.59*Math.cos(a),.59*Math.sin(a),i%4?blue:gold];
      }
      const a=tau*(i-52)/48, x=1.09*Math.cos(a),y=.2*Math.sin(a);
      return [.94*x+.34*y,-.34*x+.94*y,i%3?"#f5bdff":gold];
    }
    const side=i<50?-1:1, j=i%50;
    if(j>=44)return [side*(j-44)*.043,-.19-(j-44)*.069,gold];
    const upper=j<24, t=Math.PI*(upper?j/24:(j-24)/20);
    const radius=Math.sin(t);
    const x=radius*(upper?.82:.61), y=radius*(upper?-.61:.55)+.35*Math.sin(2*t);
    return [side*x,y,j%6===0?gold:upper?pink:"#f5bdff"];
  }

  // Paint narrow strands of light once. On slower devices they become part
  // of the skyline rather than a separate full-width animated surface.
  function aurora(bg,still){
    const ribbon=document.createElement("canvas");
    ribbon.width=540;ribbon.height=196;
    const pen=ribbon.getContext("2d");
    for(let i=0;i<540;i++){
      const t=i/540;
      const wave=Math.sin(t*8+.4)*32+Math.sin(t*17)*11;
      const y=108+wave;
      const tint=t<.55?"#66dcec":"#fa88c9";
      const fade=pen.createLinearGradient(0,y-105,0,y+20);
      fade.addColorStop(0,"#a388ff00");
      fade.addColorStop(.58,"#a388ff40");
      fade.addColorStop(.81,tint+"92");
      fade.addColorStop(.85,tint+"b2");
      fade.addColorStop(1,tint+"00");
      pen.globalAlpha=(.42+.12*Math.sin(i*.27)+.14*Math.random())*Math.min(1,Math.abs(t-.55)*7);
      pen.fillStyle=fade;
      pen.fillRect(i,y-105,1,125);
    }
    if(lean || still){
      bg.save();bg.globalAlpha=.72;
      bg.drawImage(ribbon,-.1*w,0,w*1.2,h*.52);bg.restore();
    }else{
      ribbon.className="aurora";
      lights.append(ribbon);
    }
  }

  // A small floating lotus with a candle, folded paper petals and broken light on the water.
  const lotus=document.createElementNS("http://www.w3.org/2000/svg","svg");
  lotus.setAttribute("viewBox","0 0 100 90");
  lotus.innerHTML=`
    <ellipse cx="50" cy="58" rx="47" ry="6" fill="none" stroke="#ffd296" stroke-opacity=".45"/>
    <g fill="#ffb658" opacity=".58">
      <path d="M25 62h50l-15 3H39zm6 6h34l-6 2H42zm12 6h18l-3 2H47zm0 6h11l-2 2h-6z"/>
    </g>
    <circle cx="50" cy="32" r="30" fill="#ff8f36" opacity=".10"/>
    <circle cx="50" cy="32" r="19" fill="#ffac46" opacity=".14"/>
    <path d="M50 54Q26 51 24 24Q44 26 50 42Q56 26 76 24Q74 51 50 54" fill="#ff876e"/>
    <path class="flame" d="M50 38Q38 35 50 10Q62 32 50 38" fill="#ffdb6b"/>
    <path d="M50 38Q44 34 50 22Q56 34 50 38" fill="#fffadc"/>
    <path d="M13 38Q32 37 50 51Q68 37 87 38L72 55Q50 64 28 55Z" fill="#ee4664" stroke="#ffb280"/>
    <path d="M50 59Q37 50 33 37L50 42L67 37Q63 50 50 59" fill="#ffb456"/>
    <path d="M50 58L39 49L50 36L61 49Z" fill="#ffeb9e"/>
  `;
  function floatLotus(x,y,size,delay,temporary){
    const flower=lotus.cloneNode(true);
    flower.classList.add("lotus");
    if(!lean)flower.classList.add("flame-lit");
    flower.style.cssText=`width:${size}px;left:${x-size/2}px;top:${y-size*.58}px`;
    lights.append(flower);
    const dx=Math.min(36,w*.05)*(x<w/2?1:-1);
    const frames=[0,.25,.5,.75,1].map(t=>({
      transform:`translate(${dx*t}px,${3*Math.sin(t*3*Math.PI)}px) rotate(${3*Math.sin(t*tau)}deg)`,
      opacity:temporary?Math.min(1,4*t,4*(1-t)):.9
    }));
    const drift=flower.animate(frames,{duration:temporary?4600:7500,delay,
      iterations:temporary?1:Infinity,direction:"alternate",easing:"ease-in-out"});
    if(temporary)drift.onfinish=()=>flower.remove();
  }
  let recentLotus;
  function release(x,y){
    const now=performance.now();
    if(recentLotus && now-recentLotus.time<760 && Math.abs(recentLotus.x-x)<Math.min(50,w*.12))return;
    recentLotus={x,time:now};
    if(sky.animate)surprises.koi(x,water,show);
    if(!sky.animate || lights.querySelectorAll(".lotus").length>=7)return;
    const surface=Math.max(show && w<640?h*.968:water+8,Math.min(h-12,y));
    if(playEffect("lotus",{x,y:surface,size:Math.min(68,w*.14)}))return;
    const ring=document.createElement("span");
    ring.style.cssText=`position:absolute;left:${x-50}px;top:${surface-9}px;width:100px;height:18px;border:1px solid #ffdc93;border-radius:50%`;
    lights.append(ring);
    ring.animate([{transform:"scale(.15)",opacity:1},{transform:"scale(1.7)",opacity:0}],
      {duration:1050,easing:"ease-out"}).onfinish=()=>ring.remove();
    floatLotus(x,surface,Math.min(68,w*.14),0,true);
  }

  // Send short line segments to the illustration layer when available.
  // Keep the original in-page canvas for the single-thread fallback.
  function begin(e){
    if(!e.isPrimary || e.button!==0)return;
    pressed=e.pointerId;
    if(!show || e.clientY>=water)return;
    const x=e.clientX,y=e.clientY;
    stroke={id:e.pointerId,x,y,x0:x,y0:y,left:x,right:x,top:y,bottom:y,area:0};
    surprises.charge(e.clientX,e.clientY,()=>{
      stroke.granted=true;
    });
    if(!sky.hasPointerCapture(e.pointerId))sky.setPointerCapture(e.pointerId);
  }
  const sparkle=document.createElement("canvas");
  sparkle.width=sparkle.height=32;
  function paintStar(pen,x,y){
    pen.shadowColor="#ffba52";pen.shadowBlur=6;
    pen.fillStyle="#fff6c9";
    pen.beginPath();
    for(let k=0;k<8;k++){
      const a=k*tau/8, r=k%2?1.9:6;
      pen.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
    }
    pen.fill();
    pen.fillStyle="#ffd988";
    pen.fillRect(x-8,y+5,2,2);
  }
  paintStar(sparkle.getContext("2d"),16,16);
  function move(e){
    if(!stroke || stroke.id!==e.pointerId || stroke.granted)return;
    const x=e.clientX,y=Math.min(e.clientY,water);
    if(Math.hypot(x-stroke.x,y-stroke.y)<(lean?29:22))return;
    if(!stroke.pen && !stroke.remote){
      surprises.cancelCharge();
      stroke.remote=playEffect("stroke",{start:true,x:stroke.x,y:stroke.y});
    }
    if(!stroke.remote && !stroke.pen){
      lights.querySelector(".constellation")?.remove();
      const canvas=document.createElement("canvas");
      canvas.className="constellation";canvas.width=w;canvas.height=water;
      canvas.style.cssText="left:0;top:0";lights.append(canvas);
      stroke.pen=canvas.getContext("2d");
      stroke.pen.strokeStyle="#ffe5aecc";
      stroke.pen.drawImage(sparkle,stroke.x-16,stroke.y-16);
    }
    if(stroke.remote)playEffect("stroke",{x,y});
    else{
      const pen=stroke.pen;
      pen.beginPath();pen.moveTo(stroke.x,stroke.y);pen.lineTo(x,y);pen.stroke();
      pen.drawImage(sparkle,x-16,y-16);
    }
    // Signed polygon area distinguishes a loop from a line traced back and forth.
    stroke.area+=(stroke.x-stroke.x0)*(y-stroke.y0)-(stroke.y-stroke.y0)*(x-stroke.x0);
    stroke.left=Math.min(stroke.left,x);stroke.right=Math.max(stroke.right,x);
    stroke.top=Math.min(stroke.top,y);stroke.bottom=Math.max(stroke.bottom,y);
    stroke.x=x;stroke.y=y;
  }
  function end(e){
    if(e.pointerId!==pressed)return;
    pressed=null;
    if(!stroke){
      if(e.type==="pointerup")tapSky(e);
      return;
    }
    surprises.cancelCharge();
    if(!stroke.pen && !stroke.remote){
      const tap=!stroke.granted && e.type==="pointerup";
      stroke=null;
      if(tap)tapSky(e);
      return;
    }
    const canvas=stroke.pen?.canvas;
    let flowering=false;
    if(e.type==="pointerup"){
      const {x0,y0,left,right,top,bottom,area}=stroke;
      const dx=right-left,dy=bottom-top;
      const closed=Math.hypot(e.clientX-x0,e.clientY-y0)<Math.max(46,Math.min(dx,dy)*.46);
      if(closed && Math.min(dx,dy)>52 && Math.abs(area)>dx*dy*.7){
        bloom((left+right)/2,(top+bottom)/2,Math.max(dx,dy));
        flowering=true;
      }
    }
    const duration=flowering?520:1750;
    if(stroke.remote)playEffect("stroke",{duration});
    stroke=null;
    if(canvas)canvas.animate([{opacity:1},{opacity:1,offset:.46},{opacity:0}],
      {duration}).onfinish=()=>canvas.remove();
  }
  // Resolve a tap, hold or drawing on the same release. Some browsers
  // suppress the click after drawing, so only use it for non-pointer input.
  sky.addEventListener("pointerdown",begin,{passive:true});
  sky.addEventListener("pointermove",move,{passive:true});
  for(const type of ["pointerup","pointercancel","lostpointercapture"]){
    sky.addEventListener(type,end,{passive:true});
  }
  sky.onclick=e=>{if(!window.PointerEvent || e.detail===0)tapSky(e);};
  sky.addEventListener("contextmenu",e=>{if(show)e.preventDefault();});
  return {
    point,release,lotus,flowers,sparkle,
    finale:i=>patterns[Math.abs(i)%patterns.length],
    randomShape:()=>Math.random()<.54?"round":patterns[Math.floor(Math.random()*patterns.length)],
    reset(){
      flowers.length=0;
      recentLotus=null;
      surprises.reset();
      if(stroke && sky.hasPointerCapture(stroke.id))sky.releasePointerCapture(stroke.id);
      stroke=null;pressed=null;show=false;sky.classList.remove("drawing");
    },
    decorate(bg,width,height,horizon,options){
      w=width;h=height;water=horizon;lean=options.lean;
      show=options.show && !options.still && !!sky.animate;
      sky.classList.toggle("drawing",show && document.documentElement.scrollHeight<=h);
      aurora(bg,options.still || !sky.animate);
      if(options.still || !sky.animate || h<480)return;
      const size=Math.min(68,w*.13);
      const positions=show || w<700?[.085,.915]:[.06,.22,.75,.91];
      positions.forEach((v,i)=>{
        const x=v*w,y=h*(show && w<640?.94:i%2?.94:.89),width=size*(i%2?1:.75);
        flowers.push({x,y,size:width,offset:i*1570});
        floatLotus(x,y,width,-i*1570,false);
      });
    }
  };
}
