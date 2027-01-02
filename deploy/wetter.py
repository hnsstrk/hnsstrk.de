#!/usr/bin/env python3
"""Holt das Wetter in Bad Münstereifel von Open-Meteo und legt es als wetter.json ins Webverzeichnis.

Die Seite liest nur diese Datei, Besucher haben nie Kontakt zum Wetterdienst.
Läuft auf dem Server alle fünf Minuten per Cron unter `hans`. Gefragt wird der Dienst höchstens
alle 15 Minuten. Die übrigen Läufe legen die Datei wieder hin, falls sie fehlt.
"""
import json
import os
import pathlib
import sys
import time
import urllib.request

ZIEL = pathlib.Path(os.environ.get("WETTER_ZIEL", "/var/www/hnsstrk.de/wetter.json"))
ABLAGE = pathlib.Path(os.environ.get("WETTER_ABLAGE", pathlib.Path.home() / ".cache/hnsstrk-wetter.json"))
# ICON vom Deutschen Wetterdienst: Das Modell, das der Dienst sonst für diesen Ort wählt, meldet nie Gewitter
URL = (
    "https://api.open-meteo.com/v1/forecast?latitude=50.55&longitude=6.76&timeformat=unixtime&wind_speed_unit=kmh"
    "&current=temperature_2m,weather_code,cloud_cover,snow_depth,wind_speed_10m,wind_gusts_10m"
    "&hourly=precipitation&past_hours=1&forecast_hours=1&models=icon_seamless"
)


def schreiben(pfad, text):
    pfad.parent.mkdir(parents=True, exist_ok=True)
    neu = pfad.with_name(f".{pfad.name}.neu")
    neu.write_text(text, encoding="utf-8")
    neu.chmod(0o644)
    neu.replace(pfad)


def holen():
    with urllib.request.urlopen(URL, timeout=20) as antwort:
        daten = json.load(antwort)
    jetzt = daten["current"]
    return json.dumps(
        {
            "time": int(jetzt["time"]),
            "temp": round(jetzt["temperature_2m"]),
            "code": int(jetzt["weather_code"]),
            "clouds": round(jetzt["cloud_cover"]),
            "snow": round((jetzt["snow_depth"] or 0) * 100),
            "wind": round(jetzt["wind_speed_10m"]),
            "gust": round(jetzt["wind_gusts_10m"] or 0),
            # Regen der letzten Stunden, danach ist die Straße noch nass
            "wet": int(sum(mm or 0 for mm in daten["hourly"]["precipitation"]) >= 0.2),
        }
    )


alt = ABLAGE.stat().st_mtime if ABLAGE.exists() else 0
if time.time() - alt > 14 * 60:
    try:
        schreiben(ABLAGE, holen())
    except Exception as fehler:  # Alte Werte bleiben liegen, die Seite verwirft sie nach drei Stunden selbst
        print(f"Wetter nicht geholt: {fehler}", file=sys.stderr)
if ABLAGE.exists():
    text = ABLAGE.read_text(encoding="utf-8")
    if not ZIEL.exists() or ZIEL.read_text(encoding="utf-8") != text:
        schreiben(ZIEL, text)
