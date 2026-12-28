#!/bin/bash
# Baut die Seite zuerst in einen Zwischenordner. Erst wenn der Build geklappt
# hat, kommen die Dateien ins Webverzeichnis. Hugo überschreibt sein Ziel auch
# bei einem Fehler, die alte Seite bliebe sonst nicht heil.
# Der Server startet das Skript direkt aus seiner Kopie des Repositorys.
set -euo pipefail

REPO_DIR="${REPO_DIR:-/home/hans/Repositories/hnsstrk.de}"
DEPLOY_DIR="${DEPLOY_DIR:-/var/www/hnsstrk.de}"

BUILD_DIR="$(mktemp -d)"
trap 'rm -rf "$BUILD_DIR"' EXIT

cd "$REPO_DIR"
git pull --ff-only origin main
hugo --minify --gc --destination "$BUILD_DIR"

for page in index.html blog/index.html; do
  [ -s "$BUILD_DIR/$page" ] || { echo "Build unvollständig: $page fehlt"; exit 1; }
done

# Ohne -a: mktemp legt den Ordner mit Rechten 700 an, die dürfen nicht mit.
# --checksum lässt unveränderte Dateien samt Änderungszeit in Ruhe.
# wetter.json schreibt deploy/wetter.py, sie gehört nicht zum Build und bleibt stehen.
rsync -rl --checksum --delay-updates --delete-after --exclude=/wetter.json "$BUILD_DIR/" "$DEPLOY_DIR/"
echo "Deploy erfolgreich: $(date)"
