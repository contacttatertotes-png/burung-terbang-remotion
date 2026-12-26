"""Filter cat minyak: goresan pendek yang ngikutin bentuk benda.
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


def noise(sig, ch=1):
    k = max(1, int(sig / 2))
    n = rng.standard_normal((H // k + 2, W // k + 2, ch)).astype(np.float32)
    n = blur(n, sig / k) if sig / k > .3 else n
    n = cv2.resize(n, (W, H), interpolation=cv2.INTER_CUBIC)
    n -= n.mean((0, 1)); n /= n.std((0, 1)) + 1e-6
    return n


# arah goresan: sejajar tepi benda kalau dekat tepi, selain itu hampir mendatar dan acak per petak
g = blur(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 2.0)
gx, gy = cv2.Sobel(g, cv2.CV_32F, 1, 0), cv2.Sobel(g, cv2.CV_32F, 0, 1)
Jxx, Jyy, Jxy = (blur(a, 4) for a in (gx * gx, gy * gy, gx * gy))
e = np.sqrt((Jxx - Jyy) ** 2 + 4 * Jxy ** 2) + 1e-6
c2, s2 = -(Jxx - Jyy) / e, -2 * Jxy / e          # sudut ganda arah tepi
w = np.clip(e / 700, 0, 1) ** .8
base = -.08 + .27 * noise(11) + .12 * noise(80)
c2, s2 = w * c2 * 1.6 + (1 - w) * np.cos(2 * base), w * s2 * 1.6 + (1 - w) * np.sin(2 * base)
th = .5 * np.arctan2(s2, c2)
vx, vy = np.cos(th).astype(np.float32), np.sin(th).astype(np.float32)
X, Y = np.meshgrid(np.arange(W, dtype=np.float32), np.arange(H, dtype=np.float32))


def sapu(a, n, st=1.5):
    """rata-rata sepanjang arah goresan"""
    tot, x0 = a.copy(), 1
    for sgn in (1, -1):
        x, y, px, py = X.copy(), Y.copy(), vx * sgn, vy * sgn
        for _ in range(n):
            x += px * st; y += py * st
            tot += cv2.remap(a, x, y, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
            u = cv2.remap(vx, x, y, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REFLECT)
            v = cv2.remap(vy, x, y, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REFLECT)
            f = np.where(u * px + v * py < 0, -1, 1).astype(np.float32)
            px, py = u * f, v * f
            x0 += 1
    return tot / x0


nrm = lambda a: (a - a.mean((0, 1))) / (a.std((0, 1)) + 1e-6)
tebal = nrm(sapu(np.dstack([noise(1.1), noise(2.2)]), 7))
h = tebal[..., 0] * .62 + tebal[..., 1] * .6
rona = nrm(sapu(noise(2.6, 3), 8))
halus = sapu(img, 2, 1.0)
rinci = np.clip(blur(np.abs(img - blur(img, 2)).mean(2), 3) / 7, 0, 1)[..., None]   # detail kecil jangan ikut luntur
lukis = halus * (1 - .8 * rinci) + img * .8 * rinci
# cahaya miring kena tebalnya cat; bercak tebal-tipis supaya tidak rata
rel = nrm(cv2.Sobel(h, cv2.CV_32F, 0, 1) + .35 * cv2.Sobel(h, cv2.CV_32F, 1, 0))
kuat = np.clip(1 + .38 * noise(26), .35, 1.8)
Lm = lukis.mean(2)
amp = (1 - .45 * rinci[..., 0]) * (2.4 + 4.6 * np.sin(np.pi * np.clip(Lm / 255, .08, .9)))
amp = amp[..., None]
o = lukis + rel[..., None] * amp * kuat[..., None] + rona * np.float32([4.6, 3.0, 4.6]) * (amp / 9) + (h * 2.2)[..., None]
o = np.clip(o, 0, 255)
t = cv2.imread(teks, cv2.IMREAD_UNCHANGED).astype(np.float32)
a = t[..., 3:] / 255
cv2.imwrite(out, np.clip(o * (1 - a) + t[..., :3] * a, 0, 255).astype(np.uint8))
