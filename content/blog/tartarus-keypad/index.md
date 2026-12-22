---
title: "Wiederbelebt"
date: 2026-12-22T22:31:00+01:00
draft: false
description: "Das Codex Micro von Work Louder ist ausverkauft und teuer. Deshalb steuert jetzt ein altes Razer Tartarus V2 meine KI-Programme."
tags: ["hardware", "linux", "kde-plasma", "ki", "claude-code", "razer", "erfahrungsbericht"]
toc: false
featured_image: "tartarus.webp"
featured_alt: "Razer Tartarus V2 von oben im Dunkeln: 19 nummerierte Tasten leuchten in Rot, Türkis, Blau und Pink, das Mausrad weiß und die Daumentaste 20 grün"
---

Work Louder baut mit dem [Codex Micro](https://www.worklouder.cc/codex-micro) ein kleines Tastenfeld, mit dem man KI-Agenten bedient. Die Tasten zeigen per Farbe, ob ein Agent gerade nachdenkt, fertig ist oder auf eine Antwort wartet. Leider ist es ausverkauft und generell einfach unverschämt teuer.

<!--more-->

KI habe ich ja sowieso schon am Start, es fehlten also nur die Tasten. Deshalb habe ich ein bisschen alte Hardware wiederbelebt: ein [Razer Tartarus V2](https://www.razer.com/de-de/gaming-keypads/razer-tartarus-v2). Das ist ein Tastenfeld für die linke Hand und eigentlich zum Spielen gedacht. Es hat 20 Tasten, ein Mausrad und ein kleines Steuerkreuz für den Daumen, und fast alles davon leuchtet einzeln in einer eigenen Farbe.

Unter Linux kümmert sich OpenRazer um das Licht. Für den Rest gibt es jetzt einen eigenen kleinen Dienst, den Claude Code nach meinen Vorgaben gebaut hat.

## Wer ist gerade vorn?

Der Dienst schaut nach, welches Programm gerade im Vordergrund ist, und wechselt danach das Profil. Bei KI-Programmen leuchtet am Tartarus ein kleines Lämpchen orange, bei Schreibprogrammen wie Obsidian grün und bei allem anderen blau. Starte ich ein Spiel, hält er sich heraus, und der Tartarus ist wieder ein ganz normaler Tartarus.

Ein Skript in KWin, der Fensterverwaltung von KDE, meldet dem Dienst jeden Wechsel. Umschalten muss ich also nichts von Hand.

## Gleiche Taste, gleiche Wirkung

Am weitesten ist das Profil für die KI-Programme, also für Hermes, ChatGPT und Antigravity. Natürlich hat jedes der drei seine eigenen Tastenkürzel. Auf dem Tartarus ist das egal: Taste 15 öffnet überall einen neuen Chat, mit dem Mausrad blättere ich durch die Chats.

Die wichtigste Taste ist die 13. Sie liegt unter dem Mittelfinger und hat eine kleine Erhebung, man findet sie also blind. Ich halte sie gedrückt, spreche meinen Auftrag ein und lasse wieder los. Mit dem Daumen schicke ich ihn dann ab.

In der unteren Reihe liegen vier fertige Texte. Einer davon schickt einen Agenten los, ein anderer fragt nach dem aktuellen Stand.

Und weil sich das niemand auf Anhieb merkt, gibt es einen Spickzettel. Solange ich das Steuerkreuz nach unten drücke, steht die Belegung auf dem Bildschirm.

Eingestellt wird das alles in einer Textdatei. So sieht eine Taste darin aus:

```toml
15 = { name = "Neuer Chat", art = "taste", farbe = "808080" }
```

Welches Kürzel dahintersteckt, steht dann beim jeweiligen Programm.

## Antworten mit einem Finger

Manchmal stellt die KI eine Rückfrage und gibt ein paar Antworten zur Auswahl. Dann leuchten auf dem Tartarus genau so viele Tasten, wie es Antworten gibt. Ich drücke eine davon, fertig. Passt keine, führt eine violette Taste zur eigenen Antwort.

Das klang einfacher, als es war, denn jedes Programm meldet seine Fragen anders. Hermes nimmt die Antwort sogar direkt entgegen, ganz ohne simulierten Tastendruck. Bei den beiden anderen drückt der Dienst für mich die passende Ziffer. Nur ChatGPT schließt seine Fragen manchmal, bevor ich geantwortet habe, dagegen hilft auch die schönste Taste nichts.

## Zu nah am Daumen

Die Technik war aber nur die eine Hälfte. Der Chatwechsel sollte zuerst auf das Steuerkreuz. Von dort rutscht der Daumen allerdings schnell auf die Taste zum Absenden, und das möchte man bei einem halben Satz eher nicht. Deshalb liegt er jetzt auf dem Mausrad, und selbst dort haben wir die Richtung zweimal umgedreht.

Mit den Farben ging es ähnlich. Die ersten waren zu blass oder lagen so dicht beieinander, dass ich sie kaum unterscheiden konnte. Das Pink auf dem Foto ist inzwischen auch schon wieder weg. Jetzt sind die wichtigen Tasten kräftiger, und was gerade nicht gebraucht wird, bleibt fast dunkel.

## Als Nächstes das Schreiben

Beim Schreiben kann der Tartarus bisher nur eines: Ich halte eine Taste gedrückt und diktiere, und der Text landet dort, wo der Cursor steht. Das funktioniert auch in den meisten anderen Programmen. Der Rest des grünen Profils ist noch leer.

Das soll sich ändern. Welche Tasten beim Schreiben und für Notizen wirklich helfen, muss ich aber erst noch herausfinden.

Und eigentlich fing alles mit einer ganz anderen Idee an. Die Tasten sollten leuchten, wenn im System etwas passiert: wenn ein Backup scheitert, ein Dienst ausfällt oder in zehn Minuten ein Termin beginnt. Ein Druck auf die Taste könnte dann gleich zur Ursache führen. Einen Teil davon zeigt heute schon mein [Stream Deck](/blog/streamdeck-fork/), vielleicht können sich beide ja dieselben Quellen teilen.

Dazu bin ich noch gar nicht gekommen …
