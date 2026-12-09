import json, collections, sys
from aligner import *
from align import BK
from parse import extract
MAPBOOKS={k:v for k,v in BK.items() if k!='NEH'}
KJVNAME={'PSA':'Psalms','SNG':'Song of Solomon'}
def fill_gaps(pairs,hrem,lrem,nH,nL,maxgap=12):
    # pair leftover verses positionally when the gap between two anchors has equal counts on both sides
    pr=sorted(pairs,key=lambda x:x[0][0])
    anchors=[(-1,-1)]+[(p[0][-1],p[1][-1]) for p in pr]+[(nH,nL)]
    hset,lset=set(hrem),set(lrem); new=[]
    for (h0,l0),(h1,l1) in zip(anchors,anchors[1:]):
        if h1<=h0 or l1<=l0: continue
        gh=[i for i in range(h0+1,h1) if i in hset]; gl=[j for j in range(l0+1,l1) if j in lset]
        if gh and len(gh)==len(gl)<=maxgap and len(gh)==h1-h0-1 and len(gl)==l1-l0-1:
            for a,b in zip(gh,gl): new.append(((a,),(b,),0.0,0)); hset.discard(a); lset.discard(b)
    return pairs+new,[i for i in hrem if i in hset],[j for j in lrem if j in lset]

def align_book(bid, T1=0.15, T2=0.30, passes=5):
    name=KJVNAME.get(bid,BK[bid])
    H=kjv_book(name); o,heads=extract(bid)
    L=[((c,v),d['t']) for (c,v),d in o.items() if d['t']]
    hrem=list(range(len(H))); lrem=list(range(len(L)))
    pairs=[]
    for p in range(passes):
        if not hrem or not lrem: break
        T=T1 if p==0 else T2
        Hs=[H[i] for i in hrem]; Ls=[L[j] for j in lrem]
        bc=None
        if p==0:
            hc=collections.Counter(k[0] for k,_ in H); lc=collections.Counter(k[0] for k,_ in L)
            bc={c for c in hc if lc.get(c)==hc[c]}
        r=one_pass(Hs,Ls,T,bonus_chapters=bc)
        if not r: break
        used_h=set(); used_l=set()
        for hs,ls,s in r:
            hi=tuple(hrem[x] for x in hs); li=tuple(lrem[x] for x in ls)
            pairs.append((hi,li,s,p)); used_h|=set(hi); used_l|=set(li)
        hrem=[i for i in hrem if i not in used_h]; lrem=[j for j in lrem if j not in used_l]
        if p==0:
            pairs,hrem,lrem=fill_gaps(pairs,hrem,lrem,len(H),len(L))
    return H,L,pairs,hrem,lrem,heads
if __name__=='__main__':
    tot={}
    for bid in MAPBOOKS:
        H,L,pairs,hrem,lrem,heads=align_book(bid)
        ident=sum(1 for hi,li,s,p in pairs if [H[x][0] for x in hi]==[L[x][0] for x in li])
        low=sum(1 for *_,s,p in pairs if s<0.25)
        print(f"{bid}: H={len(H)} L={len(L)} matched-ops={len(pairs)} identity={ident} Hmissing={len(hrem)} Lextra={len(lrem)} lowconf={low} passes>0={sum(1 for *_,p in pairs if p>0)}")
