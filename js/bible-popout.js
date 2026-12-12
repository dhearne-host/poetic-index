/* bible-popout.js — lazy loading of the verse-text files (bible-kjv.js,
   bible-bsb.js, bible-ocp.js) and the draggable verse pop-out card. */

/* Every text source the pop-out can read. "preference" sources are the ones the
   reader picks between with the KJV/BSB switch; the others are chosen
   automatically from the book (see BOOKS[].src in books.js). */
const BIBLE_SOURCES = {
  kjv: { label: "KJV", name: "King James Version (KJV)", file: "bible-kjv.js", preference: true },
  bsb: { label: "BSB", name: "Berean Standard Bible (BSB)", file: "bible-bsb.js", preference: true },
  jps: { label: "JPS", name: "The Holy Scriptures — Jewish Publication Society (1917)", file: "bible-jps.js", preference: true, testament: "ot" },
  lxx: {
    label: "LXX", name: "The Septuagint — Brenton\u2019s English translation (eBible.org edition, 2012; Nehemiah from eBible.org\u2019s Brenton edition), public domain",
    file: "bible-lxx.js", preference: true, testament: "ot", mapped: true,
    note: "Each LXX verse is shown under the Hebrew (KJV/JPS) verse number it translates; where the LXX numbers it differently its own number (as numbered in this edition) is shown in grey. In Psalms 113\u2013115 this edition divides the psalms as the Hebrew does, so its numbers there differ from the traditional Septuagint numbering. A greyed line means the LXX has no counterpart. \u2303 marks a plural \u201cyou\u201d."
  },
  int: {
    label: "Interlinear", name: "Hebrew/Aramaic/Greek with English \u2014 Berean Standard Bible interlinear",
    file: "bible-int.js", preference: true, canon: true,
    note: "Every original word is shown with its transliteration and the English the BSB gives for it, in the original word order (switch to English order above). Hover or tap-and-hold a word for its Strong\u2019s number and parsing. Italic English was supplied by the translators; muted English is implied by the form of the original word; \u201c\u2013\u201d is a word the BSB leaves untranslated (such as the Hebrew object marker). In original order the BSB\u2019s punctuation is left out, and poetic lines stay together. Aramaic words are dotted-underlined. The interlinear covers the verses of the index entries plus one verse on each side; other verses are shown as BSB text. Source: Berean Bible tables (public domain; Westminster Leningrad Codex and Nestle 1904 base texts). Footnotes are not included."
  },
  ocp: { label: "OCP", name: "Online Critical Pseudepigrapha — English translation", file: "bible-ocp.js", preference: false },
  enoch: { label: "Charles", name: "1 Enoch \u2014 translation by R. H. Charles", file: "bible-enoch.js", preference: false },
  jub: { label: "Charles", name: "Jubilees \u2014 translation by R. H. Charles", file: "bible-jub.js", preference: false },
  web: {
    label: "WEB", name: "3 Maccabees \u2014 World English Bible, British Edition (public domain)",
    file: "bible-web.js", preference: false
  },
  sib: {
    label: "OCP", name: "Sibylline Oracles \u2014 Online Critical Pseudepigrapha English translation",
    file: "bible-sib.js", preference: false,
    note: "Numbers are line numbers. \u00a9 Society of Biblical Literature, CC BY-NC-ND 4.0."
  },
  bom: { label: "BoM", name: "The Book of Mormon", file: "bible-bom.js", preference: false },
  pgp: { label: "PGP", name: "The Pearl of Great Price", file: "bible-pgp.js", preference: false },
  dc:  { label: "D&C", name: "The Doctrine and Covenants", file: "bible-dc.js", preference: false },
  odes: {
    label: "Nuhra", name: "The Odes of Solomon — The Nuhra Version (Zinner & Mattison, 2021), public domain",
    file: "bible-odes.js", preference: false,
    note: "[ ] missing text · < > conjectural emendation · ( ) explanatory gloss"
  },
  acts: {
    label: "James", name: "The Acts of John — English translation by M. R. James (1924)",
    file: "bible-acts.js", preference: false, paragraphs: true,
    note: "Paragraph numbers (¶), not verse numbers · ⟨ ⟩ words supplied by the translator · digital text: Open Greek and Latin, CC BY-SA 4.0"
  }
};

/* Label shown in front of a verse line: § for a title, ¶n for paragraph-numbered sources. */
function verseLabel(v, multiChapter) {
  if (v.verse === 0) return "§";
  const paragraphs = BIBLE_SOURCES[v.src] && BIBLE_SOURCES[v.src].paragraphs;
  if (paragraphs) return (multiChapter ? v.chapter : "") + "¶" + v.verse;
  return (multiChapter ? v.chapter + ":" : "") + v.verse;
}

