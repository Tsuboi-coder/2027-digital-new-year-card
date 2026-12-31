#!/bin/sh
set -eu
cd "$(dirname "$0")"
# Optional CC0 art. The card still works offline using a Unicode ram.
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
if curl -fsSL --max-time 15 'https://upload.wikimedia.org/wikipedia/commons/e/e5/Sheep_clipart_01.svg' -o "$tmp" && grep -q '<svg' "$tmp"; then
  cp "$tmp" public/sheep.svg
else
  echo 'Sheep unavailable. Using the system emoji.'
fi
