---
title: "Was kosten kritische Rohstoffe?"
date: 2026-09-22T16:45:00+02:00
draft: false
description: "Die EU führt 34 kritische Rohstoffe, aber nur für vier zeigt meine Zeitung einen täglichen Börsenpreis. Was eine KI-Zeitung mit den übrigen dreißig macht."
tags: ["ki", "rohstoffe", "datenqualitaet", "messung", "automation"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Gallium steckt in Halbleitern, Antimon in Munitionszündern, Wolfram in panzerbrechender Munition. Wenn China die Ausfuhr solcher Stoffe beschränkt, steht das in meiner Zeitung, der [Lage am Morgen](https://news.hnsstrk.de/), und da wäre es nützlich, daneben auch zu zeigen, was sie kosten.

Das geht bei den meisten nicht. Die EU führt in einer [Verordnung](https://eur-lex.europa.eu/eli/reg/2024/1252/oj) 34 kritische Rohstoffe auf, und einen täglichen Börsenpreis habe ich nur für vier davon: Kupfer, Aluminium, Platin und Palladium. Die standen längst auf der Märkte-Seite der Zeitung. Für einige der übrigen gibt es wenigstens Monatswerte, und zwar beim Internationalen Währungsfonds.

## Wer die Preise kennt

Für Gallium, Germanium, Antimon, Wolfram und Bismut stellt keine Börse einen Preis fest. Das tun kommerzielle Agenturen, die ihre Preise an Kunden verkaufen. Für Kobalt und Lithium gibt es zwar Terminkontrakte, aber kaum jemand handelt sie, einer davon hatte in sechs Monaten einen einzigen Handelstag.

Naheliegend war der Preismonitor der Deutschen Rohstoffagentur. Er deckt 24 der 34 Stoffe ab, erscheint monatlich und kommt aus einem Amt. Im Dokument steht allerdings auch, dass die Daten nicht weitergegeben werden dürfen, weil sie von genau diesen Agenturen stammen. Damit war er raus.

## Der Umweg über Aktien

Bleibt die Frage, ob sich der Preis an den Firmen ablesen lässt, die einen Rohstoff fördern oder verarbeiten. 52 Aktien und Fonds sind dafür durchgemessen: Werden sie täglich gehandelt, ist der Umsatz groß genug, und bewegen sie sich wirklich eigenständig?

An der letzten Frage ist zum Beispiel eine Firma gescheitert, die Antimon neben Gold fördert. Ihre Aktie läuft zu großen Teilen mit dem Goldpreis mit, sie hätte also als Antimon auf der Seite gestanden und Gold gezeigt.

Übrig blieben sieben Werte für fünf Rohstoffe: Wolfram, Antimon, Lithium, Germanium und Titan. Für Kobalt, Graphit und Magnesium fand sich im Westen keiner, der genug gehandelt wird. Und auch bei den sieben gilt, dass eine Aktie kein Rohstoffpreis ist, denn in ihr steckt immer auch die Firma selbst.

## Ein Index vom Währungsfonds

Der Fund des Tages war der Internationale Währungsfonds. Er veröffentlicht [Monatsreihen](https://www.imf.org/en/Research/commodity-prices) für acht passende Rohstoffe, darunter Kobalt, Lithium und Silizium, frei abrufbar und ausdrücklich zur Weitergabe freigegeben. Ein früherer Versuch war daran gescheitert, dass sich eine Länderkennung geändert hatte und die alte Abfrage statt eines Fehlers einfach nichts mehr lieferte.

Die Zeitung zeigt daraus ab morgen einen Index, bei dem das Jahr 2016 gleich 100 ist. Der Grund ist die Beschriftung: Bei Lithium fehlt die Einheit, und bei Kobalt ist sie falsch. Wer die Angabe übernimmt, veröffentlicht einen Pfundpreis, der um den Faktor 2.205 zu hoch ist. So viele Pfund hat eine Tonne. Vier der acht Reihen mit dem jüngsten Monatswert:

| Rohstoff | Index (2016 = 100) | gegenüber dem Vorjahr |
|---|---|---|
| Kobalt | 219 | +70 % |
| Lithium | 152 | +82 % |
| Silizium | 112 | −7 % |
| Molybdän (nicht auf der EU-Liste) | 510 | +50 % |

## Dreißigmal derselbe Satz

Schwieriger als der Abruf war eine eigene Regel: Jede Gruppe der Märkte-Seite muss im täglichen Text vorkommen. Bei einem Wert, der sich einmal im Monat ändert, hätte das Sprachmodell an 29 von 30 Tagen dieselbe Zahl neu deuten müssen.

Deshalb kommt die Gruppe im Text nur an dem Tag vor, an dem ein neuer Monatswert da ist. Dafür musste sich die Datenbank ändern, denn bisher bekam dort jede Zeile jede Nacht das aktuelle Datum, auch wenn der Wert derselbe geblieben war.

## Dreizehn neue Suchwörter

Wo es keine Zahl gibt, bleiben die Meldungen, und auch da fehlte etwas. Die Vorsortierung, die jeden Tag die passenden Nachrichten heraussucht, kannte zur Exportkontrolle kein einziges deutsches Suchwort. „China verschärft Exportkontrollen für Seltene Erden“ fand sie nur über die inhaltliche Ähnlichkeit, weil das Wort Rüstung nicht vorkommt.

Jetzt sind es dreizehn Suchwörter mehr. Drei naheliegende fielen in der Probe durch, weil sie das Falsche fanden. „Lieferkette“ brachte Niedrigwasser und ein Sonntagsfahrverbot, „supply chain“ 41 gewöhnliche Wirtschaftsmeldungen. „BAFA“, die Abkürzung für das Bundesamt, das Rüstungsexporte genehmigt, holte den südafrikanischen Fußballverband herein.

Kobalt hat nach diesem Tag immerhin einen Monatswert. Graphit und Magnesium haben weiterhin nichts, und bei Gallium und Germanium erfährt man vom Preis weiterhin nur, wenn jemand darüber schreibt.

*Nachtrag vom 2. Januar 2027: Seit dem 27. Dezember zeigt die [Märkte-Seite](https://news.hnsstrk.de/maerkte/) auch, aus welchen Ländern die EU einige dieser Stoffe bezieht und wie groß der Anteil Chinas ist. Die Zahlen stammen von Eurostat.*
