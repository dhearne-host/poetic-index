# Editing the data (v1.13)

```
unified-poetic-index-v1_6_0.html   open this
style.css
js/                                the app (you normally never touch this)
data/
  categories.js                    the section list, in display order
  tags.js                          the tag vocabulary
  01-torah-history.js … 08-…js     one file per category, one record per passage
bible-kjv.js, bible-bsb.js         verse text for the "Read Verse" pop-out
bible-jps.js                       Jewish Publication Society Tanakh (1917), Hebrew Bible books only
bible-lxx.js                       Septuagint (Brenton, eBible.org 2012; Nehemiah from eBible.org eng-Brenton), Hebrew Bible books, plus the Hebrew-to-LXX verse map
bible-ocp.js                       English text of 2 Baruch, 4 Baruch, Psalms of Solomon, Psalm 151
bible-bom.js, bible-pgp.js, bible-dc.js   Book of Mormon, Pearl of Great Price, Doctrine and Covenants
bible-enoch.js, bible-jub.js       1 Enoch and Jubilees (R. H. Charles)
bible-sib.js                       Sibylline Oracles (OCP English translation, CC BY-NC-ND 4.0)
bible-web.js                       3 Maccabees (World English Bible British Edition)
tools/build_3mac_text.py           regenerates bible-web.js
tools/build_pse_text.py            regenerates bible-enoch/jub/sib.js
bible-odes.js                      The Odes of Solomon (Nuhra Version, 2021)
bible-acts.js                      The Acts of John (M. R. James, 1924), chapters 18-115
tools/build_lxx_text.py            regenerates bible-lxx.js from eng-lxx2012_usfx.xml + tools/source/lxx-hebrew-map.json
tools/alignment/                   the scripts that produced the Hebrew-to-LXX map (see its README; not needed to rebuild)
tools/build_ocp_text.py            regenerates bible-ocp.js from the OCP XML files
tools/build_jps_text.py            regenerates bible-jps.js from jps.json (only.bible, public domain)
tools/build_lds_text.py            regenerates bible-bom/pgp/dc.js from the three scripture JSON files
tools/build_odes_text.py           regenerates bible-odes.js from tools/source/odes-nuhra.txt (+ odes-alt-witnesses.json)
tools/build_acts_text.py           regenerates bible-acts.js from tools/source/acts-of-john-james.js
```

## A passage record

```js
{
  key: "Psalm 114:1-8",              // required, unique. Also what "Read Verse" parses.
  title: "When Israel Went Out From Egypt",   // required
  corpus: "hb",                      // required: hb | dc | pse | nta | nt | bom

  verseNotes: {                      // optional: the "Script & Meter" drawer
    dir: "rtl", script: "…", translit: "…", meter: "…"
  },
  poetics: {                         // optional: "Wordplay & Sound" pill
    title: "…",
    tags: ["chiasm", "personification"],   // ids from data/tags.js
    devices: ["<strong>Name:</strong> explanation…"],
    translationLoss: "…"
  },
  chiasm: {                          // optional: "Chiasm" pill
    title: "…", pivot: "…", symmetry: "…",
    lines: ["<strong>A:</strong> …", "<strong>B:</strong> …"]
  },
  parallels: [                       // optional
    { ref: "Joshua 3:13-17", note: "Jordan waters standing back as the ark crosses." }
  ],
  allusions: [ { ref: "Hebrews 1:3", note: "Echoes …" } ],   // same shape
  studyNote: "One paragraph."        // optional: "Study Note" pill
}
```

Optional link overrides (otherwise generated from the key): `primaryLabel`,
`primaryUrl`, `interlinearUrl`, or a full `links: [{label, url}]`. A passage whose
key the verse reader can parse shows no Interlinear link for OT/NT (the interlinear is inside Read Verse); only a data-supplied `interlinearUrl` appears.
The interlinear text itself is built from the verses of every entry's own `key` (plus one verse either side): after adding or
changing entries run `python3 tools/build_interlinear_tables.py` and `python3 tools/split_bible_text.py`.

