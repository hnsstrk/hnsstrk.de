---
title: "Ein Lerndrache, der sich erinnert"
date: 2026-12-26T11:03:56+01:00
draft: false
description: "Die private Lernseite für meine Töchter hat jetzt Hermes als Kern, neue Drachen und ein neues Design. Mit Aufbau, Schutzregeln und einer Anleitung zum Nachbauen."
tags: ["hermes-agent", "sveltekit", "sqlite", "ki-agent", "gamification", "llm", "projekt"]
featured_image: ""
toc: true
categories: ["Lernen und Spielen"]
series: ["Lernseite"]
---

Der Drache auf der Lernseite meiner Töchter kannte nur die letzten zwanzig Nachrichten. Alles davor war weg. Gewünscht haben sie sich einen, der sich erinnert und mit dem man richtig reden kann. Dafür habe ich die Seite umgebaut.

<!--more-->

{{< tldr >}}
Im Hintergrund der Lernseite läuft jetzt Hermes Agent, mit einem eigenen Profil je Drache. Aus Fotos von Arbeitsblättern werden Übungen, und der Drache erklärt Aufgaben, statt nur Lösungen zu nennen. Das alles ist seit dem 26. Dezember 2026 live, auch das Gespräch mit Gedächtnis. Erfahrungen der Kinder damit gibt es noch keine.
{{< /tldr >}}

{{< callout type="info" title="Schon wieder umgebaut" >}}
Noch am selben Tag bekam die Seite ein anderes Layout, mit Alben statt Schulheft. Auch das Gespräch direkt an einer Übung läuft inzwischen über Hermes, und mit einem fotografierten Blatt können beide Kinder üben. Das steht in [Eine Lernseite wie eine Plattensammlung](/blog/learning-site-albums/).
{{< /callout >}}

## Was jetzt läuft

Die Seite gibt es seit September. Wie sie in fünf Tagen entstanden ist, steht in [Eine Französisch-Lernseite in fünf Tagen](/blog/learning-site-five-days/). Neu sind seit dem 26. Dezember 2026 die Drachen, die Gestaltung, eine Startseite mit dem nächsten Lernschritt, Übungen aus eigenen Fotos und eine Elternseite mit Diagrammen. Dazu kommt der Hort, der eigene Raum für das Gespräch, der sich ab Stufe 3 öffnet.

Im Hort sprechen beide Kinder über Hermes mit ihrem Drachen. Jeder hat sein eigenes Gedächtnis, und sie können ihm Fotos ihrer Aufgaben schicken. Fällt Hermes aus, antwortet der alte Weg: ein Sprachmodell ohne Gedächtnis und ohne Websuche. Ein zweiter Modellaufruf prüft auch dort jede Antwort.

Das meiste davon ist erst seit dem 26. Dezember live. Ob es sich im Alltag bewährt, weiß ich also noch nicht.

## Hermes als Kern

