---
title: "Drei KI-Modelle schreiben dieselbe Zeitung"
date: 2026-12-25T12:00:00+01:00
draft: false
description: "Drei Modelle schreiben dieselbe Ausgabe, Prüfer lesen verdeckt mit. Dazu ein Lagebild mit Live-Zahlen und eine Prüfung, die zu viel strich."
tags: ["ki", "llm-agent", "modellvergleich", "automation", "monitoring", "erfahrungsbericht"]
featured_image: ""
toc: true
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Im Beitrag [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/) stand eine Tabelle, was meine selbstschreibende Zeitung mit anderen Modellen kosten würde. Sie war gerechnet und nicht gemessen, und das habe ich eine Woche später nachgeholt.

<!--more-->

## Der erste Vergleich war unfair

Am 12. Oktober durften drei Modelle nacheinander dieselbe Arbeit machen. Das Ergebnis sah ordentlich aus, bis jemand nachsah, was sie dabei gelesen hatten.

Die Ausgabe des Tages war schon erschienen und stand im Rückblick, den alle bekamen. Eines der Modelle hatte sie sich auf der Webseite sogar 15-mal angesehen und schrieb also eine Zeitung, die es schon kannte.

Am nächsten Tag lief das Ganze noch einmal:

- alle Reihen gleichzeitig und mit denselben Meldungen
- Rückblick ohne die Ausgabe des Tages, die Webseite war gesperrt
- vorher festgelegt, welche 17 Themen auf keinen Fall fehlen dürfen
- Prüfer, die nur die Buchstaben A bis D kannten

Eines der Modelle versuchte es übrigens wieder mit der Webseite, aber diesmal war der Zugriff gesperrt.

## Das Ergebnis

| | GPT-5.6 Terra, hoch | GPT-6.1 Sol, mittel | GPT-6 Luna, hoch | GPT-6 Luna, mittel |
|---|---|---|---|---|
| Verbrauch in Credits | 57,8 | 66,0 | 10,0 | 8,2 |
| Dauer der drei Läufe | 37 Minuten | 44 Minuten | 60 Minuten | ein Lauf ohne Ergebnis |
| Pflichtthemen von 17 | 16 | 16 | 16 | 5 |
| Aussagen durch die Quelle gedeckt | 90 % | 94 % | 86 % | 96 %, bei wenig Text |
| Themen zugesagt, aber nicht geschrieben | 0 | 0 | 2 | 9 |

„Hoch“ und „mittel“ meint, wie lange das Modell nachdenken darf. Gemessen wurden drei von fünf Zuarbeitern an einem einzigen Tag. Für eine Rangliste reicht das nicht, für meine Entscheidung schon.

**Sol** war am gründlichsten, schrieb aber fast doppelt so viel wie Terra. **Luna** kostete auf hoher Stufe ein Sechstel und brauchte dafür am längsten. Auf mittlerer Stufe meldete sie sich beim ersten Versuch nach 49 Sekunden ab, beim zweiten war nach 40 Minuten noch nichts fertig.

Geblieben ist **Terra**, das vorher schon schrieb. Seit dem 31. Oktober ist es die Nachfolgerin GPT-6.1 Terra, und deren Läufe dauern nur noch ein Drittel bis halb so lang.

Die beste Zahl in der Tabelle hat ausgerechnet das Modell, das ausgefallen ist. Von dem wenigen, was Luna auf mittlerer Stufe schrieb, war fast alles durch die Quellen gedeckt, und trotzdem hat sie den einzigen schweren Fehler des Vergleichs gemacht. Wer nur auf diese eine Zeile sieht, stellt das falsche Modell ein.

## Wer die Prüfer prüft

Die Belege kontrolliert ein anderes Modell als das, das schreibt. Dort gab es im November auch einen Vergleich, an 28 gespeicherten Aufträgen. Gemini 4 Neon brauchte im Median 14,6 statt 19,8 Sekunden und blieb keine Antwort schuldig, der Vorgänger zwei.

Im Dezember ging trotzdem etwas schief. Die Prüfung nach dem Erscheinen strich Angaben, die richtig waren, weil ihr nur ein Teil des verlinkten Dokuments vorlag. Was dort nicht stand, hielt sie für erfunden.

