"use strict";
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const recipient = $("#recipient");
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
const themes = [["sum-vay","Xuân sum vầy"],["trang","Trăng an lành"],["mai","Mai vàng"],["hoi-an-doc","Phố Hội"]];
const general = "Chúc cậu một năm mới\nsớm mai có điều mong đợi,\ntối về có chuyện vui để kể.";
const legacyGeneral = "Chúc cậu năm mới bình an,\ntràn đầy niềm vui và gặp thật nhiều\nmay mắn trên mọi hành trình!";
const defaultName = "Gửi cậu,";
// Link indices are permanent. Name-only links used the first six entries.
const legacyCount = 6;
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
  "Chúc cậu đi xa có người nhớ, trở về có người mong. Dù đón Tết ở đâu, mong cậu vẫn được ăn món mình thích và nghe giọng người mình thương."
];
const cleanName = text => text.normalize("NFC").replace(/\s+/g, " ").trim();
const suggestedIndex = (name, count) => [...name.toLowerCase()].reduce((n, ch) => (n * 31 + ch.codePointAt(0)) % count, 0);
let current;
let custom = false;


const labelFor = name => name ? "Gửi " + name + "," : defaultName;
const choice = () => options.findIndex(radio => radio.checked);
const draft = () => ({
  name: cleanName(recipient.value),
  text: message.value.trim(),
  template: choice()
});
function parseLink() {
  const params = new URLSearchParams(location.hash.slice(1));
  const name = cleanName(params.get("gui") || "");
  if (name.length > recipient.maxLength) return null;
  const selected = themes.findIndex(([key]) => key === params.get("mau"));
  if (!name && selected < 0) return null;
  const index = params.get("loi");
  const choice = /^\d+$/.test(index) ? suggestions[Number(index)] : null;
  const body = (params.get("viet") || "").trim();
  const text = body && body.length <= message.maxLength ? body : choice || (name ? suggestions[suggestedIndex(name, legacyCount)] : legacyGeneral);
  return { name, text, template:selected < 0 ? 3 : selected };
}
function cardUrl(card) {
  // Stay on the origin being reviewed. Never point a local card at production.
  const url = new URL(location.href);
  url.search = "";
  const params = new URLSearchParams({mau:themes[card.template][0]});
  if (card.name) params.set("gui", card.name);
  const index = suggestions.indexOf(card.text);
  if (index >= 0) params.set("loi", index);
  else if (card.name || card.text !== legacyGeneral) params.set("viet", card.text);
  url.hash = params.toString();
  return url.href;
}

