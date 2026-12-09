import re, json, math, collections, numpy as np
from scipy import sparse
from numba import njit
from align import KJV, BK
from parse import extract

STOP=set("a an and the of to in is it he she they them his her their its i me my we us our you your thy thou thee ye be was were are am been being not no nor but or for as at by with from on upon unto into that this these those which who whom whose shall will have has had hath do doth did done so then there than if yet also all any may said saith say says".split())
def toks(t):
    out=[]
    for w in re.findall(r"[a-z]+", t.lower()):
        if w in STOP or len(w)<3: continue
        for suf in ('eth','ing','est','ed','es','s','th','e','d'):
            if w.endswith(suf) and len(w)-len(suf)>=3: w=w[:-len(suf)]; break
        out.append(w)
    return out

def kjv_book(name):
    items=[]
    pre=name+' '
    rx=re.compile(r'^'+re.escape(pre)+r'(\d+):(\d+)$')
    for k,v in KJV.items():
        m=rx.match(k)
        if m: items.append(((int(m.group(1)),int(m.group(2))),v))
    items.sort(); return items

@njit(cache=True)
def dp_align(S11,S12,S21,T,G,band):
    n,m=S11.shape
    NEG=-1e9
    dp=np.full((n+1,m+1),NEG); bt=np.zeros((n+1,m+1),np.int8)
    dp[0,0]=0.0
    for i in range(n+1):
        jlo=max(0,i-band); jhi=min(m,i+band)
        for j in range(jlo,jhi+1):
            if i==0 and j==0: continue
            best=NEG; b=0
            if i>0 and dp[i-1,j]>NEG/2:
                v=dp[i-1,j]-G
                if v>best: best=v;b=1       # skip H
            if j>0 and dp[i,j-1]>NEG/2:
                v=dp[i,j-1]-G
                if v>best: best=v;b=2       # skip L
            if i>0 and j>0 and dp[i-1,j-1]>NEG/2:
                v=dp[i-1,j-1]+S11[i-1,j-1]-T
                if v>best: best=v;b=3       # 1:1
            if i>0 and j>1 and dp[i-1,j-2]>NEG/2:
                v=dp[i-1,j-2]+S12[i-1,j-1]-T-0.03
                if v>best: best=v;b=4       # 1H : 2L
            if i>1 and j>0 and dp[i-2,j-1]>NEG/2:
                v=dp[i-2,j-1]+S21[i-1,j-1]-T-0.03
                if v>best: best=v;b=5       # 2H : 1L
            dp[i,j]=best; bt[i,j]=b
    return dp,bt

def traceback(bt,n,m):
    i,j=n,m; ops=[]
    while i>0 or j>0:
        b=bt[i,j]
        if b==1: i-=1
        elif b==2: j-=1
        elif b==3: ops.append(((i-1,),(j-1,))); i-=1;j-=1
        elif b==4: ops.append(((i-1,),(j-2,j-1))); i-=1;j-=2
        elif b==5: ops.append(((i-2,i-1),(j-1,))); i-=2;j-=1
        else: break
    return ops[::-1]

def one_pass(H, L, T, G=0.06, band=400, bonus_chapters=None):
    """H, L: lists of (key, text). returns list of (hidx tuple, lidx tuple, sim)"""
    docs=[toks(t) for _,t in H]+[toks(t) for _,t in L]
    df=collections.Counter(w for d in docs for w in set(d)); N=len(docs)
    vocab={w:i for i,w in enumerate(df)}
    idf={w:math.log((N+1)/(c+0.5)) for w,c in df.items()}
    def vec(d):
        c=collections.Counter(d); return {vocab[w]:(1+math.log(n))*idf[w] for w,n in c.items()}
    def mat(ds):
        r,c,v=[],[],[]
        for i,d in enumerate(ds):
            for k,x in vec(d).items(): r.append(i);c.append(k);v.append(x)
        return sparse.csr_matrix((v,(r,c)),shape=(len(ds),len(vocab)))
    XH=mat(docs[:len(H)]); XL=mat(docs[len(H):])
    def norm(X):
        n=np.sqrt(X.multiply(X).sum(1)).A1; n[n==0]=1; return sparse.diags(1/n)@X
    XHn,XLn=norm(XH),norm(XL)
    S11=(XHn@XLn.T).toarray()
    # pair vectors
    XLp=XL[1:]+XL[:-1] if XL.shape[0]>1 else XL
    XLp=norm(XLp); S12=np.zeros_like(S11); 
    if XL.shape[0]>1: S12[:,1:]=(XHn@XLp.T).toarray()
    XHp=norm(XH[1:]+XH[:-1]) if XH.shape[0]>1 else XH
    S21=np.zeros_like(S11)
    if XH.shape[0]>1: S21[1:,:]=(XHp@XLn.T).toarray()
    wH=np.array([max(1,len(t.split())) for _,t in H],float); wL=np.array([max(1,len(t.split())) for _,t in L],float)
    def lr(a,b): return np.minimum.outer(a,b)/np.maximum.outer(a,b)
    LP=np.zeros(len(L)); LP[1:]=wL[1:]+wL[:-1]; HP=np.zeros(len(H)); HP[1:]=wH[1:]+wH[:-1]
    S11d=S11+0.15*(lr(wH,wL)-0.6)
    S12d=S12+0.15*(lr(wH,np.where(LP>0,LP,1))-0.6)
    S21d=S21+0.15*(lr(np.where(HP>0,HP,1),wL)-0.6)
    if bonus_chapters:
        hk=[k for k,_ in H]; lk=[k for k,_ in L]
        lpos={k:j for j,k in enumerate(lk)}
        for i,k in enumerate(hk):
            if k[0] in bonus_chapters and k in lpos: S11d[i,lpos[k]]+=0.12
    n,m=S11.shape
    dp,bt=dp_align(S11d,S12d-0.03,S21d-0.03,T,G,max(band,abs(n-m)+60))
    ops=traceback(bt,n,m)
    res=[]
    for hs,ls in ops:
        if len(hs)==1 and len(ls)==1: s=S11[hs[0],ls[0]]
        elif len(hs)==1: s=S12[hs[0],ls[1]]
        else: s=S21[hs[1],ls[0]]
        if s>=T: res.append((hs,ls,float(s)))
    return res
