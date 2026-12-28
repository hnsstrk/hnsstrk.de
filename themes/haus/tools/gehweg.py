"""Rechnet den Gehweg vor dem Kaufhaus unter /links/ in dieselbe Perspektive wie das Haus.

Aufruf im Projektordner: python3 themes/haus/tools/gehweg.py <Ordner mit den Vorlagen>
Vorlage wie bei bausatz.py: gleis.png (3061 × 1312). Braucht numpy und Pillow.
Alle Maße in Metern: Das Haus ist 27,7 m breit, eine Figur 1,75 m groß. Der Fluchtpunkt liegt in der Hausmitte,
abgelesen an den Fußleisten im Erdgeschoss. Die Maße des fertigen Bildes stehen in main.css bei .store.
"""
import pathlib
import sys

import numpy as np
from PIL import Image

HAUS, AUGE, ABSTAND = 27.7, 9.4, 36.0  # Breite, Augenhöhe über dem Gehweg, Abstand zur Hausfront
PUNKTE = 2200 / HAUS  # Bildpunkte je Meter an der Hausfront
BREIT = 2.6  # Bildbreite in Hausbreiten, reicht auch neben dem Haus auf breiten Schirmen
HINTEN, PLATTEN, MOSAIK, BORD, STUFE, STRASSE = -1.1, 2.2, 1.0, 0.32, 0.14, 5.2

quelle = Image.open(pathlib.Path(sys.argv[1]) / "gleis.png").convert("RGB")


def gerade(y, hoch, neigung):
    """Ein Streifen der Vorlage mit senkrechten Fugen. Oben laufen sie zur Mitte, je weiter außen, desto schräger."""
    a = np.asarray(quelle.crop((0, y, 3061, y + hoch))).astype(np.float32)
    zeile, spalte = np.mgrid[0:hoch, 0:3061].astype(np.float32)
    rand = (1 - zeile / hoch) * neigung * hoch
    x = np.clip(rand + spalte * (3061 - 2 * rand) / 3061, 0, 3060)
    i, r = np.minimum(x.astype(int), 3059), zeile.astype(int)
    f = (x - i)[..., None]
    return a[r, i] * (1 - f) + a[r, i + 1] * f


def lage(y, hoch):
    """Streifen gerade richten und nahtlos schließen: geschnitten wird entlang der kleinsten Unterschiede, meist in den Fugen."""
    def schaerfe(neigung):  # senkrechte Fugen heben sich im Mittel jeder Spalte am stärksten ab
        m = gerade(y, hoch, neigung).mean(2).mean(0)
        return np.diff(m[60:900]).std() + np.diff(m[2160:3000]).std()

    a = gerade(y, hoch, max(np.arange(0, 1.3, 0.02), key=schaerfe))[:, 40:-40]
    beste = None
    for lappen in range(120, 480, 3):  # die Überlappung wählen, bei der die Steine am besten aufeinander passen
        d = np.abs(a[:, -lappen:] - a[:, :lappen]).sum(2)
        kosten = d.copy()
        for r in range(1, hoch):
            k = np.pad(kosten[r - 1], 1, constant_values=1e9)
            kosten[r] += np.minimum(np.minimum(k[:-2], k[1:-1]), k[2:])
        if beste is None or kosten[-1].min() < beste[0]:
            beste = (kosten[-1].min(), lappen, kosten)
    _, lappen, kosten = beste
    n = a.shape[1] - lappen
    aus = a[:, :n].copy()
    s = int(kosten[-1].argmin())
    for r in range(hoch - 1, -1, -1):
        aus[r, :s] = a[r, n : n + s]
        if r:
            l = max(0, s - 1)
            s = l + int(kosten[r - 1][l : s + 2].argmin())
    return aus


def probe(tafel, u, v):
    """Farbe an der Stelle u (Punkte, wiederholt sich) und v (0 bis 1 von hinten nach vorn)."""
    h, b = tafel.shape[:2]
    return tafel[np.clip((v * h).astype(int), 0, h - 1), np.mod(u, b).astype(int)]


platten, mosaik, bord, pflaster = lage(2, 62), lage(68, 54), lage(124, 36), lage(496, 340)
FEIN = 6  # Teilschritte je Bildzeile
kante = PLATTEN + MOSAIK + BORD


def tiefe(y, auge):
    """Entfernung vor der Hausfront für eine Höhe y (Meter unter der Hausfront, im Bild gemessen)."""
    return ABSTAND * (1 - auge / (auge + y))


def hoehe(t, auge):
    return auge * ABSTAND / (ABSTAND - t) - auge


oben = hoehe(HINTEN, AUGE)
stufe_oben = hoehe(kante, AUGE)
stufe_unten = hoehe(kante, AUGE + STUFE) + STUFE
unten = hoehe(kante + STRASSE, AUGE + STUFE) + STUFE
zeilen, spalten = round((unten - oben) * PUNKTE), round(BREIT * HAUS * PUNKTE)
x = (np.arange(spalten * 2) / 2 - spalten / 2) / PUNKTE
bild = np.zeros((zeilen, spalten, 3), np.float32)
for n in range(zeilen):
    for k in range(FEIN):
        y = oben + (n + (k + 0.5) / FEIN) / PUNKTE
        if stufe_oben <= y < stufe_unten:  # Vorderseite des Bordsteins
            t, v = kante, 0.55 + 0.45 * (y - stufe_oben) / (stufe_unten - stufe_oben)
            weit = x * (ABSTAND - t) / ABSTAND
            farbe = probe(bord, weit * 105, np.full(weit.shape, v)) * 0.86
        else:
            auge = AUGE if y < stufe_oben else AUGE + STUFE
            t = tiefe(y - (0 if y < stufe_oben else STUFE), auge)
            weit = x * (ABSTAND - t) / ABSTAND
            voll = np.full(weit.shape, 0.0)
            if t < PLATTEN:  # zwei Reihen Platten und dahinter noch eine, je um eine halbe Platte versetzt
                reihe = np.floor(t / 1.1)
                farbe = probe(platten, weit * 118 + reihe * 700 + 61 * (reihe % 2), voll + (t / 1.1 - reihe))
            elif t < PLATTEN + MOSAIK:
                farbe = probe(mosaik, weit * 150, voll + (t - PLATTEN) / MOSAIK)
            elif t < kante:
                farbe = probe(bord, weit * 105, voll + 0.5 * (t - PLATTEN - MOSAIK) / BORD) * 1.06
            else:
                s = (t - kante) / 2.6
                farbe = probe(pflaster, weit * 128 + np.floor(s) * 977, voll + s % 1)
                farbe = farbe * (0.72 + 0.28 * min(1, (t - kante) / 0.35))  # Schatten an der Bordsteinkante
        bild[n] += (farbe[0::2] + farbe[1::2]) / 2 / FEIN
Image.fromarray(np.uint8(np.clip(bild * 1.02, 0, 255))).save("themes/haus/assets/street/gehweg.webp", quality=50, method=6)
print(f"{spalten} × {zeilen}, Hausfront bei {-oben * PUNKTE / zeilen:.4f} der Höhe, unter dem Haus {unten / HAUS:.4f} Hausbreiten, Höhe {(unten - oben) / HAUS:.4f}")
