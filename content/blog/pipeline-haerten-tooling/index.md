---
title: "Wann ein KI-Agent aufhören muss"
date: 2026-07-06T21:26:37+02:00
draft: false
description: "Ein Agent, der nicht weiterkommt, macht einfach weiter. Vier Gründe zum Anhalten, dazu zwei kleinere Änderungen an meiner Recherche und was nach einem halben Jahr davon übrig ist."
tags: ["claude-code", "agent", "subagent", "skill", "obsidian", "research-workflow", "loop-engineering", "karpathy-principles", "hardening"]
toc: true
featured_image: ""
categories: ["KI und Technik"]
series: ["Pipeline härten"]
---

Eine meiner Schleifen hatte eine Obergrenze und lief trotzdem weiter. Im Skript stand `continue`, wo `break` hingehört hätte, also übersprang es den einen Eintrag und nahm sich den nächsten vor.

Bei einem KI-Agenten braucht es dafür nicht einmal einen Tippfehler. Wenn er nicht weiterkommt, versucht er dieselbe Lösung eben zum fünften Mal, und jeder Versuch kostet Token. Im Juli habe ich deshalb aufgeschrieben, wann ein Lauf anhalten muss. Übrig ist davon heute ein einziger Satz: Tritt derselbe Fehler zweimal ohne neue Erkenntnis auf, wird angehalten und gemeldet.

<!--more-->

{{< tldr >}}
Jeder wiederkehrende Lauf braucht vier Gründe zum Anhalten: fertig, Budget verbraucht, festgefahren, Mensch nötig. Große Rohdaten liest ein eigener Agent und gibt nur das Ergebnis weiter. Was regelmäßig passieren soll, gehört in eine Automatik.
{{< /tldr >}}

