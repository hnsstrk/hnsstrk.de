---
title: "Was meine KI-Zeitung im Monat verbraucht"
date: 2026-12-29
draft: false
description: "Meine Zeitung liest im Monat über 400 Millionen Token und braucht dafür trotzdem nur wenige Prozent meines ChatGPT-Abos. Die Zahlen seit Juni, und warum das Bauen viel mehr verschlingt als das Schreiben."
tags: ["ki-zeitung", "hermes", "chatgpt", "token", "kosten"]
featured_image: ""
categories: ["Nachrichten"]
series: ["Zeitung"]
---

Mitte September hatte ich nach der halben Woche schon 65 Prozent meines ChatGPT-Kontingents verbraucht. Heute schreibt die KI [meine Zeitung](/series/zeitung/) mit doppelt so vielen Token im Monat, und am Ende der Woche sind trotzdem kaum mehr als fünf Prozent weg.

<!--more-->

Ein Token ist ein Wortstück, und danach wird gemessen, was ein Sprachmodell liest und schreibt. Alle Schreibläufe der Zeitung gehen über mein ChatGPT-Abo, gesteuert von dem Agentenprogramm Hermes. Hermes schreibt zu jeder Sitzung den Verbrauch in eine Datenbank, und die reicht bis Mitte Juni zurück. Claude Code hat sie für mich ausgezählt.

![Titelseite der Lage am Morgen vom 29. Dezember 2026 mit Schlagzeile, dreispaltigem Leittext und dem Hinweis „KI-generiert, ohne menschliche Prüfung“](titelseite.webp "Die Ausgabe vom 29. Dezember 2026")

## Sieben Monate in Zahlen

{{< bars "verbrauch.json" >}}Verbrauch über mein ChatGPT-Abo. Der Juni beginnt am 14., der Dezember reicht bis zum 29.{{< /bars >}}

Den größten Sprung machte die Zeitung im Herbst. Seit September schreibt nicht mehr ein einzelner Lauf die Ausgabe, sondern [mehrere Zuarbeiter](/blog/self-writing-newspaper-part-3/), und jeder von ihnen liest sein Material selbst. Im Oktober kam noch ein [Vergleich mehrerer Modelle](/blog/self-writing-newspaper-part-4/) dazu.

Von hundert Token sind über neunzig Wiederholung. Bei jedem Schritt bekommt das Modell nämlich alles noch einmal vorgelegt, was es bis dahin gelesen hat. OpenAI merkt sich den unveränderten Teil und berechnet dafür nur einen Bruchteil. Diesen Zwischenspeicher nennt man Cache.

## Fünf Gespräche und ein leeres Kontingent

Am 6. Juli war das Kontingent aufgebraucht. An diesem Tag habe ich über Telegram fünf Gespräche mit Hermes angefangen, und die kamen zusammen auf 31 Millionen Token. Die Zeitung brauchte im ganzen Juli 73 Millionen, obwohl sie jeden Tag erscheint.

Im September war es ähnlich. Damals liefen auf dem Server auch meine [anderen Agenten](/blog/hermes-profiles-team/), und zusammen verbrauchten sie mehr als die Zeitung.

Seit Ende Juli fragt ein kleines Skript jeden Morgen ab, wie viel vom Wochenkontingent weg ist:

| Gemessen am | Tarif | Woche vorbei | Verbraucht |
|---|---|---:|---:|
| 19. August | klein | 87 % | 66 % |
| 16. September | klein | 52 % | 65 % |
| 6. Oktober | groß | 49 % | 8 % |
| 24. November | groß | 87 % | 4 % |
| 10. Dezember | groß | 88 % | 5 % |

Am 16. September bin ich abends in den größeren Tarif gewechselt. Am Tarif allein liegt es aber nicht, denn seit Ende Oktober schreibt mit GPT-6.1 Terra auch ein billigeres Modell.

## Was das in Dollar wäre

Bezahlen muss ich die Token nicht einzeln. Zum [Listenpreis von OpenAI](https://developers.openai.com/api/docs/pricing) hätte das Schreiben im Oktober 167 Dollar gekostet, im November 50 und im Dezember 55. An einem gewöhnlichen Dezembertag sind das 176 Modellaufrufe, knapp 50 Minuten Arbeit und 1,90 Dollar.

Mein Tarif kostet rund 100 Euro im Monat. Für die Zeitung allein wäre es inzwischen also billiger, nach Verbrauch zu bezahlen.

Nicht enthalten ist die Kontrolle. Die Belege prüft ein Modell von Google, und das kostete in einer Messwoche Ende November 2,20 Dollar am Tag, mehr als das Schreiben selbst.

## Das Bauen verbraucht viel mehr

Entwickelt habe ich die Zeitung mit Claude Code, und das läuft über ein anderes Abo. Im Dezember hat Claude Code auf meinen beiden Rechnern 15,6 Milliarden Token verarbeitet, für alle Projekte zusammen. Das ist mehr als das Dreißigfache von dem, was über ChatGPT lief.

Für die Zeitung allein steht seit Mitte September Arbeit für 5.369 Dollar zum Listenpreis in den Protokollen. Das Schreiben der Ausgaben kostete seit Anfang September 358 Dollar, also ein Fünfzehntel davon.

Einen Verlauf über mehrere Monate kann ich für Claude Code nicht zeigen. Es [löscht seine Protokolle nach 30 Tagen](https://code.claude.com/docs/en/claude-directory), und auf einem der Rechner war alles vor Dezember schon weg. Wer länger zurückblicken will, setzt in `~/.claude/settings.json` den Wert `cleanupPeriodDays` höher.

## Den eigenen Verbrauch abfragen

Wer Hermes benutzt, bekommt seine Zahlen mit einer einzigen Abfrage. Sie liest nur und ändert nichts:

```bash
sqlite3 -readonly -header -column ~/.hermes/state.db "
  select strftime('%Y-%m', started_at, 'unixepoch') as monat,
         billing_provider as anbieter,
         round(sum(input_tokens + cache_read_tokens + output_tokens) / 1e6, 1) as mio_token
  from sessions group by 1, 2"
```

Das Abo von ChatGPT steht darin als `openai-codex`. Jedes weitere Profil hat eine eigene Datenbank unter `~/.hermes/profiles/`, die man genauso abfragt.

Zwei Dinge fehlen in meinen Zahlen: was ich direkt in der ChatGPT-App mache und die Codex CLI, das Programmierwerkzeug von OpenAI. Die kam im Dezember auf knapp 18 Millionen Token.

Offen ist, ob mir inzwischen auch der kleine Tarif wieder reichen würde. Bei fünf Prozent in der Woche liegt die Frage nahe, ausprobiert habe ich es noch nicht.
