"""Rakit VO dengan jeda alami. python rakit_alami.py <nama> PA=5 PB=7 PC=42
Beda dari vo_rakit.py: jeda akhir kalimat dibiarkan panjang (0,38-0,52), jeda koma maks 0,30, dan puncak suara tidak dipotong."""
import sys,json,os,numpy as np,soundfile as sf
W='kerja'; PARA=json.load(open(W+'/para.json')); nm=sys.argv[1]; pk=dict(a.split('=') for a in sys.argv[2:])
KOMA=.30; MIN,MAX=.38,.52; SAMBUNG={'12'}  # 12 -> 01 itu satu kalimat, bukan akhir kalimat
D=f'{W}/clean/{nm}'; os.makedirs(D,exist_ok=True); rep={}; hasil=[]
for n,p in PARA.items():
    R=json.load(open(f'{W}/clean/p{pk[n]}/r.json')); al=[]
    for i in p['baris']: w,sr=sf.read(f'{W}/clean/p{pk[n]}/{i}.wav',dtype='float32'); al.append(w)
    off=np.cumsum([0]+[len(w) for w in al]); x=np.concatenate(al); h=sr//100; k=len(x)//h
    db=20*np.log10(np.sqrt((x[:k*h].reshape(k,h)**2).mean(1))+1e-9); sil=db<db.max()-38; seg=[]; j=0
    while j<k:
        if sil[j]:
            e=j
            while e<k and sil[e]: e+=1
            if j>0 and e<k and e-j>=5: seg.append((j,e))
            j=e
        else: j+=1
    akhir=[off[q+1] for q,i in enumerate(p['baris'][:-1]) if i not in SAMBUNG]; out=[]; pos=0; peta=[(0,0)]; tot=0; f=int(.008*sr)
    for a,e in seg:
        ujung=any(a*h-.08*sr<=o<=e*h+.08*sr for o in akhir); d=(e-a)/100; mau=min(max(d,MIN),MAX) if ujung else min(d,KOMA)
        if ujung: print('  akhir kalimat %.2f: %.2f -> %.2f'%(a/100,d,mau))
        if abs(mau-d)<.01: continue
        m=(a+e)//2*h; q=int((d-mau)/2*sr)
        if q>0: A,B=m-q,m+q; isi=np.zeros(0,'float32')
        else: A=B=m; isi=np.zeros(-2*q,'float32')
        s=x[pos:A].copy(); s[-f:]*=np.linspace(1,0,f); 
        if pos: s[:f]*=np.linspace(0,1,f)
        out+=[s,isi]; tot+=len(s); peta.append((A,tot)); tot+=len(isi); peta.append((B+(B==A),tot)); pos=B
    s=x[pos:].copy()
    if pos: s[:f]*=np.linspace(0,1,f)
    out.append(s); tot+=len(s); peta.append((len(x),tot)); y=np.concatenate(out); g=lambda v:np.interp(v,[a for a,_ in peta],[b for _,b in peta])
    fr=y[:len(y)//h*h].reshape(-1,h); rr=np.sqrt((fr**2).mean(1)); y=y*(.1/np.sqrt((rr[rr>rr.max()*.05]**2).mean()))
    for q,i in enumerate(p['baris']):
        a,b=int(g(off[q])),int(g(off[q+1])); hasil.append((i,y[a:b])); t=lambda s:round(max(0,float(g(min(len(x),s*sr+off[q]))-a)/sr),2)
        rep[i]=dict(R[i],dur=round((b-a)/sr,2),words=[(z,t(s),t(e)) for z,s,e in R[i]['words']])
    print(n,pk[n],round(len(x)/sr,2),'->',round(len(y)/sr,2))
# kalimat yang kepelanan / kekencengan diratakan 80 persen (cuma volume, batasnya jatuh di jeda)
def keras(y,h=480): f=np.sqrt((y[:len(y)//h*h].reshape(-1,h)**2).mean(1)); return 20*np.log10(np.sqrt((f[f>f.max()*.05]**2).mean()))
tg=np.median([keras(y) for _,y in hasil]); hasil=[(i,y*10**(.8*(tg-keras(y))/20)) for i,y in hasil]
pk_=max(np.abs(y).max() for _,y in hasil)
for i,y in hasil: sf.write(f'{D}/{i}.wav',y*(.85/pk_),sr,subtype='PCM_16')
json.dump(rep,open(D+'/r.json','w'))
