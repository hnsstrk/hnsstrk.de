---
title: "Claude Code lernt Umlaute"
date: 2026-10-01T12:00:00+02:00
draft: false
description: "Claude Code ersetzt Umlaute durch ASCII und erfindet Wörter wie „Seitenmöbel“. Dagegen stehen ein Hook mit rund 960 Zeilen und eine Regel mit drei Punkten. Dazu ein Auftrag zum Nachbauen."
tags: ["claude-code", "hook", "umlaut", "sprache", "hunspell", "erfahrungsbericht"]
toc: true
featured_image: ""
categories: ["KI und Technik"]
series: ["Claude Code"]
---

Claude Code schreibt mir seit Monaten deutsche Texte, und in schöner Regelmäßigkeit steht darin `fuer`. Oder `Schluessel`. Oder ein Satz wie „Weg 2 ist kein Abend mehr“, in dem jeder Buchstabe stimmt und trotzdem niemand weiß, was gemeint ist.

Das sind zwei verschiedene Fehler. Gegen den ersten hilft bei mir ein Hook, also ein Skript, das vor jedem Schreibvorgang läuft: Es schlägt die Wörter in einem Wörterbuch nach und weist den Text ab, wenn `fuer` darin steht. Die Anweisung, bitte echte Umlaute zu schreiben, hat allein nicht gereicht. Gegen den zweiten Fehler habe ich nur eine Regel, und die wird gebrochen.

<!--more-->

