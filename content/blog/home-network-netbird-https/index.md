---
title: "Von unterwegs auf den Heimserver, ohne offenen Port"
date: 2026-12-25T12:01:00+01:00
draft: false
description: "Mein Heimserver hat echte Zertifikate und ist von unterwegs erreichbar, ohne dass am Router ein Port offen steht. Mit Auftrag zum Nachbauen."
tags: ["netbird", "wireguard", "https", "caddy", "lets-encrypt", "self-hosting", "homelab"]
featured_image: ""
toc: true
categories: ["Server und Netz"]
---

Zu Hause steht ein kleiner Server mit meinen Dokumenten, meinen Repositories und einer eigenen Suche. Bis vor ein paar Tagen hatte er zwei Macken: Der Browser warnte bei jeder Seite, und unterwegs kam ich nicht heran.

<!--more-->

Beides ist erledigt, und am Router ist dafür kein Port offen.

## Zwei getrennte Fragen

Man wirft das leicht zusammen, dabei hat es wenig miteinander zu tun.

- **Zertifikate** sorgen dafür, dass der Browser dem Server glaubt. Das nützt auch, wenn man nie das Haus verlässt.
- **Das private Netz** sorgt dafür, dass man den Server von außen überhaupt findet.

Die Zertifikate kamen am 20. Dezember, das Netz vier Tage später, und am 25. Dezember kam ich zum ersten Mal aus einem fremden Netz an den Server. Die Reihenfolge war gut, weil jeder Schritt für sich fertig war.

## Echte Zertifikate ohne offenen Port

Let’s Encrypt will wissen, ob einem ein Name gehört, und prüft das üblicherweise über eine Webseite. Dafür müsste der Server aus dem Internet erreichbar sein, was bei mir gar nicht geht, weil mein Anbieter mir keine eigene öffentliche Adresse gibt. Es klappt aber auch über DNS: Man legt kurz einen Eintrag an, den nur der Besitzer anlegen kann.

