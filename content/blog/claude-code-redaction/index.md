---
title: "Passwörter vor Claude Code schwärzen"
date: 2026-12-27T12:01:50+01:00
draft: false
description: "Ein kleiner Mod für Claude Code schwärzt Schlüssel und Passwörter, bevor das Modell sie liest. Mit dem ganzen Code zum Kopieren."
tags: ["claude-code", "sicherheit", "hook", "typescript", "datenschutz"]
categories: ["KI und Technik"]
series: ["Claude Code"]
featured_image: "diener-schwaerzt.webp"
---

Wer Claude Code einen Fehler in einer Konfiguration suchen lässt, lässt es die Konfiguration lesen. Dort stehen dann oft auch Passwörter und Schlüssel. Was Claude Code liest, geht an den Anbieter des Modells und bleibt außerdem im Verlauf auf der eigenen Platte liegen.

Eine Regel in der `CLAUDE.md` hilft da nur begrenzt. Sie kann verlangen, dass Claude keine Schlüssel ausgibt. Ob in einer Ausgabe einer steckt, weiß das Modell aber erst, wenn es sie gelesen hat.

Bei mir sitzt deshalb seit Oktober ein Filter dazwischen. Hier hat Claude Code eine Datei mit erfundenen Werten gelesen, und das kam beim Modell an:

```text
PORT=8080
SHOP_URL=https://shop.example
SHOP_API_KEY=[redigiert: Wert von SHOP_API_KEY, 32 Zeichen]
DB_PASSWORD=[redigiert: Wert von DB_PASSWORD, 22 Zeichen]
DEBUG=false
```

Zum Arbeiten reicht das meistens. Claude sieht, dass der Schlüssel gesetzt ist und wie lang er ist.

![Modellfigur eines Dieners im Frack, die am Stehpult mit Pinsel und Tinte einzelne Zeilen eines Briefs schwarz übermalt](diener-schwaerzt.webp "Der Diener aus der Eingangshalle beim Schwärzen, erzeugt mit Nano Banana 3")

## Davor und danach

Es gibt zwei Stellen, an denen man eingreifen kann, und ich benutze beide:

- **Vor dem Lauf** prüft ein Hook den Befehl. `cat ~/.ssh/id_ed25519` oder `printenv` weist er ab, dann wird gar nichts gelesen.
- **Nach dem Lauf** prüft der Filter die Ausgabe. Er ersetzt, was wie ein Schlüssel oder Passwort aussieht, und lässt den Rest stehen.

Der Hook sieht nur Befehle und Dateinamen. Dass in einer harmlos benannten Datei ein Passwort steht, kann er nicht wissen. Der Filter sieht den Inhalt, braucht aber eine typische Form oder einen Namen, an dem er einen Schlüssel erkennt.

Claude Code kann einzelne Dateien auch selbst sperren, mit `deny`-Regeln in den Einstellungen. Damit würde ich anfangen, denn dafür braucht man keinen eigenen Code.

## Der Filter

Der Filter ist ein Mod, also ein Plugin aus TypeScript-Funktionen, das in der laufenden Sitzung mitläuft. Er hängt an jedem Werkzeugaufruf, auch an denen der Subagenten und der angeschlossenen Dienste. Gekürzt sieht das so aus:

```ts
on('tool.call', async ($, e, next) => {
  const ran = await next(e)                 // das Werkzeug läuft
  return filter(ran, e.tool, hits) ?? ran   // ohne Treffer bleibt alles, wie es ist
}).catch(async () => ({ deny: HELD }))      // bei einem Fehler wird nichts durchgelassen
```

Gesucht wird nur mit Mustern auf dem eigenen Rechner, ein Modell ist nicht beteiligt. Der Filter findet drei Sorten von Werten:

- Schlüssel mit fester Form. Viele Dienste geben ihnen einen eindeutigen Anfang, etwa `ghp_` bei GitHub oder `AKIA` bei AWS.
- Werte hinter einem Namen wie `API_KEY`, `client_secret` oder `password`, ob in einer `.env`, in JSON, YAML oder XML.
- Werte an einer festen Stelle, etwa das Passwort in einer Adresse, hinter `curl -u` oder in einer `.netrc`.

