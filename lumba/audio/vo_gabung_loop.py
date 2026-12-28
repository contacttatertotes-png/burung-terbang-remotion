"""Versi loop (episode kapibara): baris 13 disambung ke baris 1, tanpa ekor diam.
Gabung VO + kunci panel dan subtitle ke waktu kata.
Pakai: python vo_gabung.py kerja src/filmData.ts
<kerja>/pick.json: {"default":"s42","04":"s5","jeda":{"04":0.4}}. Keluar: vo.wav, hits.json, timing.json, filmData.ts"""
import sys, json, numpy as np, soundfile as sf
W, OUT = sys.argv[1:]; pick = json.load(open(W + "/pick.json")); B = json.load(open(W + "/board.json")); gap = pick.get("jeda", {}); FPS = 24
AKHIR = {p["baris"][-1] for p in json.load(open(W + "/para.json")).values()}
ids = [l.split("\t")[0] for l in open(W + "/lines.txt", encoding="utf8") if l.strip()]; t = 0.; out = []; st = {}; w4 = {}
for n, i in enumerate(ids):
    sd = pick.get(i, pick["default"]); w, sr = sf.read(f"{W}/clean/{sd}/{i}.wav", dtype="float32"); r = json.load(open(f"{W}/clean/{sd}/r.json"))[i]
    if r.get("beda") or r.get("diff"): print("CEK KATA", i, sd, r.get("beda") or r["diff"])
    st[int(i)] = t; w4[int(i)] = r["words"]; g = 0 if i == ids[-1] else gap.get(i, 0 if i not in AKHIR else .3)
    print(i, sd, "mulai %.2f dur %.2f" % (t, len(w) / sr), "f0", r.get("f0")); out += [w, np.zeros(int(g * sr), "float32")]; t += len(w) / sr + g
# "digang" -> "di gang", "angsa nya" -> "angsanya": samakan jumlah kata dengan subtitle supaya potongan tidak geser
import re
nz = lambda x: re.sub(r"[^a-z0-9]", "", x.lower())
for ln in w4:
    exp = [nz(x) for p in B if p["line"] == ln for a, _ in p["subs"] for x in a.split()]; q = [list(x) for x in w4[ln]]; r = []; k = 0
    while q:
        z, s, e = q.pop(0); n = nz(z); x = exp[k] if k < len(exp) else ""
        if x in ("di", "ke") and n != x and n.startswith(x) and k + 1 < len(exp) and n[2:] == exp[k + 1]: c = s + (e - s) * .3; r += [[x, s, c], [z.strip()[2:], c, e]]; k += 2; continue
        while q and n != x and x.startswith(n + nz(q[0][0])): z += q[0][0].strip(); e = q.pop(0)[2]; n = nz(z)
        r.append([z, s, e]); k += 1
    w4[ln] = r
# LOOP: tanpa ekor diam. panjang dibulatkan ke frame supaya sambungan ke baris 1 pas
t2 = np.ceil(t * FPS) / FPS; out.append(np.zeros(int(round(t2 * sr)) - sum(map(len, out)), "float32")); t = t2
sf.write(W + "/vo.wav", np.concatenate(out), sr, subtype="PCM_16")
F = lambda x: int(round(x * FPS)); pos = {}; ps = []; subs = []; hits = {}
for p in B:
    ln = p["line"]; n = pos.get(ln, 0)
    if n >= len(w4[ln]): sys.exit(f"panel {p['no']}: kata di baris {ln} habis, cek potongan subs")
    s = st[ln] + (w4[ln][n][1] if n else 0)
    if p.get("early"): s = st[ln] + w4[ln][n - 1][2] if n else st[ln - 1] + w4[ln - 1][-1][2]
    ps.append(s)
    for a, b in p["subs"]:
        n = pos.get(ln, 0); m = n + len(a.split()); ws = w4[ln][n:m]; pos[ln] = m; subs.append([st[ln] + ws[0][1], st[ln] + ws[-1][2], a, b])
        for q in ws: hits[p["no"] + ":" + q[0].strip(' .,?!"').lower()] = st[ln] + q[1]
        print(" ", p["no"], a, "<-", " ".join(q[0].strip() for q in ws))
ps[0] = 0.
for i, s in enumerate(subs): s[1] = min(s[1] + .22, subs[i + 1][0] if i + 1 < len(subs) else t)
for i in range(len(subs) - 1):
    if subs[i + 1][0] - subs[i][1] < .6: subs[i][1] = subs[i + 1][0]
subs[-1][1] = t
pf = [F(s) for s in ps]; ends = ps[1:] + [t]
json.dump(dict(p={b["no"]: s for b, s in zip(B, ps)}, hits=hits, total=t), open(W + "/hits.json", "w"))
json.dump(dict(total=f"{t:.1f}".replace(".", ","), panels=[f"{e - s:.1f} dtk (mulai {s:.1f})".replace(".", ",") for s, e in zip(ps, ends)]), open(W + "/timing.json", "w"))
# waktu kata per panel (frame relatif awal panel), buat dipakai di gerakan
hp = {}
for k, v in hits.items(): no, wd = k.split(":", 1); hp.setdefault(no, {})[wd] = F(v) - pf[[b["no"] for b in B].index(no)]
S = lambda a: a if a + 1 not in pf else a + 1
SB = [[S(max(0, F(x) - 1)), F(b), c, d] for x, b, c, d in subs]
SB[0][0] = 0  # loop: subtitle pertama langsung ada
# subtitle ganti tepat di potongan adegan, tidak nyangkut ke gambar berikutnya
for i in range(1, len(SB)):
    q = [z for z in pf if SB[i - 1][0] < z <= SB[i][0] and SB[i][0] - z < 15]
    if q: SB[i][0] = q[-1]
    if SB[i][0] - SB[i - 1][1] < 15 or SB[i - 1][1] > SB[i][0]: SB[i - 1][1] = SB[i][0]
open(OUT, "w").write("/** dibuat otomatis oleh vo_gabung.py dari waktu kata di VO (24 fps) */\nexport const FILM_FRAMES = %d;\nexport const PANEL_START = %s;\nexport const HIT: Record<string, Record<string, number>> = %s;\nexport const SUBS: [number, number, string, string][] = %s;\n" % (F(t), json.dumps(pf), json.dumps(hp, ensure_ascii=False), json.dumps(SB, ensure_ascii=False)))
print("total %.2f" % t, "panel terpendek", min((round(e - s, 1), b["no"]) for s, e, b in zip(ps, ends, B)))
