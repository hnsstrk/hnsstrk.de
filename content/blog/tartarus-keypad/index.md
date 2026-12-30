---
title: "Ein altes Razer Tartarus steuert meine KI-Programme"
date: 2026-12-22T22:31:00+01:00
draft: false
description: "Das Codex Micro von Work Louder ist ausverkauft und teuer. Deshalb steuert jetzt ein altes Razer Tartarus V2 meine KI-Programme und hilft beim Schreiben."
tags: ["hardware", "linux", "kde-plasma", "ki", "claude-code", "razer", "streamdeck", "erfahrungsbericht"]
toc: true
featured_image: "tartarus-v2.webp"
featured_alt: "Razer Tartarus V2 von oben im Dunkeln: Taste 13 leuchtet weiß, die 6 rot, die 7 grün, die 12 blau, die 15 türkis und die untere Reihe orange, dazu das Mausrad und die schräge Daumentaste 20 in Weiß"
categories: ["KI und Technik"]
---

Work Louder baut mit dem [Codex Micro](https://www.worklouder.cc/codex-micro) ein kleines Tastenfeld, mit dem man KI-Agenten bedient. Die Tasten zeigen per Farbe, ob ein Agent gerade nachdenkt, fertig ist oder auf eine Antwort wartet. Leider ist es ausverkauft und generell einfach unverschämt teuer.

<!--more-->

**Aktualisiert am 23. Dezember 2026:** Dazugekommen sind Belegungen zum Schreiben und für den Alltag, ein zweites Tastenfeld und eine Übersicht auf dem Stream Deck.

*Nachtrag vom 30. Dezember 2026: Den hier beschriebenen Dienst hat inzwischen Fingerzeig abgelöst, ein Programm für Tastenfelder, Stream Deck und Licht. Mehr dazu steht in [Ein Programm für Stream Deck und Razer unter Linux](/blog/fingerzeig-input-devices-linux/).*

KI habe ich ja sowieso schon am Start, es fehlten also nur die Tasten. Deshalb habe ich ein bisschen alte Hardware wiederbelebt: ein [Razer Tartarus V2](https://www.razer.com/de-de/gaming-keypads/razer-tartarus-v2). Das ist ein Tastenfeld für die linke Hand und eigentlich zum Spielen gedacht. Es hat 20 Tasten, ein Mausrad und ein kleines Steuerkreuz für den Daumen, und fast alles davon leuchtet einzeln in einer eigenen Farbe.

![Razer Tartarus V2 von oben im Dunkeln: Taste 13 leuchtet weiß, die 6 rot, die 7 grün, die 12 blau, die 15 türkis und die untere Reihe orange, dazu das Mausrad und die schräge Daumentaste 20 in Weiß](tartarus-v2.webp "Der Tartarus V2 im Dunkeln")

Unter Linux kümmert sich OpenRazer um das Licht. Für den Rest gibt es jetzt einen eigenen kleinen Dienst, den Claude Code nach meinen Vorgaben gebaut hat.

Inzwischen versteht er auch den Orbweaver Chroma, ein älteres Tastenfeld von Razer. Der hat kein Mausrad, deshalb liegen dort ein paar Tasten anders und jedes Gerät bekommt seine eigene Ansicht.

## Wer ist gerade vorn?

Der Dienst schaut nach, welches Programm gerade im Vordergrund ist, und wechselt danach das Profil. Bei KI-Programmen leuchtet am Tartarus ein kleines Lämpchen orange, bei Schreibprogrammen wie Obsidian grün und bei allem anderen blau. Sobald ich ein Spiel starte, hält er sich heraus, und der Tartarus ist wieder ein ganz normaler Tartarus.

Ein Skript in KWin, der Fensterverwaltung von KDE, meldet dem Dienst jeden Wechsel, sodass ich nichts von Hand umschalten muss. In den KI- und Schreibprogrammen zeigt die Taste 1 außerdem die Farbe des Programms, bei Claude zum Beispiel Orange.

## Gleiche Taste, gleiche Wirkung

Angefangen hat es mit den KI-Programmen, also mit Hermes, ChatGPT, Antigravity und Claude. Natürlich hat jedes der vier seine eigenen Tastenkürzel, aber auf dem Tartarus ist das egal: Taste 15 öffnet überall einen neuen Chat, mit dem Mausrad blättere ich durch die Chats.

Die meiste Zeit arbeite ich allerdings in der Kommandozeile, und zwar in [herdr](https://herdr.dev). Weil dort mehrere Agenten nebeneinander in einem einzigen Fenster laufen, fragt der Dienst nach, welcher davon gerade zu sehen ist, und stellt die Tasten auf Claude Code, Codex, Antigravity oder Hermes ein.

Die wichtigste Taste ist die 13. Sie liegt unter dem Mittelfinger und hat eine kleine Erhebung, man findet sie also blind. Ich halte sie gedrückt, spreche meinen Auftrag ein, lasse wieder los und schicke ihn dann mit dem Daumen ab.

In der unteren Reihe liegen vier fertige Texte. Einer davon schickt einen Agenten los, der nächste gleich ein ganzes Team, ein dritter fragt nach dem aktuellen Stand. Die Taste 14 übernimmt inzwischen den Vorschlag, den die KI schon ins Eingabefeld geschrieben hat. Im Bild unten steht dort noch „Einfügen“.

Und weil sich das niemand auf Anhieb merkt, gibt es einen Spickzettel. Solange ich das Steuerkreuz nach unten drücke, steht die Belegung auf dem Bildschirm. Zuerst war das eine schlichte Tabelle, jetzt ist es ein 3D-Modell des Tartarus, in dem jede Taste dort steht, wo sie auch unter den Fingern liegt. Das Modell leuchtet in denselben Farben wie das Gerät daneben.

![3D-Modell des Tartarus V2 von oben, die Tasten sind beschriftet und leuchten farbig: die 1 orange für das Programm, Abbrechen auf der 6 rot, Aufzeichnen auf der 13 grün, Einfügen auf der 14 blau, die Textbausteine 16 bis 19 orange und Absenden auf der schrägen Daumentaste 20 gelb](belegung.webp "Der Spickzettel, hier für Claude. Die orange Schrift gilt nur, wenn die KI eine Frage stellt.")

Eingestellt wird das alles in einer Textdatei. So sieht eine Taste darin aus:

```toml
15 = { name = "Neuer Chat", art = "taste", farbe = "006878" }
```

Welches Kürzel dahintersteckt, steht dann beim jeweiligen Programm.

## Wer ist fertig?

Beim Codex Micro sieht man den Tasten an, was die Agenten gerade machen. Das kann der Tartarus jetzt auch. Das Mausrad blinkt langsam grün, sobald ein Agent fertig ist, und schnell rot, wenn einer auf eine Antwort wartet.

Ein Klick auf das Mausrad bringt mich dann direkt zu ihm, egal in welchem Programm er steckt. Bei herdr, Claude und ChatGPT lande ich genau im richtigen Terminal oder Chat. Bei Hermes und Antigravity holt der Dienst eben das Programm nach vorn.

## Antworten mit einem Finger

Manchmal stellt die KI eine Rückfrage und gibt ein paar Antworten zur Auswahl. Dann leuchten auf dem Tartarus genau so viele Tasten, wie es Antworten gibt. Ich drücke eine davon, fertig. Eine violette Taste führt zur eigenen Antwort, falls keine passt.

Das klang einfacher, als es war, denn jedes Programm meldet seine Fragen anders. Hermes nimmt die Antwort sogar direkt entgegen, ganz ohne simulierten Tastendruck. Bei den anderen drückt der Dienst für mich die passende Ziffer, und in der Kommandozeile liest er die Antworten vom Bildschirm ab. Nur ChatGPT schließt seine Fragen manchmal, bevor ich geantwortet habe, dagegen hilft auch die schönste Taste nichts.

## Beim Schreiben

Das grüne Profil war zuerst fast leer. Ich konnte eine Taste gedrückt halten und diktieren, mehr nicht. Inzwischen haben Obsidian, Typora, Zettlr, LibreOffice Writer, KWrite und Kate eigene Belegungen. Kopieren, Einfügen, Suchen und Rückgängig liegen überall auf denselben Tasten.

Am meisten kann Obsidian. Dort prüft LanguageTool meine Texte, der Daumen springt von einem Fehler zum nächsten, und der Mittelfinger übernimmt den ersten Vorschlag. Die Maus braucht es dafür nicht.

Auch der Weg zurück zum vorigen Fehler hat einen guten Platz bekommen. Nach einem Diktat steht der Cursor nämlich am Ende des Textes, und alle Fehler liegen davor.

In LibreOffice Writer geht das nicht, weil es für den Sprung von Fehler zu Fehler kein Tastenkürzel hat. Dort öffnet ein kurzer Druck am Steuerkreuz nur den Dialog für die Rechtschreibung.

Rückgängig liegt absichtlich nicht auf der 13, denn die halte ich bei der KI zum Sprechen gedrückt, und aus Gewohnheit würde ich beim Schreiben sonst meine letzte Änderung löschen.

## Zwischendurch

Die Alltagstasten gelten, wenn weder eine KI noch ein Schreibprogramm vorn ist. Drei davon schalten meine eigenen Programme ein und aus: [Vergissmeinnicht](/blog/vergissmeinnicht-kde/) für Aufgaben, [Denkzettel](/blog/denkzettel-kde-scratchpad/) für Notizen und Mundwerk zum Diktieren. Darunter liegen die Tasten, mit denen ich eine Aufgabe oder Notiz tippe oder einspreche. Zwei weitere machen Bildschirmfotos.

Ein Druck startet ein Programm, beendet wird es nur durch Halten. Solange es aus ist, leuchten seine Tasten in derselben Farbe, nur viel dunkler.

Für eine schnelle Notiz soll ich aber nicht erst das Fenster wechseln müssen, deshalb gibt es die Alltagstasten auch in jedem KI- und Schreibprogramm, solange ich das Steuerkreuz nach oben halte. Zuerst erschien dabei jedes Mal der Spickzettel und verdeckte den Bildschirm, was ich wieder abgeschafft habe.

## Zu nah am Daumen

Die Technik war aber nur die eine Hälfte. Der Chatwechsel sollte zuerst auf das Steuerkreuz. Von dort rutscht der Daumen allerdings schnell auf die Taste zum Absenden, und das möchte man bei einem halben Satz eher nicht. Deshalb liegt er jetzt auf dem Mausrad, und selbst dort haben wir die Richtung zweimal umgedreht. Die Taste zum Absenden ist außerdem gesperrt, solange ich das Steuerkreuz nach oben halte.

Dann habe ich die Hand aufgelegt und geschaut, was ich überhaupt noch sehe. Das sind die oberen beiden Reihen und das Mausrad, der Rest verschwindet unter den Fingern. Was etwas anzeigt, gehört also nach oben, und was ich oft drücke, liegt weiter unten.

## Kräftig statt blass

Mit den Farben ging es ähnlich. Die ersten waren zu blass, die nächsten zu bunt. Reines Weiß leuchtet auf dem Tartarus außerdem rosa. Auf dem Foto oben ist die 13 noch weiß, inzwischen leuchtet sie grün.

Das Licht sitzt nämlich unter milchigem Kunststoff und läuft ineinander, weshalb blasse Farben neben kräftigen einfach untergehen. Jetzt gibt es nur noch satte Farben, und die Tasten rund um die 13 sind dunkler, damit sie heraussticht.

Bei so vielen Programmen und Tasten übersieht man allerdings schnell etwas. Deshalb gibt es ein Regelwerk, und was sich messen lässt, prüft ein Test für jedes Programm. Tasten mit verschiedenen Aufgaben dürfen nebeneinander nicht gleich leuchten. Jede Taste, die etwas tut, muss leuchten, und keine Farbe darf zu blass sein. Wenn der Test fehlschlägt, wird die Belegung geändert und nicht der Test.

Ob eine Farbe gut aussieht, weiß der Test natürlich nicht, das sehe ich nur am Gerät.

## Alles auf einen Blick

Eigentlich fing alles mit einer ganz anderen Idee an. Die Tasten sollten leuchten, wenn im System etwas passiert: wenn ein Backup scheitert, ein Dienst ausfällt oder in zehn Minuten ein Termin beginnt.

Dafür ist der Tartarus aber zu klein, und neben ihm gibt es ja noch das [Stream Deck](/blog/streamdeck-fork/) mit 32 Tasten und Text darauf. Im Alltag öffnet ein Druck auf die 12 dort jetzt eine Ansicht namens „Lage“. Oben stehen alle Agenten: Rot wartet, Grün ist fertig, Dunkelblau arbeitet noch. Ein Druck auf einen davon holt ihn nach vorn.

Darunter sehe ich, wie viel Kontingent mir Claude, ChatGPT und Antigravity noch lassen und wie viele Aufgaben heute fällig sind. Abends kommt die Zeit bis zum Feierabend dazu. In der dritten Reihe steht, was den Rechner gerade bremst, zum Beispiel wie voll der Grafikspeicher ist.

Die letzte Reihe bleibt fast leer, solange alles läuft. Dann steht dort nur „alles gut“. Eine gelbe Taste erscheint, wenn ein Backup gescheitert oder ein Dienst ausgefallen ist, und ein Druck darauf nennt den Grund. Rot und Grün gehören auch hier nur den Agenten.

![Stream Deck mit der Ansicht „Lage“: oben fünf Agenten in Rot, Grün und Dunkelblau, darunter in Grau das freie Kontingent, vier fällige Aufgaben und 1:10 Stunden bis zum Feierabend, dann Grafik, Speicher, Prozessor und Netz, unten in Gelb ein gescheitertes Backup und ein Server, der nicht antwortet](lage.webp "Die Ansicht „Lage“, hier nachgezeichnet. Alle Namen und Werte sind erfunden.")

Einiges haben wir wieder gestrichen, die Temperatur der Grafikkarte zum Beispiel, weil aus der Zahl nichts folgt, was ich tun müsste.

Das Stream Deck brauchte dafür zwei neue Befehle, die in [meinem Fork](https://github.com/hnsstrk/streamdeck-linux-gui-fork) des Deck-Programms stecken.

## Womit das gebaut ist

Geschrieben hat den Dienst Claude Code. Ich sage, was welche Taste tun soll, und probiere danach am Gerät aus, ob es stimmt. Der Dienst ist in Python geschrieben und besteht aus ein paar Teilen, die es unter Linux alle schon gab:

- [OpenRazer](https://openrazer.github.io/) steuert das Licht der Tasten und die drei Profillämpchen.
- [python-evdev](https://python-evdev.readthedocs.io/) liest die Tasten aus und tippt über eine virtuelle Tastatur, was daraus werden soll.
- Ein KWin-Skript meldet, welches Fenster vorn ist.
- [GTK 4](https://www.gtk.org/) mit [Layer Shell](https://github.com/wmww/gtk4-layer-shell) zeichnet den Spickzettel über alle Fenster, ohne dem aktiven Programm den Cursor wegzunehmen.
- Die 3D-Modelle der beiden Tastenfelder stammen aus [Blender](https://www.blender.org/). Auch die hat Claude Code gebaut, per Python-Skript. Das Licht jeder Taste ist einzeln berechnet, die Anzeige mischt daraus die passenden Farben.
- Qt liefert das kleine Symbol in der Kontrollleiste.
- systemd startet das Ganze bei der Anmeldung.

Fragen und Fertigmeldungen kommen über Hooks. Das sind kleine Befehle, die Claude, ChatGPT und Antigravity bei bestimmten Ereignissen von selbst aufrufen. Für Hermes gibt es ein eigenes Plugin, und herdr sagt auf Nachfrage, was seine Agenten gerade machen.

Zum Diktieren nehme ich in den KI-Programmen, was sie selbst mitbringen. Überall sonst springt Mundwerk ein.

## Mit einer KI nachbauen

Es muss kein Tartarus sein. Fast jedes alte Tastenfeld mit einzeln beleuchteten Tasten taugt dafür, zur Not auch eines ohne Licht. Mein Dienst ist auf meine Programme zugeschnitten und liegt deshalb nicht öffentlich.

### Was man braucht

- ein Tastenfeld, für die Farben eines, das [OpenRazer](https://openrazer.github.io/) kennt
- Linux, für die Erkennung des Fensters bei mir KDE Plasma
- eine KI, die Dateien schreiben und Befehle ausführen kann
- Geduld am Gerät, denn die KI sieht und fühlt die Tasten nicht

Wer nur Tasten umlegen will, braucht das alles nicht. Dafür gibt es fertige Programme wie Input Remapper. Das weiß allerdings nicht, welches Fenster gerade vorn ist.

### Der Auftrag

Er ist aus dem fertigen Dienst abgeleitet und so nicht am Stück erprobt.

```prompt
Bau mir unter Linux mit KDE Plasma einen kleinen Dienst, der mein Tastenfeld je nach aktivem Programm anders belegt und beleuchtet. Python mit evdev und OpenRazer, Start über systemd in meiner Sitzung.

Belegung
- Alles steht in einer Textdatei: je Taste Name, Wirkung und Farbe, dazu je Programm die Kürzel.
- Gleiche Taste, gleiche Wirkung in jedem Programm.
- Kommt ein Spiel nach vorn, gibt der Dienst das Gerät frei.

Fenster erkennen
- Ein KWin-Skript meldet jeden Wechsel. Kein ständiges Nachfragen.
- Lies die Fensterklasse jedes Programms am laufenden Fenster aus und rate sie nicht.
- Beim Neuladen zuerst das alte Skript entfernen, damit nicht zwei laufen.
- Kommt eine Meldung mit falschem Datentyp an, schreib das ins Protokoll, statt sie zu verschlucken.

Sicherheit beim Tippen
- Die Taste zum Absenden liegt so, dass man sie nicht im Vorbeigehen trifft.
- Bei Rückfragen der KI werden die Antworttasten erst nach einer halben Sekunde scharf. Nach der Ziffer wird nie zusätzlich Enter gesendet.
- Beendet sich der Dienst, ist das Gerät wieder ein normales Tastenfeld.

Farben
- Nur satte Farben. Nachbartasten mit verschiedenen Aufgaben müssen sich deutlich unterscheiden, jede Taste mit Wirkung leuchtet. Prüf das mit einem Test für jedes Programm.

Vorgehen
- Frag mich zuerst nach den fünf Handgriffen, die ich am häufigsten brauche. Belege nur diese.
- Nach jedem Schritt probiere ich am Gerät. Frag mich, was ich sehe und fühle.
- Bau eine Anzeige, die die Belegung aus derselben Textdatei liest.
```

### Die Reihenfolge

1. Eine Taste auslesen und etwas Harmloses auslösen lassen.
2. Fensterwechsel melden lassen und zuschauen, ob jeder ankommt.
3. Fünf Tasten für ein einziges Programm belegen und eine Woche benutzen.
4. Farben und Spickzettel dazunehmen.
5. Danach erst weitere Programme.

Bei mir kam vieles auf einmal dazu, und einige Tasten habe ich noch gar nicht ausprobiert.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Der Daumen rutschte auf „Absenden“ | die Taste lag neben dem Chatwechsel | Lage zuerst am Gerät prüfen |
| Farben waren nicht zu unterscheiden, Weiß wurde rosa | das Licht läuft unter dem Kunststoff ineinander | satte Farben und ein Test |
| Das Profil wechselte nicht | die Fensterklasse war geraten, Obsidian heißt dort `md.obsidian.Obsidian` | am Fenster auslesen |
| Jeder Wechsel kam doppelt an | zwei Fassungen des KWin-Skripts liefen | die alte erst entfernen |
| Meldungen verschwanden spurlos | falscher Zahlentyp auf dem D-Bus | ins Protokoll schreiben |
| Der Spickzettel verdeckte den Bildschirm | er erschien bei einer Taste, die man oft hält | nur auf ausdrücklichen Wunsch |

### Die Prüfliste

- Zehnmal schnell zwischen zwei Programmen wechseln: Die Farben stimmen am Ende.
- Ein Spiel starten, das Tastenfeld verhält sich wie früher.
- Den Dienst beenden, keine Taste hängt.
- Eine Rückfrage der KI bekommt genau eine Antwort.
- Im Dunkeln findet man die wichtigste Taste blind.

### Was es nicht kann

Antworten über die Kommandozeile liest der Dienst vom Bildschirm ab. Ändert ein Programm seine Darstellung, muss man nachbessern. Unter Windows und macOS funktioniert dieser Weg nicht.

## Gezählt wird auch hier

Für so viele Tasten reicht ein Spickzettel nicht mehr. Deshalb gibt es ein Handbuch in einem eigenen Fenster. Es liest die Belegung direkt aus der Textdatei und erklärt jede Taste, wenn ich sie anklicke. Wenn mir dabei etwas einfällt, schreibe ich es als Wunsch daneben, und Claude Code liest die Liste, bevor es das nächste Mal etwas ändert.

Das Handbuch zeigt auch, wie oft ich welche Taste drücke. Gezählt wird nur die Anzahl je Tag und Programm, ohne Uhrzeit und ohne Inhalt. Beim Stream Deck hat mir so eine Statistik schon einmal gezeigt, dass jeder dritte Druck fürs Blättern draufging.

Hier ist es dafür noch zu früh, denn vieles davon ist erst einen Tag alt, und einige Tasten habe ich noch gar nicht ausprobiert. In zwei Wochen schaue ich nach, welche ich wirklich benutze.

Und der Termin in zehn Minuten? Den zeigt bisher keines der Geräte, dafür fehlt noch der Zugang zum Kalender …
