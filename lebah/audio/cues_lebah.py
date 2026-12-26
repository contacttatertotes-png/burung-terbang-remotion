"""Daftar bunyi episode lebah. Dijalankan mix.py: P = awal panel, W = waktu kata ('panel:kata'), nxt = awal panel berikutnya, T = total."""
K, M, L = -19, -23, -27  # keras, sedang, pelan
p = P
def w(no, kata, cad):
    """waktu kata, atau cadangan (detik dari awal panel) kalau katanya kedengeran beda"""
    return W.get(f'{no}:{kata}', P[no] + cad)
def dengung(n, no, db, pan=0., off=0., a=0., d=None):
    # klip lebah cuma 2-5 detik: potongannya digeser supaya selalu ada isinya
    d = d or max(.3, nxt[no] - p[no] - a); L_ = len(load(n)) / SR; put(n, p[no] + a, db, pan, min(d, L_), .08, .1, off % max(.01, L_ - d) if L_ > d else 0)
def langkah(no, jenis, jeda, db=L, a=0., pan0=0., pan1=0.):
    n = int((nxt[no] - p[no] - a) / jeda)
    for i in range(n): put(f'footstep_{jenis}_00{i % 5}', p[no] + a + i * jeda, db, pan0 + (pan1 - pan0) * i / max(1, n - 1))
