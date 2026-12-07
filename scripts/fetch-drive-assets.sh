#!/usr/bin/env bash
# Fetch client-supplied assets listed in docs/revamp-2027/assets/drive-manifest.tsv
# into _incoming/ (git-ignored). Raw files only; processing happens in Phase 5.
#
# Usage:  bash scripts/fetch-drive-assets.sh            # case-study media + logos + platform hub images
#         bash scripts/fetch-drive-assets.sh --all      # also the PSD brand-guide files (large, optional)
#
# The Drive folders are shared as "anyone with the link". No login needed.
set -euo pipefail
cd "$(dirname "$0")/.."
MANIFEST="docs/revamp-2027/assets/drive-manifest.tsv"
OUT="_incoming"
ALL="${1:-}"
mkdir -p "$OUT"
grep -q "^_incoming/" .gitignore 2>/dev/null || echo "_incoming/" >> .gitignore

while IFS=$'\t' read -r kind id path; do
  [ "$kind" = "file" ] || continue
  case "$path" in
    *.psd) [ "$ALL" = "--all" ] || continue ;;
  esac
  dest="$OUT/$path"
  [ -s "$dest" ] && { echo "skip  $path"; continue; }
  mkdir -p "$(dirname "$dest")"
  echo "get   $path"
  curl -sSL --fail --retry 3 \
    "https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t" \
    -o "$dest" || echo "FAIL  $path ($id)" >> "$OUT/_failed.txt"
done < "$MANIFEST"

echo
echo "Done. Files: $(find "$OUT" -type f | wc -l | tr -d ' ')"
[ -f "$OUT/_failed.txt" ] && { echo "Some downloads failed:"; cat "$OUT/_failed.txt"; } || true
