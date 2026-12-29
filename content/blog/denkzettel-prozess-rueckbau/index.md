---
title: "19.538 Zeilen Berichte für 1.986 Zeilen Code"
date: 2026-08-11T17:29:08+02:00
draft: false
description: "Mein Agenten-Team hat in einem Sprint 1.986 Zeilen Code geschrieben und 19.538 Zeilen Berichte darüber. Also habe ich den halben Prozess abgeschafft. Vier Regeln sind geblieben."
tags: ["denkzettel", "claude-code", "agent-team", "scrum", "git", "prozess"]
featured_image: ""
categories: ["KI und Technik"]
series: ["Denkzettel"]
---

Heute habe ich den Scrum Master entlassen. Er war ein Agent von Claude Code, also eine KI mit einer festen Rolle, genau wie der Product Owner, der Entwickler und die UX. Zusammen haben sie [Denkzettel](/blog/denkzettel-kde-scratchpad/) gebaut, meinen Notizzettel für KDE Plasma, der auf Tastendruck aufgeht und wieder verschwindet.

Im letzten Arbeitsabschnitt hat dieses Team 1.986 Zeilen Code und Tests geschrieben. Und 19.538 Zeilen Dokumente darüber.

<!--more-->

## Wie es so weit kam

Das Team arbeitet in Sprints, und nach jedem Sprint gibt es eine Retrospektive. Da fragt man sich, was schiefgelaufen ist, und beschließt Maßnahmen dagegen. Jede einzelne war vernünftig.

Ein Bildbeleg hatte einen veralteten Stand gezeigt – also die Regel, dass der Bildläufer, das Programm für die Prüfbilder, vor jedem Beleg frisch gebaut wird. Eine Abnahme hatte auf einem Code geruht, den eine Reparatur längst überholt hatte – also die Regel, dass jede Messdatei ihren Commit nennt. Ein Prüfbericht war im Sitzungsspeicher verschwunden, mitsamt elf Befunden – also die Regel, dass Belege ins Repository gehören.

Neun Sprints, neun Retrospektiven, fünfundzwanzig Beschlüsse. Und hier ist der Haken: Es wurde nie einer gestrichen. Beschlüsse kamen dazu, keiner ging. Die Arbeitsvereinbarung wuchs auf 855 Zeilen, die Anweisungsdatei für die Agenten auf 200, und jeder Sprint brachte ein Protokoll, das den vorigen an Länge schlug.

Aufgefallen ist es mir am Ende von Sprint 9. Der Product Owner meldete den Abschluss, und kurz darauf kam die Nachricht des Scrum Masters: Er habe im Vollzugsvermerk einen Fehler gefunden – in seinem eigenen Vollzugsvermerk. Ein Bericht über einen Bericht über einen Bericht.

Ich habe zurückgeschrieben:

> Wir schreiben mehr Berichte als Code. Dann prüfen wir die Berichte und dann prüfen wir die Prüfung. Das muss enden.

## Die Zahl

Der Product Owner hat nachgemessen, statt mir recht zu geben. Das Ergebnis für Sprint 9:

| | Zeilen |
|---|---|
| Code und Tests | 1.986 |
| Dokumente darüber | 19.538 |

Von 75 Commits in diesem Sprint fassten 57 ausschließlich das Dokumentationsverzeichnis an. Über das ganze Projekt gerechnet standen 15.772 Zeilen Code gegen 41.771 Zeilen Prozess.

Zehn Zeilen Papier je Zeile Programm. Bei einem Werkzeug, dessen ganzer Witz darin besteht, dass man beim Notieren nichts entscheiden muss.

## Was rausgeflogen ist

Der Auftrag war knapp: Mach einen Plan, was wir alles rauswerfen können. Behalte nur, was essenziell ist.

Die Frage, an der sortiert wurde, war brauchbar einfach – hat dieses Verfahren jemals einen Fehler im *Programm* gefunden? Nicht im Bericht, nicht im Prozess, im Programm.

Vieles fiel bei der Frage sofort durch:

- **Die Vorprüfung.** Jede Story wurde vor dem Ziehen von zwei unabhängigen Agenten am Code vermessen – 31 Ordner, 10.242 Zeilen. Herausgekommen sind Größenschätzungen. Gefunden hat das Verfahren nichts.
- **Die Größenklassen.** Damit auch der Grund, dauernd über Größenklassen zu reden.
- **Die Sprint-Protokolle.** Das letzte hatte 1.427 Zeilen für zwei Stories.
- **Mängellisten und Vollzugsvermerke.** Der Apparat, der Mängel an der eigenen Prüfung buchte – von den zwölf Mängeln in Sprint 9 betrafen die meisten die Prüfung und nicht das Produkt.
- **Der Scrum Master.** Die Rolle erzeugt die Prüfung der Prüfung strukturell; wer sie besetzt, produziert sie.
- **Der Verwalter.** Ein Agent, der einen Bericht darüber schrieb, dass er Issues geschlossen hat.
- **Die Retrospektive** als feste Einrichtung. Sie war die Quelle des Wachstums. Wenn es sie wieder gibt, darf sie Regeln nur streichen oder ersetzen, nie hinzufügen.

Zusammen waren das 1.366 Dateien und 103.606 Zeilen.

## Was geblieben ist

Vier Regeln haben die Frage überstanden, weil jede von ihnen einen echten Fehler gefunden hat:

