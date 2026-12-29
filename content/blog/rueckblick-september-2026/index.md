---
title: "Der September im Rückblick"
kurz: "Die Zeitung zieht um"
date: 2026-09-30T23:59:00+02:00
draft: false
description: "Was im September 2026 fertig wurde: ein zweiter Server, der Umzug der KI-Zeitung, ein Team aus Agenten und viel Kleinkram. 410 Aufgaben in 30 Tagen."
tags: ["rückblick", "taskwarrior", "projekte", "ki-zeitung", "hermes"]
featured_image: ""
categories: ["Dies und das"]
series: ["Monatsrückblick"]
---

410 erledigte Aufgaben in einem Monat klingen nach sehr viel Arbeit. Drei Viertel davon gehören zur KI-Zeitung, und viele haben die Agenten selbst angelegt und auch selbst abgehakt.

<!--more-->

{{< burndown >}}410 Aufgaben erledigt, 19 gestrichen, 536 neue. Am 21. September war mit 247 der Höchststand des Monats erreicht.{{< /burndown >}}

Private Aufgaben zähle ich nicht mit. Kleine Wartungsarbeiten fehlen in den Listen.

## Die Zeitung

318 Aufgaben, das lässt sich nur zusammenfassen. Die ausführliche Fassung steht in [Die KI-Zeitung zieht ins Rechenzentrum](/blog/self-writing-newspaper-part-3/).

- **Umzug auf einen eigenen Server.** Seit dem 5. September entsteht die Ausgabe im Rechenzentrum, seit dem 12. unter einem eigenen Benutzerkonto.
- **Arbeit auf mehrere Läufe verteilt.** Statt eines langen Laufs schreiben mehrere kurze zu, einer setzt alles zusammen.
- **Regelwerk zerlegt.** Jeder Lauf liest nur noch den Teil, den er braucht.
- **Vorsortierung geeicht.** Eine Stichprobe von Hand zeigt, ob die Auswahl der Meldungen stimmt.
- **Neue Quellen aufgenommen.** Darunter das Bundesgesetzblatt, britische Ausschreibungen und das chinesische Handelsministerium.
- **YouTube als Quelle gestrichen.** YouTube sperrt Rechenzentren aus, also sind drei Kanäle weggefallen.
- **Register gepflegt.** Doppelte Einträge zusammengelegt und Schreibweisen geordnet.
- **Wachen ergänzt.** Sie melden, wenn eine Anmeldung abläuft oder das Kontingent eines Modells knapp wird.

## Server und Agenten

- **Zweiten Server eingerichtet.** Am 5. September von der Bestandsaufnahme bis zum laufenden Betrieb.
- **Agenten arbeiten zusammen.** Ein Profil recherchiert, das nächste legt die Ergebnisse in einem Wiki ab. Wer da mit wem redet, steht in [Sechs KI-Agenten als Hauspersonal](/blog/hermes-profiles-team/).
- **Wiki pflegt sich mit.** Ein Skript prüft es jeden Sonntag.
- **Externes Gedächtnis abgeschaltet.** Es half nie nachweislich. Die Begründung steht in [KI-Agenten ohne externes Gedächtnis](/blog/agent-memory-removed/).

## Notizen und Rollenspiel

- **Umlaute verteidigt.** Der Hook gegen „ae“ und „ue“ wurde viermal nachgebessert, weil er auch Dateipfade für falsch geschriebene Wörter hielt. Am Ende bestand er 158 Prüffälle: [Claude Code lernt Umlaute](/blog/umlaut-hook-german/).
- **Hexxen-Vault geprüft.** Meine Notizen zum Rollenspiel Hexxen 1733 enthalten viel echte Geschichte. 24 Recherche-Notizen habe ich mit ihren Quellen vergleichen lassen. Elf Widersprüche kamen heraus, darunter ein strittiges Geburtsjahr.
- **Vault vom Werkzeug gelöst.** Die Regeln darin gelten jetzt für jeden Agenten und nicht mehr nur für Claude Code.

## Geräte und Programme

- **A5 richtig gescannt.** Damit ist der [Scanner auf dem Stream Deck](/blog/scan-button-streamdeck/) endgültig fertig.
- **Fehler in streamdeck-ui gemeldet.** Dateien, die eine Taste anlegt, bekommen dort andere Rechte als üblich. Der Bericht liegt [beim Projekt](https://github.com/streamdeck-linux-gui/streamdeck-linux-gui/issues/252).
- **Beschleuniger in LM Studio nachgemessen.** DFlash soll Antworten schneller machen. Bei mir sanken sie von 14,3 auf rund 8 Token je Sekunde. Er bleibt aus.
- **KI in Paperless eingerichtet.** Meine Dokumentenablage schlägt jetzt selbst Titel und Schlagwörter vor.
- **Schnappschüsse geprüft.** Das Dateisystem behält je zehn stündliche, tägliche, monatliche und jährliche Stände.

Übrig blieben 187 offene Aufgaben, mehr als doppelt so viele wie am Anfang. Viele davon sind Beobachtungen: Eine Änderung ist gemacht, und nach ein paar Tagen soll jemand nachsehen, ob sie wirkt.
