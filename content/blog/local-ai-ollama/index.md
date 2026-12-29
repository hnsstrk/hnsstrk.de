---
title: "Was lokale KI mit Ollama kann"
date: 2026-04-02T12:00:00+02:00
draft: false
description: "Sprachmodelle auf dem eigenen Rechner mit Ollama: wie viel Speicher sie brauchen, warum lange Texte abgeschnitten werden und wofür sie reichen."
tags: ["ollama", "ki", "llm", "self-hosting", "hardware", "claude-code", "quantisierung"]
categories: ["KI und Technik"]
---

Viele Sprachmodelle werben damit, dass sie 256.000 Token auf einmal lesen können, also Hunderte Seiten Text. Auf einer Grafikkarte mit 12 GB Speicher nimmt [Ollama](https://ollama.com/) davon 4.096, das sind rund sechs Seiten. Den Rest schneidet es ab, ohne etwas zu melden.

So eine Karte steckte in meinem Desktop, als dieser Beitrag entstand. Ollama startet Sprachmodelle mit einem einzigen Befehl auf dem eigenen Rechner, und nichts davon geht an einen Anbieter. Für einfache und vertrauliche Arbeit ist das gut. Ein Ersatz für die großen Modelle aus dem Netz ist es nicht.

<!--more-->

*Stand Dezember 2026: Die Modellnamen und Größen unten sind vom April. In meinem Desktop steckt seit dem 17. April eine RX 7900 XTX mit 24 GB statt der RTX 3080 Ti mit 12 GB. Auf dem MacBook benutze ich statt Ollama heute LM Studio. Auf einer AMD-Karte kann übrigens auch ein Systemupdate dazwischenkommen, so einen Fall beschreiben die [zwei Fehlersuchen](/blog/two-bug-hunts-rocm-bluetooth/).*

## Der Speicher entscheidet

Ob ein Modell brauchbar läuft, hängt vor allem davon ab, ob es in den Speicher der Grafikkarte passt. Was nicht hineinpasst, rechnet der Prozessor, und dann wird es sehr langsam. Ein Mac mit Apple-Chip ist hier im Vorteil, weil sich Prozessor und Grafik den Arbeitsspeicher teilen. Auf dem MacBook mit 48 GB liefen deshalb Modelle, die auf die Karte mit 12 GB nie gepasst hätten.

Die Größe eines Modells steht meist im Namen: 27B heißt 27 Milliarden Parameter. Dazu kommt Platz für den Text, den es gerade liest, und der wächst mit jeder Seite. Ungefähr sieht das so aus:

| Modell | ohne Text | mit 8K Token | mit 32K Token | mit 128K Token |
|---|---|---|---|---|
| 8B | 5 GB | 5,3 GB | 8 GB | 25 GB |
| 14B | 9 GB | 9,5 GB | 13 GB | 30 GB |
| 27B | 16 GB | 17 GB | 22 GB | 40 GB |
| 32B | 20 GB | 21 GB | 27 GB | 48 GB |

Ein kleines Modell mit sehr langem Text braucht also mehr Platz als ein großes mit kurzem.

Die Werte gelten für Modelle, die auf 4 Bit je Parameter verkleinert sind. Quantisierung heißt das, und die übliche Stufe `Q4_K_M` braucht nur ein Viertel des ursprünglichen Platzes und verliert dabei wenig. Noch kleiner lohnt sich selten: Ein Modell mit 70B in 2 Bit ist in der Praxis oft schlechter als eines mit 27B in 4 Bit.

Auf eine Angabe sollte man nicht hereinfallen. Manche Modelle rechnen je Wort nur mit einem Bruchteil ihrer Parameter, der Fachbegriff dafür ist Mixture of Experts. Gemma 4 26B nimmt zum Beispiel nur 3,8 Milliarden und ist dadurch schnell. Im Speicher liegen müssen aber trotzdem alle, und das sind rund 18 GB.

## Lange Texte werden still abgeschnitten

Wie viel Text ein Modell annimmt, legt Ollama nach dem Grafikspeicher fest ([Doku](https://docs.ollama.com/context-length)). Unter 24 GB sind es die erwähnten 4.096 Token, bis 48 GB dann 32.768 und darüber 262.144. Mit welcher Länge ein Modell gerade läuft, zeigt `ollama ps`.

Für ein einzelnes Modell stellt man den Wert über eine kleine Datei ein. Entscheidend ist die Zeile mit `num_ctx`:

```bash
cat > Modelfile << 'EOF'
FROM qwen3.5:27b
PARAMETER num_ctx 32768
EOF

ollama create qwen3.5-27b-32k -f Modelfile
```

Für alle Modelle auf einmal geht es beim Start des Servers:

```bash
OLLAMA_CONTEXT_LENGTH=32768 ollama serve
```

Programme, die Ollama über den Endpunkt `/v1` ansprechen, können `num_ctx` nicht mitschicken. Dort bleiben nur diese beiden Wege.

Bis zum Anschlag aufdrehen hilft allerdings auch nicht. Der Speicher reicht dann schnell nicht mehr, und ab etwa 32.000 Token werden die Antworten lokaler Modelle merklich schlechter, auch wenn auf der Packung 256.000 steht.

## Modelle im April 2026

Das waren im April die interessantesten Modelle für Ollama:

| Modell | Speicher | Wofür |
|---|---|---|
| Qwen 2.5 Coder 7B | 5 GB | Code beim Tippen ergänzen |
| Qwen 3.5 9B | 6 GB | zusammenfassen und einsortieren |
| Gemma 4 E4B | 10 GB | Bild und Ton |
| GLM 4.7 Flash | 12 GB | Werkzeuge aufrufen |
| Devstral Small 2 | 15 GB | Programmieren mit Agenten |
| Qwen 3.5 27B | 16 GB | schwierigere Fragen |
| Gemma 4 26B | 18 GB | Bilder, schnell für die Größe |
| Qwen3-Coder 30B | 19 GB | Programmieren |
| Gemma 4 31B | 20 GB | Bilder, das größte Gemma 4 |

Andere sind wieder heruntergeflogen. Phi 4 brauchte ähnlich viel Speicher wie die Modelle von Qwen und konnte kaum etwas besser. Llama 3.1 wirkte daneben veraltet. DeepSeek R1 mit 32B lief eine Weile für schwierige Aufgaben, bis Gemma 4 erschien und schneller war.

Aufräumen lohnt sich schon wegen der Festplatte, denn bei mehr als 15 Modellen kommen über 100 GB zusammen. `ollama rm` löscht, was man nicht mehr braucht.

Für die Suche nach Bedeutung statt nach Stichwörtern gibt es bei Ollama eigene kleine Modelle, die Texte in Zahlenreihen umrechnen. Für deutsche Texte ist Snowflake Arctic Embed 2 mit 1,2 GB ein guter Mittelweg. Qwen3-Embedding 8B ist noch etwas besser und fast viermal so groß.

## Claude Code mit einem lokalen Modell

[Claude Code](https://docs.anthropic.com/en/docs/claude-code/overview) liest Dateien, schreibt Code und führt Befehle aus. Das Nachdenken übernimmt ein Modell, und das muss nicht von Anthropic kommen. Seit Version 0.14 versteht Ollama dieselbe Schnittstelle, und der kürzeste Weg ist ein Befehl:

```bash
ollama pull qwen3-coder:30b
ollama launch claude --model qwen3-coder:30b
```

Dauerhaft geht es über die Datei `.claude/settings.local.json`:

```json
{
  "env": {
    "ANTHROPIC_BASE_URL": "http://localhost:11434",
    "ANTHROPIC_AUTH_TOKEN": "ollama",
    "ANTHROPIC_API_KEY": "",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "qwen3-coder:30b",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "qwen3-coder:30b",
    "ANTHROPIC_DEFAULT_FABLE_MODEL": "qwen3-coder:30b",
    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "qwen3.5:9b",
    "CLAUDE_CODE_SUBAGENT_MODEL": "qwen3-coder:30b"
  }
}
```

Hier standen früher drei andere Namen: `CLAUDE_MODEL`, `CLAUDE_SMALL_MODEL` und `CLAUDE_HAIKU_MODEL`. Die gibt es gar nicht, und Claude Code übergeht sie, ohne etwas zu sagen. Die richtigen stehen in der [Dokumentation](https://code.claude.com/docs/en/model-config), und man sollte alle setzen. Sonst sucht ein Subagent nach einem Modell, das der eigene Rechner nicht kennt.

Befehle, Skills und Subagenten sind damit grundsätzlich alle da. Schwierig wird es, sobald das Modell ein Werkzeug aufrufen soll. Es kündigt an, eine Datei zu ändern, und ändert sie dann nicht richtig. Im April lag das zum Teil auch an Ollama: Aufrufe von Gemma 4 gingen beim Übertragen verloren, und Qwen 3.5 schickte sie im falschen Format.

Umbauten über mehrere Dateien überfordern kleine Modelle ohnehin oft. Dazu füllt Claude Code den Kontext schnell mit Dateien und Fehlermeldungen, und Ollama empfiehlt für solche Agenten mindestens 64.000 Token.

## Warum die erste Antwort dauert

Ollama lädt ein Modell erst, wenn jemand etwas fragt, und wirft es nach fünf Minuten ohne Anfrage wieder aus dem Speicher. Wer den ganzen Tag dasselbe Modell benutzt, etwa zum Ergänzen von Code, lässt es besser geladen:

```bash
OLLAMA_KEEP_ALIVE=-1          # nie entladen
OLLAMA_MAX_LOADED_MODELS=2    # höchstens zwei Modelle gleichzeitig
```

Beim Wechsel zwischen mehreren Modellen ist die Voreinstellung besser, sonst wird der Speicher knapp. Auch gleichzeitige Anfragen brauchen Platz: Vier mit je 2.000 Token belegen so viel wie eine mit 8.000.

## Wofür es reicht

| Aufgabe | Lokales Modell? |
|---|---|
| Texte zusammenfassen, einsortieren, verschlagworten | ja |
| Code beim Tippen ergänzen, Grundgerüste schreiben | ja |
| Vertrauliche Daten | ja, das beste, das auf den Rechner passt |
| Größere Umbauten am Code | eingeschränkt |
| Fehlersuche über mehrere Dateien | nein |

Am meisten bringt ein lokales Modell bei vielen kleinen, gleichförmigen Aufgaben. In meinem [RSS-Leser](/blog/rss-reader-ai-pipeline/) zum Beispiel bewertet eines jeden Artikel und antwortet in einem festen Format, das Ollama ihm vorgibt.

Bei schwierigen Aufgaben löst ein großes Modell wie Claude Opus oft im ersten Versuch, wofür ein kleines mehrere braucht oder woran es ganz scheitert. Kleine Modelle erfinden auch häufiger etwas, eine Jahreszahl etwa oder eine Quelle. Und umsonst ist das Ganze nur, wenn der Rechner schon da ist und man den Strom nicht mitzählt. Ein Desktop mit einer RTX 3080 Ti zieht unter Last 350 bis 450 Watt, ein MacBook Pro 40 bis 80.

## Mit einer KI nachbauen

*Ergänzt am 26. Dezember 2026.*

Ollama zu installieren ist ein Befehl. Aufwendiger ist die Frage, welches Modell auf der eigenen Karte etwas taugt. Dabei kann eine KI gut helfen, denn sie kann messen und vergleichen.

### Was man braucht

- einen Rechner mit Grafikkarte ab etwa 8 GB Speicher oder einen Mac mit Apple-Chip
- Platz auf der Platte, je Modell 5 bis 20 GB
- eine KI, die Befehle ausführen und im Netz nachlesen kann
- zehn echte Aufgaben von sich selbst, zu denen man die richtige Antwort kennt

Die zehn Aufgaben sind wichtiger als jede Rangliste.

### Der Auftrag

Der Auftrag ist aus dem abgeleitet, was bei mir heute läuft. Am Stück erprobt habe ich ihn nicht.

```prompt
Richte mir lokale Sprachmodelle ein und finde heraus, welches auf diesem Rechner für meine Aufgaben taugt. Frag mich, bevor du etwas installierst oder mehr als 10 GB herunterlädst.

Bestandsaufnahme
- Ermittle Grafikkarte, Grafikspeicher, Arbeitsspeicher und freien Platz.
- Lies die aktuelle Dokumentation von Ollama. Modellnamen, Variablen und Voreinstellungen nennst du nur mit Fundstelle. Was du dort nicht findest, gibt es für uns nicht.

Auswahl
- Schlag mir höchstens drei Modelle vor, die mit der nötigen Kontextlänge ganz in den Grafikspeicher passen. Bei Modellen mit mehreren Experten zählen alle Parameter und nicht nur die aktiven.

Einrichten
- Setze die Kontextlänge je Modell ausdrücklich, passend zu meinen Aufgaben. Kein gemeinsamer Wert für alle.
- Prüfe mit ollama ps, welche Länge wirklich gilt und ob das Modell ganz auf der Grafikkarte läuft.
- Der Dienst ist nur auf diesem Rechner erreichbar.

Vergleichen
- Lass jedes Modell meine zehn Aufgaben je dreimal lösen.
- Miss Zeit, Token je Sekunde und belegten Speicher.
- Zeig mir die Antworten ohne Modellnamen nebeneinander. Ich bewerte, du zählst.
- Eine leere oder abgeschnittene Antwort ist ein Fehler, auch wenn der Aufruf erfolgreich war.

Danach
- Lösche, was verloren hat.
- Schreib auf eine Seite: Modell, Kontextlänge, Messwerte, Versionen von Ollama und Treiber.
```

### Die Reihenfolge

1. Die zehn Aufgaben zusammensuchen.
2. Ein kleines Modell zum Laufen bringen und mit `ollama ps` nachsehen.
3. Zwei weitere dazunehmen und vergleichen.
4. Erst danach andere Programme anschließen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Lange Texte wurden stillschweigend abgeschnitten | die Voreinstellung für die Kontextlänge war zu klein | je Modell setzen und nachsehen |
| Ein Wert für alle Modelle war für manche falsch | ein Pauschalwert in der Konfiguration | je Modell |
| Einstellungen ohne jede Wirkung | die Variablennamen gab es nicht | nur mit Fundstelle |
| Ein Modell war „klein“ und passte trotzdem nicht | nur die aktiven Parameter gezählt | alle zählen |
| Nach einem Systemupdate stürzte Ollama ab | eine neue Fassung der AMD-Bibliotheken | Versionen notieren |

### Die Prüfliste

- `ollama ps` zeigt „100% GPU“ und die gewünschte Kontextlänge.
- Eine Frage zum letzten Absatz eines langen Textes wird richtig beantwortet, eine zum ersten auch.
- Ohne Internet läuft alles weiter.
- Von einem anderen Gerät im Netz ist der Dienst nicht erreichbar, außer man will das.

### Was es nicht kann

An die großen Modelle aus dem Netz kommt nichts davon heran. Die Modellnamen in diesem Beitrag sind vom April 2026 und schon wieder älter. Der Auftrag fragt deshalb nach und nennt keine.
