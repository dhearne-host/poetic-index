# How the Hebrew-to-LXX verse map was made (provenance; not needed to rebuild the app)

Needs python3 with numpy, scipy, numba, lxml and pythonbible. Paths assume the bundle is unzipped at
`app/unified-poetic-index/` and the eBible USFX file at `lxx/eng-lxx2012_usfx.xml`.

1. `parse.py`   reads the USFX (cross-references and footnotes dropped, verse bridges such as 14:1-20 kept).
2. `aligner.py` aligns a book's KJV verses to its LXX verses: tf-idf similarity of the English, a verse-length term and
   a bonus for equal-numbered verses in chapters of equal size, then a monotonic dynamic programme (1:1, 1:2, 2:1,
   gaps). Verses left over (reordered passages: Jeremiah 25-52, Exodus 35-39, Proverbs 24-31) go through further passes.
3. `runall.py` / `runbook.py` run it per book and cache the result.
4. `build_map.py` writes `lxx-hebrew-map.json` and the review list. Psalms use an explicit rule instead of the
   alignment; Hebrew verses covered by an LXX bridged verse are snapped to it.
