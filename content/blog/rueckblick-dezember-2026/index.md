---
title: "Der Dezember im Rückblick"
kurz: "Umbauten, Karten und KI"
date: 2026-12-31T23:59:00+01:00
draft: false
ai_notice: "auto"
description: "Im Dezember habe ich Mundwerk, Denkzettel und Bandbreite ausgebaut und meine Webseite sowie mehrere KI-Projekte fertiggestellt."
tags: ["rückblick", "taskwarrior", "projekte", "ki-projekte", "rollenspiel"]
featured_image: ""
categories: ["Dies und das"]
series: ["Monatsrückblick"]
---

Am 18. Dezember habe ich 91 Aufgaben erledigt, davon 88 für die Zeitung.

{{< burndown >}}339 Aufgaben erledigt, 21 gestrichen, 246 neue. Die meisten am 18. Dezember mit 91.{{< /burndown >}}

Private Aufgaben zähle ich nicht mit. Kleine Wartungsarbeiten fehlen in den Listen.

## KI und Technik

- **Das Stream Deck folgt jetzt der Nutzung.** Ich habe die Seiten nach den tatsächlichen Tastendrücken neu geordnet. Über MCP kann Claude Code das Deck umbauen; zum Monatsende bündelt Fingerzeig Deck, Tastenfelder und Licht. Die Änderungen stehen in [Stream Deck nach Tastenstatistik umgebaut](/blog/streamdeck-fork/), [Stream Deck über MCP steuern](/blog/streamdeck-mcp/) und [Ein Programm für Stream Deck und Razer unter Linux](/blog/fingerzeig-input-devices-linux/).
- **Claude Code hat weniger Altlasten.** Ich habe widersprüchliche Regeln, alte Skills und überflüssige Protokolle aussortiert. Seltene Anweisungen werden jetzt erst geladen, wenn ich sie brauche. Der Umbau steht in [Claude Code entrümpelt](/blog/claude-code-decluttered/).
- **Ein altes Tastenfeld steuert KI-Programme.** Das Razer-Tastenfeld passt seine Belegung an das aktive Programm an und zeigt, ob ein KI-Agent arbeitet oder auf eine Antwort wartet. So liegen wichtige Kurzbefehle an denselben Tasten. Ich beschreibe es in [Ein altes Razer Tartarus steuert meine KI-Programme](/blog/tartarus-keypad/).
- **Zwei technische Fehler sind behoben.** Nach einem Grafiksoftware-Update lud Ollama keine Modelle mehr; mit einem Paketwechsel lief es wieder. Auch eine Bluetooth-Tastatur verlor nach und nach ihre Verbindung. Nach passenden Firmware-Aktualisierungen blieb sie stabil. Die Fehlersuche steht in [Ollama lädt kein Modell mehr, die Tastatur setzt aus](/blog/two-bug-hunts-rocm-bluetooth/).
- **Ein Filter schwärzt Passwörter vor Claude Code.** Ein kleines Programm ersetzt erkannte Schlüssel und Passwörter, bevor das Modell die Ausgabe erhält. Ein zusätzlicher Hook kann bestimmte Befehle schon vorher stoppen. Der Code und die Erklärung stehen in [Passwörter vor Claude Code schwärzen](/blog/claude-code-redaction/).
- **Ein Skript fängt fehlende Umlaute ab.** Das Skript prüft deutsche Texte vor dem Speichern und weist typische Ersatzschreibungen wie „fuer“ zurück. So fallen Fehler auf, bevor sie in einer Notiz landen. Die Anleitung steht in [Wenn Claude Code ae statt ä schreibt](/blog/claude-code-umlauts-fix/).
- **Ein Fingerabdruckleser funktioniert jetzt unter Linux.** Mein Kensington-Leser entsperrt KDE und bestätigt Systemabfragen. Ein eigenes Programm hilft beim Einrichten der Fingerabdrücke. Die Anleitung steht in [Kensington VeriMark Desktop unter Linux nutzen](/blog/kensington-verimark-linux/).

## Schreiben und Aufgaben

