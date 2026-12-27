---
title: "CLAUDE.md richtig schreiben"
date: 2026-03-26
draft: false
description: "Best Practices für die Konfiguration von Claude Code — was in die CLAUDE.md gehört, was in Rules, settings.json, Hooks und Memory ausgelagert wird, und warum weniger oft mehr ist"
tags: ["Claude Code", "KI", "Konfiguration", "Best Practices"]
categories: ["KI und Technik"]
---

Die `CLAUDE.md` ist weder Bedienungsanleitung noch Dokumentation noch Ablage für projektbezogene Notizen. Sie ist ein präzises Werkzeug — und funktioniert nur, wenn man sie auch so behandelt. Wer Claude Code wirksam konfigurieren will, profitiert von ein paar klaren Grundprinzipien.

Die `CLAUDE.md` allein erzählt allerdings nur die halbe Geschichte. Seit Anfang 2026 bietet Claude Code ein ganzes Ökosystem aus Konfigurationsdateien, von dem die `CLAUDE.md` nur eine Ebene ist: Rules-Dateien für modulare Instruktionen, `settings.json` für technische Berechtigungen, Hooks für deterministische Automatisierung und ein Memory-System für lernende Kontexte. Wer alles in eine einzige Datei packt, verschenkt nicht nur Übersicht, sondern auch Wirksamkeit.

<!--more-->

## Was ist CLAUDE.md?

Die `CLAUDE.md` ist die zentrale Konfigurationsdatei für Claude Code. Sie wird zu Beginn jeder Sitzung gelesen und steuert, wie Claude sich in einem Projekt verhält. Es gibt sie auf mehreren Ebenen:

- `~/.claude/CLAUDE.md` — gilt global für alle Projekte, wird nicht ins Git eingecheckt
- `./CLAUDE.md` im Projekt-Root — projektspezifisch, kann versioniert werden
- `CLAUDE.md` in Unterordnern — wird bei Bedarf nachgeladen, ideal für Monorepos
- `./CLAUDE.local.md` — lokal, gitignored, für persönliche Anpassungen

Zusätzlich können Dateien per `@path/to/datei`-Syntax importiert werden — ein bewährtes Muster für ausgelagerte Rules und spezifische Anleitungen.

Ein entscheidender technischer Aspekt: Die `CLAUDE.md` wird als User-Message nach dem System-Prompt injiziert. Das bedeutet, Claude *interpretiert* den Inhalt — und kann Teile davon als weniger relevant einstufen und überspringen, wenn der Kontext zu lang oder zu generisch wird. Im Gegensatz dazu sind `settings.json`-Regeln harte Grenzen, die Claude nicht interpretieren, sondern nur befolgen kann.

## Die goldenen Regeln

Die Community ist sich in einem Punkt erstaunlich einig: **Kürze ist Tugend.**

Forschungsergebnisse zeigen, dass Claude konsistent etwa 150 bis 200 Instruktionen befolgen kann. Claudes eigener System-Prompt verbraucht davon bereits rund 50. Jede weitere Zeile in der `CLAUDE.md` konkurriert mit allen anderen um Aufmerksamkeit — und die Befolgungsrate sinkt gleichmäßig mit jeder Zeile, die hinzukommt.

