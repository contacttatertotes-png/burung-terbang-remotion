"""Daftar bunyi episode kasuari. Dijalankan mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    """waktu kata, atau cadangan (detik dari awal panel) kalau katanya kedengeran beda"""
    return W.get(f'{no}:{kata}', P[no] + cad)
def langkah(no, jenis, jeda, db=L, a=0., pan0=0., pan1=0., z=None):
    n = int(((z or nxt[no]) - p[no] - a) / jeda)
    for i in range(n): put(f'footstep_{jenis}_00{i % 5}', p[no] + a + i * jeda, db, pan0 + (pan1 - pan0) * i / max(1, n - 1))
def derap(no, jeda, db=M, a=0., pan=0.):
    """kaki kasuari: berat dan empuk"""
    n = int((nxt[no] - p[no] - a) / jeda)
    for i in range(n): put(('impactSoft_medium_000', 'impactSoft_medium_002', 'impactSoft_medium_004')[i % 3], p[no] + a + i * jeda, db, pan)
def teriak(t, db, pan=0., d=.45, off=.38, nada=1.):
    """pelan dan pendek, biar nggak rebutan sama VO waktu didubbing otomatis. nada < 1 = suara lebih berat"""
    n = 'scream-1'
    if nada != 1 and 'bus' in globals():
        a = load(n); n = f'teriak-{nada}'; q = np.arange(0, len(a) - 1, nada); sf.write(f'{tmp}/{n}.wav', np.stack([np.interp(q, np.arange(len(a)), a[:, c]) for c in (0, 1)], 1), SR); off /= nada
    put(n, t, db, pan, d, .02, .25, off)
# 1 jalan sendirian, mata muncul di pakis
amb('forest-1', '1A', -33); langkah('1A', 'grass', .46, M, .05, -.2, -.1); put('bird-2', .3, -31, .8, .6); put('leaves-2', .72, M, .6, .6); put('twig_snap-1', 1.0, M, .6); put('cloth3', .5, L, -.2); put('riser-1s-soft', 1.35, L, .4)
# 2 kasuari keluar dari pakis, muka panik (bahaya)
t = p['1B']; g = w('1B', 'ada', .66) - .04; amb('forest-1', '1B', -34, 3); put('leaves-1', g - .3, K, .6, .5); put('reverse-whoosh-short-strong', g, M, .4, peak=True); put('impact-deep-soft', g, M); teriak(g + .03, -24, -.2, .55); put('roar-2', g + .5, -30, .6, .4, off=.2); put('wing_flap-1', g + .3, L, .6); put('foley-fabric-touch', g + .14, L, -.3)
# 3 dikejar
t = p['1C']; amb('wind-1', '1C', -35, 1); put('whoosh-fast-hard', t, M, -.3); derap('1C', .262, M, .05, -.5); langkah('1C', 'grass', .273, L, .1, .5, .6); put('breath-2', t + .3, M, .5); put('roar-5', t + .62, M, -.6); put('leaves-3', t + .85, L, -.7, .4)
# 4 air terjun, kenalan
t = p['2A']; amb('water_flow-1', '2A', -30); put('swish-medium', t + .02, L, -.4); put('chicken-1', t + .55, L, .1, .5); put('foley-fabric-touch', t + .95, L, .1); put('036-ding', w('2A', 'kaswari', .92) + .5, L, .3); put('drip-1', t + 1.2, L, -.7, .4, off=4.3); put('splash-3', t + .15, -31, -.6, .5)
# 5 dataran tinggi, tinggi badan diukur
t = p['2B']; amb('wind-2', '2B', -34); put('data-bar-grow', t + .22, M, .5, .5); put('051-pop', t + .6, M, .6); put('foley-wood-touch', t + .72, L, .6); put('sheep-1', t + .1, -32, -.8, .6); put('cloth4', t + .9, L, -.3)
# 6 loncat tapi sayap kecil
t = p['2C']; amb('wind-4', '2C', -34, 2); put('spring-1', t + .05, L, 0); put('spring-4', t + .5, L, .1)
for i in range(4): put(('cloth1', 'cloth2', 'foley-fabric-slide', 'cloth3')[i], t + .1 + i * .24, L, (-.2, .2)[i % 2], .2)
put('bird-4', t + .15, -30, .7, .6); put('wing_flap-2', t + .75, L, .8); put('116-fall-tone', w('2C', 'terbang', .48) + .42, L, 0, .5); put('impactSoft_medium_001', t + .97, M)
# 7 tatapan dari deket
t = p['3A']; amb('forest-3', '3A', -35); put('move-zoom-in', t + .02, L); put('sting-minimal-short', w('3A', 'remehin', .6) + .3, M); put('snore-2', t + .1, L, .1, .6, off=1.4); put('scratch_002', t + .85, L, -.3, .3)
# 8 ngebut ke arah kamera
t = p['3B']; amb('forest-3', '3B', -35, 2); derap('3B', .22, M, .03); put('whoosh-3', t + .1, M, -.4, .8); put('leaves-4', t + .5, L, .7, .5); put('spray-2', t + .7, L, -.5, .4); put('riser-1s-strong', t + .8, L, 0, .85); put('breath-1', t + .3, L, .2, .4)
# 9 garis start
t = p['4A']; amb('forest-5', '4A', -35); put('creak2', t + .1, L, -.4, .5); put('foley-fabric-touch', t + .4, L, .4); put('impactWood_light_002', t + .02, L, -.4); put('time-stopwatch', t + .75, L, .4, .7); put('chicken-3', t + 1.2, L, -.4, .4, off=1.1); put('footstep_carpet_001', t + .5, L, .4); put('135-beep', t + 1.55, L, .2, .25)
# 10 garis finis, kalah
t = p['4B']; amb('forest-5', '4B', -35, 2); derap('4B', .24, M, .02, .4); put('whoosh-medium-hard', t + .1, M, .3); put('cloth1', t + .3, L, .6); put('046-wrong', w('4B', 'kalah', .44) + .32, M, -.4); put('breath-3', t + .5, L, -.5, .5)
# 11 kaki raksasa
t = p['5A']; put('bass-rumble-short', t, M, 0, nxt['5A'] - t, .03, .08); amb('forest-4', '5A', -35); put('impact-heavy-soft', t + .28, K); put('impactSoft_heavy_002', t + .86, K); put('impact-deep-firm', t + 1.3, M, 0, .22); put('leaves-5', t + .4, L, .6, .5); put('twig_snap-2', t + .5, L, -.5)
# 12 kaki dari deket, panah
t = p['5B']; put('fridge-2', t, -38, 0, nxt['5B'] - t, .05, .06); put('foley-plastic-touch', t + .05, L); put('scratch_001', t + .3, L, -.3, .3); put('pop-large-out', t + .95, M, .4); put('shimmer-short-soft', w('5B', 'dalam', 1.26) + .05, L, .3, .6); put('arrow-1', t + .9, L, .4, .4, off=1.1); put('054-click', t + 1.5, L)
# 13 kaca pembesar, cakar berkilau
t = p['6A']; put('fridge-3', t, -38, 0, nxt['6A'] - t, .05, .06); put('foley-glass-touch', t + .06, M, -.2); put('pop-medium-in', t + .12, M); put('drawKnife1', w('6A', 'panjang', 1.05) + .02, K, .3); put('shimmer-short-bright', w('6A', 'panjang', 1.05) + .2, L, .4, .6); put('foley-glass-slide', t + .75, L, -.3); put('transform-stretch', t + 1.0, L, .2, .6)
# 14 mirip belati
t = p['6B']; put('fridge-1', t, -38, 0, nxt['6B'] - t, .05, .06); put('impactPlank_medium_003', t + .02, M); put('050-pop', t + .55, L); put('drawKnife2', t + .62, K, .5); put('impactMetal_light_002', t + 1.0, M, .5); put('drawKnife3', w('6B', 'belati', 1.4) + .1, M, .4); put('writing-chalk-tick', t + .3, L, -.3)
# 15 tendangan (bahaya)
t = p['7A']; g = w('7A', 'nendang', 1.01); amb('forest-2', '7A', -35); put('impactSoft_medium_003', t + .12, L, -.3); put('pig-3', t + .45, L, -.3, .5); put('whoosh-fast-medium', g - .16, M, -.2); put('boom-hit-soft', g + .02, K); put('wood_chop-1', g + .02, K, .4, .5); put('impactWood_heavy_002', g + .05, M, .4); put('twig_snap-2', g + .1, M, .6, off=.2); put('impactWood_light_004', g + .34, L, .7); put('impactWood_light_001', g + .5, L, .4)
# 16 bekas cakar
t = p['7B']; amb('forest-2', '7B', -35, 3); put('gasp-1', t + .06, L, .4); put('creak3', t + .3, L, -.5, .5); put('foley-fabric-slide', t + .75, L, .4); put('scratch_002', t + .55, L, -.4, .3); put('heartbeat-1', t + 1.0, M, 0, .7); put('leaves-5', t + 1.3, L, .6, .4)
# 17 mikir
t = p['8A']; amb('crickets-4', '8A', -36); put('swish-soft', t + .02, L, -.4); put('095-question', t + .7, L, .4, .6); put('052-pop', t + .68, M, .4); put('scratch_003', t + 1.1, L, -.2, .3); put('foley-fabric-slide', t + .3, L, -.3); put('footstep_grass_002', t + 1.7, L, .3); put('duck-2', t + 2.2, L, .5, .45, off=1.15); put('crow-1', t + 1.45, -32, .8, .5)
# 18 ternyata pemalu
t = p['8B']; g = w('8B', 'pemalu', 1.02); amb('forest-5', '8B', -34); put('leaves-2', t + .1, L, .3, .5); put('owl-1', t + .5, -31, -.7, .7); put('chicken-1', t + .72, L, .3, .4); put('squish-2', g + .02, L, .3); put('swish-medium', g + .06, M, .5); put('footstep_carpet_003', g + .3, L, .5); put('twig_snap-1', t + .9, L, -.4)
# 19 kalem lalu galak
t = p['9A']; g = w('9A', 'galak', 1.92) - .12; amb('wind-4', '9A', -35, 8); put('bird-5', t + .1, -30, .6, .6, off=1.8); put('shimmer-medium-soft', t + .15, L, 0, 1.); put('foley-fabric-touch', t + .8, L, -.2); put('reverse-whoosh-short-soft', g, M, 0, peak=True); put('drum-4', g + .02, K); put('roar-1', g + .12, M, 0, .5); put('footstep_grass_004', t + 1.2, L, .3)
# 20 lempar pisang
t = p['9B']; amb('ocean_wave-1', '9B', -34)
for i, c in enumerate(('swipe-fast-firm', 'swipe-medium-firm')): put(c, t + .12 + i * .95, M, -.4)
put('squish-3', t + .62, M, .3); put('chop_food-4', t + .8, M, .4, .2, peak=True); put('chop_food-6', t + 1.55, M, .4, .2, peak=True); put('chicken-3', t + .35, L, .5, .35, off=1.1); put('foley-wood-touch', t + 1.25, L, -.6)
# 21 nyamperin meja
t = p['10A']; amb('crickets-2', '10A', -35, 4); derap('10A', .34, M, .05, -.2); put('impactPlate_light_002', t + .82, M, .3); put('eat-2', t + .98, M, .3, .3, peak=True); put('impactWood_medium_002', t + .76, L, .2); put('dishes-1', t + 1.1, L, .4, .35, off=.95)
# 22 nagih, orangnya panik (bahaya)
t = p['10B']; g = w('10B', 'nagih', .16) + .1; amb('crickets-2', '10B', -35, 6); put('whoosh-medium-medium', t + .02, L, -.6)
for i in range(4): put(('impactWood_light_000', 'impactWood_light_003', 'click-clap-firm', 'click-clap-medium')[i], t + .12 + i * .42, L, -.5)
put('impact-medium-hard', g, M, 0, .4); teriak(g + .04, -24, .3, .55, nada=.8); put('roar-3', t + 1.0, L, -.5, .5); put('swish-soft', g + .1, L, .4); put('pig-2', t + 1.4, L, -.6, .4)
# 23 jangan lempar
t = p['11A']; g = w('11A', 'lempar', .88); amb('forest-4', '11A', -35, 4); put('swish-soft', t + .05, L, .3); put('foley-plastic-slide', t + .3, L, .2); put('029-stamp', g - .02, M); put('error_004', g + .3, L, 0, .4); put('chicken-1', t + 1.25, L, -.5, .4); put('squish-1', t + .55, L, .3)
# 24 masuk tas
t = p['11B']; amb('forest-4', '11B', -35, 7); put('props-zip', t + .05, M, .1, .5); put('dropLeather', t + .92, M, .1); put('cloth2', t + .5, L, .2); put('043-correct', t + 1.08, L, .3, .3); put('footstep_grass_001', t + .3, L, -.4)
# 25 mundur di pantai
t = p['12A']; amb('ocean_wave-1', '12A', -31, .3); langkah('12A', 'snow', .44, M, .12, .2, .5); put('seagull-4', t + .2, -31, -.8, .6); put('digital-blip-subtle', t + .5, L, .5); put('072-tick', t + .9, L, .6, .2); put('duck-1', t + 1.25, L, -.5); put('cloth4', t + 1.5, L, .4)
# 26 jaga jarak dari atas
t = p['12B']; amb('ocean_wave-4', '12B', -31, .4); put('transform-stretch', t + .3, M, 0, .5); put('073-tick', t + .72, L, .5); put('footstep_snow_002', t + .1, L, .4); put('footstep_snow_004', t + .5, L, .5); put('038-ding', w('12B', 'jarak', .56) + .3, L)
# 27-28 pertanyaan penutup: sepi, biar pertanyaannya jelas
amb('forest-2', '13A', -36, 2); put('impactTin_medium_001', p['13A'] + .5, L, .3); put('swish-soft', p['13A'] + .3, -30, .2)
amb('forest-2', '13B', -36, 1); put('dishes-2', p['13B'] + .05, -30, .3, .35)
