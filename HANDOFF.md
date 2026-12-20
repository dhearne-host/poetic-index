
## v1.14.0 (new passages)
* Imported the Word-document expansion (appended to data/02-08). Passages already in the index were kept as they were and the new versions skipped.
* New categories: Doctrine & Covenants, Pearl of Great Price (both use corpus "bom", now labelled LDS).
* Hebrew script lines checked against the openscriptures WLC; misquoted lines replaced. Greek, English and the commentary itself are not verified.
* Pseudepigrapha entries without original-language text have no script line.

## v1.15.0 (Enoch, Jubilees, Sibylline text)
* 1 Enoch now reads from Charles (`bible-enoch.js`) instead of OCP; Jubilees (Charles) and Sibylline Oracles (OCP English, CC BY-NC-ND 4.0, not public domain) added. Built by `tools/build_pse_text.py`.
* "&" before chapter:verse in a reference now means another range of the same book.
* Removed the Joseph and Aseneth 21:10-21 entry (no public-domain English translation).
* 3 Maccabees text added in v1.16.0.

## v1.16.0 (3 Maccabees)
* New source "web" (`bible-web.js`): World English Bible British Edition, built by `tools/build_3mac_text.py`.

## v1.17.0 (glossary)
* `js/glossary.js`: dotted-underline definitions (hover/tap/Enter) plus a Glossary list (desktop header; phone Settings). Add terms to TERMS there. Verse text and Hebrew are not marked. Not yet tested on a real device.

## v1.18.0 (outside links)
* Removed the Sefaria and BibleHub LXX links (JPS and the LXX are read in the app). Interlinear, Bible Gateway and other source links are unchanged.
* Study notes still mention Sefaria / BibleHub in their wording.

## v1.19.0
* Passages with Read Verse show only the Interlinear link; the verse pop-out has no outside links.
* Interlinear uses the first chapter of cross-chapter and verse-list references.
* Psalm 1 moved to Psalms. Desktop table columns are fixed width.
* Study notes: the three standard headings render as separate blocks; Sefaria / BibleHub / Bible Gateway wording and `data/*.js` file names removed.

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

## v1.21.2
* Removed the desktop "Study" column. Read Verse now sits beside the reference in Passage & Title (any data-supplied outside link goes there too). Columns are 37 / 46 / 17%. Phone layout unchanged.

## v1.22.0 (Listen links, trial)
* "Listen (online)" under Script & Meter (desktop) and in the phone passage overview, Hebrew Bible only: chapter MP3 on Mechon Mamre (`listenHtml` in `js/scripture.js`). Greyed out offline.
* English-numbered start verses that fall in another Hebrew chapter are shifted (`AUDIO_CHAPTER_SHIFTS`).
* Psalm 3 has a trial `#t=14,20` link. Only the Psalm 3 file name is confirmed; other names follow the site's page-naming pattern and need spot-checks on a real browser.

## v1.22.1
* Psalm 3 trial range is now 14-21 s (the last word was cut off at 20 s). Chapter and range playback confirmed by the user on v1.22.0.

## v1.23.0 (verse-range audio)
* `js/audio-times.js`: owner-supplied start/end seconds for non-Psalm Hebrew passages, English numbering. "Listen: ch:verses" links use `#t=start,end`; "Whole chapter" stays. Psalms have no timings yet (Psalm 3 trial link kept).
* Timings not checked against the audio.

## v1.24.0 (in-app player)
* `js/player.js`: Listen links play in a bottom bar (streams from Mechon Mamre; stops at the range end; falls back to opening the file). Not yet tested on a real phone.

