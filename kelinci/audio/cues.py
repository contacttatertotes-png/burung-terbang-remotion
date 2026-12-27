"""Daftar bunyi episode kelinci (LOOP). Dijalankan audio/mix_loop.py: waktu lewat T nyambung ke detik 0."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    return W.get(f'{no}:{kata}', P[no] + cad)
def teriak(t, db, pan=0., d=.55, off=.38):
    put('scream-1', t, db, pan, d, .02, .25, off)
def latar(n, a, b, db, off=0):
    """latar yang jalan terus lewat beberapa adegan (b boleh lewat T)"""
    put(n, a, db - 3, -.9, b - a, .08, .1, off); put(n, a, db - 3, .9, b - a, .08, .1, off + .011)
def kunyah(t, n, dt=.17, pan=0., db=-29):
    """kelinci ngunyah: gigitan kecil gantian"""
    q = ('eat-1', 'eat-3', 'twig_snap-1', 'eat-4', 'chop_food-3', 'eat-2', 'eat-5')
    for i in range(n): put(q[(i + int(t * 5)) % 7], t + i * dt, db - (i % 2) * 2, pan, .12)
# --- SAMBUNGAN LOOP: suasana kampung jalan terus dari adegan 27 lewat ujung video sampai akhir adegan 1
latar('forest-3', p['12'], T + p['1B'], -34)
# 1 halaman belakang, kelinci ambruk
g = w('1A', 'mati', 1.67); put('cloth3', .12, L, -.3, .5); put('chicken-4', .55, -32, .8, .6); put('breath-2', .85, L, -.3, .5); put('foley-fabric-slide', 1.15, L, -.3, .4)
put('impactSoft_heavy_001', g, M, -.3, peak=True); put('boom-hit-soft', g + .01, M, 0, .6); teriak(g + .06, -21, .5, .55); put('porcelain-2', g + .3, L, .6, .3)
# 2 jam muter setengah hari
t = p['1B']; amb('clock_tick-1', '1B', -33); put('time-clock-fast', t + .1, -29, 0, 1.6); put('005-whoosh-slow', t + .25, L, -.4, .6); put('006-whoosh-slow', t + 1.0, L, .4, .6)
put('impactPlate_light_002', t + .55, L, .5); put('breath-1', t + 1.3, L, -.2, .5); put('bell-2', w('1B', 'hari', 1.88) + .02, L, 0, .4)
# 3 toko hewan
t = p['2A']; amb('traffic-2', '2A', -37); put('props-shop-bell', t + .05, L, -.6, .7); put('bird-1', t + .35, -31, -.7, .7); put('bird-4', t + 1.35, -31, .7, .7); put('chain-1', t + .75, L, -.6, .3)
put('footstep_concrete_000', t + .3, L, -.3); put('footstep_concrete_003', t + .62, L, -.2); put('swish-medium', t + .95, L, -.2); put('cloth1', t + 1.15, L, .4); put('050-pop', w('2A', 'gampang', 1.75), L, -.1); put('leaves-2', t + 1.95, L, .2, .4)
# 4 wortel terus pelet
t = p['2B']; g = w('2B', 'sama', .79); amb('fridge-1', '2B', -36); put('swish-soft', t + .04, L, .5); put('chop_food-1', t + .3, M, -.2, .25); put('chop_food-5', t + .56, L, -.2, .2)
put('foley-paper-slide', g - .06, L, .4, .3); put('dice-throw-1', g + .08, L, .4, .5); put('chips-handle-3', g + .4, L, .4, .5); put('dice-shake-2', g + .75, L, .4, .5); put('porcelain-4', g + 1.15, L, .4, .3)
# 5 peternakan, perut kebuka isinya mesin
t = p['3A']; g = w('3A', 'perut', 1.17); amb('bird-2', '3A', -35); put('sheep-1', t + .3, -33, -.8, .7); put('leaves-1', t + .15, L, -.3, .4); put('footstep_grass_001', t + .7, L, .1)
put('pop-large-out', g - .06, M, -.1); put('mechanical-ratchet-light', g + .12, L, -.1, .5); put('133-servo', g + .5, -30, -.1, .3)
# 6 pabrik perut
t = p['3B']; amb('generator-2', '3B', -35)
for i, n in enumerate(('metalClick', 'impactMetal_light_002', 'mechanical-switch-light', 'impactMetal_light_004', 'click-latch-medium', 'impactMetal_light_000')): put(n, t + .1 + i * .34, L - i % 2, (-.3, .2, .4)[i % 3], .2)
put('foley-paper-touch', t + .25, L, -.7); put('steam_whistle-2', t + .72, -32, .5, .4); put('pop-small-bubble', t + .55, L, .8); put('pop-small-out', t + 1.2, L, .8); put('mechanical-slider-light', t + 1.5, L, .3, .4); put('hiss-2', t + 1.75, -31, .4, .3)
# 7 papan ladang, wortel dicoret
t = p['4A']; g = w('4A', 'bukan', 1.04) + .05; amb('wind-1', '4A', -35); put('creak1', t + .1, L, 0, .5); put('bird-5', t + .4, -32, .7, .5, off=1.); put('impactWood_medium_002', t + .55, L, -.2); put('wing_flap-1', t + .7, -31, -.7, .3)
put('029-stamp', g, M, 0, .3, peak=True); put('impactPlank_medium_002', g + .02, L, .1); put('foley-wood-touch', g + .4, L, -.3); put('footstep_snow_001', t + 1.75, L, .1)
# 8 lumbung, ngunyah rumput kering
t = p['4B']; amb('chicken-1', '4B', -37); kunyah(t + .1, 6, .2, 0, -28); put('leaves-4', t + .2, L, -.6, .5); put('foley-wood-slide', t + .55, -30, .6, .3); put('leaves-5', t + .85, L, .6, .4)
# 9 siang jadi malam, kincir
t = p['4C']; amb('wind-3', '4C', -35); put('creak3', t + .1, -30, .6, .5); put('007-whoosh-slow', t + .2, L, 0, .7); kunyah(t + .25, 3, .2, -.2); put('crickets-3', t + .5, -31, .5, .45)
# 10 wortel hujan
t = p['5A']; amb('fridge-2', '5A', -36)
for i, n in enumerate(('impactSoft_medium_000', 'impactWood_light_000', 'impactPlank_medium_000', 'impactWood_light_003', 'impactSoft_medium_002', 'impactWood_light_001', 'impactGeneric_light_002', 'impactWood_light_004', 'impactSoft_medium_003', 'impactGeneric_light_004')): put(n, t + .34 + i * .15, L - i % 2, -.7 + (i * 3 % 7) * .23, .25)
put('leaves-3', t + .15, L, .2, .4); put('sprinkle-1', w('5A', 'manis', 1.29), L, .2, .5); put('faller-1s-soft', t + .02, -31, 0, .8)
# 11 perut kembung
t = p['5B']; g = w('5B', 'kembung', .71); latar('wind-4', p['5B'], p['5C'], -37); put('transform-inflate', t + .15, L, -.1, .9); put('foley-plastic-slide', t + .3, L, -.3, .3); put('bubbles-4', t + .5, -30, -.1, .5, off=2.4)
put('spring-4', g, L, -.1, .5); put('impactPunch_medium_002', g + .02, L, -.1); put('creak3', g + .4, -30, .5, .3)
# 12 pasar malam, kelinci jadi balon
t = p['5C']; amb('traffic-4', '5C', -37); put('whoosh-slow-soft', t + .02, L, .4, .7); put('gasp-1', t + .12, L, -.4); put('foley-fabric-touch', t + .4, L, 0); put('tambourine-2', t + .3, -31, .7, .3); put('transform-stretch', t + .55, L, .4, .3)
# 13 sakit
t = p['6A']; g = w('6A', 'sakit', .42); amb('wind-2', '6A', -37, 2); put('foley-fabric-slide', t + .05, L, 0, .3); put('sting-4', g - .02, L, 0, .4); put('impact-heavy-soft', g, M, 0); put('heartbeat-1', g + .35, L, 0, .5); put('breath-3', t + 1.05, L, .1, .4)
# 14 ditawarin rumput, dia nengok pergi
t = p['6B']; g = w('6B', 'nggak', .83); amb('forest-1', '6B', -36); put('swish-hard', t + .06, L, .6); put('leaves-2', t + .3, L, .5, .3, off=.4); put('foley-card-slide', t + .55, L, .6, .3)
put('whoosh-medium-soft', g - .1, L, -.2, .4); put('footstep_grass_003', g + .05, L, -.2); put('leaves-1', g + .3, L, .5, .3, off=.4); put('notification-failure-pluck', g + .5, L, 0, .4)
# 15 malam, menggigil
t = p['7A']; amb('crickets-4', '7A', -34); put('owl-1', t + .15, -32, -.8, .7); put('breath-1', t + .75, L, -.3, .5); put('foley-fabric-touch', t + .4, L, -.2); put('creak1', t + 1.0, -31, .7, .4); put('bee-3', t + .55, -34, .5, .8); put('impactPlate_light_004', t + 1.4, L, .1)
# 16 macet
t = p['7B']; g = w('7B', 'mampet', 1.25) - .15; amb('spaceEngineLow_001', '7B', -37)
for i, n in enumerate(('slime_000', 'squish-1', 'impactSoft_medium_004', 'squish-5', 'slime_001')): put(n, t + .15 + i * .17, L, .7, .3)
put('mechanical-ratchet-heavy', t + .35, L, -.2, .5); put('digital-power-down', g - .5, L, -.2, .6); put('mechanical-latch-heavy', g, M, 0, .4, peak=True); put('046-wrong', g + .12, L, .1, .35); put('bubbles-2', g + .2, -30, .2, .3)
# 17 kalender dicoret
t = p['8A']; amb('clock_tick-2', '8A', -35); put('page_turn-2', t + .08, L, -.4, .4); put('foley-wood-touch', t + .4, L, -.4)
put('writing-marker-tick', w('8A', 'satu', .71), M, -.4); put('writing-marker-draw', w('8A', 'dua', .96), L, -.3, .3); put('foley-paper-touch', w('8A', 'dua', .96) + .1, L, -.4); put('breath-2', t + 1.45, L, .3, .35)
# 18 makin bengkak di meja
t = p['8B']; amb('bird-3', '8B', -36); put('transform-grow', t + .08, L, 0, .8); put('gasp-2', t + .35, L, -.5, .4); put('cloth4', t + .2, L, .5); put('creak1', t + .6, L, 0, .4, off=.3); put('squish-2', w('8B', 'bengkak', .54), L, 0, .2); put('impactWood_light_002', t + .95, L, .4)
# 19 mati
t = p['8C']; amb('crickets-1', '8C', -35); put('wind-2', t + .05, -32, 0, 1.0, .1, .2, 1); put('leaves-3', t + .3, L, .5, .4); put('bell-4', w('8C', 'mati', .71), L, 0, .6); put('owl-3', t + .15, -33, .8, .5)
# 20 kaget
t = p['9A']; g = w('9A', 'kaget', 1.04); amb('traffic-5', '9A', -36); put('footstep_concrete_002', t + .2, L, -.5); put('footstep_concrete_004', t + .5, L, -.3); put('cloth2', t + .75, L, .3)
teriak(g + .03, -21, 0, .55); put('boom-hit-medium', g, L, 0, .5); put('move-zoom-in', g - .1, L)
# 21 panggung, topeng
t = p['9B']; g = w('9B', 'nyembunyiin', 1.29) - .1; amb('fridge-3', '9B', -37); put('drumroll-1', t + .1, -32, 0, 1.0); put('foley-fabric-slide', t + .05, L, -.6, .4); put('drip-1', t + .5, L, .4, .3, off=4.3); put('drip-4', t + .95, L, -.4, .3)
put('swipe-medium-soft', g, L, .3); put('foley-card-touch', g + .36, M, 0); put('shimmer-short-soft', g + .42, L, 0, .5); put('footstep_wood_002', g + .7, L, .1); put('swipe-fast-soft', g + .9, L, .2); put('swipe-slow-soft', g + 1.5, L, 0, .3)
# 22 elang lewat
t = p['10A']; amb('wind-1', '10A', -35, 4); put('wing_flap-2', t + .05, L, -.6, .4); put('seagull-2', t + .3, -31, -.4, .6); put('whoosh-3', t + .65, L, -.1, .5); put('wing_flap-1', t + .85, L, .2, .4); put('011-reverse-whoosh', t + 1.2, L, .5, .4); put('leaves-5', t + .4, -31, .3, .3); put('footstep_grass_000', t + 1.45, L, .1)
# 23 pura-pura anteng
t = p['10B']; amb('crickets-2', '10B', -36); put('heartbeat-2', t + .15, L, 0, .9); put('drip-3', t + .35, L, -.5, .3, off=3.6); put('drip-4', t + .8, L, .5, .3); kunyah(t + .55, 4, .24, 0, -30); put('wing_flap-2', t + 1.35, -31, .7, .3); put('foley-fabric-touch', t + 1.2, L, .1)
# 24 dibidik
t = p['10C']; g = w('10C', 'musuh', .75) - .1; amb('wind-2', '10C', -36, 3); put('click-snap-medium', t + .05, L, -.5); put('081-camera-shutter', t + .4, -30, 0, .2); put('click-snap-firm', t + .82, L, .5); put('swish-soft', t + .2, L, -.2); put('swish-medium', t + .6, L, .3); put('095-question', g, L, 0, .4); put('footstep_grass_004', t + 1.1, L, -.4)
# 25 baru sadar dia lemas
t = p['11A']; g = w('11A', 'lemas', 1.17); amb('bird-1', '11A', -36)
for i, n in enumerate(('foley-fabric-touch', 'cloth1', 'foley-fabric-slide', 'cloth3')): put(n, t + .2 + i * .36, L, .2, .28)
put('creak3', t + .1, -30, .3, .4); put('footstep_wood_001', t + .05, L, -.5); put('impactSoft_medium_001', g, L, .3); put('leaves-4', g + .05, L, .3, .3); put('gasp-3', g + .3, L, -.5, .4)
# 26 jam pasir habis
t = p['11B']; g = w('11B', 'terlambat', .71); amb('clock_tick-1', '11B', -34, 1); put('pour-2', t + .02, -30, -.2, .9, .05, .15); put('foley-wood-slide', t + .3, L, -.2, .3); put('impactWood_heavy_001', t + .1, L, -.2, .3); put('bell-5', g + .25, L, 0, .3); put('impactGlass_light_001', g, L, -.1)
# 27 balik ke halaman, nyambung ke adegan 1
t = p['12']; put('footstep_grass_002', t + .1, L, .5); put('cloth2', t + .5, L, .3); put('chicken-3', t + .9, -32, -.8, .5); put('impactPlate_light_001', t + 1.25, L, .5); put('foley-fabric-touch', t + 1.6, L, .2)
