"""Mix episode ular: VO (privat, tidak di-commit) + SFX CC0. Pakai: python audio/mix.py <vo.wav> <hits.json> <folder sfx> <video.mp4> <out.mp4>
SFX dari npm `game-sound-effects` (Kenney, OpenGameArt, Freesound; CC0) dan `sfx-brain-kit` (CC0)."""
import sys, json, glob, os, re, subprocess, tempfile
import numpy as np, soundfile as sf
vo, hits, sfxdir, video, out = sys.argv[1:]
H = json.load(open(hits)); P, W, T = H['p'], H['hits'], H['total']; SR = 48000; N = int(T * SR)
idx = {os.path.basename(f).rsplit('.', 1)[0]: f for f in glob.glob(sfxdir + '/**/*', recursive=True) if f.endswith(('.mp3', '.wav'))}
tmp = tempfile.mkdtemp(); FF = ['ffmpeg', '-v', 'error', '-y']
def load(n):
    o = f'{tmp}/{n}.wav'
    if not os.path.exists(o): subprocess.run(FF + ['-i', idx[n], '-ac', '2', '-ar', str(SR), o], check=True)
    return sf.read(o, dtype='float32')[0]
bus = np.zeros((N, 2), 'float32')
def put(n, t, db, dur=None, fi=.004, fo=.06, off=0):
    """db = RMS tertinggi (jendela 50 ms) klip setelah diatur"""
    w = load(n)[int(off * SR):]
    if dur: w = w[:int(dur * SR)]
    w = w[:max(0, N - int(t * SR))].copy(); k = 2400
    r = np.sqrt((w[:len(w) // k * k].reshape(-1, k, 2) ** 2).mean((1, 2)).max()) if len(w) >= k else np.sqrt((w ** 2).mean())
    w *= 10 ** (db / 20) / (r + 1e-9); a, b = int(fi * SR), min(int(fo * SR), len(w))
    w[:a] *= np.linspace(0, 1, a)[:, None]; w[-b:] *= np.linspace(1, 0, b)[:, None]
    i = int(t * SR); bus[i:i + len(w)] += w
A, M, L = -40, -27, -31  # suasana, aksen, pelan
nxt = dict(zip(P, list(P.values())[1:] + [T]))
def amb(n, p, db=A, off=0): put(n, P[p], db, nxt[p] - P[p], .08, .1, off)
amb('forest-1', '1A'); amb('forest-1', '1B', off=2); put('slime_000', .9, L)
put('hiss-1', W['1B:kamu'], M); put('whoosh-fast-soft', W['1B:pegang'] + .12, L)
put('pop-large-bubble', P['2'] + .45, M); put('pop-medium-in', W['2:aman'], L)
put('zap1', P['3A'], M, .6); put('electric-1', P['3A'] + .7, L - 6, 1.6, .05, .2)
put('time-clock-fast', P['3B'], M, 1.35, fo=.1); amb('crickets-2', '3B', -36)
amb('crickets-2', '4A', off=3); put('reverse-whoosh-short-strong', W['4A:nyaplok'] - .5, M)
put('crunch-1' if 'crunch-1' in idx else 'chop', W['4A:nyaplok'], M + 5); put('impactPunch_medium_000', W['4A:nyaplok'], M + 3); put('hiss-2', W['4A:nyentuh'] + .1, M)
put('gasp-1', P['4B'] + .03, M + 3)
for i in range(3): put(f'pop-{i + 1}', P['5'] + .25 + i * .33, L)
put('squish-2', W['6:kantong'], L); put('swish-medium', W['6:taring'], L); put('drip-1', W['6:bisanya'], M, 1.2)
put('whoosh-medium-soft', P['7'] + .3, L); put('drip-2', W['7:isinya'], M, .7)
amb('forest-1', '8', off=5); put('whoosh-fast-medium', W['8:kaget'] - .1, M)
for t in (.2, .9, 1.7, 2.5): put('slime_000', P['8'] + t, L)
put('zap1', P['9'], M, .6); put('electric-1', P['9'] + .6, L - 6, 1.8, .05, .2, 1.5)
amb('forest-1', '10A', off=8); put('swish-hard', W['10A:penggal'], M); put('digital-denied', W['10A:ular'], M + 2)
amb('forest-1', '10B', off=10); put('digital-denied', P['10B'] + .6, M + 2)
amb('forest-1', '11A')
for i in range(3): put(f'footstep_grass_00{i}', P['11A'] + .1 + i * .19, M)
put('phone-ring-classic', P['11B'], L, .95); put('mechanical-latch-heavy', W['11C:orang'], M)
for t in (0, .95, 1.75): put('heartbeat-1', P['12A'] + t, M + 1, .8)
put('siren-1', P['12B'], L - 3, nxt['12B'] - P['12B'], .15, .2)
for i in range(6): put(f'footstep_concrete_00{i % 3}', P['12B'] + .05 + i * .19, L)
put('bass-sub-drop-medium', P['13'], M, 1.6); put('hiss-3', W['13:mati'] - .05, M, T - W['13:mati'] + .05)
sf.write(f'{tmp}/sfx.wav', bus, SR, subtype='FLOAT')
def lufs(f, af='anull'):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', af + ',ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+)', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', o)[-1])
VOC = 'highpass=f=70,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:knee=4,aresample=48000,pan=stereo|c0=c0|c1=c0'
subprocess.run(FF + ['-i', vo, '-af', VOC, '-c:a', 'pcm_f32le', f'{tmp}/vo.wav'], check=True)
lv, ls = lufs(f'{tmp}/vo.wav')[0], lufs(f'{tmp}/sfx.wav')[0]
fx = lv - 13 - ls; g = -9.5 - lv + 1; lim = -2.0
print('VO', lv, 'SFX', ls, 'geser SFX', round(fx, 1))
for k in range(8):
    fc = f'[1]volume={g}dB[a];[2]volume={g + fx}dB[b];[a][b]amix=2:normalize=0:duration=first,aresample=192000,alimiter=limit={10 ** (lim / 20)}:attack=4:release=60:level=0,aresample=48000[m]'
    subprocess.run(FF + ['-i', video, '-i', f'{tmp}/vo.wav', '-i', f'{tmp}/sfx.wav', '-filter_complex', fc, '-map', '0:v', '-map', '[m]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-map_metadata', '-1', '-fflags', '+bitexact', '-movflags', '+faststart', '-shortest', out], check=True)
    i, tp = lufs(out); print(k, 'I', i, 'TP', tp, 'gain', round(g, 2), 'lim', lim)
    if abs(i + 9.5) <= .1 and tp <= -1.5: break
    g += (-9.5 - i) * 1.2
    if tp > -1.5: lim -= tp + 1.5 + .1