Schwieriger als das Finden ist das Weglassen. `primary_key` und `nextPageToken` tragen `key` und `token` im Namen und sind trotzdem harmlos, und `changeme` steht in vielen Anleitungen als Platzhalter. In einer Messung an 2.398 Dateien ohne echte Geheimnisse blieben 17 Treffer übrig. Alle waren erfundene Beispiele aus fremden Testdateien und Anleitungen.

Gebremst wird Claude Code davon kaum. Für 20 KB Text braucht der Filter bei mir rund 3 Millisekunden, für 2 MB etwa 0,3 Sekunden.

### Was erst beim Benutzen auffällt

Der Ersatztext darf nicht zurück in die Datei. Claude liest eine Konfiguration, ändert eine Zeile und schreibt sie wieder. Steht darin `[redigiert: …]`, ist der echte Wert weg. Der Filter lehnt solche Schreibvorgänge deshalb ab, außer bei Markdown.

Nicht jedes Ergebnis lässt sich umschreiben. Bei `Bash` und `Read` tauscht der Filter den Text aus. Bei allen anderen Werkzeugen lehnt er das Ergebnis ab und legt die geschwärzte Fassung in die Begründung. Dort steht auch, dass das Werkzeug schon gelaufen ist, damit Claude den Aufruf nicht wiederholt.

Und der Filter schwärzt auch seinen eigenen Quelltext. In einem Kommentar stand ein Beispiel mit einem Passwort in XML, und beim Lesen fehlte dann genau diese Stelle. In der Fassung unten sind die Beispiele umformuliert.

## Der Code zum Kopieren

Ein Mod ist ein Ordner, in diesem Fall mit vier Dateien:

```text
secret-filter/
├── .claude-plugin/
│   └── plugin.json
└── hooks/
    ├── hooks.json
    ├── redact.ts
    └── register.ts
```

Die beiden JSON-Dateien sind kurz:

```prompt {title=".claude-plugin/plugin.json"}
{
  "name": "secret-filter",
  "version": "1.0.0",
  "description": "Ersetzt Schlüssel, Tokens und Passwörter in Werkzeugergebnissen, bevor das Modell sie liest."
}
```

```prompt {title="hooks/hooks.json"}
{ "modules": ["./register.ts"] }
```

`register.ts` hängt den Filter in Claude Code ein ([als Datei](register.ts)):

{{< source "register.ts" "hooks/register.ts" >}}

In `redact.ts` stehen die Muster und alle Ausnahmen ([als Datei](redact.ts)):

{{< source "redact.ts" "hooks/redact.ts" >}}

Bei mir läuft fast dieselbe Mustererkennung. Dazu kommen dort ein paar Regeln für einzelne Programme, ein Schalter je Sitzung und eine Warnung in der Statuszeile, falls der Filter nicht geladen ist. Das alles hängt an meiner eigenen Einrichtung und fehlt hier.

Zuerst prüfen, dann laden:

```bash
claude plugin validate ~/.claude/mods/secret-filter
claude --plugin-dir ~/.claude/mods/secret-filter
```

Damit der Filter in jeder Sitzung mitläuft, steht der Pfad bei mir in `~/.claude/settings.json`:

```json
{
  "env": {
    "CLAUDE_CODE_PLUGIN_DIRS": "~/.claude/mods/secret-filter"
  }
}
```

Danach gehört ein Test dazu, und zwar mit erfundenen Werten. Also eine Datei wie die am Anfang schreiben, von Claude lesen lassen und nachsehen, ob die Werte fehlen.

