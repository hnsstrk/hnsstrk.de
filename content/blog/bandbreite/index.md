---
title: "Bandbreite"
kurz: "Funktechnik zum Ausprobieren"
date: 2026-12-26T16:13:46+01:00
draft: false
description: "Web-App zum elektromagnetischen Spektrum mit Diagrammen, Rechnern und Kapiteln zur Funktechnik. Im Dezember 2026 von einem KI-Team neu gebaut."
tags: ["funktechnik", "sveltekit", "svelte", "datenvisualisierung", "claude-code", "ki-agent"]
technologies: ["SvelteKit", "Svelte 5", "TypeScript", "Tailwind CSS 4", "D3", "Vitest", "Playwright"]
github: "https://github.com/hnsstrk/Bandbreite"
profile: true
featured_image: "spectrum.webp"
featured_alt: "Das elektromagnetische Spektrum als Skala von Radiowellen bis Gammastrahlung, darunter ein vergrößerter Ausschnitt mit den Frequenzbändern"
categories: ["Lernen und Spielen"]
series: ["Bandbreite"]
---

Eine Webseite, auf der man Funktechnik nachschlagen, durchrechnen und in Diagrammen verschieben kann.

**Web-App · kostenlos und ohne Anmeldung · Neubau vom Dezember 2026 · [bandbreite.online-resources.de](https://bandbreite.online-resources.de)**

![Seite „Elektromagnetisches Spektrum“: oben die Skala von Radiowellen bis Gammastrahlung, darunter vergrößert der Bereich von 3 MHz bis 300 GHz mit den Bändern nach IEEE, ITU und NATO. Eine orange Marke steht bei 100 MHz.](spectrum.webp "Das Spektrum, eingestellt auf 100 MHz")

## Worum es geht

Ich wollte Funktechnik besser verstehen und habe mir dafür im Januar 2026 eine eigene Lernseite bauen lassen. Angefangen hat sie mit dem Spektrum: eine Skala, auf der man eine Frequenz wählt und sieht, was dort liegt.

Inzwischen sind es 52 Seiten in vier Bereichen: Spektrum, Nachschlagen, Rechnen und Verstehen. Dazu kommen vier Lernpfade, die durch die Kapitel führen.

## Was man damit machen kann

### Spektrum

Das [Spektrum](https://bandbreite.online-resources.de/spektrum/) reicht von Radiowellen bis Gammastrahlung. Unter der großen Skala liegt ein vergrößerter Ausschnitt. Dort stehen die Bänder nach IEEE, ITU und NATO untereinander, denn ein C-Band ist bei der NATO etwas anderes als bei der IEEE. Klickt man auf eine Stelle, stehen oben Wellenlänge, Bänder und Funkdienste dazu.

### Nachschlagen

[Funkanwendungen](https://bandbreite.online-resources.de/datenbanken/funkdienste/) zeigt 110 Einträge in einem Diagramm, vom U-Boot-Funk bis zum Kfz-Radar. Waagerecht steht die Frequenz, senkrecht die typische Leistung.

![Diagramm der Funkanwendungen über Frequenzen von 100 kHz bis 100 GHz und Leistungen von 1 Milliwatt bis 10 Megawatt. Rundfunk, Mobilfunk und Radar sind farbig, die übrigen grau.](radio-services.webp "Die Übersicht ab 100 kHz")

Ein gefüllter Balken zeigt abgestrahlte Leistung, ein offener die Leistung am Sender. Dazwischen liegt der Antennengewinn, direkt vergleichen darf man die beiden also nicht.

Außerdem gibt es eine Senderdatenbank, Notfrequenzen, eine Formelsammlung und ein Glossar.

### Rechnen

Zehn Rechner gibt es, unter anderem für Wellenlänge, Dezibel und die Reichweite eines Radars. Mein Beispiel ist das [Link-Budget](https://bandbreite.online-resources.de/rechner/link-budget/). Es zählt zusammen, was zwischen Sender und Empfänger an Leistung dazukommt und verloren geht.

![Link-Budget-Rechner: links Regler für Sender, Strecke und Empfänger, rechts eine Treppenlinie, die auf der Funkstrecke um 100 Dezibel abfällt](link-budget.webp "Eine WLAN-Strecke über einen Kilometer")

Man sieht, wo die Leistung bleibt: Fast alles geht auf der Strecke verloren, weil sich die Welle immer weiter verteilt. Die eingestellten Werte stehen in der Adresse der Seite. Eine Rechnung lässt sich deshalb als Link verschicken.

### Verstehen

In den Kapiteln stecken 42 interaktive Diagramme. Eines davon zeigt, warum man [Kurzwelle](https://bandbreite.online-resources.de/wissen/wellenausbreitung/ionosphaere/?w=ionospheric-propagation) in großer Entfernung hören kann und näher am Sender nicht.

![Schnitt durch die gekrümmte Erde mit Schichten der Ionosphäre: Einige Strahlen kehren zur Erde zurück, steilere laufen ins All. Dazwischen liegt eine tote Zone.](ionosphere.webp "14 MHz am Tag, der orange Strahl startet unter 10 Grad")

Flache Strahlen kehren an der Ionosphäre um, steile laufen ins All. Dazwischen bleibt eine Zone ohne Empfang. Stellt man auf Nacht um oder ändert die Frequenz, verschiebt sie sich.

Beim [Sekundärradar](https://bandbreite.online-resources.de/wissen/radar/sekundaerradar/?w=ssr-interrogation) kann man den Code wählen, den ein Flugzeug sendet, und sieht die Impulse dazu. Die 7700 im Bild steht für einen Luftnotfall.

![Zeitdiagramm zum Sekundärradar: oben der Weg von Abfrage und Antwort über 100 Kilometer, unten die Impulse der Abfrage auf 1030 MHz und der Antwort auf 1090 MHz](secondary-radar.webp "Abfrage und Antwort mit dem Code 7700")

## Der Neubau mit einem KI-Team

Bis Dezember schrumpften die Diagramme auf kleinen Bildschirmen als Ganzes mit, samt Schrift. Auf dem Telefon war sie nicht mehr zu lesen. Auch die Navigation gefiel mir nicht. Am 26. Dezember hat Claude Code die Oberfläche deshalb neu gebaut.

Ich wollte dafür ein Team aus Fachleuten für Bedienung, Gestaltung und Nachrichtentechnik. Das waren vier KI-Agenten, zwei davon für die Technik. Sie haben die alte Seite geprüft, danach kamen fünf bedienbare Entwürfe. Umgebaut wurde erst, als ich die freigegeben hatte. Beim Umbau haben drei weitere Agenten mitgearbeitet.

Die beiden Agenten für die Nachrichtentechnik meldeten 18 Fachfehler. Danach wurde nachgeprüft, wo möglich an den Originalquellen. Zwei der berichtigten Werte stammen aus dem Regelwerk der Luftfahrt:

| Sekundärradar, Modus S | Vorher | Jetzt |
|---|---|---|
| Wartezeit bis zur Antwort | 3 Mikrosekunden | 128 Mikrosekunden |
| Abstand des Impulses P6 von P2 | 2,75 Mikrosekunden | 1,5 Mikrosekunden |

Bei 26 der 110 Funkanwendungen fehlte außerdem ein Beleg für mindestens einen Wert. Vier Agenten haben danach gesucht, in Normen, Frequenzplänen und Datenblättern. 25 Einträge sind geklärt. Offen ist das 4-Meter-Band im Amateurfunk, und das steht auch so auf der Seite.

An einer Stelle lag das Team anders als ich: Im Übersichtsstreifen standen zuerst die Bänder der ITU. Für mich sind die der IEEE wichtiger, also habe ich sie tauschen lassen.

## Technik

Die Seite läuft mit SvelteKit und wird als Sammlung fertiger Dateien ausgeliefert. Gerechnet wird im Browser, einen Server dahinter braucht es nicht.

Die Diagramme sind eigenes SVG. D3 hilft bei Skalen und Kurven, eine fertige Diagramm-Bibliothek steckt nicht drin. Gezeichnet wird für die Breite, die gerade da ist, dadurch bleibt die Schrift überall gleich groß. Orange ist nur der Wert, den man selbst eingestellt hat.

Den Code hat Claude Code geschrieben. Über 3000 automatische Tests prüfen vor allem die Rechnungen und die Daten.

## Grenzen

Die Seite ist zum Lernen da und ersetzt kein Fachbuch. Die Quellen stehen auf [Quellen und Stand](https://bandbreite.online-resources.de/service/quellen/), gesucht und abgeglichen hat sie die KI. Es können also noch Fehler drin sein.

Einige Werte sind Annahmen und so gekennzeichnet, etwa wie gut ein Radar einen Stealth-Jet sieht. Und wer wirklich senden will, schaut in den Frequenzplan der Bundesnetzagentur.

Der Quelltext liegt auf [GitHub](https://github.com/hnsstrk/Bandbreite). Wer einen falschen Wert findet, kann ihn dort melden.
