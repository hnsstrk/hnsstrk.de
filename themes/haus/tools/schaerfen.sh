#!/bin/bash
# Schärft die Straßenfilme: Nur die Veränderung gegenüber dem ersten Filmbild wird auf das scharfe Standbild gerechnet.
# Was in den Zimmern geschieht, kommt aus den Zimmerfilmen. So bewegen sich die Figuren überall gleich.
# Aufruf im Projektordner, nach schleife.sh: QUELLE=<Ordner mit den 720p-Schleifen> schaerfen.sh <name> …
H=$PWD/themes/haus/assets/house; A=$(mktemp -d)
# Alle Zimmerfilme mit ihren Masken auf einer durchsichtigen Fläche in der Größe des Straßenbilds
python3 - "$H" "$A/leben.mkv" <<'P' || exit 1
import subprocess,sys,tomllib
H,ziel=sys.argv[1:];M=1920/1344;R=[q for q in tomllib.load(open('themes/haus/data/rooms.toml','rb'))['rooms'] if q['id'] not in('leer','wintergarten')]
c=['ffmpeg','-v','error','-y'];f=['color=c=black@0:s=1920x1080:r=24,format=gbrap[v0]']
for i,q in enumerate(R):
    c+=['-i',f"{H}/{q['id']}.mp4",'-loop','1','-framerate','24','-i',f"{H}/{q['id']}-maske.webp"];x,y,k=q['fit'];a,b,w,h=q['rect'];m=1280/1344*k
    l,o=max(0,(a-x)*m),max(0,(b-y)*m);r,u=min(1280,(a+w-x)*m),min(720,(b+h-y)*m);s=.58*M/m
    g=f"crop={int(r-l)}:{int(u-o)}:{int(l)}:{int(o)},scale={round((r-l)*s)}:{round((u-o)*s)}:flags=area"
    f.append(f"[{2*i}:v]setpts=N/24/TB,format=gbrp,{g}[b{i}];[{2*i+1}:v]alphaextract,scale=1280:720,{g},format=gray[m{i}];[b{i}][m{i}]alphamerge,format=gbrap[d{i}]")
    f.append(f"[v{i}][d{i}]overlay={round((640+(x+l/m)*.58)*M)}:{round((44+(y+o/m)*.58)*M)}:format=gbrp:shortest=1[v{i+1}]")
subprocess.run(c+['-filter_complex',';'.join(f),'-map',f'[v{len(R)}]','-frames:v','143','-c:v','ffv1','-pix_fmt','gbrap',ziel],check=True)
P
N=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$A/leben.mkv")
for n in "$@"; do (
  B=$(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 "$QUELLE/$n.mp4")
  ffmpeg -v error -y -i "$QUELLE/$n.mp4" -loop 1 -i "$H/$n.webp" -i "$A/leben.mkv" -filter_complex "[0:v]scale=1920:1080:flags=bicubic,format=gbrp,split[a][b];[a]trim=end_frame=1,loop=-1:1:0,setpts=N/24/TB[erstes];[b]setpts=N/24/TB[film];[film][erstes]blend=all_mode=grainextract:shortest=1,drawbox=1000:162:405:791:0x808080:fill,setpts=PTS*$N/$B,framerate=fps=24,tpad=stop_mode=clone:stop=4[bewegung];[1:v]fps=24,scale=1920:1080:flags=lanczos,format=gbrp,setpts=N/24/TB[bild];[2:v]setpts=N/24/TB[leben];[bild][bewegung]blend=all_mode=grainmerge[strasse];[strasse][leben]overlay=format=gbrp:shortest=1,format=yuv420p" -frames:v $N -an -c:v libx264 -preset medium -crf 24 -movflags +faststart "$H/$n.mp4" ) & done; wait
