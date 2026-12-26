---
title: "Der Fernseher hört auf den Rechner"
kurz: "Fernseher per Skript"
date: 2026-11-12
draft: false
description: "Zwei kleine Python-Skripte steuern einen LG-Fernseher und den Google TV Streamer im Heimnetz, ohne Cloud und ohne Smart-Home-Zentrale."
tags: ["lg-webos", "google-tv", "google-cast", "python", "heimnetz", "claude-code"]
featured_image: ""
toc: true
categories: ["Tasten und Technik"]
---

Ein Fernseher von LG lässt sich aus dem eigenen Netz fernsteuern, und der Google TV Streamer daneben auch. Eine Smart-Home-Zentrale braucht es dafür nicht, zwei kleine Python-Skripte genügen.

<!--more-->

Eigentlich wollte ich am 12. November nur wissen, was da geht. Am Ende des Abends erschien auf dem Bildschirm eine Nachricht, die ich vom Rechner geschickt hatte. Den Eingang umschalten und den Streamer aufwecken kann der Rechner jetzt auch.

## Zwei Geräte, zwei Sprachen

| | LG-Fernseher mit webOS | Google TV Streamer |
|---|---|---|
| Weg | WebSocket, Port 3000 | Google Cast, Port 8009 |
| Anmeldung | einmal am Bildschirm bestätigen | keine |
| Was ging | Nachricht zeigen, Eingang lesen und umschalten, Lautstärke lesen | Status lesen, aufwecken |

**Der Fernseher** fragt beim ersten Mal auf dem Bildschirm, ob das Programm darf. Danach gibt er einen Schlüssel heraus, mit dem es ohne Nachfrage geht. Die Befehle sehen aus wie Webadressen:

```text
ssap://system.notifications/createToast                          Nachricht zeigen
ssap://tv/getExternalInputList                                   Eingänge auflisten
ssap://tv/switchInput                                            Eingang umschalten
ssap://com.webos.applicationManager/getForegroundAppInfo         laufende App
ssap://audio/getVolume                                           Lautstärke
```

**Der Streamer** hat keinen Befehl zum Aufwecken. Er wacht aber auf, sobald man ihm etwas zum Abspielen schickt. Das Skript startet also einen leeren Empfänger und beendet ihn sofort wieder, danach steht der Startbildschirm da.

## Woran es hakte

**Der Fernseher verweigerte die Hälfte.** Die Kopplung klappte, bei manchen Befehlen kam trotzdem `401 insufficient permissions`. Der Fernseher gibt volle Rechte nur heraus, wenn die Anfrage eine bestimmte signierte Liste enthält. Die steht im Quelltext von [aiowebostv](https://github.com/home-assistant-libs/aiowebostv), der Bibliothek hinter Home Assistant.

**Die Musik war gar nicht aus.** Ich ließ den Streamer abfragen und bekam „Spotify“ zurück. Claude beendete das und meldete, die Musik sei jetzt aus. Es lief aber keine, denn der Streamer war im Standby und Spotify nur der eingebaute Empfänger, der auf Arbeit wartete.

**Ein ausgeschalteter Fernseher ist weg.** Er antwortet nicht und taucht im Netz nicht auf. Wer das nicht weiß, sucht den Fehler im Skript.

**Der Bildschirmschoner weckt niemanden.** Naheliegend war, statt eines leeren Empfängers den Bildschirmschoner zu starten. Zwei Versuche, beide Male schlief das Gerät weiter.

## Mit einer KI nachbauen

Andere Fernseher sprechen andere Sprachen. Der Auftrag fängt deshalb damit an, das Gerät kennenzulernen.

### Was man braucht

- Fernseher oder Streamer im selben Netz wie der Rechner
- eine feste Adresse für das Gerät, die vergibt man im Router
- Python
- jemanden, der vor dem Bildschirm sitzt und sagt, was wirklich passiert

### Der Auftrag

Er ist aus den fertigen Skripten abgeleitet und so nicht am Stück erprobt.

```prompt
Schreib mir ein kleines Skript, mit dem ich [Gerät und Modell] aus dem Heimnetz steuern kann. Ich möchte [zum Beispiel: Nachricht anzeigen, Eingang umschalten, aufwecken].

Vorher
- Finde heraus, welche Schnittstelle das Gerät im Heimnetz anbietet. Such zuerst in der Dokumentation und im Quelltext bekannter Bibliotheken.
- Installiere nichts, ohne mich zu fragen. Sag mir, was ein fertiges Werkzeug kann und was dagegen spricht.
- Prüfe nur Geräte, die ich dir nenne.

Bauen
- So wenig Abhängigkeiten wie möglich, keine Cloud, kein Dienst im Hintergrund.
- Die Adresse des Geräts steht in einer Einstellung und nicht im Quelltext.
- Der Schlüssel aus der Kopplung kommt in den Schlüsselbund oder Passwortmanager. Er steht nie im Skript und nie in einer Ausgabe.
- Gib keine Seriennummern und Gerätekennungen aus, auch nicht beim Testen.
- Antwortet das Gerät nicht, sag „ausgeschaltet oder nicht im Netz“. Meldet es fehlende Rechte, sag auch das.

Ausprobieren
- Fang mit Abfragen an. Danach kommt eine Nachricht auf dem Bildschirm und erst zum Schluss etwas, das umschaltet.
- Frag mich vor jedem Befehl, der etwas verändert, und danach, was ich sehe. Eine Antwort des Geräts allein beweist nichts.
- Eine App, die als aktiv gemeldet wird, kann im Standby nur warten. Lies immer auch den Standby-Zustand mit.
- Schreib dazu, welche Befehle ausprobiert sind und welche nur in der Dokumentation stehen.
```

### Die Reihenfolge

1. Feste Adresse im Router vergeben.
2. Gerät einschalten und abfragen.
3. Koppeln und den Schlüssel ablegen.
4. Eine Nachricht anzeigen.
5. Umschalten und aufwecken.
6. Beides einmal aus dem Standby testen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Fehlende Rechte trotz Kopplung | die signierte Liste fehlte | zuerst in bekannte Bibliotheken schauen |
| „Musik ist aus“, dabei lief keine | die Meldung des Geräts wurde falsch gelesen | Standby mitlesen, Menschen fragen |
| Das Gerät war nicht zu finden | es war ausgeschaltet | klare Meldung statt Fehlertext |
| Das Aufwecken blieb wirkungslos | der Bildschirmschoner zählt nicht als Wiedergabe | hinterher fragen, was zu sehen ist |

### Die Prüfliste

- Die Nachricht steht wirklich auf dem Bildschirm.
- Nach einem Neustart des Fernsehers geht es ohne neue Kopplung.
- Der Schlüssel steht nicht im Skript.
- Bei ausgeschaltetem Gerät kommt eine verständliche Meldung.

### Was es nicht kann

Lautstärke setzen und Ausschalten stehen in der Liste der Befehle, ausprobiert habe ich beides nicht. Beim Streamer sind die einzelnen Schritte zum Aufwecken getestet, das fertige Skript als Ganzes noch nicht.

Einen ausgeschalteten Fernseher schaltet das Skript auch nicht ein. Dafür gibt es weiterhin diesen Knopf.
