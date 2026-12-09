import sys, json, time
from runall import *
bid=sys.argv[1]; t=time.time()
H,L,pairs,hrem,lrem,heads=align_book(bid)
out={'bid':bid,'H':[list(k) for k,_ in H],'L':[list(k) for k,_ in L],
 'pairs':[[list(hi),list(li),round(s,3),p] for hi,li,s,p in pairs],'hrem':hrem,'lrem':lrem,'heads':heads}
json.dump(out,open(f'cache/{bid}.json','w'))
ident=sum(1 for hi,li,s,p in pairs if [H[x][0] for x in hi]==[L[x][0] for x in li])
print(f"{bid}: H={len(H)} L={len(L)} ops={len(pairs)} ident={ident} Hmiss={len(hrem)} Lextra={len(lrem)} passes>0={sum(1 for *_,p in pairs if p>0)} {time.time()-t:.1f}s",flush=True)
