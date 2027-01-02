---
title: "Lassen sich Kriege aus Totenzahlen vorhersagen?"
date: 2026-12-29T15:05:00+01:00
draft: false
description: "Nachgerechnet an Kriegsdaten von 1989 bis 2025: Wenn Kämpfe plötzlich zunehmen, folgt selten ein großer Krieg. Statt der Regel gibt es jetzt eine Weltkarte."
tags: ["ki", "messung", "datenvisualisierung", "sicherheitspolitik", "claude-code"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Wenn in einem Land innerhalb eines Monats doppelt so viele Menschen in Kämpfen sterben wie vorher, wird daraus dann ein großer Krieg? Für die [Lageeinschätzung](https://news.hnsstrk.de/lageeinschaetzung/) meiner KI-Zeitung wäre das eine naheliegende Regel gewesen. Dort stehen seit dem 25. Dezember Vermutungen mit Frist, und jede beruht auf einer Regel, die vorher feststeht.

Vorher sollte aber jemand nachrechnen, ob sie in der Vergangenheit gestimmt hätte. Nach dieser Rechnung ist sie nicht in Kraft getreten.

## Die Daten

An der Universität Uppsala werden seit Jahrzehnten bewaffnete Konflikte erfasst, Ereignis für Ereignis, mit Ort, Datum und einer Schätzung der Toten. Der Datensatz des [Uppsala Conflict Data Program](https://ucdp.uu.se/) ist frei verfügbar und reicht von 1989 bis 2025. Claude Code hat daraus für jeden Staat und jeden Monat die Toten aus Kämpfen gezählt, an denen ein Staat beteiligt war.

Danach kamen verschiedene Schwellen an die Reihe, von 100 bis 300 Toten und jeweils für das Doppelte und das Dreifache. Die beste einfache Fassung schlägt an, wenn in einem Monat mindestens 200 Menschen sterben und das mindestens doppelt so viele sind wie im Schnitt der drei Monate davor. Länder mit 1.000 oder mehr Toten im Jahr davor zählen nicht mit, dort herrscht ja schon Krieg. Als großer Krieg gelten mindestens 1.000 Tote in drei Monaten.

## Selten folgt ein großer Krieg

| Zeitraum | Regel schlug an | danach großer Krieg | zum Vergleich |
|---|---|---|---|
| 1990 bis 2009 | 105-mal | 14-mal (13 %) | 3 % |
| 2010 bis 2025 | 44-mal | 8-mal (18 %) | 3 % |

Die letzte Spalte zeigt, wie oft ein großer Krieg im Durchschnitt folgte, wenn in einem Land schon gekämpft wurde. Nach einem solchen Sprung kam es also deutlich öfter dazu. Ein Teil des Abstands liegt allerdings daran, dass Länder mit vielen Toten auch später viele haben. Und trotzdem hätte die Regel in gut vier von fünf Fällen falsch gelegen.

Auch sonst ließ sich wenig ablesen. Nach einer Verdopplung verdoppelten sich die Kämpfe ungefähr so oft noch einmal wie im Durchschnitt aller Monate mit Kämpfen. Sprang die Zahl auf 100 Tote oder mehr, blieb sie nur in 16 Prozent der Fälle dort, meistens war es danach wieder ruhiger.

## Die Treffer kamen zu spät

Unter den acht Treffern sind die Ukraine im Februar 2022, der Sudan im April 2023 und Israel im Oktober 2023. Die Regel hätte in allen drei Fällen recht gehabt, genützt hätte das nichts. Vorläufige Zahlen erscheinen rund drei Wochen nach Ende des Monats, und da waren diese Kriege längst bekannt.

Dazu kommt, dass die Auswertung eher zu freundlich ist. Wer viele Schwellen an denselben Daten ausprobiert, findet immer eine, die gut aussieht. Im Betrieb gäbe es außerdem nur diese vorläufigen Zahlen statt der geprüften.

## Eine Karte für die Gegenwart

Um zu zeigen, wo gerade gekämpft wird, taugen die Zahlen trotzdem. Die Lageeinschätzung beginnt deshalb jetzt mit einer Weltkarte. Ein Kreis steht für einen Krieg oder bewaffneten Konflikt, eine Raute für eine Vermutung, deren Frist noch läuft.

Einen Kreis bekommt ein Staat, wenn dort in drei Monaten mindestens 100 Menschen in Kämpfen gestorben sind oder wenn ihn in den letzten 90 Tagen ein anderer Staat angegriffen hat. Weiter unten steht, ob in den letzten drei Monaten mehr oder weniger Menschen starben als in den drei Monaten davor. Was daraus folgt, steht nicht dabei.

Auch die Karte hinkt hinterher. Bricht irgendwo ein Bürgerkrieg aus, fehlt der Kreis erst einmal, bis die Zahlen aus Uppsala da sind. Angriffe zwischen Staaten kommen schneller dazu, weil eine KI dafür täglich eine Liste aus den Meldungen führt.

Wie die Regeln für die Nachrichtenmeldungen entstanden sind und was sie bei der Kuba-Krise getaugt hätten, steht in [Wie meine KI-Zeitung Kriegsgefahr erkennen soll](/blog/self-writing-newspaper-part-5/). Ausgezählt werden sie Mitte Juli 2027. Gut möglich, dass dann noch eine davon nur beschreibt, was schon bekannt war.