Die [Dokumentation](https://code.claude.com/docs/en/memory) nennt als Richtwert: **unter 200 Zeilen je Datei.** Kürzer ist besser. Für jede Zeile lohnt sich die Frage: *Würde Claude ohne diese Zeile einen Fehler machen?* Wenn nicht, gehört sie gestrichen.

Ausführlichere Anleitungen — Projektstruktur, Build-Prozesse, Konventionen — lassen sich in separate Dateien auslagern und per Import referenzieren. Das hält die Hauptdatei schlank und trotzdem vollständig.

## Struktur: Was, Warum, Wie

Eine gute `CLAUDE.md` beantwortet drei Fragen:

**Was** — Techstack, Framework-Versionen, Projektstruktur. Claude soll sofort wissen, womit es arbeitet. Ein konkretes Beispiel: Hugo 0.159.1 extended, Vanilla CSS, kein JavaScript-Framework.

**Warum** — Zweck des Projekts, Funktion der Komponenten. Nicht ausschweifend, aber genug Kontext, damit Claude keine falschen Annahmen trifft. *"Persönliche Hobbyseite, kein beruflicher Bezug, kein kommerzieller Zweck"* — das verhindert eine ganze Klasse von unnötigen Vorschlägen.

**Wie** — Workflows, Build-Befehle, Test-Instruktionen. Konkret und überprüfbar: `hugo server` für lokale Entwicklung, `hugo --minify` für den Produktions-Build. Keine abstrakten Prozessbeschreibungen.

## Was NICHT reingehört

Die größte Versuchung besteht darin, alles hineinzuschreiben, damit Claude ja nichts falsch macht. Das ist kontraproduktiv.

**Code-Style-Regeln haben in der `CLAUDE.md` nichts verloren.** Die Community bringt es auf den Punkt: *"Never send an LLM to do a linter's job."* Alles, was ein Linter oder Formatter deterministisch erledigen kann, gehört in die entsprechende Konfigurationsdatei — `.editorconfig`, `.prettierrc`, `stylelint.config.js`. Claude sollte sich auf das konzentrieren, was Tools nicht können.

Ebenfalls raus:

- Erschöpfende Befehlslisten, die niemand je vollständig liest
- Veraltete Code-Snippets — stattdessen Dateiverweise (`src/stores/index.ts:42`)
- "Hotfix"-Instruktionen für einmalige Probleme, die längst gelöst sind
- Alles, was ein Hook deterministisch regeln kann
- Berechtigungen und Sicherheitsregeln — die gehören in die `settings.json`
- Wiederholte Korrekturen, die Claude sich selbst merken sollte — dafür gibt es das Memory-System

Eine `CLAUDE.md`, die nach jedem aufgetretenen Problem mit einem weiteren Absatz wächst, endet schnell bei 400 Zeilen — und wird von Claude zuverlässig nicht mehr vollständig berücksichtigt, weil das Instruktionsbudget schlicht erschöpft ist.

## Rules-Dateien: Modulare Instruktionen

Seit 2025 unterstützt Claude Code ein eigenes Rules-System, das es erlaubt, Instruktionen in eigenständige Markdown-Dateien auszulagern. Statt alles in eine monolithische `CLAUDE.md` zu pressen, lassen sich thematisch abgegrenzte Regeln in einzelne Dateien aufteilen.

### Wo Rules liegen

| Ort | Geltungsbereich | Versionierbar |
|:----|:----------------|:--------------|
| `~/.claude/rules/` | Global, alle Projekte | Nein |
| `.claude/rules/` im Projekt | Einzelnes Projekt | Ja, per Git |

Jede Markdown-Datei in diesen Verzeichnissen wird automatisch beim Sitzungsstart geladen — mit derselben Priorität wie die `CLAUDE.md` selbst. Unterordner zur thematischen Gruppierung sind möglich (z.B. `rules/frontend/`, `rules/testing/`).

### Wann Rule-Datei, wann CLAUDE.md?

Die Faustregel: Wenn eine Instruktion **thematisch eigenständig** ist und **länger als 10 Zeilen**, gehört sie in eine eigene Rule-Datei. In der `CLAUDE.md` braucht sie keinen Eintrag, denn Dateien in `.claude/rules/` werden von selbst geladen. In einer früheren Fassung standen hier `@`-Importe. Die sind für diesen Ordner überflüssig.

Wichtig dabei: Aufteilen spart keinen Kontext. Eine Rule ohne Pfadangabe ist genauso in jeder Sitzung dabei wie eine Zeile in der `CLAUDE.md`. Das hat einen weiteren Vorteil: Einzelne Rules lassen sich unabhängig aktualisieren, ohne die Hauptdatei anzufassen.

### Pfadbasierte Rules

Eine besonders nützliche Funktion sind pfadbasierte Rules — Instruktionen, die nur geladen werden, wenn Claude mit bestimmten Dateitypen arbeitet. Die Steuerung erfolgt über YAML-Frontmatter:

```markdown
---
paths:
  - "src/api/**/*.ts"
  - "lib/api/**/*.ts"
---

# API-Konventionen

- Alle Endpoints verwenden REST-Verben
- Fehler-Responses folgen dem RFC 7807 Schema
- Validierung via Zod-Schemas, keine manuellen Checks
```

Diese Rule wird nur aktiv, wenn Claude Dateien in den passenden Verzeichnissen liest. Für eine React-Komponente in `src/components/` bleibt sie unsichtbar. Das spart Kontext und hält die relevanten Instruktionen scharf.

### Beispiel einer Rule-Datei

Eine typische Rule-Datei für Commit-Konventionen:

```markdown
# Commit-Konventionen

## Format

Konventionelle Commits: `typ: beschreibung`

Erlaubte Typen: feat, fix, docs, style, refactor, test, chore

## Sprache

- Commit-Messages: Deutsch
- Branch-Namen: Englisch, kebab-case

## Regeln

- Kein `--force-push` auf main
- Commits atomar: eine logische Änderung pro Commit
- Keine generierten Dateien committen (build/, dist/)
```

Rund 20 Zeilen, ein klar abgegrenztes Thema. Die Datei liegt in `.claude/rules/` und wird damit geladen.

## settings.json — die andere Hälfte der Konfiguration

Während die `CLAUDE.md` Claude erklärt, *was* es tun soll, definiert die `settings.json`, *was es darf*. Der Unterschied ist fundamental: CLAUDE.md-Anweisungen sind Empfehlungen, die Claude interpretiert. Settings-Regeln sind harte Grenzen, die technisch durchgesetzt werden.

### Dateiorte

| Datei | Geltungsbereich |
|:------|:----------------|
| `~/.claude/settings.json` | Global, alle Projekte |
| `.claude/settings.json` | Einzelnes Projekt, versionierbar |
| `.claude/settings.local.json` | Einzelnes Projekt, gitignored |

Bei identischen Einträgen in mehreren Dateien werden Array-Werte zusammengeführt und dedupliziert — nicht überschrieben.

### Was gehört in settings.json statt CLAUDE.md?

**Berechtigungen** — welche Tools Claude automatisch nutzen darf, welche eine Rückfrage erfordern, welche blockiert sind. Eine `CLAUDE.md`-Zeile wie *"Lösche niemals Dateien ohne Rückfrage"* ist eine Bitte. Eine Deny-Regel in `settings.json` ist ein Fakt.

**Umgebungsvariablen** — Feature-Flags, Telemetrie-Einstellungen, experimentelle Funktionen.

**Hook-Definitionen** — automatisierte Aktionen im Claude-Lifecycle (dazu mehr im nächsten Abschnitt).

### Beispiel-Konfiguration

```json
{
  "permissions": {
    "defaultMode": "acceptEdits",
    "allow": [
      "Read", "Glob", "Grep",
      "Bash(git status)", "Bash(git diff *)",
      "Bash(git log *)", "Bash(npm run *)"
    ],
    "deny": [
      "Bash(rm *)", "Bash(sudo *)",
      "Bash(curl *)", "Bash(wget *)",
      "Read(**/.env*)", "Read(**/*.key)"
    ]
  }
}
```

Dieses Setup erlaubt lesende Operationen ohne Rückfrage, blockiert destruktive Befehle und Secrets-Zugriff grundsätzlich, und akzeptiert Datei-Edits automatisch. Claude kann `rm` damit nicht direkt aufrufen. Wasserdicht ist das nicht: Ein Skript, das selbst Dateien löscht, läuft trotzdem. Dagegen hilft nur eine Sandbox und eine Sicherung.

### Wildcard-Syntax

Ein Detail, das leicht übersehen wird: Die Wildcard-Syntax in Bash-Regeln ist präzise.

| Muster | Matcht | Matcht nicht |
|:-------|:-------|:-------------|
| `Bash(npm run *)` | Alles mit `npm run ` Prefix | `npm install` |
| `Bash(ls *)` (mit Leerzeichen) | `ls -la` | `lsof` |
| `Bash(ls*)` (ohne Leerzeichen) | `ls -la` und `lsof` | — |

Wichtig: Claude Code erkennt Shell-Operatoren. `Bash(safe-cmd *)` erlaubt nicht `safe-cmd && rm -rf /`.

## Hooks — Automatisierung ohne Instruktionen

Hooks sind Shell-Befehle, die automatisch an bestimmten Punkten im Claude-Code-Lifecycle ausgeführt werden. Im Gegensatz zu CLAUDE.md-Anweisungen, die Claude *interpretiert*, sind Hooks *deterministisch* — sie laufen zuverlässig jedes Mal, ohne dass Claude sich entscheiden kann, sie zu ignorieren.

### Verfügbare Events

| Event | Wann | Blockierbar |
|:------|:-----|:------------|
| `PreToolUse` | Vor einer Tool-Ausführung | Ja |
| `PostToolUse` | Nach erfolgreicher Tool-Ausführung | Nein |
| `SessionStart` | Sitzung beginnt oder wird fortgesetzt | Nein |
| `Notification` | Bei Benachrichtigung | Nein |
| `Stop` | Claude beendet seine Antwort | Ja |
| `PreCompact` | Vor Kontext-Kompaktierung | Nein |

Das ist nur eine Auswahl — insgesamt stehen über 15 Events zur Verfügung, darunter `UserPromptSubmit`, `SubagentStart`, `FileChanged` und `TaskCreated`.

### Wie Hooks die CLAUDE.md entlasten

Statt in die `CLAUDE.md` zu schreiben: *"Führe nach jedem Edit Prettier aus"*, lässt sich das als PostToolUse-Hook implementieren:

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

Dieser Hook formatiert jede bearbeitete Datei automatisch. Kein Instruktionsbudget verbraucht, kein Risiko, dass Claude die Anweisung übersieht. Die Anführungszeichen um den Pfad sind nötig, sonst scheitert der Hook an Dateinamen mit Leerzeichen.

### Praxisbeispiel: Destruktive Befehle blockieren

Ein PreToolUse-Hook, der `rm -rf` abfängt und `trash` vorschlägt:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "bash ~/.claude/hooks/block-rm.sh"
          }
        ]
      }
    ]
  }
}
```

Das Skript dazu:

```bash
#!/bin/bash
# ~/.claude/hooks/block-rm.sh
cmd=$(jq -r '.tool_input.command')
if grep -Eq '(^|[;&|[:space:]])rm[[:space:]]+(-[a-zA-Z]+[[:space:]]+)*-[a-zA-Z]*[rR]' <<< "$cmd"; then
  echo "Bitte trash statt rm -r verwenden" >&2
  exit 2
