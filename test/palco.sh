#!/usr/bin/env bash
# FUTBOLINI · test/palco.sh (7.9164) — el modo «Desde el palco» con mouse y con el dedo. Necesita Playwright; sin él avisa y sale bien.
set -uo pipefail
cd "$(dirname "$0")/.."
if [ -f /opt/node22/lib/node_modules/playwright/index.mjs ] || node -e "require.resolve('playwright')" >/dev/null 2>&1; then timeout 240 node test/palco.mjs; else echo "⚠ Sin Playwright: no se prueba el palco."; fi
