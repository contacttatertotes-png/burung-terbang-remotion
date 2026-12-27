"""Daftar bunyi episode kapibara (LOOP). Dijalankan audio/mix_loop.py: waktu lewat T nyambung ke detik 0."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    return W.get(f'{no}:{kata}', P[no] + cad)
def teriak(t, db, pan=0., d=.55, off=.38):
    put('scream-1', t, db, pan, d, .02, .25, off)
def dayung(t, pan=0., db=L, i=0):
    """satu kayuhan: bilah masuk air, tarikan, kayu berderit pelan"""
    put(('160-water-pour', 'splash-3', 'splash-4')[i % 3], t, db, pan, .5, off=(0, 1., 0)[i % 3]); put(('foley-wood-slide', 'foley-wood-touch')[i % 2], t + .22, db - 3, pan * .6, .3)
def latar(n, a, b, db, off=0):
    """latar yang jalan terus lewat beberapa adegan (a sampai b detik, b boleh lewat T)"""
    put(n, a, db - 3, -.9, b - a, .08, .1, off); put(n, a, db - 3, .9, b - a, .08, .1, off + .011)
# --- SAMBUNGAN LOOP: air dan burung jalan terus dari adegan 26 lewat ujung video sampai adegan 2
latar('water_flow-3', p['13A'], T + p['2A'], -31, 1)
latar('forest-1', p['13A'] + .2, T + p['2A'], -34, 1)
# 1 kapibara santai (nyambung dari adegan terakhir)
put('bird-5', .55, -31, .7, 1.); put('foley-wood-touch', .9, L, -.1); put('eat-5', 1.15, -30, -.4, .4); put('bubbles-3', 1.62, L, .3)
# 2 sebelah buaya
t = p['1B']; put('swish-soft', t + .02, L, .2); put('breath-3', t + .3, L, .5, .6); put('foley-fabric-slide', t + .72, L, -.3); put('impactSoft_medium_001', t + .5, L, .6); put('drip-1', t + .85, L, .4, .4, off=4.3)
# 3 dari perahu
t = p['2A']; amb('water_flow-1', '2A', -32, .3); dayung(t + .12, -.4, M); dayung(t + 1.0, -.3, L, 1); put('creak2', t + .55, L, -.2, .5); put('foley-fabric-touch', t + .42, L, .4); put('051-pop', t + .75, L, .5); put('bird-4', t + .3, -32, .8, .7)
# 4 mau teriak
t = p['2B']; g = w('2B', 'teriak', .5); amb('water_flow-1', '2B', -34, .9); put('breath-2', t + .1, M, -.1); put('cloth1', t + .22, L, -.3); put('cloth3', t + .34, L, .3); put('whoosh-medium-soft', g - .05, L, .3); put('leaves-3', g + .75, L, .7, .4); put('creak3', t + 1.2, L, -.4); put('bubbles-2', t + 1.75, L, -.5); put('footstep_grass_002', t + 2.0, L, .7); put('splash-2', t + 1.5, -31, .5, .4)
# 5 jangan dulu
t = p['3A']; amb('water_flow-3', '3A', -34); put('swish-hard', t + .03, M, .4); put('click-clap-firm', t + .16, L, .5); put('046-wrong', t + .5, L, .4, .35); put('foley-fabric-touch', t + .4, L, -.3); put('impactWood_light_001', t + .7, L, -.4)
# 6 buaya nguap
t = p['3B']; amb('forest-3', '3B', -35); put('snore-1', t + .15, L, 0, .8); put('transform-stretch', t + .2, L, -.2, .6)
for i in range(6): put('wing_flap-2' if i % 2 else 'foley-paper-touch', t + .3 + i * .3, -32, -.5 + i * .2, .12)
put('impactWood_medium_002', t + 1.72, M, 0); put('foley-fabric-slide', t + 1.3, L, .3); put('bubbles-5', t + 2.05, L, -.6)
# 7 timbangan
t = p['4A']; amb('wind-1', '4A', -36); g = w('4A', 'lima', 2.1)
for i in range(3): put(f'footstep_grass_00{i}', t + .1 + i * .32, L, -.4 + i * .15)
put('impactPlate_medium_002', t + 1.05, M, -.1); put('spring-3', t + 1.14, L, .2, .5); put('mechanical-ratchet-light', g - 1.0, L, .5, .8); put('eat-4', t + .75, L, -.1, .3); put('036-ding', w('4A', 'kilo', 2.5) + .3, L, .5); put('creak1', t + 1.6, -30, -.2, .5); put('foley-fabric-touch', t + 2.3, L, -.3); put('072-tick', g - .1, L, .5, .2); put('bird-3', t + .4, -32, -.7, .8)
# 8 gigi tajam
t = p['4B']; amb('wind-1', '4B', -36, 4); put('move-zoom-in', t + .02, L); put('squish-1', t + .15, L, 0, .3); put('drawKnife1', w('4B', 'tajam', .9) + .02, M, .2); put('shimmer-short-bright', t + 1.12, L, .4, .5); put('eat-1', t + .5, L, -.2, .4); put('leaves-4', t + .75, -30, -.6, .4)
# 9 bawah air, nyaplok
t = p['5A']; g = w('5A', 'ikan', 1.2); put('bubbles-1', t, -30, -.3, nxt['5A'] - t, .05, .06, 1); amb('water_flow-3', '5A', -36, 3); put('swim-1', t + .1, L, -.4, 1.); put('bubbles-4', t + .3, L, .5, .8, off=2.4); put('whoosh-fast-soft', g - .22, M, -.1); put('chop_food-3', g + .03, M, .1, .25, peak=True); put('bubbles-2', g + .12, M, .4); put('squish-1', g + .2, L, .2, .25)
# 10 ikan di mulut
t = p['5B']; amb('water_flow-1', '5B', -33, 1.6); put('splash-2', t + .02, M, .1, .6); put('squish-2', t + .35, L, .2, .3); put('eat-3', t + .52, M, 0, .5); put('splash-4', t + .75, L, -.4, .3); put('drip-2', t + .7, L, .5, .3)
# 11 mikir
t = p['6A']; amb('water_flow-3', '6A', -35, 4.5); put('pop-small-in', t + .26, L, .2); put('pop-medium-in', t + .4, L, .4); put('pop-large-bubble', t + .55, M, .6); put('scratch_002', t + .1, L, -.2, .25); put('creak3', t + .8, L, -.4)
# 12 khayalan
t = p['6B']; put('shimmer-medium-sparkle', t, M, 0, 1.1); amb('forest-1', '6B', -34, 6)
for i in range(4): put(('footstep_grass_000', 'footstep_grass_003', 'footstep_grass_001', 'footstep_grass_004')[i], t + .1 + i * .27, L, -.3 + i * .15)
put('pop-small-bubble', t + .5, L, .5); put('pop-medium-bubble', t + .85, L, -.5)
# 13 ternyata enggak (bahaya)
t = p['7A']; g = w('7A', 'enggak', .45) - .04; amb('wind-2', '7A', -35, 2); put('reverse-whoosh-short-strong', g, M, 0, peak=True); put('impact-deep-soft', g, M); teriak(g + .03, -21, 0, .5)
# 14 anak kapibara, mata buaya nongol
t = p['7B']; g = w('7B', 'tetap', .9); amb('forest-5', '7B', -34)
for i in range(6): put(('footstep_grass_002', 'footstep_grass_004', 'footstep_carpet_001')[i % 3], t + .05 + i * .14, L, .3 - i * .12)
put('foley-plastic-touch', t + .3, L, -.5); put('bass-rumble-short', g - .1, L, 0, nxt['7B'] - g, .1, .1); put('splash-2', g - .1, M, 0, .5); put('impact-heavy-soft', g + .02, M); put('water_flow-1', g + .2, -32, .2, 1.1, .1, .1, 1); put('bubbles-3', g + .55, L, .2); put('heartbeat-1', g + .4, L, 0, .8)
# 15 betina datang
t = p['8A']; amb('crickets-2', '8A', -35)
for i in range(4): put(('impactSoft_medium_000', 'impactSoft_medium_003')[i % 2], t + .08 + i * .34, L, .8 - i * .15); put(f'footstep_grass_00{i}', t + .12 + i * .34, -30, .8 - i * .15)
put('shimmer-short-soft', w('8A', 'betina', .8), M, .4, .6); put('052-pop', t + .3, L, -.2); put('050-pop', t + .85, L, -.1); put('foley-fabric-slide', t + 1.3, L, -.6)
# 16 roti buaya
t = p['8B']; g = w('8B', 'roti', .8); amb('forest-3', '8B', -36, 6); put('impactPlate_heavy_001', t + .03, M, -.2, .5); put('foley-plastic-slide', t + .3, L, .4, .4); put('gasp-1', t + .42, L, .1); put('move-zoom-in', g, L, 0); put('foley-paper-slide', t + 1.05, L, -.5, .3)
# 17 nikahan Betawi: dua kerincing rebana saja, bukan musik
t = p['8C']; g = w('8C', 'setia', 1.5); amb('forest-3', '8C', -35, 8)
put('tambourine-1', t + .06, L, -.5, .4); put('tambourine-3', t + 1.1, L, .5, .4)
put('celebration-confetti', t + .15, L, .2, .7); put('foley-fabric-touch', t + .65, L, .4); put('pop-large-in', g - .1, M); put('chime-2', g + .02, L, .2, .5); put('foley-paper-touch', t + 1.75, L, -.4)
# 18 rawa Amerika: kodok
t = p['9A']; amb('crickets-1', '9A', -32); put('swim-1', t + .1, L, -.4, .9, off=.4); put('frog-1', t + .9, -29, .7); put('creak2', t + .3, L, .1, .5); put('splash-4', t + .75, L, .5, .4)
# 19 tujuh dari sepuluh
t = p['9B']; g = w('9B', 'tujuh', .14) - .1; amb('crickets-1', '9B', -35, 3); put('impactPlank_medium_003', t + .02, L)
for i in range(7): put(('072-tick', '073-tick', '074-tick', '075-tick', '049-pop', '051-pop', '038-ding')[i], g + i * .09, L if i < 6 else M, (-.4, .4)[i % 2], .2)
put('writing-chalk-tick', t + 1.0, L, -.3); put('foley-wood-touch', t + 1.45, L, .4); put('frog-3', t + 1.75, -29, -.7); put('bubbles-5', t + 1.95, L, .6)
# 20 balik ke jantan yang sama
t = p['9C']; amb('crickets-1', '9C', -34, 6); put('swim-1', t + .02, M, -.6, 1.); put('splash-3', t + .5, L, -.3, .4, off=1.1); put('heartbeat-2', t + .75, L, 0, .6); put('pop-large-bubble', t + 1.13, M); put('drip-3', t + .95, L, .6, .35, off=3.6)
# 21 telur beda bapak
t = p['10A']; g = w('10A', 'satu', 1.1) - .1; amb('forest-2', '10A', -35); put('leaves-1', t + .05, L, 0, .5)
for i in range(3): put(('pop-small-out', 'pop-medium-out', 'pop-large-out')[i], g + i * .14, M, -.6 + i * .6)
for i in range(5): put(('impactGlass_light_001', 'impactWood_light_003', 'foley-glass-touch', 'impactWood_light_004', 'impactGlass_light_003')[i], t + .45 + i * .43, -30, -.4 + i * .2, .15)
put('096-question', w('10A', 'bapak', 2.2) + .28, L, .3, .4); put('twig_snap-1', t + 1.75, L, -.5)
# 22 gonta-ganti
t = p['10B']; g = w('10B', 'gontaganti', 1.3); amb('ocean_wave-1', '10B', -34, .3); put('pop-medium-in', t + .22, L, -.5); put('heartbeat-1', t + .3, L, -.4, .6); put('breath-3', t + .75, L, 0, .5); put('swish-medium', g - .06, M, .1); put('031-glass-break', g + .1, L, -.5, .4); put('pop-large-in', g + .22, L, .6); put('chime-3', w('10B', 'pasangan', 1.8) + .1, L, .6, .5); put('impactSoft_medium_004', t + 1.0, L, -.2); put('leaves-5', t + 2.2, L, .7, .35)
# 23 muka kalem
t = p['11A']; g = w('11A', 'kalemnya', 1.1); amb('water_flow-3', '11A', -34, 4.5); put('bubbles-1', t + .1, L, -.2, .6, off=3.5); put('sting-minimal-short', g + .1, M); put('squish-2', g + .06, L, 0, .3); put('spray-1', t + .75, L, .1, .35); put('drip-4', t + 1.55, L, .5, .3); put('splash-4', t + .4, L, .6, .4)
# 24 menjauh, dari atas
t = p['11B']; amb('water_flow-1', '11B', -32, .5); dayung(t + .1, -.2, M, 2); dayung(t + .75, -.1, L); dayung(t + 1.35, -.2, L, 1); put('arrow-1', t + .36, L, .4, .3, off=1.1); put('bird-1', t + .5, -32, .8, .8)
# 25 aman
t = p['12']; amb('water_flow-1', '12', -33, 1.5); put('gasp-2', t + .04, L, -.4, .5); put('creak1', t + .5, L, 0, .5); put('cloth4', t + .2, L, -.4); dayung(t + .95, .6, L, 2); put('043-correct', w('12', 'aman', 1.1) + .3, L, 0, .35); put('bird-3', t + .7, -31, .7, .7)
# 26 baru belok
t = p['13A']; dayung(t + .08, -.4, M, 1); dayung(t + .72, -.3, L, 0); put('creak2', t + .4, L, -.1, .5); put('leaves-2', t + .75, L, .6, .45)
# 27 semak kesibak, langsung nyambung ke adegan 1. Bunyi terakhir sengaja lewat ujung video
t = p['13B']; put('leaves-1', t + .02, M, .2, .6); put('leaves-3', t + .32, M, -.2, .5); put('twig_snap-2', t + .5, L, .4); put('leaves-5', t + .72, L, -.6, .5); put('swish-medium', t + .15, L, 0); put('foley-wood-slide', t + 1.05, L, -.2, .4); put('160-water-pour', T - .2, L, -.4, .55); put('bubbles-1', T - .9, -31, .4, 1.6, .05, .1, 1.2)
