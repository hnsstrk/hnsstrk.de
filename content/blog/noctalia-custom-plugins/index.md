---
title: "noctalia-custom-plugins"
kurz: "Erweiterungen für Noctalia Shell"
description: "Plugin-Repository für Noctalia Shell – ein Taskwarrior-Client für die Leiste, nicht mehr weiterentwickelt"
date: 2024-03-01T12:00:00+01:00
tags: ["qml", "kde", "wayland", "linux", "desktop"]
technologies: ["QML", "JavaScript", "Quickshell"]
github: "https://github.com/hnsstrk/noctalia-custom-plugins"
aliases: ["/projects/noctalia-custom-plugins/"]
profile: true
status: "abgelegt"
draft: false
categories: ["Schreiben und Aufgaben"]
---

Plugin-Repository für Noctalia Shell, eine Desktop-Oberfläche auf Basis des Quickshell-Frameworks. Sie läuft auf einem Wayland-Compositor und ist selbst keiner. Das Repo enthält ein Plugin, weitere sind nicht mehr geplant.

**Linux · MIT · v2.0.0 · seit April 2026 nicht mehr weiterentwickelt**

## Worum es geht

Noctalia Shell lässt sich über Plugins erweitern, die als QML/JavaScript-Pakete zur Laufzeit geladen werden. Dieses Repository sammelt eigene Plugins, die nicht zum Core gehören, aber auf anderen Systemen wiederverwendbar sein sollen.

## Taskwarrior-Plugin

**Vollständiger Taskwarrior-Client als Quickshell-Plugin.**

Ein Statusbar-Widget zeigt offene, überfällige und heute fällige Aufgaben; ein zugehöriges Popup-Panel bietet Filtern, Sortierung und Inline-Bearbeitung. Die Kommunikation mit der Shell läuft über den Noctalia-IPC-Handler. Ein integriertes Übersetzungssystem ermöglicht mehrsprachige Oberflächen.

## Technik

Die Plugins sind in QML und JavaScript geschrieben und werden vom Quickshell-Framework direkt zur Laufzeit interpretiert – es gibt keinen Build-Schritt. Jedes Plugin folgt einem einheitlichen Layout: `manifest.json`, `Main.qml` für die IPC-Anbindung, `BarWidget.qml` für die Statusbar, `Panel.qml` für das Popup und `Settings.qml` für die Konfiguration. Eine Plugin-Registry wird automatisch über GitHub Actions generiert. Vier Architecture Decision Records dokumentieren die wesentlichen Entscheidungen: QML ohne Build-Step, Qt6-only, semantische Versionierung und automatisierte Code-Reviews.

## Installation

Repository klonen und das gewünschte Plugin-Verzeichnis in den Noctalia-Shell-Plugin-Pfad legen. Die `manifest.json` im jeweiligen Plugin-Ordner beschreibt die Abhängigkeiten und Einstiegspunkte.
