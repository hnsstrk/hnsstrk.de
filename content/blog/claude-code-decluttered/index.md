---
title: "Claude Code entrümpelt"
kurz: "Regeln, die sich widersprechen"
date: 2026-12-22T12:00:00+01:00
draft: false
description: "Regeln, Skills und Protokolle sammeln sich an, und irgendwann widersprechen sie sich. Wie ich aufgeräumt habe und mit welchem Auftrag das auch bei anderen geht."
tags: ["claude-code", "claude-md", "agents-md", "skills", "prompt-engineering", "aufräumen"]
featured_image: ""
toc: true
categories: ["KI und Technik"]
series: ["Claude Code"]
---

Jedes Mal, wenn mein Assistent etwas falsch machte, habe ich eine Regel aufgeschrieben. Das hilft auch, nur hatte ich irgendwann so viele davon, dass sie sich gegenseitig widersprachen.

<!--more-->

Am 21. Dezember habe ich deshalb angefangen aufzuräumen. Zwei Agenten haben sich angesehen, wie ich mit Claude Code arbeite: Einer suchte Fehler, der andere verglich meine Einrichtung mit den Empfehlungen des Herstellers. Geändert haben beide nichts, denn entscheiden wollte ich selbst.

## Was dabei herauskam

**Ich protokollierte zu viel.** Jede Arbeit bekommt bei mir einen Eintrag im Tagebuch. In 43 Tagen waren das 773 Einträge, an einem einzigen Tag 68, und nachgelesen wird davon kaum etwas.

**Ich pflegte Listen von Hand, und sie stimmten nicht.** Im Verzeichnis aller Skills und Einstellungen stand noch ein Schalter, den es gar nicht mehr gab. Eine geänderte Zeile in einer Regel zog nach der Schätzung des Gutachtens 16 bis 18 weitere Arbeitsschritte nach sich.

**Zwei Anweisungen verlangten das Gegenteil.** Meine Regel sagte, dass ich einen Zweitblick selbst anfordere, ein Plugin verlangte ihn dagegen nach jeder Aufgabe. Eine Notiz in den Einstellungen gab die Uhrzeit vor, die Regel daneben verbot genau das.

**Alte Regeln lebten weiter.** Bei einem früheren Aufräumen hatte ich die abgelösten Dateien in ein Archiv gelegt. Die Ordner hießen dort immer noch `.claude`, und als ein Agent im Archiv las, lud er zehn alte Skills gleich mit.

## Was es kostet

Alles, was in den Anweisungen steht, wird in jeder Sitzung mitgelesen. Claude Code zeigt mit `/context`, wie viel das ist. Bei mir sah es am 22. Dezember in einer frischen Sitzung so aus:

| Was geladen ist | Token |
|---|---|
| Kontext beim Start insgesamt | 73.800 |
| davon Werkzeuge des Programms | 23.000 |
| davon angeschlossene Dienste (MCP) | 14.800 |
| davon Anweisungen und Memory | 13.600 |
| davon Beschreibungen der Skills | 9.400 |

Der größte Posten sind also die Werkzeuge. Wer Platz sparen will, sollte zuerst nachsehen, welche Dienste überhaupt angeschlossen sein müssen.

## Was ich geändert habe

- Ein Protokolleintrag gehört jetzt zu einer fertigen Sache. Vorher bekam fast jeder Teilschritt einen.
- Das Verzeichnis schreibt ein Skript. Aus 120 KB Handarbeit wurden 23 KB, und die stimmen.
- Regeln für seltene Aufgaben sind Skills geworden. Die werden erst geladen, wenn sie gebraucht werden.
- Das Plugin ist aus, aber noch installiert. Zu meiner Arbeitsweise passt es nicht.
- Archivordner heißen `dot-claude`, dann lädt sie niemand aus Versehen.
- Zwei überlange Skills sind aufgeteilt. Die Einzelheiten liegen in Begleitdateien.

Am 22. Dezember lief noch die eingebaute Prüfung `/doctor prompt-audit` über alles. Sie fand 76 Stellen, davon waren 63 berechtigt und 7 unberechtigt. Über die restlichen 6 hatte ich früher schon entschieden, das konnte die Prüfung nicht wissen.

## Eine Idee, die ich gelassen habe

Naheliegend war eine Sperre: Claude darf erst aufhören, wenn das Protokoll geschrieben ist. Vor dem Bau wurde sie an alten Sitzungen durchgerechnet. Sie hätte bei 3.392 Antworten 1.514-mal blockiert und dabei keinen einzigen versäumten Eintrag gefunden.

Gebaut wurde sie also nicht.

## Mit einer KI nachbauen

