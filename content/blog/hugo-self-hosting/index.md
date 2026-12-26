---
title: "Hugo auf dem eigenen Server"
date: 2026-03-28
draft: false
description: "Warum ein Static Site Generator wie Hugo gegenüber WordPress und Co. überlegen sein kann — und wie ein Self-Hosting-Setup mit Nginx und GitHub Actions aussieht"
tags: ["Hugo", "Self-Hosting", "Nginx", "CI/CD", "Static Site Generator"]
categories: ["Server und Netz"]
---

Wer heute eine Website aufsetzen möchte, steht schnell vor einer Grundsatzfrage: ein dynamisches CMS wie WordPress oder ein Static Site Generator wie Hugo? Beide Ansätze haben ihre Berechtigung. Dieser Artikel beleuchtet die technischen Unterschiede, erklärt die Vorteile statischer Seiten und beschreibt ein konkretes Self-Hosting-Setup mit Hugo, Nginx und einer CI/CD-Pipeline über GitHub Actions.

<!--more-->

## Statische Seiten vs. dynamische Systeme

WordPress betreibt rund 40 Prozent aller Websites im Internet. Es ist flexibel, gut dokumentiert und hat ein riesiges Plugin-Ökosystem. Gleichzeitig bringt es eine erhebliche Komplexität mit sich: eine Datenbank, eine PHP-Laufzeitumgebung, regelmäßige Updates für Core, Themes und Plugins — und eine Angriffsfläche, die mit jeder zusätzlichen Komponente wächst.

Ein Static Site Generator wie Hugo verfolgt einen anderen Ansatz. Der gesamte Content wird als Markdown-Dateien im Repository verwaltet. Beim Build-Prozess erzeugt Hugo daraus fertige HTML-, CSS- und JavaScript-Dateien. Der Webserver liefert diese Dateien direkt aus — ohne Datenbank, ohne serverseitige Logik, ohne Laufzeitabhängigkeiten.

### Der Unterschied im Request-Handling

Der zentrale Unterschied wird beim Betrachten eines einzelnen Seitenaufrufs deutlich:

```mermaid
graph LR
    subgraph "Dynamisch (WordPress)"
        A1[Browser] --> B1[Webserver]
        B1 --> C1[PHP Runtime]
        C1 --> D1[Datenbank]
        D1 --> C1
        C1 --> E1[Theme Engine]
        E1 --> F1[HTML generieren]
        F1 --> B1
        B1 --> A1
    end
```

```mermaid
graph LR
    subgraph "Statisch (Hugo)"
        A2[Browser] --> B2[Webserver]
        B2 --> C2[HTML-Datei lesen]
        C2 --> B2
        B2 --> A2
    end
```

Bei einem dynamischen CMS durchläuft jeder Request eine Kette aus PHP-Verarbeitung, Datenbankabfragen und Template-Rendering. Bei einer statischen Seite liest der Webserver eine fertige Datei von der Festplatte und liefert sie aus. Kein Interpretieren, kein Zusammenbauen, kein Warten auf die Datenbank.

### Vorteile eines Static Site Generators

**Sicherheit:** Ohne Datenbank, PHP und Login-Bereich gibt es keine SQL-Injection, keine Plugin-Schwachstellen und keinen Admin-Zugang, den man absichern muss. Die Angriffsfläche reduziert sich auf den Webserver selbst.

**Performance:** Nginx liefert statische Dateien mit minimaler Latenz aus. Unter 100 ms TTFB ist problemlos erreichbar. Es gibt keine Caching-Schichten, die man konfigurieren und invalidieren muss — die Dateien *sind* der Cache.

**Wartung:** Kein Datenbank-Backup, keine PHP-Version, die mit Plugins kollidiert, keine Sicherheitsupdates für dutzende Abhängigkeiten. Die gesamte Seite liegt als Quellcode im Git-Repository.

**Kosten:** Ein Static Site Generator benötigt keine leistungsstarke Serverinfrastruktur. Ein günstiger VPS reicht aus — die CPU-Last beim Ausliefern statischer Dateien ist vernachlässigbar.

**Versionierung:** Jede Änderung an Content, Templates und Konfiguration wird über Git nachvollziehbar dokumentiert. Rollbacks sind trivial.

### Wann ein CMS die bessere Wahl ist

Statische Seiten sind kein Allheilmittel. Wer Redakteure ohne technische Kenntnisse einbinden muss, häufig strukturierte Inhalte über ein Web-Interface pflegt oder komplexe serverseitige Logik benötigt, ist mit einem CMS oder einem Headless-CMS besser bedient. Für persönliche Seiten, Blogs und Dokumentation sind Static Site Generators hingegen eine technisch saubere Lösung.

