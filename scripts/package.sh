#!/usr/bin/env bash
# Gera os pacotes para hospedagem a partir de dist/ (rode `npm run build` antes).
# Uso: scripts/package.sh <pasta-de-trabalho> <pasta-de-saida>
set -euo pipefail
WORK="$1"; OUT="$2"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
mkdir -p "$WORK/hostinger" "$WORK/netlify"
find "$WORK/hostinger" -mindepth 1 -delete
find "$WORK/netlify" -mindepth 1 -delete

# Hostinger (Apache): dist + .htaccess
cp -r "$ROOT/dist/." "$WORK/hostinger/"
rm -f "$WORK/hostinger/_headers"
cp "$ROOT/scripts/htaccess" "$WORK/hostinger/.htaccess"
python3 "$ROOT/scripts/strip-domain.py" "$WORK/hostinger/index.html"

# Netlify: dist + _headers
cp -r "$WORK/hostinger/." "$WORK/netlify/"
rm -f "$WORK/netlify/.htaccess"
cp "$ROOT/dist/_headers" "$WORK/netlify/_headers"

rm -f "$OUT/felipe-andrade-site-hostinger.zip" "$OUT/felipe-andrade-site-netlify.zip"
(cd "$WORK/hostinger" && zip -qr "$OUT/felipe-andrade-site-hostinger.zip" .)
(cd "$WORK/netlify" && zip -qr "$OUT/felipe-andrade-site-netlify.zip" .)
echo "ok"
