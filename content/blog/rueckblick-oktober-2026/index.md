---
title: "Der Oktober im Rückblick"
kurz: "Feinarbeit an der Zeitung"
date: 2026-10-31T23:59:00+01:00
draft: false
description: "Was im Oktober 2026 fertig wurde: ein eigener Lauf fürs Parlament, schnellere Seiten für die KI-Zeitung und Titelbilder mit FLUX 3 auf der eigenen Grafikkarte."
tags: ["rückblick", "taskwarrior", "projekte", "ki-zeitung", "flux"]
featured_image: ""
categories: ["Dies und das"]
series: ["Monatsrückblick"]
---

Der Oktober war eigentlich nur gut zwei Wochen lang. Bis zum 17. sind 304 Aufgaben fertig geworden, danach bis Monatsende noch fünf.

<!--more-->

{{< burndown >}}309 Aufgaben erledigt, 9 gestrichen, 401 neue. Ab dem 18. Oktober blieb die Liste fast unverändert liegen.{{< /burndown >}}

Private Aufgaben zähle ich nicht mit. Kleine Wartungsarbeiten fehlen in den Listen.

## Die Zeitung

263 der 309 Aufgaben gehören wieder zur Zeitung. Allein am 6. Oktober waren es 81. Den Stand von diesem Tag beschreibt [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/).

- **Eigener Lauf fürs Parlament.** Er liest die Anfragen und Antworten aus dem Bundestag, die für die anderen Läufe zu lang sind. Seit dem 5. Oktober ist er dabei.
- **Vorsortierung ersetzt.** Die Wortlisten sind weg. Ein kleines Modell beantwortet jetzt zu jeder Meldung ein paar feste Fragen. Vorher liefen beide Verfahren einige Tage nebeneinander.
- **Webseite schneller gebaut.** 19 statt 46 Sekunden, weil die Kärtchen mit Erklärungen nur noch einmal erzeugt werden.
- **Register aufgeräumt.** Mehrdeutige Namen haben Bedingungen bekommen. „Golf“ ist nicht immer eine Region.
- **Lauf für Rüstung geteilt.** Die Themen passten nicht mehr in einen Durchgang.
- **Hilfszahlen für die Ukraine angebunden.** Sie kommen vom Kiel Institut und werden jede Woche abgeholt.
- **Ersatz bei Ausfällen geregelt.** Antwortet ein Modell nicht, übernimmt ein anderes, und eine Wache meldet es.

## Agenten

- **Hermes auf allen Rechnern aktualisiert.** Dazu gehört, nach jedem Update zu prüfen, ob die eigenen Skills noch stimmen.
- **Der faule Senior ist umgezogen.** Dietrich programmiert jetzt auch auf dem Linux-Rechner. Er gehört zum [Hauspersonal](/blog/hermes-profiles-team/).
- **Profile miteinander verbunden.** Die Agenten auf meinen Rechnern erreichen auch die auf dem Server.
- **Beschädigte Skills repariert.** Beim Export waren in rund 40 Dateien harmlose Bezeichner durch Sternchen ersetzt worden.

## Bilder

- **FLUX 3 Klein läuft lokal.** Entwürfe entstehen auf der eigenen Grafikkarte und kosten nur Strom. Für die fertigen Titelbilder nehme ich das große Modell: [15 Titelbilder in einem Zeichenstil](/blog/cover-house-style-flux3/).
- **Bildvorlagen für Hexxen erneuert.** Die alten Anweisungen verwiesen auf ein Werkzeug, das es nicht mehr gab.

## Rechner und Netz

- **Weg nach Hause ausgesucht.** Zur Wahl standen Headscale und NetBird. Was daraus wurde, steht in [Von unterwegs auf den Heimserver, ohne offenen Port](/blog/home-network-netbird-https/).
- **Sicherungen in einer Übersicht.** Eine Notiz sagt für jeden Rechner, was wohin gesichert wird und was noch fehlt.
- **Beide Rechner abgeglichen.** Statusleiste, Farben und kleine Erweiterungen von Claude Code sind auf Mac und Linux gleich.
- **Herdr ausprobiert.** Damit sprechen Sitzungen von Claude Code auf zwei Rechnern miteinander. Im Dezember ist die Terminalfassung wieder verschwunden.

Mit 270 offenen Aufgaben ging es in den November.
