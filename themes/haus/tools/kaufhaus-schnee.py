"""Löst den Schnee vom Kaufhaus unter /links/ als durchsichtige Schicht heraus.

Aufruf im Projektordner: python3 themes/haus/tools/kaufhaus-schnee.py <Ordner mit den Vorlagen>
Vorlagen (Ordner wie bei bausatz.py): kaufhaus.png und kaufhaus-schnee.png, dasselbe Bild mit Schnee. Braucht numpy und Pillow.
"""
import pathlib
import sys

import numpy as np
from PIL import Image, ImageFilter

Q = pathlib.Path(sys.argv[1])
alt = Image.open(Q / "kaufhaus.png").convert("RGBA").resize((1344, 756), Image.LANCZOS)
schwarz = Image.new("RGBA", alt.size, "black")
alt = np.asarray(Image.alpha_composite(schwarz, alt).convert("RGB")).astype(np.float32)
neu = np.asarray(Image.open(Q / "kaufhaus-schnee.png").convert("RGB")).astype(np.float32)
hell, mehr = neu.mean(2), neu.mean(2) - alt.mean(2)
y, x = np.mgrid[0:756, 0:1344]
aussen = (y < 180) & (x > 68) & (x < 1277) | (y > 682) & (y < 700)
farblos = neu.max(2) - neu.min(2) < 40
maske = np.clip((mehr - 22) / 50, 0, 1) * np.clip((hell - 85) / 50, 0, 1) * aussen * farblos
# Säume an den Hauskanten und einzelne Streifen sind kein Schnee: Was dünner ist als vier Punkte, fällt weg. Danach weiche Ränder.
m = Image.fromarray(np.uint8(maske * 255)).resize((2688, 1512), Image.LANCZOS)
m = m.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(7))
m = np.asarray(m.filter(ImageFilter.GaussianBlur(2.2))).astype(np.float32)
m = Image.fromarray(np.uint8(np.clip((m - 70) * 1.9, 0, 255)))
# Unter dem Rand liegt sonst das Schwarz des Hintergrunds
farbe = np.maximum(neu, 170)
bild = Image.fromarray(np.uint8(farbe), "RGB").resize(m.size, Image.LANCZOS)
bild.putalpha(m)
bild.crop((140, 68, 2548, 1440)).resize((2000, 1140), Image.LANCZOS).save("themes/haus/assets/street/kaufhaus-schnee.webp", quality=80)