## v1.25.0 (Greek New Testament audio, chapter links)
* New Testament passages (all 15 in the index) now get "Listen: chapter N" links, one per chapter the reference touches. They play in the same bottom bar (`js/player.js`, unchanged) and are greyed out offline like the Hebrew links.
* **Recording:** Theo Karvounakis reading the Textus Receptus (Scrivener 1894) in **modern Greek pronunciation** (not reconstructed Koine). Recordings released into the public domain by Karvounakis and Matthias Muller; the MP3s are preserved in the public GitHub repository `ManolisMariakakis/Narration-of-the-Greek-New-Testament-TR-Scrivener-1894` (folder `mp3/`, files `<code>-<chapter>.mp3`, 260 chapters; repo code is GPL-3.0, audio described as free to download and stream). The app hosts and caches nothing.
* **Documented in the UI:** every Greek Listen box carries a visible note (TR text, modern pronunciation, reader, and that the Greek shown in Read Verse is from the Berean tables so a few words may differ); each link has the same detail as a tooltip; the phone Settings sheet has an "Audio recitations" credits paragraph (plain text, no link).
* **Code (`js/scripture.js`):** `GREEK_AUDIO_BASE`, `GREEK_AUDIO_BOOKS` (book -> [file code, chapter count]), `greekAudioUrl`, `referenceChapters`, `listenLang`, `GREEK_AUDIO_NOTE`; `listenHtml` has a Greek branch ahead of the Hebrew code. `js/mobile.js` heading is now "Recitation (Hebrew|Greek)". Hebrew output was checked byte-identical to v1.24.0 for all 63 Hebrew passages.
* **Host:** raw.githubusercontent.com (tested: all 13 distinct files used by the index answer range requests with HTTP 206 and `access-control-allow-origin: *`). Content type is `audio/mpeg`, except `luk-1.mp3` which is served as `application/octet-stream`; confirm it plays on a real iPhone. raw.githubusercontent is not meant as a CDN: if it ever fails or is rate-limited, change `GREEK_AUDIO_BASE` to a CDN mirror of the same repo (e.g. `https://cdn.jsdelivr.net/gh/ManolisMariakakis/Narration-of-the-Greek-New-Testament-TR-Scrivener-1894@main/mp3/`, untested) or to a fork. If the repo is removed, the player's fallback link will fail too; a fork in your own GitHub account is the insurance.
* **Not done:** verse-level Greek timings (no published timings exist for this recording; options are a pause-based estimate, a Whisper-style forced alignment run locally, or hand timing, using the TR text in the repo's `tr1894.txt`). Only chapter links for now. 1 Timothy 3:16 reads "God was manifested" in the TR; the Berean text differs there. Not tested on a real phone.
* Release rule unchanged: `APP_VERSION` (js/core.js) and `VERSION` (sw.js) are both 1.25.0.

## v1.26.0 (estimated Greek verse timings)
* `js/audio-times-greek.js` (`GREEK_AUDIO_TIMES`, same `[book, chapter, first, last, start, end]` layout as the Hebrew file): 17 verse-range segments covering all 15 NT passages. Greek Listen boxes now show "Listen: ch:verses" (media fragment `#t=start,end`, played by the existing player) plus "Whole chapter N". Passages with no timing row keep the chapter link only.
* **These timings are estimates, not measurements, and have not been checked by ear.** `tools/greek_audio_align.py` is not a speech recogniser: it cuts the chapter audio at silences >= 0.3 s, splits the Textus Receptus text (repo file `tr1894.txt`) into phrases at , . ; · : with syllable counts, and picks which silence ends each phrase by dynamic programming (phrase length ~ syllables x a speaking rate re-estimated 3 times; verse ends should land on long pauses). Five pause-detection settings are run and the median is shipped. Start is placed just inside the preceding pause, end 0.6 s (at most) into the following pause.
* Evidence it is sensible: in all 13 chapters the last verse ends 0.5-2 s before the end of the file (so no drift or off-by-one accumulates across 30-80 verses); verse speech time / syllable prediction has a median of 0.96-1.01; passage start/end points agree across the five settings to within 0.16 s. Weaknesses: verse ends that fall on short pauses (Luke 1:70-72 at about 0.45-0.5 s), and verses that share a sentence with the next one. `tools/greek-audio-timing-review.csv` lists every verse's start/end in the 13 chapters for spot-checking.
* The UI says so: each Greek Listen box notes that start/end points are estimated and unchecked and points to the whole-chapter link; link tooltips say "estimated timing, not yet checked by ear".
* To fix a wrong value, edit its row in `js/audio-times-greek.js` by hand (rerunning the tool overwrites the file). To add passages: add a chapter to CHAPTERS and a row to TARGETS in the tool, download the MP3 and tr1894.txt from the repo, convert with ffmpeg to 16 kHz mono wav, and run it (usage is in the file header).
* Files: new `js/audio-times-greek.js`, `tools/greek_audio_align.py`, `tools/greek-audio-timing-review.csv`; script tag added to `mobile.html` and the desktop page; `sw.js` precache updated; versions 1.26.0.
