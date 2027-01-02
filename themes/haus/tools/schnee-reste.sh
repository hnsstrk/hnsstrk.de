#!/bin/bash
# Schneereste: mischt das Winterbild fleckig über das kahle Bild. Dächer behalten mehr Schnee als die Straße.
# Aufruf im Projektordner: schnee-reste.sh   Danach liegen house/reste-tag.webp und house/reste-nacht.webp bereit.
H=$PWD/themes/haus/assets/house; A=$(mktemp -d)
# Flecken aus Rauschen in drei Größen, mit festem Startwert, damit jeder Lauf dasselbe Bild ergibt
for g in 7:34 11:9 9:2; do magick -size 2720x1530 -seed "${g%:*}" xc: +noise Random -channel G -separate -blur "0x${g#*:}" -auto-level "$A/rauschen-${g%:*}.png" & done; wait
magick "$A"/rauschen-*.png -evaluate-sequence mean -contrast-stretch 2%x2% \
  \( -size 2720x1530 gradient:white-black -level 38%,62% -evaluate multiply .22 \) -compose plus -composite "$A/flecken.png"
for n in tag nacht; do (
  # Schnee liegt dort, wo das Winterbild heller ist als das kahle
  magick "$H/winter-$n.webp" "$H/kahl-$n.webp" -alpha off -compose MinusSrc -composite -colorspace gray \( +clone -blur 0x6 \) -evaluate-sequence mean -level 3%,42% \
    "$A/flecken.png" -compose multiply -composite -level 12%,62% -blur 0x.8 "$A/maske-$n.png"
  magick "$H/kahl-$n.webp" "$H/winter-$n.webp" "$A/maske-$n.png" -compose over -composite -alpha off -quality 86 "$H/reste-$n.webp" ) & done; wait
