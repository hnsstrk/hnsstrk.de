#!/bin/bash
# Bewegte Fahrgäste der Straßenbahn: f-tram.mp4 wird zu einem animierten WebP mit durchsichtigen Scheiben.
# Aufruf im Projektordner, nach bausatz.py: fahrgaeste.sh <Ordner mit z-tram.jpg und f-tram.mp4>
# Das Fensterband liegt im Wagenbild (960 × 369) bei 522 × 61 + 218 + 148. Dieselben Zahlen stehen als Prozente in main.css.
Q=${1:?Ordner mit z-tram.jpg und f-tram.mp4}; Z=$PWD/themes/haus/assets/street; A=$(mktemp -d); LAGE=522x61+218+148
# Standbild für alle, die weniger Bewegung wollen. Im Wagen bleibt an der Stelle ein Loch, einen Punkt kleiner als das Band.
magick "$Z/tram.webp" -crop $LAGE +repage "$A/still.webp"
[ "$(magick "$A/still.webp" -format '%[fx:mean.a>.2]' info:)" = 1 ] || { echo "tram.webp hat das Loch schon: erst bausatz.py laufen lassen"; exit 1; }
magick "$A/still.webp" -quality 86 "$Z/fahrgaeste-still.webp"
K="crop=1204:462:39:112,scale=960:369:flags=lanczos,crop=522:61:218:148"
# Schleife: letzte halbe Sekunde in die erste blenden. Danach gilt der Film nur, wo sich etwas bewegt, sonst das Standbild.
ffmpeg -v error -y -i "$Q/f-tram.mp4" -an -filter_complex "[0:v]trim=0:6,fps=24,settb=1/24,split[a][b];[a]trim=0.5,setpts=PTS-STARTPTS,settb=1/24[m];[b]trim=0:0.5,setpts=PTS-STARTPTS,settb=1/24[s];[m][s]xfade=transition=fade:duration=0.5:offset=5,$K" -c:v ffv1 "$A/band.mkv"
ffmpeg -v error -y -i "$A/band.mkv" -filter_complex "[0:v]format=gray,gblur=.8,split[a][b];[a]trim=end_frame=1,loop=-1:1:0,setpts=N/24/TB[s];[b]setpts=N/24/TB[f];[f][s]blend=all_mode=difference:shortest=1,lagfun=decay=1" -fps_mode passthrough -update 1 "$A/weg.png"
magick "$A/weg.png" -colorspace gray -threshold 9% -define connected-components:area-threshold=12 -define connected-components:mean-color=true -connected-components 8 -threshold 50% -morphology Dilate Disk:3 -blur 0x1 "$A/maske.png"
ffmpeg -v error -y -i "$Q/z-tram.jpg" -vf "$K" "$A/still.png"
ffmpeg -v error -y -i "$A/band.mkv" -vf hqdn3d=2:2:6:6,fps=10 "$A/b-%03d.png"
frei(){ magick "$A/still.png" "$1" "$A/maske.png" -composite "$1.m.png"
  magick "$1.m.png" \( +clone -fill '#ecedee' -colorize 100 \) -compose Difference -composite -separate -evaluate-sequence max -level '5%,22%' -posterize 12 "$1.a.png"
  magick "$1.m.png" "$1.a.png" -alpha off -compose CopyOpacity -composite -channel RGB -fx 'u.a>0.02 ? max(0,min(1,(u-(1-u.a)*0.929)/u.a)) : 0' +channel "$1.f.png"; }
export -f frei; export A; ls "$A"/b-???.png | xargs -P 8 -I{} bash -c 'frei {}'
img2webp -loop 0 -lossy -q ${GUETE:-55} -m 6 -d 100 "$A"/b-*.f.png -o "$Z/fahrgaeste.webp" >/dev/null
magick "$Z/tram.webp" \( +clone -alpha extract -fill black -draw "rectangle 219,149 738,207" \) -alpha off -compose CopyOpacity -composite -quality 86 "$Z/tram.webp"
magick "$A"/b-0{01,17,25,30,42}.png.f.png -background '#e33bd0' -alpha remove -append "$A/probe.png"; echo "$A/probe.png"; ls -l "$Z"/fahrgaeste*.webp "$Z/tram.webp"
