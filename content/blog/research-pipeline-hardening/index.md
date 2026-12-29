---
title: "Wie ich erfundene Zitate der KI abfange"
date: 2026-05-23T15:43:13+02:00
draft: false
description: "Drei Regeln für die Recherche mit KI: Jede Aussage braucht ein Zitat, der Prüfer gibt nur bei Belegen nach, bekannte Fehler stehen im Skill. Mit Wortlaut zum Übernehmen."
tags: ["claude-code", "agent", "subagent", "skill", "obsidian", "research-workflow", "karpathy-principles", "hardening"]
toc: true
categories: ["KI und Technik"]
series: ["Pipeline härten"]
---

Das Zitat passt zum Thema, der Inhalt stimmt, und gefallen ist der Satz trotzdem nie. Solche Stellen standen gelegentlich in den Notizen, die Claude Code für mich aus Videos und Artikeln schreibt. Beim Überfliegen fallen sie nicht auf, und weil spätere Notizen auf den früheren aufbauen, wandert ein erfundenes Zitat immer weiter.

Im Mai habe ich dagegen eine Regel eingeführt: ohne wörtliches Zitat keine Aussage. Allein hat sie nicht gereicht. Ob ein Satz wirklich in der Quelle steht, prüft heute ein Skript.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Der ganze Ablauf ist seit dem Mai [kleiner geworden](/blog/youtube-skill-evolution/). Der Agent, der fertige Notizen gegenliest, läuft auch nicht mehr bei jeder Aufgabe mit, sondern nur noch auf Zuruf. Der Wortlaut der Regeln unten ist der vom Mai.
{{< /callout >}}

## Woher die Regeln stammen

