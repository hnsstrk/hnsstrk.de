---
title: "Ein Programm für Stream Deck und Razer unter Linux"
date: 2026-12-30T21:48:58+01:00
draft: true
description: "Stream Deck, Tastenfelder und Licht steuerten bei mir mehrere eigene Basteleien. Jetzt macht das ein Programm namens Fingerzeig. Ein Rundgang."
tags: ["fingerzeig", "streamdeck", "razer", "linux", "kde-plasma", "rust", "mcp", "claude-code"]
categories: ["KI und Technik"]
series: ["Stream Deck"]
featured_image: "fingerzeig-belegung.webp"
---

Links neben meiner Tastatur liegt ein Orbweaver Chroma, ein beleuchtetes Tastenfeld von Razer, und dahinter steht ein Stream Deck XL mit 32 Tasten, die kleine Bildschirme sind. Für beide hatte ich mir etwas Eigenes bauen lassen: [einen Fork für das Stream Deck](/blog/streamdeck-fork/), also eine eigene Fassung des Deck-Programms, und [einen Dienst für die Tastenfelder](/blog/tartarus-keypad/). Dazu kamen über sechzig kleine Skripte, unter anderem für [das Licht im Rechner](/blog/rgb-beleuchtung/).

<!-- AUTOR: Was hat dich an dem Nebeneinander genervt? Ein bis zwei Sätze, möglichst wörtlich. -->

Inzwischen steckt das in einem einzigen Programm. Es heißt Fingerzeig und hat die Oberfläche für das Stream Deck ebenso abgelöst wie die Software für die beiden Tastenfelder, Tartarus und Orbweaver.

![Fenster von Fingerzeig: links die Liste der Geräte, in der Mitte der gezeichnete Orbweaver mit farbig leuchtenden, beschrifteten Tasten, rechts die Einzelheiten zur ausgewählten Taste 18, Kopieren](fingerzeig-belegung.webp "Das Hauptfenster. Belegung und Zahlen sind auf allen Bildern Beispiele.")

## Zwei Programme für dieselbe Aufgabe

Der Fork und der Dienst waren unabhängig voneinander entstanden, konnten aber inzwischen fast dasselbe. Beide legten Befehle auf Tasten, beide zählten jeden Druck, und beide zeigten an, ob gerade etwas läuft. Nur taten sie es mit verschiedenen Dateien, verschiedenen Oberflächen und eigenen Zählungen.

Wo sie zusammenarbeiten sollten, wurde es umständlich. Für „Lage“, eine Übersicht meiner KI-Agenten auf dem Stream Deck, musste der Dienst der Tastenfelder seine Bilder an das Deck-Programm schicken, und das brauchte dafür zwei zusätzliche Befehle. Das Licht lief noch einmal getrennt davon über eigene Skripte.

In Fingerzeig steht jede Funktion nur einmal in einer Bibliothek und lässt sich von dort auf eine Taste legen. Belegung und Licht ändert allein ein Dienst im Hintergrund. Das Fenster, die Kommandozeile und die KI-Programme benutzen alle denselben Zugang zu ihm, eine Korrektur gilt also überall.

## Umgezogen in zwei Tagen

