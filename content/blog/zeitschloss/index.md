---
title: "Sudo auf Zeit"
kurz: "Befristete Adminrechte auf Servern"
date: 2026-12-25T13:45:33+01:00
draft: false
description: "Zeitschloss erlaubt auf meinen Servern sudo ohne Passwort für eine begrenzte Zeit. Wie das technisch funktioniert und wie man es mit einer KI nachbaut."
tags: ["zeitschloss", "macos", "swiftui", "sudo", "ssh", "systemd", "sicherheit", "claude-code"]
toc: true
featured_image: "tueren.webp"
featured_alt: "Fünf Türen nebeneinander. Eine steht weit offen und wirft Licht auf den Teppichboden, eine nur einen Spalt, die übrigen sind zu."
categories: ["Server und Netz"]
---

Claude Code arbeitet bei mir auch auf den Servern. Viele Befehle brauchen dort Administratorrechte, und die vergibt `sudo` erst nach Eingabe des Passworts. Dann bleibt Claude Code stehen, denn eintippen kann und soll es das nicht. Die übliche Lösung heißt `NOPASSWD`. Sie schaltet die Frage nach dem Passwort ab, und zwar so lange, bis jemand sie wieder entfernt. Ich wollte eine, die von selbst aufhört.

<!--more-->

Daraus ist Zeitschloss geworden, eine kleine Mac-App mit einem Gegenstück auf dem Server. Ich wähle ein Konto auf einem Server und eine Dauer zwischen fünf Minuten und acht Stunden. So lange geht `sudo` dort ohne Passwort, danach sperrt der Server.

Im ersten Teil steht, wie das funktioniert. Im zweiten steht, wie man es sich mit einer KI selbst baut.

## Der Weg eines Befehls

Die App ist nur die Bedienung. Alles, was mit Rechten zu tun hat, passiert auf dem Server:

1. Die App meldet sich per SSH, dem üblichen Fernzugang für Server, bei einem eigenen Konto namens `wartung` an und schickt einen kurzen Befehl, zum Beispiel `offen 60 admin`.
2. Der SSH-Dienst startet statt einer Shell, also statt einer Eingabezeile für beliebige Befehle, immer dasselbe Programm, das Tor. Es vergleicht den Befehl mit einem festen Muster und lehnt alles andere ab.
3. Das Tor ruft über `sudo` den Helfer auf. Er ist das einzige Programm, das `wartung` als root starten darf, also mit allen Rechten.
4. Der Helfer prüft Konto und Dauer noch einmal, schreibt die Regel für `sudo` und antwortet mit einer Zeile JSON.

Tor und Helfer sind zwei kurze Python-Skripte ohne zusätzliche Pakete. Einen Dienst, der dauernd läuft, oder einen weiteren offenen Port gibt es nicht.

## Zwei Schlüssel

Welcher Schlüssel was darf, steht auf dem Server in der Datei `authorized_keys`:

```text
restrict,command="/usr/local/libexec/wartung-tor lesen" ssh-ed25519 AAAA… Status
restrict,command="/usr/local/libexec/wartung-tor schalten" ssh-ed25519 AAAA… Schalten
```

`restrict` schaltet Terminal, Weiterleitungen und Agent ab. `command` legt das Programm fest, egal was die Gegenseite ausführen möchte. Den eigentlichen Wunsch findet das Tor in der Umgebungsvariable `SSH_ORIGINAL_COMMAND`.

Der erste Schlüssel liegt als Datei auf dem Mac. Er darf nur den Zustand abfragen und sperren. Der zweite darf zusätzlich öffnen und liegt in 1Password, das die Benutzung freigeben muss. Sperren geht damit ohne Rückfrage, Öffnen nicht.

Beide Dateien und der Ordner darüber gehören root. Das Konto `wartung` kann sich also keinen weiteren Schlüssel eintragen.

## Drei Riegel

Beim Öffnen schreibt der Helfer eine einzelne Datei nach `/etc/sudoers.d`. Darin steht das Konto und in Weltzeit das Ende der Erlaubnis:

```text
admin ALL=(ALL:ALL) NOTAFTER=20270101000000Z NOPASSWD: ALL
```

Geschlossen wird auf drei Wegen, die nicht voneinander abhängen:

1. `NOTAFTER` ist das Ablaufdatum der Regel. `sudo` kennt es seit Version 1.8.20 und beachtet die Regel danach nicht mehr.
2. Ein Timer löscht die Datei zum Ende. Der Helfer legt ihn mit `systemd-run --on-active` an.
3. Beim Hochfahren löscht ein kleiner systemd-Dienst alle Regeln, noch bevor SSH startet.

Der zweite Riegel wäre für die Sperre nicht nötig. Er räumt auf, damit keine abgelaufene Regel liegen bleibt.

Auf die Reihenfolge kommt es an. Der Helfer schreibt die Regel zuerst in eine Datei, deren Name mit einem Punkt beginnt, denn solche Dateien liest `sudo` nicht. Dann prüft er sie mit `visudo -cf` und stellt den Timer. Erst danach bekommt sie ihren richtigen Namen. Lässt sich der Timer nicht stellen, wird nicht geöffnet.

