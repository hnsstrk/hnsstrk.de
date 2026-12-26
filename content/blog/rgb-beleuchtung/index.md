---
title: "Erfolg ohne Wirkung"
kurz: "RGB-Beleuchtung über Stream Deck"
date: 2026-08-11
draft: false
description: "Zwölf neue Tasten steuern die Beleuchtung von RAM, Kühler und Mainboard. Dazwischen: ein Kühler, der sich totstellte, und ein Programm, das jeden Befehl mit Erfolg quittierte und nichts tat."
tags: ["streamdeck", "linux", "openrgb", "hardware", "automation"]
featured_image: ""
categories: ["Tasten und Technik"]
series: ["Stream Deck"]
---

In meinem Rechner leuchtet seit Jahren allerhand vor sich hin. Zwei RAM-Riegel, ein Ring um die Pumpe der Wasserkühlung, irgendwo am Mainboard noch eine Lampe hinter der Anschlussblende. Gesteuert hat das nie jemand — die Sachen leuchteten einfach in der Farbe, die ihnen ab Werk eingefallen war.

<!--more-->

Das Stream Deck hatte noch Platz. Zwölf Tasten später schaltet eine Reihe vier Farbthemen, die andere die Grundfarben, und ein Knopf holt sich die Farben aus dem Desktop-Hintergrund. Dazwischen lagen zwei Stunden, in denen ich gelernt habe, wie viele Arten es gibt, an einer Sache vorbeizusuchen.

## Zwei Drähte und ein USB

Das Programm dafür heißt OpenRGB, und es findet auf meinem Rechner drei Geräte. Die beiden RAM-Riegel hängen am SMBus — das ist die interne Dienstbotenleitung des Mainboards, zwei Drähte für Temperaturfühler und Spannungswandler. Auf jedem Riegel sitzt seit jeher ein Chip, der dem BIOS beim Start verrät, was für ein Modul das ist. Als RGB-RAM aufkam, haben die Hersteller dem Beleuchtungscontroller einfach eine Adresse daneben gegeben. Sparsam, und es funktioniert seit dem ersten Versuch.

Das Mainboard geht einen völlig anderen Weg: Es meldet sich als USB-Gerät und wird angesprochen wie eine Tastatur.

Zwei Systeme, die nichts miteinander zu tun haben. Dass die Riegel gehorchen, sagt also nichts darüber, ob das Board überhaupt zuhört — eine Erkenntnis, die ich mir gemerkt habe, nachdem ich eine halbe Stunde lang zufriedene Riegel für einen Beleg gehalten hatte.

## Der Kühler stellt sich tot

Das Board bietet sechs Zonen an, und eine davon heißt `LED_CPU`. Naheliegend, oder? Da hängt der Prozessorkühler dran.

Da hängt gar nichts dran.

`LED_CPU` ist ein Anschluss in der Nähe des Sockels, an dem in meinem Fall nichts steckt. Die Pumpe hängt am zweiten adressierbaren Header, zehn Positionen weit, auf der Platine irgendwo zwischen dem Arbeitsspeicher und der oberen Kante beschriftet. Das steht nirgends. Man findet es, indem man eine Zone kräftig einfärbt und ins Gehäuse schaut.

![Blick ins offene Gehäuse: der Ring um den Pumpenkopf der Wasserkühlung leuchtet in einem Verlauf von Orange nach Gold, rechts daneben die beiden RAM-Riegel in derselben Farbe](pumpenring-io.jpg "So sieht es aus, wenn die richtige Zone getroffen ist — Theme „Io“, benannt nach dem Schwefelmond")

Ich habe erst die falsche Zone gefärbt, dann alle sechs nacheinander, dann verdächtigt, das Programm bräuchte einen Hintergrunddienst, dann einen anderen Betriebsmodus. Der Kühler blieb bei seinem freundlichen Rot-Blau und ließ sich von alldem nicht beeindrucken.

## Erfolg ohne Wirkung

