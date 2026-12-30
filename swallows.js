"use strict";

// Two folded-paper swallows carry the same colours from the letter to the sky.
// Each path is sampled once. The browser interpolates the flight and wing beats.
function flySwallows(stage,scene,lean){
  if(!stage.animate || matchMedia("(prefers-reduced-motion: reduce)").matches ||
     document.documentElement.hasAttribute("data-still"))return;
  const mail=scene==="mail", sky=scene==="sky";
  const duration=mail?900:sky?3600:1210;
  const size=mail?"min(17vw,90px,16vh)":"clamp(52px,15vmin,120px)";
  for(const dir of [1,-1]){
    const [paper,fold,shade]=dir===1?["#fff6c3","#ffca66","#e48836"]:["#ffe7d8","#ff9d93","#d73f65"];
    const bird=document.createElement("div");
    bird.className="swallow";
    bird.setAttribute("aria-hidden","true");
    bird.style.cssText=`position:absolute;pointer-events:none;left:50%;top:50%;width:${size};aspect-ratio:1;z-index:1`;
    bird.innerHTML=`<svg viewBox="0 0 120 120" width="100%" style="overflow:visible;display:block">
      <g fill="${paper}">
        <path d="M-50 75Q-11 78 25 64Q-8 80-50 75" opacity=".65"/>
        <path d="M-27 65l1 5 5 1-5 1-1 5-1-5-5-1 5-1zm28 14 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>
        <circle cx="-40" cy="83" r="1.5"/><circle cx="-16" cy="80" r="1.3"/>
        <path d="M50 62 34 17 79 58Z" fill="${shade}"/>
        <path d="M40 60 8 40 32 65 3 88 64 64Z" fill="${fold}"/>
        <path d="M3 88 32 65 60 62Z" fill="${shade}"/>
        <path d="M30 65 88 44 102 49 114 56 98 55 74 76Z"/>
        <path d="M30 65 87 58 74 76Z" fill="${fold}"/>
        <path d="M74 76 87 58 98 55Z" fill="${shade}"/>
        <path d="M102 49 114 56 98 55Z" fill="${fold}"/>
        <circle cx="94" cy="51" r="1.9" fill="#762544"/>
        <g class="wing" style="transform-origin:66px 63px">
          <path d="M79 62 61 36 6 12 46 67Z"/>
          <path d="M6 12 57 50 79 62 46 67Z" fill="${fold}"/>
          <path d="M6 12 46 67 55 64Z" fill="${shade}"/>
        </g>
      </g></svg>`;
    stage.append(bird);
    const delay=dir===1?0:sky?290:80;
    const steps=lean?12:24;
    const frames=Array.from({length:steps+1},(_,i)=>{
      const t=i/steps;
      let x,y,angle;
      if(mail){
        const u=1-(1-t)**3;
        x=`calc(${-64*(1-u)}vw - ${u} * min(27vw,142px,26vh))`;
        y=`calc(${(1-u)*14}vh - ${u} * min(21vw,110px,19vh) - ${Math.sin(u*Math.PI)*10}vh)`;
        angle=52*u-40;
      }else{
        x=(-68+136*t)+"vw";
        y=(sky?24-51*t-12*Math.sin(2*Math.PI*t):13*Math.cos(Math.PI*t))+dir*6+"vh";
        angle=sky?-18-26*Math.cos(2*Math.PI*t):-20*Math.sin(Math.PI*t);
      }
      return {transform:`translate(-50%,-50%) scaleX(${dir}) translate(${x},${y}) rotate(${angle}deg)`,
        opacity:Math.min(1,t*6,mail?1:(1-t)*6)};
    });
    const flight=bird.animate(frames,{duration,delay,fill:"both"});
    // A rigid paper glider can travel on one composited layer on slow phones.
    if(!lean){
      const beat=270;
      bird.querySelector(".wing").animate([
        {transform:"scaleY(1)"},{transform:"scaleY(-.57) skewX(-12deg)"}
      ],{duration:beat,iterations:mail?Infinity:Math.ceil((duration+delay)/beat),direction:"alternate",easing:"ease-in-out"});
    }
    if(mail){
      bird.querySelector("svg").animate([{transform:"translateY(-4px)"},{transform:"translateY(5px)"}],
        {duration:1100,delay,iterations:Infinity,direction:"alternate",easing:"ease-in-out"});
    }else flight.onfinish=()=>bird.remove();
  }
}
