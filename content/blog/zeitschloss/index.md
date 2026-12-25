---
title: "Offen bis halb drei"
date: 2026-12-25
draft: false
description: "Zeitschloss ist eine kleine Mac-App, die auf meinen Servern sudo ohne Passwort auf Zeit erlaubt. Danach sperrt der Server von allein."
tags: ["zeitschloss", "macos", "swiftui", "sudo", "ssh", "sicherheit", "claude-code"]
toc: false
featured_image: "tueren.webp"
featured_alt: "Fünf Türen nebeneinander. Eine steht weit offen und wirft Licht auf den Teppichboden, eine nur einen Spalt, die übrigen sind zu."
---

Claude Code arbeitet bei mir auch auf den Servern. Sobald dort `sudo` nach dem Passwort fragt, bleibt es stehen, denn eintippen kann und soll es das nicht. Die bequeme Lösung heißt `NOPASSWD` und gilt für immer. Ich wollte eine, die von selbst wieder aufhört.

<!--more-->

Zeitschloss ist eine kleine Mac-App. Ich wähle einen Server und sage, wie lange `sudo` dort ohne Passwort gehen soll, höchstens acht Stunden. Danach ist Schluss, auch wenn mein Mac längst zugeklappt ist.

## Drei Riegel

Damit das stimmt, darf nicht die App sperren. Das macht der Server selbst, und zwar auf drei Wegen:

1. Die Regel für `sudo` trägt ein Ablaufdatum. Das klassische `sudo` kennt dafür die Angabe `NOTAFTER`.
2. Ein Timer löscht die Regel zum Ende.
3. Nach einem Neustart ist grundsätzlich zu.

Für „offen bis halb drei“ sieht die Regel so aus, die Uhrzeit steht dort in Weltzeit:

```text
hans ALL=(ALL:ALL) NOTAFTER=20261225133000Z NOPASSWD: ALL
```

Die App spricht den Server über SSH an und bekommt dort keine Shell, sondern genau ein Programm. Dafür hat sie zwei Schlüssel. Mit dem einen darf sie nachsehen und sperren, das geht ohne Rückfrage. Der andere darf öffnen und liegt in 1Password, das nach meinem Fingerabdruck fragt. Zusperren soll leicht sein, Aufsperren nicht.

## Nur Balken und Buttons

Der erste Entwurf war eine ordentliche Liste mit Fortschrittsbalken. Mein Urteil dazu ist überliefert: „Nur Balken und Buttons ist scheiße.“

Danach gab es drei Ideen zur Auswahl, und ich habe alle drei genommen. Sie heißen jetzt Themes.

Bei den **Türen** hat jeder Server eine Tür, und wer dort zwei Konten hat, bekommt zwei. Ist er offen, fällt Licht auf den Teppich, und je länger der Lichtschein, desto länger bleibt offen. Am Licht kann man ziehen. Ein Klick auf die offene Tür sperrt sofort.

![Fünf Türen nebeneinander. Eine steht weit offen und wirft Licht auf den Teppichboden, eine nur einen Spalt, eine ist zu, eine trägt ein Fragezeichen, die letzte ist nur gestrichelt.](tueren.webp "Türen: links bleibt lange offen, in der Mitte endet es bald. Alle Server in den Bildern sind erfunden.")

Beim **Himmel** wandert für jeden offenen Server ein Gestirn zum Horizont. Geht es unter, ist gesperrt. Im Hintergrund läuft das echte Wetter.

![Sechs Himmelskörper auf einer Bahn über einer Hügellandschaft, darunter die Namen der Server](himmel.webp "Himmel: Wer tiefer steht, sperrt früher.")

Die **Uhr** ist für alle, die es genau wissen wollen. Jeder Server bekommt einen Bogen, und die letzten 15 Minuten sind farbig abgesetzt.

![Zifferblatt mit mehreren Bögen, einer je Server, am Ende jeweils ein orangefarbener Streifen](uhr.webp "Uhr: Das Ende des Bogens ist die Uhrzeit, zu der gesperrt wird.")

## Unbekannt ist nicht gesperrt

Am wichtigsten war mir, dass die App nichts behauptet, was sie nicht weiß. Antwortet ein Server nicht, zeigt sie „unbekannt“ und nicht „gesperrt“. Und wenn ich sperre, geht die Tür erst zu, wenn der Server es bestätigt hat.

Beinahe schiefgegangen wäre etwas anderes. Die App fragt jede Minute nach. Wird sie dabei abgewiesen, zählt `fail2ban` auf dem Server das als Einbruchsversuch und sperrt nach ein paar Versuchen meine Adresse. Meine eigene App hätte mich ausgesperrt. Sie hört jetzt nach der ersten Abweisung auf und wartet, bis ich selbst klicke.

## Was es nicht kann

Zeitschloss begrenzt, wie lange die Tür offen steht. Es überwacht nicht, was in dieser Zeit passiert. Wer dann root ist, kann auf dem Server alles ändern, auch dauerhaft. Und eine root-Sitzung, die beim Ablauf noch läuft, läuft weiter.

Außerdem braucht es das klassische `sudo`. Die Neufassung in Rust, `sudo-rs`, kennt das Ablaufdatum bisher nicht. Das Einrichtungsskript bricht dort ab, statt so zu tun, als ginge es.

## Stand

Zeitschloss läuft seit heute auf meinen beiden Servern. Öffnen, Verlängern und Sperren klappen. Im Test ist die Zeit auch einmal ganz abgelaufen, und der Server hat von allein zugemacht. Der Dienst, der beim Hochfahren sperrt, wurde nur von Hand gestartet. Ein echter Neustart steht noch aus. Als Nächstes folgt eine Fassung für Linux.

Gebaut hat das alles Claude Code. Dabei wurde es übrigens mehrfach von meinem [Umlaut-Hook](/blog/umlaut-hook-german/) angehalten, weil eine Funktion `loesche` hieß.
