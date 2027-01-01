"use strict";
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const recipient = $("#recipient");
const sender = $("#sender");
const signedText = card => card.text + (card.sender ? "\n\n— "+card.sender : "");
const message = $("#message");
const viewer = $("#viewer");
const sharing = $("#sharing");
const feedback = $(".feedback");
const fallback = $("#sharing textarea");
const canvas = $("#card");
const pen = canvas.getContext("2d");
const options = $$(".choices input");
const art = $$(".choices img");
const title = $("#calligraphy");
const festival = createFestival(viewer, title);
const {themes,labelFor} = tetCardArt;
const general = "Tết này, chúc cậu và gia đình thật nhiều sức khỏe. Mong năm nay có thêm những bữa cơm đông đủ, những chuyến đi vui và những buổi gặp bạn cũ mà ngồi đến tối vẫn còn chuyện để kể.";
const legacyGeneral = "Chúc cậu năm mới bình an,\ntràn đầy niềm vui và gặp thật nhiều\nmay mắn trên mọi hành trình!";
// Link indices are permanent. Name-only links used the first six entries.
const legacyCount = 6;
// Start new drafts with the longer wishes. Keep all earlier IDs available for shared cards.
const firstLongWish = 30;
const suggestions = [
  "Chúc cậu một năm có thật nhiều chuyến đi vui, nhiều bữa cơm ngon và những buổi hẹn mà cả hai đứa cười đến đau bụng. Hẹn cậu ở chuyến đi đầu tiên của năm nhé!",
  "Năm mới, mong mọi điều cậu âm thầm cố gắng đều đơm hoa. Khi tin vui đầu tiên đến, nhớ kể tớ nghe để tụi mình có cớ đi ăn mừng nhé!",
  "Chúc cậu năm nay ngủ thật ngon, dậy thật vui và luôn có thời gian cho những điều mình yêu thích. Hôm nào trời đẹp, tụi mình đi uống cà phê nhé!",
  "Mong năm nay cậu đủ can đảm để bắt đầu điều mình vẫn ấp ủ. Nếu có lúc thấy khó, cứ gọi tớ. Tớ luôn sẵn lòng nghe cậu kể, dù là chuyện nhỏ nhất.",
  "Chúc cậu và gia đình một năm bình an, khỏe mạnh. Mong những ngày về nhà luôn có cơm nóng, có tiếng cười và có thật nhiều thời gian ngồi bên nhau.",
  "Năm mới, chúc cậu gặp được những người khiến cậu thấy thoải mái khi là chính mình. Cảm ơn cậu vì đã là một người như thế với tớ!",
  "Tết này, tớ muốn chúc cậu một điều rất nhỏ. Mỗi lần quay sang định kể một chuyện vui, mong cậu luôn có người ngồi cạnh, háo hức muốn nghe.",
  "Mong năm nay, sau bao lần nhắn “hôm nào gặp nhé”, tụi mình có một tấm ảnh ngồi chung mâm, tay còn cầm đũa mà miệng đã cười toe.",
  "Chúc cậu năm mới rủ ai đi chơi người ấy cũng rảnh, đặt vé thì trúng đợt giảm giá, gọi món cuối cùng thì quán vẫn còn. Khai xuân đi đâu đây?",
  "Có những ngày chỉ một câu “về đến nhà chưa?” cũng đủ làm lòng ấm lên. Chúc cậu suốt năm nay luôn được thương bằng những điều giản dị như thế.",
  "Tớ chúc cậu một năm có đủ can đảm để bắt đầu, đủ kiên nhẫn để đi tiếp và thật nhiều bạn tốt để ăn mừng cùng cậu ở từng cột mốc nhỏ.",
  "Năm mới, chúc cậu có thêm nhiều buổi sáng tỉnh dậy trước cả chuông báo thức, chỉ vì hôm ấy có điều khiến cậu háo hức từ đêm qua.",
  "Tớ thích nhất lúc cả nhà ngồi lại sau bữa cơm tất niên, đĩa mứt vơi dần mà chuyện cứ đầy thêm. Chúc nhà cậu một năm ấm cúng như thế.",
  "Cảm ơn cậu vì những lần kiên nhẫn nghe tớ kể một chuyện đến lần thứ ba. Tết này, chúc cậu gặp thật nhiều chuyện vui đáng kể đi kể lại!",
  "Chúc cậu năm mới làm ăn có lộc, tiền tiết kiệm cứ đầy lên, còn danh sách những nơi muốn đi cứ ngắn dần sau mỗi chuyến về.",
  "Nếu điều ước đêm nay cần thêm thời gian mới thành, tớ chúc cậu trên đường chờ đợi vẫn gặp thật nhiều niềm vui bất ngờ.",
  "Đầu xuân, tớ gửi cậu một cái ôm thật lâu. Mong năm nay cậu cũng dịu dàng với chính mình như cách cậu vẫn dành cho những người cậu thương.",
  "Chúc cậu đi xa có người nhớ, trở về có người mong. Dù đón Tết ở đâu, mong cậu vẫn được ăn món mình thích và nghe giọng người mình thương.",
  "Tớ định chúc cậu trăm điều như ý. Nghĩ lại, điều tớ mong nhất là đến Tết năm sau, cậu sẽ bảo “Năm vừa rồi vui thật đấy!”",
  "Năm mới, chúc cậu đi xa có bạn đồng hành, về nhà có người để phần miếng bánh chưng rán giòn nhất đĩa.",
  "Năm nay, nếu có hôm nào cậu bỗng thèm món hai đứa mình hay ăn, cứ nhắn tớ một tiếng. Chúc tụi mình còn được ngồi quán ấy với nhau thật lâu.",
  "Tớ chúc cậu một năm ngủ ngon. Chỉ riêng đêm trước những chuyến đi chơi là được phép thao thức vì háo hức thôi nhé!",
  "Tết này, chúc nhà cậu nhiều sức khỏe, nhiều lộc và nhiều tiếng cười. Mong cả năm, cứ mở cửa bước vào là thấy lòng mình nhẹ đi.",
  "Chúc cậu năm nay có dịp nói câu “Tớ làm được rồi!” thật to. Tớ xin nhận phần vỗ tay to nhất.",
  "Chúc cậu đầu năm mở cửa gặp may, mở bao lì xì gặp tờ mình thích. Còn mở điện thoại thì gặp ngay lời chúc của tớ đây!",
  "Chúc cậu một năm rủng rỉnh. Tiền trong ví đủ để chiều mình một chút, tiền trong tài khoản đủ để yên tâm ngủ một giấc thật ngon.",
  "Tớ mong năm nay có người nhớ hỏi cậu “Có mệt không?” vào cả những hôm cậu làm mọi việc thật giỏi. Thương cậu, chúc cậu năm mới bình an.",
  "Dù năm nay mình đón Tết ở đâu, tớ vẫn muốn chúc cậu thật nhiều sức khỏe. Hẹn sớm gặp nhau để tớ còn mừng tuổi cậu tận tay nhé!",
  "Chúc cậu một năm có nhiều ngày đẹp trời. Hôm nào trời đổ mưa thì mong cậu vừa kịp về nhà, trong bếp lại có món gì thơm phức.",
  "Cảm ơn cậu đã làm cho năm vừa rồi của tớ vui hơn. Năm nay, tớ chúc cậu thật nhiều ngày cười đến đau cả bụng. Cho tớ góp vui với nhé!",
  "Năm mới, tớ chúc cậu có một tin vui mà vừa đọc xong đã muốn gọi ngay cho ai đó. Nếu lúc ấy tớ đang bận, cứ gọi lần nữa nhé. Có những chuyện tớ muốn nghe ngay khi giọng cậu còn đang hào hứng.",
  "Chúc cậu năm nay làm được điều mà Tết năm ngoái mới dám kể với vài người thân. Hôm ăn mừng, nhớ kể cả mấy lần suýt bỏ cuộc nhé. Tớ nghĩ đến lúc ấy, đấy lại là đoạn làm cả bàn cười to nhất.",
  "Tết này, tớ chúc cậu và gia đình thật nhiều sức khỏe. Mong nhà cậu có thêm những bữa cơm đông đủ vào cả ngày thường, ăn xong vẫn ngồi quanh bàn, đĩa trái cây hết từ lâu mà chưa ai muốn đứng dậy.",
  "Chúc cậu năm mới kiếm được nhiều hơn, ngủ ngon hơn và có một kỳ nghỉ thật đã. Mong đến hôm xếp đồ đi chơi, cậu yên tâm để máy tính ở nhà. Tớ sẵn lòng giúp cậu tìm quán ăn ngon ở bất cứ đâu!",
  "Tớ chúc cậu một năm có nhiều buổi chiều tan làm đúng giờ. Hôm thì ghé chợ nấu món mình thèm, hôm thì đi gặp bạn cũ. Còn hôm chẳng có hẹn gì, mong cậu được thong thả đi đường vòng về nhà ngắm phố.",
  "Năm mới, mong hai đứa mình gặp nhau thường hơn. Chẳng cần đợi sinh nhật hay có tin gì lớn, hôm nào một đứa thèm món quen là đủ lý do rồi. Chúc cậu năm nay luôn có thời gian cho những cuộc hẹn như thế.",
  "Có những hôm cậu chỉ hỏi một câu “Rồi chuyện hôm nọ sao rồi?” mà tớ vui cả buổi vì có người nhớ. Năm mới, tớ chúc cậu cũng được quan tâm từ những chuyện nhỏ như thế. Cảm ơn cậu vì một năm vừa qua nhé!",
  "Tớ chúc cậu năm nay gặp những người dễ làm việc cùng. Chỗ nào chưa rõ thì cứ hỏi, có gì chưa ổn thì góp ý thẳng với nhau. Mong hết giờ rồi, cả nhóm vẫn muốn rủ nhau đi ăn một bữa thật vui.",
  "Chúc cậu năm mới thu xếp được chuyến đi mình vẫn nhắc đến. Mong cậu có đủ thời gian ở lại nơi mình thích thêm một hôm, ăn lại món ngon vừa tìm ra rồi thong thả về nhà, trong túi vẫn còn dư.",
  "Tết này, chúc cậu có thời gian nghỉ ngơi cho đã. Mong sau mấy ngày đi chúc Tết, cậu còn nguyên một ngày để ngủ dậy muộn, đọc nốt cuốn sách đang dở hoặc cứ nằm nghe nhạc mà chẳng phải vội đi đâu.",
  "Năm mới, tớ mong cậu có dịp thử điều vẫn để dành “đến lúc rảnh”. Thích thì mình theo lâu dài, còn thử xong thấy chẳng hợp thì đi ăn, kể tớ nghe hôm ấy vui thế nào. Tớ chúc cậu một năm có nhiều chuyện hay để kể!",
  "Chúc cậu năm nay có nhiều ngày bình thường mà vui. Sáng ra đường trời mát, trưa ăn được món ngon, chiều về kịp tránh cơn mưa. Tối mở điện thoại thấy tin nhắn của đứa bạn lâu ngày, hẹn mai cà phê."
];
const cleanName = text => text.normalize("NFC").replace(/\s+/g, " ").trim();
const suggestedIndex = (name, count) => [...name.toLowerCase()].reduce((n, ch) => (n * 31 + ch.codePointAt(0)) % count, 0);
let current;
let custom = false;


