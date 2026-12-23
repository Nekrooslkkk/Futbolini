#!/usr/bin/env bash
# FUTBOLINI · test/doctor_todos.sh (7.9154) — el DOCTOR completo dirigiendo a CADA club de Primera y Primera B 2026, de a 4 a la vez (~4 min).
# El doctor de siempre mira 4 partidas; con esta aparecieron colores que no se leían en los clubes amarillos y goles que remataba
# otro cuando dos jugadores comparten apellido.   bash test/doctor_todos.sh           → los 32
#                                                 bash test/doctor_todos.sh COQ TEM  → solo esos
set -uo pipefail
cd "$(dirname "$0")/.."
D="${DIR_SALIDA:-/tmp/futbolini_doctor}"; mkdir -p "$D"; rm -f "$D"/*.txt
if [ $# -gt 0 ]; then C=("$@"); else C=($(node -e '
  const fs=require("fs"), ids=t=>[...t.matchAll(/\bid:\s*"([A-Z]{2,4})"/g)].map(m=>m[1]);
  const a=fs.readFileSync("js/data-b2026.js","utf8"), ib=a.indexOf("const LIGA_B_2026=["), B=ids(a.slice(ib,a.indexOf("];",ib)));
  let A=[]; for(const f of fs.readdirSync("js")){ if(/^juego/.test(f)||!f.endsWith(".js")) continue; const t=fs.readFileSync("js/"+f,"utf8"), i=t.search(/^const LIGA_2026\s*=\s*\[/m); if(i>=0){ A=ids(t.slice(i,t.indexOf("];",i))); break; } }
  console.log([...new Set(A.concat(B))].join(" "));')); fi
echo "doctor en ${#C[@]} clubes"
printf '%s\n' "${C[@]}" | xargs -P "${HILOS:-4}" -n 4 bash -c 'bash test/doctor.sh $(for c in "$@"; do echo "$c,2026,historico"; done) > "'"$D"'/$1.txt" 2>&1' _
grep -h "^==" "$D"/*.txt | grep -v SANO; grep -h -A3 "❌ [a-z]" "$D"/*.txt | head -40
N=$(grep -h "^==.*SANO" "$D"/*.txt | awk '{print $2}' | sort -u | wc -l)
if [ "$N" -eq "${#C[@]}" ] && ! grep -q "❌" "$D"/*.txt; then echo "✅ DOCTOR SANO en los $N clubes"; else echo "❌ sanos $N de ${#C[@]} (salidas en $D)"; exit 1; fi
