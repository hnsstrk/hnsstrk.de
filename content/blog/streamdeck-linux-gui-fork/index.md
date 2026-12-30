---
title: "streamdeck-linux-gui-fork"
kurz: "Stream Deck unter Linux"
date: 2026-12-20T16:26:47+01:00
draft: false
description: "Persönlicher Fork von streamdeck-linux-gui für das Elgato Stream Deck — mit Stapelbefehlen, Antworten für Skripte, Blättertasten und MCP-Server"
tags: ["python", "qt6", "stream-deck", "linux", "mcp", "claude-code"]
technologies: ["Python", "PySide6", "MCP"]
github: "https://github.com/hnsstrk/streamdeck-linux-gui-fork"
aliases: ["/projects/streamdeck-linux-gui-fork/"]
profile: true
status: "abgelegt"
categories: ["KI und Technik"]
series: ["Stream Deck"]
---

{{< callout type="info" title="Wird nicht weiterentwickelt" >}}
Seit dem 29. Dezember 2026 läuft mein Stream Deck mit [Fingerzeig](/blog/fingerzeig-input-devices-linux/). Der Fork bleibt auf GitHub, bekommt aber keine neuen Funktionen mehr.
{{< /callout >}}

Ein Fork von [streamdeck-linux-gui](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui), einer Bedienoberfläche für das Elgato Stream Deck unter Linux.

**Linux · MIT · v4.1.5+fork.5 · persönlicher Fork, kein Support**

![Hauptfenster von streamdeck-linux-gui mit einer Beispielbelegung: links die Tasten, rechts die Einstellungen der ausgewählten Taste](hauptfenster.png "Das Hauptfenster mit einer Beispielbelegung")

## Worum es geht

Mein Stream Deck läuft mit streamdeck-linux-gui. Beim Umbau meiner Tasten fehlten mir ein paar Funktionen, vor allem für Skripte. Das Original ist aber [im Wartungsmodus](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui/discussions/203) und nimmt keine neuen Funktionen mehr an. Deshalb gibt es diesen Fork.

Er ist aus persönlichem Bedarf entstanden und gehört nicht zum Originalprojekt. Grundlage ist dessen Version 4.1.5. Die Änderungen daran hat Claude Code geschrieben, nicht ich. Ich habe gesagt, was ich brauche, und entschieden, was davon reinkommt.

## Was der Fork zusätzlich kann

Skripte können viele Tasten mit einem einzigen Befehl ändern. Ist ein Eintrag falsch, bleibt alles, wie es war. Auf Wunsch antwortet das Programm auf jeden Befehl, und die Werte von Tasten und Seiten lassen sich auslesen.

Auch Farben, Schriftgröße und Textausrichtung lassen sich per Befehl setzen. Tasten kann man verschieben, kopieren und leeren, und solche Änderungen lassen sich bei Bedarf zurücknehmen.

Zum Blättern gibt es Tasten für die nächste Seite, die vorige Seite und zurück. Seiten ohne Blättertaste werden dabei übersprungen und eignen sich deshalb als Unterseiten. Die Seitenzahl kann im Text einer Taste stehen.

Ein weiterer Befehl schaltet das Display aus, der nächste Tastendruck schaltet es wieder ein. Außerdem kann das Programm kurze Texte in der Ecke und farbige Striche am linken Rand einer Taste anzeigen, ohne die Taste selbst zu ändern.

Seit dem 23. Dezember kann ein Skript außerdem vorübergehend eigene Bilder über die ganze Seite legen. An der gespeicherten Belegung ändert das nichts. Meldet sich das Skript nicht mehr, erscheint die Seite von selbst wieder.

## MCP-Server

Über einen optionalen MCP-Server können KI-Assistenten die Tasten lesen, als Bild ansehen und umbauen. Tasten drücken oder ändern, was eine Taste tut, kann ein Assistent nur, wenn man das beim Start ausdrücklich freischaltet. Er sieht allerdings die Texte und Kommandos aller Tasten. Passwörter gehören dort also nicht hinein.

## Installation

Die Anleitung steht in der [README](https://github.com/hnsstrk/streamdeck-linux-gui-fork/blob/fork/README-de.md), die Änderungen jeder Version im [Changelog](https://github.com/hnsstrk/streamdeck-linux-gui-fork/blob/fork/CHANGELOG.md) (auf Englisch). Das Original muss vorher runter, weil beide dieselben Namen verwenden.

Der Fork läuft bei mir unter Arch Linux mit KDE Plasma, andere Distributionen sind nicht getestet. Support gibt es nicht und auch keinen Fahrplan. Probleme mit dem Fork bitte nicht beim Originalprojekt melden.

Wer das stabile Original sucht, nimmt besser [streamdeck-linux-gui](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui). Als Alternativen empfiehlt das Projekt selbst [StreamController](https://github.com/StreamController/StreamController) und [OpenDeck](https://github.com/nekename/OpenDeck).

## Hintergrund

Wie es zum Fork kam, steht im Beitrag [Stream Deck nach Tastenstatistik umgebaut]({{< ref "blog/streamdeck-fork" >}}). Um den MCP-Server, das Ausschalten und die Anzeigen auf den Tasten geht es in [Stream Deck über MCP steuern]({{< ref "blog/streamdeck-mcp" >}}).
