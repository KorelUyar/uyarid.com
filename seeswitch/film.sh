#!/bin/bash
# film.sh <folder>: makes the films of the page from the recordings in that folder, <name>-light.mov and <name>-dark.mov, into film/.
# Two formats each: H.264, which every browser plays, and AV1, which is smaller. No sound, no metadata, twice the size they are shown at.
set -euo pipefail
from="${1:?usage: film.sh <folder with the .mov files>}"
to="$(cd "$(dirname "$0")" && pwd)/film"
mkdir -p "$to"
for name in previews-none previews-thumbnails previews-full search close; do
  case "$name" in previews-*) width=2352 ;; *) width=1200 ;; esac
  for mode in light dark; do
    in="$from/$name-$mode.mov"
    if [ ! -f "$in" ]; then echo "missing: $in"; continue; fi
    make=(ffmpeg -nostdin -v error -y -i "$in" -map 0:v:0 -an -map_metadata -1 -vf "scale=$width:-2:flags=lanczos,format=yuv420p" -movflags +faststart)
    "${make[@]}" -c:v libx264 -preset slow -crf 21 -profile:v high "$to/$name-$mode.mp4"
    "${make[@]}" -c:v libsvtav1 -preset 4 -crf 32 "$to/$name-$mode.av1.mp4"
    echo "$name-$mode: $(($(stat -f %z "$to/$name-$mode.mp4") / 1000)) KB, av1 $(($(stat -f %z "$to/$name-$mode.av1.mp4") / 1000)) KB"
  done
done
