#!/usr/bin/env bash
# Usage: bash cook/harness/compare.sh rNN
set -e
R=$1; SBS=/c/Users/mohibul/.claude/skills/cook/scripts/side-by-side.mjs
mkdir -p cook/compare/$R
for i in 01 02 03 04 05 06 09; do
  node $SBS --out cook/compare/$R/S$i.jpg --height 600 --aspect 16:10 cook/refs/R$i.png cook/stills/$R/S$i.png >/dev/null
done
for i in 07 08; do
  node $SBS --out cook/compare/$R/S$i.jpg --height 800 --aspect 390:844 cook/refs/R$i.png cook/stills/$R/S$i.png >/dev/null
done
ls cook/compare/$R
