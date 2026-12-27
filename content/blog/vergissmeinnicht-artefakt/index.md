---
title: "Das dritte Vergissmeinnicht"
kurz: "Taskwarrior als Claude-Artefakt"
date: 2026-12-22T17:30:00+01:00
draft: false
description: "An einem Nachmittag mit Claude Code ist Vergissmeinnicht ein Claude-Artefakt geworden: Man sagt, was zu tun ist, und jede Änderung lässt sich zurücknehmen."
tags: ["vergissmeinnicht", "taskwarrior", "claude-code", "mcp", "ki", "build-log"]
featured_image: ""
categories: ["Schreiben und Aufgaben"]
series: ["Vergissmeinnicht"]
---

Vergissmeinnicht gab es bisher zweimal, einmal [für den Mac](/blog/vergissmeinnicht/) und einmal [für KDE Plasma](/blog/vergissmeinnicht-kde/). Die Mac-Fassung steckt voller Technik: SwiftUI vorne, Rust hinten, TaskChampion direkt eingebettet. Auf dem Mac hat sie jetzt ein Nachfolger abgelöst, der an einem einzigen Nachmittag entstanden ist – als Claude-Artefakt.

<!--more-->

![Vorschaubild von Vergissmeinnicht: links Blüte, Name und der Hinweis auf die Voraussetzungen, rechts die App mit englischen Beispielaufgaben](vergissmeinnicht-artefakt.png "Das Vorschaubild im Claude-Profil, mit erfundenen Beispielaufgaben")

## Wie es dazu kam

Angefangen hat es mit einer Frage an Claude Code: Du kannst doch kleine Software-Artefakte bauen? Kann es. Ein Artefakt ist eine Webseite, die Claude baut und auf claude.ai bereitstellt. Aus der Claude-Desktop-App lässt sie sich als eigene App installieren, mit eigenem Fenster und eigenem Symbol im Dock. Und sie darf MCP-Server auf dem eigenen Rechner aufrufen.

