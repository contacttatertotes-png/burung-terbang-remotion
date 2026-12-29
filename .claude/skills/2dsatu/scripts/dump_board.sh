#!/bin/bash
# boardData.ts -> <kerja>/board.json. Pakai (dari folder project): bash dump_board.sh src/<episode>/boardData.ts <kerja>
set -e; R=$PWD; B=$(realpath "$1"); W=$(mkdir -p "$2" && realpath "$2")
echo "import {BOARD} from '$B'; console.log(JSON.stringify(BOARD.map(({shot,...r})=>r)))" > "$W/_d.ts"
"$R/node_modules/.bin/esbuild" "$W/_d.ts" --bundle --platform=node --format=cjs --jsx=automatic --outfile="$W/_d.cjs" --log-level=error --alias:react="$R/node_modules/react" --alias:remotion="$R/node_modules/remotion"
node "$W/_d.cjs" > "$W/board.json"; rm "$W/_d.ts" "$W/_d.cjs"; echo "ok $W/board.json"
