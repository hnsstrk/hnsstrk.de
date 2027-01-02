---
title: "Eine Zeitung, die sich selbst schreibt"
date: 2026-07-05T22:22:23+02:00
draft: false
description: "Wie ein LLM-Agent, eine SQLite-Wissensbasis und ein statischer Generator jeden Morgen automatisch eine sicherheitspolitische Zeitung erzeugen und ausliefern."
tags: ["ki", "llm-agent", "hugo", "self-hosting", "automation", "static-site-generator"]
toc: true
featured_image: ""
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Jeden Morgen erscheint auf [news.hnsstrk.de](https://news.hnsstrk.de/) eine sicherheitspolitische Tageszeitung, die „Lage am Morgen“. Recherchiert, geschrieben und veröffentlicht wird sie von einer KI. Kein Mensch greift dabei ein, und keiner liest sie, bevor sie erscheint.

Interessanter als das Sprachmodell ist dabei die Mechanik drumherum. Wie wird aus dem, was es jeden Morgen abliefert, zuverlässig eine Webseite, die schnell ist und auf Dauer bestehen bleibt?

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Der Beitrag beschreibt den Juli. Seit September entsteht die Zeitung nicht mehr auf meinem Heimserver, und statt eines einzigen Laufs teilen sich mehrere die Arbeit am Morgen. Das steht in [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/). Schreiben und Ausliefern sind weiterhin getrennt.
{{< /callout >}}

{{< tldr >}}
Ein KI-Agent recherchiert im Netz, merkt sich die Fakten in einer Datenbank und schreibt eine Textdatei. Kleine Skripte machen daraus einen fertigen Beitrag, und ein `git push` stößt den Bau der Seite an. Auf dem öffentlichen Server liegt am Ende nur fertiges HTML.
{{< /tldr >}}

So sieht eine Meldung in der Ausgabe vom 5. Juli aus. Auf die Nachricht folgen eine Einordnung, ein Vermerk, wie sicher die Sache ist, und die Quelle:

![Eine Meldung aus der Lage am Morgen mit der Überschrift „NATO-Gipfel: Industrie wird zur Abschreckung“. Im selben Absatz folgen auf den Text „Warum es wichtig“, „Stand“ und die Quelle](meldung.webp "Eine Meldung aus der Ausgabe vom 5. Juli 2026, im Satz von damals")

## Angefangen hat es mit einer Nachricht

Am Anfang war die Lage nur ein Text, der jeden Tag über einen Messenger kam. Für einen kurzen Blick reicht das. Es fehlte aber alles, was eine Zeitung ausmacht: eine feste Adresse für jede Ausgabe, ein Archiv zum Durchsuchen, Verweise von einer Ausgabe auf die andere und eine Schrift, die sich gut liest.

Daraus sollte eine richtige Zeitung werden, auch wenn sie vollautomatisch entsteht. Offen im Netz stehen sollte davon so wenig wie möglich.

## Zwei Rechner, ein Push

Naheliegend wäre ein einziger Server, der alles erledigt. Zum Schreiben braucht es allerdings ein Sprachmodell, einen Scraper – also ein Programm, das Webseiten ausliest –, eine Datenbank und Zugriff auf die Kommandozeile. Zum Ausliefern reicht ein Webserver. Trennt man beides, bleiben Datenbank und API-Schlüssel von der öffentlichen Seite weg.

Deshalb arbeiten zwei Rechner zusammen. Die Redaktion war im Juli mein Heimserver, denn der war da und hatte Leistung übrig. Einmal am Tag liefen dort der Agent, die Datenbank und das Programm, das die Seite vorbereitet. Der zweite Rechner lieferte nur aus, und verbunden waren beide durch einen einzigen `git push`.

```mermaid
graph TD
    A[Agent recherchiert und schreibt] --> B[(Wissensbasis in SQLite)]
    B --> C[Skripte setzen die Ausgabe]
    C --> D[Hugo baut die Seite]
    D --> E[nginx liefert aus]
```

## Der Auftrag ist das Programm

Geschrieben wird die Zeitung von einem Agenten. Das ist ein Sprachmodell, dem ein Programm drumherum Werkzeuge gibt, hier Websuche, Scraper und Kommandozeile. Ein Zeitplan stieß im Juli jeden Morgen genau einen Lauf an.

Was in der Zeitung steht und wie sie aussieht, regelt zum großen Teil kein Code. Es steht in ganz normaler Sprache im Auftrag an das Modell, dem Prompt. Eine Regel darin lautete zum Beispiel: höchstens acht bis zehn Quellen je Ausgabe. Das hält die Kosten niedrig, und der Agent muss auswählen, statt alles nachzuerzählen, was er findet. Soll er mehr lesen oder seine Schlagzeilen anders bilden, wird ein Satz in diesem Auftrag geändert und keine Zeile Code.

Lesen soll er am liebsten die ursprüngliche Quelle oder ein verlässliches Medium. Viele Seiten geben bei einem einfachen Abruf aber keinen brauchbaren Text her, weil sie sich erst mit JavaScript aufbauen, voller Werbung stecken oder zuerst nach den Cookies fragen. Dafür gibt es [Firecrawl](https://www.firecrawl.dev/), einen Dienst, der die Seite aufbaut und sauberen Text zurückgibt. Heute ist er nur noch der Ausweg, wenn der gewöhnliche Abruf scheitert.

## Ein Gedächtnis aus Tabellen

Ein Sprachmodell weiß am nächsten Morgen nichts mehr von gestern. Deshalb schreibt der Agent alles, was er erfährt, in eine kleine SQLite-Datenbank:

- Personen, Organisationen, Orte und Ereignisse, mit anderen Schreibweisen, einer kurzen Erklärung und dem Zeitraum, für den die Angabe gilt
- jede Meldung mit Tag, Titel, Zusammenfassung, Einordnung und Stand
- jede zitierte Quelle mit Adresse, Titel und Herausgeber
- welche Quelle an welchem Tag welche Meldung belegt hat

Aus diesen Tabellen entstehen das Register am Fuß jeder Ausgabe und die laufende Statistik. Einen Haken hatte das im Juli noch: Beim Schreiben sah der Agent seine früheren Ausgaben gar nicht. Was dabei herauskam, steht in [Eine Zeitung, die sich selbst prüft](/blog/self-checking-newspaper/).

## Vom Text zur fertigen Seite

Am Ende schreibt der Agent eine einzige Markdown-Datei mit Schlagzeile, Datum, Einordnung und den Meldungen samt Links. Drei Skripte machen daraus die Ausgabe. Das erste hängt das Register an, das zweite bringt Schlagzeile und Zusammenfassung in die Form, die der Seitengenerator [Hugo](https://gohugo.io/) erwartet, und das dritte rechnet die Statistik neu. Inhalt erfindet keines davon.

Dann wird veröffentlicht. Auf dem öffentlichen Server liegt ein Git-Repository, in das die Redaktion die fertige Ausgabe schiebt. Kommt dort etwas an, startet ein kleines Skript, der `post-receive`-Hook, und lässt Hugo die Seite bauen.

Dabei gibt es eine Falle: Hugo überschreibt sein Ziel auch dann, wenn der Bau scheitert. Am besten baut man deshalb zuerst in einen Zwischenordner:

```bash
BUILD_DIR="$(mktemp -d)"
hugo --minify --destination "$BUILD_DIR" &&
  [ -s "$BUILD_DIR/index.html" ] &&
  rsync -rl --checksum --delay-updates --delete-after "$BUILD_DIR/" /var/www/zeitung/
```

Übertragen wird nur, wenn der Bau ohne Fehler durchgelaufen ist und eine Startseite dabei herauskam. Sonst bleibt die alte Seite stehen.

Danach liegen auf dem Server nur noch Dateien, und nginx muss beim Aufruf weder etwas berechnen noch etwas nachschlagen. Eine neue Ausgabe ist Sekunden nach dem Push zu lesen. Der Preis dafür ist der eine Bauschritt bei jeder Veröffentlichung.

## Kein Mensch liest vorher mit

Einzelne Angaben in der Zeitung können unvollständig oder falsch sein, denn vor dem Erscheinen prüft sie kein Mensch. Wegen der wenigen Quellen geht sie nicht sehr tief, und passiert wenig, bleibt auch die Ausgabe dünn. Dazu hängt der Ton des Blattes an einem einzigen Auftrag: Steckt eines Tages ein anderes Modell dahinter, klingt dieselbe Zeitung vielleicht ganz anders.

Für einen Versuch mit automatischen Nachrichten halte ich das für vertretbar, solange es offen dabeisteht. Auf der Seite steht es auf Latein: *Non manu hominis*, nicht von Menschenhand.
