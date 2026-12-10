#!/usr/bin/env python3
"""
build_lxx_text.py — build bible-lxx.js (Brenton's English Septuagint, eBible.org 2012, public domain)

    python3 tools/build_lxx_text.py <eng-lxx2012_usfx.xml> [out.js] [--nehemiah <eng-Brenton_usfx.xml>]

Inputs
  the USFX file from https://ebible.org/Scriptures/eng-lxx2012_usfx.zip (public domain; see its copr.htm)
  tools/source/lxx-hebrew-map.json   Hebrew -> LXX verse map (made by tools/alignment/, reviewed by hand)
  --nehemiah  the eBible "eng-Brenton" USFX (https://ebible.org, public domain). The LXX2012 file stops at Ezra 10
              (2 Esdras 1-10); Greek Nehemiah is 2 Esdras 11-23, which only eng-Brenton has. Its EZR chapters 11-23
              become Nehemiah 1-13 (Nehemiah N = Esdras B chapter N+10); ligatures are normalised (ae/oe) to match LXX2012.

Output  bible-lxx.js  with two globals
  window.BIBLE_VERSIONS.lxx   "Book Chapter:Verse": text   -- in the LXX's OWN numbering (Greek Psalm numbers, etc.)
  window.LXX_MAP              per Hebrew-Bible book: Hebrew chapter sizes (counts), the map from Hebrew verse
                              to LXX verse(s) (map; only where they differ from "same number"; [] = no LXX
                              counterpart), LXX-only verses to show after a Hebrew verse (extra) and verse
                              bridges such as 14:1-20 (bridge).
Cross-references (<x>), footnotes (<f>) and published-verse markers (<vp>) are dropped; <add> text is kept.
The pop-out reads the LXX through the map, so a verse lines up with the KJV/JPS verse of the same number.
"""
import json, re, sys, os
import xml.etree.ElementTree as ET

IDS = {'GEN':'Genesis','EXO':'Exodus','LEV':'Leviticus','NUM':'Numbers','DEU':'Deuteronomy','JOS':'Joshua','JDG':'Judges',
 'RUT':'Ruth','1SA':'1 Samuel','2SA':'2 Samuel','1KI':'1 Kings','2KI':'2 Kings','1CH':'1 Chronicles','2CH':'2 Chronicles',
 'EZR':'Ezra','EST':'Esther','JOB':'Job','PSA':'Psalms','PRO':'Proverbs','ECC':'Ecclesiastes','SNG':'Song of Solomon',
 'ISA':'Isaiah','JER':'Jeremiah','LAM':'Lamentations','EZK':'Ezekiel','DAN':'Daniel','HOS':'Hosea','JOL':'Joel','AMO':'Amos',
 'OBA':'Obadiah','JON':'Jonah','MIC':'Micah','NAM':'Nahum','HAB':'Habakkuk','ZEP':'Zephaniah','HAG':'Haggai','ZEC':'Zechariah','MAL':'Malachi'}

def extract(book):
    """-> ({(chapter, verse): {'t': text, 'e': last verse of a bridge}}, {chapter: heading})"""
    out, heads, st = {}, {}, {'c': None, 'cur': None}
    def rec(n):
        tag = n.tag
        if tag == 'c': st['c'] = int(n.get('id')); st['cur'] = None; return
        if tag == 'v':
            m = re.match(r'(\d+)(?:-(\d+))?', n.get('id'))
            st['cur'] = (st['c'], int(m.group(1))); out.setdefault(st['cur'], {'t': ''})
            if m.group(2): out[st['cur']]['e'] = int(m.group(2))
            if n.tail: out[st['cur']]['t'] += n.tail
            return
        if tag == 've': st['cur'] = None; return
        if tag == 'f':
            if st['cur']: out[st['cur']].setdefault('n', []).append(' '.join(''.join(ft.itertext()) for ft in n if ft.tag in ('ft', 'fl', 'fqa')))
            if n.tail and st['cur']: out[st['cur']]['t'] += n.tail
            return
        skip = tag in ('x', 'vp')
        if tag == 'd' and st['cur'] is None and st['c'] is not None:
            heads[st['c']] = ''.join(n.itertext()).strip(); skip = True
        if not skip:
            if n.text and st['cur']: out[st['cur']]['t'] += n.text
            for ch in n: rec(ch)
        if n.tail and st['cur'] and tag != 'c': out[st['cur']]['t'] += n.tail
    for ch in book: rec(ch)
    for v in out.values(): v['t'] = re.sub(r'\s+', ' ', v['t']).strip()
    return out, heads

