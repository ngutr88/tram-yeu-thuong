"use strict";
// Screen width is not a measure of speed. Check wide displays too, including
// browsers that don't expose either hardware hint.
const memoryGB=navigator.deviceMemory,threads=navigator.hardwareConcurrency;
const lowPower=memoryGB<=2 || threads<=2;
let leanEffects=lowPower || (memoryGB<=4 && threads<=4);
if(!leanEffects){
  // A single conservative hardware hint or a busy first paint can be
  // misleading. Require sustained slow frames in two visible samples.
  // A stable 30 Hz display is common even with an eight-core CPU.
  const frameBudget=memoryGB>=8 || threads>=8?38:25;
  let previous=0,misses=0,frames=0,slowSamples=0;
  requestAnimationFrame(function sample(now){
    if(!document.hidden && previous){
      frames++;
      if(now-previous>frameBudget)misses++;
      if(frames%24===0){
        if(misses>=7)slowSamples++;
        misses=0;
      }
    }
    previous=document.hidden?0:now;
    if(frames<48)requestAnimationFrame(sample);
    else if(slowSamples===2){
      leanEffects=true;
      window.dispatchEvent(new Event("tet-lean"));
    }
  });
}
// A self-contained presentation shared by the standalone card and the editor.
function playGreeting({name, text, music, still=false, prepareShow, revealSky, saveLetter, onOpen}, finish, action) {
  const host = document.createElement("div");
  const root = host.attachShadow({mode:"open"});
  root.innerHTML = `
<style>
*{box-sizing:border-box}
dialog{width:100%;height:100%;max-width:none;max-height:none;padding:0;border:0;margin:0;overflow:hidden;background:radial-gradient(ellipse,#300c24,#0b0410 62%,#050208);color:#fff0f6;font:15px system-ui}
dialog[open]{display:grid;place-items:center}
dialog::backdrop{background:#09030a}
dialog.leaving::backdrop{background:transparent}
dialog.leaving{pointer-events:none}
dialog>canvas,.rain{position:absolute;inset:0;width:100%;height:100%;transition:opacity .65s}
.rain{pointer-events:none;overflow:hidden;opacity:.32;contain:strict}
.rain canvas{position:absolute;top:0}
.letters{position:absolute;inset:0;pointer-events:none}
.letters canvas{position:absolute}
.dial{position:absolute;pointer-events:none;border:1.5px solid #ffe6a14d;border-radius:50%}
.dial canvas{position:absolute;inset:-15px}
.dial i{position:absolute;inset:-1.5px;border-radius:50%;animation:orbit 1s linear infinite}
.dial i:before{content:"";position:absolute;left:calc(50% - 4px);top:-3px;width:8px;height:8px;border-radius:50%;background:#fff3ce;box-shadow:0 0 12px #ffba62}
.dial div{position:absolute;inset:-1.5px;overflow:hidden;border-radius:50%}
.dial div:before{content:"";position:absolute;inset:0;border:1.5px solid #ffdda1;border-radius:50%;animation:orbit 1s linear infinite}
.dial .right{clip-path:inset(0 0 0 50%)}
.dial .left{clip-path:inset(0 50% 0 0)}
.dial .right:before,.dial .left:before{clip-path:inset(0 50% 0 0)}
.dial .right:before{animation-name:firstHalf}
.dial .left:before{animation-name:secondHalf}
@keyframes orbit{to{transform:rotate(360deg)}}
@keyframes firstHalf{50%,100%{transform:rotate(180deg)}}
@keyframes secondHalf{0%,50%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}
.music-tools{position:absolute;left:16px;top:max(16px,env(safe-area-inset-top));z-index:5;display:flex;align-items:center;gap:8px}
.petals{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0;transition:opacity .85s ease}
.petals svg{position:absolute;top:-24px;overflow:visible;animation:fall linear infinite;animation-duration:var(--duration);animation-delay:var(--delay)}
.petals use{transform-origin:0 0;animation:turn var(--sway) ease-in-out infinite alternate;animation-delay:var(--delay)}
#mail,article,nav{z-index:1}
.petals:not(:empty){opacity:1}
@keyframes fall{
  0%{translate:0 0;opacity:0}
  13%{opacity:.9}
  38%{translate:var(--drift) 39dvh}
  74%{translate:calc(-.55 * var(--drift)) 78dvh;opacity:.8}
  100%{translate:0 calc(100dvh + 50px);opacity:0}
}
@keyframes turn{
  from{transform:rotate(-46deg) scaleX(.56)}
  45%{transform:rotate(22deg) scaleX(1)}
  to{transform:rotate(127deg) scaleX(.38)}
}
/* On small CPUs keep motion on the outer SVG. Animating inner paths forces
   the browser to paint petals and the envelope's shadow again every frame. */
.lean .petals svg{animation-name:glide}
.lean .petals use,.lean #seal,.lean #gift .glints,.lean .balloons{animation:none}
.lean #mail svg{filter:none}
.lean #mail:before{content:"";position:absolute;inset:5% -15%;background:radial-gradient(ellipse,#fc519547,transparent 70%);pointer-events:none}
.lean #gift>svg{animation:float 4s ease-in-out infinite}
.lean .halo,.lean.typing #gift>svg{animation:none}
@keyframes glide{
  0%{transform:translate(0,0) rotate(-40deg);opacity:0}
  12%{opacity:.9}
  44%{transform:translate(var(--drift),46dvh) rotate(64deg) scaleX(.55)}
  78%{opacity:.8}
  100%{transform:translate(0,calc(100dvh + 50px)) rotate(196deg);opacity:0}
}
@media(prefers-reduced-motion:reduce){.petals{display:none}}
button{font:inherit;font-weight:500;cursor:pointer;color:inherit;background:#210f1ee6;border:1px solid #ffc3df59;border-radius:40px;padding:10px 18px;transition:background .2s}
button:focus:not(:focus-visible){outline:none} button:hover,button:focus-visible{background:#602342}
#exit{position:absolute;top:max(16px,env(safe-area-inset-top));right:18px;padding:0;width:42px;height:42px;display:grid;place-items:center;z-index:5}
#exit svg,.music-tools button svg,#again svg,#save svg{
  flex:none;width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round
}
#exit svg{width:20px;height:20px}
.music-tools button,#again:not([hidden]),#save:not([hidden]){display:inline-flex;align-items:center;justify-content:center;gap:6px}
.music-tools button{height:42px}
.music-tools button span,#again span,#save span{text-box:trim-both cap alphabetic}
nav{position:absolute;bottom:max(5%,env(safe-area-inset-bottom));display:flex;gap:12px}
#more{background:#ffc3da;color:#52122e;font-weight:650}
#mail{background:none;border:0;padding:0;border-radius:8px;position:relative;animation:arrive .65s both}
#mail svg{width:min(60vw,315px,58vh);display:block;overflow:visible;filter:drop-shadow(0 0 28px #fc51953d);animation:float 3s ease-in-out infinite}
#mail span{display:block;margin-top:18px;letter-spacing:.04em}
.halo{position:absolute;width:min(93vw,530px,85vh);pointer-events:none;animation:orbit 48s linear infinite}
.halo[hidden]{display:none}
.opening .halo,.opening .flock{opacity:0;transition:opacity .28s}
.flock{position:absolute;inset:0;pointer-events:none}
#address{font:italic 600 20px Lora,serif;fill:#922442;text-anchor:middle}
#mail:not([hidden]) #address{animation:appear .3s .32s backwards}
#wave{transform-origin:150px 149px;animation:sealWave 2.2s .42s infinite}
.opening #wave{display:none}
@keyframes sealWave{
  0%{transform:scale(.9);opacity:0}
  9%{opacity:1}
  45%,100%{transform:scale(1.9);opacity:0}
}
#flap,#lining{transform-origin:150px 66px}
#lining{transform:scaleY(0)}
#seal{transform-origin:150px 151px;animation:heartbeat 2.2s ease-in-out infinite}
#mail:hover #seal,#mail:focus-visible #seal{filter:drop-shadow(0 0 8px #fff3a5)}
.opening #seal{animation:none}
.opening #flap{transform:scaleY(0);transition:transform .18s ease-in}
.opening #lining{transform:scaleY(-.83);transition:transform .18s .18s ease-out}
.opening #insert{transform:translateY(-46px);transition:transform .24s .25s ease-out}
#insert text{opacity:0}
.opening #insert text{opacity:1;transition:opacity .14s .18s ease-out}
.opening #mail{animation:vanish .18s .39s both;pointer-events:none;outline:none}
.opening #mail span{opacity:0;transition:opacity .15s}
@keyframes vanish{from{opacity:1}to{opacity:0;transform:translateY(8px)}}
/* Follow the fold from the wax seal, then light the paper as it rises. */
#gold-seam,#paper-light{opacity:0;pointer-events:none}
.opening #gold-seam{stroke-dasharray:1;animation:unfoldGold .34s ease-out}
@keyframes unfoldGold{
  from{stroke-dashoffset:1;opacity:0}
  20%{opacity:1}
  70%{stroke-dashoffset:0;opacity:1}
  to{stroke-dashoffset:0;opacity:0}
}
#paper-light{transform-origin:150px 73px}
.opening #paper-light{animation:paperLight .4s .14s ease-out}
@keyframes paperLight{
  from{opacity:0;transform:scale(.35,.18)}
  48%{opacity:.95}
  to{opacity:0;transform:translateY(-28px) scale(1.08,1)}
}
.touch-bloom{position:absolute;pointer-events:none;width:86px;height:86px;margin:-43px;overflow:visible}
.touch-bloom .flower{animation:touchFlower 1.1s both}
.touch-bloom .rays{animation:touchRays .9s both}
@keyframes touchFlower{
  from{transform:scale(.15) rotate(-48deg);opacity:0}
  25%{transform:scale(1);opacity:1}
  58%{opacity:1}
  to{transform:translateY(-24px) scale(.7) rotate(48deg);opacity:0}
}
@keyframes touchRays{
  from{transform:scale(.2);opacity:0}
  24%{opacity:1}
  to{transform:scale(1.6) rotate(35deg);opacity:0}
}
.balloons{transform-origin:114px 255px;animation:rock 3.8s ease-in-out infinite alternate}
.corner>use{transform-origin:24px 16px;animation:blossom .3s .3s backwards}
button:active:not(#mail){transform:scale(.97)}
#save:not([hidden]),#more:not([hidden]),#again:not([hidden]){animation:appear .24s ease-out both}
@keyframes appear{from{opacity:0;transform:translateY(6px)}}
@keyframes blossom{from{opacity:0;scale:.35;rotate:-45deg}}
@keyframes rock{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes heartbeat{0%,30%,100%{transform:scale(1)}9%,21%{transform:scale(1.16)}15%{transform:scale(1.03)}}
article{width:min(82vw,820px);position:relative;animation:arrive .7s both;isolation:isolate}
article:before,article:after{content:"";position:absolute;inset:0;background:#ffe7ec;border-radius:16px;transform:rotate(-6deg);z-index:-1;box-shadow:0 10px 32px #0003;animation:fan .38s .22s backwards}
article:after{background:#fff6f6;transform:rotate(3deg)}
@keyframes fan{from{transform:rotate(0)}}
article h1,article h2{animation:appear .3s .18s backwards}
article h2{position:relative;animation-delay:.28s;margin-bottom:16px}
h2 svg{position:absolute;width:116px;height:14px;left:50%;bottom:-14px;transform:translateX(-50%);pointer-events:none}
h2 path{stroke-dasharray:1;animation:sign .95s .42s ease-out backwards}
@keyframes sign{from{stroke-dashoffset:1}}
.wish-lights{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.wish-lights svg{position:absolute;overflow:visible;animation:riseLight 3.9s ease-in-out both}
@keyframes riseLight{
  from{opacity:0;transform:translate(-50%,0) scale(.54) rotate(-8deg)}
  16%{opacity:1}
  42%{transform:translate(calc(-50% + var(--drift)),var(--rise)) scale(1) rotate(5deg)}
  68%{opacity:1}
  to{opacity:0;transform:translate(-50%,calc(-100% - var(--altitude))) scale(.62) rotate(-5deg)}
}
section{position:relative;display:flex;align-items:center;background:linear-gradient(115deg,#fff,#fff7f5);border-radius:16px;box-shadow:0 12px 42px #4c0d2529;outline:1px dashed #d5869299;outline-offset:-13px;padding:32px 5% 32px 2%;min-height:min(48vh,435px);color:#502335;text-align:center}
.corner{position:absolute;top:0;right:0;width:40px!important;height:40px!important}
.corner.bottom{inset:auto auto 0 0;transform:rotate(180deg)}
.corner{overflow:visible;pointer-events:none}
/* A single glint follows the dashed edge, outside the scrollable message. */
.margin-glint{display:none;position:absolute;right:12.5px;top:46px;bottom:46px;width:1px;pointer-events:none}
.typing .margin-glint{display:block;animation:traceMargin var(--writing-time) .42s linear both}
.margin-glint:before{content:"";position:absolute;bottom:100%;left:-.5px;width:2px;height:36px;background:linear-gradient(transparent,#efb451)}
.margin-glint svg{position:absolute;left:-7px;top:-8px;width:15px;height:16px;background:radial-gradient(#ffcd7799,transparent 70%)}
@keyframes traceMargin{
  0%{opacity:0;transform:translateY(0)}
  9%,91%{opacity:.9}
  100%{opacity:0;transform:translateY(100%)}
}
.sprig{display:none;transform-origin:24px 16px}
.complete .sprig{display:block;animation:grow .35s ease-out backwards}
.sprig g{transform-box:fill-box;transform-origin:center;animation:blossom .3s .12s backwards}
.sprig g:last-child{animation-delay:.28s}
@keyframes grow{from{opacity:0;transform:scale(.15)}}
@media(max-height:540px){.sprig{scale:.72}}
#lid-ribbon{transform-origin:112px 256px}
#gift.revealed #lid-ribbon{transform:translate(-11px,-42px) rotate(-17deg);transition:transform .3s cubic-bezier(.2,1.5,.4,1)}
#gift:not(.revealed) #lid-ribbon{transition:transform .22s ease-in}
#gift.revealed .balloons{animation:lift .38s ease-out both}
@keyframes lift{55%{transform:translateY(-26px) rotate(6deg)}to{transform:translateY(-14px) rotate(-4deg)}}
#gift{position:relative;display:block;width:29%;flex:none;padding:0;border:0;background:transparent;color:#a21c40;border-radius:16px}
#gift>svg{width:100%;display:block;overflow:visible;transform-origin:50% 0;transition:scale .32s ease}
.complete #gift>svg{scale:.78}
.gift-hint{display:none;position:absolute;bottom:0;left:50%;translate:-50% 0;white-space:nowrap;
  padding:4px 12px;border-radius:30px;background:#fff2df;border:1px solid #db9149;color:#93263d;font:600 14px Lora,serif}
.gift-hint:before{content:"✦";margin-right:5px;color:#b85a1a}
.complete #fortune[hidden]+.gift-hint{display:block;animation:appear .35s .12s backwards}
#gift:hover .gift-hint,#gift:focus-visible .gift-hint{background:#ffdeb7}
@media(max-height:680px){.gift-hint{font-size:12px;padding:3px 9px}}
#gift:focus-visible{outline:2px solid currentColor;outline-offset:3px}
#gift .glints{transform-origin:112px 185px;animation:sparkle 2.4s ease-in-out infinite}
#gift:hover .glints{animation-duration:1s}
#fortune{position:absolute;bottom:3%;left:50%;transform:translateX(-50%);white-space:nowrap;
  padding:6px 15px;border:1px solid #ffc76f;border-radius:24px;color:#ffefb8;background:#aa1d3e;
  font:600 clamp(14px,1.3vw,18px) Lora,serif;box-shadow:0 3px 14px #9a1f4638}
#gift .wish-heart{position:absolute;pointer-events:none;left:47%;bottom:22%;width:14px;height:14px;
  background:#ec3c64;clip-path:path("M7 14C-8 3 5 -4 7 3C10 -4 22 3 7 14Z");animation:heartLift 1.15s ease-out both}
@keyframes sparkle{50%{opacity:.32;transform:scale(.88) rotate(5deg)}}
@keyframes heartLift{
  0%{opacity:0;transform:scale(.3)}
  25%{opacity:1}
  100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--angle)) scale(1.3)}
}
.message{width:71%;position:relative;min-width:0}
main{max-height:54dvh;overflow:auto;scrollbar-width:thin;overflow-wrap:anywhere;padding:0 2.8%}
.unread main{mask-image:linear-gradient(#000 calc(100% - 32px),transparent)}
.unread:after{content:"";position:absolute;bottom:-8px;left:calc(50% - 5px);width:9px;height:9px;
  border:solid #b62347;border-width:0 2px 2px 0;pointer-events:none;transform:rotate(45deg);animation:readOn 1.2s ease-in-out 3}
@keyframes readOn{50%{transform:translateY(-4px) rotate(45deg)}}
h1{font:italic 600 clamp(25px,4vw,44px)/1.25 Lora,serif;margin:0;color:#b62347}
h2{font:600 1.08em Lora,serif;margin:15px 0 8px}
p{font:clamp(16px,1.5vw,19px)/1.6 Lora,serif;white-space:pre-line;margin:0}
#rest{visibility:hidden}
.typing #ink:after{content:"";border-right:2px solid #e55878;animation:blink .65s infinite;position:absolute;height:1.4em}
.lean article{animation:appear .38s ease-out backwards}
.lean.typing #ink:after{display:none}
.lean.typing p{position:relative}
.lean.typing #rest{position:absolute;left:0;top:0;height:1.3em;border-right:2px solid #e55878;visibility:visible}
@keyframes blink{50%{opacity:0}}
@keyframes arrive{from{transform:translateY(30px) scale(.55) rotate(-6deg);opacity:0}to{transform:none;opacity:1}}
@keyframes float{50%{transform:translateY(-9px)}}
@media(max-width:650px) and (orientation:portrait){
 article{width:87vw} section{display:block;padding:24px 8% 30px} #gift{width:min(100%,12.35dvh);margin:auto} .message{width:100%} main{max-height:42dvh;padding:0 2%} h2{margin:10px 0 6px} nav{bottom:3%} button{font-size:14px;padding:10px 14px}
}
@media(max-height:540px){
 article{width:min(74vw,640px);margin-bottom:5vh} section{padding:20px 5% 20px 2%} #gift>svg{max-height:48dvh} main{max-height:51dvh} .unread:after{bottom:0} nav{bottom:2%} button{font-size:13px;padding:7px 13px} h1{font-size:23px} p{font-size:15px}
}
#save{color:#ffdfa3;border-color:#f0b97680}
@media(max-width:440px){
  nav{gap:6px;white-space:nowrap}
  nav button{padding-inline:10px}
}
@media(max-width:365px){
  nav button{padding-inline:8px;font-size:13px}
  #save svg,#again svg{width:15px;height:15px}
  #save:not([hidden]),#again:not([hidden]){gap:4px}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
.still *,.still *:before,.still *:after{animation:none!important;transition:none!important}
</style>
<dialog aria-label="Chúc mừng năm mới 2027">
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
  <linearGradient id="mai"><stop stop-color="#ffb219"/><stop offset="1" stop-color="#ffeb83"/></linearGradient>
  <linearGradient id="dao"><stop stop-color="#ed4266"/><stop offset="1" stop-color="#ffb5bc"/></linearGradient>
  <linearGradient id="silkFlap" x2="0" y2="1"><stop stop-color="#ffe1e2"/><stop offset="1" stop-color="#ffb0c2"/></linearGradient>
  <radialGradient id="paper-glow">
    <stop stop-color="#fffbd8"/>
    <stop offset=".48" stop-color="#ffd47e" stop-opacity=".72"/>
    <stop offset="1" stop-color="#ffad65" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="wax" x2=".4" y2="1"><stop stop-color="#fb5d75"/><stop offset="1" stop-color="#b60e3c"/></linearGradient>
  <g id="apricot-petal">
    <path fill="url(#mai)" d="M0 9C-3 6-10-3-5-8C-2-11 5-10 6-5Q8 2 0 9"/>
    <path d="M0 8Q-3 0 0-6" fill="none" stroke="#fff4bc" stroke-width=".8"/>
  </g>
  <g id="peach-petal">
    <path fill="url(#dao)" d="M0 10C-1 7-11-5-4-10L0-7L3-10C10-6 6 4 0 10"/>
    <path d="M0 9Q3 1 2-5" fill="none" stroke="#ffe2df" stroke-width=".8"/>
  </g>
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
  <path id="spark" fill="#ffedac" d="M0-24Q2-2 19 0Q2 2 0 24Q-2 2-19 0Q-2-2 0-24"/>
  <radialGradient id="lamp-glow"><stop stop-color="#ffae37" stop-opacity=".8"/><stop offset="1" stop-color="#ff7524" stop-opacity="0"/></radialGradient>
  <radialGradient id="lamp-paper" cx=".5" cy=".78" r=".84">
    <stop stop-color="#fff9ac"/><stop offset=".4" stop-color="#ffac39"/><stop offset=".83" stop-color="#f14831"/><stop offset="1" stop-color="#b3193d"/>
  </radialGradient>
  <g id="wish-light">
    <circle cy="10" r="68" fill="url(#lamp-glow)"/>
    <path d="M-23 -24Q0 -34 23 -24Q28 -8 16 24Q0 30 -16 24Q-28 -8 -23 -24Z" fill="url(#lamp-paper)" stroke="#ffab55"/>
    <path d="M-23 -24Q0 -15 23 -24M-13 -21L-8 25M13 -21L8 25M-18 17Q0 22 18 17" fill="none" stroke="#ffe897" opacity=".7"/>
    <use href="#yellow" transform="translate(0 -3) scale(.4)"/>
    <ellipse cy="24" rx="16" ry="3.6" fill="#fff4aa" stroke="#ff933b"/>
    <path d="M0 26Q-9 24 0 11Q7 23 0 26" fill="#fffbd3"/>
    <use href="#spark" transform="translate(-18 38) scale(.19)"/>
    <use href="#spark" transform="translate(12 50) scale(.12)"/>
    <circle cx="6" cy="34" r="1.6" fill="#ffda65"/>
  </g>
  <g id="sunray">
    <use href="#spark" transform="translate(0 -39) scale(.28)"/>
    <circle cx="14" cy="-26" r="1.5" fill="#ffe8a9"/>
  </g>
  <path id="leaf" d="M0 0Q-7-25 27-33Q25-4 0 0" fill="#75965f"/>
</defs></svg>
<div class="rain" aria-hidden="true"></div>
<canvas aria-hidden="true"></canvas>
<div class="dial" hidden aria-hidden="true"><canvas></canvas><div class="right"></div><div class="left"></div><i></i></div>
<div class="letters" aria-hidden="true"></div>
<div class="petals" aria-hidden="true"></div>
<div class="wish-lights" aria-hidden="true"></div>
<div class="garden" aria-hidden="true" style="position:absolute;inset:0;pointer-events:none"></div>
<div class="flock" aria-hidden="true"></div>
<svg class="halo" hidden viewBox="-200 -200 400 400" aria-hidden="true">
  <circle r="162" fill="none" stroke="#ffce813d" stroke-dasharray="1 6" stroke-width="2"/>
  <g fill="none" stroke="#ffce8173">
    <path d="M-154 0a154 154 0 0 1 98-143M154 0a154 154 0 0 1-98 143"/>
    <path d="M-170 0a170 170 0 0 0 60 130M170 0a170 170 0 0 0-60-130"/>
  </g>
  <g id="crown">
    <use href="#spark" transform="translate(0 -162) scale(.63)"/>
    <use href="#spark" transform="translate(38 -157) scale(.26)"/>
    <use href="#spark" transform="translate(-38 -157) scale(.26)"/>
    <use href="#pink" transform="translate(120 -108) scale(.39)"/>
    <use href="#yellow" transform="translate(-120 -108) scale(.34)"/>
  </g>
  <use href="#crown" transform="rotate(180)"/>
</svg>
<button id="exit" aria-label="Đóng"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>
<button id="mail" hidden>
<svg viewBox="0 0 300 230" aria-hidden="true">
<rect x="10" y="66" width="280" height="158" rx="10" fill="#b13a63"/>
<use id="lining" href="#lid" fill="#e987a9"/>
<ellipse id="paper-light" cx="150" cy="65" rx="184" ry="102" fill="url(#paper-glow)"/>
<g id="insert"><rect x="23" y="71" width="254" height="147" rx="6" fill="#fff6ef"/>
<text x="150" y="112" text-anchor="middle" font-family="Lora" font-style="italic" fill="#ba4762">Happy New Year</text>
</g>
<path fill="#ffadc1" d="M10 74L150 157 290 74V215Q290 224 280 224H20Q10 224 10 215Z"/>
<path fill="#ff96ae" d="M13 222L150 132 287 222Z"/>
<g id="flap" fill="url(#silkFlap)"><path id="lid" d="M10 72Q10 66 20 66H280Q290 66 290 72L158 158Q150 164 142 158Z"/>
<path d="M20 72L150 151 280 72" fill="none" stroke="#be606f" stroke-dasharray="3 3"/>
<text id="address" x="150" y="101"></text>
<circle id="wave" cx="150" cy="149" r="23" stroke="#fff6c3" fill="none"/>
<g id="seal">
  <circle cx="150" cy="151" r="23" fill="#af3057" opacity=".36"/>
  <circle cx="150" cy="149" r="22" fill="url(#wax)" stroke="#ffdf8c" stroke-width="2"/>
  <circle cx="150" cy="149" r="18" stroke="#ffde97" fill="none" stroke-dasharray="1 3" stroke-linecap="round"/>
  <path fill="#fff0ae" d="M150 160C119 138 145 134 150 143C155 134 181 138 150 160"/>
</g>
</g>
<g id="gold-seam" stroke="#fff4b6" stroke-width="3" stroke-linecap="round">
  <path pathLength="1" d="M150 157L12 75"/>
  <path pathLength="1" d="M150 157L288 75"/>
</g>
<path d="M13 217Q42 213 78 173M46 201L40 177M58 190L88 190" stroke="#963642" fill="none" stroke-width="2"/>
<use href="#leaf" transform="translate(33 208) rotate(-78) scale(.56)"/>
<use href="#pink" transform="translate(41 192) scale(.64)"/>
<use href="#yellow" transform="translate(65 186) scale(.43)"/>
<use href="#pink" transform="translate(79 171) scale(.37)"/>
<use href="#spark" transform="translate(256 192) scale(.39)"/>
<use href="#spark" transform="translate(268 180) scale(.17)"/>
</svg>
<span>Chạm để mở thiệp</span></button>
<article hidden><section>
<span class="margin-glint" aria-hidden="true"><svg viewBox="-24 -24 48 48">
  <use href="#spark" stroke="#ce7c29" stroke-width="2.5"/>
</svg></span>
<button id="gift" aria-label="Mở quà đầu năm" title="Mở quà đầu năm">
<svg viewBox="-30 0 280 340" aria-hidden="true">
<defs><linearGradient id="red" x2="1" y2=".6"><stop stop-color="#ff9092"/><stop offset=".54" stop-color="#f54755"/><stop offset="1" stop-color="#c81742"/></linearGradient></defs>
<g class="balloons">
<g fill="none" stroke="#a34a58" stroke-width="1.5"><path d="M64 155Q78 222 114 255L158 130M115 188L114 255"/></g>
<path id="heart" fill="url(#red)" d="M110 178C-35 77 60 0 110 60C160 0 255 77 110 178"/>
<use href="#heart" transform="translate(58 -7) scale(.88) rotate(13 110 178)"/>
<use href="#heart" transform="translate(-13 31) scale(.72) rotate(-16 110 178)"/>
<use href="#heart" transform="translate(27 61) scale(.77)"/>
<path fill="#fff" opacity=".55" d="M66 122Q72 92 98 99Q76 102 66 122"/>
</g>
<g transform="rotate(-9 112 275)">
<rect x="68" y="258" width="90" height="62" rx="3" fill="#ffdae0"/><path fill="#f6aabd" d="M68 258H158V272H68Z"/>
<path fill="#e02950" d="M101 258H122V320H101Z"/>
<g id="lid-ribbon">
  <rect x="63" y="246" width="100" height="19" rx="3" fill="#fff0ed" stroke="#ed9fac"/>
  <path fill="#e02950" d="M101 246H122V265H101Z"/>
  <path d="M112 247C53 201 63 257 112 247C170 196 166 262 112 247" fill="none" stroke="#e02950" stroke-width="6"/>
</g></g>
<path fill="#ef7988" d="M29 236q-25-20 0-14q25-6 0 14M192 210q-20-16 0-11q20-5 0 11"/>
<g transform="translate(170 276) rotate(16)">
  <rect x="-25" y="-38" width="50" height="76" rx="4" fill="#ce1933" stroke="#ffb936" stroke-width="2"/>
  <path d="M-24-35Q0-3 24-35" fill="#f13b38" stroke="#ffd477" stroke-width="2"/>
  <circle cy="4" r="17" fill="none" stroke="#ffcc64" stroke-width="1.5"/>
  <use href="#yellow" transform="translate(0 4) scale(.62)"/>
  <path d="M-14 29H14" stroke="#ffcb61" stroke-width="2"/>
</g>
<g class="glints" fill="#ec902f">
  <defs><path id="glint" d="M0-15Q2-2 12 0Q2 2 0 15Q-2 2-12 0Q-2-2 0-15"/></defs>
  <use href="#glint" transform="translate(32 174) scale(.72)"/>
  <use href="#glint" transform="translate(202 148)"/>
  <use href="#glint" transform="translate(180 178) scale(.47)"/>
  <use href="#glint" transform="translate(57 290) scale(.58)"/>
</g>
</svg>
<span id="fortune" hidden role="status"></span><span class="gift-hint" aria-hidden="true">Mở quà</span>
</button>
${["pink","yellow"].map((color,i)=>`<svg class="corner ${i?"bottom":""}" viewBox="0 0 40 40" aria-hidden="true">
  <g class="sprig">
    <path d="M26 66Q35 29 24 16Q4 4-45 12M-7 9L-20 1M29 37L40 50" fill="none" stroke="#c6754d" stroke-width="1.5"/>
    <use href="#leaf" transform="translate(-20 9) rotate(-78) scale(.42)"/>
    <use href="#leaf" transform="translate(30 36) rotate(167) scale(.38)"/>
    <g><use href="#yellow" transform="translate(-6 9) scale(.46)"/><use href="#pink" transform="translate(30 43) scale(.42)"/></g>
    <g><use href="#pink" transform="translate(-39 11) scale(.29)"/><use href="#yellow" transform="translate(27 64) scale(.28)"/></g>
  </g>
  <use href="#${color}" transform="translate(24 16) scale(.62)"/></svg>`).join("")}
<div class="message"><main tabindex="0"><h1>Happy New Year</h1><h2><span></span>
<svg viewBox="0 0 116 14" aria-hidden="true"><path pathLength="1" d="M2 9Q33 4 58 10C36 -3 60 -2 58 6C65 -5 75 3 58 10Q81 5 114 9" fill="none" stroke="#d45563" stroke-width="1.45" stroke-linecap="round"/></svg></h2>
<p><span id="ink"></span><span id="rest" aria-hidden="true"></span></p></main></div>
</section></article>
<nav><button id="skip">Bỏ qua</button><button id="again" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10a8 8 0 1 0 0 5M20 4v6h-6"/></svg><span>Xem lại</span></button><button id="save" aria-haspopup="dialog" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg><span>Lưu thư</span></button><button id="more" hidden></button></nav>
</dialog>`;
  document.body.append(host);
  const get = s => root.querySelector(s);
  const gift=get("#gift"),fortune=get("#fortune"),halo=get(".halo");
  const flock=get(".flock"),address=get("#address");
  address.textContent=name || "Gửi cậu";
  const blessingsInBox=["Bình an","Như ý","May mắn","An khang","Hạnh phúc","Vạn sự tốt lành"];
  let blessing=Math.floor(Math.random()*blessingsInBox.length),giftTimer;
  const lights=get(".wish-lights");
  function releaseLights(){
    // Rise behind the page, using the side margins on short landscape screens.
    const page=paper.getBoundingClientRect();
    const sides=page.top<106 && page.left>45;
    const count=lean?3:sides?4:compact?5:7;
    for(let i=0;i<count;i++){
      const lamp=document.createElementNS("http://www.w3.org/2000/svg","svg");
      lamp.setAttribute("viewBox","-26 -30 52 60");
      lamp.innerHTML='<use href="#wish-light"/>';
      const side=i%2?1:-1;
      const size=Math.min(60,w*.105,h*.078)*(i%3===0?1:.65);
      const inset=page.left*(i<2?.46:.70);
      const x=sides?(i%2?w-inset:inset):w*(.5+side*.82*Math.ceil(i/2)/count);
      const y=sides?h*(i<2?.58:.84):page.top+10;
      const target=sides?h*(i<2?.19:.43):Math.max(52,page.top*(.30+.075*(i%4))-size*.4);
      lamp.style.width=size+"px";
      lamp.style.left=x+"px";lamp.style.top=y+"px";
      lamp.style.setProperty("--rise",target-y+"px");
      lamp.style.setProperty("--altitude",y+"px");
      lamp.style.setProperty("--drift",side*Math.min(w*.035,sides?5:26)+"px");
      lamp.style.animationDelay=i*105+"ms";
      lamp.onanimationend=()=>lamp.remove();
      lights.append(lamp);
    }
  }
  function resetGift(){
    clearTimeout(giftTimer);
    gift.classList.remove("revealed");
    fortune.hidden=true;
    for(const heart of gift.querySelectorAll(".wish-heart"))heart.remove();
  }
  gift.onclick=()=>{
    resetGift();
    lights.replaceChildren();
    fortune.textContent=blessingsInBox[blessing++%blessingsInBox.length];
    fortune.hidden=false;
    if(!still && !reducedMotion.matches && gift.animate){
      gift.classList.add("revealed");
      releaseLights();
      fortune.animate([{opacity:0,transform:"translate(-50%,8px) scale(.8)"},
        {opacity:1,transform:"translate(-50%,0) scale(1)"}],{duration:260,easing:"ease-out"});
      const count=lean?4:10;
      for(let i=0;i<count;i++){
        const heart=document.createElement("i");
        heart.className="wish-heart";
        const angle=Math.PI*(.17+.66*i/(count-1));
        const r=Math.min(w*.24,135)*(1+Math.random()*.42);
        heart.style.setProperty("--dx",Math.cos(angle)*r+"px");
        heart.style.setProperty("--dy",-Math.sin(angle)*r+"px");
        heart.style.setProperty("--angle",(i%2?32:-32)+"deg");
        heart.style.animationDelay=(i%3)*55+"ms";
        heart.style.backgroundColor=["#f6537c","#ecac37","#d32d5c"][i%3];
        gift.append(heart);
      }
    }
    giftTimer=setTimeout(resetGift,2700);
  };
  // A separate layer behind the opaque paper keeps the wish clear at every size.
  const petals=get(".petals");
  function unseal(){
    if(phase!=="mail")return;
    phase="opening";t0=performance.now();
    if(layered)phaseTimer=setTimeout(()=>showLetter(false),570);
    box.classList.add("opening");
  }
  function scatterPetals(){
    if(petals.childElementCount || still || reducedMotion.matches)return;
    const width=box.clientWidth;
    const count=lean?4:compact?10:Math.max(16,Math.min(36,Math.round(width/34)));
    for(let i=0;i<count;i++){
      const petal=document.createElementNS("http://www.w3.org/2000/svg","svg");
      const shape=document.createElementNS(petal.namespaceURI,"use");
      shape.setAttribute("href",(i+Math.floor(i/4))%2 ? "#peach-petal" : "#apricot-petal");
      petal.setAttribute("viewBox","-10 -10 20 20");
      const size=10+Math.random()*10;
      petal.setAttribute("width",size);
      petal.setAttribute("height",size);
      // Reserve a few paths along both margins, even on narrow screens.
      const edge=i%4;
      const inset=2+Math.random()*Math.max(2,Math.min(14,(width-840)*40/width));
      const x=edge===0 ? inset : edge===1 ? 100-inset : 9+Math.random()*82;
      const drift=(edge<2?8:20+Math.random()*30)*(Math.random()>.5?1:-1);
      const duration=9+Math.random()*6;
      petal.style.left="calc("+x+"% - "+size/2+"px)";
      petal.style.setProperty("--duration",duration+"s");
      petal.style.setProperty("--delay",-duration*((i*.618+Math.random()*.07)%1)+"s");
      petal.style.setProperty("--sway",2+Math.random()*2+"s");
      petal.style.setProperty("--drift",drift+"px");
      petal.append(shape);
      petals.append(petal);
    }
  }
  if(music){
    const toggle=document.createElement("button");
    const tools=document.createElement("div");
    tools.className="music-tools";
    toggle.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5L21 3V16M9 9 21 7M9 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 16a3 3 0 1 1-6 0 3 3 0 1 1 6 0"/></svg><span></span>';
    const label=toggle.querySelector("span");
    const update=()=>label.textContent=music.paused?"Bật nhạc":"Tắt nhạc";
    toggle.onclick=()=>music.paused?music.play().catch(update):music.pause();
    const controller=new AbortController();
    for(const event of ["play","pause"]) music.addEventListener(event,update,{signal:controller.signal});
    get("dialog").addEventListener("close",()=>controller.abort(),{once:true});
    update();
    if(typeof tetPlaylist!=="undefined")tools.append(tetPlaylist.picker(false,controller.signal));
    tools.append(toggle);
    get("dialog").append(tools);
  }
  const box=get("dialog"), sky=get("canvas"), ctx=sky.getContext("2d");
  const mail=get("#mail"), paper=get("article"), skip=get("#skip"), main=get("main");
  const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)");
  let lean=leanEffects;
  let compact=lean || matchMedia("(pointer:coarse), (max-width:700px)").matches;
  // Only the uncovered backdrop responds. Reading, scrolling and the controls
  // stay independent, and rapid taps never accumulate an unbounded particle list.
  const garden=get(".garden");
  let blooms=0;
  box.addEventListener("click",event=>{
    if(still || reducedMotion.matches || !event.detail || event.target.closest("article,button,nav,.music-tools"))return;
    if(garden.childElementCount>=(lean?3:6))garden.firstChild.remove();
    const bloom=document.createElementNS("http://www.w3.org/2000/svg","svg");
    bloom.setAttribute("viewBox","-50 -50 100 100");
    bloom.classList.add("touch-bloom");
    bloom.style.left=event.clientX+"px";
    bloom.style.top=event.clientY+"px";
    bloom.innerHTML=`<g class="rays">${[0,60,120,180,240,300].map(a=>`<use href="#sunray" transform="rotate(${a})"/>`).join("")}</g>
      <g class="flower"><use href="${blooms++%2?"#yellow":"#pink"}"/></g>`;
    bloom.onanimationend=e=>{if(e.animationName==="touchFlower")bloom.remove();};
    garden.append(bloom);
  });
  const rain=get(".rain");
  let layered=compact && !!rain.animate;
  const dial=get(".dial"), letters=get(".letters");
  get("h2 span").textContent="Gửi " + (name || "cậu") + ",";
  get("#more").textContent=action;
  const chars=typeof Intl.Segmenter==="function" ?
    Array.from(new Intl.Segmenter("vi").segment(text), x=>x.segment) : Array.from(text);
  const msPerChar=52;
  get(".margin-glint").style.setProperty("--writing-time",chars.length*msPerChar+"ms");
  const ink=get("#ink"),rest=get("#rest"),paragraph=ink.parentElement;
  const cursor=document.createRange(),offsets=[0];
  for(const ch of chars)offsets.push(offsets.at(-1)+ch.length);
  // A link can open this dialog before the frame sample finishes.
  function lighten(){
    if(lean || !box.open)return;
    compact=lean=true;
    if(still || reducedMotion.matches)return;
    box.classList.add("lean");
    if(phase==="intro"){
      layered=!!rain.animate;
      if(layered)cancelAnimationFrame(frame);
      resize();
    }
    if(phase==="typing" || phase==="done")rain.replaceChildren();
    while(petals.childElementCount>4)petals.lastChild.remove();
    if(phase==="typing"){
      ink.textContent=text;
      rest.textContent="";
      revealText(typed);
    }
  }
  window.addEventListener("tet-lean",lighten,{once:true});
  const sequence=[[1300,"3"],[2300,"2"],[3300,"1"],[4300,"HAPPY"],[5800,"NEW YEAR"],[7300,"2027"],[8800,(name || "Gửi cậu").toUpperCase()]];
  const blessings=["TẾT ✦ 2027 ","AN KHANG ✦ ","BÌNH AN ✦ ","VẠN SỰ NHƯ Ý ✦ ","XUÂN 2027 ✦ "];
  // Rasterize the repeated columns once instead of shaping hundreds of glyphs per frame.
  const strips=blessings.map((label,i)=>{
    const image=document.createElement("canvas");
    const length=14+i*5;
    image.width=17;image.height=17*length;
    const pen=image.getContext("2d");
    pen.font="bold 13px monospace";pen.fillStyle="#ff629f";
    for(let j=0;j<length;j++){
      pen.globalAlpha=1-j/length;
      pen.fillText(label[label.length-1-j%label.length],2,image.height-4-j*17);
    }
    return image;
  });
  let w,h,streams,dots,word,frame,t0,last,phase,typed,light,resizeTimer,settled;
  let prepTimer,phaseTimer;
  function clearLetters(){
    clearTimeout(prepTimer);
    clearTimeout(phaseTimer);
    letters.replaceChildren();
    dial.hidden=true;
  }
  function startRain(){
    rain.replaceChildren();
    if(!layered || still || reducedMotion.matches || (lean && (phase==="typing" || phase==="done")))return;
    for(const col of streams){
      const strip=col.image.cloneNode();
      strip.getContext("2d").drawImage(col.image,0,0);
      strip.style.left=col.x+"px";
      rain.append(strip);
      const duration=1000*(h+strip.height)/col.speed;
      const fall=strip.animate([{transform:`translateY(${-strip.height}px)`},{transform:`translateY(${h}px)`}],
        {duration,delay:-1000*col.offset/col.speed,iterations:Infinity});
      if(phase==="typing" || phase==="done")fall.pause();
    }
  }
  function resize(){
    updateScrollHint();
    const scale=Math.min(devicePixelRatio,compact?1.25:2);
    w=box.clientWidth; h=box.clientHeight;
    sky.width=layered?1:w*scale; sky.height=layered?1:h*scale;
    ctx.scale(scale,scale);
    light=ctx.createLinearGradient(0,h*.31,0,h*.69);
    light.addColorStop(0,"#ffe5a0");light.addColorStop(.45,"#ffd9df");light.addColorStop(1,"#ff6ba7");
    const gap=lean?Math.max(60,w/6):compact?22:17;
    streams=Array.from({length:Math.ceil(w/gap)},(_,i)=>({
      image:strips[i%strips.length], x:i*gap+3, speed:85+Math.random()*85, offset:Math.random()*h
    }));
    word=null;
    if(layered){
      const side=2*dialRadius(), size=side+30;
      dial.style.width=dial.style.height=side+"px";
      const face=get(".dial canvas"), pen=face.getContext("2d");
      const density=lean?1.25:2;
      face.width=face.height=Math.ceil(size*density);
      face.style.width=face.style.height=size+"px";
      pen.translate(face.width/2,face.height/2);pen.scale(density,density);
      pen.fillStyle="#ffdda199";
      for(let i=0;i<60;i++){
        const length=i%5?3:8;
        pen.fillRect(-.7,-side/2-5-length,1.4,length);
        pen.rotate(Math.PI/30);
      }
    }
    if(phase)startRain();
    if(layered && phase==="intro"){
      clearLetters();
      const elapsed=performance.now()-startTime;
      prepareWord(Math.max(0,sequence.findLastIndex(([start])=>elapsed>=start)));
      advanceIntro();
    }
    if(!layered && compact && (phase==="typing" || phase==="done") && !still && !reducedMotion.matches)paint(performance.now()-startTime);
  }
  function scheduleResize(){
    clearTimeout(resizeTimer);
    resizeTimer=setTimeout(resize,120);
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
    const scale=Math.min(w*.87/width,h*.56/(rows.length*pitch),label.length===1?dialRadius()/68:2.7);
    const unit=Math.min(4.5,Math.max(Math.min(compact?2.1:1.7,scale*3),scale*(compact?2.1:1.85)));
    mask.width=Math.ceil(width*scale/unit);mask.height=Math.ceil(rows.length*pitch*scale/unit);
    brush.scale(scale/unit,scale/unit);
    brush.font="900 100px Arial";brush.textAlign="center";
    rows.forEach((s,i)=>brush.fillText(s,width/2,ascent+9+i*pitch));
    const pixels=brush.getImageData(0,0,mask.width,mask.height).data;
    dots=[];
    settled=null;
    for(let i=0;i<pixels.length/4;i++){
      if(pixels[4*i+3]<100)continue;
      const angle=layered?0:Math.random()*Math.PI*2, r=layered?0:Math.random()*Math.min(w,h)*.46;
      dots.push([(i%mask.width-mask.width/2)*unit+w/2,(Math.floor(i/mask.width)-mask.height/2)*unit+h/2,
        layered?0:r*Math.cos(angle),layered?0:r*Math.sin(angle),unit*(.68+Math.random()*.36)]);
    }
    word=label;
  }
  function dialRadius(){return Math.min(w*.38,h*.32,205);}
  // Split the sampled strokes into sparse groups. Each canvas is only as large
  // as the word. At rest the groups align exactly, including all tone marks.
  // Use the short lead-in before the countdown to prepare the small word
  // textures. They share a start time so no JS has to run between words.
  function prepareWord(index){
    if(phase!=="intro" || !box.open || index>=sequence.length)return;
    const [start,label]=sequence[index],end=sequence[index+1]?.[0] || 10600;
    targets(label);
    const groups=lean?2:10;
    if(index+1<sequence.length){
      // A slow phone needs only the current and following word in memory.
      const delay=lean?Math.max(0,startTime+end-performance.now()-480):90;
      prepTimer=setTimeout(()=>prepareWord(index+1),delay);
    }
    if(!dots.length)return;
    let left=w,top=h,right=0,bottom=0;
    for(const dot of dots){
      left=Math.min(left,dot[0]);top=Math.min(top,dot[1]);
      right=Math.max(right,dot[0]);bottom=Math.max(bottom,dot[1]);
    }
    left=Math.floor(left)-1;top=Math.floor(top)-1;
    const width=Math.ceil(right-left)+6,height=Math.ceil(bottom-top)+6;
    const duration=end-start;
    const scale=Math.min(lean?1.25:1.5,Math.sqrt(100000/(width*height)));
    for(let i=0;i<groups;i++){
      const image=document.createElement("canvas");
      image.width=width*scale;image.height=height*scale;
      image.style.cssText=`left:${left}px;top:${top}px;width:${width}px;height:${height}px`;
      const pen=image.getContext("2d");
      pen.scale(scale,scale);pen.translate(-left,-top);
      pen.fillStyle=light;
      pen.beginPath();
      for(let j=i;j<dots.length;j+=groups){
        const dot=dots[j];
        pen.rect(dot[0],dot[1],dot[4],dot[4]);
      }
      pen.fill();
      letters.append(image);
      const a=i*2*Math.PI/groups,dist=(.22+Math.random()*.24)*Math.min(w,h);
      const away=`translate(${dist*Math.cos(a)}px,${dist*Math.sin(a)}px)`;
      const movement=image.animate([
        {transform:away,opacity:0,easing:"ease-out"},
        {transform:"translate(0,0)",opacity:1,offset:330/duration},
        {transform:"translate(0,0)",opacity:1,offset:1-245/duration,easing:"ease-in"},
        {transform:away,opacity:0}
      ],{duration,fill:"none"});
      image.style.opacity="0";
      movement.startTime=startTime+start;
      if(lean)movement.onfinish=()=>image.remove();
    }
  }
  function advanceIntro(){
    if(phase!=="intro" || !box.open)return;
    const ms=performance.now()-startTime;
    if(ms>=10600){showMail();return;}
    dial.hidden=ms<1300 || ms>=4300;
    const next=ms<1300?1300:ms<4300?4300:10600;
    phaseTimer=setTimeout(advanceIntro,Math.max(1,next-ms));
  }
  // The triangular flap has more room on the first line. Break at a space
  // when possible and leave the full, unabridged salutation on the page.
  function fitAddress(){
    if(address.childElementCount)return;
    const width=address.getComputedTextLength();
    if(width<=150)return;
    const label=address.textContent;
    if(width<=200){
      address.style.fontSize=20*150/width+"px";
      return;
    }
    const target=label.length*.56;
    const gaps=Array.from(label.matchAll(/ /g),m=>m.index);
    const cut=gaps.sort((a,b)=>Math.abs(a-target)-Math.abs(b-target))[0] ?? label.length;
    const rows=[label.slice(0,cut),label.slice(cut).trim()].filter(Boolean);
    address.textContent="";
    address.style.fontSize="15px";
    rows.forEach((row,i)=>{
      const line=document.createElementNS(address.namespaceURI,"tspan");
      line.textContent=row;
      line.setAttribute("x",150);
      line.setAttribute("y",rows.length===1?99:i?109:90);
      address.append(line);
      const limit=i?121:rows.length===1?154:180;
      if(line.getComputedTextLength()>limit){
        line.setAttribute("textLength",limit);
        line.setAttribute("lengthAdjust","spacingAndGlyphs");
      }
    });
  }
  function showMail(){
    phase="mail";mail.hidden=false;skip.hidden=true;sky.style.opacity=.5;
    fitAddress();
    flock.replaceChildren();
    flySwallows(flock,"mail",lean);
    halo.removeAttribute("hidden");
    clearLetters();
    ctx.clearRect(0,0,w,h);
    mail.focus();
    prepareShow?.();
  }
  function countdown(progress){
    const r=dialRadius();
    const angle=Math.PI*2*progress-Math.PI/2;
    ctx.save();ctx.translate(w/2,h/2);
    ctx.lineWidth=1.5;
    ctx.strokeStyle="#ffe6a14d";
    ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.stroke();
    ctx.strokeStyle="#ffdda1";ctx.fillStyle="#fff3ce";
    ctx.beginPath();ctx.arc(0,0,r,-Math.PI/2,angle);ctx.stroke();
    for(let i=0;i<60;i++){
      const length=i%5?3:8;
      ctx.globalAlpha=i/60<progress?.85:.26;
      ctx.fillRect(-.7,-r-6-length,1.4,length);
      ctx.rotate(Math.PI/30);
    }
    ctx.globalAlpha=1;
    ctx.shadowColor="#ffba62";ctx.shadowBlur=12;
    ctx.beginPath();ctx.arc(Math.cos(angle)*r,Math.sin(angle)*r,4,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  function paint(ms){
    if(phase==="intro" && ms>=10600){showMail();return;}
    const index=sequence.findLastIndex(([start])=>ms>=start);
    const start=sequence[index]?.[0],end=sequence[index+1]?.[0] || 10600;
    ctx.clearRect(0,0,w,h);
    ctx.globalAlpha=phase==="intro" && ms>1200?.32:.55;
    for(const col of streams){
      const height=col.image.height;
      const head=(ms*col.speed/1000+col.offset)%(h+height);
      const top=Math.round(head)-height;
      const visible=Math.min(height,ms*.001*h*col.speed/128-top);
      if(visible>0)ctx.drawImage(col.image,0,0,17,visible,col.x,top,17,visible);
    }
    ctx.globalAlpha=1;
    if(phase!=="intro" || index<0)return;
    const spread=Math.max(0,1-(ms-start)/330,1-(end-ms)/245)**2;
    const label=sequence[index][1];
    if(word!==label)targets(label);
    if(index<3)countdown((ms-start)/(end-start));
    ctx.globalAlpha=1-spread;
    ctx.fillStyle=light;
    // The assembled word stays still for most of each beat.
    if(spread===0 && settled){
      ctx.fill(settled);
    }else{
      const path=new Path2D();
      for(const [x,y,dx,dy,size] of dots)path.rect(x+dx*spread,y+dy*spread,size,size);
      ctx.fill(path);
      if(spread===0)settled=path;
    }
    ctx.globalAlpha=1;
  }
  function updateScrollHint(){
    main.parentElement.classList.toggle("unread",phase==="done" && main.scrollHeight-main.clientHeight-main.scrollTop>3);
  }
  main.addEventListener("scroll",updateScrollHint,{passive:true});
  // Lay out the whole letter once. Only move the reveal edge and caret, so
  // neither Vietnamese graphemes nor the remaining lines reflow on each tick.
  function revealText(count){
    if(count===0 || !ink.firstChild){
      ink.textContent=text;
      rest.textContent="";
    }
    if(count===chars.length){
      paragraph.style.clipPath="";
      rest.style.transform="";
      return;
    }
    if(count===0){paragraph.style.clipPath="inset(100%)";return;}
    cursor.setStart(ink.firstChild,offsets[count-1]);
    cursor.setEnd(ink.firstChild,offsets[count]);
    const rect=cursor.getBoundingClientRect(),bounds=paragraph.getBoundingClientRect();
    const x=rect.right-bounds.left,y=rect.top-bounds.top;
    const top=y-2,bottom=y+rect.height+2;
    // Finish geometry reads before updating the clip and caret.
    const scroll=count%3===0 && main.scrollHeight>main.clientHeight
      ? rect.bottom-main.getBoundingClientRect().bottom+8 : 0;
    paragraph.style.clipPath=`polygon(0 0,100% 0,100% ${top}px,${x+2}px ${top}px,${x+2}px ${bottom}px,0 ${bottom}px)`;
    rest.style.transform=`translate(${x}px,${y}px)`;
    if(scroll>0)main.scrollTop+=scroll;
  }
  function type(count){
    if(count===typed)return;
    const typedBefore=typed; typed=count;
    if(lean)revealText(count);
    else{
      ink.textContent=chars.slice(0,count).join("");
      rest.textContent=chars.slice(count).join("");
    }
    if(count && count-typedBefore<=2 && (count===chars.length || (!lean && count%3===0)) && main.scrollHeight>main.clientHeight){
      cursor.selectNodeContents(ink);
      const rect=Array.from(cursor.getClientRects()).pop();
      if(rect) main.scrollTop+=Math.max(0,rect.bottom-main.getBoundingClientRect().bottom+8);
    }
    if(count===chars.length){
      phase="done";box.classList.remove("typing");
      box.classList.add("complete");
      updateScrollHint();
      if(compact)cancelAnimationFrame(frame);
      skip.hidden=true;get("#again").hidden=still || reducedMotion.matches;
      get("#save").hidden=!saveLetter;
      get("#more").hidden=false;
      get("#more").focus({preventScroll:true});
    }
  }
  function showLetter(instant){
    phase="typing"; t0=performance.now();
    onOpen?.();
    prepareShow?.();
    updateScrollHint();
    flock.replaceChildren();
    halo.setAttribute("hidden","");
    scatterPetals();
    box.classList.remove("opening");
    mail.hidden=true;paper.hidden=false;sky.style.opacity=.35;
    // Keep a still backdrop behind the paper while the petals and balloons move.
    if(layered){
      clearLetters();
      if(lean){
        rain.replaceChildren();
      }else{
        rain.style.opacity=.19;
        for(const animation of rain.getAnimations({subtree:true}))animation.pause();
      }
    }else if(compact && !instant)paint(performance.now()-startTime);
    skip.hidden=false;skip.textContent="Đọc ngay";
    box.classList.add("typing");
    main.scrollTop=0;typed=-1;
    type(instant?chars.length:0);
    if(!instant){
      skip.focus();
      if(layered)frame=requestAnimationFrame(tick);
    }
  }
  function tick(now){
    if(!box.open || reducedMotion.matches)return;
    frame=requestAnimationFrame(tick);
    if(now-last<(compact?15:32))return;
    last=now;
    const elapsed=now-t0;
    if(!layered && (!compact || phase!=="typing"))paint(now-startTime);
    if(phase==="opening" && elapsed>570){showLetter(false);return;}
    if(phase==="typing"){
      // Reveal pairs on the smallest devices, keeping the original end time.
      const count=Math.max(0,Math.floor((elapsed-420)/msPerChar));
      type(count>=chars.length?chars.length:lowPower?count-count%2:count);
    }
  }
  let startTime;
  function start(){
    cancelAnimationFrame(frame);
    resetGift();halo.setAttribute("hidden","");
    phase="intro";last=0;startTime=t0=performance.now();
    const instant=still || reducedMotion.matches;
    box.className=instant?"still":lean?"lean":"";
    sky.style.opacity=1;
    rain.style.opacity=.32;
    word=null;clearLetters();
    startRain();
    flock.replaceChildren();
    petals.replaceChildren();garden.replaceChildren();lights.replaceChildren();
    ctx.clearRect(0,0,w,h);
    paper.hidden=mail.hidden=get("#again").hidden=get("#save").hidden=get("#more").hidden=true;
    skip.hidden=false;skip.textContent="Bỏ qua";skip.focus();
    if(!instant)flySwallows(flock,"intro",lean);
    if(instant)showLetter(true);
    else if(layered){
      prepTimer=setTimeout(()=>prepareWord(0),100);
      advanceIntro();
    }else frame=requestAnimationFrame(tick);
  }
  mail.onclick=unseal;
  skip.onclick=()=>{
    if(phase==="typing"){
      type(chars.length);
      main.scrollTop=0;
      updateScrollHint();
    }else showLetter(false);
  };
  get("#again").onclick=start;
  get("#save").onclick=()=>saveLetter?.({name,text},box);
  get("#more").onclick=()=>{
    if(phase!=="done")return;
    if(!box.animate || still || reducedMotion.matches || !revealSky?.()){
      box.close("continue");
      return;
    }
    phase="leaving";
    box.classList.add("leaving");
    const fade=box.animate([{opacity:1},{opacity:0}],{duration:220,easing:"ease-out",fill:"forwards"});
    fade.onfinish=fade.oncancel=()=>box.close("continue");
  };
  get("#exit").onclick=()=>box.close();
  const stop=()=>box.close();
  box.onclose=()=>{
    cancelAnimationFrame(frame);
    resetGift();
    clearLetters();
    clearTimeout(resizeTimer);
    window.removeEventListener("tet-lean",lighten);
    window.removeEventListener("resize",scheduleResize);
    window.removeEventListener("hashchange",stop);
    reducedMotion.removeEventListener("change",start);
    host.remove();
    finish(box.returnValue==="continue");
  };
  window.addEventListener("resize",scheduleResize);
  window.addEventListener("hashchange",stop);
  reducedMotion.addEventListener("change",start);
  box.showModal();resize();start();
}
