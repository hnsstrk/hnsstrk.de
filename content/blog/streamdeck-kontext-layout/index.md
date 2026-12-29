---
title: "Ein Stream Deck für Claude Code"
date: 2026-07-10T19:54:37+02:00
draft: false
description: "Ein Stream Deck XL unter Linux startet meine Läufe mit Claude Code. Im Juli habe ich die Tasten danach sortiert, woran ich gerade arbeite, und dabei gemerkt, was alles an ihrer Position hängt."
tags: ["streamdeck", "linux", "kde-plasma", "claude-code", "skill", "automation", "svg", "karpathy-principles"]
toc: true
featured_image: ""
categories: ["KI und Technik"]
series: ["Stream Deck"]
---

Ich kopiere die Adresse eines YouTube-Videos und drücke eine Taste. Solange Claude Code das Video auswertet, steht auf der Taste ein roter Punkt, und am Ende liegt in Obsidian eine fertige Notiz.

Die Taste gehört zu einem Stream Deck XL, einem Tastenfeld mit 32 Tasten, von denen jede ihr eigenes Bild zeigt. Neue Tasten waren darauf immer auf dem nächsten freien Platz gelandet. Im Juli habe ich deshalb mit Claude Code umgeräumt, und dabei kam heraus, dass eine Taste mehr ist als ein Bild an einer Stelle.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Diese Belegung gibt es nicht mehr. Im Dezember habe ich nach vier Monaten Statistik [noch einmal umgeräumt](/blog/streamdeck-fork/). Geändert wird das Deck heute über einen [MCP-Server](/blog/streamdeck-mcp/) statt über die JSON-Datei. Dort steht auch, wie man das nachbaut.
{{< /callout >}}

{{< tldr >}}
Tasten, die einen langen KI-Lauf starten, brauchen ein Skript, das sofort zeigt, dass etwas passiert. Dieses Skript kennt die Position der Taste. Wer die Taste verschiebt, muss es deshalb mit ändern.
{{< /tldr >}}

## Warum manche Tasten ein Skript brauchen

Das Deck läuft bei mir unter CachyOS mit [streamdeck-linux-gui](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui). Die ganze Belegung stand damals in einer einzigen Datei, `~/.streamdeck_ui.json`, die auch ein Skript bearbeiten kann.

Viel gehört zu einer einfachen Taste nicht. Sie startet ein Programm oder schickt ein Tastenkürzel, und ob das geklappt hat, sehe ich an dem Fenster, das aufgeht.

Bei der [YouTube-Analyse](/blog/youtube-skill-evolution/) oder der Auswertung meiner Trainingsdaten geht aber erst einmal kein Fenster auf. Wenn nach dem Druck nichts zu sehen ist, drückt man noch einmal und startet den teuren Lauf doppelt. Deshalb liegt hinter jeder KI-Taste ein Skript, das sofort eine Benachrichtigung zeigt und den roten Punkt setzt. Es nimmt ihn auch dann wieder weg, wenn der Lauf abstürzt, und trägt den Lauf in mein Journal ein. Die YouTube-Analyse hat zwölf Schritte und dauert so lange, dass sie statt der flüchtigen Benachrichtigungen ein eigenes kleines Fenster mit einem Fortschrittsring bekommen hat.

## Der Anlass war eine fehlende Taste

Meine Tastatur hat keine Print-Taste. Bildschirmfotos macht unter KDE das Programm Spectacle, und weil sich das auch über Befehle bedienen lässt, bekam das Deck drei Tasten dafür:

```bash
spectacle -r        # Rechteckauswahl aufziehen
spectacle -a        # aktives Fenster, sofort
spectacle -u -w     # wartet auf Mausklick, nimmt das angeklickte Fenster
```

Bei der dritten drücke ich die Taste, klicke das gewünschte Fenster an, und das Bild ist gemacht. Die zweite fotografiert das Fenster, in dem ich gerade arbeite, denn ein Druck auf das Deck ändert nicht, welches Fenster vorn ist.

