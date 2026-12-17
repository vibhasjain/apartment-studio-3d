#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
d=$(mktemp -d)
trap 'rm -f "$d/probes" "$d/sky.ppm"; rmdir "$d"' EXIT
clang++ -std=c++20 -pthread -O3 scripts/probes.cpp -o "$d/probes"
node scripts/lighting.mjs | "$d/probes" 512 > "$d/sky.ppm"
magick "$d/sky.ppm" -strip -quality 100 -define webp:lossless=true public/light.webp
