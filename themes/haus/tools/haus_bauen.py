"""Setzt die scharfen Zimmer in ein großes Haus (8 Punkte je Hauspunkt) und schneidet daraus alle Ansichten.
So zeigen Haus, Zimmer und Straße immer dasselbe Bild. Braucht ImageMagick.
Aufruf im Projektordner: haus_bauen.py <Arbeitsordner>
Der Arbeitsordner enthält haus.png (4K mit Alpha), g-<zimmer>.png, innen.png (Alpha = Innenraum im Straßenbild), strasse-<name>.png"""
import subprocess,sys,pathlib,tomllib
A=pathlib.Path(sys.argv[1]);T=pathlib.Path('themes/haus');Z=T/'assets/house';M=8
R=tomllib.loads((T/'data/rooms.toml').read_text(encoding='utf-8'))['rooms'];G=str(A/'gross.mpc')
def lauf(liste):
    p=[subprocess.Popen(['magick',*map(str,c)]) for c in liste]
    if any([q.wait() for q in p]):sys.exit('ImageMagick meldet einen Fehler')
lauf([[A/'haus.png','-filter','Lanczos','-resize',f'{864*M}x{1152*M}!',A/'haus-gross.mpc']])
lauf([[A/'haus-gross.mpc','-alpha','extract','-threshold','99%','-resize','25%','-morphology','Erode','Disk:1','-blur','0x1','-resize',f'{864*M}x{1152*M}!',A/'innen-gross.mpc']])
# Erst alle Bilder ganz mit weichem Rand, danach jedes Zimmer in seinen eigenen Wänden
K=[];bau=[]
for eigen in(0,1):
    for q in R:
        x,y,k=q['fit'];b,h=round(1344/k*M),round(756/k*M);X,Y=round(x*M),round(y*M);w=max(0,-X);ziel=A/f"kachel-{eigen}-{q['id']}.mpc"
        if eigen:rx,ry,rb,rh=[v*M for v in q['rect']];e=[rx-X,ry-Y,rx+rb-X,ry+rh-Y]
        else:e=[48,48,b-48,h-48]
        e=[max(-60,e[0]),max(-60,e[1]),min(b+60,e[2]),min(h+60,e[3])] # über den Bildrand hinaus: dort nicht ausblenden
        K.append(['(',A/f"g-{q['id']}.png",'-alpha','off','-resize',f'{b}x{h}!',')',
            '(','(','-size',f'{b+160}x{h+160}','xc:black','-fill','white','-draw','rectangle %d,%d %d,%d'%tuple(v+80 for v in e),'-blur','0x12','-crop',f'{b}x{h}+80+80','+repage',')','(',A/'innen-gross.mpc','-crop',f'{b}x{h}{X:+d}{Y:+d}!','-background','black','-flatten',')','-compose','Multiply','-composite','-alpha','off',')',
            '-compose','CopyOpacity','-composite','-crop',f'{b-w}x{h}+{w}+0','+repage',ziel])
        bau+=[ziel,'-geometry',f'+{max(0,X)}+{Y}','-compose','Over','-composite']
lauf(K)
lauf([[A/'haus-gross.mpc','-alpha','off',*bau,'(',A/'haus-gross.mpc','-alpha','extract',')','-compose','CopyOpacity','-composite','-depth','8',G]])
P=[]
for q in R:
    x,y,k=q['fit'];P.append([G,'-crop',f'{round(1344/k*M)}x{round(756/k*M)}{round(x*M):+d}{round(y*M):+d}!','-background','none','-flatten','-resize','2720x1530!','-quality','86',str(Z/f"{q['id']}.webp")])
P+=[[G,'-resize','2592x3456!','-quality','88',str(Z/'haus.webp')],[G,'-resize','1296x1728!',str(A/'vorschau.png')]]
lauf([[G,'-alpha','off','-resize','1014x1352!','(',str(A/'innen.png'),'-alpha','extract','-alpha','off','(','-size','1014x1352','xc:black','-fill','white','-draw','polygon 116,1010 706,1066 706,1307 116,1215','-blur','0x6',')','-compose','Lighten','-composite','-alpha','off',')','-compose','CopyOpacity','-composite',str(A/'innen-neu.png')]])
for s in A.glob('strasse-*.png'):P.append([str(s),str(A/'innen-neu.png'),'-geometry','+1295+89','-composite','-alpha','off','-quality','86',str(Z/f'{s.stem[8:]}.webp')])
lauf(P)
