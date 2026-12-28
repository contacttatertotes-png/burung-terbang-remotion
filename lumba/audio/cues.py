"""Daftar bunyi episode lumba-lumba (LOOP). Dijalankan audio/mix_loop.py: waktu lewat T nyambung ke detik 0."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    return W.get(f'{no}:{kata}', P[no] + cad)
def teriak(t, db, pan=0., d=.55, off=.38):
    put('scream-1', t, db, pan, d, .02, .25, off)
def latar(n, a, b, db, off=0):
    put(n, a, db - 3, -.9, b - a, .08, .1, off); put(n, a, db - 3, .9, b - a, .08, .1, off + .011)
def bur(t, i=1, pan=0., db=-30, d=.4, off=0):
    put(f'bubbles-{i}', t, db, pan, d, .02, .1, off)
# --- SAMBUNGAN LOOP: suasana bawah laut jalan terus dari adegan 32 lewat ujung video sampai akhir adegan 1
latar('bubbles-1', p['12B'], T + p['1B'], -35)
# 1 muka manis
put('chime-1', .12, -29, .2, .7); bur(.35, 2, -.4); put('pop-small-bubble', .72, L, .4); put('049-pop', 1.0, -29, -.2); put('swish-soft', 1.25, L, .3); put('drip-1', 1.5, -30, .5, .3)
# 2 dielus di dermaga
t = p['1B']; amb('ocean_wave-1', '1B', -34); put('footstep_wood_001', t + .04, L, -.5); put('seagull-4', t + .15, -32, .6, .6); put('splash-2', t + .32, L, .4, .5); put('144-sparkle', t + .6, -29, .1, .5); put('foley-fabric-touch', t + .85, L, -.4); put('pop-small-in', t + 1.1, L, .1); put('drop_002', t + 1.4, L, .5); put('shimmer-short-soft', t + 1.75, -29, 0, .45)
# 3 empat bingkai
t = p['2A']; amb('fridge-2', '2A', -38)
for i, (n, m) in enumerate((('impactWood_light_000', '050-pop'), ('impactWood_light_003', 'pop-medium-in'), ('foley-wood-touch', '051-pop'), ('impactPlank_medium_000', 'pop-small-out'))): put(n, t + .08 + i * .26, L, (-.4, .4)[i % 2]); put(m, t + .14 + i * .26, L - 1, (-.4, .4)[i % 2])
put('creak1', t + 1.2, -31, -.4, .4); put('036-ding', w('2A', 'senyum', 1.57), L, 0, .5); put('shimmer-short-sparkle', t + 1.85, -30, .3, .45)
# 4 kelas
t = p['2B']; amb('fridge-1', '2B', -39); put('writing-chalk-write', t + .2, L, -.4, .6); put('splash-1', t + .1, -29, .4, .4); put('writing-chalk-tick', t + .88, L, -.3); put('041-correct', t + .98, -28, -.2, .5); put('cloth1', t + .5, -29, .4); put('gasp-2', t + 1.12, -30, -.5, .35); put('drip-2', t + 1.4, -29, .5, .3)
# 5 tiga sirip
t = p['3A']; amb('ocean_wave-2', '3A', -32); put('wind-1', t + .02, -33, .5, 1.5, .1, .2); put('swim-1', t + .1, L, -.4, .6); put('005-whoosh-slow', t + .45, -29, .3, .5); put('bass-rumble-short', t + .15, L, 0, .8); put('splash-3', t + .95, -29, .4, .4); put('drum-1', w('3A', 'lepas', .8), L, 0, .4)
# 6 berubah licik
t = p['3B']; g = w('3B', 'asli', .38); amb('bubbles-4', '3B', -37, 3.8); put('reverse-whoosh-short-soft', g - .3, L, 0, .3); put('sting-bold-short', g, M, 0, .5); put('impact-heavy-soft', g + .02, L, 0, .4); put('drawKnife1', g + .25, -30, .3, .3); bur(g + .3, 4, -.4)
# 7 geng preman
t = p['3C']; amb('bubbles-4', '3C', -36, 0.5); put('drum-3', t + .04, M, 0, .4); put('chain-1', t + .2, L, -.2, .5); put('creak2', t + .45, -29, .6, .5); put('click-snap-firm', t + .7, L, .3); put('drum-5', w('3C', 'preman', .84), L, 0, .4); put('chain-3', t + 1.1, -29, .2, .4); put('matchstick-1', t + 1.3, -31, .1, .3)
# 8 nyenggol
t = p['4A']; amb('bubbles-1', '4A', -36, 1); put('whoosh-fast-soft', t + .12, L, -.5); put('move-bounce', t + .42, L, .3, .4); put('squish-1', t + .45, L, .3, .3); bur(t + .6, 2, .2); put('swish-medium', t + .85, L, -.3); put('pluck_001', t + 1.1, L, .3, .3); put('087-boing', w('4A', 'menyenggol', 1.12) + .05, L, .3, .4)
# 9 dilempar
t = p['4B']; amb('ocean_wave-3', '4B', -34); put('splash-4', t + .05, L, -.2, .5); put('001-whoosh-fast', t + .2, L, .2); put('091-slide-whistle', t + .35, -30, .3, .6); put('seagull-5', t + .7, -33, -.6, .4); put('splash-5', t + .9, -28, .3, .4)
# 10 oper bola
t = p['4C']; amb('water_flow-1', '4C', -37, 0.3); put('notification-attention-clear', t + .02, -30, .5, .3)
for i, (n, q) in enumerate((('impactSoft_medium_001', .22), ('impactSoft_medium_003', .66), ('impactSoft_heavy_002', 1.1), ('impactSoft_medium_004', 1.45))): put(n, t + q, M - 1, (-.5, .5, 0, -.5)[i])
put('008-swish', t + .4, L, 0); put('spring-1', t + .7, -30, .5, .3); put('010-swish', t + .88, L, .2); put('088-boing', t + 1.16, -29, 0, .35)
# 11 mengembung
t = p['5A']; g = w('5A', 'mengembung', 1.38); amb('bubbles-4', '5A', -36, 2.6); bur(t + .1, 4, .2); put('pop-medium-bubble', t + .3, L, 0); put('foley-plastic-touch', t + .55, L, .1); put('swish-soft', t + .9, -29, -.6); put('transform-inflate', g - .05, M, 0, .5); put('spring-2', g + .2, -28, .1, .3); put('plastic-2', g + .3, -29, 0, .3)
# 12 racun
t = p['5B']; g = w('5B', 'racun', .6); amb('bubbles-1', '5B', -35, 2.4); put('spray-1', t + .08, L, -.2, .5); put('hiss-2', t + .3, -28, .3, .5); put('slime_001', t + .45, -29, -.3, .3); put('023-hit-cinematic', g, M, 0, .6); put('076-alarm', g + .08, -31, 0, .5); put('pop-large-bubble', g + .4, L, .3, .3); bur(g + .55, 5, -.2)
# 13 sorak
t = p['5C']; amb('bubbles-1', '5C', -37, 1.8); put('181-party-popper', t + .05, L, -.5, .5); put('tambourine-1', t + .2, L, .3, .4); put('drum-2', t + .32, L, 0, .3); put('celebration-confetti', t + .45, -29, .4, .7); put('tambourine-4', t + .66, L, -.3, .4); put('drum-4', t + .88, L, 0, .3); put('183-party-popper', t + 1.05, -28, .5, .5); put('trumpet-1', t + 1.2, -31, 0, .45)
# 14 bisik-bisik dermaga
t = p['6A']; amb('crickets-2', '6A', -35); put('footstep_wood_000', t + .08, L, -.4); put('ocean_wave-4', t + .1, -33, .4, 1.6, .1, .3); put('creak3', t + .5, -30, .6, .4); put('foley-fabric-slide', t + .75, L, -.2, .3); put('cloth3', t + 1.05, L, .3); put('095-question', t + .96, -29, -.4, .3); put('gasp-1', t + 1.35, -31, .3, .35); put('impactWood_light_002', t + 1.55, L, .7)
# 15 pusaran
t = p['6B']; amb('water_flow-1', '6B', -36, 1.2); put('007-whoosh-slow', t + .05, L, -.4, .7); put('move-spin', t + .3, L, .2, .6); put('move-zoom-out', t + .55, -32, .4, .4); put('whoosh-slow-soft', t + .8, L, .4, .6); put('spring-4', t + 1.1, -29, -.4, .3); bur(t + 1.25, 2, .3); put('093-slide-whistle', t + 1.4, -32, 0, .4)
# 16 ngambang
t = p['6C']; amb('ocean_wave-1', '6C', -33, 1.2); put('splash-1', t + .05, -29, -.3, .4); put('foley-plastic-slide', t + .3, L, -.1, .4); put('drip-3', t + .55, -29, .3, .3); put('seagull-2', t + .5, -33, .6, .5); put('chime-3', t + .75, -30, 0, .4)
# 17 nge-high
t = p['6D']; amb('fridge-3', '6D', -38); put('shimmer-medium-bright', t + .04, -28, 0, .7); put('transform-morph', t + .2, L, -.3, .5); put('089-boing', t + .5, -29, .3, .4); put('slime_000', t + .72, -29, 0, .3); put('chime-4', t + .8, -30, .4, .4)
# 18 panik
t = p['7A']; 
g = t + .5; amb('ocean_wave-1', '7A', -35, .8); put('wind-3', t + .02, -32, .4, .9, .1, .2); put('swish-soft', t + .15, L, -.7); put('sting-bright-short', g - .02, -28, 0, .35); teriak(g + .03, -21, .1, .55); put('foley-fabric-touch', g + .7, L, .3)
# 19 ngeroyok
t = p['7B']; amb('water_flow-1', '7B', -34); put('swim-1', t + .05, L, -.5, .6); put('002-whoosh-fast', t + .25, L, .5); put('drum-1', t + .5, L, 0, .4); put('splash-3', t + .68, -29, -.4, .4); put('drum-3', t + .85, L, .1, .3); put('009-swish', t + .95, L, .4)
# 20 lebih kecil
t = p['7C']; amb('bubbles-4', '7C', -36, 1.6); put('bass-rumble-medium', t + .05, -28, -.4, 1.0); put('heartbeat-1', t + .25, L, .3, .9); put('dice-shake-2', t + .6, -31, .3, .5); put('drop_003', t + .5, L, .4); put('transform-shrink', w('7C', 'kecil', .96), L, .3, .4); put('writing-marker-draw', t + .9, -30, .3, .4)
# 21 ditabrak
t = p['8A']; g = max(t + .42, w('8A', 'menabrak', .42) + .12); amb('bubbles-1', '8A', -36, 0.5); put('whoosh-medium-hard', g - .4, L, -.5, .4); put('025-punch', g, K, .2, .4, peak=True); put('impact-deep-soft', g + .02, L, 0, .4); put('squish-5', g + .05, L, .3, .25); put('bell-3', g + .2, -30, .3, .4)
# 22 ekor
t = p['8B']; g = max(t + .4, w('8B', 'ekornya', .7) - .02); amb('ocean_wave-4', '8B', -34, 1.2); put('splash-2', t + .08, -29, -.4, .4); put('whoosh-slow-medium', g - .42, L, -.3, .4); put('slap-1', g, K, .1, .35, peak=True); put('impactSoft_heavy_004', g + .02, M, 0); put('splash-5', g + .1, L, -.2, .5); put('faller-1s-soft', g + .2, -30, .5, .6); put('004-whoosh-fast', g + .3, L, .6)
# 23 nggak dimakan
t = p['8C']; g = w('8C', 'nggak', .78); amb('bubbles-4', '8C', -37, 0.9); put('porcelain-2', t + .05, L, -.1, .4); put('impactPlate_light_002', t + .3, L, 0); put('scissors-1', t + .55, -30, .5, .25); put('045-wrong', g + .02, L, -.4, .4); put('029-stamp', g, M, -.4, .3); put('swim-1', g + .4, -29, .5, .5); put('chime-2', g + .55, -31, .3, .35)
# 24 meluk boneka
t = p['9A']; amb('bird-1', '9A', -36); put('cloth2', t + .1, L, 0); put('145-sparkle', t + .3, -29, .2, .5); put('foley-fabric-slide', t + .6, L, 0, .35); put('pluck_002', t + .5, L, -.2, .25); put('time-clock', t + .2, -33, .5, 1.1); put('duck-1', w('9A', 'selucu', .85), -30, 0, .25); put('pop-small-in', t + 1.15, L, -.3)
# 25 foto tersangka
t = p['9B']; amb('traffic-1', '9B', -39); put('081-camera-shutter', t + .1, M, 0, .3); put('impactMetal_light_002', t + .3, L, .2, .3); put('camera-1', t + .62, -28, .3, .25, off=1.05); put('082-camera-shutter', t + .66, M, 0, .3); put('chain-2', t + .78, L, 0, .35); put('mechanical-lock-heavy', t + .98, L, -.5, .3)
# 26 pemindai
t = p['10A']; g = w('10A', 'otak', 1.78) - .1; amb('computerNoise_000', '10A', -39); put('077-scan', t + .05, -28, .2, .6); put('footstep_concrete_001', t + .25, L, -.6); put('135-beep', t + .7, -30, .3, .2); put('digital-scan-subtle', t + .95, -28, .2, .6); put('glass_001', t + 1.2, -30, -.6, .3); put('137-beep', t + 1.45, -30, .3, .2)
put('pop-large-in', g, M, .1); put('notification-success-bubble', g + .1, L, .2, .4); put('squish-2', g + .3, -29, .1, .3); put('digital-process-subtle', g + .55, -29, .4, .6); put('cloth4', g + .8, L, -.5); put('078-scan', g + 1.1, -30, .2, .5)
# 27 otak makin gede
t = p['11A']; amb('bubbles-4', '11A', -36, 0.2)
for i, n in enumerate(('tone-step-1', 'tone-step-2', 'tone-step-3', 'tone-step-4')):
    if n in idx: put(n, t + .15 + i * .32, -29, -.3 + i * .2, .25)
put('transform-grow', t + .1, L, 0, .6); put('plastic-3', t + .5, -29, 0, .35); put('transform-stretch', t + .8, L, 0, .5); put('069-level-up', t + 1.1, -30, .2, .45)
# 28 bosan
t = p['11B']; amb('bubbles-1', '11B', -36, 1.5)
for i in range(6): put(('clock_tick-1', '072-tick', 'clock_tick-2', '074-tick', 'clock_tick-3', '075-tick')[i], t + .08 + i * .28, L, .5, .15)
put('impactSoft_medium_000', t + .15, L, -.2); put('116-fall-tone', t + .6, -31, 0, .6); put('breath-2', t + 1.0, -31, -.1, .5); put('scratch_002', t + .8, -31, -.5, .3)
# 29 nyembur
t = p['11C']; g = max(t + .15, w('11C', 'iseng', .3) - .1); amb('ocean_wave-4', '11C', -34, 1); put('spray-2', g, M, -.1, .5, .003, .06, .4); put('props-splash', g + .15, L, .4, .5); put('gasp-3', g + .1, -30, .4, .3); put('footstep_wood_003', g + .3, L, .5); put('pop-medium-bubble', t + .04, L, -.5)
# 30 raja
t = p['11D']; amb('bubbles-1', '11D', -37, 0.3); put('trumpet-2', t + .05, -29, 0, .7); put('impactMetal_medium_001', t + .06, L, 0, .4); put('drum-5', t + .4, L, 0, .4); put('chain-4', t + .6, -29, .2, .4); put('drum-2', t + .8, L, 0, .3); put('money-coin-drop', t + .95, -29, .5, .3); bur(t + .3, 4, -.6)
# 31 sisi gelap
t = p['12A']; g = w('12A', 'sisi', 1.14); amb('bubbles-4', '12A', -35, 1.8); put('ice-1', t + .04, L, 0, .4); put('impactGlass_light_001', t + .1, L, .1, .3); put('bass-rumble-long', t + .1, -28, .5, 2.0, .05, .3); put('chime-1', t + .5, -31, -.6, .5); put('wind-4', t + .6, -33, .6, 1.4, .1, .2); put('ice-3', g, L, .1, .4); put('impact-heavy-soft', g + .03, L, .3, .4)
# 32 kesapu terang, nyambung ke adegan 1
t = p['12B']; put('reverse-whoosh-short-soft', t + .02, L, .3, .4); put('shimmer-short-bright', t + .25, -29, -.2, .5)
