---
title: "Eine Französisch-Lernseite in fünf Tagen"
date: 2026-09-30T12:00:00+02:00
draft: false
description: "Aus einer französischen Lektüre wird in fünf Tagen eine Lernseite mit Drache, Chat und 1.084 Tests. Die Belohnungsregel wurde dabei zweimal neu gefasst."
tags: ["sveltekit", "sqlite", "claude-code", "agent-team", "gamification", "llm", "projekt"]
featured_image: ""
toc: true
categories: ["Lernen und Spielen"]
series: ["Lernseite"]
---

Am Freitagabend hatte ich zwei Töchter, die Französisch lernen wollten. Heute, fünf Tage später, steht daraus eine Lernseite bei Version 1.9, und in ihr gibt es zwei Drachen. Dazwischen hat die Seite Korrekturen verschluckt, Erfolg gemeldet, wo keiner war, und einen der beiden Drachen zwei Tage zu spät schlüpfen lassen.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Der Beitrag beschreibt die ersten fünf Tage im September. Die Seite gibt es noch, und sie ist seitdem kräftig umgebaut. Was sich geändert hat und wie man so etwas selbst baut, steht in [Ein Lerndrache, der sich erinnert](/blog/learning-site-hermes-dragons/).
{{< /callout >}}

## Warum ein Drache

Vokabeln lernt niemand freiwillig, auch nicht mit einer hübschen Oberfläche. Also bekommt jeder, der auf der Seite lernt, ein Ei. Wer übt, bringt es zum Schlüpfen, und was herauskommt, wächst mit jeder Lerneinheit weiter.

Vor dem ersten Code stand eine Recherche zur Gamification, und ihr Kernbefund war ernüchternd: Die Spielschicht wirkt auf die Motivation, kaum auf das Können. Das Lernverfahren trägt die Leistung, der Drache nur das Dranbleiben. Für die Vokabeln ist das Verfahren deshalb ein altes – Karteikästen nach Leitner, bei denen ein gewusstes Wort ins nächste Fach wandert und seltener wiederkommt.

Der Drache gehört dabei dem, der lernt, und nicht der Lektion. Er wächst an vier Lernarten – Begriffe, Regeln, Wissen, Anwenden –, und jedes Fach bildet seine Übungen darauf ab. Ein zweites Fach ist dann ein weiterer Ordner und kein zweiter Drache.

## Der Aufbau

```mermaid
graph TD
    A[Browser auf Telefon und iPad] --> B[nginx als Reverse Proxy]
    B --> C[SvelteKit-Anwendung]
    C --> D[SQLite-Datenbank]
    C --> E[Lernstoff als Dateien je Fach und Lektion]
    C --> F[Sprachmodell über OpenRouter]
    F --> G[Prüfer als zweiter Modellaufruf]
    G --> C
    D --> H[Tägliche Sicherung]
```

Der Lernstoff liegt als Markdown und JSON in Ordnern, die Anwendung liest ihn als Daten ein. Das Sprachmodell kam erst am dritten Tag dazu. Was es an Hinweisen und im Chat schreibt, liest inzwischen ein zweiter Aufruf gegen.

| Komponente | Technologie | Anmerkung |
|---|---|---|
| Anwendung | SvelteKit | läuft als Dienst hinter nginx |
| Daten | SQLite | eine Datei, täglich gesichert |
| Sprachmodell | seit 1.3 `openai/gpt-6-luna` über OpenRouter | nach Proben an echten Eingaben gewählt |

Gebaut hat das ein Team aus Claude-Code-Agenten, am ersten Abend siebzehn Stück. Später kam ein Projektleiter dazu, ebenfalls ein Agent, der die Arbeit der anderen abnimmt oder zurückschickt. Wer [den Rückbau bei Denkzettel](/blog/denkzettel-prozess-rueckbau/) gelesen hat, weiß, dass ich dort im August eine solche Rolle gerade erst abgeschafft hatte.

## Der erste Abend

Am Anfang standen rund 11.000 Wörter Markdown aus einer französischen Lektüre: vier Kapitel Erzähltext, die Vokabelliste, drei Tafelbilder und ein Arbeitsblatt zur Grammatik.

Noch am selben Abend gab es den ersten Commit, kurz darauf lief die Seite auf dem Server: Erklärtexte, ein Vokabeltrainer mit 225 Wörtern in beide Richtungen und ein Nest, die Seite, auf der das Ei liegt. Im Lauf des Abends kamen 142 Übungsaufgaben dazu.

Bei 39 von 41 Auswahlaufgaben stand die richtige Antwort an erster Stelle.

Seitdem mischt der Server die Antworten. Und noch am selben Abend flog der Termin aus der Anwendung, auf den hin gelernt wurde – er stand in der Datenbank, auf der Startseite und an zwanzig Stellen in den Texten. Mein Einwand dagegen war kurz: „Sie sollen Freude am Lernen haben.“ Wo vorher stand, dass die Akzente am Stichtag mitzählen, steht jetzt: „ein Wort ohne Akzent ist ein anderes Wort“. Das stimmt auch ohne Datum.

