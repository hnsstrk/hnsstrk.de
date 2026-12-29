---
title: "Februar bis Juni im Rückblick"
kurz: "Spiel, Server, Grafikkarte"
date: 2026-06-30T23:59:00+02:00
draft: false
description: "Was von Ende Februar bis Juni 2026 fertig wurde: ein Kartenspiel mit KI-Gegnern, diese Webseite, eine neue Grafikkarte und zwei veröffentlichte Projekte."
tags: ["rückblick", "taskwarrior", "projekte", "homelab", "claude-code"]
featured_image: ""
categories: ["Dies und das"]
series: ["Monatsrückblick"]
---

Am 25. Februar standen abends 42 offene Aufgaben in meinem Taskwarrior. Anfang April waren es 122. Das lag weniger am Fleiß als daran, dass mir beim Aufschreiben ständig noch etwas einfiel.

<!--more-->

{{< burndown >}}Alle Aufgaben außer den privaten. Im März und Anfang April kam viel dazu, ab Mitte Mai ging es langsam abwärts.{{< /burndown >}}

[Taskwarrior](https://taskwarrior.org/) ist eine Aufgabenverwaltung für die Kommandozeile. Bis Juni habe ich fertige Aufgaben dort gelöscht, statt sie abzuhaken. Im Diagramm lassen sich Erledigtes und Verworfenes deshalb nicht trennen. Für die Listen unten habe ich im Dezember mein Arbeitsprotokoll danebengelegt und nur übernommen, was dort als fertig steht.

## Februar

- **Taskwarrior mit Claude Code verbunden.** Ein eigenes Plugin mit elf Werkzeugen, damit Claude Aufgaben lesen und anlegen kann. Zwei Wochen später flog es wieder raus, ein Skill mit ein paar Regeln reichte auch.
- **Absturz in fuckupRSS behoben.** Mein [RSS-Leser mit lokaler KI](/blog/fuckuprss/) brach beim Abrufen von Artikeln ab, weil zwei Einstellungen für Links sich widersprachen.
- **Code von fuckupRSS aufgeräumt.** Rund 30 Warnungen weniger, dazu fehlende Beschriftungen für Screenreader.

## März

- **Phase 10 überarbeitet.** Das ist ein Kartenspiel, bei dem Sprachmodelle als Gegner mitspielen. Drei Agenten haben 24 von 25 Aufgaben erledigt. Die Gegner merken sich jetzt frühere Runden und werfen Karten mit Absicht ab.
- **Claude Code ausgemistet.** Sechs Plugins entfernt und die globale `CLAUDE.md` von 61 auf 17 Zeilen gekürzt. Was hineingehört, steht in [CLAUDE.md richtig schreiben](/blog/claude-code-configuration/).
- **Aufgaben auf allen Rechnern gleich.** Seit März gleicht ein eigener Server den Taskwarrior zwischen ihnen ab.
- **GitHub-Profil aufgeräumt.** Beschreibungen ergänzt, zwei überflüssige Repositories gelöscht, alte archiviert und den [Wallpapern](/blog/wallpapers/) eine Lizenz gegeben.
- **Diese Webseite angefangen.** Am 29. März entstand das Hugo-Projekt, mit einer [Anzeigetafel als Startseite](/blog/split-flap-landing-page/). Wie der Betrieb funktioniert, steht in [Hugo auf dem eigenen Server](/blog/hugo-self-hosting/).

## April

- **fuckupRSS umgebaut und veröffentlicht.** Dreizehn Aufgaben an einem Tag, darunter sechs viel zu lange Dateien. Am 13. April stand Version 0.0.1 auf GitHub.
- **hnsstrk.de ging online.** Seit dem 10. April baut der Server die Seite nach jedem Push selbst.
- **Grafikkarte getauscht.** Die RTX 3080 Ti verschwand mehrfach mitten im Betrieb vom System. Eine Stromspareinstellung war es nicht, der andere Treiber ließ sich nicht bauen. Mit weniger Leistung lief sie stabiler. Am 17. April kam trotzdem eine RX 7900 XTX hinein.
- **Skill für Obsidian gebaut.** Claude Code kann seitdem Notizen über die Kommandozeile von Obsidian anlegen und umbenennen.

## Mai

- **Vergissmeinnicht geschrieben.** Meine [macOS-App für Taskwarrior](/blog/vergissmeinnicht/) war am 10. Mai benutzbar, am 14. Mai kam die erste Version heraus. Ende des Monats stand sie bei 0.2.3.
- **Arbeitsrechner neu aufgesetzt.** Neue SSD, neues System. Damit war auch der Umbau vom April abgeschlossen.
- **Recherche strenger gemacht.** Drei Ideen aus einem fremden Skill sind in meinen gelandet: [Wie ich erfundene Zitate der KI abfange](/blog/research-pipeline-hardening/).
- **Fehler in Phase 10 behoben.** Der Knopf „Phase auslegen“ tat manchmal nichts und sagte nicht, warum.

## Juni

- **Splitflap veröffentlicht.** Das [Theme mit der Fallblattanzeige](/blog/splitflap/), mit dem diese Seite im Juni lief, steht seit dem 10. Juni auf GitHub. Eine Woche und etliche Versionen später stimmten auch die Überschriften.
- **Nachrichten auf der Anzeigetafel verworfen.** Neun Aufgaben waren schon geplant. Ich habe sie am 12. Juni gestrichen, die Startseite brauchte das nicht.
- **Vergissmeinnicht gepflegt.** Drei kleine Versionen bis 0.2.6 und Tests, die vor jeder Veröffentlichung laufen.
- **Schutz für meine Notizen eingebaut.** Ein Hook weist Claude ab, wenn es Umlaute zerlegt, und fragt vor dem Löschen nach.

## Ohne eigene Aufgabe

Manches stand nie auf der Liste und hat trotzdem ganze Abende gekostet:

- **Scanner unter Linux.** Der ScanSnap iX500 lief im Februar schnell. Dass er bei A4 oben etwas abschnitt, fiel erst im Juni auf. Er war auf das amerikanische Letter-Format eingestellt.
- **Maus wiederbelebt.** Ein Firmware-Update der Pulsar X2 CrazyLight ging im März unter Linux schief. Gerettet hat sie ein Windows in einer virtuellen Maschine. Das Update selbst läuft nur auf einem echten Windows-Rechner.
- **Heimserver wiederhergestellt.** Am 20. April habe ich beim Umbau seine Festplatte zerschossen. Das Backup war vom selben Nachmittag, vier Tage später lief alles wieder.
- **Neues Theme für meine Rollenspielseite.** „Aventurien“ sieht nach Pergament aus und ersetzt auf [online-resources.de](https://online-resources.de/) ein fertiges Theme.
- **KI-Stimmen erkannt.** Ein Skript misst, ob ein YouTube-Kanal von einem Menschen gesprochen wird: [KI-Stimmen erkennen](/blog/youtube-ai-voice-detection/).

Ende Juni waren noch 68 Aufgaben offen. Zwei Dutzend davon gehörten zu fuckupRSS und lagen da schon eine Weile.