Weil die Sperre an der Uhrzeit hängt, öffnet der Helfer auch dann nicht, wenn die Uhr des Servers nicht abgeglichen ist.

## Die Mac-App

Die App ist in SwiftUI geschrieben und ruft das `ssh` auf, das der Mac schon mitbringt. Sie zeigt alle Server auf einmal, und zwar in einer von drei Ansichten.

Bei den **Türen** hat jedes Konto eine Tür. Ist sie offen, fällt Licht auf den Boden, und die Länge des Lichtscheins zeigt die Restzeit. Ein Klick auf die offene Tür sperrt, ein Knopf daneben setzt die Zeit neu.

![Fünf Türen nebeneinander. Eine steht weit offen und wirft Licht auf den Teppichboden, eine nur einen Spalt, eine ist zu, eine trägt ein Fragezeichen, die letzte ist nur gestrichelt.](tueren.webp "Türen: links bleibt lange offen, in der Mitte endet es bald. Alle Server in den Bildern sind erfunden.")

Beim **Himmel** wandert für jedes offene Konto ein Gestirn zum Horizont. Im Hintergrund ist das aktuelle Wetter zu sehen.

![Sechs Himmelskörper auf einer Bahn über einer Hügellandschaft, darunter die Namen der Server](himmel.webp "Himmel: Wer tiefer steht, sperrt früher.")

Die **Uhr** zeigt je Konto einen Bogen, dessen Ende die Uhrzeit der Sperre ist. Die letzten 15 Minuten sind farbig abgesetzt.

![Zifferblatt mit mehreren Bögen, einer je Server, am Ende jeweils ein orangefarbener Streifen](uhr.webp "Uhr: Das Ende des Bogens ist die Uhrzeit, zu der gesperrt wird.")

Wichtiger als die Ansicht ist, dass die App nichts behauptet, was sie nicht weiß. Antwortet ein Server nicht, zeigt sie „unbekannt“ und nicht „gesperrt“. Nach dem Sperren geht die Tür erst zu, wenn der Server es bestätigt hat.

Ein Problem kam von `fail2ban`, das Adressen nach mehreren abgewiesenen Anmeldungen sperrt. Die App fragt jede Minute den Zustand ab. Stimmt dabei etwas mit dem Schlüssel nicht, sperrt sie auf diese Weise irgendwann den eigenen Anschluss aus. Sie hört deshalb nach der ersten Abweisung auf und wartet, bis ich selbst wieder klicke.

## Mit einer KI nachbauen

Den Code hat Claude Code geschrieben. Das geht mit anderen Programmier-Assistenten ebenso, wenn sie Dateien anlegen und Befehle ausführen können. Meine Aufgabe war, zu sagen, was herauskommen soll, die Entwürfe anzusehen und die Eingriffe auf den Servern freizugeben.

### Was man braucht

- ein Linux-Server mit systemd, Python 3 und dem klassischen `sudo` ab 1.8.20
- ein Zugang mit `sudo` und Passwort, der bestehen bleibt
- ein zweiter Weg auf den Server, etwa die Konsole des Anbieters, falls bei den Rechten etwas schiefgeht
- für den Anfang eine virtuelle Maschine, um die es nicht schade ist

### Der Auftrag

Mit der App würde ich nicht anfangen. Zuerst kommt der Teil auf dem Server, denn der entscheidet über die Sicherheit und lässt sich ganz ohne Oberfläche testen. Dieser Auftrag beschreibt ihn. Er ist aus dem fertigen Projekt abgeleitet und so nicht am Stück erprobt.

```prompt
Baue mir ein Werkzeug, das auf einem Linux-Server sudo ohne Passwort auf Zeit erlaubt. Der Server muss selbst sperren, auch wenn mein Rechner aus ist.

Aufbau
- Konto „wartung“ ohne Passwort, Anmeldung nur mit SSH-Schlüssel.
- In authorized_keys steht je Schlüssel restrict,command="…". Der Statusschlüssel darf status und sperren, der Schaltschlüssel zusätzlich offen <Minuten>. authorized_keys gehört root.
- Ein Tor-Skript prüft SSH_ORIGINAL_COMMAND gegen ein festes Muster und ruft über sudo genau einen Helfer auf.
- Der Helfer läuft als root, nimmt nur 5 bis 480 Minuten und nur Konten aus einer Konfigurationsdatei an, nie root. Er antwortet mit einer Zeile JSON: Zustand und Restzeit in Sekunden.

Sperren, drei Wege unabhängig voneinander
- NOTAFTER in der sudo-Regel, in UTC.
- Ein Timer über systemd-run löscht die Regel zum Ende.
- Ein systemd-Dienst löscht beim Hochfahren alle Regeln vor dem Start von SSH.
- Jedes Konto hat seine eigene Regel und seinen eigenen Timer.
- Erneutes Öffnen setzt die Dauer neu ab jetzt, statt sie zu addieren. Vorher wird der alte Timer entfernt.

Regeln
- Neue sudo-Regel erst unter einem Namen mit Punkt schreiben, mit visudo prüfen, Timer stellen, dann umbenennen. Ohne Timer nicht öffnen.
- Nicht öffnen, wenn die Uhr nicht abgeglichen ist oder das Konto schon dauerhaft sudo ohne Passwort hat.
- Bei sudo-rs oder sudo unter 1.8.20 bricht die Einrichtung ab.
- Nur Python-Standardbibliothek. Dazu je ein Skript zum Einrichten und zum vollständigen Entfernen.

Vorgehen
- Arbeite nur lokal und schreibe Tests, die ohne echten Server laufen. Verbinde dich mit keinem Server, bevor ich zustimme.
- Zeig mir danach, welche Dateien die Einrichtung anlegt und welche Rechte sie bekommen.
```

