---
title: "Warum in meiner KI-Zeitung Nachrichten fehlten"
date: 2026-10-14T21:40:00+02:00
draft: false
description: "Ein Prozess fehlte in der Ausgabe, eine Randnotiz stand drin. Die Suche führte durch sechs Stufen, und zwei naheliegende Vermutungen waren falsch."
tags: ["ki", "llm-agent", "qualitaetssicherung", "messung", "automation", "erfahrungsbericht"]
categories: ["Nachrichten"]
series: ["Zeitung"]
---

In Koblenz steht ein Mitarbeiter des Beschaffungsamts der Bundeswehr wegen Bestechlichkeit vor Gericht. In der [Lage am Morgen](https://news.hnsstrk.de/posts/2026-10-14-lage/) stand davon heute Morgen nichts. Dafür stand darin, dass die Bundesregierung Rechtsextremismus in Fußballstadien nicht gesondert auswerten kann.

Für eine Zeitung über Sicherheitspolitik ist das ungefähr verkehrt herum. Zwei Einzelfälle, aber sie führen zu einer größeren Frage: Entgeht der Zeitung regelmäßig Wichtiges, und wenn ja, an welcher Stelle? Gefunden hat sich eine undichte Stelle genau zwischen zwei Arbeitsschritten.

## Zwei Vermutungen, beide falsch

Zwischen einer Quelle und der fertigen Ausgabe liegen sechs Stufen. Zuerst muss überhaupt eine Quelle darüber berichten. Dann wird die Meldung erfasst, vorsortiert und in eine Übersicht geschrieben, einer der fünf Läufe muss sie auswählen, und am Ende muss sie noch den Redaktionsschluss überstehen.

Verdächtig ist natürlich die Vorsortierung, denn dort wirft ein Bewertungsmodell den größten Teil der Nachrichten hinaus. In den geprüften Fällen hatte sie aber nichts verloren. Die zweite Vermutung war, dass die Läufe einfach zu viel auf einmal lesen müssen und ein Modell mit größerem Kontextfenster helfen würde. Auch das stimmte nicht, keiner von ihnen war an seine Grenze gestoßen.

Also blieb nur, die fehlenden Meldungen einzeln zurückzuverfolgen.

## Was wirklich fehlte

[Claude Code](https://claude.com/product/claude-code) hat dafür sechs Ausgaben mit dem verglichen, was Ministerium, Bundeswehr und Fachpresse in der Zeit veröffentlicht hatten. Von 39 wichtigen Themen fehlten vier. Eine zweite Probe ging vom Weltgeschehen aus und benutzte Quellen, die die Zeitung gar nicht liest, dort fehlten fünf von 64.

Genau ist das nicht, denn was als wichtig gilt, hat die Prüfung selbst festgelegt. Als Größenordnung reicht es: Knapp jedes zehnte Thema ging verloren.

Beim Koblenzer Prozess war die Erklärung am einfachsten. Der Südwestrundfunk hatte berichtet, und der stand nicht auf der Liste der Quellen. Die Tagesschau übernimmt solche Regionalbeiträge nur selten in ihren Feed.

## „Zuständig ist das Parlament“

Die anderen drei gingen alle an derselben Stelle verloren. Die fünf Läufe arbeiten nacheinander, jeder hat sein Gebiet, und das Parlament ist als Erstes dran. Am 8. Oktober hatte der Haushaltsausschuss vier weitere Fregatten für die Marine gebilligt, in der Datenbank lagen dazu neun Meldungen. Der Lauf für die Rüstung verwarf sie mit dem Vermerk, dafür sei das Parlament zuständig.

Das war nicht einmal unvernünftig, nur war der Lauf für das Parlament zu diesem Zeitpunkt längst fertig und hat davon nie erfahren.

Solche Übergaben sind jetzt nur noch an einen Lauf erlaubt, der noch kommt. Gehört etwas zu einem früheren, geht es als „ungeprüft“ an den Redaktionsschluss, und der muss entscheiden.

## Meldungen, die zu spät kamen

Nebenbei fiel noch eine Lücke auf. Die Übersicht am Morgen zeigt nur Meldungen mit dem Datum von heute oder gestern. Stellt eine Behörde ein Dokument erst nach einer Woche ins Netz, trägt es ein altes Datum und taucht nie auf.

Das traf ungefähr vier Prozent der Meldungen. Am deutlichsten war es beim Bundeswehr-Journal, dessen Beiträge meist erst fünf Tage nach ihrem Datum im Feed standen. Für solche Quellen und für die Drucksachen des Bundestags gibt es in der Übersicht jetzt einen eigenen Abschnitt mit Nachträgen.

## Was sich geändert hat

Der Südwestrundfunk ist als Quelle dazugekommen, ebenso der Generalbundesanwalt und die Wehrdienstsenate des Bundesverwaltungsgerichts. Meldungen des Verteidigungsministeriums und der Bundeswehr erscheinen jetzt grundsätzlich, mindestens mit einem Satz in einem Sammelpunkt. Nur Termine und Ehrungen bleiben draußen.

Das Fußballthema war nach den alten Regeln zulässig, weil es dort keine Untergrenze gab. Jetzt kommen Statistiken über Extremismus nur hinein, wenn sie das ganze Land betreffen, Behörden, Bundeswehr oder wichtige Infrastruktur berühren oder eine Tat oder staatliche Maßnahme melden.

Außerdem wird vor dem Erscheinen geprüft, ob alles im Text steht, was ein Lauf aufnehmen wollte. Bis zu fünf fehlende Themen trägt der Redaktionsschluss noch nach. Bisher fiel so etwas erst auf, wenn die Ausgabe schon draußen war.

Die Ausgabe von heute ist berichtigt. Der Prozess steht drin, der Fußball ist gestrichen, und beides ist dort vermerkt. Ausführlicher steht das alles im [Technikblog der Zeitung](https://news.hnsstrk.de/technik/2026-10-14-warum-wichtige-nachrichten-fehlten/). Ob die neuen Regeln halten, zeigt sich erst in den nächsten Wochen. Und gegen das, was in keiner der Quellen steht, hilft ohnehin keine davon.

*Nachtrag vom 2. Januar 2027: Im November ging es einmal andersherum. Eine Meldung wanderte auf diesem Weg zum Redaktionsschluss, der sie für neu hielt, obwohl sie schon am Vortag in der Zeitung stand, allerdings nur als ein Satz in einem anderen Punkt. Wie das kam, steht in [Zweimal dieselbe Meldung](https://news.hnsstrk.de/technik/2026-12-18-zweimal-dieselbe-meldung/).*
