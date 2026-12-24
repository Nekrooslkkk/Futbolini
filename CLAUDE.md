# CLAUDE.md — contexto auto-cargable de Futbolini

> Si estás leyendo esto al inicio de una sesión: **NO pidas que te re-expliquen el proyecto.**
> Leé `PATCHES.md` (bitácora completa) y `BRIEFING.md` (memoria) que están en esta misma carpeta,
> mirá `git log --oneline`, y ya sabés todo. Después seguí con lo que pida el usuario o con `IDEAS.md`.

## Qué es
**Futbolini**: simulador de conducción de clubes de fútbol chileno. Vanilla JS puro (ES6),
sin frameworks, sin build. Corre abriendo `index.html` o `python -m http.server`. Todo el estado
cuelga del objeto global `E` (localStorage vía `Store`). Épocas: 1991, 2026, e histórico CC 1989→2008.

> **NO es un juego satírico.** (Corrección del autor, 22 sep 2026 — decía "satírico" y estaba mal.)
> Es **realista y crudo**: sobre la mierda que podés llegar a ser manejando poder, y sobre lo que
> eso le hace a tu vida personal. El humor aparece porque el fútbol chileno es así, no porque el
> juego se esté burlando. Si dudás entre un chiste y una verdad incómoda, **va la verdad incómoda**.

## Reglas inviolables
- **Lo intocable es la IDEA, no el código.** (Cambio del autor, 22 sep 2026.) Antes acá decía
  "NUNCA reconstruir desde cero". Ya no: **se puede reconstruir un sistema entero si está feo o
  no funciona**, siempre que no se mate la idea principal (ver "Qué es" arriba) ni el diseño.
  Reconstruir ≠ improvisar: se reconstruye con un plan, con tests, y se avisa en `ChatDeTrabajIA.md`.
  Lo que sigue prohibido es tirar abajo lo que YA funciona bien solo porque no lo escribiste vos.
- **Internet SÍ.** (Cambio del autor, 22 sep 2026.) Antes decía "sin CDN". El juego puede y debe
  usar internet para dar el salto de calidad: CDN de fuentes, iconos, assets, y a futuro servidores
  propios del autor. **Condición: todo asset sin copyright** (MIT/OFL/Apache/CC0 o dominio público);
  hay de sobra. El juego **no lucra**: se mantiene con propinas y cariño.
  **Excepción del autor (13 oct 2026): escudos oficiales de los clubes.** Los que el autor entrega (hoy los 32 de
  Primera y B 2026, de football-logos.cc) van al juego aunque son marca de cada club: uso de fans, sin fines de lucro,
  rotulados en `img/FUENTES.md ▸ Escudos oficiales`, aparte en `img/clubes/oficial/` y fáciles de sacar
  (`ESCUDOS_OFICIALES`). Para todo lo demás sigue la regla de assets libres.
- **Pero tiene que poder vivir sin internet.** El "offline" no es una restricción de desarrollo:
  es una **funcionalidad para el jugador**. Tiene que poder **descargarse el estado del juego tal
  cual** y jugarlo tranquilo, sin depender de nadie. Un retiro, un viaje, un domingo sin señal.
  Regla práctica: si se cae internet, el juego **sigue jugándose** — se degrada, no se rompe.
- **Mantenimiento eterno.** Nada de dependencias que obliguen a migrar cada seis meses.
  Vanilla, sin build, sin npm: eso se mantiene solo por años y es por eso que se eligió.
- Estilo del repo: identificadores/comentarios en español, funciones cortas, `"use strict"`.
- No romper el orden de carga ni globals. **Desde 7.9145 index.html carga UN archivo, `js/juego.js`, que se ARMA (no se
  edita a mano):** se editan los `js/` de siempre y se corre `node scripts/juntar.js`. El orden de carga vive en
  `js/orden.txt` (archivo nuevo → agrégalo ahí en su lugar). `test/correr.sh` falla si `juego.js` quedó viejo.
  Desde 7.9163 arma también **`js/juego-dev.js`** (el taller: todos los `js/dev-*.js`, al final de `orden.txt`), que baja solo al prender el
  modo dev. El código del juego no llama a una función del taller sin preguntar `typeof` antes.
- Integridad: nombres reales con stats estimadas y aviso "aproximado". Nada de frases inventadas como reales.
- Diversidad sí, burla no (pool de citas escrito con respeto para todes).

## Regla permanente: el MODO DESARROLLADOR crece en cada parche
> Pedido explícito del autor (22 sep 2026): **"es algo que quiero que SIEMPRE hagas"**.

En **todo** parche, además de lo que se pida, hay que dejar el modo dev mejor que como estaba.
No es opcional ni hay que preguntarlo. Concretamente:
- Si arreglás un bug, **dejá el chequeo que lo habría cazado** dentro del doctor (`devDoctor()`),
  no solo en los tests. Los tests corren en CI; el doctor corre sobre la partida real del jugador.
- Si agregás contenido o un sistema, agregá su auditoría (cuánto hay, qué falta, qué está roto).
- Todo lo que hagas "a mano" para verificar algo (una sonda, una medición, un conteo) **se
  automatiza y se deja adentro**: si lo necesitaste una vez, lo vas a necesitar de nuevo.
- Herramientas: `devDoctor()` (diagnóstico completo con veredicto), `devPintarDoctor(cont)`
  (pestaña 🩺 Doctor del editor), `auditarTodo()`, `devInformeCobertura()`, `epocasHuerfanas()`.
- La clave del modo dev y cómo se abre están en `PATCHES.md`.

