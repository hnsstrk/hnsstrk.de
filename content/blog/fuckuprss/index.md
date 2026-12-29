---
title: "fuckupRSS"
kurz: "RSS-Reader mit lokaler KI"
description: "RSS-Reader, der Artikel mit lokaler KI zusammenfasst und daraus eine Tagesübersicht macht, nicht mehr weiterentwickelt"
date: 2026-03-01T12:00:00+01:00
draft: false
tags: ["svelte", "tauri", "ollama", "ki", "rss", "rust"]
technologies: ["Svelte 5", "Tauri 2", "Rust", "Ollama", "SQLite"]
github: "https://github.com/hnsstrk/fuckupRSS"
aliases: ["/projects/fuckuprss/"]
profile: true
status: "abgelegt"
categories: ["Nachrichten"]
series: ["fuckupRSS"]
---

Desktop-App, die RSS-Feeds über eine mehrstufige lokale KI-Pipeline verarbeitet und täglich ein strukturiertes Briefing der relevantesten Themen erzeugt.

**Desktop · Linux, macOS · Phase 4 abgeschlossen · nicht mehr weiterentwickelt**

{{< callout type="info" title="Stand Dezember 2026" >}}
Ich benutze die App nicht mehr. Wer etwas Ähnliches möchte, kommt mit einem kleinen Skript weiter als mit einer ganzen App. Der Auftrag dazu steht in [Ein RSS-Reader mit lokaler KI-Pipeline](/blog/rss-reader-ai-pipeline/#mit-einer-ki-nachbauen).
{{< /callout >}}

![fuckupRSS – Tages-Briefing mit TL;DR und thematischer Gliederung](fuckuprss-briefing.png)

## Worum es geht

RSS funktioniert gut als Datenquelle – aber schlecht als Filter. Wer viele Feeds abonniert, verbringt mehr Zeit damit, Artikel wegzuklicken als zu lesen. fuckupRSS setzt eine KI-Analyse-Pipeline dazwischen: Jeder neue Artikel wird vollautomatisch extrahiert, zusammengefasst, auf politische Tendenz bewertet, vektorisiert und in Story-Cluster eingeordnet. Am Ende steht ein tägliches Briefing. In der Voreinstellung läuft alles lokal über Ollama, ohne Cloud-Dienst.

Der Name ist eine Referenz auf den **F.U.C.K.U.P.**-Computer aus der *Illuminatus!*-Trilogie von Robert Shea und Robert Anton Wilson – ein System, das alle Verschwörungstheorien der Welt verarbeitet und verknüpft. Die Analogie zu einem Programm, das täglich hunderte Artikel aus dutzenden Quellen analysiert, lag nahe.

## Was die App kann

**Zusammenfassen und einordnen.** Ein einziger Aufruf des Sprachmodells wertet den ganzen Artikel aus, in der App heißt das „Discordian Analysis“. Zusammenfassung, politische Tendenz (−2 bis +2), Sachlichkeitsscore, Keywords, Kategorie, Artikeltyp und Named Entities kommen in einem einzigen strukturierten JSON-Objekt zurück. Structured Outputs über das Ollama-JSON-Schema geben die Struktur vor. Abgebrochene Antworten muss man trotzdem abfangen.

![fuckupRSS – Artikel-Detailansicht mit Discordian Analysis, Bias-Erkennung und Kategorien](fuckuprss-artikel-detail.png)

**Story Clustering.** Berichten zwölf Quellen über dasselbe Ereignis, werden alle zwölf Artikel als Cluster erkannt – per Union-Find-Algorithmus auf Basis von Kosinus-Ähnlichkeit (Schwellwert 0,78). Das ermöglicht Perspektivenvergleiche: Welche Aspekte betont welche Quelle, was lässt sie weg?

![fuckupRSS – Story Clustering mit Perspektivenvergleich über mehrere Quellen](fuckuprss-story-clustering.png)

**Immanentize Network.** Keywords erhalten eigene Embeddings; das System erkennt automatisch Synonyme und verwandte Begriffe. „USA“ und „Vereinigte Staaten“ werden als verwandt behandelt, Trending-Themen über Zeitreihen identifiziert.

![fuckupRSS – Keyword-Netzwerk mit verwandten Begriffen und Trending-Verlauf](fuckuprss-immanentize-network.png)

**Tages-Briefing.** Ein Hybrid-Score aus Trending-Keywords, Story-Cluster-Größe und Sachlichkeit wählt die relevantesten Artikel aus; Diversitäts-Postprocessing verhindert, dass ein Thema alle Plätze belegt. Die Briefing-Generierung kann optional ein Reasoning-Modell (DeepSeek-R1) nutzen, das Zusammenhänge zwischen Artikeln erkennt und Widersprüche herausarbeitet.

## Illuminatus!-Terminologie

Auch die Begriffe in Datenbank und Oberfläche stammen aus den Büchern. So heißt der Artikel in der Datenbank anders als der Artikel im Text, und man verwechselt beide nicht.

| Begriff | Bedeutung |
|---------|-----------|
| **Fnord** | Artikel |
| **Pentacle** | Feed-Quelle |
| **Sephiroth** | Kategorie |
| **Greyface Alert** | Bias-Warnung |

## Technik

Das Backend ist in Rust geschrieben, das Frontend in Svelte 5 mit dem Runes-System. Als Desktop-Framework dient Tauri 2; Frontend und Backend kommunizieren über typsichere IPC-Commands. Die gesamte Datenhaltung liegt in einer einzigen SQLite-Datei mit `sqlite-vec`-Erweiterung für Vektorsuche – kein separater Datenbankserver. Lokale Inferenz läuft über Ollama (Ministral 3 für Textanalyse, Snowflake Arctic Embed für Embeddings); optional sind OpenAI-kompatible APIs und andere Backends anschließbar. Das Projekt umfasst über 625 automatisierte Tests und eine CI-Pipeline mit Security-Scans.

## Bezug

Das Repository ist öffentlich auf [GitHub](https://github.com/hnsstrk/fuckupRSS) verfügbar; v0.0.1 ist als Release veröffentlicht.

## Hintergrund

Die Architektur – Pipeline-Stufen, Modellwahl, VRAM-Management, Union-Find – ist im Detail beschrieben: [Ein RSS-Reader mit lokaler KI-Pipeline]({{< ref "blog/rss-reader-ai-pipeline" >}})
