/* mobile.js — the phone interface (mobile.html). Same engine as the desktop page: it reads window.INDEX_REGISTRY,
   searches with rowMatches(), builds notes with the modal.js renderers and reads verses through the pop-out in
   bible-popout.js (shown as a bottom sheet by mobile.css). Nothing here knows about Bible text or passage data.

   Layers (passage view, filter sheet, menu, verse reader) each take one browser-history entry, so the phone's
   Back button/gesture closes the top layer instead of leaving the app. Deep links look like  mobile.html#p=Psalm%20114:1-8 */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const R = window.INDEX_REGISTRY;
  const KEY = { bm: "upi_bookmarks", size: "upi_text_size", theme: "upi_theme_mode" };
  const SIZES = [["A", 15], ["A", 17], ["A", 19], ["A", 22], ["A", 26]];
  const SIZE_LABELS = ["Small", "Normal", "Large", "Larger", "Largest"];
  const CORPORA = [["all", "All"], ["hb", "Hebrew Bible"], ["dc", "Deuterocanon"], ["pse", "Pseudepigrapha"],
    ["nta", "NT Apocrypha"], ["nt", "New Testament"], ["bom", "LDS Scripture"], ["chiasm", "Chiasms"]];

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (_) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
  };
  let bookmarks = new Set(store.get(KEY.bm, []));
  let bmOnly = false;
  let curKey = null, curTab = "overview", navKeys = [];

  /* ------------------------------------------------------------ appearance */
  function applyTheme(mode) {
    const root = document.documentElement;
    if (mode === "light" || mode === "dark") root.dataset.theme = mode; else delete root.dataset.theme;
    const dark = mode === "dark" || (mode !== "light" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    const m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = dark ? "#15171c" : "#1f3a5f";
  }
  function applySize(i) { document.documentElement.style.setProperty("--fs", SIZES[i][1] + "px"); }
  let sizeIdx = Math.min(SIZES.length - 1, Math.max(0, store.get(KEY.size, 1)));
  let themeMode = store.get(KEY.theme, "auto");
  applyTheme(themeMode); applySize(sizeIdx);

  function toast(msg) {
    const t = document.createElement("div");
    t.textContent = msg;
    t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;transform:translateX(-50%);bottom:calc(90px + env(safe-area-inset-bottom,0px));background:#222;color:#fff;padding:10px 16px;border-radius:12px;z-index:60;font-size:.9rem;max-width:90%";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  /* ------------------------------------------------------------------ list */
  function activeFilterCount() { return (activeFilter !== "all" ? 1 : 0) + activeTags.size + (bmOnly ? 1 : 0); }

  function groups() {
    const q = normalizeSearchText(searchTerm);
    return R.categories.map(cat => ({
      cat, rows: R.passages.filter(p => p.categoryId === cat.id && rowMatches(p, q) && (!bmOnly || bookmarks.has(p.key)))
    })).filter(g => g.rows.length);
  }

  function featureChips(key) {
    const out = [];
    if (R.poetics[key]) out.push("Wordplay");
    if (R.chiasms[key]) out.push("Chiasm");
    if (hasParallelsOrAllusions(key, R.parallels, R.allusions)) out.push("Parallels");
    if (hasStudyNote(key, R.studyNotes)) out.push("Study");
    return out;
  }

  function renderList() {
    const list = $("list"), gs = groups();
    const frag = document.createDocumentFragment();
    navKeys = [];
    let n = 0;
    gs.forEach(({ cat, rows }) => {
      const h = document.createElement("div");
      h.className = "cat";
      h.innerHTML = `<span>${escapeHtml(stripCategoryPrefix(cat.title))}</span><span>${rows.length}</span>`;
      frag.appendChild(h);
      rows.forEach(row => {
        n++; navKeys.push(row.key);
        const b = document.createElement("button");
        b.type = "button"; b.className = "card"; b.dataset.key = row.key;
        const feats = featureChips(row.key).map(f => `<span class="tag">${f}</span>`).join("");
        b.innerHTML = `<span class="k"><b>${richText(row.key)}</b><span><span class="pill">${corpusMeta(row.corpus).label}</span>${bookmarks.has(row.key) ? ' <span class="star" aria-label="bookmarked">★</span>' : ""}</span></span>` +
          `<span class="t">${richText(row.title || "")}</span>${feats ? `<span class="chips">${feats}</span>` : ""}`;
        frag.appendChild(b);
      });
    });
    list.replaceChildren(frag);
    if (!n) {
      list.innerHTML = `<div class="empty"><p>No passages match.</p>${activeFilterCount() || searchTerm ? '<button type="button" id="emptyReset" class="primary">Reset search &amp; filters</button>' : ""}</div>`;
    }
    const total = R.passages.length;
    $("countBar").textContent = n === total ? `${total} passages` : `${n} of ${total} passages`;
    const badge = $("filterBadge"), c = activeFilterCount();
    badge.hidden = !c; badge.textContent = c;
    const fd = $("filterDone"); if (fd) fd.textContent = n ? `Show ${n} passage${n === 1 ? "" : "s"}` : "No passages match";
  }

  function resetAll() {
    activeFilter = "all"; activeTags = new Set(); searchTerm = ""; bmOnly = false; $("q").value = "";
    syncFilterUi(); syncMenuUi(); renderList();
  }

  let qTimer = null;
  $("q").addEventListener("input", e => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { searchTerm = e.target.value; renderList(); window.scrollTo(0, 0); }, 150);
  });
  $("list").addEventListener("click", e => {
    if (e.target.closest("#emptyReset")) return resetAll();
    const card = e.target.closest(".card");
    if (card) openPassage(card.dataset.key);
  });

  /* --------------------------------------------------------------- layers */
  const layers = [];
  const SHOW = {
    pv: v => { $("pv").classList.toggle("open", v); $("pv").setAttribute("aria-hidden", String(!v)); document.body.style.overflow = v ? "hidden" : ""; },
    filter: v => { $("filterSheet").classList.toggle("open", v); $("filterSheet").setAttribute("aria-hidden", String(!v)); },
    menu: v => { $("menuSheet").classList.toggle("open", v); $("menuSheet").setAttribute("aria-hidden", String(!v)); },
    vp: v => { $("vpBackdrop").classList.toggle("on", v); if (!v) closeVersePopout(); }
  };
  function pushLayer(name, key) {
    layers.push(name);
    const hash = name === "pv" || key ? "#p=" + encodeURIComponent(key || curKey) : location.hash;
    history.pushState({ d: layers.length, key: curKey }, "", hash);
  }
  function openLayer(name) { SHOW[name](true); pushLayer(name); }
  function closeTopLayer() { if (layers.length) history.back(); }
  function dropLayerNoHistory(name) {            // close a layer without touching history (used when replacing it)
    const i = layers.lastIndexOf(name);
    if (i >= 0) { layers.splice(i, 1); SHOW[name](false); }
  }
  window.addEventListener("popstate", e => {
    const depth = (e.state && e.state.d) || 0;
    while (layers.length > depth) SHOW[layers.pop()](false);
    if (layers[layers.length - 1] === "pv" && e.state && e.state.key && e.state.key !== curKey && R.passages.some(p => p.key === e.state.key)) showPassage(e.state.key);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeTopLayer(); });
  document.querySelectorAll(".sheet").forEach(s => s.addEventListener("click", e => { if (e.target === s) closeTopLayer(); }));
  $("vpBackdrop").addEventListener("click", closeTopLayer);

  /* The engine pop-out opens/closes itself by toggling .open; mirror that into a history layer. */
  new MutationObserver(() => {
    const open = $("versePopoutCard").classList.contains("open");
    const has = layers.includes("vp");
    if (open && !has) { $("vpBackdrop").classList.add("on"); pushLayer("vp", curKey); }
    else if (!open && has) { $("vpBackdrop").classList.remove("on"); closeTopLayer(); }
  }).observe($("versePopoutCard"), { attributes: true, attributeFilter: ["class"] });
  $("closeVersePopoutBtn").addEventListener("click", () => { if (layers.includes("vp")) closeTopLayer(); else closeVersePopout(); });
  document.querySelectorAll("[data-bible-ver]").forEach(btn => btn.addEventListener("click", () => {
    const s = BIBLE_SOURCES[btn.dataset.bibleVer];
    const next = s && s.preference ? btn.dataset.bibleVer : "kjv";
    activeBibleVersion = next;
    if (bibleLoadState[next] === "error") bibleLoadState[next] = "idle";
    try { localStorage.setItem(BIBLE_VER_STORAGE_KEY, next); } catch (_) {}
    renderVersePopoutCard();
  }));
  ["touchstart", "pointerover", "focusin"].forEach(evt => document.addEventListener(evt, e => {
    const b = e.target && e.target.closest && e.target.closest("[data-open-verse], #pvRead");
    if (b) preloadForRef(b.dataset.openVerse || curKey);
  }, { passive: true }));

  /* The pop-out's "Jump in Index" button and the passage links come here. */
  window.jumpToPassageKey = function (key) {
    if (!getPassageMap().has(key)) return;
    if (key === curKey && layers[layers.length - 1] === "vp") return closeTopLayer();
    dropLayerNoHistory("vp");
    if (layers.includes("pv")) { showPassage(key); history.replaceState({ d: layers.length, key }, "", "#p=" + encodeURIComponent(key)); }
    else openPassage(key);
  };

  /* -------------------------------------------------------------- passage */
  function tabsFor(key) {
    const t = [["overview", "Overview"]];
    if (R.poetics[key]) t.push(["poetics", "Wordplay & Sound"]);
    if (R.chiasms[key]) t.push(["chiasm", "Chiasm"]);
    if (hasParallelsOrAllusions(key, R.parallels, R.allusions)) t.push(["intertext", "Parallels & Allusions"]);
    if (hasStudyNote(key, R.studyNotes)) t.push(["study", "Study Note"]);
    return t;
  }

  function overviewHtml(row) {
    const vn = R.verseNotes[row.key], po = R.poetics[row.key];
    let h = "";
    if (vn) {
      if (vn.script) h += `<div class="box"><div class="script-line" dir="${escapeAttr(vn.dir || "ltr")}">${richText(vn.script)}</div>${vn.translit ? `<div><strong>Transliteration:</strong> <em>${richText(vn.translit)}</em></div>` : ""}</div>`;
      else if (vn.translit) h += `<p><strong>Transliteration:</strong> <em>${richText(vn.translit)}</em></p>`;
      if (vn.meter) h += `<p><strong>Form &amp; prosody:</strong> ${richText(vn.meter)}</p>`;
    }
    const tags = po && Array.isArray(po.tags) ? po.tags : [];
    if (tags.length) h += `<div class="lbl">Poetic devices</div><div class="tag-strip">${tags.map(t => `<button type="button" class="tag-item" data-tag="${escapeAttr(t)}">#${escapeHtml(tagInfo(t).label)}</button>`).join("")}</div>`;
    const links = resolveLinks(row);
    if (links.length) h += `<div class="lbl">Original language</div><div class="links">${links.map(l => l.action === "interlinear"
      ? `<button type="button" data-open-verse="${escapeAttr(l.ref)}" data-open-interlinear="1">${escapeHtml(l.label)}</button>`
      : `<a href="${escapeAttr(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`).join("")}</div>`;
    return h || `<p class="note">No further notes recorded for this passage. Use <b>Read verse</b> below.</p>`;
  }

  function tabHtml(row, tab) {
    const key = row.key;
    if (tab === "overview") return overviewHtml(row);
    if (tab === "poetics") {
      const p = R.poetics[key] || {}, devices = Array.isArray(p.devices) ? p.devices : [];
      return `<h2 style="font-size:1.05rem;margin:0 0 .6rem">${richText(p.title || key)}</h2>` +
        `<div><strong>Wordplay, sound &amp; poetic devices</strong></div><ul>${devices.map(d => `<li>${richText(d)}</li>`).join("")}</ul>` +
        `<div><strong>What translation flattens</strong></div><p>${richText(p.translationLoss || "No translation note recorded.")}</p>`;
    }
    if (tab === "chiasm") {
      const c = R.chiasms[key] || {}, lines = Array.isArray(c.lines) ? c.lines : [];
      return `<h2 style="font-size:1.05rem;margin:0 0 .6rem">${richText(c.title || key)}</h2>` +
        (c.pivot ? `<p>${richText(c.pivot)}</p>` : "") +
        `<div><strong>Structural outline</strong></div><ul>${lines.map(l => `<li>${richText(l)}</li>`).join("")}</ul>` +
        (c.symmetry ? `<p>${richText(c.symmetry)}</p>` : "");
    }
    if (tab === "intertext") return renderIntertextHtml(key, R.parallels, R.allusions, getPassageMap(), row.title || key);
    return renderStudyNoteHtml(key, R.studyNotes, row.title || key);
  }

  function renderTabs() {
    const tabs = tabsFor(curKey);
    if (!tabs.some(t => t[0] === curTab)) curTab = "overview";
    $("tabs").innerHTML = tabs.map(([id, label]) => `<button type="button" role="tab" data-tab="${id}" aria-selected="${id === curTab}">${escapeHtml(label)}</button>`).join("");
    const row = getPassageMap().get(curKey);
    const body = $("pvBody");
    body.innerHTML = tabHtml(row, curTab);
    linkifyVersesInElement(body);
    normalizeModalLinks(body);
    body.scrollTop = 0;
  }

  function syncPassageChrome() {
    const row = getPassageMap().get(curKey);
    $("pvTitle").innerHTML = richText(row.title || row.key);
    $("pvKey").textContent = row.key;
    const on = bookmarks.has(curKey);
    $("pvStar").textContent = on ? "★" : "☆"; $("pvStar").setAttribute("aria-pressed", String(on));
    const i = navKeys.indexOf(curKey);
    $("pvPrev").disabled = i <= 0; $("pvNext").disabled = i < 0 || i >= navKeys.length - 1;
    $("pvRead").hidden = !parseScriptureReference(curKey);
    $("pvRead").dataset.openVerse = curKey;
  }

  function showPassage(key) {
    if (!getPassageMap().has(key)) return;
    curKey = key;
    if (!navKeys.includes(key)) navKeys = R.passages.map(p => p.key);       // reached from a link outside the current list
    syncPassageChrome(); renderTabs();
  }
  function openPassage(key) {
    if (!getPassageMap().has(key)) return;
    showPassage(key);
    SHOW.pv(true); pushLayer("pv", key);
    $("pvBody").focus({ preventScroll: true });
  }
  function step(d) {
    const i = navKeys.indexOf(curKey), j = i + d;
    if (i < 0 || j < 0 || j >= navKeys.length) return;
    showPassage(navKeys[j]);
    history.replaceState({ d: layers.length, key: curKey }, "", "#p=" + encodeURIComponent(curKey));
  }
  $("pvBack").addEventListener("click", closeTopLayer);
  $("pvPrev").addEventListener("click", () => step(-1));
  $("pvNext").addEventListener("click", () => step(1));
  $("pvRead").addEventListener("click", () => openVersePopout(curKey));
  $("tabs").addEventListener("click", e => {
    const b = e.target.closest("[data-tab]"); if (!b) return;
    curTab = b.dataset.tab; renderTabs();
  });
  $("pvStar").addEventListener("click", () => {
    if (bookmarks.has(curKey)) bookmarks.delete(curKey); else bookmarks.add(curKey);
    store.set(KEY.bm, [...bookmarks]);
    syncPassageChrome(); renderList(); toast(bookmarks.has(curKey) ? "Bookmarked" : "Bookmark removed");
  });
  $("pvShare").addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#p=" + encodeURIComponent(curKey);
    const row = getPassageMap().get(curKey);
    try {
      if (navigator.share) await navigator.share({ title: row.key, text: `${row.key} — ${row.title || ""}`, url });
      else { await navigator.clipboard.writeText(url); toast("Link copied"); }
    } catch (err) { if (err && err.name !== "AbortError") toast("Could not share"); }
  });
  $("pvBody").addEventListener("click", e => {
    const tag = e.target.closest("[data-tag]");
    if (tag) {
      activeTags = new Set([tag.dataset.tag]); activeFilter = "all"; searchTerm = ""; $("q").value = ""; bmOnly = false;
      syncFilterUi(); renderList(); history.back(); window.scrollTo(0, 0); return;
    }
    const jump = e.target.closest("[data-jump-ref]");
    if (jump) { window.jumpToPassageKey(jump.getAttribute("data-jump-ref")); return; }
    const verse = e.target.closest("[data-open-verse]");
    if (verse) { e.preventDefault(); openVersePopout(verse.getAttribute("data-open-verse"), verse.dataset.openInterlinear ? "int" : undefined); }
  });
  /* swipe left/right on the passage text = next/previous passage */
  (function swipe() {
    let x0 = 0, y0 = 0, t0 = 0;
    const el = $("pvBody");
    el.addEventListener("touchstart", e => { const t = e.changedTouches[0]; x0 = t.clientX; y0 = t.clientY; t0 = Date.now(); }, { passive: true });
    el.addEventListener("touchend", e => {
      const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
      if (Date.now() - t0 < 600 && Math.abs(dx) > 90 && Math.abs(dy) < 45) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  })();

  /* --------------------------------------------------------------- filter */
  function buildFilterUi() {
    const hasBom = R.passages.some(p => p.corpus === "bom");
    $("corpusChips").innerHTML = CORPORA.filter(([id]) => id !== "bom" || hasBom)
      .map(([id, label]) => `<button type="button" class="chip" data-corpus="${id}" aria-pressed="false">${label}</button>`).join("");
    const counts = new Map();
    Object.values(R.poetics).forEach(p => (Array.isArray(p.tags) ? p.tags : []).forEach(t => counts.set(t, (counts.get(t) || 0) + 1)));
    const by = {};
    counts.forEach((n, id) => { const info = tagInfo(id); (by[info.kind] = by[info.kind] || []).push({ id, n, info }); });
    $("tagChips").innerHTML = TAG_GROUPS.filter(([k]) => by[k] && by[k].length).map(([k, label]) =>
      `<div class="group"><div class="gl">${label}</div><div class="chips">` +
      by[k].sort((a, b) => b.n - a.n || a.info.label.localeCompare(b.info.label))
        .map(({ id, n, info }) => `<button type="button" class="chip" data-tag="${escapeAttr(id)}" aria-pressed="false">${escapeHtml(info.label)} <small>${n}</small></button>`).join("") +
      "</div></div>").join("") || '<p class="note">No tags in the data.</p>';
    syncFilterUi();
  }
  function syncFilterUi() {
    document.querySelectorAll("#corpusChips [data-corpus]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.corpus === activeFilter)));
    document.querySelectorAll("#tagChips [data-tag]").forEach(b => b.setAttribute("aria-pressed", String(activeTags.has(b.dataset.tag))));
  }
  $("filterBtn").addEventListener("click", () => openLayer("filter"));
  $("filterDone").addEventListener("click", closeTopLayer);
  $("filterReset").addEventListener("click", () => { activeFilter = "all"; activeTags = new Set(); syncFilterUi(); renderList(); });
  $("corpusChips").addEventListener("click", e => {
    const b = e.target.closest("[data-corpus]"); if (!b) return;
    activeFilter = b.dataset.corpus; syncFilterUi(); renderList(); window.scrollTo(0, 0);
  });
  $("tagChips").addEventListener("click", e => {
    const b = e.target.closest("[data-tag]"); if (!b) return;
    if (activeTags.has(b.dataset.tag)) activeTags.delete(b.dataset.tag); else activeTags.add(b.dataset.tag);
    syncFilterUi(); renderList();
  });

  /* ----------------------------------------------------------------- menu */
  function syncMenuUi() {
    $("bmOnly").setAttribute("aria-pressed", String(bmOnly));
    document.querySelectorAll("#sizeChips [data-size]").forEach(b => b.setAttribute("aria-pressed", String(Number(b.dataset.size) === sizeIdx)));
    document.querySelectorAll("#themeChips [data-theme-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.themeMode === themeMode)));
  }
  $("sizeChips").innerHTML = SIZES.map((s, i) => `<button type="button" class="chip" data-size="${i}" aria-label="${SIZE_LABELS[i]} text" style="font-size:${10 + i * 3}px">A</button>`).join("");
  $("themeChips").innerHTML = [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"]].map(([id, l]) => `<button type="button" class="chip" data-theme-mode="${id}" aria-pressed="false">${l}</button>`).join("");
  $("menuBtn").addEventListener("click", () => { syncMenuUi(); refreshOffline(); openLayer("menu"); });
  $("menuClose").addEventListener("click", closeTopLayer);
  $("sizeChips").addEventListener("click", e => { const b = e.target.closest("[data-size]"); if (!b) return; sizeIdx = Number(b.dataset.size); store.set(KEY.size, sizeIdx); applySize(sizeIdx); syncMenuUi(); });
  $("themeChips").addEventListener("click", e => { const b = e.target.closest("[data-theme-mode]"); if (!b) return; themeMode = b.dataset.themeMode; store.set(KEY.theme, themeMode); applyTheme(themeMode); syncMenuUi(); });
  $("bmOnly").addEventListener("click", () => { bmOnly = !bmOnly; syncMenuUi(); renderList(); });

  /* ------------------------------------------------ install & offline text */
  let installEvt = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvt = e; $("installBtn").hidden = false; });
  window.addEventListener("appinstalled", () => { installEvt = null; $("installBtn").hidden = true; toast("Installed"); });
  $("installBtn").addEventListener("click", async () => { if (!installEvt) return; installEvt.prompt(); await installEvt.userChoice; installEvt = null; $("installBtn").hidden = true; });

  const TEXT_CACHE = "upi-text-" + APP_VERSION;
  const swOk = "serviceWorker" in navigator && /^https?:$/.test(location.protocol);
  const isStandalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  function sourceUrls(ver) {
    const F = window.BIBLE_BOOK_FILES && window.BIBLE_BOOK_FILES[ver];
    return F ? Object.values(F) : [BIBLE_FILES[ver]];
  }
  function sourceBytes(ver) {
    const B = window.BIBLE_BOOK_BYTES && window.BIBLE_BOOK_BYTES[ver];
    return B ? Object.values(B).reduce((a, b) => a + b, 0) : 0;
  }
  const BIG = ["kjv", "bsb", "jps", "lxx", "int"];
  function offlineGroups() {
    const small = Object.keys(BIBLE_SOURCES).filter(v => !BIG.includes(v));
    return BIG.filter(v => BIBLE_SOURCES[v] && perBookCapable(v)).map(v => ({ id: v, label: `${BIBLE_SOURCES[v].label} — ${BIBLE_SOURCES[v].name.split(" — ")[0]}`, urls: sourceUrls(v), bytes: sourceBytes(v) }))
      .concat(small.length ? [{ id: "other", label: "Other texts (Pseudepigrapha, LDS scripture, Odes, Acts)", urls: small.flatMap(sourceUrls), bytes: 0 }] : []);
  }
  async function refreshOffline(msg) {
    const st = $("offlineStatus"), box = $("offlineBox");
    $("aboutLine").textContent = `Poetic Index v${APP_VERSION} · ${R.passages.length} passages · Bible text: KJV, BSB, BSB interlinear, JPS 1917, LXX (Brenton, eBible.org) and others, all public domain or as credited in the desktop edition.`;
    if (!swOk) { st.textContent = "Offline use needs the app to be hosted on https:// (it is opened from a file or an unsecured address right now). Reading still works online."; box.innerHTML = ""; return; }
    let have = new Set();
    try { const c = await caches.open(TEXT_CACHE); (await c.keys()).forEach(r => have.add(new URL(r.url).pathname)); } catch (_) {}
    const groups = offlineGroups();
    st.textContent = (navigator.serviceWorker.controller ? "The app itself is saved for offline use. " : "The app will be saved for offline use after one more visit. ") + "Bible text is saved as you read; or download whole translations now:";
    box.innerHTML = groups.map(g => {
      const done = g.urls.filter(u => have.has(new URL(u, location.href).pathname)).length;
      const mb = g.bytes ? ` · ${(g.bytes / 1e6).toFixed(1)} MB` : "";
      return `<label class="dl"><input type="checkbox" data-dl="${g.id}" ${done === g.urls.length ? "checked disabled" : ""}><span>${escapeHtml(g.label)}<br><small class="subtitle">${done === g.urls.length ? "downloaded" : done + " of " + g.urls.length + " files saved"}${mb}</small></span></label>`;
    }).join("") + `<button type="button" id="dlGo" class="primary wide">Download selected</button><progress id="dlBar" value="0" max="1" hidden></progress><p class="note" id="dlMsg"></p>`;
    $("dlGo").onclick = async () => {
      const picked = [...box.querySelectorAll("[data-dl]:checked:not(:disabled)")].map(i => groups.find(g => g.id === i.dataset.dl));
      const urls = picked.flatMap(g => g.urls).filter(u => !have.has(new URL(u, location.href).pathname));
      if (!urls.length) { $("dlMsg").textContent = "Nothing new to download."; return; }
      const bar = $("dlBar"); bar.hidden = false; bar.max = urls.length; bar.value = 0;
      const cache = await caches.open(TEXT_CACHE); let done = 0, next = 0; const failedUrls = [];
      $("dlGo").disabled = true;
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      await Promise.all(Array.from({ length: 3 }, async () => {
        while (next < urls.length) {
          const u = urls[next++]; let ok = false;
          for (let attempt = 0; attempt < 3 && !ok; attempt++) {     // a flaky mobile connection often succeeds on a second try
            try { const res = await fetch(u, { cache: "no-cache" }); if (!res.ok) throw new Error(res.status); await cache.put(u, res); ok = true; }
            catch (_) { if (attempt < 2) await sleep(500 * (attempt + 1)); }
          }
          if (!ok) failedUrls.push(u);
          bar.value = ++done; $("dlMsg").textContent = `${done} of ${urls.length}…`;
        }
      }));
      const failed = failedUrls.length;
      if (failed) console.warn("Offline download failed for:", failedUrls);
      refreshOffline(failed ? `${failed} file(s) failed (${failedUrls.map(u => u.split("/").slice(-2).join("/")).join(", ")}) — check the connection and try again.` : "Saved. These translations now work offline.");
    };
    if (!isStandalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) st.textContent += " On iPhone/iPad: Share → Add to Home Screen to install.";
    if (msg) $("dlMsg").textContent = msg;
  }
  if (swOk) navigator.serviceWorker.register("sw.js").catch(() => {});

  /* ----------------------------------------------------------------- boot */
  function boot() {
    const bad = (R.loadErrors || []).length || !R.passages.length;
    if (bad) { const d = $("diag"); d.hidden = false; d.textContent = R.passages.length ? "Some data files did not load: " + R.loadErrors.join(", ") : "The index data did not load. Keep the data/ and js/ folders next to mobile.html."; }
    initBibleVersionPref();
    buildFilterUi(); syncMenuUi(); renderList();
    const m = location.hash.match(/^#p=(.+)$/);
    const key = m && decodeURIComponent(m[1]);
    history.replaceState({ d: 0 }, "", location.pathname + location.search);   // the list is depth 0
    if (key && getPassageMap().has(key)) openPassage(key);
  }
  boot();
})();
