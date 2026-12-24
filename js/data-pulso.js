"use strict";
/* ============================================================
   FUTBOLINI · js/data-pulso.js (7.9165) — DE QUÉ HABLA LA GENTE
   Los temas, las frases y las olas de «El pulso» (js/pulso.js). Este archivo es solo texto: acá se agregan más.

   TEMA   id · n (nombre) · ic · ir (sección donde se arregla) y b (el botón) · bien / mal (lo que escribe un hincha) · prensa (lo que escribe un medio)
          Fichas: {CLUB} {RIVAL} {POS} {JUG} {VENDIDO} {FICHADO} {JOVEN} {DT} {DEUDA}. Si falta el dato, esa frase no sale.
          Quien juega puede ser hombre, mujer u otra cosa: nada de «él», «presidente» o «trabajador» para hablar de ti.
   OLA    id · tema · t (título) · d (qué se dice) · mala:true si es en contra · si (cuándo puede pasar, ver PULSO_SI en js/pulso.js)
          gente: lo que escribe gente de verdad, cada uno a su manera (4 o más)
          pagada: la misma idea casi calcada (3 o más, muy parecidas) · quien: quién la paga, SIEMPRE por cargo, nunca un nombre
   ============================================================ */
const PULSO_TEMAS=[
 {id:"equipo",n:"Cómo juega el equipo",ic:"⚽",ir:"plantel",b:"Ver el once",
  bien:["por fin se entiende a qué jugamos","hace años que no veía a la defensa saliendo tranquila","no sé si salimos campeones pero me dieron ganas de volver a la cancha"],
  mal:["¿alguien me explica a qué jugamos? pregunta seria","tres pases seguidos. eso pido. tres","corremos mucho pa llegar tarde a todas"],
  prensa:["{CLUB} marcha {POS}° y el debate es el mismo: ¿alcanza con lo que muestra?"]},
 {id:"tecnico",n:"El técnico",ic:"🧠",ir:"institucion",b:"Ver el cuerpo técnico",
  bien:["a {DT} hay que darle tiempo. y pan con palta","a {DT} le decían de todo en la fecha 1. acá estamos, calladitos"],
  mal:["{DT} hace los cambios cuando ya estamos en el estacionamiento","con todo respeto, {DT}: ¿qué ve usted que no vemos nosotros?","los que pedían a {DT} que levanten la mano. nadie. ya"],
  prensa:["El puesto de {DT} se conversa en voz baja. Todavía en voz baja."]},
 {id:"jugador",n:"El nombre de la semana",ic:"⭐",ir:"plantel",b:"Ver el plantel",
  bien:["{JUG} se paga la entrada solo","mi hijo pidió la camiseta de {JUG}. le dije que mejor un ahorro. mentira, ya la compré","{JUG} calladito, haciendo la pega. así me gusta"],
  mal:["{JUG} necesita un descanso. y nosotros también","¿{JUG} está jugando o está de visita?"],
  prensa:["{JUG} concentra las miradas esta semana. Los números lo respaldan."]},
 {id:"fichajes",n:"Los fichajes",ic:"💼",ir:"mercado",b:"Ir al mercado",
  bien:["{FICHADO} llegó sin hacer ruido y ya juega como si viviera acá","me gusta {FICHADO}. no me pregunten por qué, me gusta"],
  mal:["vendieron a {VENDIDO} y me dicen que hay que confiar","{VENDIDO} afuera. avísenme cuándo llega el que lo reemplaza, me siento a esperar","fichar no es juntar videos de yutub"],
  prensa:["La salida de {VENDIDO} todavía pesa. En {CLUB} dicen que el plantel está cerrado."]},
 {id:"entradas",n:"El precio de las entradas",ic:"🎟️",ir:"estadio",b:"Ver los precios",
  bien:["fuimos cuatro y alcanzó pa los completos. gracias, lo digo en serio","con estos precios llevé a mi papá después de seis años"],
  mal:["cuatro entradas y una bencina. saquen la cuenta ustedes","amo a {CLUB} pero mi billetera es de otro equipo","la galería al precio de la tribuna y la tribuna al precio de un viaje"],
  prensa:["El valor de la entrada divide a los hinchas de {CLUB}."]},
 {id:"plata",n:"La plata del club",ic:"💰",ir:"finanzas",b:"Ver las finanzas",
  bien:["al menos ahora alguien está pagando la deuda. aburrido pero necesario","un club con las cuentas al día. qué cosa más rara, sigamos"],
  mal:["debemos {DEUDA} y nadie sabe explicar en qué","¿dónde está la plata? pregunto por un amigo que es socio","cada vez que dicen 'orden financiero' venden a uno"],
  prensa:["{CLUB} arrastra una deuda de {DEUDA}. La próxima asamblea no será corta."]},
 {id:"arbitro",n:"Los árbitros",ic:"🟨",ir:"calendario",b:"Ver el calendario",
  bien:["esta vez cobró bien. anótenlo, no pasa seguido"],
  mal:["el árbitro tenía la tarjeta más caliente que el choripán","no digo que nos robaron. digo que llegamos con once y nos fuimos con diez"],
  prensa:["El arbitraje vuelve al centro de la discusión en {CLUB}."]},
 {id:"cantera",n:"Los cabros de la casa",ic:"🌱",ir:"plantel",b:"Ver la cantera",
  bien:["{JOVEN} tiene cara de que hace las tareas y juega como si no","a {JOVEN} no lo vendan. por favor. una vez en la vida","ver a {JOVEN} me devolvió dos años"],
  mal:["tenemos cabros buenos mirando desde la banca a uno de 34","¿para qué hay divisiones inferiores si nadie sube?"],
  prensa:["{JOVEN} asoma en {CLUB}. En el club piden calma y no la van a tener."]},
 {id:"estadio",n:"El estadio y la seguridad",ic:"🏟️",ir:"estadio",b:"Ver el estadio",
  bien:["entramos en diez minutos. pensé que me había equivocado de estadio"],
  mal:["volví a la casa con el niño asustado. eso no se arregla ganando","el baño de galería es un deporte extremo"],
  prensa:["La seguridad en el estadio de {CLUB} vuelve a estar en discusión."]},
 {id:"clasico",n:"El clásico",ic:"🔥",ir:"calendario",b:"Ver el calendario",
  bien:["esta semana no trabajo, hago como que trabajo","el clásico se gana. después vemos lo demás"],
  mal:["perder el clásico y tener que ir a la oficina el lunes. qué deporte más cruel"],
  prensa:["Semana de clásico: {CLUB} y {RIVAL} ya juegan en las veredas."]},
 {id:"dirigencia",n:"La dirigencia",ic:"🎩",ir:"institucion",b:"Ver la institución",
  bien:["hay que decirlo: esta dirigencia al menos contesta"],
  mal:["los dirigentes pasan, el lienzo queda","salen en la foto cuando ganamos. cuando perdemos hay 'reunión'"],
  prensa:["Crece el ruido en torno a la directiva de {CLUB}."]},
 {id:"tuvida",n:"Tu vida",ic:"🕶️",ir:"vida",b:"Ver tu vida",
  bien:["nos topamos comprando pan. saludó. eso"],
  mal:["maneja el club igual que su vida. y así estamos","con lo que se dice por ahí yo no saldría a comprar el pan"],
  prensa:["La vida fuera de la oficina también pesa en {CLUB}."]}
];
const PULSO_OLAS=[
 {id:"renuncia",tema:"tecnico",mala:true,si:"mal",t:"Piden que se vaya el técnico",d:"El nombre de {DT} aparece en todos lados, y no para bien.",
  gente:["estuve toda la vida defendiendo procesos. este ya no lo puedo defender","no quiero que echen a nadie, tengo familia también. pero {DT} no da para más","mi abuelo decía que al técnico se le cree hasta que deja de mirar la cancha. {DT} ya no la mira","tres fechas callado. hoy no: que {DT} dé un paso al costado"],
  pagada:["{DT} debe irse YA. {CLUB} merece un técnico de verdad","{CLUB} merece un técnico de verdad. {DT} debe irse YA","{DT} debe irse YA!! {CLUB} merece un tecnico de verdad"],quien:"el representante de un técnico que está sin club"},
 {id:"inflado",tema:"jugador",mala:false,si:"siempre",t:"Todos piden que juegue el mismo",d:"De un día para otro, {JUG} es la solución a todo.",
  gente:["no sé de tácticas pero {JUG} es el único que me hace pararme del asiento","{JUG} titular. no lo digo yo, lo dice mi señora, que sabe más","pongan a {JUG} y dejen de inventar","lo vi en el entrenamiento a {JUG}. está volando, en serio"],
  pagada:["{JUG} es el mejor del campeonato y nadie habla de esto","nadie habla de esto pero {JUG} es el mejor del campeonato","{JUG} es el mejor del campeonato. nadie habla de esto 👀"],quien:"un representante que quiere subirle el precio"},
 {id:"plata",tema:"plata",mala:true,si:"deuda",t:"¿Dónde está la plata?",d:"Circula una planilla que nadie sabe de dónde salió.",
  gente:["soy contador y socio. con lo que publica el club no puedo cuadrar nada","no digo que robaron. digo que quiero ver las boletas, como en mi condominio","llevo 22 años pagando la cuota. creo que me deben una explicación","la planilla puede ser falsa, pero nadie la ha desmentido y eso me asusta más"],
  pagada:["exigimos auditoría externa en {CLUB} YA. los socios despertaron","los socios despertaron. auditoría externa en {CLUB} YA","auditoría externa YA en {CLUB}, los socios despertaron ✊"],quien:"la lista que quiere quedarse con el directorio"},
 {id:"entradas",tema:"entradas",mala:true,si:"caro",t:"No vamos más al estadio",d:"Se juntan firmas para dejar la galería vacía.",
  gente:["no es que no quiera ir. es que con cuatro entradas pago la luz","mi hijo me preguntó cuándo vamos. le dije que el próximo mes. van tres meses","yo no firmo nada, simplemente no puedo pagarlo","la galería era de los que no tenían plata. ¿ahora de quién es?"],
  pagada:["galería vacía el domingo. pásalo","el domingo galería vacía. pásalo","galería vacía este domingo!! pásalo"],quien:"un reventa que perdió su cupo de entradas"},
 {id:"venta",tema:"fichajes",mala:true,si:"venta",t:"Vendieron barato a {VENDIDO}",d:"Dicen que hubo una oferta mejor y que alguien la escondió.",
  gente:["no me duele que se vaya {VENDIDO}. me duele enterarme por la radio","si vendieron a {VENDIDO} por eso, yo vendo mi auto con ellos","le puse {VENDIDO} a mi perro. imagínense la semana que llevamos","que muestren el papel de la venta de {VENDIDO}. uno, el que quieran"],
  pagada:["por {VENDIDO} había una oferta del DOBLE y la escondieron","la escondieron: había una oferta del DOBLE por {VENDIDO}","había una oferta del DOBLE por {VENDIDO} y la escondieron 🤐"],quien:"un intermediario que se quedó sin comisión"},
 {id:"arbitro",tema:"arbitro",mala:false,si:"siempre",t:"Nos quieren perjudicar",d:"Un video de veinte segundos con todos los cobros en contra.",
  gente:["vi el video dos veces. en la mitad de las jugadas ni siquiera somos nosotros","yo creo que somos malos y además nos cobran mal, las dos cosas","no me gusta llorar por el árbitro. pero esa roja, hermano","mi tío fue árbitro en la rural. dice que también se equivocaba, pero para los dos lados"],
  pagada:["CAMPEONATO ARREGLADO. miren el video antes de que lo borren","miren el video antes de que lo borren. CAMPEONATO ARREGLADO","antes de que lo borren miren el video: CAMPEONATO ARREGLADO"],quien:"una casa de apuestas sin permiso que quiere tráfico"},
 {id:"cambio",tema:"dirigencia",mala:true,si:"mal",t:"Que se vayan todos",d:"El mismo lienzo aparece en tres comunas la misma noche.",
  gente:["no quiero que se vayan todos. quiero que uno solo conteste el correo","mi papá fue dirigente del club cuando se hacía gratis. hoy no pasa por la calle del estadio","pueden perder, no pueden esconderse","voté por esta dirigencia. tengo derecho a estar enojado conmigo también"],
  pagada:["{CLUB} no se vende. fuera los ladrones","fuera los ladrones. {CLUB} no se vende","{CLUB} no se vende!! fuera los ladrones"],quien:"un grupo inversor que quiere comprar barato"},
 {id:"seguridad",tema:"estadio",mala:true,si:"local",t:"Al estadio ya no se puede ir",d:"Se comparte el audio de alguien que dice haber estado ahí.",
  gente:["fui con mi hija y salimos al minuto 60. nadie nos hizo nada, pero no se podía respirar","los guardias miraban para otro lado. los entiendo, ganan el mínimo","llevo treinta años en galería y siempre hubo problemas. ahora hay celulares","el audio puede ser de cualquiera. lo que yo vi, lo vi yo"],
  pagada:["en {CLUB} manda la barra y la dirigencia lo sabe","la dirigencia lo sabe: en {CLUB} manda la barra","en {CLUB} manda la barra y la dirigencia lo SABE"],quien:"una empresa de seguridad que perdió el contrato"},
 {id:"cantera",tema:"cantera",mala:false,si:"joven",t:"Un cabro que nadie vende",d:"{JOVEN} en todos los celulares. Hay un compilado con música triste.",
  gente:["{JOVEN} iba al mismo liceo que mi sobrino. dice que no soltaba la pelota ni en matemáticas","si venden a {JOVEN} yo entrego la camiseta. ya tengo la caja","déjenlo tranquilo a {JOVEN}, tiene la edad de mi hijo","vi a {JOVEN} en cadetes con lluvia y seis personas. tres eran su familia"],
  pagada:["{JOVEN} a Europa. {CLUB} le queda chico","{CLUB} le queda chico. {JOVEN} a Europa","{JOVEN} a Europa ✈️ {CLUB} le queda chico"],quien:"un representante que todavía no tiene la firma del cabro"},
 {id:"vida",tema:"tuvida",mala:true,si:"imagen",t:"Una foto tuya de anoche",d:"Está cortada justo donde importa.",
  gente:["que haga lo que quiera con su vida, pero que no llegue tarde a la reunión","yo también salí anoche. la diferencia es que a mí no me paga el club","la foto no dice nada. el silencio dice más","me da lo mismo la foto. me importa la tabla"],
  pagada:["mientras {CLUB} se hunde, la presidencia de fiesta","la presidencia de fiesta mientras {CLUB} se hunde","mientras {CLUB} se hunde la presidencia de FIESTA 🍾"],quien:"alguien de adentro que quiere tu puesto"}
];
/* cuando acusas de pagada a gente que era de verdad */
const PULSO_BOT_TU_ABUELA=["bot tu abuela. soy socio hace 31 años y me llamo Hernán","me dijeron bot. estoy en la cocina, con delantal, haciendo porotos","si soy un robot, que alguien me avise pa dejar de pagar la cuota","le mostré a mi mamá que soy una cuenta falsa. me pidió que igual lave la loza"];
/* las señales. Ninguna sirve sola (DFRLab, «Twelve Ways to Spot a Bot»: anonimato, actividad y amplificación) */
const PULSO_SENALES=[
 {id:"nuevas",n:"Cuentas creadas este mes",u:"%",real:[2,14],pag:[38,76],duda:[18,30]},
 {id:"anon",n:"Sin foto ni nombre",u:"%",real:[12,30],pag:[58,92],duda:[36,50]},
 {id:"igual",n:"Dicen lo mismo, casi calcado",u:"%",real:[3,16],pag:[44,82],duda:[22,36]},
 {id:"ritmo",n:"Mensajes al día por cuenta",u:"",real:[2,9],pag:[72,160],duda:[18,40]}
];
/* lo que puedes encargar tú (js/pulso.js pulsoEncargar) */
const PULSO_ENCARGOS=[
 {id:"imagen",n:"Que hablen bien de ti",d:"Cuentas con foto de familia diciendo que trabajas harto.",tema:"dirigencia",post:"no nos conocemos pero se nota que es una persona trabajadora",ef:{},rep:{publica:4}},
 {id:"tapar",n:"Tapar lo de la plata",d:"Mucho gol del recuerdo el día que se habla de la deuda.",tema:"plata",post:"menos planillas y más fútbol. eso quiere la gente",ef:{hinchada:1},rep:{credibilidad:1}},
 {id:"arbitro",n:"Echarle la culpa al árbitro",d:"El lunes nadie va a hablar de cómo jugaron.",tema:"arbitro",post:"jugamos bien. contra catorce no se puede",ef:{hinchada:2,moral:1},rep:{}}
];
