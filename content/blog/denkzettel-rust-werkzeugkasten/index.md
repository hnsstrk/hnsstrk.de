---
title: "Denkzettel zieht um"
kurz: "Von C++ nach Rust"
date: 2026-12-22
draft: false
description: "Mein Notizprogramm Denkzettel ist neu in Rust geschrieben und teilt sich die Einstellungen mit Mundwerk. Was beim Neubau half und was schiefging."
tags: ["denkzettel", "werkzeugkasten", "rust", "qt", "kde-plasma", "claude-code", "build-log"]
featured_image: ""
toc: true
categories: ["Notizen und Aufgaben"]
series: ["Denkzettel"]
---

[Denkzettel](/blog/denkzettel/) nimmt Gedanken auf, bevor sie weg sind: Taste drücken, tippen, fertig. Geschrieben war es in C++. Seit dem 19. Dezember läuft hier eine neue Fassung in Rust.

<!--more-->

## Warum neu, wenn es lief

Inzwischen gab es drei eigene Programme auf meinem Rechner. Denkzettel sammelt Notizen, [Mundwerk](/blog/mundwerk-dictation-linux/) schreibt mit, was ich sage, und Vergissmeinnicht verwaltet Aufgaben. Jedes hatte seine eigenen Einstellungen, und Sprache erkennen konnten sogar alle drei.

Zusammenlegen wollte ich sie nicht, sie sollten sich nur das teilen, was bei allen gleich ist.

Mundwerk war schon in Rust geschrieben, Denkzettel nicht. Für einen gemeinsamen Unterbau musste eines von beiden umziehen. Entschieden habe ich das am 18. Dezember, und einen Tag später war die neue Fassung installiert.

## Der Werkzeugkasten

```mermaid
flowchart TD
    W[Werkzeugkasten: Einstellungen, Schlüssel, Sprachmodell]
    W --> M[Mundwerk]
    W --> D[Denkzettel]
    M -->|Diktat als Notiz| D
    D --> O[Obsidian]
    D --> T[Aufgabenliste]
    D --> J[Tagebuch]
```

Der Werkzeugkasten ist ein Fenster für alle Einstellungen. Jedes Programm legt eine Datei ab, in der steht, was man bei ihm einstellen kann. Das Fenster liest sie und baut daraus die Seiten.

Die Programme benutzen auch dasselbe Sprachmodell. Es belegt knapp 10 GB auf der Grafikkarte, die Spracherkennung weitere 4 GB. Hätte jedes Programm sein eigenes, wäre der Speicher schnell voll.

Seine eigene Spracheingabe hat Denkzettel dabei verloren. Dafür ist jetzt Mundwerk da.

## Beweisen, dass es dasselbe ist

Eine Neufassung hat ein eigenes Problem: Alles, was vorher ging, kann hinterher kaputt sein, und man merkt es erst nach Wochen. Zwei Dinge haben geholfen.

**Beide Fassungen bekamen dieselben Fragen.** 489 Suchanfragen liefen durch das alte und das neue Programm. Die Ergebnisse waren alle gleich.

**Geprobt wurde an einer Kopie meiner echten Notizen.** Erfundene Testdaten sind immer ordentlich, echte nie. Das Original blieb unberührt, und die Kopie wurde danach gelöscht.

## Was trotzdem schiefging

**Eine gelöschte Notiz kam wieder.** Nach dem Löschen hat man fünf Sekunden für „Rückgängig“. Wer in dieser Zeit das Programm beendete, fand die Notiz beim nächsten Start wieder vor. Endgültig gelöscht wurde nämlich beim Schließen des Fensters, und das passiert beim Beenden gar nicht.

**Nach einem schnellen Neustart lief nichts mehr.** Das alte Programm war noch beim Aufräumen und nahm den neuen Start entgegen. Dann beendeten sich beide. Das passierte in 44 von 64 Versuchen, nach der Korrektur in keinem von 128.

**Zwei Knöpfe waren Attrappen.** Im Werkzeugkasten konnte man „Auswählen“ und „Prüfen“ drücken, und nichts geschah. Aufgefallen ist mir das beim Einrichten. Zu dem Zeitpunkt hatte das Programm 769 bestandene Tests.

**Denkzettel fehlte im Werkzeugkasten.** Die Datei mit den Einstellungen wurde nirgends geschrieben. Beide Seiten waren getestet, der Weg dazwischen nicht.

**Ein leeres Feld sah aus wie ein verlorener Schlüssel.** Der Schlüssel war gespeichert, im Feld stand aber „Schlüssel einfügen“. Jetzt stehen dort Punkte.