def main():
    args = sys.argv[1:]
    neh_path = None
    if '--nehemiah' in args:
        i = args.index('--nehemiah'); neh_path = args[i + 1]; del args[i:i + 2]
    if not args: raise SystemExit(__doc__)
    sys.argv = [sys.argv[0]] + args
    here = os.path.dirname(os.path.abspath(__file__))
    mp = json.load(open(os.path.join(here, 'source', 'lxx-hebrew-map.json'), encoding='utf-8'))
    out_path = sys.argv[2] if len(sys.argv) > 2 else 'bible-lxx.js'
    root = ET.parse(sys.argv[1]).getroot()
    books = {b.get('id'): b for b in root.iter('book')}
    store, bridges, notes, problems = {}, {}, {}, []
    for bid, name in IDS.items():
        if bid not in books: problems.append(f'{name}: not in the USFX file'); continue
        verses, heads = extract(books[bid])
        for (c, v), d in verses.items():
            if bid == 'PSA' and c == 151: continue            # Psalm 151 comes from bible-ocp.js
            if not d['t']:                                      # placeholder verse: the text is elsewhere / absent
                if d.get('e') and d.get('n'):
                    notes.setdefault(name, {})[f'{c}:{v}-{d["e"]}'] = re.sub(r'\s+', ' ', ' '.join(d['n'])).strip()
                else: problems.append(f'{name} {c}:{v} is empty')
                continue
            store[f'{name} {c}:{v}'] = d['t']
            if d.get('e'): bridges.setdefault(name, {})[f'{c}:{v}'] = d['e']
        if bid == 'PSA':
            for c, t in heads.items():
                if c != 151: store[f'{name} {c}:0'] = t
    if neh_path:                                                # Greek Nehemiah = Esdras B (EZR) chapters 11-23 in eng-Brenton
        nb = {b.get('id'): b for b in ET.parse(neh_path).getroot().iter('book')}.get('EZR')
        if nb is None: problems.append('Nehemiah: no EZR book in the --nehemiah file')
        else:
            verses, _ = extract(nb)
            for (c, v), d in verses.items():
                if c < 11: continue                             # chapters 1-10 are Ezra (already taken from LXX2012)
                if not d['t']: problems.append(f'Nehemiah {c - 10}:{v} is empty'); continue
                t = d['t'].replace('\u00e6', 'ae').replace('\u00c6', 'Ae').replace('\u0153', 'oe').replace('\u0152', 'Oe')
                store[f'Nehemiah {c - 10}:{v}'] = t
                if d.get('e'): bridges.setdefault('Nehemiah', {})[f'{c - 10}:{v}'] = d['e']
    lxx_map = {}
    for name, m in mp.items():
        if name not in bridges and m.get('bridge'): problems.append(f'{name}: map has bridges the file lacks')
        refs = [r for lst in list(m['map'].values()) + list(m['extra'].values()) for r in lst]
        for r in refs:
            if f'{name} {r}' not in store: problems.append(f'{name}: map points at missing LXX verse {r}')
        entry = {'counts': m['counts']}
        if m['map']: entry['map'] = m['map']
        if m['extra']: entry['extra'] = m['extra']
        if bridges.get(name): entry['bridge'] = bridges[name]
        if notes.get(name): entry['note'] = notes[name]
        lxx_map[name] = entry
    if problems: raise SystemExit(f'refusing to write: {len(problems)} problem(s), e.g. {problems[:5]}')
    with open(out_path, 'w', encoding='utf-8') as fh:
        fh.write('/* bible-lxx.js \u2014 GENERATED by tools/build_lxx_text.py. Do not edit by hand.\n'
                 '   The Septuagint, English translation by Sir Lancelot C. L. Brenton (1851), as edited for eBible.org (2012). Public domain.\n'
                 '   Source: ebible.org eng-lxx2012 (USFX); Nehemiah (not in that file) from ebible.org eng-Brenton (USFX), Esdras B 11-23. Verses are stored in the LXX\'s own numbering; window.LXX_MAP maps each Hebrew\n'
                 '   verse (the KJV/JPS numbering used everywhere else in this app) to the LXX verse(s) that translate it. */\n')
        fh.write('window.BIBLE_VERSIONS = window.BIBLE_VERSIONS || {};\n')
        fh.write('window.BIBLE_VERSIONS.lxx = ' + json.dumps(store, ensure_ascii=False, separators=(',', ':')) + ';\n')
        fh.write('window.LXX_MAP = ' + json.dumps(lxx_map, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(f'{out_path}: {len(store):,} LXX verses, {len(lxx_map)} books mapped, {os.path.getsize(out_path)/1e6:.1f} MB')

if __name__ == '__main__':
    main()
