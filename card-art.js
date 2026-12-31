"use strict";

const tetCardArt = (() => {
  const themes = [["sum-vay","Xuân sum vầy"],["trang","Trăng an lành"],["mai","Mai vàng"],["hoi-an-doc","Phố Hội"]];
  const defaultName = "Gửi cậu,";
  const labelFor = name => name ? "Gửi " + name + "," : defaultName;
  // Both pages use identical text measurement and artwork at export size.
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
  function compose(ctx, {name,text,template}, {art, title, rubyTitle, small=false, festival, wide=false}) {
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
        lines = linesFor(ctx,value,old && !wide ? 780 : 866);
        contentHeight = lines.length * size * 1.37 + headingHeight + 56;
        letteringWidth = Math.min(754,(end-top-contentHeight)*2);
        if (letteringWidth >= (size >= 36 ? 546 : 410)) break;
        if (size === 31) value = value.replace(/\s+/g," ");
      }
    }
    const y = top + Math.max(0,(end-top-letteringWidth/2-contentHeight)/2);
    ctx.drawImage(light ? rubyTitle : title,540-letteringWidth/2,y,letteringWidth,letteringWidth/2);
    if (!small) {
      festival?.lettering(y / 1440,letteringWidth / 1080);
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
  async function prepare(art,title) {
    const fonts = [500,600].map(w => document.fonts.load(serif(40,w),"Năm mới bình an, hạnh phúc"));
    await Promise.all([...art,title].map(el=>el.decode()).concat(fonts));
    const rubyTitle = document.createElement("canvas");
    rubyTitle.width = title.naturalWidth; rubyTitle.height = title.naturalHeight;
    const red = rubyTitle.getContext("2d");
    red.drawImage(title,0,0);
    red.globalCompositeOperation = "source-in";
    red.fillStyle = "#b31e17"; red.fillRect(0,0,rubyTitle.width,rubyTitle.height);
    return rubyTitle;
  }
  return {themes,labelFor,compose,prepare};
})();
