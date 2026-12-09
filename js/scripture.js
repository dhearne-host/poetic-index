/* scripture.js — external-link builders, reference parsing, and verse lookup
   in the local Bible text files. Book names come from books.js. */
function sefariaUrl(key) {
  if (!key || typeof key !== "string") return "https://www.sefaria.org/?lang=bi";

  const book = key.trim().replace(/\s+/g, " ");
  const m = book.match(/^(.+?)\s+(\d+)(?:-(\d+))?(?::(\d+)(?:-(\d+))?)?$/);

  if (!m) {
    let fallback = book
      .replace(/^1\s+/, "I_")
      .replace(/^2\s+/, "II_")
      .replace(/^3\s+/, "III_");
    if (fallback.startsWith("Psalm ")) fallback = "Psalms" + fallback.slice(5);
    fallback = fallback.replace(/\s+/g, "_").replace(/\s*:\s*/g, ".");
    return `https://www.sefaria.org/${encodeURIComponent(fallback)}?lang=bi`;
  }

  let rawBook = m[1].trim()
    .replace(/^1\s+/, "I_")
    .replace(/^2\s+/, "II_")
    .replace(/^3\s+/, "III_");

  if (rawBook === "Psalm") rawBook = "Psalms";
  const knownBook = lookupBook(m[1]);
  const bookSlug = knownBook ? sefariaBookSlug(knownBook) : rawBook.replace(/\s+/g, "_");

  const startCh = m[2];
  const endCh = m[3];
  const startVs = m[4];
  const endVs = m[5];

  let refPart = startCh;

  if (endCh && startVs) {
    refPart = `${startCh}-${endCh}`;
  } else if (endCh) {
    refPart = `${startCh}-${endCh}`;
  } else if (startVs) {
    refPart = endVs ? `${startCh}.${startVs}-${endVs}` : `${startCh}.${startVs}`;
  }

  return `https://www.sefaria.org/${encodeURIComponent(`${bookSlug}.${refPart}`)}?lang=bi`;
}

function gatewayUrl(key, version = "NRSVUE") {
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(key)}&version=${version}`;
}

/* "Book 12", "Book 12-13", "Book 12:3-5" -> { book, chapter } (first chapter) */
function parseBookAndChapter(key) {
  if (!key || typeof key !== "string") return null;
  const normalized = key.trim().replace(/\s+/g, " ");
  const m = normalized.match(/^([1-3]?\s?[A-Za-z\s]+?)\s+(\d+)(?:[-–]\d+)?(?::\d+(?:[-–]\d+)?)?$/);
  if (!m) return null;
  const book = lookupBook(m[1]);
  return book ? { book, chapter: m[2] } : null;
}

function septuagintUrl(key) {
  const p = parseBookAndChapter(key);
  return p && p.book.t === "ot" ? `https://biblehub.com/sep/${bibleHubSlug(p.book)}/${p.chapter}.htm` : null;
}

function bibleHubInterlinearUrl(key) {
  const p = parseBookAndChapter(key);
  const slug = p && bibleHubSlug(p.book);
  return slug ? `https://biblehub.com/interlinear/${slug}/${p.chapter}.htm` : null;
}

function resolveLinks(item) {
  if (Array.isArray(item.links) && item.links.length) return item.links;
  if (item.corpus === "bom") {
    return item.primaryUrl
      ? [{ label: item.primaryLabel || "Scripture", url: item.primaryUrl }]
      : [];
  }

  const defaultPrimaryUrl = item.corpus === "hb"
    ? sefariaUrl(item.key)
    : gatewayUrl(item.key, item.corpus === "dc" ? "NRSVUE" : "KJV");
  const defaultPrimaryLabel = item.corpus === "hb" ? "Sefaria" : "Gateway";

  const links = [{
    label: item.primaryLabel || defaultPrimaryLabel,
    url: item.primaryUrl || defaultPrimaryUrl
  }];

  const interlinear = item.interlinearUrl || bibleHubInterlinearUrl(item.key);
  if (interlinear) {
    links.push({ label: "Interlinear", url: interlinear });
  }

  if (item.corpus === "hb") {
    const lxx = item.lxxUrl || septuagintUrl(item.key);
    if (lxx) {
      links.push({ label: "LXX", url: lxx });
    }
  }

  return links;
}

