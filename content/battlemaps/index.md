---
title: "Battlemaps"
description: "Karten, die ich für unsere Rollenspielrunden gebaut habe. Wenn du sie am eigenen Tisch brauchen kannst, nimm sie mit."
layout: "battlemaps"
room: "kartenschrank"
# Hat eine Karte mehrere Szenen, stehen sie unter scenes: Sie erscheinen klein unter dem Hauptbild, ein Klick tauscht das große Bild. Das Hauptbild heißt in der Auswahl wie in view angegeben. Die Bilder liegen neben dem Hauptbild. Eine Datei -ohne-baumkrone.webp wird von selbst mit angeboten.
# Reihenfolge: Die Seite sortiert selbst nach date, die neueste Karte steht oben. date ist der Tag, an dem die Karte zuletzt geändert wurde, scale die Größe eines Felds.
# Je Karte: system nennt das Regelwerk, files den Anfang der Dateinamen in diesem Ordner, image das Bild daneben. Gibt es einen Beitrag, steht er in post und das Bild kommt aus dessen Ordner.
maps:
  - name: "Stadthaus"
    files: "stadthaus"
    post: "battlemap-town-house"
    image: "stadthaus.webp"
    alt: "Das Stadthaus von oben: unten die Straße, in der Mitte das Erdgeschoss mit sieben Räumen, oben der ummauerte Garten"
    system: "HeXXen 1733"
    size: "18 × 16 Felder"
    scale: "1,5 m (5 ft)"
    date: 2026-12-23
    text: "Ein Amtshaus mit Schreibstube, Verhörstube, Zelle und Küche. Hinten liegt ein ummauerter Garten, vorn eine gepflasterte Straße. Hinein kommt man durch die Haustür, durch die Küche oder über den Garten.\n\nIm Garten gibt es Kohl, einen Brunnen und eine Wäscheleine, in der Ecke steht der Abort. Eine Luke führt in den Keller und die Treppe nach oben. Beide Stockwerke sind noch nicht gebaut, da musst du dir selbst etwas einfallen lassen."
    package: "200 Pixel je Feld, ohne Raster"
  - name: "Badhaus"
    files: "badhaus"
    post: "battlemap-bathhouse"
    image: "badestube.webp"
    alt: "Ausschnitt aus dem Badhaus: sechs Wannen auf Steinplatten, links zieht Dampf aus den Fenstern auf den Gehweg"
    system: "HeXXen 1733"
    size: "27 × 20 Felder"
    scale: "1,5 m (5 ft)"
    date: 2026-12-28
    text: "Ein Eckhaus mit Umkleide, Badestube und Heizraum, dazu zwei Gassen und ein Hof. Das Bild zeigt nur die Badestube, denn die Karte enthält einen Raum, den deine Spieler vielleicht erst finden sollen.\n\nDas Vorbild steht wirklich in Dieburg und wurde von 1579 bis 1581 gebaut. Lage und Aussehen habe ich übernommen, die Räume sind ausgedacht. Auf der Karte ist das Haus etwa anderthalbmal so lang und breit wie in echt. Das heiße Wasser kommt aus einem großen Kupferkessel und läuft durch Messingrohre in fünf der sechs Wannen. Die Gummiente passt nicht in die Zeit, ich wollte sie trotzdem haben."
    package: "200 Pixel je Feld, ohne Raster, dazu Rohre, Laternen und Wäscheleinen als eigenes Bild zum Darüberlegen"
  - name: "Marktplatz"
    files: "marktplatz"
    post: "battlemap-market-square"
    image: "marktplatz.webp"
    alt: "Der Marktplatz von oben: in der Mitte der gepflasterte Platz mit Rathaus, Pranger und Baum, ringsum Straßen und Ziegeldächer"
    system: "HeXXen 1733"
    size: "46 × 50 Felder"
    scale: "1,5 m (5 ft)"
    date: 2026-12-30
    text: "Der Marktplatz von Dieburg, wie er 1733 ausgesehen haben könnte. Mitten auf dem Platz steht das alte Rathaus, das um 1830 abgerissen wurde, davor Pranger und Linde. Ringsum liegen Straßen, Gehwege und eine Schmiede. Die Häuser siehst du nur von oben, Räume gibt es keine.\n\nDer Platz ist mit Absicht leer. Dazu gibt es vier Szenen als durchsichtige Bilder, die du darüberlegst: einen Markttag und drei kleine Geschichten. Menschen und Tiere fehlen darin, die bringst du als Tokens mit. Die Umrisse vieler Häuser beruhen auf Daten von OpenStreetMap (© OpenStreetMap-Mitwirkende)."
    package: "200 Pixel je Feld, ohne Raster, mit und ohne Baumkrone, dazu Baumkrone und vier Szenen als eigene Bilder zum Darüberlegen"
    view: "Leer"
    scenes:
      - name: "Markttag"
        image: "markttag.webp"
        alt: "Der Platz am Markttag mit fünf Reihen Ständen, Kundschaft und Pferchen"
      - name: "Das Urteil"
        image: "das-urteil.webp"
        alt: "Eine Menschenmenge im Halbkreis vor einem Podest am Rathaus"
      - name: "Die Magd"
        image: "die-magd.webp"
        alt: "Ein offener Wagen auf der Straße, auf beiden Seiten drängen sich Menschen"
      - name: "Das Scheit"
        image: "das-scheit.webp"
        alt: "Zwei Holzstapel und ein Holzwagen, davor streitende Leute"
  - name: "Kristallhöhle"
    files: "kristallhoehle"
    image: "kristallhoehle-ansicht.webp"
    alt: "Die Höhle von oben: lange, gewundene Gänge im dunklen Fels, in der Mitte ein grüner See, überall helle Kristalle"
    system: "Das Schwarze Auge 5"
    size: "40 × 30 Felder"
    scale: "1 m"
    date: 2023-04-28
    text: "Eine Höhle mit einem See und ziemlich vielen Kristallen. Der Eingang liegt oben links im Gebüsch, von dort winden sich lange Gänge durch den Fels. Wer nur geradeaus läuft, ist eine Weile unterwegs.\n\nIn einer zweiten Fassung gibt es zwei versteckte Treppen, und darunter liegt ein altes Verlies. Dort kannst du mit durchsichtigen Bildern Türen und Geheimgänge öffnen, den Schatz verschwinden lassen und den Stern am Boden zum Leuchten bringen."
    package: "Höhle mit 200, Verlies und Kristalllicht mit 100 Pixeln je Feld, ohne Raster, dazu neun Bilder zum Darüberlegen"
    view: "Höhle"
    scenes:
      - name: "Kristalllicht"
        image: "kristallhoehle-licht.webp"
        alt: "Dieselbe Höhle in blauem Licht, die Kristalle leuchten"
      - name: "Treppen"
        image: "kristallhoehle-treppen.webp"
        alt: "Die Höhle mit zwei zusätzlichen Treppen, eine nördlich des Sees und eine weiter rechts"
      - name: "Verlies"
        image: "kristallhoehle-verlies.webp"
        alt: "Das Verlies von oben: gemauerte Räume und Gänge in blauem Dämmerlicht, unten zwei eingestürzte Stellen"
      - name: "Der Stern"
        image: "kristallhoehle-stern.webp"
        alt: "Ausschnitt aus dem Verlies: Die Tür zur Sternkammer steht offen, auf dem Boden leuchtet ein siebenzackiger Stern"
  - name: "Orkenlager"
    files: "orkenlager"
    image: "orkenlager-ansicht.webp"
    alt: "Das Orkenlager von oben: zwei Reihen Zelte um eine Feuerstelle, rechts ein Bach mit Furt, ringsum Wald"
    system: "Das Schwarze Auge 5"
    size: "40 × 25 Felder"
    scale: "1 m"
    date: 2023-05-12
    text: "Ein Lager im Wald, mit zwei Reihen Zelten, einem großen Zelt und einer Feuerstelle, auf der noch das Fleisch liegt. Am Weg stehen zwei Käfige. Der Weg führt durch eine Furt im Bach, und wo keine Bäume stehen, stecken angespitzte Pfähle im Boden.\n\nUnten links wird geschlachtet, das ist nichts für schwache Nerven. Orks und Gefangene musst du selbst mitbringen."
    package: "200 Pixel je Feld, ohne Raster, die Bäume als eigenes Bild zum Darüberlegen"
  - name: "Segelschiff"
    files: "segelschiff"
    image: "segelschiff-ansicht.webp"
    alt: "Ausschnitt aus dem Segelschiff: das Hauptdeck mit Ladeluke und Netzen, darüber das Segel am vorderen Mast"
    system: "Das Schwarze Auge 5"
    size: "16 × 35 Felder"
    scale: "1 m"
    date: 2024-08-08
    text: "Ein Zweimaster auf offener See. Vorn liegen Anker und Taue, in der Mitte die Ladeluke und der Niedergang, hinten steht das Steuerrad. Die Räume unter Deck gibt es nicht.\n\nSegel und Mastkörbe sind ein eigenes Bild und liegen im Paket. So kannst du sie einblenden, wenn jemand in den Mast klettert, und sie sind weg, wenn auf dem Deck gekämpft wird."
    package: "200 Pixel je Feld, ohne Raster, Segel und Mastkörbe als eigenes Bild zum Darüberlegen"
  - name: "Burg Finster"
    files: "burg-finster"
    image: "burg-finster-ansicht.webp"
    alt: "Ausschnitt aus Burg Finster: Bergfried, Haupthaus mit Schlafräumen und Küche, Schmiede und Burghof auf einem Felsen"
    system: "Das Schwarze Auge 5"
    size: "50 × 50 Felder"
    scale: "1 m"
    date: 2023-06-22
    text: "Eine Burg auf einem Felsen, mit Bergfried, Haupthaus, Schmiede und Stall. Im Haupthaus sind Küche, Speiseraum und Schlafräume eingerichtet, und um den Hof läuft ein Wehrgang. Außen an der Mauer hängt der Abtritt, wie sich das für eine Burg gehört.\n\nGanz fertig geworden ist die Karte leider nie, der Bergfried steht zum Beispiel noch leer. Benutzen kannst du sie trotzdem, und vielleicht überarbeite ich sie irgendwann."
    package: "100 Pixel je Feld, ohne Raster, das Dach des Bergfrieds als eigenes Bild zum Darüberlegen"
