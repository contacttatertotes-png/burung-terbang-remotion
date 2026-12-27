"""Cek cues tanpa mix: klip hilang, potongan mulai lewat dari ujung klip, latar kependekan. python cek_cues.py <folder sfx>"""
import sys, json, glob, os, subprocess
H = json.load(open('kerja/hits.json')); P, W, T = H['p'], H['hits'], H['total']; SR = 48000
idx = {os.path.basename(f).rsplit('.', 1)[0]: f for f in glob.glob(sys.argv[1] + '/**/*', recursive=True) if f.endswith(('.mp3', '.wav'))}
nxt = dict(zip(P, list(P.values())[1:] + [T])); D = {}
def pj(n):
    if n not in D: D[n] = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', idx[n]], capture_output=True, text=True).stdout)
    return D[n]
def put(n, t, db, pan=0., dur=None, fi=.003, fo=.06, off=0, peak=False):
    if n not in idx: print('HILANG', n, t)
    elif off >= max(.03, pj(n)) - .02: print('LEWAT', n, 'di %.1f' % t, 'off', off, 'panjang', round(pj(n), 1))
    elif db <= -30 and dur and dur > 1.2 and pj(n) - off < dur - .15: print('KEPENDEKAN', n, 'di %.1f' % t, 'butuh %.1f' % dur, 'ada %.1f' % (pj(n) - off))
def amb(n, p, db=-33, off=0): put(n, P[p], db, 0, nxt[p] - P[p], .05, .06, off)
exec(compile(open('audio/cues.py').read(), 'cues', 'exec'))
print({k: round(v, 1) for k, v in D.items() if k.startswith(('water_flow', 'forest', 'wind', 'crickets', 'ocean', 'bubbles', 'swim', 'snore', 'fridge'))})
