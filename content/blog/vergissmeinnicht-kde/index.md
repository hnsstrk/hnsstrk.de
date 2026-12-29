---
title: "Taskwarrior mit Oberfläche für KDE Plasma"
date: 2026-08-06T22:46:26+02:00
draft: false
description: "Vergissmeinnicht gibt es jetzt auch für KDE Plasma: Taskwarrior mit nativer Oberfläche, KI-Schnelleingabe und friedlicher Koexistenz mit der CLI."
tags: ["vergissmeinnicht", "kde-plasma", "taskwarrior", "rust", "kirigami", "claude-code"]
featured_image: ""
categories: ["Schreiben und Aufgaben"]
series: ["Vergissmeinnicht"]
---

[Vergissmeinnicht](/blog/vergissmeinnicht/) fing als macOS-Oberfläche für Taskwarrior an. Das Dumme ist nur: Die meiste Zeit sitze ich gar nicht vor einem Mac, sondern vor einem Linux-Rechner mit KDE Plasma.

<!--more-->

{{< callout type="warning" title="Nicht mehr installieren" >}}
Bitte die Fassung auf GitHub nicht mehr installieren. Sie hat Fehler, die Aufgaben kosten können, und behoben sind sie bisher nur in meiner eigenen Fassung. Ein Weg zum Nachbauen steht in [Taskwarrior als Claude-Artefakt](/blog/vergissmeinnicht-artefakt/).
{{< /callout >}}

Also gibt es die Blume jetzt zweimal. [Vergissmeinnicht KDE](https://github.com/hnsstrk/vergissmeinnicht-kde) folgt demselben Bauplan wie die macOS-App – ein Rust-Kern mit eigener TaskChampion-Replica, Sync gegen den eigenen Server, native Oberfläche obendrauf. Nur die Haut ist neu: Kirigami und QML statt SwiftUI, die Brücke schlägt cxx-qt statt UniFFI.

![Vergissmeinnicht KDE: Hauptfenster mit Sidebar-Perspektiven, Task-Liste und Toolbar](main.png "Das Hauptfenster – Perspektiven links, Aufgaben rechts.")

## Was drinsteckt

Die Sidebar bringt die üblichen Perspektiven mit – Eingang, Heute, Überfällig, Bald fällig, Wartend, Alle – plus Projekte als aufklappbaren Baum und Tags, jeweils mit Live-Zählern. Punktierte Projekte wie `Arbeit.Unterprojekt` verhalten sich dabei genau wie in Taskwarrior: Wer den Vater auswählt, sieht die Kinder mit.

Die Volltextsuche (`Strg+F`) durchsucht den kompletten Bestand und versteht Operatoren wie `project:`, `tag:` und `status:` – auf Deutsch wie auf Englisch. Freitext ist tippfehlertolerant: „pruefen“ findet „prüfen“, „strasse“ die „Straße“. Wer eine Suche öfter braucht, speichert sie in die Sidebar.

Die Schnelleingabe (`Strg+N`) nimmt Terminal-Tokens direkt im Titel entgegen – `+tag project:foo due:tomorrow priority:H` – und zeigt live an, was sie verstanden hat. Wer lieber diktiert statt kodiert, drückt `Strg+J`: Dann interpretiert eine KI den Freitext und füllt die Felder aus. Standardmäßig läuft das über ein lokales Ollama, wahlweise über OpenRouter oder einen eigenen Endpunkt. Angelegt wird erst, wenn ich bestätige. Gemessen habe ich auch das: Ein mittelgroßes Modell erledigt die Interpretation in rund zwanzig Sekunden zuverlässig; die Denker-Modelle brauchten bis zu drei Minuten und ließen das Projektfeld trotzdem halb leer.

![Vergissmeinnicht KDE: Schnelleingabe mit Token-Syntax und Live-Vorschau](quick-capture.png "Die Schnelleingabe versteht Terminal-Syntax – und auf Wunsch Freitext per KI.")

Der Rest liest sich wie eine Taskwarrior-Wunschliste: Abhängigkeiten mit eigenen Blocked- und Blocking-Ansichten, wiederkehrende Aufgaben, Bulk-Bearbeitung über Mehrfachauswahl, Drag & Drop auf Projekte und Tags, Undo, Start/Stop. Sortiert wird nach der Dringlichkeits-Formel der `task`-CLI – derselben, auf die Ziffer genau. Vor jedem Sync entsteht automatisch ein Backup. Eine Aufräum-Aktion entsorgt alte erledigte Aufgaben – sie nennt vorher die exakte Zahl und löscht nie mehr als bestätigt.

## Friedliche Koexistenz

Die heikelste Frage bei einem Taskwarrior-Client ist nicht die Oberfläche, sondern die Nachbarschaft: Was passiert, wenn App und `task`-CLI denselben Sync-Server benutzen? Besonders wiederkehrende Aufgaben sind da empfindlich – nur einer darf die nächste Aufgabe anlegen, sonst vermehren sich die Aufgaben wie Karnickel.

Deshalb rührt die App die Wiederholungsfelder der CLI nie an. Ein Test lässt beide gegen denselben Server laufen, bis die Stände in beide Richtungen übereinstimmen. Getraut habe ich der Sache erst, als dieser Test grün war.

## Neun Releases an einem Tag

Entstanden ist das Ganze im Schnellverfahren: neun Releases an einem einzigen Tag, gebaut von einer autonomen Claude-Code-Session – vor gesperrtem Bildschirm. Mangels Maus und Monitor schrieb sie sich kurzerhand eigene Prüfwerkzeuge, von durchgespielten Oberflächen-Tests bis zu Screenshots ohne Compositor.

## Was danach kam

Als Nächstes war das Diktat geplant, und am 12. August war es da. Am selben Abend fiel auch auf, dass die Testläufe der App meine Einstellungen gelöscht hatten. Beides steht in [Meine Aufgaben-App nach zwei Monaten](/blog/vergissmeinnicht-update/).

Der Quelltext liegt unter MIT-Lizenz auf GitHub, aus dem oben genannten Grund aber nur zum Lesen. Den Überblick gibt die [Projektseite](/blog/vergissmeinnicht-kde-app/). Meine eigene Fassung benutze ich weiter, und damit habe ich auch unter Linux keine Ausrede mehr, keine Aufgabenliste zu haben.
