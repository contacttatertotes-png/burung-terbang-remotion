# source file ini: isi BR dengan opsi browser bawaan kalau ada
BR=""; X=$(ls /opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell 2>/dev/null | tail -1); [ -n "$X" ] && BR="--browser-executable=$X"; export BR_EXE="$X"
