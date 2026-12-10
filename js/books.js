/* books.js — the single source of truth for book names.
   Everything else (alias lookup, BibleHub slugs, Bible-text
   book names, verse auto-linking) is derived from this one table.

   Fields
     n      canonical display name (also what passage keys use)
     t      "ot" | "nt" | "dc" (Deuterocanon/Apocrypha)
     a      extra lowercase aliases accepted when PARSING a reference
     l      extra abbreviations that are safe to AUTO-LINK in running prose
            (kept short on purpose: e.g. "Is" would match ordinary English)
     hub    BibleHub slug when it differs from the lowercase name with "_"
     store  book name(s) used inside bible-kjv.js / bible-bsb.js if different
     lds    path on churchofjesuschrist.org (e.g. "bofm/1-ne") for the "ChurchofJesusChrist.org" link
     src    id of a fixed text source (see BIBLE_SOURCES in bible-popout.js) for
            books whose text is not in the KJV/BSB, e.g. "ocp" or "bom"; only
            t:"ot" and t:"nt" books have BibleHub pages (t:"pse" = pseudepigrapha,
            t:"lds" = Book of Mormon / Pearl of Great Price / D&C) */
const BOOKS = [
  {n:"Genesis", t:"ot", a:["gen"], l:["Gen"]},
  {n:"Exodus", t:"ot", a:["ex","exod"], l:["Exod","Ex"]},
  {n:"Leviticus", t:"ot", a:["lev"], l:["Lev"]},
  {n:"Numbers", t:"ot", a:["num","numb"], l:["Numb","Num"]},
  {n:"Deuteronomy", t:"ot", a:["deut","dt"], l:["Deut","Dt"]},
  {n:"Joshua", t:"ot", a:["josh","jos"], l:["Josh"]},
  {n:"Judges", t:"ot", a:["judg","jdg"], l:["Judg"]},
  {n:"Ruth", t:"ot", a:["ru"]},
  {n:"1 Samuel", t:"ot", a:["1 sam","i samuel","1sm"], l:["1 Sam"]},
  {n:"2 Samuel", t:"ot", a:["2 sam","ii samuel","2sm"], l:["2 Sam"]},
  {n:"1 Kings", t:"ot", a:["1 kgs","i kings","1ki"], l:["1 Kgs"]},
  {n:"2 Kings", t:"ot", a:["2 kgs","ii kings","2ki"], l:["2 Kgs"]},
  {n:"1 Chronicles", t:"ot", a:["1 chr","1 chron","1ch"], l:["1 Chron"]},
  {n:"2 Chronicles", t:"ot", a:["2 chr","2 chron","2ch"], l:["2 Chron"]},
  {n:"Ezra", t:"ot", a:["ezr"]},
  {n:"Nehemiah", t:"ot", a:["neh"], l:["Neh"]},
  {n:"Esther", t:"ot", a:["esth"], l:["Esth"]},
  {n:"Job", t:"ot"},
  {n:"Psalms", t:"ot", a:["ps","psa","psalm"], l:["Psalm","Ps","Psa"], store:["Psalm"]},
  {n:"Proverbs", t:"ot", a:["prov","pro"], l:["Prov"]},
  {n:"Ecclesiastes", t:"ot", a:["eccl","ecc","qoh"], l:["Eccl"]},
  {n:"Song of Solomon", t:"ot", a:["song","sos","song of songs","canticles"], l:["Song of Songs","Song"], hub:"songs", store:["Song of Songs"]},
  {n:"Isaiah", t:"ot", a:["isa","is"], l:["Isa"]},
  {n:"Jeremiah", t:"ot", a:["jer"], l:["Jer"]},
  {n:"Lamentations", t:"ot", a:["lam"], l:["Lam"]},
  {n:"Ezekiel", t:"ot", a:["ezek","eze"], l:["Ezek"]},
  {n:"Daniel", t:"ot", a:["dan","dn"], l:["Dan"]},
  {n:"Hosea", t:"ot", a:["hos"], l:["Hos"]},
  {n:"Joel", t:"ot", a:["jl"]},
  {n:"Amos", t:"ot", a:["am"]},
  {n:"Obadiah", t:"ot", a:["obad","ob"], l:["Obad"]},
  {n:"Jonah", t:"ot", a:["jon"]},
  {n:"Micah", t:"ot", a:["mic","mi"], l:["Mic"]},
  {n:"Nahum", t:"ot", a:["nah"], l:["Nah"]},
  {n:"Habakkuk", t:"ot", a:["hab"], l:["Hab"]},
  {n:"Zephaniah", t:"ot", a:["zeph","zep"], l:["Zeph"]},
  {n:"Haggai", t:"ot", a:["hag"], l:["Hag"]},
  {n:"Zechariah", t:"ot", a:["zech","zec"], l:["Zech"]},
  {n:"Malachi", t:"ot", a:["mal"], l:["Mal"]},
  {n:"Matthew", t:"nt", a:["matt","mt"], l:["Matt","Mt"]},
  {n:"Mark", t:"nt", a:["mk","mrk"], l:["Mk"]},
  {n:"Luke", t:"nt", a:["lk"], l:["Lk"]},
  {n:"John", t:"nt", a:["jn"], l:["Jn"]},
  {n:"Acts", t:"nt", a:["ac"]},
  {n:"Romans", t:"nt", a:["rom","ro"], l:["Rom"]},
  {n:"1 Corinthians", t:"nt", a:["1 cor","i corinthians","1co"], l:["1 Cor"]},
  {n:"2 Corinthians", t:"nt", a:["2 cor","ii corinthians","2co"], l:["2 Cor"]},
  {n:"Galatians", t:"nt", a:["gal"], l:["Gal"]},
  {n:"Ephesians", t:"nt", a:["eph"], l:["Eph"]},
  {n:"Philippians", t:"nt", a:["phil","php"], l:["Phil"]},
  {n:"Colossians", t:"nt", a:["col"], l:["Col"]},
  {n:"1 Thessalonians", t:"nt", a:["1 thess","1th"], l:["1 Thess"]},
  {n:"2 Thessalonians", t:"nt", a:["2 thess","2th"], l:["2 Thess"]},
  {n:"1 Timothy", t:"nt", a:["1 tim","1ti"], l:["1 Tim"]},
  {n:"2 Timothy", t:"nt", a:["2 tim","2ti"], l:["2 Tim"]},
  {n:"Titus", t:"nt", a:["tit"]},
  {n:"Philemon", t:"nt", a:["philem","phm"], l:["Philem"]},
  {n:"Hebrews", t:"nt", a:["heb"], l:["Heb"]},
  {n:"James", t:"nt", a:["jas"], l:["Jas"]},
  {n:"1 Peter", t:"nt", a:["1 pet","1pe"], l:["1 Pet"]},
  {n:"2 Peter", t:"nt", a:["2 pet","2pe"], l:["2 Pet"]},
  {n:"1 John", t:"nt", a:["1 jn","1jo"]},
  {n:"2 John", t:"nt", a:["2 jn","2jo"]},
  {n:"3 John", t:"nt", a:["3 jn","3jo"]},
  {n:"Jude", t:"nt"},
  {n:"Revelation", t:"nt", a:["rev"], l:["Rev"]},
  {n:"Wisdom of Solomon", t:"dc", a:["wisdom","wis"], l:["Wisdom"], store:["Wisdom"]},
  {n:"Sirach", t:"dc", a:["sir","ecclesiasticus","wisdom of sirach","ben sira"]},
  {n:"Tobit", t:"dc", a:["tob"]},
  {n:"Judith", t:"dc", a:["jdt"]},
  {n:"Baruch", t:"dc", a:["bar"]},
  {n:"1 Maccabees", t:"dc", a:["1 macc","1 mac"], l:["1 Macc"]},
  {n:"2 Maccabees", t:"dc", a:["2 macc","2 mac"], l:["2 Macc"]},
  {n:"1 Esdras", t:"dc"},
  {n:"2 Esdras", t:"dc"},
  {n:"Prayer of Manasseh", t:"dc", a:["prayer of manasses"], store:["Manasseh"]},
  {n:"Susanna", t:"dc"},
  {n:"Bel and the Dragon", t:"dc", store:["Bel"]},
  {n:"Prayer of Azariah", t:"dc", a:["song of the three"], store:["Azariah"]}
,
  /* Pseudepigrapha with their own text files */
  { n: "1 Enoch", t: "pse", a: ["1 en", "enoch", "ethiopic enoch"], src: "enoch" },
  { n: "2 Baruch", t: "pse", a: ["2 bar", "syriac baruch", "apocalypse of baruch", "syriac apocalypse of baruch"], src: "ocp" },
  { n: "4 Baruch", t: "pse", a: ["4 bar", "paraleipomena of jeremiah", "paraleipomena jeremiou", "paraleipomena ieremiou", "rest of the words of baruch", "the rest of the words of baruch"], src: "ocp" },
  { n: "3 Maccabees", t: "pse", a: ["3 macc", "3 mac"], l: ["3 Macc"], src: "web" },
  { n: "Jubilees", t: "pse", a: ["jub", "book of jubilees"], l: ["Jub"], src: "jub" },
  { n: "Sibylline Oracles", t: "pse", a: ["sibylline oracle", "sib or", "sib", "sibyllines"], l: ["Sib Or"], src: "sib" },
  { n: "Odes of Solomon", t: "pse", a: ["ode", "odes", "ode of solomon", "odes sol"], src: "odes" },
  { n: "Acts of John", t: "pse", a: ["acta joannis", "acts joh"], src: "acts" },
  { n: "Psalms of Solomon", t: "pse", a: ["psalm of solomon", "pss sol", "ps sol", "pss solomon"], l: ["Pss Sol", "Ps Sol"], src: "ocp" },

  /* Book of Mormon, Pearl of Great Price, Doctrine and Covenants (bible-bom/pgp/dc.js) */
  { n: "1 Nephi", t: "lds", a: ["1 ne"], l: ["1 Ne"], lds: "bofm/1-ne", src: "bom" },
  { n: "2 Nephi", t: "lds", a: ["2 ne"], l: ["2 Ne"], lds: "bofm/2-ne", src: "bom" },
  { n: "Jacob", t: "lds", lds: "bofm/jacob", src: "bom" },
  { n: "Enos", t: "lds", lds: "bofm/enos", src: "bom" },
  { n: "Jarom", t: "lds", lds: "bofm/jarom", src: "bom" },
  { n: "Omni", t: "lds", lds: "bofm/omni", src: "bom" },
  { n: "Words of Mormon", t: "lds", a: ["w of m","wom"], l: ["W of M"], lds: "bofm/w-of-m", src: "bom" },
  { n: "Mosiah", t: "lds", lds: "bofm/mosiah", src: "bom" },
  { n: "Alma", t: "lds", lds: "bofm/alma", src: "bom" },
  { n: "Helaman", t: "lds", a: ["hel"], l: ["Hel"], lds: "bofm/hel", src: "bom" },
  { n: "3 Nephi", t: "lds", a: ["3 ne"], l: ["3 Ne"], lds: "bofm/3-ne", src: "bom" },
  { n: "4 Nephi", t: "lds", a: ["4 ne"], l: ["4 Ne"], lds: "bofm/4-ne", src: "bom" },
  { n: "Mormon", t: "lds", a: ["morm"], l: ["Morm"], lds: "bofm/morm", src: "bom" },
  { n: "Ether", t: "lds", lds: "bofm/ether", src: "bom" },
  { n: "Moroni", t: "lds", a: ["moro"], l: ["Moro"], lds: "bofm/moro", src: "bom" },
  { n: "Moses", t: "lds", lds: "pgp/moses", src: "pgp" },
  { n: "Abraham", t: "lds", a: ["abr"], l: ["Abr"], lds: "pgp/abr", src: "pgp" },
  { n: "Joseph Smith—Matthew", t: "lds", a: ["joseph smith-matthew","joseph smith matthew","js-m","js—m","js m","jsm"], l: ["Joseph Smith-Matthew","JS-M"], lds: "pgp/js-m", src: "pgp" },
  { n: "Joseph Smith—History", t: "lds", a: ["joseph smith-history","joseph smith history","js-h","js—h","js h","jsh"], l: ["Joseph Smith-History","JS-H"], lds: "pgp/js-h", src: "pgp" },
  { n: "Articles of Faith", t: "lds", a: ["a of f","aof"], l: ["A of F"], lds: "pgp/a-of-f", src: "pgp" },
  { n: "Doctrine and Covenants", t: "lds", a: ["d&c","d & c","dc","doctrine & covenants","doc and cov"], l: ["D&C","Doctrine & Covenants"], lds: "dc-testament/dc", src: "dc" }
];

