# Unified Poetic Index — handoff (app v1.13.0)

## State
- Desktop page `unified-poetic-index-v1_13_0.html` (v1.11 + LXX). Engine: `js/`, data: `data/`, Bible text: `bible-*.js`.
- LXX (Brenton, eBible.org 2012, public domain) added in v1.12 and shown under the Hebrew verse numbers via
  `tools/source/lxx-hebrew-map.json`; greyed lines where the LXX has no counterpart. `tools/source/lxx-map-review.csv` lists the
  665 map entries worth checking (the alignment is automatic, not hand-verified). Nehemiah was added in v1.13.2 from the eBible eng-Brenton file (see below).
- v1.13 adds the phone app (`mobile.html`, `js/mobile.js`, `mobile.css`), per-book text (`bible/`, built by `tools/split_bible_text.py`),
  an installable offline web app (`manifest.webmanifest`, `sw.js`, `icons/`) and `index.html` (device redirect). See README-data.md.

## Tested (headless Chromium at 390x844, local http server)
List/search/filter sheet/passage tabs/bookmarks/text size/theme/share link/deep link, Back closing layers, verse reader on all four
translations, per-book fetching, service worker install, offline download of a translation, offline reading of cached books, clear message
for uncached books offline, desktop LXX render over every chapter of 38 books (no errors).

## Not yet verified
- Swipe between passages, and everything on a real iPhone/Android (install, offline, safe-area, keyboard).
- A static host has not been chosen or used yet (HTTPS is required for install/offline).
- LXX map entries in the review CSV; Psalms 113-115 numbering in the eBible LXX differs from the traditional LXX (noted in the app).
- Not tested: tablet widths, landscape, very long Study Notes, 1.5 MB data files on slow connections.

## Next steps (suggested order)
1. Choose a host (GitHub Pages is simplest), upload the folder, open on a phone, install, switch to airplane mode and check offline.
2. Fix whatever real-phone testing shows (expect small layout/gesture issues).
3. Review `lxx-map-review.csv` (start with "low-similarity" and "no-LXX-counterpart" rows in Exodus 35-40, 1 Kings, Proverbs, Jeremiah).
4. More texts if found: 4 Ezra, Hebrew and Greek source texts, Nehemiah for the LXX.
5. Optional polish: share a passage as text, reading history, per-passage notes.

## Gotchas
- Bump `APP_VERSION` (js/core.js) and `VERSION` (sw.js) together on every release.
- Re-run `tools/split_bible_text.py` after rebuilding any `bible-*.js`.
- The desktop and phone pages share `js/bible-popout.js`; mobile.js overrides `jumpToPassageKey`.

## v1.13.1 (hosting fixes)
* GitHub Pages ignores files whose names start with an underscore, so `bible/lxx/_common.js` was never served. Renamed to `bible/lxx/common.js` (manifest.js and tools/split_bible_text.py updated). Added an empty `.nojekyll` file as a safeguard.
* Offline download: 3 parallel fetches, up to 3 tries per file, and the failure message now names the files that failed.
* Do not name any file or folder with a leading underscore or dot if it must be served from GitHub Pages.

## v1.13.2 (LXX Nehemiah)
* The eng-lxx2012 USFX has Ezra only (Esdras B 1-10). Greek Nehemiah = Esdras B 11-23, taken from eBible's eng-Brenton USFX with `tools/build_lxx_text.py ... --nehemiah eng-Brenton_usfx.xml`; stored as Nehemiah 1-13 in `bible-lxx.js` and `bible/lxx/Nehemiah.js`.
* Map entry for Nehemiah added to `tools/source/lxx-hebrew-map.json` (hand-set from known versification shifts, then checked); 34 rows added to `lxx-map-review.csv`. Chapter 10's low-similarity rows are name lists (spelling differs), not errors.
* The LXX is no longer excluded for Nehemiah in `js/bible-popout.js`.
* Tested in a node simulation of the app's mapping (all 388 Greek verses appear; 17 Hebrew verses greyed; 3:7 shows as included in 3:6). Not yet checked on a phone.

