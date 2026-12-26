"""Schneidet die Modellhäuser in Bauteile für die Straße unter /blog/, dazu Bahn, Gleis und Gehweg.

Aufruf im Projektordner: python3 themes/haus/tools/bausatz.py <Ordner mit den Vorlagen>
Vorlagen (1344 × 756): h1, h2 (je vier Wohnhäuser) als -tag, -nacht und -schnee,
dazu beiwerk (Bäume, Laterne, Litfaßsäule). In voller Größe: tram (2720 × 1530) gleis (3061 × 1312) und kaufhaus (5440 × 3060).
Neues Haus: Spalte in HAEUSER ergänzen, danach in main.css die Zahl hinter --houses anpassen.
"""
import pathlib
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor

Q = pathlib.Path(sys.argv[1])
ZIEL = pathlib.Path("themes/haus/assets/street")
ZIEL.mkdir(exist_ok=True)
T = pathlib.Path(tempfile.mkdtemp())
# Vorlage, linke und rechte Kante, Schnitthöhen: Dach, oberes, mittleres, unteres Geschoss, Erdgeschoss
H1, H2 = (82, 204, 292, 409, 503, 679), (74, 205, 299, 405, 503, 684)
HAEUSER = [("h1", 99, 356, H1), ("h1", 395, 652, H1), ("h1", 692, 949, H1), ("h1", 988, 1245, H1),
           ("h2", 73, 343, H2), ("h2", 382, 653, H2), ("h2", 691, 962, H2), ("h2", 1001, 1271, H2)]
TEILE = (126, 90, 110, 95, 176)  # Höhen im Bogen bei 260 Punkten Hausbreite


def magick(*args):
    subprocess.run(["magick", *map(str, args)], check=True)


def freistellen(n):
    """Umriss aus der Tagfassung, er gilt für alle Fassungen. Nachtschnee entsteht aus Nacht und Schnee."""
    tag, nacht, schnee = (Q / f"{n}-{v}.png" for v in ("tag", "nacht", "schnee"))
    maske = T / f"{n}-maske.png"
    magick(tag, "-bordercolor", "#eeeeee", "-border", 1, "-fuzz", "7%", "-fill", "#ff00ff", "-draw", "color 0,0 floodfill", "-shave", "1x1",
           "-fuzz", "1%", "-fill", "white", "+opaque", "#ff00ff", "-fill", "black", "-opaque", "#ff00ff", "-colorspace", "gray",
           "-morphology", "Open", "Disk:1.5", "-morphology", "Erode", "Diamond:1", "-blur", "0x0.6", maske)
    mehr = T / f"{n}-mehr.png"
    magick(schnee, tag, "-compose", "MinusSrc", "-composite", "-colorspace", "gray", "-level", "9%,42%", "-blur", "0x0.7", mehr)
    magick(nacht, "(", schnee, "-channel", "R", "-evaluate", "multiply", 0.42, "-channel", "G", "-evaluate", "multiply", 0.45, "-channel", "B", "-evaluate", "multiply", 0.50, "+channel", ")", mehr, "-composite", T / f"{n}-schneenacht.png")
    for name, bild in (("tag", tag), ("nacht", nacht), ("schnee", schnee), ("schneenacht", T / f"{n}-schneenacht.png")):
        magick(bild, maske, "-alpha", "off", "-compose", "CopyOpacity", "-composite", T / f"{n}-{name}-frei.png")


def bogen(v):
    spalten = []
    for i, (n, l, r, h) in enumerate(HAEUSER):
        teile = []
        for k, hoch in enumerate(TEILE):
            t = T / f"{v}-{i}-{k}.png"
            magick(T / f"{n}-{v}-frei.png", "-crop", f"{r - l}x{h[k + 1] - h[k]}+{l}+{h[k]}", "+repage", "-resize", f"260x{hoch}!", t)
            teile.append(t)
        s = T / f"{v}-{i}.png"
        magick(*teile, "-background", "none", "-append", "-bordercolor", "none", "-border", "4x0", s)
        spalten.append(s)
    magick(*spalten, "+append", "-quality", 82, ZIEL / f"haeuser-{v}.webp")