/* =========================================================================
   REFERENCE PARSING & LOCAL BIBLE TEXT LOOKUP
   ========================================================================= */
/* Roman-numeral prefixes (I/II/III John) must be followed by a space or period,
   otherwise the leading "I" of "Isaiah" is mistaken for a numeral. */
function parseSingleScriptureRange(trimmed) {
  const m = trimmed.match(/^((?:[1-4]\s*\.?\s*|I{1,3}(?:\s*\.\s*|\s+)))?([A-Za-z][A-Za-z\s.'’—–&-]*?)\s+(\d+)(?::(\d+))?(?:\s*[-–—]\s*(?:(\d+):)?(\d+))?$/i);
  if (!m) return null;

  const prefix = m[1] ? m[1].replace(/\./g, "").trim().toUpperCase() + " " : "";
  const prefixNorm = prefix === "I " ? "1 " : prefix === "II " ? "2 " : prefix === "III " ? "3 " : prefix;
  const book = canonicalizeBookName(`${prefixNorm}${m[2]}`);
  if (!book) return null;

  const chapter = parseInt(m[3], 10);
  const verseStart = m[4] ? parseInt(m[4], 10) : null;
  const endChapter = m[5] ? parseInt(m[5], 10) : (verseStart ? chapter : (m[6] ? parseInt(m[6], 10) : chapter));
  const verseEnd = verseStart ? (m[6] ? parseInt(m[6], 10) : verseStart) : null;

  let normalizedLabel = `${book} ${chapter}`;
  if (verseStart) {
    if (endChapter !== chapter) {
      normalizedLabel = `${book} ${chapter}:${verseStart}-${endChapter}:${verseEnd}`;
    } else if (verseEnd && verseEnd !== verseStart) {
      normalizedLabel = `${book} ${chapter}:${verseStart}-${verseEnd}`;
    } else {
      normalizedLabel = `${book} ${chapter}:${verseStart}`;
    }
  } else if (endChapter && endChapter !== chapter) {
    normalizedLabel = `${book} ${chapter}-${endChapter}`;
  }

  return {
    book,
    chapter,
    endChapter,
    verseStart,
    verseEnd,
    normalizedLabel
  };
}

function formatTailRangeLabel(r, prevChapter) {
  const sameCh = r.chapter === prevChapter && r.endChapter === r.chapter;
  if (r.endChapter !== r.chapter) return `${r.chapter}:${r.verseStart}-${r.endChapter}:${r.verseEnd}`;
  const vs = r.verseEnd !== r.verseStart ? `${r.verseStart}-${r.verseEnd}` : `${r.verseStart}`;
  return sameCh ? vs : `${r.chapter}:${vs}`;
}

/* Accepts, in addition to simple ranges:
   - verse-part letters:     "Judges 5:31b"             -> whole verse 31
   - verse lists:            "Revelation 5:9-10, 12-13"  -> extraRanges
   - twin-chapter shorthand: "Psalm 42-43:1-5"           -> 42:1 through 43:5 */
function parseScriptureReference(refStr) {
  if (!refStr || typeof refStr !== "string") return null;
  let trimmed = refStr.trim().replace(/\s+/g, " ");
  // Verse-part letters ("Judges 5:31b") are accepted; the whole verse is read.
  trimmed = trimmed.replace(/(\d)[a-c](?=$|[\s,;\-–—])/gi, "$1");
  trimmed = trimmed.replace(/^(.*?\s)(\d+)\s*[-–—]\s*(\d+):(\d+)\s*[-–—]\s*(\d+)$/, (all, pre, c1, c2, v1, v2) =>
    parseInt(c2, 10) > parseInt(c1, 10) ? `${pre}${c1}:${v1}-${c2}:${v2}` : all);

  const segs = trimmed.split(/\s*,\s*/);
  const head = parseSingleScriptureRange(segs[0]);
  if (!head || segs.length === 1) return head;
  if (!head.verseStart) return null;

  const extraRanges = [];
  const labels = [];
  let prevChapter = head.endChapter || head.chapter;
  for (const seg of segs.slice(1)) {
    const m = seg.match(/^(?:(\d+):)?(\d+)(?:\s*[-–—]\s*(?:(\d+):)?(\d+))?$/);
    if (!m) return null;
    const chapter = m[1] ? parseInt(m[1], 10) : prevChapter;
    const verseStart = parseInt(m[2], 10);
    const endChapter = m[3] ? parseInt(m[3], 10) : chapter;
    const verseEnd = m[4] ? parseInt(m[4], 10) : verseStart;
    const r = { chapter, endChapter, verseStart, verseEnd };
    extraRanges.push(r);
    labels.push(formatTailRangeLabel(r, prevChapter));
    prevChapter = endChapter;
  }
  return Object.assign({}, head, {
    extraRanges,
    normalizedLabel: `${head.normalizedLabel}, ${labels.join(", ")}`
  });
}

/* Link to the same chapter/verses on churchofjesuschrist.org (BOOKS[].lds). */
function churchStudyUrl(parsed) {
  const b = parsed && BOOK_BY_NAME.get(parsed.book);
  if (!b || !b.lds) return null;
  let url = `https://www.churchofjesuschrist.org/study/scriptures/${b.lds}/${parsed.chapter}?lang=eng`;
  const sameChapter = !parsed.endChapter || parsed.endChapter === parsed.chapter;
  if (parsed.verseStart && sameChapter) {
    const end = parsed.verseEnd && parsed.verseEnd !== parsed.verseStart ? `-p${parsed.verseEnd}` : "";
    url += `&id=p${parsed.verseStart}${end}#p${parsed.verseStart}`;
  }
  return url;
}

function getBibleStore(ver) {
  window.BIBLE_VERSIONS = window.BIBLE_VERSIONS || {};
  const key = BIBLE_SOURCES[ver] ? ver : "kjv";
  if (!window.BIBLE_VERSIONS[key] || typeof window.BIBLE_VERSIONS[key] !== "object") {
    window.BIBLE_VERSIONS[key] = {};
  }
  return window.BIBLE_VERSIONS[key];
}

function lookupSingleVerse(store, book, chapter, verse) {
  const candidateBooks = storeBookCandidates(book);

  for (const b of candidateBooks) {
    const k1 = `${b} ${chapter}:${verse}`;
    if (typeof store[k1] === "string" && store[k1].trim()) return store[k1].trim();
    if (store[b] && typeof store[b] === "object") {
      const chObj = store[b][chapter] || store[b][String(chapter)];
      if (chObj && typeof chObj === "object") {
        const vTxt = chObj[verse] || chObj[String(verse)];
        if (typeof vTxt === "string" && vTxt.trim()) return vTxt.trim();
      }
    }
  }
  return null;
}

function lookupChapterVerses(store, book, chapter) {
  const results = [];
  const candidateBooks = storeBookCandidates(book);

  for (const b of candidateBooks) {
    if (store[b] && typeof store[b] === "object") {
      const chObj = store[b][chapter] || store[b][String(chapter)];
      if (chObj && typeof chObj === "object") {
        Object.keys(chObj)
          .map(Number)
          .filter(n => !Number.isNaN(n))
          .sort((a, b) => a - b)
          .forEach(vNum => {
            const txt = chObj[vNum];
            if (typeof txt === "string" && txt.trim()) {
              results.push({ verse: vNum, text: txt.trim() });
            }
          });
        if (results.length) return results;
      }
    }
    const prefix = `${b} ${chapter}:`;
    Object.keys(store).forEach(k => {
      if (k.startsWith(prefix) && typeof store[k] === "string" && store[k].trim()) {
        const vNum = parseInt(k.slice(prefix.length), 10);
        if (!Number.isNaN(vNum)) {
          results.push({ verse: vNum, text: store[k].trim() });
        }
      }
    });
    if (results.length) {
      results.sort((a, b) => a.verse - b.verse);
      return results;
    }
  }
  return results;
}

const MAX_VERSES_SHOWN = 150;

/* Which text source answers for this book + chapter?
   Most books come from the KJV/BSB the reader has selected. Books with a fixed
   source (BOOKS[].src) always use it, and a few single chapters live elsewhere.
   Returns { ver, book, chapter } as they are named INSIDE that source. */
const CHAPTER_SOURCE_OVERRIDES = [
  { book: "Psalms", chapter: 151, ver: "ocp", as: { book: "Psalm 151", chapter: 1 } }
];

function resolveTextSource(ver, book, chapter) {
  const o = CHAPTER_SOURCE_OVERRIDES.find(x => x.book === book && x.chapter === chapter);
  if (o) return { ver: o.ver, book: o.as.book, chapter: o.as.chapter };
  const b = BOOK_BY_NAME.get(book);
  if (b && b.src) return { ver: b.src, book, chapter };
  let v = BIBLE_SOURCES[ver] ? ver : "kjv";
  // a source limited to one testament (e.g. JPS = Hebrew Bible) gives way to the KJV elsewhere
  if (sourceUnavailableReason(BIBLE_SOURCES[v], b)) v = "kjv";
  return { ver: v, book, chapter };
}

/* Every text source a parsed reference will read from (so they can be loaded). */
function textSourcesFor(parsed, ver) {
  const found = new Set();
  [parsed].concat(parsed.extraRanges || []).forEach(r => {
    const end = Math.min(Math.max(r.endChapter || r.chapter, r.chapter), r.chapter + 200);
    for (let ch = r.chapter; ch <= end; ch++) found.add(resolveTextSource(ver, parsed.book, ch).ver);
  });
  return [...found];
}

/* Notes attached to a chapter in a source (e.g. "this chapter is from the Greek fragments"). */
function chapterNoteFor(srcVer, book, chapter) {
  const notes = window.BIBLE_SOURCE_NOTES && window.BIBLE_SOURCE_NOTES[srcVer];
  return (notes && notes[`${book} ${chapter}`]) || null;
}

/* Collects verses for one range, walking every chapter it spans. Each verse
   remembers which source it came from. Verse 0 is a title/superscription. */
function collectRangeVerses(ver, book, r) {
  const startCh = r.chapter;
  const endCh = Math.max(r.endChapter || r.chapter, startCh);
  const out = [];
  const shownUnits = new Set();                      // LXX verses already shown in this range (for mapped sources)
  for (let ch = startCh; ch <= endCh; ch++) {
    const src = resolveTextSource(ver, book, ch);
    const store = getBibleStore(src.ver);
    if (BIBLE_SOURCES[src.ver].mapped) {                       // the LXX: read through the Hebrew -> LXX verse map
      collectMappedVerses(src, book, ch, startCh, endCh, r, shownUnits).forEach(v => out.push(v));
      continue;
    }
    const lo = (ch === startCh && r.verseStart) ? r.verseStart : 0;
    let got = [];
    if (r.verseStart && ch === endCh) {
      const hi = Math.max(lo, r.verseEnd || r.verseStart);
      for (let v = lo; v <= hi; v++) {
        const txt = lookupSingleVerse(store, src.book, src.chapter, v);
        if (txt) got.push({ verse: v, text: txt });
      }
    } else {
      got = lookupChapterVerses(store, src.book, src.chapter).filter(v => v.verse >= lo);
    }
    got.forEach(v => out.push({ chapter: ch, verse: v.verse, text: v.text, src: src.ver, srcBook: src.book, srcChapter: src.chapter }));
  }
  return out;
}

function resolveVersePassages(refStr, ver) {
  const parsed = parseScriptureReference(refStr);
  if (!parsed) {
    return { parsed: null, verses: [], error: `Could not parse scripture reference "${refStr}".`,
             truncated: null, multiChapter: false, sources: [], notes: [], missingChapters: [] };
  }

  let verses = [];
  [parsed].concat(parsed.extraRanges || []).forEach(r => {
    const part = collectRangeVerses(ver, parsed.book, r);
    const last = verses[verses.length - 1];
    if (last && part.length && !(last.chapter === part[0].chapter && part[0].verse === last.verse + 1)) {
      part[0].gap = true;
    }
    verses = verses.concat(part);
  });

  let truncated = null;
  if (verses.length > MAX_VERSES_SHOWN) {
    truncated = { shown: MAX_VERSES_SHOWN, total: verses.length };
    verses = verses.slice(0, MAX_VERSES_SHOWN);
  }
  const multiChapter = new Set(verses.map(v => v.chapter)).size > 1;
  const sources = [...new Set(verses.map(v => v.src))];

  /* Chapters inside the requested span that the source has no text for
     (e.g. "1 Enoch 91-105" when only chapters 97+ exist). Only reported when
     some text was found, so a plain "not found" keeps its own message. */
  const have = new Set(verses.map(v => v.chapter));
  const missingChapters = [];
  if (verses.length && !truncated) {
    [parsed].concat(parsed.extraRanges || []).forEach(r => {
      const end = Math.max(r.endChapter || r.chapter, r.chapter);
      if (end === r.chapter) return;                       // a single chapter is covered by the normal messages
      for (let ch = r.chapter; ch <= end; ch++) if (!have.has(ch) && !missingChapters.includes(ch)) missingChapters.push(ch);
    });
  }
  const notes = [];
  const seen = new Set();
  verses.forEach(v => {
    const k = v.src + "|" + v.srcBook + "|" + v.srcChapter;
    if (seen.has(k)) return;
    seen.add(k);
    const n = chapterNoteFor(v.src, v.srcBook, v.srcChapter);
    if (n && !notes.includes(n)) notes.push(n);
  });
  return { parsed, verses, error: null, truncated, multiChapter, sources, notes, missingChapters };
}


/* ---- Mapped sources (the LXX) ----
   The LXX is stored in its own numbering. window.LXX_MAP[book] says how each Hebrew (KJV/JPS) verse corresponds:
     counts  verses in each Hebrew chapter      map    "c:v" -> LXX verse(s) when they differ from "same number"
     extra   "c:v" -> LXX-only verses shown after that Hebrew verse
     bridge  LXX verse that spans several numbers   note  why a missing range is missing (a manuscript note)
   A Hebrew verse mapped to [] has no counterpart (greyed); one that shares its LXX verse with the verse above is
   marked "included above"; one the LXX numbers differently shows the LXX number beside its text. */
function lxxUnitLabel(M, units) {
  const parts = [];                                   // [{ch, from, to}] — runs of consecutive verses in one chapter
  units.forEach(u => {
    const [c, v] = u.split(":").map(Number);
    const end = (M.bridge && M.bridge[u]) || v;
    const last = parts[parts.length - 1];
    if (last && last.ch === c && v === last.to + 1) last.to = end;
    else parts.push({ ch: c, from: v, to: end });
  });
  return parts.map(p => p.to > p.from ? `${p.ch}:${p.from}\u2013${p.to}` : `${p.ch}:${p.from}`).join(", ");
}

function collectMappedVerses(src, book, ch, startCh, endCh, r, shown) {
  const M = window.LXX_MAP && window.LXX_MAP[book];
  const store = getBibleStore(src.ver);
  if (!M || !M.counts[ch - 1]) return [];
  const count = M.counts[ch - 1];
  const lo = (ch === startCh && r.verseStart) ? r.verseStart : 0;
  const hi = (ch === endCh && r.verseStart) ? Math.max(lo, r.verseEnd || r.verseStart) : count;
  const text = u => store[`${book} ${u}`];
  const rows = [];
  const base = { chapter: ch, src: src.ver, srcBook: book, srcChapter: ch };
  if (lo === 0) {                                                 // title / superscription (Psalms)
    const t = M.map && M.map[`${ch}:0`];
    if (t && t.length && text(t[0])) rows.push({ ...base, verse: 0, text: text(t[0]) });
  }
  for (let v = Math.max(lo, 1); v <= Math.min(hi, count); v++) {
    const key = `${ch}:${v}`;
    const units = (M.map && M.map[key]) || [key];
    if (!units.length) {
      let note = null;
      for (const range in (M.note || {})) {
        const m = range.match(/^(\d+):(\d+)-(\d+)$/);
        if (m && Number(m[1]) === ch && v >= Number(m[2]) && v <= Number(m[3])) note = M.note[range];
      }
      rows.push({ ...base, verse: v, text: null, missing: true, note });
      continue;
    }
    const label = lxxUnitLabel(M, units);
    const sameNumber = units.length === 1 && units[0] === key && !(M.bridge && M.bridge[key]);
    if (units.every(u => shown.has(u))) {
      rows.push({ ...base, verse: v, text: null, included: true, lxxRef: label });
    } else {
      const body = units.map(text).filter(Boolean).join(" ");
      units.forEach(u => shown.add(u));
      if (body) rows.push({ ...base, verse: v, text: body, lxxRef: sameNumber ? null : label });
      else rows.push({ ...base, verse: v, text: null, missing: true });
    }
    ((M.extra && M.extra[key]) || []).forEach(u => {
      if (text(u)) rows.push({ ...base, verse: v, text: text(u), extra: true, lxxRef: lxxUnitLabel(M, [u]) });
    });
  }
  return rows;
}
