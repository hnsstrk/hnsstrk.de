---
title: "Wie meine KI-Zeitung Kriegsgefahr erkennen soll"
date: 2026-12-27T20:48:57+01:00
draft: false
description: "Regeln, die militärische Drohungen erkennen sollen, nachgerechnet an 47.662 Meldungen aus fast sechs Monaten."
tags: ["ki", "llm-agent", "messung", "datenvisualisierung", "automation", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
featured_image: "zwei-faehnchen.webp"
---

Haben wir die Kuba-Krise eigentlich in der Zeitung? Das wollte ich am 27. Dezember von Claude Code wissen.

Die Antwort war: ein bisschen. Die [Lage am Morgen](https://news.hnsstrk.de/) meldete an dem Tag acht amerikanische Tankflugzeuge in Florida. Es waren mindestens 16, und eine Meldung mit einer höheren Zahl lag am Abend davor schon in der Datenbank. Die Drohung des US-Präsidenten vom 24. Dezember fehlte ganz. Neue Sanktionen vom 18. Dezember, 15 davon gegen Kuba, hatte ein Lauf gelesen und verworfen.

Die Ausgabe ist inzwischen berichtigt. Dahinter steckt aber noch eine andere Frage: Kann ein Programm merken, dass sich zwischen zwei Staaten etwas zusammenbraut?

![Modellfigur eines Druckers mit Schürze und Schiebermütze, die ein rotes Fähnchen bei Kuba in eine alte Weltkarte steckt. Ein zweites steckt bei Oman, daneben quillt ein Korb voller Zettel über](zwei-faehnchen.webp "Der Drucker aus der Druckerei dieses Hauses, erzeugt mit Nano Banana 3")

## Regeln mit Frist

Seit dem 25. Dezember hat die Zeitung eine Testseite namens [Lageeinschätzung](https://news.hnsstrk.de/lageeinschaetzung/). Dort steht vorher fest, welche Beobachtung zählt, was darauf folgen könnte und bis wann. Trifft eine Regel zu, erscheint eine Spekulation mit Frist. Nach Ablauf kommt das Ergebnis dazu, und es bleibt stehen, auch wenn nichts passiert ist.

Bisher schauten die aktiven Regeln nur auf Börsenkurse. Jetzt sind sechs dazugekommen, die auf Meldungen achten:

- eine öffentliche Drohung mit einem Militäreinsatz
- eine Drohung, zu der Truppen verlegt oder ungewöhnliche Manöver abgehalten werden
- die Räumung einer Botschaft oder der Aufruf an die eigenen Bürger, sofort auszureisen
- die Abriegelung eines Staates
- der Abbruch der Beziehungen bei einem bewaffneten Streit
- ein tödlicher Anschlag, den eine Regierung einem anderen Staat zuschreibt

Die Meldungen liest Jev, das kleine Modell aus [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/). Es schreibt keinen Text und beantwortet nur feste Fragen, jeweils mit einer Zahl zwischen 0 und 1. Droht hier jemand? Wer wem? Ist das neu? Ab einer festen Schwelle gilt die Antwort als Ja, bei der Drohung ab 0,5. Den Rest rechnet ein Programm, und das verlangt fast immer Meldungen aus zwei verschiedenen Häusern. Eine Ausnahme sind die amtlichen Reisehinweise der USA. Wenn dort wegen Kriegsgefahr neu steht, dass Botschaftspersonal abzieht oder alle Amerikaner das Land sofort verlassen sollen, reicht das allein.

## 47.662 Meldungen

Bevor die Regeln eingeschaltet wurden, liefen sie über alles, was seit dem 12. Juli erfasst ist. So sieht das bei der Drohung aus:

![Balkendiagramm: 47.662 Meldungen erfasst, 8.625 der KI vorgelegt, 246 als Drohung erkannt, 45 nach Prüfung auf Neuheit, Staaten und Krieg. Daraus werden fünf Fälle mit zwei Quellen: dreimal Iran im laufenden Krieg, dazu Oman am 17. August und Kuba am 26. Dezember](trichter.svg "Vom Meldungsstrom bis zu den zwei Fähnchen")

Die meisten Meldungen fallen schon durch eine einfache Wortsuche heraus. Von den 246 erkannten Drohungen sind viele alt, oder sie betreffen Staaten, die längst Krieg führen. Fünf Fälle haben am Ende zwei Quellen.

Dreimal ist es der Iran, und den haben die USA und Israel längst angegriffen, was in diesen Meldungen nur nicht dabeistand. Übrig bleiben zwei. Dem Oman hat der US-Präsident im August gedroht, danach wurde in den 49 Tagen der Frist kein Angriff gemeldet. Bei Kuba weiß es noch niemand.

## Übung oder Angriff?

Von mir kam die Frage nach den Übungen. Vor dem russischen Überfall auf die Ukraine gab es ein großes Manöver in Belarus, und im Nachhinein war das ein ziemlich deutliches Zeichen, auch wenn es damals kaum jemand deuten konnte.

Also wurde auch das nachgerechnet, an 920 Meldungen. Gezählt haben nur ungewöhnliche Übungen, zum Beispiel kaum angekündigte oder solche, bei denen eine Landung geprobt wird.

![Zwei Zeitachsen von Juli bis Dezember: Mit einer Quelle gibt es acht Auslösungen, darunter Philippinen, Taiwan, Nordkorea und Kuba, mit zwei Quellen keine einzige](uebungen.svg "Beschriftet ist jeweils der Staat, in dessen Nähe geübt wurde")

Reicht eine Quelle, löst die Regel achtmal aus. Die Estland-Übung im Juli war so ein Fall, und angegriffen wurde dort niemand. Verlangt man zwei Quellen, löst sie nie aus, auch bei Kuba nicht.

Beides hilft nicht weiter, und deshalb zählt eine Übung jetzt nur zusammen mit einer Drohung.

Taiwan war dabei ein eigener Fall. Es ist kein Mitglied der Vereinten Nationen und fehlte deshalb in der Staatenliste. Jetzt zählt Taiwan mit, denn dort herrscht fast schon ein schwebender Kriegszustand, und das lässt man in so einer Auswertung besser nicht weg.

## Wo das Modell unsicher ist

Eine Zahl zwischen 0 und 1 klingt genau. Ob man sich darauf verlassen kann, hängt an der Frage.

![Zwei Verteilungen der Antworten: Bei der Frage nach abgebrochenen Beziehungen liegen 91 Prozent der Werte unter 0,1. Bei der Frage nach der Abriegelung sind es 45 Prozent, der Rest verteilt sich bis 1](antworten.svg "Links ist sich das Modell fast immer sicher, rechts oft nicht")

Ob zwei Staaten ihre Beziehungen abgebrochen haben, ist für das Modell fast immer klar. Bei der Abriegelung landet ein Viertel der Antworten zwischen 0,3 und 0,7. Dort entscheidet dann oft ein einzelnes Wort, ob die Regel anschlägt.

Eine Blockade läuft derzeit wirklich, die der USA gegen den Iran. Sehr viele Meldungen erwähnen sie nebenbei, und dann ist „Wird hier ein Staat abgeriegelt?“ eben schwer zu beantworten. Die Frage wurde danach enger gefasst.

Ein paar Fehler hatten denselben Grund. „Wir schließen nichts aus“ galt zuerst als Drohung, und die Zusage, nicht anzugreifen, auch. Beides steht jetzt als Gegenbeispiel in der Frage. Bei Waffenlieferungen hat das nicht geholfen: Die hält das Modell weiterhin gern für eine Beteiligung am Krieg.

## Die Sanktionen

Bleibt noch, warum die Sanktionen untergingen. Ein Teil blieb in der Vorsortierung hängen, bevor überhaupt ein Lauf sie sah. In der Frage an Jev kamen Sanktionen, Embargos und ausgewiesene Diplomaten schlicht nicht vor. Die Liste vom 18. Dezember kam zwar durch, nur schrieb keine Regel vor, dass so etwas in die Zeitung gehört. Beides ist geändert.

![Balkendiagramm vor und nach der Änderung: Meldungen über Sanktionen und Embargos 0 von 10, danach 10 von 10. Ähnlich klingende Meldungen ohne Belang jeweils 0 von 44. Zufällige Meldungen 131 und 128 von 500](vorsortierung.svg "Eine geänderte Frage, drei Proben")

Nach der Änderung kommen alle zehn Beispiele durch, und die Gesamtmenge bleibt fast gleich. Zehn sind allerdings wenig. Sechs davon dienten beim Formulieren als Vorlage, die echte Gegenprobe sind also nur vier.

Gekostet hat das Messen knapp drei Dollar.

## Laufende Kriege

Damit der Iran nicht jede Woche als neues Vorzeichen auftaucht, braucht das Programm eine Liste der laufenden Kriege. Geplant war, sie einmal in der Woche von Hand zu pflegen. Dabei ergibt sich das doch aus den Nachrichten.

Jetzt macht das ein eigener Agent, jeden Tag vor der neuen Ausgabe. Er liest, wer wessen Gebiet angegriffen hat, und trägt ein neues Paar nur mit zwei Quellen ein. Ich bekomme dann eine Nachricht. Zur Probe fehlte in seiner Liste Israel gegen den Libanon, und das hat er gefunden.

## Mit einer KI nachbauen

Das Verfahren passt auch zu anderen Themen, etwa Rückrufen, Gesetzesänderungen oder Lieferengpässen. Man braucht nur genug alte Meldungen, um eine Regel vorher auszuprobieren.

### Was man braucht

- ein Archiv mit Meldungen aus mehreren Monaten, mit Datum und Quelle
- ein kleines Modell, das Ja-Nein-Fragen mit einer Wahrscheinlichkeit beantwortet
- ein paar Fälle, bei denen man die richtige Antwort kennt
- eine Obergrenze für die Kosten

### Der Auftrag

Er ist aus unserem Vorgehen abgeleitet und so nicht am Stück erprobt.

```prompt
Bau mir eine Regel, die in meinem Meldungsarchiv [Ort] dieses Ereignis erkennt: [Beschreibung]. Eingeschaltet wird sie erst, wenn ich die Zahlen gesehen habe.

Die Regel
- Schreib zuerst in einem Satz auf, was zählt und was nicht. Nenn auch, was darauf folgen soll und bis wann.
- Zerleg sie in einzelne Fragen: Was ist passiert, wer ist beteiligt, ist es neu? Das Modell beantwortet nur diese Fragen, den Rest rechnet ein Programm.
- Verlang Meldungen aus zwei unabhängigen Quellen.

Vor dem Messen
- Sortier mit einer einfachen Wortsuche vor und schätz die Kosten. Obergrenze: [Betrag].
- Leg gestellte Fälle an, die auslösen müssen, und ähnliche, die es nicht dürfen.

Messen
- Rechne die Regel über das ganze Archiv. Zeig mir, wie viele Meldungen nach jeder Stufe übrig bleiben.
- Liste jede Auslösung mit Datum und Belegen auf und sag, ob sie berechtigt war.
- Rechne auch mit nur einer Quelle, damit ich den Unterschied sehe.
- Zeig mir je Frage, wie sich die Antworten zwischen 0 und 1 verteilen.

Ergebnis
- Sag dazu, welche Fälle du beim Formulieren schon kanntest. Die zählen nicht als Beleg.
- Empfiehl auch „nicht einschalten“, wenn die Regel nichts taugt.
```

### Die Reihenfolge

1. Regel und Frist festlegen.
2. Gestellte Fälle durchspielen, Fragen nachschärfen.
3. Über das Archiv rechnen.
4. Jede Auslösung nachlesen.
5. Einschalten oder verwerfen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was dagegen hilft |
|---|---|---|
| „Nicht ausschließen“ galt als Drohung | die Frage nannte keine Gegenbeispiele | Grenzfälle in die Frage schreiben |
| Kurze Meldungen galten als alt | sie nennen oft keinen Tag | ohne Angabe gilt die Meldung als neu |
| Ein laufender Krieg sah aus wie ein Vorzeichen | die Meldung erwähnte ihn nicht | eine eigene Liste führen |

### Die Prüfliste

- Steht die Frist fest, bevor die Regel läuft?
- Ist jede Auslösung bis zur Meldung nachvollziehbar?
- Bleiben auch die Fehlalarme sichtbar?

### Was es nicht kann

Die Rechnung zeigt, was die Regel erkennt. Ob auf eine Drohung ein Angriff folgt, zeigt sie nicht. Dafür gibt es zum Glück viel zu wenige Fälle.

## Was noch offen ist

Die Regeln sind entstanden, als Kuba und Oman schon bekannt waren. Dass sie dort anschlagen, beweist also nichts. Kuba steht auf der Testseite deshalb außer Wertung: mit Frist und Ergebnis, aber ohne mitzuzählen. Bei Oman war die Frist schon um.

Nachsehen werde ich bei Kuba trotzdem. Vom 26. Dezember an gerechnet laufen die 49 Tage am 13. Februar ab.

## Nachtrag vom 28. Dezember

So lange musste ich gar nicht warten. Am Tag darauf haben die USA Ziele in Kuba angegriffen, so sagt es jedenfalls Präsident Trump. Kuba hatte das am Vormittag noch nicht bestätigt.

Auf der Testseite steht Kuba jetzt als „eingetreten“, mitgezählt wird es aber trotzdem nicht. Die Zeitung selbst hat den Angriff verpasst: Redaktionsschluss ist früh am Morgen, und gemeldet wurde er erst, als die Ausgabe schon fertig war. Aufgefallen ist mir das selbst, ein Programm dafür gab es noch nicht.

Jetzt sieht tagsüber jede Stunde ein Lauf nach, ob ein Staat einen anderen neu angreift. Zwei Häuser müssen es melden, und laufende Kriege zählen nicht. Nachgerechnet an 3.004 Meldungen seit Juli hätte er fünfmal Bescheid gesagt, einmal davon zu Unrecht: In Libyen wurde ein russisches Schiff getroffen, und das Programm machte daraus einen Angriff auf Libyen.

Ich bekomme dann eine Nachricht mit einem fertigen Hinweis für die Titelseite, und freigeben muss ich ihn dann noch selbst.

Ob ein Programm merkt, dass sich zwischen zwei Staaten etwas zusammenbraut, ist damit nicht beantwortet. Kuba kannte ich schon, als die Regeln entstanden sind. Ob sie auch etwas erkennen, nach dem ich vorher nicht gefragt habe, muss sich erst zeigen.
