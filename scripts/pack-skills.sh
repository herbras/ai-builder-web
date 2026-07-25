#!/bin/bash
# Pack /kenalan skill markdowns into downloadable .md + .zip per skill.
# Usage: ./scripts/pack-skills.sh

set -e

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/src/content/kenalanSkills"
OUT="$ROOT/public/skill-packs"
TMP="$(mktemp -d)"

mkdir -p "$OUT"
rm -f "$OUT"/*.md "$OUT"/*.zip

for f in "$SRC"/*.md; do
  slug=$(basename "$f" .md)
  echo "[pack] $slug"

  # Strip Astro frontmatter, keep title + body
  python3 - "$f" > "$TMP/SKILL.md" <<'PY'
import sys, re
with open(sys.argv[1]) as fh:
    s = fh.read()
m = re.match(r'^---\n(.*?)\n---\n(.*)$', s, re.DOTALL)
if not m:
    sys.stdout.write(s); sys.exit(0)
fm, body = m.group(1), m.group(2)
title = re.search(r'^title:\s*"?(.+?)"?\s*$', fm, re.M)
summary = re.search(r'^summary:\s*"?(.+?)"?\s*$', fm, re.M)
header = []
if title: header.append(f"# {title.group(1)}\n")
if summary: header.append(f"> {summary.group(1)}\n")
out = ("\n".join(header) + "\n" + body.lstrip()) if header else body.lstrip()
sys.stdout.write(out)
PY

  # Copy .md to public for direct download
  cp "$TMP/SKILL.md" "$OUT/${slug}.md"

  # Build skill folder + zip (Claude Code skill structure)
  rm -rf "$TMP/$slug"
  mkdir -p "$TMP/$slug"
  cp "$TMP/SKILL.md" "$TMP/$slug/SKILL.md"

  (cd "$TMP" && zip -rq "$OUT/${slug}.zip" "$slug")
done

rm -rf "$TMP"
echo "[done] $(ls -1 "$OUT" | wc -l | tr -d ' ') files in $OUT"
ls -la "$OUT"
