"use strict";

function createNightArt(sky,lights,surprises,playEffect,bloom,tapSky,spring){
  const patterns=["heart","star","butterfly","planet","bloom","round"];
  const tau=Math.PI*2;
  const gold="#fff2c9",pink="#ff90cf",blue="#90e8ff";
  let w,h,water,lean,show,stroke,pressed;
  const flowers=[];

  // Sample the lit strokes once in broken, inverted strips. Only move the
  // resulting small canvas while the fireworks are running.
  const fadeDuration=650;
  function reflectDigit(source,i,start,rise,fade,animate){
    const ripple=document.createElement("canvas");
    ripple.width=source.width;
    ripple.height=80;
    ripple.style.cssText=source.parentElement.style.cssText;
    const pen=ripple.getContext("2d");
    pen.translate(0,ripple.height);
    pen.scale(1,-1);
    const scale=source.height/ripple.height;
    for(let y=0;y<ripple.height;y+=4){
      const wave=Math.sin(y*.49+i)*3+Math.sin(y*1.1)*1.5;
      pen.globalAlpha=(.55+.45*y/ripple.height)*(.88+.12*Math.cos(y*1.2+i));
      pen.drawImage(source,0,y*scale,source.width,4*scale,wave,y,ripple.width,3.5);
    }
    const duration=fade+fadeDuration-start;
    animate(ripple,[
      {opacity:0},{opacity:.38,offset:rise/duration},
      {opacity:.38,offset:(fade-start)/duration},{opacity:0}
    ],{delay:start,duration,fill:"both"});
    animate(ripple,[
      {transform:"translateX(-1px) skewX(-4deg)"},
      {transform:"translateX(1px) skewX(4deg)"}
    ],{duration:1550,delay:-i*350,direction:"alternate",easing:"ease-in-out",iterations:6});
    return ripple;
  }

  // Prepare both layers offscreen while the letter is open. Neither timeline
  // advances until the user actually enters the fireworks scene.
  let preparedYear;
  function prepareYear(){
    if(show && !preparedYear)preparedYear=buildYear(true);
  }
  function welcomeYear(){
    if(!show)return;
    const start=preparedYear || buildYear(false);
    preparedYear=null;
    if(start)start();else spring.displayName();
  }
  function buildYear(staged){
    const floor=document.querySelector("body>section h2").getBoundingClientRect().top-16;
    const width=Math.min(410,w*.72,h*.52,(floor-64)*2);
    if(width<112)return;
    const unit=width/400;
    const waiting=[];
    function animate(node,frames,timing){
      const animation=node.animate(frames,timing);
      if(staged){
        animation.pause();
        waiting.push(animation);
      }
      return animation;
    }
    const top=Math.min(h*.51-61*unit,floor-124*unit);
    const year=document.createElement("div");
    year.className="star-year";
    year.setAttribute("aria-hidden","true");
    year.style.cssText=`position:absolute;pointer-events:none;left:${(w-width)/2}px;top:${top}px;width:${width}px;height:${124*unit}px;z-index:1`;
    const reflection=document.createElement("div");
    reflection.className="year-reflection";
    reflection.setAttribute("aria-hidden","true");
    const depth=Math.min(h*.05,unit*46);
    reflection.style.cssText=`position:absolute;left:${(w-width)/2}px;top:${h*.95}px;width:${width}px;height:${depth}px;pointer-events:none`;
    const digits={
      2:"M10 35C11 6 65 5 64 35C63 57 21 72 9 101Q19 96 39 100T66 95",
      0:"M39 14C77 14 73 102 36 102C-2 102 2 14 39 14Z",
      7:"M8 32L12 15Q29 19 66 15C47 43 29 77 27 102"
    };
    const star=new Path2D("M0 -1.35Q.09 -.12 1 0Q.09 .12 0 1.35Q-.09 .12 -1 0Q-.09 -.12 0 -1.35");
    const start=650,stagger=170,rise=950,hold=3000;
    const dissolve=start+3*stagger+rise+hold;
    let lastSpark;
    for(const [i,digit] of [2,0,2,7].entries()){
      const group=document.createElement("div");
      group.style.cssText=`position:absolute;left:${i*21+6}%;top:0;width:25%;height:100%`;
      year.append(group);
      const canvas=document.createElement("canvas");
      canvas.width=200;canvas.height=248;
      canvas.style.cssText="inset:0;width:100%;height:100%";
      group.append(canvas);
      const pen=canvas.getContext("2d");
      pen.scale(2,2);
      pen.translate(18,3);pen.transform(1,0,-.09,1,0,0);
      const curve=new Path2D(digits[digit]);
      pen.lineCap="round";pen.lineJoin="round";
      pen.shadowColor="#ffab39";pen.shadowBlur=14;
      pen.lineWidth=4;pen.strokeStyle="#ffb14370";pen.stroke(curve);
      pen.lineWidth=1.6;pen.strokeStyle="#ffdb7e";pen.stroke(curve);
      pen.shadowBlur=0;
      pen.lineWidth=3.5;pen.strokeStyle="#fff9d6";pen.setLineDash([.2,6]);pen.stroke(curve);
      const points=digit===2?[[10,35],[61,46],[9,101],[64,96]]:
        digit===0?[[39,14],[65,55],[36,102],[10,60]]:[[8,32],[66,15],[42,56],[27,102]];
      const appear=start+i*stagger,fade=dissolve+i*70;
      reflection.append(reflectDigit(canvas,i,appear,rise,fade,animate));
      animate(group,[
        {opacity:0,transform:"translateY(12%)"},
        {opacity:1,transform:"translateY(0)"}
      ],{duration:rise,delay:appear,easing:"ease-in-out",fill:"both"});
      animate(canvas,[{opacity:1},{opacity:0}],
        {duration:fadeDuration,delay:fade,easing:"ease-in-out",fill:"forwards"});
      // Use the same slant and origin as the strokes, even on narrow screens.
      const matrix=pen.getTransform();
      for(const [j,[x,y]] of points.entries()){
        const point=matrix.transformPoint({x,y});
        const spark=document.createElement("canvas");
        spark.width=spark.height=48;
        spark.style.cssText=`width:${24*unit}px;height:${24*unit}px;left:${(point.x/2-12)*unit}px;top:${(point.y/2-12)*unit}px`;
        const glow=spark.getContext("2d");
        const bright=(i+j)%3===0;
        const r=bright?7:4;
        glow.translate(24,24);glow.scale(2*r,2*r);
        glow.fillStyle="#fffce0";glow.shadowColor="#ffab39";glow.shadowBlur=10;glow.fill(star);
        group.append(spark);
        const dx=(x<38?-1:1)*(8+(i+j)%3*5)*unit;
        const dy=-(20+(i*3+j*7)%19)*unit;
        const drift={duration:1450,delay:fade+200+j*70,easing:"ease-in-out",fill:"both"};
        lastSpark=animate(spark,[
          {opacity:1,transform:"translate(0,0) scale(1)"},
          {opacity:.88,offset:.36},
          {opacity:0,transform:`translate(${dx}px,${dy}px) scale(.25)`}
        ],drift);
        // Only the six brightest stars leave short glints on the water.
        if(bright){
          const glint=document.createElement("span");
          const level=(1-point.y/canvas.height)*depth;
          const height=Math.max(4,6*unit);
          const drop=-dy*depth/(canvas.height*unit);
          glint.style.cssText=`position:absolute;left:calc(${group.style.left} + ${spark.style.left});
            top:${level-height/2}px;width:${spark.style.width};height:${height}px;
            background:radial-gradient(ellipse closest-side,#fff5ce 16%,#ffc36699 50%,transparent)`;
          reflection.append(glint);
          animate(glint,[
            {opacity:0,transform:"translate(0,0) scale(1)"},
            {opacity:.34,offset:.26},
            {opacity:0,transform:`translate(${dx}px,${drop}px) scale(.75)`}
          ],drift);
        }
      }
    }
    lastSpark.onfinish=()=>{
      if(!year.isConnected)return;
      year.remove();reflection.remove();
      spring.displayName();
    };
    return ()=>{
      lights.append(reflection,year);
      for(const animation of waiting)animation.play();
    };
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
      branch.style.pointerEvents="auto";
      branch.style.cursor="pointer";
      branch.onclick=e=>{
        if(moving)flutter(e.clientX,e.clientY,right);
        spring.harvest();
      };
      if(!moving)continue;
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
    if(!temporary && show && lean && lowPower)return;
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
  function wishLamp(word,text,still){
    const active=lights.querySelectorAll(".river-lamp");
    if(active.length>=(lean?2:5))active[0].remove();
    const group=document.createElement("div");
    group.className="river-lamp wish-flight";
    group.setAttribute("aria-hidden","true");
    const note=document.createElement("div");
    note.textContent=text;
    group.append(paintLamp(word),note);
    lights.append(group);
    const done=()=>group.remove();
    if(still || !group.animate){
      setTimeout(done,6000);
    }else{
      const flight=group.animate([
        {transform:"translate(-50%,38dvh) scale(.7)",opacity:0},
        {offset:.24,transform:"translate(-50%,3dvh)",opacity:1},
        {offset:.7,transform:"translate(-48%,0)",opacity:1},
        {transform:"translate(-52%,-65dvh) scale(.6)",opacity:0}
      ],{duration:7800,easing:"ease-in-out",fill:"forwards"});
      flight.onfinish=flight.oncancel=done;
    }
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
    spring.find("lamp");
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
    spring.clearName();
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
        spring.find("flower");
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
    paintMai,blessings,paintLamp,wishLamp,point,release,lotus,flowers,sparkle,prepareYear,welcomeYear,
    finale:i=>patterns[Math.abs(i)%patterns.length],
    randomShape:()=>Math.random()<.54?"round":patterns[Math.floor(Math.random()*patterns.length)],
    reset(){
      preparedYear=null;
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