## Belohnt wird das Lernen

Der Drache wuchs in Segmenten, und an den Segmenten hing eine Schwelle: 70 Prozent richtige Antworten. Das klang am Freitag vernünftig.

Am Montag habe ich in die Datenbank geschaut. Eines der beiden Konten hatte nach 89 Antworten zwei Segmente, das andere sechs – und geschlüpft wird bei sechs. Da hatte also jemand zwei Tage lang geübt und saß immer noch vor einem Ei.

Die Regel, die daraus wurde, steht seither als erster Satz in der Anweisungsdatei des Projekts, der `CLAUDE.md` für die Agenten: Belohnt wird das Lernen, nicht die Richtigkeit. Ob eine Antwort stimmt, entscheidet nur noch, was als Nächstes geübt wird. Version 1.1 rechnete die Segmente neu, aus zwei wurden sechs, und der frisch geschlüpfte Drache entschuldigte sich zur Begrüßung für den Rechenfehler.

Wenige Minuten nach der Auslieferung fiel auf, dass der neue Changelog auf der Anmeldeseite vom „Drachen“ sprach. Die Anmeldeseite sieht jeder, auch wer noch vor seinem Ei sitzt und nicht wissen soll, was darin steckt. Dort heißt er jetzt „dein Kumpel“.

## Der Prüfer und sein Prüfer

Die erste Beschwerde aus dem Betrieb betraf den Vokabeltrainer. Er hatte „eine Art, eine Gattung“ abgelehnt, weil er Antworten Zeichen für Zeichen mit festen Varianten verglich. Eine Auswertung ergab: 95 der inzwischen 226 aktiven Vokabeln waren betroffen, und von 82 Testfällen wurden 45 unfair bewertet.

Der neue Prüfer kennt drei Urteile – richtig, fast, falsch. Ein fehlender Artikel oder ein Tippfehler ist „fast“ und bekommt einen zweiten Versuch. Dazu kam der Knopf „Das war richtig“: Wer sich ungerecht behandelt fühlt, meldet die eigene Antwort, und ein Sprachmodell entscheidet.

In der ersten Probe blieben vier von zwölf Antworten leer. Das Modell hatte so lange nachgedacht, dass die erlaubte Länge verbraucht war, bevor ein Urteil kam. Mit der fünffachen Obergrenze kam es an.

Ursprünglich galt, dass Hinweise beim Lernen nie durch ein Sprachmodell gehen. Das hat drei Tage gehalten. Seit Version 1.3 schreibt das Modell Hinweise zu Inhaltsfragen, und ein zweiter Aufruf gibt sie nur frei, wenn sie stimmen und die Lösung nicht verraten.

Ich musste dabei zwischen zwei Fehlern wählen: Eine gelegentlich verratene Lösung ist hinnehmbar, ein falscher Hinweis nicht. Ein früherer Prüfer kannte den Lernstoff nicht und ließ in der Probe einige Hinweise durch, die die Lösung verrieten. Der neue bekam 46 falsche Hinweise vorgelegt und gab keinen frei.

## Der Drache redet mit

Seit dem dritten Tag spricht der Drache im Nest, ab Stufe 2 kann man mit ihm schreiben. Seit Version 1.8 weiß er dabei, welche Aufgabe gerade auf dem Schirm steht, samt Lösung. Damit er sie nicht herausgibt, las wieder ein Prüfer mit.

Dann habe ich die Regel noch am Dienstagabend umgedreht: Der Drache darf die Lösung nennen, dafür zählt der nächste Versuch an dieser Aufgabe nicht. Version 1.8.1 war noch in der Nacht fertig, vom Projektleiter abgenommen – und fiel in zwei Reviews mit frischem Kontext durch, also bei Agenten, die den bisherigen Verlauf nicht kennen.

Die Wortliste, die eine genannte Lösung erkennen sollte, schlug bei Vokabeln auf Hinweise mit „sich“, „durch“ und „hier“ an. Eine Erklärung zu einer längst angezeigten Lösung kostete einen Versuch. Und gebaut war die Regel so, dass nach einer genannten Lösung der ganze Tag nicht zählte; bestellt war nur der nächste Versuch. Nach zwei Korrekturrunden gilt jetzt: Die Lösung gibt es nur auf ausdrückliche Bitte, und ob sie genannt wurde, entscheidet allein der Prüfer.

## Was schiefging

Noch am ersten Abend haben drei Prüfer mit frischem Kontext über den Code gelesen. Sie brachten acht schwerwiegende Befunde mit, und einer davon betraf das Einlesen der Inhalte. Die Anwendung las Aufgaben und Vokabeln nur ein, solange die Tabellen leer waren. Sämtliche Korrekturen des Abends wären auf dem Server nie angekommen, ohne jede Fehlermeldung.

