"""Cek VO per baris: rapihin ujung, ekor 180 ms + fade 30 ms, cocokin kata (Whisper), nada dasar (F0).
Pakai: HF_HOME=<alat>/hf python qa_vo.py <kerja> s42 s7 ..."""
import sys, os, re, json, difflib, numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel
W = sys.argv[1]; m = WhisperModel("Systran/faster-whisper-medium", device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4, local_files_only=True)
nz = lambda t: re.sub(r"[^a-z0-9 ]", " ", t.lower().replace("-", " ")).split()
for sd in sys.argv[2:]:
    D = f"{W}/clean/{sd}"; os.makedirs(D, exist_ok=True); rep = json.load(open(D + "/r.json")) if os.path.exists(D + "/r.json") else {}
    for l in open(f"{W}/lines.txt", encoding="utf8"):
        if not l.strip(): continue
        i, x = l.rstrip("\n").split("\t"); p = f"{W}/raw/{sd}/{i}.wav"
        if not os.path.exists(p) or i in rep: continue
        w, sr = sf.read(p, dtype="float32"); h = sr // 100; n = len(w) // h
        db = 20 * np.log10(np.sqrt((w[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-9); on = np.where(db > db.max() - 42)[0]
        a, e = max(0, on[0] * h - int(.04 * sr)), (on[-1] + 1) * h; L = e - a + int(.18 * sr)
        c = w[a:min(len(w), a + L)].copy(); c = np.pad(c, (0, L - len(c))); k = int(.03 * sr); c[-k:] *= np.linspace(1, 0, k); c *= 10 ** (-3 / 20) / np.abs(c).max()
        sf.write(f"{D}/{i}.wav", c, sr, subtype="PCM_16"); y = librosa.resample(c, orig_sr=sr, target_sr=16000)
        ws = [q for s in m.transcribe(y, language="id", beam_size=5, word_timestamps=True)[0] for q in s.words]; hyp, ref = nz(" ".join(q.word for q in ws)), nz(x)
        d = [(ref[a1:a2], hyp[b1:b2]) for op, a1, a2, b1, b2 in difflib.SequenceMatcher(None, ref, hyp).get_opcodes() if op != "equal"]
        rep[i] = dict(dur=round(len(c) / sr, 2), f0=round(float(np.median(librosa.yin(y, fmin=70, fmax=400, sr=16000)))), ekor_mentah=round((len(w) - e) / sr, 2), beda=d, words=[(q.word, round(float(q.start), 2), round(float(q.end), 2)) for q in ws])
        print(sd, i, {k: v for k, v in rep[i].items() if k != "words"}, flush=True); json.dump(rep, open(D + "/r.json", "w"))