Wer dasselbe Problem hat, findet weiter unten einen [Auftrag zum Nachbauen](#mit-einer-ki-nachbauen). Vorher lohnt sich ein Blick in die eigenen Anweisungen, denn bei mir kam ein Teil der Fehler genau dorther.

## Wie die Fehler aussehen

Der erste Fehler ist schnell erklärt: `Schluessel` statt `Schlüssel`. Der zweite hat mehr Unterhaltungswert, jedenfalls solange man mit den Sätzen nicht arbeiten muss:

| Geschrieben | Gemeint |
|---|---|
| „Der größte Einzelposten ist Seitenmöbel“ | Navigationsleisten, Kommentare und Verweislisten, wörtlich übertragen aus *page furniture* |
| „Handlauf“ | ein von Hand angestoßener Lauf, nicht das Geländer an der Treppe |
| „Weg 2 ist kein Abend mehr“ | dauert länger als dieser Abend |
| „Version, Changelog, Tag und Milestone sind dann eine Viertelstunde“ | dauern zusammen eine Viertelstunde |
| „Waisen“ | was eine Änderung überflüssig zurücklässt, aus *orphans* |
| „zurückrollen“ | rückgängig machen, aus *roll back* |

Für „Seitenmöbel“ gibt es kein Wörterbuch. Beide Bestandteile sind tadelloses Deutsch. Gegen `Schluessel` gibt es eines.

## Warum die Anweisung nicht reicht

Der erste Fehler ist nicht meine Privatsache. Im Issue-Tracker von Claude Code sind es inzwischen über dreißig Berichte über zerstörte Sonderzeichen, quer durch alle Sprachen, die nicht Englisch sind. Der Bericht, der meinen Fall beschreibt – [deutsche Umlaute werden zufällig durch ASCII ersetzt](https://github.com/anthropics/claude-code/issues/14131) –, trägt dort das Label `area:model`. Das legt nahe, dass Anthropic die Sache als Verhalten des Modells führt und nicht als Defekt eines Werkzeugs.

Dass echte Umlaute zu schreiben sind, steht bei mir in den Anweisungsdateien. Das hilft meistens. „Meistens“ ist bei 671 Tagesnotizen und einem Recherche-Ordner mit 643 Dateien allerdings ein dehnbarer Begriff.

Also habe ich aufräumen lassen, zuerst die Dateinamen in meinem Obsidian-Vault, dem Ordner mit meinen Notizen. Kein Dateiname mit ASCII-Ersatz mehr im Vault, stand danach im Protokoll. Vier Tage später waren es wieder sieben.

Diesmal habe ich nach dem Grund suchen lassen, und der lag bei mir. Fünf meiner Skills – das sind Anweisungspakete für wiederkehrende Aufgaben, etwa die Auswertung eines Videos – verlangten ausdrücklich Dateinamen ohne Umlaute, wegen der Synchronisation mit Google Drive. Die Anweisungsdatei des Vaults verlangte das Gegenteil. 89 Notizen trugen längst Umlaute im Namen und wurden ohne Fehler synchronisiert, die Begründung war also schlicht falsch.

Das Modell hatte in diesem Fall getan, was dastand. Ich erwähne das der Vollständigkeit halber.

Blieb der Fließtext. Ein Prüfskript sollte zählen, wie viel ASCII-Ersatz in den Notizen selbst steckt, und meldete beim ersten Lauf 3.899 Fundstellen, darunter die Vorschläge `hnsstrk → hnßtrk` und `Crosstrainer → Croßtrainer`. Claude Code hatte zu Beginn der Sitzung selbst `LC_ALL=C` gesetzt, also die Spracheinstellung der Shell auf reines ASCII, und unter dieser Einstellung zerlegt die Rechtschreibprüfung Umlaute in einzelne Bytes. Mit der richtigen Einstellung waren es 1.220.

Die meisten davon sind noch am selben Abend berichtigt worden. Mit Absicht stehen geblieben sind Zitate und fremder Text. In meinen Blog-Einträgen von 2007 stehen Kommentare anderer Leute, und die bleiben so, wie sie geschrieben wurden.

## Ein Wörterbuch vor jedem Schreibvorgang

Aufräumen ist das eine. Ich wollte, dass der Fehler gar nicht erst in die Datei kommt.

Claude Code kennt dafür Hooks: Skripte, die vor jedem Werkzeugaufruf laufen und ihn abweisen können. Bei mir hängt `umlaut-guard.py` vor jedem Schreibvorgang:

```json
"PreToolUse": [
  {
    "matcher": "Write|Edit|MultiEdit|Bash",
    "hooks": [
      {
        "type": "command",
        "command": "python3 <home>/.claude/hooks/umlaut-guard.py"
      }
    ]
  }
]
```

Endet das Skript mit dem Rückgabewert 2, wird nicht geschrieben, und die Fehlermeldung geht zurück an das Modell.

Die naheliegende Lösung wäre ein Suchmuster für `ae`, `oe`, `ue` und `ss`. Die würde bei `queue`, `issue`, `Klasse` und `muss` anschlagen und wäre nach einem Vormittag wieder ausgebaut. Der Hook fragt deshalb ein Wörterbuch, nämlich die freie Rechtschreibprüfung [`hunspell`](https://hunspell.github.io) in Version 1.7.3, einmal deutsch, einmal englisch. Ein Wort gilt nur dann als Verstoß, wenn es in keinem der beiden steht und seine Rückersetzung im deutschen steht (Auszug ohne den Kommentarkopf):

```python
def urteile(binaer, alle):
    alle = sorted(alle)
    if not alle:
        return {}
    unverdaechtig = bekannt(binaer, alle, 'de_DE') | bekannt(binaer, alle, 'en_US')
    offen = [w for w in alle if w not in unverdaechtig]
    varianten = {w: sorted(rueckersetzungen(w)) for w in offen}
    alle_varianten = sorted({v for vs in varianten.values() for v in vs})
    echte = bekannt(binaer, alle_varianten, 'de_DE')
    ergebnis = {}
    for w in offen:
        for v in varianten[w]:
            if v in echte:
                ergebnis[w] = v
                break
    return ergebnis
```

`Baeume` kennt kein Wörterbuch, `Bäume` kennt das deutsche: abgewiesen. `queue` kennt das englische: durchgelassen. Fehlt `hunspell` oder scheitert der Aufruf, lässt der Hook alles durch, denn ein kaputter Prüfer soll das Schreiben nicht dauerhaft blockieren.

Die erste Fassung hatte sieben Testfälle, und alle sieben waren grün. Nur prüfte sie allein die Schreibwerkzeuge. Claude Code schreibt Texte aber auch über die Shell: Commit-Nachrichten, Heredocs (mehrzeilige Texte mitten in einem Shell-Befehl) und Dateien auf dem zweiten Rechner.

Vor dem Umbau stand eine Messung an 1.233 echten Shell-Befehlen. Sie sollte eigentlich nur zeigen, was die Prüfung an Zeit kostet, und das sind rund 48 Millisekunden je geprüftem Befehl. Interessanter war der Nebenbefund. Die Prüfung schlug bei über 150 verschiedenen Wörtern an, und das waren überwiegend keine Fehlalarme: `Schluessel` 18-mal, `fuer` 16-mal, `Eintraege` 10-mal. Claude Code hatte den ganzen Tag ASCII in Commit-Nachrichten geschrieben, und niemand hatte hingesehen.

Seitdem prüft der Hook auch die Shell. Beim allerersten Einsatz hat er einen Befehl der Sitzung abgewiesen, in der er gerade gebaut worden war.

## Der Hook weist Richtiges ab

Ein Prüfer, der Shell-Befehle liest, muss entscheiden, was daran Prosa ist und was Dateiname, Variablenname oder Schalter. Ein Wörterbuch kann das nicht.

| Was der Hook abwies | Warum es richtig war |
|---|---|
| `grep` nach `fuer` | Wer den Fehler sucht, muss ihn in den Befehl schreiben |
| Notizen mit `wissen_status: ueberfuehrt` | Diesen Wert habe ich selbst so festgelegt |
| Variablennamen in Python-Skripten | In Code gehören keine Umlaute |
| Dateinamen bei `ssh`, `scp` und `tee` | Auf meinen Servern tragen Namen keine Umlaute |
| Ordnernamen bei `mkdir` und `mv` | Auch das sind Namen und keine Texte |

In der ersten Zeile steckt ausgerechnet der Befehl, der prüfen sollte, ob der Hook gewirkt hat.

Die zweite war teurer. Eine Ausnahme für Bezeichner mit Unterstrich lief an der falschen Stelle: Sie entfernte aus dem Kopf einer Notiz den Schlüssel `wissen_status` und ließ `: ueberfuehrt` übrig. Ohne Schlüssel sah der Wert aus wie ein falsch geschriebenes deutsches Wort. Jede Notiz mit diesem Eintrag wurde beim Schreiben abgewiesen, und genau diesen Wert schreibt meine Recherche-Pipeline vor.

Der Prüfer gegen falsche Schreibweisen hat also die Schreibweise abgelehnt, die ich selbst festgelegt hatte.

Zu den Variablennamen war meine Anweisung kurz:

> Der Umlaut-Wächter soll die Finger vom Code lassen; in den Code gehören keine Umlaute, außer in den Kommentaren

Ganz so kurz ging es dann nicht. Der häufigste Arbeitsweg von Claude Code ist bei mir ein kleines Python-Skript, das deutsche Prosa in eine Notiz schreibt. Lässt der Hook Quelltext pauschal durch, fehlt die Prüfung an genau der Stelle, an der am meisten geschrieben wird. Er zerlegt solche Skripte seither und prüft nur Kommentare und Zeichenketten.

Bei den Pfaden brachte jede Nachbesserung dem Hook eine weitere Form bei, in der Pfade auftreten können. Erst nach einem Monat zeigte sich, dass keine einzige Fassung je geprüft hatte, ob ein Pfad überhaupt in einem Vault liegt. Seitdem gibt es dafür eine Regel statt einer Sammlung von Ausnahmen: Umlaute in Datei- und Ordnernamen verlangt der Hook nur in den vier Obsidian-Vaults. Überall sonst sind Namen ASCII und werden nicht geprüft. Prosa bleibt überall geprüft.

Aus sieben Testfällen sind in dieser Zeit 158 geworden. In [19.538 Zeilen Berichte für 1.986 Zeilen Code](/blog/denkzettel-prozess-rueckbau/) habe ich vor Kurzem beschrieben, wie ein Prozess wächst, wenn jede Regel einen guten Grund hat und keine je gestrichen wird. Ich sehe die Ähnlichkeit.

## Seitenmöbel

Der zweite Fehler lässt sich nicht nachschlagen. Mitte August habe ich Claude Code geschrieben:

> Ich merke mehr und mehr, dass ich raten muss, was du mir sagen möchtest.

Gemeint war keine einzelne Antwort. Über mehrere Wochen waren die Meldungen schlechter geworden: erfundene Begriffe statt Sachbezeichnungen, Befunde, die erwähnt, aber nicht mitgeteilt wurden. Aus der Rüge entstand am selben Tag eine Regeldatei, `klare-sprache.md`, mit zwei Punkten. Kein Bild, wo ein Sachbegriff existiert. Und was angesprochen wird, wird auch gesagt.

Die Regel stand also. An fünf der zehn Tage danach ist sie gebrochen worden.

Einmal war es eine Überschrift: „Eine Ellipse mit Folgen.“ Die Ellipse ist ein Fachbegriff der Sprachwissenschaft für eine Auslassung und stammte aus dem Bericht eines Prüf-Agenten. Für sich genommen sagt sie nichts. Ein anderer Satz stand in einer Regeldatei, die in jeder Sitzung geladen wird:

```diff
- Was du nicht fragst, entscheidest du und benennst die Annahme.
+ Fragst du nicht nach, entscheidest du nach dem Absatz darüber — Eindeutiges beheben, Ermessen liegen lassen — und benennst die Annahme.
```

Man fragt nicht eine Sache, man fragt nach einer Sache. Der Satz sollte festlegen, wann Claude Code selbst entscheidet und wann es nachfragt, und war an dieser Stelle falsch.

Die Reparatur hat dann den nächsten Fehler erzeugt. Beim Aufräumen fiel der Tippfehler „Fehlerkennung“ statt „Fehlererkennung“ auf, und Claude Code hat ihn im ganzen Vault ersetzt, auch in drei Notizen, in denen „Fehlerkennung“ genau so gemeint war. Ein Sprachfehler, entstanden beim Beheben eines Sprachfehlers.

Ein paar Tage später war in einer Sitzung den ganzen Abend von „Impasto“ die Rede – im Chat, in einer Datei, in einer Commit-Nachricht –, und nie wurde gesagt, was das ist. Meine Frage dazu steht wörtlich im Protokoll:

> Was zum Fick ist Impasto?

Pastoser Farbauftrag. Die Farbe so dick, dass die Pinselspur als Relief stehen bleibt. Das deutsche Wort war die ganze Zeit vorhanden.

Claude Code hat an diesem Abend sein eigenes Muster recht genau beschrieben: Eine Sache wird mit einem verneinten oder gemessenen Hauptwort gleichgesetzt und die Aussage weggelassen. „X ist kein Handgriff“, „X ist kein Abend mehr“, „X sind eine Viertelstunde“. Das Muster häuft sich in den Schlussabsätzen langer Meldungen, dort, wo zusammengefasst wird.

Heute, am 1. Oktober, hat die Regel einen dritten Punkt bekommen. Als Beispiel nennt er die Rückfrage „C: ja oder nein?“, bei der man erst nach oben blättern muss, um herauszufinden, was C war. Meine Rüge dazu steht jetzt in der Regel: „Ich bin ein Mensch und keine Maschine.“

## Liegt es am Modell?

Der Verdacht lag nahe. Am 25. Juli wechselte das Hauptmodell in meinem Claude Code von Fable 5 auf Opus 5, drei Wochen später kam die erste Rüge.

Ich habe das an den eigenen Tagesprotokollen prüfen lassen. In den Wochen vor dem Wechsel nennen sie einen einzigen eigenen Fehler, in den Wochen danach 29. Das sieht nach einem klaren Ergebnis aus.

Es ist keins. Die Zahl der Einträge hat sich im selben Zeitraum verdoppelt, die Fehlernennungen betreffen Git, Tests und Missverständnisse aller Art, und die Protokolle schreibt das jeweils laufende Modell selbst. Gemessen wurde eine veränderte Protokollierpraxis. Für einen Vergleich bräuchte es denselben Schreibauftrag an mehrere Modelle, und der steht aus.

## Ein Programm und ein Text

Gegen falsche Umlaute steht ein Programm, das abweist. Gegen unverständliche Sätze steht ein Text. Dasselbe Modell, das die Sätze schreibt, soll ihn lesen und befolgen, und bemerkt haben sie bisher meist erst der Leser oder ein Prüf-Agent.

Der Hook hat jetzt 958 Zeilen, die Regel drei Punkte. Ich wüsste gern, welche der beiden Zahlen in einem Jahr größer geworden ist …

*Nachtrag vom 26. Dezember 2026: Der Hook läuft weiter, mit 961 Zeilen und 161 Prüffällen. Die Regeldatei gibt es nicht mehr. Ihre Punkte sind in einem Skill aufgegangen, den Claude Code vor jedem längeren Text lädt.*

## Mit einer KI nachbauen

Nachbauen lässt sich der erste Teil, also der gegen `fuer` und `Schluessel`. Das geht mit jedem Werkzeug, das vor einem Schreibvorgang ein eigenes Skript aufruft und auf dessen Antwort hört.

### Was man braucht

- eine KI für die Kommandozeile mit solchen Hooks, bei mir Claude Code
- Python 3
- `hunspell` mit einem deutschen und einem englischen Wörterbuch

### Der Auftrag

Er ist aus dem fertigen Hook abgeleitet und so nicht am Stück erprobt. Viele meiner 961 Zeilen gehen auf Eigenheiten meiner Ordner zurück. Mit weniger anzufangen ist kein Fehler.

```prompt
Bau mir einen Hook, der verhindert, dass du in deutschen Texten Umlaute und ß durch ae, oe, ue und ss ersetzt. Er läuft vor jedem Schreibvorgang und weist ihn ab, wenn er etwas findet. Die Meldung nennt das Wort und die richtige Schreibweise.

Wie er entscheidet
- Kein Suchmuster, sondern ein Wörterbuch. Ein Wort gilt nur dann als Fehler, wenn hunspell es weder deutsch noch englisch kennt und die Fassung mit Umlaut im deutschen Wörterbuch steht.
- hunspell läuft ausdrücklich mit einer UTF-8-Spracheinstellung, egal was die Shell vorgibt.
- Fehlt hunspell oder scheitert der Aufruf, lässt der Hook durch und meldet das sichtbar. Beim Start einer Sitzung prüft ein kurzer Test, ob er wirklich arbeitet.

Was er prüft
- Textdateien (.md, .txt) und Text, der über die Shell geschrieben wird: Commit-Nachrichten, Heredocs, Dateien auf anderen Rechnern.
- In Quelltext nur Kommentare und Zeichenketten.

Was er nicht prüft
- Befehle, die nur lesen, etwa grep nach der falschen Schreibweise.
- Code-Auszeichnung, Adressen, Pfade, Dateinamen, Schalter und Bezeichner mit Unterstrich.
- Feste Werte im Kopf einer Datei. Welche das sind, steht in einer Liste, die ich dir gebe.
- Zitate, wenn sie als solche gekennzeichnet sind.

Tests
- Zu jeder Ausnahme gehören zwei Fälle: einer, der durchgehen muss, und ein ähnlicher, der weiter abgewiesen wird.
- Mach danach eine Gegenprobe: Schwäche jede Regel einzeln ab. Mindestens ein Test muss dabei rot werden.
- Spiel den Hook gegen echte Befehle aus meinen letzten Sitzungen durch und zeig mir, was er abweisen würde.

Vorher
- Lies meine Anweisungsdateien und such nach Stellen, die selbst Namen ohne Umlaute verlangen.
- Schalte den Hook erst ein, wenn ich die Liste der abgewiesenen Befehle gesehen habe.
```

### Die Reihenfolge

1. Die eigenen Anweisungen durchsehen lassen. Vielleicht steht der Fehler dort als Vorschrift.
2. Das Prüfskript bauen und an vorhandenen Texten laufen lassen, noch ohne Hook.
3. Die Fehlalarme ansehen und daraus die Ausnahmen machen.
4. Den Hook für Textdateien einschalten und eine neue Sitzung starten. In der laufenden greift er womöglich noch nicht.
5. Erst danach die Shell dazunehmen.

Alte Texte aufzuräumen ist eine eigene Aufgabe. Dort gehört jede Ersetzung einzeln angesehen, denn „Fehlerkennung“ ist manchmal kein Tippfehler.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| 3.899 Funde statt 1.220 | `LC_ALL=C` zerlegt Umlaute in einzelne Bytes | UTF-8 fest vorgeben |
| Über 150 falsche Wörter blieben unbemerkt | der Hook prüfte die Schreibwerkzeuge, aber nicht die Shell | beide Wege prüfen |
| `grep` nach dem Fehler wurde abgewiesen | Lesen und Schreiben nicht unterschieden | Lesebefehle ausnehmen |
| Notizen mit festen Werten ließen sich nicht mehr speichern | eine Ausnahme lief vor der anderen | Liste fester Werte und ein Test dafür |
| Eine Korrektur ließ zu viel durch | nur der gemeldete Fall wurde getestet | zu jeder Ausnahme ein Gegenbeispiel |
| Sieben grüne Tests sagten wenig | keiner davon konnte die späteren Fehler zeigen | Gegenprobe und echte Befehle |

### Die Prüfliste

- Eine Notiz mit „Schluessel“ im Text wird abgewiesen, und die Meldung nennt „Schlüssel“.
- „queue“, „issue“ und „muss“ gehen durch.
- Eine Commit-Nachricht mit „fuer“ wird abgewiesen.
- `grep fuer notiz.md` läuft.
- Ohne `hunspell` erscheint ein Hinweis.

### Was es nicht kann

Ein Wörterbuch kennt keine Bedeutung. „Masse“ und „Maße“ sind beide richtig, also bleibt die Verwechslung stehen. Und gegen unverständliche Sätze hilft es gar nicht.