Weil mein Domain-Anbieter dafür keine passende Schnittstelle hat, führt der Umweg über einen kostenlosen Namen bei [DuckDNS](https://www.duckdns.org/), auf den ich mit einem dauerhaften Verweis zeige. [Caddy](https://caddyserver.com/) holt die Zertifikate, erneuert sie und verteilt die Anfragen an die einzelnen Dienste.

```mermaid
flowchart TD
    A[Laptop zu Hause] --> C[Caddy auf dem Heimserver]
    B[Laptop unterwegs] --> N[NetBird, verschlüsselt]
    N --> C
    C --> D[Dokumente]
    C --> E[Repositories]
    C --> F[Suche]
    C -. holt Zertifikate über DNS .-> L[Let’s Encrypt]
```

Eine Hürde ist die FRITZ!Box, denn sie verwirft DNS-Antworten, die auf Adressen im eigenen Netz zeigen. Das ist ein sinnvoller Schutz, und man kann einzelne Namen davon ausnehmen.

## Ein Netz über dem Netz

[NetBird](https://netbird.io/) verbindet Geräte über WireGuard, als stünden sie im selben Raum. Die Geräte finden sich über einen Verwaltungsdienst, den man selbst betreiben kann. Meiner läuft auf einem gemieteten Server.

Wenn die direkte Verbindung nicht klappt, läuft der Verkehr über eine Zwischenstation, wobei der Inhalt verschlüsselt bleibt. So war es auch bei meinem ersten Test aus einem fremden Netz.

Drei Entscheidungen würde ich wieder so treffen:

1. **Keine Regel „jeder darf alles“.** NetBird legt sie bei der Einrichtung an, ich habe sie gelöscht. Erlaubt ist nur, was ich brauche.
2. **Der Heimserver hat zusätzlich eine eigene Sperre.** Über das private Netz sind dort nur die Ports für Webseiten und SSH offen, egal was die Verwaltung erlaubt.
3. **Der Laptop nimmt nichts an.** Er baut Verbindungen auf, aber niemand kommt zu ihm.

## Ein Name zu viel

Der Test unterwegs scheiterte zuerst. Die Namen ließen sich nicht auflösen, obwohl NetBird verbunden war.

Mein Heimname ist ja nur ein Verweis auf den Namen bei DuckDNS. Für den ersten fragte der Laptop über NetBird, für den zweiten den Router vor Ort, und weil auch das eine FRITZ!Box war, verwarf sie die Antwort. Es geht, seit auch der zweite Name über NetBird aufgelöst wird.

Darauf wäre ich zu Hause nie gekommen, denn dort lief alles.

## Mit einer KI nachbauen

### Was man braucht

- einen Rechner zu Hause, der immer läuft, mit Linux und Docker
- eine eigene Domain
- für die Verwaltung entweder einen kleinen gemieteten Server oder ein Konto bei NetBird
- eine KI, die auf den Rechnern Befehle ausführen kann
- einen Zugang zum Heimserver, der auch dann geht, wenn etwas schiefläuft, notfalls Tastatur und Monitor

Ohne gemieteten Server geht es auch. NetBird bietet die Verwaltung als Dienst an, für wenige Geräte kostenlos.

### Der Auftrag

Er ist aus der fertigen Einrichtung abgeleitet und so nicht am Stück erprobt.

```prompt
Hilf mir, die Webdienste auf meinem Heimserver mit gültigen Zertifikaten zu versehen und von unterwegs erreichbar zu machen. Am Router wird kein Port geöffnet. Arbeite in zwei Teilen und fang mit dem zweiten erst an, wenn der erste eine Woche läuft.

Regeln
- Lies zuerst die aktuelle Dokumentation von Caddy und NetBird und nenn mir die Versionen.
- Schreib vor jeder Änderung auf, wie man sie zurücknimmt. Sichere Konfigurationen mit Datum.
- Schlüssel und Passwörter gebe ich selbst ein. Sie stehen nie im Chat, in einem Befehl oder in einem Repository.
- Was ich beim Anbieter oder am Router klicken muss, gibst du mir als kurze Liste.

Teil 1, Zertifikate im Heimnetz
- Caddy steht vor allen Diensten und holt Zertifikate über die DNS-Prüfung. Bietet mein Domain-Anbieter keine Schnittstelle, schlag mir einen Verweis auf einen Dienst vor, der eine hat.
- Benutze zuerst die Testumgebung von Let’s Encrypt und erst danach die echte.
- Leg einen CAA-Eintrag an, der Zertifikate auf mein eigenes Konto beschränkt, und prüfe mit einem fremden Testkonto, dass er wirkt.
- Prüfe, ob der Router private Adressen in DNS-Antworten verwirft, und nenn mir die nötigen Ausnahmen.
- Stell in jedem Dienst die eigene Adresse um. Danach prüfst du Anmeldung, Hochladen und bei Git das Übertragen.

Teil 2, privates Netz
- Richte NetBird ein. Das Verwalterkonto bekommt einen zweiten Faktor.
- Lösch die Standardregel, die allen alles erlaubt. Schreib für jedes Gerät auf, wer es auf welchem Port erreichen darf.
- Auf dem Heimserver begrenzt zusätzlich eine eigene Firewall-Regel, was über das private Netz ankommt.
- Tragbare Geräte nehmen keine eingehenden Verbindungen an.
- Lass die Heimnamen über NetBird auflösen. Zeigt ein Name nur auf einen anderen Namen, muss der auch dabei sein.
- Richte eine nächtliche Sicherung der Verwaltung ein und probiere aus, sie zurückzuspielen.

Testen
- Zu Hause mit und ohne NetBird.
- Aus einem wirklich fremden Netz: alle Seiten mit gültigem Zertifikat, SSH, Git.
- Prüfe, dass alle anderen Ports zu sind.
- Starte Heimserver und Router neu und sieh nach, ob sich alles von allein wieder verbindet.
```

### Die Reihenfolge

1. Sicherungen prüfen.
2. Ein Dienst mit Testzertifikat, dann mit einem echten.
3. Die übrigen Dienste.
4. NetBird mit zwei Geräten.
5. Der Test bei Freunden oder über das Telefon.
6. Sicherung und Updates.

### Fehler, die man sich sparen kann

| Was schiefging | Woran es lag | Was im Auftrag dagegen steht |
|---|---|---|
| Unterwegs keine Namensauflösung | der Verweis auf den zweiten Namen fehlte in NetBird | beide Namen auflösen |
| `fritz.box` öffnete plötzlich eine Seite im Internet | der Rechner war kurz auf einen fremden DNS-Server ausgewichen und hatte sich die Antwort gemerkt | Namen mit und ohne NetBird prüfen |
| Ein Gerät fand den Server nach einer DNS-Änderung nicht | der Router lieferte noch die alte Adresse | Router neu starten, dann prüfen |

### Die Prüfliste

- Kein Browser warnt mehr.
- Am Router steht keine Portfreigabe.
- Mit ausgeschaltetem NetBird ist unterwegs nichts zu erreichen.
- Ein Port, der nicht erlaubt ist, antwortet auch über NetBird nicht.
- Nach einem Neustart läuft alles wieder.
- Die Sicherung ließ sich zurückspielen.

### Was es nicht kann

Fällt der Verwaltungsdienst aus, finden sich neue Geräte nicht mehr. Bestehende Verbindungen laufen nach meinem Verständnis eine Weile weiter, ausprobiert habe ich das nicht.

Ein privates Netz ersetzt außerdem keine Passwörter. Wer ein angemeldetes Gerät in der Hand hat, steht praktisch im Flur.
