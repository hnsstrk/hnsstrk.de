---
name: monatsrueckblick
description: |
  Schreibt den Monatsrückblick für hnsstrk.de: was im Monat laut Taskwarrior fertig wurde, mit Burndown-Chart, kurzen Erklärungen und Links auf vorhandene Beiträge.
  TRIGGER when: "Monatsrückblick", "Monatsbericht", "Rückblick für Januar", "was haben wir diesen Monat erledigt" mit Bezug zum Blog, "Burndown-Chart" für die Webseite, oder ein vorhandener Rückblick soll auf den neuesten Stand.
  DO NOT TRIGGER when: Rückblick im Journal des Vaults (Weekly, Monthly), reine Aufgabenverwaltung (taskwarrior), andere Blog-Beiträge (blog-writer).
allowed-tools: Read, Write, Edit, Grep, Glob, Bash, Skill
---

# Monatsrückblick — hnsstrk.de

> **Läuft automatisch.** Am 1. jedes Monats schreibt und veröffentlicht ein Hermes-Job auf dem Heimserver den Rückblick auf den Vormonat, siehe [Automatischer Lauf](#automatischer-lauf). Von Hand nur, wenn der Lauf gescheitert ist, der Nutzer es verlangt oder ein Beitrag berichtigt werden soll.

Ein Beitrag je Monat: kurzer Einstieg, Burndown-Chart, dann die Liste dessen, was fertig wurde. Jeder Punkt ist kurz erklärt und verlinkt, wenn es schon einen Beitrag gibt.

**Muster:** `content/blog/rueckblick-november-2026/index.md`. Vor dem Schreiben lesen.

**Vorher laden:** `schreibwerkstatt` (Register Prosa). Für Frontmatter und Sachregeln gelten die Referenzen von `blog-writer`. Dieser Skill beschreibt nur, was beim Rückblick anders ist.

## Ablauf

### 1. Zahlen holen

```bash
task sync
python3 .claude/skills/monatsrueckblick/scripts/rueckblick.py zahlen 2026-12
python3 .claude/skills/monatsrueckblick/scripts/rueckblick.py liste 2026-12
python3 .claude/skills/monatsrueckblick/scripts/rueckblick.py liste 2026-12 --zeitung
```

Mehrere Monate zusammen: `2026-02..2026-06`. Private Projekte lässt das Skript weg. Aufgaben ohne Projekt lässt es drin, dort also selbst hinsehen. Kommt ein neues privates Projekt dazu, gehört es in `PRIVATE` im Skript.

### 2. Nachlesen, was wirklich passiert ist

„Erledigt“ heißt in Taskwarrior nicht immer „umgesetzt“. Manches wurde verworfen, ist überholt oder nach Gitea umgezogen. Deshalb zu jedem Punkt, der in den Beitrag soll:

- letzte Anmerkung der Aufgabe lesen
- Claude-Code-Protokoll in den Dailies des Monats lesen (`Journal/Daily/JJJJ/`, Pfad über den Skill `obsidian-vault`)
- dort auch nach größeren Arbeiten suchen, für die es nie eine Aufgabe gab

Verworfenes darf in den Beitrag, wird aber so genannt. Was sich nicht belegen lässt, bleibt draußen.

### 3. Vorhandene Beiträge suchen

```bash
grep -m1 '^title' content/blog/*/index.md
```

Passt ein Beitrag zum Punkt, wird er verlinkt (`/blog/<ordner>/`). Er darf auch später erschienen sein. Dann im Satz sagen, was daraus wurde.

### 4. Aussortieren

Was hinein darf und was nicht, steht in [references/inhalt.md](references/inhalt.md). Vor dem Schreiben lesen, sie gilt auch für den automatischen Lauf. Themen, die selbst privat sind, stehen im Vault in `Projekte/hnsstrk.de/Monatsrückblick Sperrliste.md`. Diese Liste kommt nie ins Repository.

Kleine Wartungsarbeiten entfallen. Der Beitrag sagt in einem Satz, dass sie und private Aufgaben fehlen.

### 5. Beitrag anlegen

```bash
hugo new content blog/rueckblick-dezember-2026
python3 .claude/skills/monatsrueckblick/scripts/rueckblick.py chart 2026-12
```

| Feld | Wert |
|---|---|
| Ordner | `rueckblick-<monat>-<jahr>`, deutsch und ohne Umlaute (`maerz`). Ausnahme von der Regel mit englischen Ordnernamen |
| `title` | „Der Dezember im Rückblick“ |
| `kurz` | höchstens fünf Wörter zum Inhalt, etwa „Diktieren und Aufräumen“ |
| `date` | letzter Tag des Monats um 23:59 Uhr mit Zeitzone, etwa `2026-12-31T23:59:00+01:00`, sonst der 1. des Folgemonats mit Uhrzeit |
| `description` | was im Monat fertig wurde, höchstens 160 Zeichen |
| `tags` | immer `rückblick`, `taskwarrior`, `projekte`, dazu zwei bis drei Themen |
| `categories` | `["Dies und das"]` |
| `series` | `["Monatsrückblick"]` |

### 6. Schreiben

1. **Einstieg** mit einer Beobachtung aus den Zahlen, zwei bis drei Sätze.
2. **Chart:** `{{< burndown >}}Bildunterschrift mit den drei Summen und dem auffälligsten Tag.{{< /burndown >}}`
3. **Abschnitte nach Themen** (Die Zeitung, Rollenspiel, Agenten, Rechner und Netz …), nicht nach Projektnamen aus Taskwarrior.
4. **Listenpunkte:** fett steht, was fertig wurde, als kurzer Satz mit Punkt. Danach ein bis drei Sätze Erklärung für Leser, die das Projekt nicht kennen.
5. **„Ohne eigene Aufgabe“**, wenn Wichtiges nie auf der Liste stand.
6. **Schluss** mit dem offenen Bestand oder einer Beobachtung. Kein Fazit.

Viele kleine Aufgaben eines Projekts werden zu wenigen Punkten zusammengefasst, mit der Gesamtzahl davor. Das gilt vor allem für die Zeitung.

Der Text soll sich angenehm lesen: ganze Sätze, Alltagswörter, Fachbegriffe erklären. Keine Projektkürzel, keine Commit-Nummern.

### 7. Prüfen

```bash
P=~/.claude/skills/schreibwerkstatt/scripts
python3 $P/stilcheck.py content/blog/rueckblick-dezember-2026/index.md prosa
hugo -D -F -d "$(mktemp -d)"
hugo server -D -F
```

- Jede Zahl im Text stimmt mit `rueckblick.py zahlen` überein.
- Alle Links führen auf vorhandene Beiträge.
- Chart hell und dunkel ansehen (`?szene=sommer-tag`, `?szene=winter-nacht`), dazu in Telefonbreite.

### 8. Vorlegen

Gilt für Rückblicke von Hand. Entwurf (`draft: true`) zeigen und dazu nennen:

- was weggelassen wurde und warum, in einem Satz
- welche Themen noch keinen Beitrag haben und einen wert wären

Veröffentlicht wird erst nach Zusage, Ablauf wie in `blog-writer`, Schritt 6. Hugo lässt Beiträge mit Datum in der Zukunft weg. Ein Rückblick mit dem Datum vom Monatsletzten erscheint also erst mit einem Bau an oder nach diesem Tag. Lief der Monat beim Schreiben noch, vorher Schritt 1 und das Chart wiederholen und die Zahlen im Text nachziehen.

## Das Chart

Der Shortcode `burndown` liest `burndown.json` aus dem Ordner des Beitrags. Oben steht der offene Bestand, unten Zugang und Abgang je Tag, bei mehreren Monaten je Woche. Farben für hell und dunkel stehen in `themes/haus/assets/css/main.css` unter „Burndown chart“. Im Beitrag nie eigene Farben setzen.

Bis Juni 2026 wurden fertige Aufgaben gelöscht statt abgehakt. Für diese Zeit zeigt das Chart „erledigt oder gestrichen“ als eine Farbe, und die Liste stammt aus dem Protokoll.

## Automatischer Lauf

`scripts/automatik.py` erledigt alle Schritte ohne Rückfrage. Der Nutzer hat am 27.12.2026 entschieden, dass diese Beiträge ohne Vorlage erscheinen. Für alle anderen Beiträge gilt weiter die Freigabe vor dem Push.

1. Aufgaben abgleichen, Zahlen und Diagramm berechnen.
2. Material sammeln: nur Projekte aus `ALLOWED`, ohne Treffer der privaten Sperrliste.
3. Themen festlegen. Jeder Beitrag des Monats ist ein Thema, auch wenn die Sperrliste anschlägt, denn er ist schon öffentlich. Die Sperrliste gilt für Aufgaben und Protokoll. Beiträge einer Serie zählen zusammen. Dazu kommen Vorhaben ohne Beitrag ab fünf Einträgen im Arbeitsprotokoll. Die Abschnitte heißen wie die Zimmer des Hauses.
4. Das Modell schreibt je Thema einen Punkt (`references/auftrag-schreiben.md`), ohne Werkzeuge. Bei der Zeitung wählt es bis zu vier Punkte selbst.
5. Feste Muster beanstanden Uhrzeiten, Adressen, Pfade, Kennungen, Aufgabenzahlen und unbekannte Links.
6. Ein zweiter Lauf des Modells prüft jeden Punkt gegen das Material (`references/auftrag-kontrolle.md`).
7. Beanstandete Themen schreibt das Modell einmal neu. Klappt es wieder nicht, steht dort die Beschreibung des Beitrags. Ohne Beitrag fällt das Thema weg, und die Meldung nennt es.
8. Das Skript setzt den Beitrag zusammen, baut die Seite zur Probe, überträgt genau diesen Ordner und wartet, bis er online ist.

Bleiben weniger als sechs Punkte übrig oder scheitert ein Schritt, erscheint nichts. Dann kommt eine Störungsmeldung und eine Aufgabe in Taskwarrior. Der Lauf arbeitet auf dem Heimserver in einer eigenen Kopie des Repositorys. Das Startskript setzt sie vor jedem Lauf auf den Stand von `main` zurück, Reste eines gescheiterten Laufs sind damit weg.

```bash
python3 .claude/skills/monatsrueckblick/scripts/automatik.py material 2026-12   # nur das Material ansehen
python3 .claude/skills/monatsrueckblick/scripts/automatik.py probe 2026-12      # alles außer Veröffentlichen
```

- **Hinweis am Beitragsende:** `ai_notice: "auto"` im Frontmatter sagt, dass niemand den Text vorher geprüft hat. Nach einer Durchsicht durch den Nutzer die Zeile löschen, dann erscheint der übliche Hinweis.
- **Protokoll je Lauf:** Material, Aufträge, Antworten und Beanstandetes unter `~/.local/state/monatsrueckblick/` auf dem Rechner, der den Lauf ausgeführt hat.
- **Neues Vorhaben:** Die Zuordnung der Protokolltitel zu Thema und Zimmer steht in der privaten Sperrliste, Abschnitt „Themen“. Fehlt dort etwas mit vielen Einträgen, nennt es die Meldung.
- **Neues Projekt:** Die Meldung nennt Projekte, die nicht freigegeben sind. Sollen sie vorkommen, gehören sie in `ALLOWED`, private in `PRIVATE` in `rueckblick.py`.
