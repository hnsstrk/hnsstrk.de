#!/usr/bin/env python3
"""Weist Texte ab, in denen Umlaute als ae, oe, ue oder ss geschrieben sind."""
import itertools, json, os, re, subprocess, sys

UMLAUT = {"ae": "ä", "oe": "ö", "ue": "ü", "ss": "ß", "Ae": "Ä", "Oe": "Ö", "Ue": "Ü"}


def unknown(words, languages):
    """Die Wörter, die hunspell in keiner der Sprachen kennt."""
    result = subprocess.run(
        ["hunspell", "-i", "utf-8", "-d", languages, "-l"],
        input="\n".join(words), capture_output=True, text=True, encoding="utf-8",
        env={**os.environ, "LC_ALL": "en_US.UTF-8"}, timeout=10, check=True)
    return set(result.stdout.split())


def variants(word):
    """Alle Schreibweisen, in denen mindestens ein Paar ersetzt ist."""
    parts = re.split("(ae|oe|ue|ss|Ae|Oe|Ue)", word)
    options = [(p, UMLAUT[p]) if p in UMLAUT else (p,) for p in parts]
    return {"".join(v) for v in itertools.islice(itertools.product(*options), 64)} - {word}


data = json.load(sys.stdin)["tool_input"]
if not data.get("file_path", "").endswith((".md", ".txt")):
    sys.exit(0)

text = data.get("content") or data.get("new_string") or ""
text = re.sub(r"\A---\n.*?\n---\n", " ", text, flags=re.S)      # Kopf der Datei
text = re.sub(r"```.*?```|`[^`\n]*`", " ", text, flags=re.S)    # Code
text = re.sub(r"\]\([^)]*\)|\S*[/_@]\S*", " ", text)            # Links, Pfade, Bezeichner
words = {w for w in re.findall(r"[^\W\d_]{3,}", text) if variants(w)}
if not words:
    sys.exit(0)

try:
    suspects = {w: variants(w) for w in unknown(words, "de_DE,en_US")}
    wrong = unknown(set().union(*suspects.values()), "de_DE") if suspects else set()
except (OSError, subprocess.SubprocessError) as error:
    print(f"Umlaut-Prüfung ausgefallen: {error}", file=sys.stderr)
    sys.exit(1)     # meldet den Ausfall, hält aber nichts auf

found = {w: sorted(vs - wrong)[0] for w, vs in suspects.items() if vs - wrong}
if found:
    print("Bitte mit Umlauten und ß schreiben: "
          + ", ".join(f"{w} → {v}" for w, v in sorted(found.items())), file=sys.stderr)
    sys.exit(2)     # weist den Schreibvorgang ab