const choice = () => options.findIndex(radio => radio.checked);
const draft = () => ({
  name: cleanName(recipient.value),
  sender: cleanName(sender.value),
  text: message.value.trim(),
  template: choice()
});
function parseLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  if(params.has("thu")){
    const raw=params.get("thu");
    if(raw.length>2200)return null;
    try{
      const bytes=Uint8Array.from(atob(raw.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
      const parts=new TextDecoder("utf-8",{fatal:true}).decode(bytes).split("\0");
      if(parts.length!==3)return null;
      for(const [i,key] of ["gui","ky","viet"].entries())params.set(key,parts[i]);
    }catch{return null;}
  }
  const signature=cleanName(params.get("ky")||"");
  const name = cleanName(params.get("gui") || "");
  if (name.length > recipient.maxLength) return null;
  const selected = themes.findIndex(([key]) => key === params.get("mau"));
  if (!name && selected < 0) return null;
  const index = params.get("loi");
  const choice = /^\d+$/.test(index) ? suggestions[Number(index)] : null;
  const body = (params.get("viet") || "").trim();
  const text = body && body.length <= message.maxLength ? body : choice || (name ? suggestions[suggestedIndex(name, legacyCount)] : legacyGeneral);
  return { name, text, sender:signature.length<=sender.maxLength?signature:"", template:selected < 0 ? 3 : selected };
}
function cardUrl(card) {
  // Stay on the origin being reviewed. Never point a local card at production.
  const url = new URL(location.href);
  url.search = "";
  const params = new URLSearchParams({mau:themes[card.template][0]});
  if (card.sender) params.set("ky",card.sender);
  if (card.name) params.set("gui", card.name);
  const index = suggestions.indexOf(card.text);
  if (index >= 0) params.set("loi", index);
  else if (card.name || card.text !== legacyGeneral) params.set("viet", card.text);
  // Keep old links readable. Compact long percent-encoded messages for QR scanning.
  if(params.toString().length>800){
    const bytes=new TextEncoder().encode([card.name,card.sender||"",card.text].join("\0"));
    for(const key of ["gui","ky","viet","loi"])params.delete(key);
    params.set("thu",btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""));
  }
  url.hash = params.toString();
  return url.href;
}

