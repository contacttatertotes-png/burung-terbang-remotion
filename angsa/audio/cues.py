"""Daftar bunyi episode angsa. Dijalankan mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    """waktu kata, atau cadangan (detik dari awal panel) kalau katanya kedengeran beda"""
    return W.get(f'{no}:{kata}', P[no] + cad)
def langkah(no, jenis, jeda, db=L, a=0., pan0=0., pan1=0., z=None):
    n = int(((z or nxt[no]) - p[no] - a) / jeda)
    for i in range(n): put(f'footstep_{jenis}_00{i % 5}', p[no] + a + i * jeda, db, pan0 + (pan1 - pan0) * i / max(1, n - 1))
def honk(t, db=M, pan=0., d=.42, off=.75): put('seagull-1', t, db, pan, d, .01, .08, off)  # kedeteksi "goose, honk"
def telapak(no, jeda, db=L, a=0., pan0=0., pan1=0.):
    """kaki angsa berselaput: tepukan basah kecil"""
    n = int((nxt[no] - p[no] - a) / jeda)
    for i in range(n): put(('squish-1', 'squish-3', 'squish-5')[i % 3], p[no] + a + i * jeda, db, pan0 + (pan1 - pan0) * i / max(1, n - 1), .16)
# 1 angsa ngadang: sayap ngembang, desis, honk
amb('wind-4', '1A', -35, 6); put('whoosh-medium-hard', .04, M); put('wing_flap-1', .1, K, -.3); put('hiss-1', .3, M, .2); honk(.98, K, 0, .6); put('leaves-1', .55, L, .6); put('drum-4', .12, M); put('cloth3', 1.62, L, -.4); put('bird-2', 1.5, -32, .8, .5)
# 2 dua orang kaget
amb('forest-2', '1B', -35); langkah('1B', 'concrete', .2, L, 0, .3, .2, p['1B'] + .5); put('foley-plastic-touch', p['1B'] + .42, L, .4); put('gasp-1', p['1B'] + .56, M, .2); put('hiss-3', p['1B'] + .95, L, -.5); put('foley-fabric-touch', p['1B'] + 1.2, L, .5)
# 3 kabur
amb('wind-1', '2', -35, 1); put('whoosh-fast-hard', p['2'], M, -.2)
for i in range(6): put(f'footstep0{i}', p['2'] + .06 + i * .224, M, .2)
telapak('2', .19, L, .25, -.7, -.4); put('breath-2', p['2'] + .8, L, .3); put('hiss-2', p['2'] + .4, L, -.6); put('duck-1', p['2'] + 1.15, L, -.6)
# 4 berhenti megang sarung
amb('forest-3', '3A', -36); put('scratch_002', p['3A'] + .02, L, 0, .3); put('impactSoft_medium_001', p['3A'] + .12, M); put('foley-fabric-slide', p['3A'] + .5, M, -.2); put('sting-minimal-short', w('3A', 'berhenti', .75) + .1, L); put('breath-3', p['3A'] + 1.05, L, .1, .5)
# 5 sarung dibentang
amb('wind-2', '3B', -35); put('whip-1', p['3B'] + .1, L, -.3); put('cloth1', p['3B'] + .14, K, .1); put('whoosh-medium-medium', p['3B'] + .1, M); put('cloth4', p['3B'] + .5, M, .5); put('cloth2', p['3B'] + .95, L, -.5); put('transform-stretch', p['3B'] + .28, L, .2)
# 6 lari dodol
amb('traffic-4', '4A', -38); put('swish-hard', p['4A'], M, -.4); put('bong_001', p['4A'] + .06, L, .3); put('crow-1', w('4A', 'dodol', .58) + .42, -31, .7, .5); put('foley-fabric-touch', p['4A'] + .3, L, .5)
# 7 papan khayalan: angsa sepelan siput
put('fridge-2', p['4B'], -38, 0, nxt['4B'] - p['4B'], .05, .06); put('impactPlank_medium_003', p['4B'] + .01, M); put('spring-1', p['4B'] + .18, L, -.3); put('slime_000', p['4B'] + .42, L, .5, .4); put('time-clock', p['4B'] + .1, L, .1, .8); put('046-wrong', w('4B', 'ngejar', .7) + .1, M, .5); put('impactWood_medium_002', w('4B', 'ngejar', .7) + .02, M, .5)
# 8 sibuk neriakin
amb('forest-4', '5A', -35); put('swish-medium', p['5A'] + .05, L, -.6); put('swish-soft', p['5A'] + .45, L, .6); put('dog-3', p['5A'] + .75, -31, .8, .6); put('cloth3', p['5A'] + 1.1, L, .3); put('009-swish', p['5A'] + 1.4, L, -.5)
# 9 angsanya di belakang
amb('wind-4', '5B', -35); put('creak2', p['5B'] + .12, L, -.7, .7); put('riser-1s-soft', p['5B'] + .3, L, .3); telapak('5B', .3, L, .2, .7, .5); put('hiss-4', p['5B'] + 1.0, M, .5); put('gasp-2', w('5B', 'belakang', 1.82) + .1, M, -.4); put('heartbeat-1', p['5B'] + 1.5, M, 0, .5); put('sting-3', p['5B'] + 2.05, L, .3, .55)
# 10 pantat disosor
t = w('6A', 'disosor', .56); amb('forest-1', '6A', -36); put('whoosh-fast-medium', t - .2, M, -.4); put('eat-2', t, K, .2, .3, peak=True); put('slap-1', t + .01, K, .2); put('087-boing', t + .1, M, .4); put('scream-1', t + .14, L, .4, .6, off=.38); put('wing_flap-2', p['6A'] + .1, M, -.5); put('leaves-3', t + .4, L, -.5); honk(p['6A'] + 1.05, M, -.4, .3)
# 11 sandal mental
c = w('6B', 'copot', .4); amb('wind-1', '6B', -36, 3); put('pop-large-out', p['6B'] + .04, M, -.2); put('091-slide-whistle', p['6B'] + .08, L, -.2, .6); put('whoosh-5', p['6B'] + .25, L, -.3); put('dropLeather', c + .02, M, -.2)
for i in range(4): put(f'footstep_carpet_00{i}', p['6B'] + .05 + i * .25, M, .3)
telapak('6B', .17, L, .1, -.6, -.4)
# 12 nyungsep ke got
t = p['6C']; amb('water_flow-1', '6C', -35); put('faller-1s-strong', t - .12, L, 0, .22); put('splash-5', t + .03, K); put('impactSoft_heavy_002', t + .02, K); put('props-splash', t + .14, M, .3); put('bubbles-2', t + .5, M, -.2, .8); put('splash-3', t + .72, L, .4, .5); put('drip-4', t + 1.05, L, -.5, .25)
# 13 masih nyosor, dari mata korban
t = p['7']; amb('water_flow-3', '7', -36)
for i, d in enumerate((.18, .66, 1.15, 1.62)): put('swipe-fast-firm', t + d, L, -.2 + i * .15); put(('chop_food-2', 'chop_food-4', 'chop_food-1', 'chop_food-6')[i], t + d + .06, M, -.1 + i * .1, .2, off=(.98, 0, 0, 0)[i], peak=True)
honk(t + .36, M, .2, .32); put('chicken-3', t + 1.35, L, -.2, .45, off=1.1); put('hiss-2', t + .85, L, .4); put('drip-2', t + .5, L, -.7, .3); put('breath-1', t + 1.72, L, -.1, .3)
# 14 temennya nyamperin
t = p['8A']; amb('crickets-4', '8A', -37); langkah('8A', 'concrete', .52, M, .15, .1, .1); put('shimmer-medium-soft', t + .1, L, 0, 1.4); put('cloth4', t + .6, L, -.5); put('cloth2', t + 1.7, L, .5); put('hiss-3', t + .95, L, -.6); put('foley-fabric-slide', w('8A', 'dilebarin', 1.9), M, .2); put('bass-808-short', t + .02, M); put('bird-5', t + 2.2, -32, .8, .6, off=1.8)
# 15 angsa mundur
t = p['8B']; amb('crickets-4', '8B', -37, 3); telapak('8B', .33, M, .15, .4, .7); langkah('8B', 'concrete', .62, L, .3, -.4, -.4); put('duck-1', t + .3, M, .5); put('transform-deflate', w('8B', 'mundur', .8), L, .5, .7); put('leaves-5', t + 1.2, L, .8, .5); put('cloth3', t + 1.45, L, -.4)
# 16 jadi gini: malam
t = p['9A']; amb('crickets-1', '9A', -34); put('move-zoom-in', t + .02, L); put('036-ding', w('9A', 'gini', .26) + .3, L, -.4); put('hiss-1', w('9A', 'ngancem', 1.5), M, .4); put('owl-1', t + .55, -31, -.7, .8); put('hiss-4', t + 2.12, L, .4); put('frog-2', t + 1.1, -32, .8, .5)
# 17 ngembangin sayap
t = w('9B', 'sayap', .62); amb('crickets-2', '9B', -35, 4); put('reverse-whoosh-short-soft', t - .3, L); put('wing_flap-1', t, K); put('whoosh-slow-hard', t, M, -.3, .7); put('drum-2', t + .02, M); put('data-bar-grow', w('9B', 'biar', .98), L, .2, .7); put('tone-ding-high', w('9B', 'gede', 1.72) + .16, L, .4); honk(p['9B'] + 1.1, L, 0, .4)
# 18 cuma niru: dua kibasan barengan
t = p['10']; amb('fridge-3', '10', -40); put('wing_flap-2', t + .1, M, -.7); put('cloth1', t + .12, M, .7); put('051-pop', t + .02, L, -.6); put('054-click', t + .06, L, .6); put('043-correct', w('10', 'niru', .6) + .16, L, .3); put('cloth2', t + .55, L, .7)
# 19 dari atas
t = p['11A']; amb('wind-4', '11A', -36, 10); put('whoosh-3', t, M, 0, .8); langkah('11A', 'concrete', .19, M, .04, .2, .2); telapak('11A', .15, L, .1, -.2, -.2); put('wing_flap-2', t + .45, L, -.3); put('breath-2', t + .7, L, .3)
# 20 sela kaki: makin ngebut
t = p['11B']; amb('wind-2', '11B', -35, 1)
for i in range(8): put(f'footstep0{(i + 6) % 10}', t + .06 + i * .25, K if i % 2 else M, -.5 if i % 2 else .5)
telapak('11B', .14, L, .02); honk(t + .5, M, 0, .35); put('wing_flap-1', t + .9, L, .2); put('riser-1s-strong', w('11B', 'semangat', 1.2) - .1, L, 0, .8); put('hiss-2', t + 1.75, M, 0)
# 21 hadapin
t = p['12A']; amb('forest-5', '12A', -34); put('boom-hit-soft', t + .02, M); put('foley-fabric-touch', t + .3, L, .5); put('wing_flap-2', t + .55, L, -.5); put('rooster-2', t + .35, -31, .8, .7); put('hiss-3', t + .85, L, -.4)
# 22 lebarin tangan
t = p['12B']; amb('forest-5', '12B', -34, 2); put('whoosh-medium-soft', t + .02, M, -.3); put('cloth4', t + .16, M, .4); put('transform-grow', t + .1, L, 0, .5); put('bird-4', t + .5, -32, -.7, .4)
# 23 mundur pelan
t = p['12C']; amb('forest-5', '12C', -34, 4); langkah('12C', 'carpet', .42, M, .1, -.2, -.5); put('digital-blip-subtle', t + .2, L, -.4); put('072-tick', t + .42, L, -.5, .2); put('073-tick', t + .64, L, -.6); put('duck-1', t + .8, L, .6)
# 24 sarang
t = p['13A']; amb('forest-2', '13A', -35, 3); put('leaves-2', t + .05, M, -.4, .7); put('impactGlass_light_003', t + .4, -31, .3); put('creak3', t + .3, L, -.7, .5); put('leaves-4', t + .75, -30, .4, .5); put('hiss-1', p['13A'] + .02, L, .4); put('chicken-1', t + .7, -31, .1, .5); put('impactSoft_medium_003', w('13A', 'sarang', 1.4) + .5, L)
# 25 dobel
t = w('13B', 'dobel', .54); put('bass-rumble-medium', p['13B'], M, 0, nxt['13B'] - p['13B'], .02, .06); put('hiss-4', p['13B'] + .05, M, -.4); honk(p['13B'] + .3, L, -.5, .25); put('pop-medium-in', t - .06, M, .4); put('impact-heavy-soft', t, K); honk(t + .3, K, .4, .36); put('chicken-3', t + .36, M, -.4, .3, off=1.1)
# 26 selamat, belepotan
t = p['14A']; amb('crickets-4', '14A', -36); put('drip-1', t + .1, M, -.4, .4, off=4.3); put('slime_001', t + .3, L, .3, .4); put('drip-3', t + .62, L, .4, .4, off=3.6); put('038-ding', w('14A', 'selamat', .92) + .06, M, .3); put('squish-2', t + .45, L, -.2); put('props-drip', t + 1.2, L, -.5); put('cloth2', t + .14, L, .3)
# 27 sandal masih di gang
t = p['14B']; amb('wind-2', '14B', -35, 3); put('dropLeather', w('14B', 'sandalnya', .16) + .02, M, -.1); put('arrow-2', t + .36, L, -.1, .5, off=.55); put('impactWood_light_003', t + .56, L, -.1); put('move-bounce', t + .7, L, -.1, .5); telapak('14B', .5, L, .5, .5, .5); honk(t + 1.3, L, .5, .28)
# 28 nggak ada yang berani
t = p['14C']; amb('crickets-4', '14C', -36, 3); put('swish-soft', t + .12, M, -.7); put('footstep_wood_002', t + .2, L, -.6); put('footstep_wood_004', t + .42, L, -.6); put('foley-fabric-touch', t + .6, L, -.5); put('duck-1', w('14C', 'ngambil', .6) + .35, M, .4); put('gasp-3', t + .74, L, -.6, .4)
# 29-30 pertanyaan penutup: sepi, biar pertanyaannya jelas
amb('forest-4', '15A', -36, 3); telapak('15A', .5, -30, .2); put('whoosh-slow-soft', p['15A'], L, 0, .6)
amb('forest-4', '15B', -36, 1); put('swipe-medium-soft', p['15B'] + .02, L, -.4); put('cloth1', w('15B', 'apa', .82) + .02, -29, .5); honk(T - .42, L, 0, .3)
