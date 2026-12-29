---
title: "Eine Mac-Oberfläche für Taskwarrior"
date: 2026-05-22T20:50:27+02:00
draft: false
description: "Zwanzig Aufgaben auf einmal verschieben geht mit der Maus besser als im Terminal. Wie Taskwarrior dafür in eine Mac-App kam und was sie inzwischen abgelöst hat."
tags: ["macos", "swiftui", "rust", "uniffi", "taskwarrior", "taskchampion", "projekt"]
toc: true
categories: ["Schreiben und Aufgaben"]
series: ["Vergissmeinnicht"]
---

Eine einzelne Aufgabe trage ich im Terminal schneller ein als in jeder App. Sollen aber zwanzig Aufgaben auf einmal in ein anderes Projekt, dann möchte ich sie in einer Liste markieren und hinüberziehen.

Dafür ist im Mai Vergissmeinnicht entstanden, eine Mac-App für [Taskwarrior](https://taskwarrior.org/), die Aufgabenverwaltung für die Kommandozeile. Vom ersten Code bis zur Veröffentlichung vergingen knapp zwei Wochen, weil KI-Assistenten bei Recherche, Code und Prüfung mitgearbeitet haben. Inzwischen ist die App wieder von meinem Mac verschwunden.

<!--more-->

{{< callout type="info" title="Stand Dezember 2026" >}}
Die Mac-App entwickle ich nicht mehr weiter. Am 22. Dezember habe ich sie deinstalliert, das Repository ist archiviert und nur noch lesbar. Mit dem Aufbau aus SwiftUI, UniFFI und TaskChampion kann man weiterhin arbeiten, fertige Pakete würde ich nicht mehr installieren.

Was ich heute zum Nachbauen empfehle, steht in [Taskwarrior als Claude-Artefakt](/blog/vergissmeinnicht-artefakt/).
{{< /callout >}}

## Warum eine eigene App

Taskwarrior benutze ich seit Langem. Das Datenmodell ist offen, den Server für den Abgleich kann man selbst betreiben, und ein Konto bei einem Anbieter braucht es nicht. Außerdem passt jeder Auftrag in eine einzige Zeile, deshalb kann auch ein KI-Assistent gut damit umgehen.

Auf dem Linux-Rechner kam ich damals mit dem Terminal aus. Auf dem Mac wollte ich eine Seitenleiste mit Ansichten, eine Mehrfachauswahl und ein kleines Eingabefeld in der Menüleiste. Gefunden habe ich vor allem Projekte, an denen seit Jahren niemand mehr gearbeitet hatte, und Webseiten, die im Hintergrund die Kommandozeile aufrufen. Eine gepflegte Mac-App für Taskwarrior 3 war nicht dabei.

## Die Bibliothek statt des Befehls

Naheliegend wäre gewesen, dass die App im Hintergrund den Befehl `task` startet und dessen Ausgabe liest. Das scheiterte an zwei Dingen. Ich wollte mir den App Store offenhalten, und in der Sandbox, also der Abschottung, die dafür nötig ist, kommt eine App so nicht an andere Programme heran. Außerdem ist eine Ausgabe für Menschen eine schlechte Schnittstelle, denn sie ändert sich mit der Version und mit der Sprache des Systems.

Taskwarrior 3 hat aber einen Kern, den man einzeln bekommt: [TaskChampion](https://github.com/GothenburgBitFactory/taskchampion), eine Bibliothek in Rust. Vergissmeinnicht lädt sie in den eigenen Prozess. Eine Aufgabe anzulegen ist dann ein gewöhnlicher Funktionsaufruf, und es gibt keinen Text mehr, den man falsch lesen kann.

```mermaid
flowchart TD
    UI[Oberfläche in SwiftUI]
    UI --> WRAP[Brücke von UniFFI]
    WRAP --> RUST[Rust-Kern der App]
    RUST --> TC[TaskChampion]
    TC --> DB[(SQLite-Datei der App)]
    RUST -.->|Abgleich über HTTPS| SRV[eigener Sync-Server]
```

Die Oberfläche ist in Swift geschrieben, der Kern in Rust, und beide verstehen einander nicht von allein. Die Brücke dazwischen erzeugt [UniFFI](https://github.com/mozilla/uniffi-rs): Es liest den Rust-Code und schreibt den passenden Swift-Code dazu, samt Listen, leeren Werten und Fehlern. Von Hand geht das auch, bei einer Handvoll Funktionen sogar gut. Danach wächst der Aufwand schneller als der Nutzen.

Zwei Stellen muss man kennen, wenn man das nachbaut. UniFFI kann keine generischen Typen weitergeben, deshalb braucht es einen festen Namen wie `type AppReplica = Replica<SqliteStorage>`. Und TaskChampion 3.0.1 arbeitet asynchron, während die Funktionen auf der Swift-Seite warten, bis das Ergebnis da ist. Der Rust-Kern überbrückt das mit `block_on`:

```rust
#[uniffi::export]
impl TaskStore {
    pub fn add_task(&self, description: String, project: Option<String>)
        -> Result<String, VmError>
    {
        let mut replica = self.replica.lock().unwrap();
        self.runtime.block_on(async {
            let task = replica
                .new_task(taskchampion::Status::Pending, description)
                .await?;
            if let Some(proj) = project {
                replica.set_project(task.uuid(), Some(proj)).await?;
            }
            replica.commit_operation().await?;
            Ok(task.uuid().to_string())
        })
    }
}
```

Damit das Fenster in dieser Zeit nicht einfriert, startet Swift jeden dieser Aufrufe mit `Task.detached` neben der Oberfläche.

## Zwei Datenbanken auf einem Rechner

Die App hat ihre eigene Datenbank in dem Ordner, den macOS ihr zuteilt. Die Kommandozeile behält ihre unter `~/.task/`. Das klingt nach doppelter Haltung, erspart aber die Frage, welches Programm die Datei gerade benutzen darf. Beide gleichen sich über den Sync-Server ab, denn TaskChampion ist genau dafür gebaut, dass mehrere Stände wieder zusammenfinden. Wer nur die App benutzt, braucht keinen Server.

Weil andere Programme an diesen Ordner nicht ohne Weiteres herankommen, musste die App ihre Sicherungen selbst anlegen. Vor jedem Abgleich schreibt sie mit dem SQLite-Befehl `VACUUM INTO` eine vollständige Kopie der Datenbank und hebt die letzten zehn auf. Ohne die Sandbox hätte ich das vermutlich weggelassen.

## Was ich weggelassen habe

Die Kommandozeile kennt Hooks, also eigene Skripte, die beim Anlegen oder Ändern einer Aufgabe mitlaufen. TaskChampion bringt sie nicht mit, und nachgebaut habe ich sie nicht. Mitteilungen und die Prüfung der Eingaben erledigt die App selbst. Wer auf seine Hooks angewiesen ist, bleibt besser bei der Kommandozeile.

Auch wiederkehrende Aufgaben gibt es nur in einer einfachen Form. Hakt man eine ab, legt die App die nächste an, einen Tag, eine Woche, einen Monat oder ein Jahr später. „Montags, mittwochs und freitags“ geht nicht.

## Was schiefging

Der Abgleich meldete Erfolg, und in der Liste stand nichts Neues. Wechselte man den Filter oder startete die App neu, waren die Aufgaben da. Angekommen waren sie also, nur hatte niemand der Oberfläche gesagt, dass sie neu laden soll. Die Lösung war eine Zeile, `await refresh()`.

Der zweite Fehler steckte im selben Knopf. Zwei schnelle Klicks starteten zwei Abgleiche gleichzeitig, mit unvorhersehbarem Ergebnis. Die drei neuen Zeilen am Anfang lassen den zweiten Klick ins Leere laufen:

```diff
 func sync(url: String, clientId: String, secret: String) async {
+    guard !isSyncing else { return }
+    isSyncing = true
+    defer { isSyncing = false }
+
     do {
         try await store.sync(url: url, clientId: clientId,
                              encryptionSecret: secret)
         await refresh()
     } catch {
         lastError = userMessage(for: error)
     }
 }
```

Die erste veröffentlichte Version hatte außerdem kein Symbol. Die Bilddatei lag zwar im Repository, fehlte aber in der Projektdatei von Xcode, die von Hand gepflegt wird.

Eine Warnung habe ich stehen lassen: Die Rust-Bibliotheken aus Homebrew waren für ein neueres macOS gebaut als die App. Mit `rustup` statt Homebrew wäre das sauber gegangen, nur stand der Aufwand für mich nicht im Verhältnis zum Nutzen. Im Herbst [hat sich das geändert](/blog/vergissmeinnicht-update/).

## Abgelöst von einer Webseite

Bis Oktober kam die App auf Version 0.4.0. Im Dezember hat sie eine Webseite ersetzt, die Claude an einem einzigen Nachmittag gebaut hat. Sie bettet nichts ein, sondern fragt einen [kleinen Server](https://github.com/hnsstrk/taskwarrior-mcp) auf meinem Rechner, der Taskwarrior bedient. Rust, Brücke und Sandbox fallen damit weg.

Zwanzig Aufgaben auf einmal gehen dort auch ohne Markieren und Ziehen. Man sagt „Schieb alles Überfällige auf morgen“, und neun von zehn Eingaben mache ich inzwischen per Sprache.

Der Quelltext der Mac-App liegt weiter unter MIT-Lizenz auf [GitHub](https://github.com/hnsstrk/vergissmeinnicht). Zum Nachlesen, wie man eine Rust-Bibliothek in eine Mac-App bekommt, taugt er noch.
