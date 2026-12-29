---
title: "CLAUDE.md richtig schreiben"
date: 2026-03-26T12:00:00+01:00
draft: false
description: "Was in die CLAUDE.md gehört und was besser in Regeldateien, Berechtigungen, Hooks oder das Memory von Claude Code wandert. Mit einem Auftrag, der die eigene Einrichtung aufräumt."
tags: ["claude-code", "ki", "konfiguration", "best-practices"]
categories: ["KI und Technik"]
series: ["Claude Code"]
---

Meine Regeln für die KI standen in zwei Dateien. Claude Code liest die `CLAUDE.md`, andere Werkzeuge lesen die [`AGENTS.md`](https://agents.md), und ich habe beide getrennt gepflegt. Irgendwann arbeiteten zwei Programme nach verschiedenen Regeln.

Die Abhilfe ist eine Zeile lang. Alles Gemeinsame steht jetzt in der `AGENTS.md`, und die `CLAUDE.md` holt es mit einem Import herein. Darunter kommt nur noch, was allein Claude Code betrifft:

```markdown
@AGENTS.md

## Nur Claude Code

- Subagenten nur für unabhängige Teilaufgaben
```

<!--more-->

Schwieriger ist die Länge. Jedes Mal, wenn Claude etwas falsch machte, habe ich eine Regel aufgeschrieben, und jede davon wird in jeder Sitzung mitgelesen. Im März habe ich meine globale `CLAUDE.md` von 61 auf 17 Zeilen gekürzt.

Beim Sortieren hilft eine Frage: Muss Claude das wissen, oder muss es einfach passieren? Wissen gehört in die `CLAUDE.md`. Für alles andere gibt es bessere Orte.

*Überarbeitet im Dezember 2026.*

## Warum Kürze hilft

Claude Code liest die `CLAUDE.md` zu Beginn jeder Sitzung und behandelt sie wie eine Nachricht von mir. Das Modell legt sie also aus, und je mehr darin steht, desto leichter geht eine einzelne Zeile unter. Die [Dokumentation](https://code.claude.com/docs/en/memory) nennt als Richtwert weniger als 200 Zeilen je Datei.

Für jede Zeile lohnt sich die Frage, ob Claude ohne sie einen Fehler machen würde. Wenn nicht, kann sie weg.

Die Datei darf an mehreren Stellen liegen:

- `~/.claude/CLAUDE.md` gilt für alle Projekte.
- `CLAUDE.md` im Projektordner gilt für das Projekt und kommt mit in Git.
- `CLAUDE.md` in einem Unterordner wird erst geladen, wenn Claude dort arbeitet.
- `CLAUDE.local.md` ist für persönliche Vorlieben und bleibt aus Git heraus.

## Was hineingehört

Eine gute `CLAUDE.md` sagt, womit das Projekt gebaut ist, wozu es da ist und mit welchen Befehlen man es baut und prüft. Bei dieser Webseite steht dort, dass sie eine private Hobbyseite ohne kommerziellen Zweck ist, und das verhindert eine Menge unnötiger Vorschläge.

Für eine Web-App könnte das so aussehen:

```markdown
# CLAUDE.md

Web-App für interne Zeiterfassung. Kein öffentliches Produkt.

## Technik

- Frontend: React 19, TypeScript 5.7, Tailwind CSS 4
- Backend: Fastify 5, Drizzle ORM, PostgreSQL 16

## Befehle

- `pnpm dev` startet den Entwicklungsserver
- `pnpm test` führt die Tests aus
- `pnpm lint` prüft mit ESLint und Prettier

## Konventionen

- Code und Commits auf Englisch
- Neue Komponenten brauchen Tests
- State Management mit Zustand, siehe src/stores/
```

Mehr braucht Claude für den Einstieg nicht. Auf Dateien wird verwiesen, statt ihren Inhalt abzuschreiben, denn eine Kopie veraltet.

## Nach jeder Panne eine Zeile

Die Datei wächst mit jedem Fehler, bis ein Abschnitt wie dieser darin steht:

```markdown
## WICHTIG: Bekannte Probleme
- NIEMALS dayjs ohne locale importieren (Bug vom 12.01.)
- Die Funktion calculateTotal() MUSS mit BigDecimal rechnen (Bug vom 18.01.)
- KRITISCH: Immer await vor database.query() (Bug vom 02.02.)
(und so weiter)
```

Jeder dieser Einträge war einmal richtig. Nach ein paar Monaten hat sich ein Teil durch Änderungen am Code erledigt, einen weiteren prüft inzwischen der Linter, und der Rest wäre ein guter Test. Was danach noch übrig ist und was Claude nicht selbst erkennen kann, darf bleiben.

## Wohin mit dem Rest

| Was | Wohin | Warum dort |
|---|---|---|
| Einrückung, Anführungszeichen, Reihenfolge der Importe | Formatierer oder Linter | entscheidet jedes Mal gleich |
| Verbote, etwa Dateien löschen oder Zugangsdaten lesen | Berechtigungen in `settings.json` | das Programm setzt sie durch |
| „Formatiere nach jeder Änderung“ | Hook | läuft von selbst |
| Regeln für einen Teil des Projekts | `.claude/rules/` mit Pfadangabe | wird nur bei passenden Dateien geladen |
| Was Claude nebenbei herausfindet | Memory | schreibt Claude selbst auf |

### Regeln nur für bestimmte Dateien

Dateien in `.claude/rules/` lädt Claude Code von selbst, ein Import ist dafür nicht nötig. Aufteilen allein spart allerdings nichts, denn ohne Pfadangabe sind auch sie in jeder Sitzung dabei. Interessant sind deshalb die drei Zeilen im Kopf:

```markdown
---
paths:
  - "src/api/**/*.ts"
---

# API-Konventionen

- Alle Endpoints verwenden REST-Verben
- Fehler-Responses folgen dem RFC 7807 Schema
```

Arbeitet Claude an einer Komponente in `src/components/`, bekommt es diese Regel gar nicht zu sehen.

### Verbote

„Lösche niemals Dateien ohne Rückfrage“ ist in der `CLAUDE.md` eine Bitte. In der `settings.json` wird daraus eine Grenze:

```json
{
  "permissions": {
    "allow": [
      "Read", "Glob", "Grep",
      "Bash(git status)", "Bash(git diff *)"
    ],
    "deny": [
      "Bash(rm *)", "Bash(sudo *)",
      "Read(**/.env*)", "Read(**/*.key)"
    ]
  }
}
```

Auf das Leerzeichen vor dem Stern kommt es an: `Bash(ls *)` erlaubt `ls -la`, `Bash(ls*)` dagegen auch `lsof`.

Wasserdicht ist das nicht. Ein Skript, das selbst Dateien löscht, läuft trotzdem, und dagegen helfen nur eine Sandbox und eine Sicherung.

### Hooks

Ein Hook ist ein Befehl, den Claude Code an einer festen Stelle ausführt, zum Beispiel nach jeder Änderung an einer Datei. Claude muss daran nicht denken und kann es auch nicht vergessen. Dieser hier formatiert jede bearbeitete Datei:

```json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "prettier --write \"$(jq -r .tool_input.file_path)\""
          }
        ]
      }
    ]
  }
}
```

Die Anführungszeichen um den Pfad sind nötig, sonst scheitert der Hook an Dateinamen mit Leerzeichen.

Läuft ein Hook vor dem Werkzeug statt danach (`PreToolUse`), kann er es auch aufhalten und sagen, was stattdessen gewünscht ist:

```bash
#!/bin/bash
# ~/.claude/hooks/block-rm.sh
cmd=$(jq -r '.tool_input.command')
if grep -Eq '(^|[;&|[:space:]])rm[[:space:]]+(-[a-zA-Z]+[[:space:]]+)*-[a-zA-Z]*[rR]' <<< "$cmd"; then
  echo "Bitte trash statt rm -r verwenden" >&2
  exit 2
fi
```

Der Rückgabewert 2 blockiert den Befehl, und die Meldung geht an Claude, das es dann mit `trash` versuchen kann. Das Muster ist so lang, weil es neben `rm -rf` auch `rm -fr` und `rm -r -f` erkennen soll. Welche Stellen es für Hooks noch gibt, steht in der [Dokumentation](https://code.claude.com/docs/en/hooks).

Nicht jede Idee taugt dafür. Naheliegend war einer, der Claude erst aufhören lässt, wenn das Protokoll geschrieben ist. An alten Sitzungen durchgerechnet hätte er fast jede zweite Antwort blockiert, und zwar immer zu Unrecht.

### Memory

Die `CLAUDE.md` schreibt der Mensch, das Memory schreibt Claude. Dort landet, was es unterwegs gelernt hat, etwa dass ein Build ohne `--legacy-peer-deps` fehlschlägt. Die Notizen liegen als gewöhnliche Markdown-Dateien unter `~/.claude/projects/<projektpfad>/memory/`. Man kann sie also lesen, berichtigen und löschen.

## Ob es hilft

Im Dezember habe ich den ganzen Rest meiner Einrichtung aufgeräumt, die Skills und Protokolle eingeschlossen. Wie das ging, steht in [Claude Code entrümpelt](/blog/claude-code-decluttered/).

Ob Claude dadurch besser arbeitet, habe ich nicht gemessen. Es liest weniger, und die Anweisungen widersprechen sich seltener.

## Mit einer KI nachbauen

Die eigene Konfiguration räumt am besten die KI auf, die damit arbeitet. Entscheiden muss man selbst.

### Was man braucht

- ein KI-Werkzeug für die Kommandozeile mit Anweisungsdatei, bei mir Claude Code
- alle Anweisungsdateien in Git oder in einer Kopie
- ein paar Sitzungen, in denen etwas schieflief

### Der Auftrag

Der Auftrag ist aus dem abgeleitet, was bei mir heute läuft. Am Stück erprobt habe ich ihn nicht.

```prompt
Prüfe meine Anweisungsdateien für dich: die globale, die im Projekt, alle ausgelagerten Regeln, Hooks und Berechtigungen. Ändere noch nichts.

Lies zuerst die aktuelle Dokumentation deines Werkzeugs dazu, wo welche Datei liegt und wann sie geladen wird. Verlass dich nicht auf dein Gedächtnis.

Finde
- Regeln, die sich widersprechen oder an mehreren Stellen stehen. Nenn alle Stellen.
- Veraltetes: Dateien, Befehle und Namen, die es nicht mehr gibt. Prüf jeden einzelnen.
- Regeln, die ein Formatierer, ein Test oder eine Berechtigung zuverlässiger durchsetzt.
- Anweisungen, die du auch ohne die Zeile befolgen würdest.
- Regeln, die nur für bestimmte Dateien gelten und trotzdem immer geladen werden.

Vorschlagen
- Eine Tabelle: Regel, Fundstelle, behalten, streichen oder verschieben, ein Satz Begründung.
- Jede Regel steht danach an genau einer Stelle. Gemeinsame Regeln für mehrere Werkzeuge kommen in AGENTS.md.
- Warte auf meine Entscheidung.

Umsetzen
- Je Thema ein Commit.
- Zu jedem Hook gehören Testfälle: was er abweisen muss, was er durchlassen muss, und was bei einem Fehler im Hook selbst passiert.
- Bevor ein Hook etwas blockieren darf, spielst du ihn gegen echte Befehle oder Sitzungen aus der letzten Zeit durch und nennst mir die Zahl der Fehlalarme.
- Zeig mir am Ende, wie viele Zeilen in jeder Sitzung geladen werden, vorher und nachher.
```

### Die Reihenfolge

1. Alles sichern.
2. Die Tabelle erstellen lassen und durchgehen.
3. Erst streichen, dann zusammenlegen, zuletzt Hooks.
4. Eine neue Sitzung starten und mit einer gewöhnlichen Aufgabe prüfen, ob sich etwas verschlechtert hat.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Zwei Werkzeuge arbeiteten nach verschiedenen Regeln | `AGENTS.md` und `CLAUDE.md` wurden getrennt gepflegt | eine gemeinsame Quelle |
| Eine Änderung wirkte nur manchmal | dieselbe Regel stand an sechs Stellen | jede Regel an einer Stelle |
| Ein geplanter Hook hätte bei 1.514 von 3.392 Antworten blockiert, immer zu Unrecht | die Idee klang gut und war nicht gemessen | erst an echten Sitzungen durchspielen |

Der Hook aus der dritten Zeile ist deshalb nie in Betrieb gegangen.

### Die Prüfliste

- Keine Anweisungsdatei hat mehr als 200 Zeilen.
- Keine Regel steht doppelt.
- Jeder genannte Pfad und Befehl existiert.
- Jeder Hook hat mindestens einen Fall, der durchgehen muss.
- In einer neuen Sitzung kann die KI auf Nachfrage die drei wichtigsten Regeln nennen.

### Was es nicht kann

Auch eine gute Anweisung wird manchmal übersehen. Was auf keinen Fall passieren darf, gehört in Berechtigungen und Sicherungen.
