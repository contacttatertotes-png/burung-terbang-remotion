"""Bunyi klip ini beneran mirip apa? Pakai: HF_HOME=<alat>/hf python tag_sfx.py <folder sfx> '^(hiss-|spray-|roar-)'
Keluar: durasi, detik puncak, dan 3 tebakan label (AudioSet)."""
import sys, os, re, glob, torch, numpy as np, librosa
from transformers import ASTFeatureExtractor, ASTForAudioClassification
n = "MIT/ast-finetuned-audioset-10-10-0.4593"; torch.set_num_threads(os.cpu_count() or 4); fe = ASTFeatureExtractor.from_pretrained(n, local_files_only=True); m = ASTForAudioClassification.from_pretrained(n, local_files_only=True).eval()
ix = {os.path.basename(f).rsplit(".", 1)[0]: f for f in glob.glob(sys.argv[1] + "/**/*", recursive=True) if f.endswith((".mp3", ".wav"))}; N = sorted(x for x in ix if re.search(sys.argv[2], x))
for a in range(0, len(N), 8):
    W = [librosa.load(ix[x], sr=16000)[0] for x in N[a:a + 8]]
    with torch.inference_mode(): P = torch.sigmoid(m(**fe([np.pad(w[:48000], (0, max(0, 16000 - len(w)))) for w in W], sampling_rate=16000, return_tensors="pt")).logits).numpy()
    for x, w, p in zip(N[a:], W, P): print(x, "%.1fs puncak %.2fs" % (len(w) / 16000, librosa.feature.rms(y=w, frame_length=800, hop_length=400)[0].argmax() * .025), ", ".join("%s %.2f" % (m.config.id2label[int(q)], p[q]) for q in np.argsort(-p)[:3]), flush=True)
