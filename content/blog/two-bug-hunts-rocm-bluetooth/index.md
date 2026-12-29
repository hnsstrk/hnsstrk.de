---
title: "Ollama lädt kein Modell mehr, die Tastatur setzt aus"
date: 2026-12-23T12:00:00+01:00
draft: false
description: "Ollama lädt nach einem Update kein Modell mehr, und eine Tastatur verliert unter macOS die Verbindung. Zweimal lag es nicht an mir, und zweimal war Warten ein Teil der Lösung."
tags: ["fehlersuche", "ollama", "rocm", "cachyos", "bluetooth", "macos", "nuphy", "claude-code"]
featured_image: ""
toc: true
categories: ["KI und Technik"]
---

Zwischen Oktober und Dezember gab es hier zwei Fehler, für die ich nichts konnte. Einmal stürzte nach einem Update jedes Sprachmodell ab, einmal verlor meine Tastatur immer wieder kurz die Verbindung.

<!--more-->

Beide Male hat Claude gesucht. Beide Male war die Frage am Ende dieselbe: selbst basteln oder warten, bis es der Hersteller richtet?

## Ollama lädt nichts mehr

Am 19. November bekam mein Linux-Rechner ein großes Update, darunter eine neue Fassung von ROCm. Das ist die Software, über die Programme auf einer AMD-Grafikkarte rechnen. Am nächsten Tag lud Ollama kein einziges Modell mehr:

```text
llama-server process has terminated: signal: segmentation fault
```

Zuerst sah es nach dem neuen Modell aus, das ich gerade ausprobieren wollte. Ein altes stürzte aber genauso ab. Die Grafikkarte wurde erkannt, und im Protokoll gab es seit dem Update keinen erfolgreichen Start mehr. Damit blieb nur noch das Update übrig.

Ein Speicherabbild des Absturzes zeigte die genaue Stelle. Das Programm benutzte einen Befehl, der seine Daten nur an Adressen erwartet, die durch 32 teilbar sind. Die Adresse war aber nur durch 16 teilbar.