/* Why a source cannot be used for a book (null when it can). JPS and the LXX cover the Hebrew Bible only. */
function sourceUnavailableReason(src, bookObj) {
  if (src.testament && !(bookObj && bookObj.t === src.testament)) return `${src.label} covers the Hebrew Bible only`;
  if (src.canon && !(bookObj && (bookObj.t === "ot" || bookObj.t === "nt"))) return `${src.label} covers the Old and New Testaments only`;
  if (src.except && bookObj && src.except.includes(bookObj.n)) return `${src.label} text for ${bookObj.n} is not in the source file`;
  return null;
}

/* One verse row. LXX rows can be greyed (no counterpart / already shown), carry the LXX's own number, or be LXX-only. */
function renderVerseLine(multiChapter) {
  return v => {
    const gap = v.gap ? '<div class="verse-gap" aria-hidden="true">⋯</div>' : "";
    if (v.src === "int" && v.text) return gap + renderInterlinearVerse(v, multiChapter);
    if (v.missing || v.included) {
      const msg = v.missing
        ? "This verse does not appear in the LXX." + (v.note ? ` <span class="lxx-note">${escapeHtml(v.note)}</span>` : "")
        : `Included in the LXX verse above (LXX ${escapeHtml(v.lxxRef)}).`;
      return `${gap}<div class="verse-line is-missing"><span class="verse-num">${verseLabel(v, multiChapter)}</span><span>${msg}</span></div>`;
    }
    const ref = v.lxxRef ? `<span class="lxx-ref" title="The LXX numbers this verse differently">LXX ${escapeHtml(v.lxxRef)}</span> ` : "";
    if (v.extra) {
      return `${gap}<div class="verse-line is-extra"><span class="verse-num" title="Verse found only in the LXX">+</span><span><span class="lxx-ref">LXX only · ${escapeHtml(v.lxxRef)}</span> ${verseTextHtml(v.text)}</span></div>`;
    }
    return `${gap}<div class="verse-line"><span class="verse-num"${v.verse === 0 ? ' title="Title / superscription"' : ""}>${verseLabel(v, multiChapter)}</span><span>${verseTextHtml(v.text)} ${ref}</span></div>`;
  };
}

/* Poetic sources keep their line breaks (newline in the text -> <br>). */
function verseTextHtml(text) {
  return escapeHtml(text).replace(/\n/g, "<br>");
}

/* Short notes are shown inline; long ones fold away. */
function renderSourceNote(note) {
  const safe = escapeHtml(note).replace(/\n/g, "<br>");
  return note.length > 400
    ? `<details class="verse-notice"><summary>Longer note (${note.length.toLocaleString()} characters) — click to read</summary>${safe}</details>`
    : `<div class="verse-notice">${safe}</div>`;
}

/* Other witnesses to the same chapter (e.g. the Coptic text of Ode 5), shown for the verses on screen. */
function renderAltWitnesses(verses, shownSources) {
  if (shownSources.length !== 1) return "";
  const alts = window.BIBLE_SOURCE_ALTS && window.BIBLE_SOURCE_ALTS[shownSources[0]];
  if (!alts) return "";
  const chapters = new Map();
  verses.forEach(v => {
    if (v.verse <= 0) return;
    const k = v.srcBook + "|" + v.srcChapter;
    if (!chapters.has(k)) chapters.set(k, { book: v.srcBook, chapter: v.srcChapter, nums: [] });
    chapters.get(k).nums.push(v.verse);
  });
  let html = "";
  chapters.forEach(info => {
    const alt = alts[`${info.book} ${info.chapter}`];
    if (!alt) return;
    const rows = info.nums.filter(n => alt.verses[n] !== undefined).map(n =>
      `<div class="verse-line"><span class="verse-num">${n}</span><span>${escapeHtml(alt.verses[n])}</span></div>`);
    if (!rows.length) return;
    html += `<details class="alt-witness"><summary>Other witness: ${escapeHtml(alt.label)} (${escapeHtml(info.book)} ${info.chapter})</summary>${rows.join("")}</details>`;
  });
  return html;
}
const BIBLE_FILES = Object.fromEntries(Object.entries(BIBLE_SOURCES).map(([k, v]) => [k, v.file]));

/* ---- Lazy loading of the text files ----
   Loaded via a <script> tag on first use, so the page still works when
   opened directly from disk (file://) and first paint isn't blocked. */
