"""Samakan kata hasil pengenal suara dengan ejaan naskah (kapi barah -> kapibara, 50 -> lima puluh). Cuma label waktunya, suara tidak disentuh."""
import json
f='kerja/clean/vF/r.json'; R=json.load(open(f)); A={'7':['tujuh'],'10':['sepuluh'],'50':['lima','puluh']}
for r in R.values():
    out=[]; q=[list(x) for x in r['words']]
    while q:
        z,s,e=q.pop(0); n=z.strip(' .,?!"').lower()
        if n in('kapi','api') and q and q[0][0].strip().lower().startswith('bar'): e=q.pop(0)[2]; out.append(['kapibara',s,e]); continue
        if n in A:
            k=A[n]; d=(e-s)/len(k); out+=[[w,round(s+i*d,2),round(s+(i+1)*d,2)] for i,w in enumerate(k)]; continue
        out.append([z,s,e])
    r['words']=out
json.dump(R,open(f,'w'))
