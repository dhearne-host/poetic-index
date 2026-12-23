/* In-app player: Listen links play in a bar at the bottom instead of opening a tab. Audio is streamed, never cached.
   Without JavaScript, or with a modified click, the link still opens normally. */
(function () {
  let bar, audio, label, fallback, start = 0, end = Infinity, stopped = false;
  function build() {
    const css = document.createElement("style");
    css.textContent = "#upiPlayer{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;justify-content:center;" +
      "padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));background:#222;color:#fff;font-size:.85rem}#upiPlayer[hidden]{display:none}" +
      "#upiPlayer audio{flex:1 1 260px;max-width:520px;height:40px}#upiPlayer button{min-height:36px;padding:0 12px;cursor:pointer}#upiPlayer a{color:#fff}" +
      "body.has-player{padding-bottom:110px}.has-player .layer,.has-player .verse-popout-card{bottom:105px}@media print{#upiPlayer{display:none}}";
    document.head.appendChild(css);
    bar = document.createElement("div");
    bar.id = "upiPlayer";
    bar.innerHTML = '<span></span><audio controls preload="metadata"></audio><button type="button">Replay</button><button type="button">Close</button><a target="_blank" rel="noopener noreferrer" hidden>Could not play here: open the file ↗</a>';
    document.body.appendChild(bar);
    label = bar.querySelector("span");
    audio = bar.querySelector("audio");
    fallback = bar.querySelector("a");
    const [replay, close] = bar.querySelectorAll("button");
    replay.onclick = () => { stopped = false; audio.currentTime = start; audio.play().catch(() => {}); };
    close.onclick = () => { audio.pause(); audio.removeAttribute("src"); audio.load(); bar.hidden = true; document.body.classList.remove("has-player"); };
    audio.addEventListener("loadedmetadata", () => { if (start && Math.abs(audio.currentTime - start) > 1) audio.currentTime = start; });
    audio.addEventListener("timeupdate", () => { if (!stopped && audio.currentTime >= end) { stopped = true; audio.pause(); } });
    audio.addEventListener("error", () => { if (audio.getAttribute("src")) fallback.hidden = false; });
  }
  document.addEventListener("click", e => {
    const link = e.target.closest && e.target.closest("a.listen-link");
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    e.stopPropagation();
    if (!bar) build();
    const t = link.href.match(/#t=([\d.]+),([\d.]+)/);
    start = t ? +t[1] : 0;
    end = t ? +t[2] : Infinity;
    stopped = false;
    label.textContent = link.title.replace(/^Hebrew, /, "").replace(/ \(.*\)$/, "");
    fallback.href = link.href;
    fallback.hidden = true;
    bar.hidden = false;
    document.body.classList.add("has-player");
    audio.src = link.href;
    audio.play().catch(() => {});
  }, true);
})();
