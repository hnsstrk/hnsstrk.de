---
title: "Foundry hört mit"
kurz: "Ton, Bild und Transkript"
date: 2026-12-22
draft: false
description: "Ein Modul für Foundry VTT mit eigenem Ton und Bild, Aufnahme je Person und Transkript. Ein Zwischenstand, bevor die erste Runde damit gespielt hat."
tags: ["foundry-vtt", "livekit", "rollenspiel", "speech-to-text", "self-hosting", "claude-code"]
featured_image: ""
toc: true
categories: ["Lernen und Spielen", "Server und Netz"]
---

Nach einem Rollenspielabend weiß am nächsten Tag niemand mehr, wie der Wirt hieß. Ich baue deshalb an einem Modul für Foundry VTT, das den Abend aufnimmt und mitschreibt.

<!--more-->

{{< callout type="info" title="Zwischenstand vom 22. Dezember 2026" >}}
Ton, Bild und Aufnahme laufen in meiner Testinstanz. Zwei kurze Probeaufnahmen sind auf dem eigenen Rechner zu Transkripten geworden. Mit den Anbietern im Netz steht der erste echte Lauf noch aus, und eine Runde hat noch nicht damit gespielt.
{{< /callout >}}

Die Idee ist vom 27. November. Am 4. Dezember war der erste Ton zu hören, am 6. Dezember kam das Bild dazu, danach die Aufnahme und am 11. und 12. Dezember das Transkript. Das Mitschreiben während des Spiels ist seit dem 22. Dezember gebaut.

## Warum nicht einfach das Mikrofon in der Mitte

