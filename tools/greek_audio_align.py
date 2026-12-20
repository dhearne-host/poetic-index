#!/usr/bin/env python3
"""Estimate verse start/end times inside the Greek New Testament chapter MP3s (v1.26.0).

Recording : Theo Karvounakis, Textus Receptus (Scrivener 1894), modern Greek pronunciation. Chapter MP3s and tr1894.txt
            come from https://github.com/ManolisMariakakis/Narration-of-the-Greek-New-Testament-TR-Scrivener-1894
Method    : NOT a speech recogniser. The audio is cut at silences >= 0.3 s; the TR text is split at , . ; . : into phrases with
            syllable counts; a dynamic-programming alignment picks which silence ends each phrase so that phrase length matches
            syllable count (speaking rate re-estimated 3 times) and verse ends fall on long pauses. Run with 5 pause-detection
            settings; the shipped value is the median. Every boundary is an ESTIMATE until someone listens to it.
Usage     : mkdir wav; ffmpeg -i jhn-1.mp3 -ac 1 -ar 16000 wav/jhn-1.wav   (for each chapter in CHAPTERS)
            python3 tools/greek_audio_align.py --wav wav --text tr1894.txt --out-js js/audio-times-greek.js --out-csv tools/greek-audio-timing-review.csv
Needs     : numpy, scipy, ffmpeg.
"""
import numpy as np, re, unicodedata, sys, json, argparse, collections, scipy.io.wavfile as w
WAV_DIR = "wav"; TEXT_FILE = "tr1894.txt"
def env(name, hop=160):
    sr,x=w.read(f'{WAV_DIR}/{name}.wav'); x=x.astype(np.float32)/32768
    n=len(x)//hop; fr=x[:n*hop].reshape(n,hop)
    rms=np.sqrt((fr**2).mean(1)+1e-12); db=20*np.log10(rms)
    return db  # 10 ms frames

BOOK={'jhn':'JHN','luk':'LUK','mat':'MAT','col':'COL','1ti':'1TI','heb':'HEB','rev':'REV','1co':'1CO','php':'PHP'}
def load():
    d=collections.defaultdict(dict)
    for line in open(TEXT_FILE,encoding='utf8').read().splitlines()[1:]:
        p=line.split('@',3)
        if len(p)<4: continue
        m=re.match(r'(\w+)\.(\d+)\.(\d+)$',p[2])
        if m: d[(m.group(1),int(m.group(2)))][int(m.group(3))]=p[3]
    return d

D = {}
VOW = set("αεηιουω")
DIPH = {"αι","ει","οι","υι","ου","αυ","ευ","ηυ"}
def syllables(t):
    t = unicodedata.normalize("NFD", t.lower())
    letters=[]  # (base, has_diaeresis)
    for ch in t:
        if unicodedata.combining(ch):
            if ch == "\u0308" and letters: letters[-1][1]=True
            continue
        if ch.isalpha(): letters.append([ch.replace("ς","σ"),False])
    n=0; prev=None
    for i,(c,dia) in enumerate(letters):
        if c in VOW:
            if prev is not None and (prev+c) in DIPH and not dia: pass
            else: n+=1
            prev=c
        else: prev=None
    return max(n,1)
def phrases(chapter_text):
    """-> list of (verse, syll, punct, verse_end) split at , . ; · :"""
    out=[]
    for v in sorted(chapter_text):
        parts=re.split(r'([,.;·:])', chapter_text[v])
        segs=[]; 
        i=0
        while i < len(parts):
            body=parts[i]; p=parts[i+1] if i+1<len(parts) else ''
            if body.strip() or p: segs.append((body,p))
            i+=2
        segs=[s for s in segs if re.search(r'\w',s[0])] or [(chapter_text[v],'')]
        for j,(b,p) in enumerate(segs):
            out.append(dict(v=v,n=syllables(b),p=p or ('.' if j==len(segs)-1 else ''),end=(j==len(segs)-1)))
    return out
def find_pauses(db, minlen=0.30, off=-14):
    top=np.percentile(db,90); thr=top+off; sil=db<thr; n=len(db); P=[]; i=0
    while i<n:
        if sil[i]:
            j=i
            while j<n and sil[j]: j+=1
            if (j-i)/100>=minlen: P.append((i/100,j/100))
            i=j
        else: i+=1
    return P
