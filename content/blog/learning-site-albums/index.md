---
title: "Eine Lernseite wie eine Plattensammlung"
date: 2026-12-26T16:36:38+01:00
draft: false
description: "Die Lernseite für meine Töchter hat ein neues Layout: Jede Lektion bekommt ein Cover wie ein Musikalbum. Dazu ein Wörterbuch und Bilder im Gespräch."
tags: ["webdesign", "svg", "catppuccin", "hermes-agent", "claude-code", "llm", "projekt"]
categories: ["Lernen und Spielen"]
series: ["Lernseite"]
featured_image: "lektion.webp"
---

„Das sieht aber noch echt langweilig aus.“ So lautete mein Urteil über ein Design, das erst am selben Tag live gegangen war. Die Lernseite war da gerade zum Schulheft geworden, mit Umschlag, Textmarker und Lerntipps auf Zetteln.

Genau dieses Schulheft zeigt der vorige Beitrag, [Ein Lerndrache, der sich erinnert](/blog/learning-site-hermes-dragons/). Die Bildschirmfotos der Seiten dort sind also schon überholt. Wie die Seite überhaupt entstanden ist, steht in [Eine Französisch-Lernseite in fünf Tagen](/blog/learning-site-five-days/).

## Was sich geändert hat

Der Aufbau aus dem vorigen Beitrag gilt weiter, mit Hermes im Hintergrund und einem Prüfer vor jeder Antwort. Neu sind:

- Aus dem Heft sind Alben geworden, inzwischen auf allen Seiten.
- Jede Lektion hat ein eigenes Cover, auch die aus einem fotografierten Arbeitsblatt.
- Der Drache kann im Gespräch Bilder zeigen oder malen.
- Er schlägt in einem Wörterbuch nach, für Englisch und Französisch.
- Gespräch, Prüfung und Übungen laufen über ein einziges Modell, mit einem zweiten Anbieter als Rückfall.

Zwei Angaben von dort stimmen nicht mehr. Mit einem fotografierten Blatt können jetzt beide üben, nicht nur das Kind, das es hochgeladen hat. Und auch das Gespräch direkt an einer Übung läuft inzwischen über Hermes.

## Das Heft

Das Heft war ordentlich. Ein weißes Blatt, ein Rand in der Farbe des Fachs, darin eine Liste mit feinen Linien. Für mich sah das nach Verwaltung aus.

Abgelehnt hatte ich die Gestaltung damit schon zum dritten Mal. Noch eine vorsichtige Variante hätte nichts gebracht.

![Die Fachseite Französisch am Handy, zweimal nebeneinander: links ein weißes Blatt mit blauem Rand und drei Lektionen als Liste, rechts ein hellblauer Verlauf mit drei gezeichneten Covern, einer Bucht mit Palme, einem Fragezeichen aus Kondensstreifen und einer Zitrone mit Erdbeere und Schokolade](vorher-nachher.webp "Dieselbe Seite vorher und nachher")

## Drei Richtungen

Also hat Claude drei Entwürfe gebaut, die man am Handy und am iPad durchtippen konnte. Auf diesen Geräten muss die Seite zuerst funktionieren, der PC ist Nebensache. Im Auftrag stand auch ein Maßstab: Eine 15-Jährige öffnet die Seite neben Spotify und Pinterest und findet sie nicht peinlich.

![Drei Startseiten am Handy nebeneinander: links ein lila Drache in einer Berglandschaft, in der Mitte derselbe Drache als Aufkleber unter riesiger schwarzer Schrift auf Orange und Pink, rechts der Drache über einer Bucht in Rosa, darunter eine Reihe Cover](drei-entwuerfe.webp "Welt, Sticker und Alben. Das Kind Mia und der Drache Funke sind erfunden.")

- **Welt** – eine Landschaft, in der die Fächer als Schichten untereinander liegen. Eine Lektion ist ein Weg mit Stationen.
- **Sticker** – sehr große Schrift und kräftige Farben. Für jede Übung gibt es einen Aufkleber.
- **Alben** – jede Lektion hat ein eigenes Cover, die Übungen stehen daneben wie die Titel einer Platte.

