# FUTBOLINI 3.0 — Bitácora de parches

## 7.9024 · El penal se patea en la cancha (no es un formulario)
**Archivos:** `js/ui-partido.js`, `css/gol.css`, `css/movil.css`, `css/temas.css`, `js/dev-doctor.js`, `js/util.js`, `index.html`, tests, Chat
- Pedido del autor + nota de Claude 7.9023: el penal era **tres botones de lista** al costado de una cancha chica. El momento más tenso del fútbol no puede ser un formulario.
- Dirigir un penal / tiro libre / córner **abre de una** la escena 3d: estadio, arco, arquero. Los pateadores son fichas sobre la cancha. Arrastrás al rincón y soltás (o apretás Patear en el pie).
- El motor no se tocó: `penResolver` / `cornerResolver` / palo con rebote siguen. Solo cambió **cómo se siente**.
- Tiro libre y córner traen «En corto» en el pie, no un menú de 3 antes.
- Doctor: chequeo `arco_escena_3d`. Insano ya no desborda 8px a 390. Traje 7.9020–7.9023 (Ajustes alcanzable, Doctor, copas vivas). **No es 8.00.**

## 7.9019 · GitHub de verdad + celu al elegir club
**Archivos:** `js/util.js`, `js/ui.js`, `js/ventanas.js`, `css/movil.css`, `index.html`, tests, Chat
- GitHub seguía en **7.9010** (el celu no tenía el arreglo). Subido a `main`.
- Badge **7.9019** visible en el celu. CSS/JS con `?v=7.9019` para no quedar pegado al JS viejo.
- Elegir club: la ventana cabe, el texto se recorre adentro, **Empezar** queda a mano. El fondo no se mueve.
- Tests T70. **No es 8.00.**

## 7.9018 · Agua 2 (rival honesto, FIFA, dock, tablas)
**Archivos:** `css/movil.css`, `js/ui.js` (`_pasadoRival`, calendario, panel agua), `util.js`, `test/pruebas_core.js`
- Racha: no muestra «Cómo viene» vacío ni 1.º con 0 partidos. Una sola frase si es temprano.
- Celu: paneles con aire, FIFA en columna de vidrio, dock con el nombre entero, tablas con filas sueltas.
- Calendario no duplica el próximo en «Lo que viene». Tests T69. **No es 8.00.**

## 7.9017 · Pull GitHub (jornada viva + alma épocas) sin pisar el celu
**Archivos:** `ui-jornada.js`, `data-preguntas-92.js`, `mundo-vivo.js`, `data-alma-arg.js`, `data-epocas-alma.js`, `mundo-epoca.js` (nuevos de Claude), `federacion-poder.js`, `ui.js`, `idiomas.js`, `css/base.css`, `index.html`, `util.js`, tests
- Claude en GitHub ya había subido 7.9011–7.9016 (fecha en vivo, preguntas que no se repiten, mundo que respeta el año, FIFA con cara, 60 épocas de ALMA_EPOCA). En el sandbox esos números eran el celu.
- Traje su repo (`4fdbe30`) y lo uní acá. **El celu de 7.9015/7.9016 sigue** (`movil.css` último, pie sticky, dock cinta, agua en ligas/tablas).
- Avanzar dice Jugar / Avanzar semana / Cerrar temporada. El rival muestra racha. Después del partido se ve la fecha.
- Tests T68 + pruebas_dev de Claude. **No es 8.00.**

## 7.9016 · Agua en el celu (ligas, épocas, tablas, scroll)
**Archivos:** `css/movil.css`, `index.html` (movil.css al final), `ui.js`, `util.js`, `test/pruebas_core.js`
- El texto de la ventana **se recorre con el dedo** (flex 1 1 0% — en Android `auto` no paneaba).
- Épocas: una por fila. Ligas: cinta de vidrio. Tablas con aire; el once ya no pierde Niv/For.
- 1925 no muestra el contexto 2026. Tests T67. **No es 8.00.**

## 7.9015 · Ventanas caben en el celu + dock cinta
**Archivos:** `css/movil.css`, `css/so.css`, `css/base.css`, `js/ventanas.js`, `js/ui.js`, `js/idiomas.js`, `js/util.js`, `test/pruebas_core.js`
- **Elegir club en el celu:** la ventana ya no se come el botón. Cabe en la pantalla (max 92dvh), el texto se mueve adentro, el fondo no. Empezar vive en un pie sticky (`montarPieSO`). Caption min/max escondidos: no hay que arrastrar.
- **Dock:** cinta de todas las secciones (menos ⚙️), se recorre con el dedo. «Más» queda como opción en **el mismo** bloque Navegación de Ajustes (PC + celu juntos). No 3 ventanas.
- Tests T66. **No es 8.00.**

## 7.9014 · Primera B al listón, aviso en Ajustes, ventanas CDN
**Archivos:** `data-alma-9014.js` (nuevo), `ventanas.js`, `ui.js`, `donar.js`, `idiomas.js`, `css/inicio.css`, `index.html`, `util.js`, `test/pruebas_core.js`
- **Primera B al mismo listón que AFA:** 16/16 clubes de la B a rico (≥6 cartas+arcos). Picker: cinta Primera → Argentina/AFA → Primera B → Segunda, con listones Vista de igual peso.
- **Aviso de anuncio:** hueco a futuro (apretás y un día sale uno). Hoy pausa de 6 s. Vive en **Ajustes**. Nadie te obliga. Sacado del inicio / Más / arranque.
- **Ventanas del CDN:** `unpkg.com/7.css@0.21.1/dist/gui/window.css` (solo window.css). Si falla, `css/vendor/7-window.css`. `so.css` sigue de plan A. Tests T65. **No es 8.00.**

## 7.9010 · Ventana real, pool de todos, CPUs que envejecen, palo adentro
**Archivos:** `mercado.js`, `data-plantel.js`, `motor.js`, `ui-partido.js`, `idiomas.js`, `util.js`, `test/pruebas_core.js`
- Firmar **solo con la ventana** (ene-feb / jun-jul). Fuera: negocias y dejas **preacuerdo** (trato firme a un precio, o palabra para confirmar al abrir). Si el mercado sube, el firme te cubre; si baja, es el trato.
- Objetivos = jugadores **reales de todos los clubes** (CPU), no inventados. Buscador. Al fichar salen del plantel CPU; al vender, entran.
- Cada club CPU envejece, se retira a los 37 y se mueve en el mercado. En 2050 ya no están los de 2026.
- Palo: la pelota rebota y **puede entrar**. Tests T61. **No es 8.00.**

## 7.9009 · Córner no siempre gol + palo + mercado 24/7
**Archivos:** `ui-partido.js`, `partido.js`, `mercado.js`, `ui.js`, `util.js`, `idiomas.js`, `gol.css`, `test/pruebas_core.js`
- **Córner:** el minijuego aéreo ya no usa `penResolver` + `iner*40` (eso daba gol ~siempre). `cornerResolver` en banda 0.06–0.30, igual que `centroCorner`.
- **Arco:** el arquero tiene manos SVG que se estiran al atajar. El palo existe de verdad (`penResolver` puede devolver `palo`) y la pelota rebota.
- **Mercado:** `puedeFirmar()` siempre true. La ventana ene-feb / jun-jul solo cambia la lluvia de ofertas, no traba la firma. **Revertido en 7.9010** (el autor: abierto cuando el mercado lo permite).
- **Pulido A (sin so.css/aero.css):** Calendario abre con el próximo compromiso; Plantel abre con el once probable.
- Tests T60. **No es 8.00.**

## 7.9008 · Cancelar 40 temps = rollback + azar
**Archivos:** `motor.js`, `partido.js`, `ui.js`, `util.js`, `idiomas.js`, `data-formato2026.js`, `test/pruebas_core.js`
- Cancelar la simulación de N temporadas **vuelve al año de origen** (snapshot JSON + `activarLiga`).
- Cada corrida lleva una sal `E._simSal`: la misma fecha no produce el mismo marcador.
- Overlay: «Cancelar y volver al año de origen». Tests T59. **No es 8.00.**

## 7.9007 · Cuatro bugs del autor (jornada, sud, hold, 40 temps)
**Archivos:** `partido.js`, `ui-partido.js`, `ui.js`, `data-liga.js`, `data-copas2026.js`, `mundo.js`, `motor.js`, `idiomas.js`, `gol.css`, `index.html`, `util.js`, `test/pruebas_core.js`
- **0 PJ:** `emparejarFecha` con `seen` por club. `simularResto` stub + completa la jornada.
- **Sudamericana:** 8 grupos A–H (CONMEBOL 19 mar 2026). Ya no 3.
- **Partido:** `P._holdUI` + barra «Vuelve al partido». Tocar otra sección pausa, no borra las decisiones.
- **40 temporadas:** overlay con año + cancelar. `E._bulkSim` salta mundo/guardar/notifs. No se pega.
- Gancho Claude: `E.flags.fixtureHostil` voltea locales impares 1–10.
- Tests T58. **No 8.00.**

## 7.99956 · En línea + login + voseo de datos
**Archivos:** `nube.js`, `ui.js`, `css/base.css`, `servidor.js`, `ui-partido.js`, `data-formato2026.js`, `data-decisiones-plus.js`, `data-superprompt-83.js`, `pulido.js`
- **Ajustes:** «Hay x personas jugando ahora» con botón verde que parpadea. Latido `/api/presencia`.
- Login 👤: correo/clave con etiquetas, ver clave, Enter, recuerda el mail.
- Voseo de datos (lista Claude 12) a tú neutro; pulido se queda en chilensis; Argentina conserva `jugás`.
- Traje Claude 8–12 (O'Higgins, ANFP→AFA, voseo UI). Tests T49. **No 8.00.**

## 7.99955 · El 45' de verdad + 11 DTs AFA
**Archivos:** `partido.js`, `ui-partido.js`, `data-planteles.js`, `util.js`, `test/pruebas_core.js`
- **Descanso clavado al 45'.** El reloj saltaba 2–4 min (44→48) y se comía la ventana `min<48`. Ahora, si el próximo tick cruza 45, `P.min=45` y dispara `entretiempo` (igual que el 90' de descuento). Momentos tácticos: 46 afuera (`[12,32,52,64,76,84]`). `pasoEnVivo` no deja que un momento tape el HT.
- **11 DTs AFA** con fuente sep 2026 (Vojvoda, Medina, De Felippe, Diez, Zielinski, Vaccari, Flores, Palermo, Sanguinetti, Franco, Forestello). IIFE `dtsAfa11` al final de `data-planteles.js`.
- Macul: River/Boca no hablan de Macul. Frase meta ya sacada por Claude.
- Tests T48. **No 8.00.**

## 7.99954 · Merge Claude + perder se siente
**Archivos:** `partido.js`, `data-caza-97.js`, `data-rigor-801.js`, `pulido.js`, `ventanas.js`, `ui.js`, `index.html`, `css/aero.css`, `css/base.css`, `css/vendor/7-window.css`, `js/data-afa-rigor.js`, `js/dev-*.js`
- Traje a Claude (Opus 4.8): 7.css local, editor de rigor, AFA 98%, barra/mobile, **bug Macul** (River/Boca/Independiente no veían su carta).
- `tieneRasgo` ya no está dos veces.
- **Perder se siente:** `planCuandoVasPerdiendo`. Ultraofensivo abajo abre el partido; defensivo se cierra. Al 55' hablan capitán y tribuna.
- Planteles siguen en 2 archivos. Tests T47. **No 8.00.**

## 7.99953 · Menos archivos huevo (planteles)
**Archivos:** `data-planteles.js` (nuevo, ex 88–95), `data-planteles-epoca.js` (nuevo, ex 99+800–802), `index.html`
- 12 scripts → **2**. Mismo contenido, mismo orden interno, mismos IIFE.
- Se borraron `data-planteles-88.js` … `95.js`, `99.js`, `800.js`–`802.js`.
- PEGAR: 2026 en `data-planteles.js`; otras épocas en `data-planteles-epoca.js`.
- Tests T46. **No 8.00.**

## 7.99952 · Dirigir de verdad + copas del país + mercado con voces
**Archivos:** `partido.js`, `ui-partido.js`, `mercado.js`, `ui.js`, `donar.js`, `data-segunda2026.js`, `css/pulido.css`, `test/pruebas_core.js`
- **Plan en vivo:** `snapshotPlan` / `reaplicarPlan`. En partido (seguir/dirigir) hay botón 📋 Plan: mentalidad, estilo, presión, bloque, ritmo se sienten YA. Más de 2 retoques marean (orden −1.1).
- **Entretiempo:** `tickPartido` dispara `{tipo:"entretiempo"}` al cruzar 45'. Siempre (Dirigir y Ver en vivo). Charla + pizarra.
- **Copas del país:** `panelCopasPais` — aunque no clasificaste, ves últimos partidos de copa + punteros. Segunda 2026 sigue fuera de Copa Chile, pero mira el cuadro.
- **Mercado:** ya no es un botón. `jugadorQuiereSalir` (moral, ídolo, cláusula, edad). Hablan jugador, representante si tiene (`tieneManager`), prensa (nombres reales, frases ficción) e hinchada. Puede plantarse; hay que convencerlo.
- **Libro BTC:** `alias` opcional (`donarAlias`). Si no va, «anónimo».
- **PEGAR Segunda:** molde comentado al final de `data-segunda2026.js`. Planteles siguen cantera.
- Tests T45.

---

Registro de todo lo que se fue construyendo sobre la Fase A, para tenerlo a mano
en futuras actualizaciones. Cada bloque dice **qué se hizo**, **qué archivos toca**
y **funciones/datos clave**. Al final: cómo **editar planteles** y cómo **encender la IA**.

> Red de seguridad: la carpeta es un repo git. `git log --oneline` lista los commits.
> Para volver al estado anterior a los cambios: `git checkout c29776a -- .`

---

## Mejora 1 · Eventos encadenados (efecto mariposa)
**Archivos:** `motor.js`, `data-eventos.js`, `data-decisiones.js`, `ui.js`
- `encadena:{id,en}` en una opción/desenlace agenda otra decisión N fechas después.
  Cola en `E.pendientesEncadenadas`, madura en `procesarEncadenadas()`.
- Banderas: `flag:"x"` / `flags:{x:true}` en una opción; otros eventos las leen con `peso:E=>E.flags.x?...:0`.
  Acción `limpiaBandera:x` para consumirlas.
- Mala racha: `E.temporada.sinGanar` (cuenta partidos sin ganar); a 4 dispara `enc_racha`.
- Oferta de medianoche antes de semifinal/final → `enc_medianoche` → secuela `enc_factura`.
- Pool de decisiones disparadas: `ENCADENADAS` en `data-eventos.js`.
- Contexto semanal: `eventosDeContexto()` (se llama en `avanzar()`).

## Mejora 2 · Motor de partido
**Archivos:** `partido.js`, `data-liga.js`, `ui-partido.js`
- Penales reales: `cobrarPenal(pateador,arquero)` (~78% base, ajusta por nivel; tope 55–92%).
- Polémica arbitral en minutos calientes: `polemicaArbitral()` (penal dudoso / gol anulado), sesgada por `modSuma("arbitraje")`.
- Clima por fecha: `CLIMAS` + `climaDeFecha(mes)` en `data-liga.js`; `part.clima` afecta cansancio y precisión.
- Atajos de teclado (modo dirigir/seguir): `partidoTeclas()` en `ui-partido.js` — Espacio = pausa, 1/2/3 = orden rápida.

## Mejora 5 · Mercado (base) → **Mercado 2.0**
**Archivos:** `mercado.js` (nuevo), `ui.js`, `index.html`
- Negociación de 4 pilares: precio · sueldo · rol · interés del jugador (`interesJugador`, `clubAcepta`, `cerrarFichaje`).
- **Barras editables** de precio y sueldo (`<input type=range class="rango">`) con lectura en vivo.
- Ofertas entrantes **persistentes** en `E.ofertasPend`, llegan como **notificación accionable** (`generarOfertasSemana()` en `avanzar()`).
- Rechazo con **enfriamiento**: `E.mercadoLog.rechazadas[jid]`; caducan a 3 fechas (`caducarOfertas()`).
- Vender proactivamente: `buscarComprador(j)` (botón en Mercado y en la ficha del jugador).
- Ventana por mes: `mercadoAbierto()` (ene-feb y jun-jul).

## Centro de notificaciones
**Archivos:** `motor.js`, `ui.js`, `index.html`, `css/base.css`
- `notificar({t,d,tipo,acc,extra})` → registro persistente en `E.notifs` (tope 80) + bandeja semanal.
- Campana con badge (`#btnAvisos`) + sección **Avisos** (`vistaAvisos`) con avisos accionables arriba.
- **Todo** rutea por acá: resultados de partido, decisiones, eventos, crisis, copa, mercado, cierre de temporada, retiros, redes, promesas.

## Decisiones · variedad y arreglos
**Archivos:** `data-decisiones.js`, `data-eventos.js`
- 6 decisiones nuevas en `BOLSA`: `b_joya`, `b_sponsor_gris`, `b_dt_ultimatum`, `b_clasico`, `b_estrella_lesion` (+ variantes).
- Reescritos los desenlaces "a media máquina" / "no pasó nada" para que impliquen consecuencia y muevan indicadores.

## Mejora 3 · Sistema de eras (1991 / 2026)
**Archivos:** `data-liga.js`, `data-plantel.js`, `motor.js`, `partido.js`, `ui.js`, `util.js`
- `ERA={1991,2026}` con `puntosVictoria` (2 vs 3) e `inflacion`. `puntosVictoria()` reemplaza los 2 pts hardcodeados.
- `LIGA_2026` (16 clubes reales) + `activarLiga(base)` que setea `LIGA_ACT` y `CLUB_POR_ID` según la época. `baseEra(anio)`, `eraDe(base)`.
- Club por época: `CLUB_INFO_2026`, `IND_BASE_2026`, `CAJA_BASE_2026`; selección en `datosEra(base)` y `nuevaPartida`.
- Planteles 2026 reales (aprox.) en `data-plantel.js`; inflación aplicada a jugadores **generados** (`inflacionEra()`).
- Retiros (edad ≥ 37) + regens de cantera en `nuevoAnio()`.
- Inicio con selección de época (`elegirEpoca`); `vistaHistoria` adaptada para 2026.

## Mejora 4 · Redes del club + roleo (OFFLINE)
**Archivos:** `ia.js` (nuevo), `ui.js`, `ui-partido.js`, `partido.js`, `motor.js`, `index.html`, `css/base.css`
- Sección **Redes** (`vistaRedes`): barra de texto libre + frases predefinidas (`POSTS_PREDEF`).
- Análisis **offline** por palabras clave: `analizarOffline(texto)` → `{sentimiento, promesa, consecuencia}`.
- `aplicarPost(texto,ev)` mueve moral/hinchada/prensa/rep y registra en `E.redes`.
- Promesas públicas con condición (`E.promesas`): "gano o me voy" → `chequearPromesas()` al terminar el partido → si no cumple, `destituir()`.
- Roleo con el capitán antes de finales: `charlaCapitan(tono)` (evalúa según la moral). Botón en Redes y en la previa.
- **Hook de API apagado** (ver abajo).

---

## ✏️ Cómo editar / agregar PLANTELES (fácil, sin tocar lógica)

Todo está en **`js/data-plantel.js`**, arriba del archivo, en arrays. Formato de cada jugador:

```
["Nombre Apellido", "POS", edad, nivel, proy, sueldo, valor, ["rasgo1","rasgo2"]]
```
- **POS**: `"ARQ"`, `"DEF"`, `"VOL"`, `"DEL"`.
- **nivel / proy**: 28–97 (proy = techo del jugador). **sueldo / valor**: en millones (MM$).
- **rasgos**: texto libre; algunos tienen efecto de juego (`"capitán"`, `"ídolo"`, `"penales"`, `"definición"`, `"goleador"`, `"de la cantera"`).

**Editar un plantel 2026:** cambiá el array correspondiente (`PLANTEL_CC_2026`, `PLANTEL_UCH_2026`, `PLANTEL_UC_2026`, `PLANTEL_PAL_2026`).
**Agregar plantel a un club que hoy se genera (ej. Limache 2026):**
1. Creá `const PLANTEL_LIM_2026=[ ... ];` con el mismo formato.
2. En `PLANTELES_REALES`, agregá `LIM:{2026:PLANTEL_LIM_2026}`.
Los huecos hasta 22 jugadores se completan solos con generados.

**Editar clubes de la liga 2026:** `js/data-liga.js` → array `LIGA_2026`
(`{id, n, c, fuerza, aforo, est, ciudad}`). `fuerza` 0–100 calibra el nivel del rival.
**Datos base de un club jugable 2026:** `js/motor.js` → `CLUB_INFO_2026`, `IND_BASE_2026`, `CAJA_BASE_2026`.

> Los 5 clubes jugables son `CC`, `UCH`, `UC`, `PAL`, `LIM`. Mantené esos ids.

> **Pendiente / a mejorar:** hoy los planteles 2026 son *aproximados*. Cuando subas los
> definitivos, se pegan en los arrays de arriba. (Idea futura: pantalla "Editor/Admin"
> para editar planteles dentro del juego y guardarlos en localStorage — pedir si se quiere.)

---

# ─────────────── FUTBOLINI 4.0 (expansión de simulación) ───────────────
Orden de programación acordado: **Pizarra/Timer → Economía/Sliders → Historial → Mercado → Redes.**

## 4.0 · Bloque 1 — Motor de partido fluido + Pizarra libre
**Archivos:** `partido.js`, `ui-partido.js`, `data-decisiones.js`, `css/base.css`
- **Motor por ticks:** `tickPartido(P)` avanza el reloj un poco y devuelve UN evento
  (`gol/golRival/penal/penalRival/tiroLibre/lesion/tarjeta/chance/relato/polemica`).
  Los de acción se devuelven SIN resolver para poder auto-pausar. `correrHasta()` los
  auto-resuelve para el modo Simular.
- **Timer realista + auto-pausa:** `correrEnVivo()`/`pasoEnVivo()` con `setInterval`
  (velocidad `VEL_PARTIDO`, botones Lento/Normal/Rápido + Pausa). En Dirigir se auto-pausa
  en penal (elegís pateador), tiro libre (al arco/centro/corto) y lesión (recambio/aguantar)
  vía `mostrarAccion(ev)`, y en los momentos tácticos vía `mostrarMomento()`.
- **Presión con peso real:** `PRESIONES` ahora trae `recup` (recuperar arriba) y `expo`
  (exponer defensa). En `peligro()` se aplican FUERA del clamp para que pesen; el cansancio
  (`P.cansancio`, drena según `desgaste`) apaga el pressing y agrava la exposición. Barra de
  físico del equipo en pantalla.
- **Pizarra libre:** grilla 5×5 (`PIZ_FILAS/PIZ_COLS`). `pizarraDesdeFormacion(once)` arma el
  default; `formaLibre(piz)` deduce ataque/orden/ancho (permite esquemas asimétricos) y
  alimenta `fuerzaEquipo()`. UI: `modalPizarra(part)` (tocar jugador → tocar celda). Se guarda
  en `E.tactica.pizarra`; "volver a formación clásica" la limpia.
- Guardas anti-crash: `pintarPartido`/`cerrarPartido` chequean `P_ACTUAL` nulo; `P.cerrado`
  evita doble cierre (un solo `terminarPartido` por partido).

## 4.0 · Bloque 2 — Economía viva, sliders e inversiones
**Archivos:** `motor.js`, `ui.js`, `ui-partido.js`, `carrera.js`
- **Capital sin tope:** `aplicarEfectos`/`nuevoAnio`/`evaluarMandato` ya no clampean el capital a 100
  (se guarda y muestra sin techo). Su EFECTO en el motor de decisiones se suaviza con `capEf=Math.min(120,E.capital)`.
- **Sectores del estadio con sliders:** `SECTORES` (galería/tribuna/marquesina, cada uno con cuota, precio
  de referencia y elasticidad). `taquilla(part)` reemplaza al viejo `ingresoPartidoLocal` de 3 tiers.
  `E.precios={galeria,tribuna,marquesina}` (default `preciosDefault()`, escala con `inflacionEra()`).
  UI: sliders en Finanzas con **proyección en vivo** (`proyeccionTaquilla`) — público, % de aforo e ingreso.
- **Deuda con impacto real:** en `tickSemana`, si la caja no cubre planilla → `flags.sueldosAtrasados`
  (moral cae semana a semana + aviso); deuda > 4000 → `flags.clausura` + `clausuraFactor()` baja el aforo/taquilla.
  Precios altos/baratos derivan la hinchada (`precioPromedioRatio()`).
- **Inversiones** (panel en Finanzas): mejorar estadio, campaña de propaganda, y **contratar Community Manager**
  (`E.staff.cm`) — el CM se usará en el bloque de Redes.
- Nota: el viejo `E.precioEntrada` quedó obsoleto (se mantiene por compatibilidad, ya no se usa).

## 4.0 · Bloque 3 — Historial, tablas y efemérides
**Archivos:** `motor.js`, `partido.js`, `ui.js`, `ui-partido.js`
- **Tablas históricas:** `E.historialAnual` (copia profunda de la tabla final + goleador por año), se llena en
  `finDeTemporada` vía `guardarHistorial()`. UI: panel "Temporadas jugadas" en `vistaHistoria` +
  `modalTablaHistorica(h)` para ver la tabla final de cada año. `tablaOrdenada()` centraliza el orden.
- **Resultados de la fecha + tabla al día:** `simularResto` guarda los otros partidos en `E.ultimaFecha`;
  `terminarPartido` devuelve `posAntes`/`posDespues` (salto de posición) y `golesDetalle`/`tarjetas`/`lesionados`.
- **Caja de resumen (efemérides):** `cerrarPartido` muestra goles con minuto y autor, tarjetas, lesiones,
  hitos (`hitosPartido`: manita, goleada, valla invicta, hat-trick/doblete, gol de juvenil), salto de posición,
  otros resultados de la fecha y una mini tabla (top 5 + tu posición). `regGol()` captura goles con minuto.
- **Prensa manual/automática:** `E.prensaAuto` (toggle en el post-partido). Manual → mini-decisión contextual
  (`opcionesPrensa` por resultado); automático → el ayudante resuelve neutral. `seccionPrensa(p,res)`.

## 4.0 · Bloque 4 — Mercado de fichajes profundo
**Archivos:** `mercado.js`, `motor.js`, `partido.js`, `ui.js`
- **Panic sell:** `ventaFlash(j)` vende YA por 40-55% del valor con castigo de directorio/credibilidad
  (hinchada extra si es referente). Botón "Rematar" en Mercado y en la ficha del jugador.
- **Préstamos:** estado `j.cedido={desde,hasta,club}`. `cederPrestamo(j)` (juveniles ≤23, `puedeCeder`);
  vuelven en `nuevoAnio` con `+ri(3,8)` de nivel. Los cedidos NO cuentan en `onceIdeal`/`planillaAnual`/`mediaPlantel`.
  Panel "Cesiones a préstamo" en Mercado + botón en la ficha; marca 🔄 en el plantel.
- **Lluvia de ofertas:** `generarOfertasSemana` refactorizada (`crearOfertaEntrante`): ~62% por semana en
  ventana (con chance de una segunda) vs ~18% fuera.
- **Negociación en 2-3 pasos:** `modalComprar` ahora es por etapas — tu oferta (sliders) → contraoferta del
  club/jugador → aceptás / insistís (suben la vara, a las 3 rondas se levantan) / te retirás.

> Nota de testing: el navegador MCP CACHEA los `.js` por origen. Para verificar cambios, usar un
> puerto nuevo (`python -m http.server 889X`) o cache-bust; el harness de Node siempre lee los archivos reales.

## 4.0 · Bloque 5 — Redes sociales procedural  ✅ (cierra el 4.0)
**Archivos:** `js/redes.js` (nuevo), `ui.js`, `motor.js`, `partido.js`, `mercado.js`, `ia.js`, `index.html`
- **Timeline procedural** (`E.timeline`): hinchas/prensa/jugadores/club postean solos vía `redesReaccion(tipo,data)`,
  enganchado en resultados (`terminarPartido`), fichajes (`cerrarFichaje`), ventas (`ventaFlash`/`responderOferta`)
  y precios (slider de Finanzas). UI: panel "Timeline" en `vistaRedes`. Los posteos del DT (ia.js) también entran.
- **Seguidores** (`E.seguidores`): suben con victorias/fichajes/buenas campañas, bajan con derrotas/ventas de ídolos/precios altos.
- **Community Manager** (`E.staff.cm`, se contrata en Finanzas): `campanaCM("humo"|"serio")` — humo sube hinchada/seguidores
  a costa de credibilidad; serio suma credibilidad. Botones en `vistaRedes`.
- **Sponsor digital**: `ingresoDigital()` = 2% de los seguidores/año (solo con CM), entra en `ingresosAnuales`/`ingresoSemanal`.

## ✅ ROADMAP 4.0 COMPLETO (Bloques 1-5). Próximas mejoras: las que definas / la lista pendiente del usuario.

---

## 🔌 Encender la IA (queda APAGADA por defecto, no gasta nada)

Todo el hook está en **`js/ia.js`**. Para activarlo cuando haya backend con llave:

```js
IA_CONFIG.activa   = true;
IA_CONFIG.endpoint = "https://tu-backend/evaluar"; // NUNCA pongas la API key acá
```

El juego hará `POST` a ese endpoint con:
```json
{ "tarea":"post_red_club", "club":"...", "texto":"...", "contexto":{...} }
```
y espera de vuelta:
```json
{ "sentimiento": -100..100, "promesa": {"hay":true,"texto":"...","tipo":"...","castigo":"destitucion|reputacion"} , "consecuencia":"texto corto" }
```
- La **llave de la API vive en el backend**, nunca en el HTML.
- Si `IA_CONFIG.activa` es `false` o el endpoint falla, cae automáticamente al análisis **offline** (nunca se rompe ni gasta).
- Función que decide: `evaluarPost(texto)` → usa API si `iaDisponible()`, si no `analizarOffline()`.

---

## 🧪 Testing
Hay un harness de Node que corre la lógica sin navegador (no está en el repo del juego,
vive en la carpeta scratchpad de la sesión). Carga los archivos de `js/` que no tocan el
DOM y permite simular temporadas completas. Para probar en el navegador:
```
python -m http.server 8891
```
y abrir `http://localhost:8891/`.

---

# ─────────────── PULIDOS POST-4.0 ───────────────

## Pulido v1 · Narrativa, ventas y Aero XP (2026-08-14)
**Archivos:** `js/redes.js` (reescritura), `js/mercado.js` (`ventaFlash`, `responderOferta`), `css/aero.css`
- `redesReaccion("venta")` con ramas: flash+ref / flash / ref mixto / normal / veterano. Ya no siempre "amurrado".
- Timeline más denso: más handles, frases contextuales en partido/ficha/precio, likes por tipo de autor.
- Notificaciones de venta varían por referente y edad (≥32 = ciclo natural).
- Aero: bordes duros + inset shadow estilo Luna/XP, botones con `:active`.

## Pulido v2 · Motor de partido narrativo (2026-08-14)
**Archivos:** `js/partido.js` (`tickPartido`, nuevas `fraseChance`/`fraseRelato`), `js/ui-partido.js` (reloj)
- Chance y color dejan de ser frases fijas: miran marcador, minuto, cansancio y clima.
- Más densidad de relato (0.18 vs 0.12) → menos ticks “vacíos” en modo dirigir/seguir.
- Reloj muestra 1T / 2T / FT.
- No se tocó la firma de `tickPartido` ni el loop de auto-pausa (penal/tiro libre/lesión).

## Pulido v3 · Ofertas con contraoferta + momentos tácticos (2026-08-14)
**Archivos:** `js/mercado.js` (`responderOferta` modo aceptar/contra/rechazar), `js/ui.js` (`tarjetaAviso`), `js/partido.js` (`momentoActual`), `js/ui-partido.js`
- Avisos y Mercado: 3 botones — Aceptar / Pedir más plata / Rechazar.
- Contraoferta: 42% suben 12-22%, 30% se mantienen, 28% se retiran ofendidos. Una sola contra por oferta (`of._contraHecha`).
- Momentos tácticos: 4ª opción de “confiar en el plan” en cada situación (menos sensación de solo reaccionar a botones).
- Teclas 1-4 ya soportadas por el handler existente.

## Pulido v4 · Textos editables (decisiones + eventos) (2026-08-14)
**Archivos:** `js/data-decisiones.js`, `js/data-eventos.js`
- Guía de edición al tope de cada archivo (campos, tokens, dónde va cada cosa).
- PLANTILLA copy-paste para decisiones nuevas y para crisis/encadenadas.
- Índice de todos los ids (DECISIONES, BOLSA, EVENTOS, CRISIS, ENCADENADAS).
- Marcadores `/* --- id | buzon | mes --- */` antes de cada bloque para buscar rápido.
- **No se cambió ningún campo ni lógica del motor** — solo organización y comentarios.

## Fix · Empezar partida (2026-08-14)
**Archivos:** `js/ui.js` (`elegirEpoca`)
- try/catch al armar briefing y al pulsar «Empezar».
- Si falla, muestra el error en aviso y en consola; no cierra el modal a ciegas.
- Orden: `nuevaPartida` primero → validar `E` → `cerrarModal` → `render`.

# ─────────────── FUTBOLINI 5.0 (Beta jugable) ───────────────
Orden: 6 bloques. Ejecución incremental. Estado global nuevo en normalizarEstado (motor.js):
E.perfil, E.dinastia, E.personal, E.flags.desfalco.

## 5.0 · Bloque 1 — Vida social, perfil y dinastía  ✅ (2026-08-15, autónomo)
**Archivos:** `js/reputacion.js` (nuevo), `motor.js`, `ui.js`, `index.html`, `css/aero.css`
- **Estado**: `E.perfil{nombre,nacimiento,avatar,orientacion,vidaSocial{publica,agenda[]}}`,
  `E.dinastia{generacion,linaje,limiteAnio:2100,historial[],sucesionPendiente}`,
  `E.personal{bolsillo,propiedades[],autos[]}`, `E.flags.desfalco=0`. Se inicializan en `normalizarEstado`
  (y `nuevaPartida` ahora la llama al final).
- **Perfil Aero** (`vistaVida`, sección "Vida" 🪪): ventana `.aero-window` con `.aero-avatar` (emoji ciclable),
  nombre/fecha de nacimiento (edad derivada)/orientación editables. `edadDT()`.
- **Vida social**: `salir()` → `resolverSalida(ev,modo)`. Pública sube prensa/pública con ~28% de filtración
  (escándalo + post de prensa); privada cuesta `E.personal.bolsillo` y bloquea prensa. Agenda en `E.perfil.vidaSocial.agenda`.
- **Dinastía**: `chequearSucesion()` en `nuevoAnio` (muerte/retiro por edad ≥74 con prob creciente, tope 90;
  año > limiteAnio → `finDeCarrera`). `sucesionPendiente` → `pantallaSucesion()` (guard en render, antes de enParo) →
  `asumirSucesor()` (gen++, conserva apellido/linaje/patrimonio/historia; hereda bolsillo; edad ~30).
- Verificado: harness (estado, salidas, sucesión con herencia, horizonte 2100, envejecimiento) + UI + regresión 4.0 sin errores.

## 5.0 · Pendiente
- **B2** Casino + corrupción/desfalco + redención (`js/casino.js`).
- **B3** Ticker de redes en vivo durante el partido.
- **B4** Paneles institucionales + conferencias de prensa interactivas.
- **B5** Modo histórico Colo-Colo 1989/1991→2008 (selector de inicio, línea temporal continua, hitos: quiebra 2002, camada Borghi 2006-07).
- **B6** Registro de goles completo (asistencia/tipo), filtros de mercado, timer 1x/2x/4x configurable.

## 5.0 · Bloque 2 — Casino, corrupción y redención  ✅ (2026-08-15)
**Archivos:** `js/casino.js` (nuevo), `motor.js`, `ui.js`, `data-eventos.js`, `index.html`
- **Casino** (`js/casino.js`): ruleta europea con odds reales (`APUESTAS_CASINO`, ventaja de casa ~2,7% verificada).
  `girarRuleta(apId,monto,pleno)` mueve `E.personal.bolsillo`. UI `modalCasino()` + `panelCasino()` (sección Vida).
- **Desfalco**: `desviarFondos(monto)` transfiere de `E.plata` (club) a `E.personal.bolsillo`, sube `E.flags.desfalco`
  y `E.ind.riesgo`. Se ofrece cuando `bolsillo<=0` (en Casino/Vida). `modalDesviar()`.
- **Auditoría**: `chequearDesfalco()` (semanal, en `avanzar`) — prob. crece con lo desviado y baja con credibilidad;
  dispara la encadenada `enc_investigacion_dirigencial` (data-eventos.js, 3 respuestas: colaborar / dilatar con imagen / negar).
  Acciones `cierraInvestigacion` y `limpiaDesfalco` en `ejecutarAccion`.
- **Redención** (`panelDesfalco()` en Finanzas, solo si hay desfalco): `procesoRedencion("devolver")` (monto ×1.2, cierra causa,
  sube credibilidad) o `("donar")` (donaciones comunitarias, cierra causa, sube comunidad). Ambas limpian `E.flags.desfalco`
  e `investigacionAbierta` → sin callejón sin salida.
- Verificado: harness (RTP ruleta, desvío, auditoría, decisión, redención) + UI + regresión 4.0/5.0-B1 sin errores.

## 5.0 · Bloque 6 — Motor, registro y mercado  ✅ (2026-08-15)
**Archivos:** `partido.js`, `ui-partido.js`, `mercado.js`, `motor.js`
- **Registro de goles completo:** `regGol(P,min,quien,propio,tipo,asist)`. Tipos: `jugada` (con **asistencia** ~60%),
  `penal`, `tiro libre`, `cabeza` (centro en dirigir), `autogol` (raro, ambos arcos, en `tickPartido`). El resumen
  post-partido muestra `[tipo]` y `(asist. X)`.
- **Filtros de mercado:** en "Objetivos" — Posición (ARQ/DEF/VOL/DEL), Jóvenes (≤23), Dentro de mi caja. `MERC_FILTRO`.
- **Timer 1x/2x/4x** (relabel de VEL_PARTIDO 420/240/110) + **auto-pausa configurable** (`E.config.autoPausa`, toggle en
  controles de Dirigir): con OFF, penal/tiro libre/lesión se resuelven solos sin frenar el partido.
- Verificado: harness (tipos de gol, asistencia 59,6%, filtros, config) + UI + regresión sin errores.

## ✅ FUTBOLINI 5.0: Bloques 1, 2 y 6 hechos. Pendientes: B3 (ticker en vivo), B4 (institución + conferencias), B5 (histórico 1989→2008, best-effort con datos a validar).

## 5.0 · Bloque 3 — Ticker de redes EN VIVO (FutbolGram)  ✅ (2026-08-15)
**Archivos:** `js/redes.js`, `ui-partido.js`, `partido.js`, `css/base.css`
- `tickerPost(P,ev)` (redes.js): genera posts cortos de hinchas/prensa por cada tick del partido según el evento
  (gol, gol rival, penal/penal rival, tiro libre, tarjeta, lesión, polémica, chance). Se acumulan en `P.ticker`
  (feed local del partido, no toca E.timeline).
- Hook en `pasoEnVivo` (después de `tickPartido`). `P.ticker` se inicializa en `iniciarPartido`.
- Render en `pintarPartido`: sección "📱 FutbolGram · en vivo" con los últimos posts (solo modos Seguir/Dirigir). CSS `.ticker/.tk`.
- Verificado: harness (genera por tipo de evento, se puebla en vivo) + UI + regresión sin errores.

## 5.0 · Bloque 5 — Modo histórico Colo-Colo 1989→2008  ✅ (2026-08-15)
**Archivos:** `data-plantel.js`, `data-eventos.js`, `motor.js`, `ui.js`
- **Planteles históricos reales** (stats estimadas): `PLANTEL_CC_1989`, `PLANTEL_CC_2002`, `PLANTEL_CC_2006`
  (en `PLANTELES_REALES.CC` bajo 1989/2002/2006/2007). Datos cruzados aportados por el usuario (fuentes públicas).
  Joyas con proyección alta para ventas (Margas 92, Bravo 94, Vidal 96, Alexis 97, Matías F. 95).
- **Selector de punto de inicio** (en `elegirEpoca`, solo CC época 1991): **1989 "La Reconstrucción"** o
  **1991 "La Gloria Libertadores"**. `anioInicio`. 1989 arranca sin Copa (calendario solo liga), eraBase 1991 (2 pts).
- **Línea temporal continua**: se juega año a año (nuevoAnio). Verificado 1989→2007 sin crashes.
- **Hitos**: crisis `cr_quiebra` (solo CC, año 2002 — administración judicial, 3 caminos: vender canteranos /
  convenio / resistir); evento `ev_camada` + acción `camadaBorghi` (CC 2006-2008: inyecta a Fernández, Vidal,
  Alexis, Valdivia, Suazo si no están, +cantera).
- Verificado: harness (planteles, quiebra por club/año, camada, timeline continua) + UI (selector) + regresión OK.

## FUTBOLINI 5.0: B1·B2·B3·B5·B6 hechos. Falta solo **B4** (paneles institucionales + conferencias de prensa).

## 5.0 · Bloque 4 — Institución profunda + conferencias de prensa  ✅ (2026-08-15)
**Archivos:** `data-grupos.js`, `motor.js`, `ui.js`, `ui-partido.js`
- **Interacción directa** (`INTERACCIONES` en data-grupos.js): panel en Institución con acciones por actor
  (Barra brava, Directorio, Prensa, Ex-jugadores, Anónimos). `aplicarInteraccion(op)` cobra capital/plata,
  mueve grupos/rep/ind/flags. Anónimos → `soploAnonimo()` (útil / humo / trampa).
- **Conferencia de prensa PRE-partido** (`modalConferencia` en ui-partido.js): botón en la previa, 3 respuestas
  (humildad / confianza / palo al rival-árbitros) que mueven prensa/credibilidad/hinchada/moral. Una por fecha
  (`E.flags["conf_"+idx]`, se limpia en `nuevoAnio`). La conferencia POST ya existía (seccionPrensa).
- Verificado: harness (interacciones, costos, soplo, limpieza de flags) + UI + regresión OK.

# ═══════════ FUTBOLINI 5.0 COMPLETO (Bloques 1-6) ═══════════
B1 Vida/Perfil/Dinastía · B2 Casino/Corrupción · B3 Ticker en vivo · B4 Institución/Prensa ·
B5 Histórico 1989→2008 · B6 Motor/registro/mercado. Todo verificado, regresiones sin errores.

## 5.0 · Vida 2.0 — pulido de la sección Personal  ✅ (2026-08-15)
**Archivos:** `reputacion.js` (reescritura), `motor.js`, `css/aero.css`
- **Avatares tipo MSN/Vista**: esferas vidriosas 3D en CSS (`.aero-orb` + colores `orb-azul/verde/celeste/morado/naranja/rosa`).
  Se quitaron todos los emojis del avatar SALVO los lentes 😎. Migración automática en `normalizarEstado`. `pintarAvatarBtn`.
- **Nombre heredado**: `E.dinastia.raiz` + `nombreGeneracion(raiz,gen)` → Juan → **Juan Jr.** → **Juan III** → **Juan IV**…
  (`romano()`). El retiro es **por edad, NO muerte** (textos y panel `pantallaSucesion` reformulados a "se retira").
- **Dinero personal que se mueve**: `ingresoPersonalSemanal()` (sueldo del cargo, escala con prestigio/títulos/generación)
  entra al `E.personal.bolsillo` en `tickSemana`. Gastos: salidas, casino, citas, lujos.
- **Tinder / parejas** (`CANDIDATOS` pool DIVERSO y respetuoso — mujer/hombre/no binarie/trans/travesti, todes escrites
  con la misma picardía, nadie es el chiste): `modalTinder` (deslizar Paso/Me gusta) → `likeCandidato` (match) →
  `invitarSalir` (cita → `E.perfil.pareja`, o infidelidad si ya tenés pareja) → `romperPareja`. Pareja estable baja el
  riesgo de escándalo en salidas.
- **Lujos** (`LUJOS`): propiedades/autos que cuestan bolsillo y dan estatus (`comprarLujo`, `E.personal.propiedades/autos`).
- Verificado: harness (nombre heredado, sucesión, dinero, tinder→pareja→ruptura, lujos, pool) + UI + regresión sin errores.

## Motor de variedad — decisiones procedurales + tácticas ampliadas  ✅ (2026-08-17)
**Archivos:** `js/data-proc.js` (nuevo), `data-decisiones.js`, `motor.js`, `ui.js`, `partido.js`, `mercado.js`, `index.html`
- **Decisiones procedurales** (`DEC_PROC`, 8 plantillas): renovación, rumor de salida, conflicto entre dos jugadores,
  indisciplina, juvenil pide minutos, marca de imagen, bajón de forma, la hinchada canta por un ídolo. Cada una toma
  jugador(es) AL AZAR del plantel (`jugAzar`) → el sujeto varía (ya no siempre el mismo). `generarDecisionProc()` crea
  una instancia única en `E.decProc[id]`; `sembrarDecisionProc()` la siembra en `avanzar` (~cada 2 semanas, tope 2
  simultáneas). `decisionPorId` la encuentra; `resolverDecision` la limpia; `nuevoAnio`/`normalizarEstado` la resetean.
- **Tácticas de partido ampliadas**: `TACTICAS_INICIO/ABAJO/ARRIBA/EMPATE` (8 opciones c/u con efectos distintos);
  `momentoActual` elige 4 al azar → variedad en cada partido (presión asfixiante, doble 9, congelar ritmo, gambeteador,
  centros, contención, etc.), no solo "aguantar".
- **Ofertas de mercado más variadas**: peso de `crearOfertaEntrante` aplanado → reciben ofertas más jugadores, no siempre el crack.
- Verificado: harness (17 jugadores distintos citados, 8 tácticas, siembra con tope, limpieza) + UI + regresión sin errores.

## 5.0 · Vida 3.0 — vida personal con profundidad (mejor que EA/FIFA)  ✅ (2026-08-17)
**Archivos:** `reputacion.js`, `motor.js`, `ui.js`
- **La relación EVOLUCIONA**: `E.perfil.pareja.nivel` (0-100) sube con `citaConPareja()` y se enfría solo en `tickSemana`
  (más lento si `casades`). Nivel bajo → crisis/ruptura. `casarse()` (nivel≥60) afianza y da imagen pública.
- **Familia → dinastía**: `tenerHijo()` (el primogénito hereda el nombre = `nombreGeneracion`, ej. "Juan Jr."). En
  `asumirSucesor()` el heredero es tu **hije mayor** (nombre real) con bonus de capital/imagen; si no tuviste, cae al Jr./III.
  `pantallaSucesion` muestra "tu hije, criade en el club".
- **Bienestar / estrés** (`E.perfil.bienestar` 0-100): deriva y baja con mala racha (`tickSemana`); `tomarRespiro()` lo sube.
  Barra en el perfil.
- **Eventos de vida procedurales** (`VIDA_PROC`, 9): viejo amigo pide plata, ex reaparece, paparazzi, susto de salud,
  premio, familiar en apuros, negocio dudoso, crisis de mediana edad, adoptar un perro. `dispararVidaProc()` en `avanzar`
  (~1/7 semanas) abre `modalVidaProc`.
- Verificado: harness (relación, casarse, hije heredere, bienestar, tickSemana, 9 eventos) + UI + regresión sin errores.

## 5.0 spec · lenguaje estándar + orientación en Tinder + Modo Dios  ✅ (2026-08-17)
**Archivos:** `reputacion.js`, `motor.js`, `ui.js`
- **Sin lenguaje inclusivo**: se pasó todo a español estándar (hije→hijo, heredere→heredero, etc.), por pedido del usuario.
- **Filtro de orientación en Tinder** (Hetero/Gay/Bi/Libre) + Género (Hombre/Mujer) en el perfil: `generoCandidato`,
  `candidatoPasaFiltro`, `generarTinder` filtra el pool. La diversidad (trans/travesti/no binario) se mantiene presente.
- **Modo Dios (panel de cheats)** en Ajustes (`E.flags.modoDios`): caja/bolsillo/capital/deuda/riesgo, plantel +5,
  moral/hinchada, curar lesionados, grupos +30, bienestar, inyectar decisión procedural / evento de vida / título.
- Verificado: harness (filtro por orientación con diversidad) + UI (cheats operativos) + regresión sin errores.

## 5.0 spec · PENDIENTE (próximas pasadas, una por turno)
- **Aero visual Vista/7** (CSS grande): botones glossy con corte especular, barras de título degradado azul, progress bars
  animadas estilo copia de Windows, radios 4-8px, pizarra táctica tipo WMP11/Wii. (Alto impacto, hacer con screenshot.)
- **3 pilares de decisión con color** ([DEPORTIVO] verde / [PERSONAL] azul / [EJECUTIVO] dorado) + post-partido fuerza uno DEPORTIVO.
- **Diálogo/negociación con jugadores** (Persuadir/Prometer/Forzar/Convencer) con severidad de color en botones.
- **Bolsa de valores del club** + finanzas avanzadas (gastos delegables, flujo de caja).
- **Blackjack** en el casino. **Redes en 2 pestañas** (club oficial vs perfil personal del DT).

## 5.0 spec · Estética Windows Vista/7 (Aero Glass)  ✅ (2026-08-17)
**Archivos:** `css/aero.css` (bloque Vista/7 al final, override del tema aero)
- **Botones glossy Vista** (`.btn-aqua`): rectangulares (radio 5px), gradiente con corte especular al 50%
  (blanco arriba, azul abajo), :hover glow cian #00d2ff, :active hundimiento inset. Variantes de severidad:
  verde/amarillo/rojo/morado/gris (para el futuro sistema de negociación por color).
- **Barras de título azul metálico** (`.panel > .cab`): degradado glossy #5b9be6→#00317a con corte al 50%.
  Variantes agua/alerta/grave conservadas en estilo Vista.
- **Paneles cristal** (`.panel`): rectangulares (radio 7px), `backdrop-filter:blur(12px)`, biselado inset.
- Rectangularización general (radio 4-8px): fichas, .op, menú, modal, ventanas, tinder-card (adiós pastillas 999px).
- **Progress bars Vista**: `.barrita` hundida con borde; nueva `.aero-progress` animada estilo copia de Windows
  (`@keyframes vistaProgress`, bloque verde con brillo que se desliza).
- **Pizarra táctica**: fichas de cristal con marco plateado estilo WMP11/Wii (`.pizarra .chip`).
- Solo CSS (cero riesgo de lógica). Verificado por computed-styles (radios, gradientes, blur, animación) + consola limpia.

## 5.0 spec · 3 pilares de decisión + negociación cara a cara  ✅ (2026-08-18)
**Archivos:** `js/data-proc.js` (motor), `js/ui.js` (render + modal + hook), `js/partido.js` (siembra post-partido),
`js/reputacion.js` (fix "Criade"→"Criado"), `css/base.css` (chip .pilar + severidad base)
- **3 pilares con color**: `pilarDeBuzon(buzon)` clasifica cada decisión en DEPORTIVO (verde, camarin/preparacion/cantera),
  PERSONAL (azul, prensa/gris/hinchada) o EJECUTIVO (dorado, institucional/refuerzos/finanzas/anfp). Chip rectangular
  `.pilar` renderizado en `abrirDecision` sobre el título.
- **Post-partido fuerza DEPORTIVO**: `terminarPartido` siembra una decisión procedural DEPORTIVA si no hay ninguna
  pendiente (`sembrarDecisionProcDeCategoria("DEPORTIVO")`), así siempre hay algo táctico que resolver tras jugar.
- **Negociación cara a cara** (`NEGOCIACIONES`, `generarNegociacion`, `resolverNegociacion`, `modalNegociacion`):
  jugador te encara (exige titularidad / pide renovar / amenaza con irse) y respondés con 4 enfoques de severidad:
  Persuadir (verde/seguro), Prometer aumento (amarillo/riesgo medio, cuesta planilla + flag prometido_), 
  Forzar permanencia (rojo/alto riesgo), Convencer (morado/impredecible, alta varianza). Efectos proporcionales
  (moral ±3-8, sin castigos catastróficos). Disparo ~11% al avanzar (`dispararNegociacion` tras vida proc).
- Verificado: harness Node (pilares OK, 200/200 negociaciones sin crash, siembra DEPORTIVO OK) + smoke navegador
  puerto 8791 (chip DEPORTIVO verde renderiza, modal con 4 botones de severidad, consola limpia).

## 5.0 spec · Bolsa de valores del club + finanzas avanzadas  ✅ (2026-08-18)
**Archivos:** `js/bolsa.js` (nuevo modulo), `js/motor.js` (hooks tick/finTemporada/normalizar),
`js/partido.js` (golpe post-partido), `js/ui.js` (vistaFinanzas + sparkline), `css/base.css`, `index.html`
- **Bolsa de valores**: el club es una sociedad anonima que cotiza (Blanco y Negro S.A., Azul Azul S.A.D.P.,
  Cruzados SADP...). `fundamentoBolsa` deriva el valor de prestigio/hinchada/moral/titulos/deuda/racha.
  `actualizarBolsa` (semanal, en tickSemana) persigue el fundamento con inercia + ruido especulativo;
  `golpeBolsa` (en terminarPartido) hace saltar la accion segun el resultado — ganar sube, perder hunde.
- **Especulacion con bolsillo personal** (conflicto de interes satirico: el DT sabe los resultados antes que
  el mercado): `invertirBolsa` compra acciones fraccionarias, `liquidarBolsa` vende %, con ganancia latente y
  costo invertido. `dividendoBolsa` paga dividendo anual a accionistas si la campana termina top-6.
- **Cotizacion en vivo** con sparkline SVG (sin librerias, area+linea verde/roja), variacion % semanal.
- **Flujo de caja semanal itemizado**: TV/sponsors/socios/digital vs planilla/operacion/intereses/comision,
  con resultado neto (usa ingresosAnuales/egresosAnuales /40).
- **Prestamo estructurado** (`tomarPrestamo`): caja inmediata a cambio de deuda con recargo 8%; intereses corren.
- **Delegar caja al Tesorero** (`gestionTesorero` en tickSemana): abona deuda con el excedente y cobra comision
  semanal (mayor si el tesorero es poco honesto). Toggle en el panel de Deuda.
- Verificado: harness Node (precio simula 25 sem, golpes suben/bajan bien, invertir/liquidar/dividendo/prestamo/
  tesorero OK, estable 120 semanas) + smoke navegador puerto 8793 (cotizacion, sparkline SVG, flujo 6 filas,
  todos los botones, consola limpia).

### 5.0 spec · PENDIENTE
- Corrección Avanzar/Simular (respetar calendario + modal Aero "¿dejar el progreso al azar?").
- Blackjack en el casino. Barras de apoyo en vivo (Ánimo Hinchada/Confianza Plantel/Criterio DT) + ticker lateral.
- Redes en 2 pestañas (Cuenta Oficial del Club vs Perfil Personal del DT con like/retuit/responder).

## 5.1 · Loop de calendario + casino vivo + servidor (2026-08-18)
**Archivos:** `ui.js`, `ui-partido.js`, `motor.js`, `js/casino.js`, `css/base.css`, `servidor.js`
- Avanzar ya no come semanas sin partido: si hay fixture, modal Dirigir / Simular al azar.
- Tras el partido, "Cerrar y seguir la semana" corre `procesarSemanaPostPartido` (plata, eventos, vida).
- Modos: `umbralEvento()` — histórico más calmo, libre medio, caos casi sin semana muerta.
- Casino: ruleta con giro + historial de fichas; **blackjack** (dealer 17, BJ 3:2).
- `servidor.js`: Node local (`node servidor.js`) — mismo archivo para el host 1.0. `/api/health`.

## 5.1b · Redes 2 pestañas + Vista/7 + Limache + donaciones (2026-08-18)
**Archivos:** `ui.js`, `css/base.css`, `data-plantel.js`, `motor.js`, `index.html`
- Redes: pestaña **club oficial** vs **perfil del DT**. En el perfil: Like / RT / Responder.
- Radios de botones/paneles/fichas bajados a 5–6px (deja de verse “pill”).
- Plantel LIM 2026 (nombres públicos, stats estimadas). DT 2026: Víctor Rivero.
- Ajustes: pantalla del proyecto / donaciones (sin pasarela todavía).

## 5.1c · Calendario y plantel Colo-Colo 1991 exactos (2026-08-18)
**Archivos:** `data-liga.js`, `data-plantel.js`
- Libertadores 1991: día exacto de cada partido (20/02 a 05/06).
- Nacional 1991: 30 partidos reales de CC (rival, localía, fecha, marcador histórico).
- Se agrega Intercontinental Tokio 8/12/1991 (0-3).
- El calendario se ordena por fecha real (copa y liga intercaladas).
- Plantel CC 1991: se suman recambios documentados (Verdirame, Letelier, Salvatierra, Castro, Soto).
- 2026 sigue aproximado: el fixture ANFP cambia cada fecha.

## 5.1d · Liga 2026 real + fixture CC 2026 + planteles (2026-08-18)
**Archivos:** `data-liga.js`, `data-plantel.js`, `motor.js`
- Liga 2026: 16 equipos correctos (salen Iquique y U. Española; entran D. Concepción y U. de Concepción).
- Fixture oficial de Colo-Colo 2026, 30 fechas (Wikipedia, congelado al 18/08/2026) con marcadores reales hasta la 19.
- Planteles CC/UCH/UC 2026 actualizados a nombres públicos de agosto 2026. Stats estimadas.
- DT 2026: UCH Fernando Gago, UC Daniel Garnero.

## 5.1e · Planteles: nada de nombres inventados como reales (2026-08-18)
**Archivos:** `data-plantel.js`
- `generarJugador` ya no arma "Luis Aránguiz": sale "Canterano POS N" con `real:false`.
- Si hay 16+ nombres documentados, no se rellena el plantel.
- PAL 2026 reescrito (Pérez, Roco, Garguez, Abrigo, Munder, etc.).
- CC 2026: Pastrán, Alarcón, Román, Ulloa.

## 5.1f · Ficha de jugador + tabla 2026 (2026-08-18)
**Archivos:** `ui.js`
- Plantel: filtros, rol (titular/suplente/fondo), ficha con lectura, charla y renovación.
- Calendario: muestra marcador histórico si existe; la tabla usa `LIGA_ACT` (ya no LIGA91 en 2026).
- Arrancar en fecha actual: NO. Queda para un bloque aparte con resultados reales del club.

## 5.1g · Corte agosto 2026 + fases de partido + save v4 (2026-08-18)
**Archivos:** `data-liga.js`, `motor.js`, `ui.js`, `partido.js`
- Nueva partida 2026: opción "Desde ahora" carga fixture jugado + tabla de referencia al 18/08.
- Partido: fases dominio / equilibrio / ahogo (pesan el peligro y el relato).
- Save v4: si el plantel tiene nombres inventados, se rearma.

## 5.1h · Fixture UCH 2026 + cerebro local (2026-08-18)
**Archivos:** `data-liga.js`, `ia.js`, `ui.js`, `servidor.js`, `data-plantel.js`
- Fixture oficial Universidad de Chile 2026 (30 fechas). Corte agosto también le aplica.
- Cerebro local en el escritorio: heurística, cero red, cero créditos.
- `/api/pensar` en localhost (POST) usa la misma idea, no llama modelos de pago.
- Assadi/Vargas + Reyna en UCH.

## 5.1i · Fixture UC 2026 + pista de caja (2026-08-18)
**Archivos:** `data-liga.js`, `data-plantel.js`, `ia.js`, `ui.js`
- Fixture oficial Universidad Católica 2026 (30 fechas, resultados hasta la 18).
- Finanzas avisa cuántas semanas dura la caja si el flujo es rojo.
- Cerebro local también mira la deuda.
- Lucero en UCH.

## 5.1j · Chirp 2008 + listado (2026-08-18)
**Archivos:** `redes.js`, `ui.js`, `motor.js`, `LISTADO.md`
- Feed con hilos, RT que cita, menciones, tendencias.
- Semilla al crear partida.
- Lista de mejora A–I para la beta.

## 5.1k · Liga completa por fecha (2026-08-18)
**Archivos:** `data-liga.js`, `partido.js`, `ui.js`, `redes.js`
- Al terminar un partido de liga se actualiza también el rival.
- El resto de la fecha se simula (empareja fixtures oficiales CC/UCH/UC + el resto con semilla fija).
- Calendario muestra "Resto de la fecha".
- Prensa con línea persistente (te banca o te funde).

## 5.1l · Once vivo + rivales honestos + spoiler + asamblea (2026-08-18)
**Archivos:** `data-plantel.js`, `data-liga.js`, `partido.js`, `motor.js`, `ui.js`, `LISTADO.md`, `ANALISIS.md`
- XI rival usa plantel documentado (CC/UCH/UC/PAL/LIM). Si no hay, “el 9 de Coquimbo” — no inventa nombres.
- PAL/LIM 2026: calendario con las fechas reales de CC + empareje de jornada.
- Once pesa moral, rol y cansancio. El titular se cansa; la banca recupera.
- Lesión: entra alguien frío (forma -8). Clásico/copa pesan. Relato cita jugadores.
- Ajustes: spoiler on/off. Chirp: 140 caracteres.
- Hinchada + socios < -45 → asamblea; a las 3 semanas, moción de censura.
- **Build no entregó zip.** Este parche es el que quedó pendiente.

## 5.1m · Tinder con charla, dinastía viva, cerebro en la vida (2026-08-18)
**Archivos:** `reputacion.js`, `motor.js`, `ia.js`, `LISTADO.md`, `ANALISIS.md`
- Match: charla de 3 preguntas antes de invitar. El puntaje decide si hay cita.
- Citas: ~62% abre dilema (llegás tarde / clásico / foto).
- Hijos envejecen. A los 17 pueden firmar en cantera.
- Sucesión: hijo o DT de afuera.
- `pensarOffline` cubre tinder/sucesor. IA de pago sigue APAGADA.

## 5.1n · Fix modal de inicio (2026-08-18)
**Archivos:** `data-liga.js`, `ui.js`
- `FIXTURES_OFICIALES` no toca `LIGA_CC_1991` antes de declararla (TDZ). El modal volvía a cortarse en «Elegí época».
- `pintar` del briefing ahora atrapa el error y lo muestra.

## 6.0 · Objetivos de temporada (juego estratégico + enseñable)  ✅ (2026-08-18)
**Archivos:** `js/carrera.js` (motor), `js/motor.js` (init/nuevoAnio), `js/partido.js` (flag clásico),
`js/ui.js` (panel escritorio), `css/base.css`, `css/aero.css`
- **Primer paso del plan de pulido 6.0 (Fase 0 — jugable de verdad).** La dirigencia ahora fija metas
  concretas en 3 frentes y el jugador las ve progresar: hace el juego estratégico (hay un plan que perseguir)
  y enseñable (cada meta dice QUÉ se pide y POR QUÉ importa).
- `generarObjetivos()`: 3 objetivos según contexto del club —
  · Deportivo (siempre, por prestigio): título / Libertadores (top4) / mitad de arriba (top8) / mantener categoría.
  · Económico: bajar la deuda 25% si es alta, o cerrar el año en azul si la caja está sana.
  · Institucional: reconquistar hinchada (<55), ganar un clásico (grandes) o mantener al directorio.
- `progresoObjetivo()`: progreso en vivo con estado cumplido/encamino/riesgo, leyendo tabla, deuda, caja,
  hinchada, directorio y el flag de clásico ganado.
- Panel **"Lo que se espera de vos"** en el escritorio (arriba): chip de categoría, estado, barra de progreso,
  el dato en vivo y una línea 💡 "por qué importa" que enseña la prioridad de la institución.
- `evaluarMandato()` reescrito: en vez de una sola posición, pondera cuántos objetivos se cumplieron
  (el deportivo pesa doble) y da un balance que **lista con ✓/✗ qué metas cumpliste** — feedback que enseña.
- Objetivos se regeneran cada `nuevoAnio` y el clásico ganado se marca en `terminarPartido`.
- Verificado: harness Node (metas correctas por tamaño de club, progreso en vivo, evaluación campeón=excelente /
  15º sin nada=fracaso con resumen ✓/✗) + smoke navegador (panel con 3 objetivos, barras, estados, consola limpia).

## 6.0b · Pantalla de arranque + teclado + partido horizontal + fixes  ✅ (2026-08-19)
**Archivos:** `js/ui.js` (arranque, navegación, fix guardado), `js/ui-partido.js` (ops horizontales),
`js/partido.js` + `js/carrera.js` (loop de aprendizaje), `css/base.css`, `index.html`
- **Pantalla de arranque** (`pantallaArranque`): que entrar no sea fome. Splash Frutiger Aero con logo animado,
  barra de carga estilo Vista y botones que aparecen al terminar. Con partida guardada ofrece
  «Continuar mi carrera · <club> <año>» + «Empezar de nuevo»; sin guardado, «Entrar al juego».
- **FIX guardado crítico:** el arranque solo cargaba `g.v===3`, pero las partidas se guardan `v:4` → no se
  podía retomar la carrera. Ahora carga cualquier save con club y `normalizarEstado` migra.
- **Navegación por teclado** (`navContenedor`/`navegables` + handler global): flechas ← → ↑ ↓ mueven el foco
  entre opciones (menú de inicio, decisiones, botones anchos) y **Enter** elige. Foco visible con glow cian.
  Convive con las teclas 1/2/3 y Espacio del partido.
- **Decisiones del partido en horizontal** (`.ops.ops-part`): los momentos tácticos y las jugadas ahora se
  muestran en fila (2–4 lado a lado, con wrap), así no empujan el marcador y el relato hacia abajo. Las
  decisiones del menú siguen verticales.
- **Loop de aprendizaje**: al terminar un partido, si el resultado te mete o te saca de la zona de tu meta
  deportiva, te avisa («Trepás al 4°, entrás en zona de tu meta» / «Caés al 6°, te salís de…»). Ganar el
  clásico dispara el aviso de meta institucional cumplida.
- Verificado: navegador puerto 8820 — arranque con/sin save, teclado moviendo foco, partido horizontal en fila,
  guardado v4 recargable, avisos de objetivo entrar/salir de zona, decisiones de menú siguen verticales,
  consola limpia.

## 6.0c · Partido lado a lado + prompts para Grok  ✅ (2026-08-19)
**Archivos:** `js/ui-partido.js` (.partido-wrap), `css/base.css`, `GROK_PROMPTS.md` (nuevo)
- **Panel de partido y decisión LADO A LADO** (`.partido-wrap`, flex): la charla táctica / jugada aparece a
  la derecha del partido, no debajo. Así se ve todo sin que la página crezca. En pantalla angosta se apila.
  El relato ahora tiene scroll propio (max 240px) para que el panel no se estire.
- Corrección del pedido anterior: en vez de decisiones "horizontales" (que igual empujaban), ahora van
  al costado, que era lo que el usuario realmente quería.
- **`GROK_PROMPTS.md`**: 4 prompts autónomos para que Grok genere contenido con el formato exacto del juego
  y pegue directo — (1) planteles 2026 de los clubes que faltan, (2) planteles 1991, (3) fixtures+resultados
  reales (con regla "el resultado real solo si se sabe, si no null"), (4) "sorprendeme" (rasgos/planteles
  históricos/eventos/mecánicas). Todos con la regla de no inventar nombres como reales.
- Verificado: navegador puerto 8824 — partido y decisión lado a lado en escritorio, apilados en angosto,
  relato con scroll, consola limpia.

## 6.1 · E.memoria — el club recuerda lo que hiciste (corazón Fase 1)  ✅ (2026-08-19)
**Archivos:** `js/memoria.js` (nuevo motor), `js/motor.js`/`js/partido.js`/`js/data-proc.js` (puntos de grabado),
`js/ui.js` (panel + decisiones como modal), `css/base.css`, `css/aero.css`, `index.html`
- **Motor de memoria** (`E.memoria`, registro rodante máx 60): `recordar(tipo,txt,opts)` graba hechos salientes
  siempre en 2ª persona ("vendiste", "prometiste", "ganaste"); `memoriaReciente`, `citarMemoria` (marca usado,
  evita repetir), `cuandoMemoria` ("hace 3 fechas"/"el año pasado"), `promesaPendiente`.
- **Puntos de grabado**: promesa de aumento (negociación), clásico ganado/perdido, goleada/paliza (±3),
  venta de jugador (peso alto si es ídolo/crack), campeón nacional y Copa Libertadores.
- **Payoff visible** — panel **"El club no olvida"** en el escritorio: últimos 5 hechos con tu firma, punto de
  color por tono y "cuándo". Le da al jugador la sensación de que la historia depende de él.
- **Decisión-callback** (la killer feature): nueva plantilla en DEC_PROC que **existe por lo que hiciste** —
  "«Fulano» te cobra la promesa" cita el hecho real de memoria y ofrece Cumplir / Pedir tiempo / Negar,
  con consecuencias proporcionales sobre credibilidad y camarín.
- **UX "volvés a donde estabas"**: las decisiones del menú ahora se abren como **modal** sobre la vista actual
  (el escritorio queda detrás) y al cerrar se refresca en el mismo lugar; la negociación también deja de
  patearte al escritorio. Cumple el pedido de volver donde estabas al terminar una acción.
- Verificado: harness (recordar/dedup/citar/cuándo/promesaPendiente/callback OK) + navegador (panel con hechos
  en 2ª persona, decisión como modal con escritorio detrás, temporada completa acumula 14 recuerdos reales,
  consola limpia).

## 6.2 · Barras vivas + PLOP! + pasillos con consecuencia + inversiones con tope  ✅ (2026-08-19)
**Archivos:** `css/base.css` (barras), `js/ui.js` (PLOP/pasillos/inversiones), `js/redes.js` (tweets)
- **Movimiento en TODAS las barras**: rayas diagonales que corren estilo "descargando de Windows"
  (`@keyframes barLoad` sobre `.barrita i`). Respeta prefers-reduced-motion.
- **Chirp → PLOP!** (en honor al ¡Plop! de Condorito). Rediseño de la red social:
  · **Reportar** mensaje (baja alcance a hostiles / lo saca del feed).
  · **Likes que importan**: darle me gusta a un hincha sube la barra hinchada (+2) y la cuenta te responde
    ("¡le gustó al DT!"); a un hostil te resta. Se guardan en la tab **"Me gusta"**, donde podés **quitarlos**
    (revierte el acercamiento).
  · **Reposts que importan**: repostear a un hostil = **te auto-troleaste** (−6 hinchada, −prensa, queda en la
    memoria); repostear a los tuyos suma. Feedback claro en cada acción.
  · **Crecer para comerte todo**: "Impulsá tu cuenta" con plata → alcance y seguidores.
  · Tweets nuevos con sabor: aliento ("¡Vamos a ganarles, madres kla!") y hostiles para aprender a no repostear.
- **Pasillos con consecuencia visible**: al mover un pasillo aparece un modal con **lo que se movió**
  (deltas concretos de grupos/caja/capital/riesgo), queda en la memoria, y hay **límite de una vez por
  temporada** (antes se podía apretar sin que "pasara nada").
- **Inversiones con topes realistas y precios altos, SIN cooldown de tiempo**: el estadio se pone más caro y
  rinde menos a medida que sube (tope ~92); la campaña de marketing pierde efecto con la hinchada alta (tope
  ~88). Cuando no hay más que mejorar, muestra "Tope alcanzado".
- Verificado: navegador puerto 8834 — barras animadas, PLOP! con tabs/reportar/impulsar, like +2 / RT hostil −6
  con memoria, reportar elimina, impulsar sube seguidores, inversiones con tope, consola limpia.

## 6.3 · Sliders Aero + butacas documentadas + PLOP con vida + changas honestas  ✅ (2026-08-19)
**Archivos:** `js/motor.js` (taquillaPorSector, init), `js/ui.js` (sliders/butacas/PLOP), `js/redes.js`
(handleDT/verificado/botPost), `js/reputacion.js` (avatar foto + changas), `css/base.css`
- **Sliders Aero** (adiós look "Paint"): track glossy con relleno vía `--fill`, pulgar de cristal, y llegan
  hasta el final (bug de que no llegaban). Estilados para WebKit y Firefox.
- **Butacas documentadas**: tabla en Precios de entradas con cada sector (Galería 55% / Tribuna 33% /
  Marquesina 12% del aforo), su capacidad, precio, ocupación y **ganancia estimada por partido** (con total).
  Se actualiza en vivo al mover los sliders (`taquillaPorSector`).
- **PLOP con más vida**:
  · **Tu usuario**: elegís tu @handle (ya no firmás como "el cuerpo técnico"). RT/respuestas/posteos salen
    con tu nombre (`handleDT`).
  · **Comprar verificado** ✔ (con plata) para tu cuenta — más alcance y estatus; prensa y club vienen verificados.
  · **Bots que se mueven solos**: el feed suma posts cada ~5s como Twitter (hinchas/prensa/rival), con animación
    de entrada. Se frena solo al salir de PLOP (sin fugas de interval).
- **Vida — foto de avatar propia**: subís una imagen (se achica a 96px para no pesar en el guardado) o la quitás.
- **Vida — changas honestas**: 5 formas de ganar plata sin casino (columna, clínica, charla, TV, publicidad),
  una por semana, algunas piden imagen pública. Pagan al bolsillo personal.
- Verificado: navegador puerto 8840 — sliders con fill, butacas 3 filas, RT firmado @dtcrack, verificado,
  bots sumando post a los 5s y frenando al salir, changas pagan, subir foto, consola limpia.

## 6.4 · FIX brutal de duplicación + continuidad del jugador + comodidad PC  ✅ (2026-08-19)
**Archivos:** `js/motor.js` (repartirDecisiones, lesionAToken), `js/data-decisiones.js`, `js/ui.js`, `css/base.css`
- **FIX BRUTAL (decisiones que se multiplican en el 2do año):** `repartirDecisiones` armaba un Set de **ids**
  (`x.id`) pero comparaba contra la **clave** (`d.id+"_"+anio`) — nunca coincidían, así que cada semana
  re-agregaba las decisiones ya pendientes y se multiplicaban. Fix: dedup por `d.id`. Verificado: 10 repartos
  seguidos en año 1 y año 2 → sin duplicados.
- **Continuidad del jugador:** la decisión "El referente al borde de una recaída" nombra al {IDOLO} (ej. Vidal)
  pero lesionaba a otro al azar (Jeyson Rojas). Nueva acción `lesionAToken:IDOLO` que lesiona al MISMO jugador
  que nombra el texto. Se dejó `lesionAlAzar` donde el texto dice "un titular" (genérico).
- **Comodidad en PC:** las decisiones del escritorio ahora van en **2 columnas** en pantalla ancha (≥1000px),
  ordenadas con las urgentes primero, con un contador arriba. Menos scroll eterno.
- Verificado: harness (sin duplicados año 1/2, lesión cae en el ídolo Barticciotto) + navegador (grid, consola limpia).

## 6.5 · Contenido de Grok integrado: planteles reales + fixtures  ✅ (2026-08-19)
**Archivos:** `js/data-grok.js` (nuevo), `index.html`
- Integrados los datos que devolvió Grok: **planteles 2026 de 11 clubes** (EVE, COQ, AUD, HUA, OHI, NUB, COB,
  CAL, LSE, DCO, UDC), **planteles 1991 de 8 clubes** (UC, COQ, OHI, COB, UES, UCH, FV, DCO) y **fixtures
  reales 2026 de Palestino y Deportes Limache** (30 fechas c/u con resultados hasta agosto). 346 jugadores reales.
- Se cargan en un archivo propio `data-grok.js` (después de data-liga/plantel) y se enchufan por **mutación** a
  `PLANTELES_REALES` y `FIXTURES_OFICIALES` — sin tocar los archivos base, sin zona muerta temporal, y sin pisar
  lo existente (UC/UCH conservan sus años previos).
- Ahora **18 clubes con plantel documentado** y 5 con fixture oficial. PAL/LIM dejan de usar el calendario
  prestado de Colo-Colo.
- Verificado: navegador puerto 8850 — 18 clubes en el mapa, AUD 22/22 reales, UC 1991 con Toledo, PAL/LIM 30
  fechas, temporada 2026 completa simulada sin crashes, U. Española 1991 con 17 reales, consola limpia.

## 6.6 · Revisiones del ESCRITORIO (flujo de partido) — parte 1  ✅ (2026-08-19)
**Archivos:** `js/ui.js`, `js/ui-partido.js`, `js/data-decisiones.js`, `js/data-plantel.js`, `css/base.css`
HECHO en esta tanda:
- **(a) Próximo compromiso**: título "Próximo partido con X" (antes "visita a X") + subtítulo local/visita.
  Nuevo desplegable **"👁️ Ver el once probable del rival"** (usa `plantelRival`, muestra XI con nivel; ● = real).
- **(c) Antes de salir**: solo 3 acciones — **Simular**, **Dirigir**, **Conferencia**. El botón "Seguir" se fusionó:
  "⚡ Simular" abre el partido en vivo y adentro hay **"⏩ Al resultado"** para saltar al final al toque.
- **(d parte 1 · clásico)**: "Semana de clásico" ahora dispara **solo cuando el próximo partido es un clásico**
  (antes salía al azar con hinchada>45). Texto usa el token nuevo {RIVAL}. Token RIVAL agregado a resolverTokens.
- **(b parte 1 · entrenamiento)**: botón **"🏃 Entrenar fuerte"** (una vez por semana): sube la forma del plantel
  (más chance de ganar) con **riesgo bajo (~12%) de lesión** realista. Los lesionados ya se excluían del once.
- Verificado: navegador puerto 8854 — título nuevo, XI rival 11 filas, entrenar sube forma, 2 botones de modo,
  clásico dispara solo con rival clásico, "⏩ Al resultado" en vivo, consola limpia.

### PENDIENTE de las revisiones del escritorio (para próximas tandas)
- **(b) Pizarra estilo FIFA**: interactiva, que detecte el tipo de formación (incl. bizarras tipo 2-4-4) y que
  eso dé tácticas/estrategias reales; más formaciones clásicas; coordinada con los planteles reales.
- **(b) Designados**: pateador de penales, tiros libres y córners elegibles en la previa.
- **(b) Presión y estilo**: más opciones que realmente cambien el partido.
- **(c) Conferencia de prensa**: más viva y variada (hoy repite las mismas preguntas) — engancharla al motor de
  personajes/memoria del plan.
- **(d) Ofertas de mercado**: más variedad de jugador ofertado; y las "caras largas" solucionables metiendo plata
  (institución/finanzas) para reconquistar al jugador.

## 6.7 · Profundidad táctica estilo Football Manager  ✅ (2026-08-19)
**Archivos:** `js/partido.js`, `js/ui-partido.js`, `js/motor.js`
**Investigación:** mecánicas de Football Manager (mentalidad, roles/duties, shape) — comunidad Sports Interactive.
- **MENTALIDAD** (nuevo eje táctico global, estilo FM): Ultradefensivo → Defensivo → Equilibrado → Ofensivo →
  Ultraofensivo. Sesga ataque/orden/desgaste/exposición del equipo. Verificado: ofensivo sube ataque y baja
  orden (64/84 → 82/67). Enganchada al motor (`fuerzaEquipo` + `P.expo/recup`).
- **Más formaciones**: se suman 4-5-1, 5-4-1 y 3-4-3 (ahora 8 clásicas).
- **Detección de formación en la pizarra** (`formacionDetectada`): lee la grilla y muestra el esquema (incl.
  bizarros tipo **2-4-4**), avisando si no es clásico (el equipo "lo siente raro"). Ahora la pizarra libre
  tiene consecuencia real y legible.
- **Designados de balón parado**: pateador de **penales**, **tiros libres** y **córners** elegibles en la previa
  (selects del once). El designado tiene prioridad en el partido; con especialista de tiro libre puede haber
  golazo directo. Verificado: el penalista designado va primero aunque no sea el mejor.
- Resuelve parte del pendiente (b) de las revisiones del escritorio (designados + más formaciones + detección).
- Verificado: navegador puerto 8858 — mentalidad cambia el partido, 8 formaciones, 2-4-4 detectado, 3 selects
  de designados, penalista designado primero, consola limpia.

### Sigue pendiente del escritorio
- Pizarra 100% drag&drop tipo FIFA + poder meter suplentes al once (selección manual de XI).
- Presión/estilo con aún más opciones; roles/duties por jugador (Attack/Support/Defend) al estilo FM.
- Conferencia de prensa más viva (motor de personajes/memoria).
- Ofertas de mercado con más variedad + "caras largas" solucionables con plata.

## 6.8 · Alineación manual (armá tu XI, meté suplentes)  ✅ (2026-08-19)
**Archivos:** `js/partido.js` (onceIdeal), `js/ui-partido.js` (modalAlineacion + botón), `js/motor.js`, `css/base.css`
- **Editor de alineación** (`modalAlineacion`): la queja principal resuelta — ahora **elegís tu once a mano**,
  metiendo suplentes y sacando titulares. Jugadores agrupados por posición (con nivel/forma/rasgo), toggle
  para entrar/salir del XI, contador 11/11 y validación (necesita arquero). Coordinado con los planteles reales.
- **`onceIdeal` respeta el XI manual** (`E.tactica.xiManual`) y **se autocompleta con inteligencia** si un
  titular elegido se lesiona o se vende (sigue siendo 11, sin el lesionado). Botón "Volver a automático".
- Botón "👥 Alinear el equipo · manual/automático" en la previa, junto a la pizarra.
- Verificado: navegador puerto 8862 — 20 jugadores, 11 titulares, meter suplente respeta el once, fallback por
  lesión mantiene 11, consola limpia.
- Resuelve el pendiente clave del escritorio (b): "poder añadir más jugadores, coordinado con los planteles".

### Sigue pendiente
- Pizarra 100% drag&drop; roles/duties por jugador (Attack/Support/Defend); conferencia más viva;
  variedad de ofertas de mercado + "caras largas" con plata.

## 6.9 · Conferencia de prensa VIVA (reactiva + con periodistas)  ✅ (2026-08-19)
**Archivos:** `js/ui-partido.js`
- La conferencia dejó de repetir las mismas 3 opciones genéricas. Ahora un **periodista con nombre** (Tironi,
  la Kari, el Chico Sotomayor…) te hace una **pregunta reactiva** al contexto real: la derrota de la fecha
  pasada, la racha sin ganar, una **promesa que recuerda la memoria** ({QUIEN}), el clásico que se viene, ser
  favorito, estar lejos del objetivo, o venir encendido. Cada pregunta trae 3 respuestas con su tono (calma /
  autocrítica / confianza / palo) y efectos.
- Usa el motor de memoria ([[E.memoria]]) y `postProc` para que tus dichos aparezcan en PLOP. "No hablar" ahora
  cuesta un poco con la prensa.
- Resuelve el pendiente de la conferencia (se sentía poco cercana y repetitiva).
- Verificado: navegador puerto 8866 — pregunta por la derrota / por la promesa / por el clásico según contexto,
  periodista con nombre, 3 opciones, consola limpia.

## 6.10 · Caras largas con plata (reconquistar descontentos)  ✅ (2026-08-19)
**Archivos:** `js/data-proc.js` (moral individual), `js/motor.js` (reconquista), `js/ui.js` (panel Finanzas)
- Las negociaciones cara a cara ahora mueven la **moral individual** del jugador (antes solo la del equipo):
  forzar mal / promesa fallida / convencer mal lo dejan **con la cara larga** (moral baja); persuadir/prometer/
  convencer bien lo levantan.
- **Panel "Camarín descontento" en Finanzas**: lista a los jugadores con poca moral y un botón
  **"💵 Acercarlo al plantel"** que gasta plata (según valor/nivel) para reconquistarlo (+moral, +camarín).
  Justo lo pedido: dar plata para que los jugadores se acerquen al plantel.
- Verificado: navegador puerto 8870 — forzar fallido baja la moral individual, panel aparece con descontentos,
  reconquistar gasta plata, sube la moral y saca al jugador de la lista, consola limpia.

### Sigue pendiente
- Variedad de jugador ofertado en el mercado; pizarra drag&drop; roles/duties por jugador.

## 6.11 · El mundo recuerda TU historia (memoria en PLOP + balance)  ✅ (2026-08-19)
**Archivos:** `js/redes.js` (tweetDesdeMemoria), `js/ui.js` (balance de año)
- **PLOP cita tus hechos reales**: ~30% de los posts-bot ahora comentan algo que VOS hiciste, tomado de la
  memoria ([[E.memoria]]) y convertido a 3ª persona (`memoriaEn3a`): "Nadie olvida que el DT vendió a Vidal 👀",
  "El que dude que se acuerde: el DT le ganó el clásico a la U 2-0 💙". Hinchas festejan lo bueno, cuentas
  críticas te cobran lo malo, la prensa comenta lo neutro. Cada hecho se cita hasta 3 veces (no satura).
- **Balance de fin de año** lista "Lo que quedó del año" con tus momentos de más peso (títulos, clásicos, ventas).
- Profundiza el motor anti-robótico (Fase 1/2 del plan): el feed deja de ser genérico y se ata a tu historia.
- Verificado: navegador puerto 8874 — tweets citando ventas/clásicos/goleadas/títulos en 3ª persona correcta,
  balance cita memorias, consola limpia.

## 6.12 · Variedad en las decisiones de mercado  ✅ (2026-08-19)
**Archivos:** `js/data-proc.js`
- Tres tipos nuevos de operación procedural, cada uno con jugador y club distintos cada vez:
  **préstamo con opción de compra** (por un joven), **intercambio/trueque** (con posturas según si es ídolo) y
  **sondeo de un grande por tu joya**. Antes la oferta era casi siempre por el mismo jugador.
- Cada uno con 2-3 opciones y consecuencias proporcionales (sin castigos catastróficos), en el tono del juego.
- Verificado: harness (55 variantes distintas en 200 tiradas, jugadores/clubes/tipos variados, estructura OK) +
  navegador (renderiza como modal con 3 opciones, consola limpia).

### Sigue pendiente
- Pizarra 100% drag&drop tipo FIFA; roles/duties por jugador (Attack/Support/Defend).

## 6.13 · Roles/duties por jugador (lo más profundo de FM)  ✅ (2026-08-19)
**Archivos:** `js/partido.js` (fuerzaEquipo), `js/ui-partido.js` (previa), `js/motor.js`, `css/base.css`
- Cada jugador de campo puede tener un **duty**: **Defensivo / Equilibrado / Ofensivo** (estilo Attack/Support/
  Defend de Football Manager). La suma de duties inclina al equipo: más ofensivos = más ataque pero menos orden.
- Sección colapsable **"🎭 Roles de los jugadores"** en la previa, con selector de 3 por jugador y una lectura
  de **balance/fluidez** ("Muy volcado al ataque: vas a generar pero quedás abierto atrás" / "Reparto sano").
  Update local (no cierra el colapsable al elegir).
- Enganchado al motor: verificado que 11 ofensivos suben ataque y bajan orden (86/63) vs 11 defensivos (61/89).
- Verificado: navegador puerto 8882 — roles cambian el partido, sección con 30 botones (10×3), consola limpia.
- Con esto quedan cubiertas las dos capas tácticas grandes de FM (mentalidad de equipo + roles por jugador).

### Sigue pendiente
- Pizarra 100% drag&drop tipo FIFA (la última feature grande de UI).

## 6.14 · Pizarra drag & drop tipo FIFA  ✅ (2026-08-19)
**Archivos:** `js/ui-partido.js` (modalPizarra), `css/base.css`
- La pizarra dejó de ser "tocar y tocar": ahora **arrastrás a los jugadores por la cancha** con el dedo o el
  mouse (pointer events → funciona en PC y celular). Ghost que sigue el puntero, celda de destino resaltada,
  y **swap** automático si soltás sobre otro jugador.
- Mantiene la detección de formación (incl. bizarras) y el efecto táctico en vivo mientras acomodás.
- Verificado: navegador puerto 8886 — 11 chips arrastrables, mover a celda vacía OK, swap OK, formación
  detectada se actualiza, consola limpia.
- **Con esto queda cerrada la última feature grande del plan de pulido.** Táctica completa: formaciones,
  mentalidad, roles por jugador, designados, alineación manual y pizarra drag&drop.

## 6.15 · Pulido de interfaz  ✅ (2026-08-19)
**Archivos:** `js/ui.js` (irA), `css/base.css`
- **Transición suave (fade + slide) al cambiar de sección**: el juego se siente más premium al navegar.
- **Micro-interacciones**: hover lift en las pestañas del menú y en los íconos de club, transición en filas.
- Todo respeta prefers-reduced-motion.
- Verificado: navegador puerto 8890 — la transición aparece al navegar, las 11 vistas cargan sin error, consola limpia.

## Estado del plan de pulido: COMPLETO ✅
Táctica (formaciones, mentalidad, roles, designados, alineación manual, pizarra drag&drop), motor de memoria
(el mundo recuerda y cita tu historia), objetivos, PLOP vivo con bots, finanzas + bolsa, vida con changas,
planteles reales de 18 clubes, arranque, conferencia viva, caras largas, y pulido de interfaz. Los pendientes
del plan original quedaron cerrados. Lo que sigue es contenido (Grok) y lo que salga de jugarlo.

## 6.16 · Interfaz PC + móvil: adiós scroll eterno · PLOP con scroll propio  ✅ (2026-08-19)
**Archivos:** `js/ui.js` (render data-sec, bots), `js/ui-partido.js` (data-sec partido), `css/base.css`
- **PC sin scroll eterno**: las vistas de lista (finanzas, institución, mercado, vida, redes, historia, carrera,
  ajustes, avisos, calendario) fluyen en **2 columnas** a ≥1000px y **3** a ≥1560px (masonry con multicolumn,
  panels intactos con break-inside:avoid). Escritorio (rejilla propia), plantel (tabla) y partido quedan excluidos.
  Se hace con `#vista[data-sec]` seteado en render.
- **PLOP con scroll propio**: el feed (`#plopFeed`) ahora scrollea DENTRO de su panel (max-height ~60vh) en vez
  de crecer toda la página. Los bots insertan arriba **sin moverle la vista al que está leyendo** (guarda la
  posición de scroll, como Twitter real). Indicador **"● EN VIVO"** pulsante. Cap de 60 posts.
- Móvil intacto (una columna, la multicolumna es solo ≥1000px); todo responsive.
- Verificado: navegador — 2 columnas a 1360px en finanzas/redes, plantel/escritorio en 1, feed con overflow
  interno (max-height 458px) y EN VIVO, partido no columnizado, consola limpia + screenshot del layout 2-col.

## 6.17 · FIX venta con nombre (continuidad) — prioridad 0  ✅ (2026-08-19)
**Archivos:** `js/motor.js` (venderJugador, ejecutarAccion+dec, atarFicha), `js/data-proc.js` (Oferta formal con ficha)
**Funciones:** `atarFicha(dec,j)`, acciones `venderFicha`/`venderNombre`, `venderJugador(j,monto)` enriquecido,
`ejecutarAccion(a,dec)` (dec pasado desde resolverDecision y tirarEvento).
**Qué probar:** CC 2026 → "Oferta formal por X" → vender → X sale del plantel, plata sube, `mercadoLog.vendidos`
lo lista, onceIdeal lo excluye, y un tuit lo nombra a ÉL (no al más caro). venderTitular genérico sigue igual.
**1 línea:** si la carta nombra a un jugador, la venta toca a ESE jugador (ficha snapshoteada), no al más caro.
**Riesgos:** módulos tocados motor.js (venderJugador ahora notifica a bandeja + golpea hinchada si es ídolo/de
la casa; 3 call sites de ejecutarAccion reciben dec) y data-proc.js (2 cartas usan venderFicha). No se tocó
repartirDecisiones/resolverTokens/idsHechosPrevios. venderTitular queda solo para cartas sin nombre.

## 6.18 · Banca + cambios con nombre (Section 2)  ✅ (2026-08-19)
**Archivos:** `js/partido.js` (bancaPartido, hacerCambio, cambiosMax, estado), `js/ui-partido.js` (modalCambio + botón)
**Funciones:** `hacerCambio(P,sale,entra)`, `bancaPartido(P)`, `modalCambio()`; P.cambios/cambiosMax; j.estado.
**Qué probar:** en el partido, botón "🔄 Cambio (n/max)" → elegís quién sale y quién entra → relato "{Y} entra
por {X}"; tope 3 (2026) / 2 (1991); el 4º (o 3º en 1991) queda bloqueado. El que sale deja de ser citado
por el relato (sale de P.once).
**1 línea:** cambios manuales con nombre en el partido (sale X, entra Y), con tope por era.
**Riesgos:** módulos partido.js/ui-partido.js. j.estado nuevo (once/banca), no rompe onceIdeal (filtra vendido/
lesión). El modal pausa el reloj y lo reanuda al cerrar.

## 6.19 · Tweets nacidos del estado actual (Section 3)  ✅ (2026-08-19)
**Archivos:** `js/redes.js` (actualidadRedes, tuitDesdeActualidad, handleHinchaDeClub, botPost), `js/partido.js` (part.goleadores)
**Funciones:** `actualidadRedes()` (lee SOLO hechos que existen: club/año/rival/sede/local, último resultado y
goleador, vendido reciente, lesionado, posición+pts), `tuitDesdeActualidad()` (el hecho fresco manda; venta/
resultado/lesión priorizados sobre previa/tabla; anti-repetición), `handleHinchaDeClub()`.
**Qué probar:** vendé a X → un tuit lo nombra ("X afuera, ¿con quién jugamos?"); ganá de visita 2-1 → tuit con
marcador y rival reales ("2-1 a Audax de visita"); previa cita rival+sede reales. Nada de "arriba el equipo".
**1 línea:** el feed de PLOP nace de E de ESTA semana (resultado/venta/lesión/previa/tabla), no de un banco 2010.
**Riesgos:** redes.js (botPost prioriza el fresco; TWEETS_HINCHA queda como relleno <20%; memoria 40%),
partido.js (guarda goleadores en la fecha). No repite el texto del último post.

## 6.20 · 4 rasgos con hook + plantel U 2011 (Sections 4 y 6)  ✅ (2026-08-19)
**Archivos:** `js/partido.js` (hooks), `js/ui.js` (fichaJugador), `js/data-grok.js` (U 2011)
**Rasgos (cada uno con hook real):**
- **de la casa**: venderlo golpea hinchada -12 + post hostil (venderJugador); en el clásico los de la casa dan empuje.
- **cabeza caliente**: post-60' más chance de amarilla (mitad si viene ganando); 2ª amarilla = ROJA (queda con 10).
- **frio de definicion**: DEL convierte menos en jugada (peso -25%) pero +15% de penal (letal desde el punto).
- **llegador**: VOL con más peso a marcar y asistir.
Se muestran en `fichaJugador` (qué hace cada uno).
**Plantel histórico:** `PLANTELES_REALES.UCH[2011]` — U. de Chile 2011 (Sampaoli, campeón Sudamericana), 18
nombres reales (Herrera, Rojas, Marcelo Díaz, Aránguiz, Mena, Vargas, Canales, Henríquez…), stats estimadas.
**Qué probar:** ficha de un jugador con rasgo muestra el hook; frío convierte más penales (377 vs 322 en 400);
clásico con "de la casa" en el once sube el empuje; U 2011 carga con 18 jugadores.
**Riesgos:** partido.js (tieneRasgo helper, tarjeta con roja saca del once, P.amar per-match). data-grok mutación.

## 6.21 · Mesa de la barra (Section 5) — interlocutor con memoria  ✅ (2026-08-19)
**Archivos:** `js/barra.js` (nuevo), `js/ui.js` (abrirMesaBarra/panelMesaBarra), `js/motor.js` (init + hook venta),
`js/partido.js` (empuje/silbidos), `js/redes.js` (tweet del pacto), `js/data-proc.js` (evento de puerta), `index.html`
**Funciones:** `E.barra={humor,lienzos,pactos,ultimoIdx,roto}`; `pactar(o)`, `romperPacto(motivo,quien)`,
`pactosVigentes()`, `barraContenta()`, `abrirMesaBarra()`, `panelMesaBarra()`.
**Qué probar:** en Institución → "Mesa con la barra" → acordá 3 pactos (aliento / entradas+viaje / no vender al
de la casa) → barra contenta = empuje +2 en clásico de local (y riesgo +4). Vendé al de la casa que juraste no
vender → pacto roto: lienzo, humor -28, silbidos al 15', tweet "la mesa era clara y la rompieron", y a las pocas
fechas germina el evento "Tensión en la puerta 8".
**1 línea:** la barra es un interlocutor con memoria: pactás, cumplís o pagás (lienzo + silbidos + puerta).
**Riesgos:** módulo nuevo barra.js; venderJugador llama romperPacto si es de la casa; iniciarPartido y tickPartido
leen E.barra; DEC_PROC nuevo consume flag puertaBarra (fix: ==null porque idx 0 es falsy). No dupliqué nada.

## ORDEN DE ATAQUE (spec ingeniero): 1-6 COMPLETO
1 venta con nombre · 2 banca+cambios con nombre · 3 tweets del estado · 4 rasgos con hook · 5 mesa de la barra ·
6 plantel U 2011. Pendientes del spec detallado: 8 eventos locales, Tinder cada 2-3 fechas, minutosTemporada/dorsal.

## 6.22 · 8 eventos locales con sabor chileno (Section 4 del spec)  ✅ (2026-08-19)
**Archivos:** `js/data-proc.js` (7 eventos), `js/motor.js` (acciones lesionFicha/cansarFicha)
**Eventos:** Consejo de Presidentes en Quilín (votar con grandes/regionales/abstenerse → flag votoConsejo +
mod favor_tv) · La Roja convoca a {jugador} (ceder con riesgo de lesión/cansancio del MISMO jugador via ficha,
o retener con costo de prensa/ANFP) · CDF quiere el clásico 21:30 (plata TV vs desgaste) · el municipio pide
el estadio para un concierto (arriendo vs cancha marcada) · lienzo contra el directorio (bajarlo/dejarlo/mesa
de barra) · impuesto de la SAD (pagar/lobby con deuda) · dirigente filtra el camarín (echarlo/contrafiltrar/
desmentir). El 8º ("puerta 8") ya existía como consecuencia de romper un pacto de barra (6.21).
**Cada uno:** 1 texto con lugar/token real + 1 cambio de mundo + 1 semilla (flag o mod).
**Qué probar:** aparecen en el escritorio y renderizan como decisión (modal); las 3 opciones resuelven sin
romper; "La Roja" con ceder-mal lesiona al jugador nombrado (lesionFicha). Verificado: 11 variantes, 0 errores.
**Riesgos:** data-proc.js (7 gen nuevos), motor.js (2 acciones que leen dec.ficha). No dupliqué nada.

## 6.23 · Tinder: pregunta del club + filtración (Section 7)  ✅ (2026-08-19)
**Archivos:** `js/reputacion.js` (chatMatch + chequearTinderMentira), `js/ui.js` (hook en avanzar)
**Funciones:** chatMatch ahora antepone una pregunta del CLUB ("¿vas a vender a {joven}?") con opción de mentir;
`chequearTinderMentira()` (llamado en avanzar) filtra a la prensa a las ~4 fechas si mentiste.
**Qué probar:** abrí una charla de Tinder → primera pregunta es sobre un joven real del plantel → elegí "Jamás,
es intocable" → a ~4 fechas de avanzar aparece un tuit de prensa citando al jugador y baja tu credibilidad.
**1 línea:** con la vida pública, hasta la almohada habla: mentir en una cita sobre el club te sale caro.
**Riesgos:** reputacion.js (chatMatch usa lista local de preguntas, no rompe CHARLAS_MATCH), ui.js (1 hook en avanzar).
No inflé el Tinder: extendí lo que ya existía (E.perfil.tinder).

## ESTADO SPEC INGENIERO: Sections 1-7 hechas
Pendiente fino: Section 8 (minutosTemporada/dorsal/pie — el core banca/cambios ya está en 6.18) y Section 9
(más eventos con semilla — ya hay varios: puerta de barra, La Roja, concierto, promesa).

## 6.24 · Estado del jugador: minutosTemporada + pie (Section 8)  ✅ (2026-08-19)
**Archivos:** `js/partido.js` (minutos), `js/motor.js` (init/reset + pie), `js/ui.js` (fichaJugador)
**Qué:** cada jugador acumula `minutosTemporada` (contabilidad exacta: sale al 60' = 60', entra al 60' = 30',
titular completo = 90'), se resetea cada año; `estado` (once/banca/lesion/cedido/vendido) y `pie`
(determinístico por nombre, ~25% zurdos) se inicializan en normalizarEstado. Se muestran en `fichaJugador`.
**Qué probar:** ficha de un jugador muestra "Minutos en la temporada · pie X"; tras un cambio al 60', el que
sale suma 60', el que entra 30', el titular 90'.
**1 línea:** ya se sabe quién juega de verdad (minutos por temporada) y con qué pie.
**Riesgos:** partido.js (minEntrada por partido), motor.js (init en normalizarEstado + reset anual). Bajo.

## SPEC INGENIERO: Sections 1-8 hechas + 8 eventos locales. Section 9 (eventos con semilla) satisfecha en varios.

## 6.25 · Bugs de 2do año + Cambio + reflejo + SECCIÓN LOGROS  ✅ (2026-08-21)
**Archivos:** `js/logros.js` (NUEVO), `js/motor.js`, `js/partido.js`, `js/ui-partido.js`, `js/barra.js`,
`js/redes.js`, `js/ui.js`, `js/reputacion.js`, `css/base.css`, `css/aero.css`, `index.html`
**Bugs cerrados:**
- Botón "ya entrenaron fuerte" se quedaba apretado y todo se bugeaba en el 2º año: los flags se
  llavean por `E.idx`, que vuelve a 0 en `nuevoAnio` y colisiona con el año anterior. Fix raíz: entreno
  y changa ahora se llavean por `anio_idx`, y `nuevoAnio` limpia todos los prefijos de flags semanales.
- Al apretar "Cambio" durante un partido dirigido desaparecían las elecciones tácticas: el botón de
  cambio ahora queda deshabilitado mientras haya un momento (MOMENTO_OPS) pendiente.
**Reflejo blanco:** bajé los alfas de `.destello` (.75→.38, .55→.28) + opacity .7 en aero.css.
**Logros (nueva sección):** 12 logros bizarros-pero-reales. Ej: "Bomba de hidrógeno vs bomba de hidrógeno"
(patear y meter un penal con tu arquero), "El pueblo unido" (clásico ganado con 3+ de la casa), "Nunca
bajar los brazos" (remontada de 2), "El defensor que soñó con ser 9" (gol de cabeza de un DEF), "Con uno
menos y con el alma" (ganar con expulsado), "Palabra de dirigente" (3 pactos con la barra), etc. Se
desbloquean con hooks en el motor real (no cosméticos) y viven en `E.logros`. Panel dorado en Carrera.
**Qué probar:** desbloquear un logro (ej. penal con arquero) tiñe la tarjeta de dorado en Carrera; avanzar
un año y volver a entrenar sin que el botón quede trabado; el cambio no borra las elecciones tácticas.
**1 línea:** cerré los bugs del 2º año y del cambio, bajé el reflejo, y nació la sección de Logros.
**Riesgos:** motor.js (limpieza de flags en nuevoAnio + normalizarLogros en normalizarEstado). Medio-bajo.

## 6.26 · Sala de prensa post-partido VIVA (reactiva + memoria + gente real)  ✅ (2026-08-21)
**Archivos:** `js/ui-partido.js`
**Qué:** la rueda de prensa dejó de ser 3 preguntas fijas. Ahora un periodista con nombre (mezcla de
prensa deportiva chilena real —Guarello, Danilo Díaz, De Tezanos, Caamaño, Solabarrieta, Yáñez, Palma…—
que SOLO pregunta; el que declara es tu DT) hace una pregunta reactiva a:
- lo que pasó en la cancha: figura/hat-trick, doblete, remontada (abajo x2), ganar con expulsado,
  clásico ganado/perdido, goleada a favor/en contra, lesión de un titular, racha sin ganar;
- lo que hiciste ANTES (MEMORIA DEL JUEGO): una promesa a un jugador, una venta polémica, etc. — el juego
  te lo cita con "hace X fechas".
Cada pregunta ofrece 2-3 respuestas con arquetipo (elogio/humilde/agrandado/palo/mea/bancar/árbitro/
respaldo/foco → POST_ARQ). No se repite la misma pregunta seguido (E.flags.prensaVistas, ventana de 8).
Se agregó una **barra de clima de prensa** del momento (según E.grupos.prensa) arriba de la sala.
**Qué probar:** ganar goleando con una figura → el periodista pregunta por la figura; perder un clásico →
pregunta distinta y con opción de apuntar al árbitro; tener una promesa vieja → la prensa te la recuerda.
**1 línea:** la prensa ahora pregunta por lo que pasó y por lo que hiciste, con nombres reales y sin repetir.
**Riesgos:** ui-partido.js (reescritura de seccionPrensa + nuevo motor preguntasPostPartido). Medio-bajo.

## 6.27 · MINIJUEGO DE PENAL (dibujá el tiro, el arquero se tira)  ✅ (2026-08-21)
**Archivos:** `js/ui-partido.js` (minijuegoPenal + wiring), `js/partido.js` (penalEnPartido acepta forzado), `css/base.css`
**Qué:** cuando hay penal a favor en un partido DIRIGIDO, después de elegir quién patea se abre un
minijuego: un arco Frutiger Aero dibujado en SVG (red, arquero, pelota). Tocás/arrastrás dentro del arco
para elegir dónde ponerla (aparece la línea de tiro punteada + la mira), elegís efecto (🎯 Colocado /
💥 Potente / 🥄 Picadita) y apretás ¡Patear! El arquero se tira a un lado cuando pateás.
- Justo por diseño: apuntar a un rincón mete el gol el ~80-86% de las veces AUNQUE el arquero adivine el
  palo (los rincones son casi imparables). Solo el centro flojo o apuntarle encima al arquero se atajan.
  La picadita mata al arquero que se tira y muere contra el que se queda. Nivel del pateador y del arquero
  ajustan un poco. Nunca "te joden" por dibujar bien.
- Funciona con mouse (PC) y touch (celular) vía pointer events; el resultado (gol/atajado/afuera) se fuerza
  a penalEnPartido, saltando el RNG. En modo simular/auto sigue el cálculo viejo.
**Qué probar:** dirigir un partido, penal a favor, elegir pateador → sale el arco; apuntar arriba a la
derecha, patear → el arquero se tira y (casi siempre) es gol; el marcador y el relato lo registran.
**1 línea:** los penales a favor ahora se patean dibujando: apuntás, elegís efecto, y el arquero vuela.
**Riesgos:** ui-partido.js (nuevo flujo async en mostrarAccion, guardado con return-flag). Medio.

## 6.28 · Más elecciones en el partido: TRIVIA de pizarra + DOPAR (turbio)  ✅ (2026-08-21)
**Archivos:** `js/partido.js`, `js/ui-partido.js`, `js/logros.js`, `js/css/base.css`
**Qué:** dos tipos nuevos de decisión mientras dirigís, para que no sea siempre la misma charla:
- **Trivia de pizarra (🧮):** cada tanto (no en la previa) cae una pregunta REAL de fútbol (cuántos
  jugadores, minutos por tiempo, cuántos puntos da ganar, de qué continente es la Libertadores, etc.) o
  una cuenta simple de matemática (12+7, 11×9…). Si acertás, el equipo se suelta (empuje/ataque) y hasta
  puede caer un gol inmediato (~28%); si errás, se ponen nerviosos. Absurdo a propósito, como pidió el jefe.
- **Dopar (💉):** en momentos críticos (min ≥ 62, partido parejo, con caja) aparece una 4ª opción para
  repartir un «preparado especial». Cuesta carísimo (≥ $60 o 18% de tu caja) y agranda al equipo por lo
  que queda. PERO al terminar el partido se juega el riesgo: 35% escándalo de dopaje (multa, prensa e
  hinchada por el piso, credibilidad destruida, queda en el prontuario, +logro «El químico»), 20% un
  titular se descompensa y se lesiona, 45% zafás… por ahora. Se confirma en un modal aparte.
Se agregó el logro **«El químico»** (dopar y que te estalle encima) → 13 logros.
**Qué probar:** dirigir; en un momento debería salir una trivia con 3 respuestas; en un partido parejo
pasado el minuto 62 con plata, la charla ofrece la opción de dopar (pide confirmación por lo caro/turbio).
**1 línea:** ahora en el partido te toman prueba de pizarra… o podés jugar sucio y dopar, con todo el riesgo.
**Riesgos:** partido.js (momentoActual ahora puede devolver trivia/doping; consecuencias en terminarPartido),
ui-partido.js (mostrarMomento ramifica por tipo). Medio.

## 6.29 · Objetivos: más metas, por sección, en pestañas (menos scroll)  ✅ (2026-08-21)
**Archivos:** `js/carrera.js`, `js/ui.js`, `css/base.css`
**Qué:** "Lo que se espera de vos" pasó de 3 a 6 metas, 2 por sección, todas atadas al estado real:
- **Deportivo:** posición en la tabla (ya estaba) + **sumar N triunfos** (nuevo, según tamaño del club,
  atado a E.temporada.pg; entra en riesgo solo cuando ya es imposible por fechas).
- **Económico:** caja/deuda (ya estaba) + **tener a los sponsors sobre 40** (nuevo, atado a E.grupos.sponsors).
- **Institucional:** **ganar un clásico AHORA ES SIEMPRE** (antes solo para los grandes) y con uno basta,
  como pediste; + reconquistar a la hinchada o mantener al directorio, según el contexto.
- UI: **pestañas por sección** (Todo · Deportivo · Económico · Institucional) → ves una sección a la vez,
  no scroleás una página entera. Tarjetas **compactas** (2 columnas en pantalla ancha) con el "por qué
  importa" oculto que se despliega al tocar. La pestaña elegida se recuerda (E.uiObjTab).
**Qué probar:** en escritorio, el panel de objetivos muestra pestañas; tocar "Institucional" deja solo el
clásico y la meta de hinchada/directorio; tocar una tarjeta despliega el "💡 por qué". (Metas nuevas
aplican desde una temporada nueva; las partidas ya empezadas mantienen sus 3 metas hasta el próximo año.)
**1 línea:** más objetivos, ordenados por sección y en pestañas para no scrolear, y el clásico ya es meta fija.
**Riesgos:** carrera.js (nuevos tipos victorias/grupo en progresoObjetivo), ui.js (panel con tabs). Bajo.

## 6.30 · Química en la pizarra: los que se llevan bien dan nivel  ✅ (2026-08-21)
**Archivos:** `js/partido.js` (motor de química + bono al partido), `js/ui-partido.js` (líneas + lectura), `js/css/base.css` (cancha linda)
**Qué:** la pizarra táctica ahora tiene **química real**:
- `quimicaPar(a,b)` es determinística (no azar por partido): edad parecida, rasgos compartidos, ambos "de
  la casa", partidos juntos, y un "click/roce" fijo por par. Da 5-99.
- `quimicaEquipo(once)` mira los pares **conectados** (vecinos en la pizarra, o misma línea si no movés
  nada), saca el promedio y un **bono de nivel** (−3 a +5) que entra al partido en `P.empuje`/`P.orden`
  → afecta de verdad la chance de ganar. Juntar a los que congenian sube el nivel.
- En la pizarra se **dibujan las líneas**: verde = se llevan bien, roja punteada = hay roce. Debajo, una
  barra de "Química del equipo" con el promedio, el bono, y quiénes congenian / chocan.
- La cancha quedó **más linda**: pasto con franjas de corte, círculo central y línea de mitad.
**Qué probar:** abrir la pizarra → líneas verdes entre jugadores + barra de química; mover a un jugador
al lado de otro con el que congenia sube el promedio; el bono se siente en el partido.
**1 línea:** la pizarra ahora muestra quién se lleva bien con quién, y juntarlos te da nivel de verdad.
**Riesgos:** partido.js (química en iniciarPartido → empuje/orden), ui-partido.js (overlay SVG de lazos). Bajo.

## 6.31 · Checklist «Antes de salir a la cancha» (reconoce qué falta)  ✅ (2026-08-21)
**Archivos:** `js/ui-partido.js`, `js/css/base.css`
**Qué:** al entrar a la previa de un partido, arriba de todo aparece un panel que reconoce el estado real
y te dice qué conviene resolver antes de jugar: si hoy es clásico, decisiones urgentes sin cerrar (te
lleva al escritorio al tocar), conferencia de prensa dada o pendiente, alineación manual o automática,
química del equipo (si es baja te ofrece abrir la pizarra), titulares con las piernas pesadas (te lleva a
alinear), lesionados que se pierden el partido, y barra caliente si rompiste un pacto. Los ítems con ⚠
son accionables (un toque te lleva a resolverlos).
**Qué probar:** ir a un partido → panel «Antes de salir a la cancha» con la lista; con una decisión
urgente pendiente aparece en ⚠ y al tocarla vas al escritorio.
**1 línea:** antes de jugar, el juego te muestra qué te falta por hacer, y te lleva a hacerlo.
**Riesgos:** ui-partido.js (checklistPrevia + panel al tope de pantallaPrevia). Bajo.

## 6.32 · El desarrollo sigue el tiempo: los jóvenes maduran según lo que hiciste  ✅ (2026-08-21)
**Archivos:** `js/motor.js` (nuevoAnio · envejecer)
**Qué:** arregla lo que marcaste: "las decisiones no siguen el tiempo". Antes, al cambiar de año, los
jóvenes subían nivel con un random plano, ignorando lo que pasó. Ahora el desarrollo está **atado a lo
que hiciste con cada jugador**:
- Un ≤23 que **jugó mucho (≥1200 min) y bien** (forma alta) crece fuerte hacia su proyección.
- Uno que **jugó algo** crece poco; uno al que **casi no diste minutos** (banca, lesiones) se **estanca o
  retrocede**; si además **le fue mal** (forma baja), crece todavía menos.
- Los ≤28 se mantienen si juegan y bajan si no; los ≥30 caen, y **más** si no sumaron minutos.
- El crecimiento no se dispara sobre el techo (proyección) del jugador.
Al cerrar el año, un aviso te cuenta quién dio el salto y quién retrocedió, **explicando por qué** (minutos,
rendimiento). Así, pedir un canterano y no hacerlo jugar (o que le vaya mal) tiene consecuencia real y no
queda congelado para siempre.
**Qué probar:** meté un juvenil al once toda la temporada → sube; dejalo en la banca → se estanca o baja.
Al pasar de año, el aviso «Cómo maduraron los jóvenes» lo explica.
**1 línea:** los pibes ahora crecen o se estancan según cuánto y cómo jugaron: la decisión sigue el tiempo.
**Riesgos:** motor.js (curva de desarrollo en el cierre de temporada). Bajo.

## 6.33 · Conferencia más larga + el clima de prensa influye en el partido  ✅ (2026-08-21)
**Archivos:** `js/ui-partido.js`, `js/partido.js`
**Qué:** la conferencia previa ahora es **más larga y variada**, como pediste:
- Son **2 preguntas** seguidas, cada una con **un periodista distinto** (del pool real ampliado:
  Guarello, Danilo Díaz, De Tezanos, Caamaño, Solabarrieta, Yáñez, Palma…).
- **No se repiten** las preguntas de la vez anterior (E.flags.confVistas, ventana de 10). Se sumaron
  preguntas "evergreen" (físico, el rival, mensaje a la gente) para que siempre haya de dónde elegir.
- Arriba de la conferencia hay una **barra de clima de prensa para ese partido**, y ese clima **influye de
  verdad en la cancha**: la aprobación de la prensa suma o resta empuje al salir a jugar (probado: ~1.4 de
  diferencia de empuje entre prensa a favor y en contra). Calentar de más te la puede jugar en contra.
**Qué probar:** dar la conferencia → 2 preguntas, 2 periodistas distintos, barra de clima; con la prensa
a favor el equipo sale más suelto que con la prensa picada.
**1 línea:** la conferencia dura más, no repite y con periodistas reales; y el clima de prensa mueve la aguja del partido.
**Riesgos:** ui-partido.js (modalConferencia secuencial), partido.js (nudge de prensa en empuje). Bajo.

## 6.34 · "Lo que pasó esta semana" con titulares de la liga relevantes  ✅ (2026-08-21)
**Archivos:** `js/redes.js` (titularesSemana + noticiaPosible), `js/ui.js`, `js/css/base.css`
**Qué:** el panel "Lo que pasó esta semana" ya no queda vacío ni se limita a tus avisos: debajo suma
**Titulares de la liga** atados al estado real:
- Quién manda la tabla (puntero + tu posición).
- La goleada de la fecha (del resto de partidos simulados).
- Tu racha sin ganar, si la hay ("la prensa cuenta los partidos que te quedan").
- El próximo rival (local/visita, sede).
- Una noticia posible del ambiente (árbitro designado, rumor de mercado, clima, cambio de horario, otro
  técnico en la cuerda floja), estable dentro de la semana (indexada por E.idx/anio, no cambia en cada render).
**Qué probar:** en el escritorio, "Lo que pasó esta semana" muestra "Titulares de la liga" con el puntero,
resultados de la fecha y el próximo rival.
**1 línea:** la semana ahora trae titulares de la liga de verdad, no solo tus propios avisos.
**Riesgos:** redes.js (nuevo generador), ui.js (render extra). Bajo.

## 6.35 · Cerebro local desarrollado (análisis priorizado del club)  ✅ (2026-08-21)
**Archivos:** `js/ia.js` (cerebroLocal), `js/ui.js`, `js/css/base.css`
**Qué:** la idea que dejó Grok hace rato —una "IA" local sin internet ni créditos— ahora está desarrollada.
`cerebroLocal()` lee el estado real y arma un **análisis priorizado** con lo que importa esta semana:
- **Lectura del próximo partido**: favorito/parejo/en desventaja + un consejo táctico concreto (presionar,
  ordenarse y salir de contra, cuidar la pelota parada).
- **Química** del equipo (floja → acomodá la pizarra; enchufada → no toques).
- **Objetivos en riesgo** (te nombra el que peligra y por qué).
- **Caja/deuda**, **camarín/moral**, **hinchada**, **piernas cansadas**, **racha sin ganar**, y **mercado**
  cuando hay caja para moverse.
Devuelve los 5 insights más importantes, ordenados por prioridad, y el escritorio los pinta como tarjetas
categorizadas con acento de color. (El viejo `consejoLocal()` sigue para el roleo offline.)
**Qué probar:** en el escritorio, el panel «Cerebro local» muestra la lectura del rival y las alertas
priorizadas según cómo esté tu club.
**1 línea:** el cerebro local ya no es una línea suelta: es un analista que te prioriza la semana, 100% offline.
**Riesgos:** ia.js (nuevo cerebroLocal), ui.js (panel). Bajo.

## 6.36 · FutbolGram en vivo más realista (reacciona al momento, no al relato)  ✅ (2026-08-21)
**Archivos:** `js/redes.js` (tickerPost + tickerAmbiente), `js/ui-partido.js`
**Qué:** el feed en vivo del partido se siente más real:
- Los tuits de gol ahora **nombran al goleador real** ("¡GOOOL de Fulano!", con el marcador), igual los
  goles en contra citan al autor del rival.
- Se agregaron **tuits de ambiente** que reaccionan al MOMENTO (marcador, tensión, minuto), no a la jugada:
  "Ganando y sufriendo como siempre 85'", "Partido trabado, cero que ver 50' 😴", "El técnico tiene que
  mover algo YA", "Se nos va el partido 😔". Leen el marcador con `miMarcador` (respeta local/visita) y
  aparecen de a ratos (~14% de los ticks tranquilos) para que FutbolGram esté vivo entre jugada y jugada.
**Qué probar:** dirigir/seguir un partido en vivo → entre eventos aparecen tuits que comentan cómo va el
partido; al meter un gol, el tuit dice el nombre del que lo hizo.
**1 línea:** FutbolGram ahora tuitea sobre el momento (va ganando y sufriendo, partido aburrido) y nombra al goleador.
**Riesgos:** redes.js (tickerAmbiente nuevo), ui-partido.js (llamada en el loop). Bajo.

# ===== OVERHAUL 7.0 (gran actualización de interfaz/diseño) =====

## 7.0-a · Fondo Frutiger Aero con AURORAS + paneles de vidrio  ✅ (2026-08-21)
**Archivos:** `index.html` (capa .aurora), `css/aero.css`
**Qué:** primer golpe del overhaul visual, arrancando por lo que marcó el jefe (el fondo plano).
- **Fondo con auroras estilo Windows Vista**: nueva capa `.aurora` con cintas de luz sedosas
  (conic-gradients girando lento, blur medio, blend soft-light) sobre un cielo celeste→verde más rico.
  Se mueven en loop lento; respetan `prefers-reduced-motion`. Las burbujas glossy quedaron.
- **Paneles de vidrio (glass)**: los paneles ahora son translúcidos (opacidad ~.6 + `backdrop-filter:
  blur(16px) saturate`) para que la aurora del fondo asome a través de ellos — el look Aero de verdad.
  Se les agregó un reflejo de vidrio en la mitad superior (`::after`). Texto sigue legible.
**Qué probar:** entrar al juego con tema Aero → fondo con auroras que ondulan y paneles que dejan ver el
color del fondo. Se ve bien en PC y en celular.
**1 línea:** el fondo dejó de ser plano: auroras Vista + paneles de vidrio que las dejan brillar a través.
**Riesgos:** solo `body[data-tema="aero"]`, no toca otros temas. Bajo.

## 7.0-b · Comodidad PC · vistas en 2 columnas (menos scroll)  ✅ (2026-08-21)
**Archivos:** `css/base.css`
**Qué:** en pantallas anchas (≥1000px) las vistas que eran una columna larguísima ahora fluyen en
**2 columnas** aprovechando `#vista[data-sec]` que ya seteaba `render()` — cero cambios de JS. Aplica a
Institución, Finanzas, Historia, Carrera, Redes, Avisos y Vida (con `break-inside:avoid` para que ningún
panel se corte). En celu/tablet siguen en una columna. El escritorio ya usaba su propia rejilla.
**Qué probar:** en PC ancho, entrar a Institución o Finanzas → los paneles se acomodan en dos columnas y
se scrollea mucho menos. En celular, todo sigue en una sola columna.
**1 línea:** en PC las vistas largas ahora son de dos columnas: se acabó el scroll eterno.
**Riesgos:** solo CSS con media query ≥1000px; no toca el layout mobile. Bajo.

## 7.0-c · Storylines: arcos de equipo con alma (atados a la memoria)  ✅ (2026-08-21)
**Archivos:** `js/data-storylines.js` (NUEVO · data), `js/storylines.js` (NUEVO · motor+UI), `index.html`, `js/motor.js`, `js/ui.js`, `js/css/base.css`
**Qué:** cada club tiene HISTORIAS propias que siguen el tiempo y se enganchan a la memoria. Sistema
PARALELO al motor de decisiones (no toca repartirDecisiones ni el token motor).
- **Arcos escritos a mano** para los grandes: **U de Chile · "El estadio propio"** (3 capítulos: impulsar
  → financiar → permisos, con final de estadio construido o en humo), **Colo-Colo · "El peso del más
  grande"** (marca vs pueblo, gira vs clásico, el Cacique y la calle), **UC · "Crecer sin perder la
  esencia"** (masificar vs cuidar, cantera vs vitrina, el sello cruzado).
- **Arcos genéricos** que aplican a CUALQUIER club (la sede que se cae, el ídolo que quiere volver al CT).
- **Era-agnóstico**: la U actual está en el mismo plano que Colo actual (los arcos aplican salvo que marques
  `era`). Se siembra solo 1 vez por semana, con cooldown tras cerrar uno.
- Cada elección aplica efectos reales (plata/grupos/reputación) y **queda en la memoria en 2ª persona**
  ("sacaste adelante el estadio propio de la U"), así te la pueden citar después.
- Aparece como tarjeta "Historia del club" en el escritorio y se resuelve en un modal de vidrio.
**Fácil de ampliar (7.00):** agregar un club = una entrada en `ARCOS_EQUIPO[ID]`. El formato está
documentado arriba del archivo. Probado end-to-end: arco completo U (3 caps → cierra → memoria + cooldown)
y arco Colo renderizando. Consola limpia.
**1 línea:** cada club tiene sus propias historias (el estadio de la U, la grandeza de Colo) que siguen el tiempo y quedan en la memoria.
**Riesgos:** sistema nuevo y aislado; solo agrega `normalizarStorylines` y una tarjeta al escritorio. Bajo.

## 7.0-d · Arcos de Palestino y Limache + micro-animaciones  ✅ (2026-08-21)
**Archivos:** `js/data-storylines.js`, `js/css/base.css`
**Qué:**
- **Palestino · "Más que un club: una comunidad"** — su identidad como casa de una colectividad
  (comunidad vs inversión, la camiseta que emociona, chico de plata pero grande de alma). Escrito con
  respeto y sin meterse en la política; foco en el vínculo con la comunidad.
- **Deportes Limache · "El pueblo chico en primera"** — la épica del chico en la elite (competir sin
  complejos, te quieren robar la joya, el mensaje final al pueblo). Ya todos los clubes jugables tienen arco.
- **Micro-animaciones sutiles**: los paneles entran con un fade+slide, los modales hacen un pop suave, los
  avisos aparecen desde arriba, y las opciones tienen hover más vivo. Respeta `prefers-reduced-motion`.
**Qué probar:** jugar como Palestino o Limache → aparece su historia propia; al navegar entre vistas los
paneles entran con una animación suave.
**1 línea:** Palestino y Limache ya tienen su propia historia, y todo entra con micro-animaciones con onda de época.
**Riesgos:** data + CSS de animación. Bajo.

## 7.0-e · Marcador tipo pantalla de estadio (scoreboard)  ✅ (2026-08-21)
**Archivos:** `js/css/base.css`
**Qué:** el marcador del partido (lo más importante de la pantalla más usada) pasó de texto plano a un
**scoreboard de estadio**: panel de vidrio oscuro con los goles en dígitos ámbar que brillan (glow), nombres
de los equipos en claro, y un puntito rojo que late en el reloj como señal de "en vivo". Respeta
`prefers-reduced-motion`.
**Qué probar:** entrar a un partido → el marcador se ve como una pantalla de estadio con dígitos que brillan.
**1 línea:** el marcador ahora parece la pantalla gigante del estadio, con dígitos que brillan y señal de en vivo.
**Riesgos:** solo CSS del `.marcador`/`.reloj`. Bajo.

## 7.0-f · La saga del club en Historia (payoff de las storylines)  ✅ (2026-08-21)
**Archivos:** `js/storylines.js` (panelSagaClub), `js/ui.js` (vistaHistoria), `js/css/base.css`
**Qué:** las decisiones de los arcos de equipo ahora tienen payoff visible: en la vista **Historia**
aparece "La saga de <tu club>" — una línea de tiempo con el capítulo abierto (si hay) y todo lo que fuiste
decidiendo en los arcos, en 2ª persona y con el año ("Le pusiste el pecho al viejo sueño del estadio de la
U", "Bancaste el estadio con aporte de los socios"). Se arma desde la memoria (tipo storyline), así que es
fiel a lo que hiciste.
**Qué probar:** resolver capítulos de la historia del club y entrar a Historia → aparece la saga con tus decisiones.
**1 línea:** la vista Historia ahora muestra la saga de tu club: los arcos que resolviste y qué elegiste.
**Riesgos:** solo lectura de la memoria + un panel nuevo. Bajo.

## 7.0-g · Logros conectados a las storylines  ✅ (2026-08-21)
**Archivos:** `js/logros.js`, `js/data-storylines.js`, `js/storylines.js`
**Qué:** los dos sistemas nuevos se premian entre sí. 3 logros nuevos (16 en total):
- **"El que construyó la casa"** — sacar adelante el estadio propio en la historia de la U.
- **"Esto es más que fútbol"** — cerrar una historia poniendo la identidad del club por delante de la caja
  (Colo con su gente, Palestino con su comunidad, Limache con su pueblo).
- **"Culebrón de primera"** — completar 3 historias de equipo.
Se disparan con un campo `logro` en la opción de cierre del arco + un contador de arcos completados.
**Qué probar:** construir el estadio de la U → salta «El que construyó la casa»; completar 3 arcos → «Culebrón de primera».
**1 línea:** resolver las historias de tu club ahora también te da logros.
**Riesgos:** data + un hook en resolverStoryline. Bajo.

## 7.0-h · Pulido de chrome: chips de la barra como vidrio Vista  ✅ (2026-08-21)
**Archivos:** `css/aero.css`
**Qué:** los chips de datos de la barra superior (club, fecha, caja, deuda, capital) —que están en TODA
pantalla— pasaron a verse como pastillas de vidrio Vista: gradiente translúcido, borde claro, brillo
interior y sombra suave; los de alerta tiñen en rojo. El glifo de la marca tiene un aro de luz.
**Qué probar:** en cualquier vista, la barra de arriba se ve más pulida y con más profundidad.
**1 línea:** la barra superior ahora tiene chips de vidrio con onda Vista, en toda pantalla.
**Riesgos:** solo CSS del tema Aero. Bajo.

## 7.0-j · Vida: excesos absurdos que escalan con el club  ✅ (2026-08-21)
**Archivos:** `js/reputacion.js`, `js/css/base.css`
**Qué:** los lujos de la Vida del DT pasaron de 5 a **15, escalonados por el prestigio del club** (`req`):
- Siempre: reloj, camioneta, parcela, auto deportivo, depto en Vitacura.
- Club mediano (≥55): palco VIP vitalicio, yate en Algarrobo, sommelier de planta.
- Club grande (≥70): helicóptero para ir a los partidos, colección de autos clásicos, chef privado.
- Club enorme (≥85): isla privada, un **tigre de mascota** (como cierto dueño de club), estatua tuya
  afuera del estadio, y el delirio total: **cohete privado para la pretemporada** (≥92).
Los bloqueados se ven con 🔒 y el prestigio que te falta. Cada uno da estatus (y a veces riesgo). Cuanto
más grande hacés el club, más ridículo el exceso que te podés dar.
**Qué probar:** en Vida → Lujos, con un club chico casi todo está bloqueado; al subir prestigio se
habilitan los delirios.
**1 línea:** los lujos del DT ahora escalan con el club: de un reloj a un cohete de pretemporada.
**Riesgos:** reputacion.js (LUJOS + gate en comprarLujo). Bajo.

## 7.0-k · Repeticiones: abrir un partido jugado y ver los goleadores  ✅ (2026-08-21)
**Archivos:** `js/ui.js`, `js/css/base.css`
**Qué:** en el Calendario, cada partido ya jugado ahora es **clickeable** ("▶ ver repetición") y abre un
modal con el marcador (scoreboard de estadio), los datos del partido, y **los goleadores de tu equipo
agrupados con cantidad** (ej. "Barticciotto · 2 goles"). Si el partido tiene referencia histórica, muestra
"En la historia real: ese partido terminó X" para que veas cuánto te separaste de lo que pasó de verdad.
Cierra un pendiente viejo de la cola (goleadores en el calendario / "las repeticiones").
**Qué probar:** jugar unos partidos, ir a Calendario, tocar un partido jugado → sale la repetición con goleadores.
**1 línea:** en el calendario ahora podés abrir cualquier partido jugado y ver quién hizo los goles.
**Riesgos:** ui.js (modalRepeticion + filas clickeables). Bajo.

## 7.0-l · Edad del DT más piola (stepper en vez de escribir la fecha)  ✅ (2026-08-21)
**Archivos:** `js/reputacion.js`, `js/css/base.css`
**Qué:** el perfil del DT ya no te hace escribir una fecha de nacimiento entera en un input date incómodo.
Ahora hay un **stepper simple de edad** (− / 40 años / +, rango 22-80): elegís cuántos años tiene tu DT y
el juego calcula el año de nacimiento solo (conserva el día/mes). Actualiza al toque, sin recargar la vista.
**Qué probar:** en Vida → Perfil del DT, tocar − / + cambia la edad sin escribir nada.
**1 línea:** la edad del DT se elige con un +/− en vez de tipear una fecha; mucho más cómodo, en PC y celu.
**Riesgos:** reputacion.js (control de edad). Bajo.

## 7.0-m · Más variedad en decisiones de mercado  ✅ (2026-08-21)
**Archivos:** `js/data-proc.js` (extiende DEC_PROC, no toca el token motor)
**Qué:** 3 plantillas nuevas de mercado para que el buzón no repita siempre lo mismo (24 plantillas ahora):
- **Un representante te ofrece un jugador** (libre, barato pero incierto: ganga o dolor de cabeza).
- **Trueque** (un club propone cambiar tu jugador por uno suyo, sin plata; podés pedir que sumen plata).
- **Rumor de un refuerzo de renombre** (la hinchada se ilusiona; confirmás y prometés, bajás la espuma, o
  exprimís el rumor para vender entradas y sponsors, con riesgo de quedar como vendehumo).
Cada una con 3 opciones y consecuencias reales, usando las acciones ya existentes (venderFicha) y efectos.
**Qué probar:** avanzar varias semanas → en el buzón aparecen estas situaciones nuevas de mercado.
**1 línea:** el mercado ahora tiene más situaciones (trueques, representantes, rumores) para no repetirse.
**Riesgos:** solo agrega plantillas a DEC_PROC. Probado: mini-temporada resolviendo 27 decisiones, 0 errores.
## 7.00 · Voz PLOP / FutbolGram (Grok)
Archivos: js/data-voz.js (NUEVO), index.html (una linea al final).
Pools: TUITS_MOMENTO, PREGUNTAS_VOZ, TRIVIA_VOZ, ARCOS_NUEVOS, LOGROS_VOZ.
tickerPost / tickerAmbiente / preguntasConferencia se envuelven al cargar (flag _voz).
No toca tokens ni repartirDecisiones.
Arcos nuevos: EVE COQ AUD HUA OHI NUB COB CAL LSE DCO UDC (no pisa CC/UCH/UC/PAL/LIM).


## 7.00-fix · Cableado de la voz de Grok (data-voz.js integrado)  ✅ (2026-08-21)
**Archivos:** `index.html` (carga data-voz.js último), `js/data-voz.js` (fix ctxDeEvento), `js/partido.js` (hooks)
**Qué:** integré el `data-voz.js` que mandó Grok y cablé lo que le faltaba (era motor, no contenido):
- **Tuits de expulsión:** `ctxDeEvento` buscaba la roja en `tipo:"tarjeta"` con un flag inexistente; en el
  juego la roja es su propio evento `tipo:"roja"`. Corregido → ahora salen.
- **Tuits de penal errado:** el resultado del penal no viene en el evento; ahora `penalEnPartido` marca
  `P.penalErrado` y emite el tuit `penal_errado` cuando se falla un penal a favor (`vozPenalErrado`).
- **9 logros de Grok (LOGROS_VOZ)** se agregaban al panel pero sin hook. Cableé 8 en `terminarPartido`:
  no_se_jode (clásico ganado), tres_del_9 (hat-trick), diez_visita (sumar de visita con roja), micro_cantando
  (ganar de visita con gol 80+), luna_penal (errar penal y no perder), el_1_es_el_dt (0-0 de visita),
  silencio_local (perder de local sin marcar), pueblo_lleno (ganar de local con club chico).
  Queda 1 sin hook: **post_oficial_muerto** (depende de un mecanismo de "post de aura" que no existe).
- Los 11 arcos nuevos (EVE/COQ/AUD/HUA/OHI/NUB/COB/CAL/LSE/DCO/UDC) usan IDs que coinciden con LIGA_2026:
  quedan latentes hasta que esos clubes sean manejables (7.00).
**Probado:** temporada completa + año 2 + 12 vistas, 0 errores; tres_del_9 y micro_cantando desbloquean OK;
expulsion y penal_errado mapean bien.
**1 línea:** integré la voz de Grok y cablé lo que le faltaba: tuits de roja/penal errado y 8 de 9 logros nuevos.

## 7.00 · ¡16 clubes manejables! Integración de la data de Grok  ✅ (2026-08-22)
**Archivos:** `js/data-clubes2026.js` (NUEVO · merge), `index.html`, `js/partido.js` (esClasico), `js/ui.js` (inicio + barra)
**Qué:** integré la data que mandó Grok para hacer DIRIGIBLES los 11 clubes que faltaban de Primera 2026
(Everton, Coquimbo, Audax, Huachipato, O'Higgins, Ñublense, Cobresal, La Calera, La Serena, D. Concepción,
U. de Concepción). Ahora son **16 clubes jugables**.
- `data-clubes2026.js` mergea por MUTACIÓN (Object.assign, sin redeclarar const): CLUB_INFO_2026 (identidad),
  IND_BASE_2026 (indicadores), CAJA_BASE_2026 (caja), ESTATUTO_INICIAL (identidad institucional) y
  PODER_CLUB (poder de grupos). Los planteles ya estaban en `data-grok.js`.
- **Selector de inicio**: sección nueva "… o un club de la Primera 2026" con los 11. Los clubes que solo
  existen en 2026 fuerzan la época 2026 (no muestran el botón 1991).
- **esClasico** ahora reconoce **rivalidades regionales** (RIVALIDADES_2026): clásico penquista (DCO↔UDC),
  del norte chico (COQ↔LSE), del Biobío (HUA↔DCO, HUA↔UDC), de colonias (AUD↔PAL), del Aconcagua (CAL↔LIM).
- Fix: `pintarBarra` leía el escudo de CLUB_INFO (1991); ahora usa `infoClub()` (era-aware) → no crashea con
  los clubes 2026.
**Probado:** los 16 clubes bootean; temporada completa como Huachipato (30 partidos, 0 errores, 2 clásicos
regionales detectados); las 12 vistas OK; start screen muestra los 16. Consola limpia.
**1 línea:** los 11 clubes que faltaban ya se pueden dirigir: 16 clubes jugables, cada uno con su arco, plantel y clásico.
**Riesgos:** motor de selección + merge de datos; aislado en un archivo. Medio-bajo.

## 7.00 · Listo para GitHub Pages  ✅ (2026-08-22)
**Archivos:** `.nojekyll` (NUEVO)
**Qué:** dejé el repo listo para publicar en GitHub Pages: verifiqué que TODAS las rutas de assets son
relativas (css/…, js/…) → funciona servido en `/Futbolini/`; el juego no hace ningún fetch/XHR (100%
offline). Agregué `.nojekyll` para que Pages sirva todos los archivos tal cual (sin procesamiento Jekyll).
**Cómo publicar (el usuario, 3 clics):** GitHub → repo Futbolini → Settings → Pages → Source: Deploy from a
branch → Branch: main / carpeta / (root) → Save. En ~1 min: https://nekrooslkkk.github.io/Futbolini/
**1 línea:** el juego quedó listo para publicarse en GitHub Pages y compartirse por link, sin login ni servidor.

## 7.00 · FASE A · Pulida verificada  ✅ (2026-08-22)
**Qué:** barrido de calidad previo al multijugador. Resultado: el juego ya estaba muy sólido tras el
overhaul 7.0, así que la pulida fue sobre todo verificación + un ajuste:
- Saqué el logro `post_oficial_muerto` (confuso y sin mecánica) y corregí la descripción de `silencio_local`.
- **Auditoría automática de las 12 vistas** en mobile (375px) y desktop (1280px): 0 overflow horizontal,
  0 paneles vacíos, 0 errores de render.
- **QA de temporada completa** con club grande (Coquimbo) y chico (Cobresal): 30 partidos c/u, 0 errores;
  sus arcos propios siembran y cierran; clásicos regionales se detectan; planteles reales de Grok cargados.
- Los 16 clubes bootean; la barra usa `infoClub()` era-aware; el selector muestra los 16.
**1 línea:** pulida = verificado que los 16 clubes y las 12 vistas están redondos en PC y celu, y saqué el logro confuso.
**Siguiente:** FASE B · multijugador P2P (ver PLAN_7.00.md).

## 7.00 · FASE B1 · Conexión P2P (multijugador, primer ladrillo)  ✅ (2026-08-22)
**Archivos:** `js/multi.js` (NUEVO), `index.html`, `js/ui.js` (botón en el inicio)
**Qué:** primer incremento del multijugador. Duelo contra un amigo **sin servidor ni cuentas**: WebRTC
DataChannel con señalización MANUAL (copia-pega de código), STUN público solo para descubrir la IP.
- `js/multi.js`: motor `MP` + `mpCrearSala()` (anfitrión → código de invitación), `mpUnirse(cod)`
  (visitante → código de respuesta), `mpConfirmarSala(resp)` (anfitrión confirma). Espera a juntar los
  candidatos ICE antes de dar el código (sin trickle), los codifica en base64. Handshake de nombres al
  abrir el canal. `mpEnviar/onMensaje` para B2/B3.
- UI `modalDuelo()`: pantalla "Duelo con un amigo" (crear sala / unirse), copiar código con un toque,
  y estado "¡Conectados!". Botón de entrada en la pantalla de inicio.
**Probado (2 pestañas):** anfitrión crea oferta → visitante genera respuesta → anfitrión confirma →
`conectado=true`, `dc=open`, `iceState=connected` en ambos, nombres intercambiados, y un mensaje de prueba
viajó del host al guest exacto. STUN resolvió la IP pública OK. Consola limpia.
**1 línea:** dos navegadores ya se conectan directo (P2P) con un código, sin servidor — la base del duelo.
**Siguiente:** B2 · lobby (cada uno elige su club y se sincroniza).
**Riesgos:** WebRTC nuevo; aislado en multi.js, no toca el single-player. Medio.

## 7.00 · FASE B2 · Lobby del duelo  ✅ (2026-08-22)
**Archivos:** `js/multi.js`, `js/css/base.css`
**Qué:** el lobby del duelo P2P. Al conectar, ambos caen en la pantalla de lobby:
- Cada uno **elige su club** de los 16 (grilla con escudos). La elección se sincroniza por el canal
  (`{tipo:"club"}`) → los dos ven "Vos: X vs Rival: Y" en una tarjeta VS.
- Botón **Listo** (`{tipo:"listo"}`); cuando ambos están listos, el **anfitrión** (autoritativo) manda
  `{tipo:"arrancar"}` y los dos pasan a la pantalla de arranque del duelo (B3, en construcción).
- Reabrir el modal estando conectado va directo al lobby.
**Probado (2 pestañas):** host elige CC → guest lo recibe; guest elige UCH + listo → host lo recibe;
host da listo → ambos listos → arrancar sincronizado. Lobby renderiza los 16 clubes + tarjeta VS. Consola limpia.
**1 línea:** el lobby del duelo ya sincroniza club y "listo" de los dos por el canal P2P; falta el partido (B3).
**Siguiente:** B3 · el partido dirigido entre los dos (aparecen los 2 y deciden).

## 7.00 · FASE B3 · El duelo dirigido (¡multijugador jugable!)  ✅ (2026-08-22)
**Archivos:** `js/multi.js`
**Qué:** el corazón del multijugador. Un duelo head-to-head por rondas entre los dos clubes, con el
anfitrión autoritativo (sin desyncs de RNG), robusto ante lag porque sincroniza por turnos.
- **9 rondas** (jugadas clave). En cada una, LOS DOS eligen su postura (🗡️ atacar / ⚖️ equilibrado /
  🛡️ meterse atrás). El host calcula con la **fuerza real de cada club** (IND_BASE_2026) + la postura de
  cada uno + azar si cae gol, actualiza el marcador y lo transmite. Los dos ven el mismo scoreboard.
- Protocolo: `duelo_ronda` (host→guest), `duelo_pick` (guest→host), `duelo_res` (host→guest), `duelo_fin`.
  El host resuelve cuando tiene los dos picks; auto-avanza a la ronda siguiente.
- Pantallas: marcador tipo estadio, elegir postura, "esperando al rival", resultado de la ronda
  ("¡GOL TUYO!" / "Te marcaron"), y final (ganaste/empate/perdiste) con botón **Revancha**.
**Probado (2 pestañas, duelo completo automático):** Colo-Colo (fza 80) vs Huachipato (62), 9 rondas,
picks y resultados sincronizados, terminó **1-1** consistente en ambos lados, pantalla final "🤝 Empate"
en los dos. Consola limpia.
**1 línea:** ¡ya se puede jugar un duelo contra un amigo! 9 rondas donde los dos deciden, con la fuerza real de cada club.
**Siguiente:** B4/B5 (historial de duelos, copiar código con QR) — opcionales; o Fase C.
**Riesgos:** netcode nuevo; aislado en multi.js. Medio.

## 7.00 · FASE B4/B5 · Serie de duelos + robustez  ✅ (2026-08-22)
**Archivos:** `js/multi.js`
**Qué:** pulido del multijugador.
- **B4 · Serie de duelos**: cada duelo cuenta para una serie de la conexión (ganados/empates/perdidos),
  que se muestra en la pantalla final ("📊 Serie vs [amigo]: 2 ganados · 0 empates · 0 perdidos"). La
  revancha mantiene la serie; da ganas de seguir jugando. Además un log persistente en localStorage
  (`futbolini_duelos`).
- **B5 · Robustez**: watchdog de conexión (si en 20s no conecta tras confirmar, avisa con un mensaje claro
  —suele ser una red muy cerrada— en vez de colgarse); mensaje amable si se cae la conexión; el watchdog
  se limpia al conectar o al resetear.
**Probado (2 pestañas, 2 duelos + revancha):** la serie contó bien (host 2-0-0, guest 0-0-2), la pantalla
final la muestra, el marcador final (3-2) consistente. Consola limpia.
**1 línea:** los duelos ahora llevan una serie vs tu amigo (con revancha), y la conexión avisa si falla en vez de colgarse.
**Riesgos:** solo multi.js. Bajo.

## 7.00 · FASE C · Sistema de épocas de gloria + U de Chile 2011  ✅ (2026-08-22)
**Archivos:** `js/data-clubes2026.js` (EPOCAS_CLUB), `js/motor.js` (override en nuevaPartida), `js/ui.js` (selector)
**Qué:** el motor para las épocas históricas por club (modo leyendas / what-if), listo para recibir el
contenido de Grok.
- `EPOCAS_CLUB[club]` = lista de épocas de gloria. Cada una: {anio, etq, desc, squad, ind, caja, dt}. El
  plantel se toma de `PLANTELES_REALES[club][anio]`; el override cambia identidad/indicadores/caja/DT.
  Grok agrega más con `EPOCAS_CLUB_ADD` (merge automático).
- `nuevaPartida(club, anio, modo, {epoca})`: aplica los overrides de la época (ind/caja/dt) sobre la base.
  `baseEra(anio)` decide la liga (≥2010 → 2026, si no → 1991).
- Selector de inicio: sección **"🏆 O revivir una época de gloria"** cuando el club tiene épocas; el botón
  de empezar pasa a "Revivir <etq>".
- **Wireada la U de Chile 2011 · La Sudamericana** (el plantel de Sampaoli ya estaba en data-grok.js):
  sub 84, DT Sampaoli, juega en la liga 2026 como leyendas. Verificado: bootea con Herrera, Marcos
  González, Aránguiz, Vargas, Canales; mini-temporada 12 partidos, 0 errores.
**Cómo se amplía (Grok, con GROK_PROMPT_HISTORIA.md):** genera los planteles que falten + un
`EPOCAS_CLUB_ADD` con las entradas (UC tetra 2019, etc.) y se pegan.
**1 línea:** ya se puede revivir la U de Sampaoli 2011; el sistema de épocas de gloria está listo para sumar el resto.
**Riesgos:** motor de selección + override; aislado. Bajo.

## 7.00 · Épocas de gloria de los 12 clubes (contenido de Grok integrado)  ✅ (2026-08-22)
**Archivos:** `js/data-historia.js` (NUEVO), `index.html`
**Qué:** Grok generó los planteles históricos reales + `EPOCAS_CLUB_ADD` de los 12 clubes que faltaban.
Integrado en `data-historia.js` (planteles + registro en PLANTELES_REALES[club][anio] + EPOCAS_CLUB_ADD que
se mergea solo en data-clubes2026.js). Ahora **13 clubes tienen época de gloria jugable**:
- UC 2019 (bicampeón, Quinteros), O'Higgins 2013 (1ª estrella, Berizzo/Calandria), Huachipato 2012
  (Clausura), Cobresal 2015 (milagro), U. de Concepción 2018 (subcampeón), La Calera 2018 (Brian
  Fernández), Ñublense 2022 (subcampeón + Libertadores), Coquimbo 2025 (1er título), Everton 2012,
  Audax 2018, La Serena 2019, D. Concepción 2010 — + la U 2011 y Colo 1989/1991 que ya estaban.
- Todos con plantel REAL de la época, DT real, indicadores/caja acordes. Juegan en la liga actual (leyendas).
**Probado:** los 12 bootean sin fallar; temporada completa como UC 2019 (30 partidos, 0 errores); los
selectores muestran las épocas; consola limpia. Los planteles cargan a sus figuras reales (Dituro,
Fuenzalida, Calandria, Brian Fernández, Aravena, Johansen…).
**1 línea:** los 16 clubes ahora tienen su época de gloria jugable con plantel real — la 7.00 quedó completa de contenido.

## Mejora 7.10 · IA gratis blindada + respaldo/nube (login opcional)
**Archivos:** `js/ia.js`, `js/ui.js`, `js/nube.js` (nuevo), `index.html`, `SETUP_NUBE.md` (nuevo), `PLAN_7.10.md` (nuevo)
- **IA 100% offline:** saqué el hook de pago (`IA_CONFIG`, `evaluarPostAPI`, `iaDisponible`).
  `evaluarPost()` ahora usa solo `analizarOffline()`. Cero red, cero costo, sin tentación de prenderlo.
  Texto de donación en Ajustes actualizado (ya no habla de "pagar IA").
- **Respaldo por archivo** (Ajustes → "Respaldo de partida"): `descargarPartida()` baja `E` como `.fut`
  (JSON envuelto `{app,saveVer,guardado,E}`); `cargarPartidaArchivo(f)` lo restaura (acepta envuelto o `E` crudo).
- **Login/sync en la nube (opcional):** `nube.js` habla por `fetch` puro a Supabase (free tier), sin SDK/CDN/build.
  `nubeRegistrar/nubeEntrar/nubeSalir/nubeSubir/nubeBajar`, token en localStorage, refresh en 401.
  Config en `NUBE_CONFIG` (vacío por defecto → el panel no aparece y el juego anda 100% offline).
  Panel "Cuenta en la nube" en Ajustes (entrar/crear cuenta/subir/bajar). Pasos de setup en `SETUP_NUBE.md`.
**Probado:** `node --check` OK en ia/ui/nube. Falta QA de navegador (descargar/cargar archivo) y wirear claves Supabase reales para el sync.
**1 línea:** la IA quedó gratis para siempre y ahora podés respaldar tu partida por archivo o (opcional) por login en la nube.

## Mejora 7.10 · Sección Estadio (sectores reales + obras) + época sin redes
**Archivos:** `js/data-estadios.js` (nuevo), `js/motor.js`, `js/ui.js`, `js/ui-partido.js`, `js/data-voz.js`, `index.html`
- **Estadios reales (Grok):** `ESTADIOS_DATA` con los 16 clubes: estadio, aforo y SECTORES reales
  (Colo-Colo: Rapa Nui/Cordillera/Océano/Magallanes; U: Andes/Pacífico; etc.). `sectoresDe(clubId)`
  los devuelve en el shape del motor; `aforoDe`/`estadioNombre`. Fallback al genérico si no hay ficha.
- **Motor de taquilla por club:** `sectoresActuales()` y `aforoActual()` reemplazan a `SECTORES`/`club.aforo`
  en `taquilla`, `taquillaPorSector`, `preciosDefault`, `precioPromedioRatio`. Normalizador rellena
  `E.precios` para ids de sector nuevos (saves viejos no rompen). `E.aforoExtra`.
- **Sección Estadio nueva** (menú 🏟️): cabecera (recinto + estado), **Obras** (mantención/remodelación/
  ampliación: pagás ahora, avanza cada semana con barra de progreso, el efecto llega al terminar — `OBRAS_PLAN`,
  `iniciarObra`, `avanzarObras` en tickSemana), y los precios por sector con proyección en vivo (movidos de Finanzas).
- **Época sin redes:** antes de 2008 se oculta la pestaña Redes/Chirp y no hay tuits en el ticker del partido;
  conferencia/prensa usan `PERIODISTAS_CLASICOS` (seed real, pendiente ampliar con Grok).
**Probado:** `node --check` OK; test lógico de `sectoresDe` (16 clubes, ids únicos, cuotas ~1). Falta QA navegador.
**1 línea:** cada club juega en su estadio real con sus tribunas de verdad, que ahora podés arreglar y ver mejorar; y en 1991 ya no hay Twitter.

## Mejora 7.10 · Motor de partido con vida: cancha animada + stats + quiz + tuits
**Archivos:** `js/cancha.js` (nuevo), `js/partido.js`, `js/ui-partido.js`, `js/data-voz.js`, `js/data-tuits.js` (nuevo), `js/data-periodistas.js` (nuevo), `js/mercado.js`, `css/base.css`, `css/aero.css`, `index.html`
- **Cancha animada** (`cancha.js`): canvas 2D puro, dos equipos como puntos que se mueven según empuje/marcador + pelota. requestAnimationFrame propio, posiciones en módulo (sobreviven re-render), se auto-detiene. Respeta prefers-reduced-motion.
- **Stats de transmisión**: `actualizarStats(P,ev)` (posesión viva + remates/al arco/córners); `bloqueStats(P)` bajo la cancha.
- **Quiz más grande**: +18 preguntas de fútbol + `triviaProc(P)` (preguntas inventadas sobre tu club con respuesta real: goles, puntos, rival, estadio, edad/nivel); efecto escalado por nivel del plantel (`m.factor`).
- **Voz 2026**: +181 tuits chilenos (`data-tuits.js`) con memes/jerga; token `{FIGURA}`; resolución de tokens en el ticker; anti-repetición. Contextos autogol / gol_anulado_var / empate_pobre enganchados en `ctxDeEvento` (invicto queda idle).
- **Periodistas reales por época** (`data-periodistas.js`: 1991/2003/2015/2025) con selección por año y anti-repetición.
- **Fichajes**: ojeo/informe de scout (`E.ojeados`) + comisión de representante regateable.
- **Época sin redes** (<2008): sin pestaña Redes ni tuits en el ticker; periodistas clásicos.
- **Estadio**: sección propia con sectores reales por club (`data-estadios.js`) + obras que avanzan.
**Probado:** node --check en todos; QA en navegador headless (cancha, stats, mercado) con capturas; tests de lógica (sectores, periodistas, trivia, contextos).
**1 línea:** el partido dejó de ser un timer — ahora se ve jugar, con stats, quiz procedural y las redes hablando en chileno.

## 7.11 · Tuits aprobados de Grok + apodos meme + contextos nuevos
- **Pisar los genéricos**: para cada contexto que cubre `TUITS_EXTRA` (data-tuits.js), se sacan los tuits viejos del pool base (`TUITS_MOMENTO` en data-voz.js) y quedan SOLO los 240 aprobados (15 x 16 contextos). Lo no cubierto (analogia_dunk) queda intacto. Ahora se ven tal cual.
- **APODOS_MEME**: las cuentas troll (@cuenta_troll, @garrafal_cl, etc.) bautizan al jugador cuando ESE está en cancha — si su nombre resuelto aparece en el tuit y su apellido tiene apodo, se reemplaza (Vidal→Rey Arturo, Palacios→Pala…). Enganchado vía wrap de `empujarTicker` (post-resolución de tokens).
- **Contextos que no son evento de partido** (`descenso_peligro`, `rumor_fichaje`, `invicto`): se disparan desde el ambiente del ticker. descenso_peligro = club en zona de descenso (`posicionEnTabla` >= n-1) con torneo avanzado; invicto = `E.temporada.sinPerder>=5` (contador nuevo en partido.js); rumor_fichaje = chismerío de mercado, baja frecuencia.
**Probado:** node --check; harness de lógica (merge pisa lo viejo, apodo aplica ~55% solo en handles troll, contextos nuevos en el pool).

## 7.12 · Partido conectado con Redes + marca unificada Plop!
- **Guard nuevaPartida**: no crashea con club inexistente en la época (aviso limpio).
- **persistirTicker (redes.js)**: al cerrar el partido, los tuits de la hinchada del ticker quedan pegados en el feed de Plop! (E.timeline) + una reacción de cierre atada al resultado. La conversa sigue después del pitazo, no se muere. Solo 2008+.
- **Marca unificada**: lo que quedaba como "FutbolGram" en el partido ahora es "Plop!" (ticker en vivo + opinión-pista táctica).
**Probado:** node --check; harness (dedupe, orden, reacción por resultado).

## 7.13 · Plop! con vida — motor generativo procedural
- **plop-motor.js (nuevo)**: en vez de elegir 1 de un pool fijo, ARMA la frase con el estado REAL (marcador, minuto, goleador, figura, arquero, rival, racha, posición en tabla). Cada cuenta tiene PERSONALIDAD (voz: exaltado/tierno/irónico/dato/amargado/rival/serio…) y el conjunto tiene MEMORIA (E.plop.hist) para no repetir.
- Envuelve `tuitDeCtx`: 55% genera con estado, si no cae al pool aprobado (no reemplaza, mezcla). Cubre 15 contextos.
- Resultado: "92'+2 y Javier Correa la reventó, NO DA EL CORAZÓN 😭" — tuits que hablan del partido que estás jugando, combinatoria de miles.
**Probado:** node --check; harness generativo (referencia marcador/goleador/minuto/rival reales, varía por tirada).

## 7.13b · Época histórica de Palestino 1978 (real) + fix épocas de clubes solo-2026
- **Palestino 1978 · "La Estrella Árabe"** (data-historia.js): campeón del Nacional 1978, Elías Figueroa de eje, Óscar Fabbiani goleador (35 goles), 44 fechas invicto, DT Caupolicán Peña. Datos reales; el plantel en juego es el 2026 (identidad histórica encima, avisado). Limache NO recibe época: su identidad real es el recién ascendido, no se inventa gloria.
- **Fix (ui.js)**: una época cuyo año mapea a una era donde el club no existe (Palestino 1978 → liga 91) ahora se juega en 2026 sin romper. La U 2011 y demás quedan igual.

## 7.14 · Backend propio (opcional) + cliente + guía de deploy
- **server/index.js**: backend Node PURO (sin dependencias): registro/login con contraseña hasheada (scrypt) + token, guardar/bajar partida en la nube (una por usuario), y /api/datos para actualizar contenido SIN redeploy. CORS listo.
- **js/servidor.js**: cliente fetch opcional (SERVIDOR_CONFIG.base vacío = no hace nada, sigue offline). Login/subir/bajar/datos.
- **SERVIDOR.md**: guía copy-paste Hetzner CAX11 (~€3,79/mes) + Node + Caddy (https auto vía nip.io, sin dominio) + systemd.
- **server/Caddyfile, server/datos/datos.json**: plantillas.
**Probado:** smoke test en vivo (registro→token, subir/bajar, clave mala rechazada, salud). Falta enchufar el login del juego cuando haya IP.

## 7.15 · Cancha pixel-art (chao SVG liso)
- **cancha.js**: se renderiza a baja resolución (~4 px reales por pixel del juego) y se escala con nearest-neighbor (imageSmoothingEnabled=false) → pixel-art de verdad. Césped a franjas pixeladas, líneas/áreas/círculo central chunky, arcos, y jugadores como spritecitos (cabeza + camiseta + sombra) con color del club. Pelota cuadrada. Toda la lógica de movimiento/gol intacta.
**Probado:** node --check + captura headless (se ve retro, sprites y líneas pixeladas).

## 7.16 · Economía explicativa (nunca callejón sin salida)
- **ui.js / Finanzas**: panel "¿Cómo estamos de plata?" arriba de todo. Semáforo (🟢🟡🔴), explica en chileno claro POR QUÉ estás así (flujo semanal, planilla, deuda, sueldos atrasados, clausura, semanas de caja) y da los pasos a seguir apuntando a los botones que ya existen (abonar, crédito, vender en Mercado). Regla de oro visible: siempre hay salida.
**Probado:** node --check. Panel de solo-lectura sobre helpers existentes.

## 7.17 · Plop! hilos — las cuentas se responden entre ellas
- **plop-motor.js**: al postear un hincha en el feed, otra cuenta (con voz distinta) le tira 1-2 réplicas cortas según el tono (bueno/malo/neutro). Se cuelga de postProc y usa el campo `hilo` que ya renderiza el feed (↳). El conjunto se siente conversando, no monologando.
**Probado:** node --check + test de plopReplica (respuestas calzan con el tono y vienen de otra persona).

## 7.18 · Auto-respaldo a la nube (que no se pierda la partida)  ✅ (2026-09-03)
**Archivos:** `js/nube.js` (motor de auto-respaldo), `js/motor.js` (hook en `guardar()`), `js/ui.js` (toggle en Ajustes)
**Qué:** el login en la nube ya existía pero el sync era 100% manual (Subir/Bajar). Ahora, con la sesión
iniciada, cada vez que el juego guarda se **sube sola la partida** a la nube — colchón para que nadie
pierda su carrera por limpiar el navegador o cambiar de equipo. Pensado para compartir con amigos.
- `nubeAutoRespaldo(estado)` en `nube.js`: **solo SUBE, nunca baja ni pisa** tu partida (bajar sigue
  manual y con confirmación). Debounce de ~5s con **coalescing**: una ráfaga de guardados = 1 sola subida
  del estado más nuevo. Guardas: no hace nada si la nube no está configurada, si no hay sesión, si el
  auto-respaldo está apagado, o si el estado no tiene club.
- Hook de una línea en `guardar()` (motor.js), envuelto en try/catch y `typeof`-guard → si `nube.js` no
  está o falla, `guardar()` anda igual.
- **Ajustes → Cuenta en la nube**: toggle **Automático (recomendado) / Solo manual** (`nubeAutoActivo`/
  `nubeAutoSet`, default ON) + muestra "último respaldo: …" (`nubeUltimoRespaldo`).
**Probado:** node --check (3/3) + test de lógica: ráfaga de 3 guardados → 1 subida del estado más nuevo,
timestamp guardado, y NO sube con auto OFF / sin login / sin club (0 extra en los 3 casos).
**1 línea:** con la cuenta iniciada, la partida se respalda sola en la nube tras cada guardado — sin perder nada.
**Riesgos:** aislado en nube.js + 1 línea guardada en guardar(). Bajo.

## 7.19 · Configurar la nube DENTRO del juego (sin editar archivos ni exponer llaves)  ✅ (2026-09-04)
**Archivos:** `js/nube.js` (config efectiva + prueba de conexión), `js/ui.js` (formulario en Ajustes)
**Qué:** para prender el login ya no hace falta editar `nube.js` a mano. Si `NUBE_CONFIG` está vacío,
el juego lee la config que el admin **pega en Ajustes → Cuenta en la nube** (URL + anon key), guardada
en `localStorage` de ESE navegador — nunca en el repo, nunca pasa por el dev.
- `nubeConfig()`: config efectiva (baked manda; si no, la pegada a mano). `nubeGuardarConfig(url,key)`
  (normaliza la URL, saca barra final), `nubeConfigManual()`, `nubeProbar(url,key)` (valida formato
  `https://xxxx.supabase.co` + hace un GET a `/auth/v1/settings` con la anon key → OK / 401 / sin conexión).
  `nubeActiva`/`nubeHeaders`/`nubeFetch` ahora usan `nubeConfig()`.
- **Ajustes**: cuando la nube NO está configurada, aparece un formulario (URL + anon key) con "Probar
  conexión" y "Guardar y activar"; una vez guardada, aparece el login normal + "Cambiar conexión a la nube".
  Nota clara: la anon key es pública a propósito; la `service_role` NUNCA se pega.
**Seguridad:** el dev/IA nunca toca las credenciales del usuario. Crear el proyecto Supabase y pegar las
llaves es 100% del usuario; el juego solo las lee de su propio navegador.
**Probado:** node --check (3/3) + test de lógica 9/9 (activa/manual/normaliza URL/prueba OK-URLmala-401/borrar)
+ smoke navegador (form con 2 campos y 2 botones renderiza en Ajustes, consola limpia).
**1 línea:** ahora prendés el login pegando 2 valores dentro del juego — sin tocar código y sin que las llaves salgan de tu navegador.
**Riesgos:** aislado en nube.js + un panel en Ajustes. Bajo.

## 7.21 · Plop! memoria entre partidos
- **plop-motor.js**: al cerrar un partido se registra el resultado en `E.plop.racha`/`ultRes`. Si hay quiebre de racha (venías de N derrotas y ganaste, se cortó una buena, van N al hilo…), una cuenta lo comenta en el feed con el "callback": "después de 3 fechas funándolos, hoy toca callar bocas". Se cuelga de persistirTicker. Solo 2008+.
**Probado:** node --check + harness (racha de 3 derrotas → callback; victoria posterior → callback de quiebre; racha/ultRes se actualizan).

## 7.22 · Momentazo — flash grande en el gol/roja/penal
- **ui-partido.js**: banner grande y de color arriba del marcador cuando cae un gol (verde propio / rojo rival) o una jugada grave (roja, penal, gol anulado, autogol). Se detecta comparando el marcador y las líneas graves entre renders; dura ~6 ticks y se va. Sin tocar el motor.
**Probado:** node --check + captura headless (banner "¡GOOOL de Colo-Colo!" sobre el marcador; cancha pixel visible en el partido).

## 7.23 · Login como botón de cuenta en la barra + ROADMAP_BETA  ✅ (2026-09-07)
**Archivos:** `index.html` (botón `#btnCuenta`), `js/ui.js` (`pintarBtnCuenta`, `modalCuenta`, wiring), `ROADMAP_BETA.md` (NUEVO)
**Qué:** botón 👤 en la barra superior **al lado de Avanzar** (pedido del usuario). Abre un modal
`modalCuenta()` con: entrar / crear cuenta (si deslogueado) o correo + subir/bajar partida + cerrar
sesión (si logueado). Reusa las funciones de `nube.js` (7.18–7.20). `pintarBtnCuenta()` se llama en
`pintarBarra()`: oculta el botón si la nube no está configurada, y lo pone verde con el correo en el
title cuando hay sesión. No duplica lógica de auth; el panel de Ajustes sigue existiendo.
- **ROADMAP_BETA.md**: captura del brief maestro del usuario (07/09) para la beta pro, por área y
  carril [MOTOR]/[GROK]/[TUYO], con reglas de oro (ser consecuente, historia real por época), meta de
  lanzamiento (liga completa + súper histórico a 2226) y prioridad sugerida. Es la fuente para próximas
  tandas. Ver también `IDEAS.md` (cola del otro chat autónomo).
**Probado:** node --check + smoke navegador (botón visible junto a Avanzar, modal de login abre con
correo/clave/crear cuenta, consola limpia).
**1 línea:** el login ya es un botón 👤 arriba al lado de Avanzar, y quedó capturado TODO el roadmap de la beta.
**Riesgos:** aislado (barra + modal, reusa nube.js). Bajo.

## 7.24 · Varias partidas (slots) + cambiar de club  ✅ (2026-09-07)
**Archivos:** `js/motor.js` (sistema de slots + guardar), `js/ui.js` (arranque + panel "Mis partidas")
**Qué:** ahora se puede tener **varias carreras guardadas** a la vez y cambiar de club sin perder nada.
- **Slots** (`js/motor.js`): cada partida vive en su clave `futbolini3_partida_<id>`; un índice explícito
  `futbolini3_slots` la lista (Store abstrae window.storage → no se puede enumerar), y `futbolini3_activo`
  recuerda la activa. `E._slot` viaja en el save. `guardar()` escribe la activa + actualiza índice +
  mantiene el save legacy (`LLAVE`) en sync. Helpers: `slotsLista/cargarPartida/borrarPartida/migrarSlots`.
- **Migración**: la primera vez, el save único viejo se mueve a un slot (0 pérdida).
- **Arranque** (`pantallaArranque`): lista TODAS las partidas (la activa como "Continuar" + el resto) y
  "➕ Nueva partida (elegir otro club)".
- **En juego** (Ajustes → **Mis partidas 🗂️**): lista con Continuar/Borrar por partida, la actual
  marcada, y "Nueva partida" que guarda la actual y te lleva a elegir club (`cambiarDeClub`). El viejo
  "Borrar partida" ahora borra la partida actual vía el sistema de slots.
**Probado:** node --check + navegador: crear CC → cambiar de club → UCH (slot distinto), 2 slots listados,
cargar CC de vuelta (slot correcto), borrar deja 1; tras recargar el arranque lista las 2 + Nueva; panel
Mis partidas renderiza con la actual marcada. Consola limpia.
**1 línea:** varias carreras a la vez: cambiás de club cuando quieras y cada partida se guarda en su ranura.
**Riesgos:** toca el core de guardado (guardar/boot); migración probada, save legacy en sync. Medio-bajo.

## 7.25 · Punto 2 del brief: plata personal arriba + vos→ti + campana de avisos  ✅ (2026-09-08)
**Archivos:** `index.html` (campana), `css/base.css` (.campana), `js/ui.js` (barra/campana/modalAvisos/vos→ti), `js/reputacion.js` (vos→ti)
**Qué:** tres pedidos del brief maestro (ver ROADMAP_BETA §8/§13/§15):
- **Tu plata personal en la barra**: chip "Tu plata" (E.personal.bolsillo) junto a Caja, se pone rojo si es negativa.
- **vos→ti**: título "Lo que se espera de vos" → "de ti", + barrido de "vos" en la UI seria (tabla histórica,
  respaldo de archivo). Los hinchas/barra quedan en chileno marcado a propósito; el audit voseo total queda aparte.
- **Avisos como campana flotante**: botón redondo grande 🔔 abajo a la derecha (`#campanaAvisos`, con badge de no
  leídos vía `pintarCampana`), que abre `modalAvisos()` — ventana encima con el **fondo blureado** (el `.modal-fondo`
  ya tenía `backdrop-filter:blur(6px)`). La campanita de la barra superior ahora abre el mismo modal. La vista Avisos
  completa (pestaña) sigue existiendo.
**Probado:** node --check + navegador: barra muestra "TU PLATA $50 M"; título "Lo que se espera de ti"; campana
visible con badge; modal abre con blur(6px); consola limpia + captura (ventana de Avisos sobre fondo blureado + campana).
**1 línea:** tu plata personal ya está arriba, "de ti" en vez de "de vos", y los avisos son una campana flotante con ventana blureada.
**Riesgos:** barra + modal + strings; aislado. Bajo.

## 7.26 · Punto 3 del brief: química que se entiende y se mueve + lectura del plan  ✅ (2026-09-08)
**Archivos:** `js/partido.js` (quimicaEquipo), `js/ui-partido.js` (explicación + lecturaPlan)
**Qué:** ataca la queja "la química se entiende re poco y no sube más allá de 56", y "que se entienda si
estás combinando bien" en formación/mentalidad/estilo/presión.
- **Química arreglada** (`quimicaEquipo`): antes promediaba a secas todos los lazos conectados → con ~20
  pares el número se aplastaba cerca de 52 sin importar los cambios. Ahora la media se **amplifica con el
  balance bueno/malo** de los lazos: `prom = media + (buenos−malos)/total*40`, clamp 15-97. Rango real y
  sensible (probado: equipo compatible 97 / incompatible 40, span de 57 pts; un swap mueve la aguja). Bono
  al partido ampliado a −4..+6. Devuelve buenos/malos/total para explicar.
- **Explicación**: la previa y la pizarra muestran cuántas duplas congenian / con roce y **qué sube la
  química** (edad parecida, rasgos comunes, dos ídolos de la casa, o que ya jugaron juntos).
- **Lectura del plan** (`lecturaPlan`): línea en criollo bajo los 4 selectores que dice el **efecto neto**
  (ofensivo/cauto/equilibrado, riesgo atrás) y **si combinás bien** (mentalidad+estilo+presión apuntan al
  mismo lado) o **mezclás cosas que se pelean** ("el equipo lo siente tibio"), + nota de si el ritmo cansa.
**Probado:** node --check + navegador: química 40↔97 según compatibilidad, previa muestra "duplas que
congenian", lecturaPlan da coherente/contradictorio/defensivo bien, consola limpia.
**1 línea:** la química ahora se mueve de verdad (15-97) y se explica, y el plan te dice si estás combinando bien o mezclando cosas que se pelean.
**Riesgos:** quimicaEquipo (core táctico, mismo shape de retorno + campos nuevos) + UI. Bajo-medio.

## 7.27 · Punto 4 del brief: Ayudante preguntable + "Atiende antes de avanzar"  ✅ (2026-09-08)
**Archivos:** `js/ia.js` (preguntarAyudante + rename), `js/ui.js` (panel Ayudante con Q&A, pendientesAtender, modalAtiende, nudge en avanzar)
**Qué:**
- **Cerebro local → "Ayudante"** (`🧑‍🏫`): renombrado el panel del escritorio y los textos internos.
- **Preguntarle en texto libre** (`preguntarAyudante(q)` en ia.js): sin internet ni créditos, interpreta la
  pregunta por temas (rival/próximo partido, química, plata/deuda, camarín/moral, hinchada, objetivo,
  mercado, físico/lesiones, táctica→lecturaPlan) y responde con el estado real de E; fallback = lo más
  importante ahora (top de cerebroLocal). Caja de texto + botón "Preguntar" + 4 chips rápidos en el panel.
- **"⚠️ Atiende antes de avanzar"** (`pendientesAtender()`): junta lo que conviene resolver (decisiones
  urgentes, avisos accionables, meta en riesgo, química floja, camarín cortado, sueldos atrasados). Se pinta
  como panel clickeable ARRIBA del escritorio; y `avanzar()` hace un **nudge suave 1×/semana** (flag
  `pendAviso_anio_idx`) con `modalAtiende()` solo si hay algo `fuerte` (decisión urgente/aviso/sueldos),
  con botones para ir a resolver o "Avanzar igual". Las decisiones bloqueantes siguen bloqueando como antes.
**Probado:** node --check + navegador: panel Ayudante renombrado, preguntas de rival/química/plata/táctica
responden bien, "Atiende antes de avanzar" primero en el escritorio, pendientesAtender detecta meta en riesgo,
gramática "1 dupla" ok, consola limpia + captura.
**1 línea:** el cerebro local ahora es el "Ayudante" al que le podés preguntar, y los pendientes salen como "Atiende antes de avanzar".
**Riesgos:** ia.js (función nueva) + ui.js (panel + hook en avanzar, guardado por flag). Bajo.

## 7.28 · Punto 5 del brief: Avance rápido (delegar todo y simular)  ✅ (2026-09-08)
**Archivos:** `index.html` (botón ⏩ #btnRapido), `js/ui.js` (avanzarRapido/delegar/procesarSemanaRapido/modalAvanceRapido + wiring)
**Qué:** botón **⏩ al lado de Avanzar** que delega todo y simula sin jugar en vivo (para partidas rápidas
o hacer videos). Reusa el motor headless (state-puro): `iniciarPartido(part,"simular")` →
`correrHasta(P,90)` → `terminarPartido(P)` (idx++, tabla, plata, notifs; sin tocar el DOM).
- `delegarDecisionesPendientes()`: resuelve las decisiones sobre la mesa eligiendo la primera opción con
  requisito cumplido (delega en el ayudante).
- `procesarSemanaRapido()`: hace la parte determinística de la semana (tickSemana, repartirDecisiones,
  contexto, ofertas, decisiones proc) SIN disparar eventos/vida/negociación con modal.
- `avanzarRapido(hastaFin)`: loop de fechas; "Simular la próxima fecha" (1) o "hasta fin de temporada"
  (todas). Frena solo ante crisis, sucesión, sin-club, fin de carrera o cierre de temporada (avisa que
  hay que apretar Avanzar para el cierre). `modalAvanceRapido()` con las 2 opciones + Cancelar.
- Botón oculto sin partida; wired en el arranque.
**Probado:** node --check + navegador: 1 fecha (idx 0→1, 1 partido), temporada completa (29 partidos al
instante, 30 jugados, 16-2-12 = 50 pts consistente), modal con 2 opciones, botón visible, consola limpia.
**1 línea:** botón ⏩ que delega y simula al toque una fecha o la temporada entera, sin jugar en vivo.
**Riesgos:** reusa motor de partido headless (probado state-puro) + loop acotado (tope 400). Bajo-medio.

## 7.29 · Punto 6 del brief: arreglos de Redes/Plop  ✅ (2026-09-08)
**Archivos:** `js/ui.js` (reaccionarPost, comunicados CM)
**Qué:**
- **Colocolino en rojo no te jode**: `reaccionarPost` distinguía mal — un hincha propio crítico (tipo
  "hincha" tono "malo") contaba como hostil. Ahora `hostil = solo tipo rival`. Al hincha propio picado:
  likearlo lo escuchás sin costo, repostearlo es autocrítica (neutro), no el −6 de auto-troleo. El RIVAL
  sigue castigando igual (−6 al RT, −2 al like).
- **Reportar gateado por popularidad**: con imagen (`E.rep.publica`) < 55, reportar no hace nada ("la
  plataforma ni te pesca"). Con imagen alta: solo saca del feed a cuentas rivales; reportar a un hincha
  propio te resta hinchada; reportar a alguien que no molestaba te resta credibilidad.
- **Comunicados oficiales extensos y solo con CM**: nuevo pool `COMUNICADOS_CM` (5 comunicados largos y
  bien redactados). La sección "Comunicados oficiales (redacta el CM)" aparece SOLO con CM contratado; sin
  CM, una nota invita a contratarlo en Finanzas. (Los viejos POSTS_PREDEF cortos ya no salían gratis.)
**Probado:** navegador: RT a hincha propio crítico mantiene hinchada (50), RT a rival la baja (44),
reportar con imagen 40 no borra, con imagen 70 saca al rival, comunicados ocultos sin CM / visibles con CM.
Consola limpia.
**1 línea:** un hincha propio picado ya no te funa, reportar solo sirve si sos popular, y los comunicados largos son cosa del CM.
**Riesgos:** reaccionarPost (lógica de like/RT/report) + sección de comunicados. Bajo.

## 7.30 · Punto 7 del brief: Modo Dios (priva logros) + Modo Dev potenciado  ✅ (2026-09-08)
**Archivos:** `js/logros.js` (gate), `js/ui.js` (Modo Dios + Dev + saca spoilers), `js/partido.js` (forzar ganar)
**Qué:**
- **Modo Dios priva de logros**: al activarlo pide confirmación ("bloquea los logros para siempre") y setea
  `E.flags.modoDiosUsado`; `desbloquear()` corta si ese flag está → no hay trampa que valga. Aviso visible
  en el panel cuando quedan bloqueados.
- **Más opciones de Modo Dios**: caja/bolsillo max, plantel crack (nivel 90), todo el club a 90, quitar
  cansancio, grupos contentos, imagen 90, pareja feliz, **Ganar el próximo (GARANTIZADO)**, sumar título,
  inyectar decisión/evento de vida/storyline.
- **"Ganar el próximo"**: `E.flags.diosGana` → `iniciarPartido` mete un boost y marca `P.diosForzar`;
  `terminarPartido` garantiza el triunfo si quedó parejo/perdiendo (probado 8/8).
- **Modo Desarrollador potenciado**: simular 5 fechas / temporada (reusa avanzarRapido), saltar de año,
  forzar negociación/storyline/lesión, desbloquear TODOS los logros (respeta el bloqueo de Dios), volcar E.
- **Sacado el toggle de spoilers históricos** de Ajustes (quedan off por defecto; las referencias siguen
  guardadas por si acaso).
**Probado:** node --check + navegador: desbloquear devuelve false con modoDiosUsado, aviso de bloqueo,
"ganar el próximo" 8/8 victorias, dev tools presentes (simular temporada / desbloquear logros), spoiler
toggle fuera. Consola limpia.
**1 línea:** Modo Dios ahora avisa y te quita los logros al usarlo (con muchas más trampas), el Modo Dev prueba de todo, y saqué los spoilers.
**Riesgos:** gate en desbloquear + hook en el motor (forzar ganar) + panel Ajustes. Bajo.

## 7.31 · GROK_PROMPT_BETA ejecutado sobre GitHub 7.30  ✅ (2026-09-08)
**Archivos:** `js/data-b2026.js` (nuevo), `js/data-grok-beta.js` (nuevo), `js/data-liga.js` (eraDe), `js/motor.js` (B + deuda 7.19), `js/partido.js` (rasgos 7.19), `js/ui.js` (picker B), `js/ui-partido.js` (Copa Chile + ayudante), `index.html` (scripts), `img/LEEME.txt`.
**Base:** GitHub `84177bf` (7.30 MOTOR: slots, ayudante, avance rápido, Plop, Dios/Dev) + contenido local 7.19 (UCH 1991, PAL 1978, EVE 2008, deuda cuotas, rasgos). Badge `7.31`.
**Tanda 1 · Primera B 2026:** 16 clubes jugables (`LIGA_B_2026`, `eraBase:"2026b"`, 3 pts). IDs que no chocan con Primera (Cobreloa=`CBL`; `COB` sigue siendo Cobresal). Planteles documentados: CBL (Tapia, San Juan, Conelli, Gotti…), SW, UES, IQQ, ANT, COP, PMO, SLQ; el resto se rellena con cantera ficticia. Picker con tercera sección. Copa Chile 6 fechas de grupo se pegan al calendario.
**Tanda 2 · Copa Chile:** formato real 2026 (32, 8 grupos de 4, ida/vuelta, top 2 a octavos, final única). Grupos A–H verificados (Wikipedia). No se arman octavos con el cuadro real: en una carrera nueva hay que clasificar. Copa Chile 1991 (Digeder) documentada, no simulada.
**Tanda 3 · Libertadores/Sudamericana:** prosa en `FORMAT_COPAS`. Chile 2026 entra por 2025 (CH1 Coquimbo, CH2 UC, CH3 O'Higgins, CH4 Huachipato). **No se inventan grupos de Libertadores 2026** para una carrera nueva. El camino 1991 de Colo-Colo sigue en `COPA91`.
**Tandas 4–9:** `HISTORIA_BETA` por club/época (hechos públicos, sin citas inventadas); `RELATO_BETA` (~8/momento) envuelve `fraseRelato`; `FRASES_CUERPO` (~6/ctx) en la previa; `PREGUNTAS_BETA` (~8/sit, incluye `promesa_incumplida` y `arbitro`); tuits Plop con `aburrido`/`autogol`/`var`; +30 canteranos y +40 apodos.
**Tanda 10:** lista en `img/LEEME.txt`. El usuario sube los archivos. Cero escudos oficiales.
**Honestidad:** stats estimadas; planteles cortos donde no hay 16 nombres seguros; grupos Copa Chile A–H verificados; Libertadores 2026 grupos = null.
**1 línea:** la B es jugable (Cobreloa primero), la Copa Chile tiene los 8 grupos reales, y los pools del beta dejan de repetir la misma frase.
**Riesgos:** `eraBase:"2026b"` (eraDe parcheado: `"2026b">=2010` en JS es false). Wrap de `construirCalendario` y `fraseRelato`. Bajo-medio.

## 7.31b · Planteles B documentados + DTs al día  ✅ (2026-09-08)
**Archivos:** `js/data-b2026.js`
**Qué:** completé planteles Wikipedia 2026 de TEM/REC/SMA/MAG/USF/CUR/SCR/RAN (20–22 nombres reales). San Felipe: Cañete y Fernández van de **arquero** (antes mal de defensa). DTs: Puerto Montt Emilio Mancilla, Copiapó Erwin Durán, San Felipe Juan José Luvera. Stats estimadas.
**1 línea:** los 16 de la B ya arrancan con plantel documentado, no con cantera inventada.

## 7.32 · Copa Chile que clasifica + previa Vista + prensa de indicadores  ✅ (2026-09-08)
**Archivos:** `js/data-32.js` (nuevo, carga último), `js/ui-partido.js`, `js/ui.js`, `js/util.js`, `js/data-b2026.js`, `css/base.css`, `css/aero.css`, `index.html`.
**Copa Chile:** `resolverCopa` ya no trata "Grupo X" como llave de Libertadores. Al cerrar los 6 partidos del grupo se arma una tabla (tus resultados + el resto simulado por fuerza; **no es la tabla real 2026**). Top 2 → octavos ida/vuelta vs el grupo pareja (A↔B, C↔D, E↔F, G↔H; 1° vs 2°). Cuartos / semis / final (única, sede típica Nacional) se siembran igual, procedural. Si sales 3°/4° se sacan solo los partidos **de Copa Chile** pendientes, no otras copas. Avisos dicen "Copa Chile", no "Campeón de América".
**Previa:** gadget de clima tipo Vista (desgaste / precisión) + chip del canal (1991 Canal 13/TVN; 2026 TNT Sports 1/2/3 según prestigio; Libertadores 2026 → ESPN). En el partido en vivo el título usa `part.torneo`.
**Prensa:** preguntas extra si deuda ≥ 180, caja < 80, moral < 42, hinchada < 40 o ≥ 75.
**Arcos B:** CBL (Calama), IQQ (retorno), PMO (Chinquihue), MAG (historia vs caja), REC (barrio).
**Picker:** ciudad bajo el nombre. Frases de carga más chilenas.
**DTs B (re-chequeo 8/09/2026):** Copiapó **Erwin Durán** (Almandoz salió el 7/09; Durán confirmado el mismo día). Puerto Montt Emilio Mancilla (Astorga se fue en junio). Temuco Emiliano Astorga (Sanhueza salió en agosto). San Felipe Juan José Luvera (Landeros salió en mayo). Santa Cruz Dalcio Giovagnoli (Armijo ya no está). Rangers Ivo Basay, U. Española Ronald Fuentes, Iquique Hernán Peña. Stats estimadas. Cero citas inventadas.
**1 línea:** si clasificas de grupo, la Copa Chile sigue; la previa tiene clima y tele; la prensa te pregunta por la deuda de verdad.
**Riesgos:** wrap de `resolverCopa` / `terminarPartido` / `preguntasConferencia`. El rival de octavos es estimado, no el cuadro ANFP 2026. Bajo-medio.


## 7.33 · Libertadores 2026 real + objetivos 2027 + IA local gratis  ✅ (2026-09-08)
**Archivos:** `js/data-copas2026.js` (nuevo), `js/data-32.js`, `js/ui.js`, `js/partido.js`, `js/ia.js`, `js/util.js`, `js/data-b2026.js`, `index.html`.
**El bug:** `generarObjetivos` le ponía «Clasificar a la Libertadores» a todo club con prestigio ≥ 60 (Everton, Coquimbo, Cobreloa, Wanderers, U. Española). La UI decía «Copa Libertadores» en cualquier copa. En 2026 Chile metió a grupos **solo Coquimbo y Católica**.
**Copas 2026 (ya se jugaron, no se sortean):**
- Libertadores grupos: COQ B (Nacional, Universitario, Tolima) y UC D (Boca, Cruzeiro, Barcelona SC), fechas reales abr–may. R16: COQ–Platense, UC–Estudiantes (ago).
- Fase previa: HUA–Carabobo (17/24 feb); OHI–Bahia (18/25 feb) y OHI–Tolima (5/12 mar).
- Sudamericana primera fase: UCH 1-2 PAL (5 mar, Nacional); COB 1-1 AUD (3 mar, Calama, Audax 3-2 penales).
- Grupos Sud: PAL F, AUD G, OHI C (drop desde Lib) + playoff OHI–Boca.
- Colo-Colo, Limache, Cobreloa y el resto **no** tienen partidos de Libertadores 2026.
**2027+:** terminar 1–4 o ganar Copa Chile → cupo Lib (grupo sorteado por el juego, etiquetado). 5–8 → Sudamericana. No se copia un sorteo CONMEBOL inexistente.
**Objetivos:** B → ascenso. Primera 2026 sin cupo → Libertadores **2027**. Quien sí está en Lib 2026 pelea avanzar de grupo + el nacional.
**Copa Chile octavos:** cuadro ANFP 2026 (CBL–COQ, AUD–CC, EVE–UCH, etc.; pareja A↔C / B↔D / E↔G / F↔H). Si clasificas con un club que no estaba, el rival se estima.
**IA de pago:** compositor local (`informeSemanal`, `preguntarAyudante` arma 2–4 frases desde E). Cero API, tú chileno.
**UI:** escritorio / modal / notificación usan `etqCompromiso` (el torneo de verdad, no «Libertadores» en Copa Chile).
**1 línea:** no todos clasifican a la Libertadores 2026; el 2027 se sortea; el ayudante es gratis y local.
**Riesgos:** wraps de `construirCalendario` / `resolverCopa` / `generarObjetivos` / `finDeTemporada` / `preguntarAyudante`. 1991 CC intacta (`anio < 2026` cae al orig). Bajo-medio.

## 7.34 · Celular cómodo: dock, HUD de partido, rápido  ✅ (2026-09-08)
**Archivos:** `css/movil.css` (nuevo), `css/base.css`, `js/ui.js`, `js/ui-partido.js`, `js/util.js`, `index.html`.
**Qué (solo ≤720px; el desktop no cambia):**
- **Dock Aero** abajo: botón gordo **⚽ Jugar** (si hay partido) o **Avanzar**, más Escritorio / Plantel / Calendario / Mercado / Más. El menú horizontal de 13 pestañas y el Avanzar de la barra se esconden.
- **Hoja «Más»**: Institución, Finanzas, Estadio, Redes, Historia, Carrera, Vida, Avisos, Ajustes + avance rápido + tema.
- **Partido con el pulgar**: HUD fijo abajo (Pausa | Resultado + 1x/2x/4x/cambio/cancha). Las jugadas (penal, tiro libre, momento táctico) reemplazan el HUD y se pegan al pulgar. Hints de teclado ocultos.
- **Barra liviana**: escudo + Fecha/Caja/Deuda + cuenta. Temas y campana viven en Más. Campana flotante fuera.
- **Rápido**: auroras con blur, destello y burbujas apagados; `backdrop-filter` fuera (mata GPU en celular). Paneles entran sin delay.
- **Cómodo**: taps ≥44px, inputs 16px (sin zoom iOS), picker 2 columnas, plantel/tabla compactos (el resto está en la ficha), modal tipo hoja inferior con asa, safe-area, 100dvh, `touch-action:manipulation`.
- **Sin bugs de layout**: `display:contents` en `.ctrl-main/.ctrl-sec` para que el desktop siga igual; dock se apaga en partido; `hay-momento` no deja el HUD tapando las decisiones.
**1 línea:** en el celular se juega con el pulgar: Jugar abajo, partido con HUD fijo, y la máquina no se ahoga pintando auroras.
**Riesgos:** CSS acotado a max-width:720px. Desktop 1280 intacto. Bajo.

## 7.35 · El año se siente distinto + cláusulas + vida por época  ✅ (2026-09-08)
**Archivos:** `js/data-35.js` (nuevo), `js/data-plantel.js`, `js/mercado.js`, `js/motor.js`, `js/ui.js`, `js/reputacion.js`, `js/ia.js`, `js/ui-partido.js`, `js/util.js`, `index.html`.
**Qué:**
- **Cláusulas de salida con año:** cada jugador tiene `contrato.clausula` que vence con el contrato. La ficha lo muestra. Si una oferta paga la cláusula y la rechazas, el jugador se enoja (moral −10). Renovar sube la cláusula.
- **Vida amorosa consecuente:** 1991 = presentaciones del club (no hay Tinder). 2004–2011 = Messenger. 2012+ = Match. Charla de 2 preguntas por visita (no un interrogatorio) + más dilemas de cita. Copy en tú, sin -e (adiós «soltere/casades»).
- **Pegas** (antes «changas»). Ayudante y UI seria: tienes/puedes/quieres, no tenés/podés.
- **Relato:** histórico pre-2000 huele a radio; libre dice que el guión lo armas tú; caos se desordena. Wrap de `fraseRelato` que conserva `_beta`.
**1 línea:** en el 91 te presentan gente, los contratos tienen cláusula con fecha, y el relato cambia si juegas histórico, libre o caos.
**Riesgos:** wrap de `fraseRelato`. Cláusulas se generan al armar plantel / normalizar. Bajo.

## 7.36 · Jugar se siente jugar  ✅ (2026-09-08)
**Archivos:** `js/data-36.js` (nuevo), `js/ui-partido.js`, `js/ui.js`, `js/motor.js`, `js/ia.js`, `js/data-decisiones-plus.js`, `js/util.js`, `css/base.css`, `css/movil.css`, `css/temas.css`, `index.html`.
**Qué:**
- **Previa:** los botones de jugar suben arriba del todo. «⚡ Simular» era ver en vivo: ahora se llama **📺 Ver en vivo**. **🎯 Dirigir** = intervienes (tú, no vos). Skip-to-result sigue siendo «Al resultado» adentro.
- **Cansancio visible:** columna Can en el XI de la previa y en el plantel; filas teñidas; tira «piernas pesadas» en vivo; ficha del jugador lo dice.
- **Árbitro con sesgo:** chip con nombre ficticio + estilo (casero / tarjetero / deja jugar) en previa y en vivo. El motor ya pesaba; ahora se ve.
- **Escritorio:** el próximo partido es lo primero. «Atiende» queda debajo. CTA «Ir al partido» al toque.
- **Popular clausurada:** si la hinchada cae bajo 22 se cierra la tribuna popular (baja aforo/taquilla). Se reabre al 32. Distinto de la clausura por deuda.
- **Copy tú:** se fueron perdés/tenés/tocá/intervenís/combinás y el resto de voseo que quedaba en UI seria.
- **Relato de arranque:** más líneas de los primeros minutos (`data-36.js`, conserva `_beta` y `_35`).
**1 línea:** para jugar no hay que bajar al fondo del once, ves quién está cansado y quién pita, y una hinchada en crisis te cierra la popular.
**Riesgos:** CSS sticky de la barra de jugar (desktop top ~96px, celular bajo el header). `clausuraFactor` ahora mira también `flags.tribunaCerrada`. Bajo.

## 7.37 · Casino: tragamonedas + apostar cualquier monto  ✅ (2026-09-08)
**Archivos:** `js/casino.js` (archivo que Grok no tocó, cero colisión)
**Qué:** del brief (§14 Vida) — el casino tenía ruleta + blackjack; faltaba la tragamonedas y apostar
libre.
- **Tragamonedas** temática fútbol (`girarTragamonedas` + `modalTragamonedas`): 3 rodillos con símbolos
  ponderados (⚽👟🥅🧤🔥🏆), triple paga fuerte (🏆 75x), par 1.2x. **RTP ~90%** (la casa gana ~10%,
  verificado con 500k giros). Animación de rodillos girando, historial de últimas jugadas.
- **Apostar cualquier monto**: input **numérico** exacto además del slider, tanto en la ruleta como en la
  tragamonedas (antes solo slider). Botones de navegación entre ruleta / tragamonedas / blackjack.
**Probado:** node --check + navegador (RTP 90.1%, modal abre con input numérico, botón en la ruleta,
50k giros sin romper). Consola limpia.
**1 línea:** el casino ahora tiene tragamonedas con onda futbolera y podés apostar el monto exacto que quieras.
**Riesgos:** aislado en casino.js (Grok no lo tocó). Bajo.

## 7.38 · Pista del ayudante al decidir (tibio/caliente/frío, 3 por campeonato)  ✅ (2026-09-08)
**Archivos:** `js/ui.js` (abrirDecision + puntajeOpcion)
**Qué:** en cualquier decisión, botón **"🧑‍🏫 Pedir pista al ayudante"**. Al pedirla, cada opción se marca
🔥 caliente (la que el ayudante ve mejor) / 😐 tibio / 🧊 frío (la peor), según `puntajeOpcion` (suma
ponderada de ef: plata/moral/prestigio/capital/riesgo/deuda + grupos + rep). **Máx 3 por campeonato**
(contador `E.flags["pistas_"+anio]`, se resetea solo cada año). Es opinión: decide el jugador.
**Probado:** navegador — botón aparece, marca caliente/frío, contador baja a 1/3, consola limpia.
**1 línea:** cuando no sabés qué elegir, el ayudante te tira una pista (caliente/tibio/frío), pero solo 3 veces por campeonato.
**Riesgos:** additivo en abrirDecision. Bajo.

## 7.39 · Conferencia: contestar con tus propias palabras  ✅ (2026-09-08)
**Archivos:** `js/ui-partido.js` (modalConferencia)
**Qué:** además de las 3 opciones fijas, en cada pregunta hay un **textarea "✍️ Contestar con lo mío"**.
Lo que escribís se interpreta con `analizarOffline` (heurística local, sin internet ni plata): el
sentimiento resultante mueve hinchada (s/8), prensa (s/13) y moral (s/14), postea en Plop con el tono, y
muestra la consecuencia. Refactoricé el cierre de la conferencia en `finalizar()`/`avanzar()` para no
duplicar. No es palabra-clave rígida: escribís cualquier cosa y algo lo lee.
**Probado:** navegador — textarea aparece, mensaje con garra sube la hinchada, la conferencia avanza,
consola limpia.
**1 línea:** en la conferencia ya podés escribir tu propia respuesta y el juego la interpreta (tono), sin gastar plata.
**Riesgos:** refactor de modalConferencia (Grok tocó ui-partido.js; cambio additivo, verificado). Bajo.

## 7.40 · Institución: Jugadas de poder (arriesgarse con el capital)  ✅ (2026-09-08)
**Archivos:** `js/ui.js` (JUGADAS_PODER + hacerJugadaPoder + panel en vistaInstitucion)
**Qué:** del brief (§9) — el capital institucional ahora deja **hacer más cosas y arriesgarte**. Nuevo
panel "♟️ Jugadas de poder" en Institución con 5 movidas fuertes: **lobby en la ANFP** (TV/fixture),
**golpe de autoridad** (camarín), **exprimir sponsors** (plata), **purga en el directorio** (poder) y
**apretar al arbitraje** (mod de un año). Cada una cuesta capital y tira un dado: sale bien (premio) o
mal (te explota). Tu **credibilidad baja el riesgo** (`probMalaJugada`: 90 cred → ~22% malo, 20 → ~57%).
Confirmación con el % de riesgo antes de jugártela; queda en la memoria y en avisos.
**Probado:** navegador — panel con 5 jugadas, 30 tiradas dieron ~18 buenas/12 malas (prob base 42%),
credibilidad mueve el riesgo, consola limpia.
**1 línea:** el capital institucional ya sirve para jugadas de poder arriesgadas (lobby, purga, apretar al pito), con premio o cachetada según tu credibilidad.
**Riesgos:** additivo en vistaInstitucion + usa aplicarEfectos/Grupos/Rep y E.mods existentes. Bajo.

## 7.41 · ASCENSO / DESCENSO: Primera ↔ Primera B conectadas + Copa Chile todos los años  ✅ (2026-09-08)
**Archivos:** `js/motor.js` (motor asc/desc + hooks), `js/data-liga.js` (activarLiga override + clubMapaTodos), `js/ui.js` (balance), `js/data-b2026.js` (Copa Chile 2026+)
**Qué:** el pedido estrella — si ganás en la B ascendés; si sos último en Primera descendés; y la otra
división vive (se simula).
- **Override de liga por-save** (`E.ligaMod = {2026:[ids], "2026b":[ids]}`): `activarLiga` arma `LIGA_ACT`
  desde esos ids (con `clubMapaTodos`), así el club del jugador aparece en la división que le toca.
  `initLigaMod` lo inicializa en normalizarEstado.
- **`procesarAscensoDescenso()`** (en `finDeTemporada`, con la tabla final): 1 desciende de Primera (último,
  tabla real de tu división) y 1 asciende de la B (campeón, la otra división simulada por fuerza), se
  intercambian. Si el que cambia sos vos, tu `eraBase` flipa (2026↔2026b) → el año que viene jugás la otra
  categoría. Invariante verificado: divisiones disjuntas, 16 cada una, sin duplicados.
- **Balance de fin de temporada** muestra 🎉 ¡ASCENSO! / 📉 DESCENSO / 🔁 (quién subió y bajó) + notificación.
- **Copa Chile todos los años** (antes solo 2026): el wrapper de `construirCalendario` la agrega para
  `anio>=2026`. 2026 usa los 8 grupos reales; 2027+ (o un ascendido sin grupo fijo) los **sortea el juego**
  con el formato real (4 equipos, 2 Primera + 2 B, ida/vuelta, 6 fechas). `copaChileRivales` procedural.
- **Fix colisión de id**: `COB` es Cobreloa en 1991 pero **Cobresal** en 2026 → `clubMapaTodos` prioriza los
  clubes modernos, así los nombres del ascenso/Copa Chile salen bien.
**Probado:** navegador — Cobreloa campeón B sube a Primera (baja UdeConce), rollover a 2027 arma calendario
válido (30 liga + 6 Copa Chile), simula la temporada en Primera sin crash; descenso (último de Primera →
B); "otros" (mid-table, otro equipo swap); nombres correctos; consola limpia.
**1 línea:** ganás en la B y ascendés, perdés en Primera y descendés, la otra división se simula, y la Copa Chile está todos los años.
**Riesgos:** toca finDeTemporada/activarLiga/construirCalendario (core + Grok). Additivo y guardado; invariante probado. Medio.

## 7.42 · Escudos estilizados por código + prompts de historias para Grok  ✅ (2026-09-08)
**Archivos:** `js/data-escudos.js` (NUEVO), `index.html`, `js/ui.js`, `GROK_PROMPT_HISTORIAS.md` (NUEVO)
**Qué:**
- **Escudos estilizados** (`data-escudos.js`): `ESCUDOS_CLUB` con colores+sigla de los **32 clubes**
  (Primera + B) y `escudoSVG(id,px)` que dibuja un escudo SVG genérico (forma de escudo, color primario,
  banda secundaria, sigla legible por contraste). **NO son los oficiales** (sin copyright), 100% offline,
  sin subir archivos. `escudoHTML(id,px,fallback)` cae al emoji si el club no está. Cableado en la barra
  (`#escudo`) y en los 3 selectores de club del inicio, con fallback. Se ve lindo (captura).
- **GROK_PROMPT_HISTORIAS.md**: prompts para que Grok cubra historias e integre tal cual — súper modo
  histórico (épocas jugables + timeline real por club + escenarios futuros 2030→2226), storylines
  profundos, más voz (relato/prensa/tuits/cuerpo técnico), y escudos (refinar ESCUDOS_CLUB / SVGs). Incluye
  guía de integración (qué constantes existen, cómo mergear sin duplicar) y las reglas duras.
**Imágenes (honesto):** no puedo bajar logos oficiales (copyright + offline + no meto archivos por red),
pero generé escudos estilizados por código que dan el salto visual ya. Logos reales: el usuario los sube a
`img/clubes/` cuando quiera, o Grok genera SVGs (tanda D).
**Probado:** navegador — 32 escudos en el selector, escudo en la barra, consola limpia + captura.
**1 línea:** los clubes ahora tienen escudo (estilizado, por código), y quedaron los prompts para que Grok cubra las historias y el súper histórico.
**Riesgos:** data-escudos.js aislado + wiring con fallback al emoji. Bajo.

## 7.43 · Escudos por todos lados: tabla + calendario  ✅ (2026-09-08)
**Archivos:** `js/data-escudos.js` (escudoChip), `js/ui.js`
**Qué:** aprovechando los escudos estilizados (7.42), los llevé donde más se ven: **tabla de posiciones**
(escritorio/calendario e Historia) y **calendario** (escudo del rival en cada fecha). Nuevo `escudoChip(id)`
(escudo chico alineado al texto, "" si no hay → fallback limpio). Gran salto visual, todo por código, offline.
**Probado:** navegador — 16 escudos en la tabla, 36 en el calendario, barra con escudo; captura; consola limpia.
**1 línea:** la tabla y el calendario ahora muestran el escudo de cada club — se ve mucho más pro.
**Riesgos:** additivo con fallback; reusa escudoChip. Bajo.

## 7.44 · Historias: línea de tiempo, épocas que faltaban, futuro y voz  ✅ (2026-09-08)
**Archivos:** `js/data-historico.js` (nuevo), `js/ui.js`, `js/motor.js`, `js/util.js`, `css/base.css`, `index.html`. Se **borraron** `GROK_PROMPT.md`, `GROK_PROMPTS.md`, `GROK_PROMPT_BETA.md`, `GROK_PROMPT_HISTORIA.md` (ya ejecutados). `GROK_PROMPT_HISTORIAS.md` quedó solo con lo de imágenes.
**Qué:**
- **Línea de tiempo** de los 32 clubes (hechos públicos) en Historia. No se inventan citas.
- **Épocas jugables extra** (concat, no pisan): Limache 2025, Cobreloa 2003, Wanderers 2019, U. Española 2005, Iquique 2014, San Felipe 2009, Magallanes 2023, Curicó 2017, Antofagasta 2018. Sin planteles inventados: si no hay documentado, rellena cantera.
- **Escenarios futuros 2030→2226** (cercano/medio/lejano): no son hechos; disparan al azar al pasar de año.
- **Arcos** para SLQ, SMA, COP, TEM, USF, CUR, SCR, RAN + 4 genéricos (tele, joya de cantera, asamblea, naming).
- **Voz:** más relato, cuerpo técnico, preguntas de copa/ascenso/descenso, tuits. Conferencia usa sit de copa/tabla.
- **Versión:** Claude había dejado 7.37–7.43 sin subir el número; ahora el juego marca **7.44**.
**1 línea:** cada club tiene historia que se lee, épocas extra para arrancar, y si la carrera se va al futuro el mundo cambia.
**Riesgos:** wrap de `nuevoAnio` / `preguntasConferencia` / `ctxDeEvento`. Épocas B pre-2010 se juegan en 2026b con identidad encima. Bajo.

## 7.45 · Fotos reales de estadio (Wikimedia Commons)  ✅ (2026-09-09)
**Archivos:** `img/estadios/{ID}.jpg` (31 clubes), `img/FUENTES.md`, `js/data-estadios.js` (`ESTADIOS_FOTOS`, `fotoEstadioDe`), `js/ui.js` (`vistaEstadio`), `css/base.css`, `css/movil.css`, `img/LEEME.txt`. Se **borró** `GROK_PROMPT_HISTORIAS.md` (lo que quedaba era imágenes; ya está).
**Qué:** se buscaron y bajaron fotos **con licencia libre** de Wikimedia Commons (CC BY, CC BY-SA o dominio público), miniaturas ~1280 px. Van en la vista Estadio con crédito en el pie. Santa Cruz (SCR) no tenía foto libre clara: se dejó vacío, no se inventó ni se bajó prensa con copyright. Escudos oficiales y caras de periodistas: no.
**1 línea:** al entrar a Estadio ves la cancha de verdad, con el crédito de Commons abajo.
**Riesgos:** fotos estáticas offline. Si falta el jpg, `onerror` esconde el recuadro. Bajo.

## 7.46 · Escudos en archivo + caras de prensa  ✅ (2026-09-09)
**Archivos:** `img/clubes/{ID}.svg|.png` (32), `img/periodistas/{slug}.jpg|.svg`, `js/data-escudos.js` (`ESCUDOS_FOTOS`), `js/data-periodistas.js` (`PERIODISTAS_FOTOS`, `fotoPeriodista`), `js/ui-partido.js` (ficha con cara en conferencia y rueda post), `img/FUENTES.md`.
**Qué:** se buscaron y bajaron de Wikimedia Commons escudos con licencia libre (histórico PD o el club lo soltó CC: Colo-Colo 1947, U, Palestino, Cobreloa, Calera, Wanderers, Huachipato 1964, Audax, Curicó, Concepción, Católica) y **19 retratos** de periodistas/ex jugadores que comentan (Palma, Guarello, Bonvallet, Carcuro, etc.). Donde no había licencia clara: SVG estilizado / avatar de iniciales. No se calca marca sin licencia. Homónimos descartados.
**1 línea:** en la tabla ves el escudo de archivo; en conferencia ves la cara si Commons la tenía.
**Riesgos:** `<img>` de SVG/PNG chicos. Si 404, el chip queda vacío (el inline SVG sigue de fallback si no hay archivo). Bajo.

## 7.47 · Más escudos Commons + más caras de prensa  ✅ (2026-09-09)
**Archivos:** `img/clubes/` (U, Everton, Ñublense, San Luis, Copiapó, Rangers, Magallanes, Huachipato), `img/periodistas/` (8 retratos más), `js/data-escudos.js`, `js/data-periodistas.js`, `img/FUENTES.md`.
**Qué:** segundo pase de Wikimedia Commons. Se bajaron escudos con licencia libre que sí se ven como escudo (chuncho PD de la U, Everton PD, Ñublense, San Luis PD, Copiapó, Rangers PNG, Magallanes, Huachipato SVG del club). Se bajaron retratos CC/PD de Johnny Herrera, Felipe Bianchi, Ignacio Valenzuela, Mario Mauriziano, Claudio Bustíos, Jorge Cubillos, Ernesto Díaz Correa (Día del Locutor) y Rodrigo Sepúlveda (Teletón). Se descartaron homónimos y escudos de ciudad. El resto sigue estilizado / avatar. 7.46 no había salido a GitHub: esto lo incluye.
**1 línea:** más escudos de verdad en la tabla y más caras en conferencia, sin calcar marca ni inventar retratos.
**Riesgos:** archivos estáticos offline. `onerror` esconde el img si 404. Bajo.

## 7.48 · Más contextos generativos de Plop! + PREP segunda división
- **plop-motor.js + data-voz.js**: 4 contextos nuevos en el motor generativo — `tiroLibre`, `atajada_penal`, `lesion_grave` (enganchados en ctxDeEvento a eventos reales del partido) y `debut_juvenil` (gramática lista; falta hook de cambio juvenil). tonoDeCtx actualizado. El wrap de tuitDeCtx ahora genera siempre en contextos sin pool. Token JOVEN sumado al estado.
- **PREP_SEGUNDA.md (nuevo)**: doc de coordinación 3 IAs. Aclara que la Primera B YA está jugable (16 clubes, ~10 con roster real, ascenso/descenso, Copa Chile) y define los dos caminos para "agregar la segunda" (profundizar la B / agregar el 3er nivel Segunda Profesional) + prompt de Grok.
**Probado:** node --check + harness generativo (los 4 contextos producen con estado real).

## 7.49 · Segunda División Profesional (3er nivel) jugable
- **data-segunda2026.js (nuevo)**: 14 clubes REALES de la Segunda División Profesional 2026 (Santiago Morning, Lota Schwager, Osorno, Linares, Colchagua, Trasandino, Atlético Colina, Ovalle, Concón National, Brujas de Salamanca, Real San Joaquín, Santiago City, General Velásquez, Rengo) con ciudad, estadio y zona Norte/Sur reales (Wikipedia/ANFP). DTs sin inventar (cuerpo técnico); planteles cantera. Registra LIGAS["2026c"], CLUB_INFO/IND/CAJA/estatuto/poder.
- **motor.js/data-liga.js/ui.js/index.html**: datosEra + nuevaPartida reconocen base "2026c"; clubMapaTodos incluye la C; selector con sección "Segunda División 2026" + elegirEpoca; ligaN/textos. Elegible y jugable como liga (round-robin). Formato real grupos+liguilla y ascenso a B: siguiente parche.
**Probado:** node --check + boot headless (Santiago Morning jugable, 26 partidos simulados, navegación 6 vistas, 0 errores de consola).

## 7.50 · Ascenso/descenso de 3 niveles (Primera ↔ B ↔ Segunda)
- **motor.js**: procesarAscensoDescenso generalizado a cadena de divisiones. Para cada par adyacente baja el último de arriba y sube el campeón de abajo; solo la división del jugador se ordena por tabla real, las otras se simulan. initLigaMod + activarLiga reconocen "2026c". Avisos y memoria con el nombre de división correcto. El caso 2 niveles (Primera↔B) queda idéntico.
**Probado:** headless — campeón de Segunda sube a B (eraBase 2026c→2026b), Primera colista baja a B, B mid-table se mantiene con la cadena moviendo al resto; tamaños de división preservados; 0 errores.

## 7.51 · FIX Segunda: calendario correcto + avance post-partido + títulos por división
- **data-liga.js**: un club de Segunda (2026c) recibía por error el calendario de Primera (LIGA_CC_2026) porque el gate solo excluía "2026b". Ahora excluye "2026b" y "2026c" → arma el round-robin de Segunda (rivales de Segunda, torneo "Segunda División"). Esto es lo que rompía el avance post-partido (calendario inválido → sin próximo partido → sin previa/preguntas). eraDe reconoce 2026c.
- **motor.js**: título de campeón usa el nombre de la división (Segunda/B/Primera). El fin de temporada ya dispara el ascenso de 3 niveles.
- **ui-partido.js**: título del partido muestra "Segunda División · fecha N".
**Probado:** headless — calendario 26 fechas con rivales de Segunda, temporada completa, procesarSemanaPostPartido OK, 0 errores.

## 7.52 · Botón Avanzar: confirmar antes de cerrar la temporada
- **ui.js**: `avanzar()` cerraba la temporada de una (premios, ascensos/descensos, salto de año) sin preguntar. Ahora confirma antes, avisando que es irreversible. El resto del botón ya obligaba lo obligatorio (crisis → decisiones bloqueantes → atender fuertes → previa/preguntas) y el ⏩ "hasta fin de temporada" ya confirmaba. Con el fix del calendario de Segunda (7.51), el avance post-partido ya funciona en las tres divisiones.

## 7.53 · Versión visible sincronizada
- **util.js / index.html / servidor.js**: la fuente única y el badge pasan a 7.53. El servidor local antiguo deja de responder que es 5.1h. Así la interfaz y ambos modos de servidor informan la misma versión jugable.

## 7.54 · Verificación automática y versión centralizada
- **util.js / index.html / server/**: `js/util.js` es la única fuente de la versión. La interfaz la toma al cargar y ambos servidores la leen directamente al responder su endpoint de salud; ya no hay números duplicados que editar.
- **scripts/verificar.js / GitHub Actions**: cada push o pull request a `main` valida la sintaxis completa y que la versión no vuelva a duplicarse. Se puede correr localmente con `npm run check`, sin instalar dependencias.

## 7.55 · Versionado consistente de partidas
- **motor.js / ui.js**: partidas nuevas, guardados, exportaciones e importaciones usan `SAVE_VER` en vez de un número fijo. Las migraciones futuras ya no pueden quedar desfasadas del archivo de respaldo.
- **scripts/verificar.js**: la verificación automática impide que la exportación vuelva a escribir una versión de save fija.

## 7.56 · Pruebas automáticas (regresión) + FIX ligaMod contaminado
- **test/ (nuevo)**: `pruebas_core.js` + `correr.sh` + `README.md`. Corren el juego real en Chromium headless y validan: arranque de las 3 divisiones, calendario propio de Segunda, temporada completa, ascenso/descenso de 3 niveles, Copa Chile y round-trip de guardado. `bash test/correr.sh` → sale 0 si TODO VERDE. Es la prioridad técnica #2 (net para las 3 IAs).
- **FIX (motor.js)**: la suite cazó un bug real — `nuevaPartida` llamaba a `activarLiga` ANTES de rehacer `E`, arrastrando el `ligaMod` (ascenso/descenso) del save anterior; si en esa partida tu club había descendido, la nueva partida armaba un `CLUB_POR_ID` sin tu club → crash al construir el calendario. Ahora se limpia `E.ligaMod` al inicio de nuevaPartida. Guard extra en data-liga.js.
**Probado:** `bash test/correr.sh` → 18/18 verde, exit 0.

## 7.57 · Backend endurecido (antes de cuentas reales)
- **server/index.js**: CORS restringido a `ALLOWED_ORIGINS` (por defecto el GitHub Pages del juego + localhost; el resto no obtiene el origen reflejado). Rate limiting por IP en memoria: login/registro 10/min (anti fuerza bruta), API 120/min. Validación del guardado: rechaza no-objeto/array (400) y tamaño > `SAVE_MAX` (2 MB → 413). Variables nuevas: ALLOWED_ORIGINS, SAVE_MAX. Sin dependencias.
**Probado:** server en vivo — CORS refleja solo el permitido, evil.com bloqueado; 429 tras 10 logins; guardado 2.3MB→413, normal→200, array→400.

## 7.58 · Economía: refinanciar la deuda (explicado paso a paso)
- **motor.js**: `refinanciarDeuda()` baja el interés (mod interes -0.06 por 6 años, 16%→10%) a cambio de subir la deuda total 18%. `previewRefinanciar()`/`interesSemanal()`/`estaRefinanciado()` para mostrar antes/después. No se puede apilar mientras está activo.
- **ui.js (Finanzas)**: botón "🔁 Refinanciar" con modal que explica en 3 pasos (interés semanal antes→después, deuda antes→después, condiciones) antes de confirmar. Cierra la economía explicativa (nunca callejón sin salida).
- **test/pruebas_core.js**: caso nuevo (baja tasa, sube deuda, no se apila).
**Probado:** `bash test/correr.sh` → 22/22 verde.

## 7.59 · Nunca game over: si te echan, sigues desde la división más baja
- **carrera.js**: `ofertaDeRescate()` devuelve 3 clubes de la división más baja que exista (hoy la Segunda; si se agrega una 4ª, esa). `aceptarClub(id, anioForz)` acepta año forzado para caer al modern-tier y preserva rep/carrera/títulos/crónica.
- **ui.js (pantallaSinClub)**: al destituirte SIEMPRE hay salida por abajo — ofertas de Segunda para reconstruirte. Ya no existe "Nadie te contrata → terminar"; retirarse es una decisión tuya (con confirmación), nunca un castigo forzado. Info de club universal (Primera/B/Segunda).
- **test**: caso nuevo (quemado igual recibe rescate de Segunda, aceptar sigue sin game over, carrera preservada).
**Probado:** `bash test/correr.sh` → 26/26 verde.

## 7.60 · Rendimiento: memoizar clubMapaTodos
- **data-liga.js**: `clubMapaTodos()` reconstruía el mapa de TODOS los clubes en cada llamada, y el simulador (`_fuerzaClubId`, orden de divisiones, resto de la fecha) lo pide por-club → O(n²). Ahora se arma una sola vez (los arrays de liga son estáticos). Menos trabajo en la simulación de fechas y ascensos, sin cambiar comportamiento.
**Probado:** `bash test/correr.sh` → 26/26 verde (comportamiento idéntico).

## 7.61 · Reglas canónicas + Ajustes accesibles desde el inicio
- **REGLAS.md (nuevo)**: memoria fija de los formatos reales de cada torneo (Primera/B/Segunda/Copa Chile/Supercopa) con lo que varía por año marcado ⚠️, la pirámide ANFP, y un **esquema + prompt de Grok para copiar la Liga Argentina** (una liga = array de clubes + info/ind/caja; `data-segunda2026.js` es el molde). División de trabajo Grok (datos) / Claude (código).
- **ui.js**: botón **⚙️ Ajustes** siempre en la barra (inyectado, sin tocar index.html) y `render()` enruta Ajustes **sin partida activa** → se pueden borrar guardados, cambiar tema y cargar respaldo sin entrar a un club. `vistaAjustes` esconde lo que necesita partida (guardar/descargar/borrar-actual) y agrega "Volver al inicio".
**Probado:** node --check + suite 26/26 + captura headless (barra con ⚙️ y Ajustes pre-partida).

## 7.62 · Navegación lateral tipo Wii en PC (barra de tareas arriba)
- **css/lateral.css (nuevo)** + `<link>` en `index.html` (último, gana en PC): detrás de `body.nav-lateral` y `@media(min-width:901px)`, el `#menu` deja de ser fila de pestañas arriba y pasa a ser **barra vertical a la izquierda** con botones grandes ícono+rótulo (cada ícono en un cuadrito glossy, como los **canales de la Wii**); el seleccionado lleva resplandor azul + barrita de acento. El `#vista`/`#pie` se corren a la derecha del lateral. En **partido** el lateral se oculta. En el **celular no cambia nada**: sigue mandando el dock de `movil.css`.
- La **cuenta (👤) sale de la barra de tareas** y baja al pie del lateral (`.mi-cuenta`, añadida en `pintarMenu`; oculta salvo en modo lateral en PC). Los **Ajustes (⚙️) siguen en la barra**.
- **ui.js**: `pintarMenu` agrega la píldora de Cuenta; arranque prende `nav-lateral` por defecto (pref. `futbolini3_lateral` en Store); `vistaAjustes` trae conmutador **Barra lateral (Wii) / Pestañas arriba**.
- **util.js**: VERSION 7.55 → **7.62**.
**Probado:** node --check + suite 26/26 + capturas headless a 1280px (lateral Wii, cuenta fuera de la barra) y 390px (dock intacto, sin fuga del lateral).

## 7.63 · Ascenso/descenso con los cupos REALES (Primera baja 2)
- **motor.js** `procesarAscensoDescenso`: antes bajaba/subía **1** por par de divisiones. Ahora cada par usa sus cupos reales vía **`_cuposDiv(up,lo)`**: **Primera↔B = 2** (los 2 reales que bajan; la B sube campeón + liguilla) y **B↔Segunda = 1**. Los recambios son balanceados (bajan N, suben N) → los tamaños 16/16/14 **no cambian**. `msg` ahora trae `bajan`/`suben` (arrays) además de `baja`/`sube` (compat). Helper **`_nombresLista(ids)`** para redactar "A, B y C".
- Avisos de ascenso/descenso enriquecidos: dicen **con quién** bajaste/subiste y usan `_nombreDiv` (ya no hardcodean "Primera B").
- **ui.js** (balance de fin de temporada): el bloque de ascenso/descenso usa `_nombreDiv(up/lo)` + `_nombresLista` (antes decía siempre "Primera División"/"Primera B", mal para 3 niveles/2 cupos).
- **test/pruebas_core.js**: +2 checks (Primera baja 2 clubes; Primera conserva su tamaño). Suite **28/28**.
- **util.js**: VERSION 7.62 → **7.63**.
**Probado:** node --check + suite 28/28 verde.

## 7.64 · Lateral Wii: entran todos los canales + accesibilidad
- **css/lateral.css**: canales un poco más compactos (padding/gap/ícono) → en un notebook común (~860px de alto) **entran los 13 canales + Cuenta sin scroll** (antes Vida/Avisos/Ajustes/Cuenta quedaban bajo el pliegue).
- **index.html**: `#menu` con `aria-label="Secciones del club"` (además del `role="tablist"` que ya tenía).
- **util.js**: VERSION 7.63 → **7.64**.
**Probado:** node --check + captura headless 1280×860 (todos los canales visibles).

## 7.65 · Segunda División REAL: zonas Norte/Sur + liguilla de ascenso
La Segunda dejó de ser liga corrida de 14 y ahora se juega **como es de verdad**:
- **Zonas (motor.js):** helpers `zonaSegDe(id)` / `clubesLigaActual()` / `nombreZona()`. La zona de cada club vive en **`E.zonaSeg`** (sembrada de `LIGA_C_2026.z`) para que **sobreviva a ascensos/descensos**: cuando un club sube a la B, su cupo de zona lo hereda el que baja de la B → las zonas quedan **siempre 7 y 7**.
- **Calendario (data-liga.js):** en `2026c` el fixture se arma **solo contra la propia zona** (7 clubes → **12 fechas** ida y vuelta); se filtran los byes (zona impar) y `part.jornada` queda acotado a la zona (la simulación del resto de la fecha también es zonal). Rótulo "Segunda División · Zona Norte/Sur".
- **Tabla/posición (motor.js `tablaOrdenada`/`posicionEnTabla`, ui.js):** todo se calcula **dentro de la zona** del jugador (7 clubes). El panel muestra "Tabla de posiciones · Zona X" y explica la liguilla.
- **Campeón (finDeTemporada):** en Segunda el 1º es **campeón de su zona** → el título dice "Campeón Zona Norte/Sur (Segunda División)", no "campeón nacional".
- **Ascenso (procesarAscensoDescenso):** el cupo de subida a la B lo define una **liguilla** entre los campeones de Norte y Sur (`_ascensoSegunda`, hoy por fuerza + azar). Balanceado con el que baja de la B → Segunda sigue 14.
- **Tests:** +8 checks (calendario zonal 12 fechas + misma zona; temporada completa de Segunda con byes y cierre; ascenso por liguilla con `Math.random` fijado; zonas 7/7 tras el recambio). Suite **36/36** (estable ×3).
- **REGLAS.md** actualizado (Segunda: implementado). **util.js**: VERSION 7.64 → **7.65**.
**Probado:** node --check + suite 36/36 verde ×3 + captura headless (Zona Sur: 7 clubes, F1–F12 contra la zona, Copa Chile intercalada).

## 7.66 · Liguilla de ascenso JUGABLE + barra móvil más limpia
- **Liguilla jugable (motor.js + ui.js):** si el jugador sale **campeón de su zona** en Segunda, el ascenso ya **no se resuelve solo**: `procesarAscensoDescenso` lo **difiere** (`E.liguillaPend`, devuelve `tipo:"liguilla"`) y el cierre de temporada ofrece **"🏆 Jugar la liguilla de ascenso"**. El jugador elige **postura** (aguantar / equilibrado / ir al frente), se simula el cruce **ida y vuelta** (`simularLiguilla`, con la fuerza real del once + azar + penales si hay empate) y `liguillaResolverAscenso(gano)` aplica el recambio con la B (el que baja hereda la zona → **7 y 7**), cambia `eraBase` y da el título si sube. El B‑relegado (independiente) se calcula igual arriba. Si el jugador **no** es finalista, la liguilla se resuelve sola (como antes).
- **Móvil más limpio:** en juego la barra de tareas ya no arrastra los botones **👤 cuenta** ni **⚙️ ajustes** (`movil.css`: se ocultan con `con-dock`) → los 3 datos vitales respiran. La **cuenta** ahora vive también en el panel **"Más"** (`abrirMasMovil`), así sigue al alcance sin la barra.
- **Tests:** +7 checks (liguilla pendiente/diferida; gana → sube con zonas 7/7 y Segunda 14; pierde → sube el rival y el jugador se queda). Suite **43/43**.
- **util.js**: VERSION 7.65 → **7.66**.
**Probado:** node --check + suite 43/43 verde + captura headless del flujo completo (temporada simulada → balance → liguilla → postura → global 4‑1 → ascenso a Primera B).

## 7.67 · Testeo hasta el final + ligas empaquetadas (una llamada)
Dos herramientas para probar el juego a fondo y para crecer:
- **Simular varias temporadas (ui.js `simularTemporadas`):** en Avance rápido hay dos botones nuevos — **"⏭️⏭️ Simular 5 temporadas"** y **"🏁 Simular hasta el final (máx 40)"**. Corre temporadas enteras seguidas: juega lo que queda, **cierra la temporada** sola (ascensos/descensos), **juega la liguilla** si el jugador la clasifica (postura equilibrada) y, si te **echan**, toma un **club de rescate** para seguir. Deja `cronica`/`historialAnual`/`titulos` llenos "como si hubieras jugado" — el resultado lo decide el juego, no un truco. Se frena y avisa si hay crisis/sucesión que pida mano.
- **`registrarLiga(cfg)` (nuevo `js/liga-registrar.js`):** agregar una liga deja de ser copiar 5 bloques a mano. Definís el **array de clubes** y una línea: `registrarLiga({eraKey, clubs, baseEra, nombre})`. El helper deriva `CLUB_INFO/IND_BASE/CAJA_BASE/ESTATUTO/PODER` de la **fuerza** de cada club (y respeta overrides `ind/caja/estatuto/poder/esc/dt/desc`). Cargado en `index.html` tras `data-segunda2026.js`. **REGLAS.md** documenta el recipe (ejemplo Argentina).
- **Tests:** +7 (registrarLiga cablea 2 clubes de una, IND deriva de fuerza; simular 3 temporadas avanza el año y llena el historial sin romper). Suite **53/53**.
- **util.js**: VERSION 7.66 → **7.67**.
**Probado:** node --check + suite 53/53 verde.

## 7.68 · Menú de inicio nuevo (filtros + buscador + animaciones) y Modo rendimiento
- **Picker de clubes (ui.js `pickerClubes` + css/inicio.css):** la pared de botones por división se reemplazó por un selector con **filtros** (Todos / Primera / Primera B / Segunda / Clásicos '91), **buscador** por club o ciudad, contador ("46 clubes") y **cards con animación de entrada** (stagger por índice), brillo al pasar el mouse y escudo que hace zoom. Una lista unificada y deduplicada de todas las divisiones. Arregla el desorden y el scroll eterno del inicio.
- **Layout lateral:** el contenido sólo se corre a la derecha **con partida activa** (`body.con-juego`); en el inicio/ajustes ya no queda el hueco del lateral.
- **Modo rendimiento (config, "que corra en cualquier cosa"):** clase `body.perf` que apaga burbujas, desenfoques (`backdrop-filter`) y animaciones pesadas. Conmutable en **Ajustes** ("✨ Full efectos / ⚡ Modo liviano", pref `futbolini3_perf`) y **se autoenciende** en equipos flacos (`hardwareConcurrency<=4` o `deviceMemory<=4`).
- **css/inicio.css** cargado tras lateral.css. Respeta `prefers-reduced-motion`. En celular: buscador a lo ancho y tabs con scroll horizontal.
- **Tests:** +3 (el picker lista 46 clubes, 5 filtros, buscador). Suite **56/56**. Capturas headless: inicio completo (46) y filtro Segunda (14).
- **util.js**: VERSION 7.67 → **7.68**.
**Probado:** node --check + suite 56/56 verde + capturas (inicio nuevo, filtro Segunda funcionando).

## 7.69 · Sistema de idioma/registro: Neutro · Chilensis · Português
- **`js/idiomas.js` (nuevo):** `IDIOMA` + `T(clave, neutro)` con **fallback a neutro** (lo que no esté traducido nunca queda en blanco → se puede traducir de a poco sin romper). Packs `FRASES.neutro/cl/pt`. Cargado temprano (tras `util.js`) para que `T()` esté en todo el juego.
- **Chilensis de verdad** (sin voseo argentino): -ai/-ís, "po", "cachái", "pa'". Ej.: *"No manejái un equipo, po. Manejái una institución."* Es un **arranque respetuoso** para que el usuario lo pula con su voz; el pack pt es semilla (usuario/Grok afinan).
- **Selector en Ajustes** (🌎 Neutro / 🇨🇱 Chilensis / 🇧🇷 Português), pref `futbolini3_idioma`, aplicado al boot. La pantalla de **inicio** ya pasa por `T()` (headline, bajada, "Elegí tu club", buscador, filtros, panel de duelo) como demo coherente; el resto se convierte incremental.
- **Tests:** +6 (T existe, neutro base, chilensis cambia, default fallback, pt traduce, clave sólo-neutro cae a neutro desde pt). Suite **62/62**.
- **util.js**: VERSION 7.68 → **7.69**.
**Probado:** node --check + suite 62/62 verde + captura del inicio en Chilensis.

## 7.70 · Chilensis en cancha: el gol erupciona + el directorio picado
Con los ejemplos del usuario, el chilensis se mete donde se siente:
- **Gol (idiomas.js `TUITS_IDIOMA.cl` + data-voz.js):** en modo Chilensis, un gol dispara tuits crudos de hincha (*"GOOOOL CONCHETUMARE, TE AMO {GOLEADOR}, HAZME UN HIJO!!"* y variantes). `tuitDeCtx` suma el pool del idioma activo al pool base; un gol común ahora devuelve ctx `gol_propio` (antes `null`) para que el hincha grite. **Neutro/pt quedan limpios** (sin garabatos): el pool crudo vive solo en `cl`.
- **Directorio (carrera.js `evaluarMandato`):** si quedás corto en modo Chilensis, el veredicto es *"NECESITAMOS MEJORES RESULTADOS CTM, SI NO, TE VAI CAGANDO."* (y variantes por nivel). En neutro sigue el texto formal.
- **Tests:** +2 (neutro no fuerza tuit en gol común; chilensis sí erupciona). Suite **64/64**.
- **util.js**: VERSION 7.69 → **7.70**.
**Probado:** node --check + suite 64/64 verde.

## 7.71 · Copa Chile con TODO el detalle en el calendario (+ bug del torneo)
- **Bug arreglado (partido.js/motor.js/ui.js):** al ganar la **Copa Chile** el juego decía "Copa Libertadores" / "Campeón de América" (hardcodeado). Ahora `resolverCopa` usa `part.torneo` real y guarda **`E.flags.copaCampeonTorneo`**; el **título**, el **balance de fin de temporada** y el **historial** nombran la copa correcta (Chile / Libertadores / Sudamericana). `nuevoAnio` limpia los flags de copa del año anterior.
- **Panel de Copas en el calendario (ui.js `panelCopas`):** nuevo panel que muestra el recorrido **ronda por ronda** de cada torneo del año: rival (con escudo), fecha, **sede**, resultado, **global de la llave**, y estado (✓ avanza / ✗ eliminado / 🏆 título). Banner **"🏆 ¡CAMPEÓN!"** cuando corresponde y un resumen ("Recorrido: N jugados · G-E-P · goles X:Y · Campeón/eliminado/en carrera"). Los partidos con goleadores abren la repetición.
- **GROK_SUPERPROMPT.md (nuevo):** super prompt para Grok — caza de bugs de datos (ids/estadios/fuerzas/zonas/históricos), datos nuevos (históricos, planteles 2026, liga Argentina vía `registrarLiga`) y pool 2026 del Plop! en batch (neutro + chilensis).
- **util.js**: VERSION 7.70 → **7.71**.
**Probado:** node --check + suite 64/64 verde + capturas headless (Copa Chile en curso y CAMPEÓN, con rondas/sedes/global).

## 7.72 · Simulación más realista: fuerza + forma + localía (goles Poisson)
- **partido.js `simularResto`:** los otros partidos de la fecha ya no eran casi puro azar (media redondeada). Ahora:
  - **`_formaClub(id)`** deriva la forma de la tabla (puntos/partido), dampeada al inicio → un equipo en racha rinde más y uno en mala baja (rango ≈ ±7).
  - **`_golesSimulados(a,b)`** traduce fuerza + forma + **localía moderada** a la media de goles de cada lado y muestrea **Poisson** (`_poissonGoles`), que da la varianza natural del fútbol: el favorito rinde, pero igual hay sorpresas.
  - Calibrado (medido, 6000 sims): parejos **49% L / 26% E / 26% V** (antes casi coin-flip), brecha 10 → ~69% local, brecha 20 → ~85%. La tabla del año ahora **refleja calidad y forma**, no monedas al aire.
- Helpers reutilizables y testeables (los usa el simulador de temporadas y podrá usarlos la liguilla).
- **Tests:** +4 (la forma pesa; el fuerte gana de local y de visita; marcadores en rango). Suite **68/68** (estable ×3).
- **util.js**: VERSION 7.71 → **7.72**.
**Probado:** node --check + suite 68/68 verde ×3 + medición de tasas L/E/V.

## 7.73 · Bug: tokens crudos en decisiones ({CRACK}, {IDOLO}…)
- **ui.js (`abrirDecision`):** la **descripción de cada opción** (`o.d`) y el **texto del desenlace** (`r.txt`) se mostraban **sin resolver los tokens** → aparecía literal "El {CRACK} es la ficha." o el token pelado. Ahora ambos pasan por `resolverTokens(...)`, igual que el título y el cuerpo. `{CRACK}`, `{IDOLO}`, `{JOVEN}`, etc. se reemplazan por el jugador real del plantel.
- Nota: el "**Arturo Vidal**" del médico NO era un hardcodeo: `{IDOLO}` se resuelve al ídolo real de tu club (en Colo-Colo, Vidal). Estaba bien; lo que fallaba era el `{CRACK}` sin sustituir en las opciones.
- **Tests:** +3 (resolverTokens no deja tokens; una decisión con token en la opción se renderiza sin `{...}` crudos). Suite **71/71**.
- **util.js**: VERSION 7.72 → **7.73**.
**Probado:** node --check + suite 71/71 verde.

## 7.74 · Amistosos jugables (pretemporada / poner a punto la forma)
Claude en GitHub (`ba1fa7ff`). Se conserva entero en 7.76:

- **partido.js `terminarPartido`:** rama `tipo:"amistoso"` — **no toca la tabla, ni la copa, ni el resto de la fecha, ni gasta la semana** (`E.idx` intacto). Rueda minutos, sube la **forma** del once y deja **taquilla** si eres local. Devuelve `{amistoso:true, esLiga:false}`.
- **ui.js:** `modalAmistoso()` + `jugarAmistoso(rivalId)`. Panel **"🤝 Amistosos"** en el Calendario.
- **ui-partido.js:** previa "🤝 Amistoso"; cierre **"Volver al club"** sin avanzar la semana.
- **GROK_PROMPTS.md:** batería de 12 prompts (se deja como está en GitHub).
- **Tests:** +4. Suite **75/75** en ese commit.
- **util.js**: VERSION 7.73 → **7.74**.
**Probado:** node --check + suite 75/75 verde (commit GitHub).

## 7.74b · Pulido: país, decisiones club-correctas, metas, institución, mercado
Pedido del autor: decisiones distintas por club (sin Monumental en Segunda), atiende que te diga **qué hacer**, escritorio más Vista, metas de verdad, chilensis + prompt a Grok, ayudante que ayude, noticias de diario, poder/grupos/estatutos/barra entendibles, institución con barras, calendario del **país entero** (aunque no lo juegues) con la misma física.

- **`js/data-formato2026.js` por fin se carga** (después de historico): Copa de la Liga, Supercopa, Segunda zonal, cascada CONMEBOL. Sin esto el overlay de formato 2026 nunca corría.
- **`js/mundo.js` (nuevo):** el país se simula cada fecha (Poisson + forma + localía, igual que 7.72). Tablas de Primera / B / 2ª Norte / 2ª Sur, grupos de Copa Chile y Copa de la Liga, chilenos en CONMEBOL. En Calendario hay pestañas. Si estás en Segunda y un grande gana arriba, lo ves.
- **`js/pulido.js` + `css/pulido.css`:** capa última. Decisiones filtradas por club/era/tag (tope 3 bolsa/semana, rotación). Metas de Segunda = liguilla de zona, no Libertadores ni “14° de 16”. Cada meta trae **Cómo**. Atiende explica el paso concreto (finanzas → vender prescindible, etc.). Ayudante responde Libertadores/zona/poder/barra/mercado según la división. Jugadas de poder con requisito de grupo, una por año, 4 nuevas. Estatutos de comunicación y edad del plantel. Más pactos de barra e interacciones. Mercado marca los huecos del plantel. Ajustes: animaciones on/off.
- **Bug Monumental:** `b_cantera_cancha` ya no dice “No es el Monumental”. El filtro `textoAjenoClub74` bloquea Monumental/Macul/Santa Laura/etc. si no es ese club. `clubLookup` también busca Segunda.
- **`GROK_SUPERPROMPT.md`:** se borró el prompt usado (caza de ids / liga Argentina / 200 tuits). Quedó **uno de lenguaje** que copia la voz del autor (directo, “po”, “brigido”, “no sé cuántas veces te he pedido”).
- **`idiomas.js`:** más claves de escritorio/atiende/poder/mercado en neutro y chilensis (sin voseo argentino en neutro).
- **Tests:** +23 (formato cargado, Copa de la Liga en Primera, Segunda sin Copa Chile, mundo con tablas del país, metas sin Libertadores, cantera sin Monumental, ayudante, estatutos extra). Suite **94/94**.
- **util.js:** VERSION 7.73 → **7.74**.
**Probado:** node --check + suite **94/94** verde (liguilla jugable de Segunda se mantiene; Primera baja 2).

## 7.75 · Tablas de todo el país, ayudante menos tutorial, superprompt A+B+C
Pedido: el calendario tiene que mostrar **la tabla de todas las cosas**; el ayudante no sea tan obvio; recuperar el GROK_SUPERPROMPT de caza de ids / liga Argentina / 200 tuits y mejorarlo.

- **Calendario:** pestaña default `Tablas` con las 4 ligas (Primera, B, 2ª Norte, 2ª Sur) a tabla completa + 8 grupos de Copa Chile + 4 de Copa de la Liga + chilenos en CONMEBOL. Se pone arriba, justo después de tus fechas. Se saca la "Tabla de posiciones" suelta (era duplicado). Misma física 7.72.
- **Ayudante:** chips naturales (`¿El domingo?`, `¿Vendemos a alguien?`, `¿Hablo con el capitán?`). Nada de `¿Hay Libertadores?` en Segunda. Entiende esas preguntas. El cerebro de Segunda dice tu puesto en la zona, no un tutorial de calendario.
- **`GROK_SUPERPROMPT.md`:** volvieron TAREA A (caza de ids + Monumental ajeno, Copa Chile en Segunda, metas Libertadores en B-C), B (Argentina + HISTORIA Segunda), C (200 tuits Plop). Se suma D (lenguaje, más corto). Claude también le pide los huecos.
- **Tests:** +12. Suite **106/106**.
- **util.js:** VERSION 7.74 → **7.75**.
**Probado:** node --check + suite **106/106** verde (HTTP Playwright).

## 7.76 · Grok: caza + Argentina + historia Segunda + tuits + voz
Claude promptó el GROK_SUPERPROMPT. Se hornea, no se deja en un .md:

- **TAREA A:** `ChatDeTrabajIA.md`. IDs Argentina no chocan. Monumental de decisiones es de CC. `COB` 1991/2026 documentado. Planteles de Segunda: no se inventan. Bombonera ya no se filtra si el club es Boca.
- **TAREA B:** `js/data-argentina2026.js` — 30 clubes reales de la Liga Profesional 2026 (`registrarLiga`, era `arg2026`). Filtro **Argentina** en el picker. Una rueda de 29 fechas, 3 pts. Formato real (zonas 15, promedio, Apertura/Clausura) queda en `REGLAS.md` y en el campo `z`. **HISTORIA_LINEA** de los 14 de Segunda (hechos públicos; Osorno 1991 está en la tabla real; Morning 2025 bajó con TAS). Calendario de Boca muestra la tabla de los 30, no Copa Chile.
- **TAREA B bis:** DTs 2026 de Segunda documentados (Paredes, Viale, Ramos…). Estadios/aforos cruzados (City = Lo Barnechea, Ovalle = Diaguita, Osorno 12.000).
- **TAREA C:** `js/data-tuits-76.js` — 200+ tuits (crisis, fichaje, mercado, Segunda, VAR, conferencia, lodazal, deuda, cantera…). Se suman al pool Plop. Sin voseo argentino.
- **TAREA D:** `js/data-voz-76.js` — 80+ frases (neutro/cl) y noticias de escritorio.
- **Tests:** + Argentina tabla, DTs Segunda, pool 200/80.
- **util.js:** VERSION 7.75 → **7.76**.
- **Merge 7.74 GitHub:** se conserva el 7.74 de Claude (`ba1fa7ff`, amistosos jugables: `jugarAmistoso` / `modalAmistoso` / `terminarPartido` no gasta fecha ni toca tabla). GROK_PROMPTS.md no se toca.
**Probado:** node --check + suite HTTP Playwright **129/129**.



## 7.77 · Más pateos (partidos más entretenidos) + pack de prompts de épocas
- **partido.js `tickPartido`:** más acción sin inflar el marcador — nuevos eventos **atajada/remate al arco** (tuyo salvado por el arquero rival, y del rival salvado por tu arquero) y más **ocasiones** (chance 0.14→0.20, relato 0.18→0.20). Medido: ~3.5 remates/atajadas y ~4.3 ocasiones por partido, goles promedio **2.85** (realista, no cambió). `actualizarStats` suma el caso "atajada" a los remates.
- **data-decisiones-plus.js:** `b_cantera_cancha` decía "No es el Monumental" (estadio de CC) para cualquier club → genérico "No es un estadio de lujo" (deja verde el check de Grok "cantera de Segunda no nombra el Monumental").
- **GROK_EPOCAS.md (nuevo):** pack maestro de prompts para Grok — menú de inicio con todos los equipos, **Liga Argentina con lógica AFA (no ANFP)**, modo 1991 mejorado + línea de tiempo de cambios de formato, **modo histórico 2006**, **modo histórico 1925** (acotado, qué secciones ocultar), estadios/aforos verificados, **fotos con protocolo seguro** (no bajar cualquier cosa; entregar fuentes libres para bajar a mano), y cariño al calendario. Con el roadmap 8.0/9.0/10.0 y convenciones de orden (una época/liga = un archivo).
- **Tests:** +3 (goles en rango sano, hay remates/atajadas, hartas ocasiones). Suite **136/136**.
- **util.js:** VERSION 7.76 → **7.77**.
**Probado:** node --check + suite 136/136 verde ×2.

## 7.77-tools · Descarga automática de fotos (sin bajar estupideces)
- **scripts/fotos_bajar.py:** lee un manifiesto `FOTOS.json` (`{id,tipo,url,autor,lic}`), baja TODAS las fotos de una, y **valida** cada una por bytes de imagen (rechaza HTML/errores/archivos <12 KB) → nunca sube basura. Guarda en `img/estadios|clubes|periodistas/<ID>.<ext>` e imprime las líneas listas para `data-estadios.js`. Honra un CA de proxy si existe (en la compu del usuario usa los CA normales).
- **scripts/fotos_contacto.py:** arma `img/_contacto.html`, una hoja de contacto con TODAS las fotos para revisarlas de un vistazo y borrar las 2-3 malas (solo esas se re-buscan). Cero "foto por foto durante años".
- **FOTOS.example.json** + **GROK_EPOCAS.md (Prompt G reescrito):** Grok entrega el manifiesto con **enlaces DIRECTOS verificados** (no búsquedas de Google, que no se automatizan bien y traen basura). Probado end-to-end: baja un JPEG real, valida, guarda; rechaza HTML.

## 7.77-tools2 · Fotos: rechazo de links de búsqueda/página (anti-basura)
- **scripts/fotos_bajar.py** `url_valida()`: rechaza URLs que NO son el archivo directo — búsquedas de Google/Bing, páginas de Commons (`/wiki/File:`), categorías, thumbnails de buscador, y links sin extensión de imagen. Ese era el bug: se bajaba un resultado de búsqueda ("estadio") en vez del archivo → foto equivocada. Ahora solo pasa `…/archivo.jpg|png|webp` real.
- Sidecar `img/_fotos_meta.json` (id→nombre): **scripts/fotos_contacto.py** muestra el **nombre declarado** debajo de cada foto en la hoja de contacto → un estadio equivocado salta al ojo. Soporte `"sin_foto":true` (usa escudo emoji).
- GROK_EPOCAS.md (Prompt G) con la regla exacta del link directo. Probado: página/búsqueda/sin-extensión rechazadas; archivo directo baja OK.

## 7.78 · Federación por país (AFA ≠ ANFP) — sin romper el contenido chileno
- **js/federacion.js (nuevo):** `FEDERACIONES` (Chile→ANFP, Argentina→AFA, extensible) + `paisDeEra(base)` (lee `ERA[base].pais` si el data file lo declara; si no, heurística "arg…"→argentina; default Chile) + `federacionActual/fedSigla/fedNombre/fedAscenso/fedCopa`.
- **localizarFed(txt):** en Chile devuelve el texto **igual** (cero riesgo). Fuera de Chile cambia `ANFP→AFA`, `Copa Chile→Copa Argentina`, `Primera B→Primera Nacional`. Se **envuelve `resolverTokens`** (patrón de `pulido.js`) → todo el texto de decisiones/eventos queda localizado **sin editar cada string** (ni tocar los data files de Grok). Cargado último en `index.html`.
- Así la Liga Argentina (`arg2026`, de Grok) deja de hablar de la ANFP. Para sumar otro país: una entrada en `FEDERACIONES`.
- **Tests:** +6 (Chile ANFP y sin cambios; arg2026→AFA; localiza ANFP→AFA y Copa Chile→Copa Argentina; resolverTokens localiza en Argentina; de vuelta en Chile intacto). Suite **142/142**.
- **util.js:** VERSION 7.77 → **7.78**.
**Probado:** node --check + suite 142/142 verde.

## 7.79 · Animación de GOL en vivo (bakán)
- **css/gol.css (nuevo) + ui-partido.js:** cuando cae un gol, **explota la pantalla** — overlay a pantalla completa con "⚽ ¡GOOOL!", el **nombre del goleador**, el marcador, **confeti** y el marcador que **late**. Verde para el tuyo, rojo para el del rival.
- **Detección robusta:** `celebrarGolSiCorresponde` compara el marcador entre renders → atrapa **todo** gol (jugada, penal, tiro libre), una sola vez por gol. El overlay se va solo (~1.75s).
- **Respeta el modo liviano** (`body.perf`: sin confeti, corta) y `prefers-reduced-motion` (sobrio). No corre en modo simular. Verificado con dump de geometría (overlay 990×633, z-index 220, texto "⚽ ¡GOOOL!") + captura.
- **util.js:** VERSION 7.78 → **7.79**.
**Probado:** node --check + suite 142/142 verde (UI, no toca la simulación).

## 7.80 · Celular más cómodo: botones del partido no se cortan
- **css/movil.css:** en el partido en vivo, la fila de controles (`⏸ Pausa` + `⏩ Al resultado`) se **cortaba en la derecha** en teléfonos angostos (grid `1fr 1.15fr` con min de contenido). Ahora `minmax(0,1fr)` (columnas que encogen) + `min-width:0` + `text-overflow:ellipsis` de seguridad → los dos botones **entran siempre**, sin scroll horizontal.
- **Auditoría móvil (390px):** verificado `scrollWidth===clientWidth` (cero overflow horizontal) en Escritorio/Plantel/Calendario/Finanzas/Mercado/Institución/Redes/Carrera/Ajustes, en los **modales** (decisión, avance rápido, amistoso, cuenta, "Más"), y en la **animación de gol** (confeti contenido con `overflow:hidden`).
- **util.js:** VERSION 7.79 → **7.80**.
**Probado:** node --check + suite 142/142 verde + auditorías de overflow a 390px.

## 7.81 · GROK_EPOCAS horneado (A–H) + merge con 7.80 de Claude
Claude avanzó 7.78–7.80 (federación por país, gol en vivo, celular). El 7.78 de Grok (GROK_EPOCAS) se suma **encima**, sin pisar gol.css / ui-partido / movil / federacion.js.

- **A · menú épico:** `js/data-clubes-meta.js` — `esc`, `ciudad`, `colores`, `fund` de Primera / B / Segunda **completa** (14/14). El picker pinta una franja del color del club. Santiago City: negro/rosa documentados; año omitido (fuentes 2020 vs 2022).
- **B · AFA:** `FEDERACION_ARG` + `ERA.arg2026.pais="argentina"` para el `federacion.js` de Claude. Planteles River/Boca/Racing/Independiente: **no se inventan** (cantera).
- **C · 1991:** `js/data-1991-plus.js` — `FORMAT_CHILE_LINEA` 1991→2008 + reseña Libertadores 91.
- **D · 2006:** `js/data-2006.js` — 19 clubes (Concepción suspendido), 18 fechas, plantel Borghi/Suazo/Mati/Valdivia.
- **E · 1925:** `js/data-1925.js` — Liga Metropolitana amateur, 12 clubes, Arellano. Oculta redes y mercado. `ERA[1925].pais="metropolitana"` → LMD en `federacion.js`.
- **F · estadios:** Monumental 43667, Nacional 46190, Sausalito 21754.
- **G · fotos:** `FOTOS.json` con enlaces directos Commons. `sin_foto` si no hay archivo verificado.
- **H · calendario:** titular de jornada + racha + historial vs rival + clima/clásico (`js/data-epocas-78.js`).
- Se conservan el gol en vivo (7.79) y el arreglo móvil de los botones del partido (7.80).
- **Tests:** + épocas 1925/2006/meta. **util.js:** 7.80 → **7.81**.
**Probado:** node --check + suite HTTP.

## 7.82 · Inmersión de época en los modos históricos (1925 / 2006)
- **js/epoca-intro.js (nuevo):** panel arriba del Escritorio, **solo en modos históricos**, que cuenta en qué época estás con hechos **reales verificados** de Grok. En **1925** (nacimiento de Colo-Colo): fundación (19 abr 1925, El Llano), escisión de Magallanes y "Ancha es la puerta", el nombre (cacique mapuche), la camiseta, el lema, la conducción (Parodi / David Arellano), el debut 6-0 al English y el formato (11 fechas, 2 pts). En **2006**: Apertura/Clausura de Borghi, goleadores (Suazo 19), descenso. En 2026/1991 **no aparece** (cero cambio).
- Aislado: envuelve `vistaEscritorio` (patrón de `data-epocas-78.js`), no toca nada existente. Cargado tras `ui.js`.
- Complementa lo de Grok (7.81): en 1925 ya se **ocultan Redes y Mercado** (verificado) y el calendario es la Liga Metropolitana. Smoke test: 1925 (12 clubes/11 fechas) y 2006 (19/18) arrancan y juegan sin crash.
- **Tests:** +4 (1925 muestra panel con la fundación real; 2006 muestra panel; 2026 no). Suite **179/179**.
- **util.js:** VERSION 7.81 → **7.82**.
**Probado:** node --check + suite 179/179 verde + captura del Escritorio 1925.

## 7.83 · GROK_SUPERPROMPT huecos (caza + formato + DTs + fotos)
Claude sigue en otras cosas (epoca-intro / gol / móvil / federación). El SUPERPROMPT
de GitHub no cambió de bytes; los huecos que quedaban de A/B y GROK_TAREAS 2/3 sí.

- **`js/data-superprompt-83.js` (nuevo):** `FORMAT_SEGUNDA_2026` (3+3+4°s → liguillas de 7),
  `FORMAT_SUPERCOPA_2026` (Final Four, Coquimbo campeón 8-7p), `FORMAT_COPA_LIGA_2026`
  (confirma que **sí existe**, grupos iguales a `COPA_LIGA_GRUPOS_2026`), DTs de Primera
  vigentes, caza de HISTORIA_LINEA.
- **Caza:** CC 1925 ya no dice «fusión de clubes escolares» (El Llano / Magallanes /
  Arellano). Monumental 1975+1989, no 1973. San Carlos 1988, no 1997. «Atendé» → «Atiende».
- **DTs 2026** que eran «el cuerpo técnico»: Ortiz (CC), Farré (PAL), Graff (AUD),
  Muñoz (UDC). IIFE + fuente en `motor.js` / `data-clubes2026.js`.
- **`img/FOTOS.txt`:** URLs Commons directas (de `FOTOS.json`) en CC, UCH, EVE, UES,
  OHI, COQ, HUA, COB, NUB, BOC, RIV. El resto sigue PEGA_LINK. No se inventan fotos.
- **`REGLAS.md`:** Segunda 3+3+4°s, Copa de la Liga 2026 (1ª edición), Supercopa Final Four.
- **No se inventan** planteles de Segunda ni de Argentina.
- **Tests:** T13. **util.js:** 7.82 → **7.83**.
**Probado:** node --check + suite HTTP **202/202**.

## 7.84 · GROK_SUPERPROMPT TAREA E horneada (barrido pre-8.0)

Claude escribió la TAREA E en `GROK_SUPERPROMPT.md`. Se hornea, no se deja de prompt.

- **E-2 clásicos variados:** `RIVALIDADES_TAREA_E` — Porteño (SW–EVE), Norte (CBL–ANT), Iquique–San Marcos, Magallanes–Morning, Rangers–Curicó, colonias (UES–PAL/AUD), minero (CBL–COB), Superclásico (BOC–RIV), Avellaneda (RAC–IND), Rosario, La Plata, Córdoba. **No todos vs Colo-Colo.**
- **E-13 / E-11 oro:** épocas que faltaban, hito **real**, plantel = cantera (no se inventan nombres). Everton 2008, Audax 2007, Morning 1942, Lota 1969, Velásquez 2017, City 2024, Colina 2025, River 2018, Boca 2007, Racing 1967, Independiente 1984, etc. Colo-Colo 1991 ya sale en **oro** (`gloria:true` en el picker).
- **E-9 historia:** `HISTORIA_LINEA` de los 30 argentinos + Segunda que estaba solo en «Hoy» (Ovalle 1942, Concón 1914, Velásquez 1908, Rengo 1984, Colina 2014…).
- **E-1 situación:** `SITUACION_CLUB` en el Escritorio 2026 (qué estás haciendo con ese club). En 1925/2006 no pisa el intro de época.
- **E-7 formatos:** línea 2009→2026 (18 clubes, transición 2013, anual 2018, COVID 2020, Liga 2023/2026).
- **E-3 caja Segunda:** tope para que no parezcan un grande. Aproximado.
- **E-8:** Osorno 12.000→11.000 (Rubén Marcos Peralta).
- **E-12:** 1925 sigue sin redes/mercado; se marcan bolsa/casino y `var:false`.
- **E-4 planteles 2026 Segunda/Argentina:** **no se inventan.**
- **Tests:** T14. **util.js:** 7.83 → **7.84**.
**Probado:** node --check + suite HTTP.

## 7.85 · TAREA E llena + merge con 7.84 de Claude (cancha pixel)

Claude ocupó **7.84** en GitHub (cancha: estela, red que vibra, arquero). El barrido TAREA E local que era 7.84 pasa a **7.85**, sin pisar `cancha.js`.

- Se conserva **cancha pixel v2** y el **T13b** del selector de época (7.83b): ninguna gloria cae en «Club sin datos».
- **TAREA E llena:** `SITUACION_CLUB` de todos los clubes jugables (Primera, B, Segunda, 30 AFA). Épocas doradas argentinas que faltaban (Defensa 2020, Argentinos 1985, Lanús 2013, Newell's 1974, Central 1987, Huracán 1973, Banfield 2009, Belgrano 2022, etc.). Plantel = cantera.
- **7.83 Grok** que no había llegado a GitHub: `data-superprompt-83.js` (DTs, formatos, caza 1925/Monumental/San Carlos, Atiende).
- **FOTOS.txt:** SCR/SCI/RSJ/BSA/CNA = `SIN_FOTO`. No se inventan URLs.
- **No se inventan** planteles de Segunda ni de Argentina.
- **Tests:** T13 Grok + T13b Claude + T14. **util.js:** 7.84 → **7.85**.
**Probado:** node --check + suite HTTP.

## 7.86 · Cableado de SITUACION_CLUB a la UI (Claude, 12 sep)

Grok horneó `SITUACION_CLUB` (76 clubes: el "por qué juego a esto" de TAREA E-1) pero **ningún código la leía**. Claude la conectó:
1. **Escritorio (`vistaEscritorio`):** tarjeta **"El club hoy" 🎯** arriba de la columna derecha.
2. **Briefing (`elegirEpoca`):** línea **"La situación:"** bajo los indicadores.
Ambos con `typeof SITUACION_CLUB==="object"`. Suite 234/234 en GitHub (154e38d). Se mergea acá para no perderlo al subir 7.86-datos → 7.95.

## 7.86 · TAREA E no estaba llena (economía AFA + estadios + oro)

Auditoría en vivo de los 76 clubes. Huecos reales, no el markdown:

- **E-3:** River/Boca tenían `plata:224` (fórmula de `registrarLiga`). Ahora caja de grande (River 1800/900, escala por club). Aproximado.
- **E-8:** `ESTADIOS_DATA` solo cubría Primera. B / Segunda / Argentina se rellenan con nombre+aforo del array de liga (sectores genéricos, `aproximado:true`).
- **E-2:** clásico penquista DCO–Vial, O'Higgins–Rangers, Ñublense–Temuco, mendocino Gimnasia–Rivadavia, Argentinos–Platense.
- **E-13:** 9 argentinos sin oro (Tigre 2019 Superliga, Platense 2021, Barracas 2022, etc.).
- **E-7:** al pasar de año se aplican los **pts** de `FORMAT_CHILE_LINEA`. El n de clubes no se toca.
- **E-12:** trivia 1925 sin VAR / cinco cambios.
- **Sigue sin inventarse:** planteles Segunda y Argentina.
- **Tests:** T15. **util.js:** 7.85 → **7.86**.
**Probado:** node --check + suite HTTP.

## 7.87 · huecos TAREA E con datos (planteles, sponsors, zonas AFA)

Búsqueda Wikipedia / AFA / ANFP, sep 2026. Nombres reales; stats estimadas.

- **Planteles:** River 2026 (Driussi, Almada, Otamendi, Ponzio interino), Boca 2026 (Paredes, Merentiel, Arruabarrena), Santiago Morning 2026 (Manríquez, Muñoz, Bolado). Goleadores de Segunda documentados (Quiñones/Trasandino, etc.). El resto de Segunda y AFA: cantera.
- **Sponsors Segunda:** Wikipedia (Flesan, Los Pelambres, Miami Outlet…).
- **Aforos AFA:** página 2026 (Monumental 85.018, Laza 8.000, etc.).
- **Zonas AFA 2026:** A/B de 15 + interzonales reales (Superclásico, Avellaneda…). El motor sigue en 29 fechas: dato listo para Claude.
- **Copa Chile octavos:** 8 llaves ANFP 3 sep (Audax–Colo-Colo, etc.). Grupos A–H ya coincidían.
- **Arcos AFA:** River, Boca, Gimnasia Mza, Estudiantes RC, Riestra. Hechos 2026.
- **Tests:** T16. **util.js:** 7.86 → **7.87**.
**Probado:** node --check + suite HTTP.

## 7.88 · más planteles 2026 (Wikipedia verificada)

River 2026 contrastado con el anexo (27 ago): Driussi/Almada/Otamendi OK; Armani y Freitas **no** están (salidas reales). Boca y Morning siguen.

Nuevos planteles completos (nombres Wiki; stats estimadas):
- Osorno (Bielkiewicz capitán) · Lota (Povea) · Trasandino (Quiñones + Cabello) · Colchagua
- Racing (Cambeses, Zaracho, Rojo) act. 3 sep · Independiente (Rey, Montiel) 11 sep
- Vélez (Lanzini, Barros Schelotto) 4 ago · San Lorenzo (Cerutti, Insúa) 26 ago

- **Tests:** T17. **util.js:** 7.87 → **7.88**.
**Probado:** node --check + suite HTTP.

## 7.89 · Segunda 2026 completa + 4 AFA

Planteles Wikipedia (nombres reales, stats estimadas):
- Segunda que faltaba: Colina, Ovalle, Concón, Brujas, San Joaquín, Santiago City, Linares, Rengo, Gral. Velásquez.
- AFA: Estudiantes (Carrillo, Muslera), Rosario Central (Di María, Pizarro), Newell's (Arias, Kudelka), Huracán (Galíndez, Gil).

DTs plantilla Wiki. Titulares 87 ya no rompen el test de jornada.

- **Tests:** T18. **util.js:** 7.88 → **7.89**.
**Probado:** node --check + suite HTTP.

## 7.90 · más AFA Wikipedia

Talleres (Catalán, Schott), Lanús (Moreno, Pellegrino), Argentinos (Cortés préstamo Colo-Colo), Belgrano (Zelarayán), Defensa (César Pérez), Instituto (Guerra), Unión (Fragapane, Madelón), Gimnasia Mza (Rigamonti), Estudiantes RC (Ábila).

Malcorra no se duplica (Independiente 11 sep gana a Unión 3 sep).

- **Tests:** T19. **util.js:** 7.89 → **7.90**.
**Probado:** node --check + suite HTTP.

## 7.91 · AFA 30/30

Cierra Primera Argentina: Tigre (Soto, Pity Martínez, Dabove), Banfield (Troglio), Platense (Vázquez, Nasif), Central Córdoba (Aguerre, Domínguez), Independiente Rivadavia (Riep, Berti), Sarmiento (Insaurralde, Sava), Aldosivi (Vombergar), Riestra (Quintana, Duró), Barracas (web oficial), Atlético Tucumán (Canelo), Gimnasia LP (Janson; TM/La Nación, sin plantilla Wiki).

Chile 2026 ya estaba completo (Primera + B + Segunda 14/14).

- **Tests:** T20. **util.js:** 7.90 → **7.91**.
**Probado:** node --check + suite HTTP.

## 7.92 · huecos Wikipedia + Cobreloa 1981

Gimnasia LP tenía ~10 nombres (TM/La Nación): ahora plantilla Wiki 2 ago 2026 (Janson, Nacho Fernández, Giampaoli, DT Pereyra). Central Córdoba y Tucumán se expanden (Wiki 29 jul / 26 jul). Barracas suma Demartini/Tapia. Independiente suelta a Malcorra (baja Wiki 8 sep) → Unión. Limache y UC se completan. Cobreloa 1981: plantel de la final de América (Wirth, Soto, Merello, Siviero; Wikipedia Historia + EN wiki finals). Meta AFA (fundaciones) + Zerillo 30 973.

- **js/data-planteles-92.js** (nuevo). **Tests:** T21. **util.js:** 7.91 → **7.92**.
**Probado:** node --check + suite HTTP.

## 7.93 · Primera Chile + B Wikipedia (links)

Anexos temporada 2026 (11 sep): Colo-Colo (Vidal, Romero, Correa, Ortiz; Pizarro fuera → Central), U. de Chile (Vargas, Lucero, Gago; Assadi fuera → AIK 21 ago), Palestino (Roco, Abrigo, Munder, Tapia, Farré), Everton (Opazo, Villalpando, Palacios). B: San Luis por fin con delanteros (Parada goleador, DT Suazo), Recoleta, San Felipe, Magallanes, Cobreloa (Gotti), Wanderers (Camarda), U. Española, Concepción (Sandoval). Épocas: Morning 1942, Magallanes 1933, Lota 1969, Wanderers 2001, U. Española 2013.

- **js/data-planteles-93.js** (nuevo). **Tests:** T22. **util.js:** 7.92 → **7.93**.
**Probado:** node --check + suite HTTP.

## 7.94 · resto Primera Chile Wikipedia (9 clubes)

Los 9 de Primera que seguían con el plantel de agosto (data-grok.js) se rehacen contra Wikipedia sep 2026: Coquimbo (Galani, Pratto, Glaby, Johansen; Palavecino fuera → UC), Audax (Ahumada, Pizarro, Pinares, Graff), Huachipato (Sepúlveda, Altamirano, Malanca; Maxi Gutiérrez → Independiente), O'Higgins (Robledo, Vecino, Castillo, Avilés; Sarrafiore fuera → Atlante), Ñublense (Plaza, Céspedes; Cerezo fuera → UC), Cobresal (Tiznado, Brea, Villagrán de Everton; Nadruz/Munder fuera), La Calera (Sáez, Cicotello), La Serena (Henríquez, Vargas, Rubio), U. Concepción (Waterman, Broun, Funes Mori). Parches: Escobar solo en Coquimbo, Malanca solo en Huachipato.

- **js/data-planteles-94.js** (nuevo). **Tests:** T23. **util.js:** 7.93 → **7.94**.
**Probado:** node --check + suite HTTP.

## 7.95 · resto Primera B Wikipedia (9 clubes) + push

Los 9 de B que seguían con el plantel de agosto (`data-b2026.js`) se rehacen contra Wikipedia sep 2026:
Antofagasta (Marcoleta; Monreal, Bandez, Campillay), Puerto Montt (Mancilla; Paredes, Collao, Nieto), San Marcos (Sandrock; Melivilú, Saracho, Barboza), Copiapó (Durán; Palacios, Temperini, Fuenzalida 2º sem), Temuco (Astorga; Huanca, Buonanotte, Urra), Iquique (Peña; Ramos, Puch, López), Curicó (D. Muñoz; Benegas, Colombo, Tello), Santa Cruz (Giovagnoli; Zeineddin, Pinto, Camisassa), Rangers (Basay; Arias, Campestrini, Méndez).

Parches: Fuenzalida sale de Recoleta (préstamo Copiapó). Primera B 2026: **16/16** con plantel Wikipedia ≥18.

También sube a GitHub el paquete 7.86-datos → 7.94 que no había llegado (planteles 88–94, huecos 87) + el cableado UI de Claude 7.86.

- **js/data-planteles-95.js** (nuevo). **Tests:** T24 + T7.86 UI. **util.js:** 7.94 → **7.95**.
**Probado:** node --check + suite HTTP.

## 7.96 · LINKS Commons + FootyLogos + escudos Segunda

Manifiesto de fotos (Prompt G): cada `url` es el archivo directo (termina en .jpg/.png/.webp), HEAD 200, sin utm, sin páginas de Commons. Chile Primera+B de estadio queda alineado con `img/FUENTES.md`. Nuevos Commons: Ovalle, Colchagua, Gral. Velásquez + Racing, Independiente, Vélez, San Lorenzo, Estudiantes, Central, Talleres, Huracán, Lanús, Argentinos, Newell's, Belgrano, Defensa, Unión, Sarmiento.

Escudos que hoy son SVG estilizado: FootyLogos `assets.footylogos.com/previews/{slug}/{slug}-logo-footylogos-1200.webp` (el script rechaza SVG). UDC y B que FootyLogos no tiene: `assets.football-logos.cc/logos/chile/1500x1500/{slug}.{hash}.png`. Calera: Commons `Unión_La_Calera.png`. Marca del club, no se dumpa al repo.

Segunda: los 14 SVG que ya estaban en `img/clubes/` ahora viven en `ESCUDOS_FOTOS`. AFA 30/30 en `ESCUDOS_CLUB` (colores de camiseta, no el oficial).

- **Tests:** T25. T23/T24 VERSION → regex 7.x. **util.js:** 7.95 → **7.96**.
**Probado:** node --check + suite HTTP.

## 7.97 · caza: Segunda no es Colo-Colo 1991 + copias

La sección Historia volcaba **Temporada 1991 / Libertadores de Colo-Colo / tabla 1991** a cualquier época que no fuera 2026 o 2026b: Segunda (`2026c`), Argentina, 1925, 2006 y glorias. Un Morning de La Pintana leía al Cacique campeón de América.

- **Historia por club:** `vistaHistoria` arma panel según `eraBase` (Segunda / B / AFA / 1991 / 1925 / 2006 / gloria). La Libertadores 1991 solo si el club es CC. Tabla 1991 solo si el club jugó ese Nacional.
- **`idClubCanon`:** en 1991 `COB` es Cobreloa → línea/arcos de `CBL`, no los de Cobresal (El Salvador).
- **Decisiones:** `decisionCabeEnClub` corta Monumental/Macul/La Leonera/ANFP/Libertadores en Segunda y AFA. Bolsa ANFP no sale en Argentina. `textoAjenoClub74` ya no trata el Monumental argentino como el de Macul.
- **Copias de plantel:** un nombre 2026 no vive en dos clubes; pases Wiki (Palavecino, Fuenzalida, Malcorra…) se quedan en el club documentado.
- **Tests:** T26. **util.js:** 7.96 → **7.97**. `js/data-caza-97.js` (nuevo, último).
**Probado:** node --check + suite HTTP.

## 7.98 · Segunda/1925/Limache no heredan Colo-Colo 1991

La caza 7.97 tapó el else de `vistaHistoria`, pero seguían fugas:

- **Limache** vive en `CLUB_INFO` 1991 (el club se fundó en 2010) y el picker lo marcaba clásico '91.
- **Glorias de Segunda** (Morning 1942, Osorno 1991, etc.) caían a `base=2026` Primera, no a `2026c`.
- **1925** volcaba `FORMAT_1925.campeon` (Colo-Colo invicto) y el briefing del plantel albo a Magallanes/Audax.
- **Plop:** la prensa 1991/1925/2006 no estaba etiquetada por club/era.
- **1925 arcos** genéricos de tele/sponsor/Europa.

Fix: `textoHistoriaAjeno` + filtro de línea; `nuevaPartida` redirige a 2026 si el club no jugó el Nacional 91; picker clásico solo si `clubJugoNacional91`; briefing 1925/2006 según club; `tuitDeCtx` filtra titulares ajenos; arcos 1925 sin anacronismos.

- **js/data-caza-98.js** (nuevo). **Tests:** T27. **util.js:** 7.97 → **7.98**.
**Probado:** node --check + suite HTTP.

## 7.99 / 7.991 / 7.992 · rigor vs Colo-Colo (8.00 reservada)

8.00 es cuando TODO esté al listón Colo-Colo. Mientras tanto 7.99x.

- UCH 1994, Boca 2007, River 2018, Audax 2007 (NO campeón del Apertura — fue Colo-Colo), Vélez 1994, San Lorenzo 2014, Racing 1967, Independiente 1984, Estudiantes 2009.
- Limache: estadio Ángel Navarrete Candia 3.000. El Lucio Fariña es de San Luis de Quillota.
- **js/data-planteles-800.js + 801.js + 802.js**. Tests T28–T31.

## 7.994 · Tablas vivas + AFA al rigor Chile + Copa Argentina

El hueco de las tablas: Copa Chile / Copa de la Liga / Libertadores / Sudamericana / la otra zona de Segunda **rellenaban todos los partidos que faltaban**. Después de 1 fecha el jugador tenía 1 PJ y el resto 6 o 12. Eso era lo "extraño".

- `tablaViva` + `calendarioZonal` en `liga-registrar.js`: crear una liga zonal es clubs + z + una llamada.
- Tablas de grupo y liguilla: solo lo jugado. Poisson ronda a ronda. `mundoAlcanzarRonda` para que la otra zona no se atrase en los byes.
- Trasandino: cruzar otra vez rivales de zona en la liguilla de 7 **es el formato real**. No hay final de 3 botones.
- Sudamericana: PAL/AUD 2026; 4°–6° → 2027 (se muestra en el cierre). Tablas CONMEBOL en Calendario.
- AFA 2026: Apertura en zonas de 15 (sorteo AFA, 14 PJ). Clausura parte de 0. Copa Argentina 32avos documentados (Boca vs Gimnasia Chivilcoy, etc.).
- Poisson: techo 5, localía un poco más clara. No se rearma la jornada con `emparejarFecha` en liguilla/zona.
- VERSION **7.994**. 8.00 sigue reservada.

## 7.995 · scripts 801/802/rigor que 7.994 no subió

GitHub 7.994 tenía los tests T30–T32 pero **no** cargaba `data-planteles-801.js`, `802.js` ni `data-rigor-801.js`. Index los incluye ahora.

- Audax 2007 (NO campeón del Apertura — fue Colo-Colo), Vélez 1994, San Lorenzo 2014.
- Racing 1967, Independiente 1984, Estudiantes 2009. Planteles con nombres públicos, no cantera.
- Limache: Ángel Navarrete Candia 3.000. El Lucio Fariña queda en San Luis.
- `fixturesLiga` con bye para n impar (Segunda zonal de 7).
- `DECISIONES_801`: cada club 2026 (Primera + B + Segunda + AFA grandes) tiene al menos una carta **suya**. Morning/Limache no heredan Jozić ni el Monumental.
- Sectores con nombre en estadios de B (Figueroa, Zorros, Santa Laura, etc.).
- VERSION **7.995**. 8.00 sigue reservada.

## 7.996 · El partido se siente + 2006 ya no es solo Colo-Colo

El relato repetía "Primeros toques…" y la cancha era un rectángulo chato. En 2006, la U / Audax / Católica salían con cantera.

- **Cancha:** proporción de campo (105×68), área chica, puntos penales, banderines. En el penal el arquero se lanza y la pelota va al punto. Stats al lado (abajo en celular).
- **Relato:** `eligeNuevo` no repite las últimas 8; `linea()` ignora el duplicado consecutivo. Cita jugador + rasgo; clásico y época (1925/1991/2006) cambian el tono.
- **2006 documentado:** UCH (Salas, Alcázar, Iturra, Pinto — finalista Apertura), AUD (Villanueva, Di Santo, Peric — finalista Clausura, NO campeón), UC (Quinteros, Conca, Arrué, Buljubasich, Medel de 18 — Pellicer). Fuentes: solofutbol, EMOL 13 jun 2006, Wikipedia final Clausura, ESPN squad, wiki temporada UC.
- **XI rival:** un año histórico ya no hereda el plantel 2026 ni el de 1991 (Rangers 2006 sale con apodos, no con la B 2026).
- **js/data-996.js** (nuevo). Tests T34. **util.js:** 7.995 → **7.996**. 8.00 sigue reservada.
**Probado:** node --check + suite.

## 7.997 · Repetición de verdad + Clausura 2006 + sala de prensa de 2

La repetición del calendario solo listaba goleadores. 2006 se acababa a las 18 fechas del Apertura y coronaba al 1° de esa rueda. La sala post-partido era una pregunta; la previa ya eran dos.

- **Repetición:** `terminarPartido` guarda relato (tope 24, prioriza goles/rojas/cambios), `golesDetalle`, stats, árbitro y 5 tuits de la grada. El calendario abre cualquier partido jugado, no solo los que tienen goleador. Copa igual.
- **2006 Clausura:** kickoff sigue en 18 fechas del Apertura (`fase:"apertura"`). Al jugar la última, se siembra el Clausura (otras 18, localías invertidas, tabla desde 0, tabla anual a la vista). **No hay estrella por el Apertura regular** — en 2006 el título iba a playoffs estilo México, todavía no jugables. El 1° del Clausura regular cierra el año (simplificación).
- **Sala de prensa:** 2 preguntas post-partido, mismas reglas que la previa. `PREGUNTAS_BETA` cubre derrota, goleada, empate, clásico, racha y juvenil.
- Tests T35. **util.js:** 7.996 → **7.997**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.998 · El partido se dirige: 5 cambios IFAB + descuento + palancas

El reglamento decía 5 cambios (trivia) y el motor seguía en 3. El reloj moría en 90 en punto. Táctica: formación/mentalidad/estilo/presión, sin bloque ni ritmo.

- **Cambios IFAB:** 2 (hasta 1994) / 3 (1995–2019) / **5 desde 2020**. En 2026, 3 paradas (el entretiempo no cuenta); varios en la misma parada = una sola. El botón muestra cambios + paradas. La lesión cuenta.
- **Descuento:** al 90 el cuarto árbitro marca 2–7' según goles, cambios, tarjetas y lesiones. El reloj dice 90+N. `correrHasta(90)` juega el añadido.
- **Bloque** (alto/medio/bajo) y **ritmo** (pausado/normal/vertiginoso): palancas reales sobre ataque/orden/desgaste/presión. La lectura del plan las nombra y caza mezclas que se pelean.
- **Marcador:** el minuto vive adentro del scoreboard. Indicadores de hinchada/plantel/criterio con explicación al pasar el mouse.
- **Frases del cuerpo técnico** más chilenas (pega, cabros) y prensa que pregunta por bloque/cambios/descuento.
- **js/data-998.js** (nuevo, último). Tests T36. **util.js:** 7.997 → **7.998**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.999 · Lista de concentrados: 16 / 18 / 23

El banco era todo el plantel: en 2026 podías meter al 28° si querías. El que salía podía volver a entrar. La previa no mostraba quién se vestía.

- **Nómina de época:** 16 (hasta 1994, 11+5) / 18 (1995–2019, 11+7) / **23 desde 2020 (11+12)**. Solo los concentrados pueden entrar. El que sale **no reingresa** (IFAB).
- **Previa:** tabla de banca + «Lista de concentrados» para armarla a mano. El que queda fuera se lista; si es figura, baja la moral.
- **Plantel:** se rellena con cantera hasta nómina+5, para que cortar duela de verdad.
- **Relato / prensa:** descuento, recambio y corte de lista. El ayudante nombra al que se quedó afuera.
- **js/data-999.js** (nuevo, último). Tests T37. **util.js:** 7.998 → **7.999**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.9991 · Banco Aero + Match con swipe + saves rotos

El informe de bugs mezcló cosas reales con inventos (`pactar()` ya validaba la caja; la cancha ya se detenía al salir). Lo que sí se rompía: bolsa/casino con un save a medias, y el Match no se deslizaba.

- **Sin CDN.** XP.css / 7.css de internet quedan fuera: el juego corre offline. Se pule el Aero que ya existía.
- **Finanzas:** ventanilla con 4 cuentas (caja, deuda, bolsillo, acciones).
- **Match:** deslizas la carta a la derecha = me gusta, a la izquierda = paso. Botones redondos.
- **Defensa:** `bolsilloDT`, `normalizarBolsa` rellena `precio`/`base`, la ruleta no crashea sin `E.personal`, la cancha cancela el RAF si el canvas se va.
- Tests T38. **util.js:** 7.999 → **7.9991**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.9992 · NaN del casino + flags + ventanas Aero (sin CDN)

El informe mezcló bugs reales con pedidos de XP.css/7.css (quedan fuera: el juego corre offline) y de envolver Finanzas/Vida en un modal que rompería las pestañas.

- **B1/B2/B3/B4:** `girarTragamonedas`, `modalBlackjack`, `desviarFondos` y `girarRuleta` normalizan `E.personal.bolsillo` a número. Sin eso, `Math.min(x, undefined)` era NaN y la apuesta se pudría.
- **B5:** `normalizarBolsa` / `invertirBolsa` / `liquidarBolsa` dejan el bolsillo numérico. Ya no restás `undefined`.
- **B6:** `romperPacto` crea `E.flags` si el save venía sin él.
- **B7/B8:** una sola fuente de verdad para `.panel > .cab`, `.btn-aqua`, `.aero-window` y `.tinder-card` (Vista azul, radio 7/6). Sin duplicar.
- **Ventanas SO:** `js/ventanas.js` — `abrirSeccion` (modal con barra min/max/cerrar) y `envolverVistaSO` (Finanzas y Vida se ven como ventana, las pestañas del menú siguen). CSS propio, cero CDN.
- **Banco:** gráfico pixel de la acción (`canvasBolsa`, mismo truco de la cancha) + movimientos ↑/↓. **Match:** stack 1+1 con swipe. Tragamonedas ahora tiene botón en Vida. Cancha inicializa `penalSeq`.
- Tests T39. **util.js:** 7.9991 → **7.9992**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.9993 · Aero Vista de verdad (sin CDN)

Pediste CDNs de XP.css / 7.css. El problema no es que se paguen: el juego tiene que abrir sin señal, unpkg se cae, y esas librerías pintan `.window` / `.title-bar` — no nuestros `.panel`. Meterlas era reescribir todo el HTML.

- **css/so.css** (local): taskbar de vidrio, orb de inicio, cada panel con marco Vista, botones de caption (min/max/X rojo) dibujados en CSS.
- El escudo de la barra es el orb: tocas y vuelves al Escritorio.
- Finanzas/Vida/Match siguen en ventana SO. Cero unpkg.
- Tests T40. **util.js:** 7.9992 → **7.9993**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.9994 · CDN de ventana como extra (local siempre)

Sin internet no se queda en blanco: `css/so.css` se carga siempre. Si hay red, se pide **solo** `7.css/window.css` (el 7.css entero pinta todos los `button` y rompe el juego). Si unpkg falla, `onerror` lo saca y sigue el Aero local. XP.css no se carga: pelea con Vista.

- `cargarCdnAero()`: skip si `navigator.onLine===false`.
- Ventanas con clases `.window.glass` / `.title-bar` / `aria-label="Close"` para cuando el CDN llega.
- Tests T41. **util.js:** 7.9993 → **7.9994**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.99940 · Match ventana aparte + bios de época

El Tinder se veía «pegado» a Vida: las cartas iban inline y, con el CDN, el modal quedaba transparente (fondo `transparent` + overflow). No parecía una ventana.

- Match abre **ventana SO propia** (`abrirSeccion`). Vida solo tiene el botón.
- El CDN ya no transparenta el modal. `so.css` pinta el marco sí o sí.
- Hueco: 1925 y 1991 tenían bios de Tinder 2026 (DJ, app). Pools de época (`CANDIDATOS_1925` / `_1991`).
- Tests T42. **util.js:** 7.9994 → **7.99940**. 8.00 sigue reservada.

**Probado:** node --check + suite.

## 7.99950 · Apoyar + inicio Vista + Plop discute

Para sacar plata del juego (donar) sin paywall, y para que la primera pantalla se note como el resto de 7.999x.

- **`js/donar.js` (nuevo):** pegá `DONAR.url` (Ko-fi / PayPal / Mercado Pago). Si está vacío, el botón abre un cartel honesto. Firma y frase en el mismo objeto. Cero paywall (`perks:false`).
- **Inicio:** una ventana SO (caption – □ ✕), tiles tipo canal Wii, legal en `<details>`. 💚 en barra, boot, Ajustes y Más móvil.
- **Plop:** al publicar o responder, `responderHilo` arma 2–4 respuestas (hincha / prensa / troll / jugador). El hilo muestra hasta 8.
- Tests T43. **util.js:** 7.99940 → **7.99950**. 8.00 sigue reservada.

**NOTA PARA CLAUDE:** no tocar `cancha.js` / `partido.js` / `plop-motor.js`. Donar no lleva URL inventada. Órdenes permanentes en `BRIEFING.md` §9 (preguntar, seguir, hablarse con Claude).

**Probado:** node --check + suite.

## 7.99951 · Bitcoin + huecos (Plop, cancha, grupos, pegas, copas, arcos)

Todavía no 8.00. Se tapan huecos. Donar: Bitcoin, sin pasarela, sin perks.

- **`js/donar.js`:** `DONAR.btc` (vacío), explorer mempool.space, `DONAR.libro` (lista que pegás vos), mensaje: *muchas gracias por donar, todo será destinado al juego, repartiremos cuando sea necesario*. Postre del autor + distribución equitativa, escrito. Cero paywall.
- **Cancha:** el JS aplastaba a `alto = ancho×0.58`. Ahora **105×68** (FIFA), como el CSS.
- **Plop:** hilo de **4–6** respuestas; «ver hilo» si hay más de 6.
- **Grupos:** cada uno dice qué quiere, qué hace si te banca y qué hace si te corta.
- **Pegas:** radio AM, sindicato, asado, micro de la barra. Chilensis.
- **Copas:** si no hay (Segunda / 1925), el calendario lo **dice**, no se calla.
- **Arcos genéricos:** deuda con fecha + mesa de la barra (cualquier club).
- **Repetición:** ventana SO.
- Tests T44. **util.js:** 7.99950 → **7.99951**. 8.00 sigue reservada.

**NOTA PARA CLAUDE:** `cancha.js` sólo el ratio. No tocar `partido.js` / `plop-motor.js`. No inventar dirección BTC.

**Probado:** node --check + suite.
























## Claude · voseo argentino → neutro en ui.js / ia.js (regla inviolable)
Caza de bugs "Adelante con los bugs". Barrido de voseo en la capa de UI (mi carril).
Textos de club en contexto chileno que decían voseo se pasaron a tú neutro:
- **ui.js JUGADAS_PODER:** "Movés/Parás/Renegociás/Corrés/ponés/Mandás" → "Mueves/Paras/Renegocias/Corres/pones/Mandas"; "sos un dictador" → "eres un dictador".
- **ui.js escritorio/copas/ascenso:** "clasificás", "Si subís… jugás", "Elegí cómo la jugás", "Te parás… salís de contra", "Apelás", "Sacás", "decidís vos" → "tú" neutro; "enojado con vos" → "contigo"; "si no donás" → "si no donas".
- **ia.js:** "Sostené el clima" → "Sostén el clima".
Antes verifiqué (headless, Boca AFA) que **panelCopasPais NO filtra Copa Chile** a un club argentino: el guard `pj>0` evita punteros chilenos. Falso positivo, no se tocó.
**Probado:** node --check + suite core 812/812 + dev 46/46.

## 7.99957 · Playoffs 2006 jugables + login en castellano
El Apertura 2006 cerraba la rueda regular y saltaba al Clausura. En 2006 el título se definía en playoffs estilo México (Wikipedia Apertura/Clausura 2006, 17 sep 2026).

- **`js/data-2006.js`:** `GRUPOS_2006` (Apertura y Clausura, 3 grupos de 5 + 1 de 4). `clasificarPlayoffs2006`: top 2 de grupo; si un 3° trae más pts que un 2° de otro grupo, repechaje a partido en casa del de más pts (empate → más pts de la regular). Cuartos 1v8, ida y vuelta, peor seed local en la ida, sin goles de visita, penales si empata el global. El regular no entrega estrella; la estrella la da el campeón de playoffs. Después, Clausura desde 0 y otra vez playoffs.
- **`js/ui.js`:** calendario de playoffs, tablas de grupo, picker. «pegá» → «pega».
- **`js/nube.js`:** `nubeMsg` traduce errores de Supabase.
- **Tests T50** + T35 reescrito (18 fechas kickoff se mantiene; Clausura se siembra DESPUÉS del campeón de playoffs).

VERSION **7.99957**. 8.00 reservada. BTC hueco. Segunda = cantera.


## 7.99958 · Negro oscuro + cuadro 2006
- **Temas:** el cliente de `.ventana-so` / `.window-body` ya no es blanco en modo oscuro. Vidrio Vista solo en Aero (`css/so.css` + `css/temas.css`). Negro, Claro e Insano tienen cliente propio. 7.css no pisa el modo oscuro.
- **2006:** el calendario pinta el cuadro de playoffs de todo el país (`panelCuadro2006`). Se guarda al coronar.
- **Tests T51.** VERSION **7.99958**. 8.00 reservada. BTC hueco. Segunda = cantera.
- **Cierre temas:** `aplicarTema()` pinta `data-tema` con setAttribute. 7.css se reordena: `temas.css` vuelve a quedar al final. `background-color !important` en el cuerpo de negro/claro/insano, porque 7.css carga tarde y traía `#f0f0f0`. T51 mide `.so-cuerpo.window-body` (no cae al padre).

## 7.9000 · XSS + OTP + editor PEGAR + Plop coordinado
El número retrocede a **7.9000**; las features de 7.999xx se quedan. No es 8.00.

- **XSS:** `aviso` ahora textContent. `escHtml` / `mailOk` / `codigoOk` / `textoLimpio` / `saneaEstado` (al guardar). Plop `renderPostEl` DOM; `postProc` recorta HTML; reply inline (sin prompt); alias del libro y nombres de plantel/partidas escapados.
- **Login:** Ajustes y modal usan `pintarFormularioCuenta`. Pestaña Código al correo (6 dígitos, cooldown 60s). `nubePedirCodigo` + `nubeVerificarCodigo`. Logout pega a GoTrue.
- **Editor:** pestaña ➕ Nuevo (formulario + PEGAR). Nombre se espeja a CLUB_INFO 1991. Liga opcional → entra al selector. Vacío = borrar. Plantilla JSON ind/caja.
- **Plop:** feed fuera del masonry; header con el año de la partida; `{GOLEADOR}` = el que acaba de marcar; `persistirTicker` → `E.plop.ultRes` (tendencias).
- Tests T52. **No 8.00.** BTC hueco. Segunda = cantera.

**NOTA PARA CLAUDE:** ibas a mejorar el código y se te acabaron los tokens. NO unscopear `so.css`. NO tocar `nube.js` / `util.js` / `partido.js`.

## 7.9001 · Ligas clonadas jugables + reformas de verdad
- **Clon jugable:** `clubMapaTodos` incluye `LIGAS`; `clubMundo`/`clubLookup` recorren ligas registradas; `nuevaPartida` setea `eraBase` del clon; `construirCalendario` no usa el fixture de Colo-Colo si no es Primera Chile.
- **Reformas:** `menos_desc` / `puntos` / `pro_grandes` cambian descensos, puntos por victoria y cupos. Guerra roba cupo. FIFA en umbrales 3 y 6.
- **Conferencia:** preguntas por país/liga (Boca ≠ Copa Chile).
- **XSS:** `saneaEstado` + `escHtml` en calendario/previa.
- Tests T53. **No 8.00.** BTC hueco. Segunda = cantera.


## 7.9002 · Liga clonada completa (copa doméstica)
El autor: una liga tiene que estar completa, no solo el campeonato. Brasil + estaduales = futuro (sin inventar clubes).

- **Copa automática** al registrar/clonar una liga nueva. KO con los clubes de esa liga. No es Copa Chile.
- Picker del inicio: pestaña por liga clonada. Calendario titula con el nombre de la liga.
- Plop del momento táctico entra al ticker (y al feed). Tendencias localizadas.
- Tests T54. **No 8.00.** BTC hueco. Segunda = cantera.

## 7.9003 · Inercia + VAR zócalo + hot-swap Autobús
El autor: pulir el partido en vivo. Momentum, VAR con pausa dramática, mentalidad que se siente YA.

- **Inercia:** córners / atajadas / faltas seguidas (tope 3) empujan el próximo tiro. Reset al gol. Relato cuando la racha llega a 2 y a 3.
- **VAR:** en dirigir/seguir desde 2018. Zócalo Aero 2s, después GOL VALIDADO / PENAL CONFIRMADO o se anula (8% gol, 12% penal). Simular y “al resultado” no se frenan.
- **Hot-swap:** Autobús / Equilibrado / Ataque Total cambian mentalidad+bloque+presión sin pausar. El Plan completo (modal) sigue existiendo.
- Tests T55. **No 8.00.** BTC hueco. Segunda = cantera.

## 7.9004 · Arco profesional + Copa Argentina + Avanzar + barra
- Penal y tiro libre: misma cancha de transmisión. La barrera tapa y el arquero no se tira. Zócalo GOL / ATAJADA / LA BARRERA / TRAVESAÑO / AFUERA.
- Copa Argentina 2026 visible desde Chile (mundo simula los 32avos documentados).
- Avanzar: recap al simular, cierre de temporada en modal. Editor: anterior/siguiente, salto a lo que falta, guardar al salir del campo.
- Un solo botón Cuenta en la barra (con texto). Ajustes = solo el ⚙️, fuera del menú izquierdo.
- Inglés y portugués en el selector (`T()`). Claude envuelve su UI.
- Tests T56. **No 8.00.** BTC hueco. Segunda = cantera.

## 7.9004b · Estadio nocturno + córner jugable + recap
El autor: más diseño en penal/tiro libre, que el tiro libre no diga atajado, y “algo más de juego así”.
- Cancha de transmisión nocturna (focos, tribuna, red, palos gruesos, arquero con los colores del rival). HUD PENAL / TIRO LIBRE / CÓRNER.
- Tiro libre: mismos tres efectos (colocado/potente/picadita). Barrera salta, arquero NO se tira.
- **Córner jugable** en dirigir: misma cancha, dibujás el centro (primer palo / penal / segundo). Centro bajo = DESPEJA, no atajada. `centroCorner` para “que salga solo”. Simular no pausa ni infla goles.
- Avanzar recap: marcador grande, goles con tipo, amarillas, lesiones, posesión, siguiente rival.
- Editor: Alt+← / Alt+→ entre clubes.
- Claves `arco_*` en `T()` (neutro/cl/pt/en). Claude: seguir envolviendo su UI.
- Tests T56 ampliados. **No 8.00.**

## 7.9005 · Prórroga + tanda de penales
El empate en copa ya no lo decide un `Math.random`. Se juega.

- Copa Argentina: tanda, sin alargue (bases reales).
- Copa Chile FINAL, copa clonada, Sudamericana primera fase, playoff de 4°s: prórroga 15+15 y tanda si hace falta.
- Ida/vuelta: extra solo si el global queda empatado en el último partido de la ronda.
- Dirigir: cada penal tuyo se dibuja en el arco. El marcador 1-1 se queda; la tanda es aparte (`part.penales`).
- Tests T57. **No 8.00.** BTC hueco. Segunda = cantera.


## 7.9011 · Que se sienta movido (la fecha se juega delante tuyo)
La liga dejó de ser una lista estática. Lo que pasa mientras jugás, se VE.

- `js/ui-jornada.js` (nuevo, carril Claude): envuelve `terminarPartido` y guarda `E.ultimaJornada`
  (tu marcador, los otros partidos de la fecha, quién subió/bajó en la tabla, 5 líneas del mundo).
  No corre en `E._bulkSim` (simulación masiva intacta).
- `jornadaEnVivo()`: los otros partidos caen uno a uno (340 ms, botón ⏩ Saltar; instantáneo con
  `body.perf` o `prefers-reduced-motion`), después "cómo quedó la tabla" con ▲/▼ y el mundo afuera.
- `panelJornada()`: en el escritorio (columna derecha) "La liga se movió" — última fecha, movimientos
  y botón ▶ para ver/repetir la jornada. `parteSemana()`: el parte de la semana arriba a la izquierda,
  caduca solo cuando cambia la semana (antes era un toast que se iba).
- `js/ui.js`: tras simular, el botón principal encadena con la fecha en vivo; `avanzar()` deja parte
  semanal; `#btnAvanzar` dice QUÉ va a pasar (⚽ Jugar vs X / ⏩ Avanzar semana / 🏁 Cerrar temporada);
  Calendario · "Resto de la fecha" suma movimientos de tabla + repetir la jornada.
- `css/base.css`: `.jor-*` (entrada escalonada, marcador tabular, ▲ verde / ▼ rojo). `js/idiomas.js`:
  claves `jor_*`, `sem_*`, `av_*` en neutro/en/pt.
- Tests: `test/pruebas_dev.js` 143/143 (grupo "Jornada en vivo" + i18n); core 1031/1031. **No 8.00.**

## 7.9012 · Las preguntas dejan de repetirse (y el mundo se mueve solo)
El autor: *«faltan muchas preguntas, cosas cuando es el partido, se repite mucho lo de siempre»*.
El bug tenía raíz concreta: `data-voz.js`, `data-historico.js`, `data-grok-beta.js` y
`data-formato2026.js` inyectaban con `PREGUNTAS_VOZ.filter(...).slice(0,2)`. El filtro devuelve
siempre el mismo orden → **siempre las dos primeras**. Se arregla en la raíz, no con más parches.

- **`js/data-preguntas-92.js` (nuevo, carril Claude).** `elegirPreguntas(pool,sit,n,fase,estricto,excluir)`
  rota por semana (`E.anio*100+E.idx`, `pool[(semana*7+i)%pool.length]`), descarta lo ya preguntado
  en la temporada (`E.flags.qUsadas`) y es **determinista**: la misma semana da siempre lo mismo
  (si no, recargar el guardado mostraría otras preguntas). Envuelve `preguntasConferencia` y
  `preguntasPostPartido` con flag `._p92`, **sostiene** los guardas `._voz`/`._32`/`._hist`/`._beta`/`._fmt54`
  y saca de la lista lo que inyectaron los `slice` rotos antes de poner lo suyo.
- **142 preguntas nuevas.** 82 del banco general con **14 situaciones que no existían**
  (`post_empate`, `lesion_clave`, `rival_puntero`, `racha_ganadora`, `debut_juvenil`, `deuda_alta`,
  `hinchada_caliente`, `mercado_caliente`, `ultimo_partido_del_anio`, `copa_internacional`,
  `vuelves_de_la_b`, `clasico_de_visita`, `arbitro_polemico`, `dt_cuestionado`), 24 por país y 36 de época.
  Cada una con sus 3 opciones `{t,k}` del patrón del repo.
- **Saben dónde están.** `PREGUNTAS_PAIS` con `pais:"CL"|"AR"`; `paisDeBanco()` resuelve por
  `esEraHardcode`+`paisDeEra`. Boca habla de AFA, Superclásico y Copa Argentina; Colo-Colo de la ANFP
  y la Copa Chile. Una liga clonada **no** tiene banco de país (nadie le mete la ANFP a un club danés).
  Se alterna: una del país, una genérica, nunca dos del mismo banco seguidas.
- **Saben en qué año están.** `TERMINOS_EPOCA` marca desde qué año se puede nombrar cada cosa
  (VAR 2018, redes 2007, Sudamericana 2002, cinco cambios 2020…) y filtra **todo** el banco, el viejo
  incluido: en 1991 ya no sale «¿el plantel está autorizado a mirar redes?». 12 preguntas con sabor
  de época por cada era jugable (1991 / 2006 / 2026).
- **Dificultad por tamaño de club.** `presionClub()` / `durezaClub()` salen de `E.ind.prestigio` (75%)
  y `hinchada` (25%). Grande (CC, la U, la UC, Boca, River): preguntas `dif:"filosa"` primero y **una
  más por rueda** (wrap de `elegirPreguntasConf`). Chico: `dif:"amable"`.
- **`js/mundo-vivo.js` (nuevo).** Capa de lectura sobre `E.mundo.pais` + memoria propia en
  `E.mundo.vida` (máx 40): el técnico que se cae tras 4 sin ganar, el club en racha, el mercado de los
  otros y el golpe de la fecha. **No toca el motor ni mercado.js**, no mueve planteles CPU y no inventa
  nombres de jugadores (habla de puestos). Se ve envolviendo `panelJornada` («La liga se movió»),
  `_jorTabla` (resumen de la fecha en vivo) y el escritorio.
- **CSS/i18n:** `.mv-linea` al final de `css/base.css`; claves `q92_*` y `mv_*` en neutro/en/pt.
- **Barrido:** dos preguntas del banco viejo tenían voseo («¿Le pediste…») → neutro, como manda la regla.
- **Tests:** `test/pruebas_dev.js` **210/210** (antes 143) con 6 grupos nuevos; core **1047/1047** intacto.
- **VERSION la sube Grok** (`js/util.js` sigue en `"7.9010"`, no lo toco). **No es 8.00.**

## 7.9013 · El mundo respeta el año, la FIFA tiene cara y ningún club queda sin alma
Cuatro cosas que se notan al abrir el juego, más el barrido de deuda técnica.

- **`js/mundo-epoca.js` (nuevo).** Bug de integridad: `mundoInit()` sembraba SIEMPRE el mundo 2026
  (Copa de la Liga, Libertadores y Sudamericana con planteles 2026, Copa Argentina) jugaras el año
  que jugaras. Verificado: en una partida **CC 1991** el bloque «Mientras tanto, afuera» mostraba
  Cusco FC, Bragantino y Montevideo City Torque. Ahora se **poda por año** (`MUNDO_LIGA_DESDE`,
  `MUNDO_COPA_DESDE`): fuera de la era moderna queda solo el torneo local y el panel **lo dice**
  (`mep_solo`), no inventa un mundo que no está modelado. En 2026 no cambia nada. Wraps `._ep`
  sobre `mundoInit`, `mundoSimCopas`, `mundoTick`, `panelJornada` y `_jorTabla`, heredando las
  marcas del wrap anterior (`_epHeredar`) para no romper los de `mundo-vivo.js`.
- **La cara de FIFA / guerra de asociaciones** (`js/federacion-poder.js`). El motor subía escalones
  desde hacía parches y el jugador no veía nada. Ahora hay **escalera visible** asociación local →
  CONMEBOL → FIFA sobre `E.flags.fed_conmebol` (umbrales 3 y 6), con barra, estado por escalón y
  cuánto falta; **panel de guerra** con cupos internacionales en números (`base → actual`) y cupo
  robado; aviso al cruzar un escalón (`fedChequearSalto`, enganchado a `fedHacerPoder`: ya no hay
  que esperar al año siguiente); y una línea en el escritorio cuando presides. Se ve también
  **antes** de ser presidente: es el mapa de a dónde vas.
- **El próximo rival tiene pasado** (`js/ui.js`, `js/ui-jornada.js`). Racha real de los últimos 5
  (V-E-D con color), puesto en la tabla y cómo terminó el último cruce del año. `E.forma` se deduce
  del delta de la fila de tabla de cada club en cada fecha — sin tocar el motor y respetando
  `puntosVictoria()` (sirve igual en 1991 con victoria = 2 puntos). Si no hay dato, lo dice.
- **Calendario con pulso.** Progreso de la temporada (fecha X de Y con barra) y las próximas 3 con
  el puesto actual del rival, arriba de lo que ya ordenó Grok en 7.9009.
- **`js/data-alma-arg.js` (nuevo) · el juego sale del 1%.** Medido con `devInformeCobertura()`:
  76 clubes dirigibles, 1 rico, 52 medios y **23 pobres** (los 23 de la AFA, con un solo ítem propio
  cada uno). Cada uno recibe **un arco de club de 2 capítulos + una decisión propia 2026**:
  quedan **0 pobres**. El `% de ricos sigue en 1%` y eso es honesto: "rico" son 6 ítems y solo
  Colo-Colo los tiene. Integridad: ficción de dirigencia sobre **anclas reales** (ciudad, estadio y
  aforo salen tal cual de `LIGA_ARG_2026`, y hay un test que lo verifica). Sin frases puestas en
  boca de nadie, sin hechos históricos inventados, sin nombres de jugadores nuevos.
- **Deuda técnica.** Las 4 fichas de Finanzas (Caja / Deuda / Tu bolsillo / Acciones) eran
  `<button>` sin handler: ahora llevan al panel que explican (`_irAPanel`). `ANALISIS.md` estaba
  en v7.52 (~40 parches atrás) y decía "LEER PRIMERO": reescrito al estado real y medido.
  `BRIEFING.md` decía 7.9005: actualizado. `LISTADO.md`: se movieron los ítems 21 y 26, con nota.
- **CSS/i18n:** `.fed-escalera`/`.fed-paso` y `.riv-tira`/`.riv-r` al final de `css/base.css`;
  claves `mep_*`, `riv_*`, `cal_*`, `fed_*` en neutro/en/pt.
- **Tests:** `test/pruebas_dev.js` **276/276** (antes 210; 66 checks nuevos en 6 grupos, incluido
  "1991 no nombra Sudamericana/Libertadores/Copa Argentina"); core **1047/1047** intacto.
  A ojo: 3 clubes × 2 épocas × 4 temas × 4 secciones a 390px, 0 de overflow.
- **`VERSION` la sube Grok** (`js/util.js` sigue en `"7.9010"`, no lo toco). **No es 8.00.**

## 7.9014 · Pulido: la barra deja de romperse y el rival de copa deja de mentir
Parche corto, todo verificado midiendo, no a ojo.

- **Regresión mía de la 7.9011, arreglada.** El botón Avanzar con el nombre largo del rival
  (`"⚽ Jugar @ Deportes Concepción"`, 250 px) **desbordaba la barra superior entre 721 y 990 px**:
  el botón de temas quedaba fuera de pantalla (`header.scrollWidth 799` vs `clientWidth 750`).
  El dock de móvil tapaba el problema a 390 px y por eso pasó el barrido anterior. Ahora el nombre
  es el **corto** del club (`c`), recortado según el ancho (16 / 12 caracteres, y **sin nombre**
  bajo 820 px), con el nombre completo siempre en el `title` y un `max-width` con elipsis en CSS.
  Medido: 0 de desbordamiento en 390/725/760/819/850/900/990/1280/1400 px.
- **El rival de copa ya no dice una mentira.** El panel del próximo compromiso mostraba
  «Todavía no jugó esta temporada» a LDU de Quito en la Libertadores. Los partidos de copa vienen
  con `rivalId:null`, así que el tipo del compromiso manda antes que el id: ahora dice
  «Juega en otro torneo: no comparten tabla» (`riv_otra`, con `_enMiLiga(id)` para los de otra liga).
- **El escalón conquistado de la escalera** mostraba un guión mudo: ahora marca ✓ / ○.
- **Verificado, no supuesto:** barrido de 3 clubes × 2 épocas × 4 temas × 6 secciones sin un solo
  botón sin handler, sin panel vacío y sin error de consola. El scroll interno de `.barra-datos`
  a 390 px **no es un bug**: es `overflow-x:auto` por diseño y `#barra` tiene `overflow:hidden`
  (comprobado idéntico en el commit anterior).
- **Tests:** dev **288/288** (antes 276) · core **1047/1047**. `VERSION` la sube Grok. **No es 8.00.**

## 7.9015 · Las épocas dejan de arrancar vacías (72 arranques sin una línea propia)
Este parche salió de medir, no de suponer. El hallazgo vale más que el código.

- **El hallazgo.** El juego ofrece **84 arranques (club, época)** en `EPOCAS_CLUB`, y las decisiones
  propias se filtran con `d.club===E.club && d.anio===E.anio` (motor.js:601, coincidencia EXACTA).
  Cruzando ambas cosas: **solo 12 de los 84 tenían una decisión de su propio año. Los otros 72
  empezaban sin una sola línea sobre ese club en ese año.** Comprobado arrancando el juego:
  Palestino 1978 → `E.anio=1978`, 0 decisiones propias, 4 genéricas en la mesa. Esa es, literal,
  la vara que pide el autor: *"si me meto a Santiago Wanderers 2001, ¿veré cosas de ese año?"*.
- **Segundo hallazgo, dentro del primero.** En **11 de esas 84 épocas el año no se puede sostener**:
  si el club no jugó el Nacional de esa era, `nuevaPartida` redirige la liga y `E.anio` termina en
  2026 (medido: Temuco 2001, Cobreloa 2003/1981, Colchagua 1957, Magallanes 1933, Santiago Morning
  1942, Lota Schwager 1969, Rangers 1969, Linares 1956, Audax 2007, San Felipe 2009). Ahí una
  decisión marcada con ese año **no dispara nunca**. Pero `E.epocaHist` sí conserva el año real.
- **`js/data-epocas-alma.js` (nuevo).** Cada decisión de época lleva `anio` **y** `epoca`, y un wrap
  de `decisionesDisponibles` (flag `._epAlma`) la admite por `E.epocaHist`. Así sirve se caiga o no
  el año. Además van con `mes:1`: con `mes:2` quedaban retenidas en las ligas que arrancan en enero
  (medido en Cobreloa 2003 y Temuco 2001, que no la veían hasta febrero).
- **Cuatro arquetipos, sacados de leer las 72 épocas**: `gloria` (estás en el año del título),
  `ascenso` (recién llegaste, hay que afirmarse), `origen` (el logro es existir) y `ultimo` (es el
  último ciclo bueno y el club no lo sabe). El arquetipo pone la mecánica (efectos, grupos,
  desenlaces); cada entrada pone su contexto y sus 3 opciones. Orden fijo de opciones:
  0 apostar · 1 sostener · 2 resguardar la caja.
- **12 épocas escritas** (UCH 2011, UC 2019, PAL 1978, COQ 2025, HUA 2023, CBL 2003, LIM 2025,
  SW 2019, SW 1968, TEM 2001, DCO 2010, CLC 1957). **Quedan 60** — van con el mismo molde.
  `epocasHuerfanas()` audita cuántas faltan.
- **Integridad:** el ancla de cada decisión es lo que ya vive en `EPOCAS_CLUB[id]` (`anio`, `etq`,
  `dt`, `desc`), escrito y verificado antes que este archivo. **No se agrega ni un hecho histórico
  nuevo**; lo escrito es el dilema de dirigencia que sale de ese hecho. Hay test que verifica que
  cada entrada corresponde a una época real del repo.
- **Tests:** dev **301/301** (antes 288), incluido "las 12 salen en la mesa al arrancar su época" y
  el caso Temuco. Core **1047/1047**. `VERSION` la sube Grok. **No es 8.00.**

## 7.9016 · Las 60 épocas que faltaban de ALMA_EPOCA
Producción de contenido sobre el molde de 7.9015. Ni una línea de código nueva: solo datos.

- **`js/data-epocas-alma.js`:** 60 entradas nuevas en `ALMA_EPOCA` (llega a **72**). Cada una ancla
  en `EPOCAS_CLUB[club]` (`anio`, `etq`, `desc`, ya escritos antes) y arma el dilema de dirigencia
  sin agregar un hecho histórico nuevo — nada de frases en boca de personas reales, nada de nombres
  de jugadores inventados (se habla de puestos cuando hace falta).
- **Reparto por arquetipo:** 25 `gloria` (título, copa o subcampeonato), 32 `ascenso` (llega o vuelve
  a la categoría / se afirma), 2 `ultimo` (Magallanes 2023 y Provincial Osorno 1991: el propio `desc`
  ya insinúa que el ciclo es corto) y 1 `origen` (Deportes Linares 1956, se funda). 25 clubes chilenos,
  23 argentinos — 48 de las 60 son clubes chicos o de Segunda/Tercera A/ANFA/torneos de interior.
- **`epocasHuerfanas().length` pasó de 45 a 0.** Los 84 arranques (club, época) que ofrece
  `EPOCAS_CLUB` tienen ahora una decisión propia de su año.
- **Tests:** dev **301/301** (mismo número que 7.9015: el grupo "Épocas con alma" no agrega un check
  por entrada, valida el conjunto — y ahora valida 72, no 12). Core **1047/1047** intacto.
  `VERSION` la sube Grok. **No es 8.00.**

## 7.9017 · Auditoría de las 72 épocas: tres datos mal, uno era mío
Revisión del contenido que entró en 7.9016. No alcanza con que los tests pasen: había que
verificar que nadie inventara historia, que es la regla que más fácil se rompe sin que nada avise.

- **El error más grave era mío, de la 7.9015.** El texto de *Coquimbo campeón 2025* decía
  «una presión que en **La Portada** no se conocía». La Portada es el estadio de **Deportes
  La Serena** — la ciudad rival. Corregido a "en Coquimbo". El repo ya tenía el dato correcto
  (`est:"Estadio Municipal de Coquimbo"`); no lo miré cuando escribí esa línea.
- **Santiago Morning 1942** decía «el club más chico de **Independencia**». El ancla
  (`EPOCAS_CLUB.SMO`) no menciona esa comuna y el repo lo ubica en Santiago / La Pintana.
  Se quitó la afirmación geográfica y quedó «por una vez el más chico».
- **Concón National 2023** decía «el club **más antiguo de la zona**». El ancla solo dice
  "Fundado en 1914": el superlativo era agregado. Se quitó. ("más de un siglo" sí se sostiene:
  2023 − 1914 = 109 años.)
- **Test nuevo que caza esta clase de error**: ninguna época puede nombrar el estadio de OTRO
  club. Se compara contra el `est` real de cada club en todas las ligas del repo, usando solo
  nombres distintivos (2+ palabras, 10+ caracteres) para no confundir "Nacional" el estadio con
  "el Nacional" el torneo, ni "El Cobre" el estadio con el mineral. **Verificado a la inversa**:
  se reinyectó el error de La Portada y el test falla; se corrigió y pasa.
- Lo que se revisó y **está bien**: Villa Diamante (Lanús), Parque Patricios (Huracán), Alberdi
  (Belgrano), Barrio Jardín (Talleres), valle de Aconcagua (San Felipe), Santa Laura en
  Independencia (Unión Española), Florencio Varela (Defensa). Son hechos públicos y correctos.
  **Cero años inventados** en las 72 entradas.
- **Tests:** dev **303/303** (antes 301) · core **1047/1047**. `VERSION` sigue en `"7.9010"`:
  la sube Grok. **No es 8.00.**

## 7.9020 · Celular: la barra de arriba se desliza (Ajustes era inalcanzable) + orden de archivos
Medido con **Playwright a 390px reales**, no con headless a 500px — que es lo que venía usando y
por eso pasaban barridos que no debían pasar.

- **El bug que reportó el autor, con número.** A 390px la barra de arriba necesita
  `marca(101) + datos(298) + acciones(143) = 542px` dentro de un `#barra` de 390 con
  `overflow:hidden`. Resultado: **Cuenta (465px), Apoyar (513px) y ⚙️ Ajustes (561px) quedaban
  fuera de la pantalla y sin forma de llegar**, porque además `abrirMasMovil` excluye Ajustes a
  propósito "porque está en la barra". O sea: **Ajustes era inalcanzable en celular.**
  Ahora `#barra` es una cinta con `overflow-x:auto` y los chips dejan de aplastarse
  (`.bd{flex:0 0 auto}`). Verificado: se desliza y aparecen los tres botones.
- **Red de seguridad:** Ajustes y Cuenta entran también al menú «Más» del dock, a un toque.
- **Avisos que se salían.** Un toast largo llegaba a 469px (79 fuera del borde) y se apilaban
  hasta 7, tapando media pantalla. Ahora `#avisos` está acotado al viewport y hay tope de 3
  apilados (wrap de `aviso()`, que vive en `util.js` y es de Grok, así que no se editó).
  Verificado: 0 toasts fuera del borde.
- **Arreglada la suite de Grok, que estaba en rojo en `main`.** Su 7.9019 agregó `?v=7.9019` a los
  `<script src>` para romper caché, y sus propios asserts usaban regex anclados con `$`
  (`/data-planteles\.js$/`) → 1173/1175. Cambiados a `(\?|$)`. Es reparación de su intención, no
  reescritura; se lo dejé escrito.
- **Orden de archivos.** `GROK_CAZA.md` → **`ChatDeTrabajIA.md`** (pedido del autor), y se fusionó
  adentro el `ChatGrokClaude.md` que había quedado como canal paralelo partiendo la conversación
  en dos. Borrados 8 briefs ya consumidos: `GROK_PULIDO`, `GROK_SUPERPROMPT`, `GROK_PROMPTS`,
  `GROK_TAREAS`, `GROK_EPOCAS`, `PLAN_7.00`, `PLAN_7.10`, `CLAUDE_ESCRITORIO`. De 24 `.md` a 15.
  `CLAUDE.md` y `BRIEFING.md` apuntan al canal nuevo.
- **Tests:** core **1175/1175** · dev **303/303**. **No es 8.00.**

## 7.9021 · El modo desarrollador deja de ser solo trampas: nace el Doctor
Pedido del autor: *"todo lo que puedas añadirle al modo desarrollador, hazlo... comprobar que está
al nivel top que queremos llegar, que funcione bien el motor"*. Y además: **"es algo que quiero que
SIEMPRE hagas"** → quedó como **regla permanente en `CLAUDE.md`**: cada parche deja el doctor mejor
que como estaba, y todo chequeo hecho a mano se automatiza y se deja adentro.

- **`js/dev-doctor.js` (nuevo).** El panel dev tenía botones para HACER cosas (dar plata, lesionar,
  saltar año) y ninguno para COMPROBAR que el juego está sano. Ahora corre **12 chequeos** sobre la
  partida real, en cuatro áreas, y da un veredicto (sano / con detalles / roto).
- **Motor y tablas** — los invariantes que siempre tienen que cumplirse: `pj = pg+pe+pp`,
  `pts = pg×puntosVictoria + pe`, **GF de la liga = GC de la liga**, nadie atrasado 2+ fechas,
  la tabla ordenada respeta los puntos, el calendario sin huecos ni rivales fantasma.
- **Simulación** — corre temporadas completas **sobre una copia** (`clonarPartida`/`restaurarPartida`
  de Grok) y revisa el cierre; restaura sola. La partida del jugador no se toca (hay test que lo
  verifica). Mide también el tiempo por temporada y avisa si va lento.
- **Contenido** — cobertura por club, épocas huérfanas, cruces de estadio (el error "La Portada"),
  anacronismos del mundo de fondo. Son las auditorías que ya existían, ahora en un solo lugar.
- **Interfaz** — barre las 10 secciones buscando botones sin acción, paneles vacíos y desborde
  horizontal; y verifica que nada de la barra quede inalcanzable (el bug de 7.9020).
- **Dónde se usa:** pestaña **🩺 Doctor** en el editor de contenido y botón **"🩺 Revisar todo"**
  arriba del panel dev. Hay "Copiar informe" para pegarlo en `ChatDeTrabajIA.md`.
- **Se puede extender en una línea:** `devDoctorRegistrar({id, area, n, fn})`.
- **Lo que encontró en su primera corrida, y la corrección honesta.** Reportó "GF ≠ GC por 46
  goles" y "cerrar no avanzó el año" al simular temporadas. **Era un bug del doctor, no del motor**:
  llamaba a `cerrarTemporada()`, que hace `finDeTemporada()` y abre un **modal** — el año avanza
  recién cuando el jugador aprieta el botón, que es quien llama a `nuevoAnio()` → `reiniciarTabla()`.
  Desde un harness el estado queda a mitad de camino. Verificado por separado: jugando una
  temporada entera **GF=GC=655, diferencia 0**. Corregido para usar el camino sin UI, y quedó el
  comentario explicando la trampa. Ahora da **12/12 sano en 375 ms**, con 2 temporadas simuladas.
- **Dato que salió de paso:** la cobertura subió de **1 club rico a 35** (de 76), gracias a las 60
  épocas de 7.9016. El `pctRico` pasó de 1% a 46%.
- **Tests:** dev **321/321** (antes 303; incluyen que el doctor CAZA una tabla adulterada, no solo
  que aprueba) · core **1175/1175**. **No es 8.00.**

## 7.9022 · Las copas dejan de mentir por omisión + el avance rápido se ve
Dos tareas del autor sobre el carril UI. Verificado con Playwright a 390px reales — el
`--window-size` de chromium headless MIENTE (da 500px), Playwright respeta el viewport.

- **Bug A: las copas del país solo mostraban lo YA jugado.** Medido: panel "🌎 Copas del país"
  con 20 filas, las 20 con marcador, 0 con "—". Los sub-paneles "Grupo X" de Copa Chile/CONMEBOL
  dibujaban la tabla del grupo con CERO filas de partidos. Causa raíz (leída en `mundo.js`, sin
  tocarlo): Libertadores/Sudamericana guardan cada partido para siempre (`pack.partidos`); Copa
  Chile y Copa de la Liga NO — solo empujan al log compartido `E.mundo.pais`, que se poda a 40.
- **`js/copas-vivas.js` (nuevo).** Wrap sobre `mundoSimCopas` (flag `_cvivas`, hereda marcas
  anteriores) que copia los partidos nuevos de los 4 tipos de copa a un mapa propio por grupo
  (`g._real`, nunca se poda) ANTES de que `mundoTick` recorte el log. `copaGrupoFixture(torneo,
  letra)` arma la lista completa (jugado con marcador real + pendiente con "—"), usando
  `_rrGrupo(ids)` de `mundo.js` para el pareo determinista — se LEE, no se reinventa. Ojo con el
  bug que me comí yo: `_rrGrupo` devuelve RONDAS (cada una con 2 pares simultáneos), no pares
  sueltos — y buscar solo por `rivalId` asignaba el único resultado jugado a la ida Y a la vuelta
  (doble conteo); se arregló marcando cada entrada del calendario como "usada".
- **`js/ui.js`:** `panelCopasPais` suma "Cruces que vienen en el país" (hasta 6, con "—") y, si
  los grupos ya cerraron su fase, lo dice (`cop_sorteo_pendiente`: la fase eliminatoria del resto
  del país no está modelada). `panelCopas` suma "Resto del grupo" (los partidos de los otros 3
  clubes, sin repetir los tuyos que ya se ven arriba).
- **Bug B: avance rápido de varias temporadas — pedido del autor.** `avanzarRapido(true)` jugaba
  una temporada ENTERA de un tirón (hasta 400 fechas), bloqueando el hilo; el overlay solo podía
  repintar ENTRE temporadas. `avanzarRapidoLote()` (nueva, `js/ui.js`) hace lo mismo en lotes de 4
  fechas que ceden el hilo con `setTimeout` — mismo `E._bulkSim`, mismas condiciones de freno.
  `avanzarRapido()` queda intacto (lo siguen usando los botones de 1 fecha / 1 temporada).
- **`_simTextoProgreso(ctx)`:** una sola función arma el texto del overlay — la usa la pantalla
  real y el chequeo del Doctor, para que no haya dos versiones que se puedan desalinear. Ahora se
  ve fecha a fecha: *"Temporada 2 de 3 · 2027 · Colo-Colo · fecha 4/50 · posición 1° · último
  campeón: Colo-Colo (66 pts)"*. El campeón se captura de `tablaOrdenada()[0]` ANTES de
  `nuevoAnio()`→`reiniciarTabla()` (si no, se pierde). Cancelar sigue devolviendo al año de origen.
- **El Doctor crece (regla del repo):** 3 chequeos nuevos en área `interfaz` —
  `copas_proximos` (el país muestra lo que viene), `copas_grupo_partidos` (los grupos tienen su
  lista de partidos), `sim_progreso_visible` (el overlay puede mostrar fecha/posición/campeón y
  `avanzarRapidoLote` cede el hilo). Los tres se probaron al revés: rotos a propósito primero
  (devuelven `pobres`/`_real` vacíos, o pisando la función con una que no usa `setTimeout`),
  confirmado que el Doctor los caza, recién ahí quedaron.
- **Encontrado de paso, no arreglado (fuera de carril):** en el tema **insano**, a 390px hay 8px
  de desborde horizontal — verificado que existe igual en la versión sin este parche (7.9021), no
  es una regresión. Queda anotado para quien toque `css/temas.css`.
- **Tests:** dev **350/350** (antes 321, +29: grupos "Copas del país que se ven venir" y "Avance
  rápido que se ve"). Core **1175/1175** intacto. `VERSION` la sube Grok. **No es 8.00.**

## 7.9023 · Cambio de reglas fundacionales + análisis del estado con simulaciones
Parche de documentación y diagnóstico. No toca código de juego: corrige la constitución del
proyecto (que estaba mintiéndole a las tres IA) y deja medido el estado real.

### Las tres reglas que cambió el autor (22 sep 2026)
1. **El juego NO es satírico.** Decía "simulador satírico" en `CLAUDE.md`, `BRIEFING.md` y
   `ANALISIS.md`. Es **realista y crudo**: sobre en qué te podés convertir manejando poder y el
   costo personal de eso. Ante la duda entre un chiste y una verdad incómoda, va la verdad.
2. **Internet SÍ.** Se cae el "sin CDN". Fuentes, iconos y assets por CDN habilitados, con la
   condición de que sean **sin copyright** (MIT/OFL/Apache/CC0 o dominio público). El juego no
   lucra. **Pero** el jugador tiene que poder descargarse el estado y jugar offline: si se cae la
   red, el juego se degrada, no se rompe.
3. **"Nunca reconstruir" se cae.** Lo intocable es la IDEA, no el código: se puede reconstruir un
   sistema entero si está feo o no funciona, con plan y tests. Sigue prohibido tirar abajo lo que
   ya funciona solo por no haberlo escrito uno.

### Estado medido (batería de simulaciones, 6 clubes × 5 temporadas)
Corrida con el Doctor sobre Playwright. **Invariantes de motor limpios en 5 de 6 casos.**
Velocidad buena: 11–33 ms por temporada.

| Caso | Temp. | Invariantes | Hallazgo |
|---|---|---|---|
| Colo-Colo 2026 | 5 | ✅ | campeones variados (Everton, CC, Coquimbo, UC) |
| Colo-Colo 1991 | 5 | ✅ | gana 4 de 5: **dominancia excesiva en la era vieja** |
| Limache 2026 | 5 | ⚠️ | **"calendario infinito" en 2028 y 2029**; deuda 32.323; 159 ms/temp (5× lento) |
| Boca 2026 | 5 | ✅ | **caja 2.631.006** contra 97.163 de Colo-Colo: 27× |
| Riestra 2026 | 5 | ✅ | cae de 4° a 15°, coherente para club chico |
| Colchagua (Segunda) | 5 | ✅ | campeón y sube; llega a Primera en 4 años (muy rápido) |

**Los tres problemas reales que salieron:**
- **Calendario infinito** con Limache en 2028/2029 (el loop corta a las 250 vueltas). Afecta a
  clubes que cambian de categoría. Es el más grave.
- **Economía inflacionaria**: la caja sube sola en los 6 casos y nadie se funde salvo Limache.
  CC pasa de 21k a 97k sin esfuerzo; Boca a 2,6 millones. Sin riesgo económico no hay tensión, y
  la idea del juego es justamente manejar una institución.
- **Desbalance Chile/Argentina**: 27× de diferencia de caja entre ligas.

### Diagnóstico del penal/córner (pedido del autor)
Verificado con captura forzando el evento en un partido real: el penal es **un panel a la derecha
con tres botones de lista** (jugador · nivel), descolgado de la cancha, que está chica abajo a la
izquierda. No hay arco, ni arquero, ni decisión de dónde patear. **El momento más tenso del fútbol
es hoy un formulario.** El autor pidió reconstruirlo y coincido. Vive en `js/ui-partido.js`,
`js/partido.js` y `css/gol.css` — carril de Grok, coordinado en `ChatDeTrabajIA.md`.

- **Tests:** core **1175/1175** · dev **350/350** (Sonnet los subió de 321 en su 7.9022).

## 7.9025 · Revisión completa: dos bugs graves de raíz (calendario pegado y economía 100×)
Primera tanda con Opus 5.5. Revisión con la batería de simulaciones + el Doctor, persiguiendo cada
anomalía hasta la línea que la causa.

- **Calendario pegado para siempre (bug real, afectaba al jugador).** Un club en la B que llega a la
  **Liguilla de Ascenso** quedaba trabado: `avanzar()` procesaba semanas sin moverse, eternamente.
  Causa exacta: `LIGUILLA_B_FECHAS` pone la semifinal de ida el **15/11**, pero la fecha 30 regular
  de la B es el **16/11**. `_insertarYOrdenar` reordena todo el calendario por fecha y mete la
  semifinal ANTES de la fecha 30 ya jugada; `terminarPartido` hace un `E.idx++` ciego y aterriza
  en un partido jugado. Como solo `terminarPartido` avanza el índice, no se sale nunca.
  **Fix (red universal, sin tocar el motor):** el wrap de `terminarPartido` en `ui-jornada.js` salta
  los ya jugados (`_jorSaltarJugados`). Invariante: `E.idx` apunta siempre al primer compromiso sin
  jugar. Cubre esta inserción y cualquier otra mal fechada. **Causa raíz (las fechas) → Grok.**
  Nota: esto corrige lo que yo le había reportado a Grok como "calendario infinito de Limache" —
  verificado que NO era mi harness: el juego real hace lo mismo.
- **Economía: precios de entrada en la escala equivocada.** La popular de Boca costaba **360.000** y
  la preferencial **1.440.000** pesos; el Monumental, 2.218.400. Cada partido de local le dejaba a
  Boca ~51.700 contra ~480 de Colo-Colo (100×): el famoso "desbalance 27× de caja" no era balance,
  era un bug de unidades. Causa: `data-tarea-e.js` genera sectores para estadios sin datos propios
  con `aforo × 6,67`. Ahora se ancla a los precios chilenos documentados del repo (popular
  5.000–9.000, tribuna ×2, palco ×4). **Boca tras 1 temporada: de 512.925 a 13.713** (Colo-Colo:
  16.340). La fórmula de clonado de ligas tenía el mismo defecto más leve (palco de 112.320 para un
  club fuerte, cuando el más caro documentado es 45.000): corregida también.
- **Doctor +3 chequeos** (regla permanente): `idx_no_pegado` (el próximo partido no puede estar
  jugado, ni haber jugados después), `precios_entrada` (banda 2.000–80.000), `taquilla_escala`
  (una taquilla no puede valer más de 40 semanas de ingresos). **Los tres verificados AL REVÉS**:
  se reinyectó el bug y el doctor lo caza.
- **Batería final (6 clubes × 5 temporadas):** los 6 limpios, ningún calendario pegado (máximo 49
  vueltas, antes llegaba al tope de 250), 71–237 ms por 5 temporadas.
- **Queda abierto (diseño, no bug):** la caja **sigue subiendo sola** en todos los casos (Colo-Colo
  20k → 91k en 5 años sin hacer nada): la taquilla de una temporada (~19k) supera por mucho a la
  planilla. Y Colo-Colo 1991 gana 5 de 5. Es calibración — decisión del autor/Grok.
- **Tests:** dev **364/364** (antes 350) · core **1175/1175**. **No es 8.00.**

## 7.9026 · La plata vuelve a importar: tres arreglos de raíz + liguilla en su lugar
- **Liguilla de la B, causa raíz.** `_sembrarLlaveB` ahora corre la llave entera si su fecha cae
  antes del último partido ya programado (`_fechasTrasUltimo`), conservando la distancia ida-vuelta.
  Antes la semifinal (15/11) caía antes de la fecha 30 regular (16/11). Verificado en SW, CBL, UES:
  la liga termina el 16/11, la liguilla empieza el 19/11, **0 partidos fuera de orden**.
- **BUG: "Simular con este plan" se salteaba la semana entera.** `simularDesdeAvance` llamaba a
  `terminarPartido` y nunca a `procesarSemanaPostPartido`: sin sueldos, costos, decisiones, eventos
  ni ofertas por cada partido simulado. Dirigir sí la procesaba. Por eso la caja subía sola en
  partidas reales. Ahora las 4 salidas del modal de resultado pasan por `_salirSemanaSimulada`, que
  cierra la semana una sola vez por partido (guarda `_semanaOk`) y deja que un evento con decisión
  mande, igual que en dirigir. El avance rápido ya la procesaba (`procesarSemanaRapido`).
- **Calibración de taquilla (`FACTOR_TAQUILLA=0.22`, motor.js).** Un partido de local de Colo-Colo
  dejaba 818 = 2,2× su contrato de TV de todo el año; la taquilla de la temporada cubría 7× sus
  costos. Aplicado también al desglose por sector que muestra la UI (si no, la pantalla mentiría).
- **Resultado medido (5 temporadas, flujo real):** grandes de +15/18 mil por año a ~+3 mil; los
  chicos ahora se endeudan (Limache recién ascendido: deuda 1.248 → 9.217 sin nadie que lo maneje).
  La plata negativa pasa a deuda con 20% de recargo y sube el riesgo: la presión es real.
- **Queda como decisión de diseño:** los sueldos casi no escalan con el tamaño del club (Colo-Colo
  1.353/año, Limache 1.087: +25%) mientras la taquilla sí. Eso hace a los grandes demasiado rentables
  y a los chicos demasiado pobres. Arreglarlo es tocar sueldos del mercado.
- **Doctor +1:** `taquilla_vs_costos` (falla si la taquilla estimada de la temporada paga 3+ años de
  costos; antes daba 7,4×, ahora ~1,6×). **Tests:** dev **376/376** · core **1185/1185**.

## 7.9027 · El arco se reconstruye: penal, tiro libre y córner con arte de verdad
- **Causa del "muy feo" en celu:** el SVG usaba `preserveAspectRatio="xMidYMax slice"` en un
  escenario vertical: a 390px se veían ~160 de 360 unidades de ancho. **No se veían los palos**,
  la mira quedaba fuera de cuadro y el arquero se salía de la pantalla al tirarse. Ahora
  `_arcoMontarSvg` usa `meet` y `_arcoVista` ajusta el viewBox al escenario (en vertical acerca la
  cámara a 300 de ancho; lo que sobra es tribuna). El dedo se traduce con `getScreenCTM`
  (`_arcoPunto`), así que la mira cae donde tocás aunque cambie el encuadre. Se sacó el `rotateX`
  CSS (descuadraba el toque); la perspectiva va dibujada.
- **Arte nuevo, todo SVG propio (sin red, sin copyright ajeno):** figuras con proporción humana
  (`_figPersona`: piernas, short, camiseta con volumen, cuello, cabeza, pelo; 5 tonos de piel y
  pelo, con respeto), arquero ~80% del alto del arco, guantes, barrera de 4 con brazos cruzados,
  atacantes de espalda con número en el córner. Arco con red en perspectiva (fondo, laterales,
  techo; malla en patrón), palos con volumen, sombras en el pasto. Estadio: dos bandejas de
  hinchas con los colores del local, lienzos, publicidad "FUTBOLINI", focos, viñeta.
- **El arquero se tira de verdad** (`_animArq` → `_arqDestino` + `_arqPose`): gira desde la cadera,
  levanta los brazos y **su guante va a la pelota** (geometría exacta con `_arqGuanteLocal`). Si
  adivinó el lado pero es gol, queda a 18 unidades: se estiró y no llegó. La pelota se achica al
  alejarse y su sombra queda en el pasto. Tribuna que salta (más fuerte en el gol) y arquero que
  respira; ambos apagados en `body.perf` y `prefers-reduced-motion`.
- **¡Patear! apagado ahora explica:** "Tocá el arco para apuntar" (`arco_apunta`, neutro/en/pt).
- **Bug de paso:** la barrera y los cabeceadores saltaban con `style.transform` sobre el mismo
  `<g>` que tenía `transform="translate(...)"`: el salto borraba la posición. Ahora la clase va en
  un `<g>` interno.
- **Doctor +1:** `arco_arte` mide en DOM real: proporción del arquero, que la cámara no recorte,
  que el dedo use la matriz real, que el guante llegue (<12) cuando ataja y no toque (>10) cuando
  es gol. Verificado al revés (reinyectando `slice` y un brazo corto: falla). Ojo técnico: Chromium
  cachea `getCTM` si antes se llamó `getBBox`; por eso cada medición usa un SVG nuevo.
- **Tests:** dev **384/384** (+8: los 4 rincones, cámara, botón, i18n) · core **1185/1185**.
  `VERSION` al día (seguía en 7.9024).

## 7.9028 · Ajustes es una ventana, con el login por código al correo arriba
- **⚙️ abre una ventana** (`abrirAjustes`, modal `ventana-so`) en vez de reemplazar la pantalla del
  juego. También desde el menú Más (`irA("ajustes")`) y desde 👤 Cuenta cuando no hay nube.
  Se repinta sola cuando algo adentro llama `render()` (tema, login, respaldo): `render` queda
  envuelto con `_ajRepintar`, que conserva el scroll. `vistaAjustes(host)` pinta donde le digan;
  el camino viejo (`SEC="ajustes"` sin partida) sigue funcionando.
- **Bug encontrado al hacerlo:** dos envolturas (`dev-editor.js`, `pulido.js`) llamaban
  `orig()` sin argumentos y pintaban en `#vista`: la ventana salía **vacía** y los paneles
  aparecían detrás. Ahora pasan el `host`.
- **Cuenta arriba** (`panelCuentaNube`), con **"Código al correo" como pestaña por defecto** (sin
  clave). En la ventana no se roba el foco (en celu abría el teclado y saltaba al fondo).
  Textos: "Último respaldo" / "Todavía sin respaldo" con mayúscula.
- **Modo dev:** doctor `ajustes_ventana` (⚙️ abre ventana; `vistaAjustes` pinta adentro y NO toca
  `#vista`; la cuenta ofrece código). Verificado al revés (envoltura sin host → falla). Nuevo botón
  **✉️ Probar login por código** en 🩺 Doctor → `devProbarLoginCodigo()`: servidor simulado, pide
  código, comprueba la espera de 60 s, rechaza uno malo, entra con el bueno y restaura la sesión.
  No manda correos. (El servidor real no es alcanzable desde CI; el flujo real queda para probar
  con un correo de verdad.)
- **Tests:** dev **393/393** (+9) · core **1185/1185**.

## 7.9029 · Equilibrio de verdad: ser el jugador ya no te hace ganar, y la plata vuelve a apretar
Medido antes de tocar (herramientas que quedan en 🩺 Doctor), corregido de raíz, medido después.
- **BUG de fondo: el club que controlás tenía ventaja o castigo según su tamaño.** `fuerzaEquipo`
  usaba `nivel×0,68 + forma×0,16 + moral×0,10`: comprimía todo a ~70. Wanderers 1991 (tabla 50)
  jugaba como 69 (+19); la U 1991 +17,5; Colo-Colo 2026 (tabla 86) como 74 (−12). Con un chico eras
  grande; con un grande, del montón. Ahora la escala es 1:1 con el nivel (forma y moral como desvíos
  de 70), la misma de `fuerzaRival`. **Solo partidas nuevas** (`E._fuerzaV=2`); las guardadas siguen
  con la fórmula vieja para no cambiarles el juego de golpe.
- **Calibración del plantel** (`calibrarPlantelALaTabla`): al crear la partida se corre el nivel de
  todo el plantel por igual (tope ±15) para que tu once, con la táctica de arranque, rinda lo que la
  liga dice que es tu club. La jerarquía interna no cambia. Desde ese punto neutro, decidir bien suma.
- **El motor en vivo amplificaba diferencias** respecto del modelo con que la IA juega entre sí:
  hasta +0,7 pts/partido para el club del jugador cuando era más fuerte. Nueva sonda
  `devCalibrarMotor(n)` (motor vs `_golesSimulados` a igual diferencia). Corregido en la ENTRADA
  del partido, sin tocar su lógica: `MOTOR_AJUSTE={c:5,s:0.5}` acerca el rival efectivo a tu
  fuerza. Brecha medida ≈ 0 (±0,1) en CC, U, Audax y Limache.
- **Sueldos según el mercado del club** (`ajustarSueldosAlMercado`, `factorMercado`): la taquilla
  variaba 300× entre clubes y la planilla solo 2×. Ahora la planilla ronda el 64% de lo que el club
  puede ingresar (tope 0,7×–2,3×): un nivel 70 cobra más en Colo-Colo que en Limache. Los fichajes
  piden según TU mercado. **TV más pareja por división** (como el CDF): base 260 Primera, 150 B,
  60 Segunda, + prestigio×1,5.
- **Resultado (5 temporadas quieto, flujo real):** CC 1991 sale 2 veces campeón y siempre top 2
  (antes 5/5); La U 2026: 11°, 16°, 3°, 1°, 6°; Audax 15°, 10°, 4°, 7°, 3°; Limache abajo y
  endeudándose. Economía sin gestionar: de ~−300 (chicos) a ~+500/+800 (grandes). Antes: −750 a +2.300.
- **BUG del harness:** `devSimularYRevisar` no cerraba la semana tras cada partido (no cobraba
  sueldos ni costos): toda simulación "se hacía rica". Ahora llama a `procesarSemanaRapido`. Registra
  caja, deuda y posición por temporada. Falso positivo corregido: en ligas zonales la tabla trae las
  dos zonas a propósito.
- **Modo dev:** doctor `fuerza_calibrada`, `economia_escala`, `motor_vs_ia` (los tres verificados al
  revés). Botones nuevos en 🩺: **💰 Radiografía económica** (`devEconomiaClubes`) y **🎯 Calibrar
  motor vs IA**. El desborde de 390px ya no se reproduce en ninguna de las 13 secciones.
- **Tests:** dev **403/403** (+10) · core **1185/1185**.

## 7.9030 · Se juega sin internet de verdad (instalable como app)
- **`sw.js` (service worker, nuevo):** al instalarse lee `index.html` y guarda todos los archivos
  que nombra (la lista nunca queda vieja). Archivos propios: red primero, caché si no hay red
  (online nunca mezcla versiones). CDN (fuentes, 7.css): caché primero. La cuenta y el servidor
  (`/api`, Supabase, Railway) nunca se cachean. Cada `VERSION` nueva instala caché nueva y borra
  la vieja. **Probado:** con la red cortada, el juego recarga, crea partida y se juega (110 archivos).
- **`js/offline.js` (nuevo):** registra el SW (solo https/localhost; con `file://` no molesta),
  avisa cuando se cae o vuelve la red ("se degrada, no se rompe"), botón **📲 Instalar como app**
  y panel **📴 Jugar sin internet** en Ajustes con el estado real y **💾 Descargar mi partida**.
- **`manifest.webmanifest` + `img/icono.svg`**: ícono propio (esfera Aero con pelota, CC0).
- **BUG: los `?v=` de `index.html` seguían en 7.9024** durante 7.9025–7.9029: el navegador podía
  servir JS viejo tras cada parche. Ahora todos en 7.9030 y regla nueva en CLAUDE.md.
- **Doctor +1:** `offline_listo` (versiones calzan, manifiesto, offline.js, copia offline = versión
  actual). Verificado al revés en la suite (un `?v=` viejo → falla). i18n `off_*` en neutro/en/pt.
- **Tests:** dev **412/412** (+9) · core **1185/1185**.

## 7.9031 · El Calendario dice la verdad
- **BUG: la tabla de TU liga en el Calendario quedaba en 0 PJ / 0 pts** tras el avance rápido. Era
  una copia de `E.tabla` que solo se sincronizaba en `mundoTick`, y `mundoTick` se salta con
  `_bulkSim` (lo usa el avance rápido). Ahora `mundoFilasLiga` lee tu liga directo de `E.tabla`.
- **Repetición de cada partido** (tocás un partido jugado): el relato se lee entero (antes una caja
  con scroll propio de 220px escondía el final en celu, incluidos goles); las estadísticas de un
  partido simulado (todo en 0, posesión 50/50) ya no se muestran como si fueran reales
  (`statsReales`); la posesión dice "U. de Chile"/"Audax Italiano", no "Chile"/"Italiano".
- Con una ventana abierta en celu, los avisos (logros) van arriba: abajo tapaban **Cerrar**.
- **Doctor +1:** `calendario_vivo` (tu fila del Calendario = tabla real; la repetición filtra stats
  en cero). Verificado al revés. Roadmap §12 "historial de cada partido" marcado hecho.
- IDEAS.md limpio: lo "bloqueado" que ya estaba resuelto (login, B, Copa Chile) pasó a resuelto.
- **Tests:** dev **419/419** · core **1185/1185**.

## 7.9032 · Legibilidad sin perder el vidrio
- **Botones Aero:** el brillo superior (corte especular Vista) era blanco al 85% con texto blanco
  encima: "Ir al partido", "Entrenar fuerte…" casi no se leían. Ahora ~40% y sombra de texto firme;
  gris y amarillo (texto oscuro) conservan su brillo alto. El look Vista se mantiene.
- **Canal activo de la barra lateral (PC):** blanco sobre celeste → azul oscuro (contraste ≥ 4,5).
- **Descripciones de opciones** (`.op .req`) ya no van en monoespaciada: la mono queda para datos.
- **Logo de la portada:** el degradé con text-shadow se veía gris sucio; ahora drop-shadow nítido.
- **Doctor +1:** `legibilidad_ui` (brillo vs texto blanco en botones, contraste del canal activo,
  frases sin mono). Verificado al revés (brillo al 85% → falla). **Tests:** dev 421/421 · core 1185/1185.

## 7.9033 · El juego tiene vida (y tres "bugs de mierda" menos)
- **Retrato del DT que envejece** (`js/retrato.js`, nuevo): SVG propio. La edad y los años en el
  cargo traen canas y arrugas; el estrés (bienestar bajo, rachas sin ganar, riesgo, desfalco) trae
  ojeras, ceño, barba de días, gota de sudor y la sonrisa que se apaga. Corbata con los colores del
  club. Debajo, **el espejo** dice la verdad incómoda ("Dormís mal. En la casa ya no preguntan cómo
  te fue."), con género respetado. Es el avatar por defecto; el orbe azul viejo migra al retrato
  (tocándolo se vuelve a los orbes MSN). En celu el retrato va arriba y el formulario respira.
  BUG de paso: una migración vieja convertía cualquier avatar desconocido en orbe azul.
- **La plata se siente** (`js/vida-ui.js`, nuevo): cuando cambian caja, deuda o bolsillo, el número
  cuenta hasta el valor nuevo, destella verde/rojo (deuda que sube = rojo) y aparece el delta
  ("−$300 M"). Sobrevive a repintados de la barra; en modo liviano se ve fijo, sin animar.
- **Bugs visibles:** la línea de historia salía desordenada (1994 después de 2011) → orden
  cronológico; "En la tabla va 1°… Todavía no jugó esta temporada" (contradicción) → si ya jugó,
  "Primera vez que se cruzan"; el 💡 de las metas se montaba sobre "En camino/Cumplido".
- **Doctor +1:** `vida_visible` (el retrato cambia con el estrés, avatar válido, barra anima, historia
  en orden). **Tests:** dev **430/430** (+9) · core **1185/1185**.

## 7.9034 · Celu prolijo: lo que se veía como "bug de mierda"
- **Ventanas del celu a su medida.** Desde 7.9016 toda ventana se forzaba a 92% de alto (para
  asegurar el scroll): una decisión corta dejaba medio celular vacío. Ahora alto según contenido
  (tope 92%, el scroll sigue igual) y anclada abajo, como hoja al pulgar.
- **En el partido, en celu, ya no aparecen las pestañas de PC** ("Escritorio · Institución ·
  Finanzas" cortadas arriba). Para salir sigue el escudo (va al Escritorio, partido en pausa).
- **Textos:** "infiltrar al Charles Aránguiz" → "infiltrar a Charles Aránguiz" (`resolverTokens`
  saca el artículo delante de un nombre completo, en todas las decisiones y eventos). "Él elegiría
  esta" → "Tu ayudante elegiría esta" (neutro/en/pt).
- **Doctor +1:** `celu_prolijo` (ventana corta < 60% de la pantalla, sin pestañas en el partido,
  sin artículo + nombre completo). Verificado al revés a 390px. **Tests:** dev 433/433 · core 1185/1185.

## 7.9035 · Un solo universo: el país que ves es el que se juega
**Archivos:** `js/mundo.js` (núcleo reconstruido), `js/data-formato2026.js`, `js/data-32.js`, `js/data-b2026.js`, `js/copas-vivas.js`, `js/partido.js`, `js/ui.js`, `js/data-2006.js`, `js/liga-registrar.js`, `js/dev-doctor.js`, `js/idiomas.js`, `css/pulido.css`, `js/util.js`, `index.html`, `test/pruebas_dev.js`
- **El bug (reportado jugando con Rangers):** había DOS universos. El Calendario simulaba "el país" con
  las listas de 2026 y resultados sueltos; las copas del jugador calculaban grupos y rivales con OTRA
  estimación. Por eso: Wanderers y Cobreloa subían y el Calendario los mostraba de nuevo en la B; la
  liguilla de la B no se jugaba si no eras vos (subía el 2° sin jugar); la Copa de la Liga decía 0 PJ.
- **Ahora hay un registro:** ligas con la composición vigente (`E.ligaMod`), Copa Chile y Copa de la
  Liga con UN sorteo (real 2026; desde 2027 lo sortea el juego) que usan el país y tu calendario, cada
  partido se juega una vez y se guarda (`g.res`), tus partidos entran al mismo registro.
- **Cuadros de verdad:** octavos → final de Copa Chile, semis → final de Copa de la Liga y liguilla de
  la B completa (cuartos 3°–8°, 4°–7°, 5°–6°; el 2° espera al peor que pase; final ida y vuelta con
  alargue). Tu rival es el que ganó su llave. **El que sube es el que gana la liguilla.** Las
  divisiones que no juegas ordenan su ascenso/descenso por SU tabla, no por fuerza + azar.
- **Marcador global:** la tanda ahora mira el global de la llave (antes Copa de la Liga y la liguilla
  miraban solo la vuelta). Después del alargue ya no se corta sin tanda si el global sigue igual.
  Liguilla y Copa de la Liga van a penales sin alargue; la final de la liguilla sí tiene alargue.
- **Cada partida tiene su campeonato:** semilla del país por partida (`E.mundoSemilla`). Dentro de tu
  partida todo es reproducible; entre partidas, no se repite la misma Primera.
- **Partidas viejas:** se migran solas (registro nuevo + tus copas re-anotadas).
- Calendario: pestañas Copa Chile / Copa de la Liga muestran el **cuadro**; Primera B muestra el de la
  liguilla (ida, vuelta, global, penales/alargue; tu llave marcada).
- **Partido salteado (bug real, lo cazó el test nuevo):** al clasificar a una llave DURANTE el cierre de
  un partido, `_insertarYOrdenar` movía el puntero al próximo sin jugar y `terminarPartido` hacía idx++:
  se salteaba un partido entero (quedaba sin jugar para siempre). Pasaba con Copa de la Liga, Supercopa
  y la liguilla desde antes. Ahora hay una sola regla de puntero para todas las copas.
- Simular VARIAS temporadas ya no se frena por una crisis: se delega como las decisiones (anotada).
- "Calibrar motor vs IA" usa azar sembrado: el mismo estado da el mismo número (antes oscilaba ±0,2 y
  el chequeo fallaba solo). Destapó un sesgo real con Coquimbo (+0,5 pts/partido): queda para el motor.
- Wraps de `data-2006` y `liga-registrar` ahora heredan las marcas de los de abajo (se perdía `._uni`).
- **Doctor +5:** `universo_ligas`, `universo_copas_jugador`, `universo_liguilla`, `llave_global`,
  `calendario_sin_saltos` — cada uno verificado al revés. **Tests:** dev **466/466** (+33) · core **1185/1185**.

## 7.9036 · Todos los rivales con nombre (chao "el 1 de NUB")
**Archivos:** `js/data-plantel.js`, `js/data-996.js`, `js/partido.js`, `js/ui.js`, `js/idiomas.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`, tests
- **El bug (jugando con Rangers):** el "Once probable" de Ñublense decía "el 1 de NUB" y en el partido
  la UdeC salía "el 7 de…". Causa: el buscador de club del rival (`idClubDe`) miraba SOLO tu liga, así
  que un rival de otra división (Copa Chile, liguilla) no se encontraba y caía al relleno. Además el
  partido le pasaba el nombre largo en vez del id.
- Ahora se busca en todos los clubes conocidos, y el partido pasa el id. Revisado con todos los
  clubes (87) y todos los partidos de 8 partidas (Primera, B, Segunda, Argentina, 1991, 2006).
- **Extranjeros y años sin plantel documentado:** once del juego con nombres comunes del país
  (Colombia, Brasil, Perú, Uruguay, Ecuador, Paraguay, Bolivia, Venezuela, Argentina, Serbia), sin
  apellidos repetidos. En el "Once probable" se aclara: sin ● = jugador del juego, no real.
- **Doctor +1:** `rivales_con_nombre` (revisa el once de cada rival de tu calendario), verificado al
  revés. Test core de 2006 actualizado al pedido nuevo. **Tests:** dev **474/474** · core **1185/1185**.

## 7.9037 · Menos lag: fondo quieto, penal que no crece, calibrar sin congelar
**Archivos:** `css/pulido.css`, `css/gol.css`, `js/ui-partido.js`, `js/mundo.js`, `js/data-escudos.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`, tests
- **Lag en PC:** con el modo liviano apagado el Escritorio tenía 62 animaciones infinitas; el fondo aurora
  (blur grande + mezcla de color) y las burbujas se movían detrás de 12 paneles de vidrio, que se
  re-desenfocaban en cada cuadro. Dentro del juego el fondo queda quieto (mismo dibujo); en reposo: 0
  animaciones. Las barras brillan al aparecer, no para siempre.
- **El penal crecía solo en PC** (~1 px cada 250 ms): el escenario seguía al dibujo y el dibujo al
  escenario. Ahora el alto sale del ancho y se ignoran re-escalas mínimas.
- **"Calibrar motor vs IA" congelaba:** clonaba el juego entero antes de cada uno de 1.500 partidos. Ahora
  guarda solo lo que un partido toca (≈10× más rápido), corre por tandas con progreso y cancelar, y da
  el mismo número para el mismo estado.
- **Calendario:** en el resumen, tu liga abierta; las otras ligas y las copas plegadas (se dibujan al
  abrir): ~2.400 → ~1.000 nodos. Escudos que fallan una vez (sin internet) van directo al dibujo.
- **Doctor +1:** `rendimiento_ui`, verificado al revés. **Tests:** dev 479/479 · core 1185/1185.

## 7.9038 · El scroll se queda donde estabas (y el relato no se pierde)
**Archivos:** `js/ui.js`, `js/ui-partido.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`, tests
- **"Apretar cualquier cosa me manda arriba":** cada acción repintaba la sección entera; al vaciarla la página
  se achicaba y el navegador llevaba el scroll a 0. Ahora `render()` sostiene el alto mientras repinta y vuelve
  a tu posición. Cambiar de sección sí empieza arriba; volver a apretar la misma, no. Borrar una partida en
  Ajustes tampoco te sube.
- **Partido:** Pausa, velocidad, Cancha ON/OFF, Plan y auto-pausa repintaban todo y el relato salía de la vista.
  Ahora la vista queda anclada al relato (mismo lugar en pantalla aunque aparezca o se esconda la cancha) y se
  conserva el scroll interno del relato. Probado a 1280 y 390 px.
- **Doctor +1:** `scroll_estable` (prueba en vivo), verificado al revés. **Tests:** dev 482/482 · core 1185/1185.

## 7.9039 · Pantallas limpias: un botón por cosa, Escritorio compacto
**Archivos:** `js/ui.js`, `js/ventanas.js`, `js/util.js`, `js/pulido.js`, `js/idiomas.js`, `js/dev-doctor.js`, `css/pulido.css`, `css/movil.css`, `index.html`, tests
- **Una sola 🔔:** Avisos era sección del menú, campana flotante y botón de la barra. Queda la de la barra (también
  en el celu); abre el historial ordenado (lo que pide respuesta arriba).
- **Escritorio:** sin "Ir al partido" (era el mismo Jugar de la barra/dock); las metas se mudaron a Institución
  (arriba igual avisa la que está en riesgo); decisiones: 5 a la vista (urgentes primero) y el resto plegado;
  3 noticias de la semana + "Ver todo en Avisos". PC: 4.500 → 2.900 px de alto.
- **Finanzas** sin el panel que solo llevaba a Estadio. **Plantel** sin "Ir a la previa / pizarra".
- **Charla con el capitán** se mudó de Redes a Plantel, nombra al capitán, muestra cuánto movió la moral y es
  **una por semana** (antes se repetía sin fin y subía la moral gratis).
- **Informe del rival:** cuesta $1 M (≈ US$1.000), no gratis. **Plata chica** se lee en pesos: $950.000, $1,4 M.
- **Ventanas:** minimizar cierra como la X (antes dejaba "Empezar en 2026" flotando solo); maximizar agranda de verdad.
- Test de calibración corregido: 7.9037 decía "mismo número"; es estable, no idéntico.
- **Doctor +1:** `ui_sin_duplicados`, verificado al revés. **Tests:** dev 489/489 · core 1185/1185.

## 7.9040 · El ayudante hace (y te cuenta qué hizo y por qué)
**Archivos:** `js/ayudante.js` (nuevo), `js/ui.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`, tests
- **Pedido del autor:** el ayudante tenía que hacer, no preguntar. Antes diagnosticaba ("Caja flaca", "Camarín
  cortado") y te mandaba a buscar el botón. Ahora, en su panel del Escritorio, **"Lo hago yo"**: cada problema
  con su acción, el **porqué** (para aprender) y, después, **qué hizo con números**:
  resolver las decisiones pendientes (elige la de mejor puntaje que se puede pagar, y dice cómo salió cada una),
  charla con el capitán en el tono correcto, semana suave para los cansados, rearmar un once manual con
  lesionados, bajar entradas si la hinchada se va, delegar la caja al Tesorero. "Haz todo lo seguro" de una.
  Queda un registro de lo último que hizo.
- **Tesorero con riesgo** (Finanzas): Prudente (6 semanas de gastos de colchón, casi todo el excedente a deuda),
  Medio (4 / mitad), Agresivo (2 / poco a deuda: caja para fichar, pero un mes malo te deja sin sueldos). Cada
  semana deja su informe de qué hizo. El colchón se mide en semanas de gastos reales del club.
- **Doctor +1:** `ayudante_hace` (cada acción ofrecida cambia algo de verdad y explica por qué), verificado al
  revés. **Tests:** dev 504/504 · core 1185/1185.

## 7.9041 · Syntergia: el piloto automático
**Archivos:** `js/ayudante.js`, `css/pulido.css`, `js/util.js`, `index.html`, tests
- Pedido del autor: un piloto automático al que se le entrega todo, llamado **Syntergia** (la IA del club).
  Interruptor en el panel del Ayudante. Encendida, cada semana hace todo lo que el ayudante ofrece (lo seguro y
  lo que cuesta) y firma un informe ("🤖 Syntergia · semana N"). Apagarla devuelve el control al tiro. No actúa
  en las simulaciones masivas. **Tests:** dev 509/509 · core 1185/1185.

### 7.9042 — marcadores creíbles y un VAR que deja gritar
**Archivos:** `js/partido.js`, `js/ui-partido.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- Medido antes: ~4 goles por partido, 16–23 % de empates y 9–13 % de goleadas por 4+. Ahora 2,5–2,8 goles,
  21–29 % de empates y 1–5 % de goleadas (300 partidos por club). Las perillas quedaron juntas en `MOTOR_GOL`.
- Los córners metían gol en el 10–30 % de los centros y solo a favor del jugador (de ahí el sesgo pro-jugador).
  Ahora 2–11 %.
- Con 3 de ventaja el que gana afloja. Tu equipo sigue a fondo solo si el plan es ofensivo. El rival sigue
  castigándote si tu equipo quedó expuesto (riesgo/exposición altos). La goleada existe, pero la fabrica un
  mal plan que no se corrige.
- VAR: ya no frena cada gol. Revisa ~14 % de los goles y ~35 % de los penales (`VAR_REVISION`). Cuando revisa,
  tarda ~5 s con etapas ("trazan la línea…") y anula más seguido: la duda es real.
- Doctor `motor_goles`: simula 120 partidos de tu liga sin tocar tu partida y exige un promedio de 2,0–3,3
  goles, 15 %+ de empates y un máximo de 8 % de goleadas. También vigila que el VAR no revise todo y que los
  córners no sean penales. Verificado al revés: con los valores viejos da 4 problemas.
  **Tests:** dev 509/509 · core 1185/1185.

### 7.9043 — decisiones en vivo que pesan, barras que se entienden, la barra canta
**Archivos:** `js/partido.js`, `js/ui-partido.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`, `test/pruebas_dev.js`
- **Correcciones:** antes "tirarse encima" casi no hacía nada, porque el riesgo restaba del mismo lado que el
  ataque. Ahora el riesgo abre el partido (+llegadas propias, bastantes más del rival) y pedir orden cierra de
  verdad (`P.cierre`). Además, `MOMENTO_PESO` 1,6. Medido del 60' al 90' (`devMedirCorreccion`):
  - ir a buscarlo: +20–34 % de goles a favor y +8–12 % en contra;
  - cerrarse: −16–26 % de goles en contra.
- **Alternativas:** 6 por momento (antes 4). Cada una muestra chips de qué hace (`efectoLegible`), por ejemplo
  "más llegadas", "quedas expuesto de contra", "cansa mucho". Las teclas van del 1 al 6.
- **Plop:** dice qué pide la gente y marca con 📣 las opciones que lo cumplen. Se explica qué pasa si le haces
  caso. La presión con riesgo ya no cuenta como "paciencia".
- **Barras de apoyo:** ahora tienen efecto chico y visible (`efectoApoyo`). Hinchada alta empuja; plantel alto
  aguanta y bajo se desarma; el criterio escala cuánto pesan tus correcciones (0,85× a 1,2×). Cada barra dice
  qué está haciendo, y hay un desplegable "¿Qué son estas barras?".
- **Botón «📣 Arengar a la barra»:** una vez por partido, +ánimo, empujón y +1 de hinchada (`arengarBarra`).
- Quitado el aviso "Ya retocaste N veces".
- **Goles de pelota parada:** la trivia acertada ya no da gol en el 20–42 % de los casos (ahora 5–12 %). El
  tiro libre directo del especialista baja de 16–30 % a 4–16 %. El minijuego de córner usa la banda de
  `MOTOR_GOL`.
- **Doctor `correcciones_pesan`:** determinista, mide `peligro()` antes y después de cada una de las 32
  consignas. También vigila las barras y el botón de la barra. Al revés, con el modelo viejo, da 7 problemas.
  **Tests:** dev 516/516 · core 1185/1185.

### 7.9044 — el gol se festeja (el tuyo), el del rival no molesta; canal y árbitro coherentes
**Archivos:** `js/ui-partido.js`, `css/gol.css`, `js/data-32.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- **Bug de fondo:** en modo liviano, que se autoenciende en celulares de 4 núcleos o menos, la regla global
  `body.perf *{animation-duration:.001s}` hacía terminar el festejo en opacidad 0 al instante. En muchos
  celulares el gol era un parpadeo invisible. Ahora el fundido se exime.
- **Gol propio:** festejo completo de ~3,3 s (1,6 s en liviano) con autor, tipo (cabeza/penal/tiro libre),
  asistencia, minuto y marcador. El reloj espera (`P._celHasta`, un plazo y no una bandera: si guardas a
  mitad del festejo no queda trabado). El confeti solo mueve `transform`, y el overlay tiene `contain:strict`.
- **Gol rival:** zócalo liviano arriba (`.gol-toast`, 2,2 s). No tapa la pantalla ni frena el partido.
- **Canal de TV por época:**
  - hasta 1994, TV abierta;
  - 1995–2002, abierta o solo radio y resumen;
  - 2003–2018, CDF Básico/Premium;
  - desde 2019, TNT Sports;
  - Libertadores/Sudamericana: Fox Sports hasta 2018 y ESPN después;
  - amistoso: "Sin TV".

  El texto nombra el torneo y le habla al jugador. La asignación de señales es aproximada.
- **Árbitro casero:** el chip dice si hoy te favorece o juega en tu contra.
- **Doctor `gol_se_ve`** (verificado al revés: sin la exención, el festejo dura 1 ms) y **`canal_coherente`**
  (al revés, con TNT en todas las épocas, da 10 problemas).
  **Tests:** dev 516/516 · core 1185/1185.

### 7.9045 — gráfico de dominio al final del partido, con qué mejorar
**Archivos:** `js/partido.js`, `js/ui-partido.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`, `test/pruebas_dev.js`
- **Registro:** `registrarDominio` guarda un tramo por tick (~30 por partido). El valor es
  (peligro propio − rival) / total. `marcarDominioEvento` mueve la aguja con lo que pasó en el tick
  (remates, atajadas, córners, goles). Así la curva muestra los momentos del partido, no solo la diferencia
  de planteles.
- **Gráfico en el cierre:** arriba verde (mandaste tú), abajo rojo (mandó el rival). Muestra el descanso,
  los goles como pelotas en HTML (en el SVG estirado se deformaban) y la escala es automática. Incluye una
  explicación ("no es la posesión") y el % total del peligro.
- **"Para la próxima":** 1 a 3 consejos (`consejosPartido`) que dicen qué mejorar, no qué hiciste mal. Temas:
  arranque, cansancio al final, convertir el dominio, competir contra un rival superior, desnivelar un
  partido parejo, usar el criterio.
- `part.dom` queda guardado en el partido, para volver a verlo.
- **Doctor `dominio_final`:** exige 15+ tramos, curva con rango (no plana) y consejos que empiecen con
  "Para…". Al revés: sin eventos, la curva es plana; sin registro, faltan tramos.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9046 — los cuartos de la liguilla se ven en vivo
**Archivos:** `js/ui-jornada.js`, `js/data-formato2026.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`
- Pedido del autor: ver los cuartos antes de la semi. Antes, las llaves ajenas se resolvían de un golpe y
  solo llegaba un aviso.
- **`llavesEnVivo()`:** las vueltas se juegan al mismo tiempo delante tuyo, con reloj de 0' a 90', goles en su
  minuto (deterministas, salen del resultado real de la llave), global que se mueve, "Pasa X" con alargue o
  penales, "Pasan: …" y "👉 Tu rival en la semifinal". Botón para saltar a los resultados. En modo liviano va
  directo al final.
- **`marcarLlavesParaVer(tor, ronda)`:** se llama cuando esperas en semis (2° de la regular) y cuando pasas
  una ronda. El escritorio muestra arriba el panel "Liguilla · Cuartos · se jugaron" con "▶ Ver en vivo".
  Una vez visto, queda el resumen con "↻ Volver a verlos" hasta que juegas tu partido.
- **Doctor `llaves_en_vivo`:** si tu próximo partido es de la liguilla y la ronda anterior tuvo llaves ajenas,
  exige que se puedan ver. Al revés, sin la marca, falla. Probado con Rangers forzado a 2° de la B.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9047 — cancha cenital reconstruida y repetición de cada gol
**Archivos:** `js/cancha.js` (reescrito), `js/ui.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`
- Pedido del autor: cancha cenital realista estilo FIFA/flash, que entre en PC, liviana en celular, sin lag
  ni bugs. `cancha.js` se reconstruyó; la API se mantiene: `montarCancha`, `detenerCancha`, `_cvSeed`,
  `_cvSt` con los campos del penal, `_cvSize` 105×68.
- **Dibujo:** vectorial y nítido (antes, pixel-art de un buffer de 200 px). El césped cortado a franjas y las
  medidas reales (área de 16,5 m, área chica, arcos del penal, córners, arcos con red) se pintan una vez por
  tamaño (`_cvFondo`); cada cuadro solo mueve jugadores y pelota. Medido: 0,09 ms por cuadro y la página a
  60 cps.
- **Jugadores:** fichas redondas con sombra, el color del club (el rival usa alternativa si choca), arqueros
  de otro color, número en PC y anillo en el que tiene la pelota. Tu formación real (4-3-3, 5-3-2…) se ve en
  la cancha. Nadie se para encima de otro (`_cvSeparar`).
- **Juego:** la pelota tiene dueño y viaja con pases (con intercepciones según el dominio del motor), remates
  que ataja el arquero o salen, presión del más cercano, y bloques que acompañan la pelota. Hay velocidad
  tope: se acabó el tiriteo.
- **Repetición:** cada gol muestra la jugada que termina en la red (pase, centro, remate, red que tiembla),
  con el cartel "REPETICIÓN · autor minuto". Después viene el saque del medio. El gol rival es más corto.
- **Tamaño:** en PC el alto tiene tope y el ancho acompaña, sin estirarse. En celular usa el ancho completo.
  Va a 30 cps en modo liviano y se pausa si la pestaña no se ve.
- **Calendario → repetición:** "▶ Ver el gol" en cada gol (`cvRepeticionGol`).
- **Doctor `cancha_cenital`:** exige proporción 105×68, costo menor a 4 ms por cuadro, que la repetición
  termine con la pelota en la red y que no haya jugadores superpuestos. Al revés, con una cancha aplastada,
  falla.
- **Doctor `motor_goles`:** pasa a 200 partidos con topes con margen, porque con 120 el ruido cruzaba los topes
  (medido: goleadas 1,7–8,3 % en 12 corridas). El motor viejo sigue fallando por lejos.
  **Tests:** dev 519/519 (3 corridas seguidas) · core 1185/1185.

### 7.9048 — decisiones con calendario real y voto ANFP que pesa
**Archivos:** `js/calendario-real.js` (nuevo, antes de `ayudante.js`), `js/ui-partido.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`
- Pedido del autor: las decisiones de días y horarios dependen del calendario ("bajar precios solo si el
  partido realmente es domingo"), y el voto ANFP condiciona de verdad el fixture.
- **"domingo":** en decisiones (vía `resolverTokens`) y en arcos (vía `capituloActivo`) pasa a ser el día real
  de tu próximo partido de local. Ejemplo: "¿Sábado o lunes a las 21?". "Juan Domingo" no se toca.
- **Efectos reales (`efectoCalendario`):**
  - "entrada barata" o "precios bajos": ese partido tiene la entrada al 70 % y +15 % de gente (`part.promo`,
    que la taquilla lee);
  - "horario de televisión": el partido se mueve al lunes 21:00 si el calendario lo permite (−15 % de gente);
  - el aviso dice qué partido quedó tocado.
- **Voto en la ANFP** (decisión fija y la procedural "Consejo de Presidentes"):
  - si ganas con los grandes, el próximo de local va en horario estelar (+8 % de gente);
  - si te castigan, el de local va a las 15:00 (−18 %) y la visita es un "viaje de castigo" (el equipo llega
    cansado);
  - la decisión dice qué partidos quedaron tocados.
- **Condiciones:** la TV solo pide mover un partido de fin de semana; "El fixture te dejó un viaje imposible"
  solo aparece si hay una visita con 4 días o menos al partido siguiente, y lo nombra con días y rivales
  (`{FX_TRAMO}`); la votación, solo con fixture por delante.
- **Previa:** muestra el día de la semana, la hora y el chip "🗓/🚌 motivo".
- **Doctor `calendario_decisiones`:** al revés, sin reemplazo de día y sin efecto del voto, da 2 problemas.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9049 — noticias de tu club y de tus rivales, sin notas de desarrollo
**Archivos:** `js/noticias-relevantes.js` (nuevo, antes de `ayudante.js`), `js/data-voz-76.js`, `js/data-historico.js`, `js/data-tarea-e.js`, `js/data-rigor-801.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- Pedido del autor: "Osorno ya estuvo en Primera… Hecho de tabla, no de leyenda" le salía a Rangers, sin
  sentido y con un tono raro. Las noticias tienen que ser de tu club o de rivales relevantes.
- **Fuera:** tres "noticias" que eran notas de desarrollo ("La tabla de arriba se mueve", "El ayudante no es
  un tutorial", "Argentina también tiene tabla").
- **Con condición:**
  - Osorno y Morning, solo si ese club está en tu liga o viene en tus próximos 3 partidos;
  - la Segunda por zonas, solo si juegas la Segunda;
  - la deuda, solo si hay deuda;
  - el chiste del VAR, desde 2018.
- **Tono:** "Hecho de tabla" desaparece de todos lados.
- **Noticias del país (`mundoArmarNoticias`):** goleadas y chistes de la fecha solo si juega alguien de tu
  liga o un próximo rival (`idsRelevantes`). La Copa Chile muestra tu grupo, no uno cualquiera.
- **Doctor `noticias_relevantes`:** recorre 14 semanas de titulares y las noticias del país. Al revés, con
  Osorno forzado y una nota de desarrollo, da 2 problemas.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9050 — Institución con topes de verdad
**Archivos:** `js/barra.js`, `js/ui.js`, `js/motor.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- Pedido del autor: la mesa de la barra dejaba cerrar un 4° pacto con 3/3 ("¿se mide en todo el juego?"), y
  había acciones repetibles sin fin.
- **Pactos:**
  - duran la temporada: al cambiar el año vencen (`p.vencido`), no se rompen;
  - tope duro de 3 en `pactar()`, no solo en el botón;
  - "no vender al ídolo" y "no rematar el plantel" son la misma promesa, así que un cambio de ídolo ya no
    abre un pacto nuevo;
  - la mesa lo explica.
- **Jugadas de poder:** cada una, una vez por temporada.
- **Estatutos:** cada categoría se cambia una vez por temporada (antes se podía ir y volver sin fin).
- **Soplo anónimo:** uno cada 4 fechas. Se revisa en `aplicarInteraccion` antes de cobrar.
- **Doctor `institucion_limites`:** mide el comportamiento real (intenta 5 pactos, cambia el año, compra dos
  soplos). Al revés, con el `pactar` viejo, falla.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9051 — Finanzas con montos reales: el CM tiene sueldo, la campaña cuesta lo que cuesta
**Archivos:** `js/motor.js`, `js/ui.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- Pedido del autor: el CM tiene que costar poco de entrada y tener sueldo como gasto recurrente, con números
  chicos y reales.
- **CM:**
  - contratación de 1,5 M más 1,2 M de sueldo al mes, en pesos de la época (`inflacionEra`; en 2026 da
    2,1 M y 1,7 M al mes);
  - el sueldo entra en `egresosAnuales().cm` y en `costoSemanal`, con su línea en el flujo de caja;
  - se puede despedir;
  - antes de 2010 se llama "Encargado de comunicaciones".
- **Campaña de marketing:** baja de 250 M a 45 M (63 M en pesos de 2026).
- `costoSemanal` conserva decimales: los sueldos chicos ya no desaparecen en el redondeo.
- **Bolsa:** revisada. Funciona: se mueve cada semana y tras cada partido, y paga dividendos al cierre.
- **Doctor `finanzas_realistas`:** el CM sube el costo semanal y tiene sueldo creíble; la acción registra la
  semana y se mueve con un triunfo; comprar y vender al mismo precio devuelve lo invertido.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9052 — Plantel: charlas con memoria, "hablar con todos", renovar arreglado, química por continuidad
**Archivos:** `js/ui.js`, `js/ui-partido.js`, `js/partido.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- **Bug:** "Renovar" cobraba de `E.fin.caja`, que no existe, así que el botón se rompía. Ahora cobra de la caja
  y solo renueva si le queda un año o menos (antes se podía sumar +2 años sin fin).
- **Hablar y apoyar / Exigir más:**
  - una vez por semana por jugador (antes +7 de moral por clic, sin fin);
  - la reacción depende de quién es: al golpeado, apretarlo lo hunde; al cabeza caliente lo pica; al
    capitán o profesional le sirve de desafío;
  - el aviso dice "moral 52→60 · forma…" y la ficha recuerda la última charla (`j.charlas`).
- **"Hablar con todo el plantel":** una charla al grupo por semana (apoyar o exigir). Pega al 60 % y resume
  cuántos respondieron bien.
- **Moral entendible:** la ficha muestra "En la cancha rinde X: nivel + forma + moral − cansancio", con la
  misma cuenta que `fuerzaEquipo`.
- **Química:** `E.juntos` cuenta los partidos jugados juntos en el once por cada par; la química del par sube
  con la continuidad (hasta +14). Se poda sola para que la partida no crezca.
- **Previa:** un solo botón "👥 Once y concentrados". Guardar el once lleva directo a elegir la banca, y
  "⚡ Todo automático" arma el mejor once sin lesionados y su banca.
- **Doctor `plantel_vivo`:** al revés, con las versiones viejas de renovar y charla, da 4 problemas (incluido
  "Renovar se rompe").
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9053 — Mercado: búsqueda en vivo en todos los clubes, recomendados con porqué, bajar de categoría pesa
**Archivos:** `js/mercado.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`
- **Búsqueda:** cubre los 86 clubes (unos 1.800 jugadores, Colo-Colo incluido). Filtra mientras escribes, sin
  Enter; solo se repinta la lista, así que el cuadro no pierde el foco. Es tolerante: "colo colo" encuentra
  "Colo-Colo" y no importan las tildes (`_normBusq`). Muestra hasta 60 resultados, ordenados por nivel.
- **Lista sin búsqueda: "🧭 Recomendados por el ayudante"** (`recomendadosMercado`):
  - lo que mejora tu once (puesto más flojo → nivel del candidato) y si te alcanza;
  - si nada entra en la caja, las mejoras más baratas con cuánto falta ("habría que vender o endeudarse");
  - 3 apuestas a futuro;
  - variedad: máximo 3 por puesto y 2 por club.
- **Negociación más real:** un jugador de Primera no quiere bajar a la B o a la Segunda (pesa menos si tiene
  32 años o más), ni ir al clásico rival. La contraoferta lo dice ("Bajar de categoría no está en mis
  planes").
- **Ojear:** baja de ~15 M a 0,5–1,5 M, en línea con el "informe completo" de 1 M.
- **Doctor `mercado_busqueda`:** exige más de 20 clubes en la búsqueda, que "colo colo" encuentre a Colo-Colo,
  que los recomendados tengan su porqué y que bajar de categoría reste interés.
- **Pendiente para el autor:** los precios del mercado (`j.valor`) son altos para la caja de un club chico. Se
  pregunta al cierre de la etapa.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9054 — estadio dibujado que crece obra por obra; butacas que calzan con el aforo real
**Archivos:** `js/estadio-dibujo.js` (nuevo, antes de `ayudante.js`), `js/motor.js`, `js/ui.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`
- Pedido del autor: un estadio visual que mejore obra por obra hasta quedar completo, y que completo se note
  mucho.
- **SVG propio (funciona sin internet)**, arriba de la sección Estadio.
- **Etapas 0–5 (`etapaEstadio`):** salen del estado del recinto más las obras terminadas (`E.obrasHechas`, que
  ahora se registra); la ampliación cuenta doble.
  - Etapa 0: cemento gris, grietas y un sector clausurado con cinta.
  - Etapa 1+: graderías con los colores del club.
  - Etapa 2+: techo en la tribuna principal.
  - Etapa 3+: torres de luz.
  - Etapa 4+: segunda bandeja.
  - **Completo** (etapa 5 y estado 80+): partido de noche, luces encendidas, techo entero, pantalla gigante
    con el nombre del club, banderas y marco dorado.
- **Detalles:** durante una obra se ven andamios y grúa con el % de avance. El público en la tribuna sigue la
  proyección de taquilla. El azar es fijo por club (no "baila" al repintar) y los ids del SVG son únicos.
- **Butacas:** la tabla suma las habilitadas y dice "X de Y (aforo real)". La diferencia son los sectores que el
  estado o la clausura no dejan vender, y las obras los recuperan.
- **Doctor `estadio_dibujado`:** una obra terminada sube la etapa, el completo se distingue y no se venden más
  butacas que el aforo.
  **Tests:** dev 519/519 · core 1185/1185.

### 7.9055 — PLOP! en su ventana de navegador, sin borradores, sin repetidos, con análisis en vivo
**Archivos:** `js/plop-mejoras.js` (nuevo, antes de `ayudante.js`), `js/ui.js`, `js/redes.js`, `js/ui-partido.js`, `js/dev-doctor.js`, `css/pulido.css`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Ventana:** PLOP! se abre como Internet Explorer en `http://plop.com/dt` o `/oficial`, con barra de título
  azul XP, botón ✕ que cierra (vuelve al escritorio), barra de direcciones y la carga con la barrita verde de
  XP la primera vez de la sesión. En el menú aparece como app: pajarito rojo y nombre "PLOP!".
- **Borradores:** fuera.
- **Cuenta correcta:** "¡Le gustó al mismísimo DT!" solo si el like sale del perfil del DT; desde la oficial,
  "la oficial nos leyó". Los RT y las respuestas se firman con la cuenta que estás usando (`cuentaPlop()`).
- **Sin repetidos:** un texto ajeno igual a uno de los últimos 40 no se vuelve a publicar.
- **Respuestas a lo que escribiste:** si publicas algo sin sentido ("cf"), la gente reacciona a eso
  (`textoSinSentido`); antes contestaban como a un comunicado.
- **Precios reales:** el verificado pasa de 150 M a ~0,1 M al año; los impulsos, de 80/200/500 M a 0,5/2/6 M.
  El efecto sigue notándose, y la campaña grande también suma sponsors.
- **Plop en vivo:** a los 30', 60' y 80' salen un análisis con números reales (posesión, remates, al arco y
  una lectura del dominio) y una encuesta de la gente ("¿Cambio ofensivo YA? Sí 64 %"). Antes el análisis
  casi nunca salía.
- **Doctor `plop_vivo`** y dev test "PLOP 7.9055".
  **Tests:** dev 523/523 · core 1185/1185.

### 7.9056 — economía de mercado a escala chilena real, compradores que pueden pagar, libres y préstamos
**Archivos:** `js/economia-real.js` (nuevo, antes de `ayudante.js`), `js/mercado.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- Respuesta del autor: "Rebalancea todo, con los precios a escala real chilena, por edad y nivel… equipos
  chicos no pueden comprarte grandes cosas, además agrega libres y préstamos".
- **Precios (`valorMercado`):** crecen de forma exponencial con el nivel. En pesos de 2026: nivel 62 ≈ 40 M,
  70 ≈ 132 M, 80 ≈ 650 M, 85 ≈ 1.400 M. Antes la figura valía apenas 1,5× el suplente. La edad pesa
  (≤20 ×1,5; 33+ ×0,3), igual que la proyección y el contrato que queda. Se recalcula cada semana para todos
  (tu plantel y la CPU), al cargar y al empezar la partida.
- **Una sola escala:** `j.valor` queda en plata de la época y se quitó la inflación contada dos veces (pool,
  ofertas, "buscar comprador"). Comprar y vender usan la misma escala: no hay trampa de comprar barato y
  vender caro.
- **Compradores con presupuesto (`presupuestoCompra`):** según división y fuerza (los grandes ×3, Argentina
  ×1,6). Si nadie en Chile puede pagar a tu figura, compra un club de afuera (MLS, Brasil, México, Arabia…).
  Un club de la B no te compra a la figura.
- **Libres:** 24 por temporada, sin pase: prima de firma (~5 % del valor) y sueldo; se firman con la ventana
  abierta.
- **Préstamos:** te prestan juveniles (≤23) o jugadores que no son titulares en su club. Pagas un 8 % del valor
  y la mitad del sueldo, y vuelven a su club al cierre de la temporada (`devolverPrestamos`).
- **Mercado:** panel "Libres y préstamos" con pestañas.
- **Medido en una temporada simulada:** Rangers y Colo-Colo terminan igual o mejor que con 7.9055 (la versión
  anterior también dejaba a Rangers sin caja). Rangers ahora tiene 10 mejoras que le alcanzan.
- **Doctor `economia_real`:** revisa la escala, la no linealidad, que precio y valor calcen, compradores
  realistas, libres sin pase y el préstamo de ida y vuelta. Al revés, con la inflación duplicada, falla.
  **Tests:** dev 523/523 · core 1185/1185.

### 7.9057 — partido: hoja inferior en celular, pistas del mismo chat, Plop compacto, cancha de transmisión
**Archivos:** `js/ui-partido.js`, `js/redes.js`, `js/cancha.js`, `js/dev-doctor.js`, `css/pulido.css`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Celular ("se bugea y se hace chico"):** el panel de decisión ocupaba la pantalla entera y el partido
  desaparecía. Ahora sale como hoja inferior (máx. 62 % del alto, con scroll propio) y el marcador y la
  cancha siguen a la vista.
- **Decisiones menos confusas:**
  - agrupadas por intención (⚔ Ir a buscarlo · ⚖ Equilibrar · 🛡 Cerrar);
  - el efecto en una sola línea legible, en vez de tres chips apilados;
  - las teclas siguen el orden en pantalla.
- **Pistas del chat:** ya no hay textos aparte y obvios. Son los últimos 3 mensajes del mismo chat en vivo (2
  van para el mismo lado y 1 disiente) y quedan marcados en el feed. Los mensajes del chat llevan hacia dónde
  empujan (`dir`). Si faltan, se suman al chat mensajes con la misma voz (`PISTAS_CHAT`, `plopPistas`).
- **Plop en el partido:** muestra los últimos 4 mensajes; el resto va plegado en "Ver más".
- **Cancha de transmisión:** cámara desde la tribuna (el lado lejano más angosto), tribuna con gente,
  carteles LED, franjas de pasto en perspectiva, arcos con alto y red, y jugadores como figuritas (piernas,
  camiseta con número, cabeza, sombra) que se achican al fondo. Se dibujan de atrás hacia adelante. Cuesta
  0,19 ms por cuadro.
- **Pedido del autor, sin tocar:** el VAR y el reloj quedan como están ("lo mejor del juego").
- **Doctor `plop_vivo`:** ahora también exige que las pistas sean mensajes del chat y marquen a la mayoría.
  **Tests:** dev 525/525 · core 1185/1185.

### 7.9058 — estadio en maqueta isométrica
**Archivos:** `js/estadio-dibujo.js`, `js/util.js`, `index.html`
- Respuesta del autor: "Más 3D (isométrico)". `svgEstadio` se reconstruyó como maqueta: cuatro tribunas con
  altura (Pacífico, Norte, Sur, Andes), cancha con franjas y líneas en perspectiva isométrica, y pista atlética
  en los recintos viejos.
- **Mejora tribuna por tribuna:** talud de cemento con grietas → butacas en los colores del club → techo →
  doble bandeja. La cercana es más baja para no tapar la cancha.
- **Público:** sentado sobre las butacas según la ocupación proyectada.
- **Etapas:** desde la 3, torres de luz. Completo: partido de noche con luces encendidas, pantalla con el
  nombre del club y banderas sobre el techo principal.
- **Obra en marcha:** andamios y grúa sobre la tribuna que se está mejorando. El pie dice cuál es la próxima
  ("Próxima mejora: tribuna Norte").
- La API (`etapaEstadio`, `estadioCompleto`, `panelEstadioDibujo`) y el doctor `estadio_dibujado` no cambian.
  **Tests:** dev 525/525 · core 1185/1185.

### 7.9059 — Calendario nivel SofaScore (etapa 3, tarea 13)
**Archivos:** `js/calendario-sofa.js` (nuevo, antes de `ayudante.js`), `js/mundo.js`, `js/dev-doctor.js`, `css/pulido.css`, `test/pruebas_core.js`, `js/util.js`, `index.html`
- Pedido del autor: Calendario al nivel de SofaScore: ordenado, búsqueda por equipo, ver cualquier equipo
  como si lo manejaras, tablas más gruesas, sin botones de más, sin lentitud. Se reconstruyó la vista; los
  datos siguen en `mundo.js`. Aplica en las épocas con universo; 1991 y 2006 mantienen su vista.
- **Buscador de equipos:** tolerante a tildes y guiones, con los 76 equipos de todas las ligas. Abre la ficha.
- **Pestañas:** solo se dibuja la activa (~50 ms).
  - **Partidos:** tarjeta del próximo compromiso (el único botón de acción) y progreso de la temporada.
    Lista por mes al estilo SofaScore: fecha y día, escudos, marcador, barra de color G/E/P y torneo.
    Filtro Todos/Liga/Copas. Los meses viejos van plegados. Tocar un partido jugado abre su repetición.
  - **Tablas:** chips por liga (la tuya con ★) y tabla gruesa con zonas de color (campeón, Libertadores,
    Sudamericana, liguilla, descenso), DG y forma de los últimos 5 con puntos. Tocar un equipo abre su ficha.
  - **Copas:** chips por copa, grupos en grilla (el tuyo marcado) y el cuadro cuando existe.
  - **Resultados:** lo último del país agrupado por torneo.
  - **Ficha de equipo:** escudo, liga, puesto, DT, estadio y forma, con sub-pestañas Partidos (su fixture con
    resultados), Tabla (resaltado) y Plantel (con nivel, edad y valor).
- **`mundo.js`:** guarda el resultado de cada ronda (`L.res`). En partidas viejas se recalcula igual, porque
  el resultado es determinista.
- Argentina no ve las copas chilenas.
- **Tests core actualizados al diseño nuevo:** las pestañas y el buscador reemplazan `.tablas-pais` y los
  plegables.
- **Doctor `calendario_sofa`:** exige que el buscador encuentre todos los equipos, que la ficha tenga fixture y
  plantel, y que los jugados de la ficha coincidan con la tabla. Al revés, falla.
- **Próximo (7.9060):** fase final de Libertadores y Sudamericana simulada y con llaves.
  **Tests:** dev 525/525 · core 1185/1185.

### 7.9060 — Libertadores y Sudamericana: fase final simulada y con llaves
**Archivos:** `js/conmebol-ko.js` (nuevo, antes de `calendario-sofa.js`), `js/dev-doctor.js`, `js/util.js`, `index.html`
- Pedido del autor: las copas CONMEBOL con sus llaves ("deberían estar simulándose"). Antes solo existía la
  fase de grupos.
- **Clasificación y cuadro:** clasifican 1° y 2° de cada grupo, más los mejores terceros hasta 16. Si los
  grupos documentados no alcanzan (la Libertadores 2026 tiene menos grupos cargados), el cuadro parte en
  cuartos con los 8 mejores. Va sembrado para que 1 y 2 solo se crucen en la final.
- **Reglas:** ida y vuelta con la vuelta en casa del mejor sembrado, sin gol de visita (global empatado →
  penales), final única.
- **Fechas:** las mismas que tu calendario (octavos 12 y 19 de agosto, … final en noviembre). Cada partido
  se juega cuando su fecha ya pasó. Usa el mismo motor (`_golesM`) y azar fijo: se calcula al mirar y siempre
  da lo mismo.
- **Tu llave:** si tu club está en el cuadro, la llave muestra tus partidos (rival y marcador del calendario;
  la tanda, si hubo).
- **Calendario → Copas → Libertadores/Sudamericana:** muestra el cuadro sobre los grupos, con el campeón
  cuando lo hay.
- **Doctor `conmebol_ko`:** exige que no haya llaves vacías, que no queden partidos atrasados sin jugar y que
  el cuadro sea el mismo cada vez que se mira.
  **Tests:** dev 525/525 · core 1185/1185.

### 7.9061 — Amistosos: pretemporada, pagados por tamaño, invitaciones y tu propia copa
**Archivos:** `js/amistosos.js` (nuevo), `js/partido.js`, `js/calendario-sofa.js`, `js/dev-doctor.js`, `css/pulido.css`, `js/util.js`, `index.html`
- Tarea 14 del autor. Centro "🤝 Amistosos" en Calendario → Partidos:
  - **Pretemporada:** hasta 3 amistosos gratis antes del primer partido oficial, contra rivales de tu división
    o la de al lado. Todos aceptan salvo cruzar la cordillera. Casi sin lesiones (1/10).
  - **Pagado:** cachet según el tamaño del rival (grande 15–40 M, mediano 3–8 M, chico ~1 M), no según el país.
    Un grande llena más la tribuna. Antes de aceptar ves cachet, taquilla estimada y neto.
  - **Invitaciones:** llegan solas en la temporada, con plata ya negociada. El grande te invita a su cancha
    como vitrina; el chico te paga por tenerte. Vencen en 3 fechas.
  - **Tu copa:** nombre propio, sponsor (marcas chilenas con una letra cambiada: Copek, Sodimak, Riplei,
    Jambo…), trofeo obligatorio (lata, plata u oro, con costo) y reglas (3, 5 o cambios libres; penales
    directos o alargue; árbitro normal, estricto o permisivo). Cuadrangular en tu cancha. El sponsor paga
    según a quién invites. La otra semi se simula y, si quedas afuera, la final también. El trofeo queda en
    `E.amistosos.trofeos` y suma prestigio.
- **Amistoso libre:** pasa a Ajustes como "Solo jugar".
- **Doctor `amistosos`.**
  **Tests:** dev 525/525 · core 1185/1185.

### 7.9062 — Vida (A): Yoni, fecha de nacimiento, orientación que filtra, pegas reales, visita familiar
**Archivos:** `js/reputacion.js`, `js/vida-real.js` (nuevo), `js/dev-doctor.js`, `js/util.js`, `index.html`
- **Nombre:** el DT se llama "Yoni" por defecto.
- **Fecha de nacimiento:** calendario del sistema (en celular abre el selector nativo) entre 25 y 75 años. La
  edad cuenta el cumpleaños.
- **Género:** Hombre / Mujer / Otro.
- **Orientación:** ahora filtra de verdad. Antes el perfil diverso le aparecía a todos y, si quedaban pocos, se
  mostraban todos. Ya no aparece la etiqueta del candidato entre paréntesis, y el rótulo dice solo
  "Orientación".
- **Pegas a montos reales:** columna 0,15–0,3 M, escuelita 0,05–0,15, radio 0,2–0,5, charla en empresa 1–3,
  panel de TV 0,4–1,2, publicidad 3–15. Antes pagaban hasta 28 M por semana. El asado a veces sale de tu
  bolsillo.
- **Vida social:** 8 salidas nuevas (once con tus viejos, pichanga del colegio, karaoke del club, tenis con un
  dirigente, fiesta de la barra…).
- **Visita familiar obligada**, una por temporada: los 70 de tu mamá, el matrimonio de tu hermano, un
  funeral… Llega como decisión bloqueante pasada la mitad del año. Ir, ir un rato o no ir mueve bienestar,
  pareja y bolsillo, y el aviso muestra los números.
- **Doctor `vida_real`.**
  **Tests:** dev 525/525 · core 1185/1185.

### 7.9063 — Vida (B): Match realista con primera cita, embarazo de 9 meses, pérdida de un hijo, familia en la previa
**Archivos:** `js/vida-real.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Match:** cada persona tiene un carácter oculto: mala 15 %, normal 60 %, genial 25 %. El chat hace 4
  preguntas de un pool más grande (hijos, qué no perdonas, la última vez que lloraste…). Al final aparece
  una señal de cómo es de verdad ("te pide entradas para 10 amigos", "se acuerda de lo que le dijiste").
- **Primera cita** en 3 pasos: dónde (picada, restaurante caro, caminar por el cerro), de qué hablan y cómo
  termina. Una persona mala te pide plata, te vende a la farándula o no llega. Con una normal o genial puede
  empezar una relación. Si ya tienes pareja, te pueden pillar.
- **Hijos:**
  - Embarazo de 36 semanas de juego, uno a la vez, y al menos un año entre partos.
  - El parto cuesta plata real y deja noches largas.
  - Hasta 4 hijos vivos.
- **Pérdida de un hijo:** muy rara (0,4 % por temporada, solo hijos de hasta 12 años), pero existe. El
  bienestar, la pareja y la moral caen fuerte y queda en la historia.
- **Familia en la previa:** con pareja o hijos, un 7 % de los partidos (nunca amistosos) trae antes una
  urgencia: fiebre, acto del colegio, aniversario, papá hospitalizado. Tienes 3 opciones:
  - quedarte, y dirige el ayudante;
  - ir y llamar en el entretiempo;
  - ir con el teléfono apagado.

  Cada opción muestra sus números y el aviso dice cuánto cambió todo.
- **Doctor `vida_familia`:** comprobado al revés; si el hijo nace al tiro, el chequeo falla.
  **Tests:** dev 531/531 · core 1185/1185.

### 7.9064 — Vida (C): patrimonio que vive, apuestas deportivas y casino más honesto
**Archivos:** `js/vida-real.js`, `js/reputacion.js`, `js/casino.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Patrimonio** (reemplaza "Lujos"): 15 bienes a precios 2026 aproximados, escalados por época:
  - reloj, SUV usado, camioneta 4x4, depto para arrendar en Ñuñoa (~165 M), parcela en el sur, auto deportivo;
  - local en Providencia, depto en Vitacura, socio de restaurante;
  - desde prestigio 55: casa en Chicureo, lancha;
  - desde prestigio 70: casa en Zapallar, viñedo en Colchagua;
  - desde prestigio 85: helicóptero, tu propia estatua.
- **Cada bien trae** valorización o depreciación anual, mantención (contribuciones, seguro, marina) y renta. En
  un año, las propiedades pueden quedar sin arrendatario (12 %) y un negocio puede tener un mal año.
- **Cierre de temporada:** balance de valorización, arriendos y mantención, que queda en la bandeja.
- **Vender:** recibes el valor actual menos un 3 % de corretaje y ves cuánto ganaste o perdiste. La estatua no
  se vende.
- **Patrimonio total** (bolsillo + bienes): se ve en Vida y es lo que hereda la dinastía. Las partidas viejas
  se migran con un valor estimado.
- **Retirados:** el cohete, el tigre y la isla. Eran caricatura.
- **Apuestas deportivas:** todos los partidos de la próxima fecha de tu liga.
  - Las cuotas 1X2 salen del mismo modelo de goles que simula esos partidos, más un 7 % de margen de la casa.
  - El monto se elige con slider o número.
  - Se pagan solas cuando se juega la fecha, con el resultado real.
  - Apostar a tu propio partido está prohibido por reglamento: te pide confirmar. Si te pillan (20 %; 45 % si
    apostaste contra tu equipo), pierdes credibilidad, se abre una investigación en la ANFP y el camarín lo
    sabe.
- **Casino:** el blackjack también acepta el monto escrito. El tragamonedas decía que el par pagaba 1,5x pero
  pagaba 1,2x; ahora el texto dice la verdad (RTP ≈ 90 %). Los textos pasaron a tú.
- **Familia:** muestra el embarazo en curso y los hijos fallecidos (🕯️). El heredero es el mayor vivo.
- **Doctor `vida_patrimonio`:** comprobado al revés con margen de casa del 30 % y una camioneta que se
  valoriza.
  **Tests:** dev 538/538 · core 1185/1185.

### 7.9065 — Prensa con respuestas que calzan, trivia variada y clima que sirve
**Archivos:** `js/data-respuestas.js` (nuevo), `js/prensa-real.js` (nuevo), `js/ui-partido.js`, `js/partido.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Por qué no calzaban las respuestas:** las 156 preguntas de `PREGUNTAS_VOZ` (voz, beta, histórico,
  formato 2026) no traían respuestas y caían en tres comodines: "Bajar el perfil / Salir con confianza / Un
  palo y a la cancha". Ahora cada una tiene sus tres respuestas, dichas por el DT (`data-respuestas.js`). Las
  respuestas de `ui-partido.js` que eran descripciones ("Tirarle un palo al rival", "Encender a la hinchada")
  pasaron a ser frases que contestan la pregunta.
- **Conferencia:**
  - 4 preguntas (5 en club grande). Primero van las de la situación, después las generales.
  - Sin texto libre.
  - "No hablar con la prensa" solo antes de la primera respuesta; después no se corta.
  - Cada pregunta muestra qué movió tu respuesta anterior (prensa, camarín, credibilidad, moral).
- **Sala post-partido:** 3 preguntas. Cuando contestas la primera, desaparece "Delegar en el ayudante".
- **Trivia:**
  - 17 generadores de matemática: sumas y restas de dos cifras, tablas, divisiones exactas, orden de las
    operaciones, cuadrados, porcentajes, series.
  - Cuentas de DT: puntos, puntos en juego, diferencia de gol, minutos con descuento, recaudación, promedio,
    sueldo anual, ocupación del estadio. Los distractores son errores típicos.
  - 36 preguntas de cultura general y fútbol mundial, con año "desde" para no preguntar el Mundial 2022 en
    1991.
  - Se acabó el "¿cuánto nivel tiene X?".
  - Reparto: 35 % matemática, 30 % tu club, 20 % cultura, 15 % fútbol.
  - Al menos 2 por partido (una antes del 30', otra antes del 60'). Medido: ~2,3 por partido.
- **Clima:**
  - **Tu plan:**
    - lluvia: castiga el toque corto y premia el pelotazo y la presión alta;
    - calor: castiga la presión alta y el ritmo vertiginoso;
    - viento: castiga el pelotazo;
    - frío: castiga el ritmo lento.
  - **Público:** lluvia −18 %, frío −10 %.
  - **Lesiones:** frío ×1,5, calor ×1,25, lluvia ×1,2.
  - **El widget** dice qué le hace el clima a tu plan y qué conviene.
- **Doctor `prensa_real`:** comprobado al revés; con una pregunta sin respuesta, el chequeo falla.
  **Tests:** dev 544/544 · core 1185/1185.

### 7.9066 — Historia, Carrera y Avisos con cariño (sirven para cualquier club)
**Archivos:** `js/historia-carrera.js` (nuevo), `js/ui.js`, `js/motor.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Historia** parte con 3 paneles nuevos:
  - **Ficha del club:** escudo, ciudad, fundación y años, colores, estadio y aforo, clásicos y división.
    Se arma con los datos que existan para cualquier club (`CLUB_META`, `ESTADIOS_DATA`, `RIVALIDADES_2026`).
  - **Tu era en el club:** temporadas, PJ, G-E-P, goles, rendimiento y títulos; gráfico de posición final por
    temporada (🏆 en los años con título); mejor y peor campaña; mayor goleada, peor derrota, mejor racha y
    top 5 de goleadores.
  - **Lo que el club recuerda de ti:** la memoria del juego, por año.
- **Carrera** parte con **Tu carrera en números:**
  - años, clubes, PJ, G-E-P, rendimiento, títulos y despidos;
  - club por club, con escudo, años, balance y mejor puesto;
  - curva de tu imagen pública por temporada.
- **Bug:** la trayectoria se caía (`CLUB_INFO[c.club].n`) con cualquier club que no fuera de 1991.
- **Avisos** pasa a ser un **registro**:
  - filtros por tono (buenos, malos, sin leer) y por tema (plata, plantel, prensa, club, vida, resultados,
    historia), con conteo;
  - búsqueda;
  - agrupado por fecha, una línea por aviso y el detalle al tocarlo;
  - "ver más" de a 60;
  - guarda 200 avisos en vez de 80.
- **Registros nuevos:**
  - `E.records.porClub`: partidos oficiales, goleadas, rachas y goleadores. Los amistosos no cuentan.
  - `E.repHist`: la reputación de cada temporada.
- **Doctor `historia_carrera`:** comprobado al revés con el bug viejo de `CLUB_INFO`.
  **Tests:** dev 548/548 · core 1185/1185.

### 7.9067 — Ajustes ordenado: pestañas, partidas con scroll, Modo Dios editable, editor de la partida
**Archivos:** `js/ajustes-real.js` (nuevo), `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Pestañas:**
  - 💾 Partida: nube, mis partidas, respaldo, sin internet, solo jugar.
  - 🎨 Pantalla.
  - 💚 Proyecto.
  - 😇 Trucos: Modo Dios, modo desarrollador, editores.

  Cada panel cae en su pestaña por el título, así que los paneles que agreguen otros archivos se ordenan
  solos. La pestaña se recuerda y la barra queda pegada arriba al hacer scroll.
- **Mis partidas:**
  - la lista tiene su propio scroll (antes una lista larga empujaba todo lo demás);
  - buscador cuando hay más de 5 partidas;
  - la partida actual queda fija arriba;
  - "Guardar ahora" y "Borrar esta partida" pasaron acá desde el panel del tema visual.
- **Pantalla:** tarjetas para tema, navegación, rendimiento, idioma y animaciones (dos columnas en PC). El
  aviso legal pasó a Proyecto.
- **Modo Dios:**
  - "✏️ Editar a mano": caja, deuda, bolsillo y capital con campo numérico; indicadores, grupos de poder,
    reputación, bienestar y relación con slider;
  - cualquier jugador: nivel, edad, forma, cansancio y lesión;
  - los atajos de siempre quedan en "⚡ Atajos".
- **Modo dev:** "🧬 Editor de la partida" recorre `E` como un árbol, con migas y filtro, y edita cualquier
  número, texto o sí/no. Guarda al salir del campo.
- **Doctor `ajustes_orden`:** comprobado al revés sacando el scroll de la lista de partidas.
  **Tests:** dev 551/551 · core 1185/1185.

### 7.9068 — Arco 3D: cámara real, estadio de verdad, escenario que no crece
**Archivos:** `js/arco3d.js` (nuevo), `js/ui-partido.js` (tope de alto en celular), `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Se reconstruyó el dibujo; la lógica no se tocó.** Las probabilidades, zonas y resultados siguen en
  `penZona`, `tlClasificar`, `cornerClasificar` y `penResolver`, con sus coordenadas de siempre. Una capa
  traduce: `arcoS2L` (el dedo → lógica) y `arcoL2S` (lógica → pantalla).
- **Cámara con proyección real en metros:**
  - penal a 1,7 m de alto, tiro libre a 2,8 m, córner a 4,5 m;
  - el arco mide 7,32 × 2,44 (3:1; antes se dibujaba 2:1) y queda en el mismo lugar en las tres cámaras.
- **Cancha:**
  - franjas de corte cada 5 m;
  - línea de gol, área chica, área grande, punto penal y medialuna en perspectiva;
  - la barrera a 9,15 m con la línea de spray.
- **Arco:** red con 2 m de fondo (techo, fondo y costados tejidos), fierros de atrás y la sombra en el pasto.
- **Estadio:**
  - carteles LED 4 m detrás del arco, con sponsors que corren;
  - fotógrafos;
  - tribuna de dos bandejas con 42° de inclinación y balcón, gente escalada por distancia;
  - lienzos de la barra, techo con cerchas, torres de luz que titilan y flashes de cámaras;
  - bruma nocturna y un leve desenfoque de fondo.
- **Vuelo de la pelota:** el tamaño cambia según 1/distancia, hace curva, deja estela, la sombra corre por
  el pasto y la red se infla donde entra. El arquero se tira en pantalla y el guante llega al punto
  proyectado.
- **Escenario que crecía:** el dibujo ahora vive en una capa absoluta y el tamaño lo pone solo el
  escenario. Medido en 1280, 1920 y 390 de ancho: estable al abrir, a los 1,5 s, tras el tiro y al cambiar
  el tamaño de la ventana.
- **Celular:** la escena ocupa el alto disponible (antes quedaba un hueco bajo el arco) y la tribuna sube
  hasta el techo.
- **Tests:** la medición del guante de `arco_arte` ahora compara en pantalla (`arcoL2S`).
- **Doctor `arco_3d`:**
  - revisa que las 3 cámaras dibujen el arco 3:1;
  - que el dedo vuelva exacto (ida y vuelta);
  - que la pelota tenga perspectiva y que la cancha tenga líneas y tribuna;
  - que el dibujo viva en una capa absoluta.

  Comprobado al revés con una proyección sin perspectiva y con la capa en `relative`.
  **Tests:** dev 554/554 · core 1185/1185.

### 7.9069 — Prensa según el partido · la pérdida de un hijo llega con aviso
**Archivos:** `js/prensa-real.js`, `js/ui-partido.js`, `js/vida-real.js`, `js/reputacion.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Prensa según el partido** (respuesta del autor):
  - partido normal: 3 preguntas antes y 2 después;
  - amistoso: 2 y 1;
  - con una razón de peso (clásico, final o semi, Libertadores/Sudamericana, liguilla, 3+ sin ganar, tu
    puesto en duda, último partido del año): 5, o 6 si se juntan varias;
  - la sala después sube a 4 si hubo goleada, roja o remontada;
  - club grande: +1, como antes.

  La conferencia dice por qué viene llena ("Sala llena (clásico, racha sin ganar)").
- **La pérdida de un hijo llega con aviso** (respuesta del autor):
  - Ya no hay muertes de golpe. Cada semana, un hijo de hasta 12 años tiene una chance chica (~1,2 % por
    temporada) de enfrentar una crisis de semanas: una neumonía grave, una meningitis, un accidente o una
    leucemia.
  - **Primera decisión:**
    - licencia: el ayudante dirige 3 partidos y el riesgo baja un poco;
    - dirigir y dormir en la clínica;
    - dejarlo en manos de tu pareja.
  - **A mitad de la crisis:**
    - clínica privada con especialista (cara, baja el riesgo);
    - hospital público;
    - la terapia milagrosa de redes (sube el riesgo).
  - Si no te alcanza la plata, la clínica ayuda solo en proporción a lo que pagaste.
  - **Final:** puede salir adelante o morir según el riesgo acumulado.
  - Vida muestra la crisis en curso: semana, cuántas quedan y la licencia.
- **Doctor `vida_familia`:** ahora revisa además que la crisis no mate en el acto, que pida decidir, que
  tenga su segunda decisión y que con riesgo cero el hijo salga adelante. Comprobado al revés.
  **Tests:** dev 555/555 · core 1185/1185.

### 7.9070 — Arco: tiro por deslizamiento, pateador de espalda, festejo con repetición, cámara de córner de tres cuartos
**Archivos:** `js/arco3d.js`, `js/ui-partido.js` (textos), `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Respuestas del autor:** "Pateador de espalda, festejo y repetición y una cámara de Corner más certera, con
  modelo mejorado y tipo de tiro FIFA / Score Hero / Soccer Champs".
- **Cámara general:** posición, hacia dónde mira e inclinación. Todo polígono y toda línea se recortan contra la
  cámara antes de proyectarse.
- **Córner:**
  - cámara alta en diagonal desde el lado del córner; el arco se ve de tres cuartos;
  - primer palo, punto penal y segundo palo quedan separados en pantalla (antes, desde atrás del que cobra,
    el arco quedaba de canto);
  - se apunta sobre el plano de cabeceo (1,9 m) y la traducción a la lógica es exacta;
  - se ve la tribuna lateral lejana;
  - si es gol, el cabezazo termina adentro.
- **Tiro por deslizamiento** (se puede seguir tocando el arco y apretando el botón):
  - deslizas desde la pelota y el trazo se dibuja;
  - rápido = potente; corto y suave = picada; si no, colocado (aprieta el botón que corresponde, así que las
    probabilidades son las mismas);
  - la curva del trazo es la comba del vuelo y de la trayectoria prevista.
- **Pateador de espalda:** en el penal y el tiro libre está a un costado de la pelota, sin tapar el arco; en el
  córner, junto al banderín. Hace la carrera antes del golpe y el arquero espera esa carrera.
- **Festejo con repetición** (~3 s):
  - papel picado con los colores de la hinchada;
  - el pateador sale corriendo con los brazos arriba;
  - repetición en cámara lenta con zoom al arco y sello "⟲ REPETICIÓN": la pelota y el arquero de nuevo.
  - Mientras dura, la ventana no se cierra y el partido no se reanuda; después sigue solo.
  - En modo liviano el festejo es corto y sin repetición.
- **Figuras mejoradas:** sombra suave doble, cuello, puños, sombra en los muslos, medias con franja, botines con
  brillo, orejas y pliegues de camiseta.
- **Textos:** "Arrastrá/Soltá" pasaron a "Desliza".
- **Doctor `arco_3d`:** revisa además cómo se clasifica el trazo (potente, picada, comba), que haya pateador y
  que la ventana espere el festejo. Los tests revisan que el festejo arranque, que la ventana espere y que
  después cierre. Comprobado al revés.
  **Tests:** dev 558/558 · core 1185/1185.

### 7.9071 — Etapa 4A · Chat en vivo completo, pistas solo en el chat, Avanzar grande abajo
**Archivos:** `js/interfaz-aero.js` (nuevo), `js/redes.js`, `js/data-voz.js`, `js/ui-partido.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Pedido del autor:** "el chat en vivo quedó bugeado, fome y reducido… los 3 mensajes deberían salir ahí,
  marcados, y no dentro de la decisión, y mantén los mensajes anteriores" · "el botón de avanzar debería
  volver a donde estaba y quita el de arriba (fome, feo y chico)".
- **Chat en vivo:**
  - Guarda el partido entero: `TICKER_MAX` = 150 (antes se cortaba a 18 y se mostraban 4 con "Ver más").
  - Burbujas Plop!: avatar con iniciales, handle, verificado de la prensa, minuto, texto y me gusta.
  - La hinchada rival aparece con fondo propio.
  - Tiene su propio scroll, que no salta al llegar mensajes nuevos: se guarda y se compensa la altura de lo
    nuevo.
- **Charla entre jugadas** (`tickerCharla`): los jugadores con nombre, la hinchada rival, el árbitro, el clima,
  la cancha y el maní. Sale cada vez que el chat lleva 4' callado; antes se moría entre jugada y jugada.
- **Pistas de las decisiones:** los 3 mensajes se marcan con un brillo dorado sutil, sin texto que los delate,
  solo en el chat. Salieron de la caja de decisión y se fue el 📣 de las alternativas.
- **Decisión abierta:** en celular, la hoja de decisión no pasa del 55 % y el chat se acomoda para que se vean
  los mensajes marcados.
- **Avanzar:** el botón chico de la barra se va. En PC vuelve el botón gordo abajo, el mismo del celular: dice
  "⚽ Jugar / visita a X · fecha", "⏩ Avanzar semana" o "🏁 Cerrar temporada". Se esconde en partido y con
  ventanas abiertas.
- **Doctor `chat_vivo`:** comprobado al revés con el tope de 18.
  **Tests:** dev 561/561 · core 1185/1185.

### 7.9072 — Etapa 4A · PLOP! como el Twitter de 2009, dentro de la ventana Aero
**Archivos:** `js/interfaz-aero.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Pedido del autor:** "si ahora es una página, que se vea igual Frutiger Aero / Vista / 7 / XP pero parezca red
  social tipo Twitter antigua".
- **Dentro de la ventana de Internet Explorer:**
  - cielo celeste con nubes;
  - encabezado con la palabra "plop!" (el pajarito) y la navegación como píldoras: cuenta del club o del DT,
    Inicio, Menciones, Me gusta, Tendencias;
  - columna blanca con "¿Qué está pasando en el club?" o "¿Qué estás pensando?", el contador y el botón gris;
    debajo, la línea de tiempo;
  - barra lateral celeste (#DDEEF6) con tu perfil (avatar cuadrado, nombre, seguidores), Comunidad digital,
    verificación, campañas, Tendencias y Promesas.
- **Cada post:** avatar cuadrado de 48 px con iniciales, nombre en celeste #0084B4, fecha en gris, líneas finas
  entre posts; las acciones (me gusta, RT, responder, reportar) aparecen a la derecha al pasar el mouse. En
  celular, las acciones quedan a la vista y la barra lateral va después de la línea de tiempo.
- **La lógica no se toca:** se reordena el DOM que ya pinta `vistaRedes`, envuelto con el flag `_plopt`.
- **Doctor `plop_antiguo`:** comprobado al revés.
  **Tests:** dev 563/563 · core 1185/1185.

### 7.9073 — Etapa 4A · Calendario con cariño Aero (Vista / 7)
**Archivos:** `js/interfaz-aero.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Pedido del autor:** "el SofaScore (quiero más cariño)… Frutiger Aero / Windows Vista / 7 / XP". Se mantiene el
  orden de SofaScore y se le pone el vidrio de Windows.
- **Buscador:** estilo Vista, con lupa dibujada y brillo azul al escribir.
- **Pestañas:** barra de vidrio; la activa es un botón azul brillante de Vista.
- **Partidos:**
  - la fecha es una hoja de calendario de escritorio con franja roja;
  - el marcador va en una pastilla de vidrio oscuro;
  - las tarjetas son de vidrio y el mes lleva línea degradada;
  - en el próximo compromiso, el "VS" es una esfera azul.
- **Tablas:**
  - cabecera brillante y filas alternas de vidrio;
  - tu club en verde;
  - la posición es una esfera de color según la zona: oro campeón, verde Libertadores, azul Sudamericana,
    rojo descenso, naranjo permanencia;
  - la forma se ve en bolitas de vidrio.
- **Bug de las "cajitas raras":** la clase genérica `.pos` de `base.css` (la ficha de posición del jugador)
  convertía la celda de posición en una caja con borde. Ahora vuelve a ser celda.
- **Celular:** las ligas quedan en una sola fila deslizable.
- **Avisos de logro:** se suben para no quedar encima del botón gordo de Avanzar.
- **Doctor `calendario_aero`:** detecta el choque de clases. Comprobado al revés.
  **Tests:** dev 564/564 · core 1185/1185.

### 7.9074 — Arco: deslizar con ayuda (barra de potencia)
**Archivos:** `js/arco3d.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- **Respuesta del autor:** "Deslizar con ayuda" (barra de potencia que se llena mientras mantienes el dedo,
  como FIFA).
- **La barra:** aparece abajo a la izquierda del escenario y se llena en 1,1 s mientras mantienes el dedo.
  - Verde (hasta 60 %): colocado.
  - Naranjo (60–92 %): potente.
  - Rojo (más de 92 %): te pasaste. El apunte sube, más cuanto más te pasas, y el tiro puede irse por arriba.
  - Corto y suave con poca carga: picada.
- **La curva del trazo sigue siendo la comba.**
- **La lógica no cambia:** la barra aprieta el mismo botón de efecto de siempre, y si te pasas mueve el punto
  de apunte hacia arriba antes de que la jugada lo lea (el botón y el toque al arco siguen funcionando).
- **Doctor `arco_3d`:** revisa además colocado, potente y "te pasaste".

### 7.9075 — Etapa 4A · Orden de pantallas en PC (auditoría visual)
**Archivos:** `js/interfaz-aero.js`, `js/dev-doctor.js`, `js/util.js`, `index.html`
- **Auditoría:** capturas de cada sección en PC (1366) y celular (390).
- **Finanzas y Vida:** su ventana quedaba atrapada en una columna de 580 px del reparto de `#vista`, con media
  pantalla vacía. Ahora la ventana ocupa todo el ancho y reparte sus paneles en 2 columnas por dentro (3 en
  pantallas de 1560 px o más). Las tarjetas de arriba (caja, deuda, bolsillo, acciones) van de lado a lado.
  Finanzas pasó de 2412 a 1415 px de alto.
- **Estadio:** el dibujo flotaba en una caja oscura con franjas vacías. Ahora el cielo de la caja es el mismo
  del dibujo (nocturno cuando el estadio está completo), el SVG llena el ancho hasta 420 px de alto y la foto
  queda en 220 px.
- **Doctor `pantallas_pc`:** en PC mide que las ventanas de sección usen al menos el 90 % del ancho.
  Comprobado al revés forzando 580 px.

### 7.9076 — Etapa 4A · Partido en vivo en dos columnas (PC)
**Archivos:** `js/interfaz-aero.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Pedido del autor:** "Partido en vivo" quedó corto. El chat estaba al fondo de una columna larga y la mitad
  derecha de la pantalla quedaba vacía, salvo cuando había decisión.
- **PC (1100 px o más):**
  - izquierda: el partido (marcador, cancha, controles, barras);
  - derecha, fija al hacer scroll: la decisión si hay, el chat en vivo y el relato (con su propio scroll y
    contraste para el tema oscuro).
  - Alto de la página: de 1515 a 1208 px.
- **Celular:** igual que antes.
- **Doctor:** nuevo `_docFuente(fn)`, que junta el código de una función con todas sus envolturas (cada wrap
  guarda `_orig`). `scroll_estable` lo usa, así no se engaña cuando alguien envuelve `pintarPartido`
  (falló la primera vez al envolverla).
  **Tests:** dev 564/564 · core 1185/1185.

### 7.9077 — El alma: los 76 clubes con contenido propio de verdad
**Archivos:** `js/data-alma-9077.js` (nuevo), `js/liga-registrar.js`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Pedido del autor:** "seguir el protocolo de DOCTOR y revisar el alma y mejorar eso".
- **Medición (`devInformeCobertura`):** 76 dirigibles, 35 ricos, 41 medios, 0 pobres. Los medios eran los 30
  de la AFA y 11 de Segunda. River, Boca, Racing, Independiente, San Lorenzo, Vélez y Estudiantes tenían 3
  ítems propios, menos que Deportes Rengo.
- **89 dilemas nuevos, escritos para cada club** (no la plantilla con el nombre cambiado de
  `data-alma-arg.js`). Ejemplos:
  - la Bombonera que no alcanza y la reventa de entradas;
  - la vuelta a Boedo;
  - la deuda del Rey de Copas y la obra inconclusa del Libertadores de América;
  - los recitales en el Amalfitani;
  - el Cilindro y el clásico de Avellaneda sin visitantes;
  - el Kempes que es provincial;
  - el museo del Diego en La Paternal;
  - la sequía y el pasto en Ovalle;
  - el sponsor minero y el agua en Salamanca;
  - las viñas de Colchagua;
  - el Trasandino y el tren.

  Tres por cada grande argentino y dos por cada club restante. Salen en marzo, mayo y julio (la Segunda
  termina en junio).
- **Integridad:** ficción de dirigencia sobre anclas públicas (estadio, barrio, rivalidades, debates
  conocidos). Sin frases de personas reales, sin hechos con fecha inventados, sin jugadores nuevos. River ya
  vendió el nombre del estadio: ese dilema se reescribió como "otro sponsor en la camiseta".
- **Consecuencias:** cada opción lleva un perfil (`obra`, `caja`, `gasto`, `cantera`, `barrio`, `sponsor`,
  `barra`, `firme`, `socios`, `camarin`, `politica`, `prensa`) que define plata, indicadores, grupos,
  reputación, dificultad y los tres desenlaces (bien, a medias, mal).
- **Resultado:** 76 ricos, 0 medios.
- **Doctor `alma_pareja`:** la vara sube de "ningún pobre" a "todos ricos (6+)" y revisa que los dilemas
  nuevos no traigan texto entre comillas. Las ligas que crea el jugador (registradas con el juego ya
  cargado, `registrado:true`) no cuentan. Comprobado al revés: sin los dilemas de River, marca "RIV tiene 3".
  **Tests:** dev 567/567 · core 1185/1185.

### 7.9078 — Doctor profesional: archivo:línea, tiempos, qué se rompió desde la vez anterior, y `test/doctor.sh`
**Archivos:** `js/dev-doctor.js`, `test/doctor.js` (nuevo), `test/doctor.sh` (nuevo), `js/interfaz-aero.js`, `js/util.js`, `index.html`
- **Pedido del autor:** "DOCTOR es para mí y para ti, para que después agregar, mejorar y arreglar te sea fácil,
  como lo que hacen los programadores serios".
- **Cada chequeo sabe dónde vive:** `devDoctorRegistrar` guarda `donde` (archivo:línea, sacado del stack al
  registrarse). El panel 🩺 y `devDoctorTexto` muestran "📍 js/dev-doctor.js:1525 · id pantallas_pc" en cada
  falla y el "🔧" si el chequeo trae `arreglo`.
- **Tiempos:** cada chequeo mide cuánto tarda (⏱ si pasa de 300 ms).
- **Historia:** se guardan las últimas 12 corridas en este navegador (`futbolini_doctor_hist`). El panel dice
  "desde la corrida anterior (versión): N se rompieron · M se arreglaron", y cada falla nueva lleva "se rompió
  recién".
- **`bash test/doctor.sh`:** corre el doctor completo, pesados incluidos, en 3 partidas (CC 2026, CC 1991,
  Linares 2026), cada una en un navegador limpio. Imprime cada falla con archivo:línea y detalle, y devuelve un
  código de salida (0 sano, 1 con fallas). Acepta partidas: `bash test/doctor.sh RIV,2026 UC,2026`. Es para
  correr antes de subir.
- **Lo que destapó la primera corrida:**
  - **`motor_vs_ia`:** fallaba según el club. La brecha es idéntica de 7.9056 a hoy (0,180 en CC), con media
    de liga 0,03 y por club de −0,18 (UCH) a +0,20 (COQ). El tope de 0,2 caía dentro de la dispersión normal:
    ahora mide 200 partidos por escenario con tope 0,25 (igual que `motor_goles` en 7.9042). El motor no se
    tocó.
  - **`calendario_aero`:** falso positivo en 1991, que usa el calendario clásico. Ahora lo reconoce.
  - **`pantallas_pc`:** en 1991, si entrabas a Institución antes que a Finanzas, la ventana se medía de 583 px.
    Con el protocolo de depuración de Chrome se vio que el estilo correcto se aplica un cuadro después
    (1170 px): la lectura sincrónica justo después de pintar viene vieja. Arreglos:
    - `#vista.con-ventana` más estilo en línea (sin depender de `:has()`, que en ese caso no se reevaluaba);
    - el chequeo revisa el mecanismo y no el ancho del mismo instante.

  Los tres, comprobados al revés.
- **Estado:** doctor sano en las 3 partidas · dev 567/567 · core 1185/1185.

### 7.9079 — Revisión para la beta: la química de un DT nuevo ya no decide los partidos
**Archivos:** `js/partido.js`, `js/dev-doctor.js`, `CLAUDE.md`, `js/util.js`, `index.html`
- **Barrido:** `test/doctor.sh` en 12 partidas (UCH, UC, COQ, AUD, RIV, BOC, ROS, CBL y SW 2026; TRA; UCH y
  CBL 1991). 9 sanas; en las otras la brecha motor/IA dependía del club: UC −0,32 pts/partido, COQ y RIV
  +0,28. En 30 fechas son ±9 puntos por ser el jugador.
- **Causa medida:** la química inicial. En 47 clubes iba de −4 (Estudiantes LP) a +5,3 (La Serena), media
  +1,5. Salía del balance de parejas que congenian, amplificado ±40, más un sorteo fijo por pareja. Coincidía
  con la brecha: UC −3,3 → −0,32; RIV +2,5 → +0,28.
- **Arreglo realista:** la química heredada se expresa con los partidos juntos. Al llegar el DT pesa el 40 %
  y llega al 100 % cuando el once suma unos 12 partidos juntos (`E.juntos`). Sigue siendo una palanca del
  jugador (la pizarra, la continuidad), pero no un sorteo que decide la temporada desde la fecha 1.
- **Resultado** (10 clubes, 200 partidos por escenario):
  - peor brecha: de 0,32 a 0,21;
  - media: −0,04;
  - todos bajo el tope.
- **Doctor `quimica_inicial`:** arranca cerca del 40 %, un club nuevo no pasa de ±2,5 y se expresa entera
  tras 14 partidos juntos. Comprobado al revés: con el factor en 1, vuelve UC −0,32.
- **`CLAUDE.md`:** el protocolo de prueba suma "Doctor antes de subir: `bash test/doctor.sh`".
- **Estado:** doctor sano en 9 partidas · dev 567/567 · core 1185/1185.

### 7.9080 — Revisión para la beta: barrido de interfaz, dejado adentro del Doctor
**Archivos:** `js/dev-doctor.js`, `js/util.js`, `index.html`
- **Barrido automático:** 5 partidas (CC 2026, CC 1991, Linares 2026, River 2026, U. de Chile 1991) × 12
  secciones × PC y celular. En cada una se abren la previa, la conferencia, Ajustes, los amistosos y la
  decisión pendiente, y se juega un partido dirigido unos minutos. Se buscaron errores de JS y desbordes
  horizontales. **Resultado: sin hallazgos.**
- **Doctor `ventanas_abren`:** regla del modo dev ("lo que se verifica a mano se deja adentro").
  - Las 5 ventanas de uso diario abren sin explotar ni desbordar.
  - Toda decisión pendiente tiene sus datos (`decisionPorId`).
  - Trae 🔧 con cómo investigar.
  - Comprobado al revés rompiendo la previa: "previa: explota al abrir".
- **Estado:** doctor sano en 3 partidas (73 chequeos) · dev 567/567 · core 1185/1185.

### 7.9081 — Poder y corrupción: la sombra
**Archivos:** `js/poder-sombra.js` (nuevo), `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **La sombra (0–100):** junta en un solo número lo que hiciste con el poder.
  - Fuentes vivas: desfalco en curso, sospecha en la asociación, pactos con la barra en pie.
  - Registro que no se borra (`E.sombra.log`): doping, apuestas a tu partido, desvíos, favores aceptados.
    Se apaga un 35 % por temporada, pero nunca llega a cero.
  - Panel 🌑 **Tu sombra** en Carrera (siempre) y en Vida (cuando hay algo), con el desglose.
- **La sombra entra a tu casa** (`SOMBRA_CASA`): con la sombra alta llegan decisiones personales.
  - Tu pareja pregunta de dónde salió la plata; a tu hijo lo molestan en el colegio; insomnio; los amigos
    de verdad se alejan.
  - Con investigación abierta: **allanamiento**. Si contratas abogado, lo pagas de tu bolsillo cada semana
    mientras dure la investigación.
  - Cada opción pega en bienestar, pareja, bolsillo, reputación o grupos (`op.so`), y queda en la memoria.
- **Los favores del poder** (`FAVORES_PODER`): solo si tienes poder (prestigio ≥ 60, capital ≥ 45 o
  presidente de la asociación). Reloj del representante, cuñado en el club, universidad del hijo, contrato
  de TV, fiesta del auspiciador. Roles, nunca personas reales. Aceptar suma sombra.
- **Doctor `poder_sombra`:** envoltorios en pie, toda opción con consecuencia, la sombra sube y se apaga,
  allanamiento solo con investigación, el abogado cobra, favores solo con poder. Clona y restaura la partida.
  Comprobado al revés con 4 roturas (allanamiento sin investigación, sin decaimiento, favores sin poder,
  sin efecto en la vida): las 4 las caza.
- **Estado:** doctor sano en 3 partidas (74 chequeos) · dev 570/570 · core 1185/1185.

### 7.9082 — Aero de Windows 7 de verdad: una sola hoja, vidrio claro, ventanas de Explorador
**Archivos:** `css/aero7.css` (nuevo), `js/aero7.js` (nuevo), `js/data-ranuras.js` (nuevo), `fonts/` (Selawik, OFL),
`js/dev-doctor.js`, `test/doctor.sh`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **El diagnóstico:** el Aero estaba en capas que se pisaban (aero.css, so.css, pulido.css, temas.css, movil.css,
  7.css del CDN y `<style>` inyectados). Ejemplo concreto: 7.css pone el título de ventana negro con brillo
  blanco (Win7 real) y so.css le pintaba detrás una barra azul oscura XP → texto negro sobre azul con halo.
- **`css/aero7.css` manda en el tema Aero** (carga después de pulido.css). Un solo lenguaje:
  - Letra **Selawik** (la Segoe UI libre de Microsoft, en `/fonts`, funciona sin internet). Los números ya no
    van en monoespaciada: cifras alineadas (`tabular-nums`).
  - **Ventanas y diálogos:** vidrio claro con reflejos, título negro con brillo blanco, botones de título Win7
    (cerrar rojo), área cliente clara con el doble filo. Igual con o sin el 7.css del CDN.
  - **Paneles:** tarjetas blancas con encabezado brillante claro, texto azul marino, ícono en burbuja. El
    color (agua/alerta/grave) va en el tinte, no en barras saturadas.
  - **Escritorio = el escritorio:** sus paneles flotan sobre el fondo como gadgets de Vista.
  - **Opciones de decisión = "command links"** de Win7 (flecha verde, título azul).
  - **Avisos = globos de la bandeja** de Win7, abajo a la derecha, apilados (en celu, centrados).
  - El **«+$ M»** de la barra flota debajo del dato (en PC) y ya no tapa la etiqueta.
  - Botón gris = botón estándar Win7; campos de texto, barras de progreso (con destello), scrollbars y filtros Win7.
  - Lateral = vidrio oscuro del menú Inicio, canal activo en gel azul (contraste medido ≥ 4,5).
  - PLOP! = Internet Explorer 8 sobre el mismo vidrio.
- **`js/aero7.js`:** cada sección (menos Escritorio y PLOP!) se abre en su **ventana de Explorador** con barra de
  direcciones: ◀ ▶ (historial real) y la ruta «Futbolini ▸ Club ▸ Sección». Secciones de listas en columnas.
- **Ranuras de imagen (`js/data-ranuras.js`):** 14 lugares donde un humano puede poner su imagen (fondo, logo,
  íconos de sección). Se pone el archivo en `img/aero/`, se marca `listo:true`, y reemplaza al emoji; si falta,
  vuelve el emoji solo. Ver `GUIA_HUMANO.md`.
- **Doctor:**
  - `aero_coherente`: aero7.css al final, Selawik registrada, sin monoespaciada, título sin fondo propio y negro,
    «+$ M» debajo del chip, 8 secciones con una ventana y dirección, escritorio suelto. Al revés: 4 roturas cazadas.
  - `ranuras_img`: ids únicos, rutas limpias, descripción y medida; si está marcada lista, que el archivo exista.
    Al revés: marcada sin archivo y ruta con mayúsculas/espacios, ambas cazadas.
  - `legibilidad_ui` estima el fondo real del canal activo (ya no supone celeste). Al revés: cazado.
  - `scroll_estable` lee `irA` con `_docFuente` (atraviesa envoltorios).
  - **`test/doctor.sh` corre además en pantalla de celular (390×844).** Cazó en vivo un desborde de 200 px que en
    PC no se veía.
- **Barrido:** 5 partidas × 12 secciones × PC y celular + 4 ventanas + partido: sin hallazgos.
- **Estado:** doctor sano (3 partidas + celular, 76 chequeos) · dev 574/574 · core 1185/1185.
- **Adenda 7.9082 · `GUIA_HUMANO.md`** (para el autor): tareas humanas, cómo pedir, 14 imágenes con medida y prompt,
  fotos de estadio faltantes (15 Chile + 30 Argentina, nombres verificados en el juego), voz del juego y tareas de
  texto, reparto con Grok con plantilla, y limpieza segura en VS Code.
  - **`test/correr_dev.sh` detecta funciones declaradas en dos archivos.** La copia que carga antes es código muerto.
    Hay 8 conocidas en la lista DEUDA: la tarea L1 del autor. Si aparece una duplicada nueva, la suite falla.
    Si una ya se limpió, avisa con ✨. Al revés: un duplicado de prueba (`aviso`) fue cazado.
  - La L1 se probó en una copia: sin esas 280 líneas, dev 574/574, core 1185/1185 y doctor sano en PC y celular.
  - Voseo propio corregido en `poder-sombra.js` ("pensás" → "piensas").

### 7.9083 — Partido en PC sin corrimiento · metas siempre posibles
**Archivos:** `js/ui-partido.js`, `js/interfaz-aero.js`, `js/metas-real.js` (nuevo), `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Bug del partido en PC** (reporte: "sale todo a la derecha y no se lee nada").
  - Causa: el ancla del relato mantiene su posición en cada repintado. En PC a dos columnas el relato vive fijo
    a la derecha, pero al repintarse aparece abajo a la izquierda antes de mudarse. La página se corría hacia abajo
    en cada tick (medido: 0 → 405 px).
  - Arreglo: con `body.pv-2col` no se ancla; se sostiene el scroll. El partido arranca arriba.
- **Panel de preguntas cortado:** la decisión del partido (`.momento-vivo`) iba a la columna angosta de 440 px
  (mostraba 281 de 588 px). Ahora va bajo el marcador, a todo el ancho de la columna principal.
- **Metas realistas** (reporte: Linares en Segunda con "Clasificar a Sudamericana"). Nueva capa final
  `ajustarMetasReales()` sobre `generarObjetivos()`:
  - Sin metas continentales fuera de Primera.
  - La meta de posición exige como mucho 2 puestos sobre tu lugar real por fuerza (`rankingFuerza()`: tu
    plantel vs. la fuerza de cada rival de tu liga). En la B, "entrar a la liguilla".
  - Triunfos con tope según partidos de liga y nivel.
  - Sudamericana solo si tu plantel está entre los 9 primeros.
  - El mandato repite la meta deportiva.
  - Las partidas ya empezadas se corrigen al cargar.
- **Doctor:**
  - `partido_pc_estable`: al revés, cazado.
  - `metas_realistas`: al revés, cazó continental en Segunda, meta de título para el 8° plantel y Sudamericana
    para el 13°.
- **Estado:** doctor sano (3 partidas + celular) · dev 581/581 · core 1185/1185.

### 7.9087 — Barras de Vista que se mueven, Animaciones OFF de verdad, DarkAero, Claro, Insano y el Vista del Aero
**Archivos:** `css/temas7.css` (nuevo), `css/aero7.css`, `js/aero7.js`, `js/ventanas.js`, `js/bolsa.js`, `js/data-plop-equipo.js`,
`js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Por qué no se movían las barras** (reporte del autor): el Modo liviano se prende solo en equipos de ≤4 núcleos o
  ≤4 GB. Tenía una regla `body.perf *{animation-duration:.001s}` que congelaba todo.
  - Ahora el liviano apaga solo lo pesado (desenfoques, burbujas, auroras).
  - Las barras siguen vivas, porque son baratas.
- **Barras de progreso de Vista en todos los temas:** gel brillante, el pulso de luz que recorre, y se llenan al entrar a
  una sección (`barrasLlenar()`). Se acabaron las rayas diagonales.
- **Animaciones OFF (`body.anim-off`) deja TODO quieto**, sin excepción (animaciones y transiciones). No hay código que
  espere `animationend`: revisado.
- **DarkAero (tema "negro"):**
  - Vidrio negro de Vista.
  - Fondo de paneles con luminancia < 0,06.
  - Texto con contraste 13,7.
  - Secciones en ventana de Explorador, igual que el Aero.
  - Gráfico de la bolsa oscuro.
- **Claro:** Windows 7 Basic, limpio, con franja de color por tipo de panel.
- **Insano:** caramelo Y2K / XP Luna, con fondo y encabezados que se mueven. Legible: Selawik y contornos nítidos,
  nada de Times.
- **Aero con lo de Vista:**
  - Vidrio más transparente y verdoso con reflejos marcados.
  - **Barra de comandos negra del Explorador de Vista** con un acceso por panel de la sección (lleva a él).
  - Los paneles del Escritorio con marco de gadget de la barra lateral de Vista.
- **Suite core en rojo que venía de 7.9086** ("en neutro un gol común no fuerza tuit"). `data-plop-equipo.js` metía memes de
  `gol_propio` al pool global. Ahora se quedan afuera y el envoltorio respeta cuando la base dice "sin tuit" y la erupción
  chilensis. El resto del pack no se tocó.
- **Doctor (todos verificados al revés):**
  - `animaciones_off`: liviano congelando barras, OFF sin regla global.
  - `temas_legibles`: contraste real en los 4 temas, letra de pantalla, oscuro de verdad. Cazó texto gris en DarkAero.
    Usa una sonda nueva por tema, porque Chrome devolvía el estilo del tema anterior.
  - `tuit_gol_neutro`.
- **Estado:** doctor sano (3 partidas + celular, 81 chequeos) · dev 585/585 · core 1185/1185 · barrido 5 partidas × 12 secciones × PC/celular sin hallazgos.

### 7.9088 — Temporadas pasadas con repetición, resumen real de la simulación, copas con detalle
**Archivos:** `js/temporadas-archivo.js` (nuevo), `js/calendario-sofa.js`, `css/temas7.css`, `js/dev-doctor.js`, `test/pruebas_dev.js`, `js/util.js`, `index.html`
- **Archivo de temporadas** (reporte del autor: "cuando se simulan no se puede ver cómo quedaron").
  - Después de cada fecha de liga se anota `[local, visita, goles, goles]`: ~4 KB por temporada.
  - Las 15 últimas quedan completas; las viejas guardan la tabla final.
  - La tabla de cualquier fecha se **reconstruye** desde los resultados. Controlado: la temporada simulada de
    Colo-Colo 2026 da exactamente la tabla real (30 fechas, 0 diferencias), igual en 1991 y Argentina.
  - Nace al empezar la temporada.
  - Viaja contigo si cambias de club (`aceptarClub` armaba una partida nueva y lo borraba).
  - Las liguillas no cuentan como fecha, porque se suman un momento y se revierten.
- **Calendario ▸ 📼 Temporadas** (y un panel al final del Calendario en las épocas sin el calendario 2026):
  - Eliges el año y lo repites.
  - 🐢 **Lento (el exacto):** partido a partido, minuto a minuto (los goles caen en su minuto, fijos por
    partido); la tabla se mueve al final de cada fecha.
  - ⏩ **Rápido:** fecha a fecha.
  - También: ⏮ ◀ ▶ ⏭, barra de fecha, flechas ▲▼ de cambio de puesto y tabla con PJ G E P GF GC DG Pts.
- **Simulación:**
  - Al terminar varias temporadas sale el **resumen de todas** (año, club, liga, puesto, campeón), cada una con
    📼 Ver. Antes quedaba solo un aviso.
  - El avance rápido suma **"Simular 1 temporada"**.
  - "Simular la próxima fecha" ahora es **en vivo**: la fecha recién simulada se ve minuto a minuto.
- **Copas:** las tablas de grupos muestran G, E, P, GF y GC (antes solo PJ, DG, Pts).
- **Pestañas del Calendario:** las de un sitio de resultados de 2009, con la activa en gel azul.
- **Doctor `temporadas_archivo`:** enganches en pie, temporada en curso = tabla real, temporadas archivadas sin
  descuadre, archivo < 600 KB. Al revés: saltarse un partido por fecha dio "16 equipos no cuadran".
- **Pendiente anotado:** en la Segunda (zonas) la tabla real del cierre trae partidos que no pasan por las fechas
  del calendario, y un `pts:-999` en un club. El archivo muestra lo que se jugó fecha a fecha; el doctor no exige
  cuadratura ahí. Revisar el cierre de zonas de Segunda.
- **Estado:** doctor sano (3 partidas + celular, 82 chequeos) · dev 590/590 · core 1185/1185.

### 7.9089 — PLOP con perfil de red social · pizarra automática por formación
**Archivos:** `js/plop-perfil.js` (nuevo), `js/pizarra-auto.js` (nuevo), `js/partido.js` (techo de química 97→100), `js/dev-doctor.js`,
`test/pruebas_dev.js`, `js/util.js`, `index.html`
- **PLOP, perfil del DT como red social** (pedido: "tipo perfil real, cambiarte el nombre como en una red social,
  me gusta como el Twitter antiguo"):
  - Cabecera de perfil estilo 2009: retrato, nombre visible, @usuario, bio, ciudad, "se unió en", y los
    contadores plops · seguidores · favoritos.
  - **Editar perfil** ahí mismo. El nombre de PLOP (`plopNombre`) no toca tu nombre real.
  - El cambio de cuenta ahora es un **selector de sesiones** con avatar y @.
  - "Me gusta" pasa a **★ Favoritos**; solo cambia el rótulo, la lógica de likes es la misma.
  - La caja vieja "Tu cuenta" se va.
- **Pizarra 2.0** (pedido: "que tenga que ver con las formaciones, que quede guardada, que se automatice, y llegar a
  100 con cualquier formación"):
  - **Automática:** el once se acomoda solo dentro de su formación buscando la mejor química; cada uno queda en
    su línea. Va en `E.tactica.pizQuimica` y solo define vecinos: la forma táctica del motor no cambia
    (doctor `motor_vs_ia` sano).
  - **Nunca empeora:** si la clásica rinde más, se usa la clásica. Medido: CC 55→63, Linares 73→89, U 66→66.
  - **Por formación:** cada formación recuerda su pizarra manual y la mejor automática.
  - **Sesión de duplas** (1 por semana): +10 de ganas de jugar juntos (tope 30) a las 3 duplas con más roce, y
    moral +2. Con ~13–27 semanas de trabajo, cualquier formación llega a **100**. El techo antes era 97.
  - En la pizarra manual: **✨ Acomodar solo** y **🤝 Sesión de duplas**. Guardar la deja en la memoria de esa
    formación.
- **Doctor (verificados al revés):**
  - `plop_perfil`: cazó que cambiar el nombre de PLOP pisara el real.
  - `pizarra_quimica`: cazó el techo en 97.
- **Estado:** doctor sano · dev 593/593 · core 1185/1185.

### 7.9090 — Penal, tiro libre y córner con luz y textura · superprompt de texto
**Archivos:** `js/arco-realismo.js` (nuevo), `PROMPT_SONNET_TEXTOS.md` (nuevo), `js/dev-doctor.js`, `js/util.js`, `index.html`
- **Arco sin "Paint"** (reporte del autor): una capa sobre la escena 3D existente, que no toca su lógica.
  - Pasto con grano, franjas de corte, profundidad y foco de luz.
  - Sombras de palos y red.
  - Contorno oscuro en todas las figuras (el look de juego flash / FIFA de la época).
  - Tribuna que se hunde en la noche, con halos de los focos.
  - Brillo especular en la pelota y tono de transmisión nocturna.
  - Texto claro sobre fondo de transmisión en los tres temas.
  - El Modo liviano apaga todos los filtros.
- **Doctor `arco_realismo`:** al revés, sacar el grano dio "el pasto no tiene grano" en los 3 modos.
- **`PROMPT_SONNET_TEXTOS.md`:** superprompt para la gran pasada de texto con Sonnet 5 en xhigh, en 4 bloques.
- **Estado:** doctor sano (3 partidas + celular, 85 chequeos) · dev 593/593 · core 1185/1185.

### 7.9091 (Claude, Sonnet 5) — BLOQUE 1 del superprompt: PLOP / red social
**Archivos:** `js/redes.js`, `js/data-tuits.js`, `js/data-tuits-76.js`, `js/data-voz.js` (medido, sin cambios), `js/data-voz-76.js`, `js/data-plop-equipo.js`, `js/data-grok-beta.js`, `js/dev-doctor.js`
- **Voseo fuera de personajes argentinos, corregido en 24 líneas** (registro "cl" no es voseo): `data-voz-76.js` (13: pidái/ganá/experimentís/Pactái/Preguntame/tenís/prometís/cumplís/cumplí/Llevá/cambiái/Hablá/cedái/jugái ×2), `redes.js` (5: hablai ×2, tenís, decilo, y "Vos vas" del narrador en titularesSemana), `data-tuits.js` (1: sabís), `data-tuits-76.js` (3: sabís, digai, pidái), `data-plop-equipo.js` (1: contái).
- **Bug real: tuits duplicados palabra por palabra entre pools.** `data-tuits-76.js` (TAREA C, Grok) reescribía sin saberlo ~48 tuits ya cubiertos por `data-tuits.js` (los "aprobados" que pisan el pool base) en 6 contextos: gana_agonico, pierde_local, hat_trick, penal_errado, remontada, expulsion. El caso que motivó la revisión (`@weon_del_metro` "salí del estadio... la micro") resultó ser eso: la misma cuenta, el mismo chiste, dos archivos. Las 48 líneas se reescribieron con chiste/imagen distinta, mismo personaje. También 2 duplicados internos en `data-tuits-76.js` (mismo texto en ctx "segunda" y en "lodazal"/"viaje").
- **Segundo hallazgo (fuera del bloque original, mismo bug):** `js/data-grok-beta.js` —no estaba en la lista del bloque— carga *después* de `data-tuits.js` y empuja `TUITS_BETA` sin pasar por el mecanismo de "pisa lo viejo": reintroducía 2 tuits idénticos a los ya reemplazados (gana_agonico, pierde_local). Se reescribieron esas 2 líneas. El resto de `TUITS_BETA` (~78 líneas en 10 contextos que también cubre `data-tuits.js`) queda con parecido de tono/estructura sin ser duplicado exacto — **no se tocó**, anotado para una pasada dedicada.
- **`PISTAS_CHAT` (redes.js):** +5 por grupo (T2 de GUIA_HUMANO): ataque 12→17, aguantar 10→15, equilibrio 10→15, riesgo 7→12. Total 39→59 (+51%).
- **Medido antes de escribir:** `data-tuits.js` 225 entradas/225 únicas (15 ctx × 15). `data-tuits-76.js` 312/312 tras la limpieza (16 ctx × ~8–16). `data-voz.js` (pool base) 80/80 en 10 ctx, sin voseo, se dejó igual. `data-grok-beta.js` 96/96 tras el fix puntual.
- **Modo dev crece (regla permanente):** nuevo chequeo `tuits_sin_repetir` en `dev-doctor.js` (área "contenido") — recorre `TUITS_MOMENTO` y marca si dos entradas del mismo `ctx` tienen el mismo `txt`. Lo agregué porque el bug de arriba es exactamente el tipo de cosa que el doctor debería cazar solo la próxima vez; ya atrapó los 2 duplicados de `data-grok-beta.js` en la primera corrida.
- **No tocado (anotado, no soy quien decide):** `js/data-plop-equipo.js` da voz "por club" con las mismas 14 plantillas (`PLOP_TPL`) para los 46 clubes, solo cambiando lugar/gente/mito/apodo — no es una voz realmente distinta por club, es una plantilla común con datos distintos. Escribir 46 voces genuinamente propias es un proyecto aparte, más grande que una pasada de texto.
- **Estado:** doctor sano (3 partidas + celular, 86 chequeos) · dev 593/593 · core 1185/1185. `VERSION` sin tocar (a propósito, la sube quien integre los 4 bloques).
- **Integración 7.9091 (Claude Opus):** revisado el bloque 1 de Sonnet. Core, dev y doctor verdes en una copia; muestreo del
  texto correcto. Se integra a `main` y `VERSION` sube a 7.9091. Voseo que queda fuera de PLOP: ~85 formas, sobre todo en
  `pulido.js` (33), `ui.js` e `ia.js`; es de los bloques 2 a 4.

### 7.9092 — Penal, tiro libre y córner en 3D REAL (WebGL, estilo PES 2006) · camino a la 8.00
**Archivos:** `js/arco-gl.js` (nuevo), `js/vendor/three.min.js` (three.js r149, MIT, local), `js/arco3d.js`, `js/ui.js`,
`js/dev-doctor.js`, `CHECKLIST_8.md`, `js/util.js`, `index.html`
- **3D de verdad** (pedido del autor con foto del PES 2006): canvas WebGL con three.js debajo del SVG.
  - Estadio nocturno: tribunas elevadas con muro, ~5.000 hinchas instanciados con los colores del club, techo,
    torres de focos con halo, anillo de estadio y cielo.
  - Cancha: pasto con franjas y grano, líneas.
  - Arco con palos, soportes y red.
  - Jugadores con volumen: piernas, brazos con pivote, número en la espalda. Sombras en tiempo real.
- **La lógica no cambió.** La jugada sigue en el SVG (dedo, mira, probabilidades, animaciones). Cada cuadro se leen la
  pelota, el arquero (salto, giro, brazos), el pateador y los del área, y se ubican en 3D con una cámara idéntica: la
  proyección se arma desde `camaraArco` y el `getScreenCTM` del SVG, así que la repetición con zoom también calza.
- **Córner con cámara PES:** alta, detrás del banderín, pelota abajo y arco al fondo. Los destinos quedan a ~18 px,
  así que hay **imán**: el dedo cae a primer palo, penal o segundo palo si está a menos de 24 px, con anillos que se
  iluminan. La pelota, el pateador y el banderín ahora se proyectan desde el mundo, no desde puntos fijos.
- **Se degrada, no se rompe:** sin WebGL o sin three.js → el SVG de siempre. Modo liviano: sin sombras, menos público,
  resolución 1×.
  - Ajustes ▸ Pantalla: "🏟️ 3D real / ✏️ Dibujo clásico".
  - three.js se precarga en segundo plano y queda en la caché offline (`<link rel="prefetch">`).
- **Doctor:**
  - `arco_gl`: three.js local, enganche en pie, cámara 3D = cámara SVG al píxel en penal y córner, jugador ~1,8 m.
    Al revés: correr la cámara 0,5 m dio "cae a 16,5 px del SVG".
  - `arco_3d`: la separación del córner baja de 25 a 14 px y se exige el imán, que atrapa el dedo.
- **`CHECKLIST_8.md` reescrito:** fase A (terminar), fase B (pulir), las 3 puertas de la 8.00 y la serie 8.0x (pulir y
  agregar equipos, jugadores, fotos y textos).
- **Estado:** doctor sano (3 partidas + celular, 87 chequeos) · dev 593/593 · core 1185/1185.

### 7.9093 — Rendimiento: que un celu barato juegue lo mismo que uno caro
Pedido del autor: "tenerlo súper rendido… que la experiencia sea la misma en un celular malo que en un iPhone".
Medido con la CPU 6× más lenta (Chrome, CDP `Emulation.setCPUThrottlingRate`) y perfilado con `Profiler`:
- **Guardar era el 38 % del tiempo:** cada acción guardaba la partida entera (~520 KB) varias veces y la pasaba a texto
  dos veces (ranura + clave vieja). Nuevo `js/rendimiento.js`: `guardar()` se agrupa (varias llamadas = un guardado,
  como mucho uno cada 1,5 s), un solo `JSON.stringify` para las dos claves, y al salir o cambiar de app
  (`pagehide`/`visibilitychange`) lo pendiente se guarda al tiro. `await guardar()` sigue esperando el guardado real.
- **La cinta del celu (pintarDock) era el 25–42 %:** `scrollIntoView` en cada repintado. Ahora solo al cambiar de
  sección, moviendo la cinta (`scrollLeft`) y midiendo en el próximo cuadro. `render()` ya no mide el alto de la vista
  si no hace falta (otro layout forzado).
- **Resultado (CPU 6×):** avanzar semana ~690 → ~240–360 ms · cuadros lentos del partido 38/180 → 5–10/180 ·
  guardar ya no bloquea. Las secciones siguen en 100–400 ms (costo repartido: layout, HTML del calendario, lista de
  mercado): segunda pasada anotada en `CHECKLIST_8.md`.
- Si el equipo se traba de verdad (8 tareas >120 ms en 15 s) y el jugador nunca eligió, se prende solo el Modo liviano.
- **Dev:** `devRendimiento()` cronometra secciones, peso de la partida y paso a texto. Doctor `rendimiento` (88 chequeos):
  guardar agrupado, cinta sin `scrollIntoView(`, un solo stringify, 5 `guardar()` = 0 guardados inmediatos, partida
  < 3 MB. Al revés: quitar el enganche de guardar → "2 problema(s)". (En el doctor headless el reloj está detenido:
  los ms salen 0; en un navegador real salen de verdad.)
- `CHECKLIST_8.md`: nueva puerta de la 8.00 "rinde en un celu barato" con números.
- **Estado:** doctor sano (3 partidas + celular, 88 chequeos) · dev 593/593 · core 1185/1185.

### 7.9094 — Segunda por zonas: el cierre cuadra fecha a fecha (y 3 bugs que salieron al reproducirlo)
- **El −999:** `procesarAscensoDescenso` (data-formato2026.js) ponía ±999 pts a tu club para ORDENAR la Segunda
  (la liguilla ya decidió quién sube o baja) y lo dejaba pegado en la tabla del cierre. Ahora devuelve el puntaje real.
- **La tabla no cuadraba:** las zonas son de 7, cada ronda descansa uno. Tus 2 fechas libres se simulaban fuera del
  calendario (`_simularRondasZonaHasta`) y nunca llegaban al archivo de temporadas. Ahora se anotan ("Fecha libre
  (descansaste)" en la repetición). El playoff de 4° tampoco se anota (la tabla se revierte después, como las liguillas).
  Probado con 8 clubes de Segunda simulando la temporada completa: 0 descuadres.
- **Deuda de centavos:** con 0 < deuda < 0,5, `recotarDeuda` redondeaba a 0, no armaba plan y `tickCuotaDeuda`
  reventaba ("reading 'cuota'"). Salía a veces en `sim_temporadas` (LIM). Se da por pagada.
- **Calibrador motor vs IA:** usaba un solo partido molde para los 200 de prueba = el mismo árbitro siempre. Si tocaba
  uno casero, la brecha daba −0,37 (Segunda: TRA, CNA) y parecía que el motor castigaba al jugador. Ahora el árbitro
  rota como en una temporada real. El motor no se tocó.
- `noticiaPosible` (redes.js) ya no devuelve `undefined` si `E.anio` no es número (el Escritorio reventaba).
- **Dev:** `temporadas_archivo` ya no exime a la Segunda y caza cualquier club con |pts| ≥ 900. Nuevo `deuda_centavos`.
  `test/doctor.sh` suma TRA 2026 (Segunda por zonas) a las partidas por defecto. Al revés: sin el enganche de la fecha
  libre → "TRA 14 pts anotados vs 16"; sin el arreglo de deuda → "2 problema(s)"; con −999 → falla.
- **Anotado, sin tocar (balance):** un club de Segunda arranca sin caja (plata < 120) y le llueven decisiones de
  finanzas (18 en 3 semanas). Si se delegan (simular), el riesgo pasa de 44 a 80+ en 3 semanas y salta la crisis de
  escándalo. Jugando a mano no pasa si eliges bien, pero el arranque es muy brusco. Pendiente para el autor.
- **Estado:** doctor sano (4 partidas + celular, 89 chequeos) · dev 593/593 · core 1185/1185.

### 7.9095 — Cupo de extranjeros (nacional ≠ extranjero en el mercado)
Nuevo `js/extranjeros.js`. Regla real de las Bases ANFP 2026: **Primera inscribe 6 extranjeros y cita 5 por partido;
Primera B inscribe 5.** Segunda: no estaba en las fuentes revisadas → 4 **estimado** (lo dice en pantalla). Otras épocas:
aproximado (3 antes del 2000).
- Extranjero = rasgo `"extranjero"` de los datos (~500 jugadores reales) **o** jugador de una liga de otro país (uno de
  River para un club chileno). Al firmarlo se le deja el rasgo para que siga contando.
- Con el cupo lleno no se puede negociar ni inscribir otro extranjero (hay que vender, ceder o dejar ir uno). El
  preacuerdo con un extranjero espera cupo, no se cobra ni se pierde. Los nacionales entran igual.
- Mercado: 🌎 en cada extranjero y arriba "🌎 Extranjeros 4/6 (máx. 5 por partido)".
- Si el plantel real ya viene sobre el cupo (CC y la U traen 7 marcados), nadie se va: solo no entran más.
- **No hecho:** el tope de citados por partido (5 de 6 en Primera) no se aplica todavía a la lista del partido.
- **Dev:** doctor `cupo_extranjeros` (90 chequeos): enganches presentes; con el cupo lleno un extranjero no entra y un
  nacional sí; un jugador de la liga argentina cuenta como extranjero. Al revés: sin la barrera de `cerrarFichaje` →
  "con el cupo lleno (6) igual se inscribió un extranjero más".
- **Estado:** doctor sano (4 partidas + celular, 90 chequeos) · dev 593/593 · core 1185/1185.

### 7.9096 — Tope de citados por partido + la voz del juego en tú (voseo fuera)
- **Citados (Bases ANFP 2026: Primera 5 por partido):** `onceIdeal` y `listaIdeal` (enganches en `js/extranjeros.js`)
  nunca llevan más extranjeros que el tope. Sale el que menos rinde y entra el mejor nacional de su puesto. Con banca
  manual se respeta tu elección: el hueco queda vacío, no se mete a nadie que dejaste afuera. Plantel ▸ Once probable
  dice "🌎 Extranjeros 7/6 · fuera por el tope de 5 citados: …" y la previa lo avisa en el checklist.
  Colo-Colo 2026 deja fuera a Vozinha y Pastrán; la U, a Juan Ignacio Díaz.
- **Voseo:** ~190 textos de narrador, ayuda y decisiones pasaron de vos a tú (podés→puedes, sos→eres, pagá→paga,
  a vos→a ti, resolvela y seguí→resuélvela y sigue…). Se cambió solo dentro de strings (no comentarios ni variables).
  Queda: el idioma **Chilensis** (`FRASES.cl`, voseo chileno a propósito, solo se corrigieron "podés" y "Elegí") y los
  tuits de hinchas con chilenismos. Typo arreglado: "no fichería" → "no fiches".
- **Dev:** nuevo `sin_voseo` (91 chequeos): escanea los datos en memoria (DECISIONES, BOLSA, EVENTOS, CRISIS, LOGROS,
  ESTATUTOS…, FRASES.neutro) y lo que se pinta en 7 secciones en idioma neutro. Cazó uno real que se me había pasado
  (data-afa-rigor: "te golpea a vos primero"). `cupo_extranjeros` revisa también la lista del partido; al revés: sin el
  enganche de `listaIdeal` → "la lista del partido lleva 7 extranjeros (tope 5 citados)".
- **Estado:** doctor sano (4 partidas + celular, 91 chequeos) · dev 593/593 · core 1185/1185.

### 7.9102 — Penal, tiro libre y córner más PES 2006 · pateo nuevo en celu y PC · el 3D que no se traba
Revisé lo de Grok (7.9097–7.9101, todo verde) y seguí sobre eso sin tocar `penResolver`, `cornerResolver` ni probabilidades.
- **Cámaras (arco3d.js):** penal a 2,4 m y tiro libre a 3,2 m (antes 1,7 y 2,8), a la espalda del que patea: el
  pateador entra entero en el tercio izquierdo, detrás de la pelota (antes pegado al borde, gigante en PC y cortado en
  el celu). La línea de gol y la pelota quedan donde siempre. Córner: cámara más atrás y con más zoom, elegida con una
  búsqueda de 2.880 cámaras (pelota abajo y visible, arco entero, zonas separadas): figuras y área al doble, las zonas
  primer palo / penal / segundo palo pasan de ~15 a ~21 px.
- **Pateo:** la potencia es la **velocidad** del trazo (pico en una ventana de hasta 90 ms), no el tiempo con el dedo
  apretado: suave = colocado, rápido = potente, a lo bestia = se eleva; la curva del trazo es la comba. Antes un trazo
  rápido salía flojo. La barra se llena en vivo mientras deslizas.
- **Teclado en PC (estilo PES):** flechas mueven la mira (en el córner saltan entre las 3 zonas), 1/2/3 el efecto,
  Espacio/Enter patea. Con la escena abierta Espacio ya no pausa el partido de fondo.
- **3D que no se traba:** vigilante de fluidez en `arco-gl.js`: si los primeros cuadros van a menos de ~15 fps (equipo
  sin GPU, driver bloqueado) el 3D se apaga solo, queda el dibujo clásico y se avisa; se recuerda ("lento") y se
  vuelve a prender en Ajustes ▸ Pantalla. Medido en este servidor (sin GPU): el penal pasaba ~450 ms por cada
  movimiento del mouse; con el vigilante el hilo queda 89 % libre. Con la escena quieta (apuntando) el 3D redibuja a
  4 fps en vez de 60 (batería).
- Textos de ayuda del penal, tiro libre, córner y la pista del escenario explican el pateo nuevo.
- **Dev:** nuevo `pateo` (potencia por velocidad, latigazo final, teclado, vigilante, "lento" apaga). Cazó un error mío
  (la ventana se estiraba hasta la pausa inicial). `arco_3d` exige al pateador dentro de cuadro y 18 px entre zonas del
  córner. Al revés: con las cámaras viejas → "penal: el pateador queda fuera de cuadro (x 25…)"; sin teclado →
  "no hay teclado en PC".
- **Estado:** doctor sano (4 partidas + celular, 92 chequeos) · dev 593/593 · core 1185/1185.

### 7.9103 — En el celu un clic ya no te manda arriba · dos layouts forzados menos · barrido de bugs
- **Bug (celu):** en el celular el scroll vive DENTRO de la ventana Aero (`.so-cuerpo`), no en la página. Cada repintado
  de la misma sección (un filtro de Mercado, Plantel, Finanzas, Calendario) recreaba la ventana y volvía a 0. El doctor
  no lo veía porque medía el scroll de la página. Ahora se guarda y se devuelve: envoltorio más externo de `render`
  (`rendimiento.js`, se instala al terminar de cargar, síncrono) + microtarea de respaldo en `ui.js`.
- **Rendimiento:** `render()` ya no lee `offsetHeight` en cada clic (ahora sale de un `ResizeObserver`) y suelta el alto
  y revisa el scroll en el próximo cuadro. Son dos layouts enteros menos por clic dentro de una sección. Un repintado
  nuevo anula lo pendiente del anterior (no te devuelve a un scroll viejo).
- **Medido y descartado:** cargar el código del modo dev solo al abrirlo (264 KB). Con CPU 6× la diferencia de carga
  entra en el ruido (±50 ms en 1,2 s); no vale el riesgo de tocar el orden de carga.
- **Barrido:** 6 temporadas completas en el navegador (CC 2026, Trasandino en Segunda, Wanderers en la B, UC 1991,
  CC 1989, Boca 2026) visitando todas las secciones cada 10 fechas y al cierre, y partidos en vivo dirigidos en celu y
  PC con momentos y balón parado: cero errores de JavaScript.
- **Dev:** `scroll_estable` prueba ahora el scroll de adentro de la ventana en Mercado (la pasada de celular lo
  ejercita). Al revés: sin el arreglo → "celu: repintar Mercado devuelve el scroll de la ventana a 0 (estabas en 300)".
- **Estado:** doctor sano (4 partidas + celular, 92 chequeos) · dev 593/593 · core 1185/1185.

### 7.9104 — El córner en el celu se ve entero · el arreglo del scroll ya no depende de cuándo carga la página
- **Córner en celu:** el escenario vertical recortaba los costados (se veía de x 30 a 330) y el alto sobrante era
  cielo: el arco quedaba cortado a la izquierda y el que cobra pegado a la derecha. `_arcoVista` (ui-partido.js) ahora
  da al córner el ancho entero y limita el escenario a 360×300 (en línea con `!important`, porque la hoja del celu
  fuerza `max-height:none`). Se ve arco, área, jugadores y el que cobra. PC y penal/tiro libre no cambian.
- **Scroll de 7.9103:** el envoltorio se instalaba en `load`; si el juego (o el doctor) arrancaba antes, no estaba.
  Ahora se instala en `DOMContentLoaded` y se revisa otra vez en `load`. Lo cazó la pasada de celular del doctor.
- **Dev:** `arco_3d` simula un escenario de celu vertical y exige que el córner use el ancho entero. Al revés: con el
  recorte viejo → "córner en celu: el encuadre muestra solo 300 de 360 de ancho".
- **Estado:** doctor sano (4 partidas + celular, 92 chequeos, 3 corridas seguidas) · dev 593/593 · core 1185/1185.

### 7.9105 — La pantalla del partido ordenada otra vez (celu y PC), con las mismas preguntas
Pedido del autor: "no se ve bien ordenado y en celu se pierde la cancha, todos los botones; que se vea como antes
(cuando tenía menos preguntas), pero con las mismas preguntas y descripciones".
- **Celu:** la pregunta ya no es una hoja fija que tapa media pantalla: va justo bajo la cancha y la vista vuelve al
  marcador. Se ven juntos marcador, cancha y pregunta. Mientras hay pregunta se esconden las estadísticas de al lado y
  la cancha baja a 190 px (140 en pantallas bajas).
- **PC:** la pregunta va arriba en la columna derecha, al lado de la cancha (antes iba bajo el marcador y empujaba la
  cancha fuera de pantalla).
- **Pregunta compacta:** opciones en grilla de 2 (1 en la columna de PC), título + descripción + efectos en letra chica,
  categorías como etiquetas mínimas. Mismas preguntas, descripciones y efectos. Un solo bloque de estilo
  (`css-partido-orden`) manda sobre las 4 capas viejas que peleaban (movil.css, pulido.css, interfaz-aero).
- **Bug:** al abrir una pregunta, `chatMostrarPistas` bajaba la página hasta el chat en el celu y el anclaje de scroll
  de Chrome seguía al chat que se repinta. Ahora la página no se mueve (`overflow-anchor:none` en el partido) y la
  pregunta trae "💬 Lo que dice la gente ↓" para ir a leer las pistas cuando quieras.
- Barra de control del celu: 6 botones secundarios en una fila (la cámara quedaba sola abajo). Balón parado en el
  celu: el contenido va centrado (el córner dejaba un hoyo).
- **Dev:** nuevo `partido_orden`. `arco_escena_3d` y un test del núcleo leían `String(mostrarAccion)` y no veían a
  través de envoltorios: ahora siguen la cadena (`_docFuente`).
- **Estado:** doctor sano (4 partidas + celular, 93 chequeos) · dev 593/593 · core 1185/1185.

### 7.9106 — Un club chico no nace en llamas (las 2 cosas: caja real y menos lluvia de decisiones)
Medido antes: un club de Segunda arrancaba con ~2 meses de planilla, 9–10 decisiones pendientes (Primera 4–5), y al
simular caía en crisis de escándalo en la semana 5 con el riesgo al 100. Tres causas y un agravante:
- **Caja inicial (data-segunda2026.js):** 4–5 meses de planilla (Trasandino 85 → 200, Santiago Morning 120 → 260…).
  Cifras estimadas.
- **Menos lluvia (arranque-justo.js nuevo):** se arranca con máximo 5 decisiones pendientes; el resto espera en fila y
  entra de a una por semana (no se pierde nada). Las 5 decisiones de plata ("no alcanza para la planilla", "el
  directorio pide caja", sueldos atrasados, sponsors) miran la caja a la escala del club (planilla/1.000, entre 0,35 y
  1): a Colo-Colo no le cambia nada, a la Segunda no le saltan todas la primera semana.
- **Espiral de la quiebra (motor.js):** quedar en rojo subía +3 de riesgo en CADA gasto (hasta +15 a la semana). Ahora
  una vez por semana.
- **El ayudante que decide cuando simulas:** elegía "la primera opción que se pueda pagar" (casi siempre la cara o la
  arriesgada). Ahora elige por valor esperado, pesando cada desenlace (bien/mitad/mal) por su dificultad: castiga
  riesgo y deuda, cuida la caja a la escala del club, y pesa camarín y directorio (paro y despido). Un primer intento
  miraba solo los efectos directos y salió peor (ni veía los desenlaces); lo cazó la traza.
- **Resultado (temporada simulada):** Trasandino, Naval y S. Morning sin crisis de escándalo, riesgo máximo 53–71, caja
  positiva casi toda la temporada; Limache riesgo 14; Colo-Colo y la U bajan la deuda de a poco.
- **Dev:** nuevo `arranque_justo` (caja de Segunda, tope de pendientes, umbral a escala, riesgo 1×/semana, ayudante que
  ve desenlaces). Al revés: ayudante ciego a desenlaces → "prefiere infiltrar al ídolo antes que hacerle caso al médico".
- **Estado:** doctor sano (4 partidas + celular, 94 chequeos) · dev 593/593 · core 1185/1185.

### 7.9107 — Probado como celu barato con 3G: el juego abre al tiro la segunda vez, el partido va más fluido, y todos los clubes con escudo
Prueba nueva (emulación de un Moto G4: 360×640, DPR 3, CPU 4×, 3G lento de 400 kbps y 400 ms): primera carga 81 s
(3,9 MB sin comprimir en el servidor de prueba; GitHub Pages comprime a ~1,2 MB), segunda apertura 9,7 s, partido en
vivo con 15/240 cuadros lentos y un tirón de 1,6 s.
- **Service worker (sw.js):** los archivos con `?v=`, three.js, fuentes e imágenes van **caché primero** (esa URL nunca
  cambia de contenido); `index.html` sigue red primero, pero si tarda más de 3,5 s se sirve la copia. Las claves de caché
  llevan `?v=` (una versión nueva nunca recibe un archivo viejo). **Segunda apertura con 3G lento: 9,7 s → 0,9 s. Sin
  internet: abre en 0,7 s.**
- **three.js se bajaba dos veces** al abrir (el `prefetch` + la precarga): ahora el `<link>` es `rel=alternate` (no descarga;
  el service worker lo guarda igual para jugar sin internet), y con ahorro de datos, 2G/3G, ≤2 GB de RAM o modo liviano
  no se precarga: baja en el primer balón parado (mientras, dibujo clásico).
- **Cancha del partido (cancha.js):** `_cvSize` leía `clientWidth` e `innerHeight` en CADA cuadro (layout forzado 60 veces
  por segundo mientras el relato cambiaba): ahora con ResizeObserver y el evento resize. Colores de camiseta
  memorizados. Densidad 1 en modo liviano o ≤2 GB. Resultado: tareas largas > 150 ms en el partido: 3 → 0–1; cuadros
  lentos 15 → 6 de 240; procesador libre 36 % → 49 %.
- **Escudos para todos:** `escudoSVG` ya no devuelve vacío: por id, por nombre (tabla nueva `ESCUDOS_NOMBRE` con los 20
  rivales de CONMEBOL y sus colores reales) o generado con la sigla en colores neutros (no se inventan colores de clubes
  de 1925). Escudos nuevos en el **marcador del partido**, la tabla del final del partido, el mercado (club de cada
  jugador) y las temporadas pasadas.
- **Flujo real tocando** (celu): arranque → club → época → dock → Jugar → decisiones → partido → semanas: sin errores
  de JS.
- **Dev:** `escudos_todos` (106 clubes: con archivo libre, estilizados, generados; ninguno sin escudo; marcador con
  escudos) y `rendimiento` vigila que la cancha no vuelva a medir la página por cuadro.
- **Estado:** doctor sano (4 partidas + celular, 95 chequeos) · dev 593/593 · core 1185/1185.

### 7.9108 — La liga argentina se jugaba sin Clausura · el relato dice el resultado como el marcador
- **Bug grave (data-argentina2026.js):** los envoltorios de `terminarPartido` y `resolverCopa` estaban en un archivo que
  carga en la línea 108 de index.html, pero `terminarPartido` nace en partido.js (línea 112): el `typeof` daba
  "undefined", el envoltorio se saltaba en silencio y **la temporada argentina terminaba después del Apertura** (14
  fechas). Ahora van en `_hookArgTardio()`, que se llama al cargar y otra vez en DOMContentLoaded (como ya hacía 2006 con
  `_hookFase2006`), y heredan las marcas de los envoltorios de abajo. Temporada completa de Boca: 14 → 28 fechas.
- **Archivo de temporadas con Apertura + Clausura:** al arrancar el Clausura la tabla vuelve a cero y el archivo
  restaba goles contra la tabla del Apertura (goles negativos, 15 descuadres). Ahora la base vuelve a cero con la tabla,
  y el cierre compara contra la tabla anual (Apertura + Clausura). 0 descuadres.
- **Relato:** `marcadorTxt` ponía tu club primero aunque jugaras de visita ("Colo-Colo 0 - 2 Limache" con el marcador en
  "Limache 2 - 0 Colo-Colo"). Ahora el local primero, como en la tele.
- **Dev:** nuevo `ganchos_instalados` (de comportamiento, no de marcas): juega de verdad la última fecha de la primera fase
  de Argentina, 2006 y la Segunda y verifica que el torneo pase a la siguiente. Al revés: sin el gancho tardío →
  "Argentina: se juega solo el Apertura". `partido_orden` vigila el orden del resultado en el relato.
- **Estado:** doctor sano (4 partidas + celular, 96 chequeos) · dev 593/593 · core 1185/1185.

### 7.9109 — 38 escudos reales nuevos (licencia libre verificada) · ningún club sin escudo
Pedido del autor: "añade TODOS los logos". Regla del juego: solo sin copyright (CLAUDE.md), así que se usó lo único
legal y verificable: Wikimedia Commons con licencia libre.
- **Método:** para cada club sin escudo real se buscó su artículo en Wikipedia en español (que no acepta imágenes de
  "uso justo": todo lo que muestra está en Commons), se exigió que el título calce con el nombre del club, que la imagen
  sea un escudo, y se verificó la licencia en la API de Commons (PD, CC0, CC BY, CC BY-SA). Miniaturas de 200 px.
- **Revisión a ojo** (hoja de contacto): se descartaron 5 cruces equivocados (U. de Concepción → escudo de la
  universidad; Racing → Racing de Córdoba; River de CONMEBOL → River uruguayo; Universitario → Universitario de Sucre;
  Libertad → otro Libertad).
- **Resultado:** 106 clubes · **55 con escudo real** (antes 17) · 43 estilizados · 8 generados · 0 sin escudo.
  Sumados: 21 de AFA (River, Boca, Racing, Independiente, San Lorenzo, Vélez, Estudiantes…), Temuco, Linares, Colchagua,
  Concón National, Morning Star (1925) y los de CONMEBOL (Palmeiras, São Paulo, Cruzeiro, Peñarol, Olimpia, Bolívar,
  Junior, Sporting Cristal, IDV…, por nombre `"n:Nombre"`). Créditos (autor y licencia) en `img/FUENTES.md`.
- **Dev:** `test/correr_dev.sh` comprueba que cada escudo nombrado exista en disco y que los de Commons tengan crédito.
  Un test del núcleo pedía que la Segunda fuera solo SVG: ahora acepta archivo local (svg/png/jpg).
- **Estado:** doctor sano (4 partidas + celular, 96 chequeos) · dev 593/593 · core 1185/1185.


### 7.9110 — Banco de pruebas por equipo: cada club, cada época, 3 temporadas · y los 5 bugs que destapó
Camino a la 8.00 (pedido del autor: "pulir lo que hay y después solo añadir equipos y probar que cada uno funcione,
histórico o normal"). Archivos: `js/dev-banco.js` (nuevo), `test/banco.sh`+`banco.js`, `test/saves.sh`+`saves.js`+
`test/saves/*.json.gz` (nuevos), `js/ui.js`, `js/carrera.js`, `js/motor.js`, `js/data-liga.js`, `js/arranque-justo.js`,
`js/partido.js`, `js/ui-partido.js`.
- **Banco por equipo:** `bash test/banco.sh` juega una temporada con TODOS los clubes elegibles × cada época de inicio
  (base y glorias) × modo (255 partidas, 16 s en 6 procesos). `TEMPS=3` encadena 3 años (765 temporadas). Arranca por el
  mismo camino del botón Empezar: se extrajeron `clubesElegibles()`, `puntosDeInicio(id)` y `argsInicio(...)` de
  `ui.js`. Revisa plantel ≥18 con arquero, tabla, liga, fixture, calendario, caja sin NaN, archivo sin descuadres y el año
  siguiente. Mide los despidos en la primera temporada (tope 25 %).
- **Bug 1 · el directorio echaba a medio banco en la primera temporada** (142 de 255, incluido Racing saliendo 1°). Dos
  causas medidas con una sonda de `aprob`: (a) el ayudante que decide al simular pesaba igual al directorio en +50 que en
  −60 y seguía aceptando "+12 camarín / −8 directorio" (Mejorarle el contrato, Echarlo y limpiar la interna…); ahora
  `pesoGrupoAyudante()` sube el peso de un grupo cuando baja de 20. (b) Perder restaba −3 y ganar sumaba +2: un equipo de
  media tabla se hundía solo por serlo; ahora −2/+2. Resultado: 24–30 de 255 (~10 %), todos abajo y con mandato fallido.
- **Bug 2 · Argentina y 2006 sin Clausura desde el 2º año.** La fase (`argFase`/`fase2006`) y la tabla del Apertura
  sobrevivían al año nuevo: 14 de 28 fechas en Argentina y 18 de 36 en 2006, archivo descuadrado. `nuevoAnio` las
  reinicia antes de armar el calendario.
- **Bug 3 · fixture real con clubes que ya no están.** En 2026 el calendario usa cruces del fixture oficial; si la
  simulación bajó a Limache y subió a Cobreloa, Limache seguía apareciendo, alguien quedaba sin partido o jugaba dos
  veces y tu club perdía fechas (27 de 30). `emparejarFecha` usa un cruce oficial solo si los dos siguen en la liga, y
  `construirCalendario` descarta el fixture real de tu club si un rival ya no está.
- **Bug 4 · cambiar de club te cambiaba la vida.** `aceptarClub` rehacía la partida: el DT rejuvenecía, perdía pareja,
  hijos, bolsillo, logros y la sombra (cambiar de club lavaba el pasado), y la partida perdía su ranura. Ahora
  `PERSONALES` (perfil, personal, logros, sombra, records, dinastía, config, ranura) viaja contigo.
- **Bug 5 · partidas viejas con un club dos veces en la fecha** (save de 7.9003): `sanearJornadas()` repara al cargar las
  fechas por jugar.
- **Partidas viejas:** `bash test/saves.sh` carga saves hechos corriendo de verdad 7.9003, 7.9053 y 7.9090 (4 clubes
  cada uno), pinta las 13 secciones y termina la temporada.
- **Deuda L1 cerrada:** borradas las 8 funciones duplicadas (~280 líneas muertas en `ui-partido.js` y `partido.js`).
  `DEUDA` queda vacía: cualquier duplicada nueva hace fallar `correr_dev.sh`.
- **Dev (8 chequeos nuevos, todos verificados al revés):** `datos_clubes` (validador para clubes nuevos: ficha,
  indicadores, caja, escudo, color por época), `ayudante_directorio`, `apertura_cada_anio`, `fixture_limpio`,
  `cambio_club_vida`, `banco_tu_club` (tu club juega una temporada, pesado), `save_ida_vuelta` (tu partida recarga y
  sigue, pesado), `banco_no_guarda` (el banco no pisa tu guardado: `nuevaPartida` guardaba). Funciones:
  `bancoUno`, `validarDatosClub`, `probarSaveViejo`, `fixtureProblemas`.
- **Medido y no tocado:** los clubes chicos terminan el año con 100–300 más de deuda (crédito que deja la caja en 120).
  Es crudo pero coherente con Segunda/B; queda para cuando el autor diga qué le quedó corto de la economía.
- **Estado:** doctor sano (4 partidas + celular, 104 chequeos) · dev 593/593 · core 1185/1185 · banco 255×3 sano ·
  saves 12/12.

### 7.9111 — Cancha cenital tipo GTA con dibujo tipo PES · sin parpadeo en el celu · balón parado poblado · Vida a escala
Archivos: `js/cancha.js`, `js/ui-partido.js`, `js/interfaz-aero.js`, `js/arco-gl.js`, `js/reputacion.js`,
`js/motor.js`, `js/vida-hoy.js` (nuevo), `js/dev-banco.js`, `css/pulido.css`, `ChatDeTrabajIA.md`.
- **Parpadeo del partido en el celu (causa medida con captura cuadro a cuadro):** cada repintado del partido ponía un
  canvas nuevo y vacío, y en modo liviano (30 cps) el primer dibujo se saltaba → la cancha salía verde lisa por
  instantes. Además, con pregunta abierta un `max-height` de CSS aplastaba la cancha y la estiraba de vuelta al
  responder. Ahora `canchaReusable()` devuelve el mismo canvas entre repintados, `montarCancha()` dibuja al tiro,
  el `ResizeObserver` sigue al canvas si cambia de contenedor, y el alto con pregunta lo pone `_cvSize` sin
  romper el 105×68. Antes: varios cuadros vacíos por minuto; después: 0 en 675 cuadros.
- **Cancha en vivo nueva (pedido: "como el GTA 1/2 pero con gráfica de PES"):** cámara cenital que sigue la pelota
  con retardo (34 m de largo a la vista; tocando la cancha se alterna con la vista completa, se guarda en
  `E.config.camCancha`). Mundo en metros con textura del estadio pintada una vez (pasto a franjas con damero y
  grano, luz de 4 focos, zonas peladas, líneas FIFA, banderines, carteles LED, tribuna con gente vista desde
  arriba). Jugadores vistos desde arriba: dos sombras de focos, piernas y brazos que se cruzan al correr, hombros
  con degradé de la camiseta, número, cabeza con pelo (piel y pelo fijos por jugador); miran hacia donde corren o
  a la pelota. Pelota con gajos que giran y altura con sombra corrida. Arcos con red que se infla con el gol y
  travesaño por encima de los jugadores. Radar abajo a la derecha y el nombre del que lleva la pelota. La
  simulación no cambió, salvo dos jugadas nuevas: **conducciones** (el dueño encara un rato) y la **estirada del
  arquero** en los remates. 1,6 ms por cuadro.
- **Balón parado 3D poblado ("hay como 5 en cancha"):** el SVG solo trae a los que sirven para apuntar; el 3D ahora
  completa la jugada con `sitiosExtras(cam)`: córner con ~20 en el área y el árbitro, tiro libre con 13 (a los
  costados, sin tapar el arco) y penal con todos fuera del área a 9,15 m. En celular liviano va la mitad. El
  penal casi no cambia en pantalla: la cámara está detrás del pateador y por reglamento nadie más cae en cuadro.
  Estadio: la tribuna del fondo se aleja (pista de tartán), dos bandejas con anillo LED y fotógrafos detrás del arco.
- **Vida:** tarjeta **"Tu vida hoy"** arriba (edad, bienestar, pareja, hijos, cuántas semanas aguantas sin sueldo,
  sombra) con lo que te está pasando dicho sin anestesia (`verdadesDeTuVida()`, sale del estado), accesos rápidos a
  cada panel y la edición de identidad plegada. **La plata de la vida estaba en otra escala:** el DT cobraba 8 M por
  semana en cualquier club (en Segunda casi lo de Colo-Colo) y una cita costaba hasta 30 M. Ahora el sueldo es del
  **contrato** (`sueldoContratoDT()`, ≈22 % de la planilla / 52: Colo-Colo ~15, Audax ~5, Segunda ~2, 1925 ~0,6),
  los ahorros iniciales son 5 semanas de ese sueldo, y todos los gastos personales van con `costoVida(a,b)` a esa
  escala. El sueldo semanal ya no se redondea a entero. "soltero" → "sin pareja".
- **Texto ilegible:** la línea chica de los botones azules (charla del entretiempo) salía azul oscuro sobre azul.
- **Dev (5 chequeos nuevos, verificados al revés):** `cancha_sin_parpadeo`, `boton_texto_chico`,
  `balon_parado_poblado` (cantidad y reglamento sin WebGL), `vida_a_escala`; el banco además revisa que el sueldo
  del DT no pase un tercio de la planilla en los 255 arranques.
- **Prompts:** al final de `ChatDeTrabajIA.md`, encargos para Sonnet 5.5 (eventos de Vida, textos del balón parado), Grok 4.6
  modo build (camisetas reales en la cancha, reacción del área en el 3D, caja real de B y Segunda) y ChatGPT
  (playtest de jugador nuevo).
- **Estado:** doctor sano (4 partidas + celular, 108 chequeos) · dev 593/593 · core 1185/1185 · banco 255 sano ·
  saves 12/12.

### 7.9112 (Claude, Sonnet 5.5) — S1 y S2 del encargo de texto: la vida que el poder cobra · carteles del balón parado
**Archivos:** `js/reputacion.js`, `js/vida-hoy.js`, `js/ui-partido.js`, `js/cancha.js`, `js/dev-doctor.js`
- **S1 · Vida.** 16 eventos nuevos en `VIDA_PROC` (12 cruzan tu poder o tu sombra: el médico que pide entradas, el amigo
  representante, el sobre que encuentra tu pareja, la directora del colegio, la llamada de las dos de la mañana, el
  banco, la sociedad de representantes…), 8 dilemas nuevos en `DILEMAS_CITA` y 12 frases nuevas en `verdadesDeTuVida()`.
  Toda la plata personal va por `costoVida()`. Sin moraleja: el juego cuenta lo que pasa y no dice que estuvo mal.
- **Un cambio de código mínimo (avisado):** `VIDA_PROC` aceptaba cualquier evento con cualquier partida ("tu pareja
  encuentra un sobre" sin pareja). Se agregó `req` opcional y `vidaProcElegibles()`; `dispararVidaProc` usa el filtro.
  No dupliqué el cuñado: ya vive en `FAVORES_PODER` (poder-sombra.js) y me habría repetido.
- **S2 · Balón parado.** El cartel separaba mal quién cobra de cómo cobrar. Ahora `introBalonParado(tipo,P,pateador,arquero)`
  elige entre 6 líneas de relato por tipo según marcador (ganando/empatando/perdiendo) y momento (antes o después del 80'),
  sin repetir la última; la instrucción queda palabra por palabra (`_BP_INSTR`). En tanda de penales queda el cartel de antes.
  `CV_CARTELES` (cancha.js): golazo, gol en contra, gol sobre la hora y gol del empate, ≤22 caracteres, uno si lo hago yo
  y otro si lo hace el rival; el dibujo del cartel no cambió.
- **Voseo viejo:** "fortalecela" y "llevame" en `reputacion.js`, corregidos.
- **Doctor (verificados al revés):** `vida_eventos` (formato, `req`, cada opción corre sin NaN, plata sin `ri()`, ≥8 eventos
  con poder, voseo y repetidos) cazó un "tenís" inyectado; `balon_parado_textos` (cada tipo × 6 situaciones varía y no repite,
  instrucción intacta) cazó un cartel de 34 caracteres.
- **Estado:** doctor sano (4 partidas + celular, 110 chequeos) · dev 593/593 · core 1185/1185. `VERSION` sin tocar.

### 7.9113 — Tema insano: la barra de Jugar vuelve a la pantalla · merge de Sonnet 7.9112 · ROAD TO 8.00
Archivos: `css/temas7.css`, `js/dev-banco.js`, `CHECKLIST_8.md`, `ChatDeTrabajIA.md` (+ lo de Sonnet 7.9112).
- **Insano, botón Jugar abajo:** el tema animaba `filter:hue-rotate` en el `body`. Un `filter`/`transform` en un
  ancestro vuelve relativo a él todo lo `position:fixed`, así que la barra de Jugar (`#avanceGrande`) quedaba al final
  de la página y no pegada a la pantalla. Se saca la animación del body; lo loco del tema sigue en el fondo y las
  cabeceras animadas (7.9087).
- **Dev:** `fijos_sin_atrapar` recorre los 4 temas y revisa que ningún ancestro de lo fijo (barra, dock, control del
  partido) lleve filter/transform/backdrop-filter/will-change/contain. Al revés: con el filter del insano →
  "#avanceGrande queda atrapado por body (filter: hue-rotate)".
- **Merge de Sonnet 7.9112** (rama `claude/preguntas-mundo-vivo-ion29g`): 16 eventos de Vida que cruzan el poder,
  8 dilemas de cita, 12 verdades, `introBalonParado()` y `CV_CARTELES`; doctor `vida_eventos` y `balon_parado_textos`.
  Validado con las 5 pruebas.
- **ROAD TO 8.00:** revisión completa arriba de `CHECKLIST_8.md` (estado de las 4 puertas, qué pulir en orden y quién).
- **Medido:** despidos en la primera temporada 14 % (antes ~11 %); dentro del tope, a vigilar con los eventos nuevos.
- **Estado:** doctor sano (4 partidas + celular, 111 chequeos) · dev 593/593 · core 1185/1185 · banco 255 sano ·
  saves 12/12.
### 7.9114 — Camisetas reales en la cancha cenital (sobre 7.9113) en la cancha cenital
Archivos: `js/data-kits.js` (nuevo), `js/cancha.js`, `js/dev-banco.js`, `index.html`, `js/util.js`.
- Cada club del selector (Primera, B, Segunda, Argentina) y Cobresal/Fernández Vial de 1991 y 2006 salen con camiseta, short y medias. La franja solo donde la fuente la nombra (la UC, Audax, la UdeC, River, Boca y los rayados argentinos).
- Si las camisetas chocan (distancia RGB menor a 120), el rival pasa al kit de visita. Si igual chocan, queda la camiseta de emergencia de antes y se le saca la franja, para no pintar una raya sobre un color inventado.
- El arquero de la cenital sigue en oro y verde agua: no usa el kit de campo. El short y las medias de los demás salen del kit.
- La franja se recorta a la elipse del hombro (una faja, tres rayas o la banda). Sin degradé nuevo.
- Fuera, sin inventar short: Primero de Mayo, Eleuterio Ramírez, Gold Cross, Morning Star, Barcelona, Santiago National, Nacional, Loma Blanca. English tiene camiseta azul documentada (Litoral Press, 19 abr 2025) y nada más: también queda fuera.
- Doctor `kits_clubes`. Al revés: un hex `blanco` y una franja `diagonal` fallan.
- No se tocó la simulación (`_cvJuego`, `_cvDecidir`, `_cvPasoGol`), las cámaras del 3D ni el motor.
- Se revalida encima de 7.9113 (el 7.9112 ya lo había usado Sonnet). Doctor sano, 112 chequeos (4 partidas + celular) · dev 593/593 · core 1185/1185 · banco 255 sano.



### 7.9115 — Puerta 3 medida con CPU 6×: entrar al partido sin trabón · merge de 7.9114 (camisetas)
Archivos: `js/cancha.js`, `js/dev-banco.js`, `CHECKLIST_8.md` (+ merge de `main` 7.9114: `js/data-kits.js`).
- **Medición de la puerta 3** (Chrome con CPU 6× más lenta, 360×640): secciones 37–212 ms (tope 400), avanzar semana
  248–337 ms (tope 400), partido en vivo 2,5 % de cuadros lentos (tope 5 %). **Puerta 3 cumplida.**
- **Trabón al entrar al partido (1,4–2,9 s con CPU 6×):** perfilado con el profiler de Chrome. La textura del estadio
  pintaba ~17 mil personas con un `fill()` cada una y se armaba en el primer cuadro. Ahora el público va en un `Path2D`
  por color (19 fill en vez de ~1.800 por cada mil m²), en equipos flacos la textura va a 8 px/m, y
  `precalentarCancha()` la arma en un momento muerto (`requestIdleCallback` tras cargar). El rótulo del que lleva la
  pelota memoriza fuente y ancho. Entrar al partido: ~0,7 s hasta pintar con CPU 6× (~0,12 s en un celu normal).
- **Merge de 7.9114** (subido directo a `main`: camisetas reales en la cancha, `KITS`, doctor `kits_clubes`); choque
  en `js/dev-banco.js` resuelto dejando los dos chequeos.
- **Dev:** `cancha_textura_liviana` cuenta los trazos al armar la textura (tope 400) y exige `precalentarCancha`. Al
  revés con el código anterior: "armar la textura hace 1787 fill() y 1790 arc()".
- **Estado:** doctor sano (4 partidas + celular, 113 chequeos) · dev 593/593 · core 1185/1185 · banco 255 sano (10 %
  despidos) · saves 12/12.

### 7.9116 — Duelos en sala (código + contraseña, tipo Gartic/Haxball) · selector de equipos nuevo con "Próximamente" · seguridad
Archivos: `js/multi.js` (reescrito), `js/vendor/peerjs.min.js` (nuevo, MIT) + `js/vendor/LICENCIAS.md`, `js/cancha.js`,
`js/ui.js`, `js/data-proximamente.js` (nuevo), `js/ajustes-real.js`, `js/idiomas.js`, `js/motor.js`, `js/reputacion.js`,
`servidor.js`, `server/index.js`, `css/inicio.css`, `css/pulido.css`, `js/dev-banco.js`, `test/duelo.sh`+`duelo.js`+
`peer_falso.js`, `test/servidores.js` (nuevos), `test/correr_dev.sh`, `test/pruebas_core.js`.
- **Duelos rehechos** ("no funciona, es engorrosísimo"): antes había que copiar y devolver dos códigos gigantes.
  Ahora es una **sala**: el que crea recibe un código de 5 letras (sin O/0/I/1 para dictarlo sin errores), le pone
  contraseña si quiere y comparte el código o el link `?sala=CODIGO`. Sin servidor propio (sin Railway): PeerJS usa un
  buzón público gratuito solo para presentar a los dos navegadores; el juego viaja directo (WebRTC). PeerJS se baja
  recién al abrir Duelos. La conexión directa de antes queda en "Opciones avanzadas" por si el buzón no responde.
- **El duelo se ve como un partido:** marcador con escudos y minuto, la misma cancha cenital (`cvDueloMontar`) que
  marca el dominio de cada jugada y repite los goles, relato jugada a jugada y opciones compactas. 9 jugadas con un
  reloj de 15 s por jugada: si alguien no elige, juega "equilibrado" (antes el duelo quedaba colgado).
- **En Ajustes:** pestaña **🎮 Duelos** con el botón y la elección de dónde va el acceso rápido (Inicio, Escritorio,
  Carrera, Redes o solo Ajustes).
- **Seguridad de los duelos:** la contraseña nunca viaja (va su hash SHA-256 con el código); 6 claves malas cierran
  la sala; todo mensaje del rival pasa por `mpValidarMsg` (lista blanca de tipos, números en rango, clubes de la
  lista, 2 KB máx.) y un tope de 25 mensajes por segundo; nombres limpios y escapados. Antes el id de club que mandaba
  el rival se pintaba sin escapar (XSS).
- **Selector de equipos:** filtros con bandera y cantidad (en el celu en filas, antes se cortaban), cada club dice en
  qué épocas se juega (1925 · 1991 · 2006 · 2026 y 🏆 glorias), se recuerda el último filtro. **Próximamente:**
  🇦🇷 Primera Nacional (34 clubes) y 🇧🇷 Brasileirão Série A (20), con candado: se ven, no arrancan partida. Lista de
  clubes **tentativa** (encargo a Grok confirmarla con fuente antes de la 8.00).
- **Seguridad de los servidores** (probados atacándolos): `servidor.js` se caía con una URL mal formada, aceptaba
  POST sin tope, servía archivos ocultos y `server/` (datos de usuarios) y tenía un bug de prefijo de carpeta.
  `server/index.js` guardaba los tokens en claro, dejaba saltarse el límite de intentos inventando `X-Forwarded-For`
  (ahora solo con `TRUST_PROXY=1`, último valor), comparaba la clave de admin sin tiempo constante y servía ocultos.
  Contra la versión anterior la prueba marca 6 fallas; ahora 0.
- **XSS por partida manipulada:** el nombre de la pareja vive en `pareja.n` y al cargar se limpiaba `pareja.nombre`;
  un archivo de partida compartido ejecutaba código al abrir Vida. Ahora se limpia `n` (y los matches) y se escapa al
  pintar.
- **Dev:** `duelos_seguros`, `ligas_proximamente`, `xss_partida_cargada` (verificados al revés; el de XSS se corrigió
  porque el `onerror` corre después del repintado). Pruebas nuevas enganchadas a `correr_dev.sh`: `test/duelo.sh`
  (dos copias del juego arman sala, prueban clave mala/buena, nombre malicioso, 9 jugadas, marcador espejado, cierre
  por fuerza bruta) y `test/servidores.js` (14 ataques).
- **No verificado desde acá:** el buzón público real de PeerJS (este entorno no deja salir a ese servicio). La lógica
  entera está probada con el buzón de prueba; falta abrir una sala entre dos celulares de verdad.
- **Estado:** doctor sano (4 partidas + celular, 116 chequeos) · dev 593/593 + servidores + duelos · core 1185/1185 ·
  banco 255 sano · saves 12/12.

### 7.9117 — Seguridad: limpieza profunda de toda partida que se carga
Archivos: `js/util.js`, `js/motor.js`, `js/dev-banco.js`, `index.html` (`?v=`).
- **Qué:** `saneaProfundo(E)` recorre la partida entera al cargar (`normalizarEstado`: archivo importado, nube, slot
  local). Cada texto conserva solo `<b> <i> <em> <strong> <br>`; cualquier otra etiqueta (`<img onerror>`, `<script>`,
  `<svg onload>`…) se borra. Quita claves `__proto__`/`constructor`/`prototype` (contaminación de prototipo) y la foto
  de perfil que no sea `data:image/...;base64` (una URL externa filtraba tu IP a quien la pusiera). Antes solo se
  limpiaban los campos conocidos; una partida envenenada colaba HTML por avisos, crónica, memoria, sombra y agenda.
- **Costo:** 0–5 ms por carga; 0 cambios sobre partidas normales (saves viejas 12/12 intactas).
- **Dev:** `xss_partida_cargada` ahora envenena también avisos, bandeja, crónica, memoria, sombra, agenda, la foto y el
  prototipo, y revisa 7 secciones. Al revés (sin `saneaProfundo`): "4 problema(s) | la foto de perfil acepta una URL
  externa / «escritorio»: 3 <img onerror> / «vida»: 3 / «avisos»: 2".
- **Revisado sin cambios:** `/api/datos` (nadie lo aplica), service worker (no cachea `/api` ni la nube, solo mismo
  origen + CDN permitidos), mensajes de duelo (lista blanca `mpValidarMsg`), código manual de duelo (tipo y largo).
- **Estado:** doctor sano (4 partidas + celular) · dev 593/593 · core 1185/1185 · banco 255 sano (9 % despidos) ·
  saves 12/12.

### 7.9118 — Seguridad: CSP estricta, huella del CDN, iframes ajenos, ranuras que no se pisan, blindaje de la nube
Archivos: `index.html` (CSP + referrer), `js/util.js` (`CSP_VIOLACIONES`, `globalPorNombre`), `js/data-escudos.js`,
`js/ui-partido.js`, `js/dev-doctor.js`, `js/dev-cobertura.js`, `js/ventanas.js`, `js/ui.js`, `js/motor.js`,
`js/nube.js`, `js/servidor.js`, `js/multi.js`, `servidor.js`, `server/index.js`, `.github/workflows/verificar.yml`,
`SETUP_NUBE.md`, `GUIA_HUMANO.md`, `test/correr_dev.sh`, `test/duelo.js`, `test/servidores.js`, `js/dev-banco.js`.
- **CSP** (`<meta http-equiv="Content-Security-Policy">`): solo corre el código del juego (`script-src 'self'`, sin
  inline ni `eval`), imágenes solo de Commons/logos/`data:`, conexiones solo al mismo sitio, Supabase y el broker de
  PeerJS; `object-src`/`frame-src 'none'`, `form-action 'none'`. Probado en Chromium por http: un `<img onerror>`,
  un `<script>` y un link `javascript:` inyectados no corren, y un píxel de rastreo externo se bloquea. Jugando
  normal (12 secciones, penal 3D, carga de PeerJS): 0 bloqueos.
- Para que la CSP no rompiera nada: los dos `onerror="…"` escritos en HTML (escudos, foto del periodista) pasan a
  atributos `data-*` + un escuchador de captura. El del escudo además metía el id del club **dentro de código JS sin
  escapar**; ahora va escapado. El texto del escudo SVG también se escapa. Los 3 `eval` del modo dev se cambiaron por
  `globalPorNombre()` (lista explícita). La suite dev permite eval solo en su copia de prueba, marcada.
- **7.css del CDN con huella SRI**: si lo cambian en unpkg, el navegador no lo aplica y se usa la copia local (probado:
  original → CDN; adulterado → local; sin red → local).
- **Servidores**: `X-Frame-Options: SAMEORIGIN` + `frame-ancestors 'self'` + nosniff en lo que sirven (nadie mete
  el juego en un iframe ajeno para hacerte clickear). `test/servidores.js` lo exige.
- **Ranuras**: una partida importada o bajada de la nube traía el `_slot` del aparato donde nació y, si calzaba con
  otra partida tuya, guardar la pisaba sin avisar. Ahora ocupa la ranura de la que reemplaza (o una nueva);
  `normalizarEstado` descarta ranuras con forma rara. Archivos de más de 25 MB se rechazan antes de leerlos. Una
  bajada de la nube que no es partida se rechaza.
- **Nube**: tope de 6 MB por subida en el cliente; `SETUP_NUBE.md` §2b trae el SQL para el autor (tope en la base,
  `revoke` a anon, `force row level security`) y 3 consultas para comprobar que nadie lee partidas ajenas.
- **Railway**: `SERVIDOR_CONFIG.base` vacío. Una URL de Railway abandonada la puede reclamar otro y recibir las claves.
- **CI**: el workflow corre con `permissions: contents: read` y sin guardar credenciales.
- **Duelos**: aviso honesto en el panel (la conexión directa deja ver tu IP al rival; el rival no toca tu partida).
- **Dev:** `csp_estricta` (política, que de verdad se aplique —eval tiene que fallar—, nada de `on*=` en pantalla,
  CDN con huella, servidor propio en la lista, bloqueos de la sesión) y `partida_externa_no_pisa`. Al revés: sin CSP
  → "index.html no tiene CSP…"; con `'unsafe-inline'` → falla; con el `E=nuevo` viejo → 4 problemas. Chequeo
  estático en `correr_dev.sh`: CSP de index.html y ningún manejador inline en los `.js`.
- **Estado:** doctor sano 118/118 (4 partidas + celular) · dev 593/593 · core 1185/1185 · servidores y duelos verdes ·
  banco 255 sano (12 % despidos) · saves 12/12.

### 7.9119 — Rendimiento para celus flacos · nube y Railway desconectados
Archivos: `css/aero7.css`, `css/temas7.css`, `css/base.css`, `css/aero.css`, `css/temas.css`, `js/util.js`, `js/ui.js`,
`js/data-grok-plus.js`, `js/data-alma-arg.js`, `js/data-caza-97.js`, `js/nube.js`, `js/dev-banco.js`,
`test/correr_dev.sh`, `test/pruebas_core.js`, `HOSTING.md`, `GUIA_HUMANO.md`, `railway.json` (borrado).
- **El juego quieto gastaba CPU.** Las 8 barras de progreso de Aero animaban `left` para siempre (layout + pintado en
  cada cuadro): **8,4 % de CPU sin hacer nada → 0 %**. El tema insano animaba `background-position` de la pantalla
  y de cada cabecera: **10,8 % → 0,2 %** (y la cabecera ya no tiene la costura que la cruzaba). También el punto de
  "en línea", el "EN VIVO" y la barra `.aero-progress`. Todo pasa a transform/opacity (lo mueve la tarjeta gráfica).
  Se borraron `barLoad` y `locura`, que ya estaban apagadas.
- **Modo liviano** (se prende solo en equipos flacos): los paneles fuera de pantalla no se calculan
  (`content-visibility:auto`). Cambiar de sección: **59 → 33 ms** en PC (−43 %). Probado en PC y celu: ningún panel
  visible queda en blanco al entrar (el vacío que salía en capturas de página completa era un artefacto de la captura).
- **Abrir el juego:** mientras cargan los 130 scripts solo se calcula el splash (lo de atrás estaba oculto igual y se
  restilaba entre script y script). `aplicarGrokPlus` calculaba los pares de cada fecha de 1991 una vez por club (450
  llamadas → 30) y `data-alma-arg` armaba un formateador Intl por club. CPU 6×, apertura repetida: **~4,2 → ~3,6 s**.
  Si abrir ya tomó más de 3 s, el splash muestra los botones al tiro (sin la espera de 1,3 s con frases).
- **`plata()`**: formateadores armados una vez. `toLocaleString` con opciones armaba uno por llamada: **28× más
  rápido**, mismo texto (0 diferencias en 5.000 montos al azar).
- **Filtro de decisiones**: el texto de cada carta se arma una vez (WeakMap). En la temporada rápida no se nota (ruido).
- **Nube y Railway:** el Supabase nunca se activó; `NUBE_CONFIG` queda vacío, y sin nube el jugador ve "llega más
  adelante" + cómo descargar su partida (el formulario de URL/llave solo en modo dev). `railway.json` borrado;
  `HOSTING.md` queda como receta. Borrar las cuentas es del autor (`GUIA_HUMANO.md` §1).
- **Dev:** `reposo_sin_repintar` (en 4 secciones, ninguna animación infinita anima algo que no sea transform/opacity)
  y `liviano_paneles` (content-visibility puesto y nada fixed/sticky encerrado en un panel). Al revés: con el
  `aero7.css` viejo → "2 animaciones infinitas que repintan"; sin la regla → falla. Chequeo estático en
  `correr_dev.sh`: ninguna `@keyframes` infinita con propiedades que repintan.
- **Estado:** doctor sano 120/120 (4 partidas + celular) · dev 593/593 · core 1185/1185 · servidores y duelos verdes ·
  banco 255 sano (12 %) · saves 12/12.

### 7.9120 — 🥔 Modo papa: el juego completo para celus flacos (se junta en un archivo en el equipo del jugador)
Archivos nuevos: `js/papa-armar.js`, `js/papa.js`, `test/papa.sh`, `test/papa_armar.js`, `test/papa_chk.js`,
`test/papa_sw.mjs`, `.gitignore`. Tocados: `sw.js`, `index.html`, `css/temas7.css`, `js/util.js`, `js/ui.js`,
`js/cancha.js`, `js/arco-gl.js`, `js/ventanas.js`, `js/dev-banco.js`, `test/correr_dev.sh`.
- **Pedido del autor:** "un botón para cambiar al modo papa, que cambie todo y esté full optimizado, pero que puedas
  jugar el modo full igualmente". Botón en **Ajustes ▸ Pantalla** (Full / Liviano / 🥔 Papa) y en la **pantalla de
  inicio** ("¿Tu celu sufre? Modo papa"). Si abrir el juego tardó más de 7 s, se sugiere una vez.
- **Carga en un solo archivo, sin build:** con el Modo papa, el service worker junta los ~130 scripts en uno
  (`js/_papa.js`, lo arma en el equipo del jugador con `js/papa-armar.js` y lo guarda para jugar sin internet) y
  sirve un index.html con ese único script. Por qué funciona igual: todos los archivos ya son "use strict", y los
  `const`/`let` de primer nivel pasan a `var` (separados, `typeof X` de una constante de un archivo posterior da
  "undefined"; juntos revienta; con var vuelve a dar "undefined"). Nada pisa a `window` (lista de nombres
  protegidos; la prueba lo verifica en el navegador). Solo se sirve si el paquete es de la misma versión que la página.
- **Guardia:** si el paquete se corta al cargar, `js/_papa_guardia.js` (lo escribe el service worker) apaga el Modo
  papa, recarga en normal (`?normal=1`, nunca en bucle) y el juego avisa. Probado rompiendo el paquete a propósito.
- **Pantalla papa** (`html.papa`, desde el primer cuadro): nada se anima ni transiciona, sin sombras, sin
  desenfoques, fondo quieto sin capas, paneles fuera de pantalla sin calcular, cancha liviana, balón parado en dibujo
  clásico, 7.css local, sin fuentes de Google, sin espera en el splash. El foco del teclado sigue visible (outline).
- **Medido (service worker real, apertura repetida hasta ver los botones de inicio):** CPU 6× **2,0 → 0,6 s**;
  CPU 20× **5,3–5,9 → 2,1–2,3 s**. Mismo juego: el **doctor entero corre dentro del juego juntado** (121/121).
- **Dev:** doctor `modo_papa` (la conversión solo toca el primer nivel y respeta window, el HTML deja paquete + guardia
  + CSP + sin fuentes de Google, la guardia no hace bucle, y con html.papa: 0 animaciones infinitas, paneles sin sombra
  y con content-visibility, sin aurora, cancha liviana, sin 3D, botón en Ajustes). `test/papa.sh` (va en
  `correr_dev.sh`): arma el paquete con el mismo código, revisa que los 558 nombres de primer nivel sean globales y no
  choquen con el navegador, corre el doctor completo adentro y prueba el service worker de punta a punta. Al revés
  (conversión rota): falla en 15 s con "Cannot access 'NOMBRES_CANTERA' before initialization" y la lista de nombres.
- **Estado:** doctor sano 121/121 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa) · core 1185/1185 ·
  saves 12/12.

### 7.9121 — Libertadores en todas las épocas · desenlace de copa al terminar · resumen de simulación · Ganar/Perder todo y No echar · calendario que se ve entero
Archivos: `js/data-copas2026.js`, `js/partido.js`, `js/carrera.js`, `js/ui.js`, `js/ui-partido.js`, `js/calendario-sofa.js`,
`js/ui-jornada.js`, `js/temporadas-archivo.js`, `js/mundo-vivo.js`, `css/pulido.css`, `js/dev-banco.js`.
- **Bug (autor): "gané con Colo-Colo pero no clasifiqué (por ende no se simuló)".** En 2026 sí andaba; en las épocas
  históricas (1989, 1991, 2006) el campeón quedaba marcado con cupo pero la Libertadores del año siguiente nunca se
  armaba (el sorteo corría solo desde 2027). Ahora se siembra en cualquier año desde 1960 (si ese año ya trae la copa
  real, como Colo-Colo 1991, no se toca) y el resolvedor avanza rondas de las copas sorteadas en cualquier época.
  Cupos por época (`cuposEpocaChile`): nada antes de 1960 (1925 daba cupo a una copa que no existía), 2 cupos hasta
  1997, 3 hasta 2009, Sudamericana desde 2002, Copa Chile desde 2008. Probado: 1989→1990 hasta cuartos, 1991→1992
  hasta la final, 2006→2007 y 2026→2027 jugadas.
- **"Cuando termina el partido a veces no dice que ganaste (Copa Chile, de la Liga)".** `fotoCopa`/`desenlaceCopa`:
  foto de la copa antes del partido y comparación después (ronda nueva, título, eliminación), independiente de los
  avisos. Va arriba y grande en el final dirigido y en el simulado: ✅ Pasaste a Cuartos · 🏆 ¡Campeón! · 🥈
  Subcampeón · ❌ Fuera. El final simulado ahora cuenta los penales (un 1-1 ganado en penales salía «Empate»).
  Validado contra los avisos reales en 4 temporadas: además, pasar de octavos a cuartos o de cuartos a semis en Copa
  Chile y Libertadores NO generaba ningún aviso; ahora siempre se dice.
- **Simulaciones rápidas:** la próxima fecha, el fin de temporada y "Simular 5 fechas" (dev) terminan en una ventana de
  resumen (G/E/P, goles, tabla antes→después, desenlaces de copa y cada partido con fecha, torneo, ronda, marcador y
  penales) en vez de un aviso de 4 s. La barra de progreso de la temporada muestra el último resultado.
- **Modo Dios / dev (y en el Avance rápido si están prendidos):** «🏆 Ganar todo», «💀 Perder todo» y «🛡️ No echar»
  (`E.flags.diosTodo`, `E.flags.diosNoEchar`). Con Perder todo + No echar: Colo-Colo 2026 → Primera B 2027 → Segunda
  2028… Bloquean los logros como el resto de Modo Dios.
- **Calendario "que se vea todo":** pestañas en dos filas en el celu (Resultados y Temporadas quedaban fuera),
  Resultados de TU liga (antes abría en Argentina) con todas las fechas jugadas y tu partido, más lo último de otras
  competencias; la repetición 📼 suma las copas del año (se guardan en el archivo); «La fecha se juega» trae la
  tabla entera y todos los partidos de afuera.
- **Dev:** `cupo_copa_se_juega`, `desenlace_copa`, `resultados_forzados`, `calendario_todo`. Al revés, rompiendo cada
  arreglo: 3, 4, 1 y 1 problemas. `_jorTabla` (mundo-vivo) guarda `_orig` para que el doctor lea la cadena.
- **Estado:** doctor sano 125/125 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa) · core 1185/1185 ·
  saves 12/12 · banco 255 sano (14 % despidos, borde alto del ruido 11–14 %).

### 7.9122 — Cancha 3D con cámara estilo FIFA (beta, apagada por defecto) · esqueleto del nuevo motor
Archivos nuevos: `js/cancha3d.js`. Tocados: `index.html` (carga + `?v=`), `js/ui-partido.js` (monta con
`montarCanchaAuto`), `js/ui.js` (interruptor en Ajustes ▸ Pantalla), `js/dev-banco.js` (doctor), `js/util.js` (VERSION).
- **Decisión del autor (1 oct 2026):** el partido en vivo con **cámara 3D estilo FIFA**, no el cenital 2D. Es el
  cambio más grande del juego; va por tandas y el autor juzga con el ojo. Esto es **el esqueleto que ya corre**.
- **Clave — es una CÁMARA de la simulación, no un dibujo aparte:** `cancha3d.js` lee el MISMO estado que el cenital
  (`_cvSeed`/`_cvStep`/`_cvSt` de `cancha.js`). Cada cuadro avanza la simulación y coloca los modelos 3D donde está
  cada jugador y la pelota. Así "la cancha mide el fútbol" de verdad (idea del autor). Mundo en metros: cancha 105×68
  centrada, dos arcos, áreas, círculo central, tribuna; cámara de transmisión que sigue la pelota con suavizado
  (`CAM3D` = única fuente de verdad para afinar: `lado/alto/fov/sigue_*/suave`).
- **Seguridad del cambio:** APAGADO por defecto (`E.config.cancha3d`). Se prende en Ajustes ▸ Pantalla ("🎥 3D cámara
  FIFA · beta"). En Modo papa cae al cenital 2D liviano; si no hay WebGL o Three, cae al 2D solo; si el 3D explota en
  un cuadro, cae al 2D sin romper el partido. Three.js se baja lazy.
- **Lo que FALTA (próximas tandas, con el ojo del autor):** física de pelota real (arco/aire/gravedad — hoy usa la `z`
  de los pases), colisión y animación del arquero (que no "congele"), modelos/kits con más detalle, y los set-pieces
  estilo Score Hero con barra de potencia Aero (penal/TL/córner, los tres). El cenital 2D sigue siendo el default.
- **Dev:** `cancha3d_motor` (el 3D corre sobre `_cvStep`/`_cvSt` = alineado con la simulación, mapea 105×68, y cae al
  2D en Modo papa). Al revés (sin `_cvStep`): "la cancha 3D no avanza con _cvStep".
- **Estado:** doctor sano 126/126 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa) · core 1185/1185 ·
  saves 12/12.

### 7.9123 — Cupos con fuente, listas 2026, arquero del tiro libre, sonido. Sin G2 y sin números de caja inventados
Archivos: `js/data-copas2026.js`, `js/data-proximamente.js`, `js/data-b2026.js`, `js/data-segunda2026.js`,
`js/data-planteles.js`, `js/ui-partido.js`, `js/sonido.js` (nuevo), `js/dev-banco.js`, `js/util.js`, `index.html`.
- **G2 no se hace.** La reacción de los extras del 3D pisa `js/cancha3d.js` (7.9122). No toqué cámara, `_cvStep` ni el esqueleto.
- **Cupos Chile:** Libertadores 1 hasta 1965, 2 desde 1966, 3 desde 2000, 4 desde 2017. Sudamericana desde 2002 (antes el código decía 2001). El 4 de Sudamericana queda como cupo moderno: en 2002 Chile tuvo 2 y no reescribí 2003-2016. Copa Chile sigue en 2008. Fuentes en el comentario de `cuposEpocaChile`.
- **Próximamente:** Primera Nacional 2026 pasa de 34 a 36 (salen Arsenal y Alvarado; entran Acassuso, Godoy Cruz, Gimnasia de Jujuy y San Martín de San Juan). Série A 2026: los 20 nombres ya estaban bien. Siguen con candado.
- **Caja B y Segunda:** ningún número cambia. No hay balance público club por club al 1 oct 2026. Deuda media B 112,2 y Segunda 53,6 (millones del juego), igual que antes. Cada club lleva el comentario.
- **Extranjeros:** Colo-Colo 2026 sigue con 7 marcados (el cupo es 6). No hay fuente para sacar el rasgo. La U tiene 5. Nadie se borra.
- **Tiro libre:** el arquero va al palo libre (78 / 282), no al lado de la barrera. El córner no se mueve. La cámara no se toca.
- **Sonido:** oscilador, sin mp3. Clic, aviso, gol y pitazo. Se calla con Animaciones OFF y con Sonido off. Doctor `sonido_callado`.
- **Fotos de estadio:** no se bajan. El pedido del autor es sin Wikimedia.
- **Calendario:** barrido estructural (sin inventar marcadores) en la nota de `ChatDeTrabajIA.md`. El doctor `calendario_sano` no caza fechas dobles ni un `real:` falso.
- **Estado:** doctor sano 127/127 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa) · core 1185/1185.
  Banco TEMPS=3: 254/255. Colo-Colo 1925 al llegar a 1928 cae por sueldo del DT contra la planilla. El mismo fallo está en 7.9122 (`d93aa9f`), no lo metió esta tanda.

### 7.9124 — Fixture de Primera 2026 completo (los 16), corte al 1/10
Archivos: `js/data-liga.js`, `js/data-grok.js`, `js/data-fixture2026.js` (nuevo), `js/motor.js`, `js/ui.js`, `js/util.js`, `index.html`.
- **El fixture malo era de datos.** Solo Colo-Colo, la U, la UC, Palestino y Limache tenían cruces oficiales. El resto de cada fecha lo armaba `emparejarFecha` al azar. Ahora los 16 tienen las 30 fechas.
- **Fuente:** T13 (1/10/2026), cruzado partido a partido con el anexo de resultados. No quedó solo en Wikipedia.
- **Fecha 1:** T13 escribió D. Concepción 2-1 en el Ester Roa. La Tercera del 2/02/2026 y el anexo dicen O'Higgins 2-1 en El Teniente. Quedó el de El Teniente.
- **Fecha 28:** T13 repite U. de Concepción-Limache (ese partido es la fecha 25). El cruce que falta es U. de Concepción-Ñublense, 22/11, sin marcador.
- **Marcadores:** se cargan los jugados hasta el 1/10, incluidas las fechas 20 a 23. Sigue en null el 2/10 (U. de Concepción vs Huachipato) y todo lo de la fecha 24 en adelante. No se inventa un resultado.
- **Corte:** pasa del 18/08 al 1/10. Colo-Colo queda con 54 puntos en 23 PJ. U. de Concepción y Huachipato van con 22. La caja no se toca.
- **Doctor:** `fixture_primera_2026`.
- **Estado:** doctor sano 128/128 (4 partidas + celular) · dev 593/593 (+ papa) · core 1185/1185.

### 7.9125 — Partida perdida (URGENTE): las partidas viven en IndexedDB y "guardado" ya no miente · córner con salida · el 3D lento ofrece, no cambia solo · charla grupal honesta · patrimonio a la vista · Quilín fuera de la Segunda
Archivos nuevos: `js/partidas.js`, `test/partidas.mjs`, `test/partidas.sh`. Tocados: `js/motor.js` (guardar, cargarPartida,
borrarPartida, slotMetaDe), `js/rendimiento.js` (guardarAhora devuelve el resultado), `js/ui.js` (init, pantallaArranque,
arranquePintarLista, abrirPartidaDeLista, Mis partidas, charlaGrupal, Ajustes), `js/ui-partido.js` (córner), `js/arco-gl.js`,
`js/cancha3d.js`, `js/vida-hoy.js`, `js/data-caza-97.js`, `js/data-proc.js`, `js/dev-doctor.js` (chequeos asíncronos),
`js/dev-banco.js`, `css/base.css`, `css/pulido.css`, `index.html`, `test/doctor.js`, `test/correr_dev.sh`.
- **Partida perdida ("aprieto Continuar y no carga")**, reproducido en Chromium: una partida pesa ~0,5 MB después de
  una temporada (el 70 % son los planteles CPU) y localStorage da ~5,2 M de caracteres por sitio, con la partida abierta
  escrita dos veces. Con ~9 partidas se llenaba: `setItem` tiraba QuotaExceededError, el error se tragaba, el reloj
  decía "guardado 14:14" y la ranura quedaba vacía o vieja → "No se pudo cargar esa partida".
  Ahora (`js/partidas.js`): las partidas viven en **IndexedDB** (cientos de MB, sin internet); localStorage guarda solo la
  **copia rápida** de la partida abierta (síncrona, la que alcanza a quedar si cierras de golpe), la lista y los ajustes.
  Al abrir, las ranuras viejas se **mudan solas** (verificadas antes de borrar) y lo que tenga datos pero no esté en la
  lista vuelve a la lista. Cada guardado lleva sello (`E._guardadoEn`) y se abre siempre la copia más nueva. Si no se puede
  guardar: cartel "No se pudo guardar tu partida" con **Descargar partida** y el reloj dice "⚠️ SIN GUARDAR". Cambiar de
  partida con un guardado fallido pregunta antes. Sin IndexedDB se sigue en localStorage, avisando.
- **Inicio**: lista ordenada (la última arriba, con "Continuar"), con **scroll propio** (no agranda la pantalla),
  fecha y hora de cada una; una sin datos sale marcada al final ("tocar para quitarla"), no como botón mudo. Mis
  partidas: ⬇ para bajar CUALQUIER partida, dónde viven y cuánto ocupan, y "🛡️ que el navegador no las borre".
- **Córner que pega el juego** (no se pudo reproducir en 10 intentos con y sin 3D): ✕ "Que se juegue solo" siempre,
  vigilante de 6 s si la animación se corta, error atrapado → el córner se despeja y el partido sigue. Ajustes ▸ Pantalla:
  "⏩ Que se jueguen solos" (no se detiene el partido).
- **3D lento ya no se cambia solo a 2D**: balón parado y cancha 3D ofrecen "Pasar a 2D / Seguir así" en un chip chico
  ("Seguir así" no vuelve a preguntar). Si la cancha 3D falla, se avisa.
- **"Apoyar a todos" siempre "0 lo sintieron"**: se contaba lo que se quería cambiar, no lo que cambió, y el apoyo nunca
  costaba nada. Ahora mide antes/después ("quedaron igual" aparte) y al que casi no juega el discurso le suena vacío.
- **Patrimonio en Vida**: el panel estaba (todas las épocas y saves viejos), pero el resumen de arriba solo mostraba el
  bolsillo y en PC el salto 💎 lo dejaba bajo la barra fija. Chip 💎 patrimonio en "Tu vida hoy" + scroll-margin.
- **Quilín con Colchagua**: los eventos generados (`data-proc.js`) no pasaban el filtro anti-fuga; ahora sí, y la
  Segunda no recibe Consejo de Presidentes ni reparto de TV de Primera.
- **Dev**: `devDoctorCompleto()` corre también chequeos asíncronos (`asinc:true`, tope 30 s). Nuevos: `guardado_honesto`,
  `partidas_inventario`, `continuar_carga`, `corner_salida`, `tres_d_no_cambia_solo`, `charla_grupal_mide`,
  `vida_patrimonio_visible`, `anfp_no_se_fuga`. Al revés contra 7.9122: 4+0+4 problemas en partidas (el inventario caza
  una partida sin datos y rescata huérfanas), y todos los demás fallan. `test/partidas.sh` (Playwright, tiempo real):
  navegador lleno con el formato viejo → mudanza, marca la perdida, Continuar abre; 12 partidas; cierre brusco; sin
  IndexedDB y lleno → no miente. Bajo `--virtual-time-budget` IndexedDB es poco confiable: `test/doctor.js` usa
  localStorage (`PARTIDAS.apagada`).
- **Merge**: 7.9123 y 7.9124 (Grok/Sonnet, subidos directo a `main`: cupos con fuente, sonido, fixture 2026) quedaron
  mezclados; este parche pasa a ser 7.9125.
- **Estado (ya mezclado):** doctor sano 136/136 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa,
  partidas) · core 1185/1185 · saves 12/12 · banco 255 sano (15 % despidos, tope 25 %).

### 7.9126 — Cancha 3D reconstruida (beta): se reusa, jugadores con cuerpo, arquero que se tira y ataja, remates con física, rinde en celus · barra de potencia con Espacio
Archivos: `js/cancha3d.js` (reescrito), `js/cancha.js` (remates, saque de arco, atajada), `js/arco3d.js` (Espacio carga la
potencia, barra Aero), `js/ui.js` (Calidad del 3D en Ajustes), `js/dev-banco.js`, `test/cancha3d.mjs` + `test/cancha3d.sh`
(nuevos), `test/correr_dev.sh`.
- **El tirón del 3D:** cada repintado del partido (gol, entretiempo, eventos) destruía y rearmaba la escena WebGL entera
  (4 veces en 15 s) y los jugadores volvían a la formación. Ahora se arma una vez y se muda de contenedor; se libera 30 s
  después de salir del partido.
- **Jugadores con cuerpo:** torso, short, franja (horizontal/vertical/banda de `KITS`), brazos y piernas que corren con
  rodilla que dobla, cabeza con piel y pelo de cada uno, medias y zapatos. Colores de camiseta en espacio lineal (el azul
  salía celeste). Todo instanciado: ~42 llamadas de dibujo con estadio y todo (antes ~104 con cilindros).
- **Arquero:** se tira hacia el remate (rueda el cuerpo, brazos arriba) y si ataja la pelota queda en sus manos hasta que
  saca. **Remates (cancha.js, sirve al 2D también):** ~26 m/s (antes 0,22 s: nadie alcanzaba a moverse); al arco entran
  bajo el travesaño y entre palos; afuera se van al lado o por arriba, y hay saque de arco.
- **Cancha y estadio:** pasto con franjas y todas las líneas (medialunas, banderines) en una textura; tribunas en
  escalones con público del local, techo, carteles LED, torres de luz, cielo. Cámara más cerca (lado 23 m, alto 9,5 m)
  que no sale del campo; cartel del gol arriba (mismo texto que el cenital).
- **Rendimiento:** Ajustes ▸ Pantalla ▸ Calidad del 3D: **Auto** (ajusta la resolución, nunca cambia solo a 2D: si ni
  así va fluido, pregunta), **Alta**, **Antigua** (3D de consola vieja: baja resolución, sin público, 30 cps). En Modo
  papa se puede pedir el 3D antiguo. Sin mapas de sombra (sombras de mancha).
- **Balón parado estilo Score Hero:** en PC se **mantiene Espacio** para cargar la barra (vidrio Aero) y al soltar se
  patea con esa potencia (toque = colocado, ¾ = potente, a tope = se eleva); Enter patea al tiro; en el celu sigue la
  velocidad del dedo.
- **Dev:** `cancha3d_fisica_rinde` (160 remates: altura/palos/saque/atajada; con WebGL: reuso, llamadas ≤ 70, arquero
  que se tira y retiene; deja intacto un partido en vivo) y `barra_potencia`. Al revés contra 7.9125: 160 remates
  demasiado rápidos, 77 "al arco" por arriba, escena rearmada. `test/cancha3d.sh` (Playwright, PC y celu en Modo papa).
- **Estado:** doctor sano 138/138 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha
  3D) · core 1185/1185 · saves 12/12 · banco 255 sano (10–18 % despidos según corrida, tope 25 %).

### 7.9127 — Penal, tiro libre y córner DENTRO de la cancha 3D · física de verdad en la pelota · forma del club propio en todas las tablas
Pedido del autor: "penal/córner dentro de la cancha 3D" y "física realista, gravedad realista, toques realistas, tipo PES 2006".
- **`js/bp3d.js` (nuevo):** con la cancha 3D y dirigiendo, el balón parado se juega en LA MISMA cancha del partido: la
  vista se agranda (capa `.bp3d-capa`), la cámara se pone detrás del pateador (penal/TL) o detrás del banderín (córner),
  los 22 se acomodan (todos fuera del área en el penal, barrera de 4 a 9,15 m, área llena en el córner) y apuntas sobre el
  arco de verdad. Celu: arrastra y desliza rápido para patear. PC: flechas/mouse, MANTÉN Espacio y suelta (barra Aero),
  Enter patea. "✕ Que se juegue solo" y vigilante de 60 s. Las probabilidades son LAS MISMAS (penZona, penArqueroTira,
  penResolver, tlClasificar, cornerResolver, paloEntra, penalEnPartido): `bp3dALegado` traduce la mira 3D al arco de
  siempre. La barrera es física: la altura sale de la misma parábola que se anima (`_bpVuelo`; TL colocado 21 m/s, penal
  23, a lo bestia 29). Funciona en la tanda (onRes). Sin 3D sigue el minijuego de siempre (envoltorio de minijuegoPenal/
  TiroLibre/Corner).
- **Arreglos de la tanda:** un repintado durante la jugada volvía a pedir `mostrarAccion` y abría el minijuego viejo
  encima (el gol contaba doble) → el envoltorio ignora la misma jugada; `pasoEnVivo` espera con `BP3D.activo` (el reloj
  corría mientras pateabas); `montarCancha3D` no se roba el canvas de la capa; en la tanda no se reanuda dos veces.
- **Física (js/cancha.js):** `CV_FIS` (g 9,81, aire, rebote 0,52, roce del pasto) y `_cvFisicaPelota`: la pelota vuela,
  pica y rueda; pases raso/elevado con velocidad de patada real (`_cvPasar`), remates parabólicos a 24–30 m/s, conducción
  a toques, saques (lateral/córner/arco) con el que saca caminando al punto, atajada o rechazo. Dos teletransportes
  cazados: el arquero que "chupaba" la pelota a 2 m (hasta 50 m/s → tope 12 m/s al traerla) y `_cvSeparar` (burbuja de
  3,4 m que empujaba a un jugador lanzado hasta 10,8 m/s → 1,5 m y roce de máx. 0,7 m/s).
- **Tablas:** el club propio no tenía forma (últimos 5) en Segunda/Argentina/2006 (`js/calendario-sofa.js`
  `_csPartidosEquipo`: filtra liguilla/playoffs por `fase` y busca la fecha por `fxRonda`).
- **Dev:** `bp3d_misma_ley` (envoltorios, mira orientada, ida y vuelta de la mira, 400 penales ~70 % de gol, TL rasante
  400/400 a la barrera y por arriba 0/400, córner 3–5 %, sin jugadas dobles, reloj quieto, tanda sin doble reanudar),
  `fisica_partido` (ahora 6 min simulados: con 2 el bug del arquero salía 1 de cada 3), `tabla_forma_propia`,
  `devFisicaCancha(seg)`, `devBp3dLey(N)`. `arco_escena_3d` lee la fuente por debajo de los envoltorios (`_docFuente`).
  `test/cancha3d.mjs`: penal y córner 3D en navegador de verdad (se abren, aguantan repintados, se patean, se anotan una
  vez, la cancha vuelve). Al revés: 7 roturas de bp3d cazadas; sin el tope el doctor marca 41–44 m/s.
- **Estado:** doctor sano 141/141 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D)
  · core 1185/1185 · saves ok · banco 255 sano (14 % despidos, tope 25 %).

### 7.9128 — Línea de potencia que va y viene · toques con movimiento (cabezazos, pecho, divididas, quites) · cuerpos y animación tipo PES 2006 · público pintado · "0 lo sintieron" arreglado de verdad
Pedidos del autor: "la potencia debe ser una línea que se mueve: en verde se tira bien, en roja muy fuerte"; "se ve muy
robótico, nada parecido al PES 2006"; "recibir con el pecho, pelotas divididas, cabezazos en jugada, que si la pelota
los toca haya movimiento"; "sigue apareciendo en todos los equipos 0 lo sintieron cuando apoyas a todos".
- **Línea de potencia (js/bp3d.js `medidorPotencia`):** la aguja va y viene sola sobre gris (flojo), verde (bien),
  amarillo (fuerte) y rojo (a lo bestia, se eleva). Se para con Espacio, Enter, click en la cancha o "¡Patear!"; la
  dirección la da la mira (el mouse apunta solo con moverse; en celu se arrastra). El buen pateador tiene la línea más
  lenta (nivel 60 → 2,4 s ida y vuelta, 85 → 3,4 s); la tanda y el final apretado la aceleran 15 %. Flojo = −10 al
  pateador y 3/4 de velocidad; en el córner, flojo lo despeja el primero y a lo bestia se va largo. Picadita como opción.
- **Toques con movimiento (js/cancha.js):** `_cvAccion` marca cada gesto (patada, remate, centro, control, muslo,
  pecho, cabeza, salto, dividida, entrada, atrapa). Nuevo: `_cvCabezazo` (duelo aéreo: saltan los que están abajo, gana
  el mejor salto; cabezazo al arco, despeje o peinada a ~12 m/s), control según la altura a la que llega (pie/muslo/
  pecho; la pelota cae del pecho al pie), `_cvDividida` (llegan los dos: a veces uno la gana limpio, si no chocan y la
  pelota salta), `_cvQuite` (el que presiona mete la pierna). Balones largos medidos (antes el roce del aire los hacía
  caer 3–7 m antes del compañero: nadie cabeceaba) y que llegan al pecho o a la cabeza; el que cae a plomo se deja picar.
  Ritmo más real: ~1,5 s con la pelota (antes 0,9), menos pelotazo, remates 0,45 → 0,16. Medido en 6 min: ~100 pases,
  ~6 cabezazos, ~10 pecho/muslo, ~16 divididas/quites, ~4–5 remates.
- **Cuerpos y animación (js/cancha3d.js):** torso con forma (cintura, pecho, hombros), cuello, manos, brazos y piernas en
  cápsula (sin cortes en codo/rodilla), botines redondeados, short que cubre el muslo. GESTOS: carrera de verdad
  (zancada según la velocidad, rebote de cadera, tronco inclinado, brazos opuestos con codo a 90° al picar; parado,
  atento y respirando) + poses clave por acción (`C3D_ACCIONES`) mezcladas suave; el cuerpo gira suave hacia donde mira;
  salto en cabezazos. Sombras de verdad del foco en calidad Alta. Público pintado sobre la rampa de cada tribuna (como
  el PES 2006) en vez de 1800 cubos; pasto verde de transmisión. La pelota rueda hacia donde va.
- **Balón parado 3D:** el pateador hace la patada de verdad; en el córner el que va a cabecear corre y salta.
- **Charla al grupo:** el costo del apoyo solo corría con 270 minutos jugados (al principio, siempre "0 lo sintieron"):
  ahora en pretemporada al que no entra ni entre los 18 citados el discurso le suena vacío. Y el texto ya no muestra
  ceros que parecen error: "24 se motivaron, 4 no se lo creyeron (no juegan…)" / "nadie se lo tomó a mal".
- **Dev:** `acciones_cancha` (cantidades reales de cada toque, cada acción tiene su gesto 3D, sin JSON por cuadro),
  `medidor_potencia` (recorre toda la barra sin saltos, más lenta al bueno, más rápida con presión, zonas correctas, el
  córner usa la potencia), `charla_grupal_mide` ahora prueba la pretemporada REAL (minutos en 0) y que no haya ceros
  raros. `devAccionesCancha(seg)`. `test/cancha3d.mjs` pausa el reloj al medir (un gol del partido se contaba como del
  penal). Al revés: sin gesto para "entrada", quites ×17 ("parece rugby"), bp3d sin medidor, ui.js viejo → todos cazados.
- **Estado:** doctor sano 143/143 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D)
  · core 1185/1185 · saves ok · banco 255 sano (14 % despidos).

### 7.9129 — Córner que ya no se va afuera solo · la jugada sigue hasta que la sacan (rebote, palo, barrera) · repetición del gol con 3 cámaras · movimiento con inercia
Pedidos del autor: "córner, cuidar el bug de que siempre salga afuera"; "tiros libres: que se tire para donde va el balón
y se encargue de sacarla, palo, etc."; "la jugada termina cuando la sacan de ahí, porque puede haber un gol si es que la
agarran (muy poco probable, pero pasa)"; "repeticiones buenas, darle tiempo, que no sea tan rápido todo; si es gol nomás
repetición (tener 3 cámaras)"; "que los esqueletos sean más smooth, todavía hay robotismo".
- **El bug del córner (js/bp3d.js):** la mira seguía al mouse; al ir hacia "¡Cobrar!" se cruzaba la parte de abajo de
  la cancha y la mira terminaba en el banderín (x=±12), y la regla vieja decía "|x|>10,5 = se fue largo" (4/4 afuera,
  reproducido con mouse de verdad). Ahora: pasar el mouse mueve solo una mira FANTASMA; CLICK fija la mira (el dedo,
  arrastrando; las flechas la mueven según se ve en la pantalla); Espacio/Enter/¡Patear! paran la línea. Regla nueva del
  área (40 m de ancho): afuera solo a lo bestia (línea roja) o fuera del área; pegado al arco sale el arquero. Cámara del
  córner más cerca (el área llena la pantalla).
- **La jugada sigue (bp3d.js `_bpDesenlace`, `_bpVivoIniciar`, `_bpVivoPaso`):** carrera de ~1 s desde 3–3,6 m (antes
  0,55 s desde 1,8 m), la patada arranca 0,23 s antes del golpe. En tiro libre y córner el arquero reacciona A LA PELOTA
  (0,16 s de reflejo; en el penal adivina). Desenlace con física: retiene o da rebote o la manda al córner, el palo
  devuelve, la barrera desvía, el primero despeja. Después juegan los 22 con la simulación del partido hasta que la
  despejan, el arquero la retiene, sale (si es córner a favor, se cobra: hasta 2 seguidos), se rearma o hay GOL DE
  REBOTE (solo ahí un remate puede entrar: `st.bpVivo`, chance según distancia ~30 % a 6 m, ~6 % a 16 m). Doble toque:
  el que pateó el penal no puede tocar primero el rebote del palo. En la tanda no hay rebote. Medido: rebote-gol 1–5 %,
  la segunda pelota se define en ~2–3 s. Tras patear, "Que se juegue solo" pasa a "⏩ Adelantar" (×5, misma física).
- **Repetición del gol (js/cancha3d.js):** la cancha 3D graba lo que dibuja (12 s). En cada gol —del partido o de un
  balón parado 3D— se pasa otra vez con 3 cámaras en cámara lenta: Transmisión ×0,8 · Detrás del arco ×0,55 · A ras del
  pasto detrás del que le pegó ×0,42 (~15 s). Franjas de cine, cartel de la cámara, "⏭ Saltar". El reloj espera (se
  renueva cada cuadro: en un equipo lento no se suelta antes). Solo goles.
- **Movimiento (cancha.js / cancha3d.js):** inercia humana (arranque 4,5 m/s², frenada 7; 0→8 m/s en ~1,8 s; los giros
  frenan), la pelota sale después de la preparación de la patada, ritmo de pasos según la velocidad (1,6–4,6 pasos/s),
  mezcla continua quieto/caminar/correr (sin el corte de antes), inclinación en las curvas, cadera que gira con el paso,
  cabeza estable. Divididas/quites recalibrados con la inercia (~14 cada 6 min).
- **Dev:** `bp3d_corner_no_afuera`, `bp3d_jugada_sigue` (`devBp3dJugadaSigue`), `repeticion_gol`
  (`devRepeticionSintetica`), `movimiento_suave` (`devSuavidadCarrera`, `devInercia`, `devPatadaPreparada`);
  `bp3d_misma_ley` lee la tanda de forma robusta. `test/cancha3d.mjs`: repetición (3 cámaras, cartel, reloj, Saltar) y
  balón parado con jugada viva. Al revés: regla vieja del córner + mouse que mueve la mira, rebote-gol ×30 y rebote en la
  tanda, repetición sin gol / sin cámara lenta / sin reloj, sim y gestos de 7.9128 (sin inercia, sin preparación, corte
  de pose), brazos del mismo lado → todos cazados.
- **Encontrado, para la próxima:** el paquete CC0 "Universal Animation Library" de Quaternius (maniquí de cuerpo
  continuo, esqueleto de 65 huesos, 43 animaciones [7.9131: acá decía «de captura de movimiento»; la fuente no lo
  dice]: quieto, caminar, trotar, piquear, saltar, golpe en el pecho…) se puede bajar y tiene licencia de dominio
  público: es el camino para cuerpos "smooth" de verdad.
- **Estado:** doctor sano 147/147 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D)
  · core 1185/1185 · saves ok · banco 255 sano (16 % despidos).

### 7.9130 — Jugadores realistas: maniquí CC0 animado (cuerpo continuo, sin cortes) · la repetición ya no se cae si el equipo va lento
Pedidos del autor: "que los esqueletos sean más smooth, más suaves, realistas: todavía hay robotismo"; "si descargas
modelos, sería genial (PES 2006)".
- **El cuerpo (js/modelo3d.js, nuevo · img/modelos/):** los 22 son un maniquí de UNA malla con esqueleto de 65 huesos
  (se dobla en codos, rodillas y cintura sin cortes), del paquete "Universal Animation Library [Standard]" de
  Quaternius, licencia **CC0 (dominio público)**. `scripts/modelo_jugador.py` lo prepara: junta las dos mallas, saca lo
  que no se usa (texturas, escalas, dedos animados) y marca cada vértice con su zona del uniforme →
  `img/modelos/jugador.glb` (0,69 MB · 8.546 vértices · 13.744 triángulos · 6 animaciones) + `jugador.js` (lo mismo en
  base64: carga con file:// y sin servidor). Lector glTF propio de 190 líneas: cero librerías nuevas.
- **Animaciones del paquete** [7.9131: acá decía «movimiento capturado de personas»; la fuente no lo dice]: quieto,
  caminar, trotar y piquear se mezclan según la velocidad (sin cortes:
  la mezcla suma siempre 1). El paso avanza con la zancada REAL de cada animación (medida en el paquete) y las tres
  arrancan con el mismo pie (`_m3dFasesPie`): los pies no patinan ni cambian de paso al acelerar. Encima van los gestos
  del fútbol de siempre (`C3D_ACCIONES`: patada, remate, pecho, muslo, cabezazo, salto, dividida, entrada, atrapa) como
  giros de los huesos que entran y salen suave (`modelo3dGesto`); mientras dura el gesto, la carrera cede. El arquero se
  tira rodando desde la cadera y abraza la pelota con las manos del maniquí.
- **El uniforme:** se pinta en el sombreador por zona (piel, camiseta con franja horizontal/vertical/banda, short,
  medias, botines, pelo, guantes del arquero) con los colores del club; pelado = sin pelo. Mismos colores que los
  clásicos (`_c3dPintar`).
- **Cuándo va:** Auto y Alta → realistas; Antigua y Modo papa → clásicos. Ajustes ▸ **Jugadores 3D**: 🧍 Realistas /
  🧱 Clásicos (livianos), se cambia al tiro. Si el modelo no llega (sin internet la primera vez, un error) quedan los
  clásicos: nunca se rompe. El service worker lo guarda al primer uso (después juega sin internet). Si el equipo no
  aguanta, el vigilante PRIMERO vuelve a los clásicos (aviso 🐢) y mide de nuevo; recién después ofrece aliviar el 3D.
- **Repetición con el maniquí:** la grabación guarda velocidad, fase del paso y gesto de cada jugador: en cámara lenta
  el maniquí se mueve igual que en vivo (pasos interpolados, no a saltos).
- **Pase al espacio (js/cancha.js `_cvDecidir`):** el pase va adonde el compañero VA A ESTAR (su velocidad × lo que
  tarda la pelota, tope 7 m). Con la inercia de 7.9129, apuntarle a donde estaba lo hacía llegar tarde a todo y casi
  no había cabezazos. Medido en 18 min: 488 pases · 20 cabezazos · 29 pecho/muslo · 28 divididas/quites · 18 remates.
- **Choque encontrado y arreglado (real):** en un equipo lento, el vigilante sacaba el maniquí EN MEDIO de la
  repetición del gol; eso borraba la grabación y la repetición leía `null` → la cancha 3D se caía al 2D justo en los
  goles. Ahora cambiar de cuerpo termina primero la repetición y `_c3dRepPintar` se protege si falta la grabación.
- **Dev:** doctor `modelo_jugador` (asíncrono: el modelo carga —también con file://—, el sombreador de colores se
  engancha al de three.js, hay vértices de las 7 zonas, 65 huesos y las 4 animaciones de carrera, la mezcla suma 1 a
  toda velocidad, la patada lleva el pie derecho ADELANTE y no mueve el izquierdo, abrir los brazos abre las manos, en
  Antigua van los clásicos, el vigilante vuelve a los clásicos antes de ofrecer el 2D). `repeticion_gol` vigila el
  choque de arriba. `test/cancha3d.mjs`: en PC los 22 con maniquí y colores del club; en Modo papa, clásicos; ≤ 90
  llamadas de dibujo por cuadro. Al revés: gestos dados vuelta, mezcla que no suma 1, vigilante sin volver a clásicos,
  sacar el maniquí en plena repetición, repetición sin protección → todos cazados. `acciones_cancha` mide 18 minutos
  (con 6, el azar daba 2 cabezazos de vez en cuando y fallaba sin bug).
- **Créditos:** `img/FUENTES.md` ▸ Modelos 3D y `js/vendor/LICENCIAS.md` (Quaternius, CC0).
- **Estado:** doctor sano 148/148 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D
  con los 22 maniquíes, 55 llamadas de dibujo por cuadro) · core 1185/1185 · saves ok · banco 255 sano (17 % despidos).

### 7.9131 — Integridad: el crédito del maniquí ya no dice "movimientos capturados de personas" (la fuente no lo dice)
- **Qué estaba mal:** en 7.9130 Ajustes ▸ Jugadores 3D decía que el maniquí andaba "con movimientos capturados de
  personas reales", y la bitácora lo repetía (también en 7.9129: "43 animaciones de captura de movimiento"). Revisado
  contra las fuentes: la página del paquete (quaternius.com/packs/universalanimationlibrary.html), el License.txt del
  paquete (CC0 1.0) y la nota de digitalproduction.com (feb 2026) solo dicen que es **CC0** y que se hizo **en
  Blender** (el .glb lo confirma: "Khronos glTF Blender I/O"). Ninguna dice captura de movimiento. Regla del repo:
  nada inventado como real.
- **Arreglo:** el crédito vive en UNA constante, `MODELO3D_CREDITO` (js/modelo3d.js), y Ajustes la usa: "las
  animaciones del paquete «Universal Animation Library» de Quaternius (licencia libre CC0)". Comentarios de
  cancha3d.js/modelo3d.js/ui.js, BRIEFING y ChatDeTrabajIA corregidos; las entradas viejas quedan marcadas
  "[7.9131: acá decía…]" (no se borra el error, se corrige a la vista).
- **Dev:** `modelo_jugador` ahora revisa el crédito (`devManiquiCredito`): nombra a Quaternius y CC0, no dice
  captura/mocap/"personas reales", y pinta Ajustes en una caja aparte para ver que la sección Jugadores 3D muestre ese
  crédito tal cual. Al revés: el texto viejo en ui.js → 2 fallas; la constante inventando → 2 fallas.
- **Encontrado, para la próxima:** "Universal Animation Library 2 [Standard]" (Quaternius, CC0 según su License.txt,
  en opengameart.org) usa el MISMO esqueleto de 65 huesos. Revisado dentro del .glb: barrida (Slide_Start/Loop/Exit:
  la cadera baja al pasto), caída por choque (Hit_Knockback), pararse del suelo (LayToIdle), lanzamiento por arriba
  (OverhandThrow), "no" con la cabeza (Idle_No_Loop), brazos cruzados, salto, y un maniquí femenino. No trae patada.
- **Estado:** doctor sano 148/148 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D)
  · core 1185/1185 · saves ok · banco 255 sano (11 % despidos).

### 7.9132 — Escudos oficiales de los 32 clubes · la cancha se congela en pausa (y con una pregunta abierta) · el arquero ya no se tira antes ni queda flotando
Pedidos del autor (13 oct 2026): "te subí las carpetas de fotos para que las subas tú realmente… que se vean bien siempre,
añádelas pa todo" (y ante la duda por el repo público: "hazlo igual"); "cuando pausas, que obvio la cancha también esté
pausada porque siguen jugando xd"; "que el ritmo tenga que ver con las preguntas: si no eliges, que no pase nada"; "el
arquero que se tira antes y queda flotando, no sirve".
- **Escudos oficiales (js/data-escudos.js `ESCUDOS_OFICIALES`, img/clubes/oficial/):** los 32 de Primera y Primera B 2026
  que trajo el autor (football-logos.cc, PNG 1500 px) reducidos a WEBP 256 px (400 KB los 32) y usados en TODO el juego
  (todo pasa por `escudoHTML`). **No son licencia libre**: son marca de cada club, en un juego de fans sin fines de lucro;
  rotulados en `img/FUENTES.md ▸ Escudos oficiales`, excepción escrita en `CLAUDE.md`. Fáciles de sacar: el escudo anterior
  queda en `respaldo` y si un archivo no carga cae solo al estilizado.
- **Pausa de verdad (js/cancha.js `cvCongelada`/`cvPasoVisible`):** la 2D y la 3D mueven la simulación por un solo paso
  que no avanza si el partido está en pausa, si hay una pregunta abierta (momento táctico, penal/tiro libre/lesión por
  decidir) o durante el VAR. En la 3D quedan quietos los pasos, la cámara, la respiración (reloj de animación por dt) y
  hasta la repetición. El festejo y el balón parado 3D sí se ven. Espacio en el balón parado ya no se cuela como pausa
  (el reloj quedaba parado sin aviso).
- **La estirada del arquero (cancha.js `CV_ESTIRADA`, cancha3d.js `_c3dEstirada`, bp3d.js):** antes llegaba estirado a los
  0,2 s del remate (la pelota tarda 0,45–1,1 s) y giraba con la cadera a la altura de estar parado: acostado en el aire.
  Ahora es una línea de tiempo: se agacha (0,12 s), vuela en arco (0,5 s, más alto si la pelota va alta) y CAE al pasto
  justo después de que llega la pelota (cadera a 0,24 m), queda tirado y se levanta recogiendo las piernas. Se tira cuando
  hay que tirarse (`cvEstiradaInicio`), no se tira a pelotas que van clarito afuera, ni a las que le vienen al cuerpo (la
  para de frente), su cadera queda ~0,9 m antes de la pelota (la alcanzan las manos) y no suelta la pelota tirado. En el
  penal adivina y se tira al patear; en el córner sale y salta con los brazos arriba (no se tira de costado).
- **Dev:** `escudos_oficiales` (asíncrono: los 32 cargan, ≥128 px, se pintan los oficiales, si uno falta cae al
  estilizado) y `correr_dev.sh` revisa archivo + rótulo; `cancha_pausa` (juega la simulación con pausa, con pregunta y sin
  nada); `arquero_estirada` (cuadro a cuadro: no se tira antes de reaccionar, llega estirado, no flota, toca el pasto, se
  levanta sin volar; y 4 min de simulación real); `test/cancha3d.mjs` prueba la pausa con Espacio en el navegador (y espera
  al VAR, cierra preguntas y vuelve a "seguir" para no confundir sus propias mediciones). El chequeo viejo "la 3D avanza
  con _cvStep" acepta `cvPasoVisible` y caza si un día deja de llamar a la simulación. Al revés: sin congelar → 5 fallas;
  estirada vieja → 16; escudo borrado / respaldo roto → cazados.
- **Encargo para Grok 4.7 (modo build):** la interfaz (Escritorio tipo Vista, avisos, Syntergia, correo tipo Hotmail 2007,
  trivia, textos en pasado con `{RIVAL}`) con archivo:línea, criterio de listo y reparto de archivos: en ChatDeTrabajIA.md.
- **Estado:** doctor sano 151/151 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D
  32/32) · core 1185/1185 · saves ok · banco 255 sano (15 % despidos).

### 7.9133 — La historia REAL de los clubes, empezando por Deportes Rengo (hechos con fuente + DeepSeek en el equipo)
Pedido del autor: "se une DeepSeek al área de trabajo, sácale jugo… armar la historia de los clubes, porque de Deportes Rengo
ni puta idea y la idea es al menos aprender; que sus capítulos no sean siempre los mismos. El de Colo-Colo tiene épica
porque te dice cosas del club; el de Rengo es 'subir precio' y pura obviedad".
- **El flujo (scripts/historia_clubes.py):** 1) los HECHOS con su fuente en `scripts/historia/<ID>.json` (para Rengo, 17
  hechos leídos en es.wikipedia.org/wiki/Club_de_Deportes_Rengo y en.wikipedia.org/wiki/Deportes_Rengo, consultados el
  13 oct 2026); 2) DeepSeek (deepseek-v4-pro) redacta hitos y arcos usando SOLO esos hechos (`<ID>.borrador.json`); 3) se
  revisa a mano y lo revisado va a `js/data-historia-clubes.js`. La clave de la API NUNCA va al repo: se lee de
  `DEEPSEEK_API_KEY`. Costo de Rengo: ~13 mil tokens.
- **Rengo, de verdad (js/data-historia-clubes.js):** la línea de Historia pasa de 3 a 12 hitos: la fundación de 1984 para
  juntar a los clubes de la comuna; el Apertura de Tercera 1986 con las fábricas (Viamaxi, Temsa, Bticino) bancándolo; el
  semillero de las selecciones campeonas nacionales amateur de 1986, 1989 y 1996; la caída de 1997 cuando cerraron las
  fábricas; el regreso de 2010 con jugadores de O'Higgins; el ascenso de Cuarta 2013; la Copa Absoluta 2015 (5-1 a Real San
  Joaquín); el ascenso perdido por diferencia de gol en 2017; la noche de Puente Alto 2022 (7-6 en penales a Deportes
  Colina, Lecaros ataja el último: primer ascenso al profesionalismo); 2023 de local en San Fernando y el 5-0 a Deportes
  Concepción; cuarto en 2024. Y 2 arcos nuevos de 3 capítulos (**La casa del Bravo**: el estadio municipal, la cancha que no
  drena, la localía en venta; **La cantera brava**: los cabros que piden contrato, el convenio con O'Higgins, la sub-15),
  dilemas de HOY anclados en esos hechos. Van PRIMERO: lo primero que vives con Rengo te enseña algo verdadero.
- **Revisión a mano del borrador de DeepSeek:** hitos reescritos en 3.ª persona (venían "Naces bajo ASOFUR"), se sacaron
  contradicciones ("te multan" con +5 de plata), "pibes" → "cabros", "la primera Copa Absoluta" → "la nueva" (así dice
  la fuente). Las personas reales (Lecaros, Gayoso) aparecen solo como hechos.
- **Dev:** doctor `historia_clubes` (fuente https + fecha; ≥6 hitos con año y sin repetir; que lleguen a la línea de
  Historia; arcos de 3 capítulos bien encadenados, PRIMEROS en el club, anclados en un año, sin el dilema de precios y
  sin opciones gratis; ninguna frase atribuida; y la cobertura: 1 de 46 clubes). Cazó 2 fallas en mi propio texto antes de
  subir (un capítulo sin año y una opción sin beneficio). Al revés: arcos al final, dos hitos el mismo año, dilema de
  precios → cazados.
- **Estado:** doctor sano 152/152 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D)
  · core 1185/1185 · saves ok · banco 255 sano (12 % despidos).

### 7.9134 — Barridas de verdad y el arquero que se para y sale con la mano (Universal Animation Library 2, CC0)
Pedido del autor: "¿meto lo de la UAL2? Sí por favor, hazlo con la barrida y el arquero".
- **El modelo (scripts/modelo_jugador.py con un 3.er argumento):** al maniquí se le suman 5 animaciones del paquete
  «Universal Animation Library 2 [Standard]» de Quaternius (CC0 según su License.txt; mismo esqueleto de 65 huesos, se
  pegan por nombre de hueso): Slide_Start/Loop/Exit (barrida), LayToIdle (pararse del suelo) y OverhandThrow (lanzar con
  la mano). `img/modelos/jugador.glb` pasa de 690 a 842 KB (11 animaciones). Créditos en FUENTES.md y LICENCIAS.md.
- **Barrida (js/cancha.js `_cvQuite`):** 4 de cada 10 entradas son barridas de 1,4 s: con el maniquí se tira al pasto (la
  cadera baja a 0,06 m), desliza y se para (`C3D_CLIP_ACC`, `_c3dClipAccion`: cada tramo de la acción va a un tramo de la
  animación). El resto, entrada de pie. Los clásicos usan el gesto de siempre.
- **El arquero (js/cancha.js `_cvLanzar`):** después de atajar y ya de pie, si tiene un compañero entre 8 y 30 m sale CON
  LA MANO: prepara 0,55 s (brazo atrás, la pelota en la mano derecha del maniquí) y la pelota sale de 1,9 m en el
  latigazo, por arriba y medida. Al levantarse de una estirada usa la animación LayToIdle (de costado a espaldas,
  sentado, rodilla, de pie; la fase dura ahora 1,3 s) mientras el giro de la estirada se apaga.
- **Repetición:** el maniquí guarda 3 datos más por jugador (qué animación, en qué segundo y con qué peso; `C3D_FJ` 29 →
  32): la barrida y el arquero también salen en cámara lenta.
- **Dev:** doctor `ual2_acciones` (18 min de simulación: hay barridas y no son casi todas; el arquero con la pelota y un
  compañero a 20 m sale con la mano desde 1,9 m en el latigazo; la barrida va tirarse → deslizar → pararse; el arquero se
  para con LayToIdle; la repetición lo graba; y con el maniquí cargado: la cadera llega al pasto en la barrida, pararse va
  del pasto a de pie y la mano sube al preparar el lanzamiento). La muestra es de 18 min porque con 6 min "cero barridas
  en 5 entradas" pasaba 1 de cada 13 veces. Al revés: sin barrida, sin lanzamiento y sin LayToIdle → 3 fallas cazadas.
- **Estado:** doctor sano 153/153 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D
  32/32) · core 1185/1185 · saves ok · banco 255 sano (14 % despidos).

### 7.9135 — El estadio sale del partido: tamaño real, la gente de la taquilla, la hora y un estadio que se ve de verdad
Pedido del autor: "corrige bien el tema de los estadios, que se vea más pulido". Antes: el mismo estadio para todos, techos
negros flotando sin pilares, torres con un rectángulo blanco y un público de 0,22 m por persona (de lejos, estática de tele).
- **Nuevo js/estadio3d.js** (`c3dPlanEstadio`, puro y revisable): el aforo del club local decide las tribunas (0,8 m de fondo
  y 0,42 m de alto por fila, 0,5 m por asiento) y los techos: un estadio de 3.000 (Rengo) tiene tribuna con marquesina,
  galería enfrente y taludes con álamos detrás de los arcos; uno de 45.000 (Monumental) es una olla cerrada con esquinas.
  De local, tus obras (la maqueta de estadio-dibujo.js, `_edTrib`) se ven en el 3D: las obras solo agregan.
- **La gente es la de la taquilla:** de local, cada tribuna se llena con `taquillaPorSector` y el total de
  `ingresoPartidoLocal` (el mismo "Fueron X personas" del final): si subes la galería se ve vacía; el estadio venido a menos
  se nota; la tribuna clausurada se ve cerrada. La visita va en su sector con butacas vacías y reja a los lados. De visita es
  una estimación del juego.
- **La hora (`part.hora`):** 15:00 de día, 18:00 al atardecer, 21:00 o sin hora de noche con estrellas. Cielo en cúpula,
  horizonte de la ciudad: cordillera nevada en el valle central (y Mendoza), llano con luces en Buenos Aires, cerros en el resto.
- **Detalles:** techos en voladizo con plancha, frontis blanco, vigas, pilares hasta el suelo, mástil y tensor (y focos bajo el
  frontis en los grandes); torres de reticulado con grilla de focos que encandilan (postes en los chicos); vomitorios;
  reja y lienzos con los colores del club en la galería; bancas; marcador en la tribuna del frente con el resultado y el
  minuto; la hinchada salta con el gol (y se queda quieta en pausa).
- **Barato:** el concreto y el acero van en UNA malla con color por vértice; el estadio entero son ~12 llamadas de dibujo (el
  de antes ~36; la cancha completa bajó de 55 a ~40). Si estadio3d.js falla, cancha3d.js vuelve al estadio de antes.
- **BUG de la repetición (pedido de Vicente: "si hay un gol y después un córner, penal o tiro libre, se pisa la repetición,
  se bugea y se vuelve grande; que primero le dé espacio a la repetición"):** el balón parado 3D se abría aunque la repetición
  del gol estuviera andando o por empezar, se llevaba el canvas a su capa grande y las dos se peleaban la cámara. Ahora
  (bp3d.js `bp3dRepeticionEnCurso` en el enganche) la jugada ESPERA con el reloj quieto a que la repetición termine o la
  salten, y recién ahí se abre; y la repetición nunca arranca dentro de la capa del balón parado (cancha3d.js `_c3dCuadro`).
  Doctor `repeticion_primero` (asíncrono: con la repetición andando el córner no se abre, el reloj espera, al terminar se
  abre una sola vez). Al revés con el código anterior: 3 fallas cazadas.
- **BUG de Syntergia (Vicente: "hay un punto en el que Syntergia deja de funcionar y te pide atender algo; simulé con Rengo
  y no me dejó hasta fin de temporada"):** avanzar se frena con una crisis, una decisión que bloquea o el cartel "Atiende
  antes de avanzar", y Syntergia no resolvía ninguna. Ahora, con el piloto encendido, antes de avanzar (ayudante.js
  `syntergiaDespeja`, envuelve `avanzar`): hace su turno, resuelve lo que bloquea, delega la crisis igual que la simulación
  larga (primera opción que se pueda pagar) y lo deja en su informe con lo que queda para ti. Doctor `syntergia_no_frena`.
- **Dev:** doctor `estadio_3d` (los estadios de ≥30.000 salen olla con techo y los chicos no tienen cuatro tribunas techadas;
  de local la gente calza con la taquilla y subir la galería la vacía; la clausura se ve; la hora da día/tarde/noche; ningún
  techo sin pilares; ≤18 llamadas). Al revés: público +5.000 sobre la taquilla → cazado.
- **Estado:** doctor sano 156/156 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D)
  · core 1185/1185 · saves ok · banco 255 sano (15 % despidos).

### 7.9136 — Simular hasta el partido que elijas (con la casilla de las crisis) y las ESTRELLAS de cada temporada
Pedidos del autor: "poder elegir hasta qué partido simular… que al menos te avise si hay una crisis, para saltarla o no" →
"que se delegue dentro de una casilla del mismo menú de simulación"; y "el balance final, mejorarlo añadiendo puntos al juego:
3 estrellas (metas simples) y 5 chicas que son puntos; si ganas todo de todo obtienes el juego maestro… que la gente busque
puntuaciones altas (revisado cada temporada)".
- **⏩ Avance rápido (js/ui.js):** casilla **🛡️ Delegar las crisis** (queda guardada en `E.config.simDelegarCrisis`): marcada,
  la simulación elige la crisis (primera opción que se pueda pagar), la anota y sigue; sin marcar, se para y el resumen te
  ofrece ahí mismo **«La resuelvo yo»** o **«Que la delegue y siga»** (retoma donde iba). Nuevo **🎯 Simular hasta…**: eliges
  el partido de la lista y se simula todo lo anterior; ese lo juegas tú. Vale para la próxima fecha, la temporada y "hasta"
  (`avanzarRapido`/`avanzarRapidoLote` con `opts.hasta`/`opts.delegarCrisis`, `simCrisisFreno`, `simLote`). Los botones de 5
  temporadas y hasta el final siguen ahí (esos siempre delegan las crisis).
- **Las estrellas (js/estrellas.js, nuevo):** 3 GRANDES = 🎯 la meta del directorio · 🏆 un título o el ascenso · 💚 el club
  sano (caja en positivo y la deuda no creció). 5 CHICAS = ⚽ 60 % de los puntos · 🥅 diferencia de gol a favor · 📣 la
  hinchada terminó más arriba · 🌱 un sub-21 jugó 3 partidos completos · 🧱 el camarín en pie (moral ≥ 60). Ganarlo TODO (la
  liga y cada copa que jugaste) prende las 3 grandes sí o sí. **Temporada perfecta** = las 3 grandes; **👑 JUEGO MAESTRO** =
  ganarlo todo + las 8 (logro nuevo). **Puntaje**: 300 por grande, 100 por chica, 150 por título, 500 el maestro; se suma en
  la carrera (`E.estrellas`, también en la crónica) y los 10 mejores quedan como **récords del navegador** (lo simulado al por
  mayor y el Modo Dios no cuentan). Se ve en el **Balance** de la temporada y en vivo en el **Escritorio** ("van así", con
  la próxima estrella que te falta).
- **Dev:** doctor `sim_hasta_y_crisis` (se para justo antes del partido elegido y no lo juega; sin la casilla la crisis frena
  y se ofrece; con la casilla se delega y queda anotada) y `estrellas_temporada` (ganarlo todo prende las 3; una temporada
  mala no prende ninguna; las 8 sin ganar la liga NO son juego maestro; el puntaje es la fórmula; los enganches están).
  Al revés: 5 fallas (simulación) y 2 (estrellas) cazadas.
- **Estado:** doctor sano 158/158 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D)
  · core 1185/1185 · saves ok · banco 255 sano (13 % despidos).

### 7.9137 — PLOP! que entiende y que vive (banco hecho con DeepSeek) · la Copa Chile cambia con los años (historia real + La Copa de Todos)
Pedidos del autor: "Plop está bugeado: si haces una publicación salen los botones antiguos, se traspasan; sigue sin entender lo
que publicas (puse algo serio y respuestas nada que ver); déjalo como el Twitter real pero 2007, versión PLOP: se refresca con
tweets nuevos y las respuestas se generan dentro del tweet (si te metes ahí ves otro tiempo real)" + "usa DeepSeek para generar
el banco"; y "mejorar el sistema de copas: ve cómo se hizo la Copa Chile que tenía equipos de Tercera… que varíe con el tiempo,
modelos más épicos" ("me gusta la idea": formatos reales con fuente + futuros marcados como ficción).
- **PLOP! · los botones:** el estilo 2009 se aplicaba solo al abrir PLOP!; los posts que llegaban en vivo o se repintaban (la gente
  respondiendo lo tuyo) salían con los 4 botones grandes viejos encima de los demás. Ahora cada post pintado adentro de PLOP! toma
  el estilo (`plopCardAntiguo`, interfaz-aero.js).
- **PLOP! · entiende el tema (js/plop-vivo.js):** `plopTema()` reconoce 19 temas (luto, violencia, causa social, lesión, disculpas,
  árbitro, despedida, refuerzo, clásico, triunfo, derrota, promesa, hinchada, entradas, directiva, cantera, trabajo, humor,
  pregunta) y la gente contesta desde ESE cajón. En lo serio no hay trolls ni hinchas rivales, y el análisis lo recibe en serio
  (un pésame suma, no se lee como promesa).
- **El banco (js/data-plop-banco.js, 645 respuestas):** redactado con DeepSeek por tema y tipo de cuenta (scripts/plop_banco.py,
  ~40 mil tokens; la clave solo por variable de entorno, nunca en el repo; borrador en scripts/plop/) y REVISADO A MANO: fuera los
  datos inventados con números que contradirían la partida ("3 semanas de baja", "120 partidos"), los argentinismos y 7 frases de
  mal gusto; humor y social reescritos genéricos. Cuentas ficticias, sin nombres reales.
- **Como Twitter 2007:** las respuestas llegan DE A POCO (`t.hiloPend`, una cada 2–7 s); en la línea de tiempo el post muestra
  "💬 N respuestas · ver conversación" y al entrar ves la conversación en vivo ("✍️ alguien está escribiendo…") y respondes ahí.
  Los plops nuevos ya no te empujan el feed: aparece "🔄 N plops nuevos" arriba y los cargas cuando quieras.
- **La Copa Chile cambia con los años (js/copas-epocas.js):** «📜 La Copa Chile en la historia»: cada edición 1958–2025 con su
  campeón y cómo se jugó (es.wikipedia.org/wiki/Copa_Chile, consultado 16 oct 2026). 2026 es el formato real; desde 2027 el
  Consejo de Presidentes puede reformarla (cada 2 años como mínimo, estable por partida, con noticia): **Primera y B** ·
  **Las tres categorías** (entra la Segunda; como 2021) · **🔥 La Copa de Todos** (Segunda y campeones amateur regionales
  invitados, genéricos; como 2008-09 a 2010 y 2022) · **Final de ida y vuelta** (como 2018). Cambia el sorteo de verdad y tu
  calendario: con Rengo en "La Copa de Todos" juegas la Copa Chile (y en la prueba, la ganaste).
- **BUG viejo de las copas (desde 2027):** el sorteo de Copa Chile se calculaba dos veces (tu calendario y el país) y salía
  distinto: tu grupo no era el del país, tu llave de octavos nunca se armaba y la copa quedaba SIN CAMPEÓN. Ahora el sorteo de
  cada año se guarda la primera vez y todos lo leen igual.
- **Dev:** doctor `plop_entiende` (10/10 temas; el banco completo y sin trolls en lo serio; un pésame recibe respuestas del cajón
  de luto, de a poco; un post en vivo sale con el estilo y sin el hilo adentro) y `copa_chile_epocas` (historia con fuente; 2026
  real; formatos estables y de ≥2 años; cada sorteo cumple su composición; el sorteo de un año es el mismo lo pida quien lo pida).
  Al revés: el sorteo sin guardar → cazado.
- **Prueba actualizada:** "Plop discute" (test/pruebas_core.js) esperaba las respuestas al tiro; ahora pide que queden escribiéndose
  y que entren después (mismo mínimo de 4).
- **Estado:** doctor sano 160/160 (4 partidas + celular) · dev 593/593 (+ servidores, duelos, papa, partidas, cancha 3D) · core
  1186/1186 · saves ok · banco 255 sano (12 % despidos). Banco largo (TEMPS=3): 2 fallas de sueldos en 1925, que también salen al
  azar en la versión anterior (ahí fue Cobreloa 2003): no son de este parche, quedan anotadas.

### 7.9138 — El gol del motor es el gol que se ve: lo remata el goleador, arranca donde está la pelota y cada tipo se ve como fue
Pedido del autor (13 oct): "que el ritmo tenga que ver con las preguntas, si no eliges que no pase nada (hecho en 7.9132), pero
claro, si marcas gol, que el juego lo defina y haga que metan el gol, que tenga que ver lo que pasa dentro del 3D".
- **Antes:** cuando el motor anotaba un gol, la pelota se teletransportaba a mitad de cancha y SIEMPRE era la misma jugada (pase,
  centro, remate) de un delantero cualquiera, aunque el gol fuera de penal, de cabeza o de tu central.
- **Ahora (js/cancha.js `_cvGuionGol`, `_cvArmarGol`, `_cvPasoGol`):** un guion de puntos con tiempo que la 2D, el 3D y la
  repetición leen igual (`st.seq.guion`):
  - **Lo remata el goleador:** el que patea es el jugador que anotó el motor (por su nombre en tu once, `_cvNombres`); del rival,
    uno de sus delanteros.
  - **Arranca donde está la pelota:** sin teletransporte. Si el goleador está lejos, la jugada se estira lo que tarda en llegar
    (~6 m/s); en el balón parado la espera va con la pelota quieta, mientras se arma, como en la cancha.
  - **Cada gol como fue** (`P.golesDetalle[].tipo`): jugada (pase al costado, centro, remate al palo) · **cabeza** (sale al
    córner, se arma y el centro llega a 2 m) · **tiro libre** (falta en la puerta del área, barrera de 4 y por arriba al ángulo) ·
    **penal** (al punto, el arquero se tira al otro lado) · **autogol** (el centro lo desvía un defensor del que lo recibe) ·
    **rebote** (el arquero da rebote y el goleador la empuja).
  - El arquero sigue la pelota entre los palos y se tira con la estirada de verdad (tarde, o al otro lado en el penal). Después,
    el goleador corre al banderín y los suyos detrás.
  - El reloj del partido espera mientras la cancha cuenta el gol.
- **Dev:** doctor `gol_del_motor` (los 6 tipos, de los dos equipos: el que remata es el goleador; sin teletransporte al empezar;
  la pelota termina adentro entre los palos; el goleador está encima de la pelota al rematar; el cabezazo sube más de 1,6 m; el tiro
  libre tiene barrera; el autogol lo mete un rival; y con el once de verdad el gol lo remata el que lo hizo). Lo cazó en mi propio
  código: el tiro libre iba a 4 m del centro (afuera del palo) y el goleador llegaba 13 m tarde. Ahora también exige que la jugada
  no pase de 9 s (el reloj del partido la espera).
- Límites: la espera para que el goleador llegue suma como mucho 4 s; si igual no alcanza, remata de media distancia desde donde
  llega (nunca se teletransporta). El chequeo viejo `cancha_cenital` mira 12 s (400 pasos) para que la repetición entre entera.
- **Prueba del 3D (test/cancha3d.mjs):** "el partido sigue corriendo" fallaba 1 de cada 3 veces porque el reloj ESPERA a propósito
  mientras se cuenta un gol. Ahora dice por qué está parado (gol, repetición, pausa, pregunta, VAR, balón parado) y le da 12 s
  para soltarse.
- **PLOP! (de 7.9137):** a un post de luto a veces contestaba `@cuenta_troll` con un pésame: `data-voz.js` mezcla esa cuenta en
  `HANDLES_HINCHA`. Ahora los hinchas que contestan salen de `_plopHinchas()` (sin trolls ni rivales). El doctor `plop_entiende`
  lo cazó en una partida de Trasandino; ahora prueba 40 posts de luto seguidos (con el código viejo falla 3 de 3).
- **Estado:** core 1186/1186 · partidas viejas 12/12 · doctor sano en 4 partidas + celular · dev 593/593 · banco 255 partidas.

### 7.9139 — Jugadores REALISTAS (beta): cara, pelo, ojos y piel, con el uniforme del club
Pedido del autor: "las caras TIENEN QUE SER MODELOS realistas libres tipo PES 2006".
- **El modelo:** el paquete GRATIS «Universal Base Characters [Standard]» de Quaternius (CC0 1.0, dominio público; quaternius.itch.io/universal-base-characters).
  Cuerpo «Superhero_Male» con su textura pintada a mano (cara y piel), ojos, cejas y tres peinados (rapado, partido al lado,
  barba). Son personajes genéricos: no son caras de jugadores reales y el juego no lo dice.
- **`scripts/modelo_realista.py`** arma `img/modelos/jugador_real.glb` (+ `.js` en base64 para file:// y sin internet), ~1 MB:
  - todo en UNA malla y UNA textura (atlas JPEG 2048×1024 dentro del .glb: piel y cara, detalle del pelo, ojos): sigue siendo
    un dibujo por jugador (40 llamadas de dibujo por cuadro, igual que el maniquí);
  - los peinados viven en la malla (`_PEINADO`) y el sombreador esconde los que no son del jugador;
  - zonas del uniforme (`_KIT`) por hueso y por dónde cae el vértice a lo largo del hueso (manga corta, short a medio muslo,
    medias bajo la rodilla, botines, manos/guantes);
  - las 11 animaciones del maniquí **redirigidas** a este esqueleto (mismos 65 huesos, otra pose de reposo y otras medidas):
    se copia cuánto gira cada hueso desde su reposo, en el mundo, y la cadera se escala por el largo de la pierna (×1,035).
- **En el juego (js/modelo3d.js):**
  - `MODELO3D_REAL` y `modelo3dCargarReal()` (cargador común `_m3dCargarDe`); la textura se lee del .glb (`_m3dTextura`);
  - `_m3dMaterialReal`: la piel se tiñe al tono de cada jugador con la luz y sombra de la textura (por luminancia: canal por
    canal blanqueaba las pieles claras); el pelo usa el color del jugador sobre el detalle de mechones; camiseta y short un
    poco sueltos (1,2 y 2,6 cm); el arquero con guantes;
  - `modelo3dAndar` usa el modelo de cada jugador (`I.D`) y alarga la zancada por la escala;
  - los bordes del uniforme van en línea recta (cuello redondo alrededor del cogote, manga corta, cintura, short a medio
    muslo, medias bajo la rodilla): el script guarda los cortes (`extras.futbolini.cortes`, sacados de las articulaciones) y
    el sombreador corta por la posición de reposo. Antes el borde seguía los triángulos y salía en serrucho.
- **js/cancha.js `_cvLook`:** cada jugador además tiene peinado (rapado o partido; el pelado no lleva) y barba (1 de cada 4).
- **js/cancha3d.js:** `c3dQuiereReal()`; si el realista no llega (sin internet la primera vez), entra el maniquí.
- **Ajustes ▸ Jugadores 3D:** «🧑 Realistas (beta)», «🧍 Maniquí» (el de siempre) y «🧱 Clásicos». El realista se baja la
  primera vez y queda guardado (img/ es caché primero en el service worker). En Antigua y en Modo papa siguen los clásicos.
- **Dev:**
  - doctor `jugador_realista`: crédito sin promesas falsas, carga con textura, sombreador enganchado, las 8 zonas y los 3
    peinados, mismas animaciones que el maniquí, de pie con los pies en el suelo, la patada lleva el pie adelante, piel,
    peinado y guantes llegan al sombreador, los bordes rectos del uniforme están, y **cada hueso gira desde su reposo igual
    que en el maniquí** (0,0°).
    Al revés: sin textura → 4 fallas; con las rotaciones crudas sin redirigir → «spine_03 gira 11,1° distinto».
  - test/cancha3d.mjs: tercer caso «PC con jugadores realistas» (partido, penal, córner, repetición, sin errores).
  - doctor `ual2_acciones` (de 7.9134) daba falsas alarmas: con ~19 entradas y 4 de cada 10 barridas, pasar del 70 % sale
    por azar ~1 de cada 300 veces (pasó en Trasandino: 14/19; medido: 38,5 % en 60 corridas). Además, con 8 de cada 10
    barridas medía 67 %: el umbral de 70 % ni lo cazaba. Ahora, si ve más de 55 %, mide 36 minutos más y acusa sobre 60 %.
    Al revés (barridas al 80 %): falla 3 de 3; normal: pasa.
- Créditos: img/FUENTES.md ▸ Modelos 3D y js/vendor/LICENCIAS.md.
- Límites honestos de esta beta: es UN solo cuerpo (atlético, de superhéroe) y UNA cara para todos; cambian la piel, el
  pelo, el peinado y la barba. La versión pagada del paquete trae más modelos (no se compró: lo decide el autor).
- **Estado:** core 1186/1186 · partidas viejas 12/12 · doctor sano en 4 partidas + celular (162 chequeos) · dev 593/593
  (cancha 3D con los 3 casos) · banco 255 partidas.

### 7.9140 — Los realistas ya no son todos iguales: estatura, cabeza, piernas y ojos
Lo prometido en 7.9139 ("es UNA cara para todos"), sin modelos nuevos ni más megas:
- **js/cancha.js `_cvLook`:** cada jugador además trae `talla` (0,94–1,06: de ~1,72 a ~1,94 m), `cabeza` (0,96–1,04),
  `grosor` de piernas (0,94–1,08) y `ojos` (7 de cada 10 café, 2 verde avellana, 1 azul). El arquero, 3 % más alto.
- **js/modelo3d.js `modelo3dCuerpo(I,c)`:** escala la figura entera, la cabeza y los muslos (las animaciones no tocan
  escalas, así que se queda). El iris de la textura se cambia por el color del jugador con su mismo dibujo (`uOjo`,
  `M3D_OJOS`); lo blanco queda blanco. Solo en los realistas: el maniquí sigue igual para todos.
- **js/cancha3d.js:** se aplica al pintar; el giro de la estirada del arquero usa la altura de su cadera (talla).
- **Dev:** doctor `jugador_realista` suma: la estatura cambia la figura (cabeza de 1,46 a 1,65 m) y vuelve; los 22 de la
  cancha no miden lo mismo; los ojos café son mayoría; los ojos azules llegan al sombreador. Al revés (sin escala, sin
  ojos, todos de talla 1): 3 fallas.
- **Estado:** core 1186/1186 · partidas viejas 12/12 · doctor sano en 4 partidas + celular · dev 593/593 · banco 255.

### 7.9141 — Historia real de Lota Schwager y Deportes Linares (DeepSeek, hechos verificados)
Sigue lo de 7.9133 ("de Deportes Rengo ni idea, la idea es al menos aprender"). Ahora son 3 clubes: REN, **LSC** y **LIN**.
- **Hechos con fuente:** `scripts/historia/LSC.json` y `LIN.json` (es.wikipedia.org, consultado el 16 oct 2026). Cada hecho
  se verificó con una cita textual del artículo; lo que la cita no decía (en qué ciudad está el estadio, el año del sexto
  lugar) se sacó.
  - **Lota Schwager:** la fusión de los equipos de las dos empresas del carbón (1966), «Lamparita», el ascenso de 1969,
    la final de Copa Chile 1975, la venta del cupo en 1995 y el receso, el renacer en 2001, la resta de puntos por
    sueldos impagos (2017) y los dos clubes paralelos de 2019.
  - **Deportes Linares:** nació como Lister Rossel (1955); su historia sigue por 1964, 1974, la caída a Tercera de 1991,
    Linares Unido (2006), el ascenso de 2019, la denuncia y el brote de 2020, y el título de 2022.
- **DeepSeek** (`scripts/historia_clubes.py`, ~27 mil tokens) redactó hitos y 2 arcos de 3 capítulos por club; **revisión a
  mano**:
  - el jugador no "fue campeón en 2022": fue el club;
  - fuera las incoherencias ("veteranos libres" que después eran "a préstamo") y la opción que daba plata sin sentido;
  - fuera el "vendehumo" mal usado.
- **Integridad:** el presidente que vendió el cupo (1995) y el gerente denunciado (2020) son personas reales: van por su
  cargo, sin nombre.
- **Dev:** el doctor `historia_clubes` ahora acusa si un hito o un contexto habla de una denuncia, un desvío o la venta del
  cupo con un nombre y apellido. Al revés (poniendo un nombre en el hito 2020 de Linares): falla.
- **Estado:** core 1186/1186 · partidas viejas 12/12 · doctor sano en 4 partidas + celular · dev 593/593 · banco 255.

### 7.9142 — Pie limpio, reloj de sesión y avisos Vista (T1+T2+T4)
Pedido del autor, vía el encargo de interfaz que dejó Claude para Grok. Se sube como 7.9142 porque 7.9140 y 7.9141 ya eran de Claude (estatura de los realistas, historia de Lota y Linares): no se pisó nada de eso.
- **Pie:** solo «Futbolini 7.9142», en neutro, chilensis, portugués e inglés. Sin hueco. `piePintar()` en `js/ui.js`.
- **Reloj** (`#guardadoTxt`, esquina, no recibe clics): hora del último guardado que sí quedó (`💾 20:53`) y tiempo jugado. En el computador, hoy y total (`⏱ hoy 12 min · total 3 h`). En el celu, solo el de hoy para que no tape el globo; el total sigue en Ajustes ▸ Pantalla. `E.tiempoJugado` (segundos de la partida) y `E.tiempoHoy` (se reinicia al cambiar el día). Solo corre con la pestaña visible. Cada tick suma como máximo 2 s, para que el reloj virtual del doctor no meta horas.
- **Si no se guardó, el reloj no miente:** siguen «⚠️ SIN GUARDAR» y «⚠️ guardado a medias». El doctor `guardado_honesto` no se tocó.
- **Avisos:** `aviso(txt, ms)` mantiene la firma. Sin tiempo pedido, 4,5 s (7 s si el texto pasa de 90 letras). Máximo 3; el cuarto echa al más viejo. Se van con fade (`aviso-sale`). En el celu van a la derecha, arriba del dock, y no tapan Jugar. El tope viejo de `js/ui-jornada.js` sigue (envuelve `aviso`); ahora guarda `_orig` para que el doctor vea el original.
- **Doctor:** `pie_limpio`, `tiempo_jugado`, `avisos_vista`. Con el código viejo fallan.
- **No se tocó:** cancha, 3D, escudos, historia de clubes, motor de goles, penales.
- **Estado:** core 1186/1186 · dev 593/593 · partidas viejas cargan · doctor 165/165 en 4 partidas + celular · banco 255 partidas × 1 temporada.

### 7.9143 — El reloj del celu también dice hoy y total
El autor eligió: en la esquina van los dos tiempos, también en el celular. Los avisos se quedan en 4,5 s. El botón de resoluciones que va a la barra de Syntergia es «Resolver las N decisiones» (no «Haz todo lo seguro»). «Lo que pasó esta semana» va a ser una tarjeta tipo Windows (T12, todavía no).
- **Reloj:** `💾 20:55 · ⏱ hoy 12 min · total 1 h` en PC y en celu. En el celu se parte en dos líneas a la izquierda, arriba de Jugar, y los globos siguen a la derecha.
- **Doctor:** `tiempo_jugado` ahora falla si el texto no trae hoy y total.
- **Estado:** core 1186/1186 · dev 593/593 · partidas viejas cargan · doctor 165/165 en 4 partidas + celular · banco 255.


### 7.9144 — Entradas medidas, rival del partido pasado, trivia del partido y sin caja de texto
El autor preguntó si la interfaz estaba hecha. No: el pie y el reloj ya estaban (7.9142 y 7.9143). Esto es T7+T8+T9+T10, con lo que contestó.
- **Entradas (T7):** ya no se ofrece «Bajar las entradas» porque la hinchada está bajo 45. `entradasMedicion()` (js/motor.js) compara el precio con el justo de la época (la inflación del país ya va en ese precio), la gente que entraría a ese precio y la que entra hoy. Si el estadio se vacía por el precio, se ofrece una vez en la temporada. Si el precio ya es el justo, no se ofrece aunque la hinchada esté baja. La queja «La galería se queja del precio» usa la misma medición (antes salía siempre). Los capítulos de historia que dicen «bajar entradas» no se tocaron: cierran el arco.
- **Rival en pasado (T8):** `{RIVAL}` sigue siendo el próximo (la previa). `{RIVAL_ANT}` es el último ya jugado. Los tuits del partido en juego nombran al que está en la cancha. Si no hubo partido y no hay partido en juego, ese texto no sale.
- **Trivia (T9):** fuera la edad y el nivel. Los puntos y el puesto solo en el campeonato, y no en el primer partido de ese torneo. En Copa Chile o Libertadores no se preguntan. Los partidos jugados y ganados cuentan campeonato y copas. Los «cuántos goles» numéricos se cambiaron por preguntas claras (quién es el goleador, cómo terminó el último, contra quién juegan, el estadio, la ronda, el técnico del rival si está en los datos).
- **Caja de texto (T10):** fuera del Escritorio el input, el botón Preguntar y las fichas. El ayudante sigue con el informe. `preguntarAyudante` no se borró: lo usan otras capas.
- **Doctor:** `entradas_sin_repetir`, `textos_pasado_rival`, `trivia_sana`, `ayudante_sin_caja`. Con el comportamiento viejo fallan.
- **No se tocó:** cancha, 3D, escudos, historia de clubes, penales, `FACTOR_TAQUILLA`.
- **Estado:** core 1186/1186 · dev 594/594 · partidas viejas 12/12 · doctor 169/169 en 4 partidas + celular · banco 255 partidas × 1 temporada (44 despidos, 17%).

## 7.9145 · abrir sin pantalla blanca
Título único 7.9145. Un solo archivo de juego. Splash con frases desde el HTML. Íconos de escritorio pedidos (sin Calendario). Correo en ícono. Recorte de entradas hasta el precio justo, una vez.

### 7.9146 — El escritorio Vista DE VERDAD y el correo como Windows Mail (y juego.js que no se queda viejo)
Pedido del autor (3 nov 2026): "las UI de escritorio que le había pedido a Grok están re bugeadas y no se pueden usar; el
BUZÓN quedó muy generado a la rápida; yo esperaba más de ese realismo Windows Vista".
- **Lo que estaba roto en 7.9145 (medido en un navegador, no supuesto):**
  - las ventanas de los íconos NO SE VEÍAN: llevaban `role="dialog"` con la clase `.window`, y 7.css esconde
    `.window[role=dialog]` (opacity 0, visibility hidden);
  - el ícono de Decisiones saltaba sin parar (un clic no lo alcanzaba);
  - la ventana de atrás no recibía clics, y cualquier render() cerraba todas;
  - el tema Aero anima "todo" en las ventanas, también el z-index: la ventana nueva quedaba un rato DETRÁS de la
    anterior;
  - el correo era un cuadro genérico que repetía las decisiones como botones sueltos.
- **Escritorio (js/escritorio-vista.js, reescrito):**
  - íconos en columna a la izquierda como Windows (un clic selecciona, doble clic abre; en el celu, un toque);
  - al centro, el próximo partido y "Atiende antes de avanzar";
  - a la derecha la **barra lateral de Vista** con gadgets: calendario con la fecha del juego y el próximo rival,
    medidores del club, temporada, y "El club no olvida" como nota adhesiva.
- **Ventanas de vidrio:**
  - se arrastran por la barra de título, doble clic maximiza, minimizar las manda a una **barra de tareas** (que no se
    mete bajo Jugar), la activa va adelante con el vidrio más fuerte, y Escape cierra la de adelante;
  - se acuerdan de dónde estaban y **sobreviven a render()**: resuelves algo y la ventana sigue abierta y al día;
  - si cambias de sección no quedan flotando, y al volver aparecen otra vez;
  - en el celular van a pantalla completa.
- **Correo = Windows Mail de Vista (js/correo.js, `correoMontar`):**
  - barra de herramientas: Responder, Eliminar/Recuperar, Enviar y recibir, Marcar como leído y Buscar;
  - carpetas: Bandeja de entrada, Sobre la mesa, Informes y Elementos eliminados;
  - lista con columnas (! · De · Asunto · Recibido), en negrita lo no leído, y panel de lectura con De / Fecha / Para;
  - las decisiones llegan del que las manda (Directorio, Capitán del plantel, Jefe de prensa…) y "Responder" abre la
    decisión de verdad;
  - barra de estado: "N mensajes, M sin leer · Trabajando en línea" y tu dirección;
  - el globito del ícono baja al leer;
  - en el celu: carpetas arriba y el mensaje a pantalla con "← Volver".
- **js/juego.js que no se queda viejo:** desde 7.9145 el juego entra en un solo archivo, pero no había cómo rearmarlo
  (y `main` tenía 2 pruebas rojas).
  - `node scripts/juntar.js` lo arma desde `js/orden.txt` (el orden de carga), con el mismo código del Modo papa,
    copia la versión de util.js a index.html y boot-pintar.js, y deja `JUEGO_ARCHIVOS`;
  - `--revisar` (primer paso de `test/correr.sh`) falla si el paquete quedó viejo, si la versión no calza o si hay un
    js/ que no está en la lista;
  - CLAUDE.md lo dice.
- **Dev:**
  - doctor `escritorio_vista` (sobre la partida real): la ventana se ve, flota y no anima el z-index; el panel no
    repite cabecera; Windows Mail trae sus 4 carpetas y todas las decisiones, y la lista calza con la carpeta;
    `juego.js` trae el escritorio y el correo. Al revés: con `role=dialog` 3 fallas; con la transición de "todo",
    falla.
- **Las pruebas que se habían roto solas (medido):**
  - `saves.sh` y `banco.sh` usaban Chrome con `--virtual-time-budget`. En el Chromium 153 de este contenedor el reloj
    virtual ya no se adelanta: se colgaban hasta el timeout, también con el código de 7.9141 (bisección de 7.9141 a
    7.9145: todas igual, o sea que no era código). Ahora usan Playwright con tiempo real (`test/saves.mjs`,
    `test/banco.mjs`, una pestaña por tanda), con el método viejo de respaldo; saves vuelve a tardar ~5 s.
  - `correr_dev.sh` buscaba funciones duplicadas en `js/*.js`, y `juego.js` las repite todas.
  - Peor: el analizador de envoltorios sacaba el orden de carga de los `<script>` del index; con un solo archivo,
    pasaba sin revisar nada.
  - Los dos leen ahora `js/orden.txt`.
  - El aro del globito urgente era una animación infinita: el doctor `reposo_sin_repintar` lo cazó (las PCs lentas).
    Ahora es fijo.
  - **test/escritorio.mjs** (dentro de correr_dev.sh) usa el escritorio de verdad en PC y celular, 39 comprobaciones:
    abre cada ícono y mira que se vea, arrastra, minimiza, restaura, maximiza, render(), lee un correo, el globito
    baja, Responder, Escape, cambia de sección y vuelve.
- En el celular la ventana termina justo arriba de la barra de abajo (Jugar y el menú): antes le tapaba la barra de estado
  al correo (`--vd-abajo`; la prueba lo exige).
- **Estado:** core 1186/1186 · partidas viejas 12/12 · doctor sano en 4 partidas + celular (170 chequeos) · dev 594/594 (escritorio 39/39, cancha 3D, Modo papa, duelos) · banco 255 partidas.

### 7.9147 — El 3D pesa 4 veces menos: malla liviana de lejos, bordes rectos en el maniquí y dedos que caben en el celular
Pedido del autor (9 nov 2026): "avanza todo, incluyendo 3D y mejoras de rendimiento, y que esté todo bien para celular".
- **Medido primero (celular 390×844, CPU ×6):** el juego abre en ~1,5 s y cada sección pinta en 30–160 ms: ahí no estaba
  el problema. El problema era el 3D: **22 maniquíes = 306.000 triángulos por cuadro**, y 7 de cada 10 vértices del
  maniquí son DEDOS que desde la cámara de transmisión miden menos de un pixel.
- **Malla liviana (`scripts/modelo_lod.py`, nuevo):** le agrega a cada modelo (`img/modelos/jugador.glb` y
  `jugador_real.glb`) una segunda malla dentro del mismo archivo (`meshes[1]` + `skins[1]`):
  - junta vértices por celdas de 2 a 4 cm sin mezclar zonas del uniforme, huesos, costuras de textura ni peinados;
  - los dedos pasan a moverse con la mano: **25 huesos en vez de 65**;
  - maniquí: 13.744 → 3.226 triángulos (23 %); realista: 17.483 → 6.490 (37 %);
  - trabaja sobre el .glb del repo (no necesita los paquetes originales) y se puede correr de nuevo; los armadores
    `modelo_jugador.py` y `modelo_realista.py` la dejan hecha al final.
- **En el juego:**
  - `js/modelo3d.js`: cada jugador tiene los dos esqueletos sobre los mismos huesos; `modelo3dLod(I,liviana)` cambia de
    malla y suelta los dedos de la mano mientras va la liviana (40 huesos menos que mover por jugador y por cuadro);
  - `js/cancha3d.js` `_c3dLod` (en cada cuadro): si el jugador mide menos de `C3D_LOD_PX` (240) pixeles de alto va la
    liviana; de cerca (penal, córner, repetición, pantalla grande) vuelve la completa, con margen para no parpadear.
    `E.config.c3dLod="siempre"|"nunca"` sirve para comparar.
  - **Resultado por cuadro: maniquí 306.000 → 75.000 triángulos; realistas ~388.000 → 147.000.** Comparado a ojo a
    distancia media: no se distingue.
  - Los jugadores clásicos en calidad media van con 8 lados: 121.000 → 63.000 triángulos.
- **Bordes rectos también en el maniquí** (antes solo el realista): cuello, mangas, cintura, short, medias y la línea del
  pelo se cortan en el sombreador por la posición de reposo (`M3D_GLSL_CORTES`, compartido por los dos materiales;
  los cortes del maniquí salen de sus articulaciones, `_m3dCortes`). Chao serrucho, y la liviana también se ve limpia.
- **BUG (lo cazó el chequeo nuevo):** el mezclador de three no reescribe un hueso si su valor no cambió entre dos
  cuadros; el gesto (patada, brazos del arquero) se sumaba otra vez encima. Ahora cada cuadro devuelve los huesos que tocó
  el gesto a como los dejó la animación (`I.gTocados`).
- **Celular** (barrido de las 12 secciones a 390×844: sin desbordes ni errores, pero cosas muy chicas para el dedo):
  - la X de las ventanas (19 px de alto), la ampolleta de las metas (20×17), "ver conversación" de PLOP! y las pestañas
    del calendario crecen a 30–36 px;
  - los campos de texto van con letra de 16 px (con menos, iOS amplía toda la página al tocarlos);
  - el reloj de la sesión ya no flota sobre el texto: es una tira pegada al borde del dock (`--dock-alto`).
- **Dev:** doctor `jugadores_lod` (los dos modelos traen la liviana y es liviana; sin dedos; todas las zonas; mide lo
  mismo; cambia de malla y vuelve; la patada mueve el pie igual; el gesto no se acumula; lejos liviana, cerca completa,
  sin parpadeo en el borde; los cortes llegan al sombreador). Al revés (sin `_c3dLod` en el cuadro y sin devolver los
  huesos): 5 fallas. `test/cancha3d.mjs` exige menos de 110.000 triángulos por cuadro (200.000 con realistas) y 20 de
  22 con la liviana.
- **BUG de la trivia (de 7.9144, lo cazó el doctor dentro del Modo papa):** "¿Cómo se llama tu estadio de local?" a veces
  salía con dos opciones iguales, porque dos clubes comparten estadio y el nombre venía repetido. `_opsTxt` ahora saca los
  repetidos; el doctor `trivia_sana` lo prueba directo y sin azar (antes saltaba 1 de cada ~10 corridas).
- **Pruebas:** el último paso de `correr_dev.sh` (las pruebas del editor) también usaba el reloj virtual y se colgó una vez
  hasta el timeout de toda la suite: ahora va con Playwright y tiempo real (`test/pagina.mjs`). Los archivos temporales de
  las pruebas quedaron en `.gitignore`.
- **Estado:** core 1186/1186 · partidas viejas 12/12 · doctor sano en 4 partidas + celular (171 chequeos) · dev 595/595
  (escritorio 39/39, cancha 3D con los 3 casos y el tope de triángulos, Modo papa, duelos) · banco 255 partidas.

### 7.9148 — La cancha 3D se ve como transmisión: cámara de tele, jugadores realistas de fábrica, tres modos y pasto de verdad
Pedido del autor (14 nov 2026): "el 3D se sigue viendo como mal juego INDIE, no se parece en nada a lo tipo PES 2006. Se ve
muy maniquís cualquiera. Y los estadios están muy mal hechos, que ahora exista una diferencia total. Son el modo ALTA
CALIDAD, modo NORMAL CALIDAD, modo CELULAR PAPA que usa los modelos antiguos, aunque debe tener LAS MISMAS FÍSICAS".
Y: "me preocupa que el juego en cada equipo no sea igual (que jugar con cualquiera se sienta como lo que logré con Colo-Colo)".
- **Diagnóstico (con fotos antes de tocar nada):** el partido se veía indie por cuatro cosas, ninguna era "falta de
  polígonos": (1) la cámara iba a 23 m y 9,5 m de alto con lente de 38°: 5 jugadores, puro pasto, la tribuna cortada;
  (2) por defecto salía el maniquí liso (los realistas había que ir a buscarlos a Ajustes); (3) el pasto salía verde
  flúor porque la luz de día sumaba 2,1; (4) la galería era cemento claro con cuadritos de colores (confeti).
- **Cámara de la tele (`CAM3D_TV`, `c3dCamTV(est)` en `js/cancha3d.js`):** desde lo alto de la tribuna principal, a 50 m
  y 17 m de alto, con lente largo (23°; 21° en las áreas). Se ve medio equipo, las dos bandas y la tribuna del frente
  llena el fondo. En pantallas angostas (menos de 560 px) y en Celular papa va la intermedia (36 m, 13 m, 30°) para que
  los jugadores no midan 4 pixeles. Las jugadas clave siguen con la cámara cercana de siempre (`CAM3D.gol_*`).
- **Jugadores realistas de fábrica:** `c3dQuiereReal()` ahora es verdadero salvo que pidas "Maniquí" o "Clásicos" en
  Ajustes. El maniquí queda como opción y como respaldo si el modelo realista no carga. (Ya pesaban poco desde 7.9147:
  ~148.000 triángulos por cuadro con la malla liviana.)
- **Tres modos en Ajustes ▸ Cancha 3D** (`js/ui.js`): ✨ **Alta calidad** · ⚽ **Normal** · 🥔 **Celular papa**. Sin elegir,
  el juego parte en el que le toca a tu equipo y lo marca "· automático". `c3dCalidad()` acepta `"media"` (antes solo se
  llegaba a Normal por el automático). Los tres juegan la MISMA física: el motor no sabe en qué modo se dibuja.
- **Pasto de verdad** (`_c3dPastoCanvas`): verde oliva con franjas apenas marcadas, manchones de pasto gastado/tupido y
  pelado frente a los arcos y en el círculo central. **Luz** (`E3D_AMB` en `js/estadio3d.js`): día 2,10 → 1,54; tarde y
  noche también bajan. Las camisetas blancas ya no se queman.
- **Hinchada** (`_e3TexPublico`): cemento en sombra, más camisetas del club, el resto ropa de calle apagada y cada
  persona con las piernas oscurecidas (da volumen a la fila). De lejos es una masa con los colores del club, no confeti.
- **Paridad entre clubes — el dato real:** la pestaña Cobertura decía "100 % ricos" porque su vara era 6 cosas propias.
  Colo-Colo tiene **16** (15 decisiones + 1 arco, más el histórico 1989→2008). **La mediana de los 76 clubes es 7 (44 %)
  y 73 de 76 no tienen historia propia** (solo REN, LSC, LIN). Eso es trabajo de contenido, no de código: se cierra con la
  tubería de historias verificadas (`scripts/historia_clubes.py`). Desde hoy el doctor lo cuenta en cada partida.
- **Modo dev (regla permanente):**
  - doctor `c3d_tele`: cámara lejos/alta/lente largo y su ángulo, cámara intermedia en celular y papa, los tres perfiles
    y que se puedan elegir, realistas por defecto y maniquí si se pide, pasto no flúor (medido en la textura), luz de día
    ≤ 1,7 y galería vacía en sombra. **Probado al revés** con los valores viejos: 6 fallas (cámara, intermedia, maniquí
    por defecto, pasto rojo 57/verde 131, luz 2,10, galería luz 96);
  - doctor `paridad_clubes`: contenido propio de cada club contra Colo-Colo; no falla por la brecha (la cuenta), falla si
    un club baja del piso de hoy (6) o si se pierde la vara. `devParidadClubes()` devuelve el detalle por club.
- `test/cancha3d.mjs`: el caso PC ahora espera realistas sin configurar nada; el tercer caso pide el maniquí en Ajustes.
- Archivos: `js/cancha3d.js`, `js/estadio3d.js`, `js/ui.js`, `js/dev-banco.js`, `test/cancha3d.mjs`, `js/util.js`
  (+ `js/juego.js`, `index.html`, `js/boot-pintar.js` rearmados por `scripts/juntar.js`).
- **Lo que NO se hizo (para no mentir):** los estadios siguen siendo las mismas piezas (tribunas, techos, torres); lo que
  cambió es desde dónde y con qué luz se ven, y la gente. Rehacer la geometría (codos curvos, bandejas con baranda,
  techos con cerchas) es el siguiente paso si la foto nueva todavía no convence. Los números en la espalda tampoco van aún.
- **Estado:** todo verde en 7.9148 — core 1186/1186, saves 12/12, doctor SANO 173/173 en 4 partidas + celular, dev 595/595, banco 255 partidas sin fallas.

### 7.9149 — Cancha grande y pantalla completa en el celular, el azar con semilla ya no da vueltas en redondo, y la cola de historias para Sonnet
Pedido del autor (15 nov 2026): "mejora la interfaz por completo en celular (en partidos la pantalla se agranda si es el
modelo fuerte). Quita bugs, haz que el juego se note más fuerte, revisa doctor y ve lo que es la historia: Sonnet entrará
a escribir, déjale trabajo".
- **Partido en el celular, medido antes** (390×844): la cancha 3D medía **340×169** con márgenes; el aviso de gol era un
  bloque arriba del marcador que **empujaba todo 51 px** al aparecer y lo devolvía al irse; el reloj de sesión se montaba
  sobre el título.
- **Cancha grande** (`partidoCanchaGrande`, `canchaFuerte` en `js/ui-partido.js`; CSS en `css/interfaz-club.css`):
  con el modelo fuerte (3D en Alta o Normal) la cancha va **de borde a borde, 390×244**. Con el modelo antiguo o la cancha
  2D no se agranda, a propósito: ahí el punto es que corra.
- **Pantalla completa ⛶** (`canchaCine`): la cancha tapa la pantalla con el marcador encima; si el teléfono está parado
  **se gira sola** para verla con el teléfono acostado (844×390) y usa la cámara ancha de la tele. Pide pantalla completa
  al navegador donde existe (Android) y funciona igual donde no (iPhone). Cuelga del `<body>` (adentro del panel de vidrio
  quedaba corrida 13×60 px). Va en la capa 75, **debajo** de las ventanas de decisión (capa 80), y **se sale sola** si el
  partido te pide una decisión del panel o termina. Sale con ✕, Escape o el gesto del sistema. También sirve en PC.
- **El aviso de gol / roja / penal va encima de la cancha** (cartel abajo, como en la tele): salto de la página 51 → 0 px.
- **BUG "la pantalla se agranda" (celular, cualquier modelo, 3D o 2D; venía de antes):** el partido repinta su panel
  entero en cada tramo, y en el celular `.partido-wrap` iba en columna con el `align-items:flex-start` heredado del
  escritorio: el panel se encogía a su contenido y salía de **322 px**, y un cuadro después crecía a **366**. En cada
  repintado. Ahora `align-items:stretch` (`css/movil.css`): 366 desde el primer cuadro. Lo vigila `cancha_grande`
  (al revés: "se encoge a su contenido (322 de 366 px)") y `test/cancha3d.mjs`.
- **`_c3dTam`** mide el canvas por su tamaño de diseño (`clientWidth/Height`), no por su rectángulo en pantalla: girado
  90° con CSS el partido se dibujaba aplastado.
- El reloj de sesión no se muestra durante el partido en el celular (el aviso de guardado malo sí).
- **BUG DE FONDO que destapó el doctor (revisión en 5 partidas más: COB, UCH 1991, RIV, SMA, LIN):** en la partida de
  Cobresal `motor_vs_ia` daba brecha −0,49 ("el club del jugador queda castigado"). No era el motor: era el **azar**.
  `azarFijo` (el generador con semilla de todo el juego) multiplica más allá de 2^53, pierde los bits de abajo y **se
  repite a los ~15.000 números (mediana de 400 semillas; mínimo 422)**; con la semilla de esa calibración, a los 513
  (cola 266 + ciclo 247): los 1.200 partidos de la medición eran los mismos 3 dando vueltas. Para lo de siempre (un
  plantel, un sorteo, un resultado de la IA: decenas de números) no se notaba.
  - **Arreglo sin cambiar ningún mundo existente** (`js/data-plantel.js`): mientras la secuencia vieja no se repita, sale
    tal cual —cada partida guardada, plantel generado y fixture queda idéntico—; en el momento exacto en que volvería a
    un valor ya usado, sigue un generador sano (mulberry32, cuentas exactas de 32 bits). De paso nunca devuelve 1 justo
    (antes podía, 1 vez en 2.000 millones: índice fuera de la lista).
  - Cobresal: brecha −0,49 → **−0,08**. Las otras partidas siguen igual.
- **Modo dev (regla permanente):**
  - doctor `azar_sano`: 8 semillas × 40.000 números sin ciclos, parejos, y los primeros 60 de cada una idénticos a los de
    siempre (partidas guardadas a salvo). **Al revés** (generador viejo): 9 fallas, entre ellas "se repite cada 247".
  - doctor `cancha_grande`: pantalla completa fija y del tamaño de la pantalla, girada si el teléfono está parado, debajo
    de las ventanas de decisión, aviso de gol encima de la cancha, botón de 36 px, y `_c3dTam` por tamaño de diseño.
    **Al revés**: 4 fallas.
  - `test/cancha3d.mjs`: caso nuevo "celu con el modelo fuerte" (10 pruebas: borde a borde, sin salto, pantalla completa
    girada sin aplastarse, sobrevive al repintado, debajo de las ventanas, se sale sola, vuelve a su lugar).
- **Historias: cola de trabajo para Sonnet** en `ChatDeTrabajIA.md` (orden 7.9149): 72 clubes en 4 tandas con formato,
  reglas de integridad y definición de terminado. El doctor `paridad_clubes` cuenta lo que falta.
- Corrección de mi propio resumen anterior: las tres historias que existen son Rengo, **Lota Schwager** (LSC) y Linares;
  La Serena (LSE) no tiene todavía.
- Archivos: `js/ui-partido.js`, `css/interfaz-club.css`, `js/cancha3d.js`, `js/data-plantel.js`, `js/dev-banco.js`,
  `test/cancha3d.mjs`, `js/util.js` (+ rearmados).
- **Lo que NO se hizo:** no probé la pantalla completa en un teléfono real (solo en Chromium con pantalla táctil emulada);
  la geometría de los estadios y los números en la espalda siguen pendientes; "mejorar la interfaz por completo en
  celular" acá fue el partido —las 12 secciones ya se barrieron en 7.9147 y de nuevo hoy a 360×740 sin desbordes—.
- `test/cancha3d.mjs`: el paso del balón parado saltaba intermitente ("capas 0") cuando justo antes caía un gol de verdad y
  su repetición seguía en pantalla; ahora salta la repetición antes de abrirlo. (El paso de servidores de `correr_dev.sh`
  también falló una vez al arrancar y pasó solo al repetir: no se tocó.)
- **Estado:** todo verde en 7.9149 — core 1186/1186, saves 12/12, doctor SANO 175/175 en 4 partidas + celular, dev 595/595, banco 255 partidas sin fallas.

### 7.9150 — El partido es una sola cosa: lo que decide el motor se JUEGA en la cancha, y el gol se ve antes de anunciarse
Pedido del autor (16 nov 2026): "la pelota tiene vida propia: en las jugadas solo se mueve la pelota y el jugador jamás
está dentro de ese mundo; su aleatoriedad no pertenece al motor del partido. Cuando sale gol, sale ANTES: debería suceder
DENTRO del partido y después poner la pantalla de GOL. No puede ser que sean 3 cosas que viven aparte". Y: "el botón de
jugar en grande en celular, cuando entras al partido, queda inservible".
- **Diagnóstico (leído en el código, no supuesto):** eran tres cosas sueltas.
  1. El **motor** (`tickPartido`) decidía el tramo: gol, remate, atajada.
  2. La **pantalla** (`pintarPartido`) lo anunciaba al tiro: marcador, relato, ¡GOOOL!.
  3. Recién después la **cancha** lo "actuaba": `_cvPasoGol` llevaba la pelota de punto en punto por una ruta dibujada y
     los jugadores corrían a pararse cerca, **sin un solo gesto de pase ni de remate**. Y entre medio la cancha inventaba
     sus propios remates (16 % cada vez que alguien la tenía cerca del área) que no existían en las estadísticas.
- **Ahora el motor da ÓRDENES a los 22 que ya están jugando** (`cvOrdenar`, `st.orden` en `js/cancha.js`): "gol de
  fulano", "remate atajado", "remate afuera". Con la orden, el equipo que ataca recupera la pelota (el otro la pierde con
  un pase malo o se la quitan), toca hacia adelante y el que tiene que rematar remata. **Todo con la física de siempre**:
  `_cvPasar` (la patada con su gesto), `_cvControlar`, `_cvRematar` (sacado de `_cvDecidir`), gravedad, roce, el arquero
  que se tira. Nadie mueve la pelota por decreto.
  - Medido en 150 goles ordenados: **140 se juegan enteros con la física**; los otros 10 no alcanzan a rematar en 9 s y
    caen al guion de antes. Al rematar, el jugador está a menos de 1 m de la pelota. Mediana: ~7 s por gol.
  - BUG cazado midiendo: el gol se apuntaba a un punto 3 m detrás de la línea, y desde un costado la pelota cruzaba **por
    fuera del palo** (13 de 61 remates "de gol" se iban afuera). Ahora el punto de la línea queda entre los palos.
  - El pase largo de una orden va tenso y al pie (el raso de la física tarda 3,5 s en 20 m); nadie vuelve a tocar su
    propio pase (`st.noToca`).
- **Fuera de las órdenes nadie remata**: 0 remates en 3 minutos de juego suelto (antes ~1 cada 40 s). Los remates que se
  ven son los que cuenta el motor (`chance`, `atajada`), y "al arco" en la estadística es lo que se vio (`ev._alArco`).
- **La pantalla espera a la cancha** (`cvEventoMotor`, `cvEsperar`, `cvRevelar`, `cvGolSinVer`): el tramo ya está
  decidido, pero marcador, relato, redes y ¡GOOOL! se pintan cuando la pelota entra, la atajan o se va
  (`pasoEnVivo` → `_pasoTrasTramo`). Los goles que no pasan por el aviso del tramo (penal o tiro libre resueltos solos,
  córner) los ataja la red de seguridad de los que pintan. El reloj del partido espera mientras tanto.
  - **Nunca queda trabado:** sin cancha a la vista (modo simular, otra pestaña, cancha apagada) no se espera; hay tope de
    reloj (20 s gol, 12 s remate); en pausa la espera tampoco corre; "Al resultado" pasa por encima.
  - El cartel del gol en la cancha 3D sale con la pelota adentro (antes aparecía al empezar la jugada: contaba el final).
- **Los goles de pizarrón** (penal, tiro libre, córner, autogol, rebote) siguen con su guion, pero ahora **cada toque
  tiene su gesto** (pase, centro, remate, cabezazo, 0,2 s antes de que salga la pelota) y **la primera pelota la juega
  alguien**: si el que arranca no la tiene al pie, primero llega y recién ahí sale.
- **Cuánto dura un partido ahora:** los remates se muestran a 1x y a la velocidad normal; a 2x y 4x solo los goles. Cada
  remate mostrado son ~6 s con el reloj esperando, así que un partido a 1x dura más que antes (medido: ~50 s de juego
  para llegar al minuto 42). Es el costo de verlo; con 2x/4x queda como resumen.
- **Celular:** en la previa del partido el botón grande «⚽ Jugar» desaparece (ahí se juega con Dirigir / Seguir y el
  grande solo volvía a abrir la misma pantalla); vuelve al salir (`body.en-previa`, `pintarDock`).
- **Modo dev (regla permanente):**
  - doctor `jugada_del_motor`: juego suelto sin remates propios; 40 goles ordenados (todos en la red, ≥70 % con física,
    rematador encima de la pelota y de su equipo, remates de gol que entran); 20 remates ordenados cumplidos; el guion
    con gestos y con toma; la pantalla espera y sin cancha no espera. **Al revés** (remates sueltos de vuelta, gestos
    apagados, pintores sin espera): 3 fallas.
  - `cancha3d_fisica_rinde` ahora fuerza el remate con una orden (ya no existe el remate espontáneo).
  - `test/cancha3d.mjs`: bloque nuevo "el gol sucede en la cancha y después lo cuenta la pantalla" (5 pruebas, con tiempos:
    pelota adentro a los 5,6 s, marcador a los 5,6 s) y el botón «Jugar» en la previa del celular.
- Archivos: `js/cancha.js`, `js/ui-partido.js`, `js/cancha3d.js`, `js/partido.js`, `js/ui.js`, `js/dev-banco.js`,
  `test/cancha3d.mjs`, `js/util.js` (+ rearmados).
- **Lo que NO se hizo (y es lo que el autor pidió mirar):**
  - Los jugadores "maniquí" y la geometría de los estadios no se tocaron en este parche. Lo que les falta para el aire
    de FIFA/PES de PS2 no son polígonos sino TEXTURA: hoy la camiseta es un color liso por zonas. Propuesta para el
    siguiente: tela con pliegues y sombra pintados, franja/escudo/número, medias con vuelta, caras con más contraste,
    y un modo de dibujo "consola" (resolución interna baja + tramado) que es justo ese pixelado.
  - Con el VAR el orden queda: revisión → se ve el gol → marcador (la revisión sale antes de verse el gol).
  - Los córners y laterales que se ven siguen saliendo del juego suelto, no del motor.
  - No se probó en un teléfono real ni con GPU de verdad (acá el 3D corre por software).
- Después del primer commit (lo cazaron las suites): `jugada_del_motor` no usa `eval` (lo prohíbe la CSP y en Modo papa no
  ve las funciones); `corner_salida` lee el tramo partido en dos; **BUG real**: un gol que caía con una orden de remate a
  medias dejaba la orden viva debajo y el reloj no se soltaba (`_cvArmarGol` ahora la saca); tocar ⛶ mientras la pantalla
  espera a la cancha ya mueve la cancha al tiro (`canchaCine`); los pasos de `test/cancha3d.mjs` que fuerzan jugadas
  limpian órdenes y repeticiones pendientes antes de medir.
- **Estado:** todo verde en 7.9150 — core 1186/1186, saves 12/12, doctor SANO 176/176 en 4 partidas + celular, dev 595/595, banco 255 partidas sin fallas.

### 7.9151 — Los jugadores dejan de ser maniquíes: tela, vivos, escudo, dorsal y estilo consola
Pedido del autor (16–17 nov 2026): "siguen siendo maniquís; no se ve ese pixelado que igual le daba realismo a los FIFA o
PES". Se le propuso partir por la textura antes que por la geometría y dijo: "parte por la textura".
- **Diagnóstico:** lo que faltaba no eran polígonos. La camiseta era UN color liso por zona (más la franja): sin tela,
  sin número, sin cuello. Por eso se leían como maniquíes aunque el cuerpo y la animación fueran buenos.
- **La tela, pintada en el sombreador** (`M3D_GLSL_TELA` en `js/modelo3d.js`, compartida por el maniquí y el realista;
  sin archivos nuevos, sin internet y con el mismo número de llamadas de dibujo):
  - **camiseta:** pliegues que caen en diagonal, trama de la tela, sombra bajo el brazo y en la cintura, **ribete en el
    cuello y puño en las mangas** (el "vivo"), un **escudo** en el pecho y el **DORSAL en la espalda** (y chico adelante);
  - **short:** pliegues verticales, entrepierna en sombra, dobladillo; **medias:** canalé y dos rayas en la vuelta;
    **botines:** la suela oscura;
  - **caras** (realista): contraste ×1,35 alrededor del tono medio: cejas, cuencas, nariz y boca se leen desde la cámara
    de la tele (antes la cara era una mancha pareja).
- **El dorsal:** una sola textura con las 10 cifras para los 22 (`_m3dTexNumeros`); cada jugador lleva su número
  (`num` en la pintada de `js/cancha3d.js`). El color del número y el del vivo se eligen por contraste con la camiseta
  (`modelo3dPintar`: `num`, `vivo`, `numCol`, `tela:false` lo apaga).
- **Estilo consola** (Ajustes ▸ Cancha 3D ▸ 🎮 Estilo consola): el partido se dibuja a 640 puntos de ancho, sin
  suavizado y con el pixel a la vista, como en la PS2. Va encima de Alta o Normal (`c3dConsola`, `c3dClave`,
  `C3D_CONSOLA_ANCHO`; la escena se rearma al cambiarlo y la resolución automática no lo pisa). Es un gusto, no un ahorro.
- **Modo dev (regla permanente):** doctor `tela_jugadores`: el bloque de la tela está en los dos materiales y cierra sus
  llaves; 10 cifras con tinta y distintas; número y vivo contrastan con camiseta blanca y oscura; se puede apagar; en un
  partido 3D en curso los 22 llevan dorsal sin repetir por equipo; el estilo consola se elige, cambia la escena y dibuja
  a ≤ 680 puntos. **Al revés** (tela fuera del realista, número del color de la camiseta, sin apagado): 7 fallas.
  `test/cancha3d.mjs`: los sombreadores compilan en un navegador de verdad, 11 dorsales distintos, y el tercer caso corre
  con estilo consola (595 puntos de ancho). `CASO=n` corre un solo caso.
- **Historias (Sonnet):** se lanzó una sesión aparte con la orden de 7.9149: verificar REN, LSC y LIN y escribir UCH, UC y
  CBL. Trabaja en su propia copia; su resultado se integra cuando termine (no va en este parche).
- Archivos: `js/modelo3d.js`, `js/cancha3d.js`, `js/ui.js`, `js/dev-banco.js`, `test/cancha3d.mjs`, `js/util.js`
  (+ rearmados).
- **Lo que NO se hizo:** el escudo del pecho es una forma genérica con los colores del club (no el escudo real); los
  dorsales son 1–11 por posición en la cancha, no los números reales del plantel; la geometría de los estadios sigue
  pendiente; el maniquí (sin textura de cara) no ganó cara, solo tela.
- **Estado:** todo verde en 7.9151 — core 1186/1186, saves 12/12, doctor SANO 177/177 en 4 partidas + celular, dev 595/595, banco 255 partidas sin fallas.

### 7.9152 — Historias reales: la U, la UC y Cobreloa, y las tres que había, verificadas (trabajo de Sonnet, revisado)
Pedido del autor (15 y 17 nov 2026): "ve lo que es la historia, Sonnet entrará a escribir y déjale trabajo" · "y dale pega a
Sonnet". Se lanzó una sesión de Sonnet con la orden de 7.9149, en una copia aparte del repo; esto es lo que entregó, revisado
antes de entrar.
- **Paso 0 · verificación de lo que había** (cada hecho contra el texto de su fuente, leyendo el wikitexto, no resúmenes):
  - **REN** (16 hechos): todos calzan. El 4.º lugar de 2024 está solo en la página en inglés (quedó anotado en la `nota`).
  - **LSC · Lota Schwager** (12): todos calzan, pero faltaba uno que cambiaba el sentido: en octubre de 2020 los dos
    equipos paralelos **acordaron fusionarse**. El arco presentaba el club "partido en dos" como un hecho de hoy; ahora el
    hito lo dice y el capítulo aclara que en TU club (la ficción del juego) la fusión no cuajó.
  - **LIN** (12): todos calzan. Se sacó una frase inventada en un capítulo (el brote de 2020 "dejó secuelas": la fuente
    solo dice que hubo un gran brote). La URL citada hoy redirige a «Club Social y Deportes Linares Unido».
- **Tres clubes nuevos** (fuente: su página en es.wikipedia.org, consultada el 17 nov 2026):
  - **UCH · Universidad de Chile**: 19 hechos, 11 hitos (la fundación en disputa, el Ballet Azul, el descenso de 1989, la
    quiebra de 2006, el triplete de 2011, el estadio que no llega, Rancagua 2021). Arcos: «La casa prestada» y «Deudas azules».
  - **UC · Universidad Católica**: 18 hechos, 12 hitos (el cupo universitario de 1938, el primer título de 1949, la venta
    de Independencia, San Carlos, la final de 1993, Cruzados, el tetracampeonato, el Claro Arena). Arcos: «La casa de la
    Franja» y «La Máquina».
  - **CBL · Cobreloa**: 19 hechos, 11 hitos (el "ahora o nunca" de 1977, las dos finales de Libertadores, los 91 partidos
    invicto en Calama, el descenso por secretaría de 2015, el título de la B en 2023 y la vuelta a bajar). Arcos: «Ahora o
    nunca» y «Caída y regreso».
- **Lo que se dejó fuera a propósito** (no se podía citar, o es una acusación con nombre): nombres de dirigentes, síndicos y
  alcaldes; incidentes de hinchada; la denuncia de 2024 que involucró a excadetes de Cobreloa; el nombre del jugador del
  caso de 2015 (queda "un fallo del Tribunal de Disciplina"); el marcador de la Interamericana 1994 de la UC.
- **Dudas que quedan anotadas** (en la `nota` de cada `.json`): la fuente de Cobreloa se contradice sobre dónde se jugó la
  vuelta de la final de 1981 (solo se afirma lo de 1982, que coincide en las dos secciones); la UC da dos fechas de
  fundación (1927 en un libro, 1937 oficial: se usó la oficial); la U da tres (se cuenta la disputa, sin elegir).
- **Revisión de esta sesión antes de integrar:** los hitos se contrastaron uno por uno contra lo que se sabe de esos clubes
  (sin diferencias); estructura, prefijos de `id`, destinos `va`, rangos de efectos y ausencia de voseo revisados con un
  script; una frase aclarada (la final de 1993: "cae 5-1 en Brasil y gana 2-0 en Santiago", antes se podía leer al revés).
- **Cómo queda la cuenta** (doctor `historia_clubes` y `paridad_clubes`): **6 clubes con historia real, 65 hitos, 12 arcos
  y 36 capítulos**; faltan 40 de los 46 de Chile; clubes sin historia propia 73 → 70.
- Ojo, comportamiento que ya existía: los hitos verificados reemplazan en la línea de historia a los que hubiera del mismo
  año (`sumarHistoriaClubes`); para la U eso pisa los de 1927 y 2011 que venían de `data-historico.js`.
- Archivos: `js/data-historia-clubes.js`, `scripts/historia/{REN,LSC,LIN,UCH,UC,CBL}.json`, `js/util.js` (+ rearmados).
- **Estado:** todo verde en 7.9152 — core 1186/1186, saves 12/12, doctor SANO 177/177 en 4 partidas + celular y SANO en UCH, UC, CBL y LSC, dev 595/595, banco 255 partidas sin fallas.

### 7.9153 — El diseño de la 8.0: Dark Aero y Frutiger mezclados, marca propia (taca-taca), íconos propios, y chao tutorial infinito
Pedido del autor (22 dic 2026): "un toque más de diseño: Aló y Cuidandroga los mejoré totalmente, eso necesitamos con Futbolini";
"ese Frutiger Aero y Dark Aero más mezclado, el Dark Aero con ese diseño potente, las cosas cuadradas, letras tipo Segoe UI o
Selawik"; "que el logo tenga un diseño más propio y las letras del título sean más creativas"; "los íconos de escritorio…
quiero que el diseño esté más potente"; "quitarle el texto innecesario, es como un tutorial infinito". Se leyeron los dos
proyectos (solo lectura) para hablar el mismo idioma: cintas de luz, vidrio, cromo, formas cuadradas.
- **La marca** (`scripts/marca.py` → `img/marca/futbolini.svg`, `emblema.svg`, `img/icono.svg`): Futbolini viene de
  *futbolín*, el taca-taca. Las dos I son monitos ensartados en la barra de cromo que cruza el nombre y la O es la pelota
  (proyección real de un icosaedro truncado). Letras propias, dibujadas por código: nada de fuentes ni imágenes ajenas.
  PNG para instalar en Android con `scripts/marca_png.mjs` (192, 512 y maskable; antes el manifiesto solo tenía SVG).
- **`css/estilo8.css`** (última hoja; `body.e8`): Dark Aero (tema `negro`, ahora se llama así en Ajustes) todo de vidrio negro;
  Frutiger Aero (tema `aero`) con cielo, pasto y ventanas claras y el MISMO armazón negro: esa es la mezcla. Esquinas de 2–5 px,
  Selawik en todo. Claro e Insano quedan como estaban (toman íconos y logo).
- **El club tiñe la interfaz** (`js/fondo8.js`): cintas, filos y la sección elegida llevan los colores de TU club (Cobreloa
  naranjo, la U azul). Si el club es blanco y negro, el verde de Futbolini.
- **Íconos propios** (`js/iconos8.js`, 34 en una lámina SVG): menú, dock, ventanas, escritorio y cabeceras. Los emojis se veían
  distintos en cada equipo.
- **Las explicaciones, detrás de «?»** (`js/explica.js`): 114 textos que enseñaban cómo usar cada ventana ya no ocupan pantalla;
  un «?» en la cabecera los abre. Los datos y avisos siguen a la vista. `explica("…")` en vez de `el("p","mini","…")` para lo que
  sea explicación. Metas en riesgo: se ve el número ("Deuda $3.000 M · meta ≤ $2.250 M"), el consejo va en el «?».
- **«Jugar» al pie del menú lateral** (PC): flotaba encima del contenido y tapaba botones.
- **Inicio:** sin la espera de mentira (había 1,3 s de frases DESPUÉS de cargar); barra que avanza y no vuelve atrás; las
  partidas guardadas son tarjetas con el escudo del club.
- **Celular:** la barra de arriba cabe entera (Ajustes quedaba fuera de la pantalla, había que deslizar para encontrarlo).
  Cuenta y Apoyar no van en la barra del celular: siguen en Ajustes.
- **BUG sin internet (venía de 7.9145):** el service worker no guardaba las hojas de estilo en la primera visita (dejaron de estar
  en el HTML). Sin señal, el juego abría sin diseño. `sw.js` ahora lee la lista de `js/boot-pintar.js`.
- **PLOP! en tema oscuro:** textos blancos sobre blanco. Es una página web clara en cualquier tema: adentro mandan los colores del día.
- **Historias (Sonnet):** Santiago Wanderers, Unión Española, Everton, Palestino y Audax Italiano: 93 hechos con fuente, 55 hitos
  y 10 arcos. Revisadas al integrar.
- **Pruebas:** `bash test/todo.sh` corre TODO en paralelo (2 min 20 s; antes ~7 min, una detrás de otra). El duelo espera el reloj
  de verdad en 2 jugadas y no en 9.
- **Modo dev:** `js/dev-diseno.js`: `devAuditaDiseno()` mide el contraste real de cada texto (mezclando vidrios) y las esquinas
  redondas de la pantalla abierta; doctor `diseno8`. Con ella salieron PLOP oscuro, el calendario y 13 piezas redondas.
  `legibilidad_ui` estima el fondo con lo mismo; `textos_pasado_rival` ya no se queja de sí mismo cuando diriges a Palestino.
- **Estado:** `bash test/todo.sh` todo verde — core 1186/1186, saves 12/12, doctor SANO 178/178 en 4 partidas + celular, dev 595/595,
  banco 255, cancha 3D en 5 casos, escritorio, partidas, duelo, papa y servidores.

### 7.9154 — El 3D se ve como Chile y la pelota llega a la red
**Archivos nuevos:** `js/data-estadios3d.js`, `js/red3d.js`, `js/entrada3d.js`, `js/dev-3d.js` · **Tocados:** `js/estadio3d.js`,
`js/cancha3d.js`, `js/cancha.js`, `js/bp3d.js`, `js/ui-partido.js`, `js/interfaz-aero.js`, `js/estadio-dibujo.js`, `js/ui.js`, `css/interfaz-club.css`

- **Cada club chileno con SU estadio (`E3D_REAL`, una línea por club).** Los 32 de Primera y B: color y dibujo de las butacas,
  color de las escaleras, techos por lado, palcos, pista atlética, letreros, torres y el paisaje de su ciudad (14 paisajes:
  Macul con la cordillera nevada, Temuco con volcán, Antofagasta con cerros pelados, Viña con mar…). La nieve cambia según el mes.
  Son maquetas aproximadas mirando fotos, no planos. El Monumental: olla blanca y negra, escaleras amarillas, palcos, sin techo.
  *Para corregir un estadio se edita su línea en `js/data-estadios3d.js` y nada más.*
- **Bug viejo cazado:** `estadio3d.js` preguntaba por `CLUBES_META`, que no existe (es `CLUB_META`): los estadios nunca supieron
  la ciudad ni los colores del dueño de casa.
- **La red se mueve (`red3d.js`).** Es una tela de resortes: se infla donde pega la pelota, la onda corre y se calma. Quieta no gasta.
- **El gol entra de verdad (`cvPelotaEnRed` en `cancha.js`).** Antes la pelota se frenaba en seco a 1,3 m de la línea, en el aire.
  Ahora sigue con su física, la frena la red, cae y queda adentro. Uno de cada cuatro goles va arriba. La usan partido y balón parado.
- **El arquero ya no se da vuelta en el aire:** seguía mirando la pelota mientras volaba y el cuerpo giraba 180°.
- **Tiro libre, penal y córner (`bp3d.js`):** la pelota pierde velocidad en el aire, **rosca** (↶ Recta ↷, o A y D) que dobla según lo
  bueno que sea el que patea, línea de puntos con el primer tramo, la barrera salta, el arco se ve grande y la cámara sigue el tiro.
  En el celular vertical la toma va centrada y el panel no cambia de alto al patear (la cancha pegaba un salto).
  Puntos, barrera y animación usan el MISMO camino (`_bpCamino`). Sin rosca, las probabilidades son las de antes.
- **La entrada de la tele (`entrada3d.js`):** seis segundos antes del pitazo con el estadio, los equipos y el público. Una vez por
  partido, se salta tocando y se apaga en Ajustes.
- **El techo de la tribuna principal tapaba media cancha** en los estadios chicos: ahora no se dibuja cuando la cámara está detrás.
- **Partido en PC:** la cancha usa el alto de la pantalla, estadísticas y apoyo quedan en una columna, sin reloj repetido.
- **Doctor (`dev-3d.js`):** `estadios_chile`, `gol_en_la_red`, `vuelo_balon_parado`, `tomas_tele`. Probados al revés: todos cazan.
- **Historias (Sonnet, revisadas):** OHI, HUA, COQ, COB, NUB, CAL, LSE, DCO, UDC, LIM, SLQ, ANT, MAG, REC, PMO, SMA, COP, TEM,
  IQQ, USF, CUR, SCR, RAN y SMO: 24 clubes nuevos. Ya son 35 con historia real y fuente.

- **`bash test/doctor_todos.sh` (nuevo):** el doctor completo dirigiendo a los 32 clubes de Primera y B, de a 4 a la vez (2 min 20 s).
  Cazó tres cosas que con las 4 partidas de siempre no salían: (1) con dos jugadores del mismo apellido, o el arquero con el apellido
  del goleador, el gol lo remataba OTRO (`_cvIdxGoleador` compara primero el nombre completo); (2) en los clubes amarillos y celestes
  la sección elegida del menú no se leía (`_f8Oscuro` baja la luz hasta que el blanco se lea); (3) el propio doctor pedía techo a todo
  estadio grande (manda la ficha).
- **Fechas corregidas con fuente:** Limache 2012 (decía 2010), Santiago Morning 1903 (decía 1909), Temuco 1960 (decía 1965 en un archivo
  y 1960 en otro), y el primer ascenso de Curicó (2008). Las otras 42 diferencias quedaron en `scripts/historia/_contradicciones.json`.

**Estado:** `bash test/todo.sh` todo verde (15 pruebas) y `bash test/doctor_todos.sh` SANO 182/182 en los 32 clubes.
**Lo que NO se hizo:** dorsales reales del plantel (el juego no tiene ese dato), VAR después de ver el gol, córners y laterales como
órdenes del motor. No se probó en un celular ni en una tarjeta gráfica de verdad, solo en el navegador de pruebas.

### 7.9155 — El celular en orden: paneles que se pliegan, Finanzas, Ajustes y Partidas
Pedido del autor (22 dic 2026): Android "más ordenado, usable, que no sea lento para cargar", partidas guardadas y ajustes ordenados,
"las platas mejor ordenadas", sin textos de más y sin scroll buggeado.

- **Pesa menos al abrir.** `js/juego.js` va sin comentarios (`scripts/_limpio.js`, lo usa `juntar.js`): 1,51 → 1,28 MB comprimido. Los
  `js/` de siempre no cambian y los números de línea tampoco. `node --expose-internals scripts/juntar.js --arbol` compara el código con y
  sin comentarios, archivo por archivo: tiene que ser idéntico (corre en `test/correr.sh`). Y hay un tope de peso: `PESO_MAX`.
- **Paneles que se pliegan en el celu (`js/plegar.js`).** Mercado medía 7.433 px (nueve pantallas) y ahora parte en 641; Institución
  6.346 → 3.264; Vida 3.930 → 1.544. Parten abiertos los dos primeros y lo urgente; lo que tú abres o cierras queda así. Los atajos
  que te llevan a un panel lo abren (`plegarAbrir`). En PC no cambia nada.
- **Finanzas.** Caja, deuda, resultado semanal y avisos rojos salían en tres paneles. Ahora hay UNO, "¿Cómo estamos de plata?": estado, dos
  barras (entra / sale), y hasta tres pasos con el botón que te lleva a hacerlos. La deuda va en filas parejas y se puede abonar "Todo".
  El estado lo decide `estadoPlata()`.
- **Ajustes.** Seis pestañas con ícono que caben en la pantalla (antes "Trucos" quedaba cortada). "Partido" es nueva: 3D, calidad, jugadores,
  córners y balón parado eran la mitad de Pantalla. Navegación muestra solo la del aparato que usas. Explicaciones: siempre a la vista o solo
  con el «?». La ventana ya no cambia de tamaño al cambiar de pestaña.
- **Mis partidas.** Una tarjeta por partida: escudo, club, año y fecha, UN botón "Continuar" y lo demás en «⋯». Las 6 últimas a la vista.
  "Borrar todas" era lo primero que se veía, en rojo: ahora está en Más opciones, con guardar a mano y el tiempo jugado.
- **Calendario por mes:** cada mes se abre y se cierra, con su balance (partidos, G, E, P). Parte abierto el mes del próximo partido.
- **PLOP en el celu:** se lee de corrido (tenía una caja con scroll dentro de otra que también se movía) y los botones ya no se cortan.
- **La franja "guardado · tiempo jugado"** tapaba una línea de texto en el celu: ahora está en Ajustes ▸ Partidas. Si algo NO se guardó, aparece igual.
- **Doctor (`js/dev-orden.js`):** `celu_paneles`, `finanzas_orden`, `calendario_meses`, y `ajustes_orden` más exigente.
- **Pruebas que se engañaban solas:** tres buscaban `_abrirEscenaArco` en el código y lo encontraban en un COMENTARIO; una acusaba en falso
  cuando 200 rebotes al azar no daban gol, y otra cuando 6 de 20 remates ordenados se demoraban. Ahora leen el código de verdad
  (`_docFuente`) y las de azar miden dos veces antes de acusar (`_dazar`).

**Medido (celular simulado: procesador 4 veces más lento):** abrir con 3G baja de 9,2 a 8,2 s; en 4G, 2,2 s. Las secciones se ven en 90–250 ms.
**Estado:** `bash test/todo.sh` todo verde (15 pruebas) y doctor SANO en los 32 clubes. No se probó en un celular de verdad.

### 7.9156 — El partido conversa contigo: preguntas de lo que pasa, órdenes que se ven, tarjetas de verdad
Pedido del autor (22 dic 2026): "los partidos más ordenados, más preguntas, mejores órdenes".

- **Las preguntas salen del partido (`js/momentos.js`).** Antes la charla solo miraba el marcador y sacaba 6 frases de una lista. Ahora hay 19
  situaciones (roja tuya o de ellos, uno con amarilla, uno que no da más, cambio del otro técnico, te tienen encerrado, no entra, la tribuna
  silba, cabros en la banca, clásico, barro, calor, viento…) con unas 100 respuestas, y usan los nombres de los que están en la cancha.
  "Entra Fulano por Zutano" hace el cambio de verdad. Una roja o un cambio del rival se preguntan en el momento (4 por partido como máximo).
  A los 9 minutos el relato dice qué pasó desde lo que pediste, con los remates de cada uno. *Agregar una: un objeto más en `SITUACIONES`.*
- **Órdenes desde la banda (`js/gritos.js`).** Ocho gritos sin parar el partido: por la izquierda, por la derecha, toque corto, directo al 9,
  achiquen, todos atrás, encima de su mejor hombre, bajar el ritmo. Se ven en la cancha (`_cvPlanVivo`) y al apagarlos devuelven lo que cambiaron.
  Tres a la vez; si gritas demasiado, dejan de escucharte.
- **Tarjetas y suspensiones.** Antes un jugador podía juntar tres amarillas y seguir, al rival no le mostraban ninguna y el expulsado podía volver
  desde la banca. Ahora dos amarillas son roja, la cancha queda con diez (se va caminando) y se pierde la fecha siguiente (doble amarilla 1,
  directa 2, y al juntar 5, 8, 11… amarillas del torneo). Cuántas: 6,0 por partido y 0,33 rojas en 1.200 partidos simulados; en Chile son 5,90 y 0,35
  (Observatorio del Fútbol CIES, partidos entre marzo de 2024 y marzo de 2025). Jugar con diez: ~2/3 de tus llegadas y ~5/4 de las de ellos (Vecer, Kopriva
  e Ichiba, 2009). **Por confirmar:** los límites de amarillas salen de prensa, las bases 2026 de Primera que leí no los traen (`TARJ.limites`).
- **El otro técnico también juega:** hace cambios, sale a buscarlo si pierde y se mete atrás si gana. Y su equipo se cansa (`P.cansRiv`): antes corría
  noventa minutos como si nada; un cambio lo refresca, no lo mejora.
- **Los cambios cambian algo.** Entrara quien entrara, el equipo rendía igual hasta tocar el plan. Ahora pesan el nivel, el puesto y las piernas
  frescas, y la ventana de cambios lo dice en dos palabras (`efectoCambio`).
- **El gol se ve antes del VAR.** Primero entra la pelota, después se revisa (con repetición en 3D). Si lo anulan, saca el arquero.
- **Los córners del motor se tiran en la cancha,** los tuyos y los del rival, con el resultado que decidió el motor.
- **Balón parado sin 3D, en el celu:** la escena quedaba a media pantalla entre franjas negras. Ahora ocupa el alto y sin la explicación repetida.
- **Doctor (`js/dev-partido.js`):** `momentos_vivos`, `tarjetas_reglamento`, `tarjetas_chile`, `gritos_banda`, `var_y_corner`. Trece roturas a propósito, todas cazadas.

**Estado:** 15 pruebas en verde (`bash test/todo.sh`) y doctor sano en los 32 clubes chilenos de 2026 (`bash test/doctor_todos.sh`). Visto en navegador: celular 2D y
3D, y PC 3D. No está probado en un teléfono de verdad ni con tarjeta gráfica real.

### 7.9157 — Temporada 2027: un campeonato entero en un texto corto
Pedido del autor (22 dic 2026): "la temporada 2027 súper fácil, editar los campeonatos rápido, no horas de prompts".

- **Una temporada es un texto** (`js/temporada-2027.js`): una línea por cosa y **solo lo que cambió** respecto del año anterior (quién sube y baja, técnicos,
  fichajes, cupos a copas, fechas, fixture, clubes nuevos, en qué anda cada club). Lo demás sale solo: divisiones, planteles con un año más, zonas de
  Segunda, calendario. Si algo está mal escrito el juego no se cae: dice la línea ("no conozco al club «Colo Colito»").
  *Se edita ahí; el formato está explicado arriba de `js/temporadas.js` y en GUIA_HUMANO ▸ "Una temporada nueva".*
- **Comando:** `node scripts/temporada.js` revisa todas, `… 2027` muestra el resumen y `… nueva 2028` crea el archivo del año siguiente con el molde.
- **Desde el celular:** clave dev ▸ Editor de contenido ▸ 📅 Temporada. Formularios de fichaje, técnico y "sube o baja" que escriben la línea por ti; "Usar en mi
  juego" lo deja jugable al tiro, "Bajar .js" entrega el archivo para el repo.
- **2027 de verdad, con fuentes en el mismo archivo:** suben Cobreloa y San Luis; bajan La Calera y la U. de Concepción; sube Trasandino; baja Rangers; entran
  Quintero Unido y Lautaro de Buin (clubes nuevos, con caja e índices aproximados y sin plantel documentado). 9 técnicos escritos, 38 movidas de jugadores, cupos a
  Libertadores y Sudamericana, y la Supercopa con sus cruces reales. Los 45 clubes parten en 2027 desde el selector.
- **Bug viejo: la liga partía el 27 de abril.** La Primera B 2026 y **toda** segunda temporada usaban las fechas de 1991. Ahora parten cuando corresponde (`fechasLiga`).
- **Bug viejo: dos partidos el mismo día.** En 2026, 14 cruces de Primera caían el mismo día que una copa y 14 al día siguiente; la B entera también tenía uno. Ahora la copa
  se corre al hueco más cercano y, si no cabe, se mueve la liga hasta 4 días (`js/calendario-real.js`). Medido en 16 partidas de dos temporadas: 0.
- **La Primera B 2026 usa sus 240 cruces reales** (antes los sorteaba el juego).
- **El primer día ya no te retan:** salía "Meta en riesgo: vas 15°" y "Mejor campaña: 15°" sin haber jugado un partido. La posición se juzga desde la quinta fecha.
- **Doctor (`js/dev-temporada.js`):** `temporadas_escritas`, `temporada_se_devuelve`, `calendario_sin_choques`, `fixture_b_2026`, `temporada_editor`, `dia_cero`. Diez roturas a
  propósito, todas cazadas. `sin_voseo` ahora ve también "resolvelas", "ponelo".

**Por confirmar en 2027:** La Calera y la UdeC denunciaron a Cobresal y Limache ante el tribunal de la ANFP (audiencia del 16 dic; al 23 no encontré fallo): si cambia, son dos líneas de
`[ASCENSOS]`. Las zonas de Segunda y las fechas desde la segunda en adelante son tentativas. Las estadísticas son estimadas, como siempre.

- **Bug viejo: desde el segundo año ningún club tenía decisiones propias.** Estaban amarradas a 2026, así que en 2027 todos los equipos jugaban las mismas cartas genéricas.
  Ahora siguen saliendo las que no envejecen (sin años escritos, sin el técnico que ya se fue, sin hablar de otra división) y la que ya resolviste descansa dos temporadas
  (`js/motor.js` `decisionVigente`, `textoVigente`; en los arcos `js/storylines.js`). Hoy: 45 clubes, 3,8 propias cada uno en 2027. Para una que solo vale un año: `unaVez:true`.
- **Quintero Unido y Lautaro de Buin tienen lo suyo** (`js/data-nuevos-2027.js`): 6 decisiones y una historia cada uno, sobre hechos publicados (enlaces arriba del archivo).
- **El primer día tampoco te retan por lo que heredas** (sponsors en 0, deuda, hinchada enojada): es la tarea, y se vuelve "riesgo" desde la quinta fecha.
- **Doctor:** `propias_siguen` (al revés: 43 clubes sin nada). `gritos_banda` medía la marca también cuando la pelota la tienes tú y a veces fallaba sola; ahora mide solo
  cuando la tiene el rival (73 a 100 % del tiempo a menos de 6 m) y la vara subió de 25 a 50 %.

**Estado:** `test/todo.sh` ✅ completo · doctor sano en 32 clubes y además en QUU, LAU, CBL y SLQ partiendo en 2027 (197 chequeos) · visto en navegador a 390×844 y 1366×800.
No probado en un teléfono real.

### 7.9158 — Que no se rompa: seguridad, partidas y un robot que toca todo

Pedido del autor: sacar los bugs y los problemas de seguridad. Se atacó el juego de tres formas: un programa que intenta robarle datos a los servidores, un robot que toca
botones al azar en 7 partidas (celular y PC) y miles de partidas dañadas a propósito. Lo que cayó:

**Seguridad (solo para quien levante los servidores; el juego publicado en GitHub Pages no los usa):**
- Con una dirección como `//server/datos/usuarios.json` cualquiera bajaba los correos y las claves cifradas del servidor de cuentas. Ahora los dos servidores entregan
  **solo lo que está en una lista** (`server/archivos.js`: js, css, img, fonts, data y los sueltos del juego); 19 direcciones tramposas probadas en `test/servidores.js`.
- Cuentas: clave de 8 a 200 letras, 20 intentos cada 10 min por cuenta, hasta 5 sesiones, cerrar sesión de verdad, y un `usuarios.json` dañado ya no se toma por vacío (borraba
  todas las cuentas al primer registro).
- Se envenenaron los 11.088 textos de una partida con código: ninguno llegó a ejecutarse en las 13 secciones ni en la previa.

**Partidas:**
- **El resultado se le anotaba a otro club.** Dejabas un partido a medias, abrías otra partida y "Jugar" volvía al partido viejo. Cada partido sabe ahora de qué partida es (`_pid`) y
  al cambiar se suelta todo (`soltarLoAbierto()`); lo mismo con las simulaciones largas (`_simTk`).
- **Plata infinita:** vendías tres jugadores, recargabas y te regalaban otros tres. Al abrir ya no se rellena el plantel, y no puedes vender si te quedan 16.
- **Los estatutos no hacían nada hasta recargar la página** (TV, sponsors, planilla, intereses). Ahora valen desde el primer día.
- **Una partida dañada abre igual:** la pieza rota se rearma y lo demás queda como estaba (`sacarLoRoto`, `rearmarLoQueFalta` en `js/motor.js`). Antes, 89 formas de daño dejaban la
  pantalla en blanco. `bash test/rotas.sh` las prueba (`SALTO=1` para todas).

**Partido y pantallas:**
- **El partido se dibujaba encima del escritorio** medio segundo después de salir, y la charla del entretiempo volvía a salir en el 70'. En espera ya nadie lo pinta ni lo mueve
  (`partidoEnEspera`). La barra "Partido en pausa" va bajo la de arriba: tapaba el menú en PC y se pisaba con los textos en celular. Al salir apareces arriba, no a media página.
- Una ventana del escritorio abierta tapaba el partido entero en el celular.
- Avisos en el celular de a uno y sin repetirse (tres apilados tapaban los botones); se tocan y se van.
- "Portada para {IDOLO}", "De local en undefined" y "Amistoso · fecha undefined": corregidos. Botones de menos de 30 px en Redes con los temas Claro e Insano: agrandados.
- Un botón que no hacía nada (el punto verde de "en línea") dejó de ser botón. Revisados 2.347 botones: no hay otro.
- En los años amateur el DT podía cobrar más de un tercio de la planilla.

**Doctor (`js/dev-firme.js`):** `partida_danada`, `abrir_no_cambia`, `partida_no_se_cruza`, `partido_en_espera`, `titulos_sin_token`, `avisos_en_fila`, `nada_tapa_partido`. Todos probados al revés.
**Pruebas nuevas:** 🐒 `bash test/mono.sh` (robot; `SEMILLA=número` repite la misma corrida) y 💥 `bash test/rotas.sh`. Las dos van dentro de `test/todo.sh`.

**Estado:** `test/todo.sh` ✅ completo · doctor sano en 32 clubes · banco de 302 partidas × 3 temporadas sin fallas · robot: más de 20.000 toques, las últimas semillas en verde. No probado en un
teléfono real. El robot toca al azar: que pase en verde no prueba que no quede ningún bug.

### 7.9159 — La mesa de negociación, contratos que vencen de verdad y el mercado de cada época

**Fichar y vender ahora es sentarse a una mesa (`js/negociacion.js`):**
- El club vendedor tiene un piso, una paciencia y, a veces, a otro interesado. Le ofreces, contesta con una cifra, y si lo aburres se levanta y vuelve en unas semanas (`E.mesas`).
- Se paga al **contado**, en **dos cuotas** (la segunda vence a las 20 semanas) o con **parte de la futura venta** (20 %). Vender funciona igual, al revés.
- Con el jugador se habla después: sueldo, años y papel en el equipo. El sueldo que te dicen es uno que de verdad firma. Si le prometes ser titular y no juega, reclama y baja su moral.
- Regatear bien baja el precio cerca de 9 % en unas cinco idas y vueltas.

**Contratos:** la ficha decía "se vence este año" y no pasaba nada. Ahora, si no lo renuevas, al cambiar de año puede
  **irse gratis**: casi seguro el que está enojado, a veces el que tiene representante y nivel de sobra, casi nunca el que está contento (ese firma por un año más y pide un 8 % de
  aumento). Se van cuatro como máximo y nunca te dejan sin arquero. El aviso llega pasada la mitad del año.

**Cada época con su gente:**
- En 1925, 1991 o 2006 el mercado ofrecía jugadores de 2026, y los rivales salían a la cancha con planteles de 2026. Ahora cada año usa solo planteles de su época
  (`anioPlantelReal`, `idsClubesCpu`). En 2026 ya no aparecen clubes amateur de 1925 vendiendo jugadores.
- Las partidas viejas se limpian solas al abrir (`limpiarCpuEpoca`).
- El ayudante recomendaba extranjeros que no podías inscribir. Ahora dice "libera uno antes" o busca el mejor que no ocupa cupo.
- Colo-Colo y la U no contaban como rivales en el mercado: un jugador cruzaba de vereda sin problema. Ya no.

**Mercado más ordenado:** una sola tarjeta por jugador en toda la sección (`tarjetaJug`), las ofertas arriba solo si hay, y los filtros cambian la lista sin mover la pantalla.

**Doctor (`js/dev-mesa.js`):** `mesa_compra`, `mesa_paga`, `contratos_vencen`, `mercado_epoca`. Ocho sabotajes probados, los ocho acusados.

**Estado:** `test/todo.sh` ✅ completo · doctor sano en 32 clubes · banco de 302 partidas × 3 temporadas sin fallas (16 % de despidos el primer año, tope 25 %). No probado en un teléfono real.

### 7.9160 — Las camisetas de verdad, los números de verdad y Colo-Colo con su historia

**Camisetas (`js/camisetas.js`, `js/data-kits.js`):**
- Los uniformes de Primera y Primera B 2026 estaban mal: salían del par de colores del club. Ahora son los del cuadro «Uniforme» de cada artículo de es.wikipedia.org (consultado el
  23 dic 2026): Palestino con sus franjas verde, blanca y roja; Coquimbo a cuartos; Antofagasta mitad y mitad; Temuco con aros; Magallanes albiceleste; Santa Cruz con cruz; La Calera a rayas.
- El mismo dibujo en todas partes: selector de club, plantel, ficha, previa, partido en 2D y en 3D (los dos modelos). Tipos: rayas, franja, aros, diagonal, centro, cuartos, mitad, cruz, V.
  "Horizontal" pintaba aros: Católica y Boca salían rayadas de arriba abajo.
- El número va sobre un paño liso y con color que se lee. Se fue el recuadro gris que lo rodeaba en 3D.
- **Quién se cambia la camiseta** (`kitsDeCruce`): el local va con la titular; el que visita, también, y usa la alternativa solo si se confunden. Antes de visita ibas siempre con la alternativa.
- El arquero nunca va del color de alguien en la cancha (`coloresArquero`). En 2D el tuyo iba siempre de amarillo, aunque tu club fuera amarillo.
- Colo-Colo lleva el crespón negro sobre el escudo desde 1927, por David Arellano. En 1925 las camisetas no llevan número, y antes de 1993 no llevan apellido.

- **Bug viejo cazado en una foto:** la mitad de los jugadores de la cancha tenía el pelo gris y medía hasta 12 % menos (`_cvLook` sacaba un índice negativo). Ahora además cada jugador tuyo
  se ve igual en todos los partidos. Es una apariencia inventada, no la de la persona real.

**Números y nombres:** 665 dorsales reales de 2026 en 32 clubes (`js/data-dorsales.js`, con fuente). El mismo en la ficha, la pizarra y la espalda del 3D. Se cambia en la ficha.

**Pantallas:**
- «Once probable» y la previa muestran la cancha con las once camisetas en vez de una tabla. Tocas una y abres al jugador.
- Ficha del jugador ordenada: camiseta, nivel y techo, barras, datos en dos columnas. Al fichar hay presentación y eliges su número.
- «Titular» marcaba a uno por puesto; ahora cuenta los que de verdad juegan con tu formación.
- Barra de arriba en PC: siete tarjetas iguales pasaron a tener jerarquía. Caja y deuda grandes, lo tuyo en una sola. Cada una te lleva a su sección.
- En los temas Claro e Insano el brillo del botón pasaba por encima de la letra: «Ver en vivo» y «Dirigir» se leían grises.

**Colo-Colo (`js/data-cacique.js`):** seis cartas nuevas con hechos de 2025 y 2026 y su fuente: la deuda con el Fisco, el factoring, el nombre del estadio, los abonos, el crespón y las albas.

**Doctor:** `camisetas_club`, `dorsales`, `dorsales_reales`, `rol_titular`, `cartas_cacique`, `choque_camisetas` (1.590 cruces), `apariencia_jugadores`, `barra_jerarquia`. Doce sabotajes probados, los doce acusados.

**Estado:** `test/todo.sh` ✅ completo · doctor sano en 32 clubes · banco de 302 partidas × 3 temporadas sin fallas. Los diseños se simplifican (tramas y cuellos no están). Los uniformes de
Segunda siguen siendo el par de colores del club, salvo Santiago Morning. No probado en un teléfono real.

### 7.9161 — La plata a diez años y cambiar de club sin reiniciar el mundo

**La plata (`js/caja-anual.js`, nuevo):**
- **El error de fondo:** los montos de premios, decisiones y eventos eran fijos. A un club de 1925 con planilla de 88 M le pagaban 420 M por salir campeón y le entraban 334 M de televisión, cuando no
  había televisión. A uno de Segunda le cobraban lo mismo que a Colo-Colo. Ahora todo pasa por la escala del club y de la época (`aEscala`, `montoEra`), y no hay ingresos de TV antes de 1962.
- **La caja que sobra ya no se junta para siempre.** En enero alguien la pide:
  - En una sociedad anónima, los accionistas: repartir, dar solo lo que manda la ley, o pelear para que se quede en cantera y estadio.
  - En un club de socios, la asamblea: sede y otras ramas, cantera y estadio, o guardarla.
- El 30 % sale del art. 79 de la Ley 18.046 (https://iura.cl/18046/79), que obliga a las sociedades anónimas **abiertas**. El juego lo exige solo a Colo-Colo, la U y Católica desde 2009. No encontré una
  fuente que confirme cómo se aplica a las demás sociedades deportivas, así que ahí no se afirma.
- Con la caja llena, los sueldos suben hasta 15 % al año: el camarín también lee el diario. El sueldo del técnico tiene tope según la planilla (llegaba a 26 M por semana).
- Premio por campeonato según división y época.

| Diez temporadas | Caja máxima antes | Ahora | Planilla |
|---|---|---|---|
| Colo-Colo 1925 | 4.598 M (en 5 años) | 391 M | 102 a 168 M |
| Colo-Colo 2027 | 15.081 M | 8.862 M | unos 4.200 M |
| River 2026 | 48.405 M | 18.500 M | 3.069 a 6.243 M |
| Limache y Rengo | — | 19 a 105 M: viven justos | — |

**Los juveniles:** suben con nivel de juvenil aunque la cantera esté al máximo, y completar el plantel a fin de año ya no regala figuras.

**Cambiar de club (`js/cambio-club.js`, nuevo):** antes, aceptar otro club reiniciaba el fútbol entero. Volvían las divisiones del primer año y todos los planteles.
- Ahora el año se cierra, lo que quedaba se juega sin ti y asumes en enero, en la división y con el plantel que ese club tiene hoy.
- Llaman tres clubes a la altura de tu nombre, y son los mismos si recargas. El que te echó no llama en tres años.
- Si vuelves, está la deuda que dejaste.
- Sin club ya no aparece «Jugar»: abría el partido del club que te había echado.

**Camisetas argentinas:** 19 clubes con titular y alternativa según su artículo en es.wikipedia. Estaban mal, entre otras, el short de Barracas y las de visita de San Lorenzo, Huracán y Vélez.

**Doctor:** `economia_club`, `montos_a_escala`, `reparto_anual`, `juveniles_creibles`, `relleno_sin_espiral`, `mundo_sigue`, `sin_club_no_juega`, `ofertas_creibles`. Dieciocho sabotajes, los dieciocho acusados.
Las partidas anteriores a 7.9161 no se tocan: la caja que juntaste es tuya. La prueba de Escape en `test/escritorio.mjs` esperaba 220 ms fijos y fallaba con el equipo cargado; ahora espera a que la ventana se cierre.

**El medidor «tus partidos contra los de la IA» estaba midiendo mal:** repetía 200 veces el mismo partido. A Limache le tocaba Colo-Colo con viento y salía castigado. Ahora recorre el calendario entero con el
ánimo en neutro. En 42 clubes chilenos la diferencia media es −0,06 puntos por partido, con un desvío de 0,08. Los de Segunda quedan unas décimas abajo (−0,14): anotado, dentro de lo tolerado.

**Estado:** `test/todo.sh` ✅ completo · doctor sano en 32 clubes · 302 partidas × 3 temporadas y 80 partidas × 10 temporadas sin fallas · 12 partidas viejas cargan y siguen. Despidos en la primera temporada:
20 % (18 % antes, 448 partidas cada una: diferencia dentro del azar).

### 7.9162 — Quién bajó y por qué, la voz de cada hinchada, y un botón para cada cosa

**La U. de Conce en rojo.** Al elegir club, los equipos salen en la división donde están HOY. Los que vienen de bajar llevan una cinta roja («Peor momento actual») y al abrirlos una caja roja cuenta por qué bajaron.
Los que vienen de subir, lo mismo en verde. Se escribe en `js/temporada-2027.js ▸ [MOMENTO]` (`Club: peor|mejor | título | texto`), con cada dato enlazado en `[FUENTES]`. Están los nueve que cambiaron de división
en 2026 y Colo-Colo campeón. Los que quedaron fuera del profesionalismo tienen su propio grupo.

**La gente de cada club habla distinto en PLOP** (`js/data-gente.js`, `js/gente.js`): 48 clubes con cuentas, barrio, comida y piques propios. 396 frases y ninguna compartida entre clubes. Una frase que nombra un año no
aparece antes de ese año. Las cuentas rivales son las del rival que te toca. La prensa ya no repite el mismo titular en cada derrota.

**Un botón para cada cosa.** Se recorrieron todas las pantallas en celular y en PC contando botones:
- «Jugar» y «Avance rápido» desaparecen cuando ya estás en la previa o en el partido.
- Las decisiones viven en un solo lugar: el Correo, carpeta «Sobre la mesa». El ícono Decisiones mostraba lo mismo.
- El escudo de arriba ya no es otro «Escritorio», el tema se cambia en Ajustes y «Responder» sale una vez.
- Las ventanas que no se minimizan ya no traen ese botón (hacía lo mismo que la X), y el córner tiene una sola salida: «Que se juegue solo».
- Los accesos de Vida ya no salen dos veces en PC. El ícono «Historia» del escritorio se llama «Culebrón», porque Historia es la sección de los títulos.
- Los logros se juntan en un solo aviso y esperan a que termine el partido: en el celular tapaban «¡Cobrar!». Con una ventana abierta, los avisos salen arriba.

**Doctor:** `momento_clubes`, `gente_propia`, `botones_repetidos` (con `devBotonesRepetidos()`; `test/escritorio.sh` recorre todas las secciones y la previa). Los tres se probaron rompiendo el juego a propósito.
Dos pruebas de `test/pruebas_core.js` fallaban a veces por azar o por esperar el dato viejo: corregidas.

**Estado:** `test/todo.sh` ✅ completo · doctor sano en los 32 clubes · `correr.sh` 1187/1187.

### 7.9163 — La pelota solo se mueve si alguien la toca

El autor vio salir un penal con el jugador varios metros atrás. Tenía razón y era peor: el penal del motor se lanzaba dos veces y el primero no lo pateaba nadie. Se midió con un contador de contactos (cuántas
veces la pelota cambia de rumbo sin un pie, una mano, un palo o el pasto a su lado): **141 casos** en 10 minutos de partido. Ahora **0**.

**Balón parado de verdad** (`js/pelota-parada.js`). Penal, tiro libre, córner y lateral tienen su secuencia:
- La cámara corta como en la tele (dos bandas con los colores del club), y detrás del corte cada uno está en su lugar. Nadie aparece de la nada a la vista.
- El pateador toma carrera y la pelota sale cuando llega el pie. Hay barrera, el arquero se estira a una velocidad humana y el que rebota la empuja de verdad.
- El lateral se hace con las dos manos: la va a buscar, la lleva a la raya y la lanza. Hay uno cada 28 segundos como mínimo.
- La tanda de penales se patea de a uno en la cancha y después sube al marcador. El penal en contra lo patea el mejor pateador del rival.
- Primero se decide qué sale (`penalDecide`, `tiroLibreDecide`, `cornerDecide`, `tandaDecide`), después la cancha lo juega y al final se cuenta. El goleador que dice el relato es el que la mete.

**El juego baja 13 % menos** (1404 → 1222 KB comprimidos). El modo desarrollador salió del paquete: es `js/juego-dev.js` («el taller», `js/taller.js`) y baja solo cuando lo prendes en Ajustes, o si tienes ediciones
guardadas del Editor de contenido. Las pruebas lo cargan solas.

**Doctor:** `pelota_sola` juega 150 segundos y siete goles armados, y acusa si la pelota se mueve sola, si un jugador aparece en otro lado o si cambia la escena sin corte. Se probó rompiendo el juego de cuatro formas: las
cuatro las pilló. `gol_del_motor` se reescribió con los siete tipos de gol. `test/escritorio.sh` prueba el juego sin el taller.

**Ojo:** el conteo de contactos se midió en este computador, con el motor corriendo sin tarjeta de video. Falta que alguien lo mire en un celular de verdad.

**Estado:** `test/todo.sh` ✅ 17 de 17 · doctor sano en 30 de 32 clubes (a dos los acusó `var_y_corner` por córners largos: arreglado en 7.9164) · banco de 3 temporadas 301 de 302 (Colo-Colo 2006 junta demasiada
caja; ya pasaba antes).

### 7.9164 — Desde el palco: el partido se juega solo y tú manejas el club

Pedido del autor: un modo para elegir y otro donde el juego simula, con paneles y botones rápidos. En la previa quedan dos botones: **🎯 Dirigir** (como siempre) y **🏟️ Desde el palco**.

**Desde el palco** (`js/palco.js`, `js/palco-vista.js`, textos en `js/data-palco.js`):
- El partido corre solo a 1x, 2x o 4x. Tu ayudante hace los cambios y no te toca el plan guardado. En cualquier momento puedes **bajar a la banca** y desde ahí diriges tú.
- Cuatro mesas. **Chat:** fijar, borrar o banear, modo lento o solo socios, y un filtro con los reportados. **Estadio:** cajas de los kioscos, precio del completo, qué se ve en la pantalla y la canción del club.
  **Seguridad:** cuántos guardias y el informe del árbitro. **Caja:** la cuenta del día, línea por línea.
- 32 casos con reloj (un niño perdido, un lienzo contra ti, una casa de apuestas que paga por un mensaje fijado). Si no contestas, se resuelven solos y no siempre bien. Hay máximo dos a la vez.
- Banear a un hincha que reclama con razón se nota: sube la censura y la gente lo cobra al final.
- Se cobra una sola vez, al terminar, y se mide contra la taquilla de ese partido. Mirar sin tocar nada deja cerca de 2 %; atender todo, entre 3 y 11 %. Un informe malo del árbitro trae multa y, si es grave, la
  galería cerrada el partido siguiente.
- Antes de 2008 no hay chat: es la radio, con llamados de auditores. En el modo Dirigir de 1991 también salían `@usuarios` y «tendencia»: ahora hablan la radio y la galería.

**Botones que no respondían** (salieron al probarlo con el dedo):
- Con un gol a medio mostrar, tocar 2x, Plan o Pausa no mostraba nada hasta que terminaba la jugada. Los controles ahora se ponen al día al tiro (`controlesPartido`).
- Un gol repintaba la pantalla justo entre apoyar y soltar el dedo, y el toque se perdía. Con el dedo abajo la pantalla espera (`dedoAbajo`).
- Si saltabas al resultado con una jugada pendiente, esa jugada repintaba después y **borraba el resumen final**. Arreglado con `cvSoltar`.
- Al terminar se van los controles que ya no sirven (Pausa, 2x, Cambio).

**Los córners duraban demasiado:** mediana de 18 segundos y hasta 45. Ahora cerca de 10, y si la pelota se va o cambia de dueño, se acabó.

**Doctor:** `palco` revisa los textos, que cada caso tenga consecuencias, que no se cobre dos veces y que la plata no se dispare. `var_y_corner` acusa los córners largos. **Prueba nueva:** `test/palco.sh`, el modo
usado con el mouse y con el dedo; va dentro de `test/todo.sh`.

**Estado:** `test/todo.sh` ✅ 18 de 18 · doctor sano en los 32 clubes · banco de 3 temporadas 301 de 302 (la misma de antes: Colo-Colo 2006 junta demasiada caja).

### 7.9165 — El pulso, la galería y el año en plata

Pedido del autor: ver la conversación «como si fuera un análisis de propaganda», poder filtrarla, que los mensajes sirvan para algo, y ordenar las finanzas.

**El pulso** (pestaña de PLOP que reemplaza a Tendencias · `js/pulso.js`, `js/pulso-vista.js`, textos en `js/data-pulso.js`):
- De qué se habla esta semana, en porcentaje, con el ánimo y cuánto cambió. Sale de la partida: el puesto, la deuda, el precio de las entradas, a quién vendiste. Cada tema se abre, muestra quién lo dijo y te lleva a donde se arregla.
- Quién habla: hinchada, prensa, rivales y cuentas raras. Se toca cualquiera y el muro queda filtrado. También se filtra por ánimo y por tema.
- **Olas:** un tema que explota. Algunas son gente enojada de verdad y otras las paga alguien (siempre por cargo, nunca un nombre). Hay cuatro señales para distinguirlas y una puede engañar. Fuente de las señales:
  DFRLab, «Twelve Ways to Spot a Bot». Puedes dar la cara, acusar, averiguar o dejarla pasar. Tratar de máquina a un socio de 31 años se paga.
- **La mano que mueve:** también puedes comprar cuentas tú. En Chile no es delito (CIPER, 24 sep 2026). Si se filtra la factura, duele igual.
- El muro: la misma frase con otro rival o marcador ya no se repite (salía cinco veces), una sola fila de botones por mensaje (se cortaban), 12 mensajes y «Ver más». En el celular pasó de 6.700 px de alto a unos 3.200.

**Lo que pide la galería** (`js/galeria.js`): el chat de «Dirigir» repetía el mismo mensaje hasta tres veces y no servía para decidir. Ahora pide cosas que salen de la cancha: que salga el fundido, el que tiene amarilla, que ataquen,
que cierren, que entre un cabro. Cada pedido dice qué porcentaje lo pide y se marca en el botón que ya existe. Hacerle caso levanta al estadio. A veces se equivoca. El chat entero sigue en «Ver todo».

**El año en plata** (`js/libro-caja.js`): cada peso que entra o sale queda anotado con su motivo, por año, y siempre cuadra con la caja. Gracias al libro salieron dos cosas:
- La deuda se pagaba entera en 16 semanas con una cuota que **no se mostraba en ninguna parte**: en Colo-Colo 2026 se lleva $188 M por semana, más que los sueldos. Ahora se ve, y el plazo lo eliges tú (16, 32 o 48 semanas).
- El «resultado de la semana» no contaba ni las entradas ni la cuota. Ahora calza con lo que pasa (la UC: dice −56, pasan −65; la U 2006: 16 contra 14).
- Colo-Colo 2006 junta plata porque vende a sus cracks. Eso está bien: la prueba ahora mira la caja sin contar las ventas.

**La página que saltaba:** en Modo liviano, cada botón que repintaba la pantalla la corría hasta 1.436 px (Institución) o 928 (Mercado). Los paneles nuevos nacían «midiendo» 320 px. Ahora cada uno recuerda su alto (`altosPoner` en `js/ui.js`). Sin costo de tiempo.

**Doctor:** `pulso`, `galeria`, `libro_caja`, `ritmo_caja` y `repintar_no_salta`, probados al revés. **Prueba nueva:** `test/pulso.sh` (PC, celular y tema negro, con contraste medido); va en `test/todo.sh`.

**Estado:** va junto con la 7.9166.

### 7.9166 — Cada uno escribe como escribe

Pedido del autor: «escritura tipo fotolog 2008, 2014 y actual», con su diccionario (hrmno, calado, meo corte, dale tu caca, ponte vio…), sin poner mayúsculas siempre y sin cambiar todo por q o k.

- **Cada cuenta tiene su mano** (`js/chilensis.js`): una escribe con mayúscula y punto, otra sin tildes, otra abrevia, y hasta 2011 aparece el fotolog. La misma cuenta escribe siempre igual. Se aplica al mostrar: el texto guardado no cambia.
  La prensa, los clubes y tú escriben normal. Las cuentas pagadas van tal cual, porque escribir calcado es la pista.
- **Frases con el diccionario del autor** (`js/data-chilensis.js`): 48 de muestra, en el muro y en el chat del partido, según la época y cómo te está yendo. Las que llevan garabato salen solo si elegiste Chilensis en Ajustes, y nunca junto al nombre de un jugador.
- **Listo para Sonnet:** `PROMPT_SONNET_TEXTOS.md ▸ BLOQUE 6` trae el diccionario, las tres épocas, la dosis y los límites. `node scripts/chilensis.js` dice cuánto falta (hoy el modo Chilensis tiene 45 de 272 textos escritos)
  y `--faltan 60` los imprime listos para pegar. `test/correr.sh` revisa los errores.
- **PLOP en el celular:** el texto usaba 191 de los 390 px por tanto marco dentro de marco. Ahora usa 290 y la página es 400 px más corta.
- Una partida guardada con el libro de caja dañado ya no bota Finanzas (lo encontró `test/rotas.sh`, que ahora también revisa Redes).

**Doctor:** `chilensis` (estilos, garabatos, fichas, épocas), probado al revés.

**Estado:** `test/todo.sh` 17 de 19 a la primera; los dos rojos eran del muro con una lista dañada (arreglado en `js/motor.js`) y de la prueba del penal, que contaba un gol normal si la máquina iba lenta (arreglada). Repetidos: verdes, tres veces cada uno.

### 7.9167 — Los jugadores se visten, y el partido deja de pegarse

Pedido del autor: «quiero unos modelos que se vean realistas como los juegos de PS2, o tipo Mundial 2014, que vaya bien en cualquier aplicación», y saber si sirve mandar un video suyo para los movimientos.

- **El sastre** (`js/ropa3d.js`): antes el uniforme estaba pintado sobre un cuerpo de superhéroe (pecho de 40 cm, cintura de 27). Ahora la camiseta, las mangas y el short son piezas propias, abiertas abajo, que cuelgan del pecho, se arrugan con relieve y flamean al correr.
  El corte cambia con la época: short corto en los 80 y 90, bolsudo en los 2000, entallado hoy. El arquero va de manga larga. Sirve para el modelo realista, el maniquí y sus mallas livianas.
  El cuerpo que queda tapado se saca, así que un jugador vestido pesa menos que antes: 17.483 → 16.129 triángulos. Coser cuesta entre 30 y 130 ms, una vez por partido, y no agrega archivos.
- **Botines** con suela, cordones y franja: negros en los 90, blancos y rojos en los 2000, de colores hoy. Cada jugador usa siempre los suyos. **Cejas** más finas, un escudo con forma de escudo, número en el short y el **pasto** con hojas de cerca.
- **Laterales infinitos (error real):** el que saca está parado afuera, la pelota partía al otro lado de la raya y al instante era lateral para el rival. Medido en 400 tramos de dos minutos: 96 pasaban más de 15 segundos sin un pase (el peor, 82). Ahora son 5. Venía de la 7.9163.
- **De un video a un gesto** (`scripts/video_a_movimiento.py`, `js/data-movimientos.js`): mira un video y deja solo los ángulos de las articulaciones. El video no entra al juego ni al repositorio.
  Se probó filmando al jugador del juego, cuyos ángulos se saben: desde la diagonal, por el lado de la pierna que patea, el envión sale con 2 grados de diferencia. Los brazos detrás de la cabeza no los capta.
- **El juego en un .zip** (`node scripts/paquete.js`): 257 archivos, 15 MB. Se juega con doble clic y sin internet, o se sube a itch.io. `test/paquete.sh` lo descomprime y lo juega de las dos formas.

**Doctor:** `ropa_jugadores`, `movimientos` y `partido_pegado`, probados al revés. Herramientas: `devRopa()`, `devPartidoPegado()`.

**Estado:** `test/todo.sh` verde (19 de 19) sobre una copia con este parche; `test/paquete.sh` se sumó después y pasa. `test/doctor_todos.sh` se corrió con la 7.9166: 30 de 32 sanos. Limache no alcanzó a responder (la máquina estaba ocupada) y pasó sola con este parche; Calera acusaba pocos pases, que eran los laterales infinitos.

### 7.9168 — Una cara para cada uno

- **22 personas y no 22 gemelos** (`js/cara3d.js`): el modelo realista trae una sola cabeza. Ahora se mueven mandíbula, mentón, nariz, pómulos, cejas y largo de la cara dentro de la tarjeta de video: cero triángulos, archivos o memoria extra.
  La cara sale del nombre, así que tu jugador se ve igual todos los partidos, y es inventada: no imita a la persona real.
- **Pelo de época:** la chocopanda en los 80 y 90 (casi la mitad del plantel), algo en los 2000, rara hoy. También rulos.
- Las pieles claras ya no quedan color papel con el sol, los ojos claros dejaron de ser fosforescentes y nadie tiene las cejas más claras que la piel.
- **Pasto más barato:** las hojas ya no se calculan por píxel, salen de una baldosa de 256 px. El cuadro de tele cuesta lo mismo que antes de la ropa (160 contra 167 ms dibujando por procesador) con 17 % menos de triángulos.
- **El banco dejó de dar rojos por mala suerte:** una corrida salió con 26 % de despidos (tope 25 %). Con la misma semilla, las 302 partidas salieron idénticas a las de la 7.9166: era azar. El promedio de 11 rondas es 22,4 %.
  El tope sigue igual; si se pasa, `test/banco.sh` juega otra ronda y juzga las dos juntas. `SEMILLA=a` fija el azar para comparar versiones.
- **La página ya no te quita el scroll:** si bajabas justo después de tocar algo, el repintado te devolvía arriba (hasta 570 px). Con un compu lento pasaba más, porque el ajuste corre en el cuadro siguiente. Ahora, si te moviste tú, manda tu mano.

**Doctor:** `caras` y `scroll_de_la_mano`, probados al revés.

**Estado:** `test/todo.sh` verde (20 de 20) sobre el código que se subió. En el camino salieron tres rojos: despidos del banco (azar, demostrado con semilla), el scroll que se devolvía (error real, arreglado) y un chequeo nuevo que esperaba para siempre (arreglado). Sin probar en un celular ni en una tarjeta de video de verdad.
