/* interlinear.js — draws the BSB interlinear (source "int") in the verse pop-out.
   Each verse is stored by tools/build_interlinear_tables.py as TAB-separated tokens (format described there), in
   ENGLISH reading order, with the position of every word in the ORIGINAL word order. The reader can show either order.
   Every original word is shown with its transliteration (from the Berean tables) and the English it renders. */

const IL_TRANSLIT_KEY = "upi_il_translit";
const IL_ORDER_KEY = "upi_il_order";

function interlinearTranslitOn() {
  try { return localStorage.getItem(IL_TRANSLIT_KEY) !== "0"; } catch (_) { return true; }
}
/* "orig" = Hebrew / Aramaic / Greek word order (default), "read" = English reading order. */
function interlinearOrder() {
  try { return localStorage.getItem(IL_ORDER_KEY) === "read" ? "read" : "orig"; } catch (_) { return "orig"; }
}

function interlinearControlsHtml() {
  const o = interlinearOrder();
  const btn = (id, label) => `<button type="button" class="il-seg-btn${o === id ? " active" : ""}" data-il-order="${id}" aria-pressed="${o === id}">${label}</button>`;
  return `<div class="il-bar"><span class="il-seg" role="group" aria-label="Word order">${btn("orig", "Original order")}${btn("read", "English order")}</span>` +
    `<label class="il-controls"><input type="checkbox" id="ilTranslitToggle"${interlinearTranslitOn() ? " checked" : ""}> Show transliteration</label></div>`;
}

/* Called after the pop-out body is drawn: applies the saved choices and wires the controls. */
function bindInterlinearControls(bodyEl) {
  bodyEl.classList.toggle("il-hide-tr", !interlinearTranslitOn());
  const cb = bodyEl.querySelector("#ilTranslitToggle");
  if (cb) cb.addEventListener("change", () => {
    try { localStorage.setItem(IL_TRANSLIT_KEY, cb.checked ? "1" : "0"); } catch (_) {}
    bodyEl.classList.toggle("il-hide-tr", !cb.checked);
  });
  bodyEl.querySelectorAll("[data-il-order]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.ilOrder === interlinearOrder()) return;
    try { localStorage.setItem(IL_ORDER_KEY, b.dataset.ilOrder); } catch (_) {}
    if (typeof renderVersePopoutCard === "function") renderVersePopoutCard();     // redraw the verses in the other order
  }));
}

function cleanOriginal(o) {
  return o.replace(/׃[פס]$/, "׃").replace(/\u203f/g, "").replace(/\u00a6/g, " ");
}

/* Splits one stored verse into { acro, words }. Each word: { gloss, orig, tr, strong, morph, ord, aram, line }.
   "line" counts the poetic lines (¶ markers); an English-only piece split off a word (no original) gets ord = the
   previous word's ord + 0.5 so it stays beside it in original order. */
function parseInterlinearVerse(text) {
  const words = []; let acro = "", line = 0, started = false, lastOrd = -1;
  String(text).split("\t").forEach(t => {
    if (!t) return;
    if (t.charAt(0) === "#") { acro = t.slice(1); return; }
    if (t.charAt(0) === "¶") { if (started) line++; started = false; return; }
    const f = t.split("|");
    if (f.length < 6) { words.push({ gloss: t, orig: "", tr: "", strong: "", morph: "", ord: lastOrd + 0.5, aram: false, line }); started = true; return; }
    if (f[1] === "") { words.push({ gloss: f[0], orig: "", tr: "", strong: "", morph: "", ord: lastOrd + 0.5, aram: false, line }); started = true; return; }
    lastOrd = Number(f[5]);
    words.push({ gloss: f[0], orig: f[1], tr: f[2], strong: f[3], morph: f[4], ord: lastOrd, aram: f[6] === "a", line });
    started = true;
  });
  return { acro, words };
}

/* Original order keeps each poetic line together: the words of a line are sorted by their original position and the
   lines follow the original position of their first word (so the few verses whose lines interleave stay readable). */