- **Mundwerk bündelt jetzt seine Einstellungen.** Mundwerk diktiert Sprache direkt ins aktive Fenster. Seine Einstellungen liegen jetzt im gemeinsamen Werkzeugkasten. Mehr dazu steht in [Diktieren unter Linux mit Mundwerk](/blog/mundwerk-dictation-linux/).
- **Aufgaben lassen sich direkt einsprechen.** Mundwerk übergibt ein Diktat an Vergissmeinnicht, das Projekt, Schlagwort und Datum vorschlägt. Vor dem Speichern sehe ich alle Felder und kann sie ändern. Das beschreibe ich in [Aufgaben einsprechen, die KI füllt die Felder](/blog/spoken-tasks-taskwarrior/) und [Taskwarrior als Claude-Artefakt](/blog/vergissmeinnicht-artefakt/).
- **Meine Webseite ist jetzt ein Haus.** Die Blogkategorien sind zu Zimmern geworden, durch die man sich beim Scrollen bewegt. So bleibt die Gestaltung an Themen gebunden, die auch dann bestehen, wenn einzelne Projekte wechseln. Der Umbau steht in [Meine Webseite ist jetzt ein Haus](/blog/website-redesign-with-ai/).
- **Alte Blogtexte geben der KI meinen Ton vor.** Konkrete Beispiele aus meinen früheren Texten ergänzen die Schreibregeln. Fehlen Anlass, Gefühl oder Urteil, soll die KI nachfragen statt etwas dazuzuerfinden. Mehr dazu steht in [Eine KI soll so schreiben wie ich](/blog/ai-writing-style-own-blog/).

## Rollenspiel und Bilder

- **Foundry macht aus Mitschriften Questlogs.** Das Modul nimmt Ton und Bild auf und erstellt ein Transkript mit getrennten Spuren. Aus erfundenen Spielabenden habe ich damit Erzählungen getestet, die den Ablauf für später festhalten sollen. Mehr dazu steht in [Foundry VTT schreibt den Spielabend mit](/blog/foundry-voice-video-transcript/) und [Eine KI schreibt das Questlog](/blog/ai-questlog-test-evening/).
- **Claude Code baut jetzt ganze Stadtkarten.** Aus Grafiken für Rollenspiele entstehen Karten, die ich direkt in Foundry verwenden kann. Im Dezember kamen ein Badhaus, ein Stadthaus und der Marktplatz von Dieburg dazu. Der Bauweg steht in [Battlemaps bauen mit Claude Code](/blog/battlemaps-claude-code/); die Karten sind [Badhaus](/blog/battlemap-bathhouse/), [Stadthaus](/blog/battlemap-town-house/) und [Marktplatz](/blog/battlemap-market-square/).

## Server und Netz

- **Mein Heimserver ist von unterwegs erreichbar.** Der Server hat jetzt gültige Zertifikate und lässt sich über ein privates Netz erreichen, ohne dass am Router ein Port offen ist. Wie die beiden Teile zusammenspielen, erkläre ich in [Von unterwegs auf den Heimserver, ohne offenen Port](/blog/home-network-netbird-https/).
- **Sudo läuft jetzt mit Zeitschloss.** Zeitschloss gibt auf ausgewählten Servern für eine begrenzte Zeit sudo ohne Passwort frei und sperrt danach wieder. Eine App steuert das Gegenstück auf dem Server. Die Technik erkläre ich in [Sudo auf Zeit](/blog/zeitschloss/).

## Dies und das

- **Bandbreite wurde für kleine Bildschirme neu gebaut.** Die Lernseite verbindet das elektromagnetische Spektrum mit Rechnern, Nachschlagewerken und interaktiven Diagrammen. So lassen sich Funkfrequenzen erkunden und Berechnungen direkt ausprobieren. Die Seite heißt [Bandbreite](/blog/bandbreite/).
- **Jupiter und seine Monde sind jetzt Hintergrundbilder.** Ich habe verschiedene Motive in hellen und dunklen Fassungen gestaltet. Die Bilder eignen sich als 4K-Hintergrund für KDE Plasma und stehen zum Herunterladen bereit: [Jupiter und seine Monde als Wallpaper in 4K](/blog/jupiter-moons-wallpapers/).

