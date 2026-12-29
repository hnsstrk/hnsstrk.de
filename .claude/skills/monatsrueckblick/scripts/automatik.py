#!/usr/bin/env python3
"""Schreibt den Monatsrückblick ohne Zutun und veröffentlicht ihn.

  automatik.py lauf                 Vormonat schreiben, prüfen, veröffentlichen
  automatik.py probe [2026-12]      dasselbe ohne Commit und Push
  automatik.py material 2026-12     nur das Material zeigen, ohne Modell

Läuft als Hermes-Cron auf dem Heimserver. Die Standardausgabe geht als Nachricht an den Nutzer,
Einzelheiten jedes Laufs liegen unter ~/.local/state/monatsrueckblick/.

Zahlen, Diagramm, Themen und Zusammenbau kommen aus diesem Skript, das Modell schreibt nur die Punkte.
Themen sind die Beiträge des Monats und die großen Vorhaben im Arbeitsprotokoll. Was die Prüfung
beanstandet, wird einmal neu geschrieben. Bleibt zu wenig übrig, erscheint nichts.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request
from collections import Counter
from datetime import date, datetime, timedelta
from pathlib import Path

sys.dont_write_bytecode = True
import rueckblick as rb  # noqa: E402

SKILL = Path(__file__).resolve().parent.parent
REPO = SKILL.parents[2]
BLOG = REPO / "content/blog"
STATE = Path.home() / ".local/state/monatsrueckblick"
DEPLOY_KEY = Path.home() / ".ssh/hnsstrk_de_rueckblick"
GITHUB_HOSTS = Path.home() / ".local/share/monatsrueckblick/github_hosts"  # Serverschlüssel aus api.github.com/meta
PUSH_URL = "git@github.com:hnsstrk/hnsstrk.de.git"
SITE = "https://hnsstrk.de"

# Nur diese Projekte liefern Stoff für den Text. Alles andere wird gemeldet, nicht beschrieben.
ALLOWED = ("project", "claude-code", "computer", "obsidian", "fvtt", "rpg", "denkzettel", "hermes")
NEWSPAPER_POST = "self-checking-newspaper"
EXAMPLES = ("rueckblick-november-2026", "rueckblick-august-2026")
FIXED_TAGS = ["rückblick", "taskwarrior", "projekte"]
MIN_POINTS = 6
MIN_ENTRIES = 5        # ab so vielen Einträgen im Protokoll ist ein Vorhaben ein Thema
NEWSPAPER_ROOM = "Nachrichten"
NEWSPAPER_ENTRY = r"(Zeitung|news|Lage|Wochenblatt|ISW|Register)"

# Gilt für jeden fertigen Textteil, unabhängig vom Urteil des Modells.
FORBIDDEN_OUTPUT = [
    (r"\b[0-2]?\d[:.][0-5]\d\s*Uhr\b|\b[0-2]?\d:[0-5]\d\b|\b\d{1,2}\s+Uhr\b", "Uhrzeit"),
    (r"\b\d{1,3}(\.\d{1,3}){3}\b|\bvmd\d+|fritz\.box|\blocalhost\b", "Rechneradresse"),
    (r"https?://|www\.", "fremder Link"),
    (r"(^|[\s(`])(~|/home|/usr|/etc|/opt)/", "Pfad"),
    (r"\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b", "Kennung"),
    (r"\b\d+\s+(der\s+|erledigten?\s+|offenen?\s+)*\w*[Aa]ufgaben\b", "Aufgabenzahl"),
    (r"<|\{\{|!\[", "Auszeichnung"),
    (r"\b(nicht|un) ?belegt\b|\blaut (Protokoll|Material|Beitrag)", "Rede über Belege"),
]


class Abort(Exception):
    """Abbruch mit einer Meldung, die der Nutzer versteht."""


def run(*cmd, cwd=REPO, timeout=300, env=None):
    done = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=timeout,
                          stdin=subprocess.DEVNULL, env={**os.environ, **(env or {})})
    if done.returncode:
        raise Abort(f"„{' '.join(cmd[:3])}“ ist fehlgeschlagen: {(done.stderr or done.stdout).strip()[-300:]}")
    return done.stdout


# --- private Liste ---------------------------------------------------------------------------

def find_vault():
    override = os.environ.get("OBSIDIAN_VAULT_PATH")
    roots = [Path(override)] if override else [
        Path.home() / "Meine Ablage/Vault Obsidian",
        *Path.home().glob("Insync/*/Google Drive/Vault Obsidian")]
    for root in roots:
        if (root / "Journal/Daily").is_dir():
            return root
    raise Abort("Der Vault ist nicht erreichbar.")


def load_private_list(vault):
    """Die Notiz hat vier Abschnitte: Sperrwörter, Ersetzungen und Themen als Codeblock, Zusatzregeln als Text."""
    path = vault / "Projekte/hnsstrk.de/Monatsrückblick Sperrliste.md"
    if not path.is_file():
        raise Abort("Die private Sperrliste im Vault fehlt.")
    text = path.read_text(encoding="utf-8")

    def section(name):
        hit = re.search(rf"^## {name}\n(.*?)(?=^## |\Z)", text, re.M | re.S)
        return hit[1] if hit else ""

    def block(name):
        hit = re.search(r"```\w*\n(.*?)```", section(name), re.S)
        return [line.strip() for line in hit[1].splitlines() if line.strip()] if hit else []

    words = block("Sperrwörter")
    if len(words) < 10:
        raise Abort("Die private Sperrliste im Vault ist leer oder unlesbar.")
    swaps = [tuple(part.strip() for part in line.split("=", 1)) for line in block("Ersetzungen") if "=" in line]
    topics, ignored = [], []
    for line in block("Themen"):
        label, _, names = line.partition("=")
        names = [n.strip().lower() for n in names.split(",") if n.strip()]
        label, _, room = (part.strip() for part in label.partition("|"))
        if label == "ignorieren":
            ignored += names
        elif names and room:
            topics.append({"label": label, "room": room, "names": names})
        else:
            raise Abort(f"In der Liste der Themen im Vault ist eine Zeile unvollständig: {line}")
    if not topics:
        raise Abort("Die Liste der Themen im Vault ist leer oder unlesbar.")
    try:
        return (re.compile("|".join(f"(?:{w})" for w in words), re.I), swaps, section("Zusatzregeln").strip(),
                topics, ignored)
    except re.error as error:
        raise Abort(f"Die private Sperrliste enthält einen Fehler: {error}")


# --- Material --------------------------------------------------------------------------------

def make_cleaner(swaps):
    def clean(text, limit):
        text = re.sub(r"https?://\S+", "", text)
        text = re.sub(r"\b\d{1,3}(\.\d{1,3}){3}\b", "", text)
        text = re.sub(r"\b[0-9a-f]{8}(-[0-9a-f]{4}){0,3}(-[0-9a-f]{12})?\b", "", text)
        text = re.sub(r"\b(?=[0-9a-f]*\d)(?=[0-9a-f]*[a-f])[0-9a-f]{7,40}\b", "", text)
        text = re.sub(r"\b[0-2]?\d:[0-5]\d( Uhr)?\b", "", text)
        for old, new in swaps:
            text = re.sub(rf"\b{old}\b", new, text, flags=re.I)
        return re.sub(r"\s+", " ", text).strip()[:limit]
    return clean


def match_name(text, names):
    return any(re.match(rf"{re.escape(name)}(?![\w])", text) for name in names)


def read_journal(vault, start, end, blocked, clean):
    """Einträge als (Vorhaben, Zeile). Das Vorhaben ist der Teil des Titels vor dem Doppelpunkt."""
    entries, held_back, last_day = [], 0, None
    for offset in range((end - start).days + 1):
        day = start + timedelta(offset)
        path = vault / f"Journal/Daily/{day.year}/{day}.md"
        if not path.is_file():
            continue
        last_day = day
        _, found, protocol = path.read_text(encoding="utf-8").partition("## Claude Code Protokoll")
        for entry in re.split(r"(?=^### )", protocol, flags=re.M)[1:] if found else []:
            title = re.sub(r"^### [\d:]+\s*(?:\([^)]*\)\s*)?[—–-]\s*", "", entry.split("\n")[0])
            summary = re.search(r"\*\*Zusammenfassung:\*\*(.*)", entry)
            status = re.search(r"\*\*Status:\*\*(.*)", entry)
            body = summary[1] if summary else ""
            if blocked.search(title + " " + body):
                held_back += 1
                continue
            line = f"- [{day.day}.] {clean(title, 140)}"
            line += f": {clean(body, 330)}" if body else ""
            line += f" (Status: {clean(status[1], 45)})" if status else ""
            entries.append((title.partition(":")[0].strip().lower() if ":" in title else "", line))
    if last_day is None or (end - last_day).days > 3:
        raise Abort("Im Vault fehlen die letzten Tage des Monats. Läuft der Abgleich mit Google Drive?")
    return entries, held_back


def existing_posts():
    posts, collections = {}, set()
    for path in (BLOG.parent / "series").glob("*/_index.md"):
        text = path.read_text(encoding="utf-8")
        if re.search(r"^collection: *true", text, re.M):
            collections.add(re.search(r'^title: *"(.*)"', text, re.M)[1])
    for path in sorted(BLOG.glob("*/index.md")):
        head, _, body = path.read_text(encoding="utf-8").partition("\n---")
        if path.parent.name.startswith("rueckblick-") or not re.search(r"^draft: *false", head, re.M):
            continue

        def field(name):
            hit = re.search(rf'^{name}: *"?(.*?)"?$', head, re.M)
            return hit[1] if hit else ""

        def items(name):
            return re.findall(r'"([^"]+)"', field(name) + '"')
        posts[path.parent.name] = {
            "title": field("title"), "description": field("description"), "date": field("date")[:10],
            "series": (items("series") or [""])[0], "room": (items("categories") or ["Dies und das"])[0],
            "tags": [t.lower() for t in items("tags")], "body": body}
        # Sammlungen wie „Claude Code“ bündeln nur ein Thema, darin bleibt jeder Beitrag für sich
        if posts[path.parent.name]["series"] in collections:
            posts[path.parent.name]["series"] = ""
    return posts


def excerpt(body, start=2600, end=1400):
    """Anfang und Schluss des Beitrags, ohne den Teil zum Nachbauen. Ergebnisse stehen oft erst am Ende."""
    body = re.split(r"^#+ .*nachbauen.*$", body, maxsplit=1, flags=re.M | re.I)[0]
    body = re.sub(r"```.*?```|\{\{[<%].*?[%>]\}\}|<!--.*?-->|!\[[^\]]*\]\([^)]*\)|<[^>]+>", " ", body, flags=re.S)
    body = re.sub(r"\s+", " ", re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", body)).strip()
    return body if len(body) <= start + end else f"{body[:start]} […] {body[-end:]}"


def pick_topics(posts, journal, topics, ignored, start, end):
    """Legt die Themen fest: erst die Beiträge des Monats, dann große Vorhaben ohne eigenen Beitrag."""
    chosen = {}
    for slug, post in sorted(posts.items(), key=lambda x: (x[1]["date"], x[0])):
        if not str(start) <= post["date"] <= str(end):
            continue
        paper = post["room"] == NEWSPAPER_ROOM
        key = post["series"] if post["series"] and not paper else slug
        topic = chosen.setdefault(key, {"label": post["series"] if key != slug else post["title"],
                                        "room": post["room"], "posts": [], "names": set()})
        topic["posts"].append(slug)
        topic["names"] |= {post["series"].lower(), *post["tags"], slug} - {""}
    counts, unknown = Counter(), Counter()
    for name, _ in journal:
        if not name or re.match(NEWSPAPER_ENTRY, name, re.I) or match_name(name, ignored):
            continue
        entry = next((t for t in topics if match_name(name, t["names"])), None)
        if entry:
            counts[entry["label"]] += 1
        else:
            unknown[name] += 1
    for entry in topics:
        covered = [t for t in chosen.values() if t["posts"] and t["names"] & {entry["label"].lower(), *entry["names"]}]
        for topic in covered:
            topic.setdefault("entry", entry)
        if not covered and counts[entry["label"]] >= MIN_ENTRIES:
            chosen[entry["label"]] = {"label": entry["label"], "room": entry["room"], "posts": [], "entry": entry}
    ordered = {f"T{i}": topic for i, topic in enumerate(chosen.values(), 1)}
    return ordered, [f"{n} ({c})" for n, c in unknown.most_common() if c >= MIN_ENTRIES]


def describe(key, topic, posts, journal, task_lines):
    parts = [f'## {key}: {topic["label"]}']
    for slug in topic["posts"]:
        post = posts[slug]
        parts.append(f'Beitrag dazu: [{post["title"]}](/blog/{slug}/). {post["description"]}\nAuszug: {excerpt(post["body"])}')
    if "entry" in topic:
        names = topic["entry"]["names"]
        lines = [line for name, line in journal if name and match_name(name, names)]
        lines += [line for text, line in task_lines if any(re.search(rf"(?<!\w){re.escape(n)}(?!\w)", text) for n in names)]
        # Ohne eigenen Beitrag ist das Protokoll die einzige Quelle, sonst nur Ergänzung
        limit = 25 if topic["posts"] else 90
        parts.append("Aus dem Arbeitsprotokoll:\n" + "\n".join(lines[-limit:]))
    return "\n".join(parts)


def collect(tasks, start, end, vault, private, clean, posts):
    blocked, _, _, names, ignored = private
    finished = [t for t in tasks if t["status"] == "completed" and t["end"] and start <= t["end"] <= end]
    paper = [t for t in finished if rb.NEWSPAPER in t["project"]]
    other = [t for t in finished if rb.NEWSPAPER not in t["project"]]

    def allowed(t):
        return any(t["project"] == a or t["project"].startswith(a + ".") for a in ALLOWED)

    def line(t, note_limit):
        note = "" if not t["note"] or blocked.search(t["note"]) else f' — Ergebnis: {clean(t["note"], note_limit)}'
        return f'- [{t["end"].day}.] {clean(t["project"], 60)}: {clean(t["text"], 180)}{note}'

    total = rb.movement(tasks, start, end)
    stock = [(rb.open_on(tasks, start + timedelta(i)), start + timedelta(i)) for i in range((end - start).days + 1)]
    per_day, paper_day = Counter(t["end"] for t in finished), Counter(t["end"] for t in paper)
    top_day, top = max(per_day.items(), key=lambda x: (x[1], x[0]), default=(end, 0))
    facts = {**total, "before": rb.open_on(tasks, start - timedelta(1)), "after": stock[-1][0],
             "peak": max(stock, key=lambda s: s[0]), "top_day": top_day, "top": top,
             "paper": len(paper), "top_paper": paper_day[top_day], "quiet": sum(1 for i in range((end - start).days + 1)
                                               if not per_day[start + timedelta(i)])}
    fact_lines = [
        f'- Offen: {facts["before"]} vor dem Monat, {facts["after"]} am Ende, höchstens {facts["peak"][0]} am {rb.day_label(facts["peak"][1])}',
        f'- Erledigt: {total["done"]}, neu: {total["new"]}, gestrichen: {total["dropped"]}',
        f'- Stärkster Tag: {rb.day_label(top_day)} mit {top} erledigten Aufgaben, davon {paper_day[top_day]} für die Zeitung',
        f'- Tage ohne eine erledigte Aufgabe: {facts["quiet"]}']
    journal, held_back = read_journal(vault, start, end, blocked, clean)
    topics, unknown = pick_topics(posts, journal, names, ignored, start, end)
    task_lines = [((t["project"] + " " + t["text"]).lower(), line(t, 400)) for t in other
                  if allowed(t) and not blocked.search(t["text"])]
    paper_lines = [line(t, 160) for t in paper if not blocked.search(t["text"])]
    paper_lines += [text for name, text in journal if re.match(NEWSPAPER_ENTRY, name, re.I)]
    material = {
        "facts": "# Fakten zu den Zahlen\n\n" + "\n".join(fact_lines),
        "topics": {key: describe(key, topic, posts, journal, task_lines) for key, topic in topics.items()},
        "paper": "# Zeitung\n\n" + "\n".join(paper_lines) if paper else ""}
    notes = {"held_back": held_back, "unknown": unknown,
             "projects": sorted({t["project"] for t in other if t["project"] and not allowed(t)})}
    return material, topics, facts, notes


def show(material):
    return "\n\n".join([material["facts"], "# Themen", *material["topics"].values(), material["paper"]]) + "\n"


# --- Modell ----------------------------------------------------------------------------------

def ask(prompt, name, log):
    """Ein Aufruf ohne Werkzeuge, ohne Gedächtnis und ohne Projektregeln, mit dem Modell des Profils."""
    (log / f"{name}-auftrag.md").write_text(prompt, encoding="utf-8")
    for attempt in (1, 2):
        with tempfile.TemporaryDirectory() as empty:
            done = subprocess.run(
                ["hermes", "chat", "-Q", "--query-file", str(log / f"{name}-auftrag.md"), "--in", empty,
                 "-t", "todo", "--ignore-rules", "--reasoning", "high"],
                capture_output=True, text=True, timeout=600, stdin=subprocess.DEVNULL)
        (log / f"{name}-antwort-{attempt}.txt").write_text(done.stdout + "\n--\n" + done.stderr, encoding="utf-8")
        hit = re.search(r"\{.*\}", done.stdout, re.S)
        if done.returncode == 0 and hit:
            try:
                return json.loads(hit[0])
            except json.JSONDecodeError:
                pass
        time.sleep(5)
    raise Abort("Das Modell hat zweimal keine brauchbare Antwort geliefert.")


def plain(text):
    return re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)


def rule_break(text, posts, blocked, numbers_ok=False, published=""):
    """Harte Prüfung eines Textteils. Gibt den Grund zurück oder None.

    Ein Sperrwort ist erlaubt, wenn es im veröffentlichten Beitrag zum Thema selbst steht."""
    for target in re.findall(r"\]\(([^)]*)\)", text):
        hit = re.fullmatch(r"/blog/([a-z0-9-]+)/", target)
        if not hit or hit[1] not in posts:
            return "unbekannter Link"
    bare = plain(text)
    for pattern, reason in FORBIDDEN_OUTPUT:
        if reason == "Aufgabenzahl" and numbers_ok:
            continue
        if re.search(pattern, bare):
            return reason
    hits = [hit[0] for hit in blocked.finditer(bare) if hit[0].lower() not in published]
    return f"Sperrwort „{hits[0]}“" if hits else None


def read_point(raw):
    """Macht aus {"fett", "text"} eine Zeile, sonst ein leerer Text."""
    if not isinstance(raw, dict):
        return ""
    bold, text = str(raw.get("fett", "")).strip(" *"), str(raw.get("text", "")).strip()
    return f"**{bold}** {text}" if bold and text else ""


def review(parts, posts, blocked, published, rules, sources, name, log):
    """Feste Prüfung und Gegenlesen durch das Modell. Gibt {Teil: Grund} für alles Beanstandete zurück."""
    faults = {}
    for key, text in parts.items():
        reason = "leer" if not text else rule_break(
            text, posts, blocked, key in ("einstieg", "description"), published.get(key, ""))
        if reason:
            faults[key] = reason
    to_check = "\n".join(f"[{key}] {plain(text)}" for key, text in parts.items() if key not in faults)
    if not to_check:
        return faults
    prompt = (SKILL / "references/auftrag-kontrolle.md").read_text(encoding="utf-8")
    verdict = ask("\n\n".join([prompt, rules, "# Teile des Beitrags\n\n" + to_check, sources]), name, log)
    if not isinstance(verdict.get("streichen"), list):
        raise Abort("Die Prüfung hat kein verwertbares Ergebnis geliefert.")
    for item in verdict["streichen"]:
        key = str(item.get("nr", "")).strip("[] ")
        if key not in parts:
            raise Abort("Die Prüfung hat Teile beanstandet, die es nicht gibt.")
        faults[key] = f'{item.get("art", "")}: {item.get("grund", "")}'
    return faults


def write_parts(material, topics, posts, private, log):
    blocked, _, extra, _, _ = private
    refs = SKILL / "references"
    rules = (refs / "inhalt.md").read_text(encoding="utf-8") + (f"\n## Weitere Regeln\n\n{extra}\n" if extra else "")
    listing = "# Vorhandene Beiträge (Ordner | Titel | Beschreibung)\n\n" + "\n".join(
        f'- {slug} | {post["title"]} | {post["description"][:150]}' for slug, post in posts.items())
    examples = [BLOG / name / "index.md" for name in EXAMPLES]
    base = [(refs / "auftrag-schreiben.md").read_text(encoding="utf-8"), rules,
            *[f"# Muster, nur für Ton und Länge der Punkte\n\n{p.read_text(encoding='utf-8')}" for p in examples if p.is_file()],
            listing]
    published = {key: " ".join(f'{posts[s]["title"]} {posts[s]["description"]} {excerpt(posts[s]["body"])}'
                               for s in topic["posts"]).lower() for key, topic in topics.items()}
    sources = show(material)
    draft = ask("\n\n".join([*base, sources]), "schreiben", log)

    def answers(reply, keys):
        given = reply.get("punkte") if isinstance(reply.get("punkte"), dict) else {}
        return {key: read_point(given.get(key)) for key in keys}
    parts = {key: str(draft.get(key, "")).strip() for key in ("einstieg", "description", "kurz")}
    parts.update(answers(draft, topics))
    paper = draft.get("zeitung") if material["paper"] and isinstance(draft.get("zeitung"), list) else []
    parts.update({f"Z{i}": read_point(raw) for i, raw in enumerate(paper[:4], 1)})
    faults = review(parts, posts, blocked, published, rules, sources, "kontrolle", log)
    history = {key: [reason, parts[key]] for key, reason in faults.items()}

    # Ein Thema bekommt einen zweiten Versuch, freie Punkte der Zeitung nicht
    again = [key for key in topics if key in faults]
    if again:
        some = {**material, "topics": {key: material["topics"][key] for key in again}, "paper": ""}
        complaints = "# Neu zu schreiben\n\nSchreib nur diese Themen, der Rest ist fertig. Beanstandet wurde:\n\n" + "\n".join(
            f"- {key}: {faults[key]}\n  Bisher: {parts[key] or 'fehlte'}" for key in again)
        second = answers(ask("\n\n".join([*base, show(some), complaints]), "schreiben-2", log), again)
        left = review(second, posts, blocked, published, rules, show(some), "kontrolle-2", log)
        history.update({f"{key} (2)": [reason, second[key]] for key, reason in left.items()})
        parts.update(second)
        faults = {k: v for k, v in faults.items() if k not in again} | left
    (log / "beanstandet.json").write_text(json.dumps(history, ensure_ascii=False, indent=1), encoding="utf-8")

    sections, lost, borrowed = {}, [], []
    for key, topic in topics.items():
        text, lead = parts[key], topic["posts"][-1] if topic["posts"] else None
        if key in faults:
            # Der Beitrag selbst ist geprüft und veröffentlicht, seine Beschreibung darf einspringen
            text = lead and f'**[{posts[lead]["title"]}](/blog/{lead}/).** {posts[lead]["description"]}'
            if not text:
                lost.append(topic["label"])
                continue
            borrowed.append(topic["label"])
        elif lead and not any(f"(/blog/{slug}/)" in text for slug in topic["posts"]):
            text += f' Mehr dazu: [{posts[lead]["title"]}](/blog/{lead}/).'
        sections.setdefault(topic["room"], []).append(text)
    free = [parts[key] for key in parts if re.fullmatch(r"Z\d", key) and key not in faults]
    news = sections.pop(NEWSPAPER_ROOM, []) + free
    ordered = sorted(sections.items(), key=lambda x: -len(x[1]))
    if news:
        ordered.append(("Die Zeitung", news))
    count = sum(len(points) for _, points in ordered)
    if count < MIN_POINTS:
        raise Abort(f"Nach der Prüfung sind nur {count} Punkte übrig, mindestens {MIN_POINTS} sollen es sein.")
    tags = [t.lower().strip() for t in map(str, draft.get("tags", []))
            if re.fullmatch(r"[\wäöüß-]{2,25}", t.strip(), re.I) and not blocked.search(t)]
    tags = [t for t in dict.fromkeys(tags) if t not in FIXED_TAGS]
    texts = {k: parts[k] for k in ("einstieg", "description", "kurz") if k not in faults}
    return texts, tags[:3], ordered, lost, borrowed


# --- Beitrag ---------------------------------------------------------------------------------

def compose(start, end, facts, texts, tags, sections, posts):
    month = rb.MONTHS[start.month]

    def amount(n, word):
        return f"{n or 'keine'} {word}"
    top = f'{rb.day_label(facts["top_day"])} mit {facts["top"]}'
    intro = texts.get("einstieg") or \
        f'Zu Beginn des Monats waren {facts["before"]} Aufgaben offen, am Ende {facts["after"]}. Der stärkste Tag war der {top}.'
    allowed_numbers = {str(v) for v in (facts["before"], facts["after"], facts["done"], facts["new"], facts["dropped"],
                                        facts["peak"][0], facts["top"], facts["paper"], facts["top_paper"], facts["quiet"], start.year)}
    allowed_numbers |= {str(d) for d in range(1, 32)}
    if set(re.findall(r"\d+", intro)) - allowed_numbers:
        intro = f'Zu Beginn des Monats waren {facts["before"]} Aufgaben offen, am Ende {facts["after"]}.'
    description = texts.get("description", "")
    if not 40 <= len(description) <= 160 or re.search(r"\d+\s+\w*[Aa]ufgaben", description):
        description = f"Was im {month} {start.year} fertig wurde: {', '.join(t for t, _ in sections[:4])}."
    short = texts.get("kurz", "").rstrip(".")
    head = [f'title: "Der {month} im Rückblick"']
    if short and len(short.split()) <= 5:
        head.append(f"kurz: {json.dumps(short, ensure_ascii=False)}")
    head += [f"date: {datetime(end.year, end.month, end.day, 23, 59).astimezone().isoformat()}", "draft: false", 'ai_notice: "auto"',
             f"description: {json.dumps(description, ensure_ascii=False)}",
             f"tags: {json.dumps([*FIXED_TAGS, *tags], ensure_ascii=False)}",
             'featured_image: ""', 'categories: ["Dies und das"]', 'series: ["Monatsrückblick"]']
    body = [intro,
            f'{{{{< burndown >}}}}{facts["done"]} Aufgaben erledigt, {amount(facts["dropped"], "gestrichen")}, '
            f'{amount(facts["new"], "neue")}. Die meisten am {top}.{{{{< /burndown >}}}}',
            "Private Aufgaben zähle ich nicht mit. Kleine Wartungsarbeiten fehlen in den Listen."]
    for title, points in sections:
        body.append(f"## {title}")
        if title.lower().endswith("zeitung") and facts["paper"]:
            name = f"[Zeitung](/blog/{NEWSPAPER_POST}/)" if NEWSPAPER_POST in posts else "Zeitung"
            body.append(f'{facts["paper"]} der {facts["done"]} erledigten Aufgaben gehören zur {name}.')
        body.append("\n".join(f"- {p}" for p in points))
    change = facts["after"] - facts["before"]
    trend = f", {abs(change)} {'mehr' if change > 0 else 'weniger'} als am Anfang" if change else ", genauso viele wie am Anfang"
    body.append(f'Am Monatsende waren {facts["after"]} Aufgaben offen{trend}.')
    return "---\n" + "\n".join(head) + "\n---\n\n" + "\n\n".join(body) + "\n"


def test_build(slug, end):
    with tempfile.TemporaryDirectory() as target:
        flags = ["-F"] if end >= date.today() else []
        done = subprocess.run(["hugo", "--minify", *flags, "-d", target], cwd=REPO, capture_output=True, text=True, timeout=300)
        output = done.stdout + done.stderr
        problems = re.findall(r"^(?:WARN|ERROR).*", output, re.M)
        if done.returncode or problems:
            raise Abort(f"Der Probebau der Seite meldet einen Fehler: {(problems or [output])[-1].strip()[:300]}")
        page = Path(target) / "blog" / slug / "index.html"
        html = page.read_text(encoding="utf-8") if page.is_file() else ""
    if "<svg" not in html or "Automatisch mit KI erstellt" not in html or "Wer schreibt hier eigentlich?" in html:
        raise Abort("Im Probebau fehlt die Seite, das Diagramm oder der richtige Hinweis.")


def publish(slug, title):
    folder = f"content/blog/{slug}"
    run("git", "add", "--", folder)
    changed = run("git", "diff", "--cached", "--name-only").split()
    if sorted(changed) != [f"{folder}/burndown.json", f"{folder}/index.md"]:
        raise Abort("Es wären andere Dateien als der Rückblick mitveröffentlicht worden.")
    run("git", "-c", "user.name=Monatsrückblick", "-c", "user.email=rueckblick@hnsstrk.de",
        "commit", "-m", f"content(blog): {title} (automatisch)")
    run("git", "push", PUSH_URL, "HEAD:main", env={
        "GIT_SSH_COMMAND": f"ssh -i '{DEPLOY_KEY}' -o UserKnownHostsFile='{GITHUB_HOSTS}' -o IdentitiesOnly=yes -o BatchMode=yes -o StrictHostKeyChecking=yes"})
    for _ in range(24):
        time.sleep(15)
        try:
            with urllib.request.urlopen(f"{SITE}/blog/{slug}/", timeout=10) as page:
                if "Automatisch mit KI erstellt" in page.read().decode("utf-8", "replace"):
                    return
        except OSError:
            pass
    raise Abort("Der Rückblick ist hochgeladen, aber nach sechs Minuten noch nicht auf der Seite.")


def note_failure(title, reason):
    """Legt eine Aufgabe an, damit ein ausgefallener Rückblick nicht untergeht."""
    text = f"{title}: automatischer Lauf gescheitert, nachholen"
    quiet = ["task", "rc.confirmation=off", "rc.recurrence=off"]
    found = subprocess.run([*quiet, "rc.verbose=nothing", "status:pending", f"description.is:{text}", "count"],
                           capture_output=True, text=True, stdin=subprocess.DEVNULL)
    if found.stdout.strip() != "0":
        return
    due = f"{date.today() + timedelta(3)}T23:59"
    added = subprocess.run([*quiet, "rc.verbose=new-uuid", "add", "project:project.website.hnsstrk-de",
                            f"due:{due}", "--", text], capture_output=True, text=True, stdin=subprocess.DEVNULL)
    uuid = re.search(r"[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}", added.stdout + added.stderr)
    if uuid:
        for remark in (f"Warum: Lauf vom {date.today()} abgebrochen. {reason}",
                       "Schritte: Protokoll auf dem Heimserver unter ~/.local/state/monatsrueckblick ansehen, Ursache beheben, "
                       "Hermes-Job Monatsrückblick neu starten oder den Skill monatsrueckblick von Hand benutzen.",
                       "Fertig, wenn: der Rückblick auf hnsstrk.de steht."):
            subprocess.run([*quiet, uuid[0], "annotate", "--", remark], capture_output=True, stdin=subprocess.DEVNULL)
        subprocess.run([*quiet, "sync"], capture_output=True, stdin=subprocess.DEVNULL, timeout=120)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("befehl", choices=["lauf", "probe", "material"])
    parser.add_argument("monat", nargs="?", help="Vorgabe: der Vormonat, sonst etwa 2026-12")
    args = parser.parse_args()
    month = args.monat or f"{date.today().replace(day=1) - timedelta(1):%Y-%m}"
    live = args.befehl == "lauf"
    title = f"Der {rb.MONTHS[int(month[5:7])]} im Rückblick"
    slug, folder = None, None
    log = STATE / f"{month}-{time.strftime('%Y%m%d-%H%M%S')}"
    log.mkdir(parents=True, mode=0o700, exist_ok=True)
    try:
        if args.befehl != "material":
            run("task", "rc.recurrence=off", "sync", timeout=120)
        tasks = rb.load_tasks()
        start, end, slug, _ = rb.parse_period(month, tasks)
        if live and end >= date.today():
            raise Abort("Der Monat ist noch nicht zu Ende.")
        if live and (BLOG / slug).exists():
            return  # schon veröffentlicht, nichts zu melden
        last = min(end, date.today())
        vault = find_vault()
        private = load_private_list(vault)
        posts = existing_posts()
        material, topics, facts, notes = collect(tasks, start, last, vault, private, make_cleaner(private[1]), posts)
        (log / "material.md").write_text(show(material), encoding="utf-8")
        if args.befehl == "material":
            print(show(material))
            print(json.dumps(notes, ensure_ascii=False, indent=1), file=sys.stderr)
            return
        texts, tags, sections, lost, borrowed = write_parts(material, topics, posts, private, log)
        chart = rb.build_chart(tasks, start, end, False)
        if (BLOG / slug).exists():
            raise Abort("Den Ordner des Beitrags gibt es schon, er wird nicht überschrieben.")
        (BLOG / slug).mkdir()
        folder = BLOG / slug  # erst jetzt gesetzt: Nur Selbstangelegtes wird unten aufgeräumt
        (folder / "index.md").write_text(compose(start, end, facts, texts, tags, sections, posts), encoding="utf-8")
        rb.write_chart(chart, folder / "burndown.json")
        shutil.copytree(folder, log / slug)
        test_build(slug, end)
        if live:
            publish(slug, title)
        points = sum(len(p) for _, p in sections)
        print(f"{title} ist online:\n{SITE}/blog/{slug}/" if live else f"Probelauf bestanden, nichts veröffentlicht: {log / slug}")
        print(f'\n{facts["done"]} erledigt, {facts["new"]} neu, {facts["dropped"]} gestrichen, noch {facts["after"]} offen.')
        print(f"{points} Punkte im Text, {len(topics)} feste Themen.")
        for text, names in (
                ("Nur mit der Beschreibung des Beitrags dabei", borrowed),
                ("Nach zwei Versuchen weggefallen", lost),
                ("Viel im Protokoll, aber keinem Thema zugeordnet", notes["unknown"]),
                ("Projekte ohne Freigabe", notes["projects"])):
            if names:
                print(f"{text}: {', '.join(names)}.")
    except (Abort, subprocess.SubprocessError, OSError, ValueError, KeyError) as error:
        reason = str(error) if isinstance(error, Abort) else f"Unerwarteter Fehler ({type(error).__name__})."
        (log / "fehler.txt").write_text(f"{type(error).__name__}: {error}\n", encoding="utf-8")
        message = f"{title}: nicht fertig geworden.\n{reason}\nProtokoll: {log}"
        if not live:
            sys.exit(message)
        note_failure(title, reason)
        # Rückgabewert 0: Bei einem Fehlercode ersetzt Hermes die Meldung durch einen Standardtext ohne Grund.
        print(message + "\nIn Taskwarrior steht eine Aufgabe zum Nachholen.")
    finally:
        if folder and not live:
            shutil.rmtree(folder, ignore_errors=True)


if __name__ == "__main__":
    main()
