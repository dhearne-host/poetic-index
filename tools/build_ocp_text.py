#!/usr/bin/env python3
"""
build_ocp_text.py — turn Online Critical Pseudepigrapha (Grammateus XML) files
into bible-ocp.js, the verse-text file the pop-out reads for these books:

    1 Enoch, 2 Baruch, 4 Baruch, Psalms of Solomon, Psalm 151

Usage:
    python3 tools/build_ocp_text.py <folder containing 1En.xml 2Bar.xml 4Bar.xml PssSol.xml Ps151.xml> [out.js]

Only the OCP *English translation* sections are used. Each XML "unit" is a short
phrase; a verse is its phrases joined back together.

Cleaning rules (all deliberate, all reported in the summary this script prints):
  * Psalms of Solomon: the "[...]" and "•" units are alignment fillers (the
    translation is attached to a neighbouring unit), so they are dropped.
  * Everywhere else "[...]" is a real gap in the manuscript and is kept as "[…]".
  * Punctuation-only phrase boundaries are re-attached ("See" + ", O Lord" ->
    "See, O Lord").
  * A non-numeric verse label such as "Superscript" is stored as verse 0 (a title);
    4 Baruch's separate "Title" chapter is stored as verse 0 of chapter 1;
    a split label such as "17b" is appended to verse 17.
  * 1 Enoch: the Ethiopic text in this edition ends at chapter 71. Chapters that
    exist only in the Greek fragments are filled in from "Greek (English)", and
    each such chapter gets a note that the pop-out shows to the reader.
"""
import json, re, sys, os
import xml.etree.ElementTree as ET
from collections import OrderedDict

# book name used in verse keys, XML file, primary English section, fallbacks
SOURCES = [
    dict(book="1 Enoch",           file="1En.xml",    primary="Ethiopic (English)",
         fallbacks=[("Greek (English)", "Greek fragments")], drop_fillers=False),
    dict(book="2 Baruch",          file="2Bar.xml",   primary="Syriac (English)",
         fallbacks=[], drop_fillers=False),
    dict(book="4 Baruch",          file="4Bar.xml",   primary="English",
         fallbacks=[], drop_fillers=False),
    dict(book="Psalms of Solomon", file="PssSol.xml", primary="English",
         fallbacks=[], drop_fillers=True,
         colophon=("Psalms", "of Solomon")),      # manuscript subscription after 18:12
    dict(book="Psalm 151",         file="Ps151.xml",  primary=None,   # polyglot; English column is ms "Trans"
         fallbacks=[], drop_fillers=False),
]

CLOSERS = set(",.;:!?)]”’")
OPENERS = set("([“‘")


def clean_fragment(text, drop_fillers):
    t = text.replace("\u200b", "").replace("\xa0", " ")
    t = re.sub(r"\s+", " ", t).strip()
    if drop_fillers:
        t = t.replace("[...]", "").replace("•", "")
    else:
        t = t.replace("[...]", "[…]")
    t = re.sub(r"(?:\. ){2,}\.", "…", t)          # ". . ." -> "…"
    return re.sub(r"\s+", " ", t).strip()


def join_fragments(frags, drop_fillers):
    out = ""
    for raw in frags:
        f = clean_fragment(raw, drop_fillers)
        if not f:
            continue
        if not out:
            out = f
        elif f in (".", ",", ";") and out.endswith(f):
            continue                      # alignment dot repeating the previous ending
        elif f[0] in CLOSERS or out[-1] in OPENERS:
            out += f
        else:
            out += " " + f
    out = re.sub(r"\s+([,.;:!?])", r"\1", out)
    return re.sub(r"\s{2,}", " ", out).strip()


def english_section(root, title):
    for v in root.findall("version"):
        if v.get("title") == title:
            return v
    raise SystemExit(f"Section '{title}' not found")


def verse_fragments(verse_div, only_ms=None):
    frags = []
    for unit in verse_div.findall("unit"):
        for r in unit.findall("reading"):
            if only_ms and (r.get("mss") or "").strip() != only_ms:
                continue
            frags.append("".join(r.itertext()))
    return frags


