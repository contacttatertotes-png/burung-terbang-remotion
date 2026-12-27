"""Daftar bunyi episode kecoa (LOOP). Dijalankan audio/mix_loop.py: waktu lewat T nyambung ke detik 0."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    return W.get(f'{no}:{kata}', P[no] + cad)
def teriak(t, db, pan=0., d=.55, off=.38):
    put('scream-1', t, db, pan, d, .02, .25, off)
def latar(n, a, b, db, off=0):
    """latar yang jalan terus lewat beberapa adegan (a sampai b detik, b boleh lewat T)"""
    put(n, a, db - 3, -.9, b - a, .08, .1, off); put(n, a, db - 3, .9, b - a, .08, .1, off + .011)
def kaki(t, n, dt=.07, pan=0., arah=0., db=-29):
    """kaki kecoa kecil di lantai, klipnya gantian"""
    q = ('impactGeneric_light_000', 'click-hover-soft', 'impactGeneric_light_002', 'foley-plastic-touch', 'impactGeneric_light_003', 'click-tap-soft', 'impactGeneric_light_001', 'tick_002')
    for i in range(n): put(q[(i + int(t * 7)) % 8], t + i * dt, db - (i % 2) * 2, pan + arah * i, .08)
# --- SAMBUNGAN LOOP: dengung dapur jalan terus dari adegan 28 lewat ujung video sampai adegan 2
latar('fridge-1', p['12B'], T + p['1B'], -34)
# 1 geprek sandal
g = max(.2, w('1A', 'geprek', .32) + .06)
put('whoosh-fast-hard', g - .03, M, .2, peak=True); put('slap-1', g, K, 0, peak=True); put('impactPlank_medium_001', g, M, -.1); put('impact-deep-soft', g + .01, L)
put('impactTin_medium_002', g + .1, -30, -.6, .3); put('foley-plastic-slide', g + .42, L, .2, .4); put('creak1', g + .8, -30, .3, .4); kaki(g + 1.05, 6, .1, -.4)
# 2 kabur di dapur
t = p['1B']; amb('fridge-1', '1B', -35, 2); put('002-whoosh-fast', t + .03, L, -.4); kaki(t + .1, 24, .08, -.6, .05); put('gasp-1', t + .2, L, -.5)
put('dishes-2', t + .7, -30, .6, .6); put('metalPot2', t + 1.2, -30, .5, .4); put('cooking-2', t + .3, -34, -.7, 1.2); put('swish-medium', w('1B', 'kabur', 1.6), L, .5); put('footstep_concrete_001', t + 1.0, L, -.5); put('footstep_concrete_003', t + 1.45, L, -.4)
# 3 kulit dicolek terus ditekan
t = p['2A']; g = w('2A', 'lentur', 1.9) - .25; amb('fridge-2', '2A', -36)
for i in range(4): put(('impactPlate_light_001', 'impactWood_light_002', 'impactPlate_light_003', 'click-tap-firm')[i], t + .12 + i * .483, M, .1)
put('transform-stretch', g, L, 0, .4); put('087-boing', g + .5, L, .1, .6); put('foley-fabric-touch', t + .05, L, .5); kaki(t + 2.35, 3, .09, .4)
# 4 pelat nekuk bolak-balik
t = p['2B']; amb('forest-2', '2B', -35); put('impactMetal_light_001', t + .03, L, -.3); put('spring-2', t + .3, L, 0, .5); put('clang-2', t + .5, M, 0, .4); put('creak2', t + .12, L, .3, .4); put('087-boing', t + .98, L, .1, .4); put('impactMetal_medium_002', t + 1.45, L, .2); put('bird-3', t + .5, -33, .8, .8); put('cloth2', t + .7, L, -.4)
# 5 diinjak
t = p['3A']; g = w('3A', 'ketindih', .3) + .12; latar('drip-2', p['3A'], p['3A'] + 4.0, -33); put('whoosh-medium-medium', g - .04, L, 0, peak=True); put('footstep_concrete_004', g, K, 0); put('impactSoft_heavy_002', g, M, -.1); put('foley-fabric-slide', g - .3, L, -.3, .3); put('eat-2', g + .12, L, .2, .3); put('impactGlass_light_002', g + .3, -30, .6, .2)
# 6 gepeng
t = p['3B']; put('transform-shrink', t + .1, M, 0, .8); put('squish-1', t + .25, L, -.2, .35); put('foley-plastic-slide', t + .5, L, .3, .3); put('creak3', t + .75, L, -.3, .5); put('arrow-1', t + .5, L, .5, .3, off=1.1); put('click-snap-soft', t + 1.0, L, .2); put('foley-wood-touch', t + 1.25, L, -.5); put('drip-1', t + .95, -30, .7, .4, off=4.3)
# 7 balik lagi
t = p['3C']; put('whoosh-slow-soft', t + .02, L, -.3); put('spring-4', t + .22, M, 0, .6); put('pop-medium-out', t + .24, L, .1); put('impactSoft_medium_001', t + .55, L, -.1); kaki(t + .92, 9, .085, 0, .04); put('043-correct', w('3C', 'tanpa', .8), L, .5, .5); put('shimmer-short-soft', w('3C', 'pecah', 1.25), L, .5, .5)
# 8 numpuk koin
t = p['4A']; amb('clock_tick-2', '4A', -34)
for i in range(11): put(('chips-stack-1', 'money-coin-stack', '103-coin', 'chips-collide-2', 'chips-stack-4', '105-coin', 'chip-lay-1', 'chips-stack-6', 'money-coin-drop', 'chips-collide-4', 'chip-lay-3')[i], t + .08 + i * .135, L, (-.25, .25)[i % 2], .22)
put('creak2', t + 1.62, L, 0, .5); put('breath-1', w('4A', 'nahan', 1.1), -30, 0, .5); put('impactGeneric_light_004', t + 1.95, L, .3); put('foley-wood-slide', t + 2.05, -30, -.3, .2)
# 9 timbangan
t = p['4B']; amb('wind-1', '4B', -35); put('impactBell_heavy_002', t + .03, L, 0, .7); put('creak1', t + .25, L, -.3, .6); put('chain-2', t + .55, L, .4, .5); put('mechanical-ratchet-light', t + .9, L, 0, .5); kaki(t + .15, 22, .08, .45, 0, -30); put('impactMetal_light_003', t + 1.35, L, -.5); put('036-ding', w('4B', 'sendiri', 1.25) + .3, L, -.3); put('bird-1', t + .4, -33, -.8, .7)
# 10 temen nunjuk
t = p['5A']; amb('crickets-2', '5A', -34); put('swish-hard', t + .04, L, -.4); put('swish-soft', t + .5, L, .1); put('foley-plastic-touch', t + .75, L, -.1); put('swish-medium', t + 1.0, L, -.1); put('cloth3', t + .25, L, .4); put('052-pop', w('5A', 'geprek', 1.0), L, .5); put('footstep_wood_002', t + .6, L, .6); put('footstep_wood_000', t + 1.35, L, -.5); put('electric-1', t + .1, -35, .1, 1.)
# 11 kepala putus (bahaya)
t = p['5B']; g = w('5B', 'putus', .25) + .04; amb('wind-2', '5B', -35, 2); put('reverse-whoosh-short-strong', g - .02, M, 0, peak=True);
put('mechanical-latch-heavy', g, K, 0, .3, peak=True); put('wood_chop-2', g, M, -.1, .3, peak=True); put('089-boing', g + .1, L, .4, .5); put('impactSoft_medium_004', g + .76, L, .6); put('whoosh-slow-medium', g + .15, L, .5, .5)
# 12 panik
t = p['5C']; teriak(t + .03, -21, 0, .55); put('impact-heavy-soft', t + .01, L); amb('wind-2', '5C', -36, 4); kaki(t + .1, 11, .08, -.3, .03); put('heartbeat-1', t + .55, L, 0, .5); put('wing_flap-2', t + .7, -30, .6, .2)
# 13 berhenti napas
t = p['6A']; g = w('6A', 'berhenti', 1.2); amb('fridge-3', '6A', -36); put('impactPlank_medium_003', t + .02, L, -.3); put('breath-2', t + .15, M, .2, .8); put('bubbles-4', t + .75, -30, -.2, .5, off=2.4); put('notification-failure-deflate', g - .02, L, 0, .6); put('029-stamp', g + .03, M, 0, .3, peak=True); put('writing-chalk-tick', t + .5, L, .5); put('creak3', t + 1.75, -30, -.4, .4); put('foley-paper-touch', t + 2.05, L, .4)
# 14 kehabisan cairan
t = p['6B']; amb('crickets-1', '6B', -34); put('pour-1', t + .05, L, 0, 1.25, .05, .15); put('drip-3', t + .3, L, -.6, .35, off=3.6); put('drip-4', t + .7, L, .6, .3); put('splash-4', t + .95, L, .2, .4); put('digital-power-down', t + .5, L, .7, .7); put('transform-empty', t + .25, -30, 0, .8)
# 15 muka kecoa
t = p['7A']; amb('crickets-4', '7A', -34); put('move-zoom-in', t + .02, M); put('pop-large-in', t + .1, L); kaki(t + .3, 9, .1, -.5, .12); put('whoosh-slow-soft', t + .55, L, .5, .5); put('click-clip-soft', t + .8, L, -.2); put('breath-3', w('7A', 'napas', .7), L, .1, .45)
# 16 lubang napas
t = p['7B']; amb('crickets-2', '7B', -35, 5)
for i in range(8): put(('pop-small-in', '049-pop', 'pop-small-bubble', '050-pop', 'pop-small-out', '051-pop', 'pop-1', 'pop-3')[i], t + .08 + i * .075, L - i % 2, -.5 + i * .14, .12)
put('spray-1', t + .85, -29, -.3, .35); put('spray-2', t + 1.55, -30, .3, .3); put('lighter-2', t + 1.2, -30, .5, .2); kaki(t + 2.0, 6, .09, .3); put('scroll_002', t + 1.85, L, -.4)
# 17 jepitan di hidung
t = p['7C']; amb('wind-3', '7C', -35); put('click-clap-firm', t + .05, M, 0); put('foley-wood-touch', t + .2, L, .1); put('squish-2', t + .12, L, 0, .2); put('cloth1', t + .4, L, -.6); put('bird-5', t + .25, -33, .8, .5, off=1.)
# 18 cairan pelan (tembus pandang)
t = p['8A']; amb('spaceEngineLow_001', '8A', -37); put('digital-scan-clear', t + .03, L, -.3, .7); put('bubbles-1', t + .1, -31, 0, 2.1, .05, .1, 1); put('heartbeat-2', t + .45, L, 0, .8); put('squish-5', t + .9, L, .2, .3); put('slime_000', t + 1.3, L, -.1, .4); put('foley-glass-slide', t + 1.7, L, .3, .4); put('heartbeat-1', w('8A', 'pelan', 1.6), L, 0, .7); put('digital-blip-subtle', t + .8, L, .6)
# 19 luka nutup
t = p['8B']; g = w('8B', 'nutup', .9); latar('drip-2', p['8B'], p['9A'], -34, 1); put('zip-out-soft', t + .15, L, -.2, .5); put('bubbles-2', t + .4, L, .2, .3); put('props-tape', g - .3, L, .2, .4); put('impactSoft_medium_003', g, M, 0); put('foley-paper-touch', g + .06, L, .1); put('shimmer-short-sparkle', g + .15, M, .3, .6); put('foley-card-touch', g + .5, L, -.2)
# 20 kaget di meja makan
t = p['9A']; amb('fridge-1', '9A', -35, 3); put('drink-2', t + .08, L, .4, .35); put('gasp-2', t + .5, L, .3, .5); put('171-cup-clink', t + .72, M, .5, .4); put('foley-glass-touch', t + .95, L, .4); kaki(t + .15, 16, .085, -.5, .03); put('cloth4', t + .55, L, .2); put('foley-fabric-slide', t + 1.2, L, -.3, .3); put('cooking-3', t + .1, -35, -.7, 1.3)
# 21 siang malam di jendela
t = p['9B']; amb('crickets-1', '9B', -34, 4)
put('rooster-3', t + .55, -32, .7, .7); put('006-whoosh-slow', t + .3, L, -.5, .6); put('007-whoosh-slow', t + 1.05, L, .5, .6); put('owl-2', t + 1.5, -31, -.7, .6); put('time-clock-fast', t + .1, -31, 0, 2.1); put('shimmer-medium-soft', t + .05, L, .3, .8); kaki(t + .2, 10, .2, -.4, .05); put('005-whoosh-slow', t + 1.75, L, 0, .5)
# 22 kalender dicoret
t = p['9C']; amb('clock_tick-1', '9C', -34)
for i in range(5): put(('writing-marker-tick', 'writing-marker-draw', '165-pencil-write', 'writing-chalk-draw', 'writing-highlighter')[i], t + .06 + i * .125, L, -.3 + i * .1, .12)
put('bell-2', t + .7, L, -.1, .2); kaki(t + .1, 8, .09, .5, .03)
# 23 mati juga
t = p['10A']; g = w('10A', 'mati', 1.6) - .1; amb('fridge-3', '10A', -36); kaki(t + .1, 14, .09, -.2, .02); put('notification-failure-wobble', t + .75, L, 0, .6); put('091-slide-whistle', g - .3, L, 0, .35); put('impactWood_medium_002', g, K, 0); put('foley-wood-touch', g + .18, L, .2); put('gasp-3', g + .22, L, -.5, .5); put('footstep_wood_003', g + .6, L, .6); put('cloth1', t + .4, L, .5); put('creak1', t + 1.2, -30, .7, .4)
# 24 nggak punya otak
t = p['10B']; g = w('10B', 'otak', .95) - .12; amb('forest-4', '10B', -35); put('pop-small-bubble', t + .02, L, .1); put('pop-medium-bubble', t + .1, L, .2); put('pop-large-bubble', t + .18, M, .1); put('squish-1', t + .55, L, 0, .3); put('030-stamp', g + .02, M, .1, .3, peak=True); put('notification-failure-pluck', g + .1, L, 0, .4); kaki(t + .35, 7, .09, -.3); put('leaves-4', t + .9, -31, -.7, .4)
# 25 nggak bisa minum
t = p['11A']; g = w('11A', 'minum', 1.25); latar('drip-2', p['11A'], p['11B'], -34, .5)
for i in range(3): put(('splash-3', '160-water-pour', '161-water-pour')[i], t + .2 + i * .56, L, .4, .3, off=(1., 0, 0)[i])
put('drip-1', t + .5, L, .5, .4, off=4.3); put('bubbles-3', t + .95, L, .3); put('047-wrong', g - .05, L, .5, .35); put('impactSoft_medium_000', g - .04, L, .4); kaki(t + .1, 5, .12, -.2)
# 26 kehausan di gurun
t = p['11B']; amb('wind-4', '11B', -34); put('impactMining_002', t + .05, L, -.1); put('impactGlass_medium_001', t + .22, L, .5, .3); put('glass_003', t + .4, -30, .6, .3); put('campfire-2', t + .3, -34, .5, 1.); put('crow-1', t + .75, -31, .7, .6); put('leaves-3', t + .55, -31, -.6, .4); put('footstep_snow_002', t + .95, L, -.3); put('faller-1s-soft', t + .05, -31, 0, .8)
# 27 ngejar lagi
t = p['12A']; amb('fridge-2', '12A', -36, 6); kaki(t + .05, 30, .08, -.3, .02)
for i in range(6): put(f'footstep_wood_00{i % 5}' if i != 3 else 'footstep_concrete_002', t + .15 + i * .4, L, .4 - i * .03)
put('whoosh-3', t + .5, L, .5, .4); put('cloth2', t + 1.0, L, .4); put('whoosh-medium-soft', t + 1.45, L, .4); put('foley-plastic-slide', t + 1.8, L, .5, .3); put('breath-3', t + 2.1, L, .3, .4); put('swish-hard', t + 2.35, L, .3)
# 28 sandal naik lagi, langsung nyambung ke adegan 1. Bunyi terakhir sengaja lewat ujung video
t = p['12B']; put('swipe-slow-soft', t + .05, L, .3, .5); kaki(t + .08, 8, .1, -.3); put('foley-fabric-touch', t + .2, L, .5); put('creak3', t + .4, -30, .4, .4); put('reverse-whoosh-medium-soft', T + .2, L, .1, peak=True)