Das klappt mit jedem Agenten, der Anweisungsdateien liest, ob sie nun `CLAUDE.md`, `AGENTS.md` oder anders heißen.

### Was man braucht

- eine Einrichtung, die schon ein paar Monate gewachsen ist
- eine Sicherung aller Regeln, Skills und Einstellungen
- eine frische Sitzung, in der noch nichts besprochen wurde
- Zeit für Entscheidungen, die kann einem niemand abnehmen

### Der Auftrag

Er ist aus meinem Aufräumen abgeleitet und so nicht am Stück erprobt.

```prompt
Begutachte, wie ich mit meinem KI-Agenten arbeite. Lies meine Anweisungsdateien, Skills, Agenten, Hooks und Einstellungen. Ändere in diesem Schritt nichts.

Erheben
- Liste auf, was in jeder Sitzung geladen wird, und miss den Umfang. Nenn auch Werkzeuge und angeschlossene Dienste.
- Prüfe, ob Archive und Sicherungen Ordnernamen tragen, die der Agent automatisch lädt.
- Lies die aktuelle Dokumentation des Programms. Nenn zu jeder Empfehlung die Seite.
- Gib Schlüssel, Passwörter und Zugangsdaten nie aus. Es reicht, dass es sie gibt.

Suchen
- Anweisungen, die sich widersprechen. Zitiere beide Stellen mit Datei und Zeile.
- Dieselbe Regel an mehreren Stellen. Sag, wer sie dort liest, bevor du eine streichst.
- Verweise auf Dateien, Namen und Schalter, die es nicht mehr gibt.
- Regeln, die nur für eine Art von Aufgabe gelten und trotzdem immer geladen werden.
- Pflichten, die nach jeder Kleinigkeit Folgearbeit auslösen. Zähl die Schritte an einem echten Beispiel.
- Listen, die von Hand gepflegt werden und ein Skript erzeugen könnte.

Berichten
- Höchstens 20 Vorschläge, der nützlichste zuerst. Zu jedem: was, warum, Nachteil, Aufwand, deine Empfehlung.
- Schreib dazu, was du nicht prüfen konntest.
- Sag auch, was gut ist und bleiben soll.

Umsetzen, erst nach meiner Antwort
- Frag mich zu jedem Vorschlag einzeln. Halte fest, was ich ablehne, damit es beim nächsten Mal nicht wieder auftaucht.
- Leg vorher eine Sicherung an.
- Rechne jede neue Sperre erst an vergangenen Sitzungen durch: Wie oft hätte sie zu Recht blockiert und wie oft zu Unrecht?
- Kürze keine Regel, ohne mir den alten und den neuen Wortlaut nebeneinander zu zeigen.
- Prüfe am Ende in einer frischen Sitzung, ob ein ausgelagerter Skill auch wirklich lädt, wenn man ihn braucht.
```

### Die Reihenfolge

1. Sicherung anlegen.
2. Messen, was geladen wird.
3. Gutachten schreiben lassen, ohne Änderungen.
4. Selbst entscheiden, einen Punkt nach dem anderen.
5. Umsetzen und in einer neuen Sitzung prüfen.
6. Nach dem nächsten großen Modellwechsel wiederholen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Alte Skills tauchten wieder auf | das Archiv trug den Namen, den der Agent sucht | Ordnernamen prüfen |
| Das Verzeichnis war veraltet | es wurde von Hand gepflegt | per Skript erzeugen |
| Längst Entschiedenes kam als Vorschlag wieder | die Prüfung kannte die Entscheidung nicht | Ablehnungen festhalten |
| Tausend Blockaden für nichts, zum Glück nur auf dem Papier | die Sperre klang vernünftig | vorher durchrechnen |
| Eine doppelte Regel war gar nicht überflüssig | ein anderes Programm las nur diese Stelle | erst fragen, wer sie liest |

### Die Prüfliste

- Zu jedem Thema gibt es eine Stelle, die gilt.
- Der Umfang beim Start ist gemessen, vorher und nachher.
- Eine frische Sitzung beachtet die wichtigste Regel ohne Erinnerung.
- Ausgelagerte Skills laden bei der passenden Aufgabe.
- Die Ablehnungen stehen irgendwo.

### Was es nicht kann

Ob der Assistent jetzt bessere Arbeit macht, habe ich nicht gemessen. Er liest weniger, und die Anweisungen widersprechen sich seltener. Mehr kann ich nicht behaupten.

Von allein bleibt es auch nicht aufgeräumt. Die nächste Regel kommt bestimmt. Wie ich sie inzwischen aufschreibe, steht in [CLAUDE.md richtig schreiben](/blog/claude-code-configuration/).
