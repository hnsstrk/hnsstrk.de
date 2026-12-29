# Kategorien und Zimmer — hnsstrk.de Blog

Jeder Beitrag gehört in genau ein Zimmer. Diese Datei sagt, in welches. Abgesprochen mit dem Nutzer am 27. Dezember 2026.

## So sortierst du ein

1. **Thema bestimmen:** Worum geht es im Beitrag? Nicht: Womit wurde es gebaut?
2. **Zimmer wählen** nach der Tabelle, bei Zweifeln nach den Grenzfällen.
3. **Selbst entscheiden** und dem Nutzer Zimmer und Grund in einem Satz nennen.
4. **Nur fragen**, wenn zwei Zimmer nach den Grenzfällen gleich gut passen.

## Die Zimmer

| Kategorie | Zimmer | Leitfrage | Hier hinein |
|---|---|---|---|
| `Nachrichten` | Druckerei | Was kommt von außen und wird aufbereitet? | die Zeitung samt Layout und Betrieb, RSS, Videos auswerten, Quellen prüfen |
| `Schreiben und Aufgaben` | Schreibstube | Was schreibe oder erledige ich? | eigene Texte, Blog, eigene Webseiten und ihre Gestaltung, Diktat, Aufgaben |
| `Notizen und Wissen` | Dachboden | Was hebe ich auf? | alle Notizen, Obsidian, LLM-Wiki, Karpathy-Wiki, Mind Garden, Zettelkasten |
| `Rollenspiel und Bilder` | Kartenwerkstatt | Was brauche ich am Spieltisch, was ist zum Ansehen? | Rollenspiel, Foundry, virtuelle Spieltische, Battlemaps, Titelbilder und andere Bilder mit KI |
| `Lernen und Spielen` | Kinderzimmer | Womit lernen oder spielen die Kinder? | Lernseiten und Lern-Apps für die Kinder, Spiele außer Rollenspiel |
| `KI und Technik` | Schaltraum | Wie richte ich KI oder ein Gerät ein? | KI-Modelle, Agenten, Bots, Skills, Hooks, Stream Deck, Tastenfelder, Scanner, Licht, Fernseher, Fehlersuche an Geräten |
| `Server und Netz` | Keller | Was läuft im Hintergrund? | Server, Hosting, Heimnetz, Router, Zugriffsrechte |
| `Dies und das` | Wintergarten | Passt sonst nichts? | Allgemeines, Hintergrundbilder, eigene Lernthemen, Sammelbeiträge über mehrere Projekte |

Zwei Räume haben keine Kategorie:

- **Eingangshalle:** zeigt von selbst die neuesten Beiträge.
- **Freie Zimmer:** stehen leer.

## Grenzfälle

| Frage | Entscheidung |
|---|---|
| Mit KI gebaut oder über KI? | Schaltraum nur, wenn KI oder das Gerät selbst das Thema ist. Eine Lernseite mit Bot bleibt im Kinderzimmer. |
| Eigene App, von einem Agenten-Team gebaut? | Geht es um die App, zählt ihr Zweck. Geht es um das Team, ist es der Schaltraum. |
| Notiz oder Aufgabe? | Notizen auf den Dachboden, Aufgaben in die Schreibstube. |
| Eigener Text oder Nachricht? | Selbst geschrieben: Schreibstube. Aus fremden Quellen erzeugt: Druckerei. |
| Webseite oder Server? | Was Leser sehen: Schreibstube. Was dafür im Hintergrund läuft: Keller. Die Zeitung ist ausgenommen, sie bleibt ganz in der Druckerei. |
| Spiel oder Rollenspiel? | Rollenspiel und Foundry in die Kartenwerkstatt, andere Spiele ins Kinderzimmer. |
| Lernen für wen? | Für die Kinder: Kinderzimmer. Eigenes Lernthema: Wintergarten. |
| Sprachmodell oder Bildmodell? | Sprachmodelle in den Schaltraum, Bilder mit KI in die Kartenwerkstatt. Hintergrundbilder für den Schreibtisch gehören in den Wintergarten. |
| Gerät oder Netz? | Router und Netzwerk in den Keller, alles andere am Schreibtisch und in der Wohnung in den Schaltraum. |
| Reihe? | Eine Reihe darf über mehrere Zimmer gehen. Jeder Beitrag wird für sich einsortiert. |

Der Wintergarten kommt erst dran, wenn wirklich kein anderes Zimmer passt.

## Beispiele

| Beitrag | Zimmer | Grund |
|---|---|---|
| „Zeitungssatz im Browser“ | Druckerei | gehört zur Zeitung |
| „Meine Webseite ist jetzt ein Haus“ | Schreibstube | Gestaltung der eigenen Webseite |
| „Hugo auf dem eigenen Server“ | Keller | Hosting |
| „Erst notieren, später sortieren lassen“ | Dachboden | Denkzettel ist eine Notiz-App |
| „19.538 Zeilen Berichte für 1.986 Zeilen Code“ | Schaltraum | Thema ist das Agenten-Team, nicht Denkzettel |
| „Claude Code lernt Umlaute“ | Schaltraum | Thema ist ein Hook für Claude Code |
| „Vom Prototyp zur Pipeline“ | Druckerei | wertet Videos aus, der Skill ist nur das Mittel |
| „Eine KI schreibt das Questlog“ | Kartenwerkstatt | Questlog für das Rollenspiel |
| „Bandbreite“ | Wintergarten | eigenes Lernthema |
| „wallpapers“ | Wintergarten | Hintergrundbilder, kein Rollenspiel |

## Abgelegte Projekte

`status: "abgelegt"` ist nur ein Vermerk. Der Beitrag bleibt in seinem Zimmer und ist im Blog über den Filter „Abgelegt“ zu finden.

## Wenn sich etwas ändert

Kategorien ändert nur der Nutzer. Dann gehören zusammen angepasst:

1. diese Datei
2. `themes/haus/data/rooms.toml`: Kategorie, Zimmertext, Farbe, Haus
3. `categories` in allen betroffenen Beiträgen

Beim Bauen warnt Hugo bei fehlender, unbekannter oder doppelter Kategorie.
