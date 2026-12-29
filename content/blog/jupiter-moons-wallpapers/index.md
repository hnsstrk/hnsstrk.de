---
title: "Jupiter und seine Monde als Wallpaper in 4K"
date: 2026-12-29T22:00:46+01:00
draft: false
description: "Sieben Hintergrundbilder zum Herunterladen, drei Motive davon in Hell und Dunkel. Die Größen stammen aus Blender, gemalt hat die Bilder eine KI."
tags: ["wallpaper", "bildgenerierung", "blender", "codex", "flux", "nano-banana", "claude-code", "kde-plasma"]
categories: ["Dies und das"]
series: ["Bilder mit KI"]
featured_image: "pearl-dark.webp"
---

Mein Heimnetz heißt Jupiter, und die Rechner darin tragen die Namen seiner Monde. Am Schreibtisch steht Ganymed, das MacBook heißt Europa, und Kallisto ist der kleine Server, der rund um die Uhr läuft. Auf dem Bildschirm war davon nichts zu sehen, dort stand zuletzt ein [Bonsai](/blog/wallpapers/).

Am 29. Dezember habe ich mir deshalb von Claude Code neue Hintergrundbilder machen lassen. Sieben davon gibt es hier zum Herunterladen, alle in 3840 × 2160.

## Murmeln auf dem Eichenbrett

Jupiter liegt als große Murmel auf einem Brett, daneben Io, Europa, Ganymed und Kallisto. Die vier Punkte rechts sind kein Staub. Jupiter ist 27‑mal so dick wie Ganymed, und Ganymed ist der größte Mond im ganzen Sonnensystem. Wäre Jupiter ein Fußball, dann hätte Ganymed gerade einmal acht Millimeter.

![Jupiter als große, gebänderte Steinkugel auf einem hellen Eichenbrett, rechts daneben vier winzige Kugeln in Orange, Weiß, Grau und Schwarz, im Hintergrund eine olivgraue Wand mit Fensterlicht](marbles-light.webp "Murmeln, hell")

![Dasselbe Brett bei Nacht: Jupiter im warmen Lampenlicht vor einer dunkelblauen Wand, daneben die vier winzigen Monde](marbles-dark.webp "Murmeln, dunkel")

## Ganymed ganz vorn

Hier sind die Monde groß, und das Verhältnis stimmt trotzdem. Ganymed liegt dicht vor der Kamera und Jupiter weit dahinter, wie ein Daumen, den man vor einen Kirchturm hält. Dieses Paar ist jetzt mein Sperrbildschirm, die Murmeln liegen auf dem Schreibtisch.

![Ganymed als graue Steinkugel im Vordergrund, daneben Io in Orange, Europa in Weiß und Kallisto in Schwarz, dahinter ragt unscharf der riesige Jupiter mit seinem roten Fleck auf](pearl-light.webp "Ganymed vorn, hell")

![Dieselbe Anordnung bei Nacht, der rote Fleck leuchtet im Lampenlicht](pearl-dark.webp "Ganymed vorn, dunkel")

## Sandgarten

In den ersten Entwürfen dazu stand noch eine Mauer im Hintergrund. Ich wollte „nur Sand haben“, und so ist es geblieben.

![Jupiter als Kugel in geharktem hellem Sand, um ihn und um die vier winzigen Monde laufen Kreise im Sand](sand-garden-light.webp "Sandgarten, hell")

![Der Sandgarten bei Nacht in tiefem Blau, die geharkten Linien glänzen im Mondlicht](sand-garden-dark.webp "Sandgarten, dunkel")

## Aus dem Raumschiff

Das letzte Bild gibt es nur einmal. Bestellt hatte ich „eine ganz wilde Sache“: den Blick auf Jupiter von Bord eines Raumschiffs, mit möglichst vielen Schaltern.

![Gezeichnetes Cockpit im Stil eines Anime mit zwei leeren Sitzen und vielen Schaltern und Bildschirmen, durch das große Fenster sieht man Jupiter und den halb beleuchteten Ganymed](cockpit-anime.webp "Raumschiff im Anime-Stil")

