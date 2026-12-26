---
title: "Umgezogen ins Haus"
kurz: "Neue Webseite mit KI gebaut"
date: 2026-12-25
draft: false
description: "Meine Webseite ist jetzt ein Haus mit Zimmern, gebaut an einem Nachmittag mit Claude Code und Nano Banana 3. Technik, Kosten und Anleitung zum Nachbauen."
tags: ["hugo", "claude-code", "nano-banana", "webdesign", "animation", "bildgenerierung", "css"]
toc: true
featured_image: "haus.webp"
featured_alt: "Startseite im Winter bei Nacht: ein aufgeschnittenes Miniaturhaus in einer verschneiten Berliner Straße, in jedem Zimmer brennt Licht."
categories: ["Karten und Bilder", "Server und Netz"]
---

An der alten Seite, [der mit der Klapptafel](/blog/split-flap-landing-page/), haben mich vor allem die Schriftgrößen gestört, bei den Projekten und im Blog. Ihr fehlte das Feingefühl. Jetzt ist die Seite ein Haus. Man scrollt durch die Zimmer, und jedes Zimmer ist eine Kategorie des Blogs.

<!--more-->

Gebaut hat es Claude Code, die Bilder und Filme stammen von zwei Google-Modellen. Von der ersten Nachricht bis zu dem Stand, der hier beschrieben ist, hat es knapp drei Stunden gedauert.

Im ersten Teil steht, wie das ablief und was technisch dahintersteckt. Im zweiten steht, wie man sich so etwas mit einer KI selbst baut.

## Knapp drei Stunden

Die Zeit hat sich ungefähr so verteilt:

| Abschnitt | Dauer |
|---|---|
| Beratung, Entwürfe und die Suche nach einer Idee | 1 Stunde |
| Haus, Zimmer, Blogseiten und Umzug der Projekte | 15 Minuten |
| Straße, Jahreszeiten, Tag und Nacht, besseres Einrasten | 20 Minuten |
| Schärfe, Kamerafahrt, Rauch, Prüfungen und dieser Entwurf | 20 Minuten |
| Zimmer und Filme noch einmal neu, passend zum Haus | 25 Minuten |
| Mehr Leben in den Figuren | 20 Minuten |

Gut ein Drittel ging also für Fragen drauf, bevor überhaupt etwas gebaut wurde. Meine erste Idee war eine Seite, die sich beim Scrollen bewegt wie die Produktseiten von Apple. Claude hat dazu mehrere Entwürfe gezeichnet, darunter ein aufgeschnittenes Haus, in dem jedes Projekt ein Zimmer hat.

Das Haus gefiel mir, die Zuordnung nicht. Projekte kommen und gehen, und ein Haus baut man nicht jedes Mal um. Kategorien bleiben. Deshalb gehören die Zimmer jetzt zu Kategorien: In der Eingangshalle geht es um Agenten, in der Druckerei um Nachrichten, im Keller um Server. Die sieben Projektseiten sind Blogbeiträge geworden. Zwei Zimmer stehen noch leer, falls ein Thema dazukommt.

## Was man sieht

Die Startseite zeigt das Haus in einer Berliner Straße. Jahreszeit und Tageslicht richten sich nach Berlin: Ist dort die Sonne untergegangen, brennen die Laternen. Im Winter liegt Schnee, im Frühling fallen Blütenblätter von den Bäumen, und die Schornsteine rauchen nur in der Heizperiode.

![Vier Bilder einer Kamerafahrt: Straße mit Haus, die verblassende Stadt, das Haus aus der Nähe und zuletzt die Eingangshalle mit Butler, Haustür und Standuhr](kamerafahrt.webp "Eine Fahrt von der Straße in die Eingangshalle")

Beim Scrollen fährt die Kamera ins Zimmer, und die Stadt verschwindet. Die Punkte am Rand zeigen, wo man gerade ist.

## Woraus es besteht

| Teil | Technik |
|---|---|
| Seite | Hugo mit einem eigenen Theme, ohne Framework |
| Programm für Haus und Wetter | rund 300 Zeilen JavaScript |
| Standbilder | Nano Banana 3 über die Schnittstelle von Google |
| Filme | Gemini Omni Flash, kurze Schleifen ohne Ton |
| Rauch, Schnee, Blüten, Laub | live gezeichnet auf einem Canvas |

3D gibt es auf der Seite nicht. Alles sind flache Bilder, die verschoben und skaliert werden.

### Die Kamerafahrt

Das Haus ist ein einziges großes Bild. Jedes Zimmer ist ein Ausschnitt daraus, nur schärfer. Beim Hineinfahren legt sich der scharfe Ausschnitt über das Haus, und weil beide dasselbe zeigen, merkt man davon nichts.

