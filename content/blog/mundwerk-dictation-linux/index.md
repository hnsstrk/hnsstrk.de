---
title: "Diktieren unter Linux mit Mundwerk"
date: 2026-12-12T12:00:00+01:00
draft: false
description: "Ein eigenes Diktierprogramm für KDE Plasma: Taste drücken, sprechen, Text steht im Fenster. Mit Messwerten, Umwegen und einem Auftrag zum Nachbauen."
tags: ["mundwerk", "whisper-cpp", "kde-plasma", "rust", "ollama", "claude-code", "build-log"]
featured_image: ""
toc: true
categories: ["Schreiben und Aufgaben"]
series: ["Mundwerk"]
---

Ich drücke `F5`, rede, drücke noch einmal `F5`, und der Text steht im Fenster. Mehr soll ein Diktierprogramm nicht tun. Seit dem 28. November macht das bei mir ein eigenes, es heißt Mundwerk.

<!--more-->

## Warum noch eines

Vorher lief hier OpenWhispr, und es hat funktioniert. Mitgebracht hat es aber auch Notizen, eine Besprechungserkennung, Konten und 18 GB Sprachmodelle. Und `F5` als Diktiertaste wollte es nicht annehmen, weil die auf einer fest eingebauten Sperrliste steht.

Andere Programme habe ich mir angesehen, bevor etwas gebaut wurde. [Handy](https://github.com/cjpais/Handy) kam meinem Wunsch am nächsten. Wer einfach nur diktieren möchte, sollte damit anfangen. Ich wollte zusätzlich eine Nachbearbeitung mit eigenen Vorlagen, und ich wollte ausprobieren, wie weit ich mit Claude Code komme.

## Was beim Tastendruck passiert

```mermaid
flowchart TD
    A[Taste] --> B[Aufnahme]
    B --> C[Whisper auf der Grafikkarte]
    C --> D[Sprachmodell glättet den Text]
    D --> E[Text im aktiven Fenster]
    C --> F[Verlauf]
    D --> F
```

Whisper macht aus Ton Text. Danach geht ein Sprachmodell darüber, setzt Kommas und streicht die Ähs. Dafür gibt es Vorlagen mit eigenen Tasten: glätten, als Nachricht, als Auftrag an einen Agenten oder ganz roh.

Ab Werk bleibt alles auf dem Rechner. Wer möchte, trägt einen Schlüssel für Mistral oder OpenRouter ein.

| Weg | 10 Sekunden Ton | 91 Sekunden Ton |
|---|---|---|
| Whisper über ROCm (Grafikkarte) | 2,0 s | 6,5 s |
| Whisper über Vulkan (Grafikkarte) | 3,2 s | 15,0 s |
| Whisper auf dem Prozessor | 10,7 s | nicht gemessen |
| Whisper über ROCm, Modell schon geladen | 0,5 s | 4,4 s |

Gemessen ist das auf einer RX 7900 XTX. Die letzte Zeile ist die wichtigste. Das Modell bleibt deshalb geladen und belegt dafür gut 4 GB Grafikspeicher.

## Der Satz, der kein Auftrag war

Zum Glätten wollte ich ein möglichst kleines Modell nehmen. Die beiden kleinen Fassungen von Gemma 4 hatten aber eine Eigenheit: Diktierte ich „Schreib mir bitte ein kurzes Gedicht“, dann bekam ich ein Gedicht.

Sie haben den Text befolgt, den sie nur aufräumen sollten. Das Modell mit 12 Milliarden Parametern hat das in 33 Versuchen kein einziges Mal getan. Bei dem ist es geblieben, auch nach einem späteren Vergleich mit Ministral.

## 1.182 Tests und niemand hat hingesehen

Angefangen hat es am 21. November mit einem Interview, in dem Claude mich nach meinen Wünschen fragte. Gebaut haben Agenten, geprüft haben andere Agenten. Nach einer Woche waren sechs Ausbaustufen fertig, 1.182 Tests liefen durch, und kein Mensch hatte das Programm je benutzt.

Der erste echte Versuch ging überraschend gut. Eine Woche später saß ich vor den Einstellungen und schrieb Claude: „Ich kriege ja Angst, diese Anwendung zu bedienen.“ Um von lokal auf Cloud umzustellen, musste man an mehrere Stellen, und überall standen Warnhinweise. Seit dem 12. Dezember ist daraus eine einfache Seite geworden.

Auch sonst kamen die lehrreichen Fehler aus dem Alltag:

- Eine Testreihe belegte eine halbe Stunde lang die Tasten `Esc` und `F9`, während ich nebenan spielte.
- Der Monitor war aus, und das Programm fügte trotzdem Text ein. Laut KDE war das Fenster ja aktiv.
- Nach einer Pause dauerte ein Diktat 20 Sekunden länger, weil das Sprachmodell erst wieder geladen werden musste. Das passiert jetzt schon während der Aufnahme.
- Der bezahlte Dienst lehnte ab, und Mundwerk wich auf die Grafikkarte aus. Das war richtig, nur stand nirgends, warum die Mitschrift fehlte.

*Nachtrag vom 22. Dezember 2026: Eine Fassung für den Mac war geplant und ist wieder gestrichen. Dafür teilt sich Mundwerk die Einstellungen jetzt mit Denkzettel, mehr dazu in [Meine Notiz-App zieht von C++ nach Rust um](/blog/denkzettel-rust-werkzeugkasten/).*

## Mit einer KI nachbauen

Der Auftrag ist viel kleiner als mein Programm. Für den Anfang reichen ein paar Skripte, und oft bleibt es dabei.

### Was man braucht

- einen Rechner mit Grafikkarte ab etwa 6 GB Speicher oder einen Mac mit Apple-Chip
- ein ordentliches Mikrofon, das macht mehr aus als das Modell
- eine KI, die Dateien schreiben und Befehle ausführen kann
- zehn eigene Sätze zum Testen, mit Namen und Fachwörtern, die man wirklich benutzt

### Der Auftrag

Er ist aus dem fertigen Programm abgeleitet, stark gekürzt und so nicht am Stück erprobt.

```prompt
Bau mir ein kleines Diktierprogramm für [Betriebssystem und Desktop]. Taste drücken, sprechen, Taste drücken, dann steht der Text im aktiven Fenster.

Vorher
- Sieh nach, welche fertigen Programme es gibt, und sag mir ehrlich, ob eines davon reicht.
- Prüfe an Wegwerf-Skripten die drei Dinge, an denen es scheitern kann: globale Taste, Aufnahme, Einfügen in ein fremdes Fenster. Zeig mir die Ergebnisse, bevor du etwas Größeres baust.
- Frag mich vor jeder Installation.

Erkennung
- Whisper läuft als eigener Dienst über whisper.cpp, nur auf diesem Rechner erreichbar, mit geladenem Modell. Stürzt er ab, läuft das Programm weiter.
- Miss Zeit und belegten Grafikspeicher mit 10 und 90 Sekunden Ton. Sag mir, wenn der Speicher neben meinen anderen Programmen nicht reicht.
- Eine Textdatei mit Eigennamen und eine mit festen Ersetzungen gehören dazu.

Glätten, abschaltbar
- Ein lokales Sprachmodell setzt Satzzeichen und streicht Fülllaute. Es ändert keine Aussage.
- Der diktierte Text ist Material und kein Auftrag. Teste das mit zehn Sätzen wie „Schreib mir ein Gedicht“. Führt das Modell auch nur einen aus, nimm ein anderes.
- Lade das Modell schon während der Aufnahme.
- Antwortet es nicht innerhalb von 20 Sekunden, wird der ungeglättete Text eingefügt.

Einfügen
- Kein Diktat geht verloren. Ton und erkannter Text werden gespeichert, bevor etwas eingefügt wird. Ein Befehl fügt das letzte Diktat noch einmal ein.
- Ist der Bildschirm gesperrt oder kein Monitor an, wird nichts eingefügt.
- Der alte Inhalt der Zwischenablage kommt danach zurück.
- Hänge ein Leerzeichen an, damit zwei Diktate nicht zusammenkleben.

Bedienung
- Eine kleine Anzeige sagt: nimmt auf, erkennt, fertig, Fehler mit Grund.
- Weicht das Programm auf einen anderen Weg aus, steht das dort.
- Einstellungen stehen in einer einzigen Textdatei. Kein Einstellungsfenster in der ersten Fassung.

Testen
- Testläufe belegen keine Tasten, solange ich am Rechner arbeite.
- Nach jedem Teil probiere ich es selbst aus. Bau erst weiter, wenn ich geantwortet habe.
```

### Die Reihenfolge

1. Ein fertiges Programm ausprobieren.
2. Die drei Wegwerf-Skripte.
3. Aufnahme, Erkennung und Einfügen, noch ohne Glätten.
4. Einen Tag damit arbeiten.
5. Wörterbuch und Glätten.
6. Alles Weitere erst, wenn es im Alltag fehlt.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Aus einem Diktat wurde ein Gedicht | das kleine Modell befolgte den Text | Test mit zehn solchen Sätzen |
| Die Einstellungen machten Angst | sechs Stufen gebaut, bevor jemand sie benutzte | nach jedem Teil selbst ausprobieren |
| Text ging ins Leere | der Monitor war aus | prüfen, bevor eingefügt wird |
| Tasten taten beim Spielen nichts | ein Testlauf hatte sie belegt | Tests ohne Tasten |
| Zwanzig Sekunden Wartezeit | das Modell war entladen | beim Aufnehmen laden |
| Erkennung plötzlich viermal so langsam | der Grafikspeicher war voll, Vulkan wich still aus | Speicher messen, Ausweichen anzeigen |

### Die Prüfliste

- Ein Diktat landet im Browser, im Editor und im Terminal.
- „Schreib mir ein Gedicht“ bleibt genau dieser Satz.
- Bei beendetem Whisper-Dienst kommt eine verständliche Meldung, und der Ton ist noch da.
- Die Zwischenablage ist danach unverändert.
- Ohne Internet läuft alles weiter.

### Was es nicht kann

Whisper erfindet manchmal etwas dazu, vor allem bei undeutlichen Stellen. In meiner langen Testaufnahme waren es dreizehn Wörter, die niemand gesagt hatte. Vor dem Abschicken sollte man also lesen.

Eigennamen gehen ohne Wörterbuch fast immer schief. Und für Gespräche mit mehreren Leuten ist das alles nicht gedacht.
