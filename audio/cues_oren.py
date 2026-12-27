"""Daftar bunyi episode kucing oren. Dijalankan oleh mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
FXREL_EPISODE = 6.5
def w(panel, kata, d=.3): return W.get(f'{panel}:{kata}', p[panel] + d)
def taruh(x, t, db, pan=0., fi=.004, fo=.05):
    """taruh bunyi buatan sendiri (x = stereo/mono, sudah dinormalkan)"""
    i = int(round(t * SR)); x = x[:max(0, N - i)]; n = len(x); g = np.ones(n)
    a, b = min(int(fi * SR), n), min(int(fo * SR), n)
    if a: g[:a] *= np.linspace(0, 1, a)
    if b: g[n - b:] *= np.linspace(1, 0, b)
    bus[i:i + n] += (x * g)[:, None] * np.array([np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)]) * 2 ** .5 * 10 ** (db / 20)
def ngeong(t, db=M, nada=1., pan=0., klip='cat-2', dur=None):
    """suara kucing asli, tinggi rendahnya digeser biar tidak kedengeran klip yang sama terus"""
    x = load(klip).mean(1); q = np.arange(0, len(x) - 1, nada); x = np.interp(q, np.arange(len(x)), x)
    if dur: x = x[:int(dur * SR)]
    e = np.sqrt(np.convolve(x ** 2, np.ones(2400) / 2400, 'same')).max() + 1e-9
    taruh(x / e, t, db, pan, .004, .08); used.append((f'{klip}*{nada}', t, db))
_r = np.random.default_rng(7); _n = _r.standard_normal(SR * 9); _F = np.fft.rfft(_n); _f = np.fft.rfftfreq(len(_n), 1 / SR)
_n = np.fft.irfft(_F * np.exp(-((np.log2(np.maximum(_f, 1) / 260)) / 1.1) ** 2), len(_n)); _s = np.arange(len(_n)) / SR
_n *= np.clip(np.sin(2 * np.pi * 25 * _s + .8 * np.sin(2 * np.pi * .4 * _s)), 0, 1) ** 1.5 * (.55 + .45 * np.sin(2 * np.pi * .75 * _s) ** 2); _n /= np.sqrt((_n ** 2).mean())
def dengkur(t, d, db=L, pan=0., off=0.): taruh(_n[int(off * SR):int((off + d) * SR)], t, db, pan, .12, .2); used.append(('dengkur', t, db))
def dapur(a, b, off):
    """dapur. Akhir 13B menyambung ke awal 1A: klipnya satu, ujungnya tanpa fade"""
    for s, o in ((-.9, 0), (.9, .011)): put('cooking-4', a, -39, s, b - a, .002 if a == 0 else .06, .002 if b >= T else .06, off + o)
OFF = 4.0
dapur(0, nxt['1A'], OFF)
# 1A dorong gelas, jatuh, pecah
j = w('1A', 'gelas') + 4 / 30
put('foley-glass-slide', .12, M, .3, .5, fo=.1); ngeong(.3, M, 1.0, -.2, 'cat-1'); put('foley-wood-slide', .95, L, .35, .5, fo=.1); put('glass_002', j - .05, L, .5); put('faller-1s-soft', j, L - 2, .5, .6, fo=.1)
put('031-glass-break', j + .66, K, .5); put('impactGlass_heavy_002', j + .66, M, .4); put('props-splash', j + .7, L, .5, .5, fo=.2)
# 1B tatapan
dengkur(p['1B'] + .02, nxt['1B'] - p['1B'], L); put('cinematic-drum-big', p['1B'] + .06, M, 0, .9, fo=.4); put('transform-shrink', w('1B', 'natap'), L, .2, .5, fo=.1); ngeong(w('1B', 'kamu') + .3, L, 1.25, .1, 'cat-1')
# 2 diomelin
t = w('2', 'omelin'); amb('fridge-2', '2', -39)
put('breath-2', p['2'] + .1, L, -.5, .7, fo=.2); put('swish-hard', t - .1, M, -.1); put('pop-medium-bubble', t, M, .3)
for i in range(3): put(('scratch_001', 'scratch_003', 'scratch_005')[i], t + .2 + i * .22, L, .3)
ngeong(w('2', 'kapok') + .1, M, .86, .6, 'cat-1')
# 3A layar merah, tanda seru jadi hati
r = p['3A']; put('045-wrong', r + .02, M); put('impact-deep-hard', r + .02, K); put('076-alarm', r + .1, L, -.4, .55, fo=.15); put('heartbeat-2', r + .3, L)
dengkur(w('3A', 'soalnya'), nxt['3A'] - w('3A', 'soalnya'), L, -.1, 2.2); ngeong(w('3A', 'perhatian') + .25, M, 1.12, -.1, 'cat-2', .9)
for i in range(4): put(('pop-1', 'pop-3', 'pop-5', 'pop-2')[i], w('3A', 'soalnya') + .45 + i * .5, L, (.6, .4, .7, .3)[i])
put('shimmer-short-soft', w('3A', 'dia'), L, .4)
# 3B kalender sobek, gelas jatuh lagi
j = w('3B', 'lagi'); amb('fridge-3', '3B', -39); put('163-paper-tear', p['3B'] + .47, M, -.5); put('foley-paper-slide', p['3B'] + .72, L, -.4); put('foley-glass-slide', j - .35, L, .4, .35, fo=.05); ngeong(p['3B'] + .1, L, 1.06, .1, 'cat-1'); put('faller-1s-soft', j, L - 3, .6, .5, fo=.1); put('032-glass-break', j + .68, K, .8)
# 4 foto tersangka
q = w('4', 'terkenal'); amb('computerNoise_002', '4', -39); put('siren-1', p['4'] + .02, L - 4, -.7, 1.9, .2, .4); put('impactPlank_medium_001', p['4'] + .1, L, 0); put('081-camera-shutter', q, K, .2); put('camera-2', q + .06, L, -.2); put('095-question', w('4', 'kenapa') + .15, L, .6); ngeong(p['4'] + 1.98, M, .92, 0, 'cat-2', .75)
# 5 sepuluh kucing
q = w('5', '8'); amb('forest-2', '5', -35)
for i in range(10): put(('pop-small-in', 'pop-1', 'pop-small-bubble', 'pop-3', 'pop-5')[i % 5], p['5'] + .07 + i * .08, L, -.8 + (i % 5) * .4)
for i in range(3): ngeong(p['5'] + .15 + i * .3, L, (1.2, .95, 1.4)[i], (-.7, .1, .7)[i], 'cat-1')
put('037-ding', q, M, 0)
for i in range(4): put('data-tick', q + .15 + i * .1, L, -.6 + i * .4)
put('confirmation_002', w('5', 'jantan'), L, .2); ngeong(w('5', 'jantan') + .15, M, 1.05, -.3, 'cat-2', .7)
# 6A badan tembus
amb('spaceEngineLow_001', '6A', -38); put('digital-scan-clear', p['6A'] + .02, M, -.3); put('heartbeat-1', p['6A'] + .35, L, 0, .7); put('shimmer-medium-bright', w('6A', 'warna') + .1, M, .2, .9, fo=.3); put('pop-medium-in', w('6A', 'warna') + .2, L, -.6); dengkur(p['6A'] + .6, 2.1, L - 1, 0, 4); put('pop-large-in', w('6A', 'x'), M, .6)
# 6B jantan betina
amb('spaceEngineLow_002', '6B', -38); put('swipe-medium-firm', p['6B'] + .02, L, -.4); put('038-ding', w('6B', '1'), M, -.6); put('writing-marker-tick', w('6B', '1') + .15, L, -.6); ngeong(w('6B', '1') + .15, L, .85, -.6, 'cat-1')
put('039-ding', w('6B', 'harus'), M, .4); put('040-ding', w('6B', '2'), M, .7); put('writing-marker-tick', w('6B', '2') + .15, L, .6); ngeong(w('6B', '2') + .12, L, 1.35, .6, 'cat-1')
# 7A genteng, merah, berantem
b = w('7A', 'berantem') - 13 / 30; amb('crickets-2', '7A', -36)
for i in range(8): put(f'impactPlate_light_00{i % 5}', p['7A'] + .15 + i * .36, L - 3, -.7 + i * .1)
ngeong(p['7A'] + .35, M, 1.0, -.5, 'cat-3', 1.4); ngeong(w('7A', 'keluyuran'), M, .8, .6, 'cat-2', .9)
put('impact-deep-firm', b, K); put('sting-bold-short', b, L, 0, .8, fo=.3); put('heartbeat-1', b + .05, L)
ngeong(b + .02, K - 1, 1.5, -.4, 'cat-2', .5); ngeong(b + .1, K - 1, 1.3, .4, 'cat-1'); put('hiss-1', b + .05, M, .3)
for i in range(6): put(('swish-hard', 'impactPunch_medium_001', 'swish-medium', 'cloth3', 'impactPunch_medium_003', 'scratch_004')[i], b + .3 + i * .13, M if i % 3 == 1 else L, -.5 + (i % 3) * .5)
ngeong(b + .38, K - 1, 1.7, -.3, 'cat-3', .55); ngeong(b + .5, M, 1.15, .5, 'cat-2', .55); put('hiss-3', b + .5, L, -.4, .5); put('appear-poof', b + .3, M)
# 7B pipis di sepatu
amb('bird-1', '7B', -42); put('water_flow-1', p['7B'] + .15, L, -.5, 1.5, .1, .15); put('137-beep', w('7B', 'pipis'), L - 1, -.3, .35); put('drip-2', p['7B'] + 1.7, L, -.5, .35); ngeong(w('7B', 'sembarangan') + .35, M, .9, .4, 'cat-1')
# 8 rol cat
j = w('8', 'warnanya') + 1 / 30; amb('fridge-1', '8', -39); put('writing-highlighter', p['8'] + .15, M, -.3, .5); put('squish-3', p['8'] + .5, L, .2, .6); put('foley-glass-slide', p['8'] + .7, L, .4, .45, fo=.05); put('faller-1s-soft', j, L - 3, .5, .5, fo=.1); put('031-glass-break', j + .62, K, .5); put('impactGlass_medium_003', j + .62, M, .4); ngeong(p['8'] + 1.72, L, .82, -.2, 'cat-1')
# 9A klinik
amb('computerNoise_002', '9A', -38, 1); put('impactPlank_medium_003', p['9A'] + .38, M, .1); put('chain-2', p['9A'] + .42, L, .1, .4); put('165-pencil-write', p['9A'] + .8, L, .7, .8); ngeong(p['9A'] + .45, M, 1.3, .1, 'cat-2', .8); ngeong(w('9A', 'steril') + .15, L, 1.45, .1, 'cat-1')
# 9B peta
amb('forest-1', '9B', -36)
for i in range(6): put(f'footstep_grass_00{i % 5}', p['9B'] + .05 + i * .16, L, .6 - i * .2)
put('transform-shrink', w('9B', 'jauh'), M, 0, .7, fo=.1); put('pop-small-bubble', w('9B', 'berkurang') + .1, M, 0); ngeong(w('9B', 'berkurang') + .25, L, 1.2, -.3, 'cat-1')
# 10 gelas jatuh ke kamera, nguap
a = w('10', 'jatuh') - .2; amb('fridge-2', '10', -39, 3); put('foley-glass-slide', a - .5, L, .5, .5, fo=.05); put('005-whoosh-slow', a, M, .4, .8, fo=.1); put('032-glass-break', a + .8, K, .3); put('impactGlass_heavy_004', a + .8, M, .2); ngeong(p['10'] + .1, L, .88, -.2, 'cat-1'); ngeong(w('10', 'bosan') - .1, M, .72, -.1, 'cat-2', .85)
# 11 main sampai habis
h = w('11', 'habis') - 4 / 30; amb('forest-5', '11', -35)
for i in range(4): put(('089-boing', 'move-spring', '087-boing', 'move-bounce')[i], p['11'] + .1 + i * .44, L, .1 + (i % 2) * .5); put(('bell-2', 'chime-2', 'bell-4', 'chime-4')[i], p['11'] + .28 + i * .44, L - 2, .5, .35, fo=.1)
ngeong(p['11'] + .3, M, 1.2, .4, 'cat-1'); ngeong(w('11', 'tiap') + .15, M, 1.32, .4, 'cat-2', .6)
for i, x in enumerate((34, 20, 8)): put('data-decrease-short', h - x / 30, L, .7, .3, fo=.05)
put('128-power-down', h - .02, L, .6, .7, fo=.2); put('impactSoft_heavy_001', h + .05, M, .3); put('snore-1', h + .25, L, .3, .7, .05, .1, .4)
# 12 aman, ngelirik
t = w('12', 'aman'); amb('cooking-4', '12', -40, 1); dengkur(p['12'] + .02, nxt['12'] - p['12'], L, -.4, 1); put('shimmer-medium-soft', p['12'] + .15, L, .4, .9, fo=.3); put('pop-small-out', t - 14 / 30, L, -.3); put('042-correct', t, M, .5, .6, fo=.2)
# 13A main HP, kucing nongol
a = w('13A', 'asyik') + 8 / 30; amb('fridge-3', '13A', -39, 2)
for i in range(6): put(('click-tap-soft', 'click-tap-medium')[i % 2], p['13A'] + .1 + i * .19, L, -.4)
put('062-message', p['13A'] + .5, L, -.5); put('pop-large-in', a + .1, M, .6); ngeong(a + .2, M, .95, .6, 'cat-1')
# 13B lompat ke meja, nyentuh gelas
n = w('13B', 'naik') - 6 / 30; dapur(p['13B'], T, OFF - (T - p['13B']))
put('swish-medium', n + .05, M, -.2); put('impactSoft_medium_002', n + .6, K, -.2); put('impactGlass_light_002', n + .62, L, .4); ngeong(w('13B', 'meja') + .1, M, 1.0, -.2, 'cat-2', .9); put('sting-minimal-short', w('13B', 'terus'), L, 0, .7, fo=.3); put('foley-wood-slide', T - .7, L, .1, .4, fo=.1); put('glass_001', T - .17, L, .35, .15)
