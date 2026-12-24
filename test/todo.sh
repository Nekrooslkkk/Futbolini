#!/usr/bin/env bash
# FUTBOLINI · test/todo.sh (7.9153) — TODAS las pruebas de una, repartidas en paralelo. Es lo que se corre antes de subir a main.
#   bash test/todo.sh            → resumen por prueba; deja cada salida en /tmp/futbolini_pruebas/<nombre>.txt
#   bash test/todo.sh /otra/dir  → las deja en otra carpeta
# Antes corrían una detrás de otra (~7 minutos). Son las mismas pruebas, ninguna se salta: la cancha 3D va partida por casos.
set -uo pipefail
cd "$(dirname "$0")/.."
D="${1:-/tmp/futbolini_pruebas}"; mkdir -p "$D"
# 7.9163 · una corrida a la vez: las suites comparten archivos y resultados. Dos juntas dieron un "TODO VERDE" con la mitad de las pruebas
for C in "$D/_corriendo" "./_todo_corriendo"; do
  if [ -f "$C" ] && kill -0 "$(cat "$C" 2>/dev/null)" 2>/dev/null; then echo "❌ Ya hay una corrida andando (pid $(cat "$C")). Espera a que termine."; exit 2; fi; done
echo $$ > "$D/_corriendo"; echo $$ > ./_todo_corriendo; trap 'rm -f "$D/_corriendo" ./_todo_corriendo' EXIT
rm -f "$D"/*.txt
ESPERADAS="core saves rotas doctor banco cancha3d_0 cancha3d_1 cancha3d_2 cancha3d_celu cancha3d_gol partidas escritorio palco pulso paquete servidores dev duelo papa mono"
corre(){ local n=$1; shift; local t0=$(date +%s); "$@" > "$D/$n.txt" 2>&1; local ex=$?; echo "$ex $n $(( $(date +%s)-t0 ))" >> "$D/_res.txt"; }
rapidas(){ corre core timeout 600 bash test/correr.sh; corre saves timeout 600 bash test/saves.sh; corre rotas timeout 400 bash test/rotas.sh; corre doctor timeout 900 bash test/doctor.sh; HILOS=2 corre banco timeout 1500 bash test/banco.sh; }
tresd(){ for c in "$@"; do CASO=$c corre cancha3d_$c timeout 600 node test/cancha3d.mjs; done; }
navegador(){ corre partidas timeout 600 bash test/partidas.sh; corre escritorio timeout 600 bash test/escritorio.sh; corre palco timeout 300 bash test/palco.sh; corre pulso timeout 300 bash test/pulso.sh; corre paquete timeout 200 bash test/paquete.sh; corre servidores timeout 300 node test/servidores.js; SOLO_PAGINA=1 corre dev timeout 900 bash test/correr_dev.sh; corre duelo timeout 600 bash test/duelo.sh; }
mono(){ SEG=${MONO_SEG:-25} SEMILLA=${SEMILLA:-$(( $(date +%s) % 9999 ))} corre mono timeout 400 bash test/mono.sh; }   # 7.9158 · otra semilla cada vez: si falla, el resumen dice cuál para repetirla
rapidas & navegador & { tresd 0 celu gol; } & { corre papa timeout 900 bash test/papa.sh; tresd 2 1; mono; } &
wait
FALLA=0
while read -r ex n seg; do
  if [ "$ex" = 0 ]; then echo "✅ $n (${seg} s) · $(tail -1 "$D/$n.txt" | cut -c1-110)"; else FALLA=1; echo "❌ $n (${seg} s)"; grep -n "❌" "$D/$n.txt" | head -8 | cut -c1-260; fi
done < <(sort -k2 "$D/_res.txt")
for n in $ESPERADAS; do [ "$(grep -c " $n " "$D/_res.txt")" = 1 ] || { FALLA=1; echo "❌ $n no dejó resultado (o dejó más de uno): no se probó"; }; done
[ $FALLA -eq 0 ] && echo "✅ TODO VERDE" || echo "❌ HAY FALLAS (salidas en $D)"
exit $FALLA
