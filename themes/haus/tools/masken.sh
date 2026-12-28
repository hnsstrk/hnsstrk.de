#!/bin/bash
# Masken für die Filme: Nur wo sich etwas bewegt, scheint der Film über das scharfe Standbild.
# Aufruf im Projektordner: masken.sh <name> …   Der Himmel der Straßen bleibt frei, den Rauch zeichnet weather.js.
# Beginnt ein Film nicht mit Bild 0 des Rohfilms, zeigt das Standbild eine andere Haltung. Dann QUELLE=<Ordner mit f-<name>.mp4> davorsetzen, sonst schaut am Rand die alte Haltung hervor.
H=$PWD/themes/haus/assets/house; A=$(mktemp -d)
for n in "$@"; do ( anfang=${QUELLE:-$H}/${QUELLE:+f-}$n.mp4
  ffmpeg -v error -y -i "$H/$n.mp4" -i "$anfang" -filter_complex "[0:v]scale=640:360,format=gray,gblur=1.3[b];[1:v]scale=640:360,format=gray,gblur=1.3[a];[a]trim=end_frame=1,loop=-1:1:0,setpts=N/24/TB[s];[b]setpts=N/24/TB[f];[f][s]blend=all_mode=difference:shortest=1,lagfun=decay=1" -fps_mode passthrough -update 1 "$A/$n.png"
  # Straßen: Der Himmel bleibt Standbild. Im Haus zählen auch kleine Bewegungen, dort sind die Figuren winzig.
  sky=(); schwelle=6%
  case $n in *-tag|*-nacht) schwelle=7%; sky=(-fill black -draw "rectangle 0,0 640,62" -draw "rectangle 0,0 335,118" -draw "rectangle 495,0 640,100" -region 135x264+333+54 -evaluate multiply 2.6 +region);; esac
  magick "$A/$n.png" -colorspace gray "${sky[@]}" -threshold $schwelle -define connected-components:area-threshold=9 -define connected-components:mean-color=true -connected-components 8 -threshold 50% -morphology Dilate Disk:7 -blur 0x3.2 -set colorspace gray "$A/m.$n.png"
  case $n in *-tag|*-nacht|laden-*) ;; *) # Zimmer: nichts außerhalb des Hauses zeigen
    magick "$A/m.$n.png" -alpha off \( "$H/$n.webp" -alpha extract -alpha off -resize 640x360! -morphology Erode Disk:3 -blur 0x1.5 \) -compose Multiply -composite "$A/m.$n.png";; esac
  magick -size 640x360 xc:black \( "$A/m.$n.png" \) -alpha off -compose CopyOpacity -composite -quality 70 "$H/$n-maske.webp"
  echo "$n $(magick "$A/m.$n.png" -format '%[fx:round(100*mean)] %% bewegt' info:)" ) & done; wait
if [ -n "$UEBERSICHT" ]; then magick montage "$A"/m.*.png -colorspace sRGB -tile 5x -geometry 380x214+2+2 "$UEBERSICHT"; fi