### Die Reihenfolge

1. Den Auftrag geben und die Tests lokal laufen lassen.
2. Den Helfer, das Tor und das Einrichtungsskript selbst lesen. Was unklar ist, erklären lassen, bis es klar ist. Dieser Code läuft als root.
3. Die KI in einer neuen Sitzung nach Wegen suchen lassen, das Tor zu umgehen. Wer den Code gerade geschrieben hat, übersieht seine eigenen Annahmen leichter.
4. Beide Schlüssel anlegen, den zum Öffnen in einem Passwortmanager oder mit Passphrase. Der KI gibt man nur die öffentlichen Teile.
5. Auf der virtuellen Maschine einrichten und dabei eine zweite root-Sitzung offen lassen.
6. Die Prüfliste durchgehen.
7. Erst jetzt auf dem richtigen Server einrichten und dort noch einmal prüfen.
8. Zuletzt die Oberfläche bauen lassen. Ein Skript mit drei Befehlen genügt für den Anfang.

Für die Oberfläche hat sich bewährt, zuerst mehrere Entwürfe als Bild zu verlangen und erst danach Code. Zwei Vorgaben gehören in jeden Fall dazu: Ohne Antwort ist der Zustand „unbekannt“, und nach einer abgewiesenen Anmeldung wird nicht automatisch weiter gefragt.

### Fehler, die man sich sparen kann

Auf dem Server lief es recht glatt. Die meisten Umwege gab es bei der App.

| Was schiefging | Woran es lag | Was dagegen hilft |
|---|---|---|
| Der Server sperrte meinen eigenen Anschluss aus | Die App fragte nach einer abgewiesenen Anmeldung jede Minute weiter | nach der ersten Abweisung aufhören |
| Eine Probe sah offen aus, obwohl gesperrt war | `sudo` merkt sich das Passwort eine Weile | `sudo -k` vor jeder Probe |
| Verlängern war kaum zu finden, der Klick auf die Tür sperrte | Sperren und Verlängern lagen auf derselben Stelle | zwei getrennte Knöpfe verlangen |
| Entwürfe wurden fertig programmiert und dann verworfen | erst Code, dann ansehen | mehrere Bilder zur Auswahl, danach Code |
| Der Standort fürs Wetter wurde immer wieder abgefragt | macOS vergisst Freigaben bei Apps, die nur auf dem eigenen Mac signiert sind | den Ort in der App speichern |
| Wetterdaten von Apple gab es nicht | WeatherKit verlangt eine bezahlte Mitgliedschaft | ein freier Dienst wie Open-Meteo |

### Die Prüfliste

- Nach dem Öffnen geht `sudo -n true` ohne Passwort, nach dem Sperren nicht mehr.
- Fünf Minuten öffnen und warten: Der Server sperrt ohne Zutun.
- Eine Stunde öffnen und neu starten: Danach ist gesperrt.
- Der Statusschlüssel kann nicht öffnen.
- 4 und 481 Minuten, fremde Befehle und nicht eingetragene Konten werden abgewiesen.
- Mit keinem der beiden Schlüssel bekommt man eine Shell.
- Nach dem Entfernen sind Konto, Regeln und Dienste weg.

Vor jeder Probe gehört ein `sudo -k`. `sudo` merkt sich ein eingetipptes Passwort für eine Weile, und dann sieht es offen aus, obwohl gesperrt ist.

## Was es nicht kann

Zeitschloss begrenzt, wie lange `sudo` offen ist. Es überwacht nicht, was in dieser Zeit passiert. Wer dann root ist, kann auf dem Server alles ändern, auch dauerhaft und auch Zeitschloss selbst. Das gilt für eine KI genauso wie für jeden anderen, der in dieser Zeit das Konto benutzt.

Eine root-Sitzung, die beim Ablauf noch läuft, läuft weiter. Und die Neufassung von `sudo` in Rust, `sudo-rs`, kennt das Ablaufdatum bisher nicht. Das Einrichtungsskript bricht dort ab.

## Stand

Zeitschloss läuft auf meinen beiden Servern, eine Fassung für Linux soll als Nächstes folgen. Öffnen, Verlängern und Sperren funktionieren, und nach Ablauf der Zeit hat der Server im Test von selbst gesperrt. Auch ein Neustart ist auf einem der beiden getestet: Danach war gesperrt, obwohl noch fast eine Stunde übrig war.