Schuld war ein einzelnes Paket, `hip-runtime-amd 10.1-2.1`. CachyOS baut viele Pakete extra für neuere Prozessoren, und bei diesem einen ging das schief. Der Fehler war schon [bei ROCm](https://github.com/ROCm/rocm-systems/issues/11256) und [bei CachyOS](https://github.com/CachyOS/CachyOS-PKGBUILDS/issues/2143) gemeldet.

Einen Tag habe ich gewartet, dann die normale Fassung aus dem Arch-Paketarchiv genommen und das Paket gesperrt:

```bash
sudo pacman -S extra/hip-runtime-amd
```

Danach lief alles wieder auf der Grafikkarte. Am 23. Dezember bot CachyOS die fehlerhafte Fassung nicht mehr an, und die Sperre kam wieder weg.

## Die Tastatur ist kurz mal weg

Meine NuPhy Air75 V3 verlor am MacBook über Bluetooth immer wieder die Verbindung. Kurz darauf war sie wieder da.

macOS hebt diese Meldungen nicht auf. Nachträglich ist also nichts zu finden, man muss mitschreiben, während es passiert:

```bash
log stream --predicate 'process == "bluetoothd"'
```

Am 10. Oktober war ein Abbruch im Netz: 2,3 Sekunden Ausfall. Das Signal war gut und das WLAN funkte auf einem anderen Band. Auch das Dock war es nicht, denn das war abgezogen.

Dieselben Meldungen standen im [Apple-Forum](https://developer.apple.com/forums/thread/845857), auch von Leuten mit anderen Tastaturen und seit dem Wechsel auf macOS 27. Damit war klar, dass ich an meinem Schreibtisch lange hätte suchen können.

Ich habe gewartet. Bis dahin halfen das Kabel und der kleine Funkempfänger. Am 16. November brachte NuPhy eine Firmware, die genau diesen Fehler nennt, und am 21. Dezember habe ich die aktuelle Fassung aufgespielt.

Danach passte der Empfänger nicht mehr zur Tastatur. Er braucht seine eigene, dazu passende Firmware. Seit beide auf dem gleichen Stand sind, läuft die Tastatur wieder stabil. Ob die Ursache bei Apple oder bei NuPhy lag, weiß ich nicht.

## Mit einer KI nachbauen

Nachbauen möchte man das natürlich nicht. Die Art zu suchen aber schon.

### Was man braucht

- einen Fehler, der sich wiederholt oder den man abwarten kann
- eine KI, die auf dem betroffenen Rechner Befehle ausführen darf
- einen Weg zurück, also eine Sicherung oder einen Schnappschuss des Systems

### Der Auftrag

Er ist aus beiden Fehlersuchen abgeleitet und so nicht am Stück erprobt.

```prompt
Hilf mir, einen Fehler zu finden: [Was passiert, seit wann, wie oft].

Zuerst nur lesen
- Ändere nichts am System, bis wir die Ursache kennen oder ich es erlaube.
- Stell fest, wann es zuletzt funktioniert hat und was sich seitdem geändert hat. Sieh in Protokollen und in der Update-Historie nach.
- Prüfe, ob das System diese Meldungen überhaupt aufhebt. Wenn nicht, schreib live mit und sag mir, was ich dabei tun soll.
- Gib keine Geräteadressen, Seriennummern und Schlüssel aus.

Eingrenzen
- Schreib alle Vermutungen auf und zu jeder, was sie widerlegen würde. Prüfe die einfachste zuerst.
- Mach eine Gegenprobe mit etwas, das vorher sicher lief.
- Unterscheide Ursache und Folge. Was erst nach dem Ausfall im Protokoll steht, war nicht der Auslöser.
- Such nach dem genauen Wortlaut der Meldung. Lies die Originalberichte und vergleiche Version und Fehlerbild mit meinem.

Entscheiden
- Sag mir, was belegt ist und was du nur vermutest.
- Nenn mir die Möglichkeiten: warten, umgehen, zurückgehen. Zu jeder den Nachteil und den Weg zurück.
- Empfiehl die kleinste Änderung, die sich zurücknehmen lässt.

Danach
- Prüfe mit derselben Gegenprobe, ob es geholfen hat.
- Prüfe nach jedem Update auch das Zubehör, das dazu passen muss.
- Schreib auf, was geändert wurde, warum, und woran ich erkenne, dass die Umgehung wieder wegkann. Schlag ein Datum zum Nachsehen vor.
- Übernimm Versionen und Daten nur aus der Quelle selbst und nenn sie dazu.
```

### Die Reihenfolge

1. Wann ging es zuletzt?
2. Was hat sich geändert?
3. Gegenprobe mit etwas Bewährtem.
4. Wortlaut der Meldung suchen.
5. Kleinste Umgehung, dann prüfen.
6. Einen Termin setzen, um sie wieder loszuwerden.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Zuerst war das neue Modell verdächtig | es war zufällig das erste nach dem Update | Gegenprobe mit einem alten |
| Eine Serie von Sendefehlern galt als Ursache | sie kam erst nach dem Abbruch | Reihenfolge im Protokoll beachten |
| Im Protokoll stand nichts | macOS speichert diese Meldungen nicht | live mitschreiben |
| Die Tabelle mit den Firmware-Daten war falsch | die Daten waren nicht gegengelesen | Daten nur aus der Quelle selbst |
| Tastatur aktuell, Empfänger nicht | beide brauchen passende Fassungen | auch das Zubehör prüfen |

### Die Prüfliste

- Die Ursache ist belegt, oder es steht dabei, dass sie es nicht ist.
- Die Gegenprobe lief vorher schief und läuft jetzt.
- Der Weg zurück ist bekannt.
- Für jede Umgehung gibt es ein Datum zum Nachsehen.

### Was es nicht kann

Ein Fehler beim Hersteller bleibt ein Fehler beim Hersteller. Man kann ihn finden, melden und umgehen, reparieren muss ihn jemand anders.

Und manchmal ist Warten die beste Lösung, auch wenn sie sich nicht so anfühlt.
