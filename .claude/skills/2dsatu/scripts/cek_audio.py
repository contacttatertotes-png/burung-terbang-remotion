"""Cek hasil mix: VO masih kebaca, jeda nggak sepi, SFX nggak ngalahin VO. Pakai: HF_HOME=<alat>/hf python cek_audio.py <kerja> <video.mp4>"""
import sys, os, json, subprocess, numpy as np, soundfile as sf, librosa
W, V = sys.argv[1:]; f = W + "/_a.wav"; subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", V, "-ac", "1", "-ar", "16000", f], check=True)
b, _ = sf.read(f, dtype="float32"); vo = librosa.load(W + "/vo.wav", sr=16000)[0]; os.remove(f); k = 800; F = min(len(b), len(vo)) // k
r = lambda x: 20 * np.log10(np.sqrt((x[:F * k].reshape(F, k) ** 2).mean(1)) + 1e-9); v, m = r(vo), r(b); sp, gp = v > -26, v < -50; s = np.median(m[sp])
print("VO %.1f dB | jeda rel VO median %.0f dB (target sekitar -10 s.d. -20)" % (s, np.median(m[gp]) - s)); print("jeda lebih keras dari VO di detik:", sorted({round(i * .05, 1) for i in np.where(gp & (m > s))[0]}))
from faster_whisper import WhisperModel
w = WhisperModel("Systran/faster-whisper-medium", device="cpu", compute_type="int8", cpu_threads=os.cpu_count() or 4, local_files_only=True)
print("TERDENGAR:", " ".join(x.text for x in w.transcribe(b, language="id", beam_size=2)[0])); print("SKRIP:", " ".join(l.split("\t")[1].strip() for l in open(W + "/lines.txt", encoding="utf8") if l.strip()))
