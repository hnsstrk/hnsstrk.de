"""Bilder über Nano Banana 3. Schlüssel kommt über stdin, wird nie ausgegeben. Aufruf: bilder.py <Ordner>/auftraege.json
Vorlagen und fertige Bilder liegen im Ordner der Auftragsdatei."""
import base64
import json
import pathlib
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor

KEY = sys.stdin.read().strip()
JOBS = pathlib.Path(sys.argv[1]).resolve()
HERE = JOBS.parent
URL = "https://generativelanguage.googleapis.com/v1beta/interactions"
MIME = {".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp"}


def bild(job):
    eingabe = [{"type": "text", "text": job["prompt"]}]
    for ref in job.get("refs", []):
        p = HERE / ref
        eingabe.append({"type": "image", "mime_type": MIME[p.suffix], "data": base64.b64encode(p.read_bytes()).decode()})
    fmt = {"type": "image", "aspect_ratio": job.get("ar", "16:9"), "image_size": job.get("size", "1K"), "mime_type": "image/png"}
    if job.get("frei"):
        fmt["background"] = "transparent"
    body = json.dumps({"model": "gemini-nano-banana-3", "input": eingabe, "response_format": fmt}).encode()
    start = time.time()
    for versuch in range(2):
        req = urllib.request.Request(URL, data=body, headers={"x-goog-api-key": KEY, "Content-Type": "application/json", "Api-Revision": "2026-05-20"})
        try:
            with urllib.request.urlopen(req, timeout=300) as res:
                out = json.load(res)
            break
        except urllib.error.HTTPError as err:
            text = err.read().decode()[:400].replace(KEY, "<geschwärzt>")
            if err.code not in (429, 503) or versuch:
                return f"{job['name']}: Fehler {err.code} {text}"
            time.sleep(8)
    daten = [c["data"] for s in out.get("steps", []) if s.get("type") == "model_output" for c in s.get("content", []) if c.get("type") == "image"]
    if not daten:
        return f"{job['name']}: kein Bild"
    (HERE / f"{job['name']}.png").write_bytes(base64.b64decode(daten[-1]))
    return f"{job['name']}: ok {time.time() - start:.0f}s"


if len(KEY) < 30:
    sys.exit("Kein Schlüssel erhalten")
jobs = json.loads(JOBS.read_text(encoding="utf-8"))
with ThreadPoolExecutor(7) as pool:
    for zeile in pool.map(bild, jobs):
        print(zeile)