def read_chapters(section, drop_fillers, only_ms=None, colophon=None):
    """-> OrderedDict chapter(int) -> OrderedDict verse(int) -> text"""
    chapters = OrderedDict()
    problems = []
    trailers = {}                      # chapter -> subscription text moved out of the last verse
    for cdiv in section.find("text").findall("div"):
        cnum = cdiv.get("number")
        is_title_chapter = (cnum or "").strip().lower() == "title"
        if is_title_chapter:
            cnum = "1"                               # the work's title -> verse 0 of chapter 1
        elif not (cnum or "").isdigit():
            problems.append(f"skipped non-numeric chapter label {cnum!r}")
            continue
        verses = chapters.setdefault(int(cnum), OrderedDict())
        for vdiv in cdiv.findall("div"):
            label = "superscript" if is_title_chapter else (vdiv.get("number") or "").strip()
            frags = verse_fragments(vdiv, only_ms)
            if colophon:
                cleaned = [clean_fragment(f, drop_fillers) for f in frags]
                for i in range(len(cleaned) - 1):
                    if cleaned[i] == colophon[0] and cleaned[i + 1].startswith(colophon[1]):
                        trailers[int(cnum)] = join_fragments(frags[i:], drop_fillers)
                        frags = frags[:i]
                        break
            text = join_fragments(frags, drop_fillers)
            if label.isdigit():
                n = int(label)
            elif label.lower() == "superscript":
                n = 0
            else:
                m = re.fullmatch(r"(\d+)[a-z]", label)
                if m:
                    n = int(m.group(1))
                    if text and verses.get(n):
                        text = verses[n] + " " + text      # 17b continues 17
                else:
                    problems.append(f"{cnum}:{label} has an unrecognised verse label; skipped")
                    continue
            if text:
                verses[n] = text
            else:
                problems.append(f"{cnum}:{label} is empty after cleaning; skipped")
    return chapters, problems, trailers


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    src_dir = sys.argv[1]
    out_path = sys.argv[2] if len(sys.argv) > 2 else "bible-ocp.js"

    store = OrderedDict()
    notes = OrderedDict()
    report = []

    for cfg in SOURCES:
        root = ET.parse(os.path.join(src_dir, cfg["file"])).getroot()
        if cfg["primary"]:
            chapters, problems, trailers = read_chapters(english_section(root, cfg["primary"]), cfg["drop_fillers"],
                                                         colophon=cfg.get("colophon"))
            label = cfg["primary"]
        else:   # Psalm 151 polyglot: the English column is ms "Trans"
            chapters, problems, trailers = read_chapters(root.find("version"), cfg["drop_fillers"], only_ms="Trans")
            label = "polyglot, English column"
        main_chapters = sorted(chapters)
        book = cfg["book"]
        added = 0

        for ch, verses in chapters.items():
            for v, text in verses.items():
                store[f"{book} {ch}:{v}"] = text
                added += 1
        report.append(f"{book}: {added} verses from '{label}' (chapters {main_chapters[0]}–{main_chapters[-1]}, {len(main_chapters)} chapters)")

        for fb_title, fb_label in cfg["fallbacks"]:
            fb, fb_problems, _ = read_chapters(english_section(root, fb_title), cfg["drop_fillers"])
            problems += [f"[{fb_label}] {p}" for p in fb_problems]
            filled = []
            for ch, verses in fb.items():
                if ch in chapters:        # primary text wins whenever it has the chapter
                    continue
                for v, text in verses.items():
                    store[f"{book} {ch}:{v}"] = text
                    added += 1
                filled.append(ch)
                notes[f"{book} {ch}"] = (
                    f"{book} {ch} is from the {fb_label}; the main text in this edition "
                    f"covers chapters {main_chapters[0]}–{main_chapters[-1]} only."
                )
            report.append(f"   + {len(filled)} chapters filled from '{fb_label}': {filled}")

        for ch, text in trailers.items():
            notes[f"{book} {ch}"] = (f"The manuscript subscription after {book} {ch} is not part of the verses: \u201c{text}\u201d")
            report.append(f"   subscription moved to a note on chapter {ch}: {text!r}")
        for p in problems:
            report.append(f"   note: {p}")

    # deterministic order: book, chapter, verse
    def sort_key(k):
        m = re.fullmatch(r"(.+) (\d+):(\d+)", k)
        return (list(b["book"] for b in SOURCES).index(m.group(1)), int(m.group(2)), int(m.group(3)))
    ordered = OrderedDict((k, store[k]) for k in sorted(store, key=sort_key))

    with open(out_path, "w", encoding="utf-8") as fh:
        fh.write("/* bible-ocp.js — GENERATED by tools/build_ocp_text.py. Do not edit by hand.\n"
                 "   English translation text from the Online Critical Pseudepigrapha (OCP):\n"
                 "   1 Enoch, 2 Baruch, Psalms of Solomon, Psalm 151.\n"
                 "   Same flat \"Book Chapter:Verse\" format as bible-kjv.js / bible-bsb.js.\n"
                 "   Verse 0 is a title/superscription. */\n")
        fh.write("window.BIBLE_VERSIONS = window.BIBLE_VERSIONS || {};\n")
        fh.write("window.BIBLE_VERSIONS.ocp = " + json.dumps(ordered, ensure_ascii=False, indent=0, separators=(",", ": ")) + ";\n")
        fh.write("window.BIBLE_SOURCE_NOTES = window.BIBLE_SOURCE_NOTES || {};\n")
        fh.write("window.BIBLE_SOURCE_NOTES.ocp = " + json.dumps(notes, ensure_ascii=False, indent=0) + ";\n")

    print("\n".join(report))
    print(f"\nwrote {out_path}: {len(ordered)} verses, {os.path.getsize(out_path):,} bytes")


if __name__ == "__main__":
    main()
