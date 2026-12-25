"use strict";
// A self-contained presentation shared by the standalone card and the editor.
function playGreeting({name, text, music}, finish, action) {
  const host = document.createElement("div");
  const root = host.attachShadow({mode:"open"});
  root.innerHTML = `
<style>
*{box-sizing:border-box}
dialog{width:100%;height:100%;max-width:none;max-height:none;padding:0;border:0;margin:0;overflow:hidden;background:radial-gradient(ellipse,#300c24,#0b0410 62%,#050208);color:#fff0f6;font:15px system-ui}
dialog[open]{display:grid;place-items:center}
dialog::backdrop{background:#09030a}
canvas{position:absolute;inset:0;width:100%;height:100%;transition:opacity .65s}
button{font:inherit;font-weight:500;cursor:pointer;color:inherit;background:#210f1ee6;border:1px solid #ffc3df59;border-radius:40px;padding:10px 18px;transition:background .2s}
button:focus:not(:focus-visible){outline:none} button:hover,button:focus-visible{background:#602342}
#exit{position:absolute;top:max(16px,env(safe-area-inset-top));right:18px;font:24px/1 Arial;padding:8px;width:42px;z-index:5}
nav{position:absolute;bottom:max(5%,env(safe-area-inset-bottom));display:flex;gap:12px}
#more{background:#ffc3da;color:#52122e;font-weight:650}
#mail{background:none;border:0;padding:0;border-radius:8px;position:relative;animation:arrive .65s both}
#mail svg{width:min(60vw,315px,58vh);display:block;filter:drop-shadow(0 0 28px #fc51953d);animation:float 3s ease-in-out infinite}
#mail span{display:block;margin-top:18px;letter-spacing:.04em}
#flap{transform-origin:150px 66px;transition:transform .4s}
.opening #flap{transform:scaleY(-1)}
.opening #mail{opacity:0;transition:opacity .25s .3s;animation:none;pointer-events:none}
article{width:min(82vw,820px);position:relative;animation:arrive .7s both;isolation:isolate}
article:before,article:after{content:"";position:absolute;inset:0;background:#ffe7ec;border-radius:16px;transform:rotate(-6deg);z-index:-1;box-shadow:0 10px 32px #0003}
article:after{background:#fff6f6;transform:rotate(3deg)}
section{position:relative;display:flex;align-items:center;background:linear-gradient(115deg,#fff,#fff7f5);border-radius:16px;box-shadow:0 12px 42px #4c0d2529;outline:1px dashed #d5869299;outline-offset:-13px;padding:32px 5% 32px 2%;min-height:min(48vh,435px);color:#502335;text-align:center}
.corner{position:absolute;top:0;right:0;width:40px!important;height:40px!important}
.corner.bottom{inset:auto auto 0 0;transform:rotate(180deg)}
section svg{width:29%;flex:none}
main{width:71%;max-height:54dvh;overflow:auto;scrollbar-width:thin;overflow-wrap:anywhere;padding:0 2%}
h1{font:italic 600 clamp(25px,4vw,44px)/1.25 Lora,serif;margin:0;color:#b62347}
h2{font:600 1.08em Lora,serif;margin:15px 0 8px}
p{font:clamp(16px,1.5vw,19px)/1.6 Lora,serif;white-space:pre-line;margin:0}
#rest{visibility:hidden}
.typing #ink:after{content:"";border-right:2px solid #e55878;animation:blink .65s infinite;position:absolute;height:1.4em}
@keyframes blink{50%{opacity:0}}
@keyframes arrive{from{transform:translateY(30px) scale(.55) rotate(-6deg);opacity:0}to{transform:none;opacity:1}}
@keyframes float{50%{transform:translateY(-9px)}}
@media(max-width:650px) and (orientation:portrait){
 article{width:87vw} section{display:block;padding:24px 8% 30px} section svg{width:auto;height:15dvh} main{width:100%;max-height:42dvh} h2{margin:10px 0 6px} nav{bottom:3%} button{font-size:14px;padding:10px 14px}
}
@media(max-height:540px){
 article{width:min(74vw,640px);margin-bottom:5vh} section{padding:20px 5% 20px 2%} section svg{max-height:48dvh} main{max-height:51dvh} nav{bottom:2%} button{font-size:13px;padding:7px 13px} h1{font-size:23px} p{font-size:15px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
<dialog aria-label="Chúc mừng năm mới 2027">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
  <linearGradient id="mai"><stop stop-color="#ffb219"/><stop offset="1" stop-color="#ffeb83"/></linearGradient>
  <linearGradient id="dao"><stop stop-color="#ed4266"/><stop offset="1" stop-color="#ffb5bc"/></linearGradient>
  <g id="petal">
    <path d="M0 2C-8-1-15-15-7-20Q-1-24 5-22C17-19 10-3 0 2" stroke-width=".7"/>
    <path d="M0-1Q-3-8-2-15" stroke="#fff6cd" stroke-opacity=".55" fill="none"/>
  </g>
  <g id="bloom">
    <use href="#petal"/><use href="#petal" transform="rotate(72)"/><use href="#petal" transform="rotate(144)"/>
    <use href="#petal" transform="rotate(216)"/><use href="#petal" transform="rotate(288)"/>
    <circle r="6" fill="#ef7427" stroke="none"/>
    <circle r="8" fill="none" stroke="#a33124" stroke-width="3" stroke-dasharray=".3 6" stroke-linecap="round"/>
    <circle r="3.5" fill="#fff1a5" stroke="none"/>
  </g>
  <g id="yellow"><use href="#bloom" fill="url(#mai)" stroke="#ee9514"/></g>
  <g id="pink"><use href="#bloom" fill="url(#dao)" stroke="#ed5470"/></g>
  <path id="leaf" d="M0 0Q-7-25 27-33Q25-4 0 0" fill="#75965f"/>
</defs></svg>
<canvas aria-hidden="true"></canvas>
<button id="exit" aria-label="Đóng">×</button>
<button id="mail" hidden>
<svg viewBox="0 0 300 230" aria-hidden="true">
<rect x="10" y="66" width="280" height="158" rx="10" fill="#b13a63"/>
<rect x="23" y="71" width="254" height="147" rx="6" fill="#fff6ef"/>
<text x="150" y="112" text-anchor="middle" font-family="Lora" font-style="italic" fill="#ba4762">Happy New Year</text>
<path fill="#ffadc1" d="M10 74L150 157 290 74V215Q290 224 280 224H20Q10 224 10 215Z"/>
<path fill="#ff96ae" d="M13 222L150 132 287 222Z"/>
<g id="flap"><path fill="#ffcad7" d="M10 72Q10 66 20 66H280Q290 66 290 72L158 158Q150 164 142 158Z"/>
<circle cx="150" cy="150" r="27" fill="#ab2336" stroke="#ffe19a" stroke-width="2"/>
<use href="#yellow" transform="translate(150 150) rotate(-12)"/>
</g>
<path d="M13 217Q42 213 78 173M46 201L40 177M58 190L88 190" stroke="#963642" fill="none" stroke-width="2"/>
<use href="#leaf" transform="translate(33 208) rotate(-78) scale(.56)"/>
<use href="#pink" transform="translate(41 192) scale(.64)"/>
<use href="#yellow" transform="translate(65 186) scale(.43)"/>
<use href="#pink" transform="translate(79 171) scale(.37)"/>
</svg>
<span>Chạm để mở thiệp</span></button>
<article hidden><section>
<svg viewBox="-30 0 280 340" aria-hidden="true">
<defs><linearGradient id="vase"><stop stop-color="#9a122a"/><stop offset=".43" stop-color="#f24939"/><stop offset=".8" stop-color="#cb1728"/><stop offset="1" stop-color="#8a1124"/></linearGradient></defs>
<ellipse cx="111" cy="317" rx="70" ry="8" fill="#a4293820"/>
<g fill="none" stroke="#683139" stroke-linecap="round">
  <path stroke-width="7" d="M107 235Q111 173 70 121L49 63M116 224Q137 155 148 112L201 50"/>
  <path stroke-width="4" d="M90 158L40 144 3 107M78 130L97 39M132 162L182 142 223 95M149 115L139 65 158 22M113 202L172 185 221 155M98 201L30 186"/>
</g>
<use href="#leaf" transform="translate(52 78) rotate(-98)"/>
<use href="#leaf" transform="translate(87 91) rotate(20) scale(.83)"/>
<use href="#leaf" transform="translate(140 65) rotate(-68) scale(.72)"/>
<use href="#leaf" transform="translate(182 75) rotate(38)"/>
<use href="#leaf" transform="translate(37 142) rotate(-112)"/>
<use href="#leaf" transform="translate(155 153) rotate(56) scale(.9)"/>
<use href="#leaf" transform="translate(75 198) rotate(-87)"/>
<use href="#leaf" transform="translate(178 181) rotate(67) scale(.7)"/>
<use href="#pink" transform="translate(49 66) rotate(-18) scale(.85)"/>
<use href="#pink" transform="translate(97 42) scale(.57)"/>
<use href="#pink" transform="translate(70 117) rotate(14) scale(1.42)"/>
<use href="#pink" transform="translate(19 121) scale(.85)"/>
<use href="#pink" transform="translate(99 166) scale(.96)"/>
<use href="#pink" transform="translate(41 187) rotate(15) scale(.72)"/>
<use href="#yellow" transform="translate(156 29) scale(.59)"/>
<use href="#yellow" transform="translate(197 55) rotate(30) scale(.87)"/>
<use href="#yellow" transform="translate(146 98) rotate(10) scale(1.34)"/>
<use href="#yellow" transform="translate(198 122) scale(1.02)"/>
<use href="#yellow" transform="translate(162 182) rotate(-8) scale(.95)"/>
<use href="#yellow" transform="translate(220 155) scale(.51)"/>
<path d="M79 214Q100 234 76 251C51 271 62 299 83 316H139C160 299 171 271 146 251Q122 234 143 214Z" fill="url(#vase)"/>
<path d="M79 214H143M89 236H133M83 316H139" stroke="#eda836" stroke-width="6" stroke-linecap="round"/>
<use href="#yellow" transform="translate(111 279) rotate(-10) scale(.94)"/>
</svg>
<svg class="corner" viewBox="0 0 40 40" aria-hidden="true"><use href="#pink" transform="translate(24 16) scale(.62)"/></svg>
<svg class="corner bottom" viewBox="0 0 40 40" aria-hidden="true"><use href="#yellow" transform="translate(24 16) scale(.62)"/></svg>
<main tabindex="0"><h1>Happy New Year</h1><h2></h2><p><span id="ink"></span><span id="rest" aria-hidden="true"></span></p></main>
</section></article>
<nav><button id="skip">Bỏ qua</button><button id="again" hidden>↻ Xem lại</button><button id="more" hidden></button></nav>
</dialog>`;
  document.body.append(host);
  const get = s => root.querySelector(s);
  if(music){
    const toggle=document.createElement("button");
    toggle.style.cssText="position:absolute;left:16px;top:max(16px,env(safe-area-inset-top));z-index:5";
    const update=()=>toggle.textContent=music.paused?"♫ Bật nhạc":"♫ Tắt nhạc";
    toggle.onclick=()=>music.paused?music.play().catch(update):music.pause();
    const controller=new AbortController();
    for(const event of ["play","pause"]) music.addEventListener(event,update,{signal:controller.signal});
    get("dialog").addEventListener("close",()=>controller.abort(),{once:true});
    update();
    get("dialog").append(toggle);
  }
  const box=get("dialog"), sky=get("canvas"), ctx=sky.getContext("2d");
  const mail=get("#mail"), paper=get("article"), skip=get("#skip"), main=get("main");
  const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
  get("h2").textContent="Gửi " + (name || "cậu") + ",";
  get("#more").textContent=action;
  const chars=typeof Intl.Segmenter==="function" ?
    Array.from(new Intl.Segmenter("vi").segment(text), x=>x.segment) : Array.from(text);
  const sequence=[[1300,"3"],[2300,"2"],[3300,"1"],[4300,"HAPPY"],[5800,"NEW YEAR"],[7300,"2027"],[8800,(name || "Gửi cậu").toUpperCase()]];
  const blessings=["TẾT ✦ 2027 ","AN KHANG ✦ ","BÌNH AN ✦ ","VẠN SỰ NHƯ Ý ✦ ","XUÂN 2027 ✦ "];
  let w,h,streams,dots,word,frame,t0,last,phase,typed;
  function resize(){
    const scale=Math.min(devicePixelRatio,2);
    w=box.clientWidth; h=box.clientHeight;
    sky.width=w*scale; sky.height=h*scale;
    ctx.scale(scale,scale);
    streams=Array.from({length:Math.ceil(w/17)},(_,i)=>({
      text:blessings[i%blessings.length], x:i*17+5, speed:85+Math.random()*85, offset:Math.random()*h, length:12+Math.random()*30
    }));
    word=null;
  }
  function targets(label){
    // Sample a small text mask so the particles follow Vietnamese accents too.
    const mask=document.createElement("canvas");
    const brush=mask.getContext("2d",{willReadFrequently:true});
    brush.font="900 100px Arial";
    // Keep names intact. On narrow screens balance longer names at spaces.
    const measure=s=>brush.measureText(s).width;
    const words=label.trim().split(/\s+/);
    const limit=Math.max(1050,Math.min(1750,w/h*800));
    const rows=[];
    let remaining=words.join(" ");
    while(measure(remaining)>limit && remaining.includes(" ")){
      const target=measure(remaining)/Math.ceil(measure(remaining)/limit);
      const parts=remaining.split(" ");
      let line=parts.shift();
      while(parts.length){
        const candidate=line+" "+parts[0];
        if(measure(candidate)>limit || Math.abs(measure(candidate)-target)>Math.abs(measure(line)-target))break;
        line=candidate;
        parts.shift();
      }
      rows.push(line);
      remaining=parts.join(" ");
    }
    if(remaining)rows.push(remaining);
    // Leave clearance for Vietnamese tone marks above and below capitals.
    const metrics=rows.map(s=>brush.measureText(s));
    const ascent=Math.max(95,...metrics.map(m=>m.actualBoundingBoxAscent || 0));
    const descent=Math.max(15,...metrics.map(m=>m.actualBoundingBoxDescent || 0));
    const pitch=ascent+descent+18;
    const width=Math.max(...metrics.map(m=>m.width))+16;
    const scale=Math.min(w*.87/width,h*.56/(rows.length*pitch),label.length===1?5:2.7);
    const unit=Math.min(4,Math.max(Math.min(1.7,scale*3),scale*1.85));
    mask.width=Math.ceil(width*scale/unit);mask.height=Math.ceil(rows.length*pitch*scale/unit);
    brush.scale(scale/unit,scale/unit);
    brush.font="900 100px Arial";brush.textAlign="center";
    rows.forEach((s,i)=>brush.fillText(s,width/2,ascent+9+i*pitch));
    const pixels=brush.getImageData(0,0,mask.width,mask.height).data;
    dots=[];
    for(let i=0;i<pixels.length/4;i++){
      if(pixels[4*i+3]<100)continue;
      const angle=Math.random()*Math.PI*2, r=Math.random()*Math.min(w,h)*.46;
      dots.push([(i%mask.width-mask.width/2)*unit+w/2,(Math.floor(i/mask.width)-mask.height/2)*unit+h/2,
        r*Math.cos(angle),r*Math.sin(angle),unit*(.68+Math.random()*.36)]);
    }
    word=label;
  }
  function paint(ms){
    ctx.clearRect(0,0,w,h);
    ctx.font="bold 13px monospace";ctx.fillStyle="#ff629f";
    for(const col of streams){
      const head=((ms*col.speed/1000+col.offset)%(h+col.length*17));
      for(let j=0;j<col.length;j++){
        const y=head-j*17;
        if(y<0 || y>h || y>ms*.001*h*col.speed/128)continue;
        ctx.globalAlpha=(1-j/col.length)*.55;
        ctx.fillText(col.text[col.text.length-1-j%col.text.length],col.x,y);
      }
    }
    ctx.globalAlpha=1;
    if(phase!=="intro")return;
    if(ms>=10600){phase="mail";mail.hidden=false;skip.hidden=true;sky.style.opacity=.5;mail.focus();return;}
    const index=sequence.findLastIndex(([start])=>ms>=start);
    if(index<0)return;
    const [start,label]=sequence[index];
    if(word!==label)targets(label);
    const end=sequence[index+1]?.[0] || 10600;
    const spread=Math.max(0,1-(ms-start)/330,1-(end-ms)/245)**2;
    ctx.globalAlpha=1-spread;
    ctx.fillStyle="#ff82c6";
    for(const [x,y,dx,dy,size] of dots)ctx.fillRect(x+dx*spread,y+dy*spread,size,size);
    ctx.globalAlpha=1;
  }
  function type(count){
    if(count===typed)return;
    const typedBefore=typed; typed=count;
    get("#ink").textContent=chars.slice(0,count).join("");
    get("#rest").textContent=chars.slice(count).join("");
    if(count && count-typedBefore<=2 && main.scrollHeight>main.clientHeight){
      const range=document.createRange();
      range.selectNodeContents(get("#ink"));
      const rect=Array.from(range.getClientRects()).pop();
      if(rect) main.scrollTop+=Math.max(0,rect.bottom-main.getBoundingClientRect().bottom+8);
    }
    if(count===chars.length){
      phase="done";box.classList.remove("typing");
      skip.hidden=true;get("#again").hidden=reducedMotion.matches;
      get("#more").hidden=false;
      get("#more").focus({preventScroll:true});
    }
  }
  function showLetter(instant){
    phase="typing"; t0=performance.now();
    box.classList.remove("opening");
    mail.hidden=true;paper.hidden=false;sky.style.opacity=.35;
    skip.hidden=false;skip.textContent="Đọc ngay";
    box.classList.add("typing");
    main.scrollTop=0;typed=-1;
    type(instant?chars.length:0);
    if(!instant)skip.focus();
  }
  function tick(now){
    if(!box.open || reducedMotion.matches)return;
    frame=requestAnimationFrame(tick);
    if(now-last<32)return;
    last=now;
    const elapsed=now-t0;
    paint(now-startTime);
    if(phase==="opening" && elapsed>570)showLetter(false);
    if(phase==="typing")type(Math.min(chars.length,Math.max(0,Math.floor((elapsed-420)/52))));
  }
  let startTime;
  function start(){
    cancelAnimationFrame(frame);
    phase="intro";last=0;startTime=t0=performance.now();
    box.className="";sky.style.opacity=1;
    paper.hidden=mail.hidden=get("#again").hidden=get("#more").hidden=true;
    skip.hidden=false;skip.textContent="Bỏ qua";skip.focus();
    if(reducedMotion.matches)showLetter(true);
    else frame=requestAnimationFrame(tick);
  }
  mail.onclick=()=>{phase="opening";t0=performance.now();box.classList.add("opening")};
  skip.onclick=()=>{if(phase==="typing"){type(chars.length);main.scrollTop=0;}else showLetter(false);};
  get("#again").onclick=start;
  get("#more").onclick=()=>box.close("continue");
  get("#exit").onclick=()=>box.close();
  const stop=()=>box.close();
  box.onclose=()=>{
    cancelAnimationFrame(frame);
    window.removeEventListener("resize",resize);
    window.removeEventListener("hashchange",stop);
    reducedMotion.removeEventListener("change",start);
    host.remove();
    finish(box.returnValue==="continue");
  };
  window.addEventListener("resize",resize);
  window.addEventListener("hashchange",stop);
  reducedMotion.addEventListener("change",start);
  box.showModal();resize();start();
}