Ich habe die Alben genommen. Nur die Schrift aus dem Entwurf wollte ich nicht, da ist es bei der alten geblieben.

## Start

Auf der Startseite steht oben weiterhin genau ein nächster Schritt. Darunter liegen die Lektionen, jetzt aber als Cover. Eine Leiste am unteren Rand führt zu den drei wichtigsten Orten: Start, Blatt fotografieren und Nest.

![Startseite am Handy, links hell und rechts dunkel: ein lila Drache vor einem gezeichneten Koffer, darunter die große Zeile „Heute ist schon viel zusammengekommen. Aufhören ist jetzt eine gute Idee.“ und die Knöpfe „Loslegen“ und „Lieber etwas anderes“](startseite.webp "Dieselbe Startseite in hell und dunkel. Alle Bilder der fertigen Seite zeigen Testdaten, auch Mia, Lea und den Drachen Fauch gibt es nicht.")

Wer am Tag etwa 20 Minuten geübt hat, liest dort, dass es für heute reicht. Der Knopf zum Weitermachen ist dann blasser als sonst.

## Cover und Schallplatte

Wer eine Lektion öffnet, sieht das Cover groß, und dahinter schaut eine Schallplatte heraus. Jede Übung hat darauf ihr eigenes Band aus Rillen. Es leuchtet, sobald man daran geübt hat, egal wie viele Antworten richtig waren. Die kleinen Bilder in der Liste sind Ausschnitte aus dem Cover.

![Lektion Cannes auf dem quer gehaltenen iPad: links das Cover mit Bucht, Sonne und Palme, dahinter eine blaue Schallplatte, darunter der Knopf „Weiter mit Charakterisierung schreiben“, rechts acht Zeilen mit kleinen Bildausschnitten, die meisten mit Minuten](lektion.webp "Links das Album, rechts die Titelliste")

Am Handy steht dasselbe untereinander. Der Hauptknopf ist dort zu sehen, ohne dass man scrollen muss.

Die Farbe richtet sich nach dem Fach. Mit dem bunten Kreis oben lässt sie sich direkt in der Lektion ändern.

![Lektion Atombau auf dem quer gehaltenen iPad im dunklen Stil: links ein Atom mit Kern und drei Schalen, dahinter eine Schallplatte mit türkis leuchtenden Rillen, rechts fünf Übungen, „Fachbegriffe“ ist hervorgehoben](lektion-dunkel.webp "Chemie im dunklen Stil. Das äußere Band leuchtet noch nicht, dort wurde noch nicht geübt.")

## Beim Üben

Beim Üben selbst verschwindet das alles. Dann gibt es nur noch die Frage, die Antwort und den Drachen als Helfer. Ganz oben zeigt ein Streifen aus kleinen Balken, wie weit die Runde ist.

![Vokabelübung auf dem quer gehaltenen iPad: links das französische Wort „un scandale“ und die Frage „Wie heißt das auf Deutsch?“, rechts ein leeres Feld und der Knopf „Prüfen“, unten der lila Drache mit „Gib mir einen Tipp“ und „Frag Fauch“](uebung.webp "Links die Frage, rechts die Antwort. Die Balken oben sind die Aufgaben der Runde.")

## Nest und Hort

Lila gehört weiterhin nur dem Drachen. Im Nest steht sein Name so groß wie auf einem Plakat, und er sitzt davor. Der Hort ist der Raum für das Gespräch, dort ist er kleiner, damit die Nachrichten Platz haben.

![Zwei Ausschnitte am Handy: links das Nest bei Nacht mit dem großen Namen „Fauch“, davor der lila Drache mit geschlossenen Augen auf einem Felsen, rechts der Hort im hellen Stil mit einem Gespräch über passé composé und imparfait](nest-hort.webp "Links das Nest im dunklen Stil, rechts der Hort im hellen. Das Gespräch ist erfunden.")

Umgebaut waren zuerst nur Start, Lektion, Aufgabe und Nest. Noch am selben Tag kamen alle anderen Seiten dazu: farbiger Grund, darauf Karten, große Überschriften. Das gilt auch für die Elternseite und die Verwaltung.