let ready = false, rubyTitle;
async function loadArt() {
  rubyTitle = await tetCardArt.prepare(art,title);
  art.forEach((img,template)=>{
    const mini = document.createElement("canvas");
    mini.width = 240; mini.height = 320;
    tetCardArt.compose(mini.getContext("2d"),{name:"",text:"",template},{art,title,rubyTitle,small:true});
    mini.setAttribute("aria-hidden","true");
    mini.style.borderRadius = "inherit";
    mini.style.pointerEvents = "none";
    img.hidden = true;
    img.after(mini);
  });
  ready = true;
  refresh();
}
function refresh() {
  const card = draft();
  $("#counter").textContent = message.value.length + "/320";
  $("#selected").textContent = themes[card.template][1];
  $("#reset").hidden = !card.name && !card.sender && card.text === general && !card.template;
  $("#error").textContent = "";
  message.removeAttribute("aria-invalid");
  if (ready) {
    tetCardArt.compose(pen,{...card,text:signedText(card)},{art,title,rubyTitle,festival,wide:card.text===general || card.text===legacyGeneral});
    festival.theme(themes[card.template][0]);
  }
}
function populate(card) {
  attachments.reset();
  sender.value = card?.sender || "";
  recipient.value = card?.name || "";
  message.value = card?.text ?? general;
  options[card?.template || 0].checked = true;
  custom = message.value !== general && message.value !== legacyGeneral && !suggestions.includes(message.value);
  refresh();
}
function valid() {
  if (!message.value.trim()) {
    $("#error").textContent = "Viết lời chúc hoặc chọn “Đổi lời chúc” nhé.";
    message.setAttribute("aria-invalid","true");
    message.focus();
    return false;
  }
  if (!ready) $("#error").textContent = "Tranh chưa tải xong. Vui lòng thử lại.";
  return ready;
}
sender.oninput = refresh;
recipient.oninput = () => {
  const name = cleanName(recipient.value);
  if (!custom) {
    const index = firstLongWish + suggestedIndex(name, suggestions.length - firstLongWish);
    message.value = name ? suggestions[index] : general;
  }
  refresh();
};
message.oninput = () => { custom = true; refresh(); };
$("#another").onclick = () => {
  const index = suggestions.indexOf(message.value);
  message.value = suggestions[index < 0 ? firstLongWish : (index+1)%suggestions.length];
  custom = false;
  refresh();
};
options.forEach(radio=>radio.onchange=refresh);
function cycle(delta) {
  options[(choice()+delta+themes.length)%themes.length].checked = true;
  refresh();
}
$(".next").onclick = () => cycle(1);
$(".prev").onclick = () => cycle(-1);
$("#reset").onclick = () => {populate(null);recipient.focus();};
function dismiss(dialog) {
  dialog.close();
}
$$("dialog").forEach(dialog => {
  dialog.querySelector(".close").onclick = () => dismiss(dialog);
  dialog.oncancel = e=>{e.preventDefault();dismiss(dialog);};
  dialog.addEventListener("click",e=>{
    if (e.target!==dialog) return;
    const rect=dialog.getBoundingClientRect();
    if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) dismiss(dialog);
  });
});

