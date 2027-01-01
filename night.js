"use strict";
const $=s=>document.querySelector(s);
const music=$("audio"), age=$("#age"), form=$("form"), sky=$("#sky");
const ctx=sky.getContext("2d"), reduced=matchMedia("(prefers-reduced-motion: reduce)");
let muted=false, scene="home", card, effects=true, still=false;
for(let n=1;n<=120;n++)age.add(new Option(n+" tuổi",n));
const recipient=$("#recipient"), dedication=$("#dedication");
const invitation=dedication.textContent;
function recipientName(){
  return recipient.value.trim().replace(/\s+/g," ").normalize("NFC");
}
function addressLetter(){
  const name=recipientName();
  dedication.textContent=name ? "Nguyên gửi "+name+" một lá thư đầu năm." : invitation;
}
recipient.addEventListener("input",addressLetter);
window.addEventListener("pageshow",addressLetter);
for(const field of [recipient,age]){
  field.addEventListener("invalid",()=>{
    field.setCustomValidity(field===age ? "Bạn chọn tuổi để nhận thư nhé." : "Bạn nhập tên hoặc biệt danh nhé.");
  });
  field.addEventListener("input",()=>field.setCustomValidity(""));
}
const saveReceipt=window.tetReceipts?.attach(form);
let recordReceipt;
$("#accept").addEventListener("click",()=>recordReceipt?.(4));
$("#music").before(tetPlaylist.picker());
function showTrack(text,showNote=false){
  $("#track span").textContent=text;
  $("#track svg").toggleAttribute("hidden",!showNote);
}
function syncMusic(){
  $("#music-label").textContent=music.paused?"Bật nhạc":"Tắt nhạc";
  $("#music").setAttribute("aria-pressed",String(!music.paused));
  const track=tetPlaylist.current;
  if(music.paused)showTrack(muted?"Đã tắt nhạc":"Chạm để bật nhạc",!muted);
  else showTrack(track.title+" – "+track.artist,true);
}
music.addEventListener("trackchange",()=>{lastCue=null;syncMusic();});
music.onplay=syncMusic;
music.onpause=syncMusic;
function play(){music.play().catch(()=>showTrack("Chạm Bật nhạc để thử lại"));}
$("#music").onclick=()=>{muted=!music.paused;if(muted)music.pause();else play();};
// Some browsers require a user gesture before audible playback.
function unlockMusic(event){
  if(event.target.closest("#music,#motion") || muted || !music.paused)return;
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
function playPop(size,group,index){
  if(!pop || fx.state!=="running" || scene==="letter" || still || music.muted || document.hidden)return;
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
  const level=music.paused ? .22 : .28*music.volume;
  gain.gain.value=level*Math.min(size,1)/Math.sqrt(group);
  source.connect(gain).connect(fx.destination);
  activePops.add(source);
  source.onended=()=>{activePops.delete(source);source.disconnect();gain.disconnect();};
  source.start(now+index*.035);
}
// Prepare the next sky underneath the opaque letter, but don't launch anything
// or advance a soundtrack cue until the recipient actually opens the show.
let reading=false,prepared=false,prepTimer,prepIdle;
function cancelPreparation(){
  clearTimeout(prepTimer);
  if(prepIdle!==undefined)window.cancelIdleCallback?.(prepIdle);
  prepTimer=prepIdle=undefined;
}
const skyMenu=$("#sky-menu");
function closeSkyMenu(){
  skyMenu.open=false;
  skyMenu.querySelector("summary").focus({preventScroll:true});
}
function dismissSkyMenu(event){
  if(skyMenu.open && !skyMenu.contains(event.target))skyMenu.open=false;
}
document.addEventListener("pointerdown",dismissSkyMenu);
document.addEventListener("focusin",dismissSkyMenu);
skyMenu.addEventListener("keydown",event=>{
  if(event.key==="Escape" && skyMenu.open){
    event.preventDefault();
    closeSkyMenu();
  }
});
// Restore focus before a dialog captures the element to return to.
skyMenu.addEventListener("click",event=>{
  if(event.target.closest("button,a"))closeSkyMenu();
},true);
function stageControls(staged){
  skyMenu.open=false;
  skyMenu.hidden=scene!=="show";
  document.documentElement.toggleAttribute("data-staged",staged);
  $("header").hidden=!staged && scene==="letter";
  $("section").hidden=!staged && scene!=="show";
}
function prepareShow(){
  reading=true;
  if(scene!=="letter" || prepared || prepTimer!==undefined || prepIdle!==undefined ||
     still || !leanEffects || !lights.animate || document.hidden)return;
  function build(){
    prepIdle=undefined;
    if(scene!=="letter" || document.hidden || still)return;
    stageControls(true);
    buildSky();
    prepared=true;
    // Give the browser a chance to paint the next text before preparing 2027.
    function prepareYear(){
      prepIdle=prepTimer=undefined;
      if(!prepared || scene!=="letter" || document.hidden)return;
      art.prepareYear();
      if(!fireworks)warmHeart();
    }
    if(window.requestIdleCallback)prepIdle=requestIdleCallback(prepareYear);
    else prepTimer=setTimeout(prepareYear,180);
  }
  prepTimer=setTimeout(()=>{
    prepTimer=undefined;
    if(window.requestIdleCallback)prepIdle=requestIdleCallback(build,{timeout:650});
    else build();
  },500);
}
function setScene(next){
  if(next!=="show")clearWish();
  const reuse=next==="show" && prepared && w===innerWidth && h===innerHeight && !still;
  cancelPreparation();
  reading=false;
  if(scene==="show" || next==="letter")quietPops();
  scene=next;
  lights.hidden=next==="letter";
  stageControls(false);
  $("main").hidden=next!=="home";
  sky.style.cursor=next==="show"?"crosshair":"default";
  if(scrollY)scrollTo(0,0);
  if(reuse){
    clearTimeout(resizeTimer);
    prepared=false;
    fireworks?.postMessage({paused:document.hidden});
    lanternWorker?.postMessage({paused:document.hidden});
    launchScene();
  }else{
    resize();
  }
  if(next==="show"){
    if(still)spring.displayName();
    else art.welcomeYear();
  }
  if(next==="show" && music.paused)playPop(1,1,0);
  if(next==="show")recordReceipt?.(3);
  if(next==="home"){spring.reset();recordReceipt=undefined;resetReply();}
}
function letter(){
  setScene("letter");
  function revealSky(){
    if(!prepared || still)return false;
    setScene("show");
    return true;
  }
  playGreeting({...card, still, prepareShow, revealSky, saveLetter:window.openKeepsake, onOpen:()=>recordReceipt?.(1)},proceed=>{
    muted=music.paused;
    syncMusic();
    if(scene==="letter")setScene(proceed?"show":"home");
  },"Ngắm pháo hoa");
}
form.onsubmit=e=>{
  e.preventDefault();
  if(scene!=="home" || !form.matches(":valid"))return;
  const name=recipientName();
  if(!name)return;
  card={name,text:newYearWish(name,Number(age.value),$("#relationship").value),music};
  recordReceipt=saveReceipt?.({name,age:Number(age.value),text:card.text});
  resetReply();
  $("h2").textContent="Chúc mừng năm mới, "+name+"!";
  if(!muted&&music.paused)play();
  letter();
};
$("#read").onclick=letter;
$("#back").onclick=()=>{setScene("home");recipient.select();};

// Draw the skyline once per resize and reflect the fireworks in the water.
const background=$(".skyline"), bg=background.getContext("2d");
const mobile=matchMedia("(pointer:coarse), (max-width:700px)");
// A large screen can also belong to a low-end computer. Keep one worker
// for the lean desktop path, as on the smallest phones.
const sharedSurface=lowPower || !mobile.matches;
let compact,layered,lean,resizeTimer,launchTimer;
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

// Paint one paper lantern at high resolution, then reuse it at different depths.
function paperLantern(){
  const image=document.createElement("canvas");
  image.width=image.height=144;
  const pen=image.getContext("2d");
  pen.translate(72,72);
  const halo=pen.createRadialGradient(0,6,0,0,6,66);
  halo.addColorStop(0,"#ffaf3caa");halo.addColorStop(.4,"#ff653744");halo.addColorStop(1,"#ff401000");
  pen.fillStyle=halo;pen.fillRect(-72,-72,144,144);
  const silk=pen.createRadialGradient(0,19,1,0,19,46);
  silk.addColorStop(0,"#fffbc1");silk.addColorStop(.4,"#ffaf49");silk.addColorStop(1,"#e33c35");
  pen.fillStyle=silk;
  pen.beginPath();pen.moveTo(-13,21);pen.quadraticCurveTo(-22,-17,-15,-24);
  pen.quadraticCurveTo(0,-29,15,-24);pen.quadraticCurveTo(22,-17,13,21);
  pen.quadraticCurveTo(0,27,-13,21);pen.fill();
  pen.strokeStyle="#fff3a978";pen.lineWidth=1.5;
  for(const x of [-10,10]){
    pen.beginPath();pen.moveTo(x,-24);pen.lineTo(x*.7,21);pen.stroke();
  }
  pen.fillStyle="#fff6ae";pen.beginPath();pen.ellipse(0,21,13,3,0,0,Math.PI*2);pen.fill();
  return image;
}
const lantern=paperLantern();
let lanterns,stars,headingTop,moon;
function nightLights(){
  // Soft city glow and moonlight are baked into the static skyline.
  const narrow=w<900 && scene==="home";
  const x=w*(narrow?.34:.265), y=narrow?(headingTop+66)/2:h*.2;
  const radius=Math.min(w*.042,h*.037,34,narrow?Math.max(0,(headingTop-105)/3):34);
  moon=radius>5?{x,y,r:radius}:null;
  if(moon)drawMoon(x,y,radius);
  const haze=bg.createLinearGradient(0,h*.48,0,horizon);
  haze.addColorStop(0,"#ff899200");haze.addColorStop(.82,"#ff947048");haze.addColorStop(1,"#ffbf7666");
  bg.fillStyle=haze;bg.fillRect(0,h*.48,w,horizon-h*.48);
  stars=Array.from({length:Math.min(64,Math.ceil(w/17))},()=>({
    x:rand()*w,y:rand()*h*.66,phase:rand()*6.28,size:6+rand()*12
  }));
  const count=lean?(sharedSurface?3:4):Math.min(24,Math.max(8,Math.round(w/72)));
  lanterns=Array.from({length:count},(_,i)=>({
    x:i%2 ? .98-rand()*.22 : .02+rand()*.19, offset:(i+rand())/count,
    size:(i%4===0?1:.32+rand()*.45)*Math.min(96,w*.17), speed:.018+rand()*.016
  }));
}
function drawMoon(x,y,radius){
  const moonlight=bg.createRadialGradient(x,y,0,x,y,radius*5);
  moonlight.addColorStop(0,"#ffcd9266");moonlight.addColorStop(.28,"#ffbc7930");moonlight.addColorStop(1,"#ffae6900");
  bg.fillStyle=moonlight;bg.fillRect(0,0,w,horizon);
  bg.fillStyle="#fff1c8";bg.beginPath();
  bg.arc(x,y,radius,.14*Math.PI,1.52*Math.PI);
  bg.quadraticCurveTo(x-radius*.36,y+radius*.48,x+radius*.905,y+radius*.426);
  bg.fill();
}
function atmosphere(time){
  for(const s of stars){
    ctx.globalAlpha=.52+.44*Math.sin(time*1.7+s.phase);
    ctx.drawImage(glows.get("#fff2c9"),s.x-s.size/2,s.y-s.size/2,s.size,s.size);
  }
  const cycle=time/7.5, t=cycle%1*6;
  if(!still && t<1){
    const x=w*(.73+.16*Math.sin(Math.floor(cycle)*21))-t*Math.min(w*.6,580);
    const y=h*.055+t*Math.min(h*.26,205);
    const trail=ctx.createLinearGradient(x,y,x+110,y-50);
    trail.addColorStop(0,"#fff8df");trail.addColorStop(1,"#ffd1f000");
    ctx.globalAlpha=Math.sin(t*Math.PI);
    ctx.strokeStyle=trail;ctx.lineWidth=1.6;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+110,y-50);ctx.stroke();
    ctx.drawImage(glows.get("#fff2c9"),x-14,y-14,28,28);
  }
  for(const l of lanterns){
    const progress=(l.offset+time*l.speed)%1;
    const wave=Math.sin(time*.67+l.offset*18);
    const x=w*l.x+wave*Math.min(20,w*.03), y=h*(.75-progress*.78);
    const edge=Math.min(1,Math.max(0,(Math.abs(x-w/2)-250)/70));
    const opacity=scene==="show"?.55:Math.min(1,Math.max(edge,(headingTop-y)/48,.22));
    ctx.globalAlpha=opacity*Math.min(1,progress*8,(1-progress)*8);
    ctx.save();ctx.translate(x,y);ctx.rotate(wave*.16);
    ctx.drawImage(lantern,-l.size/2,-l.size/2,l.size,l.size);
    ctx.restore();
  }
  ctx.globalAlpha=1;
}
// On phones the compositor moves small luminous layers, leaving the full sky untouched.
const lights=$("#lights");
const surprises=createSurprises(lights,()=>card?.name,burst,playEffect);
const spring=createSpring({
  lights,burst,surprises,paintMai:pen=>art.paintMai(pen),
  getName:()=>scene==="show"?card.name:"",
  isStill:()=>still,isLean:()=>lean
});
const secrets=createSecrets(lights,$("section p"),playEffect,spring.find);
const art=createNightArt(sky,lights,surprises,playEffect,secrets.flower,tapSky,spring);
setupRiver(art.lotus);
const shells=[];
// Keep the regular layered renderer until the worker has its own working canvas.
let fireworks,illustrations,lanternWorker,workerReady=false;
const workerURL="fireworks-worker.js?v=32";
const foreground=new Set(["moon","flower","dragon","shower","stroke"]);
function renderer(key){
  return illustrations && foreground.has(key)?illustrations:fireworks;
}
const sentArtwork=new Set();
const silhouettes=["heart","star","butterfly","planet"];
const samples=new Map();
function silhouette(shape){
  if(!samples.has(shape))samples.set(shape,Array.from({length:100},(_,i)=>art.point(shape,i)));
  return samples.get(shape);
}
// Warm only reusable artwork, one silhouette per idle task. A tap can still
// supply the same samples immediately if the idle callback hasn't run yet.
function warmFireworks(worker){
  let slot=0;
  function prepare(){
    if(worker!==fireworks || document.hidden)return;
    const shape=silhouettes[slot++],key=shape+"0";
    if(!sentArtwork.has(key)){
      worker.postMessage({key,points:silhouette(shape),prepare:true});
      sentArtwork.add(key);
    }
    if(slot<silhouettes.length)schedule();
  }
  function schedule(){
    if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:350});
    else setTimeout(prepare,80);
  }
  schedule();
}
const sprites=new Set();
let ambient=[],ambientAnimations=[],cometImage;
function playEffect(effect,params){
  if(!workerReady || !sprites.has(effect))return false;
  renderer(effect).postMessage({effect,...params});
  return true;
}
// Decode the original vector artwork once, not on the first tap. The normal
// DOM renderers remain available while preparing or if bitmap transfer fails.
async function rasterSVG(source,width,height,padding=0,ratio=1){
  const svg=source.cloneNode(true);
  svg.setAttribute("width",width);
  svg.setAttribute("height",height);
  const image=new Image();
  image.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await image.decode();
  const buffer=document.createElement("canvas");
  buffer.width=width+padding*2;buffer.height=height+padding*2;
  const pen=buffer.getContext("2d");
  if(padding){
    pen.shadowColor="#ff401b55";pen.shadowOffsetY=4*ratio;pen.shadowBlur=22*ratio;
  }
  pen.drawImage(image,padding,padding);
  return buffer;
}
async function prepareSprite(worker,key,source){
  if(!window.createImageBitmap || worker!==fireworks)return;
  try{
    let image=source();
    if(image instanceof SVGElement){
      const box=image.viewBox.baseVal;
      const width=key==="lotus"?Math.min(68,w*.14):Math.min(168,w*.27,h*.19);
      image=await rasterSVG(image,Math.ceil(width*2.5),Math.ceil(width*2.5*box.height/box.width));
    }
    // Sample the large illustrations once at their peak on-screen dimensions.
    // Preserve the full resolution of artwork that still needs to grow.
    const target=secrets.maxWidth(key);
    const pixels=target && Math.ceil(target*lights.querySelector(".bursts").width/w);
    const options=pixels && pixels<image.width ? {
      resizeWidth:pixels,resizeHeight:Math.ceil(pixels*image.height/image.width),resizeQuality:"high"
    }:undefined;
    const bitmap=await createImageBitmap(image,options);
    if(worker!==fireworks || (key==="stroke" && !illustrations && !sharedSurface)){bitmap.close();return;}
    renderer(key).postMessage({sprite:key,bitmap},[bitmap]);
    sprites.add(key);
  }catch{ /* This browser can still animate the original SVG or canvas. */ }
}
function stopHeader(){
  lanternWorker?.terminate();
  lanternWorker=null;
  $("header").classList.remove("painted");
  $("#lucky .header-art")?.remove();
}
// Give the small, high-DPI lamp its own presentation cycle. A delayed lamp
// frame should never hold up the whole sky or require layout on every tick.
async function prepareHeader(worker){
  try{
    const silk=$(".lantern"),d=Math.min(3,devicePixelRatio);
    const pad=Math.ceil(30*d);
    const buffer=await rasterSVG(silk,Math.round(silk.clientWidth*d),Math.round(silk.clientHeight*d),pad,d);
    if(worker!==fireworks)return;
    const image=await createImageBitmap(buffer);
    if(worker!==fireworks){image.close();return;}
    const layer=buffer.cloneNode();
    layer.className="header-art";
    layer.setAttribute("aria-hidden","true");
    layer.style.cssText=`width:${buffer.width/d}px;height:${buffer.height/d}px;left:${-pad/d}px;top:${-pad/d}px`;
    const canvas=layer.transferControlToOffscreen();
    const lamp=lanternWorker=new Worker("lantern-worker.js?v=29");
    lamp.onerror=()=>{if(lamp===lanternWorker)stopHeader();};
    lamp.onmessage=()=>{
      if(lamp!==lanternWorker)return;
      $("#lucky").append(layer);
      $("header").classList.add("painted");
    };
    lamp.postMessage({canvas,image,pad,paused:document.hidden || scene==="letter"},[canvas,image]);
  }catch{if(worker===fireworks)stopHeader();}
}
function stopFireworks(restore=false){
  if(restore && sprites.has("sky")){
    lights.prepend(...ambient);
    for(const animation of ambientAnimations)animation.play();
  }
  ambient=[];ambientAnimations=[];cometImage=null;
  stopHeader();
  stopIllustrations();
  fireworks?.terminate();
  fireworks=null;workerReady=false;sentArtwork.clear();sprites.clear();
  lights.querySelector(".bursts")?.remove();
}
async function prepareSky(worker){
  const lotus=prepareSprite(worker,"lotus",()=>art.lotus);
  // On the smallest devices the background is already painted. Leave the
  // worker asleep between bursts, but keep the lotus sprite ready for taps.
  if(lowPower || scene==="home" || !lights.getAnimations)return;
  await Promise.all([lotus,prepareSprite(worker,"lantern",()=>lantern),prepareSprite(worker,"comet",()=>cometImage)]);
  if(worker!==fireworks || !["lotus","lantern","comet"].every(key=>sprites.has(key)))return;
  worker.postMessage({sky:{
    stars:stars.filter((s,i)=>i%12===0),
    lanterns,
    flowers:art.flowers
  }});
  sprites.add("sky");
  if(!sharedSurface)prepareHeader(worker);
  // Read animations before changing styles to avoid repeated synchronous layout.
  ambientAnimations=ambient.flatMap(node=>node.getAnimations());
  for(const animation of ambientAnimations)animation.pause();
  for(const node of ambient)node.remove();
}
function stopIllustrations(){
  illustrations?.terminate();
  illustrations=null;
  for(const key of foreground)sprites.delete(key);
  lights.querySelector(".illustrations")?.remove();
}
// Large translucent pictures and the continuous fireworks can rasterize
// independently. This surface sleeps between gestures and never owns the UI.
function startIllustrations(canvas){
  if(scene==="home")return;
  try{
    const layer=canvas.cloneNode();
    layer.className="illustrations";
    const surface=layer.transferControlToOffscreen();
    const worker=illustrations=new Worker(workerURL+"&overlay=1");
    const fallback=()=>{if(worker===illustrations)stopIllustrations();};
    worker.onerror=fallback;
    worker.onmessage=event=>{if(event.data!=="ready")fallback();};
    worker.postMessage({canvas:surface,width:w,height:h,horizon,overlay:true},[surface]);
    if(document.hidden)worker.postMessage({paused:true});
    lights.append(layer);
  }catch{stopIllustrations();}
}
function startFireworks(){
  if(!lean || location.protocol==="file:" || !window.Worker || !window.OffscreenCanvas ||
    !HTMLCanvasElement.prototype.transferControlToOffscreen)return;
  try{
    const canvas=document.createElement("canvas");
    canvas.className="bursts";
    const budget=!mobile.matches?620000:sharedSurface?220000:420000;
    const density=Math.min(1,devicePixelRatio,Math.sqrt(budget/(w*h)));
    canvas.width=Math.round(w*density);canvas.height=Math.round(h*density);
    canvas.style.cssText="inset:0;width:100%;height:100%";
    const surface=canvas.transferControlToOffscreen();
    const worker=fireworks=new Worker(workerURL);
    worker.onmessage=event=>{
      if(worker!==fireworks)return;
      if(event.data!=="ready"){stopFireworks();return;}
      workerReady=true;
      if(document.hidden || scene==="letter")worker.postMessage({paused:true});
      sprites.add("charge");sprites.add("cancelCharge");sprites.add("trail");
      prepareSprite(worker,"koi",surprises.fish);
      prepareSky(worker);
      if(illustrations || sharedSurface)prepareSprite(worker,"stroke",()=>art.sparkle);
      if(scene!=="home")warmFireworks(worker);
      secrets.attach((key,canvas)=>{
        if(!sprites.has(key))prepareSprite(worker,key,()=>canvas);
      });
    };
    worker.onerror=()=>{if(worker===fireworks)stopFireworks(true);};
    worker.postMessage({canvas:surface,width:w,height:h,horizon,lowPower},[surface]);
    lights.append(canvas);
    // Two-core phones share one full-screen surface for the sky and drawings.
    // Keep the main thread free for taps and use CSS for the small lantern.
    if(!sharedSurface)startIllustrations(canvas);
  }catch{stopFireworks();}
}
function layer(x,y,width,height=width,ratio=1){
  const image=document.createElement("canvas");
  image.width=Math.ceil(width*ratio);image.height=Math.ceil(height*ratio);
  image.style.cssText=`left:${x-width/2}px;top:${y-height/2}px;width:${width}px;height:${height}px`;
  lights.append(image);
  const pen=image.getContext("2d");
  pen.scale(ratio,ratio);
  return pen;
}
function floatLights(){
  const quiet=lean && lowPower && scene!=="home";
  for(const [i,s] of stars.entries()){
    if(quiet || (lean && i%12!==0)){
      bg.globalAlpha=.35+.26*Math.cos(s.phase);
      bg.drawImage(glows.get("#fff2c9"),s.x-s.size/2,s.y-s.size/2,s.size,s.size);
      bg.globalAlpha=1;
      continue;
    }
    const pen=layer(s.x,s.y,s.size);
    pen.drawImage(glows.get("#fff2c9"),0,0,s.size,s.size);
    pen.canvas.animate([{opacity:.12},{opacity:.96}],{
      duration:1850,delay:-s.phase*590,direction:"alternate",iterations:Infinity,easing:"ease-in-out"
    });
  }
  for(const l of lanterns){
    if(quiet){
      bg.globalAlpha=.46;
      bg.drawImage(lantern,l.x*w-l.size/2,(.75-l.offset*.72)*h-l.size/2,l.size,l.size);
      bg.globalAlpha=1;
      continue;
    }
    const pen=layer(l.x*w,.75*h,l.size,l.size,1.5);
    pen.drawImage(lantern,0,0,l.size,l.size);
    const frames=Array.from({length:41},(_,i)=>{
      const t=i/40, wave=Math.sin(t*.67/l.speed+l.offset*18);
      const rise=t*.78*h;
      const brightness=scene!=="home"?.55:Math.min(1,Math.max(.22,(headingTop-.75*h+rise)/48));
      return {opacity:brightness*Math.min(1,t*8,(1-t)*8),
        transform:`translate(${wave*Math.min(20,w*.03)}px,${-rise}px) rotate(${wave*.16}rad)`};
    });
    pen.canvas.animate(frames,{duration:1000/l.speed,delay:-1000*l.offset/l.speed,iterations:Infinity});
  }
  if(quiet)return;
  const comet=layer(.8*w+55,.055*h-25,138,78);
  const trail=comet.createLinearGradient(14,64,124,14);
  trail.addColorStop(0,"#fff8df");trail.addColorStop(1,"#ffd1f000");
  comet.strokeStyle=trail;comet.lineWidth=1.6;
  comet.beginPath();comet.moveTo(14,64);comet.lineTo(124,14);comet.stroke();
  comet.drawImage(glows.get("#fff2c9"),0,50,28,28);
  cometImage=comet.canvas;
  const flight=`translate(${-Math.min(w*.6,580)}px,${Math.min(h*.26,205)}px)`;
  comet.canvas.animate([{opacity:0,transform:"translate(0,0)"},{opacity:1,offset:.08},
    {opacity:0,transform:flight,offset:.17},{opacity:0,transform:flight}],{duration:7500,iterations:Infinity});
}
function launchTrail(x,y,duration,onArrival){
  if(playEffect("trail",{x,y,duration})){
    const worker=fireworks;
    if(onArrival)setTimeout(()=>{if(worker===fireworks && !document.hidden)onArrival();},duration);
    return;
  }
  const trail=document.createElement("i");
  trail.style.cssText=`left:${x}px;top:${y}px`;
  lights.append(trail);
  const fly=trail.animate([{transform:`translateY(${horizon-y}px)`},{transform:"translateY(0)"}],
    {duration,easing:"cubic-bezier(.3,.5,.75,1)"});
  fly.onfinish=()=>{
    if(!trail.isConnected)return;
    trail.remove();
    if(!document.hidden)onArrival?.();
  };
}
// Group sparks by drag and lifetime. Keep separate paths for the bright trails,
// lingering embers and their compressed, inverted reflection on the river.
function makeShell(shape,size,sparks){
  const span=Math.ceil(size*2.35+26);
  const ratio=lean?Math.min(1.2,360/span):Math.min(1.45,440/span);
  const rays=layer(0,0,span,span,ratio), embers=lean?rays:layer(0,0,span,span,ratio);
  const water=layer(0,0,span,span*.16);
  for(const pen of new Set([rays,embers,water]))pen.translate(span/2,pen===water?span*.08:span/2);
  rays.lineCap="round";rays.lineWidth=1.65;
  for(const p of sparks){
    const dx=p.vx,dy=p.vy;
    rays.strokeStyle=p.color;rays.beginPath();
    rays.moveTo(dx*.88,dy*.88);rays.lineTo(dx,dy);rays.stroke();
    rays.drawImage(p.sprite,dx-10,dy-10,20,20);
    if(!lean){
      embers.globalAlpha=.5+rand()*.5;
      embers.drawImage(p.sprite,dx-8,dy-8,16,16);
    }else{
      rays.fillStyle="#fff7d6";
      rays.fillRect(dx-1,dy-1,2,2);
    }
    if(p.reflect){
      water.fillStyle=p.color;
      water.fillRect(dx,-dy*.16,6+rand()*7,1.3);
      water.fillRect(dx-4,-dy*.16+3,4,1);
    }
  }
  const group=document.createElement("div");
  group.style.cssText="position:absolute;left:0;top:0;width:0;height:0";
  group.append(rays.canvas);
  if(!lean)group.append(embers.canvas);
  lights.append(group);
  const reflection=group.cloneNode();
  reflection.append(water.canvas);
  lights.append(reflection);
  function fly(pen,life,drag,strength){
    const frames=Array.from({length:21},(_,i)=>{
      const t=life*i/20;
      const fall=24*t*t, expansion=1-Math.exp(-drag*t);
      const shimmer=pen===rays?1:.8+.2*Math.cos(i*2.1);
      return {transform:`translateY(${pen===water?-.16*fall:fall}px) scale(${expansion})`,
        opacity:strength*shimmer*(1-i/20)};
    });
    return pen.canvas.animate(frames,{duration:life*1000,fill:"forwards"});
  }
  const animations=[fly(rays,lean?1.65:1.15,2.65,1),fly(water,1.7,2.5,.5)];
  if(!lean)animations.push(fly(embers,1.95,2.25,1));
  return {shape,group,reflection,animations,size};
}
// The fallback can reuse the opening heart just like an expired burst.
function warmHeart(){
  const size=Math.min(w*.32,h*.27);
  const sparks=silhouette("heart").map(([x,y,color],i)=>({
    vx:x*size,vy:y*size,color,sprite:glows.get(color),reflect:i%3===0
  }));
  const shell=makeShell("heart",size,sparks);
  for(const animation of shell.animations)animation.finish();
  shells.push(shell);
}
// Reuse the artwork and timelines. A repeated tap changes only placement and playback.
function playShell(shell,x,y,size,age){
  shells.push(shell);
  // Retire only the oldest bloom when many bursts overlap.
  const oldest=shells.at(lean?-4:-6);
  if(oldest)for(const animation of oldest.animations){
    if(animation.playState!=="finished")animation.finish();
  }
  const scale=size/shell.size;
  shell.group.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
  shell.reflection.style.transform=`translate(${x}px,${horizon+(horizon-y)*.16}px) scale(${scale})`;
  for(const animation of shell.animations){
    animation.currentTime=age*1000;
    animation.play();
  }
}
function resize(){
  cancelPreparation();
  prepared=false;
  clearTimeout(resizeTimer);
  clearTimeout(launchTimer);
  cancelAnimationFrame(raf);
  stopFireworks();
  spring.clearSky();
  secrets.reset();
  art.reset();
  for(const shell of shells)for(const animation of shell.animations)animation.cancel();
  // The mobile keyboard may resize the sky just after launch.
  const flying=lights.querySelector(".wish-flight");
  if(!flying)lights.replaceChildren();
  else for(const child of Array.from(lights.children))if(child!==flying)child.remove();
  if(still && flying)for(const animation of flying.getAnimations())animation.finish();
  shells.length=0;
  if(scene==="letter"){
    stageControls(false);
    if(reading)prepareShow();
    return;
  }
  buildSky();
  launchScene();
}
function buildSky(){
  const show=scene!=="home";
  compact=mobile.matches || leanEffects;
  layered=compact && !still && !!lights.animate;
  lean=layered && leanEffects;
  $("section p").textContent=still?"Chạm để chọn vị trí pháo hoa":"Chạm bắn pháo hoa · Kéo vẽ sao · Giữ để ước";
  document.documentElement.toggleAttribute("data-lean",lean);
  document.documentElement.toggleAttribute("data-quiet-sky",lean && lowPower && show);
  w=innerWidth;h=innerHeight;horizon=Math.floor(.844*h);
  headingTop=show?0:$(".year").getBoundingClientRect().top;
  const d=Math.min(devicePixelRatio,compact?1.25:2);
  sky.width=layered?1:w*d;sky.height=layered?1:h*d;ctx.scale(d,d);
  background.width=w;background.height=h;
  nightLights();
  if(!still)secrets.start(w,h,moon,show);
  art.decorate(bg,w,h,horizon,{lean,still,show,headingTop});
  if(layered){
    floatLights();
    if(lean && !lowPower && show)ambient=Array.from(lights.children).filter(el=>!el.classList.contains("wish-flight"));
    startFireworks();
    if(lean && !sharedSurface && show)document.fonts.ready.then(()=>{
      if(lean && scene!=="home")surprises.prepareWish();
    });
  }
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
}
function launchScene(){
  particles=[];rockets=[];last=next=0;
  lastCue = null;
  if(scene!=="show" || still){
    for(const x of [.14,.86])burst(x*w,launchHeight(x<.5?.34:.24),true,1,1,0,x<.5?"bloom":"round");
  }else burst(w*.5,h*.31,true,1,1,0,"heart");
  render(performance.now());
}
function launchHeight(ratio){
  if(scene==="show" || w>=900)return h*ratio;
  return Math.max(85,68+(headingTop-68)*ratio*1.8);
}
function burst(x,y,initial=false,scale=1,group=1,index=0,shape="round"){
  if(!initial)playPop(scale,group,index);
  const size=Math.min(w*.32,h*.27)*scale*(scene==="show"?1:w<700?.58:.78);
  const age=initial && (still || scene==="home") ? (layered?.32:.58) : 0;
  const special=shape!=="round" && shape!=="bloom";
  // Burst messages follow canvas setup in FIFO order. Even a beat that lands
  // during startup needs no temporary full-size canvases on the main thread.
  const key=fireworks ? shape+(special?0:Math.floor(rand()*3)) : null;
  if(fireworks && (special || sentArtwork.has(key))){
    const points=sentArtwork.has(key)?undefined:silhouette(shape);
    fireworks.postMessage({key,x,y,size,age,points});
    sentArtwork.add(key);
    return;
  }
  if(layered && !fireworks){
    const variants=shells.filter(s=>s.shape===shape);
    const first=variants[0];
    const maxCopies=special?2:shape==="round"?(lean?3:4):(lean?2:3);
    if(first && (variants.length>=maxCopies || first.animations.at(-1).playState==="finished")){
      shells.splice(shells.indexOf(first),1);
      playShell(first,x,y,size,age);
      return;
    }
  }
  const color=shape==="heart"?"#ff90cf":colors[Math.floor(rand()*colors.length)];
  const rays=lean && lowPower?60:compact?88:138;
  const count=special?100:scene==="show"?Math.round(rays*scale):compact?64:108;
  const points=fireworks?new Array(count):null;
  const limit=compact?360:1800;
  if(particles.length+count>limit)particles.splice(0,particles.length+count-limit);
  for(let i=0;i<count;i++){
    const a=i*2*Math.PI/count, inner=i%4===0;
    let vx=Math.cos(a),vy=Math.sin(a);
    let reach=inner?.52:.83+rand()*.32;
    if(shape==="bloom"){
      reach=inner?.3:.48+.57*Math.abs(Math.sin(2.5*a));
    }
    let tint=inner || i%7===0?"#fff2c9":color;
    if(special){
      [vx,vy,tint]=silhouette(shape)[i];
      reach=1;
    }
    if(points)points[i]=[vx*reach,vy*reach,tint];
    else particles.push({x,y,vx:vx*reach*size,vy:vy*reach*size,age,
      life:1.25+rand()*1.15,color:tint,sprite:glows.get(tint),reflect:i%3===0});
  }
  if(fireworks){
    sentArtwork.add(key);
    fireworks.postMessage({key,x,y,size,age,points});
  }else if(layered){
    playShell(makeShell(shape,size,particles),x,y,size,age);
    particles.length=0;
  }
}
// Anchor each launch to the active recording, including after track changes.
let lastCue=null;
function salvo(index,time,elapsed){
  const chorus=tetPlaylist.current.choruses.some(([start,end])=>time>=start && time<end);
  // Keep the downbeats and the shaped finale. On slow devices leave space
  // between them instead of stacking several full-size shells on every beat.
  if((!chorus || lean) && index%2!==0)return;
  const accent=chorus && index%4===0;
  const pair=chorus && index%2===0;
  const count=lean ? (pair && !accent && !lowPower?2:1) : (accent?3:pair?2:1);
  for(let i=0;i<count;i++){
    const feature=accent && (lean || i===1);
    const seed=index*7+i*53;
    const position=count===1?.5+.29*Math.sin(seed*1.21):.18+.64*i/(count-1)+.045*Math.sin(seed);
    const x=w*(feature && lean?.5:position);
    const y=h*(.29+.12*Math.sin(seed*.73+1));
    const size=feature?(lean?1:1.24):count>1?.76:chorus?.68:.94;
    if(elapsed>=0){
      if(lastCue<time && elapsed<.16){
        const shape=feature ? art.finale(index/4) : "round";
        burst(x,y,false,size,count,i,shape);
      }
    }else{
      const t=1+elapsed/.62;
      if(t<0)continue;
      if(layered){
        if(lastCue<=time-.62)launchTrail(x,y,-elapsed*1000);
        continue;
      }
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
  const {origin,interval}=tetPlaylist.current;
  const index=Math.floor((now-origin)/interval);
  for(let k=index;k<=index+2;k++){
    const time=origin+k*interval;
    salvo(k,time,now-time);
  }
  lastCue=now;
  const untilBeat=origin+(index+1)*interval-now;
  const untilLaunch=(untilBeat-.62+2*interval)%interval;
  return Math.max(4,Math.min(untilBeat,untilLaunch,.2)*1000+1);
}
// The compositor advances the rocket and the sparks. Wake JavaScript only to
// launch a rocket, start a burst or check the current audio cue.
function scheduleSky(){
  clearTimeout(launchTimer);
  if(document.hidden || !layered || scene==="letter")return;
  let delay;
  if(scene==="show" && !music.paused){
    delay=music.seeking?100:musicShow();
  }else{
    lastCue=null;
    const x=w*(scene==="show"?.09+rand()*.82:rand()<.5?.13:.87);
    const y=launchHeight(.13+rand()*.32);
    launchTrail(x,y,(horizon-y)*1000/(h*.92),()=>{
      if(scene==="home" || music.paused)burst(x,y,false,1,1,0,art.randomShape());
    });
    delay=scene==="home"?2100:lean?850+rand()*350:360+rand()*510;
  }
  launchTimer=setTimeout(scheduleSky,delay);
}
for(const event of ["play","pause","seeked","trackchange"]){
  music.addEventListener(event,()=>{
    if(layered && scene==="show"){lastCue=null;scheduleSky();}
  });
}
function render(now){
  if(document.hidden)return;
  if(layered){scheduleSky();return;}
  if(!still)raf=requestAnimationFrame(render);
  const elapsed=last?now-last:0;
  if(last && elapsed<(compact?15:32))return;
  const dt=Math.min(.1,elapsed/1000);last=now;
  ctx.clearRect(0,0,w,h);
  atmosphere(still?0:now/1000);
  const synced=scene==="show" && !music.paused && !still;
  if(synced){
    rockets.length=0;
    if(!music.seeking)musicShow();
  }else lastCue=null;
  if(!synced && now>next&&!still){
    const x=scene==="show"?.09+rand()*.82:rand()<.5?.13:.87;
    const end=launchHeight(.13+rand()*.32);
    rockets.push({x:x*w,y:horizon,end});
    next=now+(scene==="show"?360+rand()*510:2100);
  }
  if(!compact)ctx.globalCompositeOperation="lighter";
  for(const r of rockets){
    r.y-=dt*h*.92;
    ctx.fillStyle="#ffd793";ctx.fillRect(r.x,r.y,2,12);
    if(r.y<=r.end)burst(r.x,r.end,false,1,1,0,art.randomShape());
  }
  rockets=rockets.filter(r=>r.y>r.end);
  ctx.lineWidth=1.6;ctx.lineCap="round";
  let alive=0;
  for(const p of particles){
    if(!still)p.age+=dt;
    if(p.age>=p.life)continue;
    particles[alive++]=p;
    const t=p.age, a=1-Math.exp(-2.5*t);
    const x=p.x+p.vx*a, y=p.y+p.vy*a+24*t*t;
    if(x < -12 || x>w+12 || y < -12 || y>h+12)continue;
    ctx.globalAlpha=Math.max(0,1-t/p.life)*(scene==="show"?1:.72)*(.85+.15*Math.cos(21*t+p.vx));
    if(!compact || t<.85){
      const b=1-Math.exp(-1.8*t);
      ctx.strokeStyle=p.color;
      ctx.beginPath();ctx.moveTo(p.x+p.vx*b,p.y+p.vy*b+17*t*t);ctx.lineTo(x,y);ctx.stroke();
    }
    ctx.drawImage(p.sprite,x-9,y-9,18,18);
    if(compact && !p.reflect)continue;
    ctx.fillStyle=p.color;
    ctx.globalAlpha*=.35;
    const ripple=Math.sin(t*9+y);
    ctx.fillRect(x+ripple*9,horizon+(horizon-y)*.16,7+4*ripple,1);
  }
  particles.length=alive;
  ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
}
let tap=0;
function tapSky(e){
  if(scene==="letter" || (still && scene==="home"))return;
  spring.clearName();
  if(!still && secrets.tap(e.clientX,e.clientY,e.clientY>=horizon))return;
  if(!still && e.clientY>=horizon){
    art.release(e.clientX,e.clientY);
    return;
  }
  const shape=art.finale(tap++);
  if(still)particles=[];
  burst(e.clientX,e.clientY,still,scene==="home"?.75:1,1,0,shape);
  if(still){last=0;render(performance.now());}
}
const motion=$("#motion");
function syncMotion(){
  still=!effects || reduced.matches;
  document.documentElement.toggleAttribute("data-still",still);
  motion.setAttribute("aria-pressed",String(!still));
  motion.setAttribute("aria-disabled",String(reduced.matches));
  motion.title=reduced.matches?"Đã giảm chuyển động theo thiết bị":still?"Bật hiệu ứng":"Tắt hiệu ứng";
  if(still)quietPops();
  resize();
}
motion.onclick=()=>{if(!reduced.matches){effects=!effects;syncMotion();}};
addEventListener("resize",()=>{
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(resize,120);
});
document.addEventListener("visibilitychange",()=>{
  if(workerReady)fireworks.postMessage({paused:document.hidden || scene==="letter"});
  illustrations?.postMessage({paused:document.hidden});
  lanternWorker?.postMessage({paused:document.hidden || scene==="letter"});
  cancelAnimationFrame(raf);
  clearTimeout(launchTimer);
  if(document.hidden){quietPops();return;}
  if(scene==="letter" && reading)prepareShow();
  if(scene!=="letter"){last=0;lastCue=null;render(performance.now());}
});
// Rebuilding an active show would cut off the year and its reflection.
// If the show already started, use the sample on the next scene change.
window.addEventListener("tet-lean",()=>{
  if(!still && !lean){
    if(scene==="home")resize();
    else if(scene==="letter" && reading)prepareShow();
  }
},{once:true});
reduced.addEventListener("change",syncMotion);
syncMotion();

const replyDialog=$("#reply"),replyText=$("#reply-text"),replySend=$("#reply-send");
function resetReply(){
  replyDialog.close();
  $("#reply-open").hidden=!recordReceipt?.reply;
  $("#reply-open span").textContent="Hồi âm";
  $("#reply-open").classList.remove("sent");
  $("#reply-compose").hidden=false;
  $("#reply-status").textContent="";
  replyText.value="";
  replyText.disabled=replySend.disabled=false;
  updateReplyButton();
}
$("#reply-open").onclick=()=>replyDialog.showModal();
$("#reply-close").onclick=()=>replyDialog.close();
function updateReplyButton(){
  const hasText=!!replyText.value.trim();
  $("#reply-send span").textContent=hasText?"Gửi lời nhắn":"Gửi trái tim";
  replySend.classList.toggle("has-text",hasText);
}
replyText.oninput=updateReplyButton;
replySend.onclick=async()=>{
  const current=recordReceipt;
  if(!current?.reply || replySend.disabled)return;
  replySend.disabled=replyText.disabled=true;
  $("#reply-status").textContent="Đang gửi…";
  let saved=false;
  try{saved=await current.reply(replyText.value.trim() || "♥");}catch{}
  if(current!==recordReceipt)return;
  if(saved){
    $("#reply-compose").hidden=true;
    $("#reply-open span").textContent="Đã gửi";
    $("#reply-open").classList.add("sent");
    $("#reply-status").textContent="Đã gửi đến Nguyên. Cảm ơn bạn đã nhắn lại!";
    if(replyDialog.open)$("#reply-close").focus();
  }else{
    $("#reply-status").textContent="Chưa xác nhận được. Bạn thử gửi lại nhé.";
    replySend.disabled=replyText.disabled=false;
  }
};

const wishDialog=$("#wish"),wishText=$("#wish-text"),launchWish=$("#wish-launch");
let wishSeal=art.blessings[0],wishTimer;
function previewWish(word){
  wishSeal=word;
  $("#wish-preview").replaceChildren(art.paintLamp(word));
  for(const button of $("#wish-seals").children)
    button.setAttribute("aria-pressed",String(button.textContent===word));
}
for(const word of art.blessings){
  const button=document.createElement("button");
  button.textContent=word;
  button.onclick=()=>previewWish(word);
  $("#wish-seals").append(button);
}
function updateWish(){
  $("#wish-count").textContent=wishText.value.length+"/100";
  launchWish.disabled=!wishText.value.trim();
}
function clearWish(){
  clearTimeout(wishTimer);
  $("#wish-status").textContent="";
  $(".wish-flight")?.remove();
  wishText.value="";
  wishSeal=art.blessings[0];
  updateWish();
}
$("#wish-open").onclick=()=>{
  previewWish(wishSeal);
  updateWish();
  wishDialog.showModal();
};
$("#wish-close").onclick=()=>wishDialog.close();
wishText.oninput=updateWish;
launchWish.onclick=()=>{
  const message=wishText.value.trim().replace(/\s+/g," ");
  if(!message || !wishDialog.open || scene!=="show")return;
  const seal=wishSeal;
  wishDialog.close();
  clearWish();
  spring.find("lamp");
  art.wishLamp(seal,message,still);
  $("#wish-status").textContent="Đã thả đèn "+seal+". Chúc điều ước của bạn thành hiện thực!";
  wishTimer=setTimeout(()=>$("#wish-status").textContent="",8000);
};
window.addEventListener("pagehide",clearWish);