Darauf bin ich nicht gleich gekommen. Zuerst hatte jedes Zimmer sein eigenes Bild mit eigenem Blickwinkel. Das sah für sich schöner aus, aber mitten in der Fahrt kippte die Perspektive.

Wo ein Ausschnitt im Haus liegt, sagen drei Zahlen:

```toml
[[rooms]]
id = "halle"
fit = [155, 686.2, 4.009]  # links, oben, Vergrößerung
```

Der Weg selbst folgt einem Verfahren von Jarke van Wijk und Wim Nuij aus dem Jahr 2003. Die Kamera zieht nur so weit zurück, wie es die Entfernung verlangt, und fährt dann wieder heran. Von Karten im Browser kennt man das.

### Die Schärfe

Die Videos kommen mit 720 Zeilen aus dem Modell. Auf einem großen Bildschirm ist das unscharf. In den Filmen bewegt sich aber nur wenig, ein Pendel etwa, ein Drachenschwanz oder ein paar Lichter.

Unter jedem Film liegt deshalb ein scharfes Standbild mit 2720 Punkten Breite. Eine Maske lässt den Film nur dort durch, wo sich etwas bewegt:

```css
.pic video {
  mask: var(--mask) 0 0 / 100% 100%;
}
```

Die Maske berechnet ein kleines Skript mit `ffmpeg`. Es vergleicht alle Bilder eines Films mit dem ersten und merkt sich die Unterschiede. In den meisten Zimmern bleibt rund ein Zehntel der Fläche übrig.

![Derselbe Ausschnitt der Eingangshalle zweimal nebeneinander, links weich, rechts mit klaren Kanten an Tür, Bedienpult und Butler](schaerfe-vergleich.webp "Links das Haus in der ersten Fassung, rechts in 4K")

### Der Rauch

Am Anfang war der Rauch Teil der Filme. Nach vier Sekunden sprang er zurück, und er stieg auch im Sommer auf. Jetzt zeichnet ihn der Browser aus einzelnen weichen Wolken, die alle etwas anders ziehen. Dasselbe gilt für Schnee und Blüten.

## Was schiefging

Der Butler sollte sich zur Begrüßung verbeugen. Im Film dauerte das eine halbe Sekunde und sah aus, als klappe er in der Mitte zusammen. In der nächsten Fassung stand er starr da, und mit ihm fast das ganze Personal. Das war noch schlechter. Jetzt dreht er langsam den Kopf, lächelt und schaut wieder zur Tür.

Ein kräftiger Wisch auf dem Trackpad sprang in der ersten Fassung vom ersten Zimmer ins siebte. Trackpads schicken nach dem Loslassen noch lange Scrollbefehle nach. Zehn nachgestellte Handbewegungen laufen jetzt als Test mit.

Der Eingang lag in der Mitte des Hauses und hatte keine Tür nach draußen. Auch ein zweiter Drache fehlte im Kinderzimmer. Beides ließ sich am fertigen Bild nachbessern, ohne das Haus neu zu erzeugen.

Der erste Entwurf hatte viel Petrol. Das mag ich nicht, jetzt ist die Seite grau.

Im Frühling sahen die Blütenblätter aus wie Schnee. Sie sind jetzt rosa und fallen nur noch von den Bäumen.

Die Seite ist außerdem schwerer geworden. Beim Öffnen lädt sie auf dem Rechner knapp 7 MB und auf dem Handy knapp 6 MB, ein ganzer Rundgang kommt auf rund 11 MB. Geprüft ist sie bisher nur im Browser mit nachgestelltem Handyformat und noch auf keinem echten Telefon.

## Was es gekostet hat

Ich habe bei Google 20 Euro aufgeladen. Verbraucht sind nach den Listenpreisen etwa 17 Dollar, Fehlversuche eingerechnet. Die Abrechnung selbst habe ich noch nicht gesehen. Die Preise im Dezember 2026:

- Ein Bild in 1K kostet gut 3 Cent, in 2K rund 5 Cent, in 4K rund 11 Cent.
- Eine Sekunde Film kostet etwa 7 Cent.

Dazu kommt das Abo für Claude Code, das ich ohnehin habe.

## Selbst bauen

Es muss kein Haus sein. Die Methode passt zu allem, was sich als ein großes Bild mit Einzelheiten zeigen lässt: ein Schiff, ein Garten, eine Werkbank.

### Was man braucht

- eine KI, die Dateien schreiben und Befehle ausführen kann, bei mir Claude Code
- einen Zugang zu einem Bildmodell, das Vorlagen annimmt und freigestellte Bilder liefert
- `ffmpeg` und ImageMagick für Filme und Masken
- einen Generator für statische Seiten, bei mir Hugo

Der Schlüssel für das Bildmodell gehört in einen Passwortmanager und nicht in den Chat. Die KI schreibt ein Skript, das ihn beim Start von dort bekommt.

