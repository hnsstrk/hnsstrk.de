---
title: "Denkzettel"
kurz: "Notizzettel für KDE Plasma"
date: 2026-08-06T22:46:14+02:00
draft: false
description: "Flüchtiger Notizzettel für KDE Plasma – ein Tastendruck öffnet, ein Tastendruck speichert und schließt"
tags: ["c++", "qt6", "kde-plasma", "sqlite", "cmake"]
technologies: ["C++", "Qt 6", "KDE Frameworks 6", "SQLite (FTS5)", "CMake"]
aliases: ["/projects/denkzettel/"]
profile: true
categories: ["Notizen und Wissen"]
series: ["Denkzettel"]
---

Ein Notizzettel für KDE Plasma, der aufgeht, wenn man ihn braucht, und verschwindet, wenn man fertig ist.

**KDE Plasma 6 · beschrieben ist v0.2.0 · aktiv entwickelt · Quelltext nicht öffentlich**

{{< callout type="info" title="Stand Dezember 2026" >}}
Der Steckbrief und die Bilder zeigen die erste Fassung in C++. Seit Dezember läuft bei mir [eine Neufassung in Rust](/blog/denkzettel-rust-werkzeugkasten/). Dazugekommen sind Sprachnotizen, eine KI, die sortiert, und die gemeinsame Einrichtung mit anderen Werkzeugen.
{{< /callout >}}

![Denkzettel – Erfassungsfenster mit Textfeld und Hinweiszeile zu Esc und Strg+Enter](erfassungsfenster.png "Das Erfassungsfenster: ein Textfeld, zwei Tastenkürzel")

## Worum es geht

Wer beim Arbeiten ständig kurze Gedanken hat, die woanders hingehören – eine Idee, eine offene Frage, ein Kommandozeilen-Fund –, verliert sie oft, bis eine Datei angelegt, ein Name vergeben und ein Ordner gefunden ist. Denkzettel schiebt sich dazwischen: `Meta+N` öffnet ein Erfassungsfenster, `Strg+Enter` speichert, `Esc` verwirft. Kein Dateiname, kein Speichern-Dialog, keine Frage, wohin damit. Was sich später als aufhebenswert erweist, wandert von Hand in dauerhafte Notizen.

## Was die App kann

**Erfassen mit einem Tastendruck.** Globales Kürzel öffnet ein schwebendes Textfeld ohne Fensterrahmen-Ballast; Speichern und Verwerfen sind je ein Tastendruck.

**Bibliothek nach Tagen.** Alle Notizen gruppiert wie ein Posteingang, mit Rückfrage vor dem Verwerfen ungespeicherter Änderungen beim Bearbeiten.

**Volltextsuche mit Toleranz.** Fehlende Umlaute und halbe Wörter stören nicht: „bucher“ findet „Bücher“, „grafieren“ findet „fotografieren“.

**Theme-Integration.** Erfassungsfenster und Symbole übernehmen Rundung, Kontur und Schatten des aktiven Plasma-Themes; ein Wechsel des Farbschemas wirkt sofort. Ohne installiertes Theme bleibt eine schlichte Fläche benutzbar.

**Hintergrunddienst.** Sitzt im Systemabschnitt der Kontrollleiste, startet mit der Sitzung, bietet eine D-Bus-Schnittstelle (`org.denkzettel.Daemon`) für Skripte.

**Alles lokal.** Eine einzelne SQLite-Datei unter `~/.local/share/denkzettel/denkzettel.db`. Den Rechner verlässt nur etwas, wenn man für das Sortieren einen fremden KI-Anbieter einträgt.

![Denkzettel – Bibliothek mit nach Tagen gegliederter Notizliste und Lesebereich](bibliothek.png "Die Bibliothek: Notizen nach Tagen, wie ein Posteingang")

## Technik

So war die erste Fassung vom August gebaut, die heutige ist in Rust geschrieben: Qt 6 Widgets und libplasma für die Oberfläche, C++ und CMake ≥ 3.20 mit ECM für den Bau, SQLite mit der FTS5-Erweiterung für Suche und Ablage. Globale Kürzel liefen über KGlobalAccel, die Fernsteuerung über die eigene D-Bus-Schnittstelle. Getestet wurde mit QTest ohne Bildschirm, dazu kamen fünf Programme, die Bilder der Oberfläche zum Vergleichen erzeugten.

## Besonderheit

Den Code schreibt Claude Code. In der ersten Woche arbeitete daran ein Team von Agenten in festen Rollen – Product Owner, Entwicklung, UI/UX, Scrum Master –, und ich war der Kunde: Ziele, Prioritäten und Abnahme kamen von mir. Dabei kamen acht Sprints und 293 Commits zusammen. Einen großen Teil dieses Prozesses gibt es inzwischen nicht mehr; warum, steht im Beitrag [19.538 Zeilen Berichte für 1.986 Zeilen Code]({{< ref "blog/denkzettel-prozess-rueckbau" >}}).

## Verfügbarkeit

Der Quelltext ist derzeit nicht öffentlich, und fertige Pakete zum Herunterladen gibt es nicht. Denkzettel lässt sich deshalb im Moment nicht selbst installieren.

## Hintergrund

Worum es bei Denkzettel geht, steht ausführlicher in [Erst notieren, später sortieren lassen]({{< ref "blog/denkzettel-kde-scratchpad" >}}). Was nach Version 0.2.0 dazugekommen ist, steht in [Meine Notiz-App nach fünf Wochen]({{< ref "blog/denkzettel-update" >}}).
