---
title: "Splitflap"
kurz: "Hugo-Theme mit Anzeigetafel"
description: "Hugo-Theme mit animierter Split-Flap-Landingpage, drei Ayu-Themes und Monaspace-Typografie – bis Dezember 2026 das Theme hinter dieser Seite"
date: 2026-06-16T13:13:48+02:00
draft: false
tags: ["hugo", "javascript", "css", "theme", "web", "ayu"]
technologies: ["Hugo", "Vanilla JS", "CSS", "Go Modules"]
github: "https://github.com/hnsstrk/splitflap"
featured_image: "splitflap-screenshot.png"
aliases: ["/projects/splitflap/"]
profile: true
categories: ["Schreiben und Aufgaben"]
series: ["Diese Webseite"]
---

Splitflap ist ein Theme für Hugo. Auf der Startseite klappt eine Anzeigetafel ihre Buchstaben um wie früher am Bahnhof, dahinter liegt ein gewöhnlicher Blog. Bis Dezember 2026 lief diese Webseite damit.

**Hugo-Theme · MIT · v0.5.1 · auf dieser Seite nicht mehr im Einsatz**

![Splitflap-Demo im Light-Theme: das Split-Flap-Board zeigt „CONFIGURE ME IN HUGO.TOML“, darunter Navigation und Footer](splitflap-screenshot.png "Splitflap-Theme – Landingpage mit Split-Flap-Display")

## Worum es geht

Ich wollte eine persönliche Seite, die nicht wie eine fertige Vorlage aussieht. Deshalb steht auf der Startseite eine Fallblattanzeige, wie sie früher in Bahnhöfen und Flughäfen hing. Grundlage war das Projekt [FlipOff](https://github.com/magnum6actual/flipoff), das unter der MIT-Lizenz steht und nur die Tafel mitbringt. Dazugekommen sind Blog, Projekte, Links und eine Über-mich-Seite. Wie das Theme entstanden ist, steht in [Ein eigenes Hugo-Theme mit Anzeigetafel](/blog/split-flap-landing-page/).

## Das Display

Die Tafel zeigt mehrere Nachrichten nacheinander. Vor jeder neuen laufen die Klappen erst durch zufällige Zeichen, und mit der Tastatur lässt sich das Ganze steuern. Auch die Fehlerseite hat eine eigene Tafel. Fremde Bibliotheken braucht das Programm nicht. Wer im System weniger Bewegung eingestellt hat, sieht die Tafel ohne Animation.

## Drei Themes

Splitflap bringt drei vollständige Farbthemen auf Basis des Ayu-Farbsystems mit: **Light**, **Mirage** und **Dark**. Der Wechsel läuft zur Laufzeit über ein `data-theme`-Attribut, wird in `localStorage` persistiert und richtet sich beim ersten Besuch nach der System-Präferenz. Sämtliche Farbwerte – UI, Syntax-Highlighting und Diagramme – stammen aus zentralen Tokens; harte Hex-Werte gibt es nicht. Alle drei Themes wurden auf WCAG-AA-Kontrast geprüft.

## Typografie und Icons

Für die Schrift kommt die Monaspace-Superfamilie zum Einsatz, lokal als Variable Fonts gebündelt und ohne CDN-Abhängigkeit. Icons werden nicht als SVG eingebunden, sondern als Nerd-Font-Glyphen – jede Monaspace-Variante hat eine eigene gepatchte Icon-Version, die per `unicode-range` automatisch geladen wird. So passen die Icons immer zur umgebenden Schrift.

## Redaktionelle Layouts

Über das Display hinaus liefert das Theme alles für einen klassischen Auftritt: einen Blog mit Archiv und Pagination, Projekt- und Links-Seiten sowie eine Über-mich-Seite. Shortcodes für Inhaltsverzeichnis, Callouts und TL;DR-Boxen ergänzen den Markdown-Workflow. Mermaid-Diagramme werden selbst gehostet und nur auf Seiten geladen, die tatsächlich ein Diagramm enthalten; beim Theme-Wechsel rendern sie live im neuen Farbschema neu. Seit der v0.4.x-Serie teilen sich alle Artikelelemente – Titel, Fließtext, Codeblöcke, Bilder, Tabellen – eine einheitliche Lesemaß-Achse, sodass sie an derselben Kante fluchten. Ein KI-Redaktions-Hinweis am Artikelende lässt sich pro Artikel per Frontmatter-Flag (`ai_notice`) optional zuschalten.

## Technik

Splitflap setzt auf Hugo extended (ab Version 0.158.0) und unterstützt sowohl Hugo Modules als auch die Einbindung als Git-Submodule. Das JavaScript ist durchgängig in Vanilla geschrieben, das CSS modular nach Aufgabe getrennt (Layout, Board, Kacheln, Responsive, Syntax). Das Theme ist auf Härtung ausgelegt: eine CSP-freundliche Asset-Pipeline mit Subresource-Integrity-Hashes, `rel="noopener noreferrer"` auf allen externen Links, strikte Mermaid-Sicherheitsstufe und JSON-LD für strukturierte Daten. Die Oberfläche ist zweisprachig (Deutsch und Englisch) angelegt.

## Installation

Das Theme lässt sich als Hugo Module oder als Git-Submodule unter `themes/splitflap/` einbinden. Eine vollständig kommentierte `exampleSite/` zeigt Konfiguration und Beispiel-Content für alle Layouts. Konfiguriert wird über Hugo-Params – unter anderem die Board-Nachrichten, das Standard-Theme beim ersten Besuch sowie Avatar, Autor und Social-Links.
