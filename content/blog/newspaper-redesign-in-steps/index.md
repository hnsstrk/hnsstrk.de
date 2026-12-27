---
title: "Umbau in kleinen Schritten"
kurz: "Neuer Aufbau für die Zeitung"
date: 2026-12-27
draft: false
description: "Meine KI-Zeitung bekommt einen neuen Aufbau. Dazu gehören 15 Farbentwürfe, neue Schreibregeln und ein Plan mit 13 Schritten bis März."
tags: ["webdesign", "claude-code", "ki-agenten", "farbe", "hugo", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
featured_image: "alle-farben.webp"
---

Am 26. Dezember bekam die [Lage am Morgen](https://news.hnsstrk.de/) ein [neues Layout](/blog/newspaper-layout-redesign/). Einen Tag später habe ich mit dem nächsten angefangen.

Der Satz war danach in Ordnung, der Aufbau noch nicht. Auf dem Telefon kamen erst der Zeitungskopf, neun Menüpunkte, mehrere Hinweise und die Einordnung. Die erste Meldung stand knapp drei Bildschirmhöhen tief. Eine Übersicht, was an dem Tag überhaupt in der Zeitung steht, gab es nicht.

Claude Code hatte dafür einen Plan mit kleinen Verbesserungen übers ganze Jahr. Den habe ich abgelehnt. Ich wollte zuerst einen neuen Entwurf sehen und danach überlegen, wie man dorthin kommt.

## Fünf Gutachter

Fünf KI-Agenten haben sich Tageszeitung und Wochenblatt angesehen, jeder mit einem eigenen Gebiet: Leserführung, Ergonomie, Webdesign, Navigation und das Wochenblatt. Von mir kamen die Vorgaben:

- Die Tagesausgabe steht vorn.
- In den Ausgaben gibt es keine Bilder.
- Die Seite muss auch bei miesem Empfang schnell da sein.
- Sie muss auf Telefon, Tablet und Rechner funktionieren.
- Was am Ende gilt, wird als Regel aufgeschrieben.

Entworfen wurde an echten Ausgaben. Der erste Versuch zeigte einen ruhigen Sonntag mit 12 Meldungen, und damit sieht fast jede Seite gut aus. Am 16. Dezember waren es 41. Seitdem muss jeder Entwurf auch diesen Tag aushalten.

Von der gedruckten Zeitung entfernt sich der neue Aufbau. Eine Zeitungsseite lebt von Fotos und verschieden großen Artikeln, und beides gibt es hier nicht. Die Reihenfolge soll künftig so aussehen: Schlagzeile, Hinweis auf die KI, alle Titel des Tages, Einordnung, Meldungen mit ihren Belegen.

![Die Tagesausgabe am Rechner zweimal nebeneinander: links Zeitungskopf mit neun Menüpunkten, Einordnung und Randspalte, rechts flacher Kopf mit fünf Punkten, große Schlagzeile, Hinweiskasten und eine Liste der Meldungen](vorher-ziel-pc.webp "Links die Ausgabe vor dem Umbau, rechts das Ziel")

## Fünfzehn Farben

Mit dem Aufbau war ich schnell einverstanden, mit den Farben nicht. Das erste dunkle Theme ging gar nicht. Hell und dunkel sahen aus wie zwei verschiedene Seiten, und im Dunkeln lag ein grünlicher Schleier über allem.

Also noch einmal von vorn, diesmal mit einer Recherche dazu, welche Farbe für was steht. Eine [Studie mit 4.598 Personen aus 30 Ländern](https://helda.helsinki.fi/server/api/core/bitstreams/9c8b18e0-3848-43f5-838b-5035438cfd12/content) hat danach gefragt, 219 davon aus Deutschland. Rot verbinden hier rund drei Viertel mit Wut, Schwarz die meisten mit Trauer. Blau und Türkis wecken Interesse und kaum Angst. Gefragt wurde allerdings nach Farbwörtern. Ob eine blaue Webseite jemanden beruhigt, steht dort nicht.

Die nächste Runde war deshalb blau und petrol, auf warmem Papierton. Das passte überhaupt nicht zusammen. Den Grund fanden die Agenten in den Regeln bekannter Farbsysteme: Das Grau soll [zur Hauptfarbe passen](https://www.radix-ui.com/colors/docs/palette-composition/composing-a-palette), und zu Blau gehört ein kühles Grau. In der dritten Runde kamen Grund, Schrift und Linien aus derselben Farbfamilie.

Danach wollte ich alle Entwürfe nebeneinander sehen, und dazu einen, den bis dahin niemand vorgeschlagen hatte: neuer Aufbau, alte Farben.

![Fünfzehn nummerierte Entwürfe derselben Seite, jeweils links hell und rechts dunkel, von Papier und Tinte über Ochsenblut, Stahlblau und Nachtblau bis zu mehreren Fassungen in Petrol](alle-farben.webp "Alle Entwürfe, jeweils hell und dunkel")

Es ist die Nummer 1 geworden. Nach drei Farbrunden bleiben die Farben also erst einmal fast, wie sie waren. Die neue Aufteilung ist mir wichtiger, und eine andere Farbe lässt sich später immer noch einsetzen.

Etwas neutraler ist der Hintergrund trotzdem geworden. Der alte Ton hatte einen Stich ins Rötliche.

![Drei Fassungen derselben Seite auf dem Telefon, von links nach rechts wird der Hintergrund weniger rötlich und etwas grauer](hintergrund.webp "Links der alte Ton, rechts der neue. Die mittlere Fassung war der Vorschlag von Claude")

## Die Texte

Ein neuer Aufbau hilft wenig, wenn die Meldungen selbst schwer zu lesen sind. Auch das haben Agenten untersucht, an drei Ausgaben vom Dezember. Jede Meldung wurde genau einmal geschrieben, und 80 von 87 Texten gingen danach unverändert in die Zeitung.

Unter den Meldungen steht, warum sie wichtig sind. In 34 von 75 Fällen stand dort nur, dass etwas etwas „betrifft“. Ein Beispiel vom 22. Dezember:

> Der Einsatz betrifft die Präsenz verbündeter Kräfte an der Ostflanke.

Falsch ist das nicht, aber danach weiß man auch nicht mehr. Die neuen Regeln verlangen eine Folge, den bisherigen Stand oder den nächsten Schritt. Geben die Quellen das nicht her, entfällt die Zeile.

Bei der Einordnung am Anfang der Ausgabe lag es an den Regeln selbst. Sie sollte den Tag deuten und zugleich jede Gruppe und jeden Krieg erwähnen. Herausgekommen ist eine Aufzählung. Jetzt behandelt sie zwei oder drei Vorgänge, mit einer Notiz vorher und einmal Gegenlesen danach.

Ob das besser ist, hat bei 14 Meldungen ein Modell im Blindvergleich beurteilt. Es wusste nicht, welche Fassung neu war, und wählte sie in 12 Fällen. Eine Probe ging daneben: Die neue Fassung nannte einen Toten, die Quelle insgesamt acht. Diese Zahl stand nur im Vorspann, und den hatte das Modell im Versuch nicht bekommen. Für Opferzahlen gibt es jetzt eine eigene Regel.

Verworfen ist dagegen der Schlussredakteur, ein zusätzlicher Lauf nur für die Sprache. Ohne die Quellen konnte er bloß kürzen, und bei 8 von 14 Meldungen ließ er die Begründung ganz weg.

Die neuen Regeln gelten ab der Ausgabe vom 28. Dezember. Wie sie sich im täglichen Betrieb machen, weiß ich noch nicht.

## Der Plan

Alles auf einmal umzustellen, wäre schneller gegangen. Mir war es lieber, immer nur ein kleines Stück zu ändern. So bleibt die Zeitung für die Leser dieselbe, und wenn etwas nicht stimmt, weiß man, woran es liegt. Dafür ist die Seite gut zwei Monate lang eine Mischung aus alt und neu.

| Nr. | Termin | Schritt |
|---|---|---|
| 1 | 27. Dezember, fertig | Ein Hinweis auf die KI statt vier |
| 2 | 27. Dezember, fertig | Flacher Kopf, fünf Menüpunkte, geordneter Fuß |
| 3 | 27. Dezember, fertig | „Warum es wichtig ist“ abgesetzt |
| 4 | 4. Januar | Das Wochenblatt zieht in die Zeitung |
| 5 | 9. Januar | Alle Titel des Tages vor der Einordnung |
| 6 | 16. Januar | Neuer Titelblock mit Hinweiskasten und Sprungleiste |
| 7 | 23. Januar | Belege neben der Meldung, Appendix zugeklappt am Ende |
| 8 | 30. Januar | Einordnung auf eigener Fläche |
| 9 | 6. Februar | Neue Schrift |
| 10 | 13. Februar | Die Startseite ist die Tagesausgabe |
| 11 | 20. Februar | Wochenausgabe im neuen Aufbau |
| 12 | 27. Februar | Märkte und Archiv |
| 13 | 6. März | Themen und Erklärseiten |

Jeder Schritt läuft gleich ab. Claude baut ihn und prüft ihn an einer ruhigen, einer vollen und einer alten Ausgabe. Dann bekomme ich Bilder von vorher und nachher, und erst nach meiner Zusage geht er online. Gebaut werden höchstens zwei Schritte im Voraus, weil jede Rückmeldung die folgenden ändern kann.

## Drei Schritte an einem Tag

Eigentlich sollte es am 2. Januar losgehen. Der erste Schritt war aber gleich fertig, und so lange wollte ich nicht warten. Am 27. Dezember gingen noch drei Schritte online.

Das Menü hat jetzt fünf Punkte: Heute, Woche, Themen, Märkte und Archiv. Wie die Zeitung entsteht, steht im Fuß. Auf dem Telefon beginnt die Schlagzeile nach 111 statt 290 Bildpunkten.

![Zwei Telefonansichten derselben Ausgabe: links ein hoher Zeitungskopf mit neun Menüpunkten, rechts ein flacher Kopf mit fünf Punkten in einer Zeile](kopf-telefon.webp "Vorher und nachher, noch mit dem alten Hintergrund")

Dass eine KI die Zeitung ohne menschliche Prüfung schreibt, stand in jeder Ausgabe viermal. Aufgefallen waren mir zwei. Einer reicht.

Erledigt ist dabei auch ein offener Punkt aus dem [letzten Beitrag](/blog/newspaper-layout-redesign/). Das Stylesheet ging mit 64 KB unkomprimiert hinaus. Jetzt steht es verkleinert in der Seite und wird mit ihr komprimiert. Die Ausgabe vom 27. Dezember überträgt beim ersten Aufruf 41 statt 94 KB.

Im dritten Schritt wurde der Kasten unter den Meldungen aufgeteilt. Bisher standen darin die Begründung, der Stand und die Belege, und alles sah gleich aus. Jetzt hat nur noch die Begründung eine Fläche.

![Dieselbe Meldung zweimal: links ein Kasten mit „Warum es wichtig“, „Stand“ und „Belege“, rechts eine Fläche nur für „Warum es wichtig ist“, darunter Stand und Belege ohne Kasten](warum-es-wichtig-ist.webp "Links ein Kasten für alles, rechts nur noch die Begründung auf eigener Fläche")

Vor dem Umstellen hat ein Skript alle 187 Ausgaben verglichen. Geändert hat sich nur die Darstellung, die Texte sind dieselben.

## Mit einer KI nachbauen

Der Auftrag passt zu einer Seite, die schon läuft und Leser hat.

### Was man braucht

- eine Seite, deren Vorlagen man ändern kann
- eine KI, die Dateien ändern und Bildschirmfotos im Browser machen kann
- echte Inhalte, auch die vom vollsten Tag
- eine Versionsverwaltung, damit sich jeder Schritt zurücknehmen lässt

### Der Auftrag

Er ist aus dem fertigen Ergebnis abgeleitet und nicht am Stück erprobt.

```prompt
Plane den Umbau meiner Webseite [Adresse] und setz ihn in kleinen Schritten um. Frag nach, bevor du etwas installierst. Online geht nichts ohne meine Zusage.

Bestand
- Lass die Seite getrennt begutachten: Leserführung, Ergonomie, Webdesign, Navigation. Jeder Befund braucht eine Messung oder eine Fundstelle.
- Miss am Telefon, wie weit man bis zum ersten eigentlichen Inhalt scrollt.

Entwurf
- Entwirf mit echten Inhalten, einmal mit wenig und einmal mit sehr viel Stoff.
- Zeig mir auch eine Fassung mit neuem Aufbau und den heutigen Farben.
- Bei Farben kommen Grund, Schrift, Linien und Akzent aus einer Farbfamilie. Hell und dunkel müssen als dieselbe Seite zu erkennen sein.
- Leg mir alle Entwürfe nummeriert nebeneinander vor, hell und dunkel, bevor ich entscheide.

Plan
- Teil den Weg zum gewählten Entwurf in Schritte, die jeder für sich fertig aussehen und sich einzeln zurücknehmen lassen.
- Schreib zu jedem Schritt den Termin, die Änderung und was ich vorher entscheiden muss.
- Bau höchstens zwei Schritte im Voraus.

Jeder Schritt
- Prüfe an einer ruhigen, einer vollen und einer alten Seite, auf Telefon und Rechner, hell und dunkel.
- Vergleiche automatisch, ob die Texte auf allen Seiten gleich geblieben sind.
- Zeig mir Bilder von vorher und nachher und warte auf meine Zusage.
- Schreib danach auf, welche Regel ab jetzt für alle Seiten gilt.
- Sag mir, welche Geräte und Browser du nicht geprüft hast.
```

### Die Reihenfolge

1. Den Bestand messen und begutachten lassen.
2. Den Aufbau entwerfen, noch in den alten Farben.
3. Farben vergleichen, wenn der Aufbau steht.
4. Den Plan in Schritte teilen.
5. Mit einem kleinen Schritt anfangen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Der erste Entwurf war zu optimistisch | gezeigt wurde ein ruhiger Sonntag | auch mit sehr viel Stoff entwerfen |
| Hell und dunkel sahen aus wie zwei Seiten | der Kopf war hell kräftig und dunkel fast unsichtbar | beide müssen als dieselbe Seite zu erkennen sein |
| Blau passte nicht zum Papierton | kühler Akzent auf warmem Grund | alles aus einer Farbfamilie |
| Drei Farbrunden, dann doch die alten Farben | die naheliegende Fassung fehlte | neuer Aufbau mit den heutigen Farben |

### Die Prüfliste

- Der erste Inhalt steht auf dem Telefon höher als vorher.
- Nichts rollt seitwärts, auch nicht auf schmalen Telefonen.
- Die Texte aller alten Seiten sind unverändert.
- Alle Links in Menü und Fuß führen ans Ziel.
- Für jeden fertigen Schritt ist die Regel aufgeschrieben.

### Was es nicht kann

Die Gutachter sind Sprachmodelle in verschiedenen Rollen. Echte Leser hat niemand gefragt. Und welcher Entwurf einem gefällt, muss man am Ende selbst entscheiden.

## Was noch offen ist

Drei Dinge entscheide ich erst kurz vor dem jeweiligen Schritt: ob Georgia als Schrift bleibt, wie viele Begriffe im Text markiert werden und ob die Startseite wirklich gleich die Tagesausgabe zeigt. Auch das kleine Symbol im Browser-Tab trägt noch den alten Papierton.

Auf einem echten Telefon und unter Windows ist der neue Aufbau noch nicht geprüft. Und nach dem 6. März geht es dann vielleicht doch noch einmal um die Farbe …