const bibleLoadState = Object.fromEntries(Object.keys(BIBLE_SOURCES).map(k => [k, "idle"]));

function bibleHasData(ver) {
  const s = window.BIBLE_VERSIONS && window.BIBLE_VERSIONS[ver];
  if (!s || typeof s !== "object") return false;
  for (const _k in s) return true;
  return false;
}

/* ---- Per-book files (bible/manifest.js, made by tools/split_bible_text.py) ----
   When the manifest lists a source, only the book being read is fetched: its file, plus the source's shared
   common file if it has one (the LXX verse map). Without the manifest, the whole bible-*.js file loads as before. */
const bibleFailedUrl = {};
function perBookCapable(ver) { return Boolean(window.BIBLE_BOOK_FILES && window.BIBLE_BOOK_FILES[ver]); }
function perBookUnits(ver, book) {
  const F = window.BIBLE_BOOK_FILES && window.BIBLE_BOOK_FILES[ver];
  if (!F || !book) return null;
  const name = storeBookCandidates(book).find(n => F[n]);
  if (!name) return null;
  const units = [];
  if (F._common) units.push({ key: `${ver}|_common`, url: F._common });
  units.push({ key: `${ver}|${name}`, url: F[name] });
  return units;
}

function loadScriptUnit(key, url, ver, isLoaded) {
  if (bibleLoadState[key] === "loaded" || bibleLoadState[key] === "loading" || bibleLoadState[key] === "error") return bibleLoadState[key];
  bibleLoadState[key] = "loading";
  const s = document.createElement("script");
  s.src = url;
  s.onload = () => { bibleLoadState[key] = isLoaded() ? "loaded" : "error"; if (bibleLoadState[key] === "error") bibleFailedUrl[ver] = url; onBibleLoadSettled(ver); };
  s.onerror = () => { bibleLoadState[key] = "error"; bibleFailedUrl[ver] = url; onBibleLoadSettled(ver); };
  document.head.appendChild(s);
  return "loading";
}

function mergeLoadStates(states) {
  return states.includes("error") ? "error" : states.includes("loading") ? "loading" : "loaded";
}

function ensureBibleLoaded(ver, book) {
  const v = BIBLE_SOURCES[ver] ? ver : "kjv";
  const units = perBookUnits(v, book);
  /* The interlinear only has files for books with entry verses; any other book is read as BSB, so nothing to load. */
  if (v === "int" && !units && book && perBookCapable("int")) return "loaded";
  if (units) return mergeLoadStates(units.map(u => loadScriptUnit(u.key, u.url, v, () => true)));
  if (bibleLoadState[v] === "loaded" || (!perBookCapable(v) && bibleHasData(v))) {
    bibleLoadState[v] = "loaded";
    return "loaded";
  }
  return loadScriptUnit(v, BIBLE_FILES[v], v, () => bibleHasData(v));
}

/* Combined state of several sources: error beats loading beats loaded. */
function ensureSourcesLoaded(vers, book) {
  const states = vers.map(v => ensureBibleLoaded(v, book));
  if (states.includes("error")) return { state: "error", failed: vers.filter((v, i) => states[i] === "error") };
  if (states.includes("loading")) return { state: "loading", failed: [] };
  return { state: "loaded", failed: [] };
}

/* Start loading whatever a reference will need (used on hover/focus). */
function preloadForRef(refText) {
  const parsed = refText ? parseScriptureReference(refText) : null;
  (parsed ? textSourcesFor(parsed, activeBibleVersion) : [activeBibleVersion]).forEach(v => ensureBibleLoaded(v, parsed && parsed.book));
}

function onBibleLoadSettled() {
  const card = document.getElementById("versePopoutCard");
  if (activePopoutRef && card && card.classList.contains("open")) {
    renderVersePopoutCard();       // loaded/error states never start another load, so no loop
  } else {
    syncBibleVersionButtons();
  }
}

function getAvailableBibleVersionsSummary() {
  const label = { loaded: "loaded", loading: "loading…", error: "file not found", idle: "loads on demand" };
  const stateOf = v => {
    if (perBookCapable(v)) {
      const mine = Object.keys(bibleLoadState).filter(k => k.startsWith(v + "|"));
      if (mine.some(k => bibleLoadState[k] === "error")) return label.error;
      if (mine.some(k => bibleLoadState[k] === "loading")) return label.loading;
      return mine.length ? "loads per book" : label.idle;
    }
    return label[bibleHasData(v) ? "loaded" : bibleLoadState[v]];
  };
  return Object.entries(BIBLE_SOURCES)
    .filter(([v, s]) => s.preference || bibleHasData(v) || bibleLoadState[v] !== "idle")
    .map(([v, s]) => `${s.label} ${stateOf(v)}`).join(" · ");
}

