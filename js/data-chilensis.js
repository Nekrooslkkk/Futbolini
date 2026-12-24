"use strict";
/* ============================================================
   FUTBOLINI · js/data-chilensis.js (7.9166) — FRASES CON EL DICCIONARIO DEL AUTOR
   Solo texto: acá se agregan más. El diccionario y las reglas están en PROMPT_SONNET_TEXTOS.md ▸ BLOQUE 6. Revisar: node scripts/chilensis.js

   c  cuándo sale: gana · pierde · empata · semana · semana+ (vienen bien) · semana- (vienen mal) (el muro de PLOP) · cancha · cancha+ · cancha- (el chat del partido: siempre, ganando, perdiendo)
   e  época en que se escribe así: "flog" (2008-2011) · "2014" (2012-2018) · "hoy" (2019 en adelante). Se pueden juntar: "2014 hoy". Sin e = siempre
   f  true = lleva garabato fuerte. Solo sale si quien juega eligió el idioma Chilensis en Ajustes
   t  la frase. Fichas: {CLUB} {RIVAL} {MARC} {GOL} {POS} {J} (uno de los tuyos). Si falta el dato, no sale.
   NUNCA un garabato junto a {J}, {GOL} o un nombre: son personas reales. Contra ti, que eres un personaje, se puede: «presi» sirve para cualquiera.
   ============================================================ */
const CHILENSIS_FRASES=[
 /* ---------- gana ---------- */
 {c:"gana",t:"meo corte el segundo tiempo. así sí po"},
 {c:"gana",e:"2014 hoy",t:"yiaaaaa loco qué manera de jugar"},
 {c:"gana",t:"hrmno vi el gol de {GOL} como catorce veces y sigo sin creerlo"},
 {c:"gana",t:"{GOL} es calado. lo dije en el verano y me trataron de loco"},
 {c:"gana",e:"flog 2014",t:"wena cabros!! {MARC} y a la casa"},
 {c:"gana",e:"flog",t:"ganamoos!! firmen todos que hoy firmo de vuelta. f/f"},
 {c:"gana",e:"flog",t:"{MARC}. dejo foto con la camiseta, no me retoquen"},
 {c:"gana",t:"compa hoy no me hablen de la pega. {MARC}"},
 {c:"gana",e:"hoy",t:"dale tu caca {CLUB} que este año se puede"},
 {c:"gana",f:true,t:"GANAMOS LA CTM. {MARC}. mañana no voy a trabajar kl"},
 {c:"gana",f:true,t:"qué partidazo más ql wn. {MARC} y toi sin voz"},
 /* ---------- pierde ---------- */
 {c:"pierde",t:"oe pónganse vio, que el lunes hay que ir a la pega igual"},
 {c:"pierde",t:"toi chato. todos los domingos la misma película"},
 {c:"pierde",t:"{MARC} y más encima se me cortó la luz. día redondo"},
 {c:"pierde",e:"flog",t:"perdimos. no kiero ir al colegio mañana, van a estar todos los de {RIVAL}"},
 {c:"pierde",e:"flog",t:"sin palabras. posteen algo bonito porfa"},
 {c:"pierde",e:"2014 hoy",t:"el grupo de la familia en silencio desde el {MARC}. ni un sticker"},
 {c:"pierde",t:"hrmno yo sé que hay cosas más importantes. ahora no me acuerdo de ninguna"},
 {c:"pierde",f:true,t:"{MARC}. qué wea más triste kl"},
 {c:"pierde",f:true,t:"me gasté la entrada, la micro y el completo pa ver esta wea wn"},
 /* ---------- empata ---------- */
 {c:"empata",t:"{MARC}. un punto es un punto hrmno, eso me dijo mi mamá y ella no ve fútbol"},
 {c:"empata",t:"empate fome. ni pa enojarse da"},
 {c:"empata",e:"flog 2014",t:"{MARC}. plop"},
 {c:"empata",t:"ni pa sufrir bien sirven wn. {MARC}"},
 /* ---------- semana: el muro, entre partido y partido ---------- */
 {c:"semana+",t:"wena presi, la firme es que no le tenía fe"},
 {c:"semana",t:"oe presi ponte vio con las entradas, somos cuatro en la casa"},
 {c:"semana",t:"si es calado dale tu caca y fíchenlo al tiro. después lloramos"},
 {c:"semana+",t:"vamos {POS}° hrmno. {POS}°. lo escribo de nuevo pa creerlo"},
 {c:"semana",e:"flog",t:"ke pasa cabros, kién va a la cancha el domingo? pasen x mi flog"},
 {c:"semana",e:"2014",t:"compa se armó piño pa ir contra {RIVAL}. rt y te guardo puesto"},
 {c:"semana",e:"hoy",t:"qué pasa hrmno, alguien vende dos entradas pa {RIVAL}? sin estafas porfa, ya caí una vez"},
 {c:"semana",t:"mi compa dice que {J} es calado y mi compa nunca le ha achuntado a nada. toi preocupado"},
 {c:"semana-",f:true,t:"presi kl te pasaste por el pico lo que dijo el que ve las cuentas. después no llore"},
 {c:"semana-",f:true,t:"oe presi, menos fotos y más pega. toi hablando en serio kl"},
 {c:"semana-",t:"hrmno llevamos puro sufrir. {POS}°. dale tu caca igual cabros"},
 {c:"semana-",t:"oe presi, qué pasa? pregunto en buena"},
 /* ---------- cancha: el chat del partido ---------- */
 {c:"cancha",e:"2014 hoy",t:"oe se me pegó la transmisión, en qué minuto van?"},
 {c:"cancha",t:"compa guárdame un completo que voy llegando"},
 {c:"cancha",t:"lo toi viendo por la radio. sí, viendo"},
 {c:"cancha",t:"wn llegué recién, qué me perdí"},
 {c:"cancha",t:"anda vio {J} hoy ah"},
 {c:"cancha+",t:"meo corte ese pase de {J}"},
 {c:"cancha+",e:"2014 hoy",t:"yiaaaaaa"},
 {c:"cancha+",t:"{J} es calado y el que diga otra cosa no ve fútbol"},
 {c:"cancha-",t:"pónganse vio poooo, que esto no es entrenamiento"},
 {c:"cancha-",t:"toi viendo el partido con la mano en la cara"},
 {c:"cancha-",t:"dale tu caca cabros, falta caleta todavía"},
 {c:"cancha-",f:true,t:"qué hago yo un domingo viendo esta wea kl"}
];
