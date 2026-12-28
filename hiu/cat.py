"""Lukisan cat minyak: gambar disusun ulang dari puluhan ribu sapuan kuas pendek.
Pakai: python cat.py gambar.png teks.png hasil.png [seed]   (seed ganti tiap 2 frame untuk video)"""
import sys
import cv2
import numpy as np

cv2.setNumThreads(2)
src, teks, out = sys.argv[1:4]
rng = np.random.default_rng(int(sys.argv[4]) if len(sys.argv) > 4 else 1)
img = cv2.imread(src)[:, :, :3].astype(np.float32)
H, W = img.shape[:2]
blur = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
nrm = lambda a: (a - a.mean((0, 1))) / (a.std((0, 1)) + 1e-6)


def noise(sig, ch=1):
    k = max(1, int(sig / 2))
    n = blur(rng.standard_normal((H // k + 2, W // k + 2, ch)).astype(np.float32), sig / k)
    return nrm(cv2.resize(n, (W, H), interpolation=cv2.INTER_CUBIC))


# warna sedikit diredam supaya sama dengan referensi
abu = img.mean(2, keepdims=True)
img = abu + (img - abu) * .93
# arah kuas: ngikutin tepi benda di dekat tepi, mendatar dan acak di bidang kosong
g = blur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 2)
gx, gy = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)
Jxx, Jyy, Jxy = (blur(a, 7) for a in (gx * gx, gy * gy, gx * gy))
e = np.sqrt((Jxx - Jyy) ** 2 + 4 * Jxy ** 2) + 1e-6
w = np.clip(e / 260, 0, 1) ** .7
tepi = .5 * np.arctan2(-2 * Jxy, -(Jxx - Jyy))
rinci = np.clip(blur(np.abs(img - blur(img, 2.2)).mean(2), 2.5) / 7, 0, 1)

idx = np.full((H, W), -1, np.int32)
cx, cy, hh, ang = [], [], [], []


def lapis(jarak, pj, tb, rc=None):
    """satu lapis sapuan: jarak antar sapuan, panjang, tebal; rc = cuma di daerah berdetail"""
    ys, xs = np.mgrid[0:H + jarak:jarak, 0:W + jarak:jarak].astype(np.float32)
    n = xs.size
    x = np.clip(xs.ravel() + rng.uniform(-.7, .7, n) * jarak, 0, W - 1); y = np.clip(ys.ravel() + rng.uniform(-.7, .7, n) * jarak, 0, H - 1)
    xi, yi = x.astype(int), y.astype(int)
    # semua angka acak dibuat untuk seluruh kisi dulu, supaya seed yang sama kasih sapuan yang sama walau gambarnya gerak
    p = rng.permutation(n); x, y, xi, yi = x[p], y[p], xi[p], yi[p]
    r1, r2, r3, r4 = rng.normal(0, .24, n), rng.normal(0, .07, n), rng.uniform(.55, 1.35, n), rng.uniform(.65, 1.35, n)
    ww = w[yi, xi]; acak = -.04 + r1
    c = ww * np.cos(2 * tepi[yi, xi]) + (1 - ww) * np.cos(2 * acak); s_ = ww * np.sin(2 * tepi[yi, xi]) + (1 - ww) * np.sin(2 * acak)
    a = .5 * np.arctan2(s_, c) + r2
    L = pj * r3 * (1 - .5 * rinci[yi, xi]) / 2; T = np.maximum(1, np.round(tb * r4)).astype(int)
    b0 = len(cx); dx, dy = np.cos(a) * L, np.sin(a) * L
    P = np.round(np.stack([x - dx, y - dy, x + dx, y + dy], 1) * 8).astype(int)
    for i in (range(n) if rc is None else np.where(rinci[yi, xi] > rc)[0]):
        q = P[i]; cv2.line(idx, (int(q[0]), int(q[1])), (int(q[2]), int(q[3])), int(b0 + i), int(T[i]), cv2.LINE_8, 3)
    cx.extend(xi); cy.extend(yi); hh.extend(rng.normal(0, 1, n)); ang.extend(a)


lapis(9, 46, 11)
lapis(8, 30, 7)
lapis(6, 13, 4, .22)
cxa, cya, ha, aa = np.array(cx), np.array(cy), np.array(hh, np.float32), np.array(ang, np.float32)
kosong = idx < 0
idx = np.maximum(idx, 0)
# warna tiap sapuan diambil dari tengahnya; detail kecil (mata, garis) tetap dari gambar asli
dasar = blur(img, 1.2)
warna = dasar[cya, cxa][idx]
warna[kosong] = dasar[kosong]
beda = np.abs(warna - img).max(2)
jaga = np.clip((blur(beda, 1.5) - 16) / 26, 0, 1)
jaga = np.maximum(jaga, np.clip(rinci * 1.5 - .25, 0, 1) * .85)[..., None]
o = warna * (1 - jaga) + blur(img, .7) * jaga
# serat kuas: garis halus sejajar arah tiap sapuan
A = aa[idx]; X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))
px, py = X - cxa[idx], Y - cya[idx]
v = -px * np.sin(A) + py * np.cos(A); u = px * np.cos(A) + py * np.sin(A)
tabel = blur(rng.standard_normal((512, 512)).astype(np.float32), .8); tabel /= tabel.std()
serat = cv2.remap(tabel, ((u / 16 + idx * 7.3) % 511).astype(np.float32), ((v * .8 + idx * 13.7) % 511).astype(np.float32), cv2.INTER_LINEAR)
tinggi = blur(ha[idx] * 1.0 + serat * .55, .75)
rel = cv2.Sobel(tinggi, cv2.CV_32F, 0, 1) + .55 * cv2.Sobel(tinggi, cv2.CV_32F, 1, 0)
rel = np.tanh(nrm(rel) * .75) / .6
kuat = np.clip(1 + .45 * noise(34), .3, 1.9)
Lm = o.mean(2)
amp = (1 - .5 * rinci) * (1.6 + 4.6 * np.sin(np.pi * np.clip(Lm / 255, .1, .88))) * kuat
o = o + (rel * amp)[..., None] + (ha[idx] * 1.5 * (1 - .6 * rinci))[..., None]
o = np.clip(o, 0, 255)
t = cv2.imread(teks, cv2.IMREAD_UNCHANGED).astype(np.float32)
a = t[..., 3:] / 255
cv2.imwrite(out, np.clip(o * (1 - a) + t[..., :3] * a, 0, 255).astype(np.uint8))
