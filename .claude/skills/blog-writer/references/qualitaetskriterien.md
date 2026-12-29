# Qualitätskriterien — hnsstrk.de Blog

Diese Datei definiert die Prüfkriterien für Blog-Entwürfe. Der blog-qualitaetspruefer Agent verwendet diese Checkliste.

---

## Checkliste

### Pflicht (Artikel wird nicht veröffentlicht ohne diese Punkte)

- [ ] **Persönliche Stimme** — Text folgt dem Register Prosa der `schreibwerkstatt` (Ich-Perspektive erwünscht); Prüfung via `stilcheck.py`
- [ ] **Kein erzwungener Gag** — jede Pointe, jedes Wortspiel und jeder Vergleich ergibt sich aus der Sache; Titel und Überschriften sind ohne Erklärung verständlich; keine erfundenen Gefühle des Autors (siehe schreibstil.md, „Locker, aber seriös“)
- [ ] **Leseranrede nach Register** — direkte Anrede ist erlaubt und erwünscht, wo das Register Prosa sie vorsieht (Fragenkette an die Leser, Einladung zum Ausprobieren)
- [ ] **Keine vagen Aussagen** ohne konkrete Belege oder Zahlen
- [ ] **Belege vorhanden** — Code, Messwerte, Bilder oder Ausgaben, wo die Sache sie braucht
- [ ] **Frontmatter vollständig** — title, date, draft, description, tags, categories
- [ ] **`date` mit Uhrzeit** — etwa `2026-12-29T14:07:00+01:00`, sonst stimmt die Reihenfolge innerhalb eines Tages nicht
- [ ] **Kategorie passt** — genau eine, gewählt nach `kategorien.md`: nach dem Thema, nicht nach dem Werkzeug
- [ ] **Cover im Text** — ein Bild aus `featured_image` ist zusätzlich im Text eingebunden, an passender Stelle
- [ ] **Alle Bilder mit Alt-Text**, ohne private Angaben im Bild
- [ ] **Einstieg wiederholt nicht** die `description`, die direkt darüber steht
- [ ] **Keine Uhrzeiten im Text** — Datum, Tageszeit oder Dauer stattdessen
- [ ] **Keine Sicherheitsfehler der eigenen Systeme** — auch keine behobenen
- [ ] **Bau ohne Warnungen** (vom aufrufenden Skill geprüft)
- [ ] **Schluss mit eigenem Gedanken** — Urteil, Rat, Ausblick oder echte Frage; keine Zusammenfassung, kein förmliches Fazit, kein Abbruch bei einer technischen Einzelheit
- [ ] **Nutzen früh genannt** — spätestens im dritten Absatz steht, was herausgekommen ist oder was Leser davon haben
- [ ] **Satzrhythmus** — `lesbarkeit.py <Datei> prosa` meldet kein Stakkato
- [ ] **Korrekte deutsche Umlaute** — ä, ö, ü, ß (niemals ae, oe, ue, ss)
- [ ] **Einstieg ohne "In diesem Artikel"** — Hook verwenden
- [ ] **Alternativen respektvoll erwähnt** — keine Abwertung anderer Tools/Ansätze
- [ ] **Fehler/Grenzen dokumentiert** — mindestens eine Erwähnung von Einschränkungen

### Format-abhängig

- [ ] **Nachbau-Teil** nach `formate.md`, wenn Leser das Ergebnis selbst bauen könnten; Auftrag im Codeblock `prompt`
- [ ] **Steckbrief** mit `profile`, `technologies` und `series`
- [ ] **Kurzfassung** (`tldr`) höchstens, wenn ein langer Beitrag spät zur Sache kommt
- [ ] **Mermaid-Diagramm**, wo ein Ablauf im Text schwer zu verfolgen ist; ohne eigene Farben
- [ ] **Diff-Blöcke** bei Konfigurationsänderungen (```diff)
- [ ] **Vergleichstabelle** bei Vergleichsartikeln
- [ ] **Voraussetzungen-Liste** bei Tutorials
- [ ] **Fehlermeldung als Code-Block** bei Problemlösungsartikeln

### Qualität

- [ ] **Callouts sparsam** — maximal 2–3 pro Artikel
- [ ] **Versionsangaben** bei versionsspezifischen Aussagen + "Stand [Monat Jahr]"
- [ ] **Code-Blöcke mit Sprachangabe** — ```bash, ```toml, ```yaml etc.
- [ ] **Absätze maximal 4–6 Sätze**
- [ ] **Zwischenüberschriften** als Orientierungshilfe
- [ ] **Keine Sperrlisten-Wörter** (siehe schreibstil.md) und keine Verbots-Phrasen des schreibwerkstatt-Profils
- [ ] **Verweise nach außen** — genannte Werkzeuge und Quellen sind verlinkt
- [ ] **Interne Verlinkung** zu verwandten Blog-Posts geprüft, gleiche `series` gesetzt

### Angaben zum Beitrag

- [ ] **Description** max. 160 Zeichen, aussagekräftig
- [ ] **Tags** relevant und nicht inflationär (3–8 Tags)
- [ ] **Titel** nennt die Sache und ist für Fremde allein verständlich, auch ohne `kurz`; kein Clickbait, höchstens etwa 60 Zeichen
- [ ] **Slug** (Dateiname) englisch, lowercase, mit Bindestrichen

---

## Länge

Es gibt keine Mindestlänge. Zu lang ist ein Beitrag, wenn Abschnitte ohne Verlust entfallen können. Zu kurz ist er, wenn ein Schritt fehlt, den Leser zum Verstehen brauchen.

---

## Stilprüfung — Muster suchen

Der Qualitätsprüfer sucht aktiv nach diesen Mustern:

### Vage Aussagen
- "deutlich schneller" → Wie viel schneller? Zahlen!
- "ein paar Einstellungen" → Welche Einstellungen?
- "relativ einfach" → Wie viele Schritte?
- "verschiedene Optionen" → Welche Optionen?
- "einige Probleme" → Welche Probleme?

### Übertriebene Sprache
- Superlative: "das beste", "perfekt", "genial", "revolutionär"
- Marketing: "game-changer", "next-level", "Killer-Feature"
- Enthusiasmus: "Wahnsinn!", "Mega!", "Hammer!"

### Verbotene Schluss-Muster
```
Zusammenfassend lässt sich sagen
In diesem Artikel haben wir
Abschließend möchte ich
Alles in allem
```

---

## Bewertungsskala für den Qualitätsprüfer

Der Prüfer bewertet jeden Artikel auf einer Skala:

| Bewertung | Bedeutung | Aktion |
|-----------|----------|--------|
| **Veröffentlichungsreif** | Alle Pflichtkriterien erfüllt, keine kritischen Mängel | Kann veröffentlicht werden (draft: false) |
| **Überarbeitung nötig** | 1–3 Pflichtkriterien nicht erfüllt oder > 5 Qualitätsmängel | Konkrete Verbesserungen umsetzen, dann erneut prüfen |
| **Grundlegende Überarbeitung** | > 3 Pflichtkriterien nicht erfüllt oder strukturelle Probleme | Zurück zum Entwurf, Struktur und Inhalt überarbeiten |
