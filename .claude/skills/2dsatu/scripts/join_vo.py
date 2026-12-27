"""Gabung VO + kunci panel dan subtitle ke waktu kata.
Pakai: python join_vo.py <kerja> <src/<episode>/filmData.ts>
<kerja>/pick.json: {"default":"s42","04":"s5","jeda":{"04":0.4}}. Keluar: vo.wav, hits.json, timing.json, filmData.ts"""
import sys, os, json, numpy as np, soundfile as sf
W, OUT = sys.argv[1:]; pick = json.load(open(W + "/pick.json")); B = json.load(open(W + "/board.json")); gap = pick.get("jeda", {}); FPS = 30
# VO per paragraf (ada para.json): jeda di dalam paragraf sudah ada di rekamannya, jadi cuma antar paragraf yang ditambah
AKHIR = {p["baris"][-1] for p in json.load(open(W + "/para.json")).values()} if os.path.exists(W + "/para.json") else None
ids = [l.split("\t")[0] for l in open(W + "/lines.txt", encoding="utf8") if l.strip()]; t = 0.; out = []; st = {}; w4 = {}
for n, i in enumerate(ids):
    sd = pick.get(i, pick["default"]); w, sr = sf.read(f"{W}/clean/{sd}/{i}.wav", dtype="float32"); r = json.load(open(f"{W}/clean/{sd}/r.json"))[i]
    if r.get("beda") or r.get("diff"): print("CEK KATA", i, sd, r.get("beda") or r["diff"])
    st[int(i)] = t; w4[int(i)] = r["words"]; g = 0 if i == ids[-1] else gap.get(i, (.5 if n == 0 else .25) if AKHIR is None else (.3 if i in AKHIR else 0))
    print(i, sd, "mulai %.2f dur %.2f" % (t, len(w) / sr), "f0", r.get("f0")); out += [w, np.zeros(int(g * sr), "float32")]; t += len(w) / sr + g
ek = float(pick.get("ekor", 0)); out.append(np.zeros(int(ek * sr), "float32")); t += ek  # jeda penutup, "ekor" di pick.json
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
pf = [F(s) for s in ps]; ends = ps[1:] + [t]
json.dump(dict(p={b["no"]: s for b, s in zip(B, ps)}, hits=hits, total=t), open(W + "/hits.json", "w"))
json.dump(dict(total=f"{t:.1f}".replace(".", ","), panels=[f"{e - s:.1f} dtk (mulai {s:.1f})".replace(".", ",") for s, e in zip(ps, ends)]), open(W + "/timing.json", "w"))
# waktu kata per panel (frame relatif awal panel), buat dipakai di gerakan
hp = {}
for k, v in hits.items(): no, wd = k.split(":", 1); hp.setdefault(no, {})[wd] = F(v) - pf[[b["no"] for b in B].index(no)]
S = lambda a: a if a + 1 not in pf else a + 1
open(OUT, "w").write("/** dibuat otomatis oleh join_vo.py dari waktu kata di VO (30 fps) */\nexport const FILM_FRAMES = %d;\nexport const PANEL_START = %s;\nexport const HIT: Record<string, Record<string, number>> = %s;\nexport const SUBS: [number, number, string, string][] = %s;\n" % (F(t), json.dumps(pf), json.dumps(hp, ensure_ascii=False), json.dumps([[S(max(0, F(a) - 1)), F(b), c, d] for a, b, c, d in subs], ensure_ascii=False)))
print("total %.2f" % t, "panel terpendek", min((round(e - s, 1), b["no"]) for s, e, b in zip(ps, ends, B)))
