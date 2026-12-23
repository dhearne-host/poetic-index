/* glossary.js — definitions for literary and scholarly terms.
   Underlines the first use of each term in a block; hover, tap or Enter shows
   the definition. window.openGlossary() lists them all. To add a term, add a row:
   [name, regex source matching its forms, definition]. */
(function () {
  const TERMS = [
    ["Acrostic", "acrostics?", "A poem whose lines or stanzas begin with successive letters, usually of the Hebrew alphabet."],
    ["Alliteration", "alliterat(?:ion|ive)", "Repetition of the same initial consonant sound in nearby words."],
    ["Anaphora", "anaphor(?:a|ic)", "Repeating a word or phrase at the start of successive lines."],
    ["Antiphony", "antiphon(?:y|al|ally)?", "Singing or recitation in which two voices or groups answer each other."],
    ["Antithesis", "antithes[ie]s|antithetic(?:al|ally)?", "Opposed ideas set side by side, often in parallel lines."],
    ["Apocalyptic", "apocalyptic", "Writing that reveals hidden heavenly realities or the end of the age, usually through visions and symbols."],
    ["Apocrypha", "apocrypha(?:l)?", "Books outside the Jewish and Protestant canons; some are scripture in other churches."],
    ["Apostrophe", "apostrophe", "Directly addressing someone absent, or a thing that cannot answer."],
    ["Assonance", "assonance", "Repetition of vowel sounds in nearby words."],
    ["Bicolon", "bi-?col(?:on|a|ons)", "A poetic line made of two parallel parts (cola); the basic unit of Hebrew verse."],
    ["Chiasm", "chiasms?|chiasmus|chiastic(?:ally)?", "A mirror-image arrangement (A–B–B′–A′), often with the emphasis at the center."],
    ["Christology", "christolog(?:y|ical|ically)", "Teaching about who Christ is and what he does."],
    ["Colon (poetry)", "cola", "Plural of colon: one of the short clauses that make up a poetic line."],
    ["Colophon", "colophon", "A closing note about a work or its copying."],
    ["Concatenation", "concatenat(?:ion|ed|ive)", "Linking neighboring units by shared catchwords, like a chain."],
    ["Consonance", "consonance", "Repetition of consonant sounds, not only at the start of words."],
    ["Deuterocanon", "deuterocanon(?:ical)?", "Books accepted as scripture by Catholic and Orthodox churches but not in the Hebrew Bible."],
    ["Doxology", "doxolog(?:y|ies|ical)", "A short outburst of praise giving glory to God."],
    ["Encomium", "encomi(?:um|a|astic)", "A formal speech or poem of high praise."],
    ["Epithalamium", "epithalami(?:um|a)", "A wedding song or poem."],
    ["Eschatology", "eschatolog(?:y|ical|ically)", "Teaching about the last things: judgment, the end of the age and what follows."],
    ["Hallel", "hallel", "A group of praise psalms recited at festivals, especially Psalms 113–118."],
    ["Hapax legomenon", "hapax(?: legomenon| legomena)?", "A word that occurs only once in a body of texts."],
    ["Hymnody", "hymnody", "Hymns collectively, or the composing of them."],
    ["Inclusio", "inclusios?", "Bracketing a unit by opening and closing it with the same word or phrase."],
    ["Kenosis", "kenosis|kenotic", "Christ’s “self-emptying,” from Philippians 2:7."],
    ["Ketiv", "ketiv", "The word as written in the Hebrew text, where tradition reads another (see qere)."],
    ["Masoretic Text", "masoretic(?: text)?", "The standard medieval Hebrew text of the Bible, with vowel and accent marks."],
    ["Merism", "merisms?|meristic", "Naming two extremes to mean the whole, as in “heaven and earth.”"],
    ["Paronomasia", "paronomasia", "Wordplay on words that sound alike; a pun."],
    ["Polyptoton", "polyptoton", "Repeating one root in different grammatical forms."],
    ["Polysyndeton", "polysyndet(?:on|ic)", "Piling up conjunctions: “and … and … and.”"],
    ["Prosody", "prosod(?:y|ic)", "The study or pattern of rhythm, stress and sound in verse."],
    ["Pseudepigrapha", "pseudepigraph(?:a|on|ic|al)", "Ancient Jewish and Christian works attributed to famous figures who did not write them."],
    ["Qere", "qere", "The word to be read aloud in place of what is written (see ketiv)."],
    ["Qinah", "qinah|qinot", "A Hebrew funeral lament, often in a “limping” 3 + 2 rhythm."],
    ["Septuagint", "septuagint(?:al)?|LXX", "The ancient Greek translation of the Hebrew scriptures, abbreviated LXX."],
    ["Strophe", "strophes?|strophic", "A group of lines forming a section of a poem; a stanza."],
    ["Targum", "targum(?:s|im)?", "An ancient Aramaic translation or paraphrase of the Hebrew scriptures."],
    ["Theophany", "theophan(?:y|ies|ic)", "A visible or dramatic appearance of God."],
    ["Tricolon", "tri-?col(?:on|a|ons)", "A poetic line made of three parallel parts."],
    ["Trisagion", "trisagion", "A threefold “Holy, holy, holy” acclamation."],
    ["Typology", "typolog(?:y|ical|ically)", "Reading an earlier person or event as a pattern foreshadowing a later one."]
  ];
  const RE = new RegExp("\\b(?:" + TERMS.map(t => "(" + t[1] + ")").join("|") + ")\\b", "gi");
  const SKIP = "button,a,input,select,textarea,script,style,svg,dialog,.gl-term,.gl-pop,.verse-popout-body,[dir=rtl]";
  const BLOCK = "li,p,td,h1,h2,h3,h4,div";

  document.head.insertAdjacentHTML("beforeend", `<style>
.gl-term{text-decoration:underline dotted;text-decoration-thickness:1px;text-underline-offset:3px;cursor:help}
.gl-pop,.gl-dlg{background:var(--surface,var(--bg,#fff));color:var(--text,var(--fg,inherit));border:1px solid var(--border,var(--line,#999));border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.25)}
.gl-pop{position:fixed;z-index:1000;max-width:min(300px,calc(100vw - 16px));padding:10px 12px;font:400 .9rem/1.45 system-ui,sans-serif;text-align:left;text-transform:none;letter-spacing:normal}
.gl-dlg{width:min(560px,calc(100vw - 24px));max-height:80vh;padding:0 16px 16px;overflow:auto}
.gl-dlg header{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:12px 0;background:inherit}
.gl-dlg dt{font-weight:700;margin-top:12px}.gl-dlg dd{margin:2px 0 0;line-height:1.45}
.gl-dlg button{font:inherit;color:inherit;background:none;border:1px solid currentColor;border-radius:8px;padding:6px 12px}
@media print{.gl-term{text-decoration:none}.gl-pop{display:none}}
</style>`);

  const used = new WeakMap();   // block element -> terms already marked in it
  function mark(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let n = root.nodeType === 3 ? root : walker.nextNode(); n; n = root === n ? null : walker.nextNode()) nodes.push(n);
    nodes.forEach(node => {
      const parent = node.parentElement;
      if (!parent || parent.closest(SKIP)) return;
      const text = node.nodeValue, block = parent.closest(BLOCK) || parent;
      const seen = used.get(block) || new Set();
      const frag = document.createDocumentFragment();
      let last = 0, m;
      RE.lastIndex = 0;
      while ((m = RE.exec(text))) {
        const i = m.slice(1).findIndex(Boolean);
        // a block that was re-rendered in place has lost its marks, so mark again
        if (seen.has(i) && block.querySelector(`.gl-term[data-gl="${i}"]`)) continue;
        seen.add(i);
        const s = document.createElement("span");
        s.className = "gl-term"; s.dataset.gl = i; s.textContent = m[0];
        s.tabIndex = 0; s.setAttribute("role", "button");
        frag.append(text.slice(last, m.index), s);
        last = m.index + m[0].length;
      }
      if (!last) return;
      used.set(block, seen);
      frag.append(text.slice(last));
      node.replaceWith(frag);
    });
  }

  let pop = null, anchor = null, pinned = false;
  function hide() { if (pop) pop.remove(); pop = anchor = null; pinned = false; }
  function show(el) {
    if (anchor === el) return;
    hide();
    const t = TERMS[el.dataset.gl];
    anchor = el;
    pop = document.createElement("div");
    pop.className = "gl-pop"; pop.setAttribute("role", "tooltip");
    const b = document.createElement("strong");
    b.textContent = t[0];
    pop.append(b, document.createElement("br"), t[2]);
    document.body.append(pop);
    const r = el.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + "px";
    pop.style.top = (r.bottom + h + 8 > innerHeight ? Math.max(8, r.top - h - 6) : r.bottom + 6) + "px";
  }
  const termOf = e => e.target.closest && e.target.closest(".gl-term");
  // capture phase: a tap on a term must not also open the row or card around it
  function activate(e) {
    const el = termOf(e);
    if (!el) { hide(); return; }
    e.preventDefault(); e.stopPropagation();
    if (anchor === el && pinned) hide(); else { show(el); pinned = true; }
  }
  window.addEventListener("click", activate, true);
  window.addEventListener("keydown", e => {
    if (e.key === "Escape" && pop) { e.preventDefault(); e.stopPropagation(); hide(); }
    else if ((e.key === "Enter" || e.key === " ") && termOf(e)) activate(e);
  }, true);
  document.addEventListener("pointerover", e => { const el = termOf(e); if (el && e.pointerType === "mouse" && !pinned) show(el); });
  document.addEventListener("pointerout", e => { if (e.pointerType === "mouse" && !pinned && termOf(e)) hide(); });
  window.addEventListener("scroll", hide, true);
  window.addEventListener("resize", hide);

  let dlg = null;
  window.openGlossary = function () {
    hide();
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "gl-dlg"; dlg.setAttribute("aria-label", "Glossary");
      const list = TERMS.slice().sort((a, b) => a[0].localeCompare(b[0])).map(t => `<dt>${t[0]}</dt><dd>${t[2]}</dd>`).join("");
      dlg.innerHTML = `<header><strong>Glossary</strong><form method="dialog"><button>Close</button></form></header><dl>${list}</dl>`;
      document.body.append(dlg);
    }
    dlg.showModal();
  };

  new MutationObserver(records => records.forEach(r => r.addedNodes.forEach(n => {
    if (n.isConnected && (n.nodeType === 1 || n.nodeType === 3)) mark(n);
  }))).observe(document.body, { childList: true, subtree: true });
  mark(document.body);
})();
