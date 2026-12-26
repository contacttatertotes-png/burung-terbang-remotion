#!/bin/bash
# Render dua gambar adegan. Pakai: bash shot.sh [skala]
cd "$(dirname "$0")"; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell 2>/dev/null | head -1)
npx remotion bundle src/index.ts --out-dir out/bundle --log=error >/dev/null || exit 1
for c in "LebahHook 1-hook" "LebahNongol 2-nongol"; do set -- $c "${1:-1}"
npx remotion still out/bundle $1 out/adegan-$2.png ${B:+--browser-executable="$B"} --log=error & done; wait
