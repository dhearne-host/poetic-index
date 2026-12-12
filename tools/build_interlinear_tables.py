#!/usr/bin/env python3
"""
build_interlinear_tables.py — regenerates bible-int.js (the BSB interlinear) from the Berean "BSB tables" file,
for the verses covered by index entries only.

    python3 tools/build_interlinear_tables.py [PAD=1] [path/to/bsb_tables.tsv(.gz)]
    python3 tools/split_bible_text.py            # then re-split into bible/int/<Book>.js and the manifest

Source: tools/source/bsb_tables.tsv.gz (bereanbible.com "BSB tables": one row per original-language word, with the
BSB English for that word, transliteration, Strong's number, parsing, and two sort keys: BSB Sort = English reading
order, Heb Sort / Greek Sort = original word order). Public domain (BSB; WLC / Nestle 1904 base texts).

Which verses: tools/entry_verses.js lists every OT/NT verse of every entry's own reference, plus PAD verses on each
side inside the same chapter (parallels, allusions and study-note references are NOT included). Other verses open
in the verse reader as plain BSB text.

Each verse is stored as ONE string of TAB-separated tokens, in ENGLISH reading order:
    gloss|orig|translit|strongs|parsing|ord[|a]
        gloss      English for this word, with the BSB's punctuation / quote marks folded in. "[x]" = supplied by the
                   translators, "{x}" = implied by the Hebrew/Greek form; empty = word left untranslated
        orig       the original word (pointed Hebrew / accented Greek)       translit  Berean transliteration
        strongs    H#### / G####                                                parsing   Berean short parsing code (parts of a joined word separated by "+")
        ord        position of this word in the ORIGINAL word order (0-based; sort by it for original order)
        a          "a" when the word is Aramaic
    gloss||||||    (empty orig and ord) English split off from a word by a line break inside the gloss
    ¶1 .. ¶4       a new poetic line at indent level 1-4 (¶0 = a list item)
    #text          an acrostic heading (Psalm 119, Lamentations) shown above the verse
Footnotes, section headings and cross-references in the source are left out.
"""
import csv, gzip, html, io, json, os, re, subprocess, sys
csv.field_size_limit(10**9)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
LEVEL = {'indent1': 1, 'indent1stline': 1, 'indent1stlinered': 1, 'indentred1': 1, 'tab1': 1, 'tab1stline': 1,
         'tab1stlinered': 1, 'indent2': 2, 'indentred2': 2, 'selah': 2, 'list1': 0, 'list1stline': 0, 'list2': 0,
         'list2stline': 0}
PAR = re.compile(r'<p class=\|(\w+)\|>')
GAP = re.compile(r'(?<![\w.])(?:vvv|\.(?: \.){2,})(?![\w.])')

def clean(s): return re.sub(r'\s+', ' ', s).strip()

def level_of(par):
    """Poetic indent level started by a Par cell (None = no line break to mark)."""
    last = None
    for c in PAR.findall(par or ''):
        if c in LEVEL: last = LEVEL[c]
    return last

def open_tables(path):
    raw = gzip.open(path, 'rb') if path.endswith('.gz') else open(path, 'rb')
    return csv.reader(io.TextIOWrapper(raw, encoding='utf-8', newline=''), delimiter='\t', quoting=csv.QUOTE_NONE)

def main():
    args = [a for a in sys.argv[1:]]
    pad = int(args.pop(0)) if args and args[0].isdigit() else 1
    src = args[0] if args else os.path.join(ROOT, 'tools', 'source', 'bsb_tables.tsv.gz')
    want = json.loads(subprocess.run(['node', os.path.join(ROOT, 'tools', 'entry_verses.js'), str(pad)],
                                     capture_output=True, text=True, check=True, cwd=ROOT).stdout)
    wanted = {(b, int(c), v) for b, chs in want.items() for c, vs in chs.items() for v in vs}

    rd = open_tables(src); next(rd)
    verses, order, cur, curid = {}, [], None, None      # verse number (sequential id) -> rows
    for r in rd:
        if len(r) < 23 or not r[5].strip(): continue
        n = r[3]
        if r[12]: curid = re.match(r'^(.*) (\d+):(\d+)$', r[12]).groups()
        if n not in verses: verses[n] = {'id': curid, 'rows': []}; order.append(n)
        verses[n]['rows'].append(r)

    store, empty, nwords = {}, [], 0
    for n in order:
        b, c, v = verses[n]['id']; b = 'Psalms' if b == 'Psalm' else b
        if (b, int(c), int(v)) not in wanted: continue
        rows = verses[n]['rows']                         # file order = English reading order
        key = lambda r: float(r[1]) if r[4] == 'Greek' else float(r[0])
        rank = {id(r): i for i, r in enumerate(sorted(rows, key=key))}
        toks, firstrow = [], True
        for r in rows:
            lvl = level_of(r[15])
            hdg = r[13] if r[13] else ''
            if 'class=|acrostic|' in hdg:                # acrostic letter heading: "&#1488;<br> ALEPH"
                a = hdg[hdg.index('class=|acrostic|>') + len('class=|acrostic|>'):]
                toks.append('#' + clean(html.unescape(re.sub(r'<[^>]+>', ' ', a))))
            if lvl is not None and not (firstrow and False): toks.append('¶%d' % lvl)
            firstrow = False
            eng = GAP.sub(' ', r[18])                    # "vvv" / ". . ." mark English that belongs to another word
            beg = '' if '<' in r[17] else clean(r[17])
            pnc, endq = clean(r[19]), clean(r[20])
            parts = PAR.split(eng)                       # a few glosses hold a poetic line break: text, class, text...
            texts = [clean(parts[0])] + [clean(p) for p in parts[2::2]]
            levels = [LEVEL.get(c) for c in parts[1::2]]
            texts = [re.sub(r'<[^>]+>', '', t) for t in texts]
            texts = [('' if t == '-' else t) for t in texts]
            texts[0] = (beg + texts[0]) if beg else texts[0]
            texts[-1] = texts[-1] + pnc + endq
            strong = ('H' + r[10].strip()) if r[10].strip() else (('G' + r[11].strip()) if r[11].strip() else '')
            orig = r[5].strip()
            fields = [texts[0], orig, r[7].strip(), strong, re.sub(r'\s*\|\s*', '+', r[8].strip()), str(rank[id(r)])]
            if r[4] == 'Aramaic': fields.append('a')
            toks.append('|'.join(fields)); nwords += 1
            for lv, t in zip(levels, texts[1:]):
                if lv is not None: toks.append('¶%d' % lv)
                if t: toks.append(t + '||||||')
        store[f'{b} {int(c)}:{int(v)}'] = '\t'.join(toks)
    missing = sorted(f'{b} {c}:{v}' for b, c, v in wanted if f'{b} {c}:{v}' not in store)

    out = os.path.join(ROOT, 'bible-int.js')
    with open(out, 'w', encoding='utf-8') as fh:
        fh.write('/* bible-int.js — GENERATED by tools/build_interlinear_tables.py. Do not edit by hand.\n'
                 '   Berean Standard Bible interlinear (original and English order) for the verses of the index entries: see the notes in the build script. */\n'
                 'window.BIBLE_VERSIONS = window.BIBLE_VERSIONS || {};\n'
                 'window.BIBLE_VERSIONS.int = ' + json.dumps(store, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(f'{out}: {len(store)} verses, {nwords} words, {os.path.getsize(out)/1e6:.2f} MB; wanted {len(wanted)}, not in source: {missing}')

if __name__ == '__main__':
    main()