## Claude Code sieht sich seine Icons an

Drei neue Tasten brauchten drei Icons, und daraus wurde gleich ein ganzer Satz. Programme behalten ihr Logo, weil man es sofort erkennt. Alle anderen Tasten bekamen gezeichnete Icons mit einfachen Formen und kräftigen Farben, die sich nach der Funktion richten. Zwölf davon hat Claude Code an einem Tag gezeichnet.

Ein Icon ist hier eine SVG-Datei, also Text, der Formen beschreibt. Ob das Ergebnis gut aussieht, steht nicht darin. Claude Code hat deshalb aus jeder Datei ein Vorschaubild auf schwarzem Grund gemacht und es sich angesehen. Dafür nahm es CairoSVG, dieselbe Bibliothek, mit der auch das Deck-Programm seine Icons zeichnet.

Beim orangefarbenen Fenster fiel so auf, dass der halbdurchsichtige Rand auf Schwarz bräunlich und matschig wirkt. Eine Korrektur später war er goldgelb. Geprüft wird auf diese Weise auch in meiner [Recherche-Pipeline](/blog/pipeline-haerten-tooling/), dort allerdings Text.

## Sortiert nach dem, woran ich arbeite

![Stream Deck XL, erste Seite: vier Reihen mit KI-Läufen, Entwicklung, Wissen und Web, Screenshots und System, mit farbigen Icons und Programmlogos](streamdeck-layout.png "Das Layout vom Juli, gerendert aus der echten Belegung")

Oben liegen die KI-Läufe und die KI-Programme, darunter Terminal und Editoren. In der dritten Reihe stehen meine Notizen neben Browser und Mail, ganz unten Screenshots und System. Auch die Spalten passen zusammen: Antigravity liegt über der Antigravity IDE, und AI Setup über Ghostty, weil beides Arbeit im Terminal ist.

Zwei Tasten flogen raus. Die eine schaltete Open WebUI ein und aus, dessen Container es längst nicht mehr gab, die andere startete Firefox, den ich nicht mehr benutzte. Die zweite Seite mit den Philips-Hue-Lampen hatte bis dahin eine eigene Taste namens „Licht“. Seit dem Umbau führt ein Pfeil unten rechts dorthin, und auf der anderen Seite führt er an derselben Stelle zurück. Beim Blättern frischt er den Zustand der Lampen auf, damit die Seite nichts Veraltetes zeigt.

## Was an der Position hängt

In der Datei ist das Verschieben einer Taste schnell erledigt. Bei sechs Tasten reichte das nicht, und das waren ausgerechnet die für die KI.

Das Skript für den roten Punkt kennt eine Taste nämlich nur über ihre Seite und ihre Nummer. Die YouTube-Analyse zog von Platz 16 auf Platz 1, und ohne eine Änderung im Skript wäre der Punkt auf einer leeren Taste erschienen. Mit den Icons ist es ähnlich: Nach jedem Lauf stellt das Skript das normale Bild wieder her, und das wäre das alte gewesen.

Zum Schluss prüfte ein Subagent die Arbeit, also ein zweiter Lauf, der das Gespräch davor nicht kennt. Er fand in drei Hilfsskripten noch Verweise auf das entfernte Open WebUI. Kaputt war dadurch nichts, weil keine Taste diese Stellen mehr aufrief, aber bei einer späteren Änderung wäre man darüber gestolpert. Auf die Frage, was davon bleiben soll, gab es eine kurze Antwort: nichts.

## Vier Wochen später

Gehalten hat die Ordnung bis Anfang August. Da war die erste Seite voll, und ich habe die Tasten [auf drei Seiten verteilt](/blog/streamdeck-follow-up/).

Seitdem zählt das Deck auch mit, was ich drücke. Im Dezember habe ich nachgesehen: Die Taste für das tägliche Journal, die auf dem Bild oben so ordentlich neben Obsidian liegt, hatte ich seit August kein einziges Mal benutzt.