function arrangeWords(words, order) {
  if (order !== "orig") return words;
  const byLine = new Map();
  words.forEach(w => { if (!byLine.has(w.line)) byLine.set(w.line, []); byLine.get(w.line).push(w); });
  const lines = [...byLine.values()].map(ws => ws.slice().sort((a, b) => a.ord - b.ord));
  lines.sort((a, b) => a[0].ord - b[0].ord);
  return lines.flat();
}

/* English with the BSB's marks: [x] = supplied by the translators (italic), {x} = implied by the original form. */
function interlinearGlossHtml(g) {
  return escapeHtml(g)
    .replace(/\[([^\]]*)\]/g, '<i class="il-sup">$1</i>')
    .replace(/\{([^}]*)\}/g, '<i class="il-imp">$1</i>');
}
/* Original order drops the BSB's punctuation and quote marks: they belong to the English sentence, not to a word. */
function stripGlossMarks(g) {
  return g.replace(/^[“‘(]+/, "").replace(/(?:[.,;:!?—)]+[”’]*|”+)$/, "");
}

function interlinearWordHtml(w, order) {
  const gloss = order === "orig" ? stripGlossMarks(w.gloss) : w.gloss;
  if (w.orig === "") {                                                  // English with no original word
    return `<span class="il-w il-add"><span class="il-orig"></span><span class="il-tr"></span><span class="il-en">${interlinearGlossHtml(gloss)}</span></span>`;
  }
  const hebrew = /[\u0590-\u05FF]/.test(w.orig);
  const lang = hebrew ? (w.aram ? "arc" : "he") : "grc";
  const tr = w.tr || (typeof window.transliterateOriginal === "function" ? window.transliterateOriginal(w.orig) : "");
  const tip = [w.strong, w.morph.replace(/\+/g, " + "), w.aram ? "Aramaic" : ""].filter(Boolean).join(" · ");
  const untranslated = gloss.replace(/[\s.,;:!?—“”‘’()]/g, "") === "";
  return `<span class="il-w${w.aram ? " il-ar" : ""}${untranslated ? " il-untr" : ""}"${tip ? ` title="${escapeAttr(tip)}"` : ""}>` +
    `<span class="il-orig" dir="${hebrew ? "rtl" : "ltr"}" lang="${lang}">${escapeHtml(cleanOriginal(w.orig))}</span>` +
    `<span class="il-tr">${escapeHtml(tr)}</span><span class="il-en">${untranslated ? "–" : interlinearGlossHtml(gloss)}</span></span>`;
}

/* One verse row for renderVerseLine(): number, then the verse's lines of stacked words.
   Poetic lines come from the BSB's own line breaks; ¶ levels are applied by position in the stored string. */
function renderInterlinearVerse(v, multiChapter) {
  const order = interlinearOrder();
  const { acro, words } = parseInterlinearVerse(v.text);
  const levels = interlinearLineLevels(v.text);
  const lines = new Map();
  arrangeWords(words, order).forEach(w => {
    if (!lines.has(w.line)) lines.set(w.line, { lvl: levels[w.line] || 0, html: "" });
    lines.get(w.line).html += interlinearWordHtml(w, order);
  });
  const body = [...lines.values()].map(l => `<div class="il-line il-l${l.lvl}">${l.html}</div>`).join("");
  return `<div class="verse-line il-verse"><span class="verse-num">${verseLabel(v, multiChapter)}</span>` +
    `<div class="il-body">${acro ? `<div class="il-acro">${escapeHtml(acro)}</div>` : ""}${body}</div></div>`;
}

/* Indent level of each poetic line: levels[lineNumber]. Mirrors the counting in parseInterlinearVerse. */
function interlinearLineLevels(text) {
  const levels = []; let line = 0, started = false;
  String(text).split("\t").forEach(t => {
    if (!t || t.charAt(0) === "#") return;
    if (t.charAt(0) === "¶") { if (started) line++; levels[line] = Number(t.charAt(1)) || 0; started = false; return; }
    started = true;
  });
  return levels;
}