Fingerzeig ist neu geschrieben, in [Rust](https://www.rust-lang.org/) und mit [Kirigami](https://develop.kde.org/frameworks/kirigami/), den Bausteinen von KDE für Oberflächen. So ist auch [Denkzettel](/blog/denkzettel-rust-werkzeugkasten/) gebaut. Geschrieben hat es Claude Code mit mehreren Agenten. Ich habe entschieden, was hineinkommt, und am Gerät ausprobiert, ob es stimmt. Das erste Muster für die Oberfläche habe ich abgelehnt, gebaut wurde nach dem zweiten.

Den Plan habe ich am Vormittag des 29. Dezember freigegeben, am späten Abend liefen Orbweaver und Stream Deck über das neue Programm. Am Tag darauf folgte das Licht. Zuerst sah Fingerzeig den alten Programmen nur zu, ohne ein Gerät anzufassen. Danach bekam es eines nach dem anderen, und zurück zu den alten geht es mit einem Befehl. Die 185 belegten Tasten des Stream Decks und die alten Klickzahlen sind mit umgezogen.

| Vorher | Seit dem Umzug |
|---|---|
| Fork von [streamdeck-linux-gui](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui) | abgelöst |
| Python-Dienst für Tartarus und Orbweaver | abgelöst |
| [MCP-Server für das Stream Deck](/blog/streamdeck-mcp/) | abgelöst, Fingerzeig bringt einen eigenen mit |
| Skripte für Updates, Scanner, Lampen und Wetter | laufen weiter und melden ihren Stand an Fingerzeig |
| [OpenRazer](https://openrazer.github.io/) | bleibt, darüber leuchten die Geräte von Razer |
| [OpenRGB](https://openrgb.org/) | bleibt, darüber leuchten Kühler, Arbeitsspeicher und Mainboard |

Ganz weg ist also nicht alles, und das soll es auch nicht sein. Ohne OpenRazer und OpenRGB bliebe es bei mir dunkel, und auf dem Original von streamdeck-linux-gui hat mein Deck monatelang gearbeitet. Die beiden alten Programme sind abgeschaltet, aber noch installiert, falls ich zurück muss.

## Eine Taste neu belegen

Im Fenster stehen links die Geräte, die gerade angeschlossen sind. Jedes ist so gezeichnet, wie es auf dem Tisch liegt, und leuchtet im Bild in denselben Farben.

Um eine Taste zu ändern, suche ich die Funktion in der Bibliothek und ziehe sie mit der Maus auf ihren neuen Platz. Wenn sie dort ungünstig liegt, zum Beispiel neben einer Taste mit fast derselben Farbe, warnt das Programm. Mit „Rückgängig“ ist die alte Belegung wieder da. Früher hieß das bei den Tastenfeldern: Textdatei öffnen und die richtige Zeile suchen.

## Der Orbweaver öffnet etwas auf dem Stream Deck

Das Stream Deck steht zwischen Tastatur und Monitor, und ganz bequem komme ich dort nicht hin. Auf dem Orbweaver liegt die linke Hand dagegen sowieso.

Deshalb öffnet in meiner Alltagsbelegung die Taste 12 des Orbweavers auf dem Stream Deck die „Lage“. Dort steht dann, welcher KI-Agent auf mich wartet, welcher fertig ist und welcher noch arbeitet. Ein Druck auf einen davon holt sein Fenster nach vorn, ein zweiter Druck auf die 12 schließt die Übersicht wieder. Mit dem Steuerkreuz unter dem Daumen blättere ich außerdem durch die Seiten des Decks, die im Fenster oben als Reiter stehen.

![Das gezeichnete Stream Deck XL im Fenster: vier Reihen mit je acht Tasten für Programme, Diktat, Licht, Musik und Wartung, darüber die Seiten Start, KI und Medien](fingerzeig-stream-deck.webp "Eine Startseite, wie sie aussehen könnte")

Die Taste 12 gab es im alten Dienst auch schon. Neu ist, dass dafür nicht mehr zwei Programme miteinander reden müssen. Es geht auch andersherum: Die Lichttasten auf dem Stream Deck färben den Orbweaver mit um, sofern er gerade ein Theme zeigt.

## Ein Theme für alle Geräte

Ein Theme ist hier ein Farbverlauf, der über alle Geräte läuft. Einige heißen nach Monden des Jupiters, Io ist zum Beispiel orange und Amalthea rot. Ein Klick färbt Tastatur, Maus, Mauspad, Kühler und Arbeitsspeicher zusammen um, und eigene Farben kann ich auch mischen.

![Der Orbweaver leuchtet in einem Verlauf von Grün über Blau nach Violett, rechts steht die Auswahl der Themes, gewählt ist Nordlicht](fingerzeig-themes.webp "Der Schalter für „Arbeit“ und „Theme“ steht rechts oben.")

Bei den Tastenfeldern ist das allerdings Geschmackssache, denn dort haben die Farben eine Aufgabe: Sie zeigen, was auf den Tasten liegt. Deshalb gibt es einen Schalter. In „Arbeit“ leuchtet die Belegung, in „Theme“ macht das Tastenfeld beim Verlauf mit.

## Wenn der Bildschirm gesperrt ist

Bei gesperrtem Bildschirm lösen Orbweaver und Stream Deck nichts mehr aus. Das Deck wird dann zur Klappanzeige, wie man sie von alten Bahnhöfen kennt.

![Vorschau des gesperrten Stream Decks: Auf roten Klappen steht über drei Reihen groß „1 KI FRAGT“, darunter klein die Zahl der Aufgaben und das Wetter](fingerzeig-klappanzeige.webp "Die Vorschau im Fenster zeigt, was bei gesperrtem Bildschirm auf dem Deck stünde.")

Sie beantwortet mir aus der Entfernung nur eine Frage: Muss ich an den Rechner? Wartet ein KI-Agent auf eine Antwort, füllt das drei der vier Reihen. Eilt nichts, stehen dort klein die Aufgaben für heute und das Wetter. Namen und Texte erscheinen nicht, nur Art und Anzahl.

## Welche Tasten ich wirklich benutze

Gezählt haben schon die Vorgänger, und beim Stream Deck hatte mir die Statistik gezeigt, dass jeder dritte Druck fürs Blättern draufging. Jetzt sehe ich die Zahlen direkt auf dem gezeichneten Gerät. Je öfter ich eine Taste drücke, desto kräftiger ist sie eingefärbt, wahlweise für 7, 30 oder 90 Tage.

![Der Orbweaver mit einer Zahl auf jeder belegten Taste, Kopieren und Einfügen sind am hellsten eingefärbt, rechts eine Rangliste und darunter, was nie gedrückt wurde](fingerzeig-nutzung.webp "Rechts unter der Rangliste steht, was nie gedrückt wurde.")

## Eine KI darf umbauen, aber nicht alles

Über [MCP](https://modelcontextprotocol.io/), die Schnittstelle zwischen KI und Programmen, können Claude Code und andere KI-Programme fast alles, was auch im Fenster geht. Ich kann also schreiben, dass zwei Tasten tauschen sollen, und es passiert.

Verschieben, Umbenennen und Umfärben gilt sofort, wird gemeldet und lässt sich zurücknehmen. Bei einem neuen Befehl ist das anders: Dann öffnet Fingerzeig ein Fenster, zeigt mir den Befehl im vollen Wortlaut und wartet auf meinen Klick. Ohne Antwort gilt nach einer Minute „Nein“.

## Das Logo

Der Name meint den Finger auf der Taste und zugleich den Hinweis, den sie gibt. Im Logo zeigt eine Hand diesen Finger, mit grünem Nagel. Ja, es ist der Mittelfinger :-)

![Logo von Fingerzeig: eine weiße Hand mit gestrecktem Mittelfinger und grünem Nagel](fingerzeig-logo.webp "Im Fenster steht es oben links neben dem Namen.")

Neben der Uhr hat er sogar eine Aufgabe. Solange Fingerzeig pausiert und die Tasten wie ab Werk arbeiten, ist er eingeklappt. Wartet ein Hinweis, erscheint daneben ein grüner Punkt.

## Was nicht geklappt hat und was fehlt

Das Drehrad meiner Tastatur ist abgeschaltet. Es regelt die Lautstärke, springt beim Drehen aber in beide Richtungen: Aus rund 16 Rasten wurden bei einer Messung 42 Schritte. Claude Code hat dafür einen Filter gebaut, der die falschen Schritte aussortieren soll. Am Gerät hat er nicht geholfen, deshalb steht das Rad vorerst auf „Aus“. Ob eine Reinigung mehr bringt, muss ich noch ausprobieren.

Bei der Maus hat dieselbe Idee funktioniert. Ihr Rad ließ sich so leicht drücken, dass dabei ungewollt Text eingefügt wurde. Jetzt zählt ein Druck erst nach 150 Millisekunden.

Im Bau sind gerade zwei Dinge: eigene Belegungen für jedes Tastenfeld, denn bisher teilen sich Orbweaver und Tartarus eine, und eine Taste auf dem Stream Deck, die das Mikrofon stumm schaltet. Die normalen Tasten von Tastatur und Maus kann Fingerzeig noch nicht belegen, dort steuert es bisher vor allem das Licht.

Zugeschnitten ist das Ganze auf KDE Plasma und auf die Geräte, die hier stehen. Ob ich den Quelltext veröffentliche, überlege ich noch.

<!-- AUTOR: Was hat dich überrascht? Ein bis zwei Sätze, möglichst wörtlich. -->

<!-- AUTOR: Würdest du es wieder so machen, und wem würdest du abraten? Passt als vorletzter Absatz. -->

Ob es sich so wirklich leichter pflegen lässt, zeigt sich erst, wenn das nächste Gerät dazukommt oder etwas kaputtgeht. Dafür ist ein Tag Alltag zu wenig. Die alten Programme dürfen deshalb noch ein bisschen bleiben …
