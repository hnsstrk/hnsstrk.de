---
title: "Stream Deck über MCP steuern"
date: 2026-12-20T15:00:00+01:00
draft: false
description: "Mein Stream Deck lässt sich jetzt ausschalten, zeigt Klickzahlen auf den Tasten und kann über MCP von Claude Code umgebaut werden."
tags: ["streamdeck", "linux", "fork", "mcp", "claude-code", "erfahrungsbericht"]
toc: false
featured_image: "klickzahlen.webp"
featured_alt: "Dieselbe Stream-Deck-Seite zweimal: oben normal, unten mit einer gelben Klickzahl in der Ecke jeder Taste"
categories: ["KI und Technik"]
series: ["Stream Deck"]
---

„Tausch die Browser mit den Update-Tasten.“ So etwas kann ich Claude Code jetzt schreiben, wenn auf meinem Stream Deck etwas umziehen soll. Vorher hat es dafür ein Skript geschrieben und danach wieder weggeworfen.

Möglich macht das MCP, die Schnittstelle, über die eine KI andere Programme bedienen kann. Im [letzten Beitrag](/blog/streamdeck-fork/) stand sie noch auf der Liste. Noch am selben Tag habe ich sie bauen lassen, und weil ich schon dabei war, kamen gleich ein paar Tasten dazu.

<!--more-->

## Claude an den Tasten

Ein MCP-Server bietet einer KI Werkzeuge an, die sie aufrufen kann. Beim Stream Deck sind das 20 Stück, zum Beispiel eine Seite lesen, Tasten umziehen, kopieren oder leeren und die Farbe ändern. Außerdem kann Claude Code sich eine Seite als Bild ansehen, auch wenn auf dem Deck gerade eine andere zu sehen ist, und so fällt auf, wenn ein Text nicht auf die Taste passt.

