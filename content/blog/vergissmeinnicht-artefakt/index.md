---
title: "Das dritte Vergissmeinnicht"
kurz: "Taskwarrior als Claude-Artefakt"
date: 2026-12-22T17:30:00+01:00
draft: false
description: "An einem Nachmittag mit Claude Code ist Vergissmeinnicht ein Claude-Artefakt geworden: Man sagt, was zu tun ist, und jede Änderung lässt sich zurücknehmen."
tags: ["vergissmeinnicht", "taskwarrior", "claude-code", "mcp", "ki", "build-log"]
featured_image: ""
categories: ["Notizen und Aufgaben"]
series: ["Vergissmeinnicht"]
---

Vergissmeinnicht gab es bisher zweimal, einmal [für den Mac](/blog/vergissmeinnicht/) und einmal [für KDE Plasma](/blog/vergissmeinnicht-kde/). Die Mac-Fassung steckt voller Technik: SwiftUI vorne, Rust hinten, TaskChampion direkt eingebettet. Auf dem Mac hat sie jetzt ein Nachfolger abgelöst, der an einem einzigen Nachmittag entstanden ist – als Claude-Artefakt.

<!--more-->

![Vorschaubild von Vergissmeinnicht: links Blüte, Name und der Hinweis auf die Voraussetzungen, rechts die App mit englischen Beispielaufgaben](vergissmeinnicht-artefakt.png "Das Vorschaubild im Claude-Profil, mit erfundenen Beispielaufgaben")

## Wie es dazu kam

Angefangen hat es mit einer Frage an Claude Code: Du kannst doch kleine Software-Artefakte bauen? Kann es. Ein Artefakt ist eine Webseite, die Claude baut und auf claude.ai bereitstellt. Aus der Claude-Desktop-App lässt sie sich als eigene App installieren, mit eigenem Fenster und eigenem Symbol im Dock. Und sie darf MCP-Server auf dem eigenen Rechner aufrufen.

Genau das war der Punkt. Den [Taskwarrior-MCP-Server](https://github.com/hnsstrk/taskwarrior-mcp) gibt es schon länger, über ihn verwaltet Claude Code meine Tasks. Die App muss Taskwarrior also nicht nachbauen, sie fragt einfach den Server. Kein Rust, keine FFI-Brücke, keine Sandbox.

Die erste Fassung stand um 15 Uhr und sie war wirklich hässlich. Eine Viertelstunde später gab es die zweite, ruhig und im Stil einer Mac-App, und mit der ging es weiter.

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