{{< callout type="info" title="Stand Dezember 2026" >}}
Getestet mit Claude Code 2.1.358. Mods gibt es im Terminal seit Version 2.1.287, mehr dazu steht in der [Dokumentation](https://code.claude.com/docs/en/plugins/mods/overview). Der Code steht wie der übrige Code dieser Seite unter der MIT-Lizenz, ohne Gewähr.
{{< /callout >}}

## Mit einer KI nachbauen

Den Filter kann man kopieren. Der Hook davor hängt stärker davon ab, welche Dateien und Werkzeuge man selbst benutzt, deshalb steht hier ein Auftrag dafür. Er passt für jeden Agenten, der vor einem Werkzeugaufruf ein eigenes Skript starten kann.

### Was man braucht

- Claude Code oder einen anderen Agenten mit solchen Hooks
- Python 3
- eine Liste der Orte, an denen bei einem selbst Schlüssel liegen, nur die Orte, nicht die Werte

### Der Auftrag

Er ist aus meinem fertigen Hook abgeleitet und so nicht am Stück erprobt.

```prompt
Baue mir einen Hook, der verhindert, dass mein KI-Agent Geheimnisse in den Sitzungskontext liest. Er läuft vor jedem Werkzeugaufruf und entscheidet nur anhand von Befehl und Dateinamen.

Abweisen
- Lesen von Dateien, deren Name auf ein Geheimnis weist: .env, private SSH-Schlüssel, .pem, .key, .netrc, Namen mit token, secret, password, credential. Dazu diese Orte: [eigene Liste].
- Befehle, die Umgebungsvariablen ausgeben, etwa env ohne Programm und printenv.
- Befehle, die einen Passwortspeicher im Klartext auslesen.
- Schleifen und Platzhalter über Ordner, in denen Zugangsdaten liegen.
- Prüfe auch Befehle, die in Anführungszeichen an ssh oder bash -c übergeben werden.

Durchlassen
- Prüfungen ohne Inhalt: test -s, stat, wc -c, ls.
- Vorlagen wie .env.example, öffentliche Schlüssel, Quelltext und Notizen.
- Eine Befehlsersetzung, deren Ausgabe nur an ein anderes Programm geht.

Regeln
- Nur Python-Standardbibliothek, ein Skript.
- Lies in der Dokumentation meines Agenten nach, mit welchem Rückgabewert ein Hook sperrt. Bei unlesbarer Eingabe und bei eigenen Fehlern wird gesperrt.
- Die Meldung nennt den Grund und einen erlaubten Weg.
- Öffne keine meiner echten Geheimnis-Dateien, auch nicht zum Testen. Alle Testwerte sind erfunden.

Vorgehen
- Schreib zuerst die Prüffälle, je zur Hälfte Sperren und Durchlassen, und zeig sie mir.
- Spiele danach die Befehle aus meinen alten Sitzungen durch den Hook. Gib nur Zahlen und die Art der Treffer aus, keine Inhalte.
- Trage den Hook erst ein, wenn ich zugestimmt habe.
```

### Die Reihenfolge

1. Die `deny`-Regeln in den Einstellungen setzen.
2. Den Filter kopieren und mit erfundenen Werten testen.
3. Den Hook bauen lassen und die Prüffälle selbst durchsehen.
4. Den Hook an alten Sitzungen messen und erst dann eintragen.
5. Nach jedem Update von Claude Code den Test mit den erfundenen Werten wiederholen.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Eine Notiz über den Filter wurde gesperrt | `Secret` stand im Dateinamen | Notizen und Quelltext durchlassen |
| Harmloser Python-Code wurde gesperrt | `os.environ` sah aus wie ein Dateiname | an alten Sitzungen messen |
| Eine Beispieldatei mit erfundenen Werten wurde gesperrt | Sie hieß `beispiel.env` | nichts, hier half nur ein anderer Name |

Zu Unrecht gesperrt hat der Hook also öfter. Von 113 Sperren im Dezember fallen mit der aktuellen Fassung 13 weg.

Strenger machen darf Claude den Hook inzwischen selbst. Lockerungen bereitet es nur vor, einspielen muss ich sie.

### Die Prüfliste

- Eine Datei mit erfundenen Werten kommt geschwärzt an, bei `Bash` und bei `Read`.
- Eine Konfiguration ohne Geheimnisse kommt unverändert an.
- Ein Text mit `[redigiert: …]` lässt sich nicht in eine Konfigurationsdatei schreiben.
- `printenv` wird abgewiesen, `test -s .env` nicht.
- Der Hook sperrt auch, wenn er eine unlesbare Eingabe bekommt.

### Was es nicht kann

Hook und Filter schützen vor Versehen. Wer Claude Code gezielt dazu bringen will, etwas zu verraten, findet einen Weg an Mustern vorbei.

Ein Schlüssel in unbekannter Form und ohne Namen daneben geht durch, ein kodierter ebenso. Auch was man selbst in die Eingabe tippt oder mit `@` anhängt, sieht der Filter nicht, denn das läuft über kein Werkzeug.

Am sichersten bleibt es, wenn der Agent an die Schlüssel gar nicht erst herankommt. Die beiden sind für die Fälle da, in denen das nicht geht.
