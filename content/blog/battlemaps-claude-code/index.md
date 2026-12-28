---
title: "Karten aus Einzelteilen"
kurz: "Battlemaps mit Claude Code"
date: 2026-12-23T16:11:25+01:00
draft: false
description: "Claude Code baut mir Battlemaps aus den Grafiken von Forgotten Adventures. Der Weg bis zum ganzen Stadthaus und wie aus Kritik Regeln mit Tests werden."
tags: ["battlemap", "rollenspiel", "claude-code", "python", "foundry-vtt", "build-log"]
toc: true
featured_image: "12-stadthaus-aufgelockert.webp"
featured_alt: "Battlemap eines Stadthauses von oben: vorn die gepflasterte Straße, in der Mitte das Haus mit acht Räumen, dahinter ein ummauerter Garten mit Beeten, Brunnen und Hühnern"
categories: ["Rollenspiel und Bilder"]
---

Im ersten brauchbaren Entwurf meiner Gaststube hing eine Folterkette quer durch den Raum. Eigentlich sollte dort ein Vorhang sein. Gebaut hat die Karte Claude Code, und an dieser Kette lässt sich ganz gut erklären, wie das Projekt seitdem funktioniert.

<!--more-->

Eine Battlemap ist ein Spielplan fürs Rollenspiel: ein Raum von oben, auf dem die Figuren stehen, die Tokens. Solche Karten baut man zum Beispiel mit [Dungeondraft](https://dungeondraft.net/). Die Möbel, Böden und Wände dazu kommen bei mir aus den Paketen von [Forgotten Adventures](https://www.forgotten-adventures.net/), kurz FA. Bespielt wird das Ganze dann in Foundry, einem virtuellen Spieltisch.

Claude Code sollte mir beim Bauen helfen. Hier ist der ganze Weg, auch mit den schlechten Entwürfen.

## Der Anfang

Den ersten Versuch gab es schon am 27. November. Damals hat Claude Code Kartendateien für Dungeondraft geschrieben, ohne dass das Programm dafür laufen musste. Eine einfache Wachstube funktionierte, war aber unspektakulär. Die zweite bekam zwei Zellen, Möbel und Licht.

![Schlichter Grundriss von oben: links eine Wachstube mit zwei Pritschen, Tisch, Kamin und Fässern, in der Mitte ein Gang, rechts zwei Zellen, dazu fleckiges gelbes und oranges Licht](00-wachstube.webp "Wachstube mit zwei Zellen, Stand 27. November. Das ist nur die grobe Vorschau, nicht das Bild aus Dungeondraft.")

Danach kam noch eine Krypta mit Treppe, Vorraum und Grabkammer.

![Dunkler Grundriss einer Krypta: oben eine schmale Treppe, darunter ein Vorraum und eine große Grabkammer mit Särgen in Wandnischen und einem Altar auf rotem Teppich](01-krypta.webp "Die Krypta, ebenfalls als Vorschau. Beide Bilder wurden am 23. Dezember noch einmal neu erzeugt.")

Beide benutzen nur die Grafiken, die Dungeondraft mitbringt. Mit denen von FA sollte es besser aussehen. Das sind allerdings vier Pakete mit zusammen 10,5 GB und rund 170.000 Objekten, und das Laden in Dungeondraft ist extrem langsam. Gemessen ist das nicht, das ist mein Eindruck.

Dann ist da noch die Frage, was überhaupt zusammenpasst. Claude Code legte mir dieselbe Einrichtung zweimal hin, einmal in einem einzigen Holz- und Steinton, einmal gemischt. Ich sollte zwischen A und B wählen. Meine Antwort: „Sowohl A als auch B sind wirklich nicht gut. Wir müssen uns da einfach langsam nähern.“

Beide Fassungen waren lose Teile auf grauem Karo, ohne Wände, Boden und Schatten. Dafür fehlt hier das Bild, denn es zeigt fast nur einzelne Grafiken von FA, und die darf ich nicht weitergeben.

## Ohne Dungeondraft

Der Vorschlag danach war, Dungeondraft erst einmal wegzulassen. Ein Python-Skript nimmt die Grafiken direkt aus den Paketen und setzt daraus das Bild zusammen. Claude kann sich das Ergebnis sofort selbst ansehen, und Dungeondraft muss keine 10,5 GB laden.

Als Vorlage diente ein Ausschnitt aus einer fertigen Karte von FA, der „Hearthside Tavern“. Das war ein Nachbau: Räume, Möbel und sogar die Plätze der Teller sind vom Original abgelesen. Er sollte nur zeigen, ob die Technik taugt.

Die ersten drei Fassungen lagen fast deckungsgleich auf dem Original, und auch die späteren lehnten sich noch daran an. Die echte Gaststube zeige ich hier deshalb nicht. Claude hat alle sechs Stufen in einem eigenen Schankraum nachgestellt: Raum und Bilder sind neu, die Fehler sind die von damals. Was ich im Text dazu sage, gilt den echten Fassungen.

![Schankraum von oben: rechts ein großer runder Tisch mit fünf Stühlen und einer Bank an der Außenwand, oben ein Erker mit quadratischem Tisch, vor den Durchgängen dunkle Ketten, in zwei Ecken Spinnweben](02-nachgestellt-ketten.webp "Der erste Entwurf, nachgestellt. Ein neuer Raum mit den Fehlern des ersten Entwurfs.")

Der echte erste Entwurf war „wirklich sehr viel besser als der Anfang“, und damit war der Weg entschieden. Gebaut war er in rund vier Sekunden.

Nur die Ketten habe ich nicht verstanden.

![Ausschnitt: Zwei schwarze Ketten mit kantigen Gliedern sperren den Erker und den Durchgang zum Flur ab](02a-nachgestellt-ketten-nah.webp "Mit genau dieser Kette fing es an. Sie stammt aus dem Folterzubehör.")

In der Vorlage von FA hängt dort ein dunkler, gewellter Vorhang. Von oben sieht der einer Kette ziemlich ähnlich. Claude hatte also eine Kette gesucht und den ersten Treffer genommen. Der hieß `Torment_Chain`.

![Derselbe Schankraum, statt der Ketten hängen schwarze, gewellte Vorhänge vor Erker und Flur](03-nachgestellt-vorhang.webp "Drei Minuten später, nachgestellt. Geändert haben sich nur die Vorhänge.")

![Ausschnitt: Vor Erker und Flur hängen jetzt schwarze, gleichmäßig gewellte Stoffbahnen, von oben gesehen](03a-nachgestellt-vorhang-nah.webp "Vorhänge, von oben. Zugegeben, man muss es wissen.")

## Vier Spiegeleier

Beim genaueren Hinsehen fiel mir noch mehr auf. Fenster und Wände saßen falsch, und der Raum mit dem großen Tisch hatte gar kein Fenster. Auf den beiden Tischen standen außerdem vier Teller mit Spiegelei.

![Ausschnitt: der runde Tisch mit sieben Tellern, auf drei davon liegen Spiegeleier, dazu Käse, Brot und ein Kerzenständer](02b-nachgestellt-spiegeleier.webp "Drei Spiegeleier auf dem großen Tisch, das vierte steht im Erker.")

![Ausschnitt der Außenmauer: Steine und Holzbalken stoßen an den Ecken stumpf aufeinander, die Mauer hat dort Stufen und Lücken](02c-nachgestellt-wandstoss.webp "Die Wände waren übereinandergelegte Streifen. FA hat dafür eigene Eckteile.")

Das hätte man alles einzeln ausbessern können. Der nächsten Karte hätte das aber nicht geholfen. Ich wollte deshalb eine Prüfschleife und „irgendwas, dass dafür sorgt, dass das Tool lernt und besser wird“.

![Schankraum mit sauberen Mauerecken, einem sehr breiten Fenster hinter der Bank und einem Fenster im Erker, auf den Tischen stehen verschiedene Gerichte](04-nachgestellt-pruefschleife.webp "Nachgestellt: die erste Fassung mit Prüfschleife. Richtige Ecken, zwei Fenster, nur noch ein Spiegelei.")

![Ausschnitt: Die Mauerecke besteht aus einem eigenen Eckteil, darunter sitzt ein breites Fenster mit Holzrahmen in der Mauer, davor eine Bank](04a-nachgestellt-ecke-fenster.webp "Ecke und Fenster sind jetzt fertige Bauteile. Das Fenster ist dafür zu wuchtig geraten.")

## Aus Kritik wird ein Test

So läuft es seitdem bei jeder Karte:

```mermaid
graph TD
    A[Karte als Python-Skript] --> B[Bild bauen]
    B --> C{Programm prüft die Regeln}
    C -->|Verstoß| A
    C -->|null Fehler| D{Claude prüft vergrößerte Stellen}
    D -->|Mangel| A
    D -->|in Ordnung| E[Ich sehe die Karte]
    E -->|Rückmeldung| F[Neue Regel, möglichst mit Test]
    F --> A
```

Was mir nicht passt, wird nicht bloß an der Stelle repariert. Es kommt mit Datum und Anlass in eine Liste. Lässt es sich messen, schreibt Claude Code eine Prüffunktion dazu und einen Test, in dem der Fehler absichtlich eingebaut ist. Schlägt die Prüfung dort nicht an, taugt sie nichts. Wie das im Code aussieht, steht unten bei [Mit einer KI nachbauen](#mit-einer-ki-nachbauen).

Auch die Kette hat ihre Regel bekommen. Trifft eine Suche auf verschiedene Dinge zu, bricht sie jetzt ab, statt den ersten Treffer zu nehmen. Beim Umstellen fielen gleich weitere Suchen auf, die nicht eindeutig waren. Eine Gabel hätte auch eine Mistgabel werden können.

Alles andere, was sich nicht messen lässt, ist eine Frage an Claude: Wozu dient jedes Teil in diesem Raum? Kommt man an jeden Platz? Dafür vergrößert das Programm die heiklen Stellen.

## Null Fehler, 17 Mängel

Die erste echte Fassung mit Prüfschleife hatte alle 13 Regeln bestanden, die es bis dahin gab. Gestimmt hat sie trotzdem nicht. Ich habe Claude gebeten, sich das Bild noch einmal selbst anzusehen und aufzuschreiben, was nicht passt. Heraus kam eine Liste mit 17 Punkten. Zwei davon zeigt auch die Nachstellung.

![Ausschnitt: Ein Stuhl und eine Bank stehen dicht an den Wänden, in der Raumecke daneben hängt ein helles Spinnennetz](04b-nachgestellt-spinnweben-bank.webp "Kein Platz zum Hinsetzen, und Spinnweben neben dem Festessen.")

Bank und Stuhl standen fast an der Außenwand. Das war auch mir als Erstes ins Auge gestochen, für mich „ein sehr großes Problem“. Und Spinnweben haben in einem Raum, in dem gerade gegessen wird, nichts verloren.

![Größerer Schankraum: Der runde Tisch steht frei im Raum, Pfosten sitzen an den Wandenden, die Vorhänge sind dunkelrot, drei gleich große Fenster](05-nachgestellt-fassung-3.webp "Fassung 3, nachgestellt. Der Raum ist gewachsen, damit der Tisch frei stehen kann.")

Den Tisch zu verschieben genügte nicht, dafür war das Zimmer zu klein. Hinter jedem Sitz bleibt jetzt mindestens ein halbes Feld frei, und auch das wird gemessen.

![Ausschnitt: Der runde Tisch steht mitten im Raum, rundherum sind freie Dielen](05b-nachgestellt-tisch-frei.webp "Jetzt kommt man an jeden Platz.")

Die Pfosten hat sich Claude bei einer anderen Karte von FA abgeschaut, der „City Tavern“. Dort sitzen sie an Türen, Fenstern und Abzweigen.

![Ausschnitt: Quadratische Holzpfosten fassen die Wandenden und die dunkelroten Vorhänge vor Erker und Flur ein](05a-nachgestellt-pfosten.webp "Pfosten an den Wandenden. Bei der echten Fassung fand ich Wände und Balken „wirklich toll geworden“.")

## Zu ordentlich

Meine nächste Rückmeldung begann so: „An einigen Punkten nähern wir uns, an anderen machen wir leider Rückschritte.“

Der Außenbereich war heller geworden, obwohl das eine Karte für innen ist. Dort wuchs außerdem kaum etwas. An einer Tischseite standen Bank und Stuhl nebeneinander. Vor allem aber war alles zu aufgeräumt: „So ordentlich ist im echten Leben kein Raum.“

![Ausschnitt der rechten unteren Raumecke: leere Dielen, am Tisch stehen ein Stuhl und eine Bank dicht nebeneinander, draußen nur Erde und Gras](05c-nachgestellt-leere-ecke.webp "Die Ecke auf dem Stand von Fassung 3.")

![Derselbe Ausschnitt: Truhe mit Umhang, Kartoffelkorb, Besen und Anrichte an den Wänden, am Tisch nur noch die Bank, draußen dunkles Gras, Büsche und Farn](06a-nachgestellt-volle-ecke.webp "Dieselbe Ecke auf dem Stand von Fassung 4.")

Eine halbe Stunde nach Fassung 3 war die nächste fertig. An den Wänden standen nun Anrichten, Fässer und Körbe, die Mitte blieb frei für die Tokens.

![Der Schankraum mit eingerichteten Wänden: Anrichten, Bord mit Tellern, Fässer, Truhe, Besen und Garderobe, im Erker Teppich, Schachbrett und Laute, draußen dunkle Büsche und Farn](06-nachgestellt-fassung-4.webp "Fassung 4, nachgestellt. Die Regelliste war da schon bei 21.")

![Ausschnitt: Neben dem Durchgang zum Flur hängen Hut und Umhang an der Wand, davor stehen Stiefel und ein Korb](06b-nachgestellt-garderobe.webp "Die Garderobe gleich neben dem Eingang.")

![Ausschnitt des Erkers: ein Tisch mit angefangener Schachpartie, Obst und Bechern auf einem Teppich, in den Ecken eine Laute und eine Kiste mit Büchern](06c-nachgestellt-erker.webp "Im Erker wird Schach gespielt, die Laute hat Pause.")

Auch dabei stimmte nicht jeder Name. Zwei der Anrichten hatten Spinnweben, die fest in die Grafik gezeichnet sind. Im Dateinamen steht davon nichts. Deshalb gibt es jetzt einen Katalog, in dem Claude notiert, was auf einem Teil wirklich zu sehen ist. Bilder an der Wand zum Beispiel sind von oben nur eine schmale Leiste.

Ein neues Paket von FA brachte am Nachmittag noch eine Rattenfalle und einen Nussknacker mit.

![Der Schankraum wie zuvor, zusätzlich liegt unten rechts eine Rattenfalle und im Erker ein Nussknacker auf dem Tisch](07-nachgestellt-rattenfalle.webp "Der Stand am Nachmittag, nachgestellt. Ein Suchbild: Neu sind nur die Rattenfalle und der Nussknacker.")

![Ausschnitt: Vor einer Truhe liegt eine längliche Käfigfalle aus Holz, daneben ein Korb mit Kartoffeln](07a-nachgestellt-falle-nah.webp "Die Falle liegt bei den Kartoffeln. Der Nussknacker steckt oben im Erker, rechts neben dem Obst.")

Diese Fassung fand ich „richtig cool geworden“, gemeint ist wieder die echte. Wenn das so weitergeht, könnte man damit schon die ersten Karten fürs Spiel bauen.

## Ein Raum ohne Vorlage

Ab hier sind die Bilder wieder echt. Die Gaststube hatte bis zuletzt ein Vorbild. Ob Claude selbst einen Raum einrichten kann, war damit nicht gezeigt. Der nächste Raum war deshalb ein Verhörzimmer für Hexxen 1733, ein Rollenspiel um Hexenjäger, mit eigenem Grundriss.

![Verhörzimmer von oben: links eine Stube mit Schreibtisch, Teppich und Feuerstelle, rechts eine Kammer mit Steinboden und eine Zelle hinter Gittern, unten ein Flur](08-verhoerzimmer.webp "Das Verhörzimmer. Der erste Raum ohne Vorlage von FA.")

![Ausschnitt: Auf dem langen Tisch liegen Buch, Brief, Sanduhr und Kerzen, dahinter steht ein Armstuhl, davor ein einzelner Schemel, rechts ein Schreibpult](08a-kommissar.webp "Der Tisch des Kommissars. Wer befragt wird, bekommt den Schemel.")

![Ausschnitt: ein Flur mit Falltür, daneben Hut, Kiste, Sack und Schuhe, an denen kleine Papieranhänger hängen](08d-flur.webp "Im Flur stehen beschriftete Habseligkeiten.")

Das Programm meldete null Fehler. Beim Ansehen fiel Claude dann auf, dass die Gittertür knapp neben ihrem Pfosten schwebte. Und der Vorhang sah wieder aus wie eine Kette. Beides wurde ausgebessert, bevor ich die Karte bekam.

Folterwerkzeug darf hier übrigens vorkommen, allerdings nicht aus Versehen. Jede Karte muss solche Teile einzeln beim Namen nennen, sonst lehnt die Prüfung sie ab.

![Ausschnitt der Zelle: Strohlager und Kette hinter einem Metallgitter, das zwischen quadratischen Holzpfosten sitzt, links ein Tisch mit Werkzeug und ein Stuhl mit Riemen](08b-zelle.webp "Die Zelle. Das Gitter hängt an Holzpfosten.")

Mein Urteil war „Guter Ansatz“. Bei der Zelle hätte ich allerdings eher Stein genommen als Holz.

![Ausschnitt der Wand zwischen Stube und Flur: Mehrere dicke Holzpfosten stehen in kurzem Abstand in einer Steinmauer](08c-pfosten-tueren.webp "Zwischen den beiden Türen stehen drei Pfosten dicht beieinander. Auch das ist noch zu massig.")

Daraus wurde Regel 22: An Steinwänden, Zellen und Gittern stehen Steinpfeiler, Holzpfosten nur noch an Holz und Fachwerk.

![Das Verhörzimmer wie zuvor, die quadratischen Pfosten an Steinmauern und Gitter sind jetzt aus hellgrauem Stein](09-verhoerzimmer-steinpfeiler.webp "Dasselbe Verhörzimmer mit Steinpfeilern.")

## Das ganze Haus

Ein einzelner Ausschnitt reicht mir für das Spiel nicht. Ich brauche das ganze Haus, direkt an der Straße, mit einem kleinen Garten und mehr Kleinkram.

![Ein ganzes Stadthaus von oben: unten die gepflasterte Straße, in der Mitte das Haus mit acht Räumen, oben ein ummauerter Garten mit Beeten, links und rechts die Dächer der Nachbarn](10-stadthaus-erdgeschoss.webp "Das Erdgeschoss des Stadthauses, erste Fassung. 18 × 14 Felder, 540 gesetzte Teile.")

Verhörstube, Kammer und Zelle sind geblieben. Dazugekommen sind Flur, Schreibstube, Wachstube, Küche und Treppenhaus. Statt vier Sekunden dauert der Bau jetzt eine halbe Minute.

![Ausschnitt der Straße vor dem Haus: Auf dem Gehsteig stehen Kisten mit Lauch und Brot, auf dem Pflaster ein Karren mit Brennholz, an der Haustür liegt eine Stufe](10e-strasse.webp "Die Straße vor der Haustür. Weil die Karte innen und außen zeigt, bleibt es draußen diesmal heller.")

![Ausschnitt der Schreibstube: ein Schreibtisch mit aufgeschlagenen Büchern auf einem Teppich, zerknülltes Papier am Boden, Aktenregale und ein erloschener Kamin](10c-schreibstube.webp "In der Schreibstube liegen Akten und zerknülltes Papier herum.")

![Ausschnitt der Wachstube: Tisch mit Karten, Würfeln und Schlüsselbund, ein Strohlager, eine Hellebarde an der Wand und ein einzelner Stiefel](10d-wachstube.webp "Die Wachstube. Das Spiel liegt noch auf dem Tisch, der Schlüsselbund auch.")

![Ausschnitt der Küche: Arbeitstisch mit Brot und Messer, ein Suppenkessel über dem Feuer, ein Backofen mit Glut und ein Korb mit Lebensmitteln](10b-kueche.webp "In der Küche kocht die Suppe, im Ofen ist noch Glut.")

![Ausschnitt des Gartens: vier Beete mit Kohl und Kräutern, ein Obstbaum, ein Brunnen, eine Wäscheleine und rechts oben ein Abort](10a-garten.webp "Der Garten mit vier Beeten, Brunnen, Wäscheleine und Abort.")

Das Programm meldete am Ende null Verstöße, und auch die elf Tests liefen durch. Beim letzten Durchsehen fiel Claude trotzdem noch etwas auf: Das Brennholz auf dem Karren sah aus wie eine Leiter. Die Pfützen wirkten wie blaue Flecken, und dem Abort fehlte die Tür. Gemeldet hatte das keine Regel.

## Zu gerade

Meine Rückmeldung begann diesmal mit „Sehr cool“, und danach kam trotzdem eine Liste. Das meiste steht im rechten Winkel. Zwei bis drei Grad Drehung würden schon reichen, damit es lebendiger wirkt. Der Weg im Garten ist zu gerade: „wo läuft man da lang, was ist festgetreten“? Dem Durchgang links sieht man den rechten Winkel ebenfalls an, der Bürgersteig ist zu knapp, und die Pflanzen über der Mauer sitzen alle auf derselben Höhe.

Gut zwanzig Minuten später war die Liste abgearbeitet. Der Weg richtet sich jetzt danach, wer hier wohin läuft: von der Küchentür zum Brunnen und weiter zur Pforte. Zu Abort, Hackklotz und Beeten führen nur Trampelpfade.

![Ausschnitt des Gartens: Ein gepflasterter Weg verläuft in Bögen zwischen vier Beeten, daneben ausgetretene Erde und eine Wäscheleine](12a-gartenweg.webp "Der Weg schwingt, an den Beeten ist die Erde ausgetreten.")

![Ausschnitt des Durchgangs: Das Pflaster zwischen Nachbardach und Hauswand hat unregelmäßige Ränder und biegt oben zur Gartenpforte ab](12c-durchgang.webp "Der Durchgang links vom Haus, jetzt mit ausgefransten Rändern.")

![Ausschnitt des Bürgersteigs: breite Steinplatten vor dem Haus, darauf ein Schleifstein mit Messern und Hocker, daneben Kisten mit Lauch und Brot](12d-buergersteig.webp "Auf dem Bürgersteig ist jetzt Platz für den Stand eines Scherenschleifers.")

Zwei Punkte ließen sich messen und wurden zu Regeln. Höchstens jedes fünfte bewegliche Teil darf genau im rechten Winkel stehen, und außerhalb der Beete stehen keine drei Nachbarpflanzen mehr in einer Reihe. Für Wege und Bürgersteig gibt es neue Fragen an Claude, etwa: Wer läuft hier wohin?

Ganz glatt ging auch das nicht. Nach der ersten Überarbeitung wirkten die Büsche hinter der Gartenmauer weiter wie aufgereiht. Dort war nur ein Viertelfeld Platz. Erst als die Karte oben ein zusätzliches Feld bekam, ließ sich das lösen.

Und dann waren da noch die Hühner. FA hat neben den Möbeln auch eine große Sammlung von Figuren, darunter ganz normale Tiere. Mein Wunsch dazu: „Zum Beispiel wäre es ja ganz cool, wenn in dem Garten hier ein paar Hühner rumlaufen würden.“ Jetzt sind es sieben, dazu eine Katze.

![Ausschnitt der rechten Gartenecke: Hühner stehen um einen Futternapf vor ihrem Stall, daneben Brunnen, Abort und Hackklotz, auf der Stufe zur Küche liegt eine Katze](12b-huehner.webp "Hühner am Napf, Katze auf der Küchenstufe.")

Tiere dürfen als Kulisse ins Bild. Menschen und Gegner kommen erst in Foundry dazu, denn dort muss man sie bewegen können.

## Fast perfekt

„Das Ganze ist übrigens fast perfekt. Der untere Kamin steht aber nicht richtig an der Wand.“ Gemeint war der in der Schreibstube.

![Ausschnitt der Schreibstube: Zwischen dem steinernen Eckkamin und der oberen Holzwand ist ein Streifen Dielen zu sehen, Schreibtisch und Teppich stehen leicht schräg](12e-kamin-mit-luft.webp "Über dem Kamin sind noch 24 Pixel Luft, gut ein Zehntel Feld.")

![Derselbe Ausschnitt: Der Eckkamin schließt oben und links direkt an die Wände an](12f-kamin-an-der-wand.webp "Derselbe Kamin, bündig in der Ecke.")

Daraus wurde Regel 25: Kamin, Herd und Ofen schließen bündig an die Wand an, Eckkamine an beide Wände. Die neue Prüfung meldete denselben Fehler sofort auch im Verhörzimmer. Dort hatte ich ihn nicht angesprochen, und auf den Bildern weiter oben ist er noch drin. Genau dafür sind die Regeln da: Ich sage es einmal, und geprüft wird es auf jeder Karte.

![Das überarbeitete Stadthaus von oben: Der Gartenweg schwingt sich an den Beeten vorbei, im Garten laufen Hühner, der Bürgersteig ist breiter, hinter der Mauer wachsen Bäume und Büsche in lockeren Gruppen](12-stadthaus-aufgelockert.webp "Das Stadthaus mit richtigem Kamin. 18 × 16 Felder, 624 Teile. Am 28. Dezember 2026 kam unten rechts eine längere Treppe mit Geländer dazu.")

24 der 25 Regeln prüft das Programm, die übrige steckt in der Bildsuche. Auf beiden Karten findet es jetzt keinen Verstoß mehr.

## Mit einer KI nachbauen

Mein Repo ist privat, aber der Anfang ist überschaubar.

### Was man braucht

- eine KI, die Dateien schreiben, Python starten und Bilder ansehen kann, bei mir Claude Code
- Python mit Pillow, für spätere Messungen dazu NumPy und SciPy
- Grafiken, die man verwenden darf

Bei FA gibt es das [Core Mapmaking Pack](https://www.forgotten-adventures.net/product/map-making/assets/core-mapmaking-pack/) kostenlos, laut Anbieter über 140.000 einzelne Bilder als PNG oder WebP. Das ist der einfachste Weg. Die Pakete für Dungeondraft, die ich benutze, bekommen nur Unterstützer auf Patreon, [ab 5 Dollar je Veröffentlichung](https://www.forgotten-adventures.net/info/) (Stand Dezember 2026). Wie viele Veröffentlichungen im Monat man bezahlt, lässt sich dort begrenzen.

### An die Bilder kommen

Ein Dungeondraft-Paket ist ein Archiv der Spiele-Engine Godot: vorn ein Inhaltsverzeichnis, dahinter die Bilder. Dieses Skript liest solche Pakete und genauso einzelne Bilder, beides aus dem Ordner `grafiken`:

```python
# grafiken.py
import io, re, struct
from pathlib import Path
from PIL import Image, ImageDraw

FELD = 200      # Pixel je Feld auf der Karte
ALLE = {}       # Pfad -> (Datei, Anfang, Länge)

for paket in Path("grafiken").glob("*.dungeondraft_pack"):
    with paket.open("rb") as f:
        f.seek(84)      # davor stehen Kennung und Version
        for _ in range(struct.unpack("<I", f.read(4))[0]):
            pfad = f.read(struct.unpack("<I", f.read(4))[0]).rstrip(b"\0").decode()
            anfang, laenge = struct.unpack("<QQ16x", f.read(32))
            if "/textures/" in pfad and pfad.endswith((".webp", ".png")):
                ALLE[pfad] = (paket, anfang, laenge)

for bild in [*Path("grafiken").rglob("*.png"), *Path("grafiken").rglob("*.webp")]:
    ALLE[bild.as_posix()] = (bild, 0, -1)

def suche(muster):
    return sorted(p for p in ALLE if re.search(muster, p))

def lade(muster):
    treffer = suche(muster)
    if len(treffer) != 1:
        raise ValueError(f"{muster}: {len(treffer)} Treffer {treffer[:5]}")
    datei, anfang, laenge = ALLE[treffer[0]]
    with datei.open("rb") as f:
        f.seek(anfang)
        bild = Image.open(io.BytesIO(f.read(laenge))).convert("RGBA")
    # In den Paketen ist ein Feld 256 Pixel breit, bei den einzelnen Bildern 200
    k = FELD / (256 if datei.suffix == ".dungeondraft_pack" else 200)
    return bild.resize((round(bild.width * k), round(bild.height * k)))

def bogen(muster, ziel):
    blatt = Image.new("RGB", (1200, 1320), "gray")
    for i, pfad in enumerate(suche(muster)[:36]):
        bild, x, y = lade(f"^{re.escape(pfad)}$"), i % 6 * 200, i // 6 * 220
        bild.thumbnail((190, 190))
        blatt.paste(bild, (x, y), bild)
        ImageDraw.Draw(blatt).text((x, y + 195), Path(pfad).stem[:32], "white")
    blatt.save(ziel)
```

`lade` bricht ab, wenn nicht genau ein Bild passt. Das erspart die Folterkette. `bogen("Chairs/Chair_Wood_Dark", "stuehle.png")` legt bis zu 36 Treffer mit Namen nebeneinander. Den Bogen sieht sich Claude an, bevor ein Teil auf die Karte kommt, und schreibt in einen Katalog, was wirklich darauf ist.

### Die erste Karte

Ein Feld ist hier 200 Pixel breit. Unter jedes Teil kommt sein eigener Umriss, dunkel und weichgezeichnet, das ist der ganze Schatten.

```python
# karte.py
from PIL import Image, ImageFilter
from grafiken import FELD, lade

BREITE, HOEHE = 6 * FELD, 5 * FELD
BODEN = "terrain/.*/Wood_Walnut_Flooring_A.webp"
TEILE = [       # Muster, x, y, Drehung in Grad
    ("/Chair_Wood_Dark_C_1x1", 510, 335, 3),
    ("/Chair_Wood_Dark_D_1x1", 700, 340, -5),
    ("/Chair_Wood_Dark_C_1x1", 600, 660, 177),
    ("/Barrel_Wood_Walnut_A_1x1", 130, 870, 20),
    ("/Table_Rectangle_Wood_Dark_B_3x2", 600, 500, -2),
    ("/Plate_Wood_Dark_Filled_A9_", 510, 450, 10),
    ("/Candelabra_Wood_Dark_A_1x1", 620, 500, 0),
]

def baue():
    karte, boden = Image.new("RGBA", (BREITE, HOEHE)), lade(BODEN)
    for x in range(0, BREITE, boden.width):
        for y in range(0, HOEHE, boden.height):
            karte.paste(boden, (x, y))
    for muster, x, y, drehung in TEILE:
        bild = lade(muster).rotate(-drehung, expand=True, resample=Image.BICUBIC)
        ebene = Image.new("RGBA", karte.size)
        ebene.paste(bild, (x - bild.width // 2, y - bild.height // 2))
        schatten = Image.new("RGBA", karte.size, (10, 8, 12, 255))
        schatten.putalpha(ebene.getchannel("A").filter(ImageFilter.GaussianBlur(12)))
        karte.alpha_composite(schatten)
        karte.alpha_composite(ebene)
    return karte.convert("RGB")

if __name__ == "__main__":
    baue().save("karte.png")
```

![Ein Holztisch mit drei Stühlen auf Dielen, darauf ein Teller und ein Kerzenständer, links unten ein Fass, alles leicht gedreht und mit weichem Schatten](11-beispiel.webp "Das kommt dabei heraus: 6 × 5 Felder, sieben Teile.")

Ausprobiert ist das mit den Paketen für Dungeondraft. Im kostenlosen Pack können Namen und Ordner anders lauten, dann müssen die Suchmuster angepasst werden.

### Die Prüfschleife

Eine Regel braucht eine Prüfung und einen Test mit eingebautem Fehler:

```python
# test_regeln.py
import unittest
from karte import BREITE, FELD, HOEHE, TEILE

HALB = FELD // 2    # ein Stuhl ist ein Feld groß, x und y nennen seine Mitte

def r01_stuhl_am_rand(teile):
    """R01: Zwischen Stuhl und Rand bleibt mindestens ein Feld frei."""
    return [t for t in teile if "Chair" in t[0]
            and min(t[1], t[2], BREITE - t[1], HOEHE - t[2]) - HALB < FELD]

class Regeln(unittest.TestCase):
    def test_karte_ist_sauber(self):
        self.assertEqual(r01_stuhl_am_rand(TEILE), [])

    def test_r01_findet_den_fehler(self):
        falsch = [("/Chair_Wood_Dark_C_1x1", 600, 80, 0)]
        self.assertTrue(r01_stuhl_am_rand(falsch))
```

Aufgerufen wird das mit `python3 -m unittest`. Gemessen wird von der Kante des Stuhls und nicht von seiner Mitte. Sonst fehlt am Ende ein halbes Feld.

Der Ablauf steht in der Anweisungsdatei im Projektordner. Bei Claude Code heißt sie `CLAUDE.md`, bei anderen Werkzeugen meist `AGENTS.md`:

```markdown
# Battlemaps

1. Vor jeder Karte `regeln.md` und `katalog.md` lesen.
2. Unbekannte Teile erst auf einem Bilderbogen ansehen, dann in den Katalog eintragen.
3. Karte bauen, Tests laufen lassen, Verstöße beheben.
4. Das fertige Bild ansehen, auch vergrößert. Wozu dient jedes Teil? Kommt man an jeden Platz?
5. Erst dann die Karte zeigen und offene Schwächen nennen.
6. Jede Rückmeldung mit Datum und Anlass in `regeln.md` eintragen.
   Was messbar ist, bekommt eine Prüfung und einen Test mit eingebautem Fehler.
```

### Der Auftrag

Dieser Auftrag ist aus dem fertigen Projekt abgeleitet und so nicht am Stück erprobt. Die drei Skripte von oben legt man am besten gleich mit in den Ordner.

```prompt
Bau mir ein Werkzeug, das Battlemaps fürs Rollenspiel aus vorhandenen Grafiken zusammensetzt. Eine Karte ist ein Python-Skript, heraus kommt ein Bild. Die Grafiken liegen im Ordner grafiken/, die Skripte grafiken.py, karte.py und test_regeln.py sind der Anfang.

Einrichten
- Lege regeln.md, katalog.md und geschmack.md an. In regeln.md steht jede Regel mit Datum und Anlass, in katalog.md, was auf einem Teil wirklich zu sehen ist, in geschmack.md, was mir gefällt.
- Lege die Anweisungsdatei mit dem Ablauf unten an.

Regeln für Grafiken
- Eine Suche muss genau ein Teil treffen. Sonst bricht sie ab und nennt die Treffer.
- Verlass dich nicht auf Dateinamen. Sieh dir jedes neue Teil auf einem Bilderbogen an und trag es in den Katalog ein.
- Teile mit Folter, Blut oder Verfall nur, wenn die Karte sie ausdrücklich nennt.
- Ecken, Türen und Fenster sind eigene Bauteile und keine übereinandergelegten Streifen.

Regeln für Räume
- Jedes Teil hat einen Zweck, und man kommt an jeden Platz.
- An den Wänden steht viel, die Mitte bleibt frei für Spielfiguren.
- Bewegliche Teile sind leicht gedreht. Fast nichts steht genau im rechten Winkel.
- Wege führen dorthin, wo jemand läuft.
- Alles, was an eine Wand gehört, schließt bündig an.

Ablauf bei jeder Karte
1. Regeln und Katalog lesen.
2. Karte bauen und Tests laufen lassen, bis kein Verstoß übrig ist.
3. Das ganze Bild ansehen, danach heikle Stellen vergrößert. Null Verstöße heißt nicht, dass die Karte stimmt.
4. Erst dann zeigst du sie mir und nennst offene Schwächen.
5. Aus meiner Kritik wird eine Regel. Was messbar ist, bekommt eine Prüfung und einen Test mit absichtlich eingebautem Fehler. Danach laufen alle Karten noch einmal durch.

Fang mit einer Küche an, 6 × 5 Felder, mit Herd, Arbeitstisch und Vorräten. Zeig mir zuerst Bilderbögen der Teile, die du nehmen willst.
```

### Die Reihenfolge

1. Die Grafiken in den Ordner legen und einen Bilderbogen erzeugen.
2. Das Beispiel von oben bauen, bis das Bild stimmt.
3. Einen kleinen Raum bauen lassen und kritisieren.
4. Aus der Kritik Regeln machen und denselben Raum noch einmal bauen.
5. Einen zweiten, ganz anderen Raum bauen. Erst dabei zeigt sich, ob die Regeln etwas taugen.
6. Danach größer werden.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Eine Folterkette statt eines Vorhangs | der erste Treffer der Suche wurde genommen | genau ein Treffer |
| Anrichten mit Spinnweben | der Dateiname verriet es nicht | Katalog nach Ansehen |
| Stufen und Lücken an den Mauerecken | Wände aus übereinandergelegten Streifen | eigene Bauteile |
| Null Verstöße und trotzdem 17 Mängel | die Prüfung kennt nur, was schon einmal auffiel | das ganze Bild ansehen |
| Stühle an der Wand, an die niemand herankommt | der Raum war zu klein | erst Platz messen, dann stellen |
| Alles sah aufgeräumt und starr aus | Teile im rechten Winkel und leere Wände | leicht drehen, Wände füllen |

### Die Prüfliste

- Die Tests finden jeden absichtlich eingebauten Fehler.
- Eine Suche nach „Chair“ bricht ab und zeigt die Treffer.
- An jeden Sitz kommt man von der Tür aus heran.
- Türen, Fenster und Öfen sitzen in oder an der Wand.
- Auf der vergrößerten Karte ist nichts, was man nicht erklären kann.
- Nach einer neuen Regel sind auch die alten Karten noch einmal geprüft.

### Rechte

Die Grafiken gehören nicht in ein öffentliches Repo, auch die kostenlosen nicht. Eigene Karten darf man nach der [Lizenz von FA](https://www.forgotten-adventures.net/info/) zeigen, solange sie für alle kostenlos sind und FA mit Link genannt wird. Wer damit Geld verdienen will, braucht eine andere Lizenz. Fertige Karten von FA sind davon ausgenommen. Sie nachzubauen ist eine gute Übung, zum Veröffentlichen nimmt man besser einen eigenen Grundriss.

## Was noch fehlt

Zwischen dem ersten Entwurf aus FA-Grafiken und dem überarbeiteten Stadthaus lagen gut vier Stunden. Ein fertiges Werkzeug ist das noch nicht.

- Eine Datei für Dungeondraft gibt es nicht. Ich hätte gern die Möglichkeit, die Karten dort nachzubearbeiten.
- Auch der Export nach Foundry fehlt noch. Bisher kommt nur ein Bild heraus, ohne Wände und Türen für den Spieltisch.
- Im Stadthaus haben Flur und Kammer viel leeren Boden. Das ist praktisch für die Tokens, sieht aber etwas karg aus.
- Die Regeln erkennen Fehler, aber keinen Geschmack. Was mir gefällt, steht deshalb in einer eigenen Liste. Ob das bei neuen Karten hilft, muss sich erst zeigen.
- Die Regeln stammen aus einer Gaststube und einem Stadthaus. Wie es bei einem Wald oder einer Höhle aussieht, ist offen.

Und ein Haus hat ja nicht nur ein Erdgeschoss. Der Keller und das Obergeschoss sind noch nicht gebaut …

## Zu den Bildern

Die Karten ab der Gaststube wurden mit Grafiken von [Forgotten Adventures](https://www.forgotten-adventures.net/) gebaut, auch die Tiere stammen von dort (*maps were created using assets and tokens from Forgotten Adventures*). Mit FA habe ich nichts zu tun, und niemand dort hat diese Karten geprüft oder empfohlen. Die echte Gaststube folgte einem Ausschnitt der „Hearthside Tavern“ von FA und ist hier nicht zu sehen. An ihrer Stelle steht ein nachgestellter Schankraum mit eigenem Grundriss. Auch Verhörzimmer und Stadthaus haben einen eigenen Grundriss. Wachstube und Krypta verwenden die Grafiken aus Dungeondraft.

**Die Bilder in diesem Beitrag stehen deshalb nicht unter CC BY 4.0**, anders als die übrigen Inhalte dieser Seite. Für Grafiken und Figuren gilt die [Lizenz von Forgotten Adventures](https://www.forgotten-adventures.net/info/). Bitte nicht ausschneiden und weiterverwenden.