def align(name, verbose=False, off=-14, minlen=0.30):
    b,c=name.rsplit('-',1); txt=D[(BOOK[b],int(c))]
    ph=phrases(txt); K=len(ph)
    db=env(name); P=find_pauses(db,minlen,off); M=len(P); T=len(db)/100
    s=np.array([a for a,_ in P]); e=np.array([b_ for _,b_ in P]); dur=e-s
    cum=np.concatenate([[0],np.cumsum(dur)])
    sc=s-cum[:-1]                      # speech clock at pause m (pause removed)
    # trailing/leading: speech clock of start = 0 if first pause not at 0
    total_sp=T-cum[-1]
    nsyl=sum(p['n'] for p in ph)
    rate=total_sp/nsyl                 # sec/syllable
    INF=1e18
    pm={',':(0.55,0.6),'.':(1.1,0.5),';':(1.1,0.5),'·':(1.0,0.5),':':(0.9,0.5),'':(0.8,0.6)}
    W=30
    for it in range(3):
        unused=np.maximum(0,dur-0.50)*3.0
        cu=np.concatenate([[0],np.cumsum(unused)])
        def pcost(m,k):
            mu,sg=pm.get(ph[k]['p'],pm['.']); return ((np.log(dur[m]/mu)/sg)**2)*0.5
        def dcost(d,n):
            pred=rate*n; sd=np.sqrt(0.25**2+(0.14*pred)**2); return ((d-pred)/sd)**2*0.5
        # state: C[k][m] = best cost with boundary k at pause m; k from 0..K-1 ; start virtual boundary at m=-1 (time 0) or heading boundary
        C=np.full((K,M),INF); BP=np.full((K,M),-2,int); BS=np.zeros((K,M),int)  # BS: merged-phrase count (1 or 2)
        # start options for phrase 0 (and merged 0+1): from virtual start (sc=0, no heading) or heading ending at pause h
        def starts(k0):  # yields (prev_m, prev_cost) usable as predecessor of first phrase: -1 means none-heading
            return None
        for k in range(K):
            for merge in (1,2):
                if merge==2:
                    if k<1 or ph[k-1]['end'] or ph[k-1]['p']!=',': continue
                n=sum(ph[k-i]['n'] for i in range(merge)); pk=k-merge  # predecessor boundary index
                if pk<0:
                    # first phrase(s): predecessor = virtual start (no heading) or heading
                    for m in range(M):
                        # no-heading
                        d=sc[m]-0.0
                        cost=dcost(d,n)+cu[m]-cu[0]+pcost(m,k)
                        if cost<C[k,m]: C[k,m]=cost; BP[k,m]=-1; BS[k,m]=merge
                        # heading ending at pause h<m
                        for h in range(0,min(m,14)):
                            if s[h]>25: break
                            hd=sc[h]
                            hc=((hd-4.0)/2.5)**2*0.5+1.5
                            d2=sc[m]-sc[h]
                            cost=hc+dcost(d2,n)+(cu[m]-cu[h+1])+pcost(m,k)
                            if cost<C[k,m]: C[k,m]=cost; BP[k,m]=h; BS[k,m]=merge+10  # 10+ => heading used
                else:
                    for m in range(M):
                        lo=max(0,m-W); mp=np.arange(lo,m)
                        if len(mp)==0: continue
                        prev=C[pk,mp]
                        d=sc[m]-sc[mp]
                        sd=np.sqrt(0.25**2+(0.14*rate*n)**2); dc=((d-rate*n)/sd)**2*0.5
                        un=cu[m]-cu[mp+1]
                        tot=prev+dc+un+pcost(m,k)
                        j=int(np.argmin(tot))
                        if tot[j]<C[k,m]: C[k,m]=tot[j]; BP[k,m]=mp[j]; BS[k,m]=merge
        # end: remaining speech after last boundary
        endc=C[K-1]+np.array([max(0,(T-e[m]-0.0)-1.5)*0.5 if True else 0 for m in range(M)])
        # allow final phrase to end at the file end (no pause): treat separately via mt=M
        mbest=int(np.argmin(endc)); 
        # traceback
        bnd=[None]*K; k=K-1; m=mbest; heading=None
        while k>=0:
            bs=BS[k,m]; merge=bs%10 if bs<10 else bs-10
            used_head = bs>=10
            pm_=BP[k,m]
            for i in range(merge): bnd[k-i]=(m if i==0 else None)
            if used_head: heading=pm_
            k-=merge; m=pm_
            if used_head or m==-1 or k<0: break
        # re-estimate rate from realized phrases
        pairs=[]; prevm=None
        realized=[(k,bnd[k]) for k in range(K) if bnd[k] is not None]
        sp=0; sn=0; last=heading if heading is not None else None
        lastsc=0.0 if heading is None else sc[heading]
        kprev=-1
        for k,m in realized:
            n=sum(ph[i]['n'] for i in range(kprev+1,k+1)); sp+=sc[m]-lastsc; sn+=n; lastsc=sc[m]; kprev=k
        rate=sp/sn
    # outputs
    res=[]; 
    last_s_end = e[heading] if heading is not None else 0.0
    kprev=-1; v_first_start={}
    verse_start={}; verse_end={}; verse_pausedur={}
    cur_start=last_s_end
    for k in range(K):
        m=bnd[k]
        if m is None: continue
        # phrases kprev+1..k end at pause m
        for i in range(kprev+1,k+1):
            v=ph[i]['v']; verse_start.setdefault(v,cur_start)
        if ph[k]['end']:
            v=ph[k]['v']; verse_end[v]=s[m]; verse_pausedur[v]=(dur[m],e[m])
        if ph[k]['end']: pass
        cur_start=e[m] if ph[k]['end'] or True else cur_start
        kprev=k
    # verse start = end of previous verse's pause
    vs=sorted(txt); starts={}; ends={}
    prev_end_t = last_s_end
    out=[]
    for v in vs:
        if v not in verse_end: out.append((v,None,None,None)); continue
        st = prev_end_t
        out.append((v,st,verse_end[v],verse_pausedur[v][0]))
        prev_end_t=verse_pausedur[v][1]
    return dict(name=name,rate=rate,heading=(None if heading is None else (round(s[heading],2),round(e[heading],2))),verses=out,
                T=T,ph=ph,cost=float(endc[mbest]),M=M,K=K,pauses=P)