/* =========================================================================
   VERSE POP-OUT CARD STATE & CONTROLS
   ========================================================================= */
let activeBibleVersion = "kjv";
let activePopoutRef = "";

function initBibleVersionPref() {
  try {
    const saved = readStoredPref(BIBLE_VER_STORAGE_KEY, LEGACY_BIBLE_VER_KEYS);
    if (BIBLE_SOURCES[saved] && BIBLE_SOURCES[saved].preference) {
      activeBibleVersion = saved;
    }
  } catch (_) {}
  syncBibleVersionButtons();
}

function syncBibleVersionButtons() {
  document.querySelectorAll("[data-bible-ver]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.bibleVer === activeBibleVersion);
  });
  const statusEl = document.getElementById("verseLoadedStatus");
  if (statusEl) {
    statusEl.textContent = getAvailableBibleVersionsSummary();
  }
}

function renderVersePopoutCard() {
  const card = document.getElementById("versePopoutCard");
  const titleEl = document.getElementById("versePopoutTitle");
  const bodyEl = document.getElementById("versePopoutBody");
  const footerEl = document.getElementById("versePopoutFooter");
  if (!card || !titleEl || !bodyEl || !footerEl || !activePopoutRef) return;

  syncBibleVersionButtons();
  const parsed0 = parseScriptureReference(activePopoutRef);
  const needed = parsed0 ? textSourcesFor(parsed0, activeBibleVersion) : [activeBibleVersion];
  const load = ensureSourcesLoaded(needed, parsed0 && parsed0.book);
  const loadState = load.state;
  let parsed = parsed0, verses = [], error = null, truncated = null, multiChapter = false, sources = [], notes = [], missingChapters = [];
  if (loadState === "loaded") {
    ({ parsed, verses, error, truncated, multiChapter, sources, notes, missingChapters } = resolveVersePassages(activePopoutRef, activeBibleVersion));
  }
  /* Which source is shown? What the verses came from; before they load, what the reference needs. */
  const shownSources = sources.length ? sources : needed;
  const sourceLabel = shownSources.map(v => BIBLE_SOURCES[v].label).join(" + ");
  const sourceName = shownSources.map(v => BIBLE_SOURCES[v].name).join(" + ");
  const fixedSource = shownSources.every(v => !BIBLE_SOURCES[v].preference);
  const displayRef = parsed ? parsed.normalizedLabel : activePopoutRef;

  /* The version switch does nothing for text that only exists in one source, and a
     testament-limited source (JPS) is unavailable for books outside it. The highlighted
     button follows what is actually shown. */
  const bookObj = parsed && BOOK_BY_NAME.get(parsed.book);
  const shownPref = !fixedSource && shownSources.length === 1 ? shownSources[0] : activeBibleVersion;
  document.querySelectorAll("[data-bible-ver]").forEach(btn => {
    const s = BIBLE_SOURCES[btn.dataset.bibleVer];
    const unavailable = !fixedSource && Boolean(sourceUnavailableReason(s, bookObj));
    btn.classList.toggle("is-inactive", Boolean(fixedSource || unavailable));
    btn.classList.toggle("active", btn.dataset.bibleVer === shownPref);
    btn.title = fixedSource ? `This text is only available as ${sourceLabel}`
      : unavailable ? sourceUnavailableReason(s, bookObj) : "";
  });

  titleEl.textContent = `${displayRef} (${sourceLabel})`;

  let html = `<div class="meta-kicker" style="margin-bottom:0.45rem;">${escapeHtml(sourceName)}</div>`;
  const showingInterlinear = verses.some(v => v.src === "int");
  if (showingInterlinear) html += interlinearControlsHtml();
  const noteSrc = showingInterlinear ? "int" : (shownSources.length === 1 ? shownSources[0] : null);
  if (noteSrc && BIBLE_SOURCES[noteSrc].note) {
    html += `<details class="src-note"><summary>About this text</summary><div class="subtitle" style="margin:0.25rem 0 0.5rem;font-size:0.75rem;">${escapeHtml(BIBLE_SOURCES[noteSrc].note)}</div></details>`;
  }

  if (loadState === "loading") {
    html += `<div class="verse-notice">Loading ${escapeHtml(sourceLabel)} text…</div>`;
  } else if (loadState === "error") {
    const files = load.failed.map(v => `<code>${escapeHtml(bibleFailedUrl[v] || BIBLE_FILES[v])}</code>`).join(", ");
    html += `<div class="verse-notice">Could not load ${files}. Check the connection, or keep it next to this HTML file to read verses offline.</div>`;
  } else if (error) {
    html += `<div class="verse-notice">${escapeHtml(error)}</div>`;
  } else if (!verses.length) {
    const noDc = activeBibleVersion === "bsb" && parsed && isDeuterocanonBook(parsed.book);
    html += noDc
      ? `<div class="verse-notice"><strong>${escapeHtml(displayRef)}</strong> is in the Deuterocanon, which the BSB does not include. Switch to KJV above to read it.</div>`
      : `<div class="verse-notice">No ${escapeHtml(sourceLabel)} text found for <strong>${escapeHtml(displayRef)}</strong> in the loaded file.</div>`;
  } else {
    html += verses.map(renderVerseLine(multiChapter)).join("");
    html += renderAltWitnesses(verses, shownSources);
    notes.forEach(n => { html += renderSourceNote(n); });
    if (missingChapters.length) {
      html += `<div class="verse-notice">${escapeHtml(sourceLabel)} has no text for ${escapeHtml(parsed.book)} ${escapeHtml(describeChapterList(missingChapters))}.</div>`;
    }
    if (truncated) {
      html += `<div class="verse-notice">Showing the first ${truncated.shown} of ${truncated.total} verses. Open a shorter range to read the rest.</div>`;
    }
  }

  bodyEl.innerHTML = html;
  bindInterlinearControls(bodyEl);

  const indexedMatch = window.INDEX_REGISTRY.passages.find(p => p.key === activePopoutRef || (parsed && p.key === parsed.normalizedLabel));
  const footerActions = [];
  if (indexedMatch) {
    footerActions.push(`<button type="button" class="ctrl-btn" id="popoutJumpIndexBtn">Jump in Index</button>`);
  }
  footerEl.innerHTML = `
    <span class="subtitle">${escapeHtml(displayRef)}</span>
    <div style="display:flex;gap:0.35rem;align-items:center;">${footerActions.join("")}</div>
  `;

  const jumpBtn = document.getElementById("popoutJumpIndexBtn");
  if (jumpBtn && indexedMatch) {
    jumpBtn.addEventListener("click", () => {
      jumpToPassageKey(indexedMatch.key);
    });
  }

  card.classList.add("open");
}

