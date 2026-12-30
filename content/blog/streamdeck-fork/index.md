---
title: "Stream Deck nach Tastenstatistik umgebaut"
date: 2026-12-20T14:23:56+01:00
draft: false
description: "Was die Tastenstatistik über mein Stream Deck verraten hat, was ich daraufhin umgebaut habe und warum es dafür einen eigenen Fork gibt."
tags: ["streamdeck", "linux", "fork", "claude-code", "automation", "erfahrungsbericht"]
toc: true
featured_image: "icons-vorher-nachher.webp"
featured_alt: "Acht Tasten im Vergleich: oben die alten Icons in gemischten Stilen, unten die neuen im gemeinsamen Stil"
categories: ["KI und Technik"]
series: ["Stream Deck"]
---

Seit August zählt mein Stream Deck mit, welche Tasten ich drücke. Das hatte ich [beim letzten Umbau](/blog/streamdeck-follow-up/) eingerichtet, damit beim nächsten Mal Zahlen entscheiden und nicht mein Gefühl. Jetzt habe ich nachgesehen: Jeder dritte Tastendruck ging fürs Blättern drauf.

<!--more-->

## Was die Zahlen sagen

Den August habe ich nicht mitgerechnet. Damals kamen 895 Drücke zusammen, aber vermutlich viele davon beim Bauen und Testen. Vom 1. September bis zum 20. Dezember waren es noch 304, verteilt auf 42 Tage.

97-mal habe ich einen Screenshot gemacht oder ein Fenster dafür ausgewählt. 101-mal habe ich geblättert. Die dritte Seite habe ich 25-mal geöffnet und 19-mal nach spätestens 30 Sekunden wieder verlassen. Meist lag sie wohl nur auf dem Weg zu einer anderen.

Von 115 belegten Tasten habe ich 43 seit dem 1. August kein einziges Mal gedrückt. Dazu gehören die Taste für das tägliche Journal und 15 der 17 Tasten, mit denen ich Aufnahmen in REAPER steuern kann. Über genau diese Tasten habe ich im August noch einen ganzen Absatz geschrieben.

## Vier Seiten statt Umwege

Rausgeworfen habe ich trotzdem keine Taste. Das Problem war ja weniger, dass es die seltenen gibt, sondern dass sie beim Blättern im Weg lagen.

Es gibt jetzt vier Hauptseiten: Alltag, Werkstatt, Rollenspiel und Web. Was ich oft brauche, liegt auf der ersten. Die Seiten für Wetter, Scanner, Licht und Aufnahmen tauchen beim Blättern nicht mehr auf. Ich öffne sie über eigene Tasten, die man an einem kleinen Ordnerzeichen erkennt.

![Vier Stream-Deck-Seiten untereinander: Alltag mit Programmen, Updates und Screenshots, darunter Werkstatt, Rollenspiel und Web. Unten rechts sitzen auf jeder Seite Zurück, Seitenzahl und Weiter.](seiten.webp "Die vier Hauptseiten, nachgezeichnet aus der echten Belegung. Die Namen meiner Rollenspielwelten sind ersetzt, Datumsangaben weggelassen.")

Ein paar Tasten kamen auch dazu. Eine davon startet alle Updates nacheinander: erst das System, dann meine Werkzeuge, zum Schluss die Pakete aus dem AUR, der Paketsammlung der Arch-Nutzer. Auf die Idee kam ich durch die Statistik. An 11 von 13 Tagen, an denen ich die Werkzeuge aktualisiert habe, lief auch ein Systemupdate.

Die sechs neuen Tasten für Notizen und Diktate lagen zuerst auf der Startseite. Die war damit sofort wieder so voll wie im Juli. Jetzt haben sie ihre eigene Seite.

## Warum es einen Fork gibt

Das Deck läuft bei mir mit [streamdeck-linux-gui](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui), Version 4.1.5. Für den Umbau fehlten mir darin ein paar Funktionen. Hintergrundfarben konnte ich nur von Hand im Fenster einstellen, und meine Skripte erfuhren nicht, ob ein Befehl geklappt hatte.

Neue Funktionen nimmt das Projekt aber nicht mehr an, es ist seit April 2024 [im Wartungsmodus](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui/discussions/203). Fehler werden weiterhin behoben. Einen habe ich im September selbst gemeldet, im Oktober war er weg.

Als Alternativen empfiehlt das Projekt StreamController und OpenDeck. Ich habe mir beide Projekte angesehen, ohne sie zu installieren. StreamController ist noch in der Beta-Phase. Bei OpenDeck gab es einen Fehler unter KDE, dessen Korrektur noch in keiner fertigen Version steckte (Stand Dezember 2026). Und umziehen müsste ich mit über hundert Tasten.

Also wollte ich die fehlenden Funktionen selbst nachrüsten, in Ruhe, am Dienstag. Elf Minuten später lief die erste Fassung.

Das war ein Skript, das dem Programm beim Start die neuen Befehle mitgab. Anfangs zeichnete das Deck damit überhaupt nichts mehr, obwohl der Dienst lief und keinen Fehler meldete. Zwei Programmteile wurden in der falschen Reihenfolge geladen. Das war schnell behoben, aber das Skript hing von Interna ab, die sich mit jedem Update ändern können.

