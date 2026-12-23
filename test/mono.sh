#!/usr/bin/env bash
# 🐒 El mono: toca botones al azar y anota lo que se rompe. SEG=segundos, SEMILLA=número. Ej: SEG=90 bash test/mono.sh CC,2026,cel
cd "$(dirname "$0")/.." && node scripts/juntar.js --revisar && node test/mono.mjs "$@"