To add a passage, paste a record into the file for its category. To add a
category, add it to `data/categories.js`, create a data file that starts with
`window.registerPoeticPassages("your-category-id", [ … ]);`, and add a
`<script src="data/…">` line to the HTML next to the others.

## Parallels and allusions

`ref` may list several references — separate with `&`, `;`, `/` or `and`.
A part with no book inherits the previous one, and a bare number is a verse
in the previous chapter: `"Psalm 29:5-6 & 68:8"`, `"Daniel 7:9-14 & 27"`,
`"Matthew 3:3, Mark 1:3 & Luke 3:4-6"`. Each readable part gets its own
Read Verse button. Put any gloss in the note, e.g.
`note: "<em>(Epistle of Enoch)</em> Eschatological contrast…"`.

## Text and markup

Text fields may contain `<strong>`, `<em>` and `&amp;`. Any other `<` is
shown as plain text, never as markup.

## Tags

Each tag id used in `poetics.tags` should have a line in `data/tags.js`:
`kind` is `device`, `form`, `topic` or `source`; `desc` is the tooltip.
The **Tags** button in the filter bar groups chips by kind; choosing several
narrows to passages that have **all** of them. A tag missing from the
vocabulary still works (it appears under "Other").

## Checking your work

Open the page. If anything is wrong — duplicate key, misspelled field name
(e.g. `paralels`), missing title or corpus, an unknown tag, a missing data
file — a "Data notice" banner at the top says exactly what.

## Old format

Files that call `window.registerPoeticTranche({...})` (the v1.5 and earlier
layout, with separate `verseNotes` / `poetics` / `chiasms` … maps) still load,
so older custom tranches keep working.

## Verse text sources ("Read Verse")

The pop-out reads from *text sources*. KJV and BSB are the two you can switch
between; other sources are chosen automatically from the book:

| source | file | books |
|---|---|---|
| KJV / BSB | `bible-kjv.js`, `bible-bsb.js` | the Bible (KJV also has the Apocrypha) |
| JPS | `bible-jps.js` | the 39 Hebrew Bible books (same chapter/verse numbering as the KJV) |
| LXX | `bible-lxx.js` | all 39 Hebrew Bible books (Nehemiah comes from the separate eBible eng-Brenton file); shown under the Hebrew verse numbers |
| Charles | `bible-enoch.js`, `bible-jub.js` | 1 Enoch, Jubilees |
| OCP | `bible-sib.js` | Sibylline Oracles books 1–8 and 11–14 (verse number = line number) |
| OCP | `bible-ocp.js` | 2 Baruch, 4 Baruch, Psalms of Solomon, Psalm 151 |
| BoM | `bible-bom.js` | 1 Nephi … Moroni |
| PGP | `bible-pgp.js` | Moses, Abraham, Joseph Smith—Matthew, Joseph Smith—History, Articles of Faith |
| D&C | `bible-dc.js` | Doctrine and Covenants, sections 1–138 (a section is a "chapter") |
| Nuhra | `bible-odes.js` | The Odes of Solomon, odes 1–42 |
| James | `bible-acts.js` | The Acts of John, chapters 18–115 |

The pop-out has no outside links.
Abbreviations like `1 Ne`, `Hel`, `JS-H`, `A of F`, `D&C` and `DC` are all recognised.

Each file is a flat object: `"Book Chapter:Verse": "text"`. Verse 0 means a
title/superscription. Files load only when needed.

**To add a book with its own text:**
1. Put its verses in a new `bible-xxx.js` file, as `window.BIBLE_VERSIONS.xxx = { "Book 1:1": "…", … }`.
2. Add the source to `BIBLE_SOURCES` in `js/bible-popout.js` (label, name, file).
3. Add the book to `js/books.js` with `src: "xxx"` (and `t: "pse"` if BibleHub has no page for it).

Optional `window.BIBLE_SOURCE_NOTES.xxx = { "Book 12": "note shown whenever chapter 12 is displayed" }`.

