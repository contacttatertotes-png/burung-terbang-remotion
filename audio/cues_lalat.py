"""Daftar bunyi episode lalat. Dijalankan oleh mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(panel, kata, d=.3): return W.get(f'{panel}:{kata}', p[panel] + d)
def warung(a, b, off):
    """dapur warung + lalat jauh. Akhir 13B menyambung ke awal 1: klipnya satu, ujungnya tanpa fade"""
    for s, o in ((-.9, 0), (.9, .011)): put('cooking-4', a, -38, s, b - a, .002, .002 if b >= T else .06, off + o)
FXREL_EPISODE = 5.9  # lebih kenceng dari biasanya (7.5), pemilik: suara lalat kurang
NAIK = 1
def _rata():
    """dengung panjang yang volumenya rata: cuma bagian keras dari dua rekaman lalat, disambung halus"""
    pot = []
    for n in ('bee-1', 'bee-2'):
        w = load(n); h = 480; e = np.sqrt(np.convolve((w ** 2).mean(1), np.ones(4800) / 4800, 'same')) + 1e-9; k = e > e.max() * .22
        a = None
        for i in range(0, len(w), h):
            if k[i] and a is None: a = i
            if a is not None and (not k[i] or i + h >= len(w)):
                if i - a > 9600: pot.append((w[a:i] / e[a:i, None]).astype('float32'))
                a = None
    x = 2400; o = pot[0]
    for q in pot[1:] * 2: u = np.linspace(0, 1, x)[:, None] ** .5; o = np.concatenate([o[:-x], o[-x:] * u[::-1] + q[:x] * u, q[x:]])
    return o / np.sqrt((o ** 2).mean())
RATA = _rata()
def dengung(t, d, db=L, pan=0., klip='bee-1', off=0., fi=.06, fo=.12, ke=None):
    """lalat terbang; ke = pan akhir (terbang melintas). klip cuma menggeser titik mulai"""
    i = int(round(t * SR)); m = min(int(round(d * SR)), N - i); a = int(round((off + (2.5 if klip == 'bee-2' else 0)) * SR)) % (len(RATA) - m); w = RATA[a:a + m] * 10 ** ((db + NAIK) / 20)
    p1, p2 = min(int(fi * SR), m), min(int(fo * SR), m); g = np.ones(m); g[:p1] *= np.linspace(0, 1, p1); g[m - p2:] *= np.linspace(1, 0, p2)
    th = (np.linspace(pan, pan if ke is None else ke, m) + 1) * np.pi / 4
    bus[i:i + m] += (w * g[:, None] * np.stack([np.cos(th), np.sin(th)], 1) * 2 ** .5).astype('float32'); used.append(('dengung', t, db + NAIK))
NYALA = T - 17 / 30  # lampu nyala lagi di 13B
OFF = 1.0
warung(0, p['2'], OFF)
dengung(0, 1.0, L, -.6, 'bee-1', 1.2, .002, .3)  # sambungan dari akhir 13B
dengung(1.9, .5, L - 2, -.6, 'bee-2', 1.5); dengung(w('1', 'padang') - .1, .55, L, -.6, 'bee-1', 2.5)
# 1 makan, lalat gosok-gosok kaki
put('dishes-1', .12, L, .5, .8, fo=.2); put('eat-1', .55, L, .1, .5, fo=.1); put('scratch_001', 1.15, L, -.6); put('scratch_003', 1.45, L, -.6); put('scratch_002', 1.75, L, -.6); put('question_001', w('1', 'pas') - .1, L, -.2); put('porcelain-2', w('1', 'nasi'), L, .5)
# 2 tepok, kabur
t = w('2', 'tepok') + 4 / 30; amb('cooking-4', '2', -39, 3)
put('reverse-whoosh-short-strong', t - .03, L, .4, peak=True); put('slap-1', t, K, 0); put('impactPunch_medium_001', t, M, 0); dengung(t - .1, 1.0, M, -.2, 'bee-1', .3, fo=.35, ke=-.5); dengung(w('2', 'kabur') + .3, .75, L - 1, -.5, 'bee-1', 1.3, fi=.2); put('phaseJump3', t - .08, L - 2, -.4); put('sting-playful-short', w('2', 'kabur'), L, 0, .9, fo=.3)
# 3A mata kebuka
amb('fridge-2', '3A', -38); put('swish-soft', p['3A'] + .02, L); put('cinematic-drum-big', p['3A'] + .3, M, 0, 1.0, fo=.4); put('transform-stretch', p['3A'] + .28, L, 0); put('shimmer-short-bright', w('3A', 'mata') + .25, L, .3); put('click-snap-soft', p['3A'] + 1.48, L, -.3); put('digital-scan-clear', w('3A', 'nangkep'), L, .3)
dengung(p['3A'] + .02, .7, L, -.3, 'bee-2', .8, fo=.3); dengung(w('3A', 'gerakan') - .15, .6, L, .4, 'bee-1', 1.2)
# 3B jepretan empat kali
a, b = p['3B'] + 1 / 30, w('3B', 'kali'); amb('fridge-3', '3B', -39)
for i in range(4): put(('camera-1', '081-camera-shutter', 'camera-2', '082-camera-shutter')[i], max(p['3B'] + .02, p['3B'] + (5 + (17 - 5) * i / 3) / 30), M if i else L, -.4 + i * .3)
put('037-ding', b, M, .5); put('impact-light-firm', b + .02, L, .5); put('snore-2', w('3B', 'mata') - .05, L, .2, .8, fo=.2)
# 4 slow motion
amb('wind-4', '4', -35); put('141-downlifter', p['4'] + .02, L, 0); put('whoosh-slow-soft', p['4'] + .5, M, .2); put('drink-4', p['4'] + 1.25, L, .1); put('ice-2', p['4'] + 1.6, L, .2, .5, fo=.1); put('bass-808-long', w('4', 'kayak') - .05, L, 0, 1.0, fo=.4); put('drink-1', w('4', 'motion'), L, .1, .6, fo=.1)
dengung(p['4'] + .05, .8, L - 1, 0, 'bee-2', 2.4, fo=.4); put('bee-3', w('4', 'dia'), L - 1, 0, 1.0, .2, .3, .3)
# 5 merah, lalu loncat
r, j = w('5', 'ancang-ancang') - 10 / 30, w('5', 'lompat'); amb('fridge-1', '5', -38)
put('whoosh-medium-soft', p['5'] + .1, L, .6); put('twig_snap-1', w('5', 'kena'), L, -.2); put('impact-deep-hard', r, K); put('076-alarm', r + .1, L, .4, .6, fo=.15); put('heartbeat-1', r + .05, M, 0, .75); put('mechanical-ratchet-light', r + .25, M, -.2, .6, fo=.1); put('reverse-whoosh-medium-strong', j + .02, L, .3, peak=True)
put('089-boing', j + .02, M, -.2); dengung(j + .1, nxt['5'] - j - .1, M, -.4, 'bee-2', .5); put('clap-1', j + .3, K, .4); put('impactSoft_heavy_001', j + .3, M, .4); put('022-hit-low', j + .3, L, .4)
# 6A kibas tangan di luar
u = w('6A', 'usir'); amb('forest-2', '6A', -34); dengung(p['6A'] + .05, u - p['6A'], L, .6, 'bee-1', 1.5); put('bird-3', p['6A'] + .3, L, -.7, .8); put('breath-2', w('6A', 'pikir') + .1, L, -.2, .7, fo=.2)
for i in range(4): put(('swish-medium', '009-swish', 'swish-soft', '010-swish')[i], u - .1 + i * .19, M if i < 2 else L, .3 + .2 * (i % 2))
put('005-whoosh-slow', u + .15, L, .8, .5, fo=.2)
# 6B jam semenit, balik ke hidung
bl = w('6B', 'balik'); amb('forest-2', '6B', -35, 4); put('time-clock-fast', p['6B'] + .05, M, .5, .95, fo=.05); put('bell-1', w('6B', 'semenit') + 8 / 30, L, .5, .6, fo=.3); dengung(bl - .5, .78, M - 3, .3, 'bee-2', 2); put('pop-small-in', bl + .28, M, 0); put('scratch_004', bl + .42, L, 0); put('notification-failure-wobble', bl + .45, L, -.2, .6, fo=.2)
# 7 dendam dicoret, ganti serbet
d, n = w('7', 'dendam'), w('7', 'nyari') - 6 / 30; amb('fridge-2', '7', -38)
put('179-gong', p['7'] + .08, M, 0, 1.2, fo=.5); put('roar-3', w('7', 'ternyata') + .25, L - 2, 0, .8, fo=.3); put('writing-marker-draw', d + .06, M, -.2, .3); put('writing-marker-tick', d + .24, M, .2); put('046-wrong', d + .3, L, 0, .4, fo=.1)
put('appear-poof', n, M, 0); put('cloth3', n + .06, L, -.1); put('drawKnife2', n + .16, L, .5); put('dishes-2', n + .34, L, -.4); put('036-ding', w('7', 'makan') + .1, L, .2); put('eat-3', w('7', 'makan') + .3, L, 0, .6, fo=.1)
dengung(p['7'] + .9, .6, L, .3, 'bee-1', 2); dengung(n, 1.0, L, -.2, 'bee-2', 1.2, fo=.3)
# 8 garam, protein, nyelup
g, q, m = w('8', 'garam'), w('8', 'protein-nya'), w('8', 'dan') - 6 / 30; c = max(m + 18 / 30, w('8', 'nyicipinnya')); amb('fridge-3', '8', -39)
put('drip-1', p['8'] + .03, M, -.4, .6); put('drip-3', p['8'] + .22, L, .4, .6); put('sprinkle-1', g - .05, L, -.4, .7, fo=.15); put('pop-medium-in', g - .08, M, -.4); put('pop-medium-bubble', q - .08, M, .4); put('slime_001', q + .1, L, .4, .6, off=.7)
put('transform-morph', m + .02, L, .2, .7, fo=.1); dengung(m, .6, L, -.7, 'bee-1', 3); put('props-splash', c + .1, M, .5, .7, fo=.2)
for i in range(4): put(f'tone-step-{i + 1}', c + .28 + i * .13, L, .4 - i * .15)
put('shimmer-medium-soft', w('8', 'kaki') + .05, L, .2, .9, fo=.3); put('pepSound2', w('8', 'kaki') + .2, L - 2, -.2)
# 9 tong sampah, kuman, merah
s, a = w('9', 'sampah'), w('9', 'kaki'); amb('wind-2', '9', -38)
for x, o, i in ((-.7, .2, 0), (.7, 1.8, 1)): dengung(p['9'] + .02, s - p['9'] - .1, L - 1, x, ('bee-1', 'bee-2')[i], o)
put('squish-1', p['9'] + .25, L, -.2); put('impactTin_medium_002', w('9', 'masalahnya') + .1, L, -.2); put('swish-hard', a - .1, L, .5); put('impactGlass_light_001', a + .22, M, .5)
for i in range(5): put(('pop-1', 'bubbles-5', 'pop-3', 'pop-large-bubble', 'pop-5')[i], a + .2 + i * .2, L, (.2, .8, .3, .7, .5)[i])
put('squish-2', w('9', 'nginjek') + .02, M, -.2); put('impact-deep-firm', s - 5 / 30, K); put('sting-bold-short', s - .1, L, 0, .8, fo=.3); put('heartbeat-2', s + .1, M); put('bass-rumble-long', s - .1, -31, 0, nxt['9'] - s + .1, .05, .1)
# 10 bidikan, pindah, plak
x, h = w('10', 'lalatnya'), w('10', 'kaburnya'); amb('fridge-1', '10', -38, 3)
put('135-beep', p['10'] + .28, L, .4, .25); put('digital-process-clear', p['10'] + .4, L, .4, .4, fo=.1); put('045-wrong', x + .02, M, .4, .45, fo=.1); put('writing-highlighter', x, L, .4, .3)
put('swipe-medium-soft', x + .4, L, 0); put('042-correct', x + .5, M, -.4, .7, fo=.2)
for i in range(5): put(('tick_001', '072-tick', '074-tick', 'tick_002', '075-tick')[i], x + .62 + i * .12, L, .3 - i * .18)
dengung(h - .25, .28, M, 0, 'bee-1', 2.2); put('reverse-whoosh-short-soft', h - .02, L, 0, peak=True); put('impactPlank_medium_002', h, K, -.3); put('clap-2', h, M, -.3); put('impactPunch_heavy_002', h, L, -.3)
for i in range(3): put(('bird-1', 'chime-2', 'bird-2')[i], h + .16 + i * .15, L, (-.6, -.3, 0)[i], .3, fo=.08)
dengung(p['10'] + .02, .6, L, .4, 'bee-2', 1.5, fo=.25)
# 11A tombol, kipas nyala
k = w('11A', 'nyalakan') + 2 / 30; amb('cooking-4', '11A', -39, 5); put('foley-fabric-slide', k - .45, L, 0, .4); put('mechanical-switch-heavy', k, K, .4); put('125-power-up', k + .08, L, .5, .9, fo=.2)
for y in (.5, .55): put('fridge-1', k + .1, -29, y, nxt['11A'] - k - .1, .5, .06, 2)
put('wind-3', k + .35, L, .2, nxt['11A'] - k - .35, .3, .1); put('breath-1', w('11A', 'kipas') + .25, L, -.4, .7, fo=.2)
# 11B lawan angin, mental
v = w('11B', 'lawan'); amb('wind-4', '11B', -26, 3); amb('fridge-1', '11B', -33, 3); dengung(p['11B'] + .03, v - p['11B'] + .2, M, -.1, 'bee-2', 1)
put('move-spring', p['11B'] + .5, L, -.2); put('cloth4', w('11B', 'susah'), L, -.3); put('spring-5', w('11B', 'terbang'), L, -.2, .5, fo=.1)
put('whoosh-fast-hard', v + .15, M, -.4); put('faller-1s-strong', v + .1, M, -.7, .9, fo=.3); put('098-bonk', v + .95, L, -.9)
# 12 tenang
amb('cooking-4', '12', -38, 2); amb('fridge-1', '12', -35, 5); put('shimmer-medium-bright', p['12'] + .1, L, .2, .9, fo=.3); put('eat-2', w('12', 'aman') + .25, L, .2, .6, fo=.1); put('dishes-3', w('12', 'makan') - .2, L, .4); put('tone-ding-mid', w('12', 'tenang') - .05, L, -.3, .6, fo=.3); put('eat-5', w('12', 'tenang') + .1, L, .2, .4, fo=.1)
# 13A mati lampu, kipas melambat
e, z = w('13A', 'mati'), w('13A', 'berhenti'); amb('crickets-2', '13A', -39)
for y in (-.5, .5): put('fridge-1', p['13A'], -30, y, e - p['13A'], .002, .02, 7)
put('mechanical-switch-light', e - .01, M, 0); put('digital-power-down', e, M, 0); put('128-power-down', e + .06, M, -.4); put('gasp-1', e + .28, L, .2)
q, dt = e + .3, .13
i = 0
while q < z + .1: put(('tick_001', '073-tick', 'tick_002')[i % 3], q, L, -.5); q += dt; dt *= 1.18; i += 1
put('creak1', z - .1, L, -.5, .5, fo=.1); put('click-latch-soft', z + .22, L, -.5)
# 13B mata merah, lampu nyala, sambung ke awal
for y, o in ((-.9, 0), (.9, .011)): put('crickets-2', p['13B'], -42, y, NYALA - p['13B'], .05, .05, .2 + o)
mt = p['13B'] + 7 / 30; tr = min(w('13B', 'terus'), NYALA - 14 / 30)
put('sting-minimal-short', mt, M, .6, .9, fo=.3); put('pop-large-in', mt, L, .6); put('drip-2', p['13B'] + .05, L, 0, .4); put('heartbeat-1', mt + .35, L, 0, .6); put('scratch_005', mt + .5, L - 2, .6)
dengung(mt, tr - mt, L, .6, 'bee-2', .4); dengung(tr - .1, NYALA - tr + .1, M, .1, 'bee-1', 1.0); put('whoosh-medium-medium', tr, L, .2)
put('064-toggle', NYALA, M, 0); put('electric-1', NYALA + .02, L - 2, .2, .22, fo=.05); put('pop-small-out', NYALA + .12, L, -.6); put('notification-failure-pluck', NYALA + .16, L, 0, .35, fo=.1)
warung(NYALA, T, OFF - (T - NYALA))
dengung(NYALA, T - NYALA, L, -.6, 'bee-1', 1.2 - (T - NYALA), .03, .002)