Foundry bringt Ton und Bild schon mit. Dabei schickt jeder Browser sein Bild an jeden anderen, und das wird ab vier oder fünf Leuten eng. [LiveKit](https://livekit.io/) ist ein Server dazwischen: Jeder schickt einmal, der Server verteilt.

Für das Mitschreiben hat das einen schönen Nebeneffekt. Der Ton kommt für jede Person als eigene Spur an. Man muss also nicht mehr raten, wer gerade spricht, denn das steht schon fest.

```mermaid
flowchart TD
    A[Browser der Spieler] --> L[LiveKit]
    L --> A
    L --> R[Aufnahme, eine Datei je Person]
    R --> T[Spracherkennung]
    T --> P[Transkript mit Namen]
    P --> Z[Zusammenfassung, geplant]
```

LiveKit hatten wir früher schon einmal probiert, damals über einen fertigen Dienst. Technisch ging es, angenommen hat es die Runde nicht. Ob es diesmal besser wird, weiß ich also noch nicht.

## Die falsche Kamera

Beim ersten Versuch im Browser wählte ich meine Kamera aus, und es kam eine andere. 285 Tests hatten das nicht bemerkt.

Der Grund ist ein Wort. Ein Programm kann dem Browser sagen, welches Gerät es *gern hätte*, oder welches es *verlangt*. Unser Modul hatte nur gewünscht, und Chrome und seine Verwandten nehmen dann im Zweifel die eigene Voreinstellung.

In den Tests spielte ein nachgebauter Browser mit, und der erfüllte jeden Wunsch. Höflicher als das Original, und deshalb nutzlos.

## Sechs Leute reden, und der Ton fehlt

Ab sechs Testsprechern kam die Aufnahme nicht mehr hinterher. Sie fügte Stille ein, wo keine war, und verlor am Ende bis zu 17 Sekunden.

Es nahm den Ton in Häppchen von 10 Millisekunden entgegen. Bei sechs Leuten sind das 600 Übergaben in der Sekunde. Mit Häppchen von 100 Millisekunden lief es auch mit acht Sprechern.

Danach nahm ein einstündiger Testlauf sechs gleich lange Dateien auf. Kleine Stocker gab es trotzdem noch, und die kamen vom gemieteten Server selbst: Er setzte auch im Leerlauf immer wieder kurz aus.

## Das erste Aufnahmefenster

Starten und stoppen konnte man damit, mein Urteil war trotzdem „wirklich schlecht“. Fünf Einträge standen untereinander, und drei davon sahen gar nicht nach einem Knopf aus.

![Zwei Aufnahmefenster nebeneinander: links eine schlichte Liste mit Start, Pause, Fortsetzen, Stopp, rechts eine Anzeige mit rotem Knopf „Aufnahme starten“](aufnahmefenster.png "Links der erste Versuch, rechts der zweite, beide in Foundry.")

Das zweite entstand nach einem Entwurf, den ich vorher gesehen hatte. Jetzt steht oben, was gerade passiert, und darunter der eine Knopf, den man in diesem Moment braucht.

## Das erste Transkript

Am 11. Dezember entstanden zwei echte Aufnahmen mit zwei Stimmen, elf und sechs Minuten lang. Die Spracherkennung auf der eigenen Grafikkarte brauchte dafür 26 und 15 Sekunden. Der Text war brauchbar, und bei jedem Satz stand der richtige Name.

Nur die Reihenfolge stimmte stellenweise nicht. Macht jemand mitten im Satz eine Pause, zählte die Erkennung die Pause mit, und die Antwort des anderen rutschte dahinter.

Fertige Transkripte landen in Foundry als Seiten in einem Journal, mit den Namen der Charaktere. Die Spieler sehen eine Seite erst, wenn sie freigegeben ist.

![Entwurf des Transkriptfensters: oben die Besetzung, darunter Sätze mit Zeit und Charakternamen](transkript-entwurf.png "So war das Transkript entworfen. Die Namen und der Text sind erfunden.")

## Was ein Abend kostet

Für die Spracherkennung kann man zwischen Mistral, ElevenLabs, OpenRouter und OpenAI wählen. Zwei Preise aus dem Dezember, umgerechnet auf eine Stunde Ton:

| Weg | Preis je Stunde Ton |
|---|---|
| Mistral Voxtral Mini, nach dem Spiel | rund 0,15 Euro |
| ElevenLabs, während des Spiels | 0,22 Dollar, mit Namensliste 0,27 Dollar |

Im Modul steht der Preis neben jedem Modell, gerechnet auf einen Abend mit vier Stunden Sprache. Darunter steht, ob der Anbieter mit unseren Stimmen seine Modelle trainieren darf.

![Auswahl der Modelle in Foundry: drei Modelle von Mistral mit Preisen zwischen 0,67 und 0,90 Euro je Abend und Hinweisen zum Training](preise.png "Die Auswahl in Foundry, Stand 12. Dezember. Der Aufschlag für Server in der EU ist eingerechnet.")

Gesendet wird beim Mitschreiben nur, wenn jemand spricht. Damit das Guthaben nicht mitten im Endkampf ausgeht, zeigt Foundry an, wie lange es noch reicht.

Eine Zusammenfassung gab es bisher einmal zur Probe, aus dem älteren Mitschnitt eines ganzen Abends und mit einem Modell auf der eigenen Grafikkarte. Das dauerte knapp vier Minuten und ergab 602 Wörter.

*Nachtrag vom 27. Dezember 2026: Aus der Zusammenfassung ist ein Questlog geworden, also eine Erzählung des Abends. Ausprobiert ist es mit zwei erfundenen Spielabenden, ein echter fehlt noch. Mehr dazu, mit Spoilern für meine Spieler, in [Hier hat keiner geklopft](/blog/ai-questlog-test-evening/).*

## Mit einer KI nachbauen

Der Auftrag beschränkt sich auf den nützlichsten Teil: Aufnahme je Person und Transkript nach dem Spiel. Für den Ton selbst gibt es fertige LiveKit-Module für Foundry, damit sollte man anfangen.

### Was man braucht

- eine eigene Foundry-Lizenz und eine zweite Instanz oder Welt zum Testen
- einen Server, auf dem LiveKit laufen kann
- ein Konto bei einem Anbieter für Spracherkennung oder eine Grafikkarte für Whisper
- das Ja von allen am Tisch

Der letzte Punkt ist der wichtigste. Heimlich aufnehmen ist in Deutschland strafbar, und unter Freunden gehört es sich sowieso nicht.

### Der Auftrag

Er ist aus dem jetzigen Stand abgeleitet und so nicht am Stück erprobt.

```prompt
Bau mir für Foundry VTT [Version] eine Aufnahme meiner Spielrunde mit einer Tondatei je Person und danach ein Transkript mit Namen. Ton und Bild laufen über LiveKit.

Vorher
- Sieh nach, welche Module es für LiveKit und Aufnahmen schon gibt und ob sie zu meiner Version passen.
- Benutze nur Schnittstellen von Foundry, die dokumentiert sind. Geht es nicht anders, frag mich und führ eine Liste dieser Stellen für das nächste Update.
- Gearbeitet wird in einer Testwelt. Die echte Kampagne fasst du nicht an.

Zustimmung
- Eine Aufnahme startet nur die Spielleitung, und nur, nachdem sie bestätigt hat, dass alle zugestimmt haben.
- Aufnahmen sind nicht über das Web abrufbar und lassen sich mit einem Klick samt Transkript löschen.
- Bevor Ton an einen Anbieter geht, steht da, an welchen und was er damit tun darf.

Geräte
- Hat jemand eine Kamera oder ein Mikrofon gewählt, verlange genau dieses Gerät. Ist es weg, sag es und nimm sichtbar Ersatz.

Aufnahme
- Eine Datei je Person, alle mit demselben Anfang. Schweigen, späterer Beitritt, Abbruch und Pause verschieben nichts.
- Nimm den Ton in Stücken von etwa 100 Millisekunden entgegen, nicht in den kleinsten, die möglich sind.
- Teste eine volle Stunde mit mehr Sprechern, als ich Mitspieler habe. Miss Lücken, Versatz und Last. Lass die Testsender auf einem anderen Rechner laufen als die Aufnahme.

Transkript
- Jede Spur geht einzeln an die Erkennung, danach werden die Sätze nach der Zeit sortiert. Trenn an Sprechpausen, damit die Reihenfolge stimmt.
- Eine Liste mit Namen aus meiner Welt hilft der Erkennung.
- Die Liste der Modelle kommt vom Anbieter. Bleibt nach dem Filtern keines übrig, ist das ein Fehler und wird gemeldet.
- Zeig vor dem Start den Preis. Ein Doppelklick startet nicht zweimal.
- Schlüssel liegen nur auf dem Server und erscheinen in keinem Protokoll.

Bedienung
- Zeig mir das Fenster zuerst als Bild, im Aussehen von Foundry.
- Nach jedem Teil probiere ich es im Browser aus. Bau bis dahin nicht weiter.
```

### Die Reihenfolge

1. Die Runde fragen, ob sie das überhaupt möchte.
2. Ton und Bild mit einem fertigen Modul.
3. Aufnahme mit Testsprechern, eine Stunde lang.
4. Transkript einer kurzen Probe.
5. Ein echter Abend.
6. Mitschreiben während des Spiels und Zusammenfassung erst danach.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Es kam die falsche Kamera | das Gerät war nur gewünscht | genau dieses Gerät verlangen |
| Ton fehlte ab sechs Leuten | zu kleine Häppchen | 100 Millisekunden, mit vielen Sprechern testen |
| Kein Modell ließ sich auswählen | der Anbieter hatte seine Liste geändert, der Filter warf alles weg | leere Liste melden |
| Ein Doppelklick hätte zweimal gekostet | der Knopf blieb aktiv | nur einmal starten |
| Das Aufnahmefenster war unbrauchbar | ohne Entwurf gebaut | erst ein Bild zeigen |
| Antworten standen vor der Frage | Sprechpausen zählten zum Satz | Zeiten an den Pausen trennen |

### Die Prüfliste

- Alle haben zugestimmt.
- Alle Tondateien eines Abends sind gleich lang.
- Wer eine andere Kamera wählt, bekommt sie auch.
- Im Transkript steht beim richtigen Satz der richtige Name.
- Gelöscht heißt gelöscht, auch das Transkript.
- Der Preis stand vorher da.

### Was es nicht kann

Sitzen alle an einem Tisch, hören die Mikrofone auch die Nachbarn. Dann ist es mit den sauberen Spuren vorbei.

Und ob ein Transkript den Abend schöner macht oder nur besser dokumentiert, muss die Runde entscheiden. Ich berichte, wenn wir damit gespielt haben.
