#!/usr/bin/env bash
# Deja lista la academia de ejemplo y las capturas en /tmp/w. Uso: bash preparar.sh  (después: node render.js pago-A pago-B ...)
# Necesita los repos mavi y mavi-backend lado a lado con sus dependencias instaladas, ffmpeg, python3 con numpy y playwright.
set -e
AQUI=$(cd "$(dirname "$0")" && pwd); WEB=$(cd "$AQUI/../.." && pwd); API=${API:-$WEB/../mavi-backend}
export SEED_USER_EMAIL=${SEED_USER_EMAIL:-demo@ejemplo.mx} SEED_USER_PASSWORD=${SEED_USER_PASSWORD:-$(head -c 12 /dev/urandom | base64)}
export JWT=${JWT:-$(head -c 24 /dev/urandom | base64)} SQLITE_DATABASE=/tmp/w/demo.sqlite PORT=3000
mkdir -p /tmp/w/font /tmp/w/out; ln -sfn "$AQUI" /tmp/w/s
[ -e /tmp/w/demo.sqlite ] && { echo "Ya existe /tmp/w/demo.sqlite; muévela para empezar de cero"; exit 1; }
curl -s "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..800&display=swap" -o /tmp/w/font/hg.css
i=4; for u in $(grep -o 'https://[^)]*' /tmp/w/font/hg.css); do curl -s -o /tmp/w/font/hg-${i}00.ttf "$u"; i=$((i+1)); done
(cd "$WEB" && npx ng build --configuration localhost --output-path /tmp/w/web)
cd "$API" && npx nest build
node dist/main.js > /tmp/w/api.log 2>&1 & P=$!
until curl -s -o /dev/null localhost:3000; do sleep .5; done; kill $P; wait $P 2>/dev/null || true
python3 "$AQUI/seed.py" /tmp/w/demo.sqlite
node dist/main.js > /tmp/w/api.log 2>&1 &
node "$AQUI/servidor-web.js" & node "$AQUI/servidor-video.js" &
until curl -s -o /dev/null localhost:3000; do sleep .5; done
cd "$AQUI" && node logo.js && node capturas.js
echo "Listo. Los servidores siguen abiertos; ahora corre: node render.js cobranza-A"
wait
