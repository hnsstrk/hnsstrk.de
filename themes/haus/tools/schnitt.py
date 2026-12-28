"""Schneidet die Zimmer aus dem 4K-Haus. Ausgabe: r-<zimmer>.png als Vorlage, auftraege.json für bilder.py
Aufruf im Projektordner: schnitt.py <Ordner mit haus.png>. Danach bilder.py <Ordner>/auftraege.json, dann haus_bauen.py.
Die Schreibstube nutzt als zweite Vorlage alt-schreibstube.png im selben Ordner."""
import subprocess,json,sys,tomllib
S=sys.argv[1].rstrip('/')+'/'
FIT={q['id']:q['fit'] for q in tomllib.load(open('themes/haus/data/rooms.toml','rb'))['rooms']}
P0="Reproduce this exact photograph at a much higher resolution. It is a restoration, not a redesign: identical composition, camera, crop, framing, perspective, colours, light and contrast, every object, figure, beam and window in exactly the same place and size, nothing removed. Only resolve finer real detail: crisp edges, wood grain, plaster, brick, fabric, metal, faces of the miniature figures. Sharp focus everywhere. No text. The plain flat grey area outside the house stays plain flat grey. "
X={'karten':"One single addition: a small round glass inkwell filled with dark blue ink, with a quill standing in it, on the table directly next to the hand of the cartographer.",
'schreibstube':"One single addition, taken from the second picture: the clerk with brown waistcoat and tie, reading a sheet of paper, stands behind the right table in the same scale as the furniture, and a black typewriter stands on that table. Do not take over the camera angle of the second picture.",
'keller':"One single addition: a bright small fire glows behind the grate of the boiler and casts warm light on the floor, and a caretaker miniature figure with a lantern stands next to the boiler, sized like the other figures of the house. Lamps on the servers are lit.",
'wintergarten':"One single addition: a warm hanging lamp glows inside the greenhouse between the plants."}
if __name__=='__main__':
    f=3504/864;J=[];P=[]
    for n,(x,y,k) in FIT.items():
        w,h=1344/k,756/k
        P.append(subprocess.Popen(['magick','-size','3504x4672','xc:#808285',S+'haus.png','-composite','-virtual-pixel','background','-background','#808285','-define',f'distort:viewport={round(w*f)}x{round(h*f)}{round(x*f):+d}{round(y*f):+d}','-distort','SRT','0','+repage','-resize','1920x1080!',S+f'r-{n}.png']))
        J.append({'name':'g-'+n,'refs':[f'r-{n}.png']+(['alt-schreibstube.png'] if n=='schreibstube' else []),'ar':'16:9','size':'2K','prompt':P0+X.get(n,'Nothing added.')})
    [p.wait() for p in P]
    json.dump(J,open(S+'auftraege.json','w'),ensure_ascii=False,indent=1)
