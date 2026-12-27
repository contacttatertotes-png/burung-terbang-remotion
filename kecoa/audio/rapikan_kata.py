"""Samakan kata hasil pengenal suara dengan ejaan naskah (ke hausan -> kehausan, nafas -> napas). Cuma label waktunya, suara tidak disentuh."""
import json, re
f = 'kerja/clean/vF/r.json'; R = json.load(open(f)); L = dict(l.rstrip('\n').split('\t') for l in open('kerja/lines.txt') if l.strip()); nz = lambda x: re.sub(r'[^a-z0-9]', '', x.lower())
for i, r in R.items():
    ref = [w.strip(' .,?!') for w in L[i].split()]; q = [list(x) for x in r['words']]; out = []
    for x in ref:
        z, s, e = q.pop(0)
        while q and nz(z) != nz(x) and nz(x).startswith(nz(z) + nz(q[0][0])): z += q[0][0].strip(); e = q.pop(0)[2]
        if nz(z) != nz(x): print('beda ejaan', i, z.strip(), '->', x)
        out.append([x, s, e])
    print(i, 'SISA KATA' if q else 'ok', len(ref)); r['words'] = out
json.dump(R, open(f, 'w'))