## v1.20.0 (interlinear)
* New verse-reader source **Interlinear** (button beside LXX; `bible-int.js`, per book in `bible/int/`). Each original Hebrew/Aramaic/Greek word is shown with a transliteration and the English phrase it renders; poetry keeps its lines and Psalm 119 / Lamentations keep their acrostic letters. Old and New Testaments only (the Deuterocanon falls back to the KJV, as JPS and the LXX do).
* Source: BSB interlinear USFM (`tools/source/BSB_int_usfm.zip`), built by `tools/build_interlinear_text.py` then `tools/split_bible_text.py` (now also splits `int`). Checked: all 31,086 BSB verses present and the English identical to `bible-bsb.js`.
* **Known limit: reading order.** The pairing follows the English, not the Hebrew/Greek word order. In Genesis about 17% of the Hebrew words (mostly the object marker את) are absent, a Hebrew word is repeated when the BSB splits it into several English phrases, and about 90% of verses are in a different order from the Hebrew. No Strong's numbers, lemmas or morphology. A true original-order interlinear would be a separate source (not yet added).
* Transliteration is worked out in the browser (`js/translit.js`), nothing stored. It is a reading aid: vocal/silent shva and qamets qatan are judged by simple rules, so a few forms differ from a grammar. Run over every word in the file (128,857 distinct forms; none empty).
* Aramaic is marked (dotted underline) by range in `js/interlinear.js` (Ezra 4:8-6:18, 7:12-26; Daniel 2:4b-7:28; Jeremiah 10:11; Genesis 31:47 words).
* Footnotes in the source are not shown. Words of Jesus markers are dropped. "Show transliteration" is remembered (`upi_il_translit`).
* The outside BibleHub Interlinear link is replaced by an in-app **Interlinear** button (desktop table, phone Original language section) for every OT/NT passage with Read Verse; it opens the reader on the interlinear for that visit without changing the saved translation. A passage whose data sets `interlinearUrl` keeps its outside link.
* Offline: Interlinear is a fifth download group on the phone (about 11 MB). APP_VERSION and sw.js VERSION are both 1.20.0.
* Tested with jsdom against the real files (phone and desktop pages): poetry lines, Hebrew, Greek, Aramaic, acrostic, multi-chapter ranges, Deuterocanon fallback, translation buttons. Not yet tested on a real phone.

## v1.21.0 (interlinear: original word order, entry verses only)
* **Interlinear rebuilt from the Berean "BSB tables"** (`tools/source/bsb_tables.tsv.gz`, slimmed copy of bsb_tables.tsv: word rows only, unused columns blanked). Built by `tools/build_interlinear_tables.py`, then `tools/split_bible_text.py`. It replaces the v1.20.0 USFM build; `tools/build_interlinear_text.py` and `tools/source/BSB_int_usfm.zip` were deleted (the v1.20.0 notes above describe them historically).
* **Two views, one data set.** Verse reader buttons **Original order** (default; Hebrew/Aramaic/Greek word order) and **English order**, remembered in `upi_il_order`. Each word shows the original, the Berean transliteration (stored; `js/translit.js` is only a fallback), and the BSB English for that word. Hover/long-press shows the Strong's number and parsing. Untranslated words (e.g. the object marker) now appear as a muted "–". `[x]` = supplied by the translators (italic), `{x}` = implied by the original form (muted italic). Aramaic is marked from the table's own language column (the range list in `interlinear.js` is gone).
* **Original order drops the BSB punctuation and quote marks** (they belong to the English sentence) and keeps each poetic line together: words are sorted within a line, lines follow the original position of their first word. About 4% of multi-line verses (131 of 3,265) would interleave their lines under a strict global sort.
* **Only entry verses are packaged.** `tools/entry_verses.js` uses the app's own reference parser over `data/*.js` to list the verses of every entry's own reference (not parallels, allusions or study notes) plus 1 verse either side inside the chapter (`node tools/entry_verses.js 1`). Result: 3,433 verses in 34 books (all of Psalms; 2.0 MB, was 11 MB). Run `python3 tools/build_interlinear_tables.py [PAD]` and `python3 tools/split_bible_text.py` again after adding entries; the manifest lists only books that have entry verses.
* **Fallback.** Verses without an interlinear open as BSB text inside the same pop-out (with a note); a book with no entry verses opens as BSB. `textSourcesFor` loads the BSB alongside the interlinear for this.
* Checked: English in reading order equals `bible-bsb.js` for all 3,433 verses (apart from the acrostic letter names that the BSB store appends to the verse before). 17 verses in the tables have no original words (absent from the base texts); none are in the entry set. No entry verse is Aramaic yet, so the Aramaic styling was tested with a constructed verse only.
* Source license: BSB is public domain (April 2023); base texts WLC and Nestle 1904. Credit line is in the interlinear "About this text" note.
* Not yet tested on a real phone. APP_VERSION and sw.js VERSION are 1.21.0.

## v1.21.1
* Removed the per-passage **Interlinear** button (desktop Study column, phone "Original language" section): the interlinear is chosen with the Interlinear button inside Read Verse. Desktop column header is now "Study". `resolveLinks` returns no link for OT/NT passages; a passage whose data sets `interlinearUrl` still shows that outside link. `openVersePopout(ref)` no longer takes a view argument.