**Regenerating `bible-ocp.js`:**
`python3 tools/build_ocp_text.py <folder with 2Bar.xml 4Bar.xml PssSol.xml Ps151.xml> bible-ocp.js`
It uses only the OCP English translation sections, joins phrase-level units
into verses, drops the Psalms of Solomon alignment fillers (`[...]`, `•`),
keeps real manuscript gaps as `[…]`, and moves the Psalms of Solomon
manuscript subscription out of verse 18:12 into a chapter note.

**Regenerating the LDS files:**
`python3 tools/build_lds_text.py <folder with the three .json files> .`
Only verse text is copied (chapter headings, D&C signatures and the Abraham
facsimile data in the JSON are not used). The script checks every verse's own
`reference` against its chapter/verse numbers and refuses to write a file if
anything disagrees.

## Odes of Solomon and Acts of John

**Odes of Solomon** — the Nuhra Version (2021) by Samuel Zinner (from the Syriac) and Mark M. Mattison
(from the Coptic and Greek), which the translators have committed to the public domain
(https://www.nuhra.net/nuhra-2021). Odes 3–42 use the Syriac text, Ode 1 the Coptic (lost in Syriac),
Ode 2 the translators' reconstruction. Poetic lines are kept (a newline inside a verse is shown as a line
break). The Coptic text of Odes 5, 6, 22 and 25 and the Greek text of Ode 11 appear under the verses in a
collapsible **Other witness** panel; they come from `tools/source/odes-alt-witnesses.json` and are stored
as `window.BIBLE_SOURCE_ALTS.<source>["Book N"] = { label, verses: { "1": "…" } }`.
Sigla: `[ ]` missing text, `< >` conjectural emendation, `( )` explanatory gloss.

**Acts of John** — M. R. James's 1924 translation, from the Open Greek and Latin digital edition
(CC BY-SA 4.0: credit it, and share the generated `bible-acts.js` under the same terms). James's translation has
no verse numbers, so each paragraph is numbered and shown as ¶ (`94¶1` = chapter 94, paragraph 1); in the hymn
(chapters 94–96) each paragraph is one line or response. Chapters 1–17 are not in the source and 56–57 are lost.
The translator's notes appear as chapter notes (long ones fold away). The eight Latin-supplement sections
(numbered with Roman numerals) are not included.

A source can mark its numbers as paragraphs with `paragraphs: true`, show a legend with `note: "…"`, and


**JPS (1917)** is a third choice in the KJV/BSB switch for Hebrew Bible books. A source can be limited to one
testament with `testament: "ot"` in `BIBLE_SOURCES` (`js/bible-popout.js`): for any other book the pop-out
shows the KJV instead and greys the JPS button ("JPS covers the Hebrew Bible only"). The saved preference
(`upi_bible_version`) may be `kjv`, `bsb` or `jps`. The source file states it is public domain and was
prepared by only.bible; its metadata is copied into the header of `bible-jps.js`.

**LXX (Brenton, eBible.org 2012)** is a fourth choice for Hebrew Bible books (public domain; see `copr.htm` in the
eBible zip). Its verses are stored in the LXX's own numbering, and `window.LXX_MAP` (same file) says which LXX verse
translates each Hebrew (KJV/JPS) verse, so a verse lines up with the same verse in the other translations:

- a Hebrew verse the LXX numbers differently shows its text with the LXX number in grey ("LXX 3:1");
- a Hebrew verse with no LXX counterpart is greyed: "This verse does not appear in the LXX." (a manuscript note is
  added where Brenton gives one, e.g. 1 Kings 14:1-20);
- two Hebrew verses that share one LXX verse show it once, then "Included in the LXX verse above";
- LXX-only verses are shown after the Hebrew verse they follow, marked "+ LXX only";
- Psalm titles (unnumbered in the KJV) appear as the usual § line when a whole psalm is read.