fi
```

Hier stand früher eine Suche nach dem Text `rm -rf`. An `rm -fr` und `rm -r -f` ging sie vorbei.

Exit-Code 2 blockiert die Aktion und gibt Claude ein Feedback, warum. Claude kann dann den Befehl anpassen. Exit-Code 0 bedeutet "alles in Ordnung", andere Codes erzeugen Warnungen, blockieren aber nicht.

### Handler-Typen

Neben Shell-Befehlen (`command`) gibt es drei weitere Handler:

- **`http`** — POST-Request an eine URL, etwa für Webhooks oder CI/CD-Integration
- **`prompt`** — Einmalige LLM-Auswertung durch ein kleineres Modell (Haiku), nützlich für Code-Review-Checks
- **`agent`** — Subagent mit eigenem Tool-Zugriff für mehrstufige Verifikation

Hooks werden in denselben `settings.json`-Dateien definiert wie die Berechtigungen — sie lassen sich also global oder projektspezifisch konfigurieren.

## Das Memory-System

Neben der `CLAUDE.md` (menschlich geschrieben) gibt es das Memory-System: Notizen, die *Claude selbst* über ein Projekt anlegt. Es ist Claudes Notizbuch — Erkenntnisse aus vergangenen Sitzungen, die sonst mit dem Kontextfenster verschwinden würden.

### Wie Memory funktioniert

Wenn Claude während einer Sitzung etwas Relevantes lernt — einen Build-Befehl, eine Architekturentscheidung, eine Korrektur — kann es diese Information in einer Memory-Datei speichern. Die `MEMORY.md` dient als Index, der auf thematische Einzeldateien verweist. Beim nächsten Sitzungsstart werden die ersten 200 Zeilen der `MEMORY.md` automatisch geladen.

Memory-Dateien liegen unter `~/.claude/projects/<projektpfad>/memory/` und sind reines Markdown — lesbar, editierbar, löschbar.

### CLAUDE.md vs. Memory: Wann was?

| Merkmal | CLAUDE.md | Memory |
|:--------|:----------|:-------|
| Autor | Mensch | Claude |
| Zweck | Instruktionen, Kontext | Gelernte Erkenntnisse |
| Persistenz | Manuell gepflegt | Automatisch ergänzt |
| Beispiel | "Verwende konventionelle Commits" | "Build schlägt fehl ohne `--legacy-peer-deps`" |

Memory ergänzt die `CLAUDE.md` — es ersetzt sie nicht. Instruktionen und Projektziele gehören in die `CLAUDE.md`. Debugging-Erkenntnisse, entdeckte Eigenheiten und session-übergreifende Notizen gehören ins Memory.

### AutoDream: Automatische Konsolidierung

Seit Anfang 2026 gibt es AutoDream — einen Hintergrundprozess, der periodisch Memory-Dateien aufräumt: veraltete Einträge entfernen, relative Daten in absolute umwandeln, Widersprüche auflösen. Das Feature ist noch experimentell und nicht für alle Nutzer verfügbar. Wer manuell gepflegte Memory-Strukturen hat, sollte AutoDream mit Vorsicht behandeln — es gibt bisher kein Changelog, das zeigt, was geändert wurde.

## Konkretes Beispiel: Eine gut strukturierte CLAUDE.md

```markdown
# CLAUDE.md — mein-projekt