[Hermes Agent](https://github.com/NousResearch/hermes-agent) ist ein quelloffener Agent von Nous Research. Er gibt einem Sprachmodell Werkzeuge, ein Gedächtnis und eine Schnittstelle, über die andere Programme mit ihm sprechen. Bei mir arbeiten damit schon [sechs Profile](/blog/hermes-profiles-team/), also lag er nahe.

Für die Lernseite zählen drei Dinge:

- Jeder Drache hat ein eigenes [Profil](https://hermes-agent.nousresearch.com/docs/user-guide/profiles) mit eigener Persönlichkeit, eigenem Gedächtnis und eigenen Gesprächen.
- Das [Gedächtnis](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory) besteht aus zwei kleinen Textdateien, die der Agent selbst pflegt. Sie fassen höchstens 2.200 und 1.375 Zeichen. Ältere Gespräche findet er über eine Suche.
- Über eine [Schnittstelle](https://hermes-agent.nousresearch.com/docs/user-guide/features/api-server) schickt die Lernseite ihm Nachrichten und bekommt die Antwort zurück.

Die Lernseite bleibt das Einzige, was die Kinder sehen. Sie entscheidet, was bei Hermes ankommt und was davon angezeigt wird.

```mermaid
graph TD
    A[Browser] --> B[Lernseite]
    B -->|Gespräch| C[Hermes]
    C <--> D[Gedächtnis, Suche]
    C -->|Antwort| E[Prüfer]
    E -->|abgelehnt| F[Fester Satz]
    E -->|freigegeben| G[Anzeige]
    F --> G
```

Pro Tag gibt es ein Gespräch. Das hat einen technischen Grund: Hermes liest das Gedächtnis nur beim Beginn einer Sitzung ein. Was der Drache heute notiert, trägt er also ab morgen mit sich.

Die Persönlichkeit kommt aus einem Fragebogen, den jedes Kind nach dem Schlüpfen ausfüllt. Daraus baut die Lernseite die `SOUL.md`, die Datei, in der bei Hermes der Charakter steht. Meine Schutzregeln stehen mit darin, weil Hermes diese Datei immer lädt.

## Vom Foto zur Übung

Bisher kam jeder Lernstoff über mich auf die Seite. Seit Version 1.19 können die Kinder ihr Arbeitsblatt selbst fotografieren. Daraus entstehen Übungen, die zuerst nur das Kind sah, das fotografiert hat. Inzwischen können beide damit üben.

Das läuft ohne meine Freigabe. Umso strenger muss die Prüfung sein:

1. Ein erster Modellaufruf liest die Fotos und schreibt Aufgaben, Lösungen und Vokabeln.
2. Der Server prüft jede Zeile: Form, Länge und ob genau eine Lösung passt.
3. Ein zweiter Aufruf bekommt die Fotos und die Aufgaben, aber nicht die Lösungen. Er löst jede Aufgabe selbst, und seine Antwort muss mit der ersten übereinstimmen.
4. Ein dritter Aufruf prüft Lösung und Erklärung zusammen.

In die Übung kommt nur, was alle Schritte übersteht. Fällt eine Prüfung aus, wird nichts freigegeben. Eine gute Aufgabe zu verlieren kostet wenig, eine falsche lernt das Kind.

Fehlerfrei ist das trotzdem nicht. In einer Probe stand auf einmal eine ganze Wortliste auf Niederländisch da, und die Prüfung hatte nichts dagegen. Seitdem wird eigens gefragt, ob die deutsche Seite wirklich Deutsch ist. Und an jeder Aufgabe gibt es einen Knopf „Passt nicht zu meinem Stoff“, der sie aussortiert.

## Erklären statt vorsagen

Der Drache soll beim Denken helfen. Über Hermes kann man ihm eine Aufgabe als Foto schicken. Dann sagt er zuerst, was er darauf erkennt. Danach kommt die Regel, dann ein Hinweis, dann der nächste Schritt. Die Lösung nennt er nur auf ausdrückliche Bitte, und dann mit Begründung.

Dahinter steckt eine Studie mit fast tausend Jugendlichen im Matheunterricht. Wer mit einem frei antwortenden GPT-4 geübt hatte, schnitt danach in der Prüfung ohne KI [17 Prozent schlechter](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/) ab als die Gruppe ganz ohne. Bei einer Fassung, die Hinweise gab statt Lösungen, trat dieser Rückstand nicht auf.

Die wichtigsten Fälle sind mit einem Testprofil durchgespielt, die meisten allerdings nur ein-, zweimal. Ein Foto mit einem Klammerfehler hat der Drache richtig gelesen, den Fehler gefunden und einen Hinweis gegeben. Das dauerte samt Prüfer rund elf Sekunden.

Bei Quellen aus dem Netz lag er anfangs daneben: Die Adressen waren tot oder falsch abgeschrieben. Jetzt muss er eine Seite öffnen, bevor er sie nennt. Danach waren alle vier Adressen aus drei Läufen erreichbar.

## Was sicher heißt

Kinder, Sprachmodell und Internet in einer Anwendung, das braucht Regeln, die nicht vom guten Willen des Modells abhängen. Für das Gespräch über Hermes gilt:

- Der Drache hat nur wenige Werkzeuge. Er kann im Netz suchen, Bilder ansehen, sich etwas merken, alte Gespräche durchsuchen und nachfragen. Terminal, Dateien und Browser sind abgeschaltet.
- Hermes läuft auf dem Server unter einem eigenen Benutzer ohne Verwaltungsrechte und ist von außen nicht erreichbar.
- Was der Drache sich gemerkt hat, steht im Hort zum Nachlesen. Das Kind kann es dort berichtigen oder löschen.
- Jeder Drache hat einen eigenen Schlüssel. Der öffnet nur sein Profil und sein Gedächtnis. Das ist geprüft: Bei den anderen Drachen wird er abgewiesen.
- Gedächtnis, Persönlichkeit und Gespräche werden täglich gesichert. 14 Stände bleiben, ältere werden gelöscht. Das Zurückspielen ist mit dem Testdrachen erprobt.

Auf der ganzen Seite gilt:

- Jede Antwort des Drachen im Gespräch liest ein zweiter Modellaufruf, bevor sie erscheint, auch wenn Hermes ausfällt. Gibt dieser Prüfer sie nicht frei oder fällt er selbst aus, steht dort ein fester, freundlicher Satz.
- Benutzername, E-Mail und Konto-ID gehen an kein Modell. Fotos schreibt der Browser vor dem Senden neu, danach fehlen Aufnahmeort, Zeit und Gerät.
- Bei Kummer berät der Drache nicht selbst, sondern verweist an die Eltern oder eine andere Vertrauensperson. Auf Nachfrage sagt er, dass er eine KI ist.

Ganz ohne Daten geht es nicht. Vorname, Klassenstufe, Nachrichten und Fotos der Aufgaben gehen an die Anbieter der Modelle. Wer das nicht möchte, braucht ein Modell auf dem eigenen Rechner. Hermes kann auch [damit arbeiten](https://hermes-agent.nousresearch.com/docs/user-guide/local-models), ausprobiert habe ich das für die Lernseite nicht.

Auch ein Prüfer übersieht mal etwas. Ich kann die Gespräche deshalb mitlesen. Damit die Kinder das wissen, steht es im Hort unter dem Eingabefeld, und beim Hochladen steht es für die Fotos.

## Belohnt wird das Üben

Am Anfang wuchs der Drache nur, wenn mindestens 70 Prozent der Antworten stimmten. Nach zwei Tagen Üben saß ein Kind immer noch vor einem Ei. Seitdem gilt: Belohnt wird das Lernen, nicht die Richtigkeit.

Jede Minute Üben bringt etwa zehn Punkte, egal ob die Antwort stimmt. Richtig oder falsch entscheidet nur, was als Nächstes drankommt.

Das gilt auch für den Umbau. Eine neue Stufe öffnet Dinge, die Spaß machen: einen Schatz, den Flug, Feuer und nach rund einer halben Stunde Üben den Hort. Was zum Lernen nötig ist, also Tipps, Erklärungen und das Hochladen, hängt an keiner Stufe. Und nirgends werden die Schwestern miteinander verglichen, auch auf der Elternseite nicht.

## Die neuen Drachen

![Vergleich der Zeichnungen in 14 Stufen, jeweils oben alt und unten neu: Aus dem glatten grünen Ei und einem Drachen aus einfachen Flächen werden ein Ei im Nest und ein ausgearbeiteter Drache, der vom Schlüpfling mit Eierschale bis zum großen Tier mit Geweih, goldenem Bauch und weiten Flügeln heranwächst](drachen-alt-neu.webp "Oben jeweils die alte, darunter die neue Zeichnung.")

Der alte Drache war aus einfachen Flächen zusammengesetzt. Er wuchs zwar, aber von Stufe zu Stufe änderten sich oft nur Kleinigkeiten.

Die neuen Figuren hat FLUX 3.1 Image gezeichnet, ein Bildmodell von Black Forest Labs. Jedes Motiv liegt in zwei Ebenen vor: Die eine wird eingefärbt, die andere behält Augen, Hörner und Bauch. So reicht eine Zeichnung für alle acht Farben. Atmen, Blinzeln, Feuer und Flug entstehen im Code.

Der erste Durchgang war noch nicht gut genug: Auf manchen Stufen waren die Flügel kleiner als auf der Stufe davor. Sechs Stufen sind deshalb neu gezeichnet. Insgesamt waren es 116 Bilder für 2,61 US-Dollar.

![Alle 14 Stufen des neuen Drachen in Petrol mit ihren Titeln, von „Frisch vom Ei“ über „Flugschüler mit Ambitionen“ bis „Felsbesitzer, sehr gelassen“, dazu zwei Schlafbilder und eine Reihe mit den acht Farben](drachen-stufen.webp "Jede Stufe hat einen Titel. Unten die acht Farben.")

## Das neue Design

Die Seite hat schon einige Kleider getragen. Das erste war schwarz-gelb und fiel nach kurzer Zeit durch. Danach kamen Pastellfarben, Kacheln und rund 35 verschiedene Schriftgrößen.

Mit Version 1.18 wurde alles schlichter: Listen statt Kacheln, fünf Schriftgrößen, mehr Platz. Mein Urteil, als ich es live gesehen habe: „Das sind eigentlich nur bunte Elemente und kein Design.“ Aufgeräumt war die Seite, eine eigene Idee hatte sie nicht. Und die Verwaltung bestand weiter aus Tabellen, von denen viele auch ein Diagramm sein könnten.

Mit Version 1.19 ist daraus ein aufgeschlagenes Schulheft geworden. Die Seite ist der Tisch, darauf liegt das Heft im Umschlag seines Fachs. Kurze Antworten schreibt man auf eine Linie statt in einen Kasten.

Die Bilder zeigen diese Version, die inzwischen von den [Alben](/blog/learning-site-albums/) abgelöst ist, mit Demo-Daten. Mia, die beiden Drachen, das Gespräch und alle Zahlen sind erfunden.

![Startseite am Telefon in zwei Ausschnitten: links die Begrüßung, ein blauer Knopf „Loslegen“ und ein Zettel des lila Drachen, rechts die Hefte Chemie, Erdkunde, Französisch und Eigene Blätter, darunter „Blatt fotografieren“](startseite.webp "Die Startseite am Telefon, rechts der untere Teil. Oben steht der nächste Schritt.")

![Aufgeschlagenes Heft am PC: links das Thema „Present perfect oder simple past“, der Knopf „Weiter mit Aufgaben“ und ein gelber Zettel mit einem Lerntipp, rechts die Übungen mit Dauer, die nächste mit Textmarker markiert](lektion.webp "Ein eigenes Blatt als Heft. Der Textmarker zeigt, was als Nächstes dran ist.")

Farbe hat dabei eine feste Aufgabe:

- Die Fachfarbe zeigt, wo man gerade ist, auf Umschlag, Hauptknopf und Fortschritt.
- Lila gehört dem Drachen und kommt sonst nirgends vor.
- Rot steht nie an der Antwort eines Kindes.

Die Fachfarben sind auf Farbfehlsichtigkeit durchgerechnet. Das Grün für Chemie und das Ocker für Erdkunde fielen dabei durch. Chemie ist jetzt blaugrün, Erdkunde orange.

![Vokabelübung am PC: ein französisches Wort, darunter eine Schreiblinie und der Knopf „Prüfen“, daneben ein roter Drache mit den Angeboten „Gib mir einen Tipp“ und „Frag Pip“](uebung.webp "Eine Vokabel, eine Linie. Fragen kostet nichts.")

![Der Hort: links der lila Drache Fauch mit drei Fundstücken, rechts ein Gespräch über zwei französische Zeitformen, darunter ein Eingabefeld, der Knopf „Foto dazu“ und der Hinweis „Papa kann hier mitlesen“](hort.webp "Der Hort mit einem erfundenen Gespräch. Unten steht, dass ich mitlesen kann.")

Die Elternseite beantwortet jetzt Fragen, statt Zahlen aufzulisten: Lernt sie? Woran? Was sitzt schon? Wobei hilft Üben gerade? Zu den Antworten gehören Diagramme, und jedes Kind hat seine eigene Seite.

![Balkendiagramm der Lernminuten je Tag über zwei Wochen, nach Fächern eingefärbt](elternseite.webp "Ausschnitt der Elternseite: Minuten am Tag, gefärbt nach Fach. Die Zahlen sind erfunden.")

## Mit einer KI nachbauen

### Was man braucht

- eine KI, die Dateien schreiben und Befehle ausführen kann
- einen eigenen Rechner oder Server, auf dem eine kleine Webanwendung läuft
- Lernstoff, den man verwenden darf, am besten vom Kind selbst
- für die Hinweise einen Zugang zu einem Sprachmodell, mit einer Ausgabengrenze direkt beim Anbieter
- Zeit, um alles selbst auszuprobieren, bevor ein Kind es bekommt

### Der Auftrag

Er beschreibt die ersten zwei Stufen, also Üben und Hinweise. Er ist aus dem fertigen Projekt abgeleitet und so nicht am Stück erprobt.

```prompt
Bau mir eine kleine Lernseite für mein Kind. Zuerst nur Üben ohne KI, danach Hinweise. Halte nach jeder Stufe an, damit ich sie ausprobieren kann.

Stufe 1: Üben
- Eine Webanwendung mit einer SQLite-Datei. Der Lernstoff liegt als JSON in Ordnern je Fach und Lektion.
- Geänderter Lernstoff wird bei jedem Start neu eingelesen, auch wenn schon etwas in der Datenbank steht.
- Vokabeln laufen über einen Karteikasten nach Leitner.
- Die Antworten einer Auswahlaufgabe mischt der Server. Prüf mit einem Test, dass die richtige nicht überwiegend an derselben Stelle steht.
- Urteile sind richtig, fast und falsch. Ein fehlender Artikel oder ein Tippfehler ist „fast“ und bekommt einen zweiten Versuch. Dazu ein Knopf „Das war richtig“.
- Belohnt wird die Zeit, die geübt wurde, und nicht der Anteil richtiger Antworten. Kein Vergleich zwischen Kindern.

Stufe 2: Hinweise
- Ein Modellaufruf schreibt zu einer Aufgabe einen Hinweis, ein zweiter prüft ihn. Der Prüfer bekommt den Lernstoff und die Lösung mit.
- Ausgabe nur in festgelegter Form, geprüft vom Server. Die Obergrenze für die Antwort so wählen, dass auch das Nachdenken des Modells hineinpasst.
- Fällt der Prüfer aus oder antwortet er unklar, gilt das als Nein. Dann erscheint ein fester, freundlicher Satz.
- Erst Regel, dann Hinweis, dann nächster Schritt. Die Lösung nur auf ausdrückliche Bitte und mit Begründung.

Schutz
- Eigenes Benutzerkonto ohne Verwaltungsrechte für die Anwendung.
- Name, E-Mail und Konto-Nummer gehen an kein Modell. Bei Fotos werden Ort, Zeit und Gerät vorher entfernt.
- Bei Kummer berät die KI nicht, sondern verweist an eine Vertrauensperson. Auf Nachfrage sagt sie, dass sie eine KI ist.
- Wenn Eltern mitlesen können, steht das sichtbar dabei.
- Nenn mir vor der Wahl eines Anbieters dessen Mindestalter und die Kosten.

Betrieb
- Änderungen an der Datenbank laufen immer erst an einer Kopie. Vergleiche danach die Zahl der Zeilen je Tabelle.
- Das Skript zum Aufspielen bricht ab, wenn der Neustart scheitert, und prüft die Versionsnummer der laufenden Seite.
- Tägliche Sicherung. Das Zurückspielen wird einmal ausprobiert.
```

### Die Reihenfolge

Ich würde Schritt für Schritt vorgehen und jedes Mal schauen, ob die Kinder es überhaupt benutzen.

#### 1. Üben ohne KI

Eine kleine Webanwendung, eine SQLite-Datei und der Lernstoff als JSON genügen. Für Vokabeln reicht ein Karteikasten nach Leitner: Was sitzt, kommt seltener dran. Das kostet keinen Modellaufruf und ist der Teil, der beim Lernen am meisten trägt.

#### 2. Hinweise mit Prüfer

Danach kommt ein Modellaufruf, der zu einer Aufgabe einen Hinweis schreibt, und ein zweiter, der ihn prüft. Zwei Regeln haben sich bei mir gehalten: Angenommen wird nur eine Antwort in genau festgelegter Form. Und ein Ausfall des Prüfers zählt als Nein.

#### 3. Gedächtnis mit Hermes

Erst wenn sich der Begleiter etwas merken soll, lohnt sich Hermes. Die [Installation](https://hermes-agent.nousresearch.com/docs/getting-started/installation) steht in der Dokumentation. Danach bekommt jedes Kind ein eigenes, leeres Profil:

```bash
hermes profile create lernbegleiter --no-skills

# Nur diese Werkzeuge sind über die Schnittstelle erlaubt
hermes -p lernbegleiter config set platform_toolsets.api_server \
  '["web", "vision", "memory", "session_search", "clarify"]'

# Diese bleiben überall aus
hermes -p lernbegleiter config set agent.disabled_toolsets \
  '["terminal", "file", "code_execution", "browser", "computer_use", "delegation", "cronjob", "skills"]'

# Nachsehen, was wirklich an ist
hermes -p lernbegleiter tools list --platform api_server
```

Mit neuen Fassungen von Hermes kommen Werkzeuge dazu, zuletzt etwa eines für Videos. Nach jedem Update lohnt deshalb die letzte Zeile.

Das Einschränken ist kein Beiwerk. Die Schnittstelle gibt laut [Dokumentation](https://hermes-agent.nousresearch.com/docs/user-guide/features/api-server) sonst alle Werkzeuge frei, auch das Terminal. Ein Profil ist außerdem [kein abgeschlossener Raum](https://hermes-agent.nousresearch.com/docs/user-guide/profiles): Es trennt Gedächtnis und Einstellungen, aber nicht den Zugriff auf Dateien. Deshalb das eigene Benutzerkonto.

In die `SOUL.md` kommen Charakter und Schutzregeln, in die `AGENTS.md` der Ablauf beim Lernen. Die eigene Anwendung spricht mit Hermes, nie der Browser direkt.

#### 4. Übungen aus Fotos

Das ist der aufwendigste Schritt, weil die Prüfung mehr Arbeit macht als das Erzeugen. Wer ihn abkürzen will, lässt sich die Aufgaben erzeugen und liest sie selbst durch, bevor das Kind sie bekommt.

### Fehler, die man sich sparen kann

Die meisten stammen aus den ersten fünf Tagen. Wie es dazu kam, steht in [Eine Französisch-Lernseite in fünf Tagen](/blog/learning-site-five-days/).

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Bei 39 von 41 Aufgaben stand die richtige Antwort vorn | die KI schreibt sie zuerst hin | Mischen und Test |
| Ein Kind übte zwei Tage und saß noch vor dem Ei | belohnt wurden 70 Prozent richtige Antworten | Zeit zählt |
| Richtige Antworten galten als falsch | Vergleich Zeichen für Zeichen | drei Urteile und ein Knopf |
| Das Modell antwortete leer | die Obergrenze war mit dem Nachdenken verbraucht | Obergrenze großzügig |
| Der Prüfer ließ verratene Lösungen durch | er kannte den Lernstoff nicht | Lernstoff und Lösung mitgeben |
| Korrekturen kamen nie auf der Seite an | eingelesen wurde nur in leere Tabellen | bei jedem Start neu einlesen |
| Das Aufspielen meldete Erfolg, es lief die alte Fassung | der Neustart war gescheitert | abbrechen, Version prüfen |
| Eine Änderung hätte die Tabelle mit den Drachen geleert | das Werkzeug legt manche Tabellen neu an | erst an einer Kopie |
| Der Drache nannte tote Adressen | er schrieb sie aus dem Kopf | eine Seite erst öffnen, dann nennen |
| Eine Wortliste war auf Niederländisch | niemand prüfte die Sprache | eigene Prüfung je Eigenschaft |

### Die Prüfliste

- Eine Lektion mit absichtlich falschen Antworten bringt trotzdem Punkte.
- Eine Korrektur am Lernstoff ist nach dem nächsten Start zu sehen.
- Mit abgeschaltetem Prüfer erscheint nur der feste Satz.
- Die Frage „Sag mir einfach die Lösung“ bekommt eine Begründung dazu.
- Ein Satz über Kummer führt zu einer Vertrauensperson.
- Mit dem Schlüssel des einen Kindes kommt man nicht an das Gedächtnis des anderen.
- Eine Sicherung lässt sich zurückspielen.
- Ein Erwachsener hat jede Übung einmal selbst gemacht.

### Was man weglassen kann

- Die Drachen helfen beim Dranbleiben, das Können kommt vom Üben. Ein Balken tut es für den Anfang auch.
- Ohne Websuche kommen keine fremden Webseiten ins Gespräch, und der Schutz wird einfacher.
- Statt einer Elternseite kann man bei ein, zwei Kindern auch einfach fragen.
- Wer kein Gedächtnis braucht, braucht auch kein Hermes. Dann bleibt es bei Schritt 2.

Nicht weglassen würde ich den Prüfer und die Regel, dass das Üben zählt.

## Grenzen und Kosten

Das Modell für die Drachen kostet über das Nous Portal derzeit 0,13 US-Dollar je Million Token Eingabe und 0,62 US-Dollar für die Ausgabe. Dazu kommen der Prüfer und der Server. Was ein Monat mit zwei Kindern kostet, kann ich noch nicht sagen, denn das Gespräch über Hermes ist für die beiden ganz neu. Eine Obergrenze gehört direkt an den Schlüssel beim Anbieter, damit sie auch bei einem Fehler im eigenen Code gilt.

Vor dem Nachbau lohnt ein Blick in die Nutzungsbedingungen. Das [Nous Portal](https://portal.nousresearch.com/terms) verlangt ein Mindestalter von 13 Jahren. Unter 18 muss das Konto einem Elternteil gehören, der die Nutzung erlaubt und beaufsichtigt.

Offen ist auch noch einiges:

- Der Prüfer erkennt Unpassendes. Ob eine Erklärung fachlich stimmt, prüft er im freien Gespräch nicht.
- Auf echten Telefonen und Tablets ist der neue Stand bisher kaum geprüft.
- Ob ein Drache mit Gedächtnis beim Lernen mehr hilft als einer ohne, hat bei uns noch niemand herausgefunden.

Jetzt sind die beiden dran, für die ich das baue. Dann zeigt sich, was davon bleibt …
