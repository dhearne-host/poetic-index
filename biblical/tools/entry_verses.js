#!/usr/bin/env node
/* entry_verses.js — lists every OT/NT verse covered by an index entry (the entry's own reference, not its parallels,
   allusions or study notes), plus PAD verses on each side inside the same chapter.

     node tools/entry_verses.js [PAD=1] > entry-verses.json

   Output: { "Psalms": { "23": [1,2,3,...] }, ... } with book names as stored in bible-bsb.js. It uses the app's own
   reference parser (js/books.js + js/scripture.js) and the BSB text for chapter lengths, so it follows the data files. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const PAD = Number(process.argv[2] ?? 1);
const ctx = { console, setTimeout };
ctx.window = ctx; ctx.document = { addEventListener() {}, getElementById() { return null; }, querySelectorAll() { return []; } };
vm.createContext(ctx);
const load = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
['js/books.js', 'js/scripture.js', 'js/registry.js'].forEach(load);
fs.readdirSync(path.join(root, 'data')).filter(f => /^\d\d-.*\.js$/.test(f) || f === 'categories.js' || f === 'tags.js').sort().forEach(f => load('data/' + f));
load('bible-bsb.js');
const ev = code => vm.runInContext(code, ctx);   // top-level const/function declarations are not properties of the context
const BOOK_BY_NAME = ev('BOOK_BY_NAME'), parseScriptureReference = ev('parseScriptureReference'), storeBookCandidates = ev('storeBookCandidates');
const bsb = ctx.window.BIBLE_VERSIONS.bsb;
const parsedKeys = ctx.window.INDEX_REGISTRY.passages.map(p => p.key);
/* chapter -> verse numbers present in the BSB, per stored book name */
const chapters = {};
Object.keys(bsb).forEach(k => { const m = k.match(/^(.*) (\d+):(\d+)$/); if (!m) return; ((chapters[m[1]] ??= {})[m[2]] ??= []).push(+m[3]); });
Object.values(chapters).forEach(b => Object.values(b).forEach(a => a.sort((x, y) => x - y)));
const want = {}, skipped = [];
let counted = 0;
parsedKeys.forEach(key => {
  const p = parseScriptureReference(key);
  if (!p) { skipped.push(key); return; }
  const book = BOOK_BY_NAME.get(p.book);
  if (!book || (book.t !== 'ot' && book.t !== 'nt')) { skipped.push(key); return; }
  const store = storeBookCandidates(p.book).find(n => chapters[n]);
  if (!store) { skipped.push(key); return; }
  counted++;
  [p].concat(p.extraRanges || []).forEach(r => {
    const end = Math.max(r.endChapter || r.chapter, r.chapter);
    for (let ch = r.chapter; ch <= end; ch++) {
      const all = (chapters[store] || {})[ch]; if (!all) continue;
      const lo = (ch === r.chapter && r.verseStart) ? r.verseStart : all[0];
      const hi = (ch === end && r.verseStart) ? Math.max(lo, r.verseEnd || r.verseStart) : all[all.length - 1];
      const set = ((want[store] ??= {})[ch] ??= new Set());
      all.forEach(v => { if (v >= lo - PAD && v <= hi + PAD) set.add(v); });
    }
  });
});
const out = {};
Object.keys(want).forEach(b => { out[b] = {}; Object.keys(want[b]).forEach(c => { out[b][c] = [...want[b][c]].sort((x, y) => x - y); }); });
process.stdout.write(JSON.stringify(out));
process.stderr.write(`${parsedKeys.length} entries; ${counted} in the OT/NT; skipped (not OT/NT or unreadable): ${skipped.length}\n`);
if (skipped.length) process.stderr.write(skipped.slice(0, 80).join(' | ') + '\n');
