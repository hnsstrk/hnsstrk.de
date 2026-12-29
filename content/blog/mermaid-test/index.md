---
title: "Mermaid-Diagramme in Hugo"
date: 2026-04-09T20:57:46+02:00
draft: false
description: "Diagramme als Text schreiben und in Hugo anzeigen: Einbau, Farben für hell und dunkel und neun Beispiele vom Flussdiagramm bis zum Zeitplan."
tags: ["mermaid", "diagramme", "hugo", "dokumentation"]
categories: ["Schreiben und Aufgaben"]
---

Die meisten Diagramme in diesem Blog hat niemand gezeichnet. Sie stehen als kurzer Text im Beitrag, und erst der Browser macht daraus ein Bild. Aus diesen Zeilen zum Beispiel:

```text
flowchart TD
    A[Anfrage eingegangen] --> B{Validierung erfolgreich?}
    B -->|Ja| C[Daten verarbeiten]
    B -->|Nein| D[Fehler zurückgeben]
    C --> E[Antwort erzeugen]
    D --> E
    E --> F[Prozess beendet]
```

wird dieses Diagramm:

```mermaid
flowchart TD
    A[Anfrage eingegangen] --> B{Validierung erfolgreich?}
    B -->|Ja| C[Daten verarbeiten]
    B -->|Nein| D[Fehler zurückgeben]
    C --> E[Antwort erzeugen]
    D --> E
    E --> F[Prozess beendet]
```

<!--more-->

