"""Daftar bunyi episode tokek (LOOP). Dijalankan audio/mix_loop.py: waktu lewat T nyambung ke detik 0."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    return W.get(f'{no}:{kata}', P[no] + cad)
def teriak(t, db, pan=0., d=.55, off=.38):
    put('scream-1', t, db, pan, d, .02, .25, off)
def latar(n, a, b, db, off=0):
    put(n, a, db - 3, -.9, b - a, .08, .1, off); put(n, a, db - 3, .9, b - a, .08, .1, off + .011)
# --- SAMBUNGAN LOOP: suasana ruangan jalan terus dari adegan 30 lewat ujung video sampai akhir adegan 1
latar('crickets-4', p['12A'], T + p['1B'], -39)
# 1 tokek nyamber telunjuk
g = w('1A', 'digigit', .8) + .1; put('footstep_wood_004', .12, L, .5); put('creak1', g - .32, -29, .4, .28); put('whoosh-fast-medium', g - .14, M, .2, .3); put('knifeSlice', g, M, 0, .3); put('impactSoft_medium_001', g + .02, K, 0, .3, peak=True); put('sting-minimal-short', g + .3, -29, 0, .4); put('impactWood_light_002', g + .5, -29, .4, .25)
# 2 ditarik, dicoret
t = p['1B']; g = w('1B', 'ditarik', .4); amb('bird-3', '1B', -38); put('transform-stretch', t + .1, -28, .2, .4); put('footstep_concrete_001', t + .3, L, -.5); put('foley-fabric-slide', t + .5, L, -.4, .35); put('029-stamp', g + .1, M, .4, .3); put('error_004', g + .28, -29, .3, .3); put('footstep_concrete_003', t + 1.2, L, -.5)
# 3 tiga orang kegigit
t = p['2A']; amb('forest-2', '2A', -36)
for i, n in enumerate(('pop-small-in', '049-pop', 'pluck_001')): put(n, t + .12 + i * .26, L, (-.6, 0, .6)[i])
put('gasp-2', t + .42, -28, 0, .35); put('footstep_grass_002', t + .95, L, .4)
# 4 langsung panik
t = p['2B']; g = w('2B', 'panik', .8); amb('fridge-1', '2B', -39); put('138-riser', t + .15, -31, 0, .6, .05, .06, 1.38); put('023-hit-cinematic', g, M, 0, .6); teriak(g + .04, -21, 0, .55); put('heartbeat-1', g + .1, -27, 0, .4)
# 5 tarik tambang di pohon
t = p['2C']; g = w('2C', 'sekuat', .83); amb('leaves-2', '2C', -35); put('creak2', t + .1, L, .3, .45); put('footstep_grass_000', t + .32, L, -.4); put('clothBelt', t + .55, -28, -.2, .35); put('mechanical-ratchet-light', g - .05, -29, .3, .4); put('footstep_grass_004', g + .35, L, -.5); put('transform-grow', g + .3, -29, .4, .45); put('twig_snap-1', g + .75, L, .6, .25)
# 6 ditarik, dari atas meja
t = p['3A']; g = w('3A', 'ditarik', .5); amb('time-clock', '3A', -38); put('foley-wood-slide', t + .08, L, .2, .4); put('096-question', t + .28, -30, .4, .3); put('scratch_002', g, -28, .4, .35); put('087-boing', g + .22, -27, 0, .4); put('sting-bright-short', g + .45, -29, 0, .35)
# 7 gigit barbel
t = p['3B']; g = w('3B', 'kuat', 1.04); amb('computerNoise_002', '3B', -40); put('impactMetal_heavy_001', t + .05, M, -.3, .45); put('chain-2', t + .35, L, .3, .35); put('impactPlate_heavy_002', t + .68, L, .4, .4); put('068-level-up', g + .02, -29, 0, .4)
# 8 tang dan tokek
t = p['3C']; g = w('3C', 'ngunci', .33); amb('generator-1', '3C', -39); put('mechanical-slider-light', t + .04, L, -.3, .28); put('mechanical-latch-heavy', g, K, -.2, .4, peak=True); put('knifeSlice2', g + .1, -26, .3, .3); put('metalLatch', g + .4, L, -.4); put('lever-1', w('3C', 'kayak', 1.04), L, .2, .35); put('030-stamp', w('3C', 'tang', 1.33), M, 0, .3)
# 9 lari
t = p['4A']; amb('wind-3', '4A', -35)
for i, n in enumerate(('footstep_grass_001', 'footstep_grass_003', 'footstep05', 'footstep07', 'footstep_snow_001')): put(n, t + .06 + i * .24, L, -.5 + i * .25)
put('breath-2', t + .3, -29, 0, .4); put('005-whoosh-slow', t + .7, L, .5, .5, .03, .1, .8)
# 10 goyangin tangan
t = p['4B']; amb('cooking-2', '4B', -37)
for i, n in enumerate(('swish-soft', '008-swish', 'swish-medium', '009-swish', '010-swish', 'swipe-medium-soft')): put(n, t + .08 + i * .22, L, (.7, .2)[i % 2], .22)
put('impactTin_medium_001', t + .62, L, .6, .3); put('dishes-3', w('4B', 'kencang-kencang', .92), -29, .5, .4)
# 11 keayun, pusing
t = p['4C']; g = w('4C', 'jatuh', .38); amb('bird-5', '4C', -38); put('whoosh-medium-medium', t + .05, L, -.5, .35); put('move-spin', t + .3, -29, .3, .45); put('chime-3', g + .1, -30, .4, .4); put('whoosh-slow-medium', t + .68, L, .5, .4)
# 12 bukannya lepas
t = p['5A']; g = w('5A', 'lepas', .38); amb('fridge-3', '5A', -38); put('question_003', t + .1, -29, .2, .3); put('gasp-3', t + .25, -30, -.4, .3); put('creak3', g + .05, L, .4, .3); put('pop-medium-in', g + .32, L, 0)
# 13 tokek takut
t = p['5B']; g = w('5B', 'takut', .96); amb('bass-rumble-medium', '5B', -36); put('dice-shake-1', t + .08, -29, .2, .4); put('drip-2', t + .4, L, -.5, .25); put('heartbeat-2', t + .5, -27, 0, .6); put('props-drip', t + .85, L, .5, .25); put('notification-failure-wobble', g, -30, 0, .3)
# 14 gigit lebih kencang
t = p['5C']; g = w('5C', 'lebih', .46); amb('wind-4', '5C', -37); put('impactMining_001', t + .06, L, -.2, .3); put('riser-1s-soft', t + .02, -31, 0, .42); put('explosionCrunch_002', g, M, 0, .4); put('bass-sub-drop-short', g + .02, -25, 0, .5); put('chop_food-3', g + .3, L, .2, .25); put('097-question', g + .75, -31, -.3, .3); put('glass_004', g + .95, -30, .3, .25)
# 15 dicongkel sendok
t = p['6A']; g = w('6A', 'congkel', .83); amb('frying_sizzle-3', '6A', -38); put('drawKnife1', t + .1, -29, -.3, .35); put('whoosh-slow-soft', t + .4, L, -.4, .4); put('impactMetal_light_001', g - .06, M, -.1, .3); put('metalClick', g + .2, L, 0); put('foley-glass-slide', g + .42, L, .2, .3); put('170-cup-clink', g + .7, -29, -.2, .3); put('squish-1', g + 1.0, L, .2, .3); put('metalPot2', g + 1.2, L, .4, .3)
# 16 gigi tajam
t = p['6B']; amb('computerNoise_001', '6B', -38); put('drawKnife3', t + .03, -28, 0, .35)
for i, n in enumerate(('shimmer-short-bright', 'shimmer-short-sparkle', '143-sparkle')): put(n, t + .25 + i * .25, -29, (-.5, 0, .5)[i], .35)
put('scissors-3', t + .88, L, .1, .25)
# 17 lecet, diplester
t = p['6C']; g = w('6C', 'lecet', 1.08); amb('bird-2', '6C', -38); put('scratch_004', t + .05, L, 0, .3); put('046-wrong', t + .32, -30, .3, .35); put('163-paper-tear', t + .75, -29, -.3, .35); put('props-tape', g + .1, -28, .2, .35); put('slap-1', g + .3, L, 0, .25)
# 18 mitos di pos ronda
t = p['7A']; g = w('7A', 'mitos', 1.25); amb('crickets-2', '7A', -35); put('impactWood_heavy_003', t + .05, L, -.7, .35); put('owl-2', t + .3, -32, .6, .5); put('impactWood_medium_002', t + .62, -29, -.7, .3); put('pop-large-bubble', w('7A', 'muncul', .88) - .1, M, 0); put('magic-2', w('7A', 'muncul', .88) + .1, -30, .2, .5); put('122-zap', g + .05, -29, .4, .3); put('016-page-turn', g + .5, L, 0, .3, .01, .06, 1.7)
# 19 nunggu, kalender dicoret
t = p['7B']; amb('time-clock-fast', '7B', -36)
for i, n in enumerate(('writing-marker-tick', 'writing-pencil-tick', 'writing-chalk-tick', 'writing-pen-tick', '165-pencil-write')): put(n, t + .1 + i * .2, L, -.5, .18)
put('page_turn-2', t + 1.1, L, -.4, .3); put('snore-2', t + 1.15, -31, -.2, .55, .05, .15, 1.3); put('116-fall-tone', w('7B', 'lepas', 1.42), -31, .3, .35)
# 20 petir
t = p['7C']; g = w('7C', 'petir', .38) - .05; amb('rain-1', '7C', -31); put('digital-static', g - .08, -29, .3, .2); put('cinematic-thunder-big', g, K, .1, .75); put('gasp-1', g + .12, -28, -.4, .35); put('faller-1s-soft', g + .22, -29, .4, .45)
# 21 nggak beracun
t = p['8A']; g = w('8A', 'beracun', 1.2); amb('bubbles-4', '8A', -37); put('glass_002', t + .1, L, .5, .3); put('footstep_wood_001', t + .35, L, -.4); put('notification-success-chime', t + .6, -31, -.4, .4); put('foley-glass-touch', t + .85, L, .5, .25); put('026-punch', g, M, .4, .3, peak=True); put('047-wrong', g + .15, -29, .3, .3); put('145-sparkle', g + .6, -30, -.4, .4); put('footstep_wood_003', g + .95, L, -.4)
# 22 tokek cuek
t = p['8B']; g = w('8B', 'petir', .92); amb('rain-3', '8B', -34); put('impactPlank_medium_001', t + .06, L, -.4, .3); put('tick_002', t + .35, L, .2, .15); put('click-hover-soft', t + .62, L, .2, .15); put('thunder-1', g, -24, .2, .75); put('123-zap', g + .1, -29, .5, .25); put('impactPlank_medium_003', g + .5, L, .4, .3)
# 23 simpel banget
t = p['9A']; g = w('9A', 'simpel', 1.29); amb('cooking-4', '9A', -37); put('cloth1', t + .1, L, -.3); put('steam_whistle-1', t + .3, -35, -.6, .5); put('confirmation_002', t + .72, -30, -.4, .3); put('click-toggle-on-firm', g - .06, M, .2); put('037-ding', g + .04, -26, .2, .45); put('shimmer-medium-soft', g + .3, -31, .2, .5); put('foley-plastic-touch', g + .72, L, -.3, .25)
# 24 diam kayak patung
t = p['9B']; g = w('9B', 'diam', .33); amb('forest-4', '9B', -36); put('mechanical-lock-heavy', g, -25, 0, .3); put('wing_flap-1', t + .72, -29, .1, .35); put('bird-1', w('9B', 'jangan', 1.04) + .15, -30, .2, .45); put('wing_flap-2', t + 1.4, -31, -.5, .3); put('leaves-4', t + 1.55, -30, .5, .35)
# 25 gantung di atas
t = p['10A']; g = w('10A', 'gantung', 1.08); amb('forest-1', '10A', -37); put('creak3', t + .15, -29, 0, .4); put('093-slide-whistle', t + .4, -31, .4, .5); put('whoosh-3', t + .85, L, -.3, .35); put('028-punch', g, M, -.4, .3, peak=True); put('048-wrong', g + .14, -29, -.3, .3); put('creak1', g + .45, -30, 0, .35); put('whoosh-4', g + .8, L, .3, .35)
# 26 takut jatuh, dari atas
t = p['10B']; g = w('10B', 'jatuh', 1.12); amb('wind-1', '10B', -31); put('scratch_005', t + .1, L, -.3, .3); put('foley-fabric-touch', t + .4, L, .3, .25); put('dice-shake-3', t + .6, -29, 0, .35); put('faller-1s-strong', g - .1, -28, 0, .55); put('142-downlifter', g, -31, 0, .5)
# 27 turunin pelan
t = p['11A']; g = w('11A', 'pelan-pelan', 1.08); amb('bird-4', '11A', -37); put('cloth3', t + .1, L, -.2); put('094-slide-whistle', t + .38, -31, .4, .8, .03, .1, .6); put('footstep_carpet_002', t + .75, L, -.4); put('transform-deflate', g, -29, .3, .5); put('tone-ding-low', g + .42, -31, .4, .35)
# 28 kaki napak
t = p['11B']; g = w('11B', 'nempel', .7); amb('fridge-1', '11B', -39, 2); put('whoosh-slow-soft', t + .2, L, 0, .4); put('squish-2', g, M, -.3, .25); put('impactSoft_medium_003', g + .02, -23, 0, .3); put('pop-2', g + .16, L, .3); put('slime_000', g + .3, -29, .4, .25); put('footstep_carpet_004', g + .62, L, .2); put('041-correct', g + .85, -29, 0, .4)
# 29 mulut kebuka sendiri
t = p['11C']; g = w('11C', 'kebuka', .5); amb('forest-5', '11C', -37); put('zip-out-soft', g - .12, L, -.2, .3); put('pop-large-out', g + .08, M, 0); put('foley-paper-slide', g + .25, L, .5, .35); put('shimmer-short-soft', g + .3, -28, -.2, .4); put('chime-1', g + .42, -29, .2, .4); put('notification-success-sparkle', g + .65, -30, .3, .35)
# 30 telunjuk goyang, nyambung ke adegan 1
t = p['12A']
for i, n in enumerate(('click-clip-soft', 'tick_001', 'click-tap-soft', 'tick_004')): put(n, t + .15 + i * .34, L, (-.4, .1)[i % 2], .15)
put('swipe-slow-soft', t + .05, L, -.3, .4); put('footstep_wood_002', t + .7, L, .5); put('reverse-whoosh-short-soft', T - .25, -29, 0, .4)
