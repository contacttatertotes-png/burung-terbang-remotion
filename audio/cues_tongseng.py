"""Daftar bunyi episode tongseng anjing. Dijalankan oleh mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(panel, kata, d=.3): return W.get(f'{panel}:{kata}', p[panel] + d)
def teras(a, b, off):
    """burung + kuah mendidih. Akhir 12B menyambung ke awal 1: klipnya satu, ujungnya tanpa fade"""
    for s, o in ((-.9, 0), (.9, .011)): put('forest-1', a, -37, s, b - a, .002, .002 if b >= T else .06, off + o)
    put('cooking-2', a, -33, .1, b - a, .002, .002 if b >= T else .06, off)
OFF = 4.5
teras(0, p['2A'], OFF)
# 1 temen nawarin panci, tutupnya goyang
put('metalPot3', .3, M, 0); put('cloth1', .05, L, -.4); put('metalClick', .95, L, .2); put('impactMetal_light_002', 1.35, L, .15); put('steam_whistle-2', 1.55, L - 4, .3, .5, fo=.2); put('impactMetal_light_000', 2.1, L, -.1)
# 2A sendok, layar merah, virus nongol
put('045-wrong', p['2A'] + .1, K); put('impact-deep-hard', p['2A'] + .14, K); put('gasp-2', p['2A'] + .22, L, -.3); put('076-alarm', p['2A'] + .3, L, .5, .5, fo=.15); put('heartbeat-1', p['2A'] + .75, M, 0, .6)
amb('fridge-2', '2A', -38); put('transform-shrink', p['2A'] + 1.2, L, .3); put('pop-large-bubble', w('2A', 'anjing') - .05, M, -.4); put('slime_001', w('2A', 'anjing') + .15, L, -.4, .6, off=.7)
# 2B anjing kena rabies
amb('wind-1', '2B', -36); put('dog-3', p['2B'] + .08, M, 0); put('dog-2', p['2B'] + .32, L, .1); put('roar-2', w('2B', 'rabies') - .3, M, 0, 1.2, fo=.3)
for i in range(6): put(('pop-1', 'pop-3', 'pop-5', 'pop-2', 'pop-4', 'pop-small-bubble')[i], w('2B', 'rabies') - .05 + i * .16, L, (-.7, .7, -.8, .8, -.4, .4)[i])
# 3A dapur, ngaduk
amb('cooking-1', '3A', -33); put('lighter-1', p['3A'] + .02, L, .3, .4); put('foley-wood-touch', p['3A'] + .5, M, .4); put('metalPot2', p['3A'] + 1.0, L, .4); put('impactWood_light_001', p['3A'] + 1.55, L, .3); put('037-ding', w('3A', 'yaudah') + .3, L, -.3)
# 3B kuah mendidih, virus panik
amb('cooking-3', '3B', -29); put('bubbles-1', p['3B'] + .05, M, -.4, 1.9, off=2.4, fo=.2); put('bubbles-2', w('3B', 'mendidih'), M, .5); put('pop-large-in', p['3B'] + .95, L, -.6); put('bubbles-5', p['3B'] + 1.2, M, .6); put('transform-inflate', p['3B'] + .45, L, 0)
# 4 mati satu-satu
amb('cooking-3', '4', -30, .5); a, b = w('4', 'matang'), w('4', 'mati')
for i in range(6): put(f'tone-step-{5 - min(i, 4)}', a + (b - a) / 6 * i, L, (-.5, .4, 0, -.6, .6, 0)[i]); put(('049-pop', '050-pop', '051-pop', '052-pop', 'bubbles-3', 'pop-medium-bubble')[i], a + (b - a) / 6 * i + .04, M, (-.5, .4, 0, -.6, .6, 0)[i])
put('shimmer-short-soft', b + .25, L, .2); put('116-fall-tone', b + .3, L - 3, 0, .6, fo=.2)
# 5A warung, mikir
amb('cooking-4', '5A', -37); put('porcelain-2', p['5A'] + .05, L, .3); put('swish-soft', w('5A', 'ternyata') - .05, L, .4); put('pop-medium-in', w('5A', 'ternyata') + .08, M, .5); put('096-question', p['5A'] + .75, L, .3); put('notification-attention-clear', w('5A', 'bahaya') - .06, M, .5)
# 5B mangkuk dicoret, pisau turun, layar merah
amb('fridge-1', '5B', -38); h = w('5B', 'motong') + .02
put('writing-marker-draw', w('5B', 'makan') - .08, M, -.2, .3); put('writing-marker-tick', w('5B', 'makan') + .24, M, .1); put('foley-wood-slide', h - .7, M, -.5, .5); put('drawKnife1', h - .45, M, .5)
put('reverse-whoosh-short-strong', h - .06, L, .3, peak=True); put('chop_food-3', h + .01, K, 0); put('cinematic-slam-big', h, M, 0, .85, fo=.3)
for i in range(3): put(('pop-1', 'pop-4', 'pop-2')[i], h + .2 + i * .13, L, (i - 1) * .6)
# 6A sawah
amb('forest-2', '6A', -34); amb('wind-2', '6A', -40); put('bird-3', p['6A'] + .1, L, .7, .8); put('wood_chop-1', p['6A'] + .35, L, .5); put('leaves-2', p['6A'] + .95, L, -.5); put('pop-large-out', w('6A', 'diduga') + .02, M, .4); put('095-question', w('6A', 'diduga') + .3, L, .7); put('zombie-1', w('6A', 'rabies') + .1, L - 3, 0, .5, fo=.2)
# 6B motong, berhenti, lihat tangan
amb('cooking-4', '6B', -38, 3)
for i, t in enumerate((.02, .55, 1.0)): put(('chop_food-1', 'chop', 'impactWood_light_003')[i], p['6B'] + t, M, .1)
put('knifeSlice', p['6B'] + .3, L, .1); put('foley-wood-touch', w('6B', 'padahal') + .02, L, .2); put('cloth3', w('6B', 'padahal') + .15, M, .5); put('foley-fabric-touch', w('6B', 'ngerasa'), L, .5); put('097-question', w('6B', 'digigit') - .02, M, .5)
# 7 luka, virus masuk, layar merah
amb('fridge-3', '7', -38); a, b = w('7', 'masuk'), w('7', 'luka')
put('swish-medium', p['7'] + .15, L, -.5); put('digital-blip-subtle', p['7'] + .55, L, -.4)
for i in range(5): put(('swish-soft', '008-swish', '009-swish', '010-swish', 'swipe-fast-soft')[i], a - .55 + i * .467, L, (.5, .1, .6, -.5, .4)[i]); put(('pop-small-in', 'bubbles-5', 'pop-medium-in', 'bubbles-3', 'pop-large-in')[i], a + i * .467, M, -.5)
put('impact-deep-firm', b - .04, K); put('bass-rumble-long', b, -31, 0, nxt['7'] - b, .05, .1); put('heartbeat-2', b + .35, M, -.2); put('heartbeat-1', b + .95, M, -.2, .6)
# 8 beli yang udah dipotong
amb('cooking-4', '8', -37, 1); put('props-shop-bell', p['8'] + .03, M, .7, .8); put('100-cash-register', w('8', 'yaudah') + .05, L, -.6, .7, fo=.2); put('plastic-3', p['8'] + 1.2, M, .5); put('plastic-1', p['8'] + 1.95, M, .5); put('plastic-2', p['8'] + 2.5, L, .4); put('036-ding', w('8', 'dipotong') + .15, L, .2)
# 9A malam, tikus, anjing galak
amb('crickets-2', '9A', -37); put('leaves-4', p['9A'] + .08, L, -.3); put('twig_snap-1', p['9A'] + .5, M, .4); put('cinematic-drum-big', p['9A'] + .85, M, 0, 1.1, fo=.4); put('roar-1', w('9A', 'makan') - .2, M, 0, 1.4, fo=.4); put('gasp-1', w('9A', 'makan') + .25, L, .2); put('eat-3', w('9A', 'lain') + .3, L, .1)
# 9B badan transparan
amb('fridge-2', '9B', -38); put('digital-scan-clear', p['9B'] + .02, M, -.3); put('077-scan', p['9B'] + .75, L, .4, .8); put('squish-1', w('9B', 'cacing') + .3, L, -.3); put('bubbles-2', w('9B', 'racun') - .02, M, .3); put('drip-2', w('9B', 'racun') + .3, L, -.4, .6)
put('squish-2', w('9B', 'mangsanya') + .1, L, .3); put('slime_000', w('9B', 'bisa') - .1, L, 0, .5); put('squish-5', w('9B', 'numpuk') + .1, M, -.2); put('transform-fill', w('9B', 'numpuk') + .05, L, 0); put('drip-3', w('9B', 'badannya') + .1, L, .4)
# 10 papan menu dicoret tiga kali (waktu coret dari gambarnya)
CORET = (w('10', 'nggak') - p['10'], w('10', 'disarankan') - p['10'] + .17, w('10', 'dimakan') - p['10'])
amb('cooking-4', '10', -38, 2); put('chain-2', p['10'] + .05, L, -.6, .6); put('props-page-turn', p['10'] + .5, L, .3)
for i, t in enumerate(CORET): put(('writing-marker-draw', 'writing-highlighter', 'writing-marker-write')[i], p['10'] + t, M, (-.5, .5, 0)[i], .35); put(('046-wrong', '047-wrong', '048-wrong')[i], p['10'] + t + .1, L, (-.5, .5, 0)[i], .5, fo=.15)
put('dog-4', p['10'] + CORET[0] + .5, L, -.5); put('cat-2', p['10'] + CORET[1] + .45, L, .5, .5, fo=.1)
# 11 nolak, anjing nongol
amb('fridge-1', '11', -38, 2); put('swish-hard', w('11', 'jadi') + .12, M, .3); put('008-swish', w('11', 'tolak') + .05, L, .5); put('foley-wood-slide', w('11', 'tolak') + .12, M, .8, .5); put('cloth4', p['11'] + 1.05, L, .2); put('move-spring', p['11'] + 1.25, L, .3); put('dog-1', w('11', 'aman') - .1, M, .4); put('shimmer-short-bright', w('11', 'aman') + .02, L, -.3)
# 12A ada yang ngetok
amb('wind-2', '12A', -38, 2); 
for i, t in enumerate((2, 8, 20, 26)): put(('158-knock', '159-knock')[i % 2], p['12A'] + t / 30, K if i < 2 else M, .7)
put('dog-2', p['12A'] + 1.12, L, .3)
# 12B lubang pintu, balik ke awal
teras(p['12B'], T, OFF - (T - p['12B'])); put('mechanical-latch-light', p['12B'] + .03, M, -.2); put('sting-playful-short', w('12B', 'datang') + .05, L, 0, .9, fo=.3); put('metalPot1', w('12B', 'panci') + .1, M, .1, .8, fo=.2); put('147-door-open', w('12B', 'terus') - .12, M, -.2, .7, fo=.15)
