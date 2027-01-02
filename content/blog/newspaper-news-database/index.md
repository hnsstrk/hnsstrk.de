---
title: "Eine Nachrichtendatenbank für meine KI-Zeitung"
date: 2026-07-13T22:36:00+02:00
draft: false
description: "Statt jeden Morgen im Netz zu suchen, liest die Zeitung jetzt aus einer eigenen Datenbank mit 19 Quellen. Länger wurde sie davon erst einmal nicht."
tags: ["ki", "llm-agent", "rss", "postgresql", "automation", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Acht bis zehn Fundstellen, mehr hatte das Sprachmodell hinter der [Lage am Morgen](https://news.hnsstrk.de/) bis vorgestern nicht in der Hand, wenn es morgens die Ausgabe schrieb. Es suchte frei im Netz, und was die Suchmaschine an dem Tag nicht nach oben spülte, gab es für die Zeitung nicht. Das galt auch dann, wenn die Meldung bei einer der Stammquellen ganz vorn stand.

Seit dem 12. Juli sammeln Programme rund um die Uhr, und das Modell bekommt morgens eine fertige Liste. Am ersten Tag kamen aus 19 Quellen über 300 Meldungen zusammen. Trotzdem hatte die Zeitung noch ein Problem, das mit der Menge der Meldungen nichts zu tun hatte.

## Das Datum war geraten

Unzuverlässig war bei der Websuche vor allem das Datum. Manche Seiten verstecken es, andere nennen es gar nicht, und so musste das Modell es aus dem Text herauslesen und lag dabei gelegentlich daneben. Bei einer Zeitung, die nur Neues bringen soll, ist das ein grundsätzlicher Fehler.

Abgefangen hat ihn eine Prüfung vor der Veröffentlichung, die jedes Datum noch einmal unabhängig nachsah. Das ging, behandelte aber nur die Folgen. Ein Newsfeed liefert das Datum dagegen einfach mit, da gibt es nichts zu raten.

Überhaupt war vieles von dem, was das Modell da morgens tat, gar keine Denkarbeit. Quellen abrufen, Texte einsammeln und Daten notieren kann ein kleines Skript besser, und es kostet fast nichts.

## Was jetzt den Tag über läuft

Die Meldungen landen in einer [PostgreSQL](https://www.postgresql.org/)-Datenbank. Nachrichtenquellen wie Tagesschau, Deutschlandfunk und BBC werden stündlich abgefragt, Fachmedien und Behörden je nachdem, wie oft sie etwas veröffentlichen. Drei Seiten haben keinen Feed, darunter die der NATO. Dort wird einmal am Tag nachgesehen.

Der Abruf fragt jedes Mal zuerst, ob sich seit dem letzten Besuch etwas geändert hat. Wenn nicht, antwortet der Server nur mit „unverändert“ und schickt keinen Inhalt, was bei einer stündlichen Abfrage auch eine Frage der Höflichkeit ist.

```mermaid
graph TD
    Q[19 Quellen] --> D[(Datenbank)]
    D --> V[Vorsortierung nach Wortlisten]
    V --> K[Kandidatenliste am Morgen]
    K --> M[Sprachmodell wählt aus und schreibt]
    M --> P[Prüfung]
    P --> Z[Ausgabe]
```

Die freie Websuche gibt es noch, aber nur für höchstens drei Abrufe je Ausgabe. Damit darf das Modell eine Einzelheit nachprüfen, nach Themen sucht es dort nicht mehr.

## Ist das dieselbe Meldung?

Die Frage klingt banal, ist es aber nicht. Jeder Eintrag in einem Feed trägt eine Kennung, an der man ihn wiedererkennen soll, und leider gibt es Nachrichtenseiten, die diese Kennung bei jeder kleinen Aktualisierung ändern. In einem früheren Projekt hatte ich mich darauf verlassen und dadurch Hunderte Dubletten gesammelt.

Diesmal zählt die Kennung zuerst. Passt sie nicht, wird die Adresse des Artikels verglichen, und zwar ohne die Anhängsel, mit denen Seiten ihre Besucher zählen. So bleibt eine überarbeitete Meldung eine Meldung.

Nebenbei merkt sich die Datenbank, dass etwas geändert wurde. Wie oft welche Redaktion nachträglich an ihren Texten arbeitet, zählt die Zeitung jetzt öffentlich mit. Was das über die Quellen aussagt, ist noch offen.

## Wenn Wortlisten danebengreifen

Rund 200 Meldungen am Tag sind zu viele, um sie alle dem Sprachmodell vorzulegen. Bei den großen Nachrichtenquellen sortieren deshalb vorher gewichtete Wortlisten zu neun Themenfeldern, von Bundeswehr bis Zivilschutz. Das läuft ohne Modell und ist in Millisekunden erledigt.

Am ersten Tag ging das mehrfach daneben:

- „KRITIS“, das Kürzel für kritische Infrastruktur, traf jedes „kritisiert“. So kam ein Sommerinterview in den Zivilschutz.
- Das englische „war“ fand die deutsche Vergangenheitsform von „sein“.
- „Hybrid“ sollte hybride Angriffe finden und fand Autos.

Diese Fehlgriffe sind noch von Hand behoben. Seitdem zieht das Modell vor jeder Ausgabe eine Stichprobe und berichtigt die Listen selbst, wenn ein Wort wiederholt danebengreift. Jede Änderung wird mit Begründung gespeichert und lässt sich zurücknehmen.

## Mehr Stoff, aber wieder drei Punkte

Einen Tag später fiel beim Durchsehen der alten Ausgaben etwas anderes auf. Seit gut einer Woche standen unter „Lage im Einzelnen“ fast immer drei Punkte, egal was auf der Welt los war, und auch die erste Ausgabe aus der neuen Datenbank hatte wieder drei.

Es lag an der Anweisung. Darin stand, das Modell solle die „tragenden Entwicklungen“ auswählen und eine bestimmte Wortzahl einhalten. Beides zusammen wirkte wie ein Deckel, und der hätte auch auf der größten Datenbank gesessen.

Seit dem 13. Juli gilt das Gegenteil: Jede neue Entwicklung mit Sicherheitsbezug und brauchbarem Beleg kommt hinein. Was draußen bleibt, braucht einen Grund, den das Modell in ein Protokoll schreiben muss, und die Wortzahl ist gestrichen. Obwohl neue Regeln dazukamen, ist die Anweisung dabei von rund 23.900 auf 21.500 Zeichen geschrumpft, denn was inzwischen ein Programm prüft, muss nicht auch noch im Text stehen.

## Was noch fehlt

Die Nachrichtenseite der Bundeswehr ist nicht dabei. Sie baut ihren Inhalt erst im Browser zusammen und ließ sich nicht sauber einlesen, deshalb müssen vorerst das Ministerium und die Fachmedien reichen.

Und das mit dem Datum stimmt nur für die 19 Quellen. Zitiert das Modell eine andere Seite, wird weiter nachgeprüft wie bisher. Und ob die Ausgaben mit der neuen Regel wirklich vollständiger werden oder bloß länger, steht ab morgen früh in der Zeitung.

*Nachtrag vom 2. Januar 2027: Länger wurden sie auf jeden Fall, die Ausgabe vom 14. Juli hatte 21 Punkte. Die Datenbank ist geblieben. Seit Oktober bewertet ein kleines Modell die Meldungen, und die Wortlisten springen nur noch ein, wenn es ausfällt, nachzulesen in [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/).*
