---
title: "Meine KI-Zeitung bekommt ein Wochenblatt"
date: 2026-07-24T13:14:00+02:00
draft: false
description: "Die Tageszeitung meldet, was neu ist. Das Wochenblatt sieht nach, was aus den Ankündigungen geworden ist, und muss dabei auch eigene Fehler benennen."
tags: ["ki", "llm-agent", "automation", "qualitaetssicherung", "hugo", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Am 17. Juli stand in der [Lage am Morgen](https://news.hnsstrk.de/), dass ein Waldbrand im Müritz-Nationalpark auf alte Munition im Boden trifft. Vier Tage später war er gelöscht. Beides stand in der Zeitung, nur eben in zwei verschiedenen Ausgaben, und wer die eine gelesen hat, muss die andere nicht kennen.

So geht es mit fast allem, was angekündigt wird. Ein Minister verspricht etwas, am nächsten Morgen ist etwas anderes neu, und ob es je dazu kam, steht dann nirgends im Zusammenhang. Deshalb gibt es seit heute eine zweite Zeitung, das [Wochenblatt zur Lage](https://wochenblatt.hnsstrk.de/).

## Was ist daraus geworden?

Das Wochenblatt hat drei Teile. Der wichtigste ist die Nachverfolgung. Sie nimmt Vorgänge aus früheren Ausgaben, erzählt sie mit Datum und gibt jedem einen von fünf Ständen: eingetreten, fortgeschritten, verzögert, unverändert oder still versandet.

In der [ersten Ausgabe](https://wochenblatt.hnsstrk.de/ausgaben/2026-07-24-wochenblatt/) stehen drei Vorgänge auf „fortgeschritten“ und der Waldbrand auf „eingetreten“, weil er gelöscht ist. „Still versandet“ kommt noch nicht vor, die Zeitung ist ja erst ein paar Wochen alt.

Davor steht der Bogen der Woche, der die sieben Tage zusammenfasst und dabei eine unbequeme Pflicht hat: Er muss sagen, wo die Einordnung der Tageszeitung im Rückblick danebenlag. Den dritten Teil bilden die Märkte, diesmal als ganze Handelswoche.

## Nur aus dem eigenen Bestand

Das Wochenblatt recherchiert nicht. Es bekommt die Ausgaben der Woche, einen Rückblick und die Marktdaten, und daraus muss es seinen Text machen. Geschrieben wird es von einem anderen Sprachmodell als die Tageszeitung. So beurteilt kein Modell seine eigenen Texte.

Vor dem Erscheinen prüft ein Programm, ob jeder Vorgang am Anfang und am Ende ein Datum trägt und ob es jede Ausgabe, auf die verwiesen wird, wirklich gibt. Erfundene Verweise fallen damit auf, falsch verstandene allerdings nicht.

## Die Gegenlese fand drei Fehler

Die erste Ausgabe wurde deshalb vollständig gegengelesen, 51 Behauptungen gegen die Tagesausgaben. 48 stimmten. Die drei anderen sind noch am selben Tag berichtigt, und zwei davon steckten ausgerechnet in der Selbstkritik.

Das Modell sollte ja schreiben, wo die Tageszeitung danebenlag, und fand dabei Fehler, die es gar nicht gab. Einmal hielt es der Zeitung vor, einen Hinweis übersehen zu haben, den sie am 20. Juli selbst gegeben hatte, und einmal warf es ihr vor, ein Risiko im Libanon unterschätzt zu haben, was die Ausgabe vom 22. Juli gar nicht hergab. Der dritte Fehler war ein falsch zugeordnetes Datum.

Die Pflicht zur Selbstkritik bleibt trotzdem drin, ihr Ergebnis muss nur genauso nachgeprüft werden wie alles andere.

## Zwanzig Minuten ohne Zeitung

Beim Bau ging am Vormittag noch etwas schief. Beide Zeitungen entstehen mit [Hugo](https://gohugo.io/) aus demselben Repository, mit denselben Vorlagen. Ein falsch formatierter Beitrag ließ den Bau scheitern, und weil der sein Zielverzeichnis vorher schon geleert hatte, war die Tageszeitung rund zwanzig Minuten lang nicht erreichbar.

Seitdem baut Hugo zuerst in einen Zwischenordner. Ausgeliefert wird nur, was fehlerfrei durchgelaufen ist, sonst bleibt die letzte gute Fassung stehen.

Am Sonntag erscheint das Wochenblatt zum ersten Mal nach Zeitplan. Ob es der Tageszeitung dann wieder Fehler vorhält, die sie nicht gemacht hat, wird man dort sehen.

## Nachtrag vom 2. Januar 2027

Die Sonntagsausgabe vom 26. Juli trägt sieben Berichtigungen vom selben Tag. Mehrfach hatte das Modell den Tag, an dem eine Ausgabe erschien, für den Tag gehalten, an dem etwas geschah.

Eine Woche später war das Material um gut ein Fünftel gewachsen, und der Auftrag war damit zu lang für das Modell. Für diesen Fall stand ein zweites bereit, aber auch das scheiterte, weil es in einem anderen Verzeichnis startete als beim Test, und so kam die Ausgabe mit knapp einer Stunde Verspätung.

Seitdem schreibt dasselbe Modell das Wochenblatt und die Tageszeitung. Der fremde Blick auf die eigenen Texte ist damit weg, das war der Preis dafür. Geblieben sind die Prüfung durch das Programm und die tägliche Gegenlese der Tagesausgaben. Die Einzelheiten stehen unter [Der Ersatzweg scheiterte im ersten Ernstfall](https://news.hnsstrk.de/technik/2026-08-02-der-ersatzweg-scheiterte-im-ersten-ernstfall/).
