#!/bin/bash
# render ulang sebagian adegan lalu tempel ke film: PY=... bash tambal.sh 451-498 544-600
cd "$(dirname "$0")"; export W=kerja/film; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1)
npx remotion bundle src/index.ts --out-dir kerja/bundle --log=error >/dev/null || exit 1; rm -rf kerja/tambal
for r in "$@"; do npx remotion render kerja/bundle Film kerja/tambal/$r --sequence --frames=$r --image-format=png --props='{"lapis":"gambar"}' --concurrency=4 --browser-executable=$B --log=error >/dev/null || echo GAGAL $r; done
python3 - > kerja/daftar.txt <<'P'
import os,re,glob
N=lambda fs:{int(re.findall(r'\d+',os.path.basename(x))[-1]):x for x in fs}
t=N(glob.glob('kerja/film/t/*.png'))
for d in glob.glob('kerja/tambal/*'):
    a,b=map(int,d.split('/')[-1].split('-')); g=N(glob.glob(d+'/*.png')); assert sorted(g)==list(range(a,b+1)),(d,min(g),max(g))
    for n,f in sorted(g.items()): print(f,t[n],'kerja/film/c/%05d.png'%n,n//2+1)
P
wc -l kerja/daftar.txt; xargs -P4 -L1 $PY cat.py < kerja/daftar.txt; ls kerja/film/c | wc -l
ffmpeg -v error -y -framerate 24 -i kerja/film/c/%05d.png -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -movflags +faststart kerja/film.mp4
