---
title: "Eine Zeitung, die sich selbst prüft"
date: 2026-07-20T22:10:25+02:00
draft: false
description: "Zwei Wochen nach dem Start berichtigt sich meine KI-Zeitung sichtbar, liest ihre letzten Ausgaben und wird von einem zweiten KI-System überwacht."
tags: ["ki", "llm-agent", "automation", "monitoring", "self-hosting", "transparenz", "static-site-generator"]
toc: true
featured_image: ""
categories: ["Nachrichten"]
series: ["Zeitung"]
---

An drei Tagen hintereinander stand in meiner Zeitung derselbe Kursgewinn eines Rüstungswerts. Über das Wochenende gab es keine neuen Börsendaten, aber eine Regel verlangte jeden Tag eine Deutung der Märkte. Also kam der alte Wert noch einmal, und dann noch einmal.

Die Zeitung [schreibt sich selbst](/blog/self-writing-newspaper/), und kein Mensch prüft sie, bevor sie erscheint. Sie zu erzeugen, war nach wenigen Tagen gelöst. Schwieriger ist die Frage, woran man merkt, dass etwas nicht stimmt, und um die ging es in den zwei Wochen danach.

<!--more-->

{{< tldr >}}
Die Zeitung liest jetzt ihre letzten drei Ausgaben, bevor sie Themen auswählt. Berichtigungen stehen sichtbar auf einer eigenen Seite. Und ob die Ausgabe überhaupt erschienen ist, prüft ein zweites KI-System, das ohne das erste auskommt.
{{< /tldr >}}

