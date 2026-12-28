"""Macht aus dem verschneiten Baum der Blogstraße einen kahlen ohne Schnee.

Aufruf im Projektordner, nach bausatz.py: python3 themes/haus/tools/baum-kahl.py   Braucht numpy und Pillow.
"""
import pathlib

import numpy as np
from PIL import Image, ImageFilter

O = pathlib.Path("themes/haus/assets/street")
bild = Image.open(O / "baum-winter.webp").convert("RGBA")
a = np.asarray(bild).astype(np.float32)
farbe, deck = a[..., :3], a[..., 3]
hell = farbe.mean(2)
# Schnee ist hell und farblos und wird zu Rinde. Zweige, die nur aus Schnee bestehen, werden dünner.
schnee = np.clip((hell - 78) / 45, 0, 1)
rinde = np.array([78, 68, 58]) * (0.62 + 0.5 * np.clip((hell - 70) / 185, 0, 1))[..., None]
farbe = farbe * (1 - schnee[..., None]) + rinde * schnee[..., None]
# Schnee am Stamm war beim Freistellen durchsichtig geworden
zu = np.asarray(bild.getchannel("A").filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.MinFilter(5))).astype(np.float32)
y, x = np.mgrid[0 : a.shape[0], 0 : a.shape[1]]
stamm = (abs(x - 108) < np.where(y > 225, 13, 7)) & (y > 90)
farbe[(deck < 90) & stamm] = [62, 55, 48]
deck = np.where(stamm, np.maximum(deck, zu), deck * (1 - 0.12 * schnee))
neu = Image.fromarray(np.uint8(np.clip(np.dstack([farbe, deck]), 0, 255)), "RGBA")
# Der Erdteller kommt vom Sommerbaum, das Gras wird winterlich matt
teller = np.asarray(Image.open(O / "baum-sommer.webp").convert("RGBA")).astype(np.float32)[326:].copy()
grau = teller[..., :3].mean(2, keepdims=True)
teller[..., :3] = (teller[..., :3] * 0.45 + grau * 0.55) * [0.98, 0.93, 0.82]
teller[:, 153:, 3] = 0
unten = Image.new("RGBA", neu.size)
unten.paste(Image.fromarray(np.uint8(np.clip(teller, 0, 255)), "RGBA"), (5, 326))
ohne = np.asarray(neu).copy()
ohne[332:, :, 3] = np.where(abs(x[332:] - 108) < 11, ohne[332:, :, 3] * (y[332:] < 337), 0)
Image.alpha_composite(unten, Image.fromarray(ohne, "RGBA")).save(O / "baum-kahl.webp", quality=84)