## Managed Hosting vs. eigener Server

Wer sich für Hugo entschieden hat, steht vor der nächsten Frage: Wohin mit der fertigen Seite? Plattformen wie Netlify, Vercel oder Cloudflare Pages bieten kostenloses Hosting, automatische Deploys und eine einfache Einrichtung. Die kostenlosen Tarife haben allerdings Grenzen: Bandbreitenlimits, Build-Minuten-Budgets und eine Abhängigkeit von der Infrastruktur und den Produktentscheidungen des jeweiligen Anbieters.

Ein eigener Server bietet mehr Kontrolle — über Konfiguration, Abhängigkeiten und Laufzeit. Dieser Kontrollgewinn kommt mit entsprechendem Verwaltungsaufwand. Wer ohnehin schon andere Dienste auf einem VPS betreibt, kann die Website dort mithosten; der Zusatzaufwand bleibt dann überschaubar.

## Ein mögliches Setup: VPS + Hugo + Nginx

Ein verbreitetes Setup für das Self-Hosting statischer Seiten besteht aus:

- **Ein VPS** (etwa von Hetzner, Contabo oder einem anderen Anbieter) als Hosting-Plattform — ab etwa 4–8 Euro pro Monat
- **Hugo extended** für den Build — schnell, zuverlässig, keine Laufzeitabhängigkeiten
- **Nginx** für die Auslieferung der statischen Dateien

Nginx ist für statische Dateien sehr schnell. Gzip und HTTP/2 müssen dafür in der Konfiguration eingeschaltet sein. Damit lassen sich gute Ladezeiten erzielen — unter 100 ms TTFB aus Deutschland ist problemlos erreichbar. Für eine persönliche Seite, die hauptsächlich von Menschen in der DACH-Region besucht wird, ist ein globales Edge-Netzwerk in der Regel nicht notwendig.

### Hugo Pipes: Asset-Verarbeitung ohne externe Tools

Hugo bringt mit Hugo Pipes eine eigene Asset-Pipeline mit. CSS- und JavaScript-Dateien werden nicht einfach kopiert, sondern können beim Build verarbeitet werden:

- **Fingerprinting:** Hugo berechnet einen Hash über den Dateiinhalt und hängt ihn an den Dateinamen an (`style.abc123.css`). Ändert sich der Inhalt, ändert sich der Dateiname — Browser laden automatisch die neue Version.
- **Minification:** CSS und JS werden komprimiert, um die Dateigröße zu reduzieren.
- **Bundling:** Mehrere CSS- oder JS-Dateien können zu einer einzigen zusammengefasst werden.

Durch das Fingerprinting können Nginx-Cache-Header für Assets aggressiv gesetzt werden — ein Jahr Caching für CSS und JS, während HTML-Seiten immer frisch geladen werden. Lang cachen darf man allerdings nur Dateien mit Hash im Namen. Das gilt auch für Bilder: Wird ein Bild unter demselben Namen ausgetauscht, sehen Besucher sonst weiter das alte. Die Kombination aus Hugo Pipes und Nginx macht externe Build-Tools wie Webpack oder PostCSS für viele Anwendungsfälle überflüssig.

## Der Gesamtworkflow: Vom Editor bis zur Live-Seite

Bevor es um die technischen Details der CI/CD-Pipeline geht, lohnt ein Blick auf den Gesamtworkflow. Vom Schreiben eines Artikels bis zur Veröffentlichung durchläuft eine Änderung mehrere Stationen:

```mermaid
graph TD
    A[Lokale Entwicklung] -->|git commit + push| B[GitHub Repository]
    B -->|Push auf main löst Workflow aus| C[GitHub Actions Runner]
    C -->|SSH-Verbindung| D[Server: git pull]
    D --> E["Server: hugo baut in einen Zwischenordner"]
    E --> F["rsync ins Webverzeichnis"]
    F --> G[Nginx liefert neue Seite aus]

```

**Lokale Entwicklung:** Content wird als Markdown geschrieben, Templates und CSS lokal angepasst. Mit `hugo server` lässt sich die Seite lokal in Echtzeit begutachten — Hugo baut bei jeder Dateiänderung in Millisekunden neu.

**Git Push:** Ein `git push` auf den `main`-Branch löst den gesamten Deploy-Prozess aus. Es gibt keinen manuellen Deploy-Schritt, kein FTP, kein Hochladen einzelner Dateien.

**GitHub Actions:** Der CI/CD-Runner stellt eine SSH-Verbindung zum Server her und führt dort ein Deploy-Script aus.

