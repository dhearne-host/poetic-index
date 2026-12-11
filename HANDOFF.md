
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
