---
title: "Aufgaben einsprechen, die KI füllt die Felder"
date: 2026-12-29T22:00:45+01:00
draft: false
description: "Ein gesprochener Satz wird zur Aufgabe mit Projekt, Schlagwort und Datum. Warum das Sprachmodell dafür einen Kalender braucht."
tags: ["vergissmeinnicht", "mundwerk", "taskwarrior", "spracheingabe", "ollama", "kde-plasma", "claude-code"]
categories: ["Schreiben und Aufgaben"]
series: ["Vergissmeinnicht"]
---

Ich drücke eine Taste, sage „Übermorgen Milch, Eier und Butter kaufen“ und drücke sie noch einmal. Kurz darauf steht die Aufgabe auf dem Bildschirm, mit Projekt, Schlagwort und dem richtigen Tag. Mit Enter ist sie gespeichert.

![Fenster „So wird die Aufgabe gespeichert“: Titel Milch, Eier und Butter kaufen, Projekt haushalt, zwei Schlagworte, fällig am Donnerstag, 31. Dezember 2026, keine Priorität, wöchentlich, dazu eine Notiz zur Butter](result-view.webp "Das Ergebnis vor dem Speichern, hier mit erfundenen Angaben")

Daran beteiligt sind zwei meiner eigenen Programme. [Mundwerk](/blog/mundwerk-dictation-linux/) macht aus Sprache Text, und [Vergissmeinnicht](/blog/vergissmeinnicht-kde/) verwaltet die Aufgaben von [Taskwarrior](https://taskwarrior.org/). Neu ist der direkte Weg vom einen zum anderen.

## Der Text fand das Fenster nicht mehr

Mundwerk schreibt normalerweise in das Fenster, das gerade vorn ist. Für eine Aufgabe öffnete die Taste an meinem [Tastenfeld](/blog/tartarus-keypad/) deshalb zuerst das Eingabefenster und startete dann die Aufnahme. Das ging gut, bis nach einem Neustart kein Text mehr ankam.

Welches Fenster vorn ist, erfährt Mundwerk über ein kleines Skript in KWin, der Fensterverwaltung von KDE. Gestartet hat es dieses Skript über eine Nummer. KWin hatte dieselbe Nummer aber zweimal vergeben, und so lief ein fremdes Skript an. Jetzt lässt Mundwerk alle geladenen Skripte starten und braucht die Nummer nicht mehr.

Für eine Aufgabe ist der Umweg über ein Fenster aber gar nicht nötig. Ich hatte Claude Code deshalb um einen Vorschlag für einen eigenen Modus gebeten, und der sieht so aus:

```mermaid
flowchart TD
    A[Taste] --> B[Mundwerk nimmt auf]
    B --> C[Whisper macht daraus Text]
    C --> D[Vergissmeinnicht bekommt den Text direkt]
    D --> E[Sprachmodell füllt die Felder]
    E --> F[Ich sehe das Ergebnis]
    F -->|Enter| G[Gespeichert]
    F -->|Esc| H[Zurück zu den Feldern]
```

Welches Fenster vorn ist, spielt damit keine Rolle mehr. Alles läuft auf dem eigenen Rechner, das Sprachmodell ist [Gemma 4](https://ollama.com/library/gemma4) mit 12 Milliarden Parametern in [Ollama](https://ollama.com/).

## Nächsten Mittwoch, im Jahr 2023

Mit Projekten und Schlagworten kam das Modell gut zurecht, mit Wochentagen nicht. Aus „Nächsten Mittwoch das Paket bei der Post abholen“ machte es den 3. Januar 2023. Das ist fast vier Jahre her und war ein Dienstag.

Die naheliegende Abhilfe war ein Verbot: Das Modell sollte Wochentage nur beim Namen nennen und nie selbst ausrechnen. Danach stimmte der Mittwoch. Dafür landete „Nächsten Donnerstag Oma besuchen“ auf dem 3. Januar 2023.

Geholfen hat ein Kalender. Bei jeder Anfrage schickt Vergissmeinnicht jetzt die nächsten zwei Wochen als Liste mit, und das Modell muss nur noch ablesen:

```text
Kalender:
heute, Dienstag = 2026-12-29
morgen, Mittwoch = 2026-12-30
übermorgen, Donnerstag = 2026-12-31
Freitag = 2027-01-01
Samstag = 2027-01-02
```

Zur Probe hat Claude Code sich 20 Sätze ausgedacht, von „Den Reifenwechsel am 15. März“ bis „Ähm, also ich sollte irgendwann mal den Keller aufräumen“. Mit dem Kalender stimmten 19. Nur das Protokoll, das „heute Abend“ noch an die Kollegen sollte, landete auf morgen. Liegt ein Datum in der Vergangenheit, verwirft das Programm es inzwischen selbst.

## Erst sehen, dann speichern

Beim ersten Ausprobieren fehlte mir etwas. Die KI belegte alle Felder, und ich bekam „keine Anzeige mehr, was belegt wurde“. Im kleinen Eingabefenster stand zum Beispiel nur „2 Tags“, aber nicht, welche.

Seitdem gibt es die Ansicht vom Anfang dieses Beitrags. Sie schreibt jedes Feld aus, auch die leeren, und nennt zum Datum den Wochentag. Ein falscher Tag fällt damit sofort auf. Ein Klick auf eine Zeile öffnet das Feld zum Ändern.

Im August hatte ich das automatische Ausfüllen [nach einem Abend wieder abgeschafft](/blog/vergissmeinnicht-update/). Damals landete jedes Diktat ungefragt bei der KI. Jetzt hat das Einsprechen von Aufgaben eine eigene Taste, und ohne mein Enter wird nichts gespeichert.

## Was noch stört

Nach fünf Minuten Pause räumt Ollama das Modell aus dem Grafikspeicher. Das nächste Laden dauert 10 bis 13 Sekunden. Mundwerk stößt es deshalb schon an, während ich noch rede, aber ein kurzer Satz ist schneller vorbei. Vorerst lasse ich das so, vielleicht ändere ich die Einstellung noch einmal.

Die neue Fassung von Vergissmeinnicht ist nicht öffentlich, auf GitHub liegt nur eine ältere.