const BOOK_BY_NAME = new Map();
const BOOK_BY_ALIAS = new Map();
(function indexBooks() {
  const add = (key, book) => {
    const prev = BOOK_BY_ALIAS.get(key);
    if (prev && prev !== book) console.warn(`books.js: alias "${key}" is claimed by both ${prev.n} and ${book.n}`);
    BOOK_BY_ALIAS.set(key, book);
  };
  BOOKS.forEach(b => {
    BOOK_BY_NAME.set(b.n, b);
    add(b.n.toLowerCase(), b);
    (b.a || []).forEach(a => add(a, b));
  });
})();

function cleanBookKey(raw) {
  return String(raw).replace(/\./g, "").replace(/\s+/g, " ").trim().toLowerCase();
}
function lookupBook(rawBook) {
  return rawBook ? (BOOK_BY_ALIAS.get(cleanBookKey(rawBook)) || null) : null;
}
function canonicalizeBookName(rawBook) {
  const b = lookupBook(rawBook);
  return b ? b.n : null;
}
/* Names under which a canonical book might be stored in the Bible text files. */
function storeBookCandidates(book) {
  const b = BOOK_BY_NAME.get(book);
  return [book].concat((b && b.store) || []);
}
function isDeuterocanonBook(book) {
  const b = BOOK_BY_NAME.get(book);
  return Boolean(b && b.t === "dc");
}
function bibleHubSlug(b) {
  if (!b || (b.t !== "ot" && b.t !== "nt")) return null;   // BibleHub covers the Protestant canon only
  return b.hub || b.n.toLowerCase().replace(/\s+/g, "_");
}

/* Regex that finds scripture references in running text (modal auto-linking). */
function buildVerseLinkRegex() {
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const toPattern = name => esc(name).replace(/^([1-4]) /, "$1\\s*").replace(/ /g, "\\s+");
  const seen = new Set();
  const names = [];
  BOOKS.forEach(b => [b.n].concat(b.l || []).forEach(n => {
    const k = n.toLowerCase();
    if (!seen.has(k)) { seen.add(k); names.push(n); }
  }));
  names.sort((x, y) => y.length - x.length);
  return new RegExp(
    "\\b(?:(?:[1-4]|I{1,3})\\s*\\.?\\s*)?(?:" + names.map(toPattern).join("|") +
    ")\\s+\\d+(?:\\s*[-–—]\\s*\\d+)?(?::\\d+(?:\\s*[-–—]\\s*\\d+(?::\\d+)?)?)?\\b",
    "gi"
  );
}
const VERSE_LINK_REGEX = buildVerseLinkRegex();
