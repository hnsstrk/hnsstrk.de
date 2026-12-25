# hnsstrk.de

Persoenliche Profilseite mit animierter Split-Flap Landing Page ([FlipOff](https://github.com/magnum6actual/flipoff)),
gebaut mit [Hugo](https://gohugo.io/) und dem [Ayu-Farbsystem](https://github.com/ayu-theme/ayu-colors).

## Technologie

| Komponente | Technologie |
|---|---|
| Static Site Generator | Hugo (extended) |
| Theme | [Splitflap](https://github.com/hnsstrk/splitflap) als Git-Submodule (`themes/splitflap/`) |
| Landing Page | FlipOff Split-Flap Display |
| CSS | Vanilla CSS, Ayu-Farbsystem (Light, Mirage, Dark) |
| Schriften | [Monaspace](https://monaspace.githubnext.com/) Superfamilie |
| Icons | [Nerd Fonts](https://www.nerdfonts.com/) Glyphen via Monaspace NF-Varianten |
| Diagramme | Mermaid.js (lokal gebuendelt, Ayu-themed) |
| Hosting | Contabo + Nginx |
| CI/CD | GitHub Actions → SSH-Trigger → Server-seitiger Build |

## Entwicklung

```bash
git clone --recursive git@github.com:hnsstrk/hnsstrk.de.git   # Theme ist ein Submodule
git submodule update --init   # falls ohne --recursive geklont

hugo server -D          # Entwicklungsserver mit Entwürfen
hugo --minify            # Produktions-Build
```

### Neues Theme „Haus“ (in Arbeit)

Liegt in `themes/haus/` und berührt die Live-Seite nicht. Ansehen:

```bash
hugo server --config hugo.toml,config-haus.toml
```

Zimmer, Texte und Kategorien stehen in `themes/haus/data/rooms.toml`. Die Zimmerbilder sind Ausschnitte des Hauses, `fit` nennt ihre Lage (links, oben, Vergrößerung). Haus, Zimmer und Straßen entstehen zusammen: `themes/haus/tools/schnitt.py` schneidet die Vorlagen, `bilder.py` macht sie scharf, `haus_bauen.py` setzt alles zusammen.

Jedes Zimmer und jede Straße besteht in `themes/haus/assets/house/` aus drei Dateien: scharfes Standbild (`.webp`), Film (`.mp4`) und Maske (`-maske.webp`), die den Film nur an den bewegten Stellen zeigt. Nach einem neuen Film: `themes/haus/tools/masken.sh <name>`. Die Straßenfilme übernehmen die Bewegung der Zimmer, deshalb danach `schaerfen.sh` und `masken.sh` für alle acht Straßen. Rauch, Schnee, Blüten und Laub zeichnet `house.js`.

Jahreszeit und Tageslicht folgen Berlin (`themes/haus/assets/js/berlin.js`). Andere Fassungen zeigt `?szene=<jahreszeit>-<tag|nacht>`, etwa `?szene=herbst-nacht`. Jahreszeiten: `fruehling`, `sommer`, `herbst`, `winter`.

## Content erstellen

```bash
hugo new content blog/mein-beitrag       # Blog-Post
```

Der Archetype in `archetypes/blog/` liefert das Frontmatter. Projekte haben keinen eigenen Bereich mehr, ihr Steckbrief ist ein Blog-Beitrag mit `profile: true`. Immer **ohne** `/index.md` aufrufen.

### Blog-Frontmatter

| Feld | Pflicht | Beschreibung |
| ---- | :-----: | ------------ |
| `title` | ja | Beitragstitel |
| `description` | ja | Kurzbeschreibung |
| `tags` | ja | Tags in korrekter Schreibweise (z.B. `"KI"`, `"Hugo"`, `"CLI"`) |
| `featured_image` | nein | Dateiname des Vorschaubilds im Page Bundle |
| `toc` | nein | Inhaltsverzeichnis anzeigen (`true`/`false`) |

| `categories` | ja | Ein Zimmer des Hauses, die erste Kategorie zählt: `Agenten`, `Nachrichten`, `Notizen und Aufgaben`, `Karten und Bilder`, `Tasten und Technik`, `Server und Netz`, `Lernen und Spielen` |
| `series` | nein | Projektname, verbindet Beiträge zum selben Projekt |
| `status` | nein | `"abgelegt"` für beendete Projekte |
| `profile` | nein | `true` für den Steckbrief eines Projekts |
| `technologies` | nein | Verwendete Technologien (Steckbrief) |
| `github` | nein | Repository-URL, die Plattform wird automatisch erkannt |

## Lizenz

MIT (Code) + CC BY 4.0 (Content) — siehe [LICENSE](LICENSE) und [Lizenzen](https://hnsstrk.de/licenses/)
