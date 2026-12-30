# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Projektübersicht

**Projektname:** hnsstrk.de
**Beschreibung:** Persönliche Profilseite als begehbares Haus in einer Berliner Straße — acht Zimmer stehen für die Kategorien des Blogs.
**Ziel:** Persönliche Online-Präsenz als Privatperson (KEIN berufliches Portfolio, KEIN Freelancer-Angebot)
**Content:** Deutsch
**Lizenz:** MIT (Code) + CC BY 4.0 (Content)

> Dieses Projekt ist eine rein private Hobby-Seite. Keine Werbung, kein kommerzieller Zweck, kein beruflicher Bezug.


## Befehle

```bash
hugo server -D          # Entwicklungsserver mit Entwürfen
hugo server             # Entwicklungsserver ohne Entwürfe
hugo --minify           # Produktions-Build
```


## Content erstellen

Beiträge entstehen mit dem Skill `blog-writer`, dort stehen Aufbau, Stil, Bilder und der Weg zur Veröffentlichung. Neue Inhalte immer über die Hugo CLI anlegen — **ohne `/index.md`** am Ende, damit der Directory-Archetype korrekt aufgelöst wird:

```bash
hugo new content blog/mein-beitrag       # Blog-Post (Page Bundle)
```

Der Archetype liegt in `archetypes/blog/index.md`. Projekte haben keinen eigenen Bereich mehr: Ihr Steckbrief ist ein Blog-Beitrag mit `profile: true`.

| Feld | Pflicht | Zweck |
|------|:-------:|-------|
| `title`, `date`, `draft`, `description`, `tags` | ja | Grunddaten, `date` immer mit Uhrzeit (`date -Iseconds`) |
| `categories` | ja | genau ein Zimmer des Hauses, siehe „Beiträge einsortieren“ |
| `kurz` | nein | höchstens fünf Wörter, nur wenn der Titel ein bloßer Projektname ist |
| `series` | nein | Name der Serie, verbindet Beiträge. Vorhandene stehen in `content/series/`, eine neue braucht dort einen Ordner mit `_index.md` |
| `status` | nein | `"abgelegt"` für beendete Projekte, der Beitrag bleibt in seinem Zimmer |
| `profile`, `technologies`, `github` | nein | nur für Steckbriefe |
| `featured_image` | nein | Vorschaubild für die Listen, muss zusätzlich im Text stehen: Der Kopf zeigt immer das Zimmer |

**Slug-Konvention:** kebab-case (z.B. `mein-erster-beitrag`)

**Wichtig:** `hugo new content blog/post/index.md` (mit `/index.md`) fällt auf `archetypes/default.md` zurück und erzeugt unvollständiges Frontmatter.

### Beiträge einsortieren

Jeden neuen Beitrag selbst einsortieren, nach `.claude/skills/blog-writer/references/kategorien.md`. Es zählt das Thema, nicht das Werkzeug. Zimmer und Grund dem Nutzer in einem Satz nennen. Fragen nur, wenn zwei Zimmer gleich gut passen. Das gilt auch, wenn ein Beitrag ohne den Skill `blog-writer` entsteht.


## Technologie

| Komponente | Technologie |
|---|---|
| Static Site Generator | Hugo (extended) |
| Konfiguration | `hugo.toml` |
| Theme | „Haus“ unter `themes/haus/`, Teil dieses Repositorys |
| CSS und JavaScript | Vanilla, ohne Framework |
| Hosting | Contabo Ubuntu Server + Nginx |
| CI/CD | GitHub Actions → SSH-Trigger → Server-seitiger Hugo-Build |
| SSL | Let's Encrypt / Certbot |
| Mermaid | Lokal gebündelt (`mermaid.min.js`), bedingt geladen |
| Schriften | Source Sans 3 und Source Serif 4, für Code Monaspace Neon, alle in `themes/haus/static/fonts/` |
| Bilder und Filme | mit KI erzeugt, Skripte in `themes/haus/tools/` |


## Architektur

Das frühere Theme Splitflap hat ein eigenes Repository (`hnsstrk/splitflap`) und gehört nicht mehr zu dieser Seite.

### Hell, dunkel und Jahreszeit

`daylight.js` läuft vor dem ersten Zeichnen im `<head>` und setzt zwei Attribute auf `<html>`:

- `data-theme` – `light` oder `dark`, nach dem Sonnenstand in Bad Münstereifel
- `data-season` – `fruehling`, `sommer`, `herbst` oder `winter`

Die Lampe im Kopf überstimmt das Tageslicht bis zum Schließen des Tabs (`sessionStorage`, Schlüssel `haus-theme`) und feuert `themechange`. Wer daran etwas ändert, passt Abschnitt 6 in `content/privacy.md` mit an. Zum Testen: `?szene=herbst-nacht`.

Startseite, Blogstraße und Kaufhaus folgen zusätzlich dem Wetter in Bad Münstereifel (`deploy/wetter.py`, `weather.js`), Einzelheiten in der README. Zum Testen: `&wetter=regen`.

Alle Farben stehen als Custom Properties am Anfang von `main.css`, je ein Block für hell und dunkel.

### Aufbau des Themes

| Datei in `themes/haus/` | Aufgabe |
|---|---|
| `data/rooms.toml` | Zimmer: Texte, Kategorie, Lage im Hausbild, Haus in der Blogstraße |
| `data/shops.toml` | Räume des Kaufhauses unter `/links/` |
| `layouts/partials/check.html` | Warnungen beim Bauen, wenn einem Beitrag etwas fehlt |
| `assets/js/main.js` | alle Seiten: Lampe, Filme, Bildlupe, Kopierknopf, Mermaid |
| `assets/js/weather.js` | Wetter für Startseite, `/blog/` und `/links/` |
| `assets/js/house.js` | Startseite: Kamerafahrt, Einrasten |
| `assets/js/town.js` | Blogstraße: Filter und Suche |
| `assets/street/` | Bauteile der Häuser, Läden, Bäume, Tram |
| `assets/house/` | je Zimmer und Straße Standbild, Film und Maske |
| `tools/` | Skripte, die Bilder und Filme erzeugen und zusammensetzen |