// Shared settings remain reachable when the preview makes the editor inert.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const motion = $("#motion");
const effects = $(".effects");
let moving, revealTimer;
function setMotion(enabled) {
  moving = enabled && !reduced.matches;
  document.documentElement.toggleAttribute("data-still",!moving);
  motion.setAttribute("aria-pressed",String(moving));
  motion.title = reduced.matches ? "Đã giảm chuyển động theo thiết bị" : moving ? "Tắt hiệu ứng" : "Bật hiệu ứng";
  motion.setAttribute("aria-disabled",String(reduced.matches));
  festival.enable(moving);
  if (!moving && viewer.classList.contains("opening")) reveal();
}
motion.onclick = () => {if (!reduced.matches) setMotion(!moving);};
reduced.addEventListener("change",()=>setMotion(!reduced.matches));
setMotion(true);
function openViewer(guest=false) {
  if(!valid()) return;
  const card = draft();
  const extra=attachments.read();
  if(!extra){$("#extras").open=true;return;}
  memories.display($("#view-media"),extra,soundtrack);
  viewer.dataset.mau = themes[card.template][0];
  window.tetReceipts?.guest(guest ? card : null,$(".view-actions"));
  const name = labelFor(card.name);
  $("#for-you").textContent = name;
  viewer.setAttribute("aria-labelledby","for-you");
  $("#salutation").textContent = name;
  $("#wish-text").textContent = signedText(card);
  $("#edit").lastChild.textContent = guest ? "Viết thiệp" : "Sửa thiệp";
  $(".intro").hidden = false;
  $(".opened").hidden = true;
  const image = canvas.toDataURL("image/jpeg",.96);
  $(".paper img").src = $("#reading img").src = image;
  $(".view-tools").append(effects);
  viewer.showModal();
  viewer.scrollTop = 0;
  festival.scene("envelope");
  $("#open").focus({preventScroll:true});
  if (moving) {
    festival.enable(false);
    playGreeting({...card, text:signedText(card), music: soundtrack}, proceed => {
      festival.enable(moving);
      if (!viewer.open) return;
      if (proceed) reveal();
      else viewer.close();
    }, "Xem thiệp Tết");
  }
}
function reveal() {
  clearTimeout(revealTimer);
  viewer.classList.remove("opening");
  if (!viewer.open) return;
  $(".intro").hidden = true;
  $(".opened").hidden = false;
  viewer.setAttribute("aria-labelledby","salutation");
  toggleLarge(false);
  viewer.scrollTop = 0;
  $("#reading").focus({preventScroll:true});
  festival.celebrate();
}
function toggleLarge(enabled) {
  $("#large").setAttribute("aria-pressed",String(enabled));
  $("#large").textContent = enabled ? "Xem ảnh thiệp" : "Đọc chữ lớn";
  $("#large-copy").classList.toggle("sr-only",!enabled);
  $("#reading img").hidden = enabled;
  festival.scene(enabled ? "text" : "letter");
}
$("#fireworks").onclick = ()=>festival.celebrate();
$("#large").onclick = ()=>{
  toggleLarge($("#large").getAttribute("aria-pressed") !== "true");
  viewer.scrollTop = 0;
  $("#reading").focus({preventScroll:true});
};
function unseal() {
  if (!moving || viewer.classList.contains("opening")) {reveal();return;}
  viewer.classList.add("opening");
  festival.unseal();
  revealTimer = setTimeout(reveal,680);
}
$(".envelope").onclick = $("#open").onclick = unseal;
$$(".preview,.art").forEach(button=>button.onclick=()=>openViewer());
let editing = false;
viewer.addEventListener("close",()=>{
  if (viewer.open) return;
  $("#view-media").replaceChildren();
  festival.scene("studio");
  clearTimeout(revealTimer);
  viewer.classList.remove("opening");
  $(".bar").append(effects);
  if (location.hash) history.replaceState(null,"",location.href.split("#")[0]);
  if (editing) {recipient.focus();recipient.select();editing=false;}
  else if(document.activeElement===document.body) $(".art").focus();
});
$("#edit").onclick=()=>{editing=true;viewer.close();};