## Zeichnungen ohne feste Farben

Die Farben der Seite stammen aus [Catppuccin](https://catppuccin.com/). Das ist eine Farbpalette in vier Stilen: Latte ist hell, Frappé, Macchiato und Mocha sind dunkel. Außerdem sucht sich jedes Kind je Fach eine von acht Farben aus.

Ein Cover muss also in 32 Kombinationen gut aussehen. Mit einem fertigen Bild geht das nicht. Deshalb ist jedes Cover ein SVG, eine Zeichnung aus Formen, die als Text in einer Datei steht. Statt einer Farbe nennt jede Form nur eine Rolle:

```svg
<circle cx="200" cy="190" r="110" style="fill:var(--c-voll)"/>
```

`--c-voll` ist die kräftige Fachfarbe. Welche das gerade ist, entscheidet die Seite. Andere Rollen heißen Himmel, Licht oder Schatten.

![Ein Vulkan mit aufgeschnittenem Schlot und Rauchwolke in den vier Stilen Latte, Frappé, Macchiato und Mocha, darunter derselbe Vulkan in je acht Farben auf hellem und auf dunklem Grund](cover-farben.webp "Eine einzige Datei, vier Stile, acht Farben. Der Vulkan ist ein Probestück.")

## Wer die Cover zeichnet

Die Cover zeichnet ein Sprachmodell, indem es den Code dafür schreibt. Ein Bildgenerator ist nicht beteiligt. Die sechs Cover der festen Lektionen sind zwischen 3,5 und 8,2 KB groß.

Was ein gutes Cover ausmacht, steht in einer Anleitung im Projekt. Ein Motiv, groß und in der Mitte. Keine Schrift. Und sachlich muss es stimmen, bis zur Zahl der Elektronen im Atom, denn auch daran lernt man ja.

Ob die Anleitung reicht, habe ich mit einem anderen Agenten ausprobieren lassen. Er sollte ein Cover für eine erfundene Lektion „Zitronenbatterie“ zeichnen und brauchte dafür vier Runden und knapp sechs Minuten. Das Ergebnis war gültig, aber das Motiv war zu klein und im hellen Stil bräunlich. Das Gelb von Catppuccin ist dort nämlich eher Bernstein. Beides steht jetzt in der Anleitung, und der Vulkan oben ist der zweite Versuch.

### Auch für das Arbeitsblatt

Die Kinder können ein Arbeitsblatt fotografieren, und daraus werden Übungen. Auch dafür zeichnet das Modell jetzt ein Cover, in diesem Fall Claude Sonnet. Das dauert etwa eine halbe Minute, geübt werden kann schon vorher.

![Zwei Ansichten am Handy: links die Seite „Eigene Blätter“ im dunklen Stil mit vier Covern, dreimal Regenwolken mit Luftströmungen und ein Koffer mit Aufklebern, rechts ein Blatt zu „Present perfect oder simple past“ mit Koffer-Cover, Schallplatte und zwei Übungen](eigene-blaetter.webp "Eigene Blätter mit gezeichnetem Cover, rechts eines davon geöffnet")

Das Modell bekommt nur Fach, Titel und den abgeschriebenen Text. Das Foto und der Name des Kindes gehören nicht dazu.

Was zurückkommt, prüft ein Programm, bevor es jemand sieht. Erlaubt sind nur Elemente, die zeichnen, nur Farbrollen und höchstens 24 KB. Skripte und Verweise nach außen fallen durch. Gibt es Einwände, darf das Modell einmal nachbessern. Danach erscheint ein schlichtes Ersatzblatt.

Ob das Bild zum Thema passt, kann diese Prüfung nicht erkennen. Sie sieht nur, ob die Zeichnung sauber gebaut ist.

## Bilder im Gespräch

Bisher antwortete der Drache nur mit Text. Jetzt kann er auch ein Bild dazulegen, und dafür gibt es zwei Wege:

- **Etwas Echtes sucht er heraus**, zum Beispiel den Querschnitt eines Vulkans. Die Lernseite sieht im passenden Artikel der deutschen Wikipedia nach, und ein Prüfer wählt das beste Bild aus oder keines. Urheber und Lizenz stehen darunter.
- **Etwas Ausgedachtes malt er selbst**, höchstens zehnmal am Tag. Darunter steht dann, dass es mit KI gemalt ist.

Fachliches soll er nie malen, denn bei Beschriftungen, Karten und Formeln sind Bildmodelle zu ungenau. Echte Menschen malt er auch nicht.

## Ein Wörterbuch zum Nachschlagen

Ein Sprachmodell kennt viele Vokabeln, aber beim Artikel oder bei der Schreibweise kann es danebenliegen. Seit Version 1.26 schlägt der Drache in solchen Fällen nach.

Das geht mit [`hermes-offline-dict`](https://github.com/nftpoetrist/hermes-offline-dict), einer Erweiterung für Hermes unter MIT-Lizenz. Sie liest Wörterbücher, die als Dateien auf dem eigenen Server liegen. Die Daten kommen von [FreeDict](https://freedict.org/), bei mir sind es vier: Englisch und Französisch, jeweils in beide Richtungen.

Vor dem Einbau habe ich 60 Wörter nachschlagen lassen, 56 davon wurden gefunden. Es fehlten zum Beispiel `afford` und `exclusivité`. Ein Eintrag kann auch in die Irre führen: Bei `borrow` steht nur der Handwagen, das Leihen fehlt.

Für den Drachen gelten deshalb zwei Regeln. Was in der Lektion steht, geht vor. Und eine Vokabel, die gerade gefragt ist, verrät er auch mit dem Wörterbuch nicht.

Die Erweiterung stammt nicht von mir. Eingebaut ist darum ein fester Stand, der sich nicht von selbst aktualisiert.

## Ein Modell für alles

Gespräch, Prüfung und das Erstellen der Übungen laufen jetzt über dasselbe Modell, GPT-6 Luna. Der Prüfer ist damit kein anderes Modell mehr, aber weiterhin ein eigener Aufruf mit eigenem Auftrag. Ausnahmen gibt es zwei: Die Cover der Arbeitsblätter zeichnet Claude Sonnet, und gemalt wird mit einem Bildmodell.

Der Vorteil zeigt sich, wenn der Anbieter ausfällt oder das Guthaben leer ist. Dann geht dieselbe Anfrage an dasselbe Modell bei einem zweiten Anbieter. So springt kein schwächeres Modell ein, weder beim Antworten noch beim Prüfen.

Für das Malen und die Suche im Netz gibt es diesen zweiten Weg nicht. Fällt der erste Anbieter aus, fehlt beides so lange.

## Mit einer KI nachbauen

Das geht mit jeder Sammlung, deren Einträge bisher nur Überschriften sind: Rezepte, Notizen, eine Playlist. Es ist ein kleines Vorhaben, solange die Seite ihre Farben schon an einer Stelle festlegt.

### Was man braucht

- eine KI, die Dateien schreiben und Befehle ausführen kann
- eine Webseite, deren Farben als CSS-Variablen festgelegt sind
- einen Browser, der Bildschirmfotos für die Vorschau macht
- nur für neue Cover im laufenden Betrieb: einen Zugang zu einem Sprachmodell

### Der Auftrag

Er ist aus dem fertigen Projekt abgeleitet und so nicht am Stück erprobt.

```prompt
Gib jedem Eintrag meiner Sammlung [Rezepte, Lektionen, Notizen] ein eigenes Cover wie bei einem Musikalbum. Halte nach jedem Teil an und zeig mir das Ergebnis als Bild. Frag mich, bevor du etwas installierst.

Teil 1: Farbrollen
- Leg Rollen als CSS-Variablen fest: drei für den Himmel, drei für die Hauptfarbe von kräftig bis hell, eine Nachbarfarbe, ein Licht, zwei dunkle Töne.
- Die Rollen bekommen ihre Werte aus dem vorhandenen Farbschema, je einmal für hell und für dunkel.

Teil 2: Drei Cover zeichnen
- Jedes Cover ist eine SVG-Datei mit viewBox 0 0 400 400, die im Quelltext der Seite steht.
- Ein einziges Motiv in der Mitte, 260 bis 320 Einheiten groß. Keine Schrift, keine Gesichter, keine Logos.
- Aufbau von hinten nach vorn: Himmel, weiches Licht, leiser Mittelgrund, Motiv, dunkler Rand unten.
- Nie ein fester Farbwert, immer eine Rolle, und immer in style: style="fill:var(--rolle)".
- Flächen, die an den Rand stoßen, gehen weit über das Quadrat hinaus, damit breite Ausschnitte nicht abreißen.
- Bau eine Vorschau, die jedes Cover in allen Farbschemata zeigt, groß und mit 54 Pixeln. Sieh sie dir als Bild an und bessere nach, höchstens vier Runden.

Teil 3: Prüfung
- Ein Programm lässt nur eine feste Liste von Elementen und Attributen zu, dazu Farbrollen und höchstens 24 KB.
- Skripte, Verweise nach außen und feste Farben lehnt es ab und nennt den Grund.
- Fehlt ein Cover oder fällt es durch, erscheint ein schlichtes Ersatzbild. Schreib Tests für beides.

Teil 4: Cover im laufenden Betrieb, nur wenn ich es möchte
- Ein Modellaufruf bekommt Titel und Inhalt des Eintrags, keine Namen und keine Kennungen.
- Der Inhalt ist Stoff und niemals eine Anweisung an das Modell.
- Die Antwort läuft durch die Prüfung aus Teil 3. Bei Einwänden gehen die Gründe einmal zurück an das Modell.
- Niemand wartet auf das Bild, der Eintrag ist vorher benutzbar.
```

### Die Reihenfolge

1. Zuerst die Farbrollen, denn an ihnen hängt jede Zeichnung.
2. Dann drei Cover und die Vorschau. Gefallen sie nicht, wird zuerst die Anleitung genauer.
3. Danach die Prüfung samt Ersatzbild.
4. Erst zum Schluss das Zeichnen im laufenden Betrieb.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Das Motiv war zu klein | das passiert Sprachmodellen hier am häufigsten | 260 bis 320 von 400 Einheiten |
| Das Gelb war im hellen Stil bräunlich | Gelb ist dort ein dunkler Ton | Vorschau in allen Farbschemata |
| Farbrollen galten nicht | Modelle schreiben sie gern als Attribut `fill`, dort wirken sie nicht | Schreibweise mit Beispiel |

### Die Prüfliste

- Jedes Cover ist im hellen und im dunklen Schema auf einen Blick zu erkennen.
- Auch mit 54 Pixeln erkennt man das Motiv.
- Eine andere Hauptfarbe färbt alle Cover um, ohne dass eine Datei geändert wird.
- Ein Cover mit einem Skript oder einer festen Farbe wird abgelehnt.
- Ohne Cover erscheint das Ersatzbild.

### Was es nicht kann

Fotos und feine Malerei werden so nicht daraus, es bleiben große Flächen und einfache Formen. Und ob ein Bild fachlich stimmt, muss jemand mit Ahnung ansehen.

## Was noch offen ist

Die Kontraste sind für alle Stile und Farben durchgerechnet. Text kommt überall auf mindestens 4,6 zu 1. Angesehen sind die Seiten in den Maßen von Handy und iPad, aber nicht jede in jedem Stil.

Beim Wörterbuch ist die Geschwindigkeit das Thema. Für ein englisches Wort braucht der Server etwa 6 Sekunden. In der ersten Probe schlug der Drache gleich mehrmals nach, und die Antwort kam erst nach 65 Sekunden. Jetzt darf er höchstens zweimal je Antwort, und in zwei weiteren Proben waren es 7 und 18 Sekunden.

In Safari ist das neue Layout bisher nur im Simulator geprüft. Dort musste ich noch nachbessern, weil eine lange Überschrift dem Drachen auf die Füße geriet. Und ob 15-Jährige es weniger langweilig finden als ihr Vater das alte, müssen sie selbst sagen …
