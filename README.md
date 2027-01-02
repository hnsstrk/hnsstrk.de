# hnsstrk.de

Persönliche Profilseite als begehbares Haus in einer Berliner Straße, gebaut mit [Hugo](https://gohugo.io/).
Acht Zimmer stehen für die Kategorien des Blogs, die Eingangshalle zeigt das Neueste.

## Technologie

| Komponente | Technologie |
|---|---|
| Static Site Generator | Hugo (extended) |
| Theme | „Haus“, liegt direkt im Repository (`themes/haus/`) |
| CSS und JavaScript | Vanilla, ohne Framework |
| Schriften | [Source Sans 3](https://github.com/adobe-fonts/source-sans), [Source Serif 4](https://github.com/adobe-fonts/source-serif), für Code [Monaspace Neon](https://monaspace.githubnext.com/) |
| Bilder und Filme | mit KI erzeugt, zusammengesetzt mit ImageMagick und ffmpeg |
| Diagramme | Mermaid.js (lokal gebündelt) |
| Hosting | Contabo + Nginx |
| CI/CD | GitHub Actions → SSH-Trigger → Server-seitiger Build |

## Entwicklung

```bash
git clone git@github.com:hnsstrk/hnsstrk.de.git

hugo server -D          # Entwicklungsserver mit Entwürfen
hugo --minify            # Produktions-Build
```

### Theme „Haus“

Das frühere Theme [Splitflap](https://github.com/hnsstrk/splitflap) hat ein eigenes Repository und gehört nicht mehr zu dieser Seite.

Zimmer, Texte und Kategorien stehen in `themes/haus/data/rooms.toml`. Die Zimmerbilder sind Ausschnitte des Hauses, `fit` nennt ihre Lage (links, oben, Vergrößerung). Haus, Zimmer und Straßen entstehen zusammen: `themes/haus/tools/schnitt.py <Ordner>` schneidet die Vorlagen, `bilder.py <Ordner>/auftraege.json` macht sie scharf, `haus_bauen.py <Ordner>` setzt alles zusammen. Im selben Ordner müssen dafür schon `haus.png`, `innen.png` und die Straßenbilder `strasse-<name>.png` liegen, sie gehören nicht zum Repository. `themes/haus/tools/auftraege/` bewahrt die Texte auf, mit denen die ersten Bilder entstanden sind. Kein Skript braucht sie.

Jedes Zimmer und jede Straße besteht in `themes/haus/assets/house/` aus drei Dateien: scharfes Standbild (`.webp`), Film (`.mp4`) und Maske (`-maske.webp`), die den Film nur an den bewegten Stellen zeigt. Rohfilme entstehen mit `video.py` (Zimmer, Läden, Bahn) und `video-strassen.py` (Straßen), beide lesen und schreiben im Ordner `QUELLE`. `bilder.py` und die beiden Filmskripte rufen einen bezahlten Dienst auf und erwarten den Schlüssel über stdin. Nach einem neuen Rohfilm: `QUELLE=<Ordner> themes/haus/tools/schleife.sh <name>` schneidet die Schleife, `themes/haus/tools/masken.sh <name>` baut die Maske. Dreizehn Filme haben im Rohfilm Sprünge oder Fehler. Sie baut statt `schleife.sh` das Skript `QUELLE=<Ordner> python3 themes/haus/tools/glatt.py [name …]`, die Rezepte stehen am Anfang der Datei. Es braucht numpy, ffmpeg und einen Mac mit Apple-Chip. Danach `masken.sh`, für `laden-cafe`, `laden-post` und `laden-spiele` mit `QUELLE=<Ordner>` davor, weil diese Filme nicht mit dem ersten Bild des Rohfilms beginnen. Die Straßenfilme übernehmen die Bewegung der Zimmer, deshalb danach `schaerfen.sh` und `masken.sh` für alle acht Straßen. Blüten und Laub zeichnet `house.js`, den Rauch `weather.js`.

Eine Endung `-ich` am Zimmernamen heißt: dasselbe Zimmer mit dem Hausherrn am Platz. „Über mich“ nutzt das für `schaltraum-ich`, weil er im Haus selbst nur einmal vorkommen soll, in der Schreibstube.

Jahreszeit und Tageslicht folgen Bad Münstereifel (`themes/haus/assets/js/daylight.js`). Andere Fassungen zeigt `?szene=<jahreszeit>-<tag|nacht>`, etwa `?szene=herbst-nacht`. Jahreszeiten: `fruehling`, `sommer`, `herbst`, `winter`.

### Wetter

Startseite, Blogstraße und Kaufhaus folgen dem Wetter in Bad Münstereifel, ohne Text dazu. `deploy/wetter.py` holt es auf dem Server von Open-Meteo und legt es als `wetter.json` ins Webverzeichnis, `weather.js` liest nur diese Datei. `deploy/build.sh` nimmt sie vom Löschen aus. Fehlt sie oder ist sie älter als drei Stunden, gilt neutrales Wetter: das Straßenbild der Jahreszeit, trocken, ohne Schnee und ohne Wolkenschicht. Auf dem Server läuft eine Kopie unter `~/.local/bin/`, Änderungen am Skript müssen von Hand dorthin. Cron-Eintrag unter `hans`:

```
*/5 * * * * python3 /home/hans/.local/bin/wetter.py
```

- **Straßenbild:** Ab drei Zentimetern Schnee gilt `winter`, ab einem `reste`, sonst im Winter `kahl`. `kahl` und `reste` leihen sich den Film des Herbsts. `reste` mischt `themes/haus/tools/schnee-reste.sh` aus `kahl` und `winter`, ohne neue KI-Bilder.
- **Himmel:** Wolken, Sterne und Mond liegen als eigene Schicht hinter den Dächern. Ihre Maske `himmel.webp` baut `themes/haus/tools/himmel.sh`. Das Attribut `data-sky` wählt die Stufe: `clear`, `fair`, `partly`, `dull` (bedeckt), `grim` (starker Regen, Gewitter), `snow`. Ohne Attribut bleibt das Bild, wie es ist.
- **Modell:** `wetter.py` fragt ICON vom Deutschen Wetterdienst ab. Das Modell, das Open-Meteo sonst für diesen Ort wählt, meldet nie Gewitter oder Hagel.
- **Wolken:** Acht Haufenwolken (`wolke-1.webp` bis `wolke-8.webp`) und eine nahtlose Decke (`wolkendecke.webp`) rechnet `node themes/haus/tools/wolken.mjs` aus Rauschen, ohne KI und ohne Vorlage. `weather.js` würfelt Form, Größe und Höhe jeder Wolke neu, sobald sie aus dem Bild ist. Die Decke zieht in zwei Lagen verschieden schnell.
- **Sturm:** ab 60 km/h, auch in Böen (`gust`). Dann ziehen die Wolken schneller.
- **Fast bedeckt:** Ab 75 % Wolken (`clouds`) wächst bei Code 0 bis 2 ein grauer Schleier über Blau, Sterne und Mond, bis 85 % gleitend. Die Stärke steht in `--veil`.
- **Nasse Straße:** Bei Regen und bis zu zwei Stunden danach (`wet`) spiegeln sich die Häuser auf der Startseite in Pfützen (`.wet-street`), in der Blogstraße wird das Pflaster dunkler. Daran hängt `data-wet` auf `<html>`.
- **Schneeregen:** Open-Meteo hat dafür keinen Code. Meldet es Schnee bei mindestens 1 °C, fallen Flocken und Tropfen zusammen.
- **Regen, Schnee, Hagel, Nebel, Rauch, Blitze:** zeichnet `weather.js`. Die Startseite ruft es aus `house.js` auf, `/blog/` und `/links/` brauchen dafür ein Element `.outdoors` mit der Leinwand `.air`.
- **Boden:** Das Attribut `data-ground` auf `<html>` ist `winter`, `reste`, `kahl` oder die Jahreszeit. Daran hängen verschneite Häuser, Bäume und der Schnee auf dem Kaufhaus.
- **Testen:** `?szene=winter-tag&wetter=regen`. Möglich sind `sonne`, `heiter`, `wolkig`, `wolken`, `sturm`, `nebel`, `niesel`, `regen`, `gewitter`, `hagel`, `schneeregen`, `flocken`, `schnee`, `schneesturm`, `schneesonne`, `tauwetter`, `nass`, `grau`. Nur `?szene=winter-tag` zeigt das neutrale Wetter.

### Straßen unter `/blog/` und `/links/`

Jeder Beitrag ist ein Haus. Hugo setzt es beim Bauen aus Dach, Geschossen und Laden zusammen:

- **Höhe:** nach Wörtern, ein Obergeschoss bis 599, zwei bis 1.199, drei bis 1.999, vier bis 2.799, darüber fünf
- **Haus:** nach der Kategorie, Feld `house` in `rooms.toml`
- **Lage:** das Neueste links, je Monat eine Laterne mit Schild

Die Teile liegen in `themes/haus/assets/street/`, je ein Bogen für Tag, Nacht, Schnee und Schnee bei Nacht. `python3 themes/haus/tools/bausatz.py <Vorlagen>` schneidet sie und baut daraus auch das Favicon. Danach `baum-kahl.py` für den Baum ohne Schnee und `kaufhaus-schnee.py <Vorlagen>` für den Schnee auf dem Kaufhaus. `gehweg.py <Vorlagen>` rechnet den Gehweg vor dem Kaufhaus in die Perspektive des Hauses und nennt die Zahlen für `main.css`. Alle drei liegen im selben Ordner und brauchen numpy und Pillow. Zuletzt immer `bash themes/haus/tools/fahrgaeste.sh <Ordner mit z-tram.jpg und f-tram.mp4>`: Es setzt die bewegten Fahrgäste in die Bahn. Ein Laden im Kaufhaus bewegt sich, sobald `house/laden-<shop>.mp4` und die Maske dazu vorliegen. Die Räder der Straßenbahn dreht `town.js` passend zur Strecke, die Bahn hält an einer Laterne und fährt dann zurück. Die Oberleitung besteht aus zwei Bildern: `mast-hinten.svg` steht hinter der Bahn, `oberleitung.svg` mit Fahrdraht, Querdraht und vorderem Mast davor.

`/links/` ist ein aufgeschnittenes Kaufhaus mit sechs Räumen (`kaufhaus.webp`). Namen und Links stehen in `data/links.yaml`, `shop` wählt den Raum. In einen Raum passen vier Links. Eine siebte Rubrik erscheint unter dem Gebäude.

### Texte zum Ändern

| Text | Stelle |
|---|---|
| Begrüßung auf der Startseite | `claim` und `claimText` in `hugo.toml` |
| Zeile im Fuß jeder Seite | `tagline` in `hugo.toml` |
| Zimmertexte | `themes/haus/data/rooms.toml` |
| „Über mich“ mit Zimmerbildern | `content/about.md`, Felder `room` und `scenes` |
| Links | `data/links.yaml` |

## Neuer Beitrag

```bash
hugo new content blog/mein-beitrag       # Blog-Post
```

Der Archetype in `archetypes/blog/` liefert das Frontmatter. Projekte haben keinen eigenen Bereich mehr, ihr Steckbrief ist ein Blog-Beitrag mit `profile: true`. Immer **ohne** `/index.md` aufrufen.

Danach geht alles von selbst: Der Beitrag bekommt ein Haus in der Straße, steht in seinem Zimmer, in der Eingangshalle, in der Suche, im Archiv und im RSS-Feed. Drei Dinge sind zu beachten:

1. **Eine Kategorie setzen.** Ohne Kategorie erscheint der Beitrag nicht im Blog. Welche passt, steht in [kategorien.md](.claude/skills/blog-writer/references/kategorien.md).
2. **Verständlicher Titel.** Er steht im Feed und beim Teilen allein. Ist er nur ein Projektname, hilft `kurz`, etwa `Notizzettel für KDE Plasma` zu „Denkzettel“.
3. **Auf Warnungen achten.** `hugo` nennt beim Bauen jeden Beitrag, dem Kategorie, Beschreibung, Bilddatei oder die Uhrzeit im Datum fehlt, der mehrere Kategorien hat oder dessen Cover nicht im Text steht.

**Die besten Beiträge:** Unter dem Haus auf der Startseite stehen von Hand gewählte Beiträge. In `hugo.toml` nennt `featured` ihre Ordnernamen, `featuredText` den Satz darüber und `claimLink` den Hinweis im Kopf.

**Beitragsserien:** Beiträge mit gleichem `series` bilden eine Serie mit eigener Seite unter `/series/<name>/`. Titel, Beschreibung und GitHub-Adresse stehen in `content/series/<name>/_index.md`. `collection: true` kennzeichnet lose Sammlungen, dort entfällt die Zählung „Teil 2 von 5“.

**Battlemaps:** Die Karten zum Herunterladen stehen in `content/battlemaps/index.md`, die Dateien liegen daneben: `<name>-ohne-raster.webp`, `<name>-mit-raster.jpg` und `<name>-paket.zip` mit `LIZENZ.txt`. Fehlt eine Datei, bricht der Build ab. Die Seite beginnt mit einer Übersicht aus kleinen Vorschaubildern, sie entsteht aus derselben Liste. `post` ist freiwillig: Mit Beitrag kommt das Bild aus dessen Ordner, ohne Beitrag aus `content/battlemaps/`. Karten zum Herunterladen enthalten keine Figuren von Menschen oder Tieren, und ein Deckenbild gibt es nur zusammen mit seiner Karte. So verlangt es die Lizenz von Forgotten Adventures.

**Aufbau der Menüseiten:** „Über mich“, Blog, Battlemaps und Links beginnen gleich: der Name aus dem Menü als Überschrift auf derselben Höhe, darunter ein bis zwei Sätze. „Über mich“ und Battlemaps haben rechts daneben ein Zimmer, wählbar über `room` im Frontmatter. Vorgabe sind `werkstatt` und `karten`, auf der Battlemaps-Seite steht `kartenschrank`. Dessen Bild hat keinen Film. An der Wand hängen echte Karten, `QUELLE=<Ordner> python3 themes/haus/tools/kartenschrank.py` setzt sie ein (braucht numpy und Pillow). Darunter wechseln sich auf beiden Seiten Bild und Text ab, ohne Trennlinien. Am Handy steht das Bild über dem Text.

**Feed:** Die Feeds enthalten die neuesten 20 Beiträge mit ganzem Text. Diagramme werden darin durch einen Link ersetzt (`partials/feed-content.html`).

**Auftrag zum Kopieren:** Ein Codeblock vom Typ `prompt` bekommt einen Kopierknopf. Die Überschrift ist „Auftrag“, mit `` ```prompt {title="Regelblock"} `` eine andere. Andere Codeblöcke bleiben ohne Knopf.

**Quelltext aus einer Datei:** `{{< source "datei.ts" "angezeigter/pfad.ts" >}}` zeigt eine Datei aus dem Ordner des Beitrags mit Kopierknopf. `.ts`-Dateien zählen dann nicht zur Lesezeit.

**Monatsrückblick:** Der Skill `monatsrueckblick` holt die erledigten Aufgaben aus Taskwarrior und schreibt daraus einen Beitrag. Das Diagramm darin kommt vom Shortcode `{{< burndown >}}Bildunterschrift{{< /burndown >}}`, der `burndown.json` aus dem Ordner des Beitrags liest. Am 1. jedes Monats läuft das ohne Zutun: `scripts/automatik.py` im selben Skill schreibt, prüft und veröffentlicht den Vormonat.

**Cover:** Der Kopf eines Beitrags zeigt immer das Zimmer. Ein Cover aus `featured_image` erscheint in den Listen und muss zusätzlich im Text stehen. Ohne Cover nimmt die Liste das erste Bild im Text, sonst einen Ausschnitt des Zimmers.

**Mit Claude Code schreiben:** Der Skill `blog-writer` unter `.claude/skills/` kennt Aufbau, Stil, Bilder und den Weg bis zur Veröffentlichung.

**Neue Kategorie:** Zimmer in `rooms.toml` eintragen oder die Kategorie einem leeren Raum geben. Ohne `house` bekommt sie in der Straße das schlichte Wohnhaus.

### Blog-Frontmatter

| Feld | Pflicht | Beschreibung |
| ---- | :-----: | ------------ |
| `title` | ja | Beitragstitel |
| `kurz` | nein | Zusatz, wenn der Titel nur ein Projektname ist, höchstens fünf Wörter |
| `description` | ja | Kurzbeschreibung |
| `tags` | ja | drei bis acht Schlagwörter, klein geschrieben, mit Bindestrich (z.B. `"ki"`, `"hugo"`, `"claude-code"`) |
| `featured_image` | nein | Dateiname des Vorschaubilds im Page Bundle. Es erscheint nur in den Listen, im Text muss es zusätzlich stehen |
| `categories` | ja | Genau ein Zimmer des Hauses. Namen in `themes/haus/data/rooms.toml`, Regeln in [kategorien.md](.claude/skills/blog-writer/references/kategorien.md) |
| `series` | nein | Name der Serie, verbindet Beiträge zum selben Thema |
| `status` | nein | `"abgelegt"` für beendete Projekte, sie bleiben in ihrem Zimmer und stehen im Blog zusätzlich unter „Abgelegt“ |
| `profile` | nein | `true` für den Steckbrief eines Projekts |
| `technologies` | nein | Verwendete Technologien (Steckbrief) |
| `github` | nein | Repository-URL, die Plattform wird automatisch erkannt |

## Lizenz

MIT (Code) + CC BY 4.0 (Content) — siehe [LICENSE](LICENSE), [LICENSE-CONTENT.md](LICENSE-CONTENT.md) und [Lizenzen](https://hnsstrk.de/licenses/)
