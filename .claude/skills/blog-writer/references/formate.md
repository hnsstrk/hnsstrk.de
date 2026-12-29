# Format-Templates — hnsstrk.de Blog

Diese Datei beschreibt die Blog-Formate mit Aufbau, Anwendungshinweisen und Einstiegen.

**Länge:** so lang, wie die Sache trägt. Die Beiträge seit November 2026 liegen meist zwischen 600 und 2.500 Wörtern ohne Code. Es gibt keine Mindestlänge, und kein Abschnitt wird nur für die Gliederung gefüllt.

**Kurz ist erlaubt.** Ein Fund mit 150 bis 300 Wörtern ist ein vollwertiger Beitrag.

**Gliederungen sind Vorschläge.** Abschnitte ohne Inhalt entfallen, die Reihenfolge folgt der Geschichte. Gleich bleibt nur der Nachbau-Teil am Ende.

---

## Fund

**Wann passt es?** Ein Problem, eine Lösung, an einem Abend gefunden. Für alles, was sonst liegen bliebe, weil es keinen langen Beitrag trägt.

**Länge:** 150 bis 300 Wörter, ohne Zwischenüberschriften und ohne Nachbau-Teil.

**Struktur:**
1. **Was war los?** — ein bis zwei Sätze, bei Fehlern mit der Meldung als Code-Block
2. **Was hat geholfen?** — der Befehl, die Einstellung oder der Handgriff
3. **Warum?** — in zwei, drei Sätzen, mit Link zur Quelle. Unbekanntes als unbekannt benennen

---

## Longread / Deep Dive

**Wann passt es?** Komplexe Themen, die Kontext, Tiefgang und Code erfordern. Architekturentscheidungen, Systemdesign, umfangreiche Projekte.

**Hilfreich:** Kurzfassung mit `tldr`, wenn der Beitrag sonst erst spät zur Sache kommt

**Struktur:**
1. **Einstieg** — Problem oder Kontext, der Relevanz herstellt (3–5 Sätze, kein "In diesem Artikel")
2. **Kurzfassung** (freiwillig) — `{{< tldr >}}` mit 2–4 Sätzen Kernaussage
3. **Kontext / Hintergrund** — Warum ist das Thema relevant? Was ist der Stand?
4. **Lösungsraum** — Welche Ansätze gibt es? Kurze Einordnung der Alternativen
5. **Tiefgang** — Detaillierte Beschreibung des gewählten Ansatzes mit Code
6. **Praxis** — Konkrete Code-Beispiele, Konfigurationen, Messwerte
7. **Was nicht funktioniert hat** — Sackgassen, Fehler, Grenzen
8. **Schluss** — offen nach Register Prosa: Ausblick, offene Frage oder Einladung (keine Zusammenfassung)

**Typische Einstiege:**
- **Problem-Hook:** "Wer mehr als 50 RSS-Feeds abonniert hat, kennt das Problem…"
- **Kontrast-Hook:** "Static Site Generators gibt es dutzende. Trotzdem…"
- **Zahlen-Hook:** "625 Tests, 8 Pipeline-Stufen, 1,7 Sekunden pro Artikel."

---

## Tutorial / How-To

**Wann passt es?** Schritt-für-Schritt-Anleitungen für konkrete technische Aufgaben.

**Pflicht:** Code-Beispiele mit Sprachangabe, erwartete Ergebnisse nach jedem Schritt

**Struktur:**
1. **Einstieg** — Was wird erreicht? (1–2 Sätze)
2. **Voraussetzungen** — Software, Versionen, Vorkenntnisse (als Liste)
3. **Ziel** — Konkretes Endergebnis (idealerweise mit Screenshot/Output)
4. **Schritte** — Nummeriert, je Schritt: Was tun + warum + erwartetes Ergebnis
5. **Verifizierung** — Wie prüft man, ob alles funktioniert?
6. **Fehlerbehandlung** — Häufige Probleme und Lösungen
7. **Weiterführendes** — Links, Alternativen, nächste Schritte

**Typische Einstiege:**
- **Ziel-Hook:** "Hugo auf einem Contabo-Server mit automatischem Deployment — in 15 Minuten."
- **Problem-Hook:** "Die offizielle Dokumentation beschreibt zwar die Grundkonfiguration, aber…"

