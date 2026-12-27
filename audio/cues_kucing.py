"""Daftar bunyi episode kucing. Dijalankan oleh mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(panel, kata, d=.3): return W.get(f'{panel}:{kata}', p[panel] + d)
def malam(a, b, off):
    """jangkrik kamar jam dua. Akhir 13C menyambung ke awal 1A: klipnya satu, ujungnya tanpa fade"""
    for s, o in ((-.9, 0), (.9, .011)): put('crickets-2', a, -37, s, b - a, .002, .002 if b >= T else .06, off + o)
malam(0, p['2B'], 3.0)
# 1A muka kucing
put('cat-2', .02, M, .1); put('clock_tick-1', .5, L, -.7)
# 1B duduk di dada
put('impactSoft_medium_000', p['1B'], M, .2); put('foley-fabric-slide', p['1B'] + .12, L, -.5); put('177-cat', w('1B', 'ngeong'), M, .2); put('creak1', p['1B'] + .75, L, .6)
# 1C tangan bertanya
put('cloth1', p['1C'], M, .5); put('swish-soft', p['1C'] + .25, L, -.4); put('095-question', w('1C', 'kenapa'), L, .5)
# 1D meong
put('clock_tick-2', p['1D'] + .1, L, .6); put('move-zoom-in', p['1D'] + .3, L); put('cat-1', w('1D', 'meong') + .3, M, .1)
# 2A kesel
put('riser-1s-soft', p['2A'], L, 0, 1.0); put('roar-3', w('2A', 'kesel'), L - 2, -.3, .7); put('pop-small-out', p['2A'] + .3, M, .4); put('heartbeat-1', p['2A'] + .5, M, 0, .5)
# 2B les ngomong
amb('fridge-3', '2B', -40)
for i in range(5): put(f'impactWood_light_00{i}', p['2B'] + .02 + i * .3, M, -.5 + i * .1)
put('165-pencil-write', p['2B'] + .1, L, -.6, .8); put('footstep_wood_001', p['2B'] + .75, L, .6)
# 3A jangan, layar merah
put('045-wrong', p['3A'] + .02, K); put('impact-deep-firm', p['3A'] + .02, K); put('076-alarm', p['3A'] + .08, L, -.5, .8, fo=.2); put('whoosh-fast-medium', p['3A'] + .02, M, .7); put('heartbeat-2', p['3A'] + .5, M)
amb('fridge-3', '3A', -40, 3); put('clock_tick-3', w('3A', 'sampai'), L, -.6); put('clock_tick-4', w('3A', 'pagi'), L, .6)
# 3B pagi
amb('forest-4', '3B', -34); put('rooster-2', p['3B'] + .02, L, -.7); put('snore-1', p['3B'] + .15, M, .6, 1.0, off=.4); put('porcelain-2', p['3B'] + .8, L, .1)
# 4 pipi ditarik
amb('frying_sizzle-2', '4', -38); put('transform-stretch', p['4'] + .05, M, -.5); put('slime_001', w('4', 'pikir'), M, .5, .8); put('move-spring', w('4', 'bentuk') + .1, M, .2); put('087-boing', w('4', 'salah') + .2, M, -.2); put('dishes-2', p['4'] + 1.3, L, .8)
# 5A klinik
amb('computerNoise_002', '5A', -38); put('mechanical-switch-light', p['5A'] + .05, M, .5); put('swish-medium', p['5A'] + .35, L, .2); put('077-scan', w('5A', 'ngerontgen'), M, .5); put('135-beep', p['5A'] + 1.0, L, .7); put('135-beep', p['5A'] + 1.9, L, .7)
# 5B mulut
amb('fridge-1', '5B', -37); put('digital-scan-clear', p['5B'], M, -.3); put('slime_000', w('5B', 'mulut') + .2, L, .3); put('squish-4', w('5B', 'tenggorokannya'), M, -.3)
# 5C ilmuwan kaget
amb('fridge-2', '5C', -37); put('gasp-2', p['5C'] + .05, M, .1); put('glass_003', w('5C', 'sanggup'), L, .5); put('drip-3', p['5C'] + 1.0, L, -.6, .5); put('impact-medium-soft', w('5C', 'buat'), M)
# 6A apa yang kurang
amb('fridge-2', '6A', -37, 4); put('pop-3', p['6A'] + .13, M, -.7); put('pop-5', p['6A'] + .3, M, .7); put('monkey-1', p['6A'] + .55, L, .1, .8); put('096-question', w('6A', 'kurang') + .15, M, .4)
# 6B otaknya
put('reverse-whoosh-short-strong', p['6B'], M, 0, peak=True); put('impact-deep-soft', p['6B'] + .02, K); put('shimmer-medium-bright', p['6B'] + .1, M, .3, .9); amb('spaceEngineLow_001', '6B', -38)
# 7A badan transparan
amb('spaceEngineLow_002', '7A', -38); put('digital-scan-subtle', p['7A'], K, 0); put('heartbeat-1', p['7A'] + .55, M, 0, .8); put('122-zap', w('7A', 'jalur'), M, .1); put('data-tick', w('7A', 'langsung'), L, -.3)
# 7B pita suara
amb('spaceEngineLow_002', '7B', -38, 2); put('mechanical-latch-light', p['7B'] + .05, M, .1)
for i in range(4): put('data-tick', p['7B'] + .2 + i * .16, L - 2, -.6 + i * .4)
put('forceField_001', w('7B', 'suara'), L, 0, .7); put('electric-1', w('7B', 'kayak'), L, .3, .5)
# 8A monyet, layar merah, kabel putus
amb('bass-rumble-long', '8A', -33); put('digital-scan-clear', p['8A'], M, .2); put('digital-power-down', w('8A', 'kabel') - .12, M, -.2); put('123-zap', w('8A', 'langsung') + .1, M, .3); put('digital-denied', w('8A', 'nggak'), K, .1); put('124-zap', p['8A'] + 1.75, L, -.3)
# 8B teriak
amb('forest-2', '8B', -34); put('monkey-1', p['8B'], M, -.2, 1.6, fo=.3); put('leaves-2', p['8B'] + .35, L, .7); put('pop-large-bubble', p['8B'] + .17, M, .6); put('166-pencil-write', w('8B', 'dibentuk'), L, .6, .6); put('twig_snap-1', p['8B'] + 1.9, L, -.5)
# 9 beo
amb('forest-1', '9', -34, 3); put('bird-3', p['9'] + .15, M, -.2, 1.0); put('creak3', p['9'] + .6, L, .7); put('foley-wood-touch', p['9'] + .95, M, -.3); put('chicken-3', p['9'] + 1.1, L - 2, .8); put('pop-medium-bubble', w('9', 'bisa'), M, .5)
# 10A otak beo
amb('fridge-1', '10A', -37, 4); put('digital-process-clear', p['10A'], M, -.3); put('riser-1s-soft', p['10A'] + .7, L); put('037-ding', w('10A', 'bagian') + .05, M, .1); put('swish-soft', p['10A'] + .4, L, .4); put('shimmer-short-soft', w('10A', 'khusus'), M, .4)
# 10B radio
amb('crowd-1', '10B', -39, 5); put('click-rocker-medium', p['10B'], M, -.6); put('digital-radio', p['10B'] + .05, M, -.6, .55); put('bird-4', w('10B', 'niru') + .3, M, .6, .7)
# 11A nyerah
amb('wind-2', '11A', -36); put('foley-fabric-touch', p['11A'], M, .1); put('impactSoft_heavy_001', p['11A'] + .12, M); put('breath-3', w('11A', 'nyerah') + .1, L, .2, .7)
# 11B kucing lewat
amb('forest-1', '11B', -34, 8); put('chicken-2', p['11B'] + .6, L - 2, -.8)
for i in range(5): put(f'footstep_grass_00{i}', p['11B'] + .1 + i * .3, L, -.5 + i * .2)
put('leaves-4', p['11B'] + .9, L, .7)
# 12A genteng
amb('crickets-1', '12A', -35, 1); put('wind-4', p['12A'] + .1, L, -.4, 1.4, .2, .4); put('owl-1', p['12A'] + .9, L, -.7, .9); put('impactPlate_light_001', w('12A', 'jarang') - .1, L, .4); put('swish-soft', w('12A', 'ngeong') + .2, L, .3); put('foley-wood-slide', p['12A'] + 2.7, L, -.3, .4)
# 12B dapur
amb('frying_sizzle-3', '12B', -39); put('cat-3', p['12B'] + .35, L, -.4, .9); put('dishes-4', p['12B'] + .1, L, .6); put('178-cat', w('12B', 'manusia') + .1, L, -.4, .7); put('footstep_wood_003', p['12B'] + .95, L, .6)
# 13A pojok
amb('wind-1', '13A', -34); put('creak2', p['13A'] + .2, L, .6); put('cat-1', w('13A', 'ngeong') + .05, L, 0, .8)
# 13B hantu, layar merah. Muncul di 42% adegan
h = p['13B'] + round((nxt['13B'] - p['13B']) * 30 * .42) / 30
amb('bass-rumble-long', '13B', -31); put('reverse-whoosh-short-strong', h, M, 0, peak=True); put('cinematic-slam-big', h, K, 0, 1.2, fo=.4); put('impact-deep-hard', h, K); put('heartbeat-2', h + .45, M); put('foley-fabric-slide', h + .2, M, .4)
# 13C balik ke muka kucing, jangkrik menyambung ke 1A
malam(p['13C'], T, 3.0 - (T - p['13C'])); put('wind-3', p['13C'] + .1, -33, .5, 1.0, .2, .3); put('clock_tick-1', T - .5, L, -.7)
