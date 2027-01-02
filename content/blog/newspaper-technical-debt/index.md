---
title: "Technische Schulden, wenn eine KI den Code schreibt"
date: 2027-01-02T10:21:58+01:00
draft: true
description: "Nach einem halben Jahr räumt Claude Code meine KI-Zeitung auf. Gefunden hat es vergessene Übergänge, doppelte Arbeit und eine Liste mit Resten."
tags: ["ki", "claude-code", "ki-agenten", "refactoring", "performance", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Im Code meiner Zeitung stand seit August ein Satz über eine Übergangslösung: „Kann entfallen, sobald kein Item mehr einen Hash der alten Form trägt.“ Nachgesehen hatte seitdem niemand. Am 2. Januar waren es noch rund 6.400 Meldungen.

So etwas heißt technische Schuld. Man löst etwas vorläufig, es funktioniert, und die Rechnung kommt später, weil jeder weitere Umbau auf das Vorläufige Rücksicht nehmen muss. Das gibt es in jedem Projekt. Die [Lage am Morgen](https://news.hnsstrk.de/) programmieren aber fast nur KI-Agenten, und eine neue Sitzung weiß von so einem Satz nichts, solange sie die Datei nicht liest.

Nach einem guten halben Jahr sollte Claude Code deshalb alles noch einmal durchsehen und die Schulden abbauen. Der Bau des Registers dauert danach 30 statt 101 Sekunden, allerdings erst, nachdem ich zweimal nachgefragt hatte.

## Was liegen geblieben war

Die erste Runde brachte vor allem Ballast zutage. 425 erledigte Prüfberichte, Konzepte und Messdateien sind jetzt weg und stehen nur noch in der Versionsgeschichte. Dazu kam ein Prüfschritt, der von Oktober bis November probeweise mitgelaufen war und dessen Ergebnisse kein Lauf je benutzt hat. Abgeschaltet war er längst, sein Code stand noch da.

Unangenehmer sind Fehler, die keiner bemerkt. Eine Kontrolle sucht jeden Tag in den Protokollen nach Warnungen, und seit dem 21. Oktober fand sie keine mehr. Die Läufe wurden dort inzwischen anders bezeichnet, und die Kontrolle suchte weiter nach dem alten Namen.

## „Und warum hast du die offenen Punkte nicht behoben?“

Claude Code meldete, das Aufräumen sei fertig, und hängte eine Liste mit Punkten an, die noch offen waren. Schneller geworden sei kaum etwas, das sei auch nicht der Engpass gewesen.

Auf meine Frage nach den offenen Punkten kam eine ehrliche Antwort. Für zwei gab es einen Grund: Der eine hängt an einem Fehler in einem fremden Programm, der andere an einem Umbau, der bis März ohnehin kommt. Die beiden übrigen hätte es mir vorlegen müssen, statt sie nur aufzulisten. Sein Vorschlag war, daraus zwei Aufgaben für die nächsten Tage zu machen.

Ich wollte sie gleich erledigt haben. Der eine Punkt waren die Meldungen aus dem ersten Absatz. Jede trägt eine Prüfsumme, an der die Zeitung erkennt, ob sich etwas geändert hat, und im August hatte sich deren Form geändert. Die 6.400 alten sind jetzt umgerechnet, der Übergang ist aus dem Code verschwunden.

Der andere war eine Serveradresse, die an rund 30 Stellen im Code stand. Beim [Umzug im September](/blog/self-writing-newspaper-part-3/) waren es schon einmal 65 fest eingetragene Pfade gewesen. Jetzt steht die Adresse an einer Stelle, und ein Test schlägt an, sobald sie wieder irgendwo im Code auftaucht.

## Wo die Zeit blieb

Außerdem sollte Claude Code noch einmal nach der Geschwindigkeit sehen, und dort war dann doch einiges zu holen:

| Arbeitsschritt | vorher | nachher |
|---|---|---|
| Register bauen | 101 s | 30 s |
| Fällige Registereinträge auflisten | 15,4 s | 0,35 s |
| Statistik rechnen | 37 s | 14 s |
| Alle 5.210 Tests | rund 10 min | 1:47 min |

Das Register weiß zu jedem Namen, in welchen Meldungen er vorkommt. Dafür hielt das Programm jeden Namen gegen jede Meldung, 28,7 Millionen Mal. Mitte September hatte es noch ein paar Hundert Einträge, inzwischen sind es über 4.000. Jetzt schlägt es zuerst in einer Wortliste nach, welche Meldungen überhaupt infrage kommen, und prüft nur noch rund 460.000 Paare genau. Das Ergebnis ist dasselbe, verglichen an 193 Ausgaben.

Bei der Statistik half der erste Umbau auf dem Notebook, auf dem Server aber fast gar nicht. Dort gingen 23 der 37 Sekunden dafür drauf, eine einzige Datei von 4 MB einzulesen. Mit einem schnelleren Leser für dasselbe Format sind es drei.

Die Tests laufen nun in acht Prozessen gleichzeitig. Dabei kam heraus, dass vier Testdateien nur bestanden hatten, weil zufällig eine andere vor ihnen geladen war.

Nicht alles hat geholfen. Andere Einstellungen für die Datenbank brachten in der Messung nichts und sind deshalb verworfen. Jeder Wert in der Tabelle stammt aus einer einzigen Messung, und was davon morgens bei der ganzen Ausgabe ankommt, ist noch nicht gemessen.

## Nach dem „fertig“

Gefunden hat Claude Code die Schulden selbst, auch die beiden, die es liegen ließ. Sie standen dann eben auf einer Liste, so wie der Satz vom August im Code.

Hätte ich die Meldung einfach abgenickt, wären daraus zwei weitere Aufgaben geworden. Wer mit Agenten programmiert, sollte deshalb nach jedem „fertig“ einmal fragen, was noch offen ist und warum.
