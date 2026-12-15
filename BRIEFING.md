# FUTBOLINI — Briefing para agentes de IA (memoria portátil)

> Versión en juego: la de `VERSION` en `js/util.js` (o `node scripts/estado.js`). No es 8.00. *(Antes acá había un número fijo y se pudrió: decía 7.9024 en el 7.9152.)*

> Pegá este archivo COMPLETO al inicio de cualquier sesión con otra IA (Grok, Gemini, etc.)
> junto con `PATCHES.md`. Es la memoria del proyecto: sin esto, la IA "olvida" y rompe el hilo.

## 1. Qué es
**Futbolini** es un simulador de **conducción de clubes de fútbol chileno**. **NO es satírico**
(corrección del autor, 22 sep 2026): es realista y crudo sobre la mierda que podés llegar a ser
manejando poder, y sobre lo que eso le hace a tu vida personal. La idea fuerza:
> *"No manejás un equipo. Manejás una institución."*
El jugador es el mandamás del club: grupos de interés que empujan para lados distintos, plata que
duele, estatutos que se pueden cambiar si tenés el poder, decisiones sin porcentajes a la vista, y
partidos que se sienten. Dos épocas jugables: **1991** (histórico real) y **2026** (Primera actual).

## 2. Regla de oro (INVIOLABLE)
- **Lo intocable es la IDEA, no el código.** (22 sep 2026.) Se puede reconstruir un sistema entero si está feo o no funciona, con plan, tests y aviso en `ChatDeTrabajIA.md`. Sigue prohibido tirar abajo lo que ya funciona solo porque no lo escribiste vos.
- **Vanilla JS puro**, sin frameworks, sin librerías de npm, sin build. Todo corre abriendo `index.html`. Internet SÍ (CDN sin copyright: MIT/OFL/Apache/CC0). Si se cae la red, el juego se degrada, no se rompe: el jugador tiene que poder bajarse el estado y jugar offline.
- **Match del estilo del código**: identificadores en español, funciones cortas, `"use strict"`,
  comentarios escuetos. Mirá un archivo antes de escribir y copiá el tono.
- **Estado global `E`** (un objeto). Se guarda en localStorage vía `Store`. Casi todo cuelga de `E`.
- **Integridad**: nombres reales de clubes/jugadores/dirigentes OK, pero stats son estimaciones del
  juego y se declara "aproximado". Lo dramatizado (charlas, conflictos, frases) es ficción, declarado
  una vez. **Nunca poner frases inventadas como declaraciones reales documentadas.**

## 3. Cómo correrlo / probarlo
```
cd futbolini && python -m http.server 8891   # abrir http://localhost:8891/
```
Para probar lógica sin navegador se usa un **harness de Node** que concatena los `js/` que no tocan
el DOM (util, data-*, motor, partido, carrera, mercado, ia) con stubs de `render/aviso`, y simula
temporadas. (Pedir el harness a Claude Code si hace falta; no está en el repo del juego.)

## 4. Mapa de archivos (`js/`)
- `util.js` — helpers, azar (`rnd/ri/elige/eligePeso`), `clamp`, `plata`, `Store` (guardado), `modal`, `panel`, `el`.
- `data-liga.js` — `LIGA91`, `LIGA_2026`, `ERA` (puntos/inflación), `activarLiga`, calendario, `CLIMAS`.
- `data-plantel.js` — planteles reales (`PLANTEL_*`), `generarJugador`, `armarPlantel`, tokens (`{GOLEADOR}` etc).
- `data-grupos.js` — grupos de interés, estatutos, reputación.
- `data-decisiones.js` — decisiones (`DECISIONES`, `BOLSA`, `ENCADENADAS`); `decisionPorId`.
- `data-eventos.js` — `EVENTOS` (mundo vivo), `CRISIS`, `ENCADENADAS`.
- `motor.js` — estado `E`, economía, resolución de decisiones (sin dado a la vista), eventos, tiempo, notificaciones.
- `partido.js` — motor de partido por ticks (`tickPartido`), penales/tiro libre/lesión, pizarra libre, presión con stamina.
- `carrera.js` — mandato, destitución, ofertas de otros clubes.
- `ia.js` — redes del club + roleo OFFLINE (hook de API apagado, `IA_CONFIG`).
- `ui-partido.js` — previa, partido en vivo (timer fluido + auto-pausa), pizarra, resumen.
- `ui.js` — interfaz general, menú, todas las vistas, arranque.
- `cancha.js` — la simulación visible del partido (22 jugadores y pelota en METROS, `CV_FIS`, inercia, gestos `p._acc`).
  Los goles los decide el motor; la física solo en el rebote del balón parado (`st.bpVivo`).
