# Unified Poetic Index — handoff (app v1.13.0)

## State
- Desktop page `unified-poetic-index-v1_13_0.html` (v1.11 + LXX). Engine: `js/`, data: `data/`, Bible text: `bible-*.js`.
- LXX (Brenton, eBible.org 2012, public domain) added in v1.12 and shown under the Hebrew verse numbers via
  `tools/source/lxx-hebrew-map.json`; greyed lines where the LXX has no counterpart. `tools/source/lxx-map-review.csv` lists the
  665 map entries worth checking (the alignment is automatic, not hand-verified). Nehemiah is not in the eBible file.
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