## Herunterladen

| Motiv | Hell | Dunkel |
|---|---|---|
| Murmeln | [WebP, 0,8 MB](marbles-light-4k.webp) | [WebP, 0,8 MB](marbles-dark-4k.webp) |
| Ganymed vorn | [WebP, 0,7 MB](pearl-light-4k.webp) | [WebP, 0,9 MB](pearl-dark-4k.webp) |
| Sandgarten | [WebP, 1,5 MB](sand-garden-light-4k.webp) | [WebP, 1,0 MB](sand-garden-dark-4k.webp) |
| Raumschiff | – | [WebP, 1,4 MB](cockpit-anime-4k.webp) |

Die Bilder stehen unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de), du darfst sie also benutzen, verändern und weitergeben, wenn du die Quelle nennst.

## Ein Motiv, drei Bildmodelle

Für die ersten Entwürfe hat Claude Code dasselbe Motiv an drei Bildmodelle geschickt. Für FLUX 3.1 und Nano Banana 3 gibt es bei mir je einen [Skill](https://code.claude.com/docs/en/skills). Das ist eine Anleitung, in der steht, wie das Modell seine Aufträge haben will, dazu ein Skript, das sie abschickt und die Kosten mitschreibt.

**FLUX** kannte ich schon von den [Titelbildern meiner Rollenspiel-Seite](/blog/cover-house-style-flux3/). Seine Stärke sind Rahmen: Zu jedem Gegenstand gehört eine Angabe, wo er im Bild liegt und wie groß er ist. Vier Zahlen genügen dafür, oben, links, unten und rechts, jeweils auf einer Skala bis 1000.

```json
[
  {"id": "jupiter_1",  "bbox": [310, 130, 790, 400], "desc": "A large polished agate sphere …"},
  {"id": "ganymede_1", "bbox": [664, 618, 794, 691], "desc": "The largest of the small spheres …"}
]
```

![Jupiter als Steinkugel auf einem Holzbrett, rechts vier kleinere Kugeln in Gelb, Weiß, Braun und Schwarz mit gleichmäßigen Abständen](draft-flux.webp "FLUX 3.1 mit festen Rahmen")

FLUX hat die Rahmen genau getroffen. Falsch waren die Rahmen selbst, denn Claude Code hatte Jupiter darin nicht einmal viermal so dick gemacht wie Ganymed.

**Nano Banana** bekam keine Rahmen, sondern eine Vorlage: ein Bild mit fünf Streifen aus echten Karten von Jupiter und den Monden. Daran sollte es sich bei den Oberflächen halten. Mit demselben Modell sind auch [die Zimmer dieser Seite](/blog/website-redesign-with-ai/) entstanden.

![Jupiter mit feinen Wolkenbändern auf einem hellen Holzbrett, daneben vier Kugeln, Ganymed fast halb so groß wie Jupiter](draft-nano-banana.webp "Nano Banana 3 mit Karten als Vorlage")

Das dritte Modell steckt in [Codex](https://openai.com/codex/), dem Gegenstück zu Claude Code von OpenAI. Claude Code ruft es über die Kommandozeile auf und reicht ihm den Auftrag weiter. Das läuft über mein Abo und kostet nichts extra.

![Jupiter als stark gemaserte Achatkugel im Fensterlicht, daneben vier große Kugeln auf einem Eichenbrett](draft-codex.webp "Codex, nur mit dem Text")

In der zweiten Runde traten noch Codex und Nano Banana gegeneinander an. Bei den Bildern, die ich danach weiterverfolgt habe, lag Codex vorn. Der Entwurf mit Ganymed im Vordergrund war von Nano Banana auch in Ordnung, nur „ein bisschen blass“, und den roten Fleck sah man nicht.

## Echte Größen aus Blender

Die Größen stimmten bei keinem der drei. Claude Code baute die Szene deshalb mit einem Skript in [Blender](https://www.blender.org/) nach. Dort hat jede Kugel ihren echten Durchmesser, nur eben verkleinert, und die Oberflächen stammen aus Karten von Raumsonden: [Jupiter von Cassini](https://photojournal.jpl.nasa.gov/catalog/PIA07782), die Monde aus dem [Kartenarchiv der USGS](https://astrogeology.usgs.gov/search?q=ganymede+global+mosaic), der geologischen Behörde der USA.

![Schlichtes 3D-Bild: Jupiter auf einem Brett, rechts daneben vier winzige Kugeln, alles noch glatt und ohne Stimmung](blender-layout.webp "Der Aufbau in Blender, mit echten Größen")

Danach bekam Codex dieses Bild mit dem Auftrag, daraus ein Foto zu machen und keine Kugel zu verschieben. Das hat fast geklappt. In der dunklen Fassung war Europa trotzdem um ein Drittel zu groß.

Ein Skript sollte die zu großen Monde schrumpfen. Es zog dabei das Holz mit, und die Maserung schlug rund um Io und Europa Wellen. Beim zweiten Versuch blieb das Brett unberührt, dafür lag jetzt um die Monde ein heller Rand. Mir kam es vor, „als ob sie eine Halo hätten“. Erst danach war auch der Rand weg.

## Auf 4K mit Nano Banana

Codex liefert Bilder mit 1672 Pixeln Breite, mein Bildschirm hat 3840. Ich habe gefragt, ob Nano Banana oder FLUX sich besser zum Hochrechnen eignet. Nano Banana hat dafür eine eigene Funktion, FLUX hätte die Bilder neu gemalt. Der Aufruf braucht nicht einmal einen Text:

```bash
python3 nanobanana.py --aufgabe hochskalieren --referenz murmeln.png \
  --aufloesung 4K --ziel murmeln-4k.png
```

Nach etwa einer halben Minute war ein Bild fertig. Wolkenbänder und Holz wurden sichtbar feiner, und nachgemessen stimmten die Größen der Monde noch. Einige der feinen Risse auf Europa hat Nano Banana dabei allerdings dazuerfunden.

| Was | Bilder | Kosten |
|---|---|---|
| Entwürfe mit FLUX | 4 | 0,09 US-Dollar |
| Entwürfe mit Nano Banana | 8 | 0,41 US-Dollar |
| Hochrechnen mit Nano Banana | 10 | 1,15 US-Dollar |
| Codex | nicht gezählt | im Abo enthalten |

Zusammen sind das 1,65 US-Dollar für den ganzen Abend.

## Hell und Dunkel in KDE Plasma

Plasma wechselt das Hintergrundbild zusammen mit dem Design, wenn beide Fassungen in einem Paket liegen. Dafür braucht es nur zwei Ordner mit festen Namen und eine kleine Datei. Die Bilder wandelt [ImageMagick](https://imagemagick.org/) dabei in PNG um, denn so ist es auch bei mir eingerichtet:

```bash
W=~/.local/share/wallpapers/JupiterMurmeln
mkdir -p "$W/contents/images" "$W/contents/images_dark"
magick marbles-light-4k.webp "$W/contents/images/3840x2160.png"
magick marbles-dark-4k.webp  "$W/contents/images_dark/3840x2160.png"
echo '{ "KPlugin": { "Id": "JupiterMurmeln", "Name": "Jupiter – Murmeln" } }' > "$W/metadata.json"
```

Danach steht „Jupiter – Murmeln“ in den Einstellungen für den Hintergrund zur Auswahl. Aus dem grünen KDE habe ich passend dazu ein oranges machen lassen.

## Was nicht stimmt

Maßstäblich sind nur die Größen, nicht die Abstände. Bei einem Fußball als Jupiter läge Ganymed gut anderthalb Meter weiter, und so breit ist kein Bildschirm. Das Raumschiff ist freie Fantasie.

Für das MacBook fehlt noch ein Bild, auf dem Europa ganz vorn liegt.
