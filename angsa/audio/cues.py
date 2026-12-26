"""Daftar bunyi episode lebah. Dijalankan mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    """waktu kata, atau cadangan (detik dari awal panel) kalau katanya kedengeran beda"""
    return W.get(f'{no}:{kata}', P[no] + cad)
def dengung(n, no, db, pan=0., off=0., a=0., d=None):
    # klip lebah cuma 2-5 detik: potongannya digeser supaya selalu ada isinya
    d = d or max(.3, nxt[no] - p[no] - a); L_ = len(load(n)) / SR; put(n, p[no] + a, db, pan, min(d, L_), .08, .1, off % max(.01, L_ - d) if L_ > d else 0)
def langkah(no, jenis, jeda, db=L, a=0., pan0=0., pan1=0., z=None):
    n = int(((z or nxt[no]) - p[no] - a) / jeda)
    for i in range(n): put(f'footstep_{jenis}_00{i % 5}', p[no] + a + i * jeda, db, pan0 + (pan1 - pan0) * i / max(1, n - 1))
D = -31  # dengung cuma lapisan latar, biar bunyi lain kedengeran
# 1 sarang jatuh: dahan patah, melayang, gedebuk, lebah bubar, dua orang kaget
amb('forest-1', '1A'); put('twig_snap-1', 0, K, .4); put('faller-1s-soft', .02, L, .2, .34); put('impactSoft_heavy_000', .33, K); put('impactWood_heavy_001', .34, M, .1); put('leaves-1', .42, L, -.4)
dengung('bee-1', '1A', M, 0, 0, .45); put('gasp-1', .78, M, -.6); put('swish-hard', 1.05, L, -.5); put('eat-1', 1.35, L, .1, peak=True); put('leaves-3', 1.75, L, .6); put('wing_flap-1', 2.1, L, .3)
# 2 close-up muka
amb('forest-1', '1B', off=3); put('sting-playful-short', p['1B'] + .02, L, 0); dengung('bee-2', '1B', M, -.5); put('gasp-2', p['1B'] + .12, M, .5); put('drum-4', p['1B'] + .5, L)
# 3 nyebur
amb('forest-2', '2'); langkah('2', 'grass', .13, L, 0, -.8, -.5, p['2'] + .3); put('092-slide-whistle', p['2'] + .1, L, -.3, .5); put('whoosh-medium-medium', p['2'] + .2, M, -.2)
put('splash-2', p['2'] + .6, K, 0); put('impactSoft_heavy_001', p['2'] + .61, M); put('props-splash', p['2'] + .64, M, .2); put('splash-3', p['2'] + .85, M, .3, peak=True); put('swim-1', p['2'] + 1.2, L, -.3); put('drip-1', p['2'] + 1.6, L, .5); dengung('bee-3', '2', D, -.6)
# 4 lari ke warung
amb('wind-3', '3', -35); langkah('3', 'grass', .24, M, 0, -.5, .5); put('whoosh-fast-soft', p['3'] + .1, L, -.5); put('breath-2', p['3'] + .62, L, .1); put('foley-fabric-slide', p['3'] + .95, L, .2); put('chicken-2', p['3'] + 1.25, -30, .8); put('breath-1', p['3'] + 1.6, L, .3); dengung('bee-1', '3', L, -.6, 2)
# 5 teriak dari air
amb('water_flow-1', '4A', -35); put('splash-4', p['4A'] + .05, M, .3); put('swish-medium', p['4A'] + .18, M, .5); put('notification-attention-clear', p['4A'] + .55, -31, .4); put('160-water-pour', p['4A'] + .75, L, -.3); dengung('bee-4', '4A', D, -.7)
# 6 khayalan lebah berenang
put('water_flow-2', p['4B'], -35, 0, nxt['4B'] - p['4B'], .03, .05, 1); put('bubbles-1', p['4B'], M, -.3, 1.2); put('087-boing', p['4B'] + .12, M, .2); put('pop-small-bubble', p['4B'] + .45, L, .4); put('045-wrong', w('4B', 'berenang', .9), M, .2); put('117-fall-tone', w('4B', 'berenang', .9) + .3, L, -.3)
# 7 dari balik kepala: gak nengok
amb('forest-3', '5A'); put('swim-1', p['5A'] + .02, M, -.5); put('whoosh-slow-soft', p['5A'] + .2, L, .2, .7); langkah('5A', 'snow', .25, L, .1, .3, .5); put('crow-1', p['5A'] + .62, L, .7); dengung('bee-2', '5A', D, .5, 1)
# 8 pintu warung
amb('forest-3', '5B', off=4); t = w('5B', 'nutup', 1.1) + .12
for i in range(4): put(f'footstep_wood_00{i}', p['5B'] + .05 + i * .2, M if i % 2 else L, .2)
put('dishes-3', p['5B'] + .3, L, -.5); put('creak1', t - .42, M, .4, peak=True); put('doorClose_1', t, K, .3, peak=True); put('impactWood_heavy_000', t, M, .3); put('mechanical-latch-heavy', t + .16, M, .35)
for i, d in enumerate((.3, .4, .52)): put(f'impactPlank_medium_00{i}', t + d, L, .1 + i * .3)
put('creak3', t + .62, L, -.5); dengung('bee-1', '5B', D, .5, 3)
# 9 nahan napas: jauh, lalu potong ke muka
c = w('6', 'yang', 1.15) - 1 / 24; q6 = nxt['6'] - c
put('water_flow-2', p['6'], -33, 0, nxt['6'] - p['6'], .05, .06); put('bubbles-2', p['6'] + .1, M, -.3); put('time-stopwatch', p['6'] + .15, L, .5, c - p['6'] - .2); put('swish-soft', p['6'] + .55, L, -.5); put('bubbles-5', p['6'] + .85, L, .4)
put('bass-sub-drop-short', c, M); put('transform-inflate', c + .1, L, .2, .7); put('bubbles-4', c + .75, M, .3, 1.2)
for i, d in enumerate((.35, .92, 1.38, 1.76, 2.06)):
    if d < q6 - .1: put('heartbeat-1', c + d, M, 0, .5)
put('burp-2', c + 1.45, -31, 0)
# 10 nongol dari atas
amb('ocean_wave-1', '7A', -35); put('whoosh-fast-medium', p['7A'], M, 0); put('splash-5', p['7A'] + .1, K, 0); put('162-water-pour', p['7A'] + .13, M, .3); put('gasp-3', p['7A'] + .34, K - 2, .1, .7); put('drip-3', p['7A'] + .95, L, .5); dengung('bee-2', '7A', L, .5, 3, .5)
# 11 lebah masih di situ
amb('water_flow-3', '7B', -36); put('props-drip', p['7B'] + .25, M, -.4); put('drip-2', p['7B'] + .8, L, .4, .4); put('creak2', p['7B'] + 1.05, L, 0, peak=True); put('123-zap', p['7B'] + .02, -33, .6); dengung('bee-3', '7B', M, 0, 2, .25); put('drum-2', w('7B', 'situ', 1.1) + .28, M); put('drink-2', p['7B'] + 1.6, L, 0, .5); put('laugh-2', p['7B'] + 1.9, -32, .7, .6)
# 12 makro
amb('crickets-2', '8A', -36, 7); dengung('bee-4', '8A', M, .1, 1); put('move-zoom-in', p['8A'] + .03, L); put('036-ding', w('8A', 'gini', .33) + .3, L, -.4); put('wing_flap-2', p['8A'] + .95, L, .4); put('digital-blip-clear', w('8A', 'berenang', 1.7) + .1, L, .5)
# 13 papan jam
amb('forest-2', '8B', off=4); put('impactWood_light_001', p['8B'] + .02, M); put('time-clock-fast', p['8B'] + .1, M, .1, max(.5, nxt['8B'] - p['8B'] - .15)); put('drumroll-1', p['8B'] + .3, -33, 0, .8); put('bubbles-3', p['8B'] + .5, L, .4); put('bell-3', p['8B'] + 1.08, L, 0, .3)
# 14 dari mata korban
put('water_flow-2', p['9A'], -31, 0, nxt['9A'] - p['9A'], .03, .05, 3); put('riser-1s-soft', p['9A'], M, 0, 1.); put('bubbles-1', p['9A'] + .05, M, -.4, .9, off=3); put('whoosh-slow-medium', p['9A'] + .1, L, .2); dengung('bee-1', '9A', L, 0, 4)
# 15 sasaran ngunci di muka
t = w('9B', 'muka', .9); amb('water_flow-1', '9B', -37, 1); put('splash-4', p['9B'], M, -.2); put('digital-scan-clear', p['9B'] + .1, L, -.4)
for i in range(4): put('135-beep', p['9B'] + .35 + i * (t - p['9B'] - .4) / 4, -30, -.3 + i * .2, .12)
put('mechanical-ratchet-light', t - .16, M, .3); put('arrow-1', t, M, 0); put('impactPunch_medium_001', t + .05, M); put('gasp-1', t + .22, L, -.1); dengung('bee-2', '9B', L, 0, 5)
# 16 sengat
amb('crickets-1', '10A', -34, 2); put('squish-4', p['10A'] + .05, M, -.2); put('124-zap', p['10A'] + .08, L, .1)
for d in (.4, 1.): put('heartbeat-2', p['10A'] + d, M)
put('spray-2', w('10A', 'bau', 1.) - .25, M, .4, .9); put('squish-2', p['10A'] + .75, L, -.4); dengung('bee-3', '10A', D, .7, 4)
# 17 manggil temennya
amb('crickets-2', '10B', -34, 2); put('bass-rumble-short', p['10B'], M); put('trumpet-1', p['10B'] + .15, -31, .6, .6); put('owl-2', p['10B'] + .6, -31, -.7, .7); dengung('bee-1', '10B', M, .6, 0); dengung('bee-4', '10B', M, -.5, 3, .5); put('whoosh-5', p['10B'] + 1.1, M, -.5)
# 18 sela kaki, lalu jalan lurus
c = w('11', 'lari', 2.05) - 1 / 24; amb('wind-1', '11', -34, 1)
for i in range(int((c - p['11'] - .1) / .262)): put(f'footstep0{i}', p['11'] + .1 + i * .262, K if i % 2 else M, -.4 if i % 2 else .4)
put('foley-fabric-touch', p['11'] + .5, L, -.5); put('dig-1', p['11'] + .9, L, .5); dengung('bee-4', '11', M, 0, 0, .3, 1.5); put('breath-1', p['11'] + 1.35, M, 0)
put('whoosh-fast-hard', c - .02, L); put('002-whoosh-fast', w('11', 'lurus', 2.2) - .05, M, .2); put('pop-medium-out', w('11', 'lurus', 2.2) + .12, L); langkah('11', 'grass', .24, M, c - p['11'] + .05, 0, 0)
# 19 tutup muka
amb('wind-2', '12', -36); put('cloth1', p['12'] + .24, K, -.2); put('transform-stretch', p['12'] + .3, L, .3); put('cloth3', p['12'] + .62, M, .3); put('breath-3', p['12'] + .95, L, 0, .6); put('bird-4', p['12'] + .1, -32, -.7); dengung('bee-1', '12', D, .6, 7, .5)
# 20 rumah atau mobil
amb('traffic-4', '13A', -38); put('pop-2', w('13A', 'rumah', .4), M, -.5); put('props-doorbell', w('13A', 'rumah', .4) + .12, L, -.6, .5); put('pop-4', w('13A', 'mobil', .9), M, .5); put('car_horn-1', w('13A', 'mobil', .9) + .16, L, .6); put('148-door-open', p['13A'] + .02, L, -.6); put('bicycle_bell-1', p['13A'] + 1.42, -31, .8)
# 21 di dalam rumah
amb('fridge-1', '13B', -38); put('doorClose_3', p['13B'] + .02, K, -.3); put('metalLatch', p['13B'] + .22, M, .3)
for i, d in enumerate((.42, .58, .92)): put(f'impactGlass_light_00{i}', p['13B'] + d, L, .3 + .1 * i)
put('paper-2', p['13B'] + .3, L, -.6); put('breath-2', p['13B'] + .74, M, -.2); dengung('bee-3', '13B', -33, .6, 1)
# 22 IGD
amb('traffic-3', '14', -37); langkah('14', 'concrete', .25, M, 0, -.4, .3); put('breath-3', p['14'] + .1, M, -.4, 1.2); put('siren-1', p['14'], -30, .7, nxt['14'] - p['14'], .1, .1, 12); put('134-servo', p['14'] + 1.28, L, .4); put('mechanical-slider-heavy', p['14'] + 1.35, M, .4); put('notification-success-ding-ding', w('14', 'igd', 1.85) + .2, L, .5); put('cloth4', p['14'] + .6, L, 0)
# 23 selamat
amb('forest-5', '15A'); put('037-ding', w('15A', 'selamat', .9) + .05, M, -.3); put('clap-1', p['15A'] + .06, L, .2); put('spring-3', w('15A', 'selamat', .9) - .06, L, -.6); put('laugh-1', p['15A'] + 1.12, L, .6, .5)
# 24 mancing lagi
amb('ocean_wave-4', '15B', -36); put('whip-1', p['15B'] + .06, L, .4); put('mechanical-ratchet-heavy', p['15B'] + .3, L, .1); put('drip-4', p['15B'] + .62, M, .4, .5); put('bird-3', p['15B'] + .85, L, -.6, 1.); put('frog-1', p['15B'] + 1.35, L, -.4)
# 25 deket warung
amb('forest-5', '16', off=6); put('props-shop-bell', p['16'] + .08, L, .5); put('pop-large-bubble', p['16'] + .35, L, -.4); dengung('bee-4', '16', M, -.5, 6, .5, 1.6); put('dishes-1', p['16'] + .95, L, .3); put('044-correct', w('16', 'warung', 1.7) + .28, M, .2); put('swish-soft', p['16'] + 1.5, L, .2); put('drip-1', p['16'] + 2.35, L, -.3)
