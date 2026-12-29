---
title: "Eine KI soll so schreiben wie ich"
date: 2026-12-29
draft: true
description: "Die Texte auf dieser Seite formuliert eine KI. Damit sie nach mir klingen, hat sie mein altes Blog ausgemessen. Was dabei herauskam und warum Regeln allein nicht reichen."
tags: ["claude-code", "skill", "schreibstil", "blog", "anleitung"]
featured_image: ""
categories: ["Schreiben und Aufgaben"]
series: ["Claude Code"]
---

Mein erstes Stilprofil hatte einen klaren Befund: Ich schreibe Sätze mit sechs Wörtern, und „weil“ kommt bei mir nicht vor. Claude Code hatte dafür ausgewertet, was es von mir kannte, und das waren vor allem Aufträge an Claude Code. So redet man mit einem Werkzeug. Einen Beitrag möchte so niemand lesen.

Die Texte hier schreibt eine KI aus meinen Notizen und Arbeitsprotokollen. Nach mir klingen sollen sie trotzdem. Aber woher weiß ein Programm, wie das klingt?

<!--more-->

## Texte von vor der KI

Von 2007 bis 2018 hatte ich ein Blog. Die Beiträge liegen heute in meiner Notizsammlung, 272 Stück, geschrieben lange vor jedem Sprachmodell. Im August hat Claude Code sie ausgewertet.

In den Dateien steckte allerdings nicht nur Text von mir, denn unter vielen Beiträgen standen noch die Kommentare der Leser, dazu Fehlermeldungen einer Datenbank und Antworten, die ich irgendwo hineinkopiert hatte. Ungefähr ein Siebtel der Wörter stammte von anderen, und der erste Durchgang fand nur einen Teil davon. Ohne Aufräumen hätte die KI also gelernt, wie meine Leser schreiben.

Übrig blieben 32.000 Wörter, und die widersprachen dem ersten Profil fast überall. Der mittlere Satz hat dort elf bis dreizehn Wörter, „jedoch“ kommt 57-mal vor. Auch „völlig“ und „total“ stehen da, oft im Scherz. Das alte Profil hätte sie als Übertreibung gestrichen, und den Witz gleich mit.

## Ein Satz, der allein steht

Am deutlichsten war etwas, wonach niemand gesucht hatte: Jeder dritte Absatz in meinem alten Blog besteht aus einem einzigen Satz. Erst kommt eine längere Schilderung, danach steht zum Beispiel nur noch „Nichts hilft.“

Als Regel taugt das kaum. Sagt man einer KI, sie solle einzelne Sätze als Pointe setzen, dann setzt sie Pointen, und zwar überall. Deshalb liegen neben den Regeln echte Stellen aus dem Blog, und die liest Claude Code vor jedem Text. Widersprechen sich Regel und Beispiel, gilt das Beispiel. Im Dezember kam noch ein Satz dazu: Gibt die Sache keinen Witz her, steht auch keiner da.

Das Ganze ist ein Skill, also ein Paket aus Anweisungen, das Claude Code bei Bedarf lädt. Es unterscheidet zwischen Beiträgen, E-Mails und Produktbewertungen, denn eine E-Mail soll höflich bleiben, auch wenn sie nach mir klingt.

## Nach mir klingen und nicht nach Maschine

