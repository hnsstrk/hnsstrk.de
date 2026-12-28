#!/bin/bash
# Maske für Sonnen- und Sternenhimmel: die Fläche, die in allen Straßenbildern Himmel ist.
# Aufruf im Projektordner: himmel.sh   Danach liegt house/himmel.webp bereit.
H=$PWD/themes/haus/assets/house; A=$(mktemp -d)
for n in sommer-tag winter-tag kahl-tag; do (
  magick "$H/$n.webp" -alpha off "$A/bild-$n.png"
  magick "$A/bild-$n.png" -blur 0x1 -bordercolor "$(magick "$A/bild-$n.png" -format '%[pixel:p{800,40}]' info:)" -border 1 -fuzz 7% -fill '#ff00ff' -draw 'color 0,0 floodfill' -shave 1x1 \
    -fill black +opaque '#ff00ff' -fill white -opaque '#ff00ff' -colorspace gray "$A/flaeche-$n.png" ) & done; wait
magick "$A"/flaeche-*.png -evaluate-sequence min -morphology Erode Disk:1 -blur 0x1.2 "$A/himmel.png"
magick -size 2720x1530 xc:black "$A/himmel.png" -alpha off -compose CopyOpacity -composite -quality 80 "$H/himmel.webp"