Genau das war der Punkt. Den [Taskwarrior-MCP-Server](https://github.com/hnsstrk/taskwarrior-mcp) gibt es schon länger, über ihn verwaltet Claude Code meine Tasks. Die App muss Taskwarrior also nicht nachbauen, sie fragt einfach den Server. Kein Rust, keine FFI-Brücke, keine Sandbox.

Die erste Fassung stand am frühen Nachmittag und sie war wirklich hässlich. Eine Viertelstunde später gab es die zweite, ruhig und im Stil einer Mac-App, und mit der ging es weiter.

## Sagen statt klicken

Neun von zehn Eingaben mache ich inzwischen per Sprache. Oben in der App steht deshalb kein Formular, sondern ein Sprechfeld. Man sagt oder tippt, was zu tun ist – „Erinner mich Freitag, den Zahnarzt anzurufen“ oder „Schieb alles Überfällige auf morgen“ –, und Claude erledigt es sofort. Darunter klappt eine Tafel auf: oben, wie Claude den Satz verstanden hat, darunter jede Änderung mit altem und neuem Wert.

Sofort heißt: ohne Rückfrage. Ein früher Entwurf sah vor, dass Claude nur Vorschläge macht und ich jeden einzelnen bestätige. Das fand ich nicht gut. Nachgefragt wird jetzt nur in wenigen Fällen – vor dem Löschen, wenn mehr als drei Tasks erledigt oder mehr als zehn auf einmal geändert werden sollen, und wenn ein Satz zwei Lesarten hat. Antworten kann man mit den Tasten 1 bis 3 oder einfach mit „ja“ und „nein“.

Wer Claude so freie Hand lässt, braucht einen Rückwärtsgang. Jede Zeile in der Tafel lässt sich einzeln zurücknehmen, jeder Auftrag als Ganzes. Dafür hat der MCP-Server ein Änderungsprotokoll bekommen, das zu jeder Änderung den Zustand davor und danach festhält. Das funktioniert auch nach einem Sync, und genau da wird es interessant: Taskwarrior 3 selbst kann nach einem Sync nichts mehr rückgängig machen. Der Server synchronisiert deshalb erst zwei Minuten nach der letzten Änderung.

## Kleinkram

Der Rest war Feinschliff, wie er in jeder App anfällt. Ein Papierkorb für gelöschte Tasks, eine Hilfeseite, eine Versionsanzeige. Ein eigenes Dock-Symbol – die Blüte, von der Seite selbst gezeichnet. Und eine Mindestgröße fürs Fenster, nachdem ich es beim ersten Ausprobieren so klein gezogen hatte, dass nichts mehr zu sehen war.

Vergissmeinnicht läuft außerdem ohne Sync-Server. Wer Taskwarrior nur auf einem Rechner nutzt, liest unten links „Nur lokal“, und der Sync-Knopf verschwindet.

## Öffentlich

Am Ende stand die Frage, ob man das teilen kann. Man kann: Artefakte lassen sich öffentlich freigeben und im eigenen Claude-Profil zeigen. Vorher habe ich Claude die Seite auf persönliche Daten durchsuchen lassen. Gefunden hat es nichts – die Tasks liegen ja nicht im Artefakt, sondern in Taskwarrior. Vergissmeinnicht ist damit mein erstes öffentliches Artefakt.

Dann kam meine dumme Frage: Gibt es das eigentlich auch auf Englisch? Gab es nicht. Jetzt richtet sich die App nach der Systemsprache. Auf einem deutschen System bleibt sie deutsch, alle anderen bekommen Englisch, Hilfeseite und Claudes Antworten eingeschlossen.

Wer die App ausprobieren will, braucht drei Dinge: die Claude-Desktop-App, Taskwarrior 3 und den Taskwarrior-MCP-Server. Die Anleitung steht im [README des Servers](https://github.com/hnsstrk/taskwarrior-mcp#desktop-app-vergissmeinnicht), die App selbst liegt auf [claude.ai](https://claude.ai/artifact/YQX1H5WJiWVjDixKyGYmWc). Im Browser zeigt sie nur, was fehlt. Und jeder Auftrag an Claude geht aufs eigene Claude-Kontingent.

Bis die Mac-Fassung bei Version 0.4.0 war, vergingen gut vier Monate. Die neue kam an einem Nachmittag auf 0.7.1 …

*Nachtrag vom 26. Dezember 2026: Inzwischen ist es Version 0.10.0. Dazugekommen sind Berichte, also Auswertungen darüber, was erledigt wurde und was liegen bleibt.*

## Mit einer KI nachbauen

Die App selbst kann man einfach benutzen. Interessanter ist das Muster dahinter: Ein vorhandenes Programm bekommt einen MCP-Server, und davor sitzt eine kleine Oberfläche mit einem Sprechfeld. Das passt auch zu Einkaufslisten, einer Musiksammlung oder den Lampen in der Wohnung.

### Was man braucht

- ein Programm, das sich über die Kommandozeile oder eine Schnittstelle bedienen lässt
- eine KI-App, die MCP-Server auf dem eigenen Rechner aufrufen darf und kleine Oberflächen anzeigt, bei mir die Claude-Desktop-App
- eine Kopie der eigenen Daten zum Ausprobieren

### Der Auftrag

Er ist aus der fertigen App abgeleitet und so nicht am Stück erprobt. In den ersten Satz kommt das eigene Programm.

```prompt
Bau mir zu [Programm] zwei Dinge: einen MCP-Server auf meinem Rechner, der es bedient, und eine kleine Oberfläche, die nur über diesen Server mit ihm spricht. Zeig mir zuerst zwei bis drei Entwürfe der Oberfläche als Bild.

Der Server
- Feste Werkzeuge für Lesen, Anlegen, Ändern, Erledigen und Löschen. Kein Werkzeug, das beliebige Befehle durchreicht.
- Eingaben werden als Daten übergeben und nie als Teil einer Befehlszeile. Wörter, die das Programm als Befehl oder Schalter versteht, weist der Server ab.
- Jede Änderung landet mit dem Zustand davor und danach in einem Protokoll. Daraus lässt sich jede einzeln und jeder Auftrag als Ganzes zurücknehmen.
- Hat sich der Eintrag seitdem anders verändert, wird nichts zurückgenommen und der Grund genannt.
- Gibt es einen Abgleich mit anderen Geräten, läuft er erst zwei Minuten nach der letzten Änderung. Ist keiner eingerichtet, sagt der Server das, statt still zu scheitern.
- Startet über einen absoluten Pfad. Apps erben den Suchpfad der Shell nicht.
- Das Paket kommt aus einer Quelle, die du geprüft hast, mit fester Version.

Die Oberfläche
- Oben ein Feld für einen Satz, darunter jede Änderung mit altem und neuem Wert und einem Knopf zum Zurücknehmen.
- Ausgeführt wird sofort. Nachgefragt wird vor dem Löschen, bei mehr als zehn Änderungen auf einmal und wenn ein Satz zwei Lesarten hat.
- Diktierter Text bleibt stehen, bis der Auftrag angekommen ist. Fällt die KI aus, lässt er sich ohne sie als Eintrag speichern.
- Ohne Server zeigt die Oberfläche, was fehlt und wie man es einrichtet.

Tests
- Nur gegen eine Kopie meiner Daten, nie gegen die echten.
- Auch mit der vollen Datenmenge. Große Auswertungen werden im Server zusammengefasst und nicht roh an die Oberfläche geschickt.
- Prüf nach jeder Änderung den Eintrag im Programm selbst und verlass dich nicht auf die Erfolgsmeldung.
```

### Die Reihenfolge

1. Den Server bauen und in der Kommandozeile an der Kopie testen.
2. Das Zurücknehmen bauen, bevor die KI etwas ändern darf.
3. Die Oberfläche aussuchen und bauen.
4. Eine Woche mit der Kopie arbeiten, danach mit den echten Daten.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Die erste Fassung war hässlich | es gab vorher keinen Entwurf | erst Bilder |
| Nach einem Abgleich ließ sich nichts mehr zurücknehmen | Taskwarrior 3 kann das nicht | eigenes Protokoll, Abgleich mit Verzögerung |
| Ein Diktat war weg, als Claude nicht antwortete | das Feld wurde sofort geleert | Text bleibt stehen |
| Der Abgleich lief ins Leere | es war kein Ziel eingerichtet | der Server sagt es |
| In der App fehlte das Programm, im Terminal lief es | Apps kennen den Suchpfad der Shell nicht | absoluter Pfad |
| Berichte wurden bis zu 4,5 MB groß | getestet wurde mit wenigen Einträgen | mit voller Datenmenge testen |

Zwei Fallen gibt es nur bei Taskwarrior. Das Paket `taskwarrior-mcp`, das `uvx` unter diesem Namen lädt, stammt von jemand anderem und ist nicht meines. Und wer Abkürzungen mit `rc.abbreviation.minimum=100` abschaltet, muss `synchronize` ausschreiben. Aus `sync` macht Taskwarrior dann ein Suchwort.

### Die Prüfliste

- „Schieb alles Überfällige auf morgen“ lässt sich mit einem Klick zurücknehmen.
- Das geht auch nach dem Abgleich.
- Vor dem Löschen kommt eine Rückfrage.
- Mit beendetem Server zeigt die Oberfläche, was fehlt.
- Ein Eintrag mit Anführungszeichen, Doppelpunkten und Umlauten kommt unverändert an.

### Was es nicht kann

Jeder Satz geht an ein Sprachmodell, zusammen mit den Einträgen, um die es geht. Ohne Internet bleibt nur das Klicken, und jeder Auftrag zählt aufs eigene Kontingent.
