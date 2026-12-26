#!/bin/bash
# Schneidet aus den Rohfilmen nahtlose Schleifen ohne Ton (H.264).
# Der Rohfilm endet im Startbild. Deshalb fällt nur das doppelte letzte Bild weg, und vier Bilder gleiten in das erste.
# Längere Überblendungen zeigen Figuren doppelt.
# Aufruf im Projektordner: QUELLE=<Ordner mit f-<name>.mp4> schleife.sh <name> …
# <name>:<a>-<b> spielt Bild a bis Ende und dann Bild 0 bis b. So lässt sich eine misslungene Stelle auslassen.
S="${QUELLE:?Ordner mit den Rohfilmen angeben}"; Z=$PWD/themes/haus/assets/house; A=$(mktemp -d)
for q in "$@"; do ( r=${q%%:*}; a=0; b=-1; [ "$r" = "$q" ] || { a=${q#*:}; b=${a#*-}; a=${a%-*}; }
n=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$S/f-$r.mp4"); m=$((n-1-a+b+1))
ffmpeg -v error -y -i "$S/f-$r.mp4" -an -filter_complex "[0:v]fps=24,split[x][y];[x]trim=start_frame=$a:end_frame=$((n-1)),setpts=PTS-STARTPTS[p];[y]trim=end_frame=$((b+1)),setpts=PTS-STARTPTS[q];[p][q]concat,setpts=N/24/TB,settb=1/24,split[f][e];[e]trim=end_frame=1,loop=5:1:0,setpts=N/24/TB,settb=1/24[s];[f]fps=24[g];[s]fps=24[t];[g][t]xfade=transition=fade:duration=$(python3 -c "print(4/24)"):offset=$(python3 -c "print(($m-4)/24)"),format=yuv420p" -frames:v $m -c:v libx264 -crf 25 -preset slow -movflags +faststart "$Z/$r.mp4" || exit 1
ffmpeg -v error -y -i "$Z/$r.mp4" -vf "select='eq(n\,0)+eq(n\,$((m-1)))'" -fps_mode passthrough "$A/$r-%d.png"
echo "$r Bilder=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$Z/$r.mp4") Naht=$(magick compare -metric RMSE "$A/$r-1.png" "$A/$r-2.png" null: 2>&1 | sed 's/.*(//;s/)//') $(stat -f %z "$Z/$r.mp4")" ) & done; wait