**Server-Build:** Hugo baut die Seite auf dem Server in einen Zwischenordner. Hat das geklappt, kommen die Dateien ins Webverzeichnis, und Nginx liefert sie sofort aus.

**Rollback:** Da die gesamte Seite im Git-Repository liegt, ist ein Rollback ein `git revert` gefolgt von einem Push. Der gleiche Pipeline-Prozess baut die vorherige Version und stellt sie bereit. Kein Datenbank-Restore, kein Snapshot-Management — nur Git.

## CI/CD mit GitHub Actions

### Warum der Build auf dem Server stattfindet

Eine gängige Praxis bei CI/CD-Pipelines ist es, den Build auf dem Runner durchzuführen und das fertige Ergebnis per `rsync` oder `scp` auf den Server zu übertragen. Für eine Hugo-Seite gibt es einen einfacheren Ansatz: den Build direkt auf dem Server.

Die Gründe dafür:

- **Kein Artefakt-Transfer:** Ein fertiges `public/`-Verzeichnis muss nicht über das Netz übertragen werden. Bei einer Seite mit vielen Bildern spart das Zeit und Bandbreite.
- **Hugo ist bereits installiert:** Wenn der Server ohnehin Hugo vorhält, ist ein `hugo --minify` in unter einer Sekunde abgeschlossen.
- **Weniger Angriffsfläche auf dem Runner:** Der Runner führt keine Build-Tools aus, installiert keine Abhängigkeiten und checkt kein Repository aus. Er ist nur ein Trigger.

### Warum keine Third-Party Actions

Der GitHub Actions Marketplace bietet zahlreiche vorgefertigte Actions für SSH-Deploys, Hugo-Builds und vieles mehr. Der Einsatz solcher Actions birgt ein Supply-Chain-Risiko: Eine kompromittierte oder veränderte Third-Party-Action kann beliebigen Code auf dem Runner ausführen — mit Zugriff auf alle Secrets des Workflows.

Wer auf Third-Party-Actions verzichtet und ausschließlich eigene SSH-Befehle nutzt, reduziert diese Angriffsfläche erheblich. Der YAML-Workflow enthält dann nur eine SSH-Verbindung und einen Script-Aufruf — kein fremder Code, keine externen Abhängigkeiten.

### Der Workflow im Detail

```mermaid
graph TD
    A[Push auf main] --> B[GitHub Actions Workflow startet]
    B --> C{SSH-Verbindung erfolgreich?}
    C -->|Ja| D[Deploy-Script ausführen]
    C -->|Nein| E[Workflow schlägt fehl / Benachrichtigung]
    D --> F[git pull im Repository]
    F --> G["hugo --minify in den Zwischenordner"]
    G --> H{Build erfolgreich?}
    H -->|Ja| I[rsync, neue Seite ist live]
    H -->|Nein| J[Alte Seite bleibt, Workflow meldet Fehler]

```

Die Credentials für den SSH-Zugang — Host, Benutzername und privater Schlüssel — werden als GitHub Secrets hinterlegt. Der Deploy-User auf dem Server erhält minimale Rechte und kann per SSH ausschließlich das Deploy-Script ausführen.

### Ein vereinfachtes YAML-Beispiel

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

In `SSH_KNOWN_HOSTS` steht die Zeile mit dem Host-Schlüssel des Servers, wie sie auch in der eigenen `known_hosts` steht. Der Runner startet jedes Mal leer und kennt den Server sonst nicht.

Den Rest übernimmt das Skript auf dem Server:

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

Der Umweg über den Zwischenordner ist nötig. Hier stand bis Dezember 2026, Hugo schreibe erst ins Ziel, wenn der Build erfolgreich war. Das stimmt nicht: In einem Test mit Hugo 0.172 hat ein Build mit einem Fehler in einer Vorlage trotzdem 299 von 300 Seiten überschrieben.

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

## Abwägung: Kontrolle und Aufwand

Self-Hosting bedeutet: mehr Kontrolle, mehr Verständnis der eigenen Infrastruktur, aber auch mehr Eigenverantwortung. Die gesamte Konfiguration liegt als Code im Repository. Updates müssen selbst eingespielt, der Server muss gewartet werden.

Die laufenden Kosten — rund 60–80 Euro im Jahr für Server und Domain — sind überschaubar. Dem steht ein Setup gegenüber, das vollständig nachvollziehbar, versioniert und unabhängig von Plattformentscheidungen Dritter ist.

Für Menschen, die ohnehin Interesse an Infrastruktur und vollständiger Kontrolle über ihren Stack haben, ist Self-Hosting mit Hugo und Nginx ein solides Setup. Wer einfach nur schnell online gehen möchte, ist mit einer Plattformlösung wahrscheinlich besser bedient.
