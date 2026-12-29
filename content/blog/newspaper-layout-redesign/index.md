---
title: "Zeitungssatz im Browser"
kurz: "Neues Layout für die Zeitung"
date: 2026-12-26T10:26:41+01:00
draft: false
description: "Der Server soll vor allem Text schicken: wie die Webseiten meiner KI-Zeitung neu gesetzt wurden, mit einer Breite, Systemschrift und ohne JavaScript."
tags: ["hugo", "css", "typografie", "webdesign", "datenschutz", "claude-code", "erfahrungsbericht"]
toc: true
featured_image: ""
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Eine Zeile mit 120 Zeichen liest sich schlecht, eine mit 19 ebenfalls. Eine Zeitung im Browser braucht etwas dazwischen, und das auf jeder Seite. Am 26. Dezember habe ich die Webseiten meiner KI-Zeitung neu setzen lassen, und zwar zweimal.

<!--more-->

Es geht um die [Lage am Morgen](https://news.hnsstrk.de/) und ihr [Wochenblatt](https://wochenblatt.hnsstrk.de/). Wie die Ausgaben entstehen, steht in drei früheren Beiträgen: [Eine Zeitung, die sich selbst schreibt](/blog/self-writing-newspaper/), [Eine Zeitung, die sich selbst prüft](/blog/self-checking-newspaper/) und [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/). Hier geht es um das, was im Browser ankommt, und zwar auf dem Stand vom 26. Dezember. Einen Tag später begann schon der nächste Umbau: [Neuer Aufbau für meine KI-Zeitung](/blog/newspaper-redesign-in-steps/).

## Vor allem Inhalt

Wer eine Zeitung aufschlägt, will lesen. Der Server soll deshalb vor allem Text schicken und möglichst wenig drumherum. Dann ist die Seite auch bei schlechtem Empfang schnell da, und sie verbraucht kaum Datenvolumen.

Fast alles Weitere folgt aus diesem Ziel:

- Die Schrift bringt das Gerät des Lesers mit.
- Diagramme stehen als Zeichnung im HTML und nicht als Bild oder Programm.
- JavaScript, Werbung und Zählpixel gibt es nicht.
- Von fremden Servern wird nichts geladen.

Zum Lesen brauchte der Browser damit zwei Dateien, das HTML der Seite und ein Stylesheet für alle Seiten. Seit dem 27. Dezember steht auch das Stylesheet in der Seite. Dazu kommt das kleine Symbol im Tab. Die Ausgabe vom 26. Dezember hat rund 3.300 Wörter und dazu 69 Erklärungen zum Aufklappen. Übertragen werden dafür 29 KB HTML.

Der Umbau hat vor allem die schweren Seiten kleiner gemacht. Gemessen ist das komprimierte HTML bei gleichen Daten:

| Seite | vor dem Umbau | jetzt |
|---|---|---|
| Märkte | 57 KB | 39 KB |
| Übersicht des Registers | 117 KB | 81 KB |
| Recherche | 28 KB | 25 KB |
| Tagesausgabe | 28 KB | 29 KB |

Die Tagesausgabe war schon vorher fast nur Text. Dort gab es nichts zu holen.

## Der erste Versuch

Die erste Überarbeitung ging am Morgen online. Beide Blätter bekamen dieselben Bausteine, und die kleinen Schriften wurden größer. Mir gefiel das Ergebnis schlechter als vorher. Lange Texte liefen in einer dünnen Spalte, darüber und darunter standen breite Blöcke. Zwischen den Kästen der Abläufe saßen Pfeile, und die Hinweise hatten dunkle Balken am Rand.

Geprüft worden waren nur einzelne Messwerte und nicht die Seite als Ganzes. Daraus wurde eine Regel: Vor dem Veröffentlichen wird jede betroffene Seite bis zum Fuß angesehen, auf großem und kleinem Bildschirm, hell und dunkel.

Für den zweiten Versuch haben drei KI-Agenten die Seiten begutachtet, einer als Designer, einer für die Bedienung und einer für die Ergonomie. Umgesetzt hat das Claude Code, freigegeben habe ich den fertigen Entwurf. Von mir kamen auch die Vorgaben: Es bleibt eine Zeitung, alle Seiten sind gleich breit, die Schrift muss auf Windows vorhanden sein, und JavaScript gibt es nicht.

## Eine Breite

Vorher mischten sich auf einer Seite mehrere Breiten. Auf der Seite über die Recherche waren die Kästen 1.082 Pixel breit, der Text darunter 578 und die nächste Übersicht wieder 1.082. Bei jedem Wechsel begann der Text an einer anderen linken Kante.

Jetzt ist jede Seite 65rem breit, das sind bei üblicher Einstellung 1.040 Pixel. Der Wert kommt vom Text: Zwei Drittel davon sind eine Spalte, in die rund 79 Zeichen passen. Die [Richtlinien für barrierefreie Webinhalte](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation) nennen in ihrer strengsten Stufe 80 als Obergrenze. Das übrige Drittel reicht für eine Randspalte.

| Aufteilung | Spalten in Pixeln | Verwendung |
|---|---|---|
| Haupt und Rand | 680 + 320 | Tagesausgabe, Kurstabelle mit Lesehilfe |
| zwei Spalten | 500 + 500 | Erklärtexte, Wochenblatt, Diagrammpaare |
| drei Spalten | 3 × 320 | Titelseite, Register, Glossar |
| Zeilen | 320 + 680 | Errata und Chronologien: links die Kennung, rechts der Text |

In der Tagesausgabe sieht das so aus: links zwei Drittel für die Meldungen, rechts ein Drittel für Hinweise und Erklärungen.

![Tagesausgabe der Lage am Morgen: links die breite Spalte mit dem Leittext, rechts die Randspalte mit Hinweisen und dem Appendix](tagesausgabe.webp "Haupt- und Randspalte, aufgenommen am 29. Dezember 2026")

Im Stylesheet stehen dafür drei Variablen. Die Aufteilungen rechnen nur mit ihnen, hier gekürzt die der Tagesausgabe:

```css
:root {
  --blatt: 65rem;
  --luecke: 2.5rem;
  --zwei-drittel: calc((200% - var(--luecke)) / 3);
}

.post-body {
  display: grid;
  grid-template-columns: minmax(0, var(--zwei-drittel)) minmax(0, 1fr);
  gap: 0 var(--luecke);
}
```

Das `minmax(0, …)` ist wichtig. Ein bloßes `1fr` darf nicht schmaler werden als sein Inhalt, und dann schiebt eine breite Tabelle die ganze Spalte über den Rand des Telefons.

## Spalten zum Lesen

Mehrspaltiger Text hat im Browser einen Nachteil: Eine Webseite hat keine feste Seitenhöhe. Ist ein Spaltenblock höher als der Bildschirm, rollt man am Ende der ersten Spalte wieder nach oben. In der ersten Fassung gab es einen Block von 3.013 Pixeln, also mehr als drei Bildschirmhöhen.

Deshalb wird jeder Abschnitt für sich in zwei Spalten gesetzt. Die Überschrift läuft über beide, danach beginnt ein neuer Block:

```css
@media (min-width: 52.01em) {
  .textsatz { columns: 2; column-gap: var(--luecke); }
  .textsatz :is(h2, h3, table) { column-span: all; }
}
```

Als Regel gilt: höchstens 650 Pixel je Block. Wird ein Abschnitt länger, braucht er eine Zwischenüberschrift. Auf schmalen Bildschirmen bleibt es bei einer Spalte.

Die Tagesausgabe ist von dem Spaltensatz ausgenommen. Ihre Meldungen stehen weiter in einer Hauptspalte, mit dem Hinweis auf die KI und den Erklärungen zu den Namen am Rand.

## Schrift, die schon da ist

Die Titel standen bisher in Didot. Die gehört zu macOS. Auf Windows fehlt sie, und dort sprang eine andere Schrift ein. Dieselbe Zeitung sah also je nach Gerät anders aus. Jetzt stehen Titel und Text überall in Georgia, die Windows und macOS beide mitbringen. Fehlt sie, nimmt der Browser die nächste Serifenschrift aus der Liste.

Es gab auch einen anderen Weg: eine Titelschrift als Datei mitliefern, dann sähe sie überall gleich aus. Dafür müsste jeder Leser beim ersten Besuch erst Schriftdateien laden, meist eine für jeden Schnitt. Bis sie da sind, zeigt der Browser entweder keinen Text oder eine Ersatzschrift, und beim Wechsel springt der Text um.

Die Zeitung hat noch nie eine Schrift ausgeliefert, und mit Georgia muss sie es auch künftig nicht. Der Text steht sofort da, und kein Byte geht für die Schrift drauf.

Der Lesetext hat 18 Pixel und eine Zeilenhöhe von 1,6, auf dem Telefon sind es 17 Pixel. Den Blocksatz gibt es nicht mehr. Zur Zeitung hätte er gepasst, aber im Browser verteilt er den Rest einer Zeile auf die Wortabstände. In der alten Spalte war fast jede zweite Lücke mehr als anderthalbmal so breit wie normal, die größte gut fünfmal.

Flattersatz allein löst das nicht. Deutsche Wörter sind lang, und ohne Silbentrennung blieben am Zeilenende bis zu 196 Pixel leer. Mit der automatischen Trennung endete dafür fast jede zweite Zeile mit einem Trennstrich. Geholfen hat die erste dieser beiden Zeilen:

```css
body          { hyphenate-limit-chars: 10 4 4; }
.post-content { hyphens: auto; }
```

Getrennt werden damit nur Wörter ab zehn Buchstaben, und vor wie nach dem Trennstrich stehen mindestens vier. Im Versuch mit 16 Absätzen und einer Spalte von 664 Pixeln sank der Anteil getrennter Zeilen von 49 auf 27 Prozent. Ein Browser, der die Eigenschaft nicht kennt, trennt wie bisher.

## Weniger Schwarz

Nach dem Umbau wirkte der Text auf mich zu dunkel. Der Farbwert war aber seit Juli derselbe. Geändert hatte sich die Schrift: Georgia ist in den Titeln kräftiger als Didot, und der Lesetext ist einen Pixel größer. Dadurch steht mehr Farbe auf der Seite.

Der Text hat jetzt den Braunton, den die Trennlinien schon hatten:

```diff
- --fg: #211c14;
+ --fg: #3b3226;
```

Der Kontrast zum Papierton sinkt damit von 15,4:1 auf 11,5:1. Die strengste Stufe der Richtlinien verlangt 7:1, es bleibt also genug Abstand. Die dunkle Ansicht ist unverändert.

## Diagramme ohne Bibliothek

Die Kursverläufe auf der [Märkte-Seite](https://news.hnsstrk.de/maerkte/) zeichnet Hugo beim Bauen der Seite direkt ins HTML, und zwar als SVG, also als Zeichnung in Textform. Der Browser muss dafür nichts nachladen und nichts berechnen.

Ein Diagramm trägt höchstens vier Linien. Sie unterscheiden sich durch Farbe und Strichart, und der Name steht am Ende der Linie. Eine Legende braucht es so nicht. Für Vorleseprogramme nennt jedes Diagramm Gegenstand, Linien und Endstände als Text.

Beim Nachmessen fiel auf, wie genau die Vorlage gerechnet hatte. So begann eine Linie vorher und nachher:

```diff
- points="52,54.708571428571446 59.41573033707865,70.06095238095236 …"
+ points="40.0,54.7 43.7,70.1 …"
```

Eine Nachkommastelle reicht. Die x-Werte sind andere, weil die Diagramme jetzt schmaler sind und paarweise nebeneinander stehen. Dass die Märkte-Seite von 57 auf 39 KB geschrumpft ist, liegt fast allein am Runden.

## Was der Browser nicht bekommt

Hugo erzeugt fertige HTML-Dateien. Beim Aufruf läuft keine Anwendung und keine Datenbankabfrage. Es gibt keine Cookies und kein Tracking, und Stylesheet und Grafiken kommen nie von fremden Servern. Das einzige Bild in den Seiten ist ein Porträt.

Skripte sind sogar verboten. Der Server schickt mit jeder Seite eine Content-Security-Policy, und darin steht:

```text
script-src 'none'
```

Selbst wenn über eine Quelle einmal ein Skript in eine Ausgabe geriete, würde der Browser es nicht ausführen. Die Zeitung entsteht jeden Tag automatisch aus fremden Meldungen. Deshalb prüft vor dem Erscheinen ein Programm auf aktives HTML, und die Richtlinie ist die zweite Sicherung dahinter.

Bedienen lässt sich die Seite trotzdem. Lange Listen klappen mit dem HTML-Element `details` auf. Ein Klick auf einen Namen im Text öffnet eine Karte mit der Erklärung, und auch das geht ohne Skript:

```html
<button type="button" popovertarget="karte-beispiel">Name</button>
<span id="karte-beispiel" popover>Erklärung aus dem Register</span>
```

Das hat seinen Preis: Weil nichts nachgeladen wird, steckt jede Karte von Anfang an in der Seite. In der Ausgabe vom 26. Dezember machen die Karten fast die Hälfte der 29 KB aus. Dafür öffnet sich jede sofort, auch ohne Verbindung.

## Mit einer KI nachbauen

Der Auftrag passt zu jeder Seite, auf der vor allem gelesen wird, also auch zu einem Blog oder einer Dokumentation.

### Was man braucht

- eine Seite, deren Vorlagen man ändern kann, bei mir Hugo
- eine KI, die Dateien schreiben und Bildschirmfotos im Browser machen kann
- echte Inhalte, auch die längste Tabelle und den längsten Text

### Der Auftrag

Er ist aus dem zweiten Versuch abgeleitet und so nicht am Stück erprobt.

```prompt
Überarbeite den Satz meiner Webseite. Es geht ums Lesen langer Texte. Miss zuerst den heutigen Stand und zeig mir danach einen Entwurf für zwei Seiten, bevor du alles umstellst.

Breite und Spalten
- Alle Seiten sind gleich breit, und jeder Text beginnt an derselben linken Kante.
- Eine Zeile hat höchstens 80 Zeichen. Leite die Breite davon ab.
- Alle Aufteilungen rechnen mit denselben drei Variablen. In Rastern immer minmax(0, …), damit eine breite Tabelle nichts über den Rand schiebt.
- Mehrspaltiger Text nur in Blöcken, die niedriger sind als der Bildschirm. Auf dem Telefon eine Spalte.

Schrift und Farbe
- Nur Schriften, die auf Windows und macOS schon vorhanden sind. Lesetext mindestens 17 Pixel.
- Flattersatz, Silbentrennung nur bei langen Wörtern.
- Text und Hintergrund mindestens 7:1.

Gewicht
- Kein JavaScript, nichts von fremden Servern. Aufklappen mit details, Karten mit popover.
- Diagramme entstehen beim Bauen als SVG. Koordinaten auf eine Nachkommastelle runden.
- Höchstens 40 KB komprimiertes HTML je Seite. Nenn mir jede, die darüber liegt.
- Der RSS-Feed enthält nur die neuesten Beiträge.

Prüfen
- Sieh dir jede geänderte Seite bis zum Fuß an, breit und schmal, hell und dunkel. Einzelne Messwerte reichen nicht.
- Miss auf jeder Seite, ob sie bei 360 Pixeln Breite seitlich rollt.
- Vergleiche vorher und nachher mit denselben Inhalten.
- Sag mir, welche Browser und Geräte du nicht geprüft hast.
```

### Die Reihenfolge

1. Messen: Breiten, Zeilenlänge, Größe jeder Seite.
2. Die Breite festlegen, danach die Schrift. Beides hängt zusammen.
3. Zwei Seiten umbauen und ansehen.
4. Alle übrigen nachziehen.
5. Zuletzt das Gewicht senken.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Der erste Umbau gefiel mir schlechter als das Alte | geprüft waren Messwerte, nicht die ganze Seite | bis zum Fuß ansehen |
| Der Text sprang von Kante zu Kante | jede Seite hatte mehrere Breiten | eine Breite |
| Man rollte am Spaltenende wieder hoch | ein Block war über drei Bildschirme hoch | niedrige Blöcke |
| Eine Tabelle schob das Telefon breit | `1fr` ohne `minmax(0, …)` | im Auftrag genannt |
| Löcher im Blocksatz, dann zu viele Trennstriche | lange deutsche Wörter | Flattersatz, sparsame Trennung |
| Die Titel sahen auf Windows anders aus | Didot gibt es dort nicht | vorhandene Schriften |
| Der RSS-Feed hatte 2,5 MB | er enthielt alle Ausgaben ganz | nur die neuesten, danach 79 KB |

### Die Prüfliste

- Bei 360 Pixeln rollt keine Seite seitlich.
- Die linke Kante bleibt beim Blättern an ihrer Stelle.
- Mit abgeschaltetem JavaScript funktioniert alles.
- Ausgedruckt ist die Seite lesbar.
- Ein Windows-Rechner und ein echtes Telefon haben die Seite gesehen.

Die letzten beiden Punkte habe ich selbst noch nicht abgehakt.

### Was es nicht kann

Ohne eigene Schrift sieht die Seite auf Linux und manchen Telefonen etwas anders aus. Und ob sie gefällt, misst kein Programm.

## Was noch fehlt

Als Ziel gelten jetzt höchstens 40 KB komprimiertes HTML je Seite. Die Märkte-Seite hält das knapp ein, die Übersicht des Registers und die Chronologie zu Deutschland liegen noch weit darüber. Das zu große Stylesheet stand auch auf dieser Liste und ist seit dem 27. Dezember erledigt.

Geprüft ist alles bisher nur auf einem Mac, obwohl Windows der Maßstab ist. Ein echter Windows-Rechner, Android und das iPhone stehen noch aus.

Weitere Änderungen kommen einzeln und verteilt bis in den März, damit die Leser ihre Zeitung wiedererkennen. Was sich jeweils ändert, steht im [Änderungsblog](https://news.hnsstrk.de/technik/).