Der Fehler war ein anderer, und er war hausgemacht.

OpenRGB geht bei jedem Aufruf eintausendneunhundertdreiundfünfzig Gerätetreiber durch, um meine drei Geräte zu finden. Das dauert 5,7 Sekunden — zu lang für einen Tastendruck. Also habe ich eine eigene, abgespeckte Konfiguration angelegt, in der nur die zwei benötigten Treiber aktiv sind. Damit sind es 1,8 Sekunden, und das ist auch der Grund, warum die Sache ganz ohne Hintergrunddienst auskommt.

Beim Beschneiden habe ich eine Datei vergessen. In der stehen die Angaben, wie viele Lämpchen an einem Anschluss hängen. Ohne sie meldet das Programm die Zone weiterhin — nur eben mit null Lämpchen. Und ein Farbbefehl an eine Zone ohne Lämpchen wird klaglos entgegengenommen, ordentlich abgearbeitet und mit Erfolg quittiert.

Nichts passiert. Alles in Ordnung. Rückgabewert null.

Genau dieselbe Falle war mir schon einmal untergekommen, bei der Fernsteuerung meines Audio-Programms: Ein Tippfehler im Befehl liefert dort ebenfalls brav ein „alles gut“ und tut nichts. Ich hatte die Lehre sogar aufgeschrieben — und dann prompt auf den eigenen Umbau nicht angewandt. Die Antwort stand die ganze Zeit in der Geräteliste, eine Zeile unter der, die ich geprüft hatte.

## Bilder lügen über sich selbst

Der Knopf, an dem ich die meiste Freude habe, nimmt sich die Farben aus dem aktuellen Desktop-Hintergrund und legt sie aufs Blech. Die kräftigste auf die Riegel, die zweite auf die Blende, und über die zehn Positionen des Pumpenrings läuft ein Verlauf durch alle drei.

Was ich dabei nicht erwartet hatte: Hintergrundbilder sind sehr viel dunkler, als sie aussehen. Auf meinem aktuellen steht ein Bonsai auf einem Holztisch, und dieser Tisch sieht kräftig braun aus. Gemessen liegt er bei einem Helligkeitswert von 0,07 — praktisch schwarz. Im ganzen Bild überschreitet genau eine Farbe den Wert 0,5.

Die häufigste Farbe eines solchen Bildes ist also Schwarz, und Schwarz auf einer Leuchtdiode heißt aus. Der Knopf hätte tadellos gearbeitet und dabei ausgesehen wie kaputt.

Die Farben werden deshalb nach Fläche mal Farbigkeit gewichtet und anschließend aufgehellt. Bei den vier Themen war das nicht nötig — die heißen Io, Europa, Amalthea und Aurora, nach dem System, in dem auch meine Rechner ihre Namen herhaben. Amalthea ist übrigens der röteste Körper des Sonnensystems, und Ganymed der einzige Mond mit eigenen Polarlichtern. Man lernt ja nie aus, wenn man nur lang genug nach Farbnamen sucht.

Zwölf Tasten für Licht, das niemand braucht. Aber wenn der Bonsai grün ist, ist jetzt auch der Rechner grün, und das ist mehr Ordnung, als ich vorher hatte.

*Nachtrag vom 26. Dezember 2026: Im November gingen plötzlich alle Farbtasten nicht mehr. OpenRGB 1.1 hatte beim ersten Start die Datei mit den Lämpchenzahlen in eine neue übernommen und die alte umbenannt. Meine eigene Startprüfung suchte weiter nach der alten und brach jedes Mal ab. Nebenbei hatte das Update 102 neue Gerätetreiber eingeschaltet. Jetzt braucht ein Tastendruck 0,9 Sekunden.*

## Mit einer KI nachbauen

### Was man braucht