## Notizen und Wissen

- **Denkzettel läuft jetzt in Rust.** Mein Notizprogramm teilt sich jetzt Einstellungen und Sprachmodell mit Mundwerk. Neue Gedanken landen in einem Eingang und lassen sich nach Obsidian, in die Aufgabenliste oder ins Tagebuch sortieren. Die Einzelheiten stehen in [Meine Notiz-App zieht von C++ nach Rust um](/blog/denkzettel-rust-werkzeugkasten/) und [Taskwarrior als Claude-Artefakt](/blog/vergissmeinnicht-artefakt/).

## Lernen und Spielen

- **Die Lernseite hat Drachen mit Gedächtnis.** Hermes führt jetzt Gespräche mit eigenem Gedächtnis; dazu kamen ein Album-Layout und Cover für die Lektionen. Der Drache kann außerdem Bilder zeigen und im Wörterbuch nachschlagen. Mehr steht in [Ein Lerndrache, der sich erinnert](/blog/learning-site-hermes-dragons/) und [Eine Lernseite wie eine Plattensammlung](/blog/learning-site-albums/).

## Die Zeitung

193 der 339 erledigten Aufgaben gehören zur [Zeitung](/blog/self-checking-newspaper/).

- **Ich habe drei Modelle verglichen.** Alle bekamen dieselben Meldungen und dieselben Pflichtpunkte. Der Vergleich zeigte Unterschiede bei Kosten, Tempo und Genauigkeit; für die tägliche Ausgabe blieb das bisherige Modell. Die Ergebnisse stehen in [Drei KI-Modelle schreiben dieselbe Zeitung](/blog/self-writing-newspaper-part-4/).
- **Die Zeitung lädt vor allem Text.** Ich habe das Layout auf gut lesbare Zeilen und eine einfache Darstellung ausgerichtet. Die Seiten kommen ohne JavaScript und ohne Inhalte von fremden Servern aus. Der Umbau steht in [Zeitungssatz im Browser](/blog/newspaper-layout-redesign/).
- **Die Zeitung zeigt ihre Meldungen früher.** Ich habe Kopf und Menü vereinfacht und die Ausgabe neu geordnet: erst die Schlagzeile und Themenübersicht, dann die Meldungen mit ihren Belegen. Wie der Umbau weitergeht, steht in [Neuer Aufbau für meine KI-Zeitung](/blog/newspaper-redesign-in-steps/).
- **Die Zeitung prüft Vorzeichen mit festen Fristen.** Die Lageeinschätzung bewertet Meldungen zu Drohungen und anderen möglichen Eskalationen. Eine Vermutung bleibt mit Frist und späterem Ergebnis sichtbar, auch wenn nichts daraus folgt. Die Regeln beschreibe ich in [Wie meine KI-Zeitung Kriegsgefahr erkennen soll](/blog/self-writing-newspaper-part-5/).
- **Der Verbrauch meiner KI-Zeitung ist ausgewertet.** Ich habe die Nutzung über mehrere Monate mit den anderen Agenten verglichen. Dabei wird sichtbar, wie sich Schreiben und wiederholtes Lesen auf den Verbrauch auswirken. Die Auswertung steht in [Was meine KI-Zeitung im Monat verbraucht](/blog/newspaper-monthly-usage/).
- **Rohstoffdaten sind besser abgedeckt.** Die Zeitung zeigt jetzt, aus welchen Ländern die EU wichtige Rohstoffe bezieht, und nutzt zusätzliche Unternehmensmeldungen. Das ergänzt die Börsenkurse um Hinweise auf Lieferketten und Beschaffung.
- **Doppelte Registereinträge sind bereinigt.** Gleiche Namen und Schreibweisen führen jetzt besser zu einem gemeinsamen Registereintrag. Das macht die Suche übersichtlicher und hält Verweise auf frühere Ausgaben zusammen.

Am Monatsende waren 109 Aufgaben offen, 114 weniger als am Anfang.
