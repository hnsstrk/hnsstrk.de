---
title: "Nachgerüstet"
kurz: "Stream Deck über MCP steuern"
date: 2026-12-20T15:00:00+01:00
draft: false
description: "Mein Stream Deck lässt sich jetzt ausschalten, zeigt Klickzahlen auf den Tasten und kann über MCP von Claude Code umgebaut werden."
tags: ["streamdeck", "linux", "fork", "mcp", "claude-code", "erfahrungsbericht"]
toc: false
featured_image: "klickzahlen.webp"
featured_alt: "Dieselbe Stream-Deck-Seite zweimal: oben normal, unten mit einer gelben Klickzahl in der Ecke jeder Taste"
categories: ["Tasten und Technik"]
series: ["Stream Deck"]
---

Im [letzten Beitrag](/blog/streamdeck-fork/) stand die Anbindung über MCP noch auf der Liste. Das ist die Schnittstelle, über die eine KI andere Programme bedienen kann. Noch am selben Tag habe ich sie bauen lassen, und weil ich schon dabei war, kamen gleich ein paar Tasten dazu.

<!--more-->

## Display aus

Auf null stellen konnte ich die Helligkeit bisher nur in den Einstellungen des Programms. Mir fehlte eine Taste dafür.

Die gibt es jetzt. Sie ruft einen neuen Befehl in [meinem Fork](https://github.com/hnsstrk/streamdeck-linux-gui-fork) auf:

```bash
streamdeckc --action SLEEP
```

Die Helligkeit geht damit auf null. Der nächste Tastendruck schaltet das Display nur wieder ein und löst sonst nichts aus. Im Dunkeln sieht man ja nicht, welche Taste man gerade erwischt.

Daneben liegen zwei Tasten für heller und dunkler. Dafür musste nichts programmiert werden, das konnte schon das Original.

## Klickzahlen auf den Tasten

Dass mein Deck jeden Tastendruck mitzählt, hatte ich beim letzten Mal erzählt. Auf dem Deck selbst waren die Zahlen aber nicht zu sehen. Jetzt drücke ich eine Taste, und auf jeder anderen erscheint oben rechts, wie oft ich sie benutzt habe. Drücke ich noch einmal, sind die Zahlen wieder weg.

![Dieselbe Stream-Deck-Seite zweimal untereinander. Oben 14 Tasten für Updates, Display, Klickzahlen, YouTube und das Blättern. Unten trägt jede davon eine gelbe Zahl in der oberen rechten Ecke.](klickzahlen.webp "Oben die Seite wie immer, unten mit Klickzahlen. Die Zahlen sind erfunden.")

Die Zahlen laufen nicht mit. Das Skript liest sie einmal aus der Datenbank und schickt sie ans Deck, danach ist es fertig. Programme, die im Hintergrund ständig nachfragen, wollte ich auch diesmal nicht haben.

Im Fork steckt davon nur die Anzeige. Wer mag, kann dort beliebige kurze Texte hinschicken, etwa die Zahl ungelesener Mails. Meine Zählung selbst ist nicht dabei.

## Claude an den Tasten

Ein MCP-Server bietet einer KI Werkzeuge an, die sie aufrufen kann. Beim Stream Deck sind das 20 Stück, zum Beispiel eine Seite lesen, Tasten umziehen, kopieren oder leeren und die Farbe ändern. Außerdem kann Claude Code sich eine Seite als Bild ansehen, auch wenn auf dem Deck gerade eine andere zu sehen ist. So fällt auf, wenn ein Text nicht auf die Taste passt.

Eingebunden ist der Server mit einer Zeile:

```bash
claude mcp add streamdeck -- streamdeck-linux-gui-mcp
```

Danach kann ich schreiben: „Tausch die Browser mit den Update-Tasten.“ Vorher hat Claude Code für so etwas ein Skript geschrieben und es danach wieder weggeworfen.

## Was sie nicht darf

Auf meinen Tasten liegen Systemupdates und Uploads. Die sollte eine KI nicht aus Versehen drücken.

Deshalb fehlen im Normalfall zwei Werkzeuge: eines, das Tasten drückt, und eines, das ändert, was eine Taste tut. Beide muss man beim Start ausdrücklich freischalten.

```bash
claude mcp add streamdeck -- streamdeck-linux-gui-mcp --allow-actions --allow-press
```

Ich habe sie freigeschaltet. Claude Code muss bei beiden trotzdem jedes Mal um Erlaubnis fragen. Ob das stimmt, habe ich in einer Sitzung ohne mich testen lassen, in der sonst alle Rückfragen abgeschaltet sind. Der Aufruf wurde abgelehnt.

Geht beim Umbauen etwas schief, gibt es jetzt ein Rückgängig. Das Programm merkt sich die letzten 20 Änderungen. Hat inzwischen etwas anderes dieselbe Taste verändert, nimmt es nichts zurück und sagt das auch.

## Was beim Testen auffiel

Den Code hat wieder Claude Code geschrieben. Beim Testen kamen zwei Fehler heraus. Stimmte der Name eines Feldes nicht, ignorierte der Server das Feld und meldete trotzdem Erfolg. Jetzt lehnt er ab und nennt das Feld.

Der zweite betraf leere Tasten. Manche waren früher einmal belegt und hatten noch eine Textausrichtung gespeichert, sonst nichts. Für den Server galten sie als besetzt, also wollte er dort keine Taste hinlegen.

Beides ist behoben. Die Zahl der automatischen Tests ist von 297 auf 359 gestiegen.

## Nachtrag: Was gerade offen ist

Am Nachmittag kam noch etwas dazu. Ein grüner Strich am linken Rand einer Taste zeigt jetzt, dass das Programm dahinter offen ist. Ist der Strich blau, arbeitet dort gerade ein Skript.

![Drei Reihen der Seite Alltag. Steam, Ghostty und Vivaldi tragen links einen grünen Strich, die FIT-Analyse einen blauen.](striche.webp "Steam, Ghostty und Vivaldi sind offen, die Auswertung meiner Trainingsdaten läuft. Für das Bild so eingestellt.")

Drücke ich die Taste eines offenen Programms, kommt sein Fenster nach vorn. Vorher startete dieselbe Taste das Programm noch einmal oder öffnete ein weiteres Fenster. Beim Terminal will ich das manchmal auch, deshalb gibt es dafür jetzt eine zweite Taste.

Auch hier fragt nichts ständig nach. KDE meldet von sich aus, wenn ein Fenster auf- oder zugeht, und der Strich ändert sich in weniger als einer halben Sekunde. Im Fork steckt wieder nur die Anzeige. Das Skript für KDE gehört zu meiner eigenen Einrichtung.

## Noch offen

Alles hier ist erst ein paar Stunden alt. Umgebaut habe ich mit dem Server noch nichts, abgesehen von den Tests. Ich weiß also noch nicht, ob ich meine Tasten wirklich häufiger umsortiere, nur weil es jetzt mit einem Satz geht.

Welche Tasten ich kaum benutze, sehe ich jetzt jedenfalls direkt auf dem Deck …
