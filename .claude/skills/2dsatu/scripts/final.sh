#!/bin/bash
# Render penuh + mix + cek. Pakai (dari folder project): bash final.sh <kerja> <Comp> <cues.py> <out.mp4> <folder-alat>
# Jalankan di background (~5 menit untuk 47 detik). REMIX=1 kalau cuma audio yang berubah.
set -e; D=$(cd "$(dirname "$0")" && pwd); . "$D/browser.sh"; W=$(realpath "$1"); mkdir -p "$(dirname "$4")"
if [ -z "$REMIX" ]; then npx remotion bundle src/index.ts --out-dir "$W/bundle" --log=error
npx remotion render "$W/bundle" "$2" "$W/video.mp4" --codec=h264 --crf=16 --pixel-format=yuv420p --color-space=bt709 --muted --concurrency=4 --log=error $BR; fi
"$5/env/bin/python" "$D/mix.py" "$W/vo.wav" "$W/hits.json" "$5/sfx" "$3" "$W/video.mp4" "$4"
ffprobe -v error -show_entries stream=codec_name,width,height,duration:format=size -of compact "$4"
ffmpeg -hide_banner -nostats -i "$4" -vf blackdetect=d=0.05:pix_th=0.03,freezedetect=n=0.0003:d=0.4 -af silencedetect=n=-50dB:d=0.6 -f null - 2>&1 | grep -E "black_start|freeze_|silence_" || echo "tanpa hitam/beku/senyap"
for n in 0 1 2 3; do ffmpeg -v error -y -ss $((n*16)) -t 16 -i "$4" -vf "fps=1.5,scale=200:-1,tile=8x3" -frames:v 1 "$W/cek$n.jpg" 2>/dev/null & done; wait; ls "$W"/cek?.jpg
