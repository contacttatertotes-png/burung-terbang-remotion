#!/bin/bash
# Render film utuh: gambar dan teks dipisah, gambar dicat per frame, lalu jadi mp4 tanpa suara.
# Pakai: PY=<python dengan opencv> bash film.sh out.mp4 [frame awal-akhir]
cd "$(dirname "$0")"; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell 2>/dev/null | head -1); X=${B:+--browser-executable="$B"}
O=$1; W=kerja/film; R=${2:+--frames=$2}; export PY=${PY:-python3} W; 
# CATSAJA=1: pakai gambar yang sudah dirender, ulangi pengecatan saja
if [ -z "$CATSAJA" ]; then rm -rf $W; mkdir -p $W/c
npx remotion bundle src/index.ts --out-dir kerja/bundle --log=error >/dev/null || exit 1
npx remotion render kerja/bundle LebahFilm $W/t --sequence $R --image-format=png --props='{"lapis":"teks"}' --concurrency=4 $X --log=error >/dev/null || exit 1
npx remotion render kerja/bundle LebahFilm $W/g --sequence $R --image-format=png --props='{"lapis":"gambar"}' --concurrency=4 $X --log=error >/dev/null || exit 1
fi; rm -f $W/c/*; echo "gambar beres $(ls $W/g | wc -l)"
# tekstur kuas ganti tiap 2 frame, sama seperti referensi
ls $W/g | xargs -P 4 -I{} bash -c 'n=$(echo {} | grep -o "[0-9]*" | tail -1); "$PY" cat.py $W/g/{} $W/t/{} $W/c/$(printf %05d $((10#$n))).png $((10#$n / 2 + 1))'
echo "cat beres $(ls $W/c | wc -l)"
ffmpeg -v error -y -framerate 24 -start_number $(ls $W/c | head -1 | grep -o '[1-9][0-9]*\|0*' | tail -1 | sed 's/^0*$/0/') -i $W/c/%05d.png -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart "$O"
