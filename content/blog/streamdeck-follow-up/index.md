---
title: "Stream Deck nach vier Wochen"
date: 2026-08-06T22:46:25+02:00
draft: false
description: "Vier Wochen nach dem Kontext-Layout: drei Hauptseiten mit Luft, ein Update-Knopf, eine Nutzungsstatistik – und rotes Licht in den Kinderzimmern."
tags: ["streamdeck", "linux", "kde-plasma", "claude-code", "automation", "follow-up"]
featured_image: ""
categories: ["KI und Technik"]
series: ["Stream Deck"]
---

Ein Druck auf eine Taste, und das Licht in beiden Kinderzimmern springt auf volles Rot. Kopfhörer auf, Musik laut – da dringt kein Rufen durch, aber rotes Licht sieht man auch mit geschlossenen Augen. Die beiden wissen dann: Papa möchte etwas.

„Kinder rufen“ heißt die Taste, und sie ist die beste, die seit dem [Umbau des Stream Decks](/blog/streamdeck-kontext-layout/) vor vier Wochen dazugekommen ist. Damals gab es ein Layout nach Arbeitskontexten, eigene Icons, fertig. Dachte ich. Ein Deck mit 32 Tasten ist aber offenbar wie ein leeres Regal – es füllt sich von selbst.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Die Aufteilung der Seiten gilt nicht mehr. Im Dezember habe ich sie [neu verteilt](/blog/streamdeck-fork/), weil die Statistik etwas anderes sagte als mein Gefühl.
{{< /callout >}}

## Die große Umverteilung

Das Kontext-Layout vom Juli hatte einen eingebauten Konstruktionsfehler: Fast alles lag auf einer einzigen Seite, und die war voll. Anfang August wurde deshalb umverteilt. Der Alltag blieb auf der ersten Seite – die KI-Läufe oben, darunter eine ganze Browser-Reihe, der Wissens-Block mit Obsidian, Journal und Mail, unten Screenshots und System. Sogar Vergissmeinnicht, meine eigene Taskwarrior-Oberfläche, hat dort inzwischen eine Taste.

Die Entwicklung ist dagegen komplett auf die zweite Seite umgezogen, RPG und Audio haben die dritte bekommen. Dort liegt jeweils eine einzige Reihe Tasten, der Rest bleibt bewusst frei. Man findet eine Taste schneller, wenn nicht jede Position belegt ist. Navigiert wird über feste Pfeile unten rechts, auf jeder Seite an derselben Stelle.

![Drei Stream-Deck-Seiten übereinander: die volle Alltagsseite, darunter die luftige Entwicklungs-Seite und die RPG/Audio-Seite](streamdeck-drei-seiten.png "Die drei Hauptseiten, gerendert aus der Live-Konfiguration")

Die Absprünge zu den Spezialseiten wohnen bei ihren Gruppen: Lichtsteuerung und Wetter bei den System-Tasten, die REAPER-Fernsteuerung bei der RPG-Gruppe. Die Spezialseiten selbst sind eigene kleine Welten.

Das Wetter-Dashboard zeigt 30 Daten-Kacheln auf einen Blick: die aktuellen Werte, den heutigen Tag, die Nacht im Stundentakt und sechs Tage Vorschau. Die Licht-Seite versammelt die Raumtasten samt Wohnzimmer-Szenen und Reglern für Helligkeit und Farbtemperatur, und auch „Kinder rufen“ liegt hier.

Die Ultraschall-Seite steuert mit 18 Tasten Aufnahmen in REAPER: Marker setzen, Ansichten wechseln, Soundcheck. Der Kunstgriff steckt darunter. Anfangs schickten die Tasten simulierte Hotkeys, und die landen prinzipbedingt immer beim fokussierten Fenster – während einer Rollenspielsitzung liegt REAPER aber grundsätzlich im Hintergrund, die Tastendrücke trafen also alles Mögliche, nur nicht die Aufnahme. Jetzt sprechen die Tasten REAPERs Web-Fernsteuerung direkt per HTTP an, und die Aktion kommt an, egal welches Fenster gerade den Fokus hat. Einen Marker setzen, ohne das Spiel zu unterbrechen – genau dafür ist die Seite da.

![Drei Spezialseiten übereinander: Wetter-Dashboard mit Datenkacheln, Licht-Seite mit Raum- und Szenentasten, REAPER/Ultraschall-Seite mit Marker-Tasten](streamdeck-spezialseiten.png "Die drei Spezialseiten, gerendert aus der Live-Konfiguration")

Wie schon im Juli reichte es nicht, die Tasten zu verschieben. Die Helfer-Skripte, die Positionen kennen, mussten alle mitziehen.

## Neue Knöpfe

Bei den Tasten selbst kamen ein paar Arbeitstiere dazu. Der Update-Knopf aktualisiert die komplette Werkzeugkette in einem Rutsch – Antigravity, Codex, Claude Code, die globalen npm-Pakete und Hermes. Das ist genau die Sorte Pflege, die man sonst monatelang aufschiebt, weil sie aus fünf einzelnen Befehlen besteht. Ein ComfyUI-Knopf startet die lokale Bildgenerierung, und hinter den RPG-Audio-Tasten repariert ein systemd-Service bei Bedarf selbstständig das Audio-Routing.

Für lange KI-Läufe zeigt außerdem eine kleine Qt-Anwendung den Fortschritt dauerhaft an, weil flüchtige Benachrichtigungen zuverlässig übersehen werden.

„Kinder rufen“ ist dagegen ganz simpel. Falls die Lampen-Bridge nicht antwortet, meldet sich das Deck – sonst stünde ich da und wartete auf eine Reaktion, die nie angefordert wurde.

Die Kinder haben das System sofort verstanden. Ob sie es gut finden, ist eine andere Frage.

## Messen statt raten

Die dritte Baustelle ist unsichtbar: Seit Anfang August schreibt jeder Tastendruck einen Zeitstempel in eine Datenbank. Die Frage dahinter ist einfach – welche Tasten werden wirklich gedrückt, welche nie? Beim Juli-Umbau habe ich nach Gefühl sortiert; beim nächsten sollen Zahlen entscheiden, welche Knöpfe bleiben, welche wandern und welche fliegen.

Die Statistik ist ausdrücklich ein Werkzeug für später. Noch sammelt sie nur, denn eine Woche reicht für so eine Entscheidung nicht.

## Was danach kam

*Nachtrag vom 26. Dezember 2026: An dieser Stelle stand ein Plan. Elgato liefert einen MCP-Server, also eine Schnittstelle, über die Claude Code das Deck direkt steuern könnte. Der läuft aber nicht unter Linux. Inzwischen habe ich [einen eigenen](/blog/streamdeck-mcp/).*

Das Regal ist ja auch noch nicht ganz voll.