Das Programm dahinter heißt [Mermaid](https://mermaid.js.org/). Ändert sich der Ablauf, ändere ich ein Wort und muss kein Bild neu exportieren. Weil es Text ist, zeigt Git auch bei einem Diagramm, was sich geändert hat.

*Nachtrag vom 26. Dezember 2026: Der Abschnitt über die Farben ist neu geschrieben. Vorher ging es dort um das frühere Theme dieser Seite.*

## Einbau in Hugo

Im Beitrag steht ein gewöhnlicher Codeblock mit der Sprache `mermaid`. Hugo braucht dafür eine eigene kleine Vorlage, sonst zeigt es nur den Quelltext. Sie liegt im Theme unter `layouts/_default/_markup/render-codeblock-mermaid.html`:

```go-html-template
<pre class="mermaid">{{ .Inner }}</pre>
{{ .Page.Store.Set "hasMermaid" true }}
```

Die zweite Zeile merkt sich, dass auf dieser Seite ein Diagramm vorkommt. Nur dann lädt die Grundvorlage `baseof.html` das Programm, alle anderen Seiten bleiben davon verschont:

```go-html-template
{{ if .Store.Get "hasMermaid" }}
  {{ with resources.Get "js/mermaid.min.js" | fingerprint }}
    <script defer src="{{ .RelPermalink }}"></script>
  {{ end }}
{{ end }}
```

Das steht ganz unten in der Datei, denn Hugo muss den Beitrag schon verarbeitet haben, bevor der Merker stimmt. `mermaid.min.js` liegt im Theme und kommt nicht von einem fremden Server.

## Farben für hell und dunkel

Mermaid bringt mehrere fertige Themes mit, aber nur `base` lässt sich über Variablen umfärben. Die Werte stehen auf dieser Seite nicht im Skript, sondern kommen aus den CSS-Variablen, die auch Text und Hintergrund bestimmen:

```js
const css = getComputedStyle(document.documentElement);
const color = name => css.getPropertyValue(name).trim();

mermaid.initialize({
  startOnLoad: false,
  securityLevel: 'strict',
  theme: 'base',
  gantt: { useMaxWidth: false, useWidth: 960 },
  themeVariables: {
    background: color('--bg'),
    primaryColor: color('--panel'),
    primaryTextColor: color('--ink'),
    lineColor: color('--soft')
  }
});
```

Wechselt der Leser zwischen hell und dunkel, muss das Diagramm neu gezeichnet werden. Ein zweiter Aufruf allein genügt nicht, weil Mermaid den Quelltext auf der Seite durch das fertige Bild ersetzt hat und nichts mehr zu lesen findet. Man merkt sich den Text also vorher und setzt ihn vor dem nächsten Durchgang wieder ein. Auch das Attribut `data-processed` muss weg, sonst überspringt Mermaid das Diagramm.

`securityLevel: 'strict'` bleibt eingeschaltet. HTML in den Beschriftungen wird damit nicht ausgeführt.

## Abläufe

Das Flussdiagramm vom Anfang ist die einfachste Form. Mit `subgraph` lassen sich Teile zusammenfassen, und `LR` statt `TD` zeichnet von links nach rechts:

```mermaid
flowchart LR
    Client[Client] --> Gateway[API Gateway]
    Gateway --> Auth[Auth Service]
    Gateway --> App[Application Service]

    subgraph Datenebene
        Cache[Redis Cache]
        DB[(PostgreSQL)]
        Queue[Job Queue]
    end

    App --> Cache
    App --> DB
    App --> Queue
    Queue --> Worker[Background Worker]
    Worker --> DB
    Auth --> Token[(Token Store)]
```

Geht es darum, wer wem in welcher Reihenfolge etwas schickt, passt ein Sequenzdiagramm besser. Die Balken zeigen, wer gerade arbeitet:

```mermaid
sequenceDiagram
    participant Browser
    participant API
    participant Datenbank

    Browser->>API: GET /artikel
    activate API
    API->>Datenbank: SELECT * FROM posts
    activate Datenbank
    Datenbank-->>API: Ergebnisliste
    deactivate Datenbank
    API-->>Browser: 200 OK + JSON
    deactivate API
```

## Aufbau und Zustände

Ein Klassendiagramm zeigt, was zusammengehört und was voneinander abstammt. Das Beispiel ist noch vom früheren Theme dieser Seite, das drei Farbschemata hatte:

```mermaid
classDiagram
    class ThemeConfig {
        +name: String
        +palette: String[]
        +apply(): void
    }

    class AyuLight {
        +background: String
    }

    class AyuMirage {
        +background: String
    }

    class AyuDark {
        +background: String
    }

    ThemeConfig <|-- AyuLight
    ThemeConfig <|-- AyuMirage
    ThemeConfig <|-- AyuDark
```

Dieselben drei gibt es auch als Zustandsdiagramm. Hier geht es darum, was worauf folgt:

```mermaid
stateDiagram-v2
    [*] --> Light
    Light --> Mirage: Theme wechseln
    Mirage --> Dark: Theme wechseln
    Dark --> Light: Theme wechseln
    Light --> [*]
```

Für Datenbanken gibt es das ER-Diagramm. Die Zeichen an den Linien sagen, wie viele es jeweils sein dürfen: Ein Autor schreibt beliebig viele Beiträge, und ein Beitrag hat beliebig viele Schlagwörter.

```mermaid
erDiagram
    AUTHOR ||--o{ POST : schreibt
    POST ||--o{ COMMENT : hat
    POST }o--o{ TAG : nutzt

    AUTHOR {
        int id PK
        string name
        string email
    }

    POST {
        int id PK
        string title
        datetime published_at
    }

    COMMENT {
        int id PK
        string body
        datetime created_at
    }

    TAG {
        int id PK
        string slug
    }
```

## Anteile, Ideen und Termine

Ein Tortendiagramm braucht nur Namen und Zahlen. Die Werte hier sind ausgedacht:

```mermaid
pie showData
    title Inhaltsanteile im Technikblog
    "Tutorials" : 40
    "Architektur" : 25
    "Release Notes" : 15
    "Betrieb" : 20
```

Bei einer Mindmap entscheidet allein die Einrückung, was wozu gehört:

```mermaid
mindmap
  root((Mermaid im Blog))
    Inhalt
      Diagrammtypen
      Redaktionsrichtlinien
      Beispiele
    Technik
      Theme-Integration
      Build-Validierung
      Performance
    Qualität
      Syntaxprüfung
      Lesbarkeit
      Konsistenz
```

Am empfindlichsten ist der Zeitplan, das Gantt-Diagramm. Ohne feste Breite, `axisFormat` und `tickInterval` lässt sich schlecht vorhersagen, wie die Zeitachse auf verschiedenen Bildschirmen aussieht. Mit `after a1` beginnt eine Aufgabe, sobald die andere fertig ist:

```mermaid
gantt
    title Release-Plan Q2
    dateFormat YYYY-MM-DD
    axisFormat %d.%m.
    tickInterval 2week

    section Konzeption
    Anforderungen         :done, a1, 2026-04-01, 10d
    Architektur           :done, a2, after a1, 8d

    section Umsetzung
    Frontend              :active, a3, after a2, 20d
    Backend               :a4, after a2, 18d

    section Qualität
    Integrationstests     :a5, after a3, 10d
    Rollout               :a6, after a5, 5d
```

## Welche ich wirklich benutze

Von all diesen Arten kommt in den übrigen Beiträgen fast nur eine vor, das Flussdiagramm. Farben schreibe ich in neue Diagramme nicht hinein. Sie kommen von der Seite, und deshalb passt ein Diagramm auch dann noch, wenn das Theme wechselt.
