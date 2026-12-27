#!/bin/bash
# Lihat gambar SVG tanpa Chrome, aman selama VoxCPM2 jalan. Pakai (dari folder project): bash pratinjau.sh <file.tsx> <hasil.png>
# file.tsx: export default <svg xmlns="http://www.w3.org/2000/svg" viewBox=... width=... height=...>...</svg>
set -e; R=$PWD; F=$(realpath "$1"); O=$(realpath -m "$2"); T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
C=$HOME/.cache/pratinjau; [ -d "$C/node_modules/sharp" ] || npm install --prefix "$C" sharp >/dev/null  # di luar project
cat > "$T/x.tsx" <<X
import { renderToStaticMarkup } from 'react-dom/server'; import sharp from 'sharp'; import G from '$F';
sharp(Buffer.from(renderToStaticMarkup(G as any))).png().toFile('$O').then(() => console.log('ok', '$O'));
X
NODE_PATH="$R/node_modules" npx esbuild "$T/x.tsx" --bundle --platform=node --jsx=automatic --external:sharp --outfile="$T/x.js" --log-level=error
NODE_PATH="$R/node_modules:$C/node_modules" node "$T/x.js"
