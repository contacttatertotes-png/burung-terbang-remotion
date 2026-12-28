#!/bin/bash
# draf kecil buat ngukur gerakan sebelum render penuh: PY=... bash ukur.sh <skill>
cd "$(dirname "$0")"; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1)
npx remotion bundle src/index.ts --out-dir kerja/bundle --log=error >/dev/null || exit 1; rm -rf kerja/ukur
npx remotion render kerja/bundle Film kerja/ukur --sequence --props='{"lapis":"gambar"}' --scale=0.25 --image-format=jpeg --concurrency=4 --browser-executable=$B --log=error >/dev/null
ffmpeg -v error -y -framerate 24 -pattern_type glob -i 'kerja/ukur/*.jpeg' -crf 14 kerja/ukur.mp4; $PY $1/scripts/ukur_gerak.py kerja/ukur.mp4 x | sed 's/np.float64(\([-0-9.]*\))/\1/g'
$PY -c "
import cv2,numpy as np,glob
f=sorted(glob.glob('kerja/ukur/*.jpeg')); r=lambda i:cv2.imread(f[i]).astype(float)
print(len(f),'sambungan',np.abs(r(-1)-r(0)).mean(),'biasa',np.abs(r(0)-r(1)).mean(),np.abs(r(-2)-r(-1)).mean())"
