#!/bin/bash
# potong gede adegan tertentu buat meriksa badan: bash zoom.sh "frame,x,y,lebar ..." -> kerja/zoom.jpg (koordinat 1080x1920)
cd "$(dirname "$0")"; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1); npx remotion bundle src/index.ts --out-dir kerja/bundle --log=error >/dev/null || exit 1
rm -rf kerja/z; mkdir -p kerja/z; i=0; for q in $1; do IFS=, read f x y w <<< "$q"; echo "$i $f $x $y $w"; i=$((i+1)); done | xargs -P 4 -L1 bash -c 'npx remotion still kerja/bundle LebahFilm kerja/z/r$0.png --frame=$1 --props="{\"lapis\":\"gambar\"}" --image-format=png --browser-executable='$B' --log=error >/dev/null; ffmpeg -v error -y -i kerja/z/r$0.png -vf "crop=$4:$4*8/7:$2:$3,scale=480:548" kerja/z/$(printf %02d $0).jpg'
ffmpeg -v error -y -pattern_type glob -i 'kerja/z/*.jpg' -vf tile=4x${2:-2} -frames:v 1 kerja/zoom.jpg
