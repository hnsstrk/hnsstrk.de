---
title: "Ein eigenes Hugo-Theme mit Anzeigetafel"
date: 2026-04-05T12:00:00+02:00
draft: false
description: "Die Startseite war bis Dezember 2026 eine Tafel mit klappenden Buchstaben wie am Bahnhof. Wie das Hugo-Theme dazu aussah und was daraus geworden ist."
tags: ["hugo", "webdesign", "css", "javascript", "theme-entwicklung", "open-source"]
toc: true
categories: ["Schreiben und Aufgaben"]
series: ["Diese Webseite"]
status: "abgelegt"
---

Früher hingen in Bahnhöfen Tafeln, auf denen sich jeder Buchstabe einzeln umklappte. So eine Tafel war die erste Startseite von hnsstrk.de: ein schwarzes Board mit klappenden Buchstaben, darauf mein Name, ein paar Interessen und ein trockener Spruch.

Unter den vielen fertigen Themes für Hugo passte dazu keines wirklich. Also ist zusammen mit der Webseite ein eigenes entstanden, und das gibt es heute auf GitHub.

<!--more-->

*Nachtrag vom 26. Dezember 2026: Diese Seite läuft seit dem 25. Dezember mit einem anderen Theme. Wie es dazu kam, steht in [Meine Webseite ist jetzt ein Haus]({{< ref "blog/website-redesign-with-ai" >}}).*

## Die Tafel

Die Tafel stammt nicht ganz von mir. Grundlage war [FlipOff](https://github.com/magnum6actual/flipoff), ein kleines Projekt aus HTML, CSS und JavaScript ohne Framework. Für das Theme wurde es so stark umgebaut, dass es sich nicht mehr als fremder Baustein einbinden ließ, und der Code zog ganz ins Theme um.

Das Board hatte 7 Zeilen mit je 20 Feldern. Jedes Feld war eine eigene Klappe, die sich beim Wechsel des Zeichens drehte. Wie bei den echten Tafeln gab es nur Großbuchstaben, Ziffern und wenige Sonderzeichen. Aus einem Ü machte das Programm deshalb `UE` und aus einem ß `SS`.

Hier läuft die Beispielseite des Themes, einmal hell und einmal dunkel. Einige Klappen sind mitten in der Bewegung:

![Zwei Anzeigetafeln übereinander, oben im hellen und unten im dunklen Farbschema, einige Buchstaben klappen gerade um](tafel-hell-dunkel.webp "Die Tafel mit dem Text der Beispielseite")

Auf einem 4K-Bildschirm war eine Klappe 65 Pixel groß, auf dem Telefon 18. Wer eine Adresse aufrief, die es nicht gab, bekam die Fehlermeldung auf einer eigenen Tafel.

## Aus mehreren Dateien wird eine

Das Programm für die Tafel verteilte sich auf mehrere Dateien: das Board, den Wechsel der Nachrichten, die Tastatur und die Einstellungen. Hugo fasst so etwas beim Bauen selbst zusammen, ein zusätzliches Werkzeug aus der Welt von Node.js braucht es dafür nicht. Die Arbeit macht `js.Build` in der zweiten Zeile:

```go-html-template
{{ $opts := dict "targetPath" "js/flipboard.js" "format" "esm" "minify" hugo.IsProduction }}
{{ with resources.Get "js/main.js" | js.Build $opts }}
  {{ if hugo.IsProduction }}
    {{ with . | resources.Fingerprint }}
      <script src="{{ .RelPermalink }}" type="module"
              integrity="{{ .Data.Integrity }}"
              crossorigin="anonymous"></script>
    {{ end }}
  {{ else }}
    <script src="{{ .RelPermalink }}" type="module"></script>
  {{ end }}
{{ end }}
```

Beim Entwickeln bleibt das Ergebnis lesbar. Für die fertige Seite wird es verkleinert und bekommt eine Prüfsumme in den Dateinamen, damit der Browser nach einer Änderung nicht die alte Fassung nimmt. Warum das wichtig ist, steht in [Hugo auf dem eigenen Server](/blog/hugo-self-hosting/).

Geladen wurde immer nur, was eine Seite brauchte. Das CSS für die Tafel kam auf der Startseite und der Fehlerseite mit, das Programm für [Diagramme mit Mermaid](/blog/mermaid-test/) nur dort, wo auch ein Diagramm stand.

## Drei Farben und fünf Schriften

Die Farben kamen von [Ayu](https://github.com/ayu-theme/ayu-colors), einem Farbschema für Code-Editoren. Davon gibt es eine helle, eine mittlere und eine dunkle Fassung: Light, Mirage und Dark. Alle drei waren vollständig eingebaut, bis hin zu den Klappen und den Farben im Code. Beim ersten Besuch entschied die Einstellung des Systems, danach die eigene Wahl.

Die Schrift war [Monaspace](https://monaspace.githubnext.com/) von GitHub Next. Sie besteht aus fünf Varianten, deren Zeichen alle gleich breit sind, sodass man sie mitten im Absatz mischen kann:

| Variante | Einsatz |
|---|---|
| Krypton | Tafel und Logo |
| Neon | Überschriften und Navigation |
| Argon | Fließtext |
| Xenon | Code |
| Radon | persönliche Akzente, wie von Hand geschrieben |

Alle Schriften lagen auf dem eigenen Server. Für Code benutze ich Neon auch im neuen Theme.

## Was daraus geworden ist

Im April stand auf der Liste, das Theme zu veröffentlichen. Das hat geklappt: Seit dem 10. Juni steht es unter dem Namen [Splitflap](/blog/splitflap/) auf GitHub.

Überlegt war auch, auf der Tafel wechselnde Inhalte zu zeigen, etwa den neuesten Beitrag oder ein Zitat des Tages. Für Nachrichten auf der Tafel gab es sogar schon neun geplante Aufgaben. Am 12. Juni habe ich sie gestrichen, weil die Startseite das nicht brauchte.

Abgelöst wurde das Theme am Ende aus einem anderen Grund. Mich störten vor allem die Schriftgrößen, bei den Projekten und im Blog. Wer selbst gern eine Tafel auf der Startseite hätte, kann sie [bei GitHub](https://github.com/hnsstrk/splitflap) mitnehmen.
