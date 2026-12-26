"""Schneidet die Modellhäuser in Bauteile für die Straßen unter /blog/ und /links/.

Aufruf im Projektordner: python3 themes/haus/tools/bausatz.py <Ordner mit den Vorlagen>
Vorlagen (1344 × 756): h1, h2 (je vier Wohnhäuser) und l1, l2 (je drei Läden) als -tag, -nacht und -schnee,
dazu beiwerk (Bäume, Laterne, Litfaßsäule) und tram-pflaster.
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
LAEDEN = [("l1", 103, 440, 88, 667), ("l1", 503, 841, 88, 667), ("l1", 903, 1240, 88, 667),
          ("l2", 75, 423, 87, 684), ("l2", 499, 845, 87, 678), ("l2", 921, 1269, 87, 678)]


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
    spalten = []
    for i, (n, l, r, o, u) in enumerate(LAEDEN):
        s = T / f"laden-{v}-{i}.png"
        magick(T / f"{n}-{v}-frei.png", "-crop", f"{r - l}x{u - o}+{l}+{o}", "+repage", "-resize", "340x580!", "-bordercolor", "none", "-border", "4x0", s)
        spalten.append(s)
    magick(*spalten, "+append", "-quality", 84, ZIEL / f"laeden-{v}.webp")


def weich(quelle, schnitt, ziel, *mehr):
    """Freistellen über den Abstand zum hellen Grund, damit Zweige und Fenster durchsichtig werden."""
    magick(quelle, "-crop", schnitt, "+repage", "(", "+clone", "-fill", "#ecedee", "-colorize", 100, ")", "-compose", "Difference", "-composite",
           "-separate", "-evaluate-sequence", "max", "-level", "5%,22%", T / "a.png")
    magick(quelle, "-crop", schnitt, "+repage", T / "a.png", "-alpha", "off", "-compose", "CopyOpacity", "-composite",
           "-channel", "RGB", "-fx", "u.a>0.02 ? max(0,min(1,(u-(1-u.a)*0.929)/u.a)) : 0", "+channel", *mehr, "-quality", 84, ziel)


with ThreadPoolExecutor(4) as p:
    list(p.map(freistellen, ("h1", "h2", "l1", "l2")))
    list(p.map(bogen, ("tag", "nacht", "schnee", "schneenacht")))
STUECKE = {"baum-sommer": "200x352+54+224", "baum-fruehling": "200x352+290+224", "baum-herbst": "200x352+528+224",
           "baum-winter": "216x352+758+224", "laterne": "60x352+1014+224", "saeule": "116x352+1149+224"}
for name, schnitt in STUECKE.items():
    weich(Q / "beiwerk.png", schnitt, ZIEL / f"{name}.webp")
weich(Q / "tram-pflaster.png", "824x300+260+80", ZIEL / "tram.webp")
magick(Q / "tram-pflaster.png", "-crop", "1344x188+0+567", "+repage", "(", "+clone", "-flop", ")", "+append", "-resize", "1792x", "-quality", 72, ZIEL / "pflaster.webp")
