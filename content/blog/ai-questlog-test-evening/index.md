---
title: "Hier hat keiner geklopft"
kurz: "Eine KI schreibt das Questlog"
date: 2026-12-27
draft: false
description: "Zwei erfundene Spielabende zeigen, ob eine KI aus einem Transkript eine lesbare Erzählung macht. Mit Foundry VTT ausprobiert, brauchbar auch ohne."
tags: ["foundry-vtt", "rollenspiel", "questlog", "llm", "prompting", "erfahrungsbericht"]
categories: ["Karten und Bilder", "Lernen und Spielen"]
featured_image: "pizzabote-1733.webp"
---

{{< callout type="warning" title="Spoilerwarnung für meine Spieler" >}}
Wer mit mir HeXXen 1733 spielt, hört hier besser auf. Der Testabend beruht auf der Idee für unser erstes Abenteuer.
{{< /callout >}}

„Geht weg“, ruft eine Frau hinter der Tür. „Hier hat keiner geklopft.“ Dabei hat der Kaplan gerade geklopft.

Der Satz stand in einem Questlog, das eine KI aus dem Transkript eines Spielabends geschrieben hat. Sie hat dabei nichts falsch gemacht, und verstanden habe ich die Stelle trotzdem nicht.

## Ein Abend, den es nie gab

Mein [Modul für Foundry](/blog/foundry-voice-video-transcript/) nimmt den Spielabend auf und macht daraus ein Transkript. Das liest hinterher allerdings kein Mensch, denn darin steht jeder Würfelwurf und jede Pizzabestellung. Aus dem Transkript soll deshalb ein Questlog werden: eine Erzählung, in der nur vorkommt, was die Charaktere erlebt haben.

Um das auszuprobieren, braucht man einen Spielabend, und ich hatte gerade niemanden zum Testen. Also hat sich Claude Code zwei kurze Abende ausgedacht, mit den Charakteren aus meiner Kampagne und in genau der Form, in der auch ein echtes Transkript ankommt.

Das hat einen Vorteil, den ein echter Abend nicht hat. Man weiß vorher, was herauskommen muss, und kann Fallen einbauen.

| Im Transkript | Im Questlog |
|---|---|
| „Die Burg“ und „Kleinzimmer“, falsch gehört | Dieburg und Klein-Zimmern |
| Pizza mit Salami, zusammen 27 Euro | nichts davon |
| „Null Erfolge. Super.“ | der Tote hört nicht zu |
| am zweiten Abend „das Ding noch in der Tasche“ | der Schlüssel vom ersten Abend |

Die schwierigste Falle steckt im Wissen der Spielleitung. Das Modell bekommt rund 90 Seiten über die Welt, die Orte und die Personen mit, damit es Namen und Anspielungen versteht. Die Spieler dürfen diese Seiten nicht sehen. Das Modell soll sie also kennen und nichts daraus erzählen.

## Das günstige Modell verrät etwas

Geschrieben haben Claude Sonnet 5.6 und Mistral Large 4, jedes Modell beide Abende. Namen, Pizza und Würfel waren für keinen von beiden ein Problem.

Beim Geheimhalten schon. Mistral beschrieb, was der Hexenkommissar trägt, und nannte seinen vollen Namen. Beides stand nur auf einer gesperrten Seite. Es ließ außerdem den Streit in der Gruppe weg, und gerade der macht so einen Abend ja aus. Claude hat nichts verraten und den Streit behalten.

Dafür kostete Mistral rund 3 Cent je Abend, Claude rund 13 Cent. Das ist gut das Vierfache und trotzdem weniger als ein Stück Pizza.

Einen Haken hat der Vergleich: Claude hat den Test geschrieben, die Texte geprüft und gewonnen. Gelesen habe ich sie aber auch selbst, und mein Urteil war dasselbe.

## Zu brav

HeXXen 1733 will Kino sein, eher Sleepy Hollow als Geschichtsunterricht. Der erste Text von Claude war gut, aber die Stimmung fehlte mir.

Der Grund lag in unseren eigenen Anweisungen. Auf einer Seite stand, der Ton solle düster sein, mit Wetter, Licht und Geräuschen. Weiter unten stand, das Modell dürfe nichts erfinden, auch kein Wetter, kein Licht und keine Geräusche. Es hat sich an das Verbot gehalten.

Jetzt darf es Nebel und Pulverdampf dazugeben, wenn die Spielleitung das für ihre Welt erlaubt. Was passiert ist, wer getroffen hat und wer was entschieden hat, bleibt fest. Danach las sich der Schuss vom Glockenturm so:

> Freie Sicht. Ein Blitz, ein Donnerschlag, beißender Pulverdampf. Die Kugel traf mitten in die Brust. Der Müller blieb stehen. Er sah an sich hinunter. Und ging weiter.

## Die Frau hinter der Tür

Blieb noch die Tür. In dem Dorf klopft nachts ein Toter an die Häuser. Der Kaplan klopft und sagt, wer er ist, und die Frau streitet sofort ab, dass der Tote bei ihr war. Danach hatte noch niemand gefragt, sie verrät sich also selbst.

Am Tisch wäre das jedem klar. Auf dem Papier klopft einer, und jemand antwortet, dass keiner geklopft hat.

![Gezeichnete Nachtszene: Ein Pizzabote in roter Jacke hält einer Frau in Haube und Schultertuch einen dampfenden Karton hin, sie steht mit abwehrender Hand in der Tür ihres Fachwerkhauses, links parkt ein Motorroller im Nebel](pizzabote-1733.webp "Bestellt hat sie nichts. Das Bild ist mit FLUX 3.1 erzeugt.")

