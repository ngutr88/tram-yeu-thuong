"use strict";

function createNightArt(sky,lights,surprises,playEffect,bloom,tapSky){
  const patterns=["heart","star","butterfly","planet","bloom","round"];
  const tau=Math.PI*2;
  const gold="#fff2c9",pink="#ff90cf",blue="#90e8ff";
  let w,h,water,lean,show,stroke,pressed;
  const flowers=[];

  // One Đinh Mùi greeting, above the skyline and clear of the controls.
  function welcomeGoat(){
    if(!show)return [];
    // Wrapped names on short screens can occupy most of the lower half.
    const ceiling=h<520?60:76;
    const floor=h<520 || w<365?document.querySelector("body>section h2").getBoundingClientRect().top-12:h*.7;
    const size=Math.min(238,w*.43,h*.35,(floor-ceiling)*.95);
    if(size<64)return [];
    const goat=document.createElement("div");
    goat.className="spring-goat";
    goat.setAttribute("aria-hidden","true");
    goat.style.cssText=`position:absolute;left:0;top:0;width:${size}px;pointer-events:none;z-index:1`;
    goat.innerHTML=`<svg viewBox="0 0 240 184" style="display:block;width:100%;overflow:visible" stroke-linejoin="round" stroke-linecap="round">
      <defs>
        <linearGradient id="kid-coat" x2=".15" y2="1">
          <stop stop-color="#fffef1"/><stop offset=".64" stop-color="#fff1ca"/><stop offset="1" stop-color="#ffbd77"/>
        </linearGradient>
        <linearGradient id="kid-gold" x2=".3" y2="1">
          <stop stop-color="#fff2a0"/><stop offset=".55" stop-color="#ffb532"/><stop offset="1" stop-color="#b44e26"/>
        </linearGradient>
        <linearGradient id="kid-cloud" x2="0" y2="1">
          <stop stop-color="#fff8d5"/><stop offset=".53" stop-color="#ffcea1"/><stop offset="1" stop-color="#e56a70"/>
        </linearGradient>
        <path id="kid-star" d="M0 -8Q1 -1 7 0Q1 1 0 8Q-1 1 -7 0Q-1 -1 0 -8" fill="#fff4ae"/>
      </defs>
      <g fill="none" stroke="#ffdc8d">
        <path d="M-24 147Q19 159 76 143M-4 162Q33 168 62 158" opacity=".7"/>
        <path d="M7 133Q34 139 53 133" opacity=".45"/>
      </g>
      <use href="#kid-star" x="20" y="148"/><use href="#kid-star" x="52" y="119"/>
      <use href="#kid-star" transform="translate(213 94) scale(.65)"/>
      <g fill="#ffdf8c"><circle cx="4" cy="142" r="2"/><circle cx="38" cy="158" r="1.5"/><circle cx="42" cy="125" r="2"/></g>
      <g stroke="#c87a45" stroke-width="1.6">
        <path fill="#edaa6a" d="M93 102L115 120L108 144L98 141L101 125L81 116ZM123 112L144 142L152 138L143 103Z"/>
        <path fill="#714044" d="M99 134L111 138L108 146L95 144ZM139 135L150 131L154 140L143 144Z"/>
        <path class="tail" fill="url(#kid-coat)" d="M79 99Q52 96 56 71L63 78L64 71Q81 79 79 99Z"/>
        <path fill="url(#kid-coat)" d="M143 65C127 94 91 68 73 91Q58 106 74 123L64 140L75 144L92 119Q107 127 132 120L148 128L170 117L165 108L149 114L145 108Q160 93 157 74Z"/>
        <path fill="#794245" d="M67 134L79 139L74 147L61 143ZM162 110L170 106L176 115L168 119Z"/>
        <path fill="#f9b14d" stroke="none" d="M74 92Q86 80 106 86Q99 89 96 99Q87 94 83 104Q77 104 74 92Z"/>
        <path fill="none" stroke="#fff7c8" d="M86 96Q91 88 96 92"/>
        <path fill="#c52642" stroke="#9c2c37" d="M139 81Q110 82 100 67Q87 53 67 62L79 53L66 46Q91 40 107 59Q119 72 141 66Z"/>
        <path fill="none" stroke="#ffca59" d="M79 46L87 60M86 47L94 63"/>
        <path fill="#e4383f" stroke="#b73138" d="M130 74Q132 93 156 95L151 104Q124 100 120 81Z"/>
        <path fill="none" stroke="#ffcd65" d="M124 83Q131 97 152 100"/>
        <circle cx="147" cy="105" r="7" fill="url(#kid-gold)"/>
        <path fill="none" stroke="#90372c" d="M146 112L148 107"/>
        <g class="kid-head">
          <path fill="url(#kid-gold)" d="M170 48Q165 24 143 10Q172 9 183 44Z"/>
          <path fill="#ffd48e" d="M178 52Q193 35 208 42Q203 61 181 63Z"/>
          <path fill="#f89485" stroke="none" d="M186 56Q192 46 202 46Q197 55 186 56Z"/>
          <path fill="url(#kid-coat)" d="M155 86Q156 100 174 106L172 99L180 102L177 84Z"/>
          <path fill="url(#kid-coat)" d="M131 67C128 41 149 29 170 37Q191 41 192 62L200 72Q207 88 187 94Q158 102 137 83Z"/>
          <path fill="url(#kid-gold)" d="M142 51Q137 28 103 21Q139 10 158 41Z"/>
          <path fill="none" stroke="#b77138" d="M125 20L121 26M137 23L131 31M147 29L140 37M161 16L155 20M172 25L164 29"/>
          <path fill="url(#kid-coat)" d="M146 51Q130 37 107 51Q116 72 138 65Z"/>
          <path fill="#ffad91" stroke="none" d="M138 55Q131 49 115 53Q126 64 138 60Z"/>
          <path fill="#fff8dc" d="M146 47Q139 36 153 31Q148 24 146 24Q156 21 166 30Q180 29 183 43L172 40Q164 52 157 44L151 49"/>
          <ellipse cx="181" cy="80" rx="20" ry="13" fill="#ffd7ac" stroke="none"/>
          <ellipse cx="149" cy="75" rx="8" ry="4" fill="#ff9e80" stroke="none"/>
          <g fill="#442137" stroke="none">
            <ellipse cx="160" cy="62" rx="5.6" ry="7"/><ellipse cx="187" cy="60" rx="3.3" ry="5.4"/>
            <circle fill="white" cx="162" cy="59" r="2"/><circle fill="white" cx="188" cy="58" r="1.4"/>
            <path fill="#81403a" d="M178 74Q185 70 191 73Q191 77 185 79Q179 78 178 74Z"/>
          </g>
          <path fill="none" stroke="#894331" d="M185 78V81M174 81Q179 87 185 81Q190 85 193 80"/>
        </g>
      </g>
      <path fill="url(#kid-cloud)" stroke="#ffe4a3" stroke-width="2" d="M30 153Q57 152 64 142Q72 132 89 140Q100 130 117 143Q134 133 150 141C157 118 194 118 198 140Q218 134 224 151Q205 148 193 159Q181 170 161 164Q148 183 119 171Q98 173 91 163Q62 166 30 153Z"/>
      <path fill="none" stroke="#fff8ce" stroke-width="3" d="M61 152H101Q120 152 128 161Q146 176 154 150C160 123 190 128 188 144C185 156 167 153 174 144M196 151L210 146"/>
    </svg>`;
    lights.append(goat);
    const duration=5400;
    const frames=Array.from({length:49},(_,i)=>{
      const t=i/48,a=t*tau;
      const x=(w+size*1.2)*t-size*1.1;
      const path=h*(.46-.11*t-.05*Math.sin(a)) - size*.38 + size*.045*Math.sin(3*a);
      const y=Math.max(ceiling,Math.min(floor-size*.81,path));
      return {transform:`translate(${x}px,${y}px) rotate(${-3*Math.cos(a)}deg)`};
    });
    const ride=goat.animate(frames,{duration,fill:"both"});
    ride.onfinish=()=>goat.remove();
    const animations=[ride];
    if(!lean){
      for(const [part,pivot,angle,cycles] of [[".kid-head","144px 78px",8,6],[".tail","77px 94px",25,18]]){
        const node=goat.querySelector(part);
        node.style.transformOrigin=pivot;
        animations.push(node.animate([{transform:"rotate(-4deg)"},{transform:`rotate(${angle}deg)`}],
          {duration:duration/cycles,iterations:cycles,direction:"alternate",easing:"ease-in-out"}));
      }
    }
    return animations;
  }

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
  function paintAurora(){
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
    return ribbon;
  }
  // The artwork has a fixed size. Reuse it across scenes and rotations.
  let ribbon;
  function aurora(bg,still){
    ribbon??=paintAurora();
    if(lean || still){
      bg.save();bg.globalAlpha=.72;
      bg.drawImage(ribbon,-.1*w,0,w*1.2,h*.52);bg.restore();
    }else{
      ribbon.className="aurora";
      lights.append(ribbon);
    }
  }

  // Paint the wood, buds and flowers once. Only the small canvases move.
  function paintMai(pen){
    function fill(d,color){pen.fillStyle=color;pen.fill(new Path2D(d));}
    fill("M-6 196Q26 158 64 150L92 122Q119 119 150 89L178 83Q205 51 259 39Q211 54 182 87L152 95Q123 126 97 130L70 160Q32 174 -6 216Z","#461e36");
    fill("M0 193L32 166L64 150L92 122L122 112L150 89L178 83Q205 51 259 39Q216 51 181 86L151 92L124 115L94 126L66 155L35 168Z","#d67b52");
    fill("M29 175Q54 139 46 104L64 65L50 105Q59 139 37 174M95 128Q138 130 160 143L215 130L160 139Q127 123 102 123M145 97L137 65L154 20L141 65L151 94M199 68L231 72L273 60L231 69L202 65","#965044");
    for(const [x,y,a,s] of [[48,115,-2,1],[48,104,-.8,.8],[79,142,.7,.9],[139,69,-2,.8],[161,141,-.5,.85],[193,72,-1.35,.9],[230,69,.8,.65],[62,76,-1.4,.7]]){
      pen.save();pen.translate(x,y);pen.rotate(a);pen.scale(s,s);
      fill("M0 0Q8 -17 32 -8Q17 6 0 0","#658777");
      fill("M0 0Q8 -17 32 -8Q16 -10 0 0","#b5bb71");
      pen.restore();
    }
    for(const [x,y,a] of [[64,65,.6],[154,21,.4],[215,130,1.3],[258,39,1.1],[272,60,1],[109,118,-.2]]){
      pen.save();pen.translate(x,y);pen.rotate(a);
      fill("M0 4C-10 -2 -5 -13 0 -13S9 -3 0 4","#ffac32");
      fill("M0 3Q-6 -2 -5 -10L0 -5L5 -10Q6 -2 0 3","#b35832");
      pen.restore();
    }
    const silk=pen.createLinearGradient(0,0,0,-23);
    silk.addColorStop(0,"#df551c");silk.addColorStop(.54,"#ffbb26");silk.addColorStop(1,"#fff3a7");
    const petal=new Path2D("M0 1C-16 -8 -12 -26 0 -22C13 -26 16 -8 0 1");
    for(const [x,y,size,angle] of [[19,177,23,.3],[49,120,18,.7],[53,86,13,.5],[73,151,14,.6],[93,125,24,.1],[138,66,17,.5],[154,93,13,.6],[162,141,20,.2],[190,132,10,.7],[202,65,19,.8],[234,48,12,.2],[242,67,9,.4]]){
      pen.save();pen.translate(x,y);pen.scale(size/22,size/22);pen.rotate(angle);
      const halo=pen.createRadialGradient(0,0,5,0,0,38);
      halo.addColorStop(0,"#ff971196");halo.addColorStop(1,"#ff850000");
      pen.fillStyle=halo;pen.fillRect(-38,-38,76,76);
      for(let i=0;i<5;i++){
        pen.rotate(tau/5);
        pen.fillStyle=silk;pen.fill(petal);
        pen.strokeStyle="#ffe58a";pen.lineWidth=.75;pen.stroke(petal);
        fill("M0 0L-3 -14L0 -5L3 -16Z","#e77f2280");
      }
      for(let i=0;i<10;i++){
        pen.rotate(tau/10);
        const length=i%2?7:10;
        pen.fillStyle="#b34a22";pen.fillRect(-.45,0,.9,length);
        pen.fillStyle="#fff7cc";pen.beginPath();pen.arc(0,length,1.25,0,tau);pen.fill();
      }
      pen.restore();
    }
  }

  // A single painted pair of wings folds independently of the flight path.
  function butterfly(){
    const wings=document.createElement("canvas");
    wings.width=120;wings.height=96;
    const pen=wings.getContext("2d");
    pen.translate(60,48);
    const silk=pen.createLinearGradient(0,-40,0,40);
    silk.addColorStop(0,"#fffbd2");silk.addColorStop(.45,"#ffce43");silk.addColorStop(1,"#ff794f");
    const wing=new Path2D("M2 3C6 -13 34 -44 54 -39Q54 -11 32 0C53 9 33 34 20 32Q4 29 2 3Z");
    const veins=new Path2D("M3 3Q20 -18 49 -34M3 3L32 0M3 3Q17 9 24 27M3 -6Q5 -23 15 -24");
    for(let i=0;i<2;i++){
      pen.scale(-1,1);
      pen.fillStyle=silk;pen.fill(wing);
      pen.lineWidth=2.4;pen.strokeStyle="#fff5b1";pen.stroke(wing);
      pen.strokeStyle="#bd5718";pen.lineWidth=1.6;pen.stroke(veins);
      pen.fillStyle="#fffadd";
      for(const [x,y,r] of [[43,-20,4],[35,-12,3],[29,15,4],[23,21,2]]){
        pen.beginPath();pen.arc(x,y,r,0,tau);pen.fill();
      }
    }
    pen.fillStyle="#8c4423";pen.beginPath();pen.ellipse(0,1,3,16,0,0,tau);pen.fill();
    return wings;
  }
  let wings;
  function flutter(x,y,right,preview=false){
    const max=lean?3:6;
    const count=Math.min(max-lights.querySelectorAll(".mai-butterfly").length,preview?1:lean?2:4);
    const dir=right?-1:1;
    for(let i=0;i<count;i++){
      const flight=document.createElement("span");
      flight.className="mai-butterfly";
      const size=Math.min(w*.085,42)*(1-i*.13);
      flight.style.cssText=`position:absolute;left:${x-size/2}px;top:${y-size*.4}px;width:${size}px;height:${size*.8}px;z-index:2;opacity:0`;
      wings??=butterfly();
      const canvas=wings.cloneNode();
      canvas.getContext("2d").drawImage(wings,0,0);
      canvas.style.cssText="inset:0;width:100%;height:100%";
      flight.append(canvas);
      lights.append(flight);
      const duration=3000+220*i,delay=(preview?950:0)+110*i;
      const span=Math.min(w*.36,260)*(1-.16*i);
      const lift=Math.min(y-45,h*.32)*(1+i*.12);
      const frames=Array.from({length:41},(_,j)=>{
        const t=j/40,a=t*tau*1.6+i;
        const dx=dir*(span*t+14*(Math.sin(a)-Math.sin(i)));
        const dy=-lift*t+11*(Math.cos(a*1.5)-Math.cos(i*1.5));
        return {opacity:Math.min(1,t*9,(1-t)*4),
          transform:`translate(${dx}px,${dy}px) rotate(${dir*(28+21*Math.cos(a))}deg) scale(${1-.36*t})`};
      });
      const beat=130+i*12;
      canvas.animate([{transform:"scaleX(1)"},{transform:"scaleX(.23)"}],
        {duration:beat,delay,direction:"alternate",iterations:duration/beat,easing:"ease-in-out"});
      flight.animate(frames,{duration,delay}).onfinish=()=>flight.remove();
    }
  }
  function maiBranches(still,headingTop){
    const narrow=w<900;
    // Reserve room for the year while the title font and entry animation settle.
    const width=narrow?Math.min(w*.32,156,(h-480)*.5,(headingTop-92)/.75):Math.min((w-540)*.43,h*.39,360);
    if(width<64)return;
    const height=width*.75;
    const moving=!still && !!sky.animate;
    const ratio=Math.min(2,devicePixelRatio);
    for(const right of [true,false]){
      const top=right?(narrow?74:h*.29):h*.74-height;
      if(!right && narrow)continue;
      const branch=document.createElement("canvas");
      branch.className="mai-branch";
      branch.width=Math.round(width*ratio);branch.height=Math.round(height*ratio);
      branch.style.cssText=`z-index:1;width:${width}px;height:${height}px;top:${top}px;${right?"right":"left"}:0;transform-origin:${right?"100% 10%":"0 90%"}`;
      const pen=branch.getContext("2d");
      if(right){pen.translate(branch.width,branch.height);pen.rotate(Math.PI);}
      pen.scale(branch.width/288,branch.height/216);
      paintMai(pen);
      lights.append(branch);
      if(!moving)continue;
      branch.style.pointerEvents="auto";
      branch.style.cursor="pointer";
      branch.onclick=e=>flutter(e.clientX,e.clientY,right);
      if(right)flutter(w-width*.55,top+height*.55,right,true);
      branch.animate([{transform:"rotate(-1.2deg)"},{transform:"rotate(1.5deg)"}],
        {duration:right?4200:5100,iterations:Infinity,direction:"alternate",easing:"ease-in-out"});
      const count=lean?3:narrow?5:7;
      for(let i=0;i<count;i++){
        const petal=document.createElement("span");
        petal.className="mai-petal";
        const u=(i*.38+.24)%.72+.14, size=Math.max(4,width*(.025+.009*(i%3)));
        const x=width*u, y=top+height*(right?u:1-u);
        petal.style.cssText=`position:absolute;${right?"right":"left"}:${x}px;top:${y}px;width:${size}px;height:${size*1.35}px;border-radius:80% 45% 75% 35%;background:linear-gradient(135deg,#fff6ab,#ffae22 65%,#f06a24)`;
        lights.append(petal);
        const fall=Math.min(water-y,narrow?headingTop-y+104:h*.39);
        const duration=5200+i*410;
        const frames=Array.from({length:21},(_,j)=>{
          const t=j/20, phase=t*tau*(1.2+i*.13);
          const drift=narrow?-u*(1-(1-t)**2):.13*t;
          const dx=(right?-1:1)*width*(.12*Math.sin(phase)+drift);
          const dy=fall*(.62*t+.38*t*t)+4*Math.sin(phase*2);
          return {transform:`translate(${dx}px,${dy}px) rotate(${phase*1.6}rad) scaleX(${.15+.85*Math.abs(Math.cos(phase))})`,
            opacity:Math.min(.95,t*9,(1-t)*4)};
        });
        petal.animate(frames,{duration,delay:-duration*((i+.3)/count),iterations:Infinity});
      }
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

  // Cache the silk, gold trim and lettering. Each flight moves just one small layer.
  const blessings=["An","Phúc","Lộc","Thọ","Xuân"];
  const silkLamps=new Map();
  let lampIndex=0,riverStart;
  function paintLamp(word){
    const sheet=document.createElement("canvas");
    sheet.width=320;sheet.height=360;
    const pen=sheet.getContext("2d");
    pen.scale(2,2);pen.translate(80,85);
    const halo=pen.createRadialGradient(0,12,8,0,12,80);
    halo.addColorStop(0,"#ffbc44cc");halo.addColorStop(.6,"#ff722b55");halo.addColorStop(1,"#ff672000");
    pen.fillStyle=halo;pen.fillRect(-80,-68,160,160);
    const silk=pen.createRadialGradient(0,26,4,0,26,79);
    silk.addColorStop(0,"#ffea83");silk.addColorStop(.55,"#ff6826");silk.addColorStop(1,"#ac1039");
    const shade=new Path2D("M-25 39Q-44 -19 -29 -42Q0 -55 29 -42Q44 -19 25 39Q0 49 -25 39Z");
    pen.fillStyle=silk;pen.fill(shade);
    pen.strokeStyle="#ffdc83";pen.lineWidth=1.2;pen.stroke(shade);
    pen.stroke(new Path2D("M-32 -35Q0 -47 32 -35M-33 -32Q0 -44 33 -32M-27 32Q0 39 27 32"));
    pen.strokeStyle="#ffe4a56e";
    pen.stroke(new Path2D("M-21 -45Q-31 -16 -18 41M21 -45Q31 -16 18 41"));
    pen.fillStyle="#ffdc86";pen.beginPath();pen.arc(0,-3,23,0,tau);pen.fill();
    pen.strokeStyle="#bc3721";pen.beginPath();pen.arc(0,-3,21,0,tau);pen.stroke();
    pen.fillStyle="#922317";pen.textAlign="center";pen.textBaseline="middle";
    pen.font="600 18px Lora, serif";pen.fillText(word,0,-3,37);
    pen.fillStyle="#fffbc8";pen.beginPath();pen.ellipse(0,40,24,4,0,0,tau);pen.fill();
    for(const [x,y,r] of [[-45,-27,5],[42,17,4],[12,58,3],[-9,72,2],[5,81,1]]){
      pen.save();pen.translate(x,y);pen.scale(r,r);
      pen.fill(new Path2D("M0 -1.4Q.15 -.1 1 0Q.15 .1 0 1.4Q-.15 .1 -1 0Q-.15 -.1 0 -1.4"));pen.restore();
    }
    return sheet;
  }
  function releaseLamp(x,y,drift){
    if(lights.querySelectorAll(".river-lamp").length>=(lean?2:5))return;
    const word=blessings[lampIndex++%blessings.length];
    if(!silkLamps.has(word))silkLamps.set(word,paintLamp(word));
    const sheet=silkLamps.get(word),lamp=sheet.cloneNode();
    lamp.getContext("2d").drawImage(sheet,0,0);
    lamp.className="river-lamp";
    const size=Math.min(175,w*.41,h*.36);
    x=Math.max(size*.28,Math.min(w-size*.28,x));
    // Leave room to read the seal even after a swipe all the way to the top.
    y=Math.max(h*.49,Math.min(y,h*.74));
    lamp.style.cssText=`width:${size}px;left:${x-size/2}px;top:${y-size*.53}px;z-index:2`;
    lights.append(lamp);
    const travel=Math.max(size*.28-x,Math.min(w-size*.28-x,drift*.65+(w*.5-x)*.22));
    const frames=Array.from({length:49},(_,i)=>{
      const t=i/48,wave=Math.sin(t*tau*1.45);
      const dx=travel*t+wave*size*.13,dy=-(y+size*.45)*(.55*t+.45*t*t);
      const scale=.55+.5*Math.min(1,t*6)-.48*t*t;
      return {opacity:Math.min(1,t*10,(1-t)*5),
        transform:`translate(${dx}px,${dy}px) rotate(${wave*6}deg) scale(${scale})`};
    });
    lamp.animate(frames,{duration:5200}).onfinish=()=>lamp.remove();
  }

  // Send short line segments to the illustration layer when available.
  // Keep the original in-page canvas for the single-thread fallback.
  function begin(e){
    if(!e.isPrimary || e.button!==0)return;
    pressed=e.pointerId;
    if(!show)return;
    const x=e.clientX,y=e.clientY;
    if(!sky.hasPointerCapture(e.pointerId))sky.setPointerCapture(e.pointerId);
    if(y>=water){
      riverStart={x,y};
      return;
    }
    stroke={id:e.pointerId,x,y,x0:x,y0:y,left:x,right:x,top:y,bottom:y,area:0};
    surprises.charge(e.clientX,e.clientY,()=>{
      stroke.granted=true;
    });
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
    if(riverStart){
      const {x,y}=riverStart;
      riverStart=null;
      if(e.type!=="pointerup")return;
      const rise=y-e.clientY,dx=e.clientX-x;
      if(rise>=Math.min(56,h*.1) && rise>Math.abs(dx)*.8){
        releaseLamp(e.clientX,e.clientY,dx);
        return;
      }
    }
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
    point,release,lotus,flowers,sparkle,welcomeGoat,
    finale:i=>patterns[Math.abs(i)%patterns.length],
    randomShape:()=>Math.random()<.54?"round":patterns[Math.floor(Math.random()*patterns.length)],
    reset(){
      flowers.length=0;
      recentLotus=null;
      surprises.reset();
      if(pressed!=null && sky.hasPointerCapture(pressed))sky.releasePointerCapture(pressed);
      stroke=null;pressed=null;riverStart=null;show=false;sky.classList.remove("drawing");
    },
    decorate(bg,width,height,horizon,options){
      w=width;h=height;water=horizon;lean=options.lean;
      show=options.show && !options.still && !!sky.animate;
      sky.classList.toggle("drawing",show && document.documentElement.scrollHeight<=h);
      aurora(bg,options.still || !sky.animate);
      if(!options.show && h>=480)maiBranches(options.still,options.headingTop);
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