async function copyText(text, success) {
  try {
    await navigator.clipboard.writeText(text);
    fallback.hidden = true;
    feedback.textContent = success;
  } catch {
    fallback.value = text;
    fallback.hidden = false;
    fallback.select();
    feedback.textContent = "Hãy sao chép phần đã chọn ở trên nhé.";
  }
}


function download() {
  if (!valid()) return;
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/jpeg",.96);
  a.download = "Thiep-Tet-2027-"+themes[choice()][0]+".jpg";
  document.body.append(a);
  a.click(); a.remove();
}
$$("[data-download]").forEach(button=>button.onclick=download);
const sharePage = $("#share-page");
sharing.addEventListener("close",()=>festival.pause(false));
const local = location.protocol === "file:" || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname);
function showSharing() {
  if (!valid()) return;
  const card = draft();
  const media=attachments.read();
  if(!media){$("#extras").open=true;return;}
  $("#share-media").hidden=!media.photo&&!media.voice;
  $("#view-media audio")?.pause();
  $("#guest-link").href = cardUrl(card);
  $("#sharing-title").textContent = card.name ? "Thiệp gửi " + card.name : "Chia sẻ thiệp";
  $("#qr-area").hidden=true;
  $("#show-qr").setAttribute("aria-expanded","false");
  if (local) $("#share-hint").textContent = "Bản duyệt trên máy này. Mã QR và liên kết chỉ mở trên máy này. Để gửi ngay, hãy tải ảnh thiệp.";
  feedback.textContent = "";
  fallback.hidden = true;
  sharePage.hidden = !navigator.share || local;
  sharing.showModal(); sharing.scrollTop=0;
  festival.pause(true);
  $("#copy-link").focus({preventScroll:true});
}
$("form").onsubmit = e=>{e.preventDefault();showSharing();};
$("[data-share]").onclick = showSharing;
$("#copy-link").onclick = ()=>copyText(cardUrl(draft()),"Đã sao chép liên kết!");
$("#copy-wish").onclick = ()=>{
  const card=draft();
  copyText([labelFor(card.name),signedText(card),"Chúc mừng năm mới 2027!"].join("\n\n"),"Đã sao chép lời chúc!");
};
$("#show-qr").onclick=()=>{
  const area=$("#qr-area"),image=$("#qr-image");
  if(area.hidden){
    try{
      const url=$("#guest-link").href;
      const qr=qrcode(0,url.length>1500?"L":"M");
      qr.addData(url);qr.make();
      const n=qr.getModuleCount(),unit=Math.max(6,Math.ceil(960/(n+8)));
      image.width=image.height=(n+8)*unit;
      const ctx=image.getContext("2d");
      ctx.fillStyle="white";ctx.fillRect(0,0,image.width,image.height);
      ctx.fillStyle="#321523";
      for(let i=0;i<n;i++)for(let j=0;j<n;j++)
        if(qr.isDark(i,j))ctx.fillRect((j+4)*unit,(i+4)*unit,unit,unit);
    }catch{feedback.textContent="Chưa tạo được mã QR. Bạn có thể sao chép liên kết.";return;}
  }
  area.hidden=!area.hidden;
  $("#show-qr").setAttribute("aria-expanded",String(!area.hidden));
  if(!area.hidden)area.scrollIntoView({block:"nearest"});
};
$("#save-qr").onclick=()=>{
  const a=document.createElement("a");
  a.download="QR-thiep-Tet-2027.png";a.href=$("#qr-image").toDataURL();a.click();
};
sharePage.onclick = async()=>{
  try {await navigator.share({title:document.title,url:cardUrl(draft())});}
  catch(error) {if(error.name!=="AbortError") $("#copy-link").click();}
};