Der erste Versuch war eine Regel: Schreib für Leser, die nicht dabei waren, und mach klar, worauf sich ein Satz bezieht. Das klingt vernünftig und hat an dieser Stelle nichts geändert.

Der Satz stand wieder wörtlich da.

Der zweite Versuch war ein Beispiel. Ein Gast legt Münzen auf den Tresen, und der Wirt sagt: „Hier hat keiner bezahlt.“ Er meint einen Verschwundenen, nach dem noch niemand gefragt hat. Dazu kam die Anweisung, jede wörtliche Rede auf solche Verwechslungen zu prüfen. Jetzt steht im Questlog:

> „Geht weg“, sagte schließlich eine Frau. Noch ehe jemand nach nächtlichem Klopfen gefragt hatte, beteuerte sie, hier habe keiner geklopft.

Zugegeben, das Beispiel ist der Tür sehr ähnlich, und es war ein einziger Lauf. Ob das Modell auch andere Missverständnisse findet, weiß ich noch nicht.

Etwas verloren ging auch. Am Tisch sagt einer, als der Tote auf ihn zugeht: „Zu mir also. Na toll.“ In der neuen Fassung steht nur noch, dass ihm das nicht gelegen kam.

## Auch ohne Foundry

Foundry liefert hier das Transkript und nimmt den fertigen Text als Seite im Journal auf. Alles dazwischen geht mit jedem Mitschnitt, auch mit dem einer Vereinssitzung. Auch dort versteht hinterher keiner mehr, was mit „das machen wir wie beim letzten Mal“ gemeint war.

Bei den [Battlemaps](/blog/battlemaps-claude-code/) wird aus meiner Kritik eine Regel mit einem Test. Bei einem Text kann kein Programm messen, ob eine Stelle verständlich ist. Da hilft nur lesen.

## Mit einer KI nachbauen

Das ist ein kleines Vorhaben, denn es braucht nur Text. Foundry ist dafür nicht nötig.

### Was man braucht

- ein Transkript mit Namen, das echte darf später kommen
- eine Seite darüber, wer erzählt und in welchem Ton
- die Namen von Personen und Orten in der richtigen Schreibweise
- bei echten Aufnahmen das Ja von allen, auch dafür, dass der Text an einen Anbieter geht

### Der Auftrag

Er ist aus dem jetzigen Stand abgeleitet und so nicht am Stück erprobt.

```prompt
Schreib eine Anweisung für ein Sprachmodell, das aus dem Transkript einer Rollenspielrunde eine Erzählung macht, und prüfe sie an einem erfundenen Abend.

Testabend
- Erfinde ein kurzes Transkript mit den Charakteren aus [Datei]. Es soll klingen wie am Tisch, mit Nebengesprächen, Würfeln und Pausen.
- Bau Fallen ein: falsch gehörte Namen, Anspielungen auf einen früheren Abend, einen Streit in der Gruppe und einen Satz, der ohne Zusammenhang missverständlich ist.
- Leg vorher eine Liste an, was im Ergebnis stehen muss und was nicht vorkommen darf. Zeig sie mir.

Erzählung
- Ton und Erzähler stehen auf einer eigenen Seite, die ich selbst ändern kann.
- Ereignisse, Treffer, Funde und Entscheidungen bleiben, wie sie waren. Wetter, Licht und Geräusche darf das Modell nur ergänzen, wenn meine Seite es erlaubt.
- Schreib für Leser, die nicht dabei waren. Gib dem Modell dazu ein Beispiel für einen missverständlichen Satz und seine verständliche Fassung.

Geheimes Wissen
- Trenn, was die Spieler wissen dürfen, von dem, was nur die Spielleitung weiß. Aus dem zweiten Teil wird nichts erzählt.
- Such im Ergebnis gezielt nach Einzelheiten, die nur im geheimen Teil stehen.

Prüfung
- Lass zwei Modelle denselben Abend schreiben und vergleiche beide mit deiner Liste.
- Nenn mir vor jedem Lauf die geschätzten Kosten und danach die echten. Kostenpflichtige Läufe startest du erst nach meinem Ja.
- Zeig mir die ganzen Texte. Ob sie gut sind, entscheide ich.
```

### Die Reihenfolge

1. Den Testabend und die Liste schreiben.
2. Zwei Modelle vergleichen.
3. Den Ton einstellen.
4. Selbst lesen und jede unklare Stelle melden.
5. Erst dann ein echter Abend.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Gesperrtes stand im Text | das Modell hielt sich nicht an die Regel | gezielt danach suchen |
| Die Stimmung fehlte | zwei Anweisungen widersprachen sich | Ausmalen auf der eigenen Seite erlauben |
| Ein Dialog war unverständlich | der Satz war wörtlich übernommen, und eine allgemeine Regel dagegen half nicht | ein Beispiel mitgeben |
| Die Kosten waren falsch geschätzt | Claude zerlegt den Text in mehr Token als angenommen | echte Kosten nennen |

Für einen vollen Abend mit vier Stunden rechnet das Modul jetzt mit 45 statt 36 Cent.

### Die Prüfliste

- Alle Namen stimmen.
- Würfel, Technik und Pizza kommen nicht vor.
- Jede Entscheidung steht drin, auch die umstrittene.
- Nichts stammt aus dem geheimen Teil.
- Jemand, der nicht dabei war, versteht jeden Dialog.

### Was es nicht kann

Eine Anweisung ist kein Schloss. Was das Modell zu lesen bekommt, kann es auch erzählen, und deshalb lese ich jedes Questlog, bevor die Spieler es sehen.

Ein echter Abend ist außerdem länger und viel wirrer als ein erfundener. Der steht noch aus …
