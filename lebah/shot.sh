#!/bin/bash
# Render dua gambar adegan lalu kasih filter cat. Pakai: PY=<python dengan opencv> bash shot.sh
cd "$(dirname "$0")"; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell 2>/dev/null | head -1)
npx remotion bundle src/index.ts --out-dir out/bundle --log=error >/dev/null || exit 1
r(){ npx remotion still out/bundle $1 out/_$2-$3.png --props="{\"lapis\":\"$3\"}" --image-format=png ${B:+--browser-executable="$B"} --log=error; }
for c in "LebahHook 1-hook" "LebahNongol 2-nongol"; do (set -- $c; r $1 $2 gambar & r $1 $2 teks & wait
"${PY:-python3}" cat.py out/_$2-gambar.png out/_$2-teks.png out/adegan-$2.png) & done; wait