Das Skript zum Aufspielen passte dazu. Der Neustart des Dienstes schlug fehl, das Skript lief trotzdem weiter und meldete am Ende „HTTP 200“ – von der alten Fassung. Jetzt bricht es ab, wenn der Neustart scheitert.

[Erfolg ohne Wirkung](/blog/rgb-beleuchtung/) hatte ich im August schon einmal als Überschrift.

Am Samstag antwortete die Seite nach einer Auslieferung zwei Minuten lang mit 502. Auf dem Rechner, der gebaut hatte, steht die `umask` auf 077, `rsync -a` übertrug die engen Rechte mit, und der Dienst durfte seine eigenen Dateien nicht lesen. Sieben Neustarts später stand die Ursache im Protokoll.

Am knappsten war es am Montag. Für Version 1.2 brauchte die Datenbank eine neue Spalte. Das Werkzeug dafür, `drizzle-kit push`, passt eine Datenbank an den neuen Stand des Programms an, und es hätte dabei die Tabelle mit dem Wachstum der Drachen geleert. Aufgefallen ist das nur, weil ich die Änderung vorher an einer Kopie der echten Datenbank ausprobiert habe.

Seitdem läuft jede solche Änderung erst an einer Kopie. Danach wird nachgezählt, ob in jeder Tabelle noch so viele Zeilen stehen wie vorher.

Eine Panne gehört den Agenten und damit mir. Einer von ihnen änderte nach meinem Commit noch vier Dateien, von denen eine im Build landete. Seitdem halte ich die Agenten vor dem Commit an.

Ein Prüfbericht von außen brachte am Dienstag 32 Befunde, von denen beim Nachprüfen zehn übrig blieben. Die anderen waren falsch, hatten keine Wirkung oder widersprachen Entscheidungen, die schon dokumentiert waren.

## Von Segmenten zu XP

Heute Nachmittag habe ich nachgerechnet, was eine Lernminute wert ist. Ein Segment waren zehn gezählte Antworten, gleich in welcher Übung. Mit Vokabeln kamen so zwölf Segmente in der Stunde zusammen, mit dem Schreiben eigener Texte drei. Lesen brachte gar nichts.

Die schwerste Übung brachte also die wenigsten Segmente je Stunde. Dazu griffen neun Regeln ineinander, darunter eine Mindestzeit von 1,5 Sekunden je Antwort gegen bloßes Durchklicken. Wer ein Wort sofort wusste, war dafür zu schnell.

Die neue Regel passt in einen Satz: Jede Minute Üben bringt etwa zehn Erfahrungspunkte, kurz XP. Wie viele das je Antwort sind, habe ich an einer Kopie der Datenbank gemessen statt geschätzt. Ein selbst geschriebener Satz dauert rund zehnmal so lang wie eine Inhaltsfrage.

Der Entwurf hatte mit 6 XP je Antwort gerechnet, gemessen waren es 3,4. Die Mindestzeit hatte in fünf Tagen übrigens zwei Antworten gekostet. Sie ist trotzdem weg.

Lesen zählt jetzt nach der Zeit, die ein Abschnitt im sichtbaren Tab stand, gedeckelt auf die geschätzte Lesezeit. Geschlüpft wird bei 200 XP, Stufe 5 beginnt bei 600 XP, die höchste Stufe bei 5.500 – das sind 550 Lernminuten. Dahinter stehen zwölf Notizen zu Lernforschung und Gamification, die zwei Agenten nebenher zusammengetragen haben. Eine davon betrifft eine Auswertung von 128 Studien aus dem Jahr 1999: Erwartete Belohnungen schwächen die innere Motivation, positive Rückmeldung stärkt sie. Die Punkte sollen deshalb zeigen, was das Üben bewirkt hat, und nie wie eine Bezahlung klingen.

## Stand 30. September 2026

Version 1.9 läuft seit heute Abend. Die Umrechnung hat aus den Antwortprotokollen 819 und 740 XP gemacht, beide Drachen stehen auf Stufe 5. Eine frühere Schätzung von mir, 565 zu 718 XP, hatte die Reihenfolge der beiden noch andersherum gesehen. Sie war unvollständig.

Das Repository hat 56 Commits und 1.084 Tests; am Sonntag waren es 149. Dazwischen liegen ein Merkzettel mit Textmarker, eine Kontoverwaltung und ein Prüfstand für das Testkonto, die hier keinen eigenen Absatz bekommen haben.

Offen sind drei Punkte. In Safari auf iPhone und iPad hat das Markieren noch niemand geprüft, und genau dort wird gelernt. Die Version von heute Abend hat auf einem echten Gerät noch keiner gesehen. Und von der Lektüre stehen vier Kapitel auf der Seite, die Kapitel fünf bis sieben fehlen.

Ob ein Drache am Ende beim Französisch hilft, weiß ich nach fünf Tagen nicht. Die Recherche sagt, er hilft höchstens beim Dranbleiben. Mal sehen, was er dazu sagt, wenn Kapitel fünf dran ist …
