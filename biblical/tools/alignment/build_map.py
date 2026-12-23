import json, collections, re, csv
from align import KJV, BK
from runall import KJVNAME
from parse import extract

def ps_rule(h, Lset):
    n,v=h
    if n==149 and v==9: g=(149,8)
    elif n<=8 or n>=148 or n==9: g=(n,v)
    elif n==10: g=(9,20+v)
    elif n==147: g=(146,v) if v<=11 else (147,v-11)
    elif n==11: g={1:[(10,1),(10,2)],2:(10,3),3:(10,4),4:(10,5),5:(10,6),6:(10,7),7:(10,8)}[v]
    else: g=(n-1,v)
    gs=g if isinstance(g,list) else [g]
    return [x for x in gs if x in Lset]

out={}; review=[]; stats={}
for bid,bk in BK.items():
    if bid=='NEH': continue
    name=KJVNAME.get(bid,bk)
    d=json.load(open(f'cache/{bid}.json'))
    H=[tuple(x) for x in d['H']]; L=[tuple(x) for x in d['L']]; Lset=set(L)
    o,heads=extract(bid)
    if bid=='PSA':
        L=[x for x in L if x[0]!=151]; Lset=set(L)
    sim={}; assign={}
    if bid=='PSA':
        for h in H:
            u=ps_rule(h,Lset); assign[h]=u; sim[h]=None
        matchedL={u for us in assign.values() for u in us}
        lrem=[l for l in L if l not in matchedL and l[0]!=151]
        # check against DP for disagreement report
        dp={}
        for hi,li,s,p in d['pairs']:
            for x in hi: dp[H[x]]=[L[y] for y in li]
        for h in H:
            if dp.get(h)!=assign[h]: review.append((name,f'{h[0]}:{h[1]}','psalm-rule-vs-content',[f'{a}:{b}' for a,b in assign[h]],[f'{a}:{b}' for a,b in dp.get(h,[])]))
    else:
        for hi,li,s,p in d['pairs']:
            units=[L[x] for x in li]
            for x in hi:
                assign[H[x]]=units; sim[H[x]]=s
        for i in d['hrem']: assign[H[i]]=[]
        matchedL={u for us in assign.values() for u in us}
        lrem=[L[j] for j in d['lrem']]
    counts={}
    for (c,v) in H: counts[c]=max(counts.get(c,0),v)
    # a bridged LXX verse (e.g. 1 Chronicles 1:10-16) covers the Hebrew verses of the same numbers that nothing else claimed
    snapped=0
    for (c,v),dd in o.items():
        e=dd.get('e')
        if not (e and dd['t']): continue
        for vv in range(v,e+1):
            h=(c,vv)
            if h in assign and assign[h]==[] :
                assign[h]=[(c,v)]; snapped+=1
    if snapped:
        matchedL={u for us in assign.values() for u in us}
        lrem=[l for l in lrem if l not in matchedL]
        print(name,'bridge-snapped',snapped)
    cl=[counts.get(c,0) for c in range(1,max(counts)+1)]
    mp={}
    for h in H:
        u=assign.get(h,[])
        if u==[h]: continue
        mp[f'{h[0]}:{h[1]}']=[f'{a}:{b}' for a,b in u]
        s=sim.get(h)
        if not u: review.append((name,f'{h[0]}:{h[1]}','no-LXX-counterpart',[],[]))
        elif s is not None and s<0.25: review.append((name,f'{h[0]}:{h[1]}',f'low-similarity({s:.2f})',[f'{a}:{b}' for a,b in u],[]))
        elif len(u)>1: review.append((name,f'{h[0]}:{h[1]}','one-to-many',[f'{a}:{b}' for a,b in u],[]))
    # merged (several H -> same unit)
    inv=collections.defaultdict(list)
    for h,u in assign.items():
        for x in u: inv[x].append(h)
    for x,hs in inv.items():
        if len(hs)>1: review.append((name,'+'.join(f'{a}:{b}' for a,b in sorted(hs)),'merged-into-one-LXX-verse',[f'{x[0]}:{x[1]}'],[]))
    # LXX-only verses: attach after the Hebrew verse whose LXX unit precedes them
    Lpos={k:i for i,k in enumerate(L)}
    lxh={}
    for h,u in assign.items():
        for x in u: lxh.setdefault(x,h)
    extra={}
    for e in sorted(lrem,key=lambda k:Lpos[k]):
        j=Lpos[e]-1; anchor=None
        while j>=0:
            if L[j] in lxh: anchor=lxh[L[j]]; break
            j-=1
        key=f'{anchor[0]}:{anchor[1]}' if anchor else '0:0'
        extra.setdefault(key,[]).append(f'{e[0]}:{e[1]}')
        review.append((name,key,'LXX-only-verse-after',[f'{e[0]}:{e[1]}'],[]))
    # LXX verse store + bridges
    store={}; bridge={}
    for (c,v),dd in o.items():
        if not dd['t']: continue
        store[f'{c}:{v}']=dd['t']
        if dd.get('e'): bridge[f'{c}:{v}']=dd['e']
    heads_out={}
    if bid=='PSA':
        for g,t in heads.items(): store[f'{g}:0']=t
        for h in H:
            if h[1]==1 and assign[h] and assign[h][0][1]==1 and (assign[h][0][0],0) is not None and str(assign[h][0][0]) in {str(k) for k in heads}:
                if h[0]!=10: mp[f'{h[0]}:0']=[f'{assign[h][0][0]}:0']
        store.pop('151:0',None)
        for k in [k for k in store if k.startswith('151:')]: store.pop(k)
    out[name]={'counts':cl,'map':mp,'extra':extra,'bridge':bridge,'store':store}
    stats[name]=(len(H),len(mp),sum(1 for v in mp.values() if not v),len(extra))
json.dump(out,open('lxx_final.json','w'),ensure_ascii=False)
with open('review.csv','w',newline='',encoding='utf-8') as f:
    w=csv.writer(f); w.writerow(['book','hebrew_ref','issue','lxx_refs','content_match_if_different']); 
    for r in review: w.writerow([r[0],r[1],r[2],' ; '.join(r[3]),' ; '.join(r[4])])
print(len(out), len(review)); print(collections.Counter(r[2].split('(')[0] for r in review))
for k,v in stats.items(): print(k,v,end=' | ')