Ein Text kann alle meine Eigenheiten haben und trotzdem künstlich wirken. Dafür gibt es eine zweite Gruppe von Regeln. Viele davon stammen aus einem [frei verfügbaren Skill](https://github.com/LOGIN-TB/claude-skills), der die Listen der Wikipedia zu typischen KI-Mustern auswertet. „Dient als“ statt „ist“ gehört dazu, das „nicht nur, sondern auch“ und die Aufzählung, bei der jeder Punkt mit einem fetten Schlagwort anfängt.

Zweimal kamen sich beide Gruppen in die Quere. Auf der Liste der Modewörter stand „beleuchten“, und genau das benutze ich im alten Blog selbst. Ich habe es behalten. Auch der Gedankenstrich gilt vielen als sicheres Zeichen für einen KI-Text, bei mir war er vorher schon da.

Zwei kleine Programme prüfen am Ende jeden Entwurf. Das eine sucht verbotene Wendungen, das andere misst die Länge der Sätze. In einem Vorgänger steckte ein schöner Fehler: Eine der Prüfungen brach jedes Mal mit einer Fehlermeldung ab, und die Zeile dahinter schrieb trotzdem „OK“. Monatelang war jeder Text in Ordnung. Seitdem muss jede Prüfung erst einmal bei einem absichtlich falschen Text anschlagen.

## Zu kurz ist auch falsch

Ende Dezember habe ich meine Beiträge mit denen anderer Blogs vergleichen lassen, darunter [Julia Evans](https://jvns.ca/) und [Fabien Sanglard](https://fabiensanglard.net/). Dabei fiel auf, dass meine Sätze übers Jahr immer kürzer geworden waren:

| Zeitraum | Satzlänge (Median) | Sätze über 25 Wörter |
|---|---|---|
| März bis Mitte Juli | 13,7 Wörter | 9,4 % |
| November und Dezember | 10,8 Wörter | 0,5 % |

Bei den anderen lag die mittlere Länge zwischen 12 und 24 Wörtern. Lange Sätze waren bei mir fast verschwunden, und viele Absätze klangen abgehackt. Warum das so gekommen ist, habe ich nicht untersucht.

Außerdem erzählten viele Beiträge einfach das Protokoll nach, am 13., am 17. und am 21. Für die KI liegt das nahe, denn genau so bekommt sie ihr Material. Seit dem Vergleich steht im Skill deshalb auch, wie man eine Fehlersuche erzählt: erst das Symptom, dann der falsche Verdacht und am Ende die Ursache. Danach hat Claude Code die älteren Beiträge auf dieser Seite noch einmal durchgesehen, und manche sind dabei halb so lang geworden.

## Was die KI nicht wissen kann

Im Protokoll steht, was passiert ist. Ob mich etwas geärgert hat, steht dort nicht. Trotzdem fand sich in zwei Entwürfen aus dieser Woche ein Satz, in dem ich mich über etwas gewundert haben sollte. Belegt war das nirgends, und jetzt steht es auch nicht mehr da.

Seitdem gilt: Fehlen Anlass, Gefühl oder Urteil, dann fragt Claude Code, statt etwas zu ergänzen. Nach der Durchsicht der alten Beiträge kam so eine ganze Liste zusammen. Warum wolltest du das überhaupt? Hat es sich gelohnt? Würdest du es wieder so machen?

Die Fragen sind gut. Beantworten muss ich sie selbst.

## Mit einer KI nachbauen

Man braucht dafür vor allem eigene Texte aus einer Zeit, in der noch keine KI mitgeschrieben hat. Der Rest ist an einem Nachmittag erledigt.

### Was man braucht

- eigene Texte derselben Sorte, die entstehen soll, am besten einige Tausend Wörter
- eine KI, die Dateien lesen und kleine Skripte ausführen kann, hier Claude Code
- Zeit, um die ausgewählten Beispiele selbst zu lesen

### Der Auftrag

Er ist aus meinem fertigen Skill abgeleitet und so nicht am Stück erprobt.

```prompt
Werte meine eigenen Texte aus und bau daraus einen Skill, mit dem du in meinem Stil schreibst. Die Texte liegen in [Ordner]. Entstehen sollen [Textsorte, etwa Blogbeiträge].

Material prüfen
- Lies zuerst eine Stichprobe und sag mir, was darin nicht von mir stammt: Kommentare, Zitate, Fehlermeldungen, Vorlagen.
- Entferne das in einer Kopie. Die Originale bleiben unverändert.
- Nenn mir die Zahl der übrigen Wörter und was du entfernt hast.
- Warne mich, wenn die Texte zu einer anderen Textsorte gehören als der, die entstehen soll.

Messen
- Miss Satzlänge, Absatzlänge, häufige Bindewörter, Ausrufezeichen und Fragen, getrennt nach Jahren.
- Nenn mir, was dich überrascht hat. Schreib dazu, ob die Menge für die Aussage reicht.

Beispiele auswählen
- Such 10 bis 20 kurze Stellen, die typisch sind, mit Fundstelle und einem Satz, was daran typisch ist.
- Warte, bis ich sie durchgesehen habe.

Skill schreiben
- Eine kurze Hauptdatei, daneben eine Datei mit den Beispielen und eine mit den Messwerten.
- Widersprechen sich Regel und Beispiel, gilt das Beispiel. Nichts davon wird erzwungen.
- Nimm eine Regel auf: Anlass, Gefühl und Urteil werden erfragt und nie ergänzt.

Prüfen
- Schreib ein Skript, das Satzlängen misst und Wendungen meldet, die ich nicht will.
- Zeig mir, dass es bei einem absichtlich schlechten Text anschlägt und bei meinen Beispielen still bleibt.
```

### Die Reihenfolge

1. Texte sammeln und fremde Teile entfernen.
2. Messen lassen und die Ergebnisse lesen.
3. Beispiele selbst durchsehen und streichen, was nicht mehr passt.
4. Den Skill an einem echten Text ausprobieren.
5. Nach einigen Wochen neue Texte mit den alten vergleichen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Sätze mit sechs Wörtern | Grundlage waren Befehle an die KI | Warnung bei falscher Textsorte |
| Fremder Stil im Material | Kommentare standen in denselben Dateien | Stichprobe vor dem Messen |
| Prüfung meldete immer „OK“ | Der Abbruch wurde nicht bemerkt | Test mit einem schlechten Text |
| Sätze wurden immer kürzer | nicht untersucht | Vergleich nach einigen Wochen |
| Erfundene Gefühle | im Protokoll stehen keine | Anlass, Gefühl und Urteil erfragen |

### Die Prüfliste

- In einer Stichprobe aus dem bereinigten Material stammt jeder Satz von dir.
- Jedes Beispiel hat eine Fundstelle.
- Das Skript meldet den schlechten Text und lässt deine Beispiele durch.
- Zu jedem „ich habe“ im ersten neuen Text kannst du sagen, dass es stimmt.

### Was es nicht kann

- Mein letzter alter Beitrag ist von 2018. Wie ich heute ohne KI schreiben würde, steht in keinem der Texte.
- Für E-Mails hatte ich kein Material. Dieser Teil beruht nur auf Vorgaben.
- Die Programme zählen Wörter und Wendungen. Ob mich jemand in einem Text wiedererkennt, sagt keine der Zahlen.
