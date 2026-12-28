#!/bin/bash
# Render semua panel storyboard dan cover, lalu kasih filter cat.
# Pakai: PY=<python dengan opencv> bash panel.sh [nomor awal-akhir, misal 0-4]   (butuh kerja/board.json dari dump_board.sh)
cd "$(dirname "$0")"; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell 2>/dev/null | head -1); X=${B:+--browser-executable="$B"}
W=kerja; N=$(node -p "require('./kerja/board.json').length-1") || exit 1; R=${1:-0-$N}; mkdir -p $W/panel out; npx remotion bundle src/index.ts --out-dir $W/bundle --log=error >/dev/null || exit 1
rm -rf $W/g $W/t $W/panel; mkdir -p $W/panel
for l in gambar teks; do npx remotion render $W/bundle Storyboard $W/${l:0:1} --sequence --frames=$R --image-format=png --props="{\"lapis\":\"$l\"}" --concurrency=2 $X --log=error >/dev/null &
npx remotion still $W/bundle Cover $W/cover-$l.png --props="{\"lapis\":\"$l\"}" --image-format=png $X --log=error >/dev/null & done; wait
[ -d $W/g ] && [ -d $W/t ] || { echo "GAGAL render panel, lihat pesan di atas"; exit 1; }
export PY=${PY:-python3} W
ls $W/g | xargs -P 4 -I{} bash -c 'n=$(echo {} | grep -o "[0-9]*" | tail -1); "$PY" cat.py $W/g/{} $W/t/{} $W/panel/p$(printf %02d $((10#$n)) 2>/dev/null || echo $n).png'
"$PY" cat.py $W/cover-gambar.png $W/cover-teks.png out/cover.png
