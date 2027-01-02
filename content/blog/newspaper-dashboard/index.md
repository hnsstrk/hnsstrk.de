---
title: "Ein Dashboard, das sagt, wenn etwas nicht stimmt"
date: 2026-10-10T23:12:00+02:00
draft: false
description: "62 Auswertungen über meine KI-Zeitung, und keine beantwortete die einfachste Frage. Beim Umbau kam ein Fehler in der eigenen Statistik heraus."
tags: ["ki", "claude-code", "monitoring", "dashboard", "datenqualitaet", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Das Dashboard über die Datenbank der [Lage am Morgen](https://news.hnsstrk.de/) konnte heute Morgen eine Menge: 20.815 Meldungen aufschlüsseln, 61 Quellen vergleichen und 232.699 Kurswerte zählen. Ob gerade etwas nicht stimmt, sagte es nicht.

Die Seite ist nur für mich. Sie hatte elf Reiter und 62 Auswertungen, allein 18 Zahlen standen auf der ersten Seite, und geordnet war alles danach, aus welcher Tabelle es kommt. Das ist bequem, wenn man so etwas baut. Beim Draufschauen hat man andere Fragen.

Heute Abend sind es neun Reiter, und der erste heißt „Heute“. Darauf steht oben ein Urteil, darunter höchstens fünf Abweichungen, sechs Kennzahlen und die Läufe des Tages. Weitere Abweichungen stecken hinter einem Knopf.

## Welche Fragen es beantworten soll

Umgebaut haben das zwei Gruppen von Agenten in [Claude Code](https://claude.com/product/claude-code), von denen sich die eine Daten und Bedienung ansah und die andere baute. Vorgegeben hatte ich, womit ich das Dashboard meistens öffnen werde: Ich habe eine Meldung aufs Telefon bekommen und will wissen, was da los war.

Daraus wurden drei Fragen:

- Stimmt etwas nicht?
- Was ist anders als sonst?
- Was war bei dieser Meldung?

Für die dritte gibt es jetzt den Reiter „Betrieb“. Dort steht jede verschickte Meldung, und ein Klick klappt die passenden Protokollzeilen auf, für die man sonst auf dem Server nachsehen muss.

## Was ist normal?

„Anders als sonst“ klingt einfach, bis man es ausrechnen soll. Die Seite nimmt die letzten sieben Tage und vergleicht sie mit den acht Sieben-Tage-Abschnitten davor, genauer mit deren mittlerem Wert. Ganze Wochen müssen es sein, weil sonntags immer weniger erscheint, und wenn eine Zahl weit genug danebenliegt, kommt sie auf die Startseite.

Gleich am ersten Tag waren es neun Abweichungen, geschätzt waren ungefähr fünf. Jede wurde nachgeprüft, und wirklich gestört war nur eine Sache: Zwei Punkte der heutigen Ausgabe hatte die Belegprüfung nicht geschafft.

Die anderen acht hatten harmlose Gründe. Das Bundesamt für Sicherheit in der Informationstechnik schwieg seit zwölf Tagen, was bei dieser Quelle nicht ungewöhnlich ist. Bei den Börsenkursen waren es mehr als üblich, weil seit September sieben Werte dazugekommen sind, und beim Bundestag lag es am Sitzungskalender.

Aus den acht harmlosen Fällen sind sieben genauere Regeln geworden. Eine Quelle gilt zum Beispiel erst dann als verstummt, wenn sie länger schweigt, als ich ihr vorher zugestanden habe. Mit diesen Regeln wäre von den neun nur die echte Störung übrig geblieben, allerdings wäre auch ein neuer Hinweis dazugekommen.

## Der Fehler lag in meiner eigenen Statistik

Noch vor dem Umbau, beim Durchsehen der alten Auswertungen, fiel eine falsche Zählung auf. Die Zeitung zählt auf ihrer [Recherche-Seite](https://news.hnsstrk.de/recherche/) öffentlich, wie oft Redaktionen ihre Überschriften nachträglich ändern. Dort standen 451 Meldungen in zwei Wochen, belegen ließen sich 216.

Der Deutschlandfunk kam dadurch auf elf Prozent geänderte Überschriften, richtig waren 1,7. Insgesamt standen 17 Quellen zu schlecht da, und das ausgerechnet auf der Seite, die die Änderungen der anderen zählt.

Der Grund war eine Neuerung vom September. Seitdem speichert die Datenbank zwei Arten von Fassungen, und bei einer davon bleibt das Feld für die Überschrift leer. Der Vergleich hielt „leer“ gegen „Überschrift“ für eine Änderung. Jetzt vergleicht er nur noch Fassungen, die beide eine Überschrift haben. Ab morgen früh stehen die richtigen Zahlen auf der Seite, mit einem Vermerk, was vorher falsch war.

## Was von 7.607 Meldungen übrig bleibt

Neu ist auch eine Auswertung, die zeigt, wie viele Meldungen der letzten 30 Tage es als Beleg in die Zeitung geschafft haben:

| Schritt | Meldungen |
|---|---|
| erfasst | 7.607 |
| einem Lauf gezeigt | 3.086 |
| bewertet | 2.762 |
| zur Aufnahme vorgeschlagen | 1.221 |
| als Beleg in einer Ausgabe | 786 |

Rund jede zehnte Meldung kommt also an. Bei der Tagespresse sind es sechs Prozent, bei den Fachquellen 19. Das heißt nicht, dass die Tagespresse schlechter wäre, sie schreibt eben über weit mehr als Sicherheitspolitik.

## Was es nicht kann

Den Normalwert gibt es erst, wenn eine Zahl neun Wochen lang gemessen wurde. Alles Neuere läuft ohne Urteil mit. Nach einem größeren Umbau ist die Vergangenheit außerdem kein guter Maßstab mehr, und umgebaut wird an dieser Zeitung ja ständig.

Für das Telefon ist die Seite ausdrücklich nicht gemacht. Die Meldungen kommen allerdings genau dort an, und wer nachsehen will, muss dann doch an den Schreibtisch.
