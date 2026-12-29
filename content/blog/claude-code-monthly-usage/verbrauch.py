#!/usr/bin/env python3
"""Zählt je Monat, was Claude Code auf diesem Rechner verbraucht hat. Liest nur Zählwerte, sendet nichts."""
import collections, json, pathlib

# USD je Million Token, Stand 29.12.2026: Eingabe, Cache 5 min, Cache 1 h, Cache lesen, Ausgabe
PRICES = {
    "fable": (8, 10, 16, 0.20, 40),
    "opus": (4, 5, 8, 0.20, 20),
    "sonnet": (2, 2.50, 4, 0.10, 10),
    "haiku": (0.10, 0.125, 0.20, 0.01, 0.50),
}

requests = {}
for file in pathlib.Path.home().glob(".claude/projects/**/*.jsonl"):
    for line in file.open(encoding="utf-8", errors="replace"):
        if '"usage"' not in line:
            continue
        try:
            entry = json.loads(line)
        except ValueError:
            continue
        if entry.get("type") != "assistant":
            continue
        message = entry.get("message", {})
        usage = message.get("usage") or {}
        family = next((f for f in PRICES if f in message.get("model", "")), None)
        if not family:
            continue
        written = usage.get("cache_creation_input_tokens") or 0
        hour = (usage.get("cache_creation") or {}).get("ephemeral_1h_input_tokens") or 0
        counts = (usage.get("input_tokens") or 0, written - hour, hour,
                  usage.get("cache_read_input_tokens") or 0, usage.get("output_tokens") or 0)
        # Dieselbe Antwort steht in mehreren Zeilen. Es zählt nur die mit der größten Ausgabe.
        key = (message.get("id"), entry.get("requestId"))
        if key not in requests or counts[4] > requests[key][2][4]:
            requests[key] = (entry["timestamp"][:7], family, counts)

months = collections.defaultdict(lambda: [0, 0, 0, 0.0])
for month, family, counts in requests.values():
    row = months[month]
    row[0] += sum(counts)
    row[1] += counts[3]
    row[2] += counts[4]
    row[3] += sum(c * p for c, p in zip(counts, PRICES[family])) / 1e6

print("Monat     Mio. Token        Cache   Ausgabe   USD Liste")
for month, (total, cache, output, cost) in sorted(months.items()):
    print(f"{month} {total / 1e6:12,.1f} {cache / total:12.0%} {output / 1e6:9,.1f} {cost:11,.0f}")
