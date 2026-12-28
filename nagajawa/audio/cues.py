"""Daftar bunyi episode ular naga jawa (LOOP). Dijalankan audio/mix_loop.py: waktu lewat T nyambung ke detik 0."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    return W.get(f'{no}:{kata}', P[no] + cad)
def teriak(t, db, pan=0., d=.55, off=.38):
    put('scream-1', t, db, pan, d, .02, .25, off)
def latar(n, a, b, db, off=0):
    """latar yang jalan terus lewat beberapa adegan (b boleh lewat T)"""
    put(n, a, db - 3, -.9, b - a, .08, .1, off); put(n, a, db - 3, .9, b - a, .08, .1, off + .011)
def daun(t, i=1, pan=0., db=-29, d=.35):
    put(f'leaves-{i}', t, db, pan, d)
def desis(t, i=1, pan=0., db=-29, d=.35):
    put(f'hiss-{i}', t, db, pan, d, .02, .1)
# --- SAMBUNGAN LOOP: suasana hutan jalan terus dari adegan 30 lewat ujung video sampai akhir adegan 2
latar('forest-1', p['12B'], T + p['1C'], -34)
# 1 ular di batang tumbang
daun(.3, 1, -.3); desis(.62, 1, .4); put('foley-wood-touch', .95, L, -.2); put('twig_snap-1', 1.25, -29, -.6, .3); put('bird-2', 1.0, -31, .7, .7); daun(1.6, 4, -.1); desis(1.95, 2, .4)
# 2 punggung bergerigi, kilau
t = p['1B']; daun(t + .05, 3, 0, L, .5); put('dice-shake-1', t + .3, L, -.2, .4)
for i, n in enumerate(('shimmer-short-bright', '143-sparkle', 'chime-2')): put(n, t + .35 + i * .16, L - i, (-.5, 0, .5)[i], .5)
put('writing-scribble', w('1B', 'bergerigi', .72) + .1, L, .2, .4)
# 3 bayangan naga
t = p['1C']; amb('campfire-1', '1C', -33); put('bass-rumble-short', t + .05, L, 0, .8); put('005-whoosh-slow', t + .1, L, -.3, .5); put('roar-2', w('1C', 'naga', .52), -28, .2, .6); put('matchstick-2', t + .15, L, .7, .4)
# 4 papan nama
t = p['2A']; amb('bird-1', '2A', -35); put('impactWood_medium_001', t + .04, L, -.3); put('footstep_concrete_001', t + .2, L, .5); put('swish-soft', t + .45, L, .3); put('creak1', t + .7, -30, -.6, .4); put('049-pop', w('2A', 'naga', .76), L, -.3); put('041-correct', w('2A', 'jawa', 1.04) + .12, -29, 0, .45); put('wing_flap-1', t + 1.2, -32, .4, .3)
# 5 kaget muka
t = p['2B']; g = w('2B', 'bikin', .58); amb('forest-5', '2B', -36); desis(t + .12, 3, -.6, L); put('reverse-whoosh-short-soft', g - .3, L, 0, .3); teriak(g + .03, -21, .2, .5); put('sting-bold-short', g, L, 0, .4); put('impact-heavy-soft', g, M, 0, .4)
# 6 merinding
t = p['2C']; g = w('2C', 'merinding', .24); amb('crickets-2', '2C', -34); put('wind-3', t + .02, -30, .5, .9, .1, .2); put('foley-fabric-touch', t + .05, L, -.3); put('dice-shake-2', g + .05, -30, 0, .5); put('toggle_003', g + .02, L, -.2); put('scratch_002', g + .2, -30, .1, .4); put('pluck_001', g + .45, L, .2, .3)
# 7 pos ronda, pada nanya
t = p['3A']; amb('crickets-4', '3A', -35)
for i, (n, q) in enumerate((('095-question', .12), ('pop-medium-in', .34), ('097-question', .56))): put(n, t + q, L, (-.1, .3, -.6)[i], .4)
put('impactWood_heavy_003', t + .05, L, -.8, .4); put('foley-paper-touch', t + .75, L, -.1); put('bee-1', t + .3, -34, .1, .9); put('cloth1', t + .9, L, .4); put('page_turn-1', t + 1.05, -29, 0, .3)
# 8 meteran bisa
t = p['3B']; g = w('3B', 'mematikan', 1.36); amb('bubbles-1', '3B', -34); put('metalClick', t + .05, L, 0); put('mechanical-ratchet-light', t + .2, L, 0, .5); desis(t + .3, 4, .3); put('113-rise-tone', t + .5, -29, 0, .7)
put('notification-alert-clear', g - .02, -28, 0, .5); put('023-hit-cinematic', g, M, 0, .6); put('mechanical-latch-light', g + .12, L, .3); put('impactGlass_light_002', t + .85, L, -.6); desis(g + .45, 1, .4); put('question_002', w('3B', 'nggak', 1.84), L, .6, .35)
# 9 panggung, topeng copot
t = p['4A']; g = max(t + .3, w('4A', 'balik', 1.28) - .15); amb('fridge-2', '4A', -37); put('drum-2', t + .05, M, 0, .4); put('foley-fabric-slide', t + .1, L, -.7, .4); put('tambourine-3', t + .35, L, .5, .4); put('drum-4', t + .6, L, -.3, .4); put('179-gong', w('4A', 'ternyata', .26) + .3, -30, 0, .9)
put('pop-large-out', g, M, 0); put('swipe-medium-firm', g + .1, L, .3); put('impactWood_heavy_000', g + .47, M, .6, .4); put('porcelain-3', g + .55, L, .6, .3); put('091-slide-whistle', g + .05, -30, .4, .5); put('notification-success-pluck', g + .8, L, 0, .4); put('spring-2', g + 1.05, -29, 0, .3)
# 10 gelas nol
t = p['4B']; g = w('4B', 'nggak', .92); amb('bubbles-1', '4B', -36, 2); put('impactGlass_medium_001', t + .06, L, .5); desis(t + .2, 2, -.1); put('drip-2', t + .45, L, .5, .3); put('glass_002', t + .65, -29, .5, .3)
put('045-wrong', g, L, .4, .4); put('impactPlate_medium_001', g + .02, M, .4); put('notification-failure-deflate', g + .35, L, .5, .5); put('drip-3', g + .6, -29, .5, .3)
# 11 kecil di sawah
t = p['5A']; amb('bird-3', '5A', -35); put('footstep_grass_002', t + .06, L, .4); put('wing_flap-2', t + .25, -31, -.5, .3); daun(t + .3, 5, -.5); put('swish-medium', t + .5, L, .1); put('transform-shrink', w('5A', 'kecil', .77), L, -.2, .4); put('wind-1', t + .1, -33, .4, 1.2, .1, .2)
# 12 diukur
t = p['5B']; amb('fridge-3', '5B', -38); put('foley-wood-slide', t + .05, L, 0, .4); put('foley-fabric-slide', t + .2, L, .6, .3); put('props-tape', t + .3, -29, 0, .6)
for i in range(6): put(('072-tick', '073-tick', '074-tick', '075-tick', 'tick_001', 'tick_002')[i], t + .35 + i * .12, L - 1, -.6 + i * .22, .1)
put('writing-pencil-tick', w('5B', 'lengan', .96) + .1, L, .7); put('036-ding', w('5B', 'kamu', 1.24), L, 0, .4); put('foley-wood-touch', t + 1.5, L, .2)
# 13 dojo
t = p['6A']; amb('wind-2', '6A', -38); put('180-gong', t + .02, -29, 0, .8); put('whoosh-fast-soft', t + .3, L, .3); put('cloth2', t + .4, L, .1); put('002-whoosh-fast', t + .62, L, .4); put('impactPunch_medium_001', t + .82, L, .4); put('footstep_wood_003', t + .95, L, 0); put('008-swish', t + 1.05, L, .2)
# 14 buah jatuh
t = p['6B']; g = w('6B', 'kaget', 1.91) - .1; amb('water_flow-1', '6B', -35); put('bird-4', t + .1, -31, .7, .7); daun(t + .3, 2, -.2); put('water_flow-3', t + .6, -32, .4, .9); put('drip-4', t + .95, L, .5, .3); put('footstep_grass_001', t + 1.15, L, -.3)
put('twig_snap-2', g - .52, L, .7, .3); put('faller-1s-soft', g - .5, L, .6, .5); put('impactWood_medium_004', g, K, .6, peak=True); put('splash-2', g + .12, L, .6, .5); put('move-spring', g + .03, L, 0, .4); desis(g + .1, 3, 0, M, .4); put('sting-playful-short', g + .02, L, 0, .4)
# 15 bukan gigit
t = p['7A']; g = w('7A', 'menggigit', .35) + .12; amb('wind-4', '7A', -36); desis(t + .05, 4, -.3, L); put('scissors-2', t + .25, -29, -.2, .25); put('impactGeneric_light_001', t + .5, L, -.1, .15); put('047-wrong', g, L, .2, .4); put('impactPlank_medium_001', g + .01, M, .2); put('scissors-3', g + .3, -30, -.2, .2)
# 16 disentuh, kaku
t = p['7B']; m = w('7B', 'disentuh', .16); g = max(m + .3, w('7B', 'kaku', 2.2) - .06); amb('forest-5', '7B', -36, 3); put('cloth3', t + .02, L, -.4, .4); put('050-pop', m, L, 0); put('toggle_001', m + .5, -29, 0); daun(t + .5, 1, .2); put('click-tap-soft', t + 1.0, L, 0); daun(t + 1.3, 4, -.2); put('foley-plastic-touch', t + 1.6, L, 0)
put('wood_chop-2', g, M, 0, .3); put('ice-2', g + .02, L, .2, .4); put('spring-3', g + .08, L, 0, .4); put('004-whoosh-fast', g + .06, -29, -.4, .3)
# 17 burung hinggap
t = p['7C']; amb('forest-2', '7C', -36); put('wing_flap-2', t + .05, L, .2, .4); put('impactWood_light_002', t + .42, L, 0); put('creak3', t + .5, -30, -.6, .4); put('bird-1', t + .65, -29, .1, .6); daun(t + .9, 5, .6)
# 18 pura-pura mati
t = p['8A']; amb('bird-2', '8A', -36, 2); put('impactSoft_medium_002', t + .05, M, 0); put('bell-1', t + .25, L, 0, .7); put('slime_001', t + .35, -30, .3, .3); put('051-pop', t + .76, L, .4); put('move-bounce', t + 1.0, -30, .4, .4); put('click-toggle-off-soft', t + 1.36, L, .4); put('chime-4', t + 1.0, -30, -.5, .5); put('wing_flap-1', t + .55, -32, -.5, .3)
# 19 bau
t = p['8B']; g = w('8B', 'bau', .84); amb('crickets-1', '8B', -35); put('spray-1', t + .1, L, -.4, .6); put('bubbles-5', t + .35, -30, -.3, .6); put('gasp-1', g - .1, L, .5, .4); put('046-wrong', g + .15, -30, .4, .3); put('breath-3', g + .5, L, .5, .4); put('foley-fabric-touch', g + .3, L, .5); put('squish-2', g - .35, -29, .5, .2)
# 20 musang kabur
t = p['8C']; amb('crickets-1', '8C', -35, 3)
for i in range(7): put(f'footstep_grass_00{i % 5}', t + .06 + i * .17, L - i * .7, .1 + (i % 2) * .15, .15)
put('003-whoosh-fast', t + .03, L, 0); put('whoosh-medium-soft', w('8C', 'pergi', .76), L, .1, .5); daun(t + .55, 2, .3); desis(t + 1.0, 1, -.4); put('twig_snap-1', t + .8, -30, .4, .3)
# 21 gagah
t = p['9A']; amb('wind-2', '9A', -36, 1); put('trumpet-1', t + .1, -30, 0, .8); put('cloth4', t + .1, L, -.5, .5); put('foley-fabric-slide', t + .6, L, -.5, .5); put('impactMining_002', t + .05, L, 0, .4); put('shimmer-medium-soft', w('9A', 'gagah', .96), L, .4, .7); put('cloth1', t + 1.2, L, -.5); daun(t + .85, 3, .6)
# 22 pemalu
t = p['9B']; g = w('9B', 'pemalu', 1.14) - .1; amb('forest-3', '9B', -36); daun(t + .08, 4, -.4, L); put('pop-small-out', t + .22, L, 0); put('pluck_002', t + .55, L, 0, .3); put('click-hover-firm', t + .85, L, .1); daun(g, 5, .2, M, .5); put('swipe-fast-soft', g, L, 0); put('faller-1s-soft', g + .02, -32, 0, .5); daun(g + .35, 1, -.4)
# 23 difoto
t = p['9C']; amb('traffic-2', '9C', -38)
for i, q in enumerate((.1, .32, .55, .77, 1.0)): put(('081-camera-shutter', 'camera-1', '082-camera-shutter', 'camera-2', 'camera-3')[i], t + q, L, -.7 if i % 2 == 0 else .7, .25, off=1.05 if i == 1 else 0)
put('heartbeat-1', t + .15, L, 0, .8); put('dice-shake-3', t + .4, -29, 0, .5); put('drop_002', t + .7, L, .1); put('notification-failure-wobble', w('9C', 'stres', .54), -29, 0, .5)
# 24 keluar malam
t = p['10A']; amb('crickets-4', '10A', -33, 1); put('owl-2', t + .1, -31, -.7, .8); daun(t + .35, 2, -.4, L, .5); put('foley-plastic-slide', t + .6, -29, -.1, .4); daun(t + .9, 3, .1, -29, .5); desis(t + 1.15, 2, .5); put('footstep_grass_004', t + 1.4, -30, .3)
# 25 di air
t = p['10B']; amb('water_flow-1', '10B', -35, 1); put('splash-4', t + .02, L, -.3, .5); put('bubbles-2', t + .2, L, .2, .6); put('drop_003', t + .5, L, .5); put('pop-small-bubble', t + .75, L, -.4); put('bubbles-4', t + .6, -29, .3, .5, off=2.4)
# 26 katak
t = p['10C']; g = w('10C', 'cari', .3); amb('water_flow-3', '10C', -36); put('frog-1', t + .05, L, .5, .4); put('frog-3', g + .1, L, .5, .35); put('089-boing', g + .05, -29, .4, .3); put('impactSoft_medium_000', g + .3, L, .5); desis(t + .75, 3, -.3); put('frog-2', w('10C', 'kecil', .84), L, .5, .4); put('drip-1', t + .5, L, -.5, .3, off=4.3); put('spring-1', t + 1.1, -31, .4, .3)
# 27 pohon tumbang
t = p['11A']; g = max(t + .2, w('11A', 'rusak', 1.2) - .55) + .6; amb('wind-1', '11A', -35, 4); put('wood_chop-1', t + .05, M, .5, .3); put('sawing-1', t + .15, -29, .5, .5, off=1.6); put('wood_chop-4', t + .42, L, .5, .3); put('creak1', g - .62, M, .3, .5); daun(g - .3, 4, 0, L, .4); put('whoosh-slow-medium', g - .45, L, 0, .5)
put('ground_slam-2', g, K, -.2, .7, peak=True); put('impactWood_heavy_002', g + .03, M, -.3); daun(g + .1, 5, -.6, L, .5); put('bird-4', g + .05, -31, .7, .5)
# 28 nyari pakai senter
t = p['11B']; amb('crickets-2', '11B', -35, 1); put('click-rocker-firm', t + .06, M, .3); put('footstep_concrete_002', t + .3, L, -.4); put('pop-medium-out', t + .5, L, -.2); put('owl-3', t + .7, -32, .7, .6); put('creak3', t + .95, -30, .7, .4); put('swish-medium', t + 1.2, L, .5); put('footstep_concrete_004', t + 1.45, L, 0); put('scratch_001', t + 1.7, -30, -.5, .3); put('096-question', w('11B', 'susah', 1.5) + .15, L, -.2, .4); put('wind-2', t + 1.3, -33, 0, 1.2, .1, .2); put('foley-fabric-touch', t + 2.2, L, -.4)
# 29 buku dongeng
t = p['12A']; amb('fridge-1', '12A', -38); put('bookOpen', t + .05, M, 0, .6); put('page_turn-4', t + .5, L, .2, .4); put('shimmer-medium-bright', t + .75, -29, 0, .7); put('shimmer-long-sparkle', t + 1.2, -30, .2, 1.0); put('roar-1', w('12A', 'naga', 1.24) + .05, -29, .1, .6); put('campfire-2', w('12A', 'naga', 1.24) + .1, -29, .5, .8); put('foley-paper-touch', t + 2.0, L, -.4); put('trumpet-2', w('12A', 'dongeng', 1.88), -31, 0, .5)
# 30 buku turun, nyambung ke adegan 1
t = p['12B']; put('006-whoosh-slow', t + .15, L, 0, .6); put('foley-paper-slide', t + .1, L, .2, .4); put('bookClose', t + .72, L, 0, .4)
