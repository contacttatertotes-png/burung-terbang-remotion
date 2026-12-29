"""VO suara pemilik. Pakai: HF_HOME=<alat>/hf python gen_vo.py <kerja> <owner_v2.wav> 42,7 [04,12]
Isi <kerja>/lines.txt: 01<TAB>teks. Jangan jalan bareng Remotion/Chrome (RAM ~12 GB). Aman dilanjut kalau putus."""
import sys, os, time, torch, numpy as np, soundfile as sf
W, REF, seeds = sys.argv[1], sys.argv[2], [int(s) for s in sys.argv[3].split(',')]; only = sys.argv[4].split(',') if len(sys.argv) > 4 else None
torch.set_num_threads(os.cpu_count() or 4)
from voxcpm import VoxCPM
STYLE = "excited, energetic, surprised, enthusiastic casual Indonesian YouTuber, dynamic pitch and lively intonation, upbeat and amazed, punchy delivery, clear articulation, not robotic"
m = VoxCPM.from_pretrained("openbmb/VoxCPM2", load_denoiser=False, optimize=False, device="cuda" if torch.cuda.is_available() else "cpu", local_files_only=True); sr = m.tts_model.sample_rate
for sd in seeds:
    os.makedirs(f"{W}/raw/s{sd}", exist_ok=True)
    for l in open(f"{W}/lines.txt", encoding="utf8"):
        if not l.strip(): continue
        i, x = l.rstrip("\n").split("\t"); o = f"{W}/raw/s{sd}/{i}.wav"
        if (only and i not in only) or os.path.exists(o): continue
        torch.manual_seed(sd); np.random.seed(sd); t = time.time()
        w = m.generate(text=f"({STYLE}){x}", reference_wav_path=REF, cfg_value=2.0, inference_timesteps=10, normalize=False, denoise=False)
        sf.write(o, w, sr, subtype="PCM_16"); print(sd, i, "dur %.2f" % (len(w) / sr), "proses", round(time.time() - t), "s", flush=True)