## Projekt

Web-App für interne Zeiterfassung.
Kein öffentliches Produkt, keine externen Nutzer.

## Techstack

- Frontend: React 19, TypeScript 5.7, Tailwind CSS 4
- Backend: Fastify 5, Drizzle ORM, PostgreSQL 16
- Tests: Vitest, React Testing Library
- Monorepo: Turborepo

## Befehle

- `pnpm dev` — Lokaler Entwicklungsserver
- `pnpm test` — Unit-Tests
- `pnpm build` — Produktions-Build
- `pnpm lint` — ESLint + Prettier

## Architektur

- State Management via Zustand (siehe src/stores/)
- API-Routes folgen REST-Konventionen
- Validierung: Zod-Schemas in src/schemas/

## Konventionen

- Sprache: Code + Commits auf Englisch
- Commits: Conventional Commits (feat/fix/docs/refactor)
- Neue Komponenten brauchen Tests
```

Gut 30 Zeilen. Alles, was Claude für den Einstieg braucht, steht hier. Die Details zu API-Design und Tests liegen in `.claude/rules/`, am besten mit Pfadangabe, damit sie nur bei passenden Dateien geladen werden.

## Anti-Patterns: Vorher und Nachher

### Die aufgeblähte CLAUDE.md

**Vorher** — 160 Zeilen, alles in einer Datei:

```markdown
# CLAUDE.md

