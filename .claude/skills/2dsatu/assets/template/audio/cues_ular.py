"""Daftar bunyi episode ular. Dijalankan oleh mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
# 1A halaman
amb('forest-1', '1A'); put('drum-4', 0, K); put('rooster-4', .1, -31, -.7); put('slime_001', .5, M, .6, 1.1); put('knifeSlice', W['1A:putus'], K, .3, peak=True)
# 1B tangan turun, mulut kebuka, tangan mundur
amb('forest-1', '1B', off=2); put('swish-medium', p['1B'] + .05, M, .6); put('spray-1', W['1B:kamu'], K, -.3); put('breath-2', p['1B'] + 1.36, M, .5); put('whoosh-fast-medium', p['1B'] + 1.42, M, .7)
# 2 warung
amb('crowd-1', '2', -37, 3); put('dishes-1', p['2'] + .1, L, -.7); put('pop-large-bubble', p['2'] + .5, M, .4); put('drink-2', W['2:badan'], L, -.6); put('dishes-3', W['2:pasti'], L, .7); put('041-correct', W['2:aman'], M, .4)
# 3A x-ray
amb('fridge-2', '3A', -36); put('digital-scan-clear', p['3A'], M, -.4); put('122-zap', W['3A:refleks'], M, -.3); put('eat-4', W['3A:gigitnya'] + .1, K, .3, peak=True); put('123-zap', W['3A:masih'], L, .4); put('eat-1', W['3A:jalan'] + .15, M, .3, peak=True)
# 3B jam, siang ke malam
amb('crickets-1', '3B', -33, 2); put('move-spin', p['3B'], L, .3); put('time-clock-fast', p['3B'] + .1, M, .3, 1.35); put('owl-2', p['3B'] + .75, M, -.7, .75, peak=True)
# 4A gigitan
amb('crickets-2', '4A', -33, 8); put('wind-3', p['4A'], L, -.5); put('pop-small-out', W['4A:nyentuh'], M, .3); put('twig_snap-1', W['4A:mulutnya'], M, -.6); put('spray-1', W['4A:dia'], M, -.3)
put('reverse-whoosh-short-strong', W['4A:nyaplok'], M, 0, peak=True); put('roar-5', W['4A:nyaplok'] - .16, M, -.3, peak=True); put('eat-4', W['4A:nyaplok'] - .04, M, .7, peak=True); put('impactPunch_heavy_000', W['4A:nyaplok'] - .04, M)
# 4B teriak
amb('wind-1', '4B', -34, 1); put('scream-1', p['4B'] - .02, K - 2, .1, 1.1, fo=.45); put('squish-4', W['4B:kan'], L, -.5); put('drum-2', W['4B:mati'], M); put('drip-2', p['4B'] + 1.6, M, .5, .4)
# 5 dapur
amb('frying_sizzle-1', '5', -31, 9); put('095-question', p['5'] + .3, M, -.6); put('metalPot3', p['5'] + .62, L, .7); put('096-question', p['5'] + .85, M, .6); put('pop-3', p['5'] + 1.3, M, .4)
# 6 anatomi
amb('fridge-1', '6', -37); put('creak1', p['6'] + .05, M, -.2); put('spray-2', p['6'] + .35, L, .3, .7); put('bubbles-2', W['6:kantong'], K, -.6); put('click_001', W['6:kantong'] + .12, L, -.5); put('drawKnife3', W['6:taring'], K, .6); put('drip-1', W['6:bisanya'] + .1, M, .4, peak=True); put('bubbles-3', W['6:ada'], M, .4); put('037-ding', W['6:kepala'] + .15, M)
# 7 puskesmas
amb('traffic-3', '7', -40)
for i in range(4): put('135-beep', p['7'] + .1 + i * .85, -31, -.7)
put('swish-soft', p['7'] + .35, M, .6); put('impactGlass_light_000', W['7:suntikan'], M, .1); put('bubbles-1', W['7:masih'], M, .2, .7, off=3.4); put('drip-2', W['7:isinya'], M, -.6, .5); put('notification-failure-wobble', W['7:isinya'] + .4, M, .3)
# 8 sawah, bapak loncat
amb('forest-3', '8', -33); put('spring-4', p['8'] + .02, M, .5); put('spring-5', p['8'] + .43, M, .5); put('slime_001', p['8'] + .5, M, -.5, 1.6); put('gasp-1', W['8:kaget'] + .05, K, .4); put('leaves-1', W['8:masih'], M, -.6); put('092-slide-whistle', W['8:menggeliat'], M, -.4); put('leaves-3', W['8:menggeliat'] + .4, L, -.5)
# 9 saraf
amb('fridge-2', '9', -36, 5); put('digital-process-clear', p['9'], M, -.4); put('124-zap', W['9:sarafnya'], K, -.4)
for i in range(5): put('data-tick', W['9:belum'] + i * .13, L, -.7 + i * .35)
put('digital-glitch-clear', W['9:kerja'], M, .4)
# 10A golok
amb('forest-2', '10A', -34); put('drawKnife1', p['10A'] + .1, M, .5); put('spray-1', p['10A'] + .45, L, -.5); put('045-wrong', p['10A'] + 15 / 30, K); put('impactWood_heavy_000', p['10A'] + 15 / 30, M)
# 10B dari atas
amb('forest-2', '10B', -34, 5); put('leaves-2', p['10B'], M, -.5, .6); put('swish-medium', p['10B'] + .15, L, .6); put('digital-denied', p['10B'] + .6, K, .3); put('impactPunch_medium_000', p['10B'] + .6, M, .3); put('twig_snap-2', W['10B:pakai'] + .1, L, -.6); put('hiss-4', W['10B:tangan'], L, -.3)
# 11A mundur
amb('forest-1', '11A', -33, 7); put('chicken-1', p['11A'] + .1, L, -.8)
for i in range(4): put(f'footstep_grass_00{i}', p['11A'] + .05 + i * .19, M, .3 + i * .12)
put('transform-stretch', W['11A:jarak'], M, .2)
# 11B telepon
amb('traffic-4', '11B', -40); put('phone_ring-1', p['11B'], M, .6, .8, off=.02); put('click-button-firm', W['11B:damkar'], L, .6)
# 11C pos damkar
amb('traffic-2', '11C', -35); put('car_horn-1', p['11C'] + .02, L, .7); put('impactMetal_heavy_000', W['11C:orang'], M, -.5); put('mechanical-latch-heavy', W['11C:orang'] + .08, M, -.5); put('spray-1', W['11C:ahli'], M, -.6)
# 12A jari bengkak
amb('wind-2', '12A', -35)
for t in (0, .85, 1.7): put('heartbeat-1', p['12A'] + t, K, 0, .8)
put('eat-1', W['12A:kegigit'], M, -.4, peak=True); put('transform-inflate', W['12A:jangan'], M, -.3); put('breath-1', W['12A:sakit'], M, .5)
# 12B lari ke IGD
put('siren-1', p['12B'], -28, .7, nxt['12B'] - p['12B'], .1, .1, 12)
for i in range(7): put(f'footstep_concrete_00{i % 5}', p['12B'] + .04 + i * .19, M, .6 - i * .12)
put('breath-3', p['12B'] + .1, L, .4, 1.1); put('036-ding', W['12B:igd'] + .05, M, -.2)
# 13 mata
amb('wind-4', '13', -35); put('bass-sub-drop-medium', p['13'], M, 0, 1.6); put('squish-5', p['13'] + .12, M); put('roar-1', p['13'] + .3, L, 0, 1.4); put('heartbeat-2', W['13:masih'], M); put('heartbeat-2', W['13:ular'], M); put('spray-2', W['13:udah'], M, 0, .9); put('drum-5', W['13:mati'], K)