- einen Rechner mit beleuchteten Teilen, die [OpenRGB](https://openrgb.org/) kennt
- Linux, bei Windows geht es ähnlich
- eine KI, die Befehle ausführen kann
- die eigenen Augen am offenen Gehäuse, denn die KI sieht das Licht nicht
- für die Tasten ein Stream Deck oder einfach Tastenkürzel

{{< callout type="warning" title="Vorsicht am SMBus" >}}
Arbeitsspeicher und Mainboard hängen an einer internen Leitung, an der auch andere Bausteine sitzen. Eine KI soll dort nie selbst Werte ausprobieren. Nur OpenRGB benutzen, und nur für Geräte, die es von sich aus erkennt.
{{< /callout >}}

### Der Auftrag

Er ist aus der fertigen Fassung abgeleitet und so nicht am Stück erprobt.

```prompt
Bau mir Befehle, mit denen ich die Beleuchtung meines Rechners umschalte. Benutze OpenRGB und nichts anderes. Schreib nie selbst auf SMBus oder I2C.

Kennenlernen
- Lass OpenRGB die Geräte auflisten und zeig mir je Gerät alle Zonen mit der Zahl der Lämpchen. Eine Zone mit null Lämpchen nimmt Befehle an und tut nichts.
- Speichere den heutigen Zustand als Profil, damit ich zurückkann.
- Färbe eine Zone nach der anderen kräftig ein und frag mich jedes Mal, was ich sehe. Verlass dich nicht auf Namen wie LED_CPU.
- Fehlt an einem Anschluss die Zahl der Lämpchen, frag mich danach und trag sie ein.

Bauen
- Leg eine eigene Konfiguration an, in der nur die Treiber meiner Geräte aktiv sind. Miss die Zeit vorher und nachher.
- Ein Skript mit den Befehlen aus, farbe, thema und hintergrund.
- Bei hintergrund nimmst du die Farben aus dem aktuellen Desktopbild, gewichtet nach Fläche mal Farbigkeit, und hellst sie auf. Sonst gewinnt fast immer Schwarz.

Prüfen
- Vor jedem Befehl prüft das Skript, ob die erwarteten Zonen mehr als null Lämpchen haben. Wenn nicht, bricht es mit einer sichtbaren Meldung ab.
- Ein Rückgabewert von null ist kein Beleg. Lies den Zustand zurück und frag mich, was leuchtet.
- Schreib die Version von OpenRGB ins Protokoll. Nach einem Update vergleichst du die Konfiguration mit der Sicherung.
```

### Die Reihenfolge

1. Geräte auflisten und den Zustand sichern.
2. Zonen einzeln einfärben und aufschreiben, was wo leuchtet.
3. Ein Skript mit zwei Farben.
4. Die abgespeckte Konfiguration, danach noch einmal alle Zonen prüfen.
5. Themen, Hintergrund und Tasten.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Der Kühler reagierte nicht | der Name der Zone führte in die Irre | Zonen einzeln ansehen |
| Erfolg gemeldet, nichts leuchtete | die Zahl der Lämpchen fehlte | auf null prüfen |
| Ein Tastendruck dauerte fast sechs Sekunden | fast zweitausend Treiber wurden abgefragt | nur die eigenen |
| Der Rechner blieb dunkel statt bunt | Hintergrundbilder sind dunkler, als sie wirken | gewichten und aufhellen |
| Nach einem Update ging keine Taste mehr | das Programm hatte seine Dateien umgezogen | Version notieren, vergleichen |

### Die Prüfliste

- Jede Zone hat schon einmal sichtbar die Farbe gewechselt.
- „Aus“ macht wirklich alles aus.
- Das gesicherte Profil stellt den alten Zustand wieder her.
- Mit absichtlich falscher Lämpchenzahl kommt eine Meldung.
- Ein Tastendruck dauert unter zwei Sekunden.

### Was es nicht kann

Geräte, die OpenRGB nicht kennt, bleiben, wie sie sind. Razer-Tastaturen und -Mäuse steuere ich inzwischen mit OpenRazer, das kann mit ihnen mehr.