## Projekt
Web-App für Zeiterfassung...
(15 Zeilen Projektbeschreibung)

## Code Style
- Verwende 2 Spaces für Einrückung
- Semikolons am Zeilenende
- Single Quotes statt Double Quotes
- Maximale Zeilenlänge: 100 Zeichen
- Funktionen alphabetisch sortieren
- Imports gruppiert: externe zuerst, dann interne
(weitere 25 Zeilen Formatierungsregeln)

## Sicherheit
- Lösche niemals Dateien ohne Rückfrage
- Führe keine curl-Befehle aus
- Greife nicht auf .env-Dateien zu
(weitere 10 Zeilen)

## Hooks-Verhalten
- Nach jedem Edit: Prettier ausführen
- Vor jedem Commit: Tests laufen lassen
(weitere 8 Zeilen)

## Vergangene Probleme
- Am 15.01. war der Build kaputt wegen fehlender
  Dependency — immer --legacy-peer-deps verwenden
- Am 22.01. hat Claude die Testdatenbank gelöscht
- Am 03.02. wurden falsche Imports generiert
(weitere 20 Zeilen Hotfix-Historie)
```

**Nachher** — gut 30 Zeilen in der Hauptdatei:

Die Code-Style-Regeln wandern in `.prettierrc` und `.eslintrc` (wo sie vom Linter durchgesetzt werden, nicht von Claude interpretiert). Die Sicherheitsregeln wandern in `settings.json` (wo sie technisch erzwungen werden). Die Formatting-Anweisungen werden zu einem PostToolUse-Hook. Die Hotfix-Historie wird gelöscht — was noch relevant ist, steht in den Memory-Dateien.

### Der Hotfix-Friedhof

Ein zweites Anti-Pattern: Die `CLAUDE.md`, die nach jedem Bug einen neuen Absatz bekommt.

```markdown
## WICHTIG: Bekannte Probleme
- NIEMALS dayjs ohne locale importieren (Bug vom 12.01.)
- Die Funktion calculateTotal() MUSS mit BigDecimal rechnen (Bug vom 18.01.)
- ACHTUNG: Der Redis-Cache hat ein TTL von 3600s (Bug vom 25.01.)
- KRITISCH: Immer await vor database.query() (Bug vom 02.02.)
- ...
(42 weitere Einträge)
```

Jeder dieser Einträge war einmal relevant — vor Wochen oder Monaten. Inzwischen ist die Hälfte durch Codeänderungen obsolet, ein Viertel durch Linter-Regeln abgedeckt, und der Rest gehört in Tests, die den Fehler abfangen. Diese 50 Zeilen verbrauchen Instruktionsbudget, ohne aktuellen Nutzen zu bieten.

Die Lösung: Regelmäßig aufräumen. Alles, was durch Tests, Linter oder Code-Änderungen abgedeckt ist, streichen. Was noch relevant ist und Claude nicht selbst erkennen kann, bleibt — aber knapp formuliert.

## Wo gehört was hin? Ein Entscheidungsbaum

```mermaid
graph TD
    A["Neue Information<br/>für Claude"] --> B{"Deterministisch<br/>durchsetzbar?"}
    B -->|Ja| C{"Berechtigung<br/>oder Automatisierung?"}
    B -->|Nein| D{"Thematisch<br/>eigenständig?"}
    C -->|Berechtigung| E["settings.json<br/>(allow/deny)"]
    C -->|Automatisierung| F["Hook<br/>(Pre/PostToolUse)"]
    D -->|"Ja, > 10 Zeilen"| G["Rule-Datei<br/>(.claude/rules/)"]
    D -->|"Nein, kurz"| H{"Projekt- oder<br/>sitzungsspezifisch?"}
    H -->|Projektkontext| I["CLAUDE.md"]
    H -->|"Gelernte Erkenntnis"| J["Memory"]
