# Darstellung im Theme „Haus“

Was ein Beitrag auf hnsstrk.de von selbst bekommt und was der Text dafür liefern muss. Bilder und Cover stehen in `bilder.md`.

## Was die Seite aus einem Beitrag macht

| Angabe | Wirkung |
|---|---|
| Kategorie | Zimmer im Kopf, Farbe und Laden des Hauses in der Blogstraße |
| Textlänge | Höhe des Hauses, von einem bis fünf Geschossen |
| `date` | Platz in der Straße, im Archiv und im RSS-Feed |
| `title`, `description` | Kopf des Beitrags, Listen, Suche, RSS |
| `kurz` | Zusatz zum Titel in schmalen Listen, im Feed und beim Teilen |
| `series` | „Teil 2 von 5“ im Kopf, „Mehr aus der Reihe“ am Ende, eigene Seite unter `/series/` |
| `tags` | „Passt dazu“ |

Die `description` steht im Kopf direkt über dem Text. Der erste Absatz darf sie deshalb nicht wiederholen.

## Überschriften

- `h1` setzt das Theme aus `title`, im Text nie verwenden.
- `##` für Abschnitte, `###` für Unterabschnitte, `####` nur im Notfall.
- Das Inhaltsverzeichnis entsteht von selbst, sobald es Überschriften gibt. Das Feld `toc` hat keine Wirkung.
- Überschriften kurz halten, sie stehen auch in der schmalen Spalte neben dem Text.

## Bausteine

| Baustein | Schreibweise | Einsatz |
|---|---|---|
| Hinweis | `{{< callout type="info" title="Stand Dezember 2026" >}}…{{< /callout >}}` | höchstens zwei bis drei je Beitrag; Typen `info`, `warning`, `tip`, `note` |
| Kurzfassung | `{{< tldr >}}…{{< /tldr >}}` | freiwillig, für lange Beiträge; Überschrift „Kurz gesagt“ kommt vom Theme |
| Auftrag an eine KI | Codeblock `prompt`, andere Überschrift mit `{title="Regelblock"}` | nur für Aufträge zum Kopieren, nur er bekommt einen Kopierknopf |
| Quelltext aus einer Datei | `{{< source "datei.ts" "angezeigter/pfad.ts" >}}` | lange Dateien aus dem Ordner des Beitrags, mit Kopierknopf und eigenem Rollbereich; `.ts` zählt nicht zur Lesezeit |
| Code | Codeblock mit Sprachangabe | immer mit Sprache, `diff` für Vorher und Nachher |
| Tabelle | Markdown | scrollt auf dem Telefon seitlich; ab vier Spalten lieber aufteilen |
| Balken | `{{< bars "daten.json" >}}Bildunterschrift{{< /bars >}}` | eigene Messwerte, Daten als JSON im Ordner des Beitrags, Muster: `newspaper-monthly-usage` |
| Ablauf in Claude Code | `{{< session caption="…" >}}` mit einer Zeile je Schritt, Muster: `claude-code-umlauts-fix` | nur Ausschnitte aus echten Läufen, Kürzungen nennen |
| Burndown-Chart | `{{< burndown >}}Bildunterschrift{{< /burndown >}}` | nur für Monatsrückblicke, Daten in `burndown.json`, siehe Skill `monatsrueckblick` |
| Diagramm | Codeblock `mermaid` | wo ein Ablauf im Text schwer zu verfolgen ist |

## Mermaid

- Die Farben kommen vom Theme. Keine eigenen Farben und keine `style`-Zeilen setzen, sonst passt das Diagramm nur hell oder nur dunkel.
- `securityLevel` ist `strict`: kein HTML (`<br/>`), keine Entities (`&lt;`), keine spitzen Klammern in Beschriftungen.
- Kurze Beschriftungen, Erklärungen gehören in den Text. Lieber von oben nach unten als breit, damit es auf dem Telefon lesbar bleibt.
- Beispiele für jeden Typ: `content/blog/mermaid-test/index.md`.

## Hell und dunkel

Die Seite wechselt mit dem Sonnenstand in Bad Münstereifel. Im Text deshalb nie „oben im hellen Bereich“ oder Ähnliches schreiben und keine Farben oder HTML in Markdown setzen.

## Prüfen

```bash
hugo server -D
```

- Beim Bauen erscheinen keine Warnungen.
- Der Beitrag steht in Liste und Straße, das Vorschaubild ist brauchbar zugeschnitten.
- Einmal hell und einmal dunkel ansehen, einmal in Telefonbreite. Umschalten: `?szene=sommer-tag`, `?szene=winter-nacht`.
