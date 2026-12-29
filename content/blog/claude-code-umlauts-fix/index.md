---
title: "Wenn Claude Code ae statt ä schreibt"
date: 2026-12-29T14:07:58+01:00
draft: false
description: "Claude Code ersetzt in deutschen Texten manchmal Umlaute durch ae, oe und ue. Drei Dinge helfen: die eigenen Anweisungen prüfen, ein Satz in der CLAUDE.md und ein kleines Skript, das vor dem Speichern nachsieht."
tags: ["claude-code", "hook", "umlaut", "hunspell", "anleitung"]
featured_image: ""
categories: ["KI und Technik"]
series: ["Claude Code"]
---

Claude Code schreibt ordentliches Deutsch, und dann steht mitten in einer Notiz `fuer` oder `Schluessel`. Seit Ende August sieht bei mir ein Skript vor jedem Speichern nach und weist solche Texte ab.

<!--more-->

Der [Fehlerbericht dazu](https://github.com/anthropics/claude-code/issues/14131) ist seit Dezember 2025 offen und hat inzwischen 45 Kommentare (Stand 29. Dezember 2026). Eine Einstellung, die das Problem abschaltet, kenne ich nicht. Drei Dinge helfen trotzdem, und das erste kostet nur ein paar Minuten.

## Zuerst die eigenen Anweisungen lesen

Der hartnäckigste Teil meines Problems stand in meinen eigenen Dateien. Fünf Skills, also Anweisungspakete für wiederkehrende Aufgaben, verlangten Dateinamen ohne Umlaute. Claude Code hat getan, was dort stand.

Mit diesem Befehl findest du solche Stellen:

```bash
grep -rniE "umlaut|ascii" ~/.claude/CLAUDE.md ~/.claude/skills ~/.claude/rules CLAUDE.md .claude
```

Meldet er fehlende Ordner, ist das in Ordnung. Wichtig sind Zeilen, die für Namen oder Texte das Gegenteil von dem verlangen, was du möchtest.

## Dann ein Satz in die CLAUDE.md

In die Datei `~/.claude/CLAUDE.md` gehört eine klare Vorgabe, etwa diese:

```markdown
Deutsche Texte immer mit ä, ö, ü und ß schreiben, nie mit ae, oe, ue und ss.
Das gilt für Chat, Dateien, Code-Kommentare und Commit-Nachrichten.
```

Das hilft meistens, aber nicht immer. Bei einem einzelnen Text fällt der Rest kaum auf, in einer Sammlung mit Hunderten Notizen schon.

## Und ein Skript, das nachsieht

Claude Code kann vor jedem Schreibvorgang ein eigenes Programm aufrufen, einen [Hook](https://code.claude.com/docs/en/hooks). Endet das Programm mit dem Wert 2, wird nicht geschrieben, und die Meldung geht zurück an das Modell. Das bessert nach und versucht es noch einmal:

{{< session caption="Aus einem echten Lauf mit dem Skript von hier, nachgezeichnet und gekürzt." >}}
* Write(notiz.md)
Der Schluessel liegt fuer dich bereit.
- Bitte mit Umlauten und ß schreiben: Schluessel → Schlüssel, fuer → für
* Write(notiz.md)
Der Schlüssel liegt für dich bereit.
+ File created successfully
{{< /session >}}

Man könnte dort einfach nach `ae`, `oe`, `ue` und `ss` suchen. Dann wären aber auch „neue“, „muss“ und „queue“ verboten. Das Skript fragt deshalb die freie Rechtschreibprüfung [Hunspell](https://hunspell.github.io/). Ein Wort gilt nur als Fehler, wenn es weder deutsch noch englisch ist und mit Umlaut im deutschen Wörterbuch steht.

Du brauchst Python 3 und Hunspell mit den Wörterbüchern `de_DE` und `en_US`. Unter Debian und Ubuntu heißen die Pakete `hunspell`, `hunspell-de-de` und `hunspell-en-us`. Auf dem Mac kommt Hunspell über Homebrew, die Wörterbücher legst du als `.aff` und `.dic` in den Ordner `~/Library/Spelling`. Es gibt sie [bei LibreOffice](https://github.com/LibreOffice/dictionaries). Die deutschen heißen dort `de_DE_frami` und müssen in `de_DE` umbenannt werden.

Das ist das ganze Skript. Es gehört nach `~/.claude/hooks/umlaute.py`:

{{< source "umlaute.py" "umlaute.py" >}}

Eingeschaltet wird es in `~/.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          { "type": "command", "command": "python3 ~/.claude/hooks/umlaute.py" }
        ]
      }
    ]
  }
}
```

Steht in der Datei schon etwas, kommt nur der Teil unter `hooks` dazu. Danach startest du eine neue Sitzung und bittest Claude Code, das Wort „Schlüssel“ absichtlich mit `ue` in eine Textdatei zu schreiben. Abgewiesen wird es mit dieser Meldung:

```text
Bitte mit Umlauten und ß schreiben: Schluessel → Schlüssel
```

## Was es nicht findet

Das Skript ist eine gekürzte Fassung meines eigenen Hooks. Neun Probefälle hat es auf dem Mac und unter Linux bestanden, im Alltag läuft bei mir aber die lange Fassung mit gut 1.000 Zeilen.

- **Die Shell:** Commit-Nachrichten und Texte, die per Befehl geschrieben werden, prüft es nicht. Gerade dort standen bei mir über 150 verschiedene falsche Wörter.
- **Dateinamen:** Es liest nur den Inhalt von `.md` und `.txt`.
- **Echte Wörter:** „Masse“ und „Maße“ stehen beide im Wörterbuch, also bleibt eine Verwechslung stehen.

Meine lange Fassung prüft auch die Shell und hat dabei mehrmals Richtiges abgewiesen, einmal sogar den Befehl, mit dem ich sie testen wollte. Wie es dazu kam und mit welchem Auftrag du dir so etwas bauen lassen kannst, steht in [Claude Code lernt Umlaute](/blog/umlaut-hook-german/).
