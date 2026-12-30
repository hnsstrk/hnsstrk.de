---
title: "Kensington VeriMark Desktop unter Linux nutzen"
date: 2026-12-30T15:10:44+01:00
draft: false
description: "Mein alter Fingerabdruckleser war nur für Windows gedacht. Jetzt entsperrt er KDE, gibt sudo frei und hat ein eigenes Programm zum Anlernen."
tags: ["hardware", "linux", "kde-plasma", "fingerabdruck", "claude-code", "erfahrungsbericht"]
categories: ["KI und Technik"]
featured_image: "verimark-white-lock.webp"
---

An meinem Monitor hängt ein [Kensington VeriMark Desktop](https://www.kensington.com/p/products/data-protection/fingerprint-security-keys/verimark-desktop-fingerprint-key/), ein kleiner schwarzer Klotz mit Kabel und einer Fläche für die Fingerkuppe. Kensington hat ihn für die Anmeldung an Windows gebaut, und dort habe ich ihn früher auch benutzt. Windows habe ich nicht mehr, aber auf den Komfort wollte ich nicht verzichten, zumal ich ihn von meinem MacBook Pro kenne. Unter Linux tat der Leser bisher nur leider nichts.

![Schwarzer quadratischer Fingerabdruckleser mit abgerundeten Ecken schräg von oben, in der Mitte die eingelassene Sensorfläche, dahinter ein kleines, weiß leuchtendes Schloss mit einem K, nach hinten führt ein dickes Kabel weg](verimark-white-lock.webp "Der VeriMark Desktop, nachgebaut in Blender")

Ich hatte schon einmal versucht, mit KI einen passenden Treiber zu finden, und bin damals nicht auf die Idee gekommen, das selbst in die Hand zu nehmen. Zwischen den Jahren war endlich ein bisschen Zeit, und weil ich sowieso gerade mit Opus 5.6 in Claude Code experimentierte, habe ich den Leser gleich mitgenommen. Das ging ruckzuck, und das hat mich echt überrascht: Eine knappe Stunde nach der ersten Frage waren Treiber und Pakete installiert. Inzwischen entsperrt mein Finger den Bildschirm und 1Password, und er ersetzt das Passwort bei `sudo` und bei den Systemfreigaben von KDE.

## Bekannt, aber nicht unterstützt

Beim Einstecken meldet Linux das Gerät sogar mit Namen:

```text
usb: New USB device found: idVendor=047d, idProduct=00f2
usb: Product: VeriMark DT Fingerprint Key
```

Damit weiß das System allerdings nur, dass dort etwas steckt. Um Fingerabdrücke kümmert sich unter Linux die Bibliothek [libfprint](https://fprint.freedesktop.org/), und die führt die Kennung `047d:00f2` in einer Liste bekannter Geräte, für die es keinen Treiber gibt.

Der Leser macht es einem auch nicht leicht. Die Abdrücke liegen in ihm selbst, und er vergleicht sie auch selbst. Der Rechner erfährt nur das Ergebnis, und zwar über eine verschlüsselte Verbindung, für die beide erst einmal gekoppelt werden müssen. Wer das nicht nachbauen kann, bekommt vom Sensor keine brauchbare Antwort.

## Den schwierigen Teil hatte schon jemand gelöst

Einen Treiber von null an zu schreiben, hätte sich nicht gelohnt. Es gibt nämlich schon mehrere freie Projekte für genau dieses Modell, und Claude Code hat ihre Beschreibungen und Teile des Quelltexts gelesen.

Die Wahl fiel auf [verimark-linux](https://github.com/TheDuffman85/verimark-linux) von TheDuffman85. Dort ist das Protokoll aus dem Windows-Treiber rekonstruiert, samt Kopplung und Verschlüsselung. Dass der Leser bei mir überhaupt antwortet, verdanke ich fast vollständig dieser Arbeit. Für das Projekt sprachen außerdem eine Paketbeschreibung für Arch und CachyOS und ein Erfolgsbericht von jemandem, der ebenfalls Arch benutzt.

In der offiziellen Bibliothek steckt bisher keiner dieser Treiber. Ein [Antrag für das Modell](https://gitlab.freedesktop.org/libfprint/libfprint/-/merge_requests/595) wurde im Juni geschlossen, weil der Betreuer an einem eigenen Treiber arbeitet und keinen von einer KI erzeugten pflegen möchte.

## Erst prüfen, dann installieren

Ein Fingerabdruckleser entscheidet mit darüber, wer an meinen Rechner darf. Deshalb sollte Claude Code den Treiber erst lesen und testen, bevor er installiert wird. Gebaut wurde er abgeschottet, ohne Netz und ohne Zugriff auf den Leser oder meine Dateien.

Aus der Prüfung ist eine eigene Fassung geworden. Sie koppelt den Leser zum Beispiel nur auf Befehl und nicht von selbst beim ersten Benutzen. Vorher sieht sie nach, ob sich die Kopplungsdaten überhaupt speichern lassen, denn sonst wäre der Leser gekoppelt und das Ergebnis verloren.

Diese Fassung bekam von einem nachgestellten Sensor gut 267.000 beschädigte, gefälschte oder fehlende Antworten, und keine davon hielt sie für einen Treffer. Wie gut der Sensor selbst Finger auseinanderhält, sagt der Test allerdings nicht.

Unter CachyOS brauchte es dann noch ein anderes `libfprint`. Der Treiber ist ein Modul zum Nachladen, und das beherrscht nur eine Fassung mit dem Zusatz TOD, kurz für „Touch OEM Drivers“. Ubuntu und Debian liefern sie mit, für Arch gibt es sie im AUR, der Paketsammlung der Nutzer.

## Eine Taste zu viel

Danach ging der Finger am Sperrbildschirm, aber erst nach einem Tastendruck. KDE fragt den Leser nämlich erst, wenn das Passwortfeld zu sehen ist. [Gemeldet ist das schon länger](https://bugs.kde.org/show_bug.cgi?id=469810). Das war natürlich doof, denn der Finger soll mir den Griff zur Tastatur ja gerade ersparen.

Jetzt läuft im Hintergrund ein eigener kleiner Dienst, ein Python-Skript mit 128 Zeilen. Er fragt den Leser schon ab dem Moment, in dem der Bildschirm gesperrt wird. Ob der Finger stimmt, entscheidet weiterhin allein `fprintd`, der übliche Linux-Dienst für Fingerabdrücke.

Bei `sudo` kommt etwas anderes dazu: Bevor ich den Finger auflege, zeigt eine Meldung den Befehl, der gerade auf die Freigabe wartet. Auch das kleine Schloss auf dem Leser hilft dabei. Es leuchtet weiß, solange er auf einen Finger wartet, blinkt weiß bei einem Treffer und rot beim falschen Finger. Leuchtet es, ohne dass ich etwas gestartet habe, lasse ich den Finger weg.

## Ein Fenster für die Finger

Anlernen kann man Finger auch im Terminal. Ich wollte aber eine kleine Oberfläche, mit der ich einen zweiten Finger dazunehmen und das Ganze ausprobieren kann. Claude Code hat sie mit Python und Kirigami gebaut, den Bausteinen von KDE, und sie heißt schlicht „Fingerabdruck“.

In der Übersicht ist jeder angelernte Finger blau und trägt einen Haken. Einen grauen klicke ich an, um ihn anzulernen, und dabei sagt das Programm, was es braucht. Liegt der Finger zum Beispiel schief, bittet es darum, die Kuppe in die Mitte zu legen.

![Zwei Fenster nebeneinander: links zwei gezeichnete Hände, der rechte Zeigefinger ist blau und trägt einen Haken; rechts ein Ring aus acht Teilen, fünf davon blau, darunter „Noch 3-mal auflegen“](fingerprint-app.webp "Übersicht und Anlernen, hier mit einem nachgestellten Leser")

Dazu gibt es eine geführte Probe, und die hat einen Grund. Bei den ersten Versuchen meldete der Leser zweimal einen Treffer, mit dem keiner gerechnet hatte. Claude Code schrieb mir im Chat, wann ich den Finger auflegen soll, und maß gleichzeitig. Vermutlich lag mein Finger noch auf, als eigentlich keiner da sein sollte. Fünf Abfragen ohne Finger blieben danach ohne Treffer.

Im Programm kann das nicht mehr durcheinandergeraten. Es prüft nacheinander den richtigen Finger, andere Finger, gar keinen und eine alte Berührung, und weiter geht es erst, wenn ein Schritt wirklich fertig ist.

![Zwei Fenster nebeneinander: links Schritt 3 von 4 mit der Aufforderung „Nicht anfassen“ und einem Countdown, rechts das Ergebnis „Alles bestanden“ mit vier Haken](guided-test.webp "Die geführte Probe, ebenfalls mit einem nachgestellten Leser")

Ganz neu ist eine Seite, auf der ich einstelle, wofür der Finger gilt. `sudo`, die Systemfreigaben und das Entsperren ohne Taste lassen sich dort einzeln ein- und ausschalten.

## Was geht und was nicht

| Einsatz | Stand am 30. Dezember 2026 |
|---|---|
| Bildschirm entsperren | geht, auch ohne Tastendruck |
| `sudo` | geht, nach zehn Sekunden ohne Finger kommt das Passwort |
| Systemfreigaben und 1Password | geht |
| Fremde Finger | drei von drei abgewiesen, mehr habe ich noch nicht probiert |
| Programm „Fingerabdruck“ | bisher nur mit einem nachgestellten Leser getestet |
| Nach dem Ruhezustand | noch nicht ausprobiert |
| Anmeldung nach dem Start | bleibt beim Passwort |

Die letzte Zeile ist Absicht. KDE öffnet mit dem Anmeldepasswort auch seinen Passwortspeicher, KWallet. Nach einer Anmeldung mit dem Finger bliebe der zu und würde gleich danach nach genau diesem Passwort fragen. Das fand ich komplett dämlich, also tippe ich es nach dem Start einmal ein.

Das Passwort geht ohnehin überall weiter. Das ist auch nötig, denn Treiber und Bibliothek sind selbst gebaute Pakete, die ein Systemupdate nicht miterneuert. Passen sie irgendwann nicht mehr zusammen, muss ich sie neu bauen und bis dahin tippen.

## Erst die Kennung suchen

Wer selbst so ein Gerät in der Schublade hat, sollte zuerst mit `lsusb` die Kennung nachsehen und danach suchen statt nach dem Namen. „VeriMark“ heißen bei Kensington nämlich mehrere Leser mit verschiedener Technik. Eines der Projekte, die wir gefunden haben, trägt fast denselben Namen wie unseres und ist für ein ganz anderes Modell.

Zwei kleine Korrekturen am Treiber habe ich dem Entwickler auf GitHub schon vorgeschlagen, samt einem Test. Das Programm „Fingerabdruck“ würde ich dort auch gern veröffentlichen, wenn keine Lizenzen und Nutzungsbedingungen dagegensprechen. Geklärt ist das noch nicht.

Weitermachen werde ich auf jeden Fall. Und ich kann nur jedem raten, einfach mal alles zu probieren, was geht …
