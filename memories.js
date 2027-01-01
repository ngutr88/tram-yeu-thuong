"use strict";

const memories=(()=>{
  let connection;
  function database(){
    if(!connection)connection=new Promise((resolve,reject)=>{
      const request=indexedDB.open("tram-tet-2027",1);
      request.onupgradeneeded=()=>request.result.createObjectStore("album",{keyPath:"id"});
      request.onsuccess=()=>resolve(request.result);
      request.onerror=()=>reject(request.error);
    });
    return connection;
  }
  async function operation(method,value){
    const db=await database();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("album",method==="getAll"?"readonly":"readwrite");
      const store=tx.objectStore("album");
      const req=method==="getAll"?store.getAll():store[method](value);
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  function validate(source){
    const {title,text,created,unlock,photo="",card="",voice=""}=source;
    const jpeg=/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/;
    const audio=/^data:audio\/(mp4|mpeg|webm|ogg|wav|x-wav);base64,[a-zA-Z0-9+/]+=*$/;
    if(typeof title!=="string"||title.length>90||typeof text!=="string"||text.length>3000||
       !Number.isSafeInteger(created)||created<=0||created>8640000000000000||
       !Number.isSafeInteger(unlock)||unlock<0||unlock>8640000000000000||
       [photo,voice,card].some(v=>typeof v!=="string"||v.length>1800000)||
       photo&&!jpeg.test(photo)||card&&!jpeg.test(card)||voice&&!audio.test(voice)||
       !(photo||card||text.trim()||voice))throw Error("Tệp kỷ niệm không hợp lệ.");
    return {title,text,photo,card,voice,created,unlock};
  }
  async function save(item){
    const id=crypto.randomUUID();
    await operation("add",{...validate({created:Date.now(),unlock:0,...item}),id});
    return id;
  }
  function attach(box,music){
    const find=id=>box.querySelector("#"+id);
    box.innerHTML='<div class="media-tools">'+
      '<button type="button" id="pick-photo">Chọn ảnh</button><input id="photo-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>'+
      '<button type="button" id="record">Ghi âm</button><button type="button" id="pick-voice">Chọn âm thanh</button>'+
      '<input type="file" id="voice-file" accept="audio/mpeg,audio/mp4,audio/webm,audio/ogg,audio/wav" hidden></div>'+
      '<div class="media-line" hidden><img id="photo-preview" alt="Ảnh kỷ niệm"><button type="button" id="clear-photo">Bỏ ảnh</button></div>'+
      '<div class="media-line" hidden><audio controls preload="metadata" id="voice-preview"></audio><button type="button" id="clear-voice">Bỏ âm</button></div>'+
      '<div class="media-note" role="status"></div>';
    const photo=find("photo-preview"),audio=find("voice-preview"),record=find("record"),note=box.querySelector(".media-note");
    const photoInput=find("photo-file"),voiceInput=find("voice-file");
    const state={photo:"",voice:""};
    let recording,timer,busy=false,generation=0,requesting=false;
    function show(kind,value){
      const el=kind==="photo"?photo:audio;
      if(el===audio)audio.pause();
      state[kind]=value;
      if(value)el.src=value;else el.removeAttribute("src");
      el.hidden=el.parentElement.hidden=!value;
    }
    function lock(value){
      busy=value;
      for(const id of ["pick-photo","pick-voice","clear-photo","clear-voice","record"])find(id).disabled=value;
    }
    function error(text){note.textContent=text;}
    function stopTracks(stream){stream?.getTracks().forEach(track=>track.stop());}
    function reset(){
      generation++;requesting=false;clearInterval(timer);
      if(recording?.state==="recording")recording.stop();
      stopTracks(recording?.stream);recording=null;
      record.textContent="Ghi âm";lock(false);
      show("photo","");show("voice","");error("");
    }
    function readVoice(blob,version){
      if(!blob.size||blob.size>800000){error("Chọn âm thanh có dữ liệu, tối đa 800 KB.");lock(false);return;}
      const type=blob.type.split(";")[0];
      if(!/^audio\/(mp4|mpeg|webm|ogg|wav|x-wav)$/.test(type)||!audio.canPlayType(type)){
        error("Máy này chưa phát được tệp. Thử MP3 hoặc M4A nhé.");lock(false);return;
      }
      const reader=new FileReader();
      reader.onload=()=>{
        if(version!==generation)return;
        show("voice",reader.result);error("Bạn có thể nghe lại trước khi lưu.");lock(false);
      };
      reader.onerror=()=>{if(version===generation){lock(false);error("Không đọc được âm thanh.");}};
      reader.readAsDataURL(blob.slice(0,blob.size,type));
    }
    find("pick-photo").onclick=()=>photoInput.click();
    find("pick-voice").onclick=()=>voiceInput.click();
    for(const kind of ["photo","voice"])find("clear-"+kind).onclick=()=>{show(kind,"");error("");};
    photoInput.onchange=async()=>{
      const file=photoInput.files[0];photoInput.value="";
      if(!file||busy)return;
      if(!/^image\/(jpeg|png|webp)$/.test(file.type)||file.size>12000000)return error("Chọn ảnh JPG, PNG hoặc WebP tối đa 12 MB.");
      const version=generation;
      const url=URL.createObjectURL(file);
      lock(true);error("Đang thu nhỏ ảnh…");
      try{
        const img=new Image();img.src=url;await img.decode();
        if(version!==generation)return;
        const canvas=document.createElement("canvas"),pen=canvas.getContext("2d");
        const ratio=Math.min(1,1200/Math.max(img.width,img.height));
        canvas.width=Math.max(1,Math.round(img.width*ratio));canvas.height=Math.max(1,Math.round(img.height*ratio));
        pen.fillStyle="#fffaf0";pen.fillRect(0,0,canvas.width,canvas.height);
        pen.drawImage(img,0,0,canvas.width,canvas.height);
        const data=canvas.toDataURL("image/jpeg",.82);
        if(data.length>1800000)throw Error();
        show("photo",data);error("");
      }catch{if(version===generation)error("Không đọc được ảnh. Thử một ảnh khác nhé.");}
      finally{URL.revokeObjectURL(url);if(version===generation)lock(false);}
    };
    voiceInput.onchange=()=>{
      const file=voiceInput.files[0];voiceInput.value="";
      if(file&&!busy){lock(true);readVoice(file,generation);}
    };
    audio.onplay=()=>music?.pause();
    record.onclick=async()=>{
      if(recording?.state==="recording"){
        clearInterval(timer);recording.stop();stopTracks(recording.stream);record.disabled=true;return;
      }
      if(busy)return;
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return error("Máy này chưa hỗ trợ ghi âm. Bạn có thể chọn tệp âm thanh.");
      const version=generation;
      let stream;
      try{
        lock(true);audio.pause();music?.pause();error("Đang xin quyền dùng micro…");
        requesting=true;
        stream=await navigator.mediaDevices.getUserMedia({audio:true});
        if(version!==generation){stopTracks(stream);return;}
        requesting=false;
        const mimeType=["audio/mp4","audio/webm;codecs=opus","audio/ogg;codecs=opus"].find(type=>MediaRecorder.isTypeSupported(type));
        const rec=new MediaRecorder(stream,{audioBitsPerSecond:64000,...(mimeType?{mimeType}:{})});
        const chunks=[];
        rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
        rec.onstop=()=>{
          stopTracks(stream);
          if(version!==generation)return;
          clearInterval(timer);recording=null;record.textContent="Ghi âm";
          readVoice(new Blob(chunks,{type:rec.mimeType}),version);
        };
        rec.start();recording=rec;
        record.disabled=false;record.textContent="Dừng · 30s";error("Đang thu lời chúc…");
        let left=30;
        timer=setInterval(()=>{left--;record.textContent="Dừng · "+left+"s";if(!left)record.click();},1000);
      }catch{
        stopTracks(stream);
        if(version===generation){requesting=false;lock(false);error("Không bật được micro. Hãy cấp quyền hoặc chọn tệp âm thanh.");}
      }
    };
    function stop(){
      if(recording?.state==="recording")record.click();
      if(requesting){
        requesting=false;generation++;lock(false);error("Đã hủy yêu cầu ghi âm.");
      }
    }
    window.addEventListener("pagehide",reset);
    document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();});
    return {reset,stop,read:()=>{
      if(busy){error("Dừng ghi âm hoặc đợi tệp sẵn sàng trước khi lưu.");return null;}
      audio.pause();return {...state};
    }};
  }
  function display(box,item,music){
    box.replaceChildren();
    for(const key of ["card","photo","voice"]){
      if(!item[key])continue;
      const el=document.createElement(key==="voice"?"audio":"img");
      if(key==="voice"){el.controls=true;el.onplay=()=>music?.pause();}
      else el.alt=key==="card"?"Thiệp Tết":"Ảnh kỷ niệm";
      el.src=item[key];box.append(el);
    }
    box.hidden=!box.childElementCount;
  }
  return {save,validate,attach,display,all:()=>operation("getAll"),remove:id=>operation("delete",id),update:item=>operation("put",item)};
})();
