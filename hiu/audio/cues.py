"""Daftar bunyi episode hiu putih (LOOP). Dijalankan audio/mix_loop.py: waktu lewat T nyambung ke detik 0."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    return W.get(f'{no}:{kata}', P[no] + cad)
def teriak(t, db, pan=0., d=.55, off=.38):
    put('scream-1', t, db, pan, d, .02, .25, off)
def latar(n, a, b, db, off=0):
    put(n, a, db - 3, -.9, b - a, .08, .1, off); put(n, a, db - 3, .9, b - a, .08, .1, off + .011)
def bur(t, i=2, pan=0., db=-30, d=.4, off=0):
    put(f'bubbles-{i}', t, db, pan, d, .02, .1, off)
# --- SAMBUNGAN LOOP: suasana laut jalan terus dari adegan 27 lewat ujung video sampai akhir adegan 1
latar('bubbles-1', p['12A'], T + p['1B'], -35)
# 1 hiu berenang lalu mendadak beku
g = w('1A', 'berhenti', .8); put('swim-1', .06, L, -.3, .6); put('whoosh-slow-soft', .3, -29, .3, .45); put('mechanical-latch-heavy', g, M, 0, .3); put('drop_001', g + .12, L, .4); put('sting-minimal-short', g + .3, -29, 0, .4); bur(g + .55, 2, .5); put('drip-1', g + .8, -30, -.4, .3, off=4.3)
# 2 tenggelam, megap-megap
t = p['1B']; g = w('1B', 'kehabisan', 1.0); amb('bubbles-4', '1B', -35, .3); put('faller-1s-strong', t + .05, -28, 0, .85); put('141-downlifter', t + .3, -30, -.4, .6); put('gasp-1', g, -28, .2, .35); put('bass-sub-drop-short', g, L, 0, .6); put('heartbeat-2', g + .35, L, 0, .8); put('pop-large-bubble', g + .6, -28, .4, .3); bur(g + .85, 5, -.3)
# 3 rombongan ikan
t = p['2A']; amb('water_flow-1', '2A', -36, .2)
for i, n in enumerate(('pop-small-bubble', '049-pop', 'pop-small-in', 'pluck_001', 'pop-medium-in')): put(n, t + .1 + i * .19, L, (-.5, .5, -.3, .4, -.6)[i])
put('chime-1', t + 1.08, -30, .2, .3)
# 4 ikan santai
t = p['2B']; amb('ocean_wave-4', '2B', -35, .6); put('drink-2', t + .15, -28, .5, .5); put('glass_002', t + .45, L, .4, .3); put('tone-ding-mid', w('2B', 'diam', .7) + .35, -31, -.3, .5); put('foley-plastic-touch', t + 1.25, L, .1); put('swish-soft', w('2B', 'melayang', 1.45), L, -.3); put('shimmer-short-soft', t + 1.8, -30, .4, .4); bur(t + 1.95, 3, -.5)
# 5 akuarium
t = p['2C']; amb('fridge-1', '2C', -39); put('footstep_wood_001', t + .06, L, -.6); put('foley-glass-touch', t + .3, L, 0); put('impactGlass_light_000', t + .5, -28, 0, .25); put('cloth1', t + .72, -29, -.5); put('pop-medium-bubble', t + .95, L, .4); put('036-ding', w('2C', 'bernapas', 1.2), -28, 0, .5); put('props-drip', t + 1.6, -29, .5, .3); put('foley-fabric-touch', t + 1.85, L, -.4)
# 6 pemindai lab
t = p['3A']; g = w('3A', 'dua', 1.9); amb('computerNoise_001', '3A', -39); put('digital-scan-clear', t + .06, -28, .3, .6); put('footstep_concrete_000', t + .22, L, -.6); put('078-scan', t + .75, -29, .2, .5); put('135-beep', t + 1.2, -30, .4, .2); put('glass_001', t + 1.45, -30, -.6, .3)
put('pop-large-in', g - .15, M, -.2); put('029-stamp', g + .15, M, .3, .3); put('138-riser', t + 1.55, -33, 0, .3)
# 7 dilarang berhenti
t = p['3B']; amb('water_flow-1', '3B', -34, 1.4); put('impactMetal_medium_001', t + .06, L, .4, .4); put('005-whoosh-slow', t + .15, L, -.5, .5); put('impactBell_heavy_000', t + .5, -30, .3, .3); put('001-whoosh-fast', t + .75, L, .1); put('174-tire-screech', t + .95, -31, .2, .35); put('046-wrong', w('3B', 'diam', 1.05) + .08, -28, .4, .35); put('swish-medium', t + 1.45, L, .6)
# 8 kaca pembesar
t = p['4A']; amb('bubbles-1', '4A', -36, 1); put('zip-in-soft', t + .1, L, .4, .4); put('foley-glass-slide', t + .32, L, .2, .3); put('ding-2', t + .58, -30, 0, .35); put('transform-stretch', t + .7, -28, 0, .4); put('095-question', t + .98, -29, -.3, .3)
# 9 rontgen kosong
t = p['4B']; g = t + .2; amb('fridge-3', '4B', -38); put('081-camera-shutter', t + .02, L, 0, .25); put('digital-static', t + .1, -32, -.3, .4); put('030-stamp', g + .12, M, 0, .3); put('error_004', g + .3, -29, .2, .3); put('transform-empty', w('4B', 'udara', .86), L, 0, .4); put('data-number-land', t + 1.05, L, .3, .25); put('137-beep', t + 1.35, -30, -.4, .2); put('drum-1', w('4B', 'pelampung', 1.28), L, 0, .35)
# 10 kantong udara
t = p['4C']; amb('bubbles-4', '4C', -36, 2.5); put('transform-inflate', t + .05, M, 0, .5); put('plastic-2', t + .4, -29, -.2, .3); put('087-boing', t + .62, -28, .2, .35); put('shimmer-short-sparkle', t + .8, -29, 0, .4); put('pop-small-out', t + 1.1, L, .4)
# 11 ekor berhenti
t = p['5A']; g = w('5A', 'berhenti', .94); amb('water_flow-1', '5A', -34, .1); put('006-whoosh-slow', t + .06, L, -.4, .45); put('wing_flap-1', t + .3, -31, .3, .3); put('whoosh-medium-soft', t + .55, L, .3, .35); put('128-power-down', g, -28, 0, .6); put('mechanical-switch-heavy', g + .03, L, -.2, .25); put('creak2', g + .5, -30, .3, .4); put('drop_002', g + .8, L, -.3)
# 12 jatuh ke pasir
t = p['5B']; g = w('5B', 'dasar', 1.08); amb('bubbles-1', '5B', -35, 2.2); put('092-slide-whistle', t + .1, -30, 0, .8)
for i, n in enumerate(('data-tick', '072-tick', '073-tick', 'tick_001')): put(n, t + .15 + i * .21, L, .6, .12)
put('impact-deep-firm', g, K, 0, .45, peak=True); put('footstep_snow_002', g + .06, L, .2, .3); put('dig-1', g + .1, -29, -.2, .35); put('bell-3', g + .32, -30, .4, .4); put('chime-3', g + .55, -31, .5, .25)
# 13 dua hiu
t = p['6A']; g = w('6A', 'martil', 1.93); amb('bubbles-4', '6A', -36, 1.2); put('002-whoosh-fast', t + .03, L, 0); put('drum-3', t + .22, M, 0, .4); put('bass-rumble-short', t + .5, -28, 0, .8); put('096-question', t + .95, -29, 0, .3); put('swipe-fast-firm', g - .6, L, .6, .3); put('hammer-2', g - .28, L, .1, .3); put('drum-5', g, L, 0, .4); put('drawKnife2', g + .16, -30, -.3, .3)
# 14 mompa di dermaga
t = p['6B']; amb('ocean_wave-1', '6B', -34, .5); put('creak1', t + .08, -28, 0, .35); put('wrench-1', t + .3, -30, .1, .3, off=.65); put('creak3', t + .52, -28, 0, .35); put('drip-3', t + .75, L, .4, .3, off=3.62); put('impactMetal_light_002', t + .9, L, .1, .25); put('drip-2', t + 1.02, -29, .4, .2)
# 15 insang disilang
t = p['6C']; g = t + .42; amb('bubbles-1', '6C', -36, .4); put('squish-1', t + .08, L, -.3, .3); put('026-punch', g, M, .3, .35, peak=True); put('047-wrong', g + .12, -28, .2, .35); put('slime_000', t + .3, -30, -.2, .25); bur(t + .85, 2, .4)
# 16 maju terus dari atas
t = p['7A']; amb('water_flow-1', '7A', -34, .8); put('swim-1', t + .04, L, .1, .6); put('007-whoosh-slow', t + .4, L, -.5, .5); put('bicycle_bell-1', t + .72, -32, -.5, .35); put('whoosh-fast-soft', t + .95, L, .5); put('splash-2', t + 1.15, -30, 0, .35)
# 17 dalam mulut
t = p['7B']; amb('water_flow-3', '7B', -33); put('squish-2', t + .06, L, 0, .3); put('wind-3', t + .1, -32, 0, 1.0, .1, .2); put('slime_001', t + .5, -29, .3, .3, off=.95); put('click-snap-firm', t + .8, L, -.3); put('bubbles-3', t + .92, -29, .2, .4); put('drop_003', t + 1.15, L, .4)
# 18 air lewat insang
t = p['7C']; amb('ocean_wave-3', '7C', -34)
for i, n in enumerate(('008-swish', 'swipe-medium-soft', '009-swish', 'swipe-slow-soft')): put(n, t + .1 + i * .34, L, .6 - i * .35, .3)
put('160-water-pour', t + .35, -30, .2, .7); put('041-correct', t + 1.35, -29, 0, .4)
# 19 tidur di kasur
t = p['8A']; g = w('8A', 'tidur', 1.68); amb('crickets-2', '8A', -36); put('foley-fabric-slide', t + .08, L, -.3, .35); put('pluck_002', t + .18, L, -.4, .25); put('question_002', t + .5, -29, .4, .3); put('spring-3', t + .72, -30, .1, .3); put('cloth2', t + .95, L, .3); put('time-clock', t + 1.05, -33, -.5, 1.0); put('097-question', g, -29, .2, .35); put('impactSoft_medium_002', g + .28, L, .3); put('breath-2', g + .4, -31, 0, .35)
# 20 di bawah bulan
t = p['9A']; amb('wind-4', '9A', -34, 2); put('snore-2', t + .05, -30, .3, .75, .05, .15, 1.3); put('chime-4', t + .3, -31, .5, .4); put('shimmer-medium-soft', t + .5, -31, 0, .4)
# 21 melawan arus
t = p['9B']; g = w('9B', 'melawan', 1.1); amb('water_flow-1', '9B', -33, .5); put('wind-1', t + .1, -33, .6, 2.1, .1, .2); put('whoosh-slow-medium', t + .35, L, .5, .5); put('swim-1', g, -28, -.2, .6); put('003-whoosh-fast', g + .3, L, .6); put('010-swish', g + .62, L, -.4); put('pop-medium-out', t + .8, -29, .4); put('splash-3', g + .85, -30, .2, .35)
# 22 mata melek
t = p['9C']; g = w('9C', 'terbuka', .9) - .1; amb('bubbles-1', '9C', -36, 1.5); put('move-zoom-in', t + .04, L, 0, .4); put('drop_004', t + .4, L, .5); put('click-toggle-on-firm', g - .3, L, 0); put('088-boing', g, L, 0, .4); put('sting-playful-short', g + .06, -29, 0, .5); put('pop-3', g + .4, L, .4, .2); put('foley-card-slide', g + .6, -29, -.4, .25)
# 23 hiu dasar laut
t = p['10A']; g = w('10A', 'diam', 2.2); amb('bubbles-4', '10A', -37, 1); put('impactMining_001', t + .06, L, -.4, .35); put('footstep_snow_001', t + .3, L, 0, .3)
for i, n in enumerate(('scissors-2', 'click-clap-soft', 'click-clip-firm', 'tick_002')): put(n, t + .55 + i * .3, -29, .6, .15)
put('impactWood_light_001', t + .75, L, .5); put('scratch_001', t + 1.05, -31, .4, .3); put('snore-1', t + 1.55, -32, -.2, .6, .05, .15, .6); put('impactSoft_heavy_001', g, L, -.1, .3)
# 24 mompa lewat insang
t = p['10B']; g = w('10B', 'memompa', .4); amb('water_flow-3', '10B', -35, .5)
for i, n in enumerate(('pop-2', 'pop-5', 'pop-large-out')): put(n, g - .25 + i * .32, L, .2, .25)
put('drink-4', g, -30, .4, .4); put('162-water-pour', g + .25, -30, -.3, .6); put('notification-success-bubble', g + .65, -29, -.2, .35)
# 25 dermaga, sirip berhenti
t = p['11A']; g = w('11A', 'berhenti', 1.5); amb('ocean_wave-1', '11A', -33, .1); put('footstep_wood_003', t + .05, L, -.5); put('seagull-5', t + .2, -33, .5, .5); put('004-whoosh-fast', t + .45, L, 0); put('splash-1', t + .75, -29, 0, .45); put('foley-wood-touch', t + 1.1, L, .5)
put('sting-bright-short', g - .02, -28, 0, .35); teriak(g + .03, -21, -.1, .55); put('117-fall-tone', g + .2, -31, .1, .5); put('splash-5', g + .5, L, .1, .4); bur(g + .7, 5, 0)
# 26 kejaring
t = p['11B']; g = w('11B', 'nyawanya', .58); amb('bubbles-4', '11B', -34, 2.8); put('whip-1', t + .08, -28, -.4, .3); put('beltHandle1', t + .3, L, .3, .3); put('023-hit-cinematic', g, M, 0, .6); put('handleSmallLeather2', g + .2, L, -.3, .3); put('heartbeat-1', g + .3, L, 0, .8); put('076-alarm', g + .1, -32, 0, .5); put('chain-2', g + .55, -29, .4, .35); put('gasp-3', g + .85, -30, .1, .3); bur(g + 1.05, 2, .4)
# 27 senyum lagi, nyambung ke adegan 1
t = p['12A']; put('reverse-whoosh-short-soft', t + .02, L, .3, .4); put('shimmer-short-bright', t + .28, -29, -.2, .5); put('whoosh-1', t + .62, -29, .2); put('pop-4', t + .9, -28, -.4)