**Besondere Regeln:**
- Jeder Code-Block hat eine Sprachangabe
- Nach jedem Schritt: erwartete Ausgabe oder erwarteter Zustand
- `{{< callout type="warning" >}}` für Stolpersteine
- `{{< callout type="tip" >}}` für zeitsparende Alternativen
- Diff-Blöcke (```diff) für Konfigurationsänderungen

---

## Erfahrungsbericht / Lessons Learned

**Wann passt es?** Rückblick auf ein Projekt, einen Prozess oder eine Entscheidung. Fokus auf Erkenntnisse.

**Struktur:**
1. **Einstieg** — Ausgangssituation und Motivation
2. **Ansatz** — Was wurde versucht? Welche Überlegungen standen dahinter?
3. **Komplikationen** — Was lief schief? Unerwartete Hürden
4. **Erkenntnisse** — Nummerierte Liste der wichtigsten Lessons
5. **Einordnung** — Was würde man anders machen? Was hat sich bewährt?

**Typische Einstiege:**
- **Kontext-Hook:** "Nach sechs Monaten mit lokalen LLMs lassen sich ein paar Muster erkennen."
- **Problem-Hook:** "Die Migration von WordPress zu Hugo klang einfacher als sie war."

**Besondere Regeln:**
- Fehler und Sackgassen sind gleichwertiger Content — nicht verstecken
- Konkrete Zahlen: Zeitaufwand, Iterationen, Kosten
- Keine Nachher-Rationalisierung: wenn etwas aus dem falschen Grund funktioniert hat, das benennen

---

## Vergleichsartikel

**Wann passt es?** Zwei oder mehr Tools, Ansätze oder Technologien gegenüberstellen.

**Struktur:**
1. **Einstieg** — Warum der Vergleich? Welches Problem wird gelöst?
2. **Kriterien** — Klare, vorab definierte Vergleichsdimensionen (als Tabelle)
3. **Tool/Ansatz A** — Stärken + Schwächen + Code-Beispiel
4. **Tool/Ansatz B** — Stärken + Schwächen + Code-Beispiel (gleiche Länge wie A!)
5. **(Optional) Tool/Ansatz C**
6. **Vergleichstabelle** — Übersicht aller Kriterien
7. **"Wann welches?"** — Empfehlung nach Anwendungsfall, nicht pauschal

**Typische Einstiege:**
- **Auswahl-Hook:** "Wer einen Static Site Generator sucht, stößt schnell auf Hugo und Jekyll."
- **Kontrast-Hook:** "Electron und Tauri lösen das gleiche Problem — aber grundverschieden."

**Besondere Regeln:**
- Jedes Tool bekommt GLEICH viel Platz — keine Bevorzugung
- Stärken UND Schwächen für jedes Tool
- Keine Pauschaussagen ("X ist besser") — immer mit Kontext ("Für Y ist X besser geeignet, weil…")
- Mermaid-Diagramme für Architekturvergleiche

---

## Problemlösungsartikel

**Wann passt es?** Ein konkretes technisches Problem mit Lösung dokumentieren. SEO-relevant für Fehlermeldungen.

**Struktur:**
1. **Problem** — Fehlermeldung (als Code-Block), Kontext, wann es auftritt
2. **Ursache** — Warum passiert das? Technische Erklärung
3. **Lösung** — Schritt-für-Schritt mit Code
4. **Verifizierung** — Wie prüft man, dass es gelöst ist?
5. **Alternativen** — Andere Lösungswege, falls vorhanden
6. **Hintergrund** — (Optional) Tiefere technische Einordnung

**Typische Einstiege:**
- **Fehlermeldung-Hook:** Die Fehlermeldung direkt als Code-Block, dann Kontext
- **Situation-Hook:** "Nach dem Update auf macOS Tahoe verweigert die App den LAN-Zugriff."

**Besondere Regeln:**
- Fehlermeldung IMMER als Code-Block — SEO-relevant, copy-paste-fähig
- Versionen und OS angeben: "macOS 15.1, Ollama 0.6.2"
- `{{< callout type="warning" >}}` für Nebeneffekte der Lösung
- Diff-Blöcke für Konfigurationsänderungen

---

## Build Log

**Wann passt es?** Dokumentation eines laufenden oder abgeschlossenen Bauprojekts (Software, Hardware, Infrastruktur).

**Struktur:**
1. **Motivation** — Warum wurde das gebaut? Welches Problem wird gelöst?
2. **Architektur** — Überblick, bei Bedarf mit Mermaid-Diagramm
3. **Technologie-Entscheidungen** — Was wurde gewählt und warum (kurz, tabellarisch)
4. **Implementierung** — Chronologisch oder nach Komponente, mit Code
5. **Was schiefging** — Sackgassen, Bugs, unerwartete Probleme
6. **Aktueller Stand** — Was funktioniert, was fehlt noch
7. **Nächste Schritte** — (Optional) Geplante Erweiterungen

**Typische Einstiege:**
- **Motivation-Hook:** "Das klassische RSS-Problem ist bekannt: zu viele Quellen, zu wenig Zeit."
- **Architektur-Hook:** "Rust-Backend, Svelte-Frontend, SQLite mit Vektorsuch — die Entscheidung fiel nicht sofort."

**Besondere Regeln:**
- Mermaid-Diagramm, wenn sich der Aufbau im Text schwer verfolgen lässt
- Technologie-Entscheidungen als Tabelle: Komponente | Technologie | Begründung
- "Was schiefging" ist eine PFLICHT-Sektion — kein Build Log ohne Probleme

---

## Steckbrief

**Wann passt es?** Ein Projekt bekommt eine eigene, dauerhaft gepflegte Übersicht. Die Geschichten dazu sind eigene Beiträge derselben `series`.

**Frontmatter zusätzlich:** `profile: true`, `technologies`, `github` (falls öffentlich), `series`, bei beendeten Projekten `status: "abgelegt"`

**Struktur:**
1. **Ein Satz** — was es ist
2. **Zeile in Fett** — Plattform, Version, Stand
3. **Bild** — wie es aussieht
4. **Worum es geht**, **Was es kann**, **Technik**

---

## Nachbau-Teil: „Mit einer KI nachbauen“

Gehört ans Ende jedes Beitrags, dessen Ergebnis Leser selbst bauen könnten. Er entfällt bei Steckbriefen, Neuigkeiten und reinen Rückblicken. Der Aufbau ist überall gleich:

1. `## Mit einer KI nachbauen` — ein bis zwei Sätze, wie groß das Vorhaben ist
2. `### Was man braucht` — Liste
3. `### Der Auftrag` — ein Satz, dass er aus dem fertigen Ergebnis abgeleitet und nicht am Stück erprobt ist, dann ein Codeblock vom Typ `prompt`
4. `### Die Reihenfolge` — nummerierte Liste
5. `### Fehler, die man sich sparen kann` — Tabelle: Was schiefging, Woran es lag, Was im Auftrag dagegen steht
6. `### Die Prüfliste` — Liste mit prüfbaren Aussagen
7. `### Was es nicht kann` — ehrliche Grenzen

**Regeln für den Auftrag:**
- neutral formuliert, ohne eigene Namen, Pfade und Adressen; Platzhalter in eckigen Klammern
- jeder Punkt in einer Zeile, ohne feste Umbrüche
- verlangt Rückfragen vor Installationen und eine Prüfung nach jedem Teil
- wird aus dem Vorhandenen abgeleitet und nicht probeweise ausgeführt

---

## Hooks und Einstiege — allgemein

Jeder Artikel beginnt mit einem Einstieg, der zur Sache kommt. Nie mit „In diesem Artikel…“ beginnen und nicht die `description` wiederholen, sie steht direkt darüber.

| Hook-Typ | Beschreibung | Beispiel |
|----------|-------------|---------|
| **Problem-Hook** | Beschreibt ein bekanntes Problem | "Wer mehr als 50 Feeds abonniert hat…" |
| **Kontext-Hook** | Setzt historischen/technischen Rahmen | "Static Site Generators gibt es seit 2008…" |
| **Kontrast-Hook** | Stellt Gegensatz oder Überraschung her | "Electron und Tauri lösen das gleiche Problem — aber…" |
| **Zahlen-Hook** | Startet mit konkreten Daten | "625 Tests, 8 Pipeline-Stufen, 1,7 Sekunden." |
| **Situation-Hook** | Beschreibt eine konkrete Situation | "Nach dem Update auf macOS Tahoe…" |

---

## Schluss-Varianten (offener Schluss nach Register Prosa)

Der Schluss ist offen, bringt aber einen eigenen Gedanken — keine Zusammenfassung, kein förmliches Fazit, kein Abbruch bei einer Einzelheit. Leser, die bis hierhin gelesen haben, brauchen keine Wiederholung.

| Schluss-Typ | Beschreibung | Passt zu |
|-----------|-------------|----------|
| **Vorwärtsblickend** | Was kommt als Nächstes? Offene Fragen | Build Log, Longread |
| **Abwägend** | Stärken und Schwächen einordnen | Vergleich, Erfahrungsbericht |
| **Einladend** | Leser zu eigenem Experimentieren ermutigen | Tutorial, How-To |
| **Einordnend** | Ergebnisse in größeren Kontext stellen | Longread, Erfahrungsbericht |

**Verbotene Schluss-Einstiege:**
- "Zusammenfassend lässt sich sagen…"
- "In diesem Artikel haben wir gesehen…"
- "Abschließend möchte ich festhalten…"

**Erlaubte Schluss-Einstiege:**
- "Die Frage, ob X sinnvoll ist, hängt davon ab…"
- "Offen bleibt, wie sich X bei Y verhält."
- "Wer X in Betracht zieht, sollte Z bedenken."
- "Der aktuelle Stand zeigt, dass…"
