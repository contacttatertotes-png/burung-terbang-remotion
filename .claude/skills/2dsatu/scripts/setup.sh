#!/bin/bash
# Pasang semua alat. Pakai: bash setup.sh <folder-alat>   (butuh ~15 GB). Aman diulang.
set -e; T=$(mkdir -p "$1" && cd "$1" && pwd); export HF_HOME=$T/hf HF_HUB_DISABLE_XET=1
[ -x "$T/env/bin/python" ] || python3 -m venv "$T/env"
"$T/env/bin/pip" install -q torch==2.11.0 torchaudio==2.11.0 voxcpm==2.0.3 faster-whisper==1.2.1 librosa soundfile scipy opencv-python-headless & PIP=$!
for p in game-sound-effects sfx-brain-kit media-cut-workbench-sounds-sfx; do
  [ -d "$T/sfx/$p/package" ] || ( mkdir -p "$T/sfx/$p" && cd "$T/sfx/$p" && npm pack $p --ignore-scripts >/dev/null 2>&1 && tar xzf ./*.tgz && rm -f ./*.tgz ) & done
wait $PIP; wait
for p in game-sound-effects sfx-brain-kit media-cut-workbench-sounds-sfx; do [ -d "$T/sfx/$p/package" ] || { echo "GAGAL unduh $p"; exit 1; }; done
"$T/env/bin/python" - <<'P'
from huggingface_hub import snapshot_download as d
for r,k in (("openbmb/VoxCPM2",{}),("Systran/faster-whisper-medium",{}),("MIT/ast-finetuned-audioset-10-10-0.4593",dict(allow_patterns=["*.json","model.safetensors"]))): print("ok",d(r,**k))
P
ls "$T/sfx"; echo SIAP
