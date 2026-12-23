#!/usr/bin/env bash
# 💥 Partidas dañadas a propósito: todas tienen que abrir. SALTO=1 prueba todos los casos. Ej: SALTO=1 bash test/rotas.sh QUU,2027
cd "$(dirname "$0")/.." && node scripts/juntar.js --revisar && node test/rotas.mjs "$@"
