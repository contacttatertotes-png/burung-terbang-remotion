"""Mix episode: VO (privat, tidak di-commit) + SFX CC0.
Pakai: python mix.py <vo.wav> <hits.json> <folder sfx> <cues.py> <video.mp4> <out.mp4>"""
import sys, json, glob, os, re, subprocess, tempfile
import numpy as np, soundfile as sf
vo, hits, sfxdir, cues, video, out = sys.argv[1:]
H = json.load(open(hits)); P, W = H['p'], H['hits']; SR = 48000
# panjang ikut gambar, bukan VO: kalau ikut VO, frame terakhir kepotong dan loop-nya loncat
T = float(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=duration', '-of', 'csv=p=0', video], capture_output=True, text=True).stdout); N = round(T * SR)
idx = {os.path.basename(f).rsplit('.', 1)[0]: f for f in glob.glob(sfxdir + '/**/*', recursive=True) if f.endswith(('.mp3', '.wav'))}
tmp = tempfile.mkdtemp(); FF = ['ffmpeg', '-v', 'error', '-y']
def load(n):
    o = f'{tmp}/{n}.wav'
    if not os.path.exists(o): subprocess.run(FF + ['-i', idx[n], '-ac', '2', '-ar', str(SR), o], check=True)
    return sf.read(o, dtype='float32')[0]
bus = np.zeros((N, 2), 'float32')
used = []
def put(n, t, db, pan=0., dur=None, fi=.003, fo=.06, off=0, peak=False):
    """db = RMS tertinggi (jendela 50 ms); pan -1 kiri .. 1 kanan; peak=True: puncak bunyi jatuh tepat di t"""
    w = load(n)[int(off * SR):]; k = 2400
    if dur: w = w[:int(dur * SR)]
    e = np.sqrt(np.array([(w[a:a + k] ** 2).mean() for a in range(0, max(1, len(w) - k), k // 4)]))
    if peak: t -= (e.argmax() * k // 4 + k // 2) / SR
    if t < 0: w = w[int(-t * SR):]; t = 0
    i = int(t * SR); w = w[:max(0, N - i)] * 10 ** (db / 20) / (e.max() + 1e-9)
    a, b = min(int(fi * SR), len(w)), min(int(fo * SR), len(w))
    w[:a] *= np.linspace(0, 1, a)[:, None]; w[-b:] *= np.linspace(1, 0, b)[:, None]
    w = w * np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * 2 ** .5
    bus[i:i + len(w)] += w; used.append((n, t, db))
nxt = dict(zip(P, list(P.values())[1:] + [T]))
def amb(n, p, db=-33, off=0):
    """latar lokasi, dilebarin: kanan telat 11 ms"""
    d = nxt[p] - P[p]
    put(n, P[p], db - 3, -.9, d, .05, .06, off); put(n, P[p], db - 3, .9, d, .05, .06, off + .011)
exec(compile(open(cues).read(), cues, 'exec'))
q = [u for u in used if u[2] > -31]; print('bunyi:', len(q), 'jenis:', len({u[0] for u in q}), 'per detik: %.1f' % (len(q) / T))
sf.write(f'{tmp}/sfx.wav', bus, SR, subtype='FLOAT')
def lufs(f, af='anull'):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', af + ',ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+)', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', o)[-1])
VOC = f'apad=whole_dur={T},highpass=f=70,equalizer=f=3000:t=q:w=0.9:g=1.5,acompressor=threshold=-30dB:ratio=2.5:attack=5:release=90:knee=6,aresample=48000,pan=stereo|c0=c0|c1=c0'
subprocess.run(FF + ['-i', vo, '-af', VOC, '-c:a', 'pcm_f32le', f'{tmp}/vo.wav'], check=True)
lv, ls = lufs(f'{tmp}/vo.wav')[0], lufs(f'{tmp}/sfx.wav')[0]
TARGET, FXREL = -14.0, 7.5  # permintaan pemilik: volume VO sama dengan 2ddua (-14 LUFS), setara video acuan
FXREL = globals().get('FXREL_EPISODE', FXREL); fx = lv - FXREL - ls; g = TARGET - lv + 2; lim = -2.0
print('VO', lv, 'SFX', ls, 'geser SFX', round(fx, 1))
if os.environ.get('STEM'): subprocess.run(FF + ['-i', f'{tmp}/sfx.wav', '-af', f'volume={fx}dB', '-c:a', 'pcm_f32le', os.environ['STEM'] + '_sfx.wav'], check=True); subprocess.run(['cp', f'{tmp}/vo.wav', os.environ['STEM'] + '_vo.wav'], check=True)
for k in range(8):
    fc = f'[1]volume={g}dB,asplit[a][k];[2]volume={g + fx}dB[b0];[b0][k]sidechaincompress=threshold=0.06:ratio=2:attack=15:release=180[b];[a][b]amix=2:normalize=0:duration=first,aresample=192000,alimiter=limit={10 ** (lim / 20)}:attack=4:release=60:level=0,aresample=48000[m]'
    subprocess.run(FF + ['-i', video, '-i', f'{tmp}/vo.wav', '-i', f'{tmp}/sfx.wav', '-filter_complex', fc, '-map', '0:v', '-map', '[m]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-map_metadata', '-1', '-fflags', '+bitexact', '-movflags', '+faststart', out], check=True)
    i, tp = lufs(out); print(k, 'I', i, 'TP', tp, 'gain', round(g, 2), 'lim', lim)
    if abs(i - TARGET) <= .1 and tp <= -1.5: break
    g += (TARGET - i) * 1.3
    if tp > -1.5: lim -= tp + 1.5 + .1