{{< callout type="info" title="Stand Dezember 2026" >}}
Im Juli waren es drei Änderungen. Die Regeln für Schleifen gibt es noch, stark gekürzt. Das Recherchewerkzeug `last30flames` benutze ich nicht mehr, und der Abgleich der Aufgaben läuft inzwischen automatisch. Der [Auftrag am Ende](#mit-einer-ki-nachbauen) behandelt deshalb nur Schleifen und geplante Läufe.
{{< /callout >}}

## Woher der Satz kommt

„Loop Engineering“ war im Sommer ein Modethema. Gemeint ist, Agenten in Schleifen arbeiten zu lassen, in denen sie sich selbst korrigieren. Ich habe mir dazu unter anderem die Lehrsammlung [awesome-loop-engineering](https://github.com/invincible04/awesome-loop-engineering) angesehen. Das meiste davon hatte ich schon oder brauchte ich nicht. Ein Satz blieb hängen:

> A loop that cannot stop is a bug.

Eine Schleife, die nicht anhalten kann, ist ein Fehler. Bei mir liefen zu dem Zeitpunkt schon etliche Dinge von allein, und nirgends stand, wann sie aufhören sollen.

## Vier Gründe zum Anhalten

Seit dem Juli musste jeder wiederkehrende Lauf vorher sagen, wann er endet:

- **Fertig.** Eine Prüfung bestätigt das Ergebnis.
- **Budget verbraucht.** Die Grenze für Durchgänge, Zeit oder Token ist erreicht.
- **Festgefahren.** Derselbe Fehler tritt zweimal auf, ohne dass etwas Neues herauskommt.
- **Mensch nötig.** Es wird riskant oder ist nicht eindeutig.

Der dritte Punkt hat überlebt. Er lässt sich leicht prüfen, denn ob ein Fehler zum zweiten Mal kommt, ist keine Ermessensfrage.

Dazu kam ein Protokoll. Jeder Lauf schreibt am Ende eine Zeile mit dem, was erledigt ist und was noch aussteht. Wenn die Zeile ausbleibt, stimmt etwas nicht.

Und noch davor steht die Frage, ob sich die Schleife überhaupt lohnt. Die Aufgabe muss oft genug vorkommen, ihr Ergebnis muss sich prüfen lassen, und es muss die Token wert sein. Fehlt eines davon, erledige ich sie besser von Hand.

## 38.000 Token für eine Nachfrage

Die zweite Änderung betraf die [Recherche](/blog/research-pipeline-hardening/). [`last30flames`](https://github.com/firecrawl/last30flames) sammelt, was in den letzten Tagen oder Wochen zu einem Thema erschienen ist, und fragt dafür fünf Kanäle gleichzeitig ab. Damit wollte ich prüfen, ob meine [Wissensseiten](/blog/obsidian-llm-wiki/) zu schnelllebigen Themen noch stimmen.

Ein Bericht mit 25 Quellen hatte rund 38.000 Token. Hätte Claude Code ihn direkt gelesen, wäre eine einzige Nachfrage teurer geworden als der ganze Rest der Sitzung.

Deshalb las ihn ein Subagent, also ein zweiter Agent mit eigenem Gedächtnis, der nach der Arbeit wieder verschwindet. Zurück kam nur, was an der Seite nicht mehr stimmte, mit Datum und Quelle:

| | Token in der laufenden Sitzung |
|---|---|
| Bericht direkt gelesen | rund 38.100 |
| Ergebnis des Subagenten | rund 650 |

Gespart ist damit nur der Platz in der Sitzung, denn gelesen werden muss der Bericht trotzdem. Dazu verbraucht jeder Lauf Credits bei Firecrawl, einem kostenpflichtigen Dienst zum Abrufen von Webseiten. Heute kommt dieser Dienst nur noch an die Reihe, wenn die gewöhnliche Suche nichts findet, und `last30flames` gar nicht mehr. Das Lesen im Subagenten kann man sich für jeden anderen großen Text merken.

## Der vergessene Abgleich

Meine Aufgaben liegen in [Taskwarrior](https://github.com/GothenburgBitFactory/taskwarrior), auf dem MacBook und auf dem Linux-Desktop. Ein eigener Server gleicht beide ab, und daran war nichts kaputt. Nur musste jemand `task sync` aufrufen, und solange niemand daran dachte, stand auf dem einen Rechner offen, was auf dem anderen längst abgehakt war.

Im Juli bekam Claude Code dafür eine Regel: vor dem ersten Befehl abgleichen und nach der letzten Änderung noch einmal. Ein gescheiterter Abgleich wird gemeldet, hält die Arbeit aber nicht auf.

Inzwischen läuft der Abgleich von selbst. Das ist zuverlässiger als eine Regel, an die sich jemand erinnern muss, auch wenn dieser Jemand eine KI ist.

## Mit einer KI nachbauen

*Ergänzt am 26. Dezember 2026.*

Es geht um alles, was von allein läuft: ein Skript jede Nacht, ein Agent, der eine Liste abarbeitet, eine Überwachung.

### Was man braucht

- eine Aufgabe, die regelmäßig anfällt und deren Ergebnis sich prüfen lässt
- einen Rechner, der zur passenden Zeit läuft, mit systemd oder cron
- einen Weg, auf dem eine Meldung ankommt, die man auch liest

### Der Auftrag

Der Auftrag ist aus dem abgeleitet, was bei mir heute läuft. Am Stück erprobt habe ich ihn nicht.

```prompt
Bau mir einen wiederkehrenden Lauf für diese Aufgabe: [Aufgabe]. Sag mir zuerst, ob sie sich dafür eignet. Sie muss oft genug vorkommen, ein prüfbares Ergebnis haben und den Aufwand wert sein.

Leg vor dem Bauen fest und schreib es oben ins Skript
- Fertig ist der Lauf, wenn: [prüfbares Ergebnis].
- Obergrenzen für Durchgänge, Zeit und Kosten.
- Tritt derselbe Fehler zweimal ohne neue Erkenntnis auf, endet der Lauf mit einer Meldung.
- Was der Lauf nie allein entscheidet: löschen, senden, veröffentlichen, bezahlen.

Bauen
- Ist eine Obergrenze erreicht, endet die Schleife ganz. Nicht nur den einen Eintrag überspringen und weiterlaufen.
- Zähler dürfen nicht in einer Subshell stehen, sonst sind sie danach wieder null.
- Setze für Zahlen und Sortierung LC_ALL=C, sonst rechnet awk auf einem deutschen System mit Komma.
- Jeder Aufruf nach außen hat ein Zeitlimit, das zur echten Dauer passt. Miss die Dauer vorher.
- Ein zweiter Start beendet sich, solange der erste noch läuft.
- Ein abgebrochener Lauf kann wiederholt werden, ohne etwas doppelt zu tun.

Melden
- Jeder Lauf schreibt eine Zeile: Beginn, Ende, was erledigt wurde, was offen ist.
- Erfolg heißt, dass das Ergebnis geprüft ist. Ein Rückgabewert von null reicht nicht.
- Eine getrennte Überwachung meldet sich, wenn diese Zeile ausbleibt. Sie läuft nach Möglichkeit auf einem anderen Rechner.

Testen
- Führ jede Grenze einmal absichtlich herbei: zu viele Durchgänge, Zeit abgelaufen, zweimal derselbe Fehler, Netz weg, doppelter Start. Zeig mir zu jedem Fall die Meldung.
- Schalte den Lauf einmal ganz ab und zeig mir, dass die Überwachung es merkt.
```

### Die Reihenfolge

1. Die Aufgabe ein paarmal von Hand mit der KI erledigen.
2. Fertig-Bedingung und Grenzen aufschreiben.
3. Das Skript bauen und die Grenzen testen.
4. Eine Woche laufen lassen und jeden Tag hineinschauen.
5. Erst danach sich selbst überlassen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Die Grenze war erreicht, und die Schleife lief weiter | `continue` statt `break` | Schleife ganz beenden |
| Der Zähler stand immer auf null | er wurde in einer Subshell erhöht | im Auftrag genannt |
| Eine Grenze griff auf einem Rechner und auf dem anderen nicht | `awk` schrieb Zahlen mit Komma | `LC_ALL=C` |
| Der Abgleich brach regelmäßig ab | zehn Sekunden Zeitlimit waren zu knapp | vorher messen |
| Eine Überwachung schwieg, als sie gebraucht wurde | sie war nie im Fehlerfall getestet | jede Grenze herbeiführen |

### Die Prüfliste

- Jede Grenze hat einmal ausgelöst.
- Eine Meldung ist auf dem eigenen Telefon angekommen.
- Zwei gleichzeitige Starts ergeben einen Lauf.
- Nach einem Abbruch lässt sich der Lauf wiederholen.
- Der ausgebliebene Lauf wurde gemeldet.

### Was es nicht kann

Eine Schleife macht eine unklare Aufgabe nicht klarer. Lässt sich nicht sagen, wann sie fertig ist, bleibt sie besser Handarbeit.
