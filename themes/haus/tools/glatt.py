"""Glättet Sprünge in den Filmschleifen und schreibt sie fertig nach themes/haus/assets/house/.
Aufruf im Projektordner: QUELLE=<Ordner mit f-<name>.mp4> glatt.py [name …]   Braucht numpy, ffmpeg und einen Mac mit Apple-Chip.
Ersetzt schleife.sh für die Filme in REZEPT. Danach masken.sh, bei Zimmern des Hauses auch die Straßenfilme."""
import os,sys,subprocess,pathlib,tempfile
import numpy as np
W,H=1280,720;G=W*H*3//2;HIER=pathlib.Path(__file__).resolve().parent
QUELLE=pathlib.Path(os.environ['QUELLE']);ZIEL=pathlib.Path(os.environ.get('ZIEL','themes/haus/assets/house'))
v=lambda a,b:list(range(a,b+1)) if a<=b else list(range(a,b-1,-1))
# folge: Bilder des Rohfilms in Spielreihenfolge, None = Zwischenbild. Fehlt sie, läuft der Film ganz durch.
# licht: Hier wechselt nach dem Bild nur Licht, es wird über acht Bilder verteilt. Mit Kasten (x0, y0, x1, y1) nur dort.
# eben: Von Bild a bis Bild b läuft die Bewegung gleichmäßig schnell. Gegen einen Ruck mitten im Schwung.
# ohne: Kästen um die Figur. Dort bleibt das Bild, wie es ist, sonst erschiene ein Arm doppelt.
# ruhe: Kästen, die immer das erste Bild des Rohfilms zeigen, wenn dort etwas auftaucht oder verschwindet.
# schritt: Ab dieser Stärke wird eine ruckartige Bewegung mit einem Zwischenbild halbiert.
REZEPT={
 'halle':dict(licht=[25,38,40,41,60,62,70,89,90],schritt=99),
 'schaltraum':dict(licht=[48,76,78],ohne=[(688,376,1280,421),(770,376,1280,500),(830,270,1280,720)]),
 'schaltraum-ich':dict(licht=[45,80],ohne=[(718,382,1280,450),(850,270,1280,720)]),
 'schreibstube':dict(),
 'druckerei':dict(schritt=36),
 'werkstatt':dict(licht=[(30,(1085,360,1215,475)),(32,(1085,360,1215,475)),(80,(1085,360,1215,475))]),
 'laden-buchladen':dict(),'laden-werkstatt':dict(eben=[(75,82)]),'laden-galerie':dict(schritt=99),'laden-cafe':dict(folge=v(72,104)+v(0,24)+v(23,0)+v(104,73),ruhe=[(960,0,1280,720),(915,0,1280,385),(780,0,1280,290)]),
 # laden-cafe: Von 25 bis 71 verschwindet kurz die Tasse, ab 105 schimmert etwas unter dem Tablett. Der Dampf kommt aus dem Nichts, deshalb ruht die Maschine
 'wintergarten':dict(ruhe=[(600,256,835,410)]),                         # Unter der Laterne erschien ein zweites Stück Laterne
 'laden-spiele':dict(folge=v(0,96)+[None]+v(117,142)),               # 98 bis 115: heller Fleck erscheint hinter dem Drachen
 'laden-post':dict(folge=v(84,121)+v(6,20)+v(19,6)+v(7,16)+[None]),   # 48 bis 80: Brief erscheint aus dem Nichts. Rückwärts gespielt senkt sich der Stempel
}
def kacheln(d):return d.reshape(H//40,40,W//40,40).mean((1,3))
def schritt(a,b):return kacheln(np.abs(a[0].astype(np.float32)-b[0])).max()
def weich(m,n=6): # Kastenmittel, dreimal: fast ein Weichzeichner
    for _ in range(3):
        for x in(0,1):
            c=np.cumsum(np.pad(m,[(n+1,n) if k==x else (0,0) for k in(0,1)],mode='edge'),axis=x)
            m=(c[2*n+1:]-c[:-2*n-1] if x==0 else c[:,2*n+1:]-c[:,:-2*n-1])/(2*n+1)
    return m
def lesen(p):
    b=subprocess.run(['ffmpeg','-v','error','-i',p,'-vf','fps=24','-pix_fmt','nv12','-f','rawvideo','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(b,np.uint8).reshape(-1,G);return [[q[:W*H].reshape(H,W).astype(np.float32),q[W*H:].reshape(H//2,W//2,2).astype(np.float32)] for q in a]
def roh(q):return b''.join(np.clip(np.rint(e),0,255).astype(np.uint8).tobytes() for e in q)
def zwischen(paare,A):
    (A/'p').write_bytes(b''.join(roh(q) for p in paare for q in p[:2]))
    subprocess.run([A/'zwischenbild',str(W),str(H),A/'p',A/'z',*[f'{2*i}:{2*i+1}:{(*p,.5)[2]:.3f}' for i,p in enumerate(paare)]],check=True)
    a=np.fromfile(A/'z',np.uint8).reshape(-1,G);return [[q[:W*H].reshape(H,W).astype(np.float32),q[W*H:].reshape(H//2,W//2,2).astype(np.float32)] for q in a]
def licht(F,stellen,ohne):
    n=len(F);D=[];frei=np.ones((H,W),np.float32)
    for x,y,b,h in ohne:frei[y:h,x:b]=0
    frei=weich(frei,2)
    for s in stellen:
        i,k=s if isinstance(s,tuple) else (s,None);a,b=F[i],F[i+1];y=b[0]-a[0];c=b[1]-a[1]
        m=np.abs(y)+np.abs(c).sum(2).repeat(2,0).repeat(2,1);m=np.clip((weich(m,4)-5)/8,0,1)*frei
        if k:e=np.zeros((H,W),np.float32);e[k[1]:k[3],k[0]:k[2]]=1;m=m*weich(e,4)
        D.append((i,y*m,c*m.reshape(H//2,2,W//2,2).mean((1,3))[...,None]))
    for i,y,c in D: # Anteil des neuen Lichts steigt von Bild i-3 bis i+4
        for j in range(i-3,i+5):
            t=(j-i+4)/9;t=t*t*(3-2*t);t-=j>i
            if 0<=j<n:F[j][0]=F[j][0]+t*y;F[j][1]=F[j][1]+t*c
def bauen(name,A):
    r=REZEPT[name];F=lesen(QUELLE/f'f-{name}.mp4');n=len(F);folge=r.get('folge') or v(0,n-2)
    if 'folge' not in r or folge[-1]==n-2 and folge[0]==0: # Rohfilm endet im Startbild: Den kleinen Rest nur als Unterschied einrechnen, nie zwei Haltungen mischen
        y,c=F[0][0]-F[-1][0],F[0][1]-F[-1][1]
        for j in range(12):t=(j+1)/13;F[n-13+j][0]=F[n-13+j][0]+t*y;F[n-13+j][1]=F[n-13+j][1]+t*c
    for x,y,b,h in r.get('ruhe',[]):
        e=np.zeros((H,W),np.float32);e[y:h,x:b]=1;e=weich(e,3);q=e.reshape(H//2,2,W//2,2).mean((1,3))[...,None];f0=[F[0][0].copy(),F[0][1].copy()]
        for z in F:z[0]=z[0]*(1-e)+f0[0]*e;z[1]=z[1]*(1-q)+f0[1]*q
    licht(F,r.get('licht',[]),r.get('ohne',[]));S=[None if i is None else F[i] for i in folge];m=len(S)
    L=[i for i,q in enumerate(S) if q is None]
    for i,q in zip(L,zwischen([(S[i-1],S[(i+1)%m]) for i in L],A) if L else []):S[i]=q
    k=[schritt(S[i],S[(i+1)%m]) for i in range(m)];K=max(k);fest=set()
    for a,b in r.get('eben',[]):
        w=np.array([0,*np.cumsum([max(0,q-4) for q in k[a:b]])]);P=[]
        for j in range(1,b-a):
            s=w[-1]*j/(b-a);e=min(int(np.searchsorted(w,s,'right'))-1,b-a-1);P.append((S[a+e],S[a+e+1],float((s-w[e])/(w[e+1]-w[e]))))
        S[a+1:b]=zwischen(P,A);fest|=set(range(a,b+1))
    k=[schritt(S[i],S[(i+1)%m]) for i in range(m)];g=r.get('schritt',20);T=[]
    for i in sorted(range(m),key=lambda i:-k[i]): # Bild i steht vor dem Ruck. Lohnt nur, wenn der Schritt davor klein ist
        if k[i]>=g and k[i-1]<.6*k[i] and folge[i] is not None and i not in fest and not {(i-1)%m,(i+1)%m}&set(T):T.append(i)
    T.sort()
    for i,q in zip(T,zwischen([(S[i-1],S[(i+1)%m]) for i in T],A) if T else []):S[i]=q
    subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','nv12','-s',f'{W}x{H}','-r','24','-i','-','-pix_fmt','yuv420p','-c:v','libx264','-crf',str(r.get('crf',25)),'-preset','slow','-movflags','+faststart',ZIEL/f'{name}.mp4'],input=b''.join(map(roh,S)),check=True)
    print(name,'Bilder',m,'Zwischenbilder',len(T)+len(L),T,'größter Schritt',round(K),'→',round(max(schritt(S[i],S[(i+1)%m]) for i in range(m))),(ZIEL/f'{name}.mp4').stat().st_size,flush=True)
if __name__=='__main__':
    with tempfile.TemporaryDirectory() as t:
        A=pathlib.Path(t);subprocess.run(['clang','-O2','-fobjc-arc',*sum((['-framework',f] for f in('Foundation','VideoToolbox','CoreVideo','CoreMedia')),[]),HIER/'zwischenbild.m','-o',A/'zwischenbild'],check=True)
        for name in sys.argv[1:] or REZEPT:bauen(name,A)
