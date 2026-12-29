#!/bin/bash
# Panel + PDF storyboard. Pakai (dari folder project): bash storyboard.sh <kerja> <CompStoryboard> "<Judul>" <out.pdf>
set -e; D=$(cd "$(dirname "$0")" && pwd); . "$D/browser.sh"; W=$(realpath "$1"); N=$(node -p "require('$W/board.json').length")
npx remotion bundle src/index.ts --out-dir "$W/bundle" --log=error; rm -rf "$W/panel"
npx remotion render "$W/bundle" "$2" "$W/panel" --sequence --frames=0-$((N-1)) --image-format=jpeg --jpeg-quality=92 --concurrency=4 --log=error $BR
node "$D/sheet.js" "$W" "$3" "$4"