## Fuentes de verdad (LEER antes de tocar)
- `ANALISIS.md` — diagnóstico 5.1l y qué falta para la beta. LEER PRIMERO.
- `PATCHES.md` — qué hace cada parche, qué archivos toca, cómo editar planteles, cómo encender la IA.
- `LISTADO.md` — checklist A–I (actualizar si cerrás un ítem).
- `BRIEFING.md` — memoria portátil (para delegar a otras IA).
- `ChatDeTrabajIA.md` — **canal único** de trabajo entre las IA (antes `GROK_CAZA.md`). Toda tanda
  deja su nota al final. No se crean archivos de coordinación nuevos.
- `IDEAS.md` — wishlist del usuario: pendientes por hacer. Trabajá de acá cuando te digan "seguí con IDEAS".
- `GUIA_HUMANO.md` — lo que hace el humano (imágenes, textos, cómo pedirle a Grok). Si cierras
  algo de ahí o cambian líneas/archivos que cita, actualízala.

## Cómo probar (protocolo)
1. Sintaxis: `node --check js/*.js`.
2. Lógica: harness de Node (no está en el repo; concatena los `js/` sin DOM y simula temporadas).
3. UI: `python -m http.server` + navegador. OJO: el navegador CACHEA los .js por origen →
   para verificar cambios, usá un puerto nuevo.
0. **Todo de una antes de subir:** `bash test/todo.sh /una/carpeta` (todas las suites en paralelo, ~2 min). No lances otra hasta que termine: comparten archivos.
4. **Doctor antes de subir:** `bash test/doctor.sh` (doctor completo en 3 partidas aisladas; cada falla
   dice archivo:línea). Acepta partidas: `bash test/doctor.sh RIV,2026 UC,1991`.
5. **Banco por equipo y partidas viejas** (7.9110): `bash test/banco.sh` (todos los clubes × épocas × modos, una
   temporada; `TEMPS=3` para el barrido largo) y `bash test/saves.sh` (saves hechos con versiones viejas tienen que
   cargar y seguir). Si agregas un club, el banco es la prueba de que funciona.
   ¿Dudas de si tocaste el balance? `SEMILLA=a VERBOSO=1 bash test/banco.sh` en las dos versiones: si no lo tocaste, la salida es idéntica.
   **🥔 Modo papa** (7.9120): `bash test/papa.sh` (va dentro de `correr_dev.sh`) corre el doctor dentro del juego
   juntado en un archivo. **💾 Partidas** (7.9125): `bash test/partidas.sh` (va dentro de `correr_dev.sh`) prueba con
   Playwright y tiempo real que guardar no mienta y que "Continuar" abra la última (IndexedDB). Todo `.js` nuevo: `"use strict"`, en `js/orden.txt` en su lugar (y `node scripts/juntar.js`), `const` de
   primer nivel sin sangría.
   **Uno por uno:** `test/doctor_todos.sh` (doctor en los 32 clubes), `rotas.sh` (partidas dañadas), `mono.sh` (un robot que toca todo), `palco.sh`, `pulso.sh`, `paquete.sh` (el .zip se juega con doble clic y en itch.io).
6. Commit con mensaje descriptivo + una línea en `PATCHES.md`. (git = el guardado permanente.)
7. **Al subir `VERSION` (js/util.js), corre `node scripts/juntar.js`** (desde 7.9146): rearma `js/juego.js` y copia la
   versión a `index.html` (título, splash, todos los `?v=`) y a `js/boot-pintar.js`. Si no calzan, el navegador y el
   service worker sirven JS viejo: `node scripts/juntar.js --revisar` (lo corre `test/correr.sh`) y el doctor
   `offline_listo` fallan.
8. **Escritorio y correo** (7.9146): `bash test/escritorio.sh` (va dentro de `correr_dev.sh`) los usa de verdad en un
   navegador. Ventanas nuevas del escritorio: `vdAbrir(id)` en `js/escritorio-vista.js`, nunca con `role="dialog"`
   (7.css esconde `.window[role=dialog]`).

## Dónde está cada cosa nueva (7.9162 a 7.9168)
- **Plata:** `estadoPlata()` es la única cuenta del ritmo de caja · `js/libro-caja.js` (`LIBRO_DE`: todo lo que mueve caja lleva su motivo) · `plazoDeuda()`.
- **PLOP:** `js/pulso.js` + `js/data-pulso.js` (conversaciones y olas) · `js/chilensis.js` + `js/data-chilensis.js` (cómo escribe cada cuenta) · el chat del partido entra solo por `tickerPon`.
- **Partido:** `js/palco.js` + `js/data-palco.js` (modo palco) · `js/pelota-parada.js` (saques) · `cvCorte` para cambiar de escena.
- **3D:** `js/ropa3d.js` (`ROPA_CORTE`: la ropa por época) · `js/cara3d.js` (caras y pelo) · `js/data-movimientos.js` (gestos sacados de un video con `scripts/video_a_movimiento.py`).
- **Llevarlo afuera:** `node scripts/paquete.js` arma el .zip. El análisis de motores y tiendas está en `IDEAS.md`.
- **Páginas que se repintan:** `altosPoner` guarda el alto para que la pantalla no salte.

## Temporadas (7.9157): 2027 en adelante se escriben, no se programan
Un ascenso, técnico, fichaje, cupo o fixture es **una línea** en `js/temporada-AAAA.js` (formato arriba de `js/temporadas.js`). Revisar: `node scripts/temporada.js 2027`.
Año nuevo: `node scripts/temporada.js nueva 2028`. Los `data-*.js` de 2026 no se tocan para esto. Cada dato con su enlace en `[FUENTES]`.

## Cómo trabaja el usuario
Delega partes a Grok (co-diseño, rinde bien) y a veces trae datos investigados. Prefiere que le dejes
todo commiteado y documentado. Para no perder el hilo: git + PATCHES.md + BRIEFING.md.
