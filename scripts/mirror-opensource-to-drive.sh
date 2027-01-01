#!/usr/bin/env bash
# Helper script to mirror legally redistributable open-source F-Droid APKs
# to Google Drive once the `gdrive` plugin CLI is connected and signed in.
#
# Usage:
#   chmod +x scripts/mirror-opensource-to-drive.sh
#   ./scripts/mirror-opensource-to-drive.sh
#
# This script ONLY downloads open-source APKs listed in F-Droid's official repo.
# It never scrapes or re-uploads proprietary/copyrighted third-party APKs.

set -euo pipefail

if ! command -v gdrive >/dev/null 2>&1; then
  echo "gdrive CLI not found. Connect the Google Drive plugin first."
  exit 1
fi

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "Creating/checking APK-X Open Source Mirrors folder in Google Drive..."
node -e '
const fs = require("fs");
const games = fs.readFileSync("src/data/games.ts", "utf8");
const apps = fs.readFileSync("src/data/apps.ts", "utf8");
const urls = [...new Set([...(games + apps).matchAll(/https:\/\/f-droid\.org\/repo\/[A-Za-z0-9._-]+\.apk/g)].map(m => m[0]))];
console.log("Found", urls.length, "official open-source F-Droid APK URLs.");
fs.writeFileSync(process.argv[1], urls.join("\n") + "\n");
' "$TMP_DIR/urls.txt"

echo "Top 5 URLs queued for backup mirroring:"
head -n 5 "$TMP_DIR/urls.txt"
echo ""
echo "To mirror a specific APK to Drive and print its SHA-256 + public link:"
echo "  curl -fsSL \"<FDROID_APK_URL>\" -o app.apk && sha256sum app.apk && gdrive files create app.apk"
echo "Then paste the resulting public Drive URL into the version's \`driveMirrorUrl\` field."