Der Server gehört zu [meinem Fork](https://github.com/hnsstrk/streamdeck-linux-gui-fork) des Deck-Programms, also zu meiner eigenen Fassung davon. Eingebunden ist er mit einer Zeile:

```bash
claude mcp add --scope user streamdeck -- streamdeck-linux-gui-mcp
```

Mit `--scope user` gilt das in jedem Ordner und nicht nur im aktuellen.

## Was sie nicht darf

Auf meinen Tasten liegen Systemupdates und Uploads, und die sollte eine KI nicht aus Versehen drücken.

Deshalb fehlen im Normalfall zwei Werkzeuge: eines, das Tasten drückt, und eines, das ändert, was eine Taste tut. Beide muss man beim Start ausdrücklich freischalten.

```bash
claude mcp remove --scope user streamdeck
claude mcp add --scope user streamdeck -- streamdeck-linux-gui-mcp --allow-actions --allow-press
```

Ich habe sie freigeschaltet, aber Claude Code muss bei beiden trotzdem jedes Mal um Erlaubnis fragen. Ob das stimmt, habe ich in einer Sitzung ohne mich testen lassen, in der sonst alle Rückfragen abgeschaltet sind. Der Aufruf wurde abgelehnt.

Falls beim Umbauen etwas schiefgeht, gibt es jetzt ein Rückgängig, denn das Programm merkt sich die letzten 20 Änderungen. Hat inzwischen etwas anderes dieselbe Taste verändert, nimmt es nichts zurück und sagt das auch.

## Was beim Testen auffiel

Den Code hat wieder Claude Code geschrieben. Beim Testen kamen zwei Fehler heraus. Der Server ignorierte ein Feld, wenn dessen Name nicht stimmte, und meldete trotzdem Erfolg. Jetzt lehnt er ab und nennt das Feld.

Der zweite betraf leere Tasten, die früher einmal belegt waren und davon noch eine Textausrichtung gespeichert hatten, sonst nichts. Für den Server galten sie als besetzt, also wollte er dort keine Taste hinlegen.

Beides ist behoben, und die Zahl der automatischen Tests ist von 297 auf 359 gestiegen.

## Display aus

Auf null stellen konnte ich die Helligkeit bisher nur in den Einstellungen des Programms. Mir fehlte eine Taste dafür, und die gibt es jetzt. Sie ruft einen neuen Befehl im Fork auf:

```bash
streamdeckc --action SLEEP
```

Die Helligkeit geht damit auf null. Der nächste Tastendruck schaltet das Display nur wieder ein und löst sonst nichts aus, denn im Dunkeln sieht man ja nicht, welche Taste man gerade erwischt.

Daneben liegen zwei Tasten für heller und dunkler, für die nichts programmiert werden musste, weil das schon das Original konnte.

## Klickzahlen auf den Tasten

Dass mein Deck jeden Tastendruck mitzählt, hatte ich beim letzten Mal erzählt, nur waren die Zahlen auf dem Deck selbst nicht zu sehen. Jetzt drücke ich eine Taste, und auf jeder anderen erscheint oben rechts, wie oft ich sie benutzt habe. Drücke ich noch einmal, sind die Zahlen wieder weg.

![Dieselbe Stream-Deck-Seite zweimal untereinander. Oben 14 Tasten für Updates, Display, Klickzahlen, YouTube und das Blättern. Unten trägt jede davon eine gelbe Zahl in der oberen rechten Ecke.](klickzahlen.webp "Oben die Seite wie immer, unten mit Klickzahlen. Die Zahlen sind erfunden.")

Die Zahlen laufen nicht mit. Das Skript liest sie einmal aus der Datenbank und schickt sie ans Deck, danach ist es fertig. Programme, die im Hintergrund ständig nachfragen, wollte ich auch diesmal nicht haben.

Im Fork steckt davon nur die Anzeige, meine Zählung selbst ist nicht dabei. Wer mag, kann dort beliebige kurze Texte hinschicken, etwa die Zahl ungelesener Mails.

## Nachtrag: Was gerade offen ist

Am Nachmittag kam noch etwas dazu. Ein grüner Strich am linken Rand einer Taste zeigt jetzt, dass das Programm dahinter offen ist. Ist der Strich blau, arbeitet dort gerade ein Skript.

![Drei Reihen der Seite Alltag. Steam, Ghostty und Vivaldi tragen links einen grünen Strich, die FIT-Analyse einen blauen.](striche.webp "Steam, Ghostty und Vivaldi sind offen, die Auswertung meiner Trainingsdaten läuft. Für das Bild so eingestellt.")

Drücke ich die Taste eines offenen Programms, kommt sein Fenster nach vorn, während dieselbe Taste das Programm vorher noch einmal startete oder ein weiteres Fenster öffnete. Beim Terminal will ich das manchmal auch, deshalb gibt es dafür jetzt eine zweite Taste.

Auch hier fragt nichts ständig nach. KDE meldet von sich aus, wenn ein Fenster auf- oder zugeht, und der Strich ändert sich in weniger als einer halben Sekunde. Im Fork steckt wieder nur die Anzeige, das Skript für KDE gehört zu meiner eigenen Einrichtung.

## Mit einer KI nachbauen

Auf ein Stream Deck kommt es dabei nicht an. Es geht darum, einer KI ein Gerät oder Programm in die Hand zu geben, ohne dass sie damit Schaden anrichtet.

### Was man braucht

- ein Programm, das man von außen steuern kann. Für das Stream Deck unter Linux geht [mein Fork](https://github.com/hnsstrk/streamdeck-linux-gui-fork), unter Windows und macOS liefert Elgato selbst einen MCP-Server
- eine KI, die MCP-Server einbinden kann
- eine Sicherung der eigenen Belegung

Alles, was auf den Tasten steht, bekommt die KI zu lesen, auch die hinterlegten Befehle. Passwörter und Schlüssel haben dort nichts zu suchen.

### Der Auftrag

Er ist aus dem fertigen Server abgeleitet und so nicht am Stück erprobt.

```prompt
Bau mir einen MCP-Server für [Gerät oder Programm], damit du dessen Belegung lesen und umbauen kannst.

Werkzeuge
- Lesen, Umziehen, Kopieren, Leeren, Texte und Farben ändern, eine Seite als Bild ansehen.
- Zwei Werkzeuge gibt es nur mit einem eigenen Schalter beim Start: eine Taste auslösen und ändern, was eine Taste tut.
- Rückgängig für die letzten 20 Änderungen. Wurde dieselbe Stelle seitdem anders verändert, passiert nichts, und du nennst den Grund.

Verhalten
- Unbekannte Feldnamen und ungültige Werte werden abgelehnt, mit dem Namen des Feldes. Nie ignorieren und trotzdem Erfolg melden.
- Eine Liste von Änderungen wird ganz ausgeführt oder gar nicht.
- Eine Taste gilt als leer, wenn sie nichts anzeigt und nichts tut, auch wenn noch alte Einstellungen gespeichert sind.
- Zählweise vereinheitlichen: Seiten und Tasten zählen überall ab derselben Zahl. Schreib sie in die Beschreibung jedes Werkzeugs.
- Die Konfigurationsdatei nie direkt ändern, solange das Programm läuft. Es überschreibt sie sonst mit seinem alten Stand.

Eigene Tasten, die Programme starten
- Befehle laufen ohne Shell. Wer Pipes oder Variablen braucht, ruft bash -c ausdrücklich auf.
- Gestartete Programme überleben einen Neustart des Dienstes.
- Langläufer bekommen ein Zeitlimit. Ein zweiter Druck startet nichts doppelt, und die Taste zeigt das.

Prüfen
- Teste mit einem simulierten Gerät. Danach zeigst du mir am echten jede Seite als Bild.
- Leg eine Sicherung an, bevor du das erste Mal etwas änderst.
```

### Die Reihenfolge

1. Die Belegung sichern.
2. Nur die lesenden Werkzeuge bauen und sich eine Seite beschreiben lassen.
3. Ändern und Rückgängig zusammen bauen.
4. Am Schluss entscheiden, ob die KI Tasten drücken darf, und die Rückfrage dazu testen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Erfolg gemeldet, nichts geändert | ein falscher Feldname wurde ignoriert | ablehnen und das Feld nennen |
| Leere Tasten galten als belegt | alte Einstellungen waren noch gespeichert | „leer“ genau festlegen |
| Das Deck zeichnete nichts, der Dienst meldete keinen Fehler | zwei Programmteile wurden in der falschen Reihenfolge geladen | am echten Gerät ansehen |
| Der Neustart des Dienstes beendete auch die gestarteten Programme | sie hingen am selben Dienst | bei systemd hilft `KillMode=process` |
| Ein Befehl mit Pipe tat nichts | es gibt keine Shell dazwischen | `bash -c` |
| Eine Taste sprang auf die falsche Seite | ein Befehl zählt ab 0, der andere ab 1 | eine Zählweise |

### Die Prüfliste

- Ein erfundener Feldname führt zu einer Fehlermeldung.
- Eine Liste mit einem falschen Eintrag ändert nichts.
- Ohne die beiden Schalter fehlen die gefährlichen Werkzeuge ganz.
- Mit ihnen fragt die KI vor jedem Druck.
- Zwei Änderungen zurückgenommen, und die Belegung gleicht der Sicherung.

### Was es nicht kann

Die KI kann eine Belegung umbauen, aber nicht wissen, was gut in der Hand liegt. Dafür hilft es mehr, die eigenen Tastendrücke zu zählen.

## Noch offen

Alles hier ist erst ein paar Stunden alt. Umgebaut habe ich mit dem Server noch nichts, abgesehen von den Tests. Ich weiß also noch nicht, ob ich meine Tasten wirklich häufiger umsortiere, nur weil es jetzt mit einem Satz geht.

Welche Tasten ich kaum benutze, sehe ich jetzt jedenfalls direkt auf dem Deck …

*Nachtrag vom 30. Dezember 2026: Diese Aufgabe hat Fingerzeig übernommen, das Stream Deck und Tastenfelder in einem Programm vereint und einen eigenen MCP-Server mitbringt. Den Rundgang gibt es in [Ein Programm für Stream Deck und Razer unter Linux](/blog/fingerzeig-input-devices-linux/).*
