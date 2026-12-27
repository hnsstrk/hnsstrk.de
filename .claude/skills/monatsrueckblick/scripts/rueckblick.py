#!/usr/bin/env python3
"""Daten für einen Monatsrückblick aus Taskwarrior.

  rueckblick.py zahlen 2026-12                 Bilanz des Monats
  rueckblick.py chart  2026-12                 schreibt burndown.json in den Beitrag
  rueckblick.py liste  2026-12 [--zeitung]     erledigte Aufgaben mit letzter Anmerkung
  rueckblick.py ...    2026-02..2026-06        mehrere Monate zusammen, Balken je Woche

Private Projekte bleiben immer draußen. Aus dem Wurzelordner des Repositorys starten.
"""
import argparse
import calendar
import json
import subprocess
import sys
from collections import Counter
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

PRIVATE = ("haushalt", "gesundheit", "arbeit", "laufbahn", "obsidian.journal")
NEWSPAPER = "news-hnsstrk"
MONTHS = ["", "Januar", "Februar", "März", "April", "Mai", "Juni", "Juli",
          "August", "September", "Oktober", "November", "Dezember"]


def local_day(stamp):
    parsed = datetime.strptime(stamp, "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc)
    return parsed.astimezone().date()


def load_tasks():
    run = subprocess.run(["task", "rc.gc=off", "rc.recurrence=off", "rc.verbose=nothing", "export"],
                         capture_output=True, text=True, check=True)
    tasks = []
    for raw in json.loads(run.stdout):
        project = raw.get("project", "")
        if raw["status"] == "recurring" or project.startswith(PRIVATE):
            continue
        notes = [a.get("description", "") for a in raw.get("annotations", [])]
        tasks.append({
            "entry": local_day(raw["entry"]),
            "end": local_day(raw["end"]) if raw.get("end") else None,
            "status": raw["status"],
            "project": project,
            "text": raw.get("description", "?"),
            "note": notes[-1] if notes else "",
        })
    return tasks


def parse_period(text, tasks):
    first, _, last = text.partition("..")
    last = last or first
    y1, m1 = map(int, first.split("-"))
    y2, m2 = map(int, last.split("-"))
    start = max(date(y1, m1, 1), min(t["entry"] for t in tasks))
    end = date(y2, m2, calendar.monthrange(y2, m2)[1])
    name = MONTHS[m1].lower().replace("ä", "ae")
    if first != last:
        name += "-bis-" + MONTHS[m2].lower().replace("ä", "ae")
    return start, end, f"rueckblick-{name}-{y2}", first != last


def open_on(tasks, day):
    return sum(t["entry"] <= day and (t["end"] is None or t["end"] > day) for t in tasks)


def movement(tasks, a, b):
    ended = Counter(t["status"] for t in tasks if t["end"] and a <= t["end"] <= b)
    return {"new": sum(a <= t["entry"] <= b for t in tasks),
            "done": ended["completed"], "dropped": ended["deleted"]}


def day_label(day):
    return f"{day.day}. {MONTHS[day.month]}"


def build_chart(tasks, start, end, weekly):
    today = min(end, date.today())
    slots = (end - start).days + 1
    days = [start + timedelta(i) for i in range(slots)]
    stock = [{"label": day_label(d), "value": open_on(tasks, d)} for d in days if d <= today]
    moves, ticks = [], []
    i = 0
    while i < slots and days[i] <= today:
        span = min(7 - days[i].weekday(), slots - i) if weekly else 1
        last = days[i + span - 1]
        label = day_label(days[i]) + (f" bis {day_label(last)}" if span > 1 else "")
        moves.append({"label": label, "at": i, "span": span, **movement(tasks, days[i], last)})
        i += span
    if weekly:
        ticks = [{"at": k, "label": MONTHS[d.month] if d.day == 1 else ""}
                 for k, d in enumerate(days) if d.day == 1 or k == 0]
    else:
        ticks = [{"at": k - 1, "label": f"{k}."} for k in (1, 8, 15, 22, 29) if k <= slots]
    total = movement(tasks, start, today)
    before = open_on(tasks, start - timedelta(1))
    if before + total["new"] - total["done"] - total["dropped"] != stock[-1]["value"]:
        sys.exit("Bilanz geht nicht auf: Bestand, Zugang und Abgang passen nicht zusammen.")
    return {"by": "week" if weekly else "day", "slots": slots, "ticks": ticks,
            "open": stock, "moves": moves}


def write_chart(chart, path):
    def rows(items):
        return "[\n" + ",\n".join("    " + json.dumps(x, ensure_ascii=False) for x in items) + "\n  ]"
    path.write_text('{\n  "by": "%s",\n  "slots": %d,\n  "ticks": %s,\n  "open": %s,\n  "moves": %s\n}\n' % (
        chart["by"], chart["slots"], rows(chart["ticks"]), rows(chart["open"]), rows(chart["moves"])),
        encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("befehl", choices=["zahlen", "chart", "liste"])
    parser.add_argument("zeitraum", help="2026-12 oder 2026-02..2026-06")
    parser.add_argument("--zeitung", action="store_true", help="liste: nur Aufgaben der Zeitung")
    parser.add_argument("--breite", type=int, default=300, help="liste: Zeichen je Anmerkung")
    args = parser.parse_args()

    tasks = load_tasks()
    start, end, slug, weekly = parse_period(args.zeitraum, tasks)
    if start > date.today():
        sys.exit("Der Zeitraum liegt in der Zukunft.")
    today = min(end, date.today())

    if args.befehl == "chart":
        folder = Path("content/blog") / slug
        if not folder.is_dir():
            sys.exit(f"{folder} fehlt. Erst anlegen: hugo new content blog/{slug}")
        write_chart(build_chart(tasks, start, end, weekly), folder / "burndown.json")
        print(folder / "burndown.json")
        return

    finished = [t for t in tasks if t["status"] == "completed" and t["end"] and start <= t["end"] <= today]
    if args.befehl == "liste":
        for t in sorted(finished, key=lambda t: (t["end"], t["project"])):
            if (NEWSPAPER in t["project"]) == args.zeitung:
                print(f'{t["end"]} | {t["project"] or "ohne Projekt"} | {t["text"]}')
                if t["note"]:
                    print("    " + t["note"][:args.breite].replace("\n", " "))
        return

    total = movement(tasks, start, today)
    stock = [(open_on(tasks, start + timedelta(i)), start + timedelta(i)) for i in range((today - start).days + 1)]
    peak = max(stock, key=lambda s: s[0])
    print(f"Beitrag:    content/blog/{slug}/")
    print(f"Zeitraum:   {day_label(start)} bis {day_label(today)}" + ("" if today == end else " (Monat läuft noch)"))
    print(f"Offen:      {open_on(tasks, start - timedelta(1))} vorher, {stock[-1][0]} am Ende, höchstens {peak[0]} am {day_label(peak[1])}")
    print(f"Bewegung:   {total['new']} neu, {total['done']} erledigt, {total['dropped']} gestrichen")
    print(f"Zeitung:    {sum(NEWSPAPER in t['project'] for t in finished)} der erledigten Aufgaben")
    busiest = Counter(t["end"] for t in finished).most_common(3)
    print("Spitzen:    " + ", ".join(f"{day_label(d)} ({n})" for d, n in busiest))
    print("Projekte:   " + ", ".join(f"{p or 'ohne Projekt'} {n}" for p, n in Counter(t["project"] for t in finished).most_common(15)))


if __name__ == "__main__":
    main()