Von 53 Streichungen und Ersetzungen seit Anfang Dezember waren 13 falsch. Sie sind zurückgenommen, jede mit Vermerk an der Ausgabe. Seitdem gilt: Ist ein Beleg unvollständig, lautet das Urteil „nicht prüfbar“, und der Satz bleibt stehen. Ausführlich steht das [im Technikteil der Zeitung](https://news.hnsstrk.de/technik/2026-12-25-richtige-angaben-gestrichen/).

## Ein Lagebild über die Zeitung

Seit Oktober gibt es außerdem eine Seite nur für mich. Sie zeigt, welche Quellen liefern, was aus den Meldungen wird und wo es klemmt. Die Zahlen holt sie live aus der Datenbank, über einen Zugang, der nur lesen darf und keine Volltexte sieht.

Mein Urteil über einen frühen Entwurf war „viel zu gering“, danach wurden elf Reiter daraus. Neben jeder Zahl steht jetzt, wie sie sich gegen die Woche davor verändert hat, denn allein sagt sie mir wenig.

## Was ein Tag jetzt kostet

Ende November wurde eine Woche lang gemessen. Zum Listenpreis kostet ein Tag rund 4,10 Dollar. Davon entfallen etwa 1,90 Dollar auf das Schreiben und 2,20 Dollar auf das Prüfen.

Die Kontrolle ist also teurer als das Schreiben. Dagegen stehen die Fehler, die sonst in der Zeitung geblieben wären: Seit Anfang Dezember hat die Prüfung nach dem Erscheinen vierzig Stellen zu Recht gestrichen oder ersetzt, und bei dreizehn lag sie daneben.

## Mit einer KI nachbauen

Wie man so eine Zeitung baut, steht in [Eine Zeitung, die sich selbst schreibt](/blog/self-writing-newspaper/). Hier geht es um den Vergleich: Welches Modell passt zu einer Arbeit, die jeden Tag läuft?

### Was man braucht

- eine Aufgabe, die schon läuft, mit echten Eingaben von einem Tag
- Zugang zu zwei bis vier Modellen
- eine Obergrenze für die Kosten
- Kriterien, die vor dem ersten Lauf feststehen

### Der Auftrag

Er ist aus unserem zweiten Vergleich abgeleitet und so nicht am Stück erprobt.

```prompt
Vergleiche für meine Aufgabe [Beschreibung] die Modelle [Liste]. Am Ende möchte ich wissen, ob sich ein Wechsel lohnt.

Vor dem ersten Lauf
- Schreib auf, was ein gutes Ergebnis enthalten muss, und leg es mir vor. Danach wird daran nichts mehr geändert.
- Leg Obergrenzen für Kosten und Dauer fest. Wird eine erreicht, brich ab und melde es.
- Schätz den Verbrauch des ganzen Vergleichs, bevor du startest.

Gleiche Bedingungen
- Alle Modelle bekommen dieselben Eingaben, eingefroren und zur selben Zeit.
- Kein Modell darf das fertige Ergebnis sehen. Sperr Webseiten, Ordner und Verläufe, in denen es steht, und prüfe vor dem Start, dass die Sperre wirkt.
- Jede Reihe arbeitet in einer eigenen Kopie. Nichts davon darf veröffentlicht werden oder den echten Betrieb verändern.
- Lies nach jedem Lauf im Protokoll nach, was das Modell wirklich aufgerufen hat.

Auswerten
- Zähl zuerst per Skript: Kosten, Dauer, Länge, Abbrüche, fehlende Pflichtpunkte, Zusagen ohne Text.
- Die Prüfer kennen nur Buchstaben. Den Schlüssel bewahrst du getrennt auf.
- Aussagen werden am vollständigen Original geprüft. Fehlt ein Teil davon, heißt das Urteil „nicht prüfbar“.
- Lies jeden schweren und mittleren Mangel selbst am Original nach, bevor er zählt.
- Ein Modell, das ausfällt, bekommt eine Wiederholung. Der Ausfall steht trotzdem in der Tabelle.

Ergebnis
- Eine Tabelle, darunter höchstens zehn Sätze.
- Nenn, was der Vergleich nicht zeigt, zum Beispiel wie viele Tage und welche Teile der Arbeit gelaufen sind.
- Empfiehl auch „alles lassen“, wenn es das Beste ist.
```

### Die Reihenfolge

1. Kriterien festlegen.
2. Sperren einrichten und ausprobieren.
3. Ein kurzer Lauf, um den Aufbau zu testen.
4. Der eigentliche Vergleich.
5. Verdeckt auswerten, schwere Mängel selbst nachlesen.
6. Nach einem Wechsel eine Woche genauer hinsehen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Ein Modell las die fertige Ausgabe | sie stand im Rückblick und im Netz | sperren und Protokolle lesen |
| Prüfer meldeten Fehler, die keine waren | das zeigte erst der Blick ins vollständige Original | schwere Mängel selbst nachlesen |
| Richtige Angaben wurden gestrichen | der Beleg lag nur zum Teil vor | „nicht prüfbar“ als eigenes Urteil |
| Zwei Kontrollen waren tagelang blind | Läufe waren umbenannt worden, die Kontrollen suchten den alten Namen | nach jeder Änderung prüfen, ob die Kontrolle noch etwas findet |
| Eine Ausgabe fehlte, obwohl alle Zuarbeiten fertig waren | die Notbremse galt plötzlich auch für kleine Lücken | Gründe für einen Abbruch abschließend aufzählen |

### Die Prüfliste

- Die Kriterien sind älter als das erste Ergebnis.
- Kein Protokoll zeigt einen Zugriff auf die Lösung.
- Die Prüfer wussten nicht, wer was geschrieben hat.
- Ausfälle stehen in der Tabelle.
- Der echte Betrieb lief unverändert weiter.

### Was es nicht kann

Ein Tag ist ein Tag. An einem ruhigen Sonntag hätte die Tabelle vielleicht anders ausgesehen.

Und sie veraltet schnell. Von den Modellen aus dem Oktober schreibt heute keines mehr an der Zeitung.