def weich(quelle, schnitt, ziel, *mehr):
    """Freistellen über den Abstand zum hellen Grund, damit Zweige und Fenster durchsichtig werden."""
    magick(quelle, "-crop", schnitt, "+repage", "(", "+clone", "-fill", "#ecedee", "-colorize", 100, ")", "-compose", "Difference", "-composite",
           "-separate", "-evaluate-sequence", "max", "-level", "5%,22%", T / "a.png")
    magick(quelle, "-crop", schnitt, "+repage", T / "a.png", "-alpha", "off", "-compose", "CopyOpacity", "-composite",
           "-channel", "RGB", "-fx", "u.a>0.02 ? max(0,min(1,(u-(1-u.a)*0.929)/u.a)) : 0", "+channel", *mehr, "-quality", 84, ziel)


def lage(y, hoch, neigung):
    """Eine Lage des Pflasters: schiefe Fugen gerade richten, danach ohne Spiegelung nahtlos schließen."""
    e, breit, lappen = round(neigung * hoch), 2900, 180
    roh = subprocess.run(["magick", str(Q / "gleis.png"), "-crop", f"3061x{hoch}+0+{y}", "+repage", "-virtual-pixel", "edge", "-filter", "Lanczos", "-distort", "Perspective",
                          f"{e},0 0,0  {3061 - e},-4 3061,0  0,{hoch} 0,{hoch}  3061,{hoch - 4} 3061,{hoch}", "-resize", f"{breit}x{hoch}!", "-depth", "8", "rgb:-"],
                         capture_output=True, check=True).stdout
    zeilen = [roh[i * breit * 3:(i + 1) * breit * 3] for i in range(hoch)]
    n = breit - lappen
    # Das rechte Ende trifft auf den Anfang, geschnitten wird entlang der kleinsten Unterschiede
    kosten = [[sum(abs(z[(n + x) * 3 + c] - z[x * 3 + c]) for c in range(3)) for x in range(lappen)] for z in zeilen]
    for i in range(1, hoch):
        for x in range(lappen):
            kosten[i][x] += min(kosten[i - 1][max(0, x - 1):x + 2])
    x = min(range(10, lappen - 10), key=lambda k: kosten[-1][k])
    fertig = [b""] * hoch
    for i in range(hoch - 1, -1, -1):
        z, neu = zeilen[i], bytearray(zeilen[i][:n * 3])
        for k in range(lappen):
            t = min(1, max(0, (k - x + 2) / 4))
            for c in range(3):
                neu[k * 3 + c] = round(z[(n + k) * 3 + c] * (1 - t) + z[k * 3 + c] * t)
        fertig[i] = bytes(neu)
        if i:
            x = min(range(max(0, x - 1), min(lappen, x + 2)), key=lambda k: kosten[i - 1][k])
    return b"".join(fertig)


def streifen(lagen, hoch, ziel):
    daten = b"".join(lage(*x) for x in lagen)
    subprocess.run(["magick", "-size", f"2720x{sum(x[1] for x in lagen)}", "-depth", "8", "rgb:-", "-resize", f"x{hoch}", "-quality", "72", str(ZIEL / ziel)], input=daten, check=True)


with ThreadPoolExecutor(4) as p:
    list(p.map(freistellen, ("h1", "h2")))
    list(p.map(bogen, ("tag", "nacht", "schnee", "schneenacht")))
STUECKE = {"baum-sommer": "200x352+54+224", "baum-fruehling": "200x352+290+224", "baum-herbst": "200x352+528+224",
           "baum-winter": "216x352+758+224", "laterne": "60x352+1014+224", "saeule": "116x352+1149+224"}
for name, schnitt in STUECKE.items():
    weich(Q / "beiwerk.png", schnitt, ZIEL / f"{name}.webp")