---

Ich baue Karten für Das Schwarze Auge 5, Dungeons & Dragons 5e und HeXXen 1733. Unter dem Namen steht jeweils, für welches Spiel eine gedacht war. Regeln stecken in keiner davon, du kannst sie also auch für etwas ganz anderes nehmen.

{{< callout type="warning" title="Du spielst bei mir mit?" >}}
Dann lade hier bitte nichts herunter. Auf den Karten sind auch Räume zu sehen, die ihr erst im Spiel finden sollt.
{{< /callout >}}

<!--more-->

## Welche Datei brauchst du?

- **Ohne Raster** ist für Foundry VTT und andere virtuelle Spieltische gedacht. Stell dort 140 Pixel je Feld ein, dann sitzt das Raster. Bei Burg Finster sind es 100. Wie groß ein Feld ist, steht bei jeder Karte. Wenn dein Spielsystem etwas anderes vorgibt, trag es in der Szene von Hand ein.
- **Mit Raster** passt, wenn du die Karte am Bildschirm zeigst und dein Programm kein eigenes Raster zeichnet.
- **Das Paket** enthält die Karte in voller Auflösung. Wie viele Pixel ein Feld dort hat, steht jeweils dabei.

Bei den meisten Karten liegt im Paket ein zweites Bild mit dem, was über den Köpfen ist, also Bäume, Segel oder ein Dach. In Foundry kommt es als Tile über die Karte. Mit der Einstellung „Radial“ wird es rund um die Figuren durchsichtig.

