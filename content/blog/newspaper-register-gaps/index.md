---
title: "Im Register meiner Zeitung fehlte Deutschland"
date: 2026-09-21T13:17:31+02:00
draft: false
description: "Ein Leser vermisste vier Begriffe im Register. Die Suche danach fand 1.603 fehlende Namen und drei verschiedene Fehler."
tags: ["ki", "llm-agent", "qualitaetssicherung", "datenqualitaet", "automation", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Lyman, Dobropillja, Japan und die Pre-Seed-Finanzierung. Diese vier Begriffe standen heute in der [Lage am Morgen](https://news.hnsstrk.de/), und ein Leser hat gemerkt, dass der Anhang meiner Zeitung keinen davon erklärt.

Dabei ist der Anhang genau dafür da. Unter jeder Ausgabe stehen die Personen, Orte, Organisationen und Fachbegriffe des Tages mit einer kurzen Erklärung, und die kommt aus einem [Register](https://news.hnsstrk.de/register/), das mit jeder Ausgabe wächst.

Daraufhin hat ein Programm alle 90 Ausgaben durchsucht und 1.603 Namen gefunden, die im Text stehen und im Register fehlen. Einer davon ist Deutschland, und das kommt in 83 der 90 Ausgaben vor.

## Zwölf Plätze nach dem Alphabet

Schon ein paar Tage vorher hatte der Anhang ein Problem: Er war fast immer gleich lang. In 81 von 86 Ausgaben hatte er genau zwölf Einträge, und weil zwölf die Obergrenze war, fiel mehr als die Hälfte der erkannten Begriffe weg.

Vergeben wurden die Plätze nach der Art des Eintrags und dann nach dem Alphabet. Am 17. September stand deshalb das Kommando Spezialkräfte im Anhang, das im Text einmal vorkam, während die sechzehnmal genannte NATO fehlte. Fachbegriffe standen ganz hinten in der Reihe und kamen in allen Ausgaben zusammen ein einziges Mal dran.

Seit dem 18. September passen dreißig Einträge hinein, und Vorrang hat, was bisher selten erklärt war. Auch die älteren Ausgaben haben einen neuen Anhang bekommen, jede mit einem Vermerk, was sich geändert hat.

## Gesucht wurde nur, was schon da war

Warum fiel Deutschland dann erst heute auf? Geprüft hat die Zeitung ihr Register die ganze Zeit, aber immer in dieselbe Richtung: Ein Programm nahm die vorhandenen Einträge und suchte sie in den Ausgaben. Was gar nicht im Register steht, kann dabei nicht auffallen.

Die umgekehrte Frage hatte bis heute niemand gestellt: Welche Namen stehen im Text und haben keinen Eintrag? Sie ist schwerer zu beantworten, weil das Programm dafür Namen erkennen muss, die es noch nicht kennt. Ab jetzt läuft sie jeden Tag mit.

## Drei Fehler auf einmal

Bei der Gegenprobe kam heraus, dass gleich drei Dinge nicht stimmten.

Der Abgleich suchte wortgenau. Im Register steht „Rotes Meer“, in den Meldungen steht aber fast immer „im Roten Meer“, und deshalb fand er es nur in zwei Ausgaben, obwohl es 73-mal vorkommt. So ging es jedem Begriff, den man im Deutschen beugen kann. Jetzt erkennt der Abgleich auch die gebeugten Formen.

Dann war Kiew als andere Schreibweise der Ukraine eingetragen. Ein Angriff auf Kiew brachte den Lesern also die Erklärung des ganzen Landes, und jede Meldung über die Stadt zählte beim Staat mit. Kiew hat jetzt einen eigenen Eintrag.

Der dritte Fehler erklärt Deutschland, und er steckte in der Anweisung an das Sprachmodell. Seit dem 18. September verlangt sie jeden Akteur, den eine Meldung nennt, und zählt dazu Personen, Unternehmen, Behörden und Organisationen auf. Staaten standen nicht dabei. Für Orte galt eine strengere Regel, nach der eine bloße Ortsangabe nicht reicht, und so fiel ein Staat zwischen beide Gruppen.

Durch dieselbe Lücke fielen Orte wie Lyman und Dobropillja, an denen etwas passiert ist, und Fachwörter außerhalb der Waffentechnik wie die Pre-Seed-Finanzierung, also die erste Kapitalrunde eines jungen Unternehmens. Die Regel nennt jetzt alle drei ausdrücklich: Staaten, den Ort des Geschehens und die Sprache der Beschaffung.

## Der Rückstand

Ein Teil der gefundenen Namen ist seit heute nachgetragen, mit Erklärung und Quelle. Das Register ist dadurch von 543 auf 671 Einträge gewachsen, die übrigen kommen nach.

Die Zeitung erscheint dafür künftig eine Viertelstunde später. In dieser Zeit prüft ein eigener Schritt den fertigen Text, bevor ihn jemand liest. Wenn ein Begriff nicht im Register steht, soll das heißen, dass er keine Erklärung braucht. Bisher konnte es auch heißen, dass niemand gesucht hatte.

*Nachtrag vom 2. Januar 2027: Noch am selben Abend wuchs das Register auf 1.868 Einträge, und am nächsten Morgen überschrieb der Lauf, der neue Einträge anlegt, 53 davon. Sie ließen sich wiederherstellen. Wie es dazu kam, steht in [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/).*
