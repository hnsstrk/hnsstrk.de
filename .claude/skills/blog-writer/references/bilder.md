# Bilder und Cover — hnsstrk.de Blog

## Wo welches Bild erscheint

| Stelle | Was dort steht |
|---|---|
| Kopf des Beitrags | immer das Zimmer der Kategorie, nie das Cover |
| Listen (Blog, Serie, „Passt dazu“) | das Vorschaubild, zugeschnitten auf 640 × 440 Pixel |
| Vorschau beim Teilen eines Links | dasselbe Vorschaubild, unbeschnitten |

Das Vorschaubild sucht sich das Theme in dieser Reihenfolge:

1. `featured_image` aus dem Frontmatter
2. sonst das erste Bild im Text, außer SVG
3. sonst ein Ausschnitt aus dem Zimmer, beim Teilen das Haus in der Winternacht

## Regeln für das Cover

1. **Das Cover steht immer auch im Text.** Der Kopf zeigt nur das Zimmer. Ein Bild, das nur in `featured_image` steht, sieht im Beitrag niemand. Beim Bauen warnt `check.html` davor.
2. **Es steht dort, wo der Text davon spricht.** Nicht automatisch ganz oben, denn direkt darüber ist schon das Zimmerbild.
3. **Es zeigt etwas aus dem Beitrag:** ein Foto des Geräts, einen Screenshot, ein Ergebnis. Kein Symbolbild. Gibt es nichts zu zeigen, bleibt das Feld leer, und das Zimmer übernimmt.
4. **`featured_image` setzen, wenn das erste Bild im Text sich nicht als Vorschau eignet,** etwa ein Bildschirmfoto voller Text. Dann ein besseres Bild aus demselben Beitrag nennen.
5. **Das Motiv sitzt in der Mitte.** Die Listen schneiden den Rand ab.
6. **Kein SVG als Cover,** das Theme kann es nicht zuschneiden.
7. **Bilder erzeugen kostet Geld oder Kontingent.** Nur auf Wunsch des Nutzers, mit den Skills `flux3-image` oder `nanobanana3` und deren Freigaberegeln.

```markdown
---
featured_image: "tartarus-v2.webp"
---

Das Gerät hat 20 Tasten, und fast alle leuchten in einer eigenen Farbe.

![Razer Tartarus V2 von oben im Dunkeln, die Tasten leuchten in verschiedenen Farben](tartarus-v2.webp "Der Tartarus V2 im Dunkeln")
```

## Regeln für alle Bilder

- **Ablage:** im Ordner des Beitrags, Dateiname englisch oder deutsch in ASCII, kebab-case.
- **Format:** WebP, höchstens etwa 1600 Pixel breit. Im Text liefert die Seite die Datei unverändert aus.
- **Alt-Text ist Pflicht.** Er beschreibt, was zu sehen ist.
- **Bildunterschrift** steht als Titel in Anführungszeichen hinter dem Dateinamen. Sie ist kurz und wiederholt den Alt-Text nicht.
- **Zwei Bilder nicht direkt untereinander,** dazwischen gehört ein Satz. Ausnahme: Vorher und Nachher.
- **Ein Klick vergrößert** jedes Bild und Diagramm. Kleine Schrift im Bild ist deshalb erlaubt, der Text muss aber ohne sie verständlich sein.
- **Vor dem Einbau ansehen:** keine fremden Namen oder Gesichter, keine Serveradressen, Kennungen, Schlüssel oder privaten Nachrichten.
- **Nicht benutzte Bilder löschen.** Hugo liefert sie sonst trotzdem aus.

## Bildschirmfotos

Zeigt ein Beitrag ein Programm, eine Seite oder ein Gerät, gehört mindestens ein Bild davon hinein, möglichst weit vorn.

1. **Zeigen, was der Text behauptet:** vorher und nachher, eine Fehlermeldung, ein Ergebnis. Kein Bild nur zur Zierde.
2. **Ausschnitt statt ganzer Bildschirm.** Aufnahme in doppelter Auflösung, als WebP speichern.
3. **Nichts Privates im Bild:** keine Uhrzeiten, Rechner- und Benutzernamen, Adressen, Namen oder Gesichter anderer. Lieber mit erfundenen Beispieldaten aufnehmen als etwas übermalen.
4. **Einrahmen:** Der Satz davor sagt, worauf man achten soll.