/* [91,92,93,97] -> "chapters 91–93, 97" */
function describeChapterList(chapters) {
  const sorted = [...chapters].sort((a, b) => a - b);
  const parts = [];
  for (let i = 0; i < sorted.length; i++) {
    let j = i;
    while (j + 1 < sorted.length && sorted[j + 1] === sorted[j] + 1) j++;
    parts.push(j > i ? `${sorted[i]}–${sorted[j]}` : String(sorted[i]));
    i = j;
  }
  return (sorted.length > 1 ? "chapters " : "chapter ") + parts.join(", ");
}

/* view "int" opens the reader on the interlinear for this visit only (the saved KJV/BSB/... choice is not changed). */
function openVersePopout(refText, view) {
  if (!refText) return;
  if (view === "int") activeBibleVersion = "int";
  Object.keys(bibleLoadState).forEach(k => { if (bibleLoadState[k] === "error") bibleLoadState[k] = "idle"; }); // allow retry
  activePopoutRef = String(refText).trim();
  renderVersePopoutCard();
}

function closeVersePopout() {
  const card = document.getElementById("versePopoutCard");
  if (card) card.classList.remove("open");
}

/* Make Verse Pop-Out Card draggable on desktop */
(function enablePopoutDrag() {
  const card = document.getElementById("versePopoutCard");
  const handle = document.getElementById("versePopoutDragHandle");
  if (!card || !handle) return;

  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  handle.addEventListener("mousedown", e => {
    if (e.target && e.target.closest("button")) return;
    if (window.innerWidth <= 768) return;
    const rect = card.getBoundingClientRect();
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;
    card.style.left = `${origLeft}px`;
    card.style.top = `${origTop}px`;
    card.style.right = "auto";
    card.style.bottom = "auto";
  });

  window.addEventListener("mousemove", e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const maxX = Math.max(8, window.innerWidth - card.offsetWidth - 8);
    const maxY = Math.max(8, window.innerHeight - card.offsetHeight - 8);
    const nextLeft = Math.min(maxX, Math.max(8, origLeft + dx));
    const nextTop = Math.min(maxY, Math.max(8, origTop + dy));
    card.style.left = `${nextLeft}px`;
    card.style.top = `${nextTop}px`;
  });

  window.addEventListener("mouseup", () => {
    dragging = false;
  });
})();
