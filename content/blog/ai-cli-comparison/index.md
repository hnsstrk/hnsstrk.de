---
title: "Was KI-Assistenten im Terminal können"
date: 2026-04-01T12:00:00+02:00
draft: false
description: "Eine Grafikkarte fällt vom Bus, und eine KI im Terminal hilft bei der Suche. Was solche Programme können, worin sich Claude Code und Codex unterscheiden und wie man anfängt."
tags: ["claude-code", "gemini-cli", "codex-cli", "ki", "cli", "terminal", "einsteiger", "mcp", "taskwarrior", "gtd"]
categories: ["KI und Technik"]
---

Meine Grafikkarte ist vom Bus gefallen. So stand es jedenfalls im Protokoll: `Xid 79 — GPU has fallen off the bus`. Gemeint ist die Verbindung zum Mainboard. Mal passierte es beim Spielen, mal beim Rechnen mit einem lokalen Sprachmodell, und jedes Mal half nur ein Neustart.

Gefunden habe ich die Ursache mit einer KI, die direkt im Terminal läuft. Sie hat die Protokolle selbst gelesen, in Foren nachgeschlagen und einen Plan mit vier Stufen gemacht. Nach der dritten lief die Karte stabil.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Der Beitrag ist vom April und jetzt überarbeitet. Google hat Gemini CLI am 18. Juni 2026 eingestellt, der Nachfolger heißt Antigravity CLI. Modelle und Preise stehen hier nicht mehr, die aktuellen nennen die Anbieter.
{{< /callout >}}

## Die Suche nach dem Fehler

`journalctl -b -1` zeigt das Protokoll des vorigen Starts, also das bis zum Absturz. Das sind hunderte Zeilen, und die KI suchte die entscheidenden heraus. Danach las sie im Arch Wiki, in den Foren von NVIDIA und bei der Community von CachyOS nach und machte daraus diesen Plan:

| Stufe | Versuch | Ergebnis |
|---|---|---|
| 1 | das Stromsparen der PCIe-Verbindung abschalten | Abstürze blieben |
| 2 | einen anderen Treiber nehmen | passte nicht zum Kernel |
| 3 | die Karte auf 350 statt 400 Watt begrenzen | läuft stabil |
| 4 | die Hardware prüfen | nicht mehr nötig |

Die Überwachung mit `nvidia-smi` zeigte dann, dass die Karte an ihre Grenze gekommen war: 85 Grad bei voll drehenden Lüftern. Ein Softwarefehler war es also nicht, es kamen Hitze und hohe Last zusammen.

Ohne KI wäre das auch gegangen. Es hätte nur deutlich länger gedauert, die Protokolle zu durchsuchen, mehrere Foren zu lesen und jeden Schritt festzuhalten. Inzwischen steckt in dem Rechner [eine andere Karte](/blog/local-ai-ollama/).

## Was im Terminal anders ist

Einen Chat im Browser füttert man von Hand. Man kopiert das Protokoll hinein, liest die Antwort, kopiert den Befehl zurück ins Terminal und die Ausgabe wieder in den Browser. Ein Assistent im Terminal liest die Datei selbst, führt den Befehl aus und sieht, was dabei herauskommt. Das Sprachmodell dahinter läuft in beiden Fällen beim Anbieter.

Dafür muss man ihm auch mehr erlauben. Claude Code fragt vor vielen Befehlen nach, Codex arbeitet von Haus aus in einer Sandbox, also in einem abgegrenzten Bereich mit wenig Rechten. Abschalten lässt sich beides. Bei Codex heißt der Schalter `danger-full-access`, bei Gemini CLI hieß er `--yolo`. Niemand kann sagen, er sei nicht gewarnt worden.

## Claude Code, Codex und Gemini CLI

**Claude Code** von Anthropic lässt sich am weitesten anpassen. Skills sind Anleitungen, die bei passenden Stichwörtern geladen werden. Hooks sind Skripte, die bei bestimmten Ereignissen von selbst laufen. Über MCP, eine offene Schnittstelle, kommen Kalender, E-Mail oder Datenbanken dazu. Das alles einzurichten kostet Zeit.

**Codex** von OpenAI ist quelloffen und durch die Sandbox eine gute Wahl, wenn man fremden Code untersuchen will. Anmelden kann man sich mit einem ChatGPT-Konto.

**Gemini CLI** von Google war der bequemste Einstieg, denn ein Google-Konto genügte, und 1.000 Anfragen am Tag waren kostenlos. Den Platz hat jetzt [Antigravity](https://antigravity.google).

Bei mir laufen heute Claude Code, Codex und Antigravity nebeneinander, auf dem [Tartarus](/blog/tartarus-keypad/) sogar mit denselben Tasten. Sie können sich auch gegenseitig helfen. Seit März 2026 gibt es von OpenAI ein [Plugin](https://github.com/openai/codex-plugin-cc), mit dem Claude Code Aufgaben an Codex abgibt: `/codex:review` lässt Änderungen prüfen, `/codex:rescue` übergibt einen Fehler, an dem Claude nicht weiterkommt. So bekommt man eine zweite Meinung von einem anderen Modell.

## Der erste Versuch

Wie man die Programme installiert, steht bei [Claude Code](https://code.claude.com/docs/en/overview) und bei [Codex](https://github.com/openai/codex). Danach wechselt man in einen Ordner und fragt etwas, das man selbst überprüfen kann:

```bash
claude "Erkläre mir die Dateistruktur dieses Projekts"
codex "Schreibe Unit-Tests für die Datei utils.py"
```

Beide zeigen, was sie vorhaben, und man antwortet wie in einem Chat.

Es geht auch ohne Gespräch. Dann bekommt das Programm eine Aufgabe, gibt die Antwort aus und beendet sich. So lässt es sich in Skripte einbauen:

```bash
# Ein Protokoll auswerten lassen
cat server.log | claude -p "Was ist hier schiefgelaufen?"

# Dasselbe Prinzip bei Codex
codex exec "Erstelle eine Zusammenfassung der Änderungen"
```

## Es muss kein Code sein

Meine Aufgaben stehen in [Taskwarrior](https://taskwarrior.org), einem Programm für die Kommandozeile. Einmal am Tag sollte man sie durchsehen, und genau das lässt man gern ausfallen. Mit einer KI ist es ein Satz:

```bash
claude "Mach einen kurzen Tagesstart-Review meiner Tasks"
```

Sie fragt ab, was heute fällig ist, was überfällig ist und was noch unsortiert herumliegt, und schlägt eine Reihenfolge vor. Entscheiden muss ich selbst.

Damit sie Taskwarrior richtig bedient, gibt es einen Skill. Darin steht zum Beispiel, dass sie Aufgaben über ihre feste Kennung ansprechen soll, weil sich die kurzen Nummern bei jeder Änderung verschieben können. Das alles spart am Tag nur ein paar Minuten. Wichtiger ist, dass die Durchsicht regelmäßig stattfindet.

## Welches Programm?

Eine Tabelle mit Modellen und Preisen stand hier auch einmal. Sie war nach wenigen Monaten überholt, und eines der drei Programme gab es nicht mehr.

Mehr hat man davon, zwei Programmen dieselbe Aufgabe aus dem eigenen Alltag zu geben. Es darf auch eine Grafikkarte sein.
