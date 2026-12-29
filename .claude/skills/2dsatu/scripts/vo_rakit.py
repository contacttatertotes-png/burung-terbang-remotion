"""Rakit VO: pilih take per paragraf, jeda kepanjangan dipendekin (suara tidak disentuh). python vo_rakit.py <kerja> <nama> P1=101 P2=19 ..."""
import sys,json,os,numpy as np,soundfile as sf
W=sys.argv.pop(1); PARA=json.load(open(W+'/para.json')); nm=sys.argv[1]; pk=dict(a.split('=') for a in sys.argv[2:]); MAX=.24
D=f'{W}/clean/{nm}'; os.makedirs(D,exist_ok=True); rep={}
for n,p in PARA.items():
    src=f'{W}/clean/p{pk[n]}'; R=json.load(open(src+'/r.json')); ws=[]; al=[]
    for i in p['baris']:
        w,sr=sf.read(f'{src}/{i}.wav',dtype='float32'); al.append(w)
    off=np.cumsum([0]+[len(w) for w in al]); x=np.concatenate(al); h=sr//100; k=len(x)//h
    db=20*np.log10(np.sqrt((x[:k*h].reshape(k,h)**2).mean(1))+1e-9); sil=db<db.max()-38; cut=[]; j=0
    while j<k:
        if sil[j]:
            e=j
            while e<k and sil[e]: e+=1
            if (e-j)/100>MAX and j>0 and e<k: m=(j+e)//2; q=int(((e-j)/100-MAX)*50); cut.append(((m-q)*h,(m+q)*h))
            j=e
        else: j+=1
    keep=np.ones(len(x),bool)
    for a,b in cut: keep[a:b]=False
    peta=np.concatenate([[0],np.cumsum(keep)]); y=x[keep]; f=int(.006*sr)
    for a,b in cut:
        c=peta[a]; y[c-f:c]*=np.linspace(1,0,f); y[c:c+f]*=np.linspace(0,1,f)
    y*=.7/np.sqrt(np.percentile(np.abs(y),99.5)**2)*.75
    y=np.clip(y,-.95,.95)
    for q,i in enumerate(p['baris']):
        a,b=peta[off[q]],peta[off[q+1]]; sf.write(f'{D}/{i}.wav',y[a:b],sr,subtype='PCM_16')
        g=lambda t:float((peta[min(len(x),int(t*sr)+off[q])]-a)/sr)
        rep[i]=dict(R[i],dur=round((b-a)/sr,2),words=[(z,round(g(s),2),round(g(e),2)) for z,s,e in R[i]['words']])
    print(n,pk[n],round(len(x)/sr,2),'->',round(len(y)/sr,2))
json.dump(rep,open(D+'/r.json','w')); json.dump({'default':nm},open(W+'/pick.json','w'))
