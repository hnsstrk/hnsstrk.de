---
title: "Vergissmeinnicht (KDE)"
kurz: "KDE-Client mit Rust-Kern"
date: 2026-08-06T22:46:15+02:00
draft: false
description: "Nativer KDE-Plasma-Client für Taskwarrior 3.x – Kirigami-UI auf Rust-Core, TaskChampion-Replica mit Sync"
tags: ["kirigami", "rust", "cxx-qt", "taskwarrior", "taskchampion", "kde-plasma"]
technologies: ["Kirigami 6", "QML", "Rust", "cxx-qt 0.9", "TaskChampion 3.x"]
github: "https://github.com/hnsstrk/vergissmeinnicht-kde"
aliases: ["/projects/vergissmeinnicht-kde/"]
profile: true
categories: ["Schreiben und Aufgaben"]
series: ["Vergissmeinnicht"]
---

Ein nativer KDE-Plasma-Client für Taskwarrior 3.x.

**KDE Plasma 6 · MIT**

{{< callout type="warning" title="Nicht mehr installieren" >}}
Die Fassung auf GitHub (v0.4.0, August 2026) hat Fehler, die Daten kosten können. Behoben sind sie seit dem 22. Dezember 2026, aber bisher nur in meiner eigenen Fassung. Was ich heute zum Nachbauen empfehle, steht in [diesem Beitrag]({{< ref "blog/vergissmeinnicht-artefakt" >}}).
{{< /callout >}}

![Vergissmeinnicht KDE – Hauptfenster mit Sidebar-Perspektiven, Task-Liste und Toolbar](main.png "Hauptfenster mit Sidebar, Task-Liste und Toolbar")

## Worum es geht

Taskwarrior ist eine Aufgabenverwaltung für die Kommandozeile. Vergissmeinnicht gibt ihr ein Fenster: links Ansichten wie „Heute“ und „Überfällig“ und der Baum der Projekte, rechts die Aufgaben. Wer möchte, gleicht die App über einen eigenen Server mit der `task`-CLI ab.

Sie ist der Linux-Port der inzwischen eingestellten [macOS-App gleichen Namens]({{< ref "blog/vergissmeinnicht" >}}), mit demselben Rust-Kern und einer eigenen Oberfläche für Plasma. Die `task`-CLI ruft sie nicht auf, sie bindet deren Bibliothek TaskChampion direkt ein.

## Was die App kann

**Schnelleingabe, auf Wunsch mit KI.** Kürzel wie `+tag project:foo due:tomorrow priority:H` versteht sie direkt im Titel und zeigt live, was angekommen ist. Wahlweise füllt ein Sprachmodell die Felder aus freiem Text, lokal über Ollama, über OpenRouter oder einen OpenAI-kompatiblen Endpunkt. Diktieren geht auch, die Spracherkennung läuft lokal. Angelegt wird erst nach der Bestätigung.

**Suche mit Operatoren.** `projekt:`, `tag:` und `status:` lassen sich kombinieren, und Schreibvarianten stören nicht: `pruefen` findet `prüfen`, `strasse` findet `Straße`.

**Viele Aufgaben auf einmal.** Mehrfachauswahl mit Kontextmenü für Erledigt, Löschen, Projekt, Tag, Priorität und Fälligkeit, dazu Drag & Drop.

Dazu kommen Abhängigkeiten, wiederkehrende Aufgaben, eine Sicherung vor jedem Abgleich und eine englische Oberfläche.

## Technik

Kirigami 6 und QML für die Oberfläche, Rust für den Kern – verbunden über cxx-qt 0.9. Datenmodell und CRDT-Sync übernimmt TaskChampion 3.x; die Replica liegt unter `~/.local/share/vergissmeinnicht/replica/` und bleibt von der Datenhaltung der `task`-CLI vollständig getrennt. Sync-Credentials liegen im Secret Service (KWallet). 200 Rust-Tests, dazu ein Flow-Test mit Ende-zu-Ende-Prüfungen, Clippy mit `-D warnings`.

## Quelltext

Der Quelltext liegt auf [GitHub](https://github.com/hnsstrk/vergissmeinnicht-kde), dort noch mit den Fehlern von oben. Zum Lesen taugt er, für die eigenen Aufgaben nicht.

Ein eigener TaskChampion-Sync-Server ist optional. Taskwarrior-Hooks sind bewusst außen vor – sie sind ein Feature der `task`-CLI, nicht der TaskChampion-Bibliothek. Äquivalente wie Erinnerungen und Validierung sind nativ umgesetzt, wie schon in der macOS-App.
