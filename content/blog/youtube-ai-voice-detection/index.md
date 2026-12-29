---
title: "KI-Stimmen auf YouTube erkennen"
date: 2026-06-14T10:35:22+02:00
draft: false
description: "Spricht da ein Mensch oder eine Maschine? Füllwörter und die Stille in den Sprechpausen verraten viel. Mit Messwerten zweier Kanäle und den Grenzen der Methode."
tags: ["claude-code", "youtube", "forensik", "tts", "audio", "skill", "agent"]
toc: true
categories: ["Nachrichten"]
series: ["YouTube-Analyse"]
---

1.824 Wörter, und kein einziges „um“ oder „you know“. In den Sprechpausen ist es stiller, als ein Mikrofon es in einem echten Zimmer aufnimmt. So klingt ein kleiner Kanal, der Neuigkeiten über OpenAI vorliest, und vermutlich liest dort niemand.

Ich wollte das wissen, weil Claude Code für mich [YouTube-Videos auswertet](/blog/youtube-skill-evolution/) und zu jedem Kanal festhält, wie verlässlich er ist. Bei Kanälen mit Computerstimme sieht man fast immer auch kein Gesicht, keinen eigenen Test und keine Vorführung, denn meist fassen sie nur Blogbeiträge und Werbetexte anderer zusammen. Falsch muss das nicht sein, nur zählt dann das Original mehr als das Video.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Die Prüfung gibt es noch, aber sie ist kürzer geworden. Sie läuft einmal je Kanal, wenn ein neues Quellenprofil entsteht, und dauert rund eine Minute. Den eigenen Agenten dafür brauche ich im normalen Ablauf nicht mehr.
{{< /callout >}}

{{< tldr >}}
Zwei Merkmale tragen das Urteil: wie oft jemand „ähm“ sagt und wie still es in den Pausen ist. Ein Beweis ist das nicht, für eine begründete Einschätzung reicht es.
{{< /tldr >}}

## Erst suchen, dann messen

Die einfachen Fälle klärt eine Websuche. Wer seit Jahren vor der Kamera steht, braucht keine Tonanalyse. Manchmal haben auch schon andere darüber geschrieben, dass ein Kanal künstliche Stimmen benutzt.

Wenn es danach noch offen ist, lädt ein Python-Skript 60 Sekunden Ton aus der Mitte des Videos und misst vier Merkmale:

| Merkmal | Mensch | Computerstimme | Aussagekraft |
|---|---|---|---|
| Füllwörter je 1.000 Wörter | ab 3 | unter 1,5 | stark |
| Geräusch in den Sprechpausen | über −55 dB | unter −62 dB | stark |
| Länge der Pausen | unregelmäßig | gleichmäßig | schwach |
| Höchste Frequenz | um 20 kHz | niedriger | schwach |

Wer frei spricht, sagt „ähm“ und „sozusagen“, verbessert sich und bricht Sätze ab. Ein vorgelesenes Skript hat davon fast nichts. Das zweite starke Merkmal ist die Stille: In einer echten Aufnahme hört man auch in den Pausen den Raum, das Mikrofon und den Atem. Eine Computerstimme hat keinen Raum. Je weiter der Wert unter null liegt, desto leiser ist es.

Die beiden schwachen Merkmale werden gemessen, zählen aber nicht mit. YouTube rechnet jede Tonspur neu um und verfälscht dabei die hohen Frequenzen, und bei den Pausen liegen Mensch und Maschine zu dicht beieinander.

Aus den starken Merkmalen macht das Skript Punkte:

```python
# Score nur aus den zwei robusten Markern; Schwellwerte an wenigen Fällen
# kalibriert – plausibel, aber nicht statistisch gesichert.
if disfluency_per_1k < 1.5:      score += 2   # sehr niedrig, Skript/TTS-typisch
elif disfluency_per_1k < 3.0:    score += 1   # niedrig
if noise_floor_db < -75:         score += 2   # praktisch digitale Stille
elif noise_floor_db < -62:       score += 1   # studio-clean

# score >= 3  -> ki-verdacht-stark
# score == 2  -> ki-verdacht
# score == 1  -> grenzfall
# score == 0  -> eher-menschlich
```

## Zwei Kanäle im Vergleich

Ob das etwas taugt, zeigt erst die Gegenprobe. Dieselbe Messung lief deshalb über den Kanal eines bekannten IT-YouTubers, der seit Jahren vor der Kamera spricht:

| Merkmal | Nachrichtenkanal | IT-YouTuber |
|---|---|---|
| Füllwörter je 1.000 Wörter | 1,1 | 8,66 |
| Geräusch in den Pausen | −69,7 dB | −44,4 dB |
| Höchste Frequenz | 15,6 kHz | 20,0 kHz |
| Urteil des Skripts | starker KI-Verdacht | eher menschlich |

Der Mensch benutzt achtmal so viele Füllwörter. Noch deutlicher war ein dritter Kanal mit −86,3 dB in den Pausen. So still ist es in einem echten Zimmer kaum, deshalb zählt ein solcher Wert doppelt.

Der Nachrichtenkanal kommt auf drei Punkte, zwei für die Füllwörter und einen für die Stille. Damit liegt er gerade in der obersten Stufe.

## Wann die Messung danebenliegt

Die automatischen Untertitel von YouTube lassen Füllwörter oft weg. Stammt das Transkript daher, wirkt auch ein Mensch wie vom Blatt gelesen, und das Skript schreibt diese Einschränkung ins Ergebnis.

Die Stille lässt sich ebenfalls herstellen. Wer seine Aufnahme mit einem Noise-Gate bearbeitet, einem Filter, der leise Stellen stummschaltet, hat hinterher ähnlich ruhige Pausen wie ein Computer. Deshalb zählen beide Merkmale nur zusammen.

Und manchmal trifft der Ausschnitt Musik oder Werbung. Wenn das Skript in 60 Sekunden keine einzige Pause findet, braucht es eine andere Stelle.

Auf die Kanalbeschreibung verlasse ich mich nicht. Dort steht oft ein Name mit Beruf und Geschäftsadresse, aber den kann sich jeder ausdenken. Er zählt erst, wenn die Person irgendwo zu sehen ist oder ihre Stimme anderswo belegt ist.

Die Grenzwerte beruhen auf einer Handvoll Kanäle. Die getesteten trennen sie sauber, für mehr kann ich nicht garantieren.

{{< callout type="warning" title="YouTube drosselt" >}}
Wer viele Kanäle hintereinander prüft, bekommt beim Laden der Untertitel mit `yt-dlp` bald `HTTP 429: Too Many Requests`. Dagegen hilft, die Originalsprache zuerst anzufragen, mit `--sleep-requests` Pausen einzulegen und mit `--ignore-errors` weiterzumachen, wenn eine Sprache fehlt.
{{< /callout >}}

## Was im Profil steht

Das Ergebnis landet im Kopf des Quellenprofils, die Begründung darunter im Text:

```yaml
voice_type: ki-bestaetigt   # human | ki-verdacht | ki-bestaetigt | ungeprueft
voice_checked: 2026-06-14
```

So lassen sich später alle Kanäle mit Computerstimme auf einmal anzeigen. Ist das Feld gesetzt, wird der Kanal nicht noch einmal geprüft.

Welche Firma die Stimme liefert, verrät die Messung nicht. Für mein Profil genügt, ob da jemand spricht …