```

Die Kurzfassung:

- **Berechtigung?** → `settings.json`
- **Automatisierung?** → Hook
- **Eigenständiges Regelwerk?** → Rule-Datei
- **Projektkontext und Instruktionen?** → `CLAUDE.md`
- **Gelernte Erkenntnis aus einer Sitzung?** → Memory

## Die Hierarchie der Konfigurationsdateien

```mermaid
graph TD
    A["~/.claude/CLAUDE.md<br/>(global)"] --> B["./CLAUDE.md<br/>(Projekt)"]
    B --> C["./CLAUDE.local.md<br/>(persönlich)"]
    B --> D[".claude/rules/<br/>(modulare Instruktionen)"]
    E["~/.claude/settings.json<br/>(globale Permissions)"] --> F[".claude/settings.json<br/>(Projekt-Permissions)"]
    F --> G[".claude/settings.local.json<br/>(persönliche Permissions)"]
    F --> H["Hooks<br/>(in settings.json)"]
    I["MEMORY.md<br/>(Claude-Notizen)"] --> J["Topic-Dateien<br/>(memory/*.md)"]

```

Die drei Säulen: **Instruktionen** steuern, was Claude wissen soll. **Berechtigungen** steuern, was Claude darf. **Memory** speichert, was Claude gelernt hat. Jede Säule hat ihre eigene Vererbungskette von global nach lokal.

## Mehrere Werkzeuge, eine Quelle

*Ergänzt am 26. Dezember 2026.*

Andere KI-Werkzeuge lesen `AGENTS.md`. Claude Code liest `CLAUDE.md`. Wer beides benutzt und zwei Dateien pflegt, hat bald zwei verschiedene Regelwerke. Mir ist das passiert.

Seitdem stehen die gemeinsamen Regeln in der `AGENTS.md`. Die `CLAUDE.md` holt sie mit einem Import herein und ergänzt nur, was allein Claude Code betrifft:

```markdown
@AGENTS.md

