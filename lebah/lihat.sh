#!/bin/bash
# potret adegan pada beberapa saat, besar, buat meriksa badan: bash lihat.sh "0 1 2" -> kerja/lihat/
cd "$(dirname "$0")"; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1)
npx remotion bundle src/index.ts --out-dir kerja/bundle --log=error >/dev/null || exit 1
rm -rf kerja/lihat; mkdir -p kerja/lihat
npx remotion render kerja/bundle LebahFilm kerja/lihat --sequence --props='{"lapis":"gambar"}' --every-nth-frame=${1:-10} --scale=0.6 --image-format=jpeg --concurrency=4 --browser-executable=$B --log=error 2>&1 | tail -3; ls kerja/lihat | wc -l