const sound = $("#sound");
const soundtrack = $("audio");
const attachments=memories.attach($("#extras .attachments"),soundtrack);
$("#extras").ontoggle=()=>{
  if(!$("#extras").open)attachments.stop();
};
async function saveToAlbum(event){
  const button=event.currentTarget;
  if(!valid())return;
  const extra=attachments.read();
  if(!extra)return;
  const card=draft();
  button.disabled=true;
  try{
    const id=await memories.save({...extra,title:card.name?"Thiệp gửi "+card.name:"Thiệp Tết 2027",
      text:signedText(card),card:canvas.toDataURL("image/jpeg",.89)});
    location.assign("album.html#xem="+id);
  }catch{
    button.disabled=false;
    button.textContent="Chưa lưu được · Thử lại";
  }
}
for(const button of $$("#save-card,#store-card,#save-bundle"))button.onclick=saveToAlbum;
window.addEventListener("pageshow",()=>{
  for(const button of $$("#save-card,#store-card,#save-bundle"))button.disabled=false;
});
sound.before(tetPlaylist.picker(true));
function syncSound() {
  const playing = !soundtrack.paused;
  sound.setAttribute("aria-pressed", String(playing));
  sound.title = playing ? "Tắt nhạc" : "Bật nhạc";
}
soundtrack.onplay = soundtrack.onpause = syncSound;
sound.onclick = async () => {
  if (!soundtrack.paused) return soundtrack.pause();
  try {
    await soundtrack.play();
  } catch {
    $("#notice").textContent = "Không phát được nhạc trên trình duyệt này.";
    setTimeout(() => { $("#notice").textContent = ""; }, 4000);
  }
};

function navigate() {
  clearTimeout(revealTimer);
  viewer.classList.remove("opening");
  if(sharing.open) sharing.close();
  const card = parseLink();
  if(viewer.open) viewer.close();
  populate(card);
  if(card && ready) openViewer(true);
}
window.addEventListener("hashchange",navigate);
populate(parseLink());
loadArt().then(()=>{
  if(parseLink()) openViewer(true);
}).catch(()=>{
  $("#error").textContent="Không tải được tranh. Hãy mở lại trang để thử lại.";
});
