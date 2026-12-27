"""Daftar bunyi episode kaki seribu. Dijalankan oleh mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(panel, kata, d=.3): return W.get(f'{panel}:{kata}', p[panel] + d)
def malam(a, b, off):
    """jangkrik. Akhir 12B menyambung ke awal 1A: klipnya satu, ujungnya tanpa fade"""
    for s, o in ((-.9, 0), (.9, .011)): put('crickets-2', a, -37, s, b - a, .002, .002 if b >= T else .06, off + o)
def langkah(t, n, dt, db=L, a=-.5, b=.5, klip=('writing-pencil-tick', 'tick_001', 'writing-pen-tick', 'tick_002', 'writing-chalk-tick')):
    """kaki-kaki kecil, geser dari kiri (a) ke kanan (b)"""
    for i in range(n): put(klip[i % len(klip)], t + i * dt + (i % 3) * .012, db - (i % 2) * 2, a + (b - a) * i / max(1, n - 1))
OFF = 6.0
malam(0, p['2A'], OFF)
# 1A bayangan di tembok, stopwatch
put('mechanical-switch-light', .02, M, -.2); put('clock_tick-1', w('1A', 'detik') + .28, M, .1, .4); put('clock_tick-2', 1.45, M, .1, .4); langkah(w('1A', 'tebak') - .25, 7, .13, L)
# 1B bingung
put('swish-soft', p['1B'], L, .3); put('096-question', p['1B'] + .3, L, .5); put('clock_tick-3', p['1B'] + .62, L, .6, .4)
put('pop-3', w('1B', 'gigit') - .1, M, -.6); put('pop-5', w('1B', 'enggak') - .1, M, .6)
# 2A kelabang keluar dari celah pintu, ngebut
amb('wind-1', '2A', -38); put('creak3', p['2A'] + .05, L, -.3, .7); langkah(p['2A'] + .75, 14, .055, M - 2, -.1, .8); put('002-whoosh-fast', w('2A', 'kenceng') - .05, M, .7)
# 2B muka kelabang, layar merah
amb('bass-rumble-long', '2B', -33); put('impact-deep-firm', p['2B'] + .02, K); put('spray-1', p['2B'] + .25, L, -.3, .5); put('drawKnife1', w('2B', 'gigitannya') - .12, M, .3); put('drip-1', w('2B', 'berbisa') + .2, L, -.5, .5, off=4.3); put('heartbeat-1', p['2B'] + .9, M, 0, .6)
# 3 kaki seribu santai
amb('forest-2', '3', -37); langkah(p['3'] + .1, 9, .21, L, -.6, .5); put('slime_000', p['3'] + .45, L, -.7, .9); put('slime_001', p['3'] + 1.35, L, .6, .8)
put('foley-plastic-slide', w('3', 'melingkar'), M, 0); put('move-spring', w('3', 'melingkar') + .55, L, .1); put('037-ding', w('3', 'kaki') - .12, M, .2); put('pop-small-bubble', w('3', 'kaki') + .1, L, .4)
# 4 lega, diambil
amb('forest-1', '4', -37); put('breath-3', w('4', 'lega') - .05, M, .2, .8); put('cloth1', w('4', 'ambil') - .3, M, -.4); put('foley-fabric-touch', w('4', 'ambil') + .1, L, .2); langkah(w('4', 'pakai'), 6, .12, L, .1, .6)
# 5A jangan, layar merah
put('045-wrong', p['5A'] + .02, K); put('impact-deep-hard', p['5A'] + .02, K); put('gasp-2', p['5A'] + .06, L, -.3); put('076-alarm', p['5A'] + .1, L, .5, .5, fo=.15)
# 5B badan transparan, kulit perih
amb('fridge-2', '5B', -38); put('digital-scan-clear', p['5B'] + .02, M, -.3); put('slime_001', w('5B', 'cairannya') + .05, L, 0); put('drip-2', p['5B'] + .85, M, -.4, .6); put('drip-3', p['5B'] + 1.25, L, .4); put('frying_sizzle-1', w('5B', 'kulit') - .05, M, .1, .95, .05, .25); put('drip-4', w('5B', 'perih') + .05, L, -.2, .5)
# 6 kertas, dilempar ke pagar tanaman
amb('forest-3', '6', -34); put('foley-paper-touch', p['6'] + .06, M, -.2); put('bird-2', p['6'] + .45, L, .8, .8); put('paper-2', w('6', 'kertas') - .05, L, -.1, .5)
b = w('6', 'buang'); put('swish-medium', b - .05, M, -.2); put('091-slide-whistle', b + .1, L - 2, -.4, .5, fo=.12); put('leaves-2', b + .64, M, -.7); put('pop-medium-bubble', b + .7, L, -.6)
# 7A besoknya, bertiga
amb('forest-4', '7A', -35); put('rooster-2', p['7A'] + .02, L, .7, 1.2, fo=.2); langkah(p['7A'] + .15, 13, .13, L, -.7, .6); put('087-boing', w('7A', 'lagi') + .12, L, .2)
# 7B banjir
amb('rain-2', '7B', -31); put('thunder-1', p['7B'] + .02, M, -.4, 1.2, fo=.3); put('water_flow-1', p['7B'] + .2, L, .2, 1.4, .1, .2); put('bubbles-2', w('7B', 'kebanjiran') + .05, M, -.3, .8); put('splash-2', w('7B', 'hujan') + .05, L, .4, .7)
# 8 dibiarin, ngopi
amb('forest-1', '8', -37, 5); put('drink-2', p['8'] + .05, M, .4, .7); langkah(p['8'] + .5, 8, .17, L, -.7, .2); put('porcelain-1', w('8', 'gak'), L, .5); put('snore-1', w('8', 'gigit') + .15, L - 2, -.6, .6, fo=.2)
# 9 kelabang nerkam, layar merah
amb('bass-rumble-long', '9', -32, 1); put('creak2', p['9'] + .1, L, -.6, .7); h = w('9', 'kelabang')
put('reverse-whoosh-short-strong', h - .04, M, 0, peak=True); put('cinematic-slam-big', h - .04, K, 0, 1.1, fo=.4); put('roar-3', h + .1, L, .2, .7, fo=.2); put('heartbeat-2', h + .55, M); put('knifeSlice', w('9', 'makan') - .05, L, .5)
# 10 warung kelabang
amb('crowd-1', '10', -39, 5); put('props-shop-bell', p['10'] + .03, M, .7, .8); put('drawKnife2', p['10'] + .4, L, .5)
for i, t in enumerate((.95, 1.35, 1.75)): put(f'impactPlate_light_00{i}', p['10'] + t, M, -.6 + i * .6); put(f'pop-{i + 1}', p['10'] + t + .06, L, -.6 + i * .6)
put('dishes-2', w('10', 'makin') - .05, L, -.5, .6); put('106-coin', w('10', 'makanan') - .08, L, .3); put('drawKnife3', w('10', 'kelabang') + .25, M, -.2)
# 11A celah ditutup
amb('wind-2', '11A', -37); put('mechanical-slider-heavy', w('11A', 'tutup') - .1, M, .4); put('impactPlank_medium_001', w('11A', 'pintu') + .1, M, -.4); put('mechanical-latch-heavy', w('11A', 'pintu') + .28, L, -.3)
# 11B pojok dikeringin
amb('fridge-1', '11B', -38); put('props-drip', p['11B'] + .03, M, .4); put('squish-1', p['11B'] + .22, M, -.2); put('cloth3', p['11B'] + .55, M, .1); put('squish-4', p['11B'] + .85, L, -.3); put('shimmer-short-bright', w('11B', 'lembab') + .05, L, .3)
# 12A malam lagi, 12B balik ke tembok
malam(p['12A'], T, OFF - (T - p['12A'])); put('owl-1', p['12A'] + .05, L, -.7, .9); put('foley-fabric-slide', p['12A'] + .7, L, .3); put('gasp-1', w('12A', 'ada') + .05, L, 0); langkah(w('12A', 'jalan') - .1, 9, .11, L, -.6, .8); put('riser-1s-soft', nxt['12A'] - 1, L)
put('mechanical-switch-light', p['12B'] + .02, M, -.2); langkah(p['12B'] + .25, 6, .14, L); put('swish-soft', w('12B', 'nebak') - .05, L, .2); put('clock_tick-4', w('12B', 'cuma') + .02, M, .1, .4)
