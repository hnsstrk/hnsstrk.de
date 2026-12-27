---
title: "Der Juli im Rückblick"
kurz: "Zeitung, Tonstudio, Dashboard"
date: 2026-07-31
draft: false
description: "Was im Juli 2026 fertig wurde: ein Wochenblatt zur KI-Zeitung, eine App für Rollenspiel-Mitschnitte und ein Dashboard, das wie eine alte Zeitung aussieht."
tags: ["rückblick", "taskwarrior", "projekte", "rollenspiel", "ki-zeitung"]
featured_image: ""
categories: ["Dies und das"]
series: ["Monatsrückblick"]
---

Am 4. Juli wurden aus 63 offenen Aufgaben auf einen Schlag 49. Erledigt war davon nichts. Rund zwei Dutzend Punkte zu fuckupRSS sind an dem Tag nach GitHub umgezogen, wo der Code ohnehin liegt.

<!--more-->

{{< burndown >}}18 Aufgaben erledigt, 31 gestrichen, 63 neue. Der graue Balken am 4. Juli ist der Umzug nach GitHub.{{< /burndown >}}

Seit Juli hake ich fertige Aufgaben ab, statt sie zu löschen. Ab hier zeigt das Diagramm also wirklich, was fertig wurde. Private Aufgaben zähle ich nicht mit, kleine Wartungsarbeiten fehlen in den Listen.

## Die Zeitung

Neun der 18 erledigten Aufgaben gehören zur [Zeitung, die sich selbst schreibt](/blog/self-writing-newspaper/). Wie sie sich seitdem kontrolliert, steht in [Eine Zeitung, die sich selbst prüft](/blog/self-checking-newspaper/).

- **Recherche aus RSS-Feeds.** Die Meldungen kommen aus festen Quellen statt aus einer freien Suche.
- **Sicherung der Wissensbasis.** Sie läuft jeden Tag von selbst.
- **Kosten je Lauf gemessen.** Vor allem ging es darum, wie viel Text das Modell pro Ausgabe lesen muss.
- **Börsenkurse angebunden.** Eine Wache meldet, wenn ein Indikator aus der Reihe fällt. Sie hat jetzt eigene Tests.
- **Wochenblatt gestartet.** Die erste Ausgabe erschien am 24. Juli, und ich habe sie von Hand gegengelesen.
- **Quellen und Änderungen ausgewertet.** Ein Bericht zeigt jede Woche, welche Quellen etwas beitragen und welche Meldungen nachträglich geändert wurden.

## Alles andere

- **Dashboard neu gestaltet.** Frontpage zeigt den Zustand meines Linux-Rechners im Browser. Der erste Entwurf sah nach Raumfahrt aus und gefiel mir nicht. Der zweite nimmt sich eine Tageszeitung von 1981 zum Vorbild, mit Frakturkopf und Spalten. Seit dem 9. Juli läuft er.
- **App für Rollenspiel-Mitschnitte gebaut.** RPG Audio Studio macht aus der Aufnahme eines Abends erst ein Transkript und dann eine Erzählung. Die Sitzung vom 9. Juli ist komplett durchgelaufen. Im Dezember habe ich das Thema mit [Foundry VTT](/blog/foundry-voice-video-transcript/) noch einmal anders angefangen.
- **Aufnahme eingerichtet.** Reaper und Ultraschall nehmen jede Tonquelle auf eine eigene Spur auf.
- **Plugins von Claude Code abgeglichen.** Beide Rechner haben wieder denselben Stand. Mehr dazu steht in [Die Pipeline weiter härten](/blog/pipeline-haerten-tooling/).
- **Skill für ElevenLabs getestet.** Er vertont Beiträge auf meiner Rollenspielseite.
- **Protokolldatei geklärt.** Es ging darum, ob Claude mein Protokoll der Notizen überhaupt lesen soll.

## Ohne eigene Aufgabe

- **Backup repariert.** Die stündliche Sicherung meines Linux-Rechners lief 33 Tage lang nicht, und niemand hat es gemerkt. Dem Dienst fehlte eine Umgebungsvariable. Jetzt meldet sich der Desktop, und auf dem Dashboard steht das Datum der letzten Sicherung.
- **Bilder und Stimmen lokal erzeugt.** ComfyUI mit FLUX.2 Klein läuft auf der eigenen Grafikkarte, ebenso mehrere deutsche Sprachmodelle zum Vorlesen. Warum ich Dienste nach Hause hole, steht in [Heimarbeit](/blog/ai-services-local-first/).
- **Stream Deck geordnet.** Die Tasten richten sich danach, was gerade läuft: [Kontext-Layout statt Knopf-Sammlung](/blog/streamdeck-kontext-layout/).

Am Monatsende standen 82 Aufgaben auf der Liste, 14 mehr als am Anfang.