Eine gute Stunde später gab es deshalb einen Fork, also [eine eigene, öffentliche Fassung des Programms](https://github.com/hnsstrk/streamdeck-linux-gui-fork). Den Code hat Claude Code geschrieben, nicht ich. Das steht auch ganz oben in der README. Ich habe gesagt, was ich brauche, und entschieden, was davon reinkommt.

## Viele Tasten auf einmal

Am meisten bringt mir der Befehl `SET_BUTTONS`. Vorher mussten meine Skripte jede Änderung einzeln schicken, also Text, Farbe und Icon für jede Taste. Nach jedem Befehl hat das Programm gespeichert und neu gezeichnet. Jetzt nimmt es eine ganze Liste entgegen:

```bash
streamdeckc --action SET_BUTTONS <<'EOF'
[
  {"page": 0, "button": 3, "text": "Mail", "background_color": "#8b1a1a", "font_size": 18},
  {"page": 0, "button": 4, "text": "Musik", "switch_page": 2}
]
EOF
```

Ist ein Eintrag falsch, ändert sich nichts, und das Skript bekommt eine Fehlermeldung. Meine Wetterseite mit 30 Kacheln war vorher nach 2,6 Sekunden fertig, jetzt nach 0,33. Den Befehl gibt es nur im Fork, nicht im Original.

Auch das Blättern ist einfacher geworden. Früher musste in jedem Pfeil die Zielseite stehen. Kam eine Seite dazu, durfte ich die Pfeile von Hand ändern. Jetzt gibt es Tasten für „nächste Seite“, „vorige Seite“ und „zurück“, und eine neue Seite reiht sich von selbst ein.

## Tasten zeigen ihr Ergebnis

Ob ein Update geklappt hatte, stand bisher nur in einer Benachrichtigung, und die verschwand nach ein paar Sekunden. Jetzt sehe ich es auf der Taste. Dort steht das Datum des letzten erfolgreichen Laufs. Ist etwas schiefgegangen, wird sie rot. Gelb bedeutet: Es ist fertig, aber ich sollte mir das Ergebnis ansehen.

![Fünf Tasten mit Zuständen: Pacman mit Datum auf Schwarz, AUR Update rot, Repo Update gelb, eine Küchenlampe mit 45 Prozent und dieselbe Lampe grau mit Fragezeichen](zustaende.webp "So sehen die Zustände aus, hier mit erfundenen Werten")

Die Tasten für die Philips-Hue-Lampen zeigen Farbe und Helligkeit. Sind die Lampen nicht erreichbar, wird die Taste grau und bekommt ein Fragezeichen. So verwechsle ich das nicht mit „aus“.

Einen Haken hat das: Die Tasten fragen den Zustand nicht ständig ab, das wollte ich nicht. Macht jemand das Licht am Schalter an, zeigt das Deck bis zum nächsten Auffrischen noch den alten Stand.

## Neue Icons und ein Wetterpanorama

Meine Icons stammten aus verschiedenen Quellen. Einige kamen von KDE, andere hatte ich selbst erstellt, und bei manchen lief der Text quer durchs Bild.

![Acht Tasten im Vergleich: oben die alten Icons in gemischten Stilen, teils vom Text überdeckt, unten die neuen im gemeinsamen Stil mit weißen Körpern, dunkler Kontur und einer Farbe je Gruppe](icons-vorher-nachher.webp "Oben die alten Icons, unten die neuen")

Die 90 neuen Motive folgen gemeinsamen Regeln: helle Flächen, dunkle Kontur, eine Farbe je Gruppe und unten Platz für den Text. Ein Skript erzeugt sie alle, damit auch das nächste Icon dazu passt. Nur die Logos fremder Programme bleiben, wie sie sind.

Die Wetterseite habe ich ebenfalls neu gestalten lassen. Die acht Tasten für die nächsten Stunden ergeben zusammen eine Landschaft, deren Horizont der Temperaturkurve folgt. Die Bäume passen zur Jahreszeit, und Schnee liegt nur, wenn Schneefall gemeldet ist. Die Wettersymbole beruhen auf den [Meteocons](https://github.com/basmilius/meteocons) von Bas Milius.

![Oben die ganze Wetterseite an einem Dezembertag mit 32 Kacheln, darunter vier Stundenreihen: Frühling mit Apfelblüte, Sommer mit grünen Bäumen, Herbst mit buntem Laub und Winter mit Schnee](wetter-jahreszeiten.webp "Oben ein echter Dezembertag, darunter vier nachgestellte Jahreszeiten")

## Was noch offen ist

Der Fork macht auch Arbeit. Kommt eine neue Version des Originals heraus, muss ich das selbst mitbekommen und die Änderungen übernehmen. 297 automatische Tests laufen durch, allerdings mit einem simulierten Deck.

Wer den Fork ausprobieren möchte, kann das gern tun. Support gibt es dafür nicht. Dem Betreuer des Originals habe ich [kurz Bescheid gegeben](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui/discussions/256).

Auf der Liste steht weiter die Anbindung über MCP, eine Schnittstelle zwischen KI und Programmen. Im August hatte ich geschrieben, dass Elgato dafür einen Server liefert. Das stimmt, er läuft aber nur unter Windows und macOS. Für Linux müsste ich einen eigenen bauen lassen.

*Nachtrag vom 26. Dezember 2026: Den gibt es inzwischen. Wie er entstanden ist und wie man so etwas selbst baut, steht in [Stream Deck über MCP steuern](/blog/streamdeck-mcp/).*

Der Umbau selbst ist erst ein paar Stunden alt. Einen echten Scan und eine Rollenspielsitzung hat er noch vor sich. Ob ich jetzt wirklich weniger blättere, sehe ich dann in einem Vierteljahr. Gezählt wird weiter …

*Nachtrag vom 30. Dezember 2026: Mein Stream Deck läuft inzwischen mit Fingerzeig, einem eigenen Programm, das auch meine Tastenfelder und das Licht steuert. Der Fork ist damit abgelöst, wie es dazu kam, steht in [Ein Programm für Stream Deck und Razer unter Linux](/blog/fingerzeig-input-devices-linux/).*
