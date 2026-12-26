"""Mix episode ular: VO (privat, tidak di-commit) + SFX CC0. Pakai: python audio/mix.py <vo.wav> <hits.json> <folder sfx> <video.mp4> <out.mp4>
SFX dari npm `game-sound-effects` (Kenney, OpenGameArt, Freesound; CC0) dan `sfx-brain-kit`, `media-cut-workbench-sounds-sfx` (CC0)."""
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
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
# 1A halaman
amb('forest-1', '1A'); put('drum-4', 0, K); put('rooster-4', .1, -31, -.7); put('slime_001', .5, M, .6, 1.1); put('knifeSlice', W['1A:putus'], K, .3, peak=True)
# 1B tangan turun, mulut kebuka, tangan mundur
amb('forest-1', '1B', off=2); put('swish-medium', p['1B'] + .05, M, .6); put('spray-1', W['1B:kamu'], K, -.3); put('breath-2', p['1B'] + 1.36, M, .5); put('whoosh-fast-medium', p['1B'] + 1.42, M, .7)
# 2 warung
amb('crowd-1', '2', -37, 3); put('dishes-1', p['2'] + .1, L, -.7); put('pop-large-bubble', p['2'] + .5, M, .4); put('drink-2', W['2:badan'], L, -.6); put('dishes-3', W['2:pasti'], L, .7); put('041-correct', W['2:aman'], M, .4)
# 3A x-ray
amb('fridge-2', '3A', -36); put('digital-scan-clear', p['3A'], M, -.4); put('122-zap', W['3A:refleks'], M, -.3); put('eat-4', W['3A:gigitnya'] + .1, K, .3, peak=True); put('123-zap', W['3A:masih'], L, .4); put('eat-1', W['3A:jalan'] + .15, M, .3, peak=True)
# 3B jam, siang ke malam
amb('crickets-1', '3B', -33, 2); put('move-spin', p['3B'], L, .3); put('time-clock-fast', p['3B'] + .1, M, .3, 1.35); put('owl-2', p['3B'] + .75, M, -.7, .75, peak=True)
# 4A gigitan
amb('crickets-2', '4A', -33, 8); put('wind-3', p['4A'], L, -.5); put('pop-small-out', W['4A:nyentuh'], M, .3); put('twig_snap-1', W['4A:mulutnya'], M, -.6); put('spray-1', W['4A:dia'], M, -.3)
put('reverse-whoosh-short-strong', W['4A:nyaplok'], M, 0, peak=True); put('roar-5', W['4A:nyaplok'] - .16, M, -.3, peak=True); put('eat-4', W['4A:nyaplok'] - .04, M, .7, peak=True); put('impactPunch_heavy_000', W['4A:nyaplok'] - .04, M)
# 4B teriak
amb('wind-1', '4B', -34, 1); put('scream-1', p['4B'] - .02, K - 2, .1, 1.1, fo=.45); put('squish-4', W['4B:kan'], L, -.5); put('drum-2', W['4B:mati'], M); put('drip-2', p['4B'] + 1.6, M, .5, .4)
# 5 dapur
amb('frying_sizzle-1', '5', -31, 9); put('095-question', p['5'] + .3, M, -.6); put('metalPot3', p['5'] + .62, L, .7); put('096-question', p['5'] + .85, M, .6); put('pop-3', p['5'] + 1.3, M, .4)
# 6 anatomi
amb('fridge-1', '6', -37); put('creak1', p['6'] + .05, M, -.2); put('spray-2', p['6'] + .35, L, .3, .7); put('bubbles-2', W['6:kantong'], K, -.6); put('click_001', W['6:kantong'] + .12, L, -.5); put('drawKnife3', W['6:taring'], K, .6); put('drip-1', W['6:bisanya'] + .1, M, .4, peak=True); put('bubbles-3', W['6:ada'], M, .4); put('037-ding', W['6:kepala'] + .15, M)
# 7 puskesmas
amb('traffic-3', '7', -40)
for i in range(4): put('135-beep', p['7'] + .1 + i * .85, -31, -.7)
put('swish-soft', p['7'] + .35, M, .6); put('impactGlass_light_000', W['7:suntikan'], M, .1); put('bubbles-1', W['7:masih'], M, .2, .7, off=3.4); put('drip-2', W['7:isinya'], M, -.6, .5); put('notification-failure-wobble', W['7:isinya'] + .4, M, .3)
# 8 sawah, bapak loncat
amb('forest-3', '8', -33); put('spring-4', p['8'] + .02, M, .5); put('spring-5', p['8'] + .43, M, .5); put('slime_001', p['8'] + .5, M, -.5, 1.6); put('gasp-1', W['8:kaget'] + .05, K, .4); put('leaves-1', W['8:masih'], M, -.6); put('092-slide-whistle', W['8:menggeliat'], M, -.4); put('leaves-3', W['8:menggeliat'] + .4, L, -.5)
# 9 saraf
amb('fridge-2', '9', -36, 5); put('digital-process-clear', p['9'], M, -.4); put('124-zap', W['9:sarafnya'], K, -.4)
for i in range(5): put('data-tick', W['9:belum'] + i * .13, L, -.7 + i * .35)
put('digital-glitch-clear', W['9:kerja'], M, .4)
# 10A golok
amb('forest-2', '10A', -34); put('drawKnife1', p['10A'] + .1, M, .5); put('spray-1', p['10A'] + .45, L, -.5); put('045-wrong', p['10A'] + 15 / 30, K); put('impactWood_heavy_000', p['10A'] + 15 / 30, M)
# 10B dari atas
amb('forest-2', '10B', -34, 5); put('leaves-2', p['10B'], M, -.5, .6); put('swish-medium', p['10B'] + .15, L, .6); put('digital-denied', p['10B'] + .6, K, .3); put('impactPunch_medium_000', p['10B'] + .6, M, .3); put('twig_snap-2', W['10B:pakai'] + .1, L, -.6); put('hiss-4', W['10B:tangan'], L, -.3)
# 11A mundur
amb('forest-1', '11A', -33, 7); put('chicken-1', p['11A'] + .1, L, -.8)
for i in range(4): put(f'footstep_grass_00{i}', p['11A'] + .05 + i * .19, M, .3 + i * .12)
put('transform-stretch', W['11A:jarak'], M, .2)
# 11B telepon
amb('traffic-4', '11B', -40); put('phone_ring-1', p['11B'], M, .6, .8, off=.02); put('click-button-firm', W['11B:damkar'], L, .6)
# 11C pos damkar
amb('traffic-2', '11C', -35); put('car_horn-1', p['11C'] + .02, L, .7); put('impactMetal_heavy_000', W['11C:orang'], M, -.5); put('mechanical-latch-heavy', W['11C:orang'] + .08, M, -.5); put('spray-1', W['11C:ahli'], M, -.6)
# 12A jari bengkak
amb('wind-2', '12A', -35)
for t in (0, .85, 1.7): put('heartbeat-1', p['12A'] + t, K, 0, .8)
put('eat-1', W['12A:kegigit'], M, -.4, peak=True); put('transform-inflate', W['12A:jangan'], M, -.3); put('breath-1', W['12A:sakit'], M, .5)
# 12B lari ke IGD
put('siren-1', p['12B'], -28, .7, nxt['12B'] - p['12B'], .1, .1, 12)
for i in range(7): put(f'footstep_concrete_00{i % 5}', p['12B'] + .04 + i * .19, M, .6 - i * .12)
put('breath-3', p['12B'] + .1, L, .4, 1.1); put('036-ding', W['12B:igd'] + .05, M, -.2)
# 13 mata
amb('wind-4', '13', -35); put('bass-sub-drop-medium', p['13'], M, 0, 1.6); put('squish-5', p['13'] + .12, M); put('roar-1', p['13'] + .3, L, 0, 1.4); put('heartbeat-2', W['13:masih'], M); put('heartbeat-2', W['13:ular'], M); put('spray-2', W['13:udah'], M, 0, .9); put('drum-5', W['13:mati'], K)
q = [u for u in used if u[2] > -31]; print('bunyi:', len(q), 'jenis:', len({u[0] for u in q}), 'per detik: %.1f' % (len(q) / T))
sf.write(f'{tmp}/sfx.wav', bus, SR, subtype='FLOAT')
def lufs(f, af='anull'):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', af + ',ebur128=peak=true:framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r'I:\s+(-?[\d.]+)', o)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+)', o)[-1])
VOC = 'highpass=f=70,equalizer=f=3000:t=q:w=0.9:g=1.5,acompressor=threshold=-30dB:ratio=2.5:attack=5:release=90:knee=6,aresample=48000,pan=stereo|c0=c0|c1=c0'
subprocess.run(FF + ['-i', vo, '-af', VOC, '-c:a', 'pcm_f32le', f'{tmp}/vo.wav'], check=True)
lv, ls = lufs(f'{tmp}/vo.wav')[0], lufs(f'{tmp}/sfx.wav')[0]
TARGET, FXREL = -8.5, 9.5  # VO dibikin lebih maju; SFX 9 LU di bawah VO sebelum ducking (setara referensi)
fx = lv - FXREL - ls; g = TARGET - lv + 2; lim = -2.0
print('VO', lv, 'SFX', ls, 'geser SFX', round(fx, 1))
for k in range(8):
    fc = f'[1]volume={g}dB,asplit[a][k];[2]volume={g + fx}dB[b0];[b0][k]sidechaincompress=threshold=0.06:ratio=2:attack=15:release=180[b];[a][b]amix=2:normalize=0:duration=first,aresample=192000,alimiter=limit={10 ** (lim / 20)}:attack=4:release=60:level=0,aresample=48000[m]'
    subprocess.run(FF + ['-i', video, '-i', f'{tmp}/vo.wav', '-i', f'{tmp}/sfx.wav', '-filter_complex', fc, '-map', '0:v', '-map', '[m]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-map_metadata', '-1', '-fflags', '+bitexact', '-movflags', '+faststart', '-shortest', out], check=True)
    i, tp = lufs(out); print(k, 'I', i, 'TP', tp, 'gain', round(g, 2), 'lim', lim)
    if abs(i - TARGET) <= .1 and tp <= -1.5: break
    g += (TARGET - i) * 1.3
    if tp > -1.5: lim -= tp + 1.5 + .1