# Bahn: Wagen und Rad getrennt, damit sich die Räder drehen. Unter dem Wagen bleiben nur die Bremsen stehen, Räder und Schatten fallen weg.
# Erst verkleinern, sonst braucht das Freistellen Minuten.
magick(Q / "tram.png", "-crop", "2556x981+82+238", "+repage", "-resize", "1278x", T / "klein.png")
weich(T / "klein.png", "1278x491+0+0", T / "wagen.png")
magick("-size", "2556x982", "xc:white", "-fill", "black", "-draw", "rectangle 0,872 700,981", "-draw", "rectangle 1056,872 1492,981", "-draw", "rectangle 1848,872 2556,981",
       "-draw", "rectangle 0,912 2556,981",
       "-draw", "circle 882,862 882,982", "-draw", "circle 1674,862 1674,982", "-fill", "white", "-draw", "rectangle 740,700 1820,790", "-resize", "1278x491!", T / "wagenmaske.png")
magick(T / "wagen.png", "(", "+clone", "-alpha", "extract", T / "wagenmaske.png", "-compose", "Multiply", "-composite", ")", "-alpha", "off", "-compose", "CopyOpacity",
       "-composite", "-resize", "960x", "-quality", 86, ZIEL / "tram.webp")
# Die obere Radhälfte steckt hinter dem Wagen, sie entsteht aus der gedrehten unteren
magick(Q / "tram.png", "-crop", "238x119+845+1100", "+repage", "(", "+clone", "-rotate", 180, ")", "+swap", "-append", "-fuzz", "34%", "-fill", "#24211e", "-opaque", "#e6e6e6", "(", "-size", "238x238", "xc:black", "-fill", "white",
       "-draw", "circle 118.5,118.5 118.5,1.5", ")", "-alpha", "off", "-compose", "CopyOpacity", "-composite", "-resize", "120x", "-quality", 88, ZIEL / "rad.webp")
# Straße: Platten, Mosaik, Bordstein, dann zwei Schienen und Pflaster enger zusammengerückt. Je Lage oben, Höhe, Neigung der Fugen am Rand.
BORD = [(0, 66, .82), (66, 58, .5), (124, 38, 0)]
streifen([*BORD, (162, 52, .6), (392, 109, .6), (842, 143, .6), (985, 86, .6)], 216, "pflaster.webp")
streifen([*BORD, (162, 138, .6)], 240, "gehweg.webp")
# Kaufhaus unter /links/: auf das Gebäude beschnitten, die Lage der Räume steht in main.css
breite = int(subprocess.run(["magick", "identify", "-format", "%w", Q / "kaufhaus.png"], capture_output=True, text=True, check=True).stdout)
b, h, l, o = (round(n * breite / 1344) for n in (1204, 686, 70, 34))
magick(Q / "kaufhaus.png", "-crop", f"{b}x{h}+{l}+{o}", "+repage", "-resize", "3200x>", "-quality", 84, ZIEL / "kaufhaus.webp")

# Favicon: Dach und Laden mit der orangen Markise bei Nacht, ohne Stockwerke dazwischen
STATIC = ZIEL.parents[3] / "static"
haus = ["(", str(ZIEL / "haeuser-nacht.webp"), "-crop", "268x597+804+0", "+repage", "(", "-clone", "0", "-crop", "268x126+0+0", "+repage", ")",
        "(", "-clone", "0", "-crop", "268x176+0+421", "+repage", ")", "-delete", "0", "-background", "none", "-append", "-trim", "+repage", "-modulate", "125,125", ")"]
gross = lambda n: ["(", "-clone", "0", "-filter", "Lanczos", "-resize", f"{n}x{n}", "-gravity", "south", "-background", "none", "-extent", f"{n}x{n}", "-unsharp", "0x0.6+0.8", ")"]
subprocess.run(["magick", *haus, *gross(16), *gross(32), *gross(48), "-delete", "0", str(STATIC / "favicon.ico")], check=True)
subprocess.run(["magick", *haus, "-resize", "192x192", "-gravity", "center", "-background", "none", "-extent", "192x192", str(STATIC / "images/favicon.png")], check=True)
subprocess.run(["magick", *haus, "-resize", "136x136", "-gravity", "center", "-background", "#ecedee", "-extent", "180x180", "-alpha", "remove", str(STATIC / "images/apple-touch-icon.png")], check=True)