{{< callout type="info" title="Stand Dezember 2026" >}}
Der Beitrag beschreibt den Juli. Seit August trägt die Belegprüfung Berichtigungen selbst ein. Seit September entsteht die Zeitung auf einem eigenen Server, und statt eines einzigen Laufs teilen sich mehrere die Arbeit. Das steht in [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/). Eine Anleitung für eine eigene kleine Zeitung gibt es in [Eine Zeitung, die sich selbst schreibt](/blog/self-writing-newspaper/#mit-einer-ki-nachbauen).
{{< /callout >}}

## Dreimal derselbe Kurs

Die Börsenkurse waren neu in der Zeitung. Seit Juli wertet sie 32 davon aus: Rüstungswerte aus Deutschland, Europa und den USA, dazu Indizes, Rohstoffe und Krisenbarometer wie Öl und Gold. Ein Finanzteil soll das nicht sein. Die Idee ist, dass Anleger auf eine Entwicklung oft schon wetten, bevor sie in einem Beschluss oder einem Vertrag steht. Eine eigene [Märkte-Seite](https://news.hnsstrk.de/maerkte/) deutet die Werte jeden Tag, ausdrücklich als Spekulation.

Die Regel dazu war zu weit gefasst. Jetzt gilt für die ganze Zeitung: Nichts wird wiederholt, nur weil es nichts Neues gibt. Ein alter Wert darf wieder auftauchen, wenn die Einordnung ihn braucht, und dann steht sein Datum im Satz.

Damit war allerdings erst das Symptom weg. Dass die Zeitung das Wissen der Vortage einbeziehen soll, stand nämlich längst in ihrem Regelwerk. Sie konnte es nur nicht. In der Datenbank lagen zwar 204 Meldungen aus allen Ausgaben, daraus entstanden aber nur das Register und die Statistik. Beim Schreiben sah die KI ihre eigenen früheren Ausgaben nicht.

Jetzt bekommt sie einen Rückblick auf die letzten drei, mit Titel, Sachstand und Bewertung. Er ist rund 1.100 Zeichen lang, der volle Text hätte 16.500. Gelesen wird er vor der Auswahl der Themen, denn ob eine Meldung in die Zeitung gehört, hängt daran, ob sie etwas Neues bringt. Aus derselben Nachricht in anderen Worten wird so ein „seit Freitag unverändert“ oder „erstmals bestätigt“.

## Eine Meinung am Tag

Eine der ersten Rückmeldungen zur fertigen Zeitung lautete: Die Texte seien korrekt, belegt – und austauschbar. Man las dieselben Meldungen wie anderswo, nur besser sortiert. Was fehlte, war eine Aussage darüber, was an diesem Tag am wichtigsten ist und warum.

Die steht seitdem am Kopf jeder Ausgabe, in der Einordnung. Nur dort darf gewertet werden, und dort soll es auch passieren. Ein Satz, dem man widersprechen kann, ist mehr wert als drei, die niemand bestreiten würde. Damit man Beleg und Folgerung auseinanderhalten kann, klingen sie verschieden: Was belegt ist, steht einfach da. Was die KI daraus schließt, „spricht dafür“, „dürfte“ oder „bleibt offen“.

Verschwunden ist dafür der Redakteur. Die Zeitung erschien zuerst unter einem erfundenen Namen mit eigener Persönlichkeit, und das stieß auf Kritik von Lesern. Jetzt hat sie eine nüchterne Redaktion ohne Namen, und der Ton kommt aus Regeln, die man nachlesen und berichtigen kann.

## Berichtigungen, die man sieht

Stimmt etwas in einer erschienenen Ausgabe nicht, wird es seit Mitte Juli mit einem Vermerk berichtigt und nicht mehr still überschrieben. Alle Vermerke sammelt die [Errata-Seite](https://news.hnsstrk.de/errata/). Sie entsteht von selbst aus den Korrekturfeldern der einzelnen Beiträge, und deshalb können Seite und Ausgabe einander nicht widersprechen.

Auch das Register am Fuß einer alten Ausgabe bleibt, wie es war. Würde man es neu bauen, stünden darin plötzlich Ereignisse, die erst nach dem Erscheinen passiert sind, und kein Leser könnte das erkennen. Das Skript weigert sich deshalb bei jeder Ausgabe, die älter ist als der Vortag.

Nachweisen ließ sich jeder spätere Eingriff schon immer, weil die ganze Zeitung in Git liegt. Es sah nur niemand hin. Das macht jetzt jeden Tag ein kleines Programm: Es meldet, wenn sich der Inhalt einer Ausgabe nach dem Erscheinungstag geändert hat und kein Vermerk dazu existiert. Bei Satz und Layout bleibt es stumm.

## Sechs Tage ohne Alarm

Von den Kontrollen, bei mir heißen sie Wachen, sieht man auf der Seite nichts. Eine davon achtet auf die Quellen und hatte drei echte Fehler gefunden. Die standen auch sauber in der Datenbank, nur erfuhr sechs Tage lang niemand davon.

Die Wache schlug nämlich nicht selbst Alarm, sondern weckte dafür einen anderen Auftrag im selben System, und der ruhte. Der Aufruf, der ihn wecken sollte, meldete trotzdem Erfolg, und mehr hat die Wache nicht geprüft.

Am selben Tag fand sich derselbe Denkfehler noch dreimal an anderer Stelle. Die Morgenwache zum Beispiel hielt die Ausgabe für erschienen, sobald ihre Datei da war, obwohl die schon vor dem Veröffentlichen entsteht.

{{< callout type="warning" title="Ein System kann seinen eigenen Ausfall nicht melden" >}}
Alle Wachen meldeten über dieselbe Software, die auch die Zeitung erzeugt. Fällt sie aus, schweigen auch die Wachen.
{{< /callout >}}

Deshalb gibt es jetzt eine Prüfung von außen, mit einem anderen KI-Werkzeug und einem eigenen Weg für die Meldung. Zuerst sammelt ein Skript ohne KI die Tatsachen: Ist die Ausgabe von heute erschienen? Wie lang ist sie im Vergleich zu den letzten sechs? Antwortet die Webseite, und wie frisch ist die Datenbank? Diesen Bericht beurteilt dann ein zweites Sprachmodell und meldet, was ihm auffällt.

Selbst nachforschen darf es nicht, denn dafür hätte es die Kommandozeile gebraucht, und damit hätte es auch eingreifen können. Es soll aber melden und nicht reparieren. Also bekommt es alle Tatsachen im Auftrag mit und dazu kein einziges Werkzeug.

Beide Systeme liefen im Juli noch auf demselben Rechner. Fiel der aus, meldete sich auch die zweite Prüfung nicht.

## Ein fremder Leser für neue Regeln

Wer eine Regel schreibt, weiß, was er gemeint hat, und liest es beim Prüfen mit. Neue Regeln für die Zeitung liest deshalb vorher ein zweites Sprachmodell, das von ihrer Entstehung nichts weiß. Es sieht den Text so, wie ihn die KI am nächsten Morgen sieht.

Gefunden hat es mehrfach echte Widersprüche. Eine Anweisung verbot, unveränderte Daten zu deuten, und direkt daneben stand fett gedruckt: „gedeutet wird in beiden Formen“.

Was sich ändert und was dabei nicht funktioniert hat, schreibt die Zeitung in ein öffentliches [Änderungsblog](https://news.hnsstrk.de/technik/). Nach zwei Wochen waren es 17 Beiträge.

## Was noch nicht gelöst ist

Kein Mensch liest die Zeitung vor dem Erscheinen, daran hat sich nichts geändert. Alle neuen Prüfungen kommen erst danach, und ein Lektorat ersetzen sie nicht.

Auch das kleine Quellen-Budget ist geblieben. Die Kurse sagen zwar, was Anleger erwarten, aber was ein Ministerium tut, stünde eher in Ausschreibungen, Zolldaten und Exportkontrollen. Angebunden ist davon noch nichts.

Das Ausliefern dagegen hat gehalten. Schreiben und Veröffentlichen sind auf zwei Rechner verteilt, und in 27 Ausgaben gab es damit keinen Zwischenfall.

Ob die Texte durch all das wirklich besser geworden sind oder nur sorgfältiger abgesichert, weiß ich noch nicht. Dafür braucht es erst ein paar Ausgaben unter den neuen Regeln.
