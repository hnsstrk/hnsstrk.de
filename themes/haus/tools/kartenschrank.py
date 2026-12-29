"""Hängt echte Karten an die Wand über dem Kartenschrank (Kopf von /battlemaps/).
Aufruf im Repository: QUELLE=<Ordner mit neu-wand.jpg> python3 themes/haus/tools/kartenschrank.py
Das Zimmer kommt ohne Karten aus der Bild-KI. Eine Karte tauschen: den Pfad in BLAETTER ändern.
"""
import os
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

AUSSCHNITT, BREITE, HOEHE = (316, 44, 1340, 620), 2720, 1530
# Ecken der leeren Blätter in neu-wand.jpg (links oben, dann im Uhrzeigersinn), Karte
BLAETTER = [
    ([(762, 197.5), (952, 196), (953.5, 379), (761.5, 380)], "battlemap-town-house/stadthaus.webp"),
    ([(981.5, 204), (1090, 201), (1093, 283), (985, 287.5)], "battlemap-bathhouse/badestube.webp"),
    ([(976, 302.5), (1055, 303), (1051, 403.5), (970.5, 400)], "battlemap-town-house/garten.webp"),
]
F = BREITE / (AUSSCHNITT[2] - AUSSCHNITT[0])


def blatt(datei, verh):
    """Karte mittig auf das Seitenverhältnis des Blattes schneiden, weißer Rand wie bei einem Ausdruck"""
    a = Image.open(Path("content/blog") / datei).convert("RGB")
    w, h = a.size
    if w / h > verh:
        n = round(h * verh); a = a.crop(((w - n) // 2, 0, (w - n) // 2 + n, h))
    else:
        n = round(w / verh); a = a.crop((0, (h - n) // 2, w, (h - n) // 2 + n))
    a = a.resize((1400, round(1400 / verh)), Image.LANCZOS)
    r = 63
    s = Image.new("RGB", (a.width + 2 * r, a.height + 2 * r), "white"); s.paste(a, (r, r))
    return s


def haengen(bild, ecken, datei):
    q = (np.array(ecken, float) - AUSSCHNITT[:2]) * F
    seite = lambda i, j: np.hypot(*(q[i] - q[j]))
    s = blatt(datei, (seite(0, 1) + seite(3, 2)) / (seite(0, 3) + seite(1, 2)))
    x0, y0 = np.floor(q.min(0)).astype(int) - 2; x1, y1 = np.ceil(q.max(0)).astype(int) + 2
    S = 3; W, H = x1 - x0, y1 - y0; p = (q - (x0, y0)) * S
    A, b = [], []
    for (X, Y), (u, v) in zip(p, [(0, 0), (s.width, 0), s.size, (0, s.height)]):
        A += [[X, Y, 1, 0, 0, 0, -u * X, -u * Y], [0, 0, 0, X, Y, 1, -v * X, -v * Y]]; b += [u, v]
    k = np.linalg.solve(np.array(A), np.array(b))
    karte = s.transform((W * S, H * S), Image.PERSPECTIVE, k, Image.BICUBIC, fillcolor=(255, 255, 255)).resize((W, H), Image.LANCZOS)
    maske = Image.new("L", (W * S, H * S), 0); ImageDraw.Draw(maske).polygon([tuple(e) for e in p], fill=255)
    m = np.asarray(maske.resize((W, H), Image.LANCZOS)).astype(float)[..., None] / 255
    karte = np.asarray(karte.filter(ImageFilter.GaussianBlur(.6))).astype(float) / 255
    grund = np.asarray(bild.crop((x0, y0, x1, y1))).astype(float)
    # Das Papier bleibt sichtbar: Licht und Schatten des Blattes liegen auf der Karte
    neu = grund * (1 - m) + grund * np.clip(karte ** .8 * 1.25, 0, 1) * m
    bild.paste(Image.fromarray(neu.clip(0, 255).astype(np.uint8)), (int(x0), int(y0)))


wand = Image.open(Path(os.environ["QUELLE"]).expanduser() / "neu-wand.jpg").convert("RGB").crop(AUSSCHNITT)
wand = wand.resize((BREITE, HOEHE), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.4, 70, 2))
for ecken, datei in BLAETTER:
    haengen(wand, ecken, datei)
wand.save("themes/haus/assets/house/kartenschrank.webp", quality=86, method=6)
