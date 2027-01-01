"use strict";

// Only load the artwork when the recipient asks to keep the letter.
function openKeepsake({name,text},letter){
  const host=document.createElement("div");
  const root=host.attachShadow({mode:"open"});
  const {themes,prepare,compose,labelFor}=tetCardArt;
  root.innerHTML=`
<style>
*{box-sizing:border-box}
[hidden]{display:none!important}
dialog{color:#fff5eb;background:radial-gradient(ellipse at 0 5%,#57203e,transparent 72%),#211126;
  border:1px solid #ffdfb547;border-radius:26px;box-shadow:0 24px 100px #07031388;
  padding:30px;width:min(800px,95vw);max-width:100vw;max-height:96dvh;overscroll-behavior:contain;
  font:15px system-ui;text-align:left}
dialog::backdrop{background:#090416eb}
dialog[open]{display:grid;grid-template-columns:1.06fr 1fr;align-items:center;gap:36px}
button,a{font:inherit;cursor:pointer;border:1px solid #ffd9ce54;border-radius:40px;background:transparent;color:inherit}
button:hover{background:#ffdecb14}
:focus-visible,input:focus-visible+img{outline:3px solid #ffd888;outline-offset:4px}
.close{position:absolute;top:13px;right:13px;width:38px;height:38px;display:grid;place-items:center;padding:0}
.art{aspect-ratio:3/4;position:relative;display:grid;place-items:center;background:#190d24;
  border-radius:14px;box-shadow:0 8px 32px #10041999;overflow:hidden;width:min(100%,60dvh);margin:auto}
.art img{position:absolute;width:100%;height:100%;object-fit:contain}
.loading{text-align:center;padding:18px}
#retry{padding:8px 16px;margin-top:10px}
h2{font:600 clamp(26px,3.4vw,36px) Lora,serif;margin:0}
.eyebrow{color:#ffce8c;letter-spacing:.24em;font-size:12px;margin-bottom:8px}
.controls{min-width:0}
.caption{margin:24px 0 12px;display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:14px}
strong{color:#ffc5d8;font-weight:600}
.models{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
label{display:block;position:relative;min-width:0;cursor:pointer}
input{position:absolute;width:100%;height:100%;margin:0;cursor:pointer;opacity:0}
label img{width:100%;display:block;aspect-ratio:4/5;object-fit:cover;object-position:bottom;border-radius:9px;pointer-events:none}
input:checked+img{box-shadow:0 0 0 2px #211126,0 0 0 4px #ffca82}
input:checked~i{display:grid;place-items:center;position:absolute;right:-4px;bottom:-4px;
  border-radius:50%;background:#ffcf86;color:#3c1825;width:20px;height:20px;font:bold 14px system-ui;pointer-events:none}
i{display:none}
i svg{width:16px;height:16px;stroke-width:2.6}
.actions{margin-top:26px;display:grid;gap:10px}
.actions span{text-box:trim-both cap alphabetic}
.actions svg{height:max(19px,1lh)}
.actions>*{display:flex;align-items:center;justify-content:center;gap:9px;padding:12px 8px;text-decoration:none;font-weight:600}
svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}
a{background:linear-gradient(120deg,#ffd5b5,#ffabc9);color:#50152a}
a:hover{filter:brightness(1.08)}
a:not([href]){opacity:.55;cursor:wait}
.info{color:#d8bccb;text-align:center;font-size:13px;margin:12px 0 0}
textarea{width:100%;margin-top:10px;border:1px solid #f6ccb9;border-radius:8px;padding:8px;font:14px system-ui}
@media(max-width:680px) and (orientation:portrait){
 dialog[open]{grid-template-columns:1fr;gap:14px;width:min(94vw,430px);padding:14px 20px 18px;border-radius:20px}
 .art{grid-row:2;width:min(100%,max(130px,calc(72dvh - 214px)))}
 .controls{display:contents}
 .eyebrow{display:none}
 h2{grid-row:1;text-align:center;font-size:23px;line-height:34px}
 .close{top:11px;right:10px}
 .caption{margin:0 0 10px}
 .models{gap:10px}
 label img{height:clamp(46px,8dvh,72px);aspect-ratio:auto}
 .actions{grid-template-columns:1fr 1fr;margin:3px 0 0;gap:7px}
 .actions>*{font-size:14px;gap:5px;padding:11px 3px}
 .info{margin:0;font-size:12px}
}
@media(max-height:520px) and (orientation:landscape){
 dialog[open]{padding:14px 20px;gap:20px;width:min(94vw,680px);grid-template-columns:.85fr 1fr}
 .art{width:min(100%,63dvh)}
 .eyebrow{display:none}
 .close{top:8px;right:10px}
 h2{font-size:22px}
 .caption{margin:12px 0}
 label img{height:16dvh;aspect-ratio:auto}
 .actions{margin-top:18px;gap:6px}
 .actions>*{padding:8px;font-size:14px}
 .info{font-size:12px;margin-top:8px}
}
</style>
<dialog aria-labelledby="save-title">
  <button class="close" aria-label="Trở lại lá thư" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6 18 18M18 6 6 18"/></svg></button>
  <div class="art">
    <div class="loading"><span role="status">Đang tạo ảnh…</span><br><button id="retry" hidden>Thử lại</button></div>
    <img alt="Ảnh thiệp" hidden>
  </div>
  <div class="controls">
    <div class="eyebrow">✦ XUÂN 2027</div>
    <h2 id="save-title">Lưu thư Tết</h2>
    <div>
      <div class="caption"><span>Mẫu thiệp</span><strong aria-live="polite"></strong></div>
      <div class="models" role="radiogroup" aria-label="Mẫu thiệp">
        ${themes.map(([key,label],i)=>`<label title="${label}">
          <input type="radio" name="theme" value="${key}" aria-label="${label}" ${i===0?"checked":""}>
          <img src="assets/${key}.webp" alt=""><i aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12 10 17 19 7"/></svg></i></label>`).join("")}
      </div>
    </div>
    <div class="actions">
      <a download><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg><span>Tải ảnh</span></a>
      <button id="copy"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V3H3v12h2"/></svg><span>Chép lời</span></button>
    </div>
    <button id="keep-album" disabled style="width:100%;padding:10px;margin-top:8px">Lưu vào album Tết</button>
    <p class="info" role="status">JPEG · 1080 × 1440 px</p>
    <textarea hidden rows="3" readonly aria-label="Lời chúc để sao chép"></textarea>
  </div>
</dialog>`;
  document.body.append(host);
  const get=s=>root.querySelector(s);
  const dialog=get("dialog"),preview=get(".art img"),link=get("a"),info=get(".info");
  const art=[...root.querySelectorAll(".models img")],title=new Image();
  const canvas=document.createElement("canvas");
  canvas.width=1080;canvas.height=1440;
  const copy=[labelFor(name),text].join("\n\n");
  const close=()=>dialog.close();
  letter.addEventListener("close",close);
  dialog.onclose=()=>{
    letter.removeEventListener("close",close);
    host.remove();
  };
  get(".close").onclick=close;
  const keep=get("#keep-album");
  keep.onclick=async()=>{
    if(!link.hasAttribute("href"))return;
    keep.disabled=true;
    try{
      await memories.save({title:"Thư gửi "+name,text:copy,card:link.href});
      info.textContent="Đã lưu vào album trên trình duyệt này.";
    }catch{info.textContent="Không lưu được. Bạn có thể tải ảnh về.";keep.disabled=false;}
  };
  get("#copy").onclick=async()=>{
    try{
      await navigator.clipboard.writeText(copy);
      info.textContent="Đã sao chép lời chúc";
    }catch{
      const area=get("textarea");
      area.value=copy;area.hidden=false;area.select();
      info.textContent="Chọn Sao chép để lưu lời chúc bên dưới.";
    }
  };

  // An older decode must not replace a more recent choice.
  let version=0,ready;
  async function render(){
    const request=++version;
    const template=themes.findIndex(([key])=>key===get("input:checked").value);
    const [key,label]=themes[template];
    get("strong").textContent=label;
    keep.disabled=true;
    info.textContent="JPEG · 1080 × 1440 px";
    link.removeAttribute("href");
    preview.hidden=get("#retry").hidden=true;
    get(".loading").hidden=false;
    get(".loading span").textContent="Đang tạo ảnh…";
    try{
      ready??=prepare([],title);
      const [rubyTitle]=await Promise.all([ready,art[template].decode()]);
      if(!dialog.open || request!==version)return;
      compose(canvas.getContext("2d"),{name,text,template},{art,title,rubyTitle});
      const image=canvas.toDataURL("image/jpeg",.96);
      preview.src=image;
      preview.alt=label+" · "+copy;
      link.download="Thu-Tet-2027-"+key+".jpg";
      link.href=image;
      keep.disabled=false;
      get(".loading").hidden=true;
      preview.hidden=false;
    }catch{
      if(!dialog.open || request!==version)return;
      ready=null;
      get(".loading span").textContent="Chưa tải được mẫu thiệp.";
      get("#retry").hidden=false;
    }
  }
  get(".models").onchange=render;
  get("#retry").onclick=()=>{
    title.src="assets/chuc-mung-2027.webp";
    for(const img of art)if(!img.naturalWidth)img.src=img.src;
    render();
  };
  dialog.showModal();
  title.src="assets/chuc-mung-2027.webp";
  render();
}
