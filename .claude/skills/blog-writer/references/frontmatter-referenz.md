# Frontmatter-Referenz — hnsstrk.de Blog

Diese Datei definiert das Hugo-Frontmatter für Blog-Artikel auf hnsstrk.de.

## Standard-Frontmatter

`hugo new content blog/<slug>` legt es an.

```yaml
---
title: "Titel des Artikels"
kurz: "Höchstens fünf Wörter"
date: 2026-12-29T14:07:00+01:00
draft: true
description: "Ein bis zwei Sätze, höchstens 160 Zeichen"
tags: ["tag1", "tag2", "tag3"]
categories: ["KI und Technik"]
featured_image: "bild.webp"
---
```

`kurz` und `featured_image` entfallen, wenn sie nicht gebraucht werden.

## Feld-Referenz

| Feld | Pflicht | Beschreibung | Regeln |
|------|---------|-------------|--------|
| `title` | Ja | Artikeltitel | Deutsch, in Anführungszeichen. Nennt die Sache und ist allein verständlich, Regeln in `schreibstil.md` |
| `date` | Ja | Datum des Beitrags | **Immer mit Uhrzeit und Zeitzone**, Ausgabe von `date -Iseconds`. Ohne Uhrzeit ordnet Hugo Beiträge desselben Tages nach dem Titel. Der Tag ist der, an dem die beschriebene Arbeit fertig war. Liegt er zurück, gilt `T12:00:00`. Auf der Seite steht nur das Datum. Nie in der Zukunft, sonst baut Hugo den Beitrag nicht |
| `draft` | Ja | Entwurfsstatus | `true`, bis der Nutzer die Veröffentlichung freigibt |
| `description` | Ja | Beschreibung im Kopf des Beitrags, in Listen, Suche und RSS | Höchstens 160 Zeichen, sagt schlicht, worum es geht |
| `tags` | Ja | Taxonomie-Tags | Array, lowercase, Bindestriche für Mehrwort-Tags, 3–8 Stück |
| `categories` | Ja | Zimmer des Hauses | Genau eine, gewählt nach `kategorien.md`. Ohne Kategorie erscheint der Beitrag nicht im Blog |
| `kurz` | Nein | Zusatz, wenn der Titel nur ein Projektname ist | Höchstens fünf Wörter, etwa `Notizzettel für KDE Plasma` zu „Denkzettel“. Kein Ersatz für einen verständlichen Titel |
| `series` | Nein | Name der Reihe | Vorhandene Namen in `content/series/*/_index.md`, exakt gleich schreiben. Eine neue Reihe bekommt dort einen Ordner mit `title` und `description`. Beiträge über Claude Code gehören zu „Claude Code“ |
| `status` | Nein | Stand des Projekts | `"abgelegt"` für beendete Projekte, der Beitrag bleibt in seinem Zimmer |
| `profile`, `technologies`, `github` | Nein | Steckbrief eines Projekts | Nur für Steckbriefe, siehe `formate.md` |
| `featured_image` | Nein | Vorschaubild für Listen und geteilte Links | Datei im Ordner des Beitrags. **Muss zusätzlich im Text stehen**, weil der Kopf nur das Zimmer zeigt. Regeln in `bilder.md` |
| `ai_notice` | Nein | Hinweis am Beitragsende | Vorgabe für alle Beiträge: „Wer schreibt hier eigentlich?“, Text in `partials/ai-notice.html`. `"auto"` setzt nur der automatische Monatsrückblick, er sagt, dass niemand vorher geprüft hat |

Ohne Wirkung im Theme „Haus“ und in neuen Beiträgen nicht nötig: `toc`, `featured_alt` und der Marker `<!--more-->`. In alten Beiträgen dürfen sie stehen bleiben.

## Tag-Konventionen

- Lowercase: `hugo`, `rust`, `ollama`
- Bindestriche für Mehrwort: `static-site-generator`, `split-flap`
- Deutsch für nicht-technische Tags: `projekt`, `erfahrungsbericht`
- Englisch für technische Tags: `rust`, `svelte`, `ci-cd`
- Keine Einzahl/Mehrzahl-Mischung — konsistent Einzahl: `tag`, nicht `tags`
- Maximal 8 Tags pro Artikel

## Dateiname-Konventionen

- Englisch, lowercase, Bindestriche: `rss-reader-ai-pipeline`
- Keine Umlaute im Dateinamen
- Keine Sonderzeichen: nur `a-z`, `0-9`, `-`
- Beschreibend, aber kurz: 3–5 Wörter
- Pfad: `content/blog/<ordnername>/index.md`
- Ordnername: englisch, lowercase, Bindestriche. Ausnahme: Monatsrückblicke heißen deutsch, etwa `rueckblick-november-2026`
- Bilder: siehe `bilder.md`

## Bausteine im Text

Hinweise, Kurzfassung, Aufträge, Tabellen und Diagramme stehen in `design-system.md`. Externe Links öffnen von selbst in einem neuen Tab. Links auf eigene Beiträge ohne Domain schreiben: `[Titel](/blog/<slug>/)`.