## Nur Claude Code

- Subagenten nur für unabhängige Teilaufgaben
```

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
| Ein Löschschutz ließ `rm -fr` durch | geprüft wurde eine einzige Schreibweise | Testfälle |

Der Hook aus der dritten Zeile ist deshalb nie in Betrieb gegangen.

### Die Prüfliste

- Keine Anweisungsdatei hat mehr als 200 Zeilen.
- Keine Regel steht doppelt.
- Jeder genannte Pfad und Befehl existiert.
- Jeder Hook hat mindestens einen Fall, der durchgehen muss.
- In einer neuen Sitzung kann die KI auf Nachfrage die drei wichtigsten Regeln nennen.

### Was es nicht kann

Auch eine gute Anweisung wird manchmal übersehen. Was auf keinen Fall passieren darf, gehört in Berechtigungen und Sicherungen.

## Fazit

Eine effektive `CLAUDE.md` enthält genau das, was Claude wissen muss — und nichts darüber hinaus. Kurz, strukturiert, regelmäßig aufgeräumt. Code-Style gehört zum Linter, Berechtigungen in die `settings.json`, Automatisierungen in Hooks, thematische Regelwerke in Rule-Dateien, und gelernte Erkenntnisse ins Memory.

Was übrig bleibt, ist das, was Claude wirklich braucht: Kontext über das Projekt, Kontext über den Workflow, und ein klares Bild davon, wie die Zusammenarbeit aussehen soll.

Martin Fowler hat den Begriff *Context Engineering* geprägt — die Disziplin, den richtigen Kontext für KI-Werkzeuge zusammenzustellen. Die `CLAUDE.md` ist das Fundament dieses Kontexts. Aber ein Fundament trägt nur, wenn man nicht versucht, das ganze Haus hineinzupressen.

Wer seine Konfiguration optimieren möchte, beginnt am besten damit, die bestehende `CLAUDE.md` zu kürzen — und zu beobachten, ob Claude danach schlechter oder besser arbeitet. Die Antwort überrascht oft.

*Nachtrag vom 26. Dezember 2026: Wie ich das bei meiner eigenen Einrichtung gemacht habe, steht in [Claude Code entrümpelt](/blog/claude-code-decluttered/).*
