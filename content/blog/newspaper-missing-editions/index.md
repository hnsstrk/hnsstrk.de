---
title: "Meine KI-Zeitung ist zweimal ausgefallen"
date: 2026-11-24T19:08:00+01:00
draft: false
description: "Im November ist meine KI-Zeitung zweimal nicht erschienen, obwohl der Stoff fertig war. Einmal gab das Modell auf, einmal war die Prüfung zu wörtlich."
tags: ["ki", "llm-agent", "fehlersuche", "automation", "qualitaetssicherung", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Am 14. November gab es morgens keine [Lage am Morgen](https://news.hnsstrk.de/). Dabei war der Stoff da: Fünf KI-Läufe hatten nacheinander ihre Gebiete recherchiert und ihre Zuarbeiten abgeliefert, und der letzte Lauf sollte daraus nur noch die Zeitung zusammensetzen. Nach zwei Minuten meldete er, eine tragfähige Ausgabe sei nicht möglich, und hörte auf.

Acht Tage später fehlte auch das [Wochenblatt](https://wochenblatt.hnsstrk.de/). Diesmal war der Text sogar geschrieben, er kam nur nicht durch die Prüfung.

Heute sind beide Ausgaben nachgereicht. Ausgefallen war in beiden Fällen keine Technik, es hat jeweils eine Sicherung ausgelöst, die eigentlich vor Fehlern schützen soll.

## Die Notbremse

Der letzte Lauf darf abbrechen, und das ist Absicht: Wenn technisch etwas kaputt ist, soll er nicht auf Biegen und Brechen eine Zeitung veröffentlichen. Dass Lücken in der Recherche kein solcher Grund sind, stand aber nicht ausdrücklich in der Regel.

Vier der fünf Zuarbeiten hatten an diesem Morgen vermerkt, dass ihre Prüfung nicht vollständig war, manche gleich mehrfach. Das Modell las das als Grund zum Aufgeben. Am Tag davor hatten genauso viele Vermerke in den Protokollen gestanden, und da war die Zeitung ganz normal erschienen:

| Tag im November | Vermerke | Ausgabe erschienen |
|---|---|---|
| 8. und 9. | 0 | ja |
| 10. | 3 | ja |
| 11. | 6 | ja |
| 12. | 5 | ja |
| 13. | 11 | ja |
| 14. | 11 | nein |

Am 10. November, an dem Tag, an dem die Vermerke anfangen, war eine neue Regel in Kraft getreten. Seitdem muss zu jedem Punkt aus den täglichen Kriegsberichten des [Institute for the Study of War](https://www.understandingwar.org/) ausdrücklich entschieden werden, ob er in die Zeitung kommt. Die Läufe schafften das nicht immer und schrieben es dann auch hin.

## Warum die Nachhol-Stufe nicht half

Für ausgefallene Ausgaben gibt es eigentlich eine Nachhol-Stufe. Sie veröffentlicht eine Ausgabe, die fertig ist, aber nicht rechtzeitig online war, und weil es an diesem Morgen keine fertige Ausgabe gab, hatte sie nichts zu tun.

Jetzt stehen genau drei Gründe in den Regeln, aus denen der Lauf aufgeben darf:

1. Das Veröffentlichen selbst bricht ab.
2. Die Prüfung sperrt auch nach zwei Korrekturen noch.
3. Es gibt keine einzige Meldung vom Tag.

Lücken in den Zuarbeiten gehören ausdrücklich nicht dazu. Gibt der Lauf trotzdem auf, obwohl alles vorliegt, startet ihn ein Programm einmal neu. Die Entscheidung liegt damit nicht mehr allein bei dem Modell, das sie an zwei Tagen hintereinander verschieden getroffen hat.

Die fehlende Ausgabe hat heute ein eigener Lauf nachgeschrieben. Er durfte nur verwenden, was bis zu jenem Morgen bekannt war, und nach rund drei Minuten stand eine [Ausgabe mit 33 Punkten](https://news.hnsstrk.de/posts/2026-11-14-lage/), an der die Prüfung nichts auszusetzen hatte.

## Die Leerzeile

Beim Wochenblatt muss in der zweiten Zeile stehen, über welche Woche es berichtet. Das prüft ein Programm, und es liest dafür buchstäblich die zweite Zeile. Am 22. November hatte das Modell zwischen Schlagzeile und Wochenangabe eine Leerzeile gesetzt, und damit stand die Angabe in Zeile drei.

Dreimal schrieb das Modell den Text, und dreimal lehnte die Prüfung ihn ab. Danach war Schluss. Inhaltlich fehlte nichts.

Gelockert ist die Prüfung trotzdem nicht, denn sie soll ja streng sein. Davor läuft jetzt ein kleines Programm, das reine Formfehler behebt, zum Beispiel überzählige Leerzeilen und unsichtbare Zeichen am Dateianfang, und am Inhalt nichts ändert. Der Entwurf vom Sonntag lag noch da, kam nach der Reparatur durch die Prüfung und ist jetzt [mit Vermerk erschienen](https://wochenblatt.hnsstrk.de/ausgaben/2026-11-22-wochenblatt/). Bei der Tageszeitung hätte dasselbe passieren können, deshalb läuft das Programm dort auch.

## Vier Wochen ohne Gegenprobe

Bei der Suche fiel noch etwas auf. Jeden Sonntag vergleicht ein zweites Modell die Kriegsberichte mit dem, was in der Zeitung stand. Seit Ende Oktober kam dabei nichts mehr heraus, weil es jedes Mal länger als die erlaubten fünf Minuten brauchte.

Der Fehler hat sich selbst verschlimmert. Fiel eine Prüfung aus, sollte die nächste den Zeitraum mit abdecken, erst zwei Wochen, dann drei, und so wuchs der Auftrag mit jedem Scheitern und scheiterte dadurch erst recht. Jetzt sind es immer sieben Tage, und das Modell hat eine Viertelstunde Zeit. Ob das reicht, zeigt der nächste Sonntag.

Strenger werden solche Sicherungen fast von allein, weil nach jedem Fehler eine Regel dazukommt. Ob eine davon inzwischen zu streng ist, prüft bisher kein Programm. Bei diesen beiden hat es erst die fehlende Ausgabe gezeigt.

*Nachtrag vom 2. Januar 2027: In den zwei Wochen bis zum 18. Dezember sind alle Ausgaben pünktlich erschienen. Am 17. war es knapp, da hat die Nachhol-Stufe die Zeitung gerettet. Den Grund nennt der [Technikblog der Zeitung](https://news.hnsstrk.de/technik/2026-12-18-zeitgrenzen-nachholstufe-und-wache-fuer-gescheiterte-laeufe/).*