The map lives in `tools/source/lxx-hebrew-map.json` and is plain data: `counts` (verses per Hebrew chapter), `map`
(only the verses whose LXX number differs; `[]` = none), `extra`, `bridge`. Fix a verse by editing it, then run
`python3 tools/build_lxx_text.py eng-lxx2012_usfx.xml bible-lxx.js --nehemiah eng-Brenton_usfx.xml` (the script refuses to write if the map points at an
LXX verse that does not exist). `tools/source/lxx-map-review.csv` lists the entries worth a second look.
Psalms are mapped by rule (Hebrew n = eBible n-1 from Psalm 10, with Psalms 9/10 and 147 joined/split and Psalms 11 and
149 set by hand); every other book was aligned by comparing the English of the KJV and the LXX, then checked.
Nehemiah: the eng-lxx2012 file stops at Ezra 10 (Greek Ezra-Nehemiah is one book, 2 Esdras, and chapters 11-23 are
missing from it). `--nehemiah` takes Esdras B chapters 11-23 from eBible's eng-Brenton USFX (same 1851 translation,
Brenton's original names) and stores them as Nehemiah 1-13. The map for it was set by hand from the known versification
shifts and checked against the text: Hebrew 4:1-5 = LXX 3:33-37, Hebrew 4:7-23 = LXX 4:1-17, Hebrew 9:38 = LXX 10:1 and
Hebrew 10:n = LXX 10:n+1; Hebrew 3:6-7 share one LXX verse; 17 Hebrew verses have no Greek counterpart (4:6, 7:68, parts of
11 and 12).
Note that eBible divides Psalms 113-115 as the Hebrew does, so its numbers there differ from the traditional LXX.


## Phone version, per-book text and hosting (v1.13)

`mobile.html` is the phone interface; `unified-poetic-index-v1_13_0.html` is still the desktop page; `index.html`
sends each device to the right one. Both read the same `data/`, `js/` engine and Bible text, so a data fix shows up in both.

- **Files that make up the phone app:** `mobile.html`, `mobile.css`, `js/mobile.js`, `manifest.webmanifest`, `sw.js`, `icons/`.
- **Per-book text:** `python3 tools/split_bible_text.py` writes `bible/<source>/<Book>.js` and `bible/manifest.js` from the big
  `bible-kjv/bsb/jps/lxx.js` files, and the verse reader then fetches only the book being read (about 100-270 KB instead of 4-6 MB).
  Re-run it whenever a `bible-*.js` file is rebuilt. If `bible/` is missing, the whole file loads as before.
- **Hosting (needed for install and offline):** upload this whole folder to any static HTTPS host (GitHub Pages, Netlify,
  Cloudflare Pages). Then open `mobile.html` (or the site root) on the phone: Chrome offers "Install app"; on iPhone use
  Share -> Add to Home Screen. The menu has "Download for offline" for whole translations. From a file or plain http the app
  still works online but cannot be installed or used offline.
- **After changing any app file,** bump `APP_VERSION` in `js/core.js` and `VERSION` in `sw.js` together, otherwise phones keep
  the old cached copy. The `bible/` files are cached per version too.
- **Phone-only behaviour:** Back closes the top layer (verse reader, filter, menu, passage); links look like `mobile.html#p=Psalm%20114:1-8`;
  bookmarks, text size and theme are stored on the device; swipe left/right on a passage moves to the next/previous one.

## Audio recitations (Listen links)
- **Hebrew Bible:** Abraham Shmuelof's readings on Mechon Mamre, one MP3 per chapter; verse ranges come from `js/audio-times.js` (`#t=start,end`).
- **Greek New Testament (v1.25.0):** Theo Karvounakis's reading of the Textus Receptus (Scrivener 1894) in modern Greek pronunciation, chapter MP3s kept in the GitHub repository ManolisMariakakis/Narration-of-the-Greek-New-Testament-TR-Scrivener-1894. Chapter links plus (v1.26.0) estimated verse-range timings in `js/audio-times-greek.js`, produced by `tools/greek_audio_align.py` from pauses and syllable counts (not speech recognition; unchecked by ear). The host is the single constant `GREEK_AUDIO_BASE` in `js/scripture.js`.
- Audio is streamed from those hosts and never stored or cached by the app. Credits appear in the Listen box and in the phone Settings sheet.