1. **Geprüft wird am installierten Programm, und Installieren heißt nicht Laufen.** Nach der Installation hält ein laufender Dienst die gelöschte alte Datei weiter – man misst dann den Vorgängerstand und merkt nichts davon.
2. **Ein UI-Review braucht ein eigenes Bild.** Tests ersetzen die Bildprüfung nicht, und Bilder ersetzen die Tests nicht.
3. **Ein Bild, das nicht auf dem Bildschirm entstanden ist, zeigt nicht, was ich sehe.** Es belegt Geometrie und Farben. Hülle, Rundung, Kontur und Schatten zeichnen Theme und Compositor, und die fehlen dort.
4. **Ein Bildbeleg zählt nur, wenn sein Läufer frisch gebaut ist.** Sonst schreibt er plausible Bilder eines alten Standes mit frischem Zeitstempel.

Die Anweisungsdatei ist von 200 auf 110 Zeilen geschrumpft. Das Team besteht jetzt aus mir, dem Product Owner, dem Entwickler und der UX. Ein Sprint fängt damit an, dass jemand ein Issue zieht.

## Nach den Kosten hat niemand gefragt

Der Prozess ist nicht aus Dummheit gewachsen. Jede Regel hatte einen Fehler im Rücken, den sie verhindern sollte, und viele haben ihn auch verhindert. Was gefehlt hat, war jemand, der von Zeit zu Zeit fragt, was das Ganze inzwischen kostet.

Meine Agenten haben das nicht gefragt. Sie haben getan, was ich eingerichtet hatte, gründlich und ausdauernd, und wären damit weitergelaufen, bis das Verhältnis bei zwanzig zu eins gelegen hätte. Die Frage musste von außen kommen.

## Wie es weiterging

Der nächste Sprint fing noch am selben Abend an, ohne Vorprüfbericht, ohne Größenklasse und ohne Protokoll. Am 20. August ist auch der Rest des Teams entfallen.

Zehn Tage später war für die geplante Version 1.0.0 doch wieder ein Team mit Rollen da. Die Protokolle sind nicht zurückgekommen, die 1.0.0 ist es allerdings auch nicht geworden. Das erzählt [Meine Notiz-App nach fünf Wochen](/blog/denkzettel-update/).

## Mit einer KI nachbauen

Nachbauen kann man hier das Aufräumen. Es passt zu jedem Projekt, bei dem eine KI mitarbeitet und die Anweisungen über Monate gewachsen sind.

### Was man braucht

- ein Projekt in Git, alles committet
- eine KI, die Dateien lesen und die Versionsgeschichte auswerten kann
- eine Stunde für die Entscheidungen, denn die kann einem niemand abnehmen

### Der Auftrag

Er ist aus meinem Rückbau abgeleitet und so nicht am Stück erprobt.

```prompt
Prüfe, was die Arbeitsregeln in diesem Projekt kosten und was sie bringen. Ändere noch nichts.

Messen
- Zähle Zeilen Programm und Tests gegen Zeilen Dokumente über die Arbeit: Protokolle, Berichte, Prüflisten, Anweisungen.
- Zähle für die letzten 100 Commits, wie viele nur solche Dokumente ändern.
- Liste jede Regel und jedes wiederkehrende Verfahren mit Datum, Anlass und Umfang.

Bewerten
- Stell bei jedem Punkt eine Frage: Hat er schon einmal einen Fehler im Programm gefunden oder verhindert? Nenn den Commit oder das Issue als Beleg. „Nicht belegt“ ist eine gültige Antwort.
- Ein Fehler in einem Bericht oder im Verfahren selbst zählt nicht.
- Such nach Regeln, die sich widersprechen oder doppelt vorkommen.

Vorschlagen
- Gib mir eine Tabelle: behalten, streichen, zusammenlegen, je mit einem Satz Begründung. Höchstens eine Seite.
- Warte auf meine Entscheidung.

Umsetzen, nach meinem Ja
- Lösche in einem eigenen Commit, damit ich ihn zurücknehmen kann.
- Bevor du einen Arbeitsordner entfernst, prüfe, ob darin etwas liegt, das nirgends sonst steht. Nie mit Gewalt entfernen.
- Schreib keinen Bericht über das Aufräumen. Drei Sätze in der Commit-Nachricht reichen.

Für die Zukunft gilt: Eine neue Regel ersetzt eine alte, oder sie nennt den Fehler, den sie verhindert. Eine Prüfung zählt erst, wenn sie an einem absichtlich eingebauten Fehler rot geworden ist.
```

### Die Reihenfolge

1. Messen lassen. Die Zahl überzeugt mehr als ein Gefühl.
2. Die Tabelle durchgehen und selbst streichen.
3. In einem Commit löschen.
4. Zwei Wochen arbeiten und schauen, was fehlt. Nur das kommt zurück.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was dagegen hilft |
|---|---|---|
| Aus 25 Beschlüssen wurden 855 Zeilen | es kam immer nur etwas dazu | neue Regel nur statt einer alten |
| Prüfungen prüften Prüfungen | eine Rolle war nur dafür da | nur Fehler im Programm zählen |
| Gemessen wurde die alte Fassung | der Dienst hielt die gelöschte Datei weiter | neu starten, dann prüfen |
| Ein Test konnte gar nicht rot werden | niemand hatte einen Fehler eingebaut | Gegenprobe |
| Arbeit war weg | ein Arbeitsordner wurde mit `--force` entfernt | erst nachsehen |

### Die Prüfliste

- Die Anweisungsdatei passt auf zwei Bildschirmseiten.
- Jede Regel nennt einen Fehler, den sie verhindert.
- Das Löschen lässt sich mit einem Befehl zurücknehmen.
- Es gibt keinen Bericht über das Aufräumen.

### Was es nicht kann

Ob eine Regel einen Fehler verhindert hat, der deshalb nie auftrat, sieht man nicht. Wer unsicher ist, streicht zuerst das, was am meisten Text erzeugt.