CHAPTERS = "jhn-1 luk-1 luk-2 mat-5 luk-6 col-1 1ti-3 heb-1 rev-4 rev-5 rev-19 1co-13 php-2".split()
NAME = {"jhn":"John","luk":"Luke","mat":"Matthew","col":"Colossians","1ti":"1 Timothy","heb":"Hebrews","rev":"Revelation","1co":"1 Corinthians","php":"Philippians"}
# [chapter file, first verse, last verse] : the passages in the index (one segment per contiguous range)
TARGETS = [("jhn-1",1,18),("luk-1",46,55),("luk-1",68,79),("luk-2",14,14),("luk-2",29,32),("mat-5",3,12),("luk-6",20,26),
           ("col-1",15,20),("1ti-3",16,16),("heb-1",1,4),("rev-4",8,8),("rev-4",11,11),("rev-5",9,10),("rev-5",12,13),
           ("rev-19",1,8),("1co-13",1,13),("php-2",6,11)]
VARIANTS = [(-14,0.30),(-12,0.30),(-16,0.30),(-14,0.25),(-14,0.40)]
def first_speech(name):
    db = env(name); return int(np.argmax(db > np.percentile(db,90)-14))/100
def padded(res, name):
    """verse -> (start, end) with small pads: start just inside the preceding pause, end a little into the following pause."""
    P = res["pauses"]; out = {}; prev = None
    for v,st,en,pd in res["verses"]:
        if en is None: continue
        pe = [p for p in P if abs(p[0]-en) < 1e-6][0]; dur = pe[1]-pe[0]
        if prev is None: s0 = max(0.0, first_speech(name) - 0.2)
        else: s0 = prev[1] - min(0.2, 0.4*(prev[1]-prev[0]))
        out[v] = (s0, en + min(0.6, 0.6*dur)); prev = pe
    return out
def main():
    global WAV_DIR, TEXT_FILE, D
    ap = argparse.ArgumentParser(); ap.add_argument("--wav", default="wav"); ap.add_argument("--text", default="tr1894.txt")
    ap.add_argument("--out-js", default="audio-times-greek.js"); ap.add_argument("--out-csv", default="greek-audio-timing-review.csv")
    a = ap.parse_args(); WAV_DIR = a.wav; TEXT_FILE = a.text; D = load()
    med = {}; starts = {}
    for nm in CHAPTERS:
        runs = [padded(align(nm, off=o, minlen=m), nm) for o,m in VARIANTS]
        starts[nm] = {v: max(r[v][0] for r in runs if v in r) - min(r[v][0] for r in runs if v in r) for v in runs[0]}
        med[nm] = {v:(float(np.median([r[v][0] for r in runs if v in r])), float(np.median([r[v][1] for r in runs if v in r])),
                      max(r[v][1] for r in runs if v in r) - min(r[v][1] for r in runs if v in r)) for v in runs[0]}
    rows = []
    for nm,f,l in TARGETS:
        b,c = nm.rsplit("-",1); m = med[nm]
        rows.append((NAME[b], int(c), f, l, round(m[f][0],2), round(m[l][1],2), round(max(starts[nm][f], m[l][2]),2)))
    with open(a.out_js,"w",encoding="utf8") as o:
        o.write("/* ESTIMATED verse-range timings (seconds) in the Greek New Testament chapter MP3s (Theo Karvounakis, Textus Receptus,\n"
                "   modern Greek pronunciation). Generated by tools/greek_audio_align.py from silences + syllable counts, not by speech\n"
                "   recognition, and not yet checked by ear. [book, chapter, first verse, last verse, start, end]; English numbering. */\n"
                "const GREEK_AUDIO_TIMES = [\n")
        for r in rows: o.write("  [%s, %d, %d, %d, %s, %s],\n" % (json.dumps(r[0]), r[1], r[2], r[3], r[4], r[5]))
        o.write("];\n")
    with open(a.out_csv,"w",encoding="utf8") as o:
        o.write("chapter_file,verse,start_s,end_s,end_spread_across_settings_s,in_index_passage\n")
        inset = {(nm,v) for nm,f,l in TARGETS for v in range(f,l+1)}
        for nm in CHAPTERS:
            for v in sorted(med[nm]):
                s,e,sp = med[nm][v]; o.write("%s,%d,%.2f,%.2f,%.2f,%s\n" % (nm,v,s,e,sp,"yes" if (nm,v) in inset else ""))
    for r in rows: print(r)
if __name__ == "__main__": main()