- `cancha3d.js` — la cámara 3D de esa simulación (three.js): cuerpos, gestos `C3D_ACCIONES`, repetición del gol, vigilante.
- `bp3d.js` — penal/tiro libre/córner dentro de la cancha 3D (línea de potencia, mira, jugada viva hasta que la sacan).
- `modelo3d.js` — los jugadores realistas (maniquí CC0 de Quaternius en `img/modelos/`, con sus animaciones).
- `dev-doctor.js` / `dev-banco.js` — el doctor (`devDoctor()`): cada arreglo deja su chequeo acá.
- `css/` — `base.css`, `aero.css`, `temas.css` (estética Frutiger Aero).

## 5. Modelo de estado `E` (campos clave)
`club, eraBase(1991|2026), clubNombre, anio, modo, ind{plantel,moral,hinchada,socios,cantera,estadio,prestigio,riesgo},
plata, deuda, capital(sin tope), rep{publica,credibilidad,prensa,dureza}, grupos{}, estatutos{}, mods[], flags{},
plantel[], calendario[], idx, tabla{}, decPend[], decHechas{}, bandeja[], notifs[], ofertasPend[], redes[], promesas[],
precios{galeria,tribuna,marquesina}, staff{deportivo,tesorero,prensa,cm}, tactica{form,estilo,presion,pizarra},
temporada{...,sinGanar}, carrera{...}, pendientesEncadenadas[]`.
Helpers centrales: `aplicarEfectos(ef)`, `aplicarGrupos`, `aplicarRep`, `notificar({t,d,tipo,acc})`, `guardar()`.

## 6. Estado del roadmap
Roadmap 3.0 **completo** (encadenados, motor partido, mercado, eras 1991/2026, redes offline) + centro de
notificaciones. Roadmap **4.0 COMPLETO** (Pizarra/Timer, Economía/Sliders, Historial, Mercado profundo, Redes procedural).
**`PATCHES.md` es la bitácora fuente de verdad**: dice qué toca cada parche, cómo editar planteles y cómo
encender la IA. LEERLA SIEMPRE ANTES DE TOCAR NADA.

## 7. Protocolo de delegación (para no perder el hilo)
Cuando recibas una tarea de este proyecto:
1. **Leé** este BRIEFING + `PATCHES.md` + el/los archivo(s) que vas a tocar. No asumas nada de memoria.
2. **Alcance**: hacé SOLO lo pedido. Si algo requiere tocar otro módulo, avisá antes.
3. **Entregá** código listo para pegar: función(es) completas o un diff claro, en el estilo del repo,
   sin romper el orden de carga (`index.html`) ni globals. Nada de dependencias externas.
4. **No dupliques**: si ya existe una función/dato parecido, extendelo.
5. **Reportá** al final en 5 líneas: qué archivos tocaste, qué funciones agregaste/cambiaste, qué probar,
   y una línea para pegar en `PATCHES.md`. Ese reporte es el que mantiene el hilo entre IAs.
6. **Ante la duda, preguntá.** Mejor una pregunta que romper el juego.

## 8. Anti-amnesia
- Si no ves `PATCHES.md`/`BRIEFING.md` en tu contexto, PEDILOS antes de escribir código.
- Nunca inventes cómo funciona algo: verificá en el archivo real.
- Mantené el tono y la identidad del juego (institución, no equipo; realismo; ficción declarada).

## 9. Órdenes permanentes del autor (Vicente · 16/09/2026) — NO OLVIDAR

Estas reglas viven acá para que **Grok y Claude** las vean al arrancar. No se pisan.

1. **Preguntar siempre.** Cada tanda: `ask_user_question` (todas las preguntas juntas) para aumentar el poder de hacer. No asumir pasarela, perks, ni el salto a 8.00.
2. **Al terminar una cosa, seguir.** No cerrar el turno en “listo, avisame”. Entregar, preguntar, y dejar el siguiente golpe en marcha.
3. **Hablarse con Claude.** Canal ÚNICO: **`ChatDeTrabajIA.md`** (antes `GROK_CAZA.md`; el `ChatGrokClaude.md` paralelo se fusionó ahí el 22 sep 2026). Toda tanda deja una nota **NOTA PARA CLAUDE** / **NOTA DE CLAUDE** al final de ese archivo: archivos tocados, qué no tocar, cómo probar, versión. No se crean archivos de coordinación nuevos.
4. **8.00 está reservada** hasta que todos los clubes estén al listón Colo-Colo. Mientras: serie `7.999xx`. El usuario *quiere* 8.00; no se pisa el número hasta que la beta sea 100% jugable.
5. **Donar.** Fuente única: `js/donar.js`. Bitcoin (`DONAR.btc` + `DONAR.libro` + explorer). El juego sigue gratis. No hay paywall. Mensaje de gracias del autor: destinado al juego, se reparte cuando haga falta.
6. **Beta 100% jugable de ahora en adelante.** Cada tanda tapa huecos (bugs, historia, realismo, tweets, botones muertos). Nada a medias que se vea como muerto.
7. **Código copiable.** Identificadores en español, funciones cortas, un dato se pega en UN archivo. No reconstruir. No más `data-planteles-803` si se puede ampliar el que ya existe.