Am 22. Dezember habe ich das Fenster umbauen lassen. Neue Notizen landen in einem Eingang. Ein Klick schickt sie nach Obsidian, in die Aufgabenliste oder ins Tagebuch, das Sprachmodell schlägt nur vor. Beim ersten Anlauf war nach dem Klick nicht zu erkennen, ob es weitergeht. Der zweite entstand nach einem Entwurf zum Anklicken, und bei dem ist es geblieben.

## Mit einer KI nachbauen

Hier geht es um den Umzug: Ein kleines Programm, das man selbst benutzt, bekommt ein neues Fundament.

### Was man braucht

- ein laufendes Programm samt Quelltext, das man gut kennt
- echte Daten und eine Sicherung davon
- eine KI, die beide Fassungen bauen und starten kann
- einen guten Grund, „die neue Sprache ist schöner“ reicht nicht

### Der Auftrag

Er ist aus dem fertigen Umzug abgeleitet und so nicht am Stück erprobt.

```prompt
Schreib mein Programm [Name] neu in [Sprache]. Die alte Fassung läuft weiter, bis ich die neue abgenommen habe.

Vorher
- Sag mir ehrlich, ob ein Umbau in kleinen Schritten reichen würde. Schätz den Aufwand für beides.
- Schreib auf, was die alte Fassung kann, auch das Unscheinbare: Tasten, Autostart, Rückgängig, Verhalten beim Beenden. Ich streiche, was wegkann.
- Leg fest, woran wir erkennen, dass die neue Fassung die alte ersetzen darf.

Bauen
- Der Kern kennt keine Oberfläche und lässt sich allein testen.
- Texte in der Oberfläche, die aus Dateien oder anderen Programmen kommen, werden immer als reiner Text angezeigt.
- Ein Knopf ohne Funktion wird nicht eingebaut. Fehlt noch etwas, steht es auf einer Liste, die du mir zeigst.

Vergleichen
- Schick dieselben Eingaben durch beide Fassungen und vergleiche die Ergebnisse per Skript.
- Prüfe mit einer Kopie meiner echten Daten. Frag mich vorher. Gib keine Inhalte aus, Zahlen genügen, und lösch die Kopie danach.
- Vor jeder Änderung am Datenformat legt das Programm selbst eine Kopie der Datenbank an.

Testen
- Bau zu jedem behobenen Fehler einen Test und zeig mir, dass er mit dem alten Code scheitert.
- Beende das Programm mitten in jeder Aktion, auch während „Rückgängig“ noch angeboten wird. Starte es sofort neu, mindestens fünfzigmal. Danach läuft genau eine Instanz, und nichts ist verloren oder wieder da.
- Teste den ganzen Weg zwischen zwei Programmen, nicht nur die beiden Enden.

Oberfläche
- Zeig mir neue Fenster zuerst als Entwurf zum Anklicken.
- Liste vor der Übergabe jeden Knopf auf und was beim Drücken wirklich passiert ist.

Umstieg
- Schreib eine Anleitung mit Rückweg. Die alte Fassung wird abgeschaltet, aber nicht gelöscht.
```

### Die Reihenfolge

1. Liste der Funktionen, dann streichen.
2. Kern bauen und mit der alten Fassung vergleichen.
3. Oberfläche, erst als Entwurf.
4. Probe mit der Kopie der echten Daten.
5. Umstieg an einem Tag, an dem man Zeit hat.
6. Neue Funktionen erst danach.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Gelöschtes kam wieder | beim Beenden lief ein anderer Weg als beim Schließen | mitten in der Aktion beenden |
| Nach dem Neustart lief nichts | altes und neues Programm trafen sich | fünfzigmal neu starten |
| Knöpfe ohne Wirkung | Platzhalter waren stehen geblieben | jeden Knopf drücken und auflisten |
| Ein Programm fehlte in der Übersicht | niemand hatte den Weg dazwischen getestet | den ganzen Weg testen |
| Der Ablauf war unverständlich | gebaut ohne Entwurf | erst anklicken, dann bauen |

### Die Prüfliste

- Alte und neue Fassung liefern dieselben Suchergebnisse.
- Die Zahl der Notizen ist vor und nach dem Umstieg gleich.
- Löschen, sofort beenden, neu starten: Die Notiz bleibt weg.
- Es gibt keinen Knopf ohne Wirkung.
- Der Rückweg zur alten Fassung ist ausprobiert.

### Was es nicht kann

Ob das Programm durch Rust schneller geworden ist, habe ich nicht gemessen. Der Gewinn liegt darin, dass eine Korrektur am Unterbau jetzt für mehrere Programme gilt.

Der Quelltext ist zurzeit nicht öffentlich. Und wer nur ein einziges Programm hat, braucht keinen Werkzeugkasten.
