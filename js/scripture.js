/* scripture.js — external-link builders, reference parsing, and verse lookup
   in the local Bible text files. Book names come from books.js. */
function gatewayUrl(key, version = "NRSVUE") {
  return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(key)}&version=${version}`;
}

/* First book + chapter of any reference the verse reader accepts, so
   "Isaiah 52:13-53:12" gives Isaiah 52 and "Revelation 4:8, 11" gives Revelation 4. */
function parseBookAndChapter(key) {
  const p = parseScriptureReference(key);
  const book = p && lookupBook(p.book);
  return book ? { book, chapter: p.chapter } : null;
}

function bibleHubInterlinearUrl(key) {
  const p = parseBookAndChapter(key);
  const slug = p && bibleHubSlug(p.book);
  return slug ? `https://biblehub.com/interlinear/${slug}/${p.chapter}.htm` : null;
}

function resolveLinks(item) {
  /* A passage with a Read Verse button is read in the app: its only outside link is a data-supplied interlinear URL. */
  if (parseScriptureReference(item.key)) {
    if (item.interlinearUrl) return [{ label: "Interlinear", url: item.interlinearUrl }];
    /* The Old and New Testaments have the interlinear inside the verse reader (Interlinear button there): no link here. */
    const bc = parseBookAndChapter(item.key);
    if (bc && (bc.book.t === "ot" || bc.book.t === "nt")) return [];
    const url = bibleHubInterlinearUrl(item.key);
    return url ? [{ label: "Interlinear", url }] : [];
  }

  if (Array.isArray(item.links) && item.links.length) return item.links;
  if (item.corpus === "bom") {
    return item.primaryUrl
      ? [{ label: item.primaryLabel || "Scripture", url: item.primaryUrl }]
      : [];
  }

  // Hebrew Bible passages have no default outside link: JPS and the LXX are read in the app.
  const links = [];
  const primaryUrl = item.primaryUrl ||
    (item.corpus === "hb" ? null : gatewayUrl(item.key, item.corpus === "dc" ? "NRSVUE" : "KJV"));
  if (primaryUrl) {
    links.push({ label: item.primaryLabel || (item.corpus === "hb" ? "Source" : "Gateway"), url: primaryUrl });
  }

  const interlinear = item.interlinearUrl || bibleHubInterlinearUrl(item.key);
  if (interlinear) {
    links.push({ label: "Interlinear", url: interlinear });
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

  // "94:6-11 & 103:1-8": an ampersand before chapter:verse starts another range of the same book.
  trimmed = trimmed.replace(/\s*&\s*(?=\d+:\d+)/g, ", ");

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
  // the interlinear only covers the verses of the index entries: a book without any is read as BSB
  if (v === "int" && !interlinearHasBook(book)) v = "bsb";
  return { ver: v, book, chapter };
}

/* Does the interlinear have a file for this book? (Without the per-book manifest the whole file is loaded and
   verses it lacks fall back to the BSB one by one.) */
function interlinearHasBook(book) {
  const F = window.BIBLE_BOOK_FILES && window.BIBLE_BOOK_FILES.int;
  return F ? storeBookCandidates(book).some(n => F[n]) : true;
}

/* Every text source a parsed reference will read from (so they can be loaded). */
function textSourcesFor(parsed, ver) {
  const found = new Set();
  [parsed].concat(parsed.extraRanges || []).forEach(r => {
    const end = Math.min(Math.max(r.endChapter || r.chapter, r.chapter), r.chapter + 200);
    for (let ch = r.chapter; ch <= end; ch++) found.add(resolveTextSource(ver, parsed.book, ch).ver);
  });
  if (found.has("int")) found.add("bsb");              // verses without an interlinear are shown as BSB text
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
    const gather = st => {
      const found = [];
      if (r.verseStart && ch === endCh) {
        const hi = Math.max(lo, r.verseEnd || r.verseStart);
        for (let v = lo; v <= hi; v++) {
          const txt = lookupSingleVerse(st, src.book, src.chapter, v);
          if (txt) found.push({ verse: v, text: txt });
        }
      } else {
        lookupChapterVerses(st, src.book, src.chapter).filter(v => v.verse >= lo).forEach(v => found.push(v));
      }
      return found;
    };
    let got = gather(store).map(v => ({ ...v, src: src.ver }));
    if (src.ver === "int") {                                   // verses the interlinear lacks are read from the BSB
      const have = new Map(got.map(v => [v.verse, v]));
      got = gather(getBibleStore("bsb")).map(v => have.get(v.verse) || { ...v, src: "bsb", fromInt: true });
    }
    got.forEach(v => out.push({ chapter: ch, verse: v.verse, text: v.text, src: v.src, srcBook: src.book, srcChapter: src.chapter, fromInt: v.fromInt }));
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
  if (verses.some(v => v.fromInt)) {
    notes.push(verses.some(v => v.src === "int")
      ? "Verses outside the index entries (and the verse either side of them) have no interlinear and are shown as BSB text."
      : "These verses have no interlinear (it covers the verses of the index entries and one verse either side), so the BSB text is shown.");
  }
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

/* ---- Listen (online): Abraham Shmuelof's Hebrew recordings, one MP3 per chapter, on Mechon Mamre.
   Nothing is hosted or cached by the app. File name = t + book code + chapter code. ---- */
const AUDIO_BASE = "https://www.mechon-mamre.org/mp3/";
const AUDIO_BOOKS = {
  "Genesis":"01","Exodus":"02","Leviticus":"03","Numbers":"04","Deuteronomy":"05","Joshua":"06","Judges":"07",
  "1 Samuel":"08a","2 Samuel":"08b","1 Kings":"09a","2 Kings":"09b","Isaiah":"10","Jeremiah":"11","Ezekiel":"12",
  "Hosea":"13","Joel":"14","Amos":"15","Obadiah":"16","Jonah":"17","Micah":"18","Nahum":"19","Habakkuk":"20",
  "Zephaniah":"21","Haggai":"22","Zechariah":"23","Malachi":"24","1 Chronicles":"25a","2 Chronicles":"25b",
  "Psalms":"26","Job":"27","Proverbs":"28","Ruth":"29","Song of Solomon":"30","Ecclesiastes":"31",
  "Lamentations":"32","Esther":"33","Daniel":"34","Ezra":"35a","Nehemiah":"35b"
};
/* Where an English-numbered verse sits in a different Hebrew chapter: [book, chapter, from, to, Hebrew chapter]. */
const AUDIO_CHAPTER_SHIFTS = [
  ["Genesis",31,55,55,32],["Exodus",8,1,4,7],["Exodus",22,1,1,21],["Leviticus",6,1,7,5],["Numbers",16,36,50,17],
  ["Numbers",29,40,40,30],["Deuteronomy",12,32,32,13],["Deuteronomy",22,30,30,23],["Deuteronomy",29,1,1,28],
  ["1 Samuel",23,29,29,24],["2 Samuel",18,33,33,19],["1 Kings",4,21,34,5],["2 Kings",11,21,21,12],
  ["1 Chronicles",6,1,15,5],["2 Chronicles",2,1,1,1],["2 Chronicles",14,1,1,13],["Nehemiah",4,1,6,3],
  ["Nehemiah",9,38,38,10],["Job",41,1,8,40],["Ecclesiastes",5,1,1,4],["Song of Solomon",6,13,13,7],
  ["Isaiah",9,1,1,8],["Isaiah",64,1,1,63],["Jeremiah",9,1,1,8],["Ezekiel",20,45,49,21],["Daniel",4,1,3,3],
  ["Daniel",5,31,31,6],["Hosea",1,10,11,2],["Hosea",11,12,12,12],["Hosea",13,16,16,14],["Joel",2,28,32,3],
  ["Joel",3,1,21,4],["Jonah",1,17,17,2],["Micah",5,1,1,4],["Nahum",1,15,15,2],["Zechariah",1,18,21,2],
  ["Malachi",4,1,6,3]
];
function audioUrl(book, chapter) {
  const code = AUDIO_BOOKS[book];
  if (!code || chapter < 1 || (book === "Psalms" && chapter > 150)) return null;
  // Psalms 100-150 are written a0 … f0
  const ch = chapter < 100 ? String(chapter).padStart(2, "0") : "abcdef"[Math.floor(chapter / 10) - 10] + (chapter % 10);
  return `${AUDIO_BASE}t${code}${ch}.mp3`;
}
/* ---- Listen (online), Greek New Testament: Theo Karvounakis's reading of the Textus Receptus (Scrivener 1894) in
   modern Greek pronunciation, one MP3 per chapter. The files are preserved in a public GitHub repository; nothing is
   hosted or cached by the app. File name = 3-letter book code + "-" + chapter + ".mp3" (see mp3chapters.csv there).
   To change the host (for example to a CDN mirror of the same repository) edit GREEK_AUDIO_BASE only. ---- */
const GREEK_AUDIO_BASE = "https://raw.githubusercontent.com/ManolisMariakakis/Narration-of-the-Greek-New-Testament-TR-Scrivener-1894/main/mp3/";
const GREEK_AUDIO_BOOKS = {   // book: [file code, number of chapters]
  "Matthew":["mat",28],"Mark":["mrk",16],"Luke":["luk",24],"John":["jhn",21],"Acts":["act",28],"Romans":["rom",16],
  "1 Corinthians":["1co",16],"2 Corinthians":["2co",13],"Galatians":["gal",6],"Ephesians":["eph",6],"Philippians":["php",4],
  "Colossians":["col",4],"1 Thessalonians":["1th",5],"2 Thessalonians":["2th",3],"1 Timothy":["1ti",6],"2 Timothy":["2ti",4],
  "Titus":["tit",3],"Philemon":["phm",1],"Hebrews":["heb",13],"James":["jas",5],"1 Peter":["1pe",5],"2 Peter":["2pe",3],
  "1 John":["1jn",5],"2 John":["2jn",1],"3 John":["3jn",1],"Jude":["jud",1],"Revelation":["rev",22]
};
const GREEK_AUDIO_NOTE = "Greek: Textus Receptus (Scrivener 1894), modern Greek pronunciation, read by Theo Karvounakis. The Greek shown in Read Verse comes from the Berean tables, so a few words may differ.";
function greekAudioUrl(book, chapter) {
  const b = GREEK_AUDIO_BOOKS[book];
  if (!b || !(chapter >= 1 && chapter <= b[1])) return null;
  return `${GREEK_AUDIO_BASE}${b[0]}-${chapter}.mp3`;
}
/* The chapters a reference touches (all its ranges), for chapter-only Greek links. */
function referenceChapters(p) {
  const set = new Set();
  [p].concat(p.extraRanges || []).forEach(r => {
    const last = r.endChapter || r.chapter;
    for (let c = r.chapter; c <= last && c - r.chapter < 50; c++) set.add(c);
  });
  return [...set].sort((a, b) => a - b);
}
/* "Hebrew", "Greek" or null: which recording a passage can be heard in. */
function listenLang(key) {
  const p = parseScriptureReference(key);
  if (!p) return null;
  if (GREEK_AUDIO_BOOKS[p.book]) return "Greek";
  return audioUrl(p.book, p.chapter) ? "Hebrew" : null;
}
function listenInfo(key) {
  const p = parseScriptureReference(key);
  if (!p) return null;
  const shift = AUDIO_CHAPTER_SHIFTS.find(s => s[0] === p.book && s[1] === p.chapter && p.verseStart >= s[2] && p.verseStart <= s[3]);
  const chapter = shift ? shift[4] : p.chapter;
  const url = audioUrl(p.book, chapter);
  return url ? { url, book: p.book, chapter } : null;
}
/* Timed verse ranges (js/audio-times.js) that overlap any range of the reference. */
function timedSegments(key, table = AUDIO_TIMES) {
  const p = parseScriptureReference(key);
  if (!p) return [];
  const ranges = [p].concat(p.extraRanges || []);
  return table.filter(([book, ch, from, to]) => book === p.book && ranges.some(r => {
    const last = r.endChapter || r.chapter;
    if (ch < r.chapter || ch > last) return false;
    const lo = ch === r.chapter && r.verseStart ? r.verseStart : 1;
    const hi = ch === last && r.verseStart ? r.verseEnd : Infinity;
    return from <= hi && to >= lo;
  })).sort((x, y) => x[1] - y[1] || x[2] - y[2]);
}
function listenHtml(key) {
  const gp = parseScriptureReference(key);
  if (gp && GREEK_AUDIO_BOOKS[gp.book]) {
    const glink = (url, text, title) => `<a class="listen-link" href="${url}" target="_blank" rel="noopener noreferrer" title="${title}">${text}</a>`;
    const segs = timedSegments(key, typeof GREEK_AUDIO_TIMES !== "undefined" ? GREEK_AUDIO_TIMES : []).map(([book, ch, from, to, start, end]) => {
      const url = greekAudioUrl(book, ch);
      if (!url) return "";
      const ref = `${ch}:${from}${to !== from ? "–" + to : ""}`;
      return glink(`${url}#t=${start},${end}`, `Listen: ${ref}`, `Greek, ${book} ${ref} only (estimated timing, not yet checked by ear)`);
    }).join("");
    const whole = referenceChapters(gp).map(ch => {
      const url = greekAudioUrl(gp.book, ch);
      return url ? glink(url, segs ? `Whole chapter ${ch}` : `Listen: chapter ${ch}`, `Greek, ${gp.book} ${ch} (whole chapter; Textus Receptus, modern Greek pronunciation, read by Theo Karvounakis)`) : "";
    }).join("");
    const note = GREEK_AUDIO_NOTE + (segs ? " Verse-range start and end points are estimated from pauses and have not been checked by ear; use the whole-chapter link if one is off." : "");
    return segs || whole ? `<div class="listen-box">${segs}${whole}<div class="listen-note">${note}</div></div>` : "";
  }
  const a = listenInfo(key);
  if (!a) return "";
  const link = (url, text, title) => `<a class="listen-link" href="${url}" target="_blank" rel="noopener noreferrer" title="${title}">${text}</a>`;
  let h = timedSegments(key).map(([book, ch, from, to, start, end]) => {
    const shift = AUDIO_CHAPTER_SHIFTS.find(s => s[0] === book && s[1] === ch && from >= s[2] && from <= s[3]);
    const ref = `${ch}:${from}${to !== from ? "–" + to : ""}`;
    return link(`${audioUrl(book, shift ? shift[4] : ch)}#t=${start},${end}`, `Listen: ${ref}`, `Hebrew, ${book} ${ref} only (English numbering)`);
  }).join("");
  h += link(a.url, "Whole chapter", `Hebrew, whole chapter: ${a.book} ${a.chapter} (read by Abraham Shmuelof, Mechon Mamre)`);
  /* Trial of a time range: only Psalm 3, using one published timing. */
  if (a.book === "Psalms" && a.chapter === 3) h += link(a.url + "#t=14,21", "Test: verse 2 only", "Psalm 3:2 (Hebrew 3:3), seconds 14-21");
  return `<div class="listen-box">${h}</div>`;
}
function markOnlineState() {
  const off = navigator.onLine === false;
  document.documentElement.classList.toggle("is-offline", off);
}
window.addEventListener("online", markOnlineState);
window.addEventListener("offline", markOnlineState);
markOnlineState();