### Schritt 1: Die Idee klären

Zuerst nur reden und nichts bauen lassen. Ein Auftrag dafür kann so aussehen:

```text
Ich möchte meine Webseite neu gestalten. Stör dich nicht am alten Aufbau. Mach mir drei Vorschläge mit je einem Bild: was man zuerst sieht, was beim Scrollen passiert, wie Blog und Projekte darin vorkommen. Nenn zu jedem, was in einem Jahr daran lästig wird. Noch nichts bauen.
```

Die Frage nach dem Jahr hat bei mir gefehlt. Daran ist die erste Zuordnung der Zimmer gescheitert.

### Schritt 2: Ein Hauptbild

Alles Weitere hängt an einem einzigen Bild. Es lohnt sich, davon mehrere Fassungen in 1K zu machen und erst dann weiterzugehen. Hilfreich sind genaue Angaben zu Aufbau, Blickwinkel und Licht. Alle Aufträge hier sind gekürzt:

```text
Handmade miniature model house as a cutaway, straight frontal view, slightly turned, brick side wall on the right. Five levels, clearly separated by timber floors. Attic: archive with shelves and boxes. Ground floor: entrance hall with a green front door, butler and grandfather clock. Warm lamps in every room. Isolated on a fully transparent background, no ground shadow, no text.
```

### Schritt 3: Einzelbilder ausschneiden

Die Zimmer werden aus dem Hauptbild geschnitten und nicht neu gemalt. Das Modell bekommt den Ausschnitt und macht ihn nur schärfer. Der wichtigste Satz ist der, der sagt, was gleich bleiben soll:

```text
It is a restoration, not a redesign: identical composition, camera, crop, framing, perspective, colours and light, every object in exactly the same place and size. Only resolve finer real detail. One single addition: a small glass inkwell with a quill on the table next to the hand of the cartographer.
```

Das Tintenfass hatte dem Kartenzeichner gefehlt. Kleine Ergänzungen gehen in diesem Schritt gleich mit. Danach setzt ein Skript alle Zimmer zurück in das große Haus, damit wirklich jede Ansicht dasselbe zeigt.

Jahreszeiten entstehen als Bearbeitung. Eine Straße wird fertig gemacht, die anderen sieben sind Bearbeitungen davon. Häuser und Bäume bleiben dabei an ihrem Platz.

### Schritt 4: Kleine Bewegungen

Jeder Film beginnt mit dem fertigen Standbild. Die Kamera steht fest, und jede Figur bekommt eine eigene kleine Handlung. Dazu gehört auch, was sie nicht tun soll:

```text
Locked camera, no zoom, no pan. The butler turns his head slowly towards the viewer, smiles kindly and turns his head back. His back and legs stay straight: he never bows, never walks. The pendulum swings evenly. All movements are clearly visible, slow and natural, and end exactly in the starting pose.
```

Sechs Sekunden sind besser als vier, sonst wirkt alles hektisch. Ansehen muss man trotzdem jeden Film. Bei mir lief der Heizer einmal aus dem Keller nach vorn und wurde dabei zum Riesen.

Rauch, Regen und Schnee gehören nicht in den Film. Die zeichnet der Browser besser, weil sich dort nichts wiederholt.

### Schritt 5: Zusammensetzen

Jetzt darf die KI bauen. Diese Vorgaben haben bei mir den Unterschied gemacht:

```text
- Eine Scrollbewegung ist genau ein Zimmer, egal wie kräftig sie ist.
- Haus und Zimmer stammen aus demselben Bild und liegen in der Fahrt deckungsgleich.
- Standbild scharf darunter, Film nur an den bewegten Stellen darüber.
- Wer im System weniger Bewegung eingestellt hat, bekommt keine Fahrten.
- Nimm die Fahrt Bild für Bild auf und sieh sie dir an, bevor du fertig meldest.
```

Der letzte Punkt ist der wichtigste. Im fertigen Zustand sah jede Fassung gut aus, die Fehler steckten in den Bildern dazwischen.

### Schritt 6: Groß rechnen

Zum Ausprobieren reicht 1K. Erst wenn alles sitzt, kommen das Hauptbild in 4K und die Ausschnitte in 2K an die Reihe, mit demselben Auftrag wie in Schritt 3. Bei mir lag danach alles an derselben Stelle wie vorher.

Die Filme kommen zuletzt. Sie beginnen mit dem fertigen Standbild und müssen neu gemacht werden, sobald sich daran etwas ändert. Bei mir waren deshalb fast alle Filme dreimal fällig.

## Was noch fehlt

Die zwei leeren Zimmer haben noch kein Thema. In einem stehen schon Leiter und Farbeimer. Für Ideen bin ich dankbar.
