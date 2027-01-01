"use strict";

// Illustrate each secret once in its own local coordinates. Only placement,
// scale and opacity change during playback, even when several overlap.
function createSecrets(lights,hint,playEffect,find){
  const tau=Math.PI*2;
  const gold="#ffdc82",cream="#fff7d4",rose="#ff7093";
  const art=new Map();
  const players=new Map();
  let w,h,moon,show,enabled,prepareTimer,hintTimer;
  let taps=0,lastTap=0,lastSurface;
  function paint(width,height,illustrate){
    const canvas=document.createElement("canvas");
    const p=canvas.getContext("2d");
    const scale=lowPower?1:2;
    canvas.width=width*scale;canvas.height=height*scale;
    p.scale(scale,scale);
    p.lineCap="round";p.lineJoin="round";
    function path(d,fill,stroke,line=1){
      const shape=new Path2D(d);
      if(fill){p.fillStyle=fill;p.fill(shape);}
      if(stroke){p.lineWidth=line;p.strokeStyle=stroke;p.stroke(shape);}
    }
    function dot(x,y,r,color){
      p.beginPath();p.arc(x,y,r,0,tau);p.fillStyle=color;p.fill();
    }
    function light(x,y,r,color){
      const g=p.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+"00");
      dot(x,y,r,g);
    }
    function star(x,y,r,color=cream){
      p.save();p.translate(x,y);p.scale(r,r);
      path("M0 -1Q.1 -.13 .82 0Q.1 .13 0 1Q-.1 .13 -.82 0Q-.1 -.13 0 -1",color);
      p.restore();
    }
    function gradient(y,end,...colors){
      const g=p.createLinearGradient(0,y,0,end);
      colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));
      return g;
    }
    illustrate({p,path,dot,light,star,gradient});
    return canvas;
  }

  function moonGarden(){
    return paint(240,216,({p,path,dot,light,star,gradient})=>{
      light(120,103,103,"#ffab51da");
      dot(120,103,75,"#ffdf89");
      dot(120,103,73,"#c97e42");
      dot(120,103,71,gradient(38,170,"#fffde3","#ffe59c","#ffac72"));
      for(const [x,y,r] of [[85,68,16],[99,53,9],[64,91,5],[158,108,18],[170,81,7],[119,147,17]])dot(x,y,r,"#ec985a28");
      // A tiny jade rabbit curled on a bank of clouds.
      const fur=gradient(70,151,"#fffef9","#fff7eb","#ffd2c5");
      const edge="#cd796a";
      path("M114 96C99 79 80 46 92 44Q104 40 122 90M123 89C122 62 133 37 141 43Q153 52 133 94",fur,edge,1.3);
      path("M114 86Q88 46 95 50Q101 51 115 77M128 85Q132 51 140 49Q143 61 128 85","#ffacaa");
      dot(80,132,11,cream);
      path("M108 101Q92 98 86 122Q77 148 110 150L150 150Q157 145 146 141L137 139Q143 128 132 118Q148 121 152 108Q159 92 137 84Q104 74 103 100Z",fur,edge,1.5);
      path("M95 141Q90 120 108 122Q121 125 116 142Q132 141 129 149M129 129Q124 143 138 144",null,edge,1.3);
      path("M108 113Q120 122 136 116L134 123Q118 130 106 120L83 113L98 110L88 102Z","#df3447","#ffd47d");
      dot(124,124,3.8,gold);dot(138,98,3.1,"#5a3042");dot(139,97,1,"white");
      dot(133,105,4,"#ffada4");dot(152,103,1.9,edge);
      for(const [x,y,s] of [[27,154,1],[115,164,.94],[152,76,.72],[8,109,.52]]){
        p.save();p.translate(x,y);p.scale(s,s);
        path("M0 5H18Q15 -7 33 -6C38 -31 76 -27 76 -8Q94 -11 95 2L116 5Q73 8 61 16H28L36 11Z",gradient(-24,17,"#fff9d9","#ffbd88","#ee7c79"),"#ffdf99");
        path("M23 3H49C69 3 62 -16 52 -12Q45 -10 49 -6M64 5H86",null,"#fffcdd",2);
        p.restore();
      }
      for(const [x,y,s] of [[47,48,7],[191,47,5],[202,127,7],[54,126,5],[110,182,6],[154,150,9]]){
        light(x,y,2*s,"#ffaf5288");star(x,y,s);
      }
      for(const [x,y,r] of [[74,147,6],[48,159,4],[178,153,5],[162,160,3]]){
        for(let i=0;i<5;i++)dot(x+Math.cos(i*tau/5)*r,y+Math.sin(i*tau/5)*r,r*.86,rose);
        dot(x,y,r*.54,cream);
      }
    });
  }

  function bloom(){
    return paint(300,300,({p,path,dot,light,star,gradient})=>{
      p.translate(150,150);
      light(0,0,148,"#ff5393b8");
      for(let i=0;i<60;i++){
        p.rotate(tau/60);
        dot(0,-123,1.2,gold);
        dot(0,-(105+Math.sin(i*1.57)*10),1.6,"#ffb1d6");
        if(i%5===0){
          path("M0 -73L0 -130",null,"#ffcb8eae");
          star(0,-134,10);light(0,-134,14,"#ffb05b96");
        }
      }
      for(const [length,outer,inner,edge] of [[107,"#ff579859","#a336ae48","#ff98c1"],[83,"#ffb5aaca","#fa367171","#ffe1af"],[54,"#ffffd3","#ff9942","#fff6c1"]]){
        const petal=gradient(-length,0,outer,inner);
        p.save();p.scale(length/100,length/100);
        for(let i=0;i<10;i++){
          p.rotate(tau/10);
          path("M0 -100C-9 -78 -58 -54 0 0C58 -54 9 -78 0 -100",petal,edge,1.7);
          path("M0 -89Q-22 -63 0 -27Q22 -63 0 -89",null,edge,.85);
          star(0,-74,5);
        }
        p.restore();p.rotate(tau/20);
      }
      dot(0,0,23,"#ff842b");
      light(0,0,38,"#ffeb8f");
      for(let i=0;i<18;i++){p.rotate(tau/18);dot(0,19,1.8,cream);}
      star(0,0,15);
    });
  }

  function meteors(){
    return paint(360,250,({p,star,light})=>{
      const colors=["#9befff","#ff97d4","#ffdf7b","#d8b7ff"];
      for(let i=0;i<11;i++){
        const x=16+(i*83)%217,y=67+(i*47)%165;
        const color=colors[i%4],r=4+i%4*1.5;
        p.save();p.translate(x,y);p.rotate(-.64);
        const length=65+(i%4)*26;
        const tail=p.createLinearGradient(0,0,length,0);
        tail.addColorStop(0,cream);tail.addColorStop(.23,color);tail.addColorStop(1,color+"00");
        p.fillStyle=tail;p.beginPath();p.moveTo(0,-1.7);p.lineTo(length,0);p.lineTo(0,1.7);p.fill();
        for(let j=1;j<=6;j++)star(j*9,3*Math.sin(j*3.1+i)+5,2.1-j*.15,color);
        p.restore();
        light(x,y,2.8*r,color+"d0");star(x,y,r);
      }
    });
  }

  function dragon(){
    return paint(376,172,({p,path,dot,light,star,gradient})=>{
      const flame=gradient(18,96,"#fff9aa","#ff9832","#d62732");
      const body="M54 102C104 146 118 16 173 87S240 114 262 66";
      const shadow="#ac3523";
      light(165,85,84,"#ff9b333d");light(282,64,78,"#ffb22b58");
      path("M67 111Q25 123 9 73L27 90L19 59L45 85Q50 69 44 61Q65 78 67 111",flame,gold,1.6);
      path("M68 110Q47 107 34 85L48 95L53 86Z",cream);
      for(const [x,y] of [[109,97],[226,123]]){
        p.save();p.translate(x,y);
        path("M0 0L-10 24L-35 26L-47 20L-45 30L-52 36L-40 34L-36 41L-30 33L-3 31L13 5Z","#fc8c24",gold,1.8);
        p.restore();
      }
      path(body,null,"#ffcf63",36);path(body,null,"#b82e21",33);
      path(body,null,gradient(59,134,"#ffd354","#ff6631","#ffd578"),29);
      p.save();p.translate(0,7);path(body,null,"#ffefa0",9);p.restore();
      // Scalloped scales along the two bends of the body.
      const curve=new Path2D(body);
      p.save();p.lineCap="butt";p.setLineDash([1.5,8]);p.lineWidth=19;p.strokeStyle="#ffe990ce";p.stroke(curve);p.restore();
      p.save();p.translate(0,-4);p.setLineDash([.5,9]);p.lineWidth=4;p.strokeStyle="#fffac3";p.stroke(curve);p.restore();
      path("M245 77L213 66L236 61L218 42L242 46L229 25L263 40L281 26L303 43L296 77L255 114L257 92L229 97Z",flame,gold,2);
      path("M269 42Q244 35 239 12L253 23L255 6L261 25L279 34M285 41L272 14L282 20L289 7L291 31L303 32",gold,"#fff2b0",1.3);
      path("M263 51C266 29 301 29 309 54Q335 42 333 59L327 70Q311 75 295 69L320 79Q321 89 295 87L279 79L264 91L266 74L248 81Z",gradient(30,90,"#ffe887","#ff9032","#ee4431"),"#ffe181",2);
      path("M268 54Q279 35 303 49L295 48Q289 69 268 54",cream,shadow,1.6);
      dot(288,52,6,"#39203a");dot(290,50,2.4,cream);dot(324,56,2,shadow);
      path("M262 50Q270 27 304 47Q284 44 262 50M286 70L302 91L280 84L265 102L268 80Z",cream,gold);
      path("M305 61C317 80 350 82 360 52M308 63C337 81 340 119 311 111Q300 106 307 101",null,cream,1.7);
      light(350,39,25,"#ffcf53ed");dot(350,39,10,gold);star(350,39,10,"white");
      for(const [x,y,r] of [[58,136,6],[82,61,4],[147,26,6],[182,132,5],[222,83,4],[269,127,7],[306,23,4]]){
        star(x,y,r);light(x,y,r*2,"#ffbf5080");
      }
    });
  }

  const illustrations={moon:moonGarden,flower:bloom,shower:meteors,dragon};
  function prepare(key){
    if(art.has(key))return art.get(key);
    const canvas=illustrations[key]();
    canvas.className="secret-"+key;
    art.set(key,canvas);
    return canvas;
  }
  // Each keyframe contains progress, opacity, translation, scale and degrees.
  // Both renderers consume the same trajectory, including the dragon's climb.
  const playing=new Map();
  const pending=new Set();
  let sendSprite,nextEntrance=0;
  function play(key,width,x,y,duration,frames,warm=false){
    const sheet=prepare(key);
    const height=width*sheet.height/sheet.width;
    if(warm){
      if(!players.has(key))animateSheet(key,sheet,width,height,x,y,duration,frames,true);
      return;
    }
    const now=performance.now();
    if(playing.get(key)>now)return;
    // Let each large figure take its turn crossing the centre on small phones.
    // The rabbit stays in the corner, so it can always appear immediately.
    const stagger=key!=="moon" && document.documentElement.hasAttribute("data-lean");
    const delay=stagger?Math.max(0,nextEntrance-now):0;
    if(stagger)nextEntrance=now+delay+1280;
    playing.set(key,now+duration+delay);
    if(delay){
      const timer=setTimeout(()=>{pending.delete(timer);reveal();},delay);
      pending.add(timer);
    }else reveal();
    function reveal(){
      if(playEffect(key,{width,height,x,y,duration,frames}))return;
      animateSheet(key,sheet,width,height,x,y,duration,frames);
    }
  }
  function animateSheet(key,sheet,width,height,x,y,duration,frames,warm=false){
    const active=players.get(key);
    if(!active || key==="flower"){
      sheet.style.cssText="width:"+width+"px;height:"+height+"px;left:"+(x-width/2)+"px;top:"+(y-height/2)+"px";
    }
    if(active){active.currentTime=0;active.play();return;}
    lights.append(sheet);
    const flight=sheet.animate(frames.map(([offset,opacity,dx,dy,s,a])=>({
      offset,opacity,transform:"translate("+dx+"px,"+dy+"px) scale("+s+") rotate("+a+"deg)"
    })),{duration,fill:"both"});
    players.set(key,flight);
    if(warm){flight.pause();flight.currentTime=0;}
  }
  function maxWidth(key){
    if(key==="moon" && moon)return Math.min(w*.49,h*.29,235,show?235:Math.max(108,(moon.y-60)*2.1));
    if(key==="shower")return Math.min(w*1.12,h*.95,760);
    if(key==="dragon")return show?Math.min(w*.76,h*.5,424):Math.min(w*.54,h*.18,240);
    if(key==="flower")return Math.min(w*.83,h*.48,360)*1.25;
  }
  function moonrise(warm=false){
    const width=maxWidth("moon");
    const x=Math.max(width*.5,moon.x);
    const y=show?Math.max(moon.y,width*.44+60):moon.y;
    play("moon",width,x,y,4600,[
      [0,0,moon.x-x,moon.y-y,.2,0],[.16,1,0,0,1.05,-4],[.26,1,0,0,1,0],
      [.85,1,0,0,1,0],[1,0,moon.x-x,moon.y-y,.2,0]
    ],warm);
  }
  function flower(x,y,diameter,warm=false){
    const width=Math.min(w*.83,h*.48,360,Math.max(164,diameter*1.6));
    play("flower",width,x,y,2850,[
      [0,0,0,0,.05,-80],[.23,1,0,0,.93,-15],[.73,1,0,0,1,21],[1,0,0,0,1.25,50]
    ],warm);
  }
  function shower(){
    const width=maxWidth("shower");
    play("shower",width,w*.55,h*.29,2100,[0,.21,.66,1].map(t=>[
      t,t===0 || t===1?0:1,width*(.7-1.4*t),width*(-.44+.8*t),1,0
    ]));
  }
  function ascend(){
    const width=maxWidth("dragon");
    const span=(w+width)*.5;
    const frames=Array.from({length:31},(_,i)=>{
      const t=i/30,a=t*tau*1.6;
      return [t,Math.min(1,t*8,(1-t)*8),(2*t-1)*span,
        -t*h*(show?.44:.04)+Math.sin(a)*width*.1,1,(show?-12:-4)+Math.cos(a)*12];
    });
    play("dragon",width,w*.5,h*(show?.72:.90),4350,frames);
  }
  const clues=[
    "Chạm bắn pháo hoa · Kéo vẽ sao · Giữ để ước",
    "Vuốt lên từ mặt sông để thả đèn trời",
    "Thử chạm trăng khuyết hoặc vẽ vòng tròn",
    "Chạm nhanh 3 lần vào trời hoặc mặt sông"
  ];
  function reset(){
    clearTimeout(prepareTimer);clearInterval(hintTimer);
    for(const flight of players.values())flight.cancel();
    for(const timer of pending)clearTimeout(timer);
    pending.clear();players.clear();playing.clear();sendSprite=null;nextEntrance=0;
    for(const canvas of art.values())canvas.remove();
    enabled=false;taps=0;
  }
  function start(width,height,position,inShow){
    w=width;h=height;moon=position;show=inShow;
    enabled=!!lights.animate;
    if(!enabled)return;
    const jobs=show?["shower","flower","dragon","moon"]:["moon","shower","dragon"];
    function warm(){
      const key=jobs.shift(),sheet=prepare(key);
      if(sendSprite)sendSprite(key,sheet);
      else if(key==="moon" && moon)moonrise(true);
      else if(key==="flower")flower(w/2,h*.4,165,true);
      if(jobs.length)prepareTimer=setTimeout(warm,180);
    }
    // On small devices, allocate these optional illustrations on first use.
    if(!lowPower)prepareTimer=setTimeout(warm,450);
    if(show){
      // Size the instruction area once, including wrapping on narrow phones.
      // Changing a hint should not move the controls while a gesture is active.
      const labels=clues.map((text,i)=>{
        const label=document.createElement("span");
        label.textContent=text;
        if(i)label.style.visibility="hidden";
        return label;
      });
      hint.replaceChildren(...labels);
      let index=0;
      hintTimer=setInterval(()=>{
        if(document.hidden)return;
        labels[index].style.visibility="hidden";
        index=(index+1)%labels.length;
        labels[index].style.visibility="visible";
      },6100);
    }
  }
  function tap(x,y,water){
    if(!enabled)return false;
    if(moon && Math.hypot(x-moon.x,y-moon.y)<=Math.max(31,moon.r*1.45)){
      taps=0;moonrise();if(show)find("moon");return true;
    }
    const now=performance.now();
    taps=water===lastSurface && now-lastTap<575?taps+1:1;
    lastSurface=water;lastTap=now;
    if(taps===3){
      taps=0;
      if(water)ascend();
      else shower();
      if(show)find(water?"dragon":"stars");
    }
    return false;
  }
  return {start,reset,tap,flower,maxWidth,attach(send){
    sendSprite=send;
    for(const [key,sheet] of art)send(key,sheet);
  }};
}
