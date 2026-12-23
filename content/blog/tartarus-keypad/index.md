---
title: "Wiederbelebt"
date: 2026-12-22T22:31:00+01:00
draft: false
description: "Das Codex Micro von Work Louder ist ausverkauft und teuer. Deshalb steuert jetzt ein altes Razer Tartarus V2 meine KI-Programme."
tags: ["hardware", "linux", "kde-plasma", "ki", "claude-code", "razer", "erfahrungsbericht"]
toc: false
featured_image: "tartarus-v2.webp"
featured_alt: "Razer Tartarus V2 von oben im Dunkeln: Taste 13 leuchtet weiß, die 6 rot, die 7 grün, die 12 blau, die 15 türkis und die untere Reihe orange, dazu das Mausrad und die schräge Daumentaste 20 in Weiß"
---

Work Louder baut mit dem [Codex Micro](https://www.worklouder.cc/codex-micro) ein kleines Tastenfeld, mit dem man KI-Agenten bedient. Die Tasten zeigen per Farbe, ob ein Agent gerade nachdenkt, fertig ist oder auf eine Antwort wartet. Leider ist es ausverkauft und generell einfach unverschämt teuer.

<!--more-->

KI habe ich ja sowieso schon am Start, es fehlten also nur die Tasten. Deshalb habe ich ein bisschen alte Hardware wiederbelebt: ein [Razer Tartarus V2](https://www.razer.com/de-de/gaming-keypads/razer-tartarus-v2). Das ist ein Tastenfeld für die linke Hand und eigentlich zum Spielen gedacht. Es hat 20 Tasten, ein Mausrad und ein kleines Steuerkreuz für den Daumen, und fast alles davon leuchtet einzeln in einer eigenen Farbe.

Unter Linux kümmert sich OpenRazer um das Licht. Für den Rest gibt es jetzt einen eigenen kleinen Dienst, den Claude Code nach meinen Vorgaben gebaut hat.

## Wer ist gerade vorn?

Der Dienst schaut nach, welches Programm gerade im Vordergrund ist, und wechselt danach das Profil. Bei KI-Programmen leuchtet am Tartarus ein kleines Lämpchen orange, bei Schreibprogrammen wie Obsidian grün und bei allem anderen blau. Starte ich ein Spiel, hält er sich heraus, und der Tartarus ist wieder ein ganz normaler Tartarus.

Ein Skript in KWin, der Fensterverwaltung von KDE, meldet dem Dienst jeden Wechsel. Umschalten muss ich also nichts von Hand.

## Gleiche Taste, gleiche Wirkung

Am weitesten ist das Profil für die KI-Programme, also für Hermes, ChatGPT, Antigravity und Claude. Natürlich hat jedes der vier seine eigenen Tastenkürzel. Auf dem Tartarus ist das egal: Taste 15 öffnet überall einen neuen Chat, mit dem Mausrad blättere ich durch die Chats.

Die meiste Zeit arbeite ich allerdings in der Kommandozeile, und zwar in [herdr](https://herdr.dev). Dort laufen mehrere Agenten nebeneinander in einem einzigen Fenster. Der Dienst fragt deshalb nach, welcher davon gerade zu sehen ist, und stellt die Tasten auf Claude Code, Codex, Antigravity oder Hermes ein.

Die wichtigste Taste ist die 13. Sie liegt unter dem Mittelfinger und hat eine kleine Erhebung, man findet sie also blind. Ich halte sie gedrückt, spreche meinen Auftrag ein und lasse wieder los. Mit dem Daumen schicke ich ihn dann ab.

In der unteren Reihe liegen vier fertige Texte. Einer davon schickt einen Agenten los, der nächste gleich ein ganzes Team, ein dritter fragt nach dem aktuellen Stand.

Und weil sich das niemand auf Anhieb merkt, gibt es einen Spickzettel. Solange ich das Steuerkreuz nach unten drücke, steht die Belegung auf dem Bildschirm. Zuerst war das eine schlichte Tabelle. Jetzt ist es ein 3D-Modell des Tartarus, und jede Taste steht dort, wo sie auch unter den Fingern liegt. Das Modell leuchtet in denselben Farben wie das Gerät daneben.

![3D-Modell des Tartarus V2 von oben, die Tasten sind beschriftet und leuchten farbig, darunter Abbrechen auf der 6, Modell wählen auf der 7, Aufzeichnen auf der 13, Neuer Chat auf der 15 und Absenden auf der schrägen Daumentaste 20](belegung.webp "Der Spickzettel, hier für Claude. Tasten ohne Text sind gerade nicht belegt.")

Eingestellt wird das alles in einer Textdatei. So sieht eine Taste darin aus:

```toml
15 = { name = "Neuer Chat", art = "taste", farbe = "006878" }
```

Welches Kürzel dahintersteckt, steht dann beim jeweiligen Programm.

## Wer ist fertig?

Beim Codex Micro sieht man den Tasten an, was die Agenten gerade machen. Das kann der Tartarus jetzt auch. Ist ein Agent fertig, blinkt das Mausrad langsam grün. Wartet einer auf eine Antwort, blinkt es schnell rot.

Ein Klick auf das Mausrad bringt mich dann direkt zu ihm, egal in welchem Programm er steckt. Die Taste 14 macht dasselbe. Wenn sich niemand meldet, bleibt sie dunkel.

Bei herdr und Claude lande ich genau im richtigen Terminal oder Chat. Bei den anderen weiß der Dienst nur, welches Programm sich gemeldet hat, und holt eben das nach vorn.

## Antworten mit einem Finger

Manchmal stellt die KI eine Rückfrage und gibt ein paar Antworten zur Auswahl. Dann leuchten auf dem Tartarus genau so viele Tasten, wie es Antworten gibt. Ich drücke eine davon, fertig. Passt keine, führt eine violette Taste zur eigenen Antwort.

Das klang einfacher, als es war, denn jedes Programm meldet seine Fragen anders. Hermes nimmt die Antwort sogar direkt entgegen, ganz ohne simulierten Tastendruck. Bei den anderen drückt der Dienst für mich die passende Ziffer. In der Kommandozeile liest er die Antworten vom Bildschirm ab. Nur ChatGPT schließt seine Fragen manchmal, bevor ich geantwortet habe, dagegen hilft auch die schönste Taste nichts.

## Zu nah am Daumen

Die Technik war aber nur die eine Hälfte. Der Chatwechsel sollte zuerst auf das Steuerkreuz. Von dort rutscht der Daumen allerdings schnell auf die Taste zum Absenden, und das möchte man bei einem halben Satz eher nicht. Deshalb liegt er jetzt auf dem Mausrad, und selbst dort haben wir die Richtung zweimal umgedreht.

Mit den Farben ging es ähnlich. Die ersten waren zu blass, die nächsten zu bunt. Das Licht der Tasten läuft nämlich ineinander, und aus vielen Farben wird schnell Brei. Reines Weiß leuchtet auf dem Tartarus außerdem rosa.

Jetzt ist die 13 am hellsten, alles andere hält sich zurück. Tasten ohne Funktion bleiben ganz aus.

## Womit das gebaut ist

Geschrieben hat den Dienst Claude Code. Ich habe gesagt, was welche Taste tun soll, und danach am Gerät ausprobiert, ob es stimmt. Der Dienst ist in Python geschrieben und besteht aus ein paar Teilen, die es unter Linux alle schon gab:

- [OpenRazer](https://openrazer.github.io/) steuert das Licht der Tasten und die drei Profillämpchen.
- [python-evdev](https://python-evdev.readthedocs.io/) liest die Tasten des Tartarus aus und tippt über eine virtuelle Tastatur, was daraus werden soll.
- Ein KWin-Skript meldet, welches Fenster vorn ist.
- [GTK 4](https://www.gtk.org/) mit [Layer Shell](https://github.com/wmww/gtk4-layer-shell) zeichnet den Spickzettel über alle Fenster, ohne dem aktiven Programm den Cursor wegzunehmen.
- Das 3D-Modell stammt aus [Blender](https://www.blender.org/). Auch das hat Claude Code gebaut, per Python-Skript und mit den Produktbildern von Razer als Vorlage. Das Licht jeder Taste ist einzeln berechnet, die Anzeige mischt daraus die passenden Farben.
- Qt liefert das kleine Symbol in der Kontrollleiste.
- systemd startet das Ganze bei der Anmeldung.

Fragen und Fertigmeldungen kommen über Hooks. Das sind kleine Befehle, die Claude, ChatGPT und Antigravity bei bestimmten Ereignissen von selbst aufrufen. Für Hermes gibt es ein eigenes Plugin, und herdr sagt auf Nachfrage, was seine Agenten gerade machen.

Zum Diktieren nehme ich, was das jeweilige Programm mitbringt. Überall sonst springt Mundwerk ein, mein eigenes Diktierprogramm.

## Als Nächstes das Schreiben

Beim Schreiben kann der Tartarus bisher nur eines: Ich halte eine Taste gedrückt und diktiere, und der Text landet dort, wo der Cursor steht. Das funktioniert auch in den meisten anderen Programmen. Der Rest des grünen Profils ist noch leer.

Das soll sich ändern. Welche Tasten beim Schreiben und für Notizen wirklich helfen, muss ich aber erst noch herausfinden.

Und eigentlich fing alles mit einer ganz anderen Idee an. Die Tasten sollten leuchten, wenn im System etwas passiert: wenn ein Backup scheitert, ein Dienst ausfällt oder in zehn Minuten ein Termin beginnt. Ein Druck auf die Taste könnte dann gleich zur Ursache führen. Einen Teil davon zeigt heute schon mein [Stream Deck](/blog/streamdeck-fork/), vielleicht können sich beide ja dieselben Quellen teilen.

Dazu bin ich noch gar nicht gekommen …