## Was du damit machen darfst

Du darfst die Karten kostenlos in deiner Runde benutzen. Bitte verkaufe sie nicht und schneide keine einzelnen Teile aus. Wenn du sie jemandem weitergeben willst, schick am besten den Link zu dieser Seite.

Alle Karten bestehen aus Grafiken von [Forgotten Adventures](https://www.forgotten-adventures.net/) (*maps were created using assets from Forgotten Adventures*). Stadthaus, Badhaus und Marktplatz habe ich mit Claude Code zusammengesetzt, die anderen vier vorher von Hand. Bei Forgotten Adventures hat niemand sie geprüft oder empfohlen. Sie stehen deshalb **nicht unter CC BY 4.0**, es gilt die [Lizenz von Forgotten Adventures](https://www.forgotten-adventures.net/info/). Menschen und Tiere fehlen in den Dateien zum Herunterladen, weil für Figuren strengere Regeln gelten.

Beim Marktplatz beruhen die Umrisse vieler Häuser auf Daten von OpenStreetMap, [© OpenStreetMap-Mitwirkende](https://www.openstreetmap.org/copyright).

Das Schwarze Auge, Dungeons & Dragons und HeXXen 1733 sind Marken ihrer Verlage. Das hier ist ein privates, nicht kommerzielles und nicht offizielles Fanprojekt. Für HeXXen 1733 gilt die [Fan-Richtlinie](https://ulisses-spiele.de/fan-richtlinie/) von Ulisses Spiele.

Wie Stadthaus, Badhaus und Marktplatz entstanden sind, steht in der Reihe [Battlemaps](/series/battlemaps/).
