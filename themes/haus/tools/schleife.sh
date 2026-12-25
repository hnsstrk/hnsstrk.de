#!/bin/bash
# Letzte halbe Sekunde mit der ersten überblenden, ohne Ton als H.264 ablegen
S="${QUELLE:?Ordner mit den Rohfilmen angeben}"; Z=$PWD/themes/haus/assets/house
for r in "$@"; do ( d=$(ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 "$S/f-$r.mp4")
o=$(python3 -c "print(round($d-1.0,3))")
ffmpeg -v error -y -i "$S/f-$r.mp4" -an -filter_complex "[0:v]split[a][b];[a]trim=0.5,setpts=PTS-STARTPTS,fps=24,settb=1/24[m];[b]trim=0:0.5,setpts=PTS-STARTPTS,fps=24,settb=1/24[s];[m][s]xfade=transition=fade:duration=0.5:offset=$o,format=yuv420p" -c:v libx264 -crf 25 -preset slow -movflags +faststart "$Z/$r.mp4"
n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$Z/$r.mp4")
ffmpeg -v error -y -i "$Z/$r.mp4" -vf "select='eq(n\,0)+eq(n\,$((n-1)))'" -fps_mode passthrough "$S/n-$r-%d.png"
echo "$r Bilder=$n Naht=$(magick compare -metric RMSE "$S/n-$r-1.png" "$S/n-$r-2.png" null: 2>&1 | sed 's/.*(//;s/)//') $(stat -f %z "$Z/$r.mp4")" ) & done; wait
