---
title: "Warum mein Obsidian keine semantische Suche hat"
date: 2026-06-14T10:35:23+02:00
draft: false
description: "Ein Plugin, ein Wiki oder eine eigene Datenbank: drei Wege zur Suche nach Bedeutung in Obsidian im Vergleich, und warum ich keinen davon gebaut habe."
tags: ["obsidian", "semantic-search", "embeddings", "ollama", "pkm", "rag", "wissensmanagement"]
toc: true
categories: ["Notizen und Wissen"]
series: ["Obsidian"]
---

Wer damals „Embedding“ in die Notiz geschrieben hat und heute nach „Vektorsuche“ sucht, findet nichts. Die Stichwortsuche hilft nur, wenn man noch weiß, welches Wort man benutzt hat.

Eine semantische Suche vergleicht Texte nach ihrer Bedeutung und käme damit zurecht. Im Juni habe ich mir drei Wege dahin angesehen und keinen davon gebaut. Bei mir sucht eine KI in den Notizen, und weil die mit der gewöhnlichen Dateisuche einfach mehrere Begriffe ausprobiert, findet sie bisher genug.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Der Vergleich ist vom Juni und beruht auf Quellen, gemessen habe ich nichts. Die Angaben zu Smart Connections sind im Dezember noch einmal mit der [Projektseite](https://github.com/brianpetro/obsidian-smart-connections) verglichen.
{{< /callout >}}

## Wie ein Programm Bedeutung vergleicht

Zwei Notizen über dasselbe Thema sollen nebeneinander landen, auch wenn kein Wort übereinstimmt. Dafür rechnet ein Modell jeden Text in eine lange Zahlenreihe um, die Einbettung oder englisch Embedding heißt. Texte mit ähnlichem Inhalt bekommen ähnliche Reihen:

```text
Notiz       → Modell → [0.23, -0.71, 0.14, ...]
Suchanfrage → Modell → [0.21, -0.68, 0.19, ...]

Ähnlichkeit: 0.97
```

Bei 1 sagen beide Texte dasselbe, bei 0 haben sie nichts miteinander zu tun. Eine Frage danach, wie man Wissen über mehrere Projekte hinweg verwaltet, findet so auch Notizen über „Second Brain“ oder die „PARA-Methode“.

Zwei der drei Wege arbeiten mit solchen Zahlenreihen. Das Wiki kommt ohne aus.

## Das Plugin Smart Connections

[Smart Connections](https://github.com/brianpetro/obsidian-smart-connections) von Brian Petro zeigt neben der geöffneten Notiz andere, die inhaltlich dazu passen. Vergessene Notizen tauchen so von selbst wieder auf. Einen schnelleren Einstieg gibt es nicht, denn das Modell dafür bringt das Plugin mit, und gerechnet wird laut Projektseite auf dem eigenen Rechner.

Komplizierter wird es beim Chat, der Fragen zu ausgewählten Notizen beantwortet. Er ist inzwischen ein eigenes Plugin. Das Einführungsvideo von Wanderloots zeigt ihn nur mit OpenAI, und dann gehen die ausgewählten Notizen auch dorthin, was man bei privaten Aufzeichnungen vorher wissen sollte. Das Video ist laut seiner Beschreibung vom Entwickler gesponsert, Alternativen und Schwächen kommen darin nicht vor.

Aufpassen muss man auch bei der Menge. Auf Wunsch nimmt der Chat verlinkte Notizen mit, und schon zwei Schritte weit waren das im Video 35.000 Token.

## Ein Wiki, das die KI pflegt

Der zweite Weg stammt von Andrej Karpathy. Ein Sprachmodell macht aus dem Rohmaterial verlinkte Artikel und führt ein Verzeichnis. Bei einer Frage schlägt es dort nach, ungefähr so, wie ein Mensch in der Wikipedia sucht. Eine Datenbank braucht es nicht, und lesen kann man die Artikel auch selbst.

Nach Bedeutung sucht dabei niemand. Das Modell findet, was im Verzeichnis steht, und das geht bis ungefähr 100 gut gepflegte Artikel gut. Für einige tausend Notizen unterschiedlicher Qualität ist es allein nicht gedacht.

Ganz zu Hause bleiben die Notizen auch hier nicht. Die Dateien liegen zwar auf der eigenen Platte, aber bei mir liest sie Claude Code, also ein Modell in der Cloud. Wie ich das eingerichtet habe, steht in [Notizen in Obsidian, die eine KI pflegt](/blog/obsidian-llm-wiki/).

## Eine eigene Datenbank

Beim dritten Weg läuft alles auf dem eigenen Rechner. [Ollama](/blog/local-ai-ollama/) rechnet die Notizen in Zahlenreihen um, eine Vektordatenbank wie ChromaDB oder Qdrant speichert sie, und ein lokales Sprachmodell beantwortet damit die Fragen. Das Verfahren heißt RAG, kurz für Retrieval Augmented Generation.

Für deutsche Notizen kommt es auf das Modell an. Das oft empfohlene `nomic-embed-text` ist vor allem für englische Texte gedacht.

| Modell (Stand Juni 2026) | Größe | Deutsch |
|---|---|---|
| [`nomic-embed-text`](https://ollama.com/library/nomic-embed-text) | 274 MB | schwach |
| [`snowflake-arctic-embed2`](https://ollama.com/library/snowflake-arctic-embed2) | 1,2 GB | gut |
| [`qwen3-embedding:8b`](https://ollama.com/library/qwen3-embedding) | 4,7 GB | sehr gut |

Das mittlere kenne ich aus meinem [RSS-Reader](/blog/rss-reader-ai-pipeline/), wo es Meldungen zum selben Ereignis zusammenbrachte. Für Notizen würde ich ebenfalls dort anfangen.

Mit dem Modell ist es allerdings nicht getan. Man muss entscheiden, wie lange Notizen zerschnitten werden, die Datenbank bei jeder Änderung nachführen und die Abfrage selbst bauen. Am Ende betreibt man für seine Notizen einen kleinen Server.

## Die drei Wege nebeneinander

| | Smart Connections | Wiki | Eigene Datenbank |
|---|---|---|---|
| Sucht nach Bedeutung | ja | nein | ja |
| Reicht für | tausende Notizen | rund 100 Artikel | tausende Notizen |
| Wer mitliest | bei der Suche niemand, beim Chat der Anbieter | das Modell, das die Artikel pflegt | niemand |
| Aufwand | gering | mittel | hoch |
| Laufende Kosten | der Chat | Token | Strom |

## Warum es bei der Dateisuche blieb

Das Problem vom Anfang löst bei mir die KI. Findet sie unter „Vektorsuche“ nichts, versucht sie es mit „Embedding“, denn dass beides zusammengehört, weiß sie auch ohne Datenbank.

Wer seine Notizen selbst durchsucht, hat diesen Ausweg nicht und ist mit dem Plugin am schnellsten am Ziel. Die eigene Datenbank lohnt sich, wenn es sehr viele Notizen sind und nichts davon den Rechner verlassen darf. Wer ohnehin mit einem Agenten arbeitet, kann es erst einmal mit ordentlichen Dateien versuchen. Der [Auftrag dazu](/blog/obsidian-llm-wiki/#mit-einer-ki-nachbauen) steht im Beitrag über das Wiki.

Eines kann die Dateisuche nicht. Zwei Notizen, die zusammengehören und nie verlinkt worden sind, findet die KI nur, wenn ich danach frage. Smart Connections würde sie von selbst anzeigen …