// All three views (editor, revealed letter and download) share the same artwork.
function linesFor(ctx, text, width) {
  const lines = [];
  for (const paragraph of text.split(/\n/)) {
    if (!paragraph.trim()) { lines.push(""); continue; }
    let line = "";
    for (const word of paragraph.trim().split(/\s+/)) {
      const candidate = line ? line + " " + word : word;
      if (ctx.measureText(candidate).width <= width) { line = candidate; continue; }
      if (line) lines.push(line);
      line = "";
      for (const char of word) {
        if (ctx.measureText(line + char).width > width) { lines.push(line); line = ""; }
        line += char;
      }
    }
    if (line) lines.push(line);
  }
  return lines;
}
const serif = (size, weight = 500) => weight + " " + size + "px Lora, serif";
function compose(ctx, {name,text,template}, small = false) {
  const light = template === 2;
  const old = template === 3;
  const ink = light ? "#681d12" : "#fff5d4";
  const accent = light ? "#a42010" : "#ffdf90";
  const end = [832,905,850,902][template];
  const top = [142,184,174,290][template];
  ctx.save();
  ctx.scale(ctx.canvas.width/1080,ctx.canvas.height/1440);
  ctx.drawImage(art[template],0,0,1080,1440);
  ctx.textAlign = "center";
  // Reserve more space for long names and multi-line messages.
  let size = name ? 46 : 49;
  let lines = [];
  let letteringWidth = 736;
  let contentHeight = 0;
  const long = text.length > 185;
  const headingHeight = name ? (long ? 60 : 78) : 0;
  if (!small) {
    let value = text.normalize("NFC");
    for (;size>=18;size--) {
      ctx.font = serif(size);
      lines = linesFor(ctx,value,old && text !== general && text !== legacyGeneral ? 780 : 866);
      contentHeight = lines.length * size * 1.37 + headingHeight + 56;
      letteringWidth = Math.min(754,(end-top-contentHeight)*2);
      if (letteringWidth >= (size >= 36 ? 546 : 410)) break;
      if (size === 31) value = value.replace(/\s+/g," ");
    }
  }
  const y = top + Math.max(0,(end-top-letteringWidth/2-contentHeight)/2);
  ctx.drawImage(light ? rubyTitle : title,540-letteringWidth/2,y,letteringWidth,letteringWidth/2);
  if (!small) {
    festival.lettering(y / 1440,letteringWidth / 1080);
    let start = y + letteringWidth/2 + 28;
    ctx.fillStyle = accent;
    ctx.fillRect(414,start,101,2);
    ctx.fillRect(565,start,101,2);
    ctx.save();
    ctx.translate(540,start);ctx.rotate(Math.PI/4);ctx.fillRect(-8,-8,16,16);
    ctx.restore();
    start += 28;
    if (name) {
      ctx.font = serif(long ? 42 : 52,600);
      const greeting = labelFor(name);
      const fontSize = Math.min(long ? 42 : 52, (long ? 42 : 52)*860/ctx.measureText(greeting).width);
      ctx.font = serif(fontSize,600);
      ctx.fillText(greeting,540,start+headingHeight*.72,866);
      start += headingHeight;
    }
    ctx.fillStyle = ink;
    ctx.font = serif(size);
    lines.forEach((line,index) => ctx.fillText(line,540,start+size*(1.04+index*1.37),866));
  }
  ctx.restore();
}
const rubyTitle = document.createElement("canvas");
let ready = false;
async function loadArt() {
  const fonts = [500,600].map(w => document.fonts.load(serif(40,w),"Năm mới bình an, hạnh phúc"));
  await Promise.all([...art,title].map(el=>el.decode()).concat(fonts));
  rubyTitle.width = title.naturalWidth; rubyTitle.height = title.naturalHeight;
  const red = rubyTitle.getContext("2d");
  red.drawImage(title,0,0);
  red.globalCompositeOperation = "source-in";
  red.fillStyle = "#b31e17"; red.fillRect(0,0,rubyTitle.width,rubyTitle.height);
  art.forEach((img,template)=>{
    const mini = document.createElement("canvas");
    mini.width = 240; mini.height = 320;
    compose(mini.getContext("2d"),{name:"",text:"",template},true);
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
  $("#reset").hidden = !card.name && card.text === general && !card.template;
  $("#error").textContent = "";
  message.removeAttribute("aria-invalid");
  if (ready) {
    compose(pen,card);
    festival.theme(themes[card.template][0]);
  }
}
function populate(card) {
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
recipient.oninput = () => {
  const name = cleanName(recipient.value);
  if (!custom) {
    const index = legacyCount + suggestedIndex(name, suggestions.length - legacyCount);
    message.value = name ? suggestions[index] : general;
  }
  refresh();
};
message.oninput = () => { custom = true; refresh(); };
$("#another").onclick = () => {
  const index = suggestions.indexOf(message.value);
  message.value = suggestions[index < 0 ? legacyCount : (index+1)%suggestions.length];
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
  viewer.dataset.mau = themes[card.template][0];
  window.tetReceipts?.guest(guest ? card : null,$(".view-actions"));
  const name = labelFor(card.name);
  $("#for-you").textContent = name;
  viewer.setAttribute("aria-labelledby","for-you");
  $("#salutation").textContent = name;
  $("#wish-text").textContent = card.text;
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
    playGreeting({...card, music: soundtrack}, proceed => {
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
  $("#guest-link").href = cardUrl(card);
  $("#sharing-title").textContent = card.name ? "Thiệp gửi " + card.name : "Chia sẻ thiệp";
  if (local) $("#share-hint").textContent = "Bản duyệt trên máy này. Liên kết chứa tên và lời chúc. Để gửi ngay, hãy tải ảnh thiệp.";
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
  copyText([labelFor(card.name),card.text,"Chúc mừng năm mới 2027!"].join("\n\n"),"Đã sao chép lời chúc!");
};
sharePage.onclick = async()=>{
  try {await navigator.share({title:document.title,url:cardUrl(draft())});}
  catch(error) {if(error.name!=="AbortError") $("#copy-link").click();}
};

const sound = $("#sound");
const soundtrack = $("audio");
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
