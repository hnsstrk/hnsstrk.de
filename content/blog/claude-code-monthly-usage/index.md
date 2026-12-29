---
title: "Was Claude Code bei mir im Monat verbraucht"
date: 2026-12-29
draft: true
description: "15,6 Milliarden Token im Dezember, und fast alles davon ist wiederholtes Lesen. Was Claude Code und meine KI-Zeitung verbrauchen, warum einfaches Zählen das Doppelte ergibt und ein Skript für die eigenen Zahlen."
tags: ["claude-code", "token", "kosten", "ki-zeitung", "erfahrungsbericht"]
toc: true
featured_image: ""
categories: ["KI und Technik"]
series: ["Claude Code"]
---

Im Dezember hat Claude Code bei mir 15,6 Milliarden Token verarbeitet. Wer das über die Programmierschnittstelle von Anthropic bezahlt, bekommt eine Rechnung über 9.268 Dollar. Ich habe 214,20 Euro bezahlt, denn so viel kostet mein Abo im Monat.

<!--more-->

Ein Token ist ein Wortstück, und nach Token wird abgerechnet. Die Zahlen stammen aus den Protokollen, die Claude Code auf meinen beiden Rechnern ablegt, und reichen bis zum 29. Dezember. Gezählt hat Claude Code selbst. Die Frage dahinter: Wofür geht das alles drauf?

## Das meiste ist Wiederholung

Von hundert Token im Dezember waren 95 gelesener Cache. Bei jedem Schritt bekommt das Modell nämlich das ganze Gespräch noch einmal vorgelegt, mit allen Dateien, die es schon gelesen hat. Damit das bezahlbar bleibt, merkt sich Anthropic den unveränderten Teil und berechnet dafür nur einen Bruchteil. Diesen Zwischenspeicher nennt man Cache.

Ohne ihn stünden auf derselben Rechnung 66.480 Dollar.

Was das Modell am Ende wirklich schreibt, macht nicht einmal ein Prozent der Token aus, aber gut ein Fünftel der Kosten. Lange Gespräche sind also teurer als lange Antworten.

## Wofür es draufgeht

| Bereich im Dezember | Dollar zum Listenpreis |
|---|---:|
| Eigene Programme | 5.433 |
| Sonstiges | 1.559 |
| Bau an der Zeitung | 761 |
| Notizen | 715 |
| Lernseite für die Kinder | 469 |
| Diese Webseite | 331 |

„Sonstiges“ ist so groß, weil dort jede Sitzung landet, die ich nicht in einem Projektordner gestartet habe.

Die Hälfte der Kosten verursachen die Unteragenten. Das sind weitere Instanzen, die Claude Code für Teilaufgaben losschickt und die ihr Material jeweils selbst lesen. Am teuersten Tag, dem 18. Dezember, kamen so 1.280 Dollar zusammen, an einem mittleren Tag waren es 292.

Das ist viel. Anthropic [nennt für Firmenkunden](https://code.claude.com/docs/en/costs) im Schnitt 13 Dollar je Entwickler und Arbeitstag, und neun von zehn bleiben unter 30.

## Beim ersten Zählen war es doppelt so viel

Auf dem Mac kam die erste Zählung über alle Monate auf 70 Milliarden Token. Tatsächlich waren es 31. Claude Code schreibt eine Antwort nämlich in mehreren Zeilen ins Protokoll, je eine für Nachdenken, Text und Werkzeugaufruf, und in jeder Zeile steht der Verbrauch der ganzen Antwort. Wer die Zeilen addiert, zählt mehrfach. Auch die Statistikdatei, die Claude Code selbst führt, zählt jede Zeile.

Für die Monate davor sind die Zahlen deshalb richtig gezählt, aber unvollständig:

| Monat | Milliarden Token | Dollar zum Listenpreis | |
|---|---:|---:|---|
| September | 5,5 | 2.888 | nur ein Rechner, ab dem 18. |
| Oktober | 7,3 | 4.369 | nur ein Rechner |
| November | 9,1 | 4.203 | nur ein Rechner, zwei Wochen lückenhaft |
| Dezember | 15,6 | 9.268 | beide Rechner, bis zum 29. |

Dass Protokolle fehlen, liegt an einer Voreinstellung: Claude Code [löscht sie nach 30 Tagen](https://code.claude.com/docs/en/claude-directory). Wer länger zurückblicken will, setzt in `~/.claude/settings.json` den Wert `cleanupPeriodDays` höher.

## Und die Zeitung?

Jeden Morgen schreibt eine KI [meine Zeitung](/series/zeitung/). Das läuft nicht über Claude Code, sondern über mein ChatGPT-Abo.

An einem gewöhnlichen Dezembertag ruft sie 176-mal ein Modell auf und arbeitet knapp 50 Minuten. Zum Listenpreis von OpenAI kostet das 1,90 Dollar. Dazu kommt ein zweites Modell, das die Belege prüft. In einer Woche Ende November kosteten beide zusammen 4,10 Dollar am Tag, hochgerechnet also rund 120 Dollar im Monat.

Teuer ist etwas anderes. Seit Mitte September habe ich für 5.369 Dollar mit Claude Code an der Zeitung gebaut. Das Schreiben kostete seit Anfang September zusammen 358 Dollar, ein Fünfzehntel davon.

## Den eigenen Verbrauch zählen

Dieses Skript zählt die Protokolle auf deinem Rechner aus und lässt die doppelten Zeilen weg. Es liest nur die Zählwerte und sendet nichts:

{{< source "verbrauch.py" "verbrauch.py" >}}

Bei mir braucht es auf dem Mac eine Viertelminute und gibt je Monat eine Zeile aus:

```text
Monat     Mio. Token   davon Cache   Ausgabe   USD zum Listenpreis
2026-12      9,114.4          95%      53.6        5,293
```

Es rechnet alle Monate mit den [Preisen von heute](https://platform.claude.com/docs/en/about-claude/pricing), und Aufrufe des Beratermodells fehlen darin. Deshalb liegt es etwas unter meinen Zahlen oben. Verbrauch in der Cloud, auf Servern und in der Claude-App steht in diesen Protokollen gar nicht.

Der Listenpreis bleibt eine gedachte Rechnung. Er zeigt aber, welche Arbeit viel verbraucht, und das ist auch mit Abo nützlich, weil dort irgendwann das Kontingent leer ist.