Zimmer sind Ausschnitte desselben Hausbilds, die Straßenfilme übernehmen die Bewegung der Zimmer. Die Reihenfolge der Skripte nach einem neuen Bild oder Film steht in der README.

### Mermaid-Integration

Mermaid wird **nur geladen, wenn die Seite `mermaid`-Codeblöcke enthält** (Store-Flag `hasMermaid` im Render-Hook). Die Farben kommen in `main.js` aus den Custom Properties, bei `themechange` wird neu gezeichnet. `securityLevel` bleibt `strict`.

### Deploy-Workflow

Push auf `main` → GitHub Action baut SSH-Verbindung auf → triggert `build-hnsstrk` auf dem Contabo-Server. Der Hugo-Build findet **auf dem Server** statt, nicht in GitHub Actions. Das Skript ist `deploy/build.sh`: Es baut in einen Zwischenordner und überträgt erst nach einem fehlerfreien Build per `rsync`. Gleichzeitige Läufe warten aufeinander. Der Server startet es direkt aus seiner Kopie des Repositorys. Eine Änderung am Skript wirkt erst beim Push danach, weil der laufende Build noch die alte Fassung benutzt. `/usr/local/bin/build-hnsstrk` ist nur eine Kopie für den Aufruf von Hand.

### Monatsrückblicke

Beiträge `rueckblick-<monat>-<jahr>` entstehen mit dem Skill `monatsrueckblick`. Sein Skript schreibt `burndown.json` aus Taskwarrior in den Ordner des Beitrags, der Shortcode `burndown` zeichnet daraus das Diagramm in den Farben des Themes. Private Projekte sind im Skript ausgeschlossen.

Am 1. jedes Monats erledigt das `automatik.py` aus demselben Skill auf dem Heimserver und veröffentlicht ohne Vorlage. Das ist die einzige Ausnahme von der Regel, dass ein Beitrag vor dem Push vorgelegt wird. Solche Beiträge tragen `ai_notice: "auto"`.

### Aufträge an eine KI

Beiträge mit Nachbau-Teil („Mit einer KI nachbauen“) haben immer denselben Aufbau: Was man braucht, Der Auftrag, Die Reihenfolge, Fehler, Prüfliste, Was es nicht kann. Der Auftrag steht in einem Codeblock vom Typ `prompt`, einen Kopierknopf bekommen nur der und Dateien, die der Shortcode `source` einbindet. Jeder Punkt steht in einer Zeile, ohne feste Umbrüche. Die Aufträge sind neutral formuliert und enthalten den Satz, dass sie abgeleitet und nicht am Stück erprobt sind.


## Konventionen

- **Dokumentation:** Deutsch (Kommentare, Commit-Messages)
- **Code:** Englisch (Variablen, Funktionen, HTML-Attribute, CSS-Klassen)
- **Commits:** Konventionelle Commits (`feat:`, `fix:`, `docs:`, `style:`, `chore:`)
- **Branches:** `main` als Produktionsbranch
- **Content:** Blog-Inhalte liegen im Repository (`content/blog/`) und werden mit
  ihm versioniert. Es gibt **keine** Ignore-Regel dafür — eine frühere Fassung dieser Zeile
  behauptete das Gegenteil und hätte einen neuen Beitrag stillschweigend unveröffentlicht
  gelassen (korrigiert am 11.08.2026)
- **Veröffentlichen ist der Push:** Ein Push auf `main` triggert den Deploy und stellt den
  Text ins Netz. Ein fertiger Beitrag wird deshalb nicht ungefragt gepusht, sondern dem
  Autor vorgelegt. Einzige Ausnahme ist der automatische Monatsrückblick


## Projektdokumentation

Alle Konzepte, Entscheidungen, technische Dokumentation und ADRs werden im Obsidian Vault geführt.

**Vault-Pfad (plattformabhängig):**

| System | Vault-Basispfad |
|--------|----------------|
| Europa (macOS) | `/Users/hnsstrk/Meine Ablage/Vault Obsidian/` |
| Linux (Ganymed) | `/home/hnsstrk/Insync/hans.juergen.stark@gmail.com/Google Drive/Vault Obsidian/` |

**Projektordner im Vault:** `Projekte/hnsstrk.de/`


## Agenten-Teams

Agenten nur für wirklich unabhängige Teilaufgaben einsetzen. Was in einer Handvoll Werkzeugaufrufen erledigt ist, direkt erledigen.

### Modellwahl nach Aufgabentyp

| Modell | Einsatz |
|--------|---------|
| **opus** | Architekturentscheidungen, komplexe Logik, Code-Review, Debugging, Recherche mit Bewertung |
| **sonnet** | Standard-Implementierung, Templates, CSS, Konfiguration, moderate Komplexität |
| **haiku** | Einfache Dateien erstellen, Formatierung, einzelne Edits, Content-Dateien |

### Regeln

- Wirklich unabhängige Teilaufgaben parallel auf Agenten verteilen
- Modell passend zur Komplexität wählen — nicht alles braucht Opus
- Jeder Agent bekommt eine klare, vollständige Aufgabenbeschreibung
- Ergebnisse nach Abschluss aller Agenten prüfen und zusammenführen
