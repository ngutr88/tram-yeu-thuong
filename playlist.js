"use strict";

// One audio element keeps the same playback position across the card and fireworks.
// The grid is measured in seconds from the beginning of each supplied recording.
const tetPlaylist = (() => {
  const audio = document.querySelector("audio");
  const tracks = [
    {
      title: "Rồi ta sẽ ngắm pháo hoa cùng nhau", artist: "O.lew",
      file: "olew-phao-hoa.mp3", volume: .5, interval: 30/62, origin: 36.14,
      choruses: [[35.85,69.5],[115.1,148.4],[195.4,222.8],[229,241]]
    },
    {
      title: "Tết Đong Đầy", artist: "Kay Trần, Duck V, Nguyễn Khoa",
      file: "tet-dong-day.mp3", volume: .34, interval: 60/120, origin: 63.88,
      choruses: [[47.8,79.9],[111.8,143.9],[159.8,192]]
    },
    {
      title: "Một Năm Mới Bình An", artist: "Sơn Tùng M-TP",
      file: "mot-nam-moi-binh-an.mp3", volume: .3, interval: 60/114, origin: 67.76,
      choruses: [[67.5,101.6],[143.5,177.6],[194,228]]
    }
  ];
  let index = -1;
  let remaining = [];

  // Play each song once per round. Never start a round with the previous song.
  function shuffleNext(play) {
    if (!remaining.length) remaining = tracks.map((_, i) => i);
    const options = remaining.filter(i => i !== index);
    choose(options[Math.floor(Math.random() * options.length)], play);
  }

  function choose(next, play) {
    if (next !== index) {
      index = next;
      remaining = remaining.filter(i => i !== index);
      const track = tracks[index];
      audio.src = "assets/" + track.file;
      audio.volume = track.volume;
      audio.dispatchEvent(new Event("trackchange"));
    }
    if (play) audio.play().catch(() => {
      // Keep the new selection available for a manual play gesture.
      if (audio.paused) audio.dispatchEvent(new Event("trackchange"));
    });
  }
  shuffleNext(false);
  audio.addEventListener("ended", () => shuffleNext(true));

  // Use the native picker so the full song titles remain readable on phones.
  function picker(compact=false,signal) {
    const host = document.createElement("div");
    host.className = "song-picker";
    const root = host.attachShadow({mode:"open"});
    root.innerHTML = `
      <style>
        :host{display:inline-flex;pointer-events:auto;flex:none}
        label{position:relative;display:flex;align-items:center;justify-content:center;
          gap:7px;box-sizing:border-box;height:42px;padding:0 14px;color:inherit;
          font:500 14px system-ui;white-space:nowrap;border-radius:32px;
          border:1px solid #ffcce445;background:#1c132fe6}
        label:hover{background:#592642}
        label:focus-within{outline:2px solid currentColor;outline-offset:3px}
        svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round}
        select{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}
        span{text-box:trim-both cap alphabetic}
        .compact{color:inherit;background:transparent;border-color:currentColor;width:42px;padding:0}
        .compact span{display:none}
        @media(max-width:365px){label{width:42px;padding:0}span{display:none}}
      </style>
      <label>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4.5h11M3 9.5h8M3 14.5h5M17 17V4.5l4 2"/><ellipse cx="14" cy="17" rx="3" ry="2.5"/></svg>
        <span>Chọn bài</span>
        <select aria-label="Chọn bài hát"></select>
      </label>`;
    if (compact) root.querySelector("label").className="compact";
    const select = root.querySelector("select");
    tracks.forEach((track,i) => select.add(new Option(track.title,String(i))));
    function update(){
      select.value = String(index);
      select.title = tracks[index].title + " – " + tracks[index].artist;
    }
    select.onchange = () => choose(Number(select.value), !audio.paused);
    audio.addEventListener("trackchange",update,{signal});
    update();
    return host;
  }
  return {get current(){return tracks[index];}, picker};
})();