Die Regel mit den Zitaten und zwei weitere habe ich aus [academic-research-skills](https://github.com/Imbad0202/academic-research-skills), einer Sammlung von Anleitungen, mit denen Claude Code wissenschaftlich arbeiten soll. Sie baut auf [superpowers](https://github.com/obra/superpowers) auf und kann sehr viel, von der Literaturübersicht bis zum fertig gesetzten Aufsatz. Nach zwei Stunden Lesen war klar, dass mein Ablauf mit alldem doppelt so groß geworden wäre. Aufsätze schreibe ich aber gar keine, ich pflege [Notizen in Obsidian](/blog/obsidian-llm-wiki/).

Geholfen hat eine Liste der eigenen Schwachstellen. Daran gemessen blieben drei Absätze übrig, die in vorhandene Dateien passten. Einen neuen Agenten brauchte es dafür nicht.

## Zitate mit Fundstelle

„Sei vorsichtig mit Zitaten“ bewirkt bei einem Sprachmodell nichts. Die Regel verlangt deshalb etwas, dessen Fehlen man sieht:

```markdown
### Quote-Anchor-Pflicht (gegen Halluzinationen)

Jedes Key Takeaway MUSS einen wörtlichen Quote-Anchor aus der Quelle tragen, zusätzlich zum Deep-Link:

> **Quote:** „<wörtliches Snippet aus dem Transkript/der Quelle, max. 2 Sätze; Auslassungen als `[…]` markieren>“

**Regel:** Wenn kein wörtlicher Snippet den Takeaway stützt, **Takeaway nicht aufnehmen**.
```

Zu jeder Aussage gehören also der Satz aus der Quelle und ein Link an die Stelle im Video. Ein fehlendes Zitat fällt sofort auf, und auch eine einfache Suche über alle Notizen findet die Lücke.

Ob das Zitat echt ist, sieht man ihm allerdings nicht an. Das Modell kann auch die Pflichtzeile aus dem Kopf füllen. Deshalb sucht inzwischen ein Skript jedes Zitat im Transkript und setzt aus der Fundstelle gleich den Link. Was es nicht findet, geht einmal zurück ans Modell und fliegt danach raus. Wie man das baut, steht im [Beitrag über die YouTube-Notizen](/blog/youtube-skill-evolution/#mit-einer-ki-nachbauen).

## Wann der Prüfer nachgeben darf

Ein zweiter Agent liest die fertige Notiz und meldet Fehler. Sprachmodelle neigen aber dazu, dem Menschen recht zu geben. Ein „Hmm, ich glaube, das stimmt nicht“ genügt oft, und der Prüfer nimmt seinen Befund zurück, obwohl ihm niemand ein Argument genannt hat.

Die zweite Regel lässt ihn deshalb erst bewerten und dann antworten:

```markdown
## Concession-Threshold (gegen Sycophancy)

Wenn ein User-Pushback gegen ein Review-Finding kommt, gib **vor der Reaktion** explizit einen Counter-Evidence-Score 1–5:

- **1** – kein konkretes Gegenargument, nur Unmut oder Stil-Kritik
- **2** – schwache Gegenevidence, deutet auf Missverständnis hin
- **3** – partielle Gegenevidence, weicht die Position ab, kippt sie nicht
- **4** – starke Gegenevidence (Datei-Read, Code-Check, primäre Quelle), zwingt zur Revision
- **5** – verifizierter Fehler im Review, vollständiger Rückzug

**Concession-Regel:** Nur ab Score **≥ 4** nachgeben. Bei 1–3 die ursprüngliche Position halten und konkrete Klärung anfragen.
```

Entscheidend ist die Reihenfolge. Wenn der Prüfer meinen Einwand gerade mit 2 bewertet hat, kann er im nächsten Satz schlecht schreiben, ich hätte vollkommen recht. Und wenn er wirklich eine Datei übersehen oder eine Quelle falsch verstanden hat, landet der Einwand bei 4, und er korrigiert sich.

## Bekannte Fehler je Skill

Jede Anleitung hat ihre typischen Pannen. Bei mir stand dieses Wissen verstreut in Kommentaren und Commit-Nachrichten, wo es beim nächsten Umbau niemand sucht. Seit dem Mai steht es am Ende des Skills, und das Modell liest es bei jedem Aufruf mit. Für YouTube waren es vier Einträge:

| Bekannter Fehler | Gegenmittel |
|---|---|
| Zitate ohne Fundstelle | die Zitatpflicht von oben |
| Aktuelle Behauptungen ungeprüft übernommen | ein eigener Faktencheck |
| Die Prüfung des Transkripts winkt durch, um Kosten zu sparen | sie entscheidet unabhängig vom Aufwand |
| Der Prüfer gibt ohne Grund nach | die Skala von 1 bis 5 |

Ein neuer Fehler kommt nur zusammen mit seinem Gegenmittel auf die Liste. Für Anweisungen, die jemand in fremden Texten versteckt, gibt es [eigene Regeln](/blog/subagent-inject-false-positive/).

## Was ich nicht übernommen habe

Vier Ideen aus der Sammlung habe ich geprüft und gelassen. Ich schreibe sie auf, damit ich in einem halben Jahr nicht wieder von vorn überlege.

| Idee | Warum nicht |
|---|---|
| Ein „Material Passport“, der den Arbeitsstand zwischen Sitzungen weitergibt | Tagesprotokoll und Gedächtnis von Claude Code erledigen das schon |
| Verschiedene Modi, von der Kurzfassung bis zur Übersicht nach PRISMA, einem Standard für wissenschaftliche Übersichtsarbeiten | die seltene Kurzfassung kann ich im Auftrag bestellen |
| Ein eigener Agent als Gegenredner | das ist schon die Aufgabe des Prüfers |
| Ausgabe über LaTeX nach den Zitierregeln der APA | ich schreibe keine Aufsätze |

## Regel oder Skript

In der ersten Fassung dieses Beitrags stand, Regeln im Text eines Agenten seien besser als Programmcode davor oder dahinter. Für die Zitate stimmt das nicht. Zwei Texte zu vergleichen ist eine Aufgabe für ein Programm, und das lässt keines aus.

Ob ein Einwand ein gutes Argument ist, kann dagegen kein Skript entscheiden. Dafür war die Skala gedacht, und dafür braucht es am Ende jemanden, der selbst hinschaut.
