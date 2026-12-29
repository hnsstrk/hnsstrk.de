---
title: "Hugo auf dem eigenen Server"
date: 2026-03-28T12:00:00+01:00
draft: false
description: "Ein Push zu GitHub, und mein Server baut die Webseite mit Hugo neu. Der Aufbau mit Nginx und einem kurzen Skript, und warum ein Zwischenordner dazugehört."
tags: ["hugo", "self-hosting", "nginx", "ci/cd", "static-site-generator"]
categories: ["Server und Netz"]
series: ["Diese Webseite"]
---

Bis Dezember 2026 stand in diesem Beitrag ein Irrtum: Hugo schreibe seine Dateien erst ins Ziel, wenn der Build geklappt hat. In einem Test mit Hugo 0.172 hat ein Build mit einem Fehler in einer Vorlage trotzdem 299 von 300 Seiten überschrieben.

Hugo baute bei mir direkt in das Verzeichnis, das der Webserver ausliefert. Ein Fehler in einer Vorlage hätte also gereicht, um fast die ganze Seite zu überschreiben. Inzwischen liegt ein Ordner dazwischen, und das Skript dafür passt auf eine Bildschirmseite.

<!--more-->

## Fertige Dateien statt Datenbank

WordPress setzt eine Seite bei jedem Aufruf neu zusammen, aus PHP, einer Datenbank und dem Theme. [Hugo](https://gohugo.io/) macht das ein einziges Mal, bevor jemand vorbeikommt. Aus Markdown-Dateien werden fertige HTML-Seiten, und der Webserver muss sie nur noch von der Platte lesen.

Datenbank, PHP und Anmeldeseite fallen damit weg, samt den Updates dafür. Die ganze Seite liegt als Quelltext in Git, und die Fassung von gestern bekomme ich mit einem `git revert` und einem Push zurück. Hugo kannte ich außerdem schon aus einem anderen Projekt. Es baut schnell und braucht kein Node.js.

Für eine Seite, die mehrere Leute ohne Technikkenntnisse im Browser pflegen sollen, würde man trotzdem etwas anderes nehmen.

## Warum nicht Netlify?

Netlify, Vercel oder Cloudflare Pages veröffentlichen so eine Seite kostenlos, und wer nur schnell online gehen möchte, ist dort besser aufgehoben. Allerdings begrenzen die kostenlosen Tarife Bandbreite und Bauzeit, und man hängt an den Entscheidungen des Anbieters.

Ein kleiner gemieteter Server kostet ab etwa 4 Euro im Monat, mit Domain sind es rund 60 bis 80 Euro im Jahr. Für eine persönliche Seite reicht er, denn das Ausliefern fertiger Dateien ist kaum Arbeit. Innerhalb Deutschlands kann das erste Byte in weniger als 100 Millisekunden beim Leser sein. In Messwerkzeugen heißt dieser Wert TTFB, „time to first byte“.

## Ein Push, und der Server baut

Zum Veröffentlichen schiebe ich eine Änderung auf den Branch `main`. Alles Weitere läuft von selbst:

```mermaid
graph TD
    A[Push auf main] --> B[GitHub Actions startet]
    B --> C{SSH-Verbindung klappt?}
    C -->|Ja| D[Skript auf dem Server: git pull]
    C -->|Nein| E[Workflow meldet Fehler]
    D --> F[Hugo baut in einen Zwischenordner]
    F --> G{Build erfolgreich?}
    G -->|Ja| H[rsync ins Webverzeichnis, neue Seite ist live]
    G -->|Nein| I[Alte Seite bleibt, Workflow meldet Fehler]
```

Üblich ist es, die Seite bei GitHub zu bauen und das Ergebnis auf den Server zu kopieren. Hugo ist auf meinem Server aber ohnehin installiert, und so muss kein fertiges Verzeichnis mit allen Bildern durchs Netz. GitHub löst nur noch aus.

Dafür gäbe es auch fertige Bausteine, die Actions anderer Leute. Eine fremde Action kann allerdings beliebigen Code ausführen und kommt dabei an die Zugangsdaten des Workflows. Der Aufruf per SSH ist kurz genug, um ihn selbst zu schreiben:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Deploy via SSH
        env:
          SSH_KEY: ${{ secrets.SSH_PRIVATE_KEY }}
          SSH_HOST: ${{ secrets.SSH_HOST }}
          SSH_USER: ${{ secrets.SSH_USER }}
          SSH_KNOWN_HOSTS: ${{ secrets.SSH_KNOWN_HOSTS }}
        run: |
          install -m 600 -D /dev/null ~/.ssh/deploy_key
          echo "$SSH_KEY" > ~/.ssh/deploy_key
          echo "$SSH_KNOWN_HOSTS" > ~/.ssh/known_hosts
          ssh -o StrictHostKeyChecking=yes \
              -i ~/.ssh/deploy_key \
              "${SSH_USER}@${SSH_HOST}" \
              "/opt/deploy/build-site.sh"
```

Die Zugangsdaten liegen als Secrets bei GitHub. Das Konto auf dem Server darf mit diesem Schlüssel nur das eine Skript starten.

An `SSH_KNOWN_HOSTS` ist der Deploy einmal hängen geblieben. Der Rechner bei GitHub startet jedes Mal leer und kennt den Server nicht, deshalb holte der Workflow dessen Host-Schlüssel zuerst bei jedem Lauf frisch mit `ssh-keyscan`. Dieses Werkzeug bricht seine Verbindungen ab, und das Programm `fail2ban` auf dem Server hielt die Abbrüche für Fehlversuche und sperrte den Absender aus. Es kam kein Deploy mehr durch. Seitdem ist der Schlüssel fest hinterlegt.

## Der Umweg über den Zwischenordner

Den Rest erledigt das Skript auf dem Server. Wichtig ist, wohin Hugo baut:

```bash
#!/bin/bash
set -euo pipefail

REPO_DIR="/srv/site"
DEPLOY_DIR="/var/www/site"

BUILD_DIR="$(mktemp -d)"
trap 'rm -rf "$BUILD_DIR"' EXIT

cd "$REPO_DIR"
git pull --ff-only origin main
git submodule update --init --recursive
hugo --minify --gc --destination "$BUILD_DIR"

[ -s "$BUILD_DIR/index.html" ] || { echo "Startseite fehlt"; exit 1; }
rsync -rl --checksum --delay-updates --delete-after "$BUILD_DIR/" "$DEPLOY_DIR/"
```

`set -e` bricht beim ersten Fehler ab. Scheitert Hugo, kommt `rsync` also gar nicht erst an die Reihe, und die alte Seite bleibt stehen. Danach wird noch geprüft, ob es überhaupt eine Startseite gibt.

## Lange speichern, aber nur mit Prüfsumme

Damit eine Seite beim zweiten Besuch sofort da ist, darf der Browser CSS und JavaScript ein Jahr lang behalten. Hugo hängt dafür eine Prüfsumme des Inhalts an den Dateinamen, aus `style.css` wird etwa `style.abc123.css`. Ändert sich die Datei, ändert sich auch der Name, und der Browser holt die neue. Die HTML-Seiten werden immer frisch geladen.

Den Bildern fehlte diese Prüfsumme zuerst. Ein ausgetauschtes Bild hieß weiter wie vorher, und im Browser blieb das alte.

## Mit einer KI nachbauen

Das alles lässt sich gut mit einer KI einrichten, die Dateien schreiben und Befehle ausführen kann. Der Auftrag unten ist aus meinem fertigen Aufbau abgeleitet. Am Stück erprobt habe ich ihn nicht.

### Was man braucht

- einen Linux-Server mit SSH-Zugang und eine Domain, die auf ihn zeigt
- ein Repository bei GitHub, auch ein privates geht
- Hugo auf dem eigenen Rechner und auf dem Server, möglichst in derselben Version
- etwas Übung im Terminal

### Der Auftrag

```prompt
Richte mir eine Hugo-Seite ein, die sich bei jedem Push auf main selbst veröffentlicht. GitHub Actions löst nur aus, gebaut wird auf meinem Server.

Aufbau
- Nginx liefert ein Verzeichnis mit statischen Dateien aus, mit HTTPS, HTTP/2 und Gzip.
- Ein eigenes Konto „deploy“ ohne sudo. Sein Schlüssel darf laut authorized_keys nur das Deploy-Skript starten.
- Der Workflow kommt ohne fremde Actions aus. Host, Konto, Schlüssel und Host-Schlüssel des Servers stehen in den GitHub Secrets.

Deploy-Skript
- Bricht beim ersten Fehler ab (set -euo pipefail).
- Holt den Stand mit git pull --ff-only und aktualisiert Submodule.
- Baut in einen temporären Ordner, nie direkt ins Webverzeichnis.
- Prüft, ob Startseite und eine Unterseite vorhanden und nicht leer sind.
- Überträgt erst dann mit rsync. Dabei nicht die Rechte des temporären Ordners übernehmen, sonst kann Nginx die Seite nicht mehr lesen.

Regeln
- Der Host-Schlüssel wird fest hinterlegt und nicht im Workflow geholt.
- Langes Caching nur für Dateien mit Hash im Namen, auch bei Bildern und Filmen. HTML wird immer neu geprüft.
- Melde Erfolg erst, wenn du die neue Seite über ihre Adresse abgerufen und die Änderung darin gefunden hast.

Vorgehen
- Lege zuerst alles lokal an und erkläre mir jede Datei in zwei Sätzen.
- Zeig mir die Befehle für den Server, bevor du dort etwas änderst.
- Frag nach Domain, Pfaden und Kontonamen, statt sie zu erfinden.
```

### Die Reihenfolge

1. Die Seite lokal bauen und mit `hugo server` ansehen.
2. Nginx mit einer einzigen Testdatei einrichten, bis sie über HTTPS erreichbar ist.
3. Das Deploy-Skript auf dem Server von Hand starten.
4. Den Schlüssel für `deploy` anlegen und auf das Skript beschränken.
5. Erst jetzt den Workflow dazunehmen.
6. Die Prüfliste durchgehen.

Wer mit dem Workflow anfängt, sucht Fehler an vier Stellen gleichzeitig.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Ein Fehler in einer Vorlage hätte die Seite überschrieben | Hugo baute direkt ins Webverzeichnis | temporärer Ordner, dann `rsync` |
| Der Deploy kam nicht mehr auf den Server | Der Workflow holte den Host-Schlüssel mit `ssh-keyscan`. Das bricht Verbindungen ab, und `fail2ban` sperrte den Runner aus | fester Host-Schlüssel |
| Ausgetauschte Bilder blieben die alten | langes Caching ohne Hash im Namen | Hash auch für Bilder |

### Die Prüfliste

- Eine kleine Textänderung ist nach dem Push auf der Seite zu sehen.
- Ein absichtlicher Fehler in einer Vorlage lässt den Workflow scheitern, und die alte Seite bleibt stehen.
- Mit dem Schlüssel von `deploy` bekommt man keine Shell.
- `curl -sI --http2 https://…` zeigt HTTP/2, mit `-H "Accept-Encoding: gzip"` auch die Komprimierung.
- Ein ausgetauschtes Bild erscheint, ohne dass man den Browser-Speicher leert.
- Eine gelöschte Seite liefert nach dem Deploy einen 404.

### Was es nicht kann

Der Aufbau taugt für Seiten, die sich beim Bauen fertigstellen lassen. Kommentare, Formulare und Anmeldungen brauchen etwas anderes. Und der Server will gepflegt werden, das nimmt einem kein Skript ab.