# 1A sarang jatuh
amb('forest-1', '1A'); put('twig_snap-1', 0, K, .4); put('impactSoft_heavy_000', .33, K); put('impactWood_heavy_001', .34, M, .1); put('leaves-1', .42, L, -.4); dengung('bee-1', '1A', M, 0, 0, .4); put('gasp-1', .75, L, -.6)
# 1B
amb('forest-1', '1B', off=3); dengung('bee-2', '1B', M, -.5); put('gasp-2', p['1B'] + .1, L, .6); put('whoosh-fast-soft', p['1B'] + .4, L, .3)
# 2 nyebur
amb('forest-2', '2'); put('whoosh-medium-medium', p['2'] + .05, M, -.4); put('splash-2', p['2'] + .6, K, 0); put('impactSoft_heavy_001', p['2'] + .61, M); put('splash-3', p['2'] + .8, M, .3, peak=True); put('swim-1', p['2'] + 1.1, L, -.3); put('drip-1', p['2'] + 1.5, L, .5); dengung('bee-3', '2', L, -.6)
# 3 lari ke warung
amb('forest-2', '3', off=4); langkah('3', 'grass', .24, M, 0, -.5, .5); dengung('bee-1', '3', M, -.6, 2)
# 4A teriak dari air
amb('water_flow-1', '4A', -35); put('splash-4', p['4A'] + .05, L, .3); put('swish-medium', p['4A'] + .15, L, .5); dengung('bee-4', '4A', L, -.7)
# 4B khayalan bawah air
put('bubbles-1', p['4B'], M, -.3, 1.2); put('faller-1s-soft', p['4B'] + .15, L, .2); put('pop-small-bubble', p['4B'] + .6, L, .4); put('045-wrong', w('4B', 'berenang', .9), M, .2)
# 5A
amb('forest-3', '5A'); langkah('5A', 'grass', .26, M, 0, .1, .1); put('splash-5', p['5A'] + .3, -31, -.8); dengung('bee-2', '5A', L, .5, 1)
# 5B pintu
amb('forest-3', '5B', off=4); t = w('5B', 'nutup', 1.1) + .12
for i in range(4): put(f'footstep_wood_00{i}', p['5B'] + .05 + i * .22, L, .2)
put('doorClose_1', t, K, .3, peak=True); put('impactWood_heavy_000', t, M, .3)
for i, d in enumerate((.18, .3, .44)): put(f'impactPlank_medium_00{i}', t + d, L, .1 + i * .3)
dengung('bee-1', '5B', L, .5, 3)
# 6 nahan napas
put('water_flow-2', p['6'], -33, 0, nxt['6'] - p['6'], .05, .06); put('bubbles-2', p['6'] + .1, M, -.3, 1.4); put('bubbles-4', p['6'] + 1.9, M, .3, 1.4); put('clock_tick-1', p['6'] + .2, L, .5, 1.2)
for i in range(max(1, int((nxt['6'] - p['6'] - 1.4) / .72))): put('heartbeat-1', p['6'] + 1.3 + i * .72, M, 0, .7)
# 7A nongol dari atas
amb('water_flow-1', '7A', -36, 1.5); put('splash-2', p['7A'] + .1, K, 0); put('gasp-3', p['7A'] + .32, M, .1); dengung('bee-2', '7A', M, .5, 3, .5)
# 7B lebah nunggu
amb('water_flow-1', '7B', -37, .4); put('drip-2', p['7B'] + .3, M, -.4, .4); put('drip-3', p['7B'] + .8, L, .4, .4); dengung('bee-3', '7B', M, 0, 2, .25); put('drum-2', w('7B', 'situ', 1.1), M)
# 8A makro
amb('forest-2', '8A'); dengung('bee-4', '8A', M, .1, 1); put('pop-medium-in', p['8A'] + .05, L, -.3)
# 8B papan jam
amb('forest-2', '8B', off=4); put('impactWood_light_001', p['8B'] + .02, M); put('time-clock-fast', p['8B'] + .1, M, 0, max(.5, nxt['8B'] - p['8B'] - .15)); put('bubbles-5', p['8B'] + .5, L, .4, .8)
# 9A dari mata korban
put('water_flow-2', p['9A'], -31, 0, nxt['9A'] - p['9A'], .03, .05, 3); put('bubbles-3', p['9A'] + .05, M, -.4, 1.); put('whoosh-slow-medium', p['9A'] + .1, M, .2); dengung('bee-1', '9A', L, 0, 4)
# 9B sasaran
t = w('9B', 'muka', .9); amb('water_flow-1', '9B', -37, 1); put('splash-4', p['9B'], M, -.2); put('digital-scan-clear', p['9B'] + .1, L, -.4); put('135-beep', t - .02, M, .2, .25); put('impactPunch_medium_001', t, M); dengung('bee-2', '9B', M, 0, 5)
# 10A sengat
amb('crickets-1', '10A', -34, 2); put('squish-4', p['10A'] + .05, M, -.2); put('heartbeat-2', p['10A'] + .5, M); put('hiss-4', w('10A', 'bau', 1.) - .2, L, .4); dengung('bee-3', '10A', L, .7, 4)
# 10B manggil
amb('crickets-1', '10B', -34, 5); put('whoosh-slow-soft', p['10B'], M, .6); dengung('bee-1', '10B', M, .6, 5); dengung('bee-4', '10B', M, -.5, 3, .5)
# 11 lari lurus
amb('wind-1', '11', -35, 1); langkah('11', 'grass', .24, M); put('breath-1', p['11'] + .4, L, -.3); t = w('11', 'lurus', 1.9); put('whoosh-fast-medium', t - .1, M, 0); put('pop-medium-out', t + .1, L); dengung('bee-2', '11', L, .4, 7)
# 12 tutup muka
amb('wind-2', '12', -36); put('cloth1', p['12'] + .22, K, -.2); put('cloth3', p['12'] + .5, M, .3); dengung('bee-1', '12', L, .6, 7, .5)
# 13A rumah mobil
amb('traffic-4', '13A', -38); put('pop-2', w('13A', 'rumah', .4), M, -.5); put('pop-4', w('13A', 'mobil', .9), M, .5); put('car_horn-1', w('13A', 'mobil', .9) + .15, -30, .6)
# 13B dalam rumah
put('doorClose_3', p['13B'] + .02, K, -.3)
for i, d in enumerate((.35, .55, .9, 1.1)):
    if p['13B'] + d < nxt['13B']: put(f'impactGlass_light_00{i}', p['13B'] + d, L, .3 + .1 * i)
put('breath-2', p['13B'] + .6, M, -.2); dengung('bee-3', '13B', -31, .6, 6)
# 14 IGD
amb('traffic-3', '14', -37); langkah('14', 'concrete', .25, M, 0, -.4, .3); put('breath-3', p['14'] + .1, M, -.4, 1.2); put('siren-1', p['14'], -31, .7, nxt['14'] - p['14'], .1, .1, 12); put('doorOpen_1', p['14'] + 1.3, M, .4)
# 15A selamat
amb('forest-5', '15A'); put('037-ding', w('15A', 'selamat', .9) + .05, M, -.3); put('laugh-1', p['15A'] + .9, -30, .6, .9)
# 15B mancing lagi
amb('water_flow-1', '15B', -36, 1.2); put('swish-soft', p['15B'] + .1, L, .4); put('drip-4', p['15B'] + .7, M, .4, .5); put('bird-2', p['15B'] + .5, -30, -.6, 1.3); put('spring-2', w('15B', 'mancing', 1.4), -29, .3)
# 16 punchline
amb('forest-5', '16', off=6); put('pop-large-bubble', p['16'] + .3, L, -.4); dengung('bee-4', '16', M, -.4, 6, .4, 1.6); put('044-correct', w('16', 'warung', 1.7) + .1, M, .3)
