"use strict";
/* ============================================================
   FUTBOLINI · data-historia-clubes.js — 7.9133 · LA HISTORIA REAL DE LOS CLUBES (para aprender jugando)
   Pedido del autor (13 oct 2026): "armar la historia de los clubes, porque de Deportes Rengo ni idea, y la idea es al
   menos aprender; que sus capítulos no sean siempre los mismos. El de Colo-Colo tiene épica porque te dice cosas del club;
   el de Rengo es 'subir precio' y pura obviedad".
   Cómo se hace (scripts/historia_clubes.py, ver PATCHES 7.9133):
     1. HECHOS con fuente (scripts/historia/<ID>.json): solo lo que está escrito en la fuente, con la fecha de consulta.
     2. DeepSeek redacta hitos y arcos usando SOLO esos hechos; Claude lo revisa a mano (lo inventado se borra).
     3. Acá queda lo revisado: la LÍNEA (hechos públicos, en 3.ª persona) y los ARCOS (dilemas de HOY, ficción del juego,
        anclados en un hecho real que el jugador aprende al leer el contexto).
   Integridad: las personas reales solo aparecen como hechos, nunca hablan ni opinan. El doctor `historia_clubes` lo vigila.
   ============================================================ */
const HISTORIA_CLUBES={
  /* ---------- DEPORTES RENGO · "Oro y Cielo", "El Bravo entre los Bravos" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Rengo (consultado 2026-10-13); 2024: https://en.wikipedia.org/wiki/Deportes_Rengo */
  REN:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Rengo", consultado:"2026-10-13",
    apodos:["Oro y Cielo","El Bravo entre los Bravos"],
    hitos:[
      {anio:1984,hito:"Fundación",txt:"18 de marzo. Nace bajo la Asociación de Fútbol de Rengo para juntar a los clubes de la comuna en un solo equipo en la Tercera de ANFA, con los colores de la selección comunal."},
      {anio:1986,hito:"Apertura de Tercera",txt:"Campeón del Apertura de Tercera División: final con Comercio de Llay-Llay (1-1 en casa, 2-0 de visita). Lo sostienen las fábricas de la comuna: Viamaxi, Temsa y Bticino."},
      {anio:1996,hito:"Semillero tricampeón",txt:"El club es la base de las selecciones de Rengo campeonas nacionales amateur en 1986 (Valdivia), 1989 (Curicó) y 1996, en casa."},
      {anio:1997,hito:"Se van las fábricas",txt:"Cierran de a poco las fábricas que lo bancaban. Termina último de su grupo y baja a su asociación de origen: años de torneos locales."},
      {anio:2010,hito:"El regreso",txt:"Con apoyo municipal y jugadores que le facilita O'Higgins vuelve al fútbol amateur nacional (Tercera B): termina tercero. Sus juveniles ganan el Torneo de Novatos sub-18."},
      {anio:2013,hito:"Sube de Cuarta",txt:"Asciende en el Clausura de Cuarta División, junto a Deportes Limache, Estrella del Huasco, Deportivo Estación Central y Provincial Marga Marga."},
      {anio:2015,hito:"Copa Absoluta",txt:"Campeón de la nueva Copa Absoluta de ANFA (Tercera A y B), con Fred Gayoso en la banca: 5-1 en el global a Real San Joaquín."},
      {anio:2017,hito:"Por un gol",txt:"Queda a nada del profesionalismo en la Tercera A: el ascenso se lo lleva Fernández Vial por diferencia de goles."},
      {anio:2022,hito:"La noche de Puente Alto",txt:"Empata la última fecha y el ascenso directo se escapa. ANFA abre un cupo: 4 de diciembre, 1-1 con Deportes Colina y 7-6 en penales. Cristóbal Lecaros ataja el último: primer ascenso al profesionalismo."},
      {anio:2023,hito:"Local en San Fernando",txt:"Mientras remodelan el Guillermo Guzmán Díaz (de los años 60, 3.000 personas) juega de local en San Fernando. Le hace 5-0 a Deportes Concepción, su mayor goleada en Segunda."},
      {anio:2024,hito:"Cuarto en Segunda",txt:"Termina cuarto en la Segunda División Profesional."}
    ],
    /* dilemas de HOY (ficción del juego) anclados en esos hechos. Redactados con DeepSeek desde los hechos y revisados. */
    arcos:[{
      id:"ren_h_casa", t:"La casa del Bravo", desc:"El estadio es municipal, la remodelación costó y la Segunda exige: ¿quién manda en la casa?",
      capitulos:[
        {id:"ren_h_casa_1", t:"El patio prestado", ctx:"El Guillermo Guzmán Díaz es de la Municipalidad, de los años 60, y tras el ascenso de 2022 hubo que remodelarlo: en 2023 fuiste local en San Fernando. Hoy el municipio te pide el estadio dos días a la semana para actividades de la comuna.",
         ops:[
          {t:"Ceder los días que piden", d:"El municipio queda contento; el pasto lo paga.", ef:{plata:-5,moral:-2}, grupos:{comunidad:8,hinchada:-3,directorio:-4}, mem:"le abriste el estadio a la comuna aunque se te rompiera el pasto", va:"ren_h_casa_2"},
          {t:"Negarte: el calendario es del club", d:"Cuidas la cancha y te peleas con el alcalde.", ef:{prestigio:1}, grupos:{hinchada:3,directorio:3,comunidad:-8}, mem:"le cerraste el estadio a la comuna", va:"ren_h_casa_2"},
          {t:"Convenio con arriendo de por medio", d:"Todo por escrito. Y pagas.", ef:{plata:-15,prestigio:2}, grupos:{directorio:2,comunidad:3,sponsors:2}, mem:"firmaste un convenio caro con el municipio por tu propia casa", va:"ren_h_casa_2"}
         ]},
        {id:"ren_h_casa_2", t:"La cancha se cae", ctx:"Las obras que en 2023 te mandaron a San Fernando terminaron, pero la cancha no drena y el pasto se levanta en cada lluvia. Las bases de la Segunda piden un mínimo y el informe del veedor llega en dos fechas.",
         ops:[
          {t:"Drenaje nuevo, cueste lo que cueste", d:"Te descapitalizas, pero la cancha queda de profesional.", ef:{plata:-30,prestigio:3,capital:2}, grupos:{hinchada:4,anfp:3,directorio:-3}, mem:"pagaste el drenaje aunque la caja no daba", va:"ren_h_casa_3"},
          {t:"Parche con arena y a rezar", d:"Te ahorras la obra; la ANFP te anota y la hinchada lo ve.", ef:{plata:10,moral:-2,prestigio:-3}, grupos:{anfp:-6,hinchada:-3}, mem:"parchaste la cancha con arena y la ANFP te anotó", va:"ren_h_casa_3"},
          {t:"Que lo pague la Municipalidad", d:"Lo pagan ellos. La cuenta te la cobran en la próxima.", ef:{plata:5}, grupos:{comunidad:-4,directorio:-3,anfp:-1}, mem:"le pasaste la cuenta de la cancha al municipio", va:"ren_h_casa_3"}
         ]},
        {id:"ren_h_casa_3", t:"Localía en venta", ctx:"En Tercera tu alternativa era el Municipal de Rosario; en 2023 te recibió San Fernando. Hoy la Municipalidad de Rengo no firma la concesión larga y San Fernando ofrece su estadio por dos años.",
         ops:[
          {t:"Firmar con San Fernando", d:"Estabilidad. El hincha de Rengo deja de viajar.", ef:{plata:-10,moral:-2}, grupos:{hinchada:-6,comunidad:-5,anfp:3}, mem:"mandaste al Bravo a jugar de local fuera de Rengo", cierra:true},
          {t:"Volver a Rosario, más barato", d:"Ahorras, pero la cancha chica no levanta.", ef:{plata:6,moral:-3,prestigio:-2}, grupos:{hinchada:-6,sponsors:-2}, mem:"te fuiste a Rosario para ahorrar", cierra:true},
          {t:"Plantarte por la concesión en Rengo", d:"Te juegas la relación con el municipio por la casa.", ef:{plata:-8,moral:2,prestigio:3}, grupos:{hinchada:6,comunidad:5,directorio:-5}, mem:"te plantaste para que el Bravo juegue en Rengo", cierra:true}
         ]}
      ]
    },{
      id:"ren_h_cantera", t:"La cantera brava", desc:"El club fue semillero de tres selecciones campeonas. Hoy el semillero pide plata y paciencia.",
      capitulos:[
        {id:"ren_h_cantera_1", t:"Los cabros del oro", ctx:"Este club fue la base de las selecciones de Rengo campeonas nacionales amateur en 1986, 1989 y 1996, y en 2010 sus juveniles ganaron el Torneo de Novatos. Hoy tres juveniles piden contrato profesional y un club grande pregunta por ellos.",
         ops:[
          {t:"Contrato profesional a los tres", d:"Retienes talento; la planilla sube.", ef:{plata:-20,moral:3,prestigio:2}, grupos:{camarin:5,hinchada:4,directorio:-2}, mem:"le hiciste contrato a los cabros de Rengo", va:"ren_h_cantera_2"},
          {t:"Venderlos ahora", d:"Haces caja; la hinchada te dice vendido.", ef:{plata:25,moral:-3,prestigio:-2}, grupos:{hinchada:-7,camarin:-5,directorio:4}, mem:"vendiste a los cabros de la cantera apenas pidieron contrato", va:"ren_h_cantera_2"},
          {t:"Prestarlos para que se fogueen", d:"No gastas, pero se te pueden ir libres.", ef:{plata:-2}, grupos:{camarin:1,hinchada:-2}, mem:"mandaste a los juveniles a foguearse afuera", va:"ren_h_cantera_2"}
         ]},
        {id:"ren_h_cantera_2", t:"El convenio con O'Higgins", ctx:"En 2010 O'Higgins le facilitó jugadores al club para volver al fútbol nacional. Hoy te ofrecen un convenio: tres sub-21 a préstamo sin costo, con la condición de que jueguen. Tu técnico quiere elegir él.",
         ops:[
          {t:"Aceptar el convenio", d:"Plantel barato; el camarín y el técnico se molestan.", ef:{plata:10,moral:-2,prestigio:2}, grupos:{camarin:-5,tecnico:-4,directorio:3}, mem:"aceptaste los préstamos de O'Higgins con cláusula de titular", va:"ren_h_cantera_3"},
          {t:"Rechazarlo y confiar en los tuyos", d:"Identidad; faltan piernas.", ef:{plata:-5,moral:3,capital:-2}, grupos:{camarin:4,tecnico:3,hinchada:5,directorio:-2}, mem:"rechazaste el convenio y confiaste en tu cantera", va:"ren_h_cantera_3"},
          {t:"Uno solo, sin exigencias, y pagando", d:"Consigues uno, a tu manera.", ef:{plata:-8,moral:1}, grupos:{tecnico:2,camarin:1,directorio:-1}, mem:"negociaste un solo préstamo con O'Higgins, sin condiciones", va:"ren_h_cantera_3"}
         ]},
        {id:"ren_h_cantera_3", t:"Las raíces del Bravo", ctx:"Las selecciones tricampeonas salieron de las canchas de Rengo. Hoy los apoderados de la sub-15 te exigen prioridad y amenazan con llevarse a sus hijos a otro club de la zona.",
         ops:[
          {t:"Invertir en la sub-15", d:"La comunidad te sigue; el primer equipo se aprieta.", ef:{plata:-15,moral:2,prestigio:2,capital:2}, grupos:{comunidad:8,hinchada:4,directorio:-2}, mem:"apostaste por la sub-15 de Rengo", cierra:true},
          {t:"Cerrar la sub-15 por costos", d:"Ahorras y te ganas el rencor del pueblo.", ef:{plata:8,moral:-3,prestigio:-4,capital:-2}, grupos:{comunidad:-10,hinchada:-6,directorio:3}, mem:"cerraste la sub-15 para ahorrar", cierra:true},
          {t:"Cobrarles cuota a los apoderados", d:"Se mantiene, pero pierdes a los que no pueden pagar.", ef:{plata:5,moral:-1,prestigio:-1}, grupos:{comunidad:-5,hinchada:-2,directorio:2}, mem:"le cobraste a los apoderados y se te fueron los cabros que no podían pagar", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- LOTA SCHWAGER · "Lamparita" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Lota_Schwager (consultado 2026-10-16). Hechos verificados con citas textuales (scripts/historia/LSC.json);
     redactado con DeepSeek y revisado a mano (7.9141). */
  LSC:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Lota_Schwager", consultado:"2026-10-16",
    apodos:["Lamparita"],
    hitos:[
      {anio:1966,hito:"Fusión carbonífera",txt:"Se fundó el 10 de mayo de 1966 con la fusión de Minas Lota y Federico Schwager, los equipos de las dos empresas del carbón. Le dicen «Lamparita», por la lámpara minera."},
      {anio:1969,hito:"Ascenso y debut",txt:"Ascendió a Primera División en 1969 y debutó en Primera en 1970. Su mejor ubicación fue un sexto lugar."},
      {anio:1975,hito:"Final Copa Chile",txt:"Llegó a la final de la Copa Chile de 1975 y cayó ante Palestino."},
      {anio:1980,hito:"Descenso a Segunda",txt:"Descendió a Segunda en 1980."},
      {anio:1986,hito:"Campeón Segunda",txt:"Fue campeón de Segunda en 1986."},
      {anio:1987,hito:"Descenso otra vez",txt:"Volvió a bajar al terminar 1987."},
      {anio:1994,hito:"Caída y receso",txt:"En 1994 descendió por primera vez en su historia a Tercera División. En 1995 la dirigencia vendió el cupo y el club quedó en receso."},
      {anio:2001,hito:"Resurrección amateur",txt:"El 14 de febrero de 2001, después de 7 años de desaparición, renació como club amateur; ese mismo año ganó la Tercera División."},
      {anio:2017,hito:"Sanción y descenso",txt:"En 2017, por sueldos impagos, fue sancionado con la resta de 3 puntos y descendió a Tercera División A."},
      {anio:2019,hito:"Dos clubes, un nombre",txt:"Para 2019 dos equipos paralelos presentaron sus cuadernos de cargos ante la ANFA con el nombre del club. En octubre de 2020 acordaron fusionarse y compitieron como un solo club."}
    ],
    arcos:[
      {id:"lsc_h_a1",t:"Doble camiseta",desc:"El club sigue partido en dos y hoy debes decidir quién firma.",capitulos:[{id:"lsc_h_a1_1",t:"La firma ausente",ctx:"En 2019 dos equipos paralelos presentaron cuadernos de cargos ante la ANFA, y en octubre de 2020 acordaron fusionarse. En tu club la fusión no cuajó: hoy los dos directorios siguen peleando el control y la ANFA exige una sola firma para inscribir al plantel.",ops:[{t:"Respaldar al directorio histórico",d:"Ganas apoyo de socios, pero espantas a los nuevos inversores.",ef:{plata:-10,moral:2,prestigio:1},grupos:{socios:8,directorio:4,sponsors:-6},mem:"respaldaste al directorio histórico y los socios te lo reconocieron",va:"lsc_h_a1_2"},{t:"Darle el mando a los nuevos",d:"Entra plata fresca, pero los socios se sienten traicionados.",ef:{plata:20,moral:-2,prestigio:-1},grupos:{socios:-8,sponsors:10,directorio:-4,hinchada:-2},mem:"le abriste la puerta a los nuevos gestores y la hinchada te miró feo",va:"lsc_h_a1_2"},{t:"Exigir mediación de la ANFA",d:"Te pones neutral, pero todos desconfían.",ef:{plata:-5,prestigio:2},grupos:{anfp:6,prensa:4,socios:-2,sponsors:-2},mem:"pediste que la ANFA mediara y quedaste marcado como tibio",va:"lsc_h_a1_2"}]},{id:"lsc_h_a1_2",t:"El estadio en disputa",ctx:"El club fue fundado en 1966 y juega en el Estadio Municipal Federico Schwager. Hoy el municipio exige un contrato firmado por el directorio legal, pero los dos bandos se pelean por quién firma y el arriendo vence esta semana.",ops:[{t:"Firmar con el directorio histórico",d:"El municipio acepta, pero los nuevos cortan el financiamiento.",ef:{plata:-15,moral:1},grupos:{socios:6,directorio:5,sponsors:-8,comunidad:2},mem:"firmaste con el directorio histórico y los nuevos congelaron sus aportes",va:"lsc_h_a1_3"},{t:"Firmar con los nuevos gestores",d:"Llega el dinero, pero los socios amenazan con tomas y marchas.",ef:{plata:25,moral:-3,prestigio:-2},grupos:{sponsors:10,directorio:-6,socios:-7,hinchada:-4,comunidad:-3},mem:"firmaste con los nuevos y los socios salieron a la calle",va:"lsc_h_a1_3"},{t:"Pedir prórroga al municipio",d:"Ganas tiempo, pero la ANFA aprieta con el plazo.",ef:{plata:-5,prestigio:-1},grupos:{comunidad:3,anfp:-5,socios:2},mem:"pediste una prórroga y la ANFA te marcó la fecha límite",va:"lsc_h_a1_3"}]},{id:"lsc_h_a1_3",t:"Un solo escudo",ctx:"En 2019 dos equipos paralelos presentaron cuadernos de cargos ante la ANFA. La ANFA exige una directiva legal antes del cierre de inscripciones; los dos bandos aceptan sentarse solo si tú cedes algo.",ops:[{t:"Impulsar una fusión de directorios",d:"Logras la unidad, pero cedes poder y quedas en deuda con ambos.",ef:{plata:10,moral:4,prestigio:3,capital:-2},grupos:{socios:5,sponsors:5,directorio:4,hinchada:3,anfp:4},mem:"impulsaste la fusión y el club volvió a tener un solo escudo",cierra:true},{t:"Elegir un interventor externo",d:"La ANFA aprueba, pero tu autoridad queda reducida.",ef:{plata:-20,moral:2,prestigio:4},grupos:{anfp:8,prensa:5,socios:-4,sponsors:-4,directorio:-6},mem:"entregaste el club a un interventor y perdiste el control",cierra:true},{t:"Convocar una asamblea popular",d:"La comunidad decide, pero el proceso es lento y caótico.",ef:{moral:5,prestigio:-2,capital:-4},grupos:{hinchada:10,comunidad:8,socios:4,sponsors:-6,directorio:-4},mem:"convocaste a la asamblea popular y el ruido se comió la cancha",cierra:true}]}]},
      {id:"lsc_h_a2",t:"Sueldos al día",desc:"Evita otra resta de puntos por sueldos impagos.",capitulos:[{id:"lsc_h_a2_1",t:"La planilla roja",ctx:"En 2017, por sueldos impagos, el club perdió 3 puntos y bajó a Tercera A. Hoy las cuentas otra vez están en rojo y el plantel no cobra hace dos meses.",ops:[{t:"Vender al juvenil estrella",d:"Entra plata, pero el camarín se resiente.",ef:{plata:40,moral:-3,prestigio:-2,capital:2},grupos:{camarin:-8,tecnico:-4,hinchada:-3,sponsors:5,directorio:4},mem:"vendiste al juvenil estrella y el camarín quedó partido",va:"lsc_h_a2_2"},{t:"Pedir un adelanto a los sponsors",d:"Llega algo de plata, pero quedas hipotecado.",ef:{plata:15,prestigio:1,capital:-3},grupos:{sponsors:-5,directorio:3,hinchada:1,prensa:2},mem:"pediste un adelanto a los sponsors y quedaste hipotecado",va:"lsc_h_a2_2"},{t:"Negociar una quita con el plantel",d:"Los jugadores aceptan cobrar menos, pero la confianza se quiebra.",ef:{plata:5,moral:-2,capital:1},grupos:{camarin:-6,tecnico:2,directorio:-2,prensa:-3},mem:"negociaste una quita con el plantel y el vestuario quedó helado",va:"lsc_h_a2_2"}]},{id:"lsc_h_a2_2",t:"El fantasma de 2017",ctx:"En 2017, por sueldos impagos, el club perdió 3 puntos. Hoy la ANFP revisa los contratos y exige finiquitos al día. La hinchada está dividida entre exigir pagos y salvar la temporada.",ops:[{t:"Organizar una colecta en la cuenca",d:"La comunidad aporta, pero los grandes ausentes se notan.",ef:{plata:12,moral:4,prestigio:2},grupos:{comunidad:10,hinchada:6,socios:3,sponsors:-2,directorio:1},mem:"organizaste la colecta en la cuenca del carbón y la comunidad respondió",va:"lsc_h_a2_3"},{t:"Aceptar el apoyo municipal",d:"Llega plata a cambio de ceder el estadio por eventos.",ef:{plata:20,prestigio:-1,capital:2},grupos:{comunidad:5,hinchada:-2,socios:-1,sponsors:3,directorio:4},mem:"aceptaste el apoyo municipal y cediste el estadio por eventos",va:"lsc_h_a2_3"},{t:"Tomar un préstamo de un directivo",d:"Pagas al día, pero el control se va de tus manos.",ef:{plata:30,moral:-2,prestigio:-3,capital:-5},grupos:{directorio:-6,camarin:4,hinchada:1,prensa:-2,anfp:3},mem:"tomaste el préstamo del directivo y ahora te cobra con cargos",va:"lsc_h_a2_3"}]},{id:"lsc_h_a2_3",t:"La última cuota",ctx:"En 2017, la resta de 3 puntos por sueldos impagos lo mandó a Tercera A. El plazo para pagar sueldos vence hoy; si no pagas, la ANFP restará puntos y volverás a caer.",ops:[{t:"Pagar todo y quedar en cero",d:"Salvas la temporada, pero no queda plata para refuerzos.",ef:{plata:-50,moral:6,prestigio:4,capital:-2},grupos:{camarin:8,hinchada:7,anfp:6,sponsors:3,directorio:2},mem:"pagaste todo y quedaste en cero, pero el equipo sigue en pie",cierra:true},{t:"Pagar solo lo mínimo y arriesgar",d:"Queda plata, pero la ANFP abre investigación.",ef:{plata:-20,moral:-2,prestigio:-3,capital:1},grupos:{anfp:-7,camarin:-5,hinchada:-3,directorio:2,sponsors:1},mem:"pagaste lo mínimo y la ANFP abrió carpeta",cierra:true},{t:"No pagar y asumir la resta",d:"Te restan puntos y te arriesgas a bajar, pero guardas plata para rearmarte.",ef:{plata:10,moral:-6,prestigio:-5,capital:4},grupos:{hinchada:-10,camarin:-8,anfp:-5,comunidad:-4,tecnico:-6},mem:"no pagaste, te restaron puntos y guardaste la caja",cierra:true}]}]}
    ]
  },
  /* ---------- DEPORTES LINARES · "Depo", "Albirrojos", "Toros" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Linares (consultado 2026-10-16). Hechos verificados con citas textuales (scripts/historia/LIN.json);
     redactado con DeepSeek y revisado a mano (7.9141). */
  LIN:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Linares", consultado:"2026-10-16",
    apodos:["Depo","Albirrojos","Toros"],
    hitos:[
      {anio:1955,hito:"Fundación como Lister Rossel",txt:"El 19 de noviembre de 1955 se funda como Club Deportivo Lister Rossel, fusión de tres clubes amateurs de Linares. Lister Rossel era un médico pediatra linarense, deportista y delegado del fútbol amateur."},
      {anio:1957,hito:"Debut y descenso",txt:"Debuta en Segunda División en 1957 y desciende ese mismo año."},
      {anio:1964,hito:"Subcampeón de Segunda",txt:"Termina segundo en Segunda, a 4 puntos de O'Higgins, que asciende."},
      {anio:1974,hito:"Cambio de nombre",txt:"El club cambia su nombre a Club de Deportes Linares."},
      {anio:1991,hito:"Descenso a Tercera",txt:"Tras una muy mala campaña desciende a Tercera División en 1991."},
      {anio:2001,hito:"Último en Primera B",txt:"Termina último en la Primera B 2001 y vuelve a Tercera. En 2006 pasa a llamarse oficialmente Linares Unido."},
      {anio:2011,hito:"Campeón de Tercera B",txt:"En 2010 cae a Tercera B tras una definición con Deportes Quilicura; en 2011 es campeón de Tercera B tras vencer 4-1 a Jugendland."},
      {anio:2019,hito:"Campeón y ascenso",txt:"En 2019 es campeón de Tercera A y asciende al profesionalismo."},
      {anio:2020,hito:"Escándalo y covid",txt:"Se denuncia que el gerente de entonces usó para fines personales dineros enviados por la Conmebol, y el plantel sufre un gran brote de coronavirus."},
      {anio:2022,hito:"Campeón anticipado",txt:"En 2022 es campeón de Tercera A antes de la última fecha."}
    ],
    arcos:[
      {id:"lin_h_a1",t:"La herencia del 2020",desc:"El peso de la denuncia por desvío de fondos y el brote de covid no se borra.",capitulos:[{id:"lin_h_a1_1",t:"El comprobante",ctx:"En 2020 se denunció que el gerente usó para fines personales dineros de la Conmebol. Hoy, ordenando cajas viejas, encuentras un comprobante sin rendir de esa época. ¿Qué haces con él?",ops:[{t:"Denunciar a la fiscalía",d:"Expones el comprobante. Ganas transparencia, pero arriesgas sanciones económicas.",ef:{plata:-20,moral:4,prestigio:3,capital:-2},grupos:{hinchada:8,prensa:6,directorio:-8,sponsors:-5,comunidad:4,socios:5},mem:"guardaste el comprobante y fuiste a la fiscalía",va:"lin_h_a1_2"},{t:"Quemar el comprobante",d:"Destruyes el papel para evitar el escándalo. Proteges al club, pero la culpa te corroe.",ef:{moral:-6,prestigio:-4,capital:2},grupos:{directorio:10,socios:-5,hinchada:-6,prensa:-8,comunidad:-5,sponsors:5},mem:"quemaste el comprobante en el patio del estadio",va:"lin_h_a1_2"}]},{id:"lin_h_a1_2",t:"El parte médico",ctx:"En 2020 el plantel sufrió un gran brote de coronavirus. Hoy un volante clave pide dos semanas más de recuperación; el cuerpo médico dice que puede jugar el domingo.",ops:[{t:"Respetar la licencia",d:"Das descanso al jugador. El camarín lo agradece, pero el equipo pierde presencia en la cancha.",ef:{plata:-5,moral:5,prestigio:-2,capital:1},grupos:{camarin:12,tecnico:-8,hinchada:-4,prensa:-2},mem:"priorizaste la salud del volante",va:"lin_h_a1_3"},{t:"Exigir que juegue",d:"Lo pones en la citación. El técnico respira, pero el plantel te mira con desconfianza.",ef:{plata:5,moral:-5,prestigio:-2,capital:-1},grupos:{tecnico:12,camarin:-10,hinchada:-2,prensa:2},mem:"obligaste al volante a jugar con dolor",va:"lin_h_a1_3"}]},{id:"lin_h_a1_3",t:"El reparto del premio",ctx:"En 2022 el club fue campeón de Tercera A antes de la última fecha. Hoy la dirigencia discute cómo usar el premio: pagar deudas o invertir en el plantel.",ops:[{t:"Pagar deudas antiguas",d:"Saldas compromisos pendientes. Ganas estabilidad, pero el plantel se queda sin refuerzos.",ef:{plata:10,moral:3,prestigio:4,capital:4},grupos:{directorio:12,socios:6,hinchada:-4,camarin:-8,sponsors:4,comunidad:2},mem:"destinaste el premio a sanear las cuentas",cierra:true},{t:"Invertir en refuerzos",d:"Contratas dos jugadores de jerarquía. La hinchada sueña, pero las arcas quedan al límite.",ef:{plata:-15,moral:4,prestigio:6,capital:-3},grupos:{hinchada:12,camarin:8,directorio:-6,socios:-4,sponsors:-2,tecnico:6},mem:"gastaste el premio en refuerzos",cierra:true}]}]},
      {id:"lin_h_a2",t:"La exigencia de la tribuna",desc:"Después de dos títulos, la hinchada no acepta otra cosa que pelear arriba.",capitulos:[{id:"lin_h_a2_1",t:"Armar el plantel",ctx:"En 2019 el club fue campeón de Tercera A y ascendió al profesionalismo. Hoy la dirigencia te exige armar un plantel competitivo, pero el presupuesto es el de un club de barrio.",ops:[{t:"Apostar por juveniles",d:"Das minutos a los cadetes. Ahorras plata, pero la experiencia brilla por su ausencia.",ef:{plata:15,moral:2,prestigio:-2,capital:3},grupos:{camarin:4,hinchada:-6,directorio:6,socios:2,tecnico:-4,comunidad:6},mem:"apostaste por los cadetes del club",va:"lin_h_a2_2"},{t:"Traer veteranos libres",d:"Firmas a dos jugadores de 33 años sin contrato. Sumas oficio, pero el camarín se llena de egos.",ef:{plata:-10,moral:-2,prestigio:2,capital:-2},grupos:{camarin:-6,hinchada:6,directorio:-4,socios:2,tecnico:8,prensa:3},mem:"trajiste veteranos libres",va:"lin_h_a2_2"}]},{id:"lin_h_a2_2",t:"La tentación de vender",ctx:"En 2022 el club fue campeón de Tercera A antes de la última fecha. Hoy la barra te exige pelear el ascenso a Primera B, pero tres titulares quieren irse a clubes más grandes.",ops:[{t:"Vender al mejor postor",d:"Aceptas la oferta por el goleador. Entra plata, pero la hinchada te trata de vendido.",ef:{plata:40,moral:-3,prestigio:-3,capital:2},grupos:{hinchada:-12,directorio:10,socios:4,camarin:-8,sponsors:5,tecnico:-6},mem:"vendiste al goleador en plena pretemporada",va:"lin_h_a2_3"},{t:"Retener a los titulares",d:"Renegocias contratos al alza. Mantienes la base, pero el presupuesto queda en rojo.",ef:{plata:-30,moral:5,prestigio:4,capital:-2},grupos:{hinchada:12,camarin:10,directorio:-8,socios:-4,sponsors:-2,tecnico:6},mem:"retuviste a los titulares a costo de deuda",va:"lin_h_a2_3"}]},{id:"lin_h_a2_3",t:"El partido clave",ctx:"En 2010 el club tuvo que jugar un partido de definición con Deportes Quilicura. Hoy el fixture te regala una fecha clave contra el puntero: si ganas, quedas a un paso del título.",ops:[{t:"Salir a atacar",d:"Planteas un 4-3-3 ofensivo. Ganas respeto, pero te expones a la contra.",ef:{plata:-5,moral:3,prestigio:3,capital:-1},grupos:{hinchada:8,tecnico:6,camarin:2,prensa:4,directorio:-4},mem:"saliste a atacar al puntero",cierra:true},{t:"Cerrar el arco",d:"Paras el bus. Sumas un punto, pero la tribuna silba y el camarín se divide.",ef:{plata:5,moral:-3,prestigio:-2,capital:1},grupos:{hinchada:-8,tecnico:8,camarin:-4,prensa:-4,directorio:6},mem:"cerraste el arco ante el puntero",cierra:true}]}]}
    ]
  },
  /* ---------- UNIVERSIDAD DE CHILE · "La U", "el Chuncho", "Azules", "cuadro laico" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Universidad_de_Chile (consultado 2026-11-17). Hechos verificados contra el texto de la página
     (scripts/historia/UCH.json); redactado a mano desde los hechos (7.9151). La fecha de fundación está en disputa en la propia fuente. */
  UCH:{
    fuente:"https://es.wikipedia.org/wiki/Club_Universidad_de_Chile", consultado:"2026-11-17",
    apodos:["La U","el Chuncho","Azules","cuadro laico"],
    hitos:[
      {anio:1927,hito:"Fundación en disputa",txt:"El club dice haber nacido el 24 de mayo de 1927. Distintos autores señalan el 25 de marzo de 1911, fecha en que se fundó el Club Atlético Internado, con su rama de fútbol, el Internado Football Club."},
      {anio:1934,hito:"Se viste de azul",txt:"La Universidad de Chile se apropia del Club Universitario de Deportes, que pasa a llamarse Club Deportivo de la Universidad de Chile. Ese año la camiseta titular pasa de blanca a azul."},
      {anio:1938,hito:"Debut profesional",txt:"Hay cupo para un solo equipo universitario en Primera. La U empata 1-1 con Audax Italiano y pierde por «muerte súbita», pero conforma a los dirigentes. Debuta el 29 de mayo: 1-3 con Magallanes."},
      {anio:1962,hito:"El Ballet Azul",txt:"En los años 60 la prensa la apoda el «Ballet Azul» por su buen juego. Es el lustro con más títulos de su historia: campeón en 1962, 1964, 1965, 1967 y 1969, además de 1959."},
      {anio:1980,hito:"Corfuch se va de la universidad",txt:"Tras la crisis de los años 70, la rama de fútbol pasa a ser una corporación que el 1 de septiembre de 1980 se desvincula de la universidad y conserva solo el nombre y los emblemas."},
      {anio:1989,hito:"Primer descenso",txt:"El 15 de enero cae por primera vez a Segunda tras empatar 2-2 con Cobresal, en la última fecha del torneo de 1988. Gana la Segunda en 1989 (5-4 en penales a Palestino) y sube."},
      {anio:1994,hito:"Fin de la sequía",txt:"Tras 25 años sin títulos, empata 1-1 con Cobresal el 18 de diciembre y gana su octavo campeonato. A cuatro fechas del final le había ganado 1-0 el Clásico Universitario a la Católica."},
      {anio:2006,hito:"Quiebra",txt:"La Corte de Apelaciones de Santiago decreta la quiebra del club por deudas cercanas a 5700 millones de pesos con la Tesorería General de la República. En 2007 una sociedad anónima toma la concesión por 30 años."},
      {anio:2011,hito:"El triplete",txt:"Gana la Copa Sudamericana de manera invicta, el único equipo chileno que la ha ganado, y con el Apertura y el Clausura logra el primer triplete de títulos oficiales del fútbol chileno."},
      {anio:2014,hito:"El estadio que no llega",txt:"En abril se anuncia un estadio propio en Laguna Carén; en septiembre, complicado ese proyecto, se acuerda una promesa de compra por 12 hectáreas en La Pintana. Sigue de local en el Nacional, del Estado."},
      {anio:2021,hito:"Milagro de Rancagua",txt:"En la última fecha pierde 0-2 con Unión La Calera hasta el minuto 84 y gana 3-2 para seguir en Primera. Era su peor momento futbolístico desde 1991."}
    ],
    arcos:[{
      id:"uch_h_casa", t:"La casa prestada", desc:"El estadio es del Estado, el estadio propio nunca llegó y la localía se negocia fecha a fecha.",
      capitulos:[
        {id:"uch_h_casa_1", t:"El Nacional no es tuyo", ctx:"El Estadio Nacional, inaugurado en 1938, es propiedad del Estado de Chile y lo opera el Instituto Nacional de Deportes: ahí ejerce de local la U. Hoy el Instituto te avisa que en dos fechas el recinto se ocupa para otro evento y te pide ceder tu calendario.",
         ops:[
          {t:"Ceder las dos fechas", d:"Evitas la pelea con el Instituto; la hinchada pierde su casa.", ef:{moral:-2}, grupos:{anfp:3,hinchada:-5,directorio:2}, mem:"le cediste al Instituto dos fechas en el Nacional", va:"uch_h_casa_2"},
          {t:"Exigir tu calendario", d:"El Nacional es tu casa: defiendes las fechas y te peleas.", ef:{prestigio:1}, grupos:{hinchada:6,directorio:2,anfp:-4,comunidad:-3}, mem:"te plantaste por tus fechas en el Nacional", va:"uch_h_casa_2"},
          {t:"Pedir una fecha de compensación", d:"Cedes, pero con un partido grande asegurado en el Nacional.", ef:{plata:-5,prestigio:1}, grupos:{hinchada:2,directorio:-1,anfp:1}, mem:"cediste las fechas a cambio de una compensación", va:"uch_h_casa_2"}
         ]},
        {id:"uch_h_casa_2", t:"El terreno de La Pintana", ctx:"En abril de 2014 se anunció un estadio propio en Laguna Carén; en septiembre, complicado ese proyecto, se acordó una promesa de compra por 12 hectáreas en La Pintana, con un plazo de tres años. Hoy el estadio propio vuelve a la mesa y te ofrecen un terreno.",
         ops:[
          {t:"Firmar la promesa de compra", d:"Te comprometes con plata que aún no tienes.", ef:{plata:-25,prestigio:2,capital:3}, grupos:{hinchada:8,directorio:-4,comunidad:3}, mem:"firmaste la promesa de compra de un terreno para el estadio propio", va:"uch_h_casa_3"},
          {t:"Seguir de arrendatario en el Nacional", d:"Cero riesgo y cero casa propia.", ef:{plata:6,prestigio:-2}, grupos:{hinchada:-5,directorio:3}, mem:"decidiste seguir de arrendatario en el Nacional", va:"uch_h_casa_3"},
          {t:"Buscar un socio para el terreno", d:"Compartes la cuenta y también el control.", ef:{plata:-10,capital:2}, grupos:{sponsors:4,directorio:-3,hinchada:2}, mem:"buscaste un socio para el terreno del estadio", va:"uch_h_casa_3"}
         ]},
        {id:"uch_h_casa_3", t:"Sin Nacional un domingo", ctx:"Desde 2014, cuando se anunció un estadio propio que no llegó, la U depende de recintos ajenos: el Nacional, el Santa Laura (de Unión Española) y, como tercera opción, El Teniente de Rancagua. Hoy el Nacional no está disponible para el clásico.",
         ops:[
          {t:"Jugar en el Santa Laura", d:"Sigues en Santiago, pero en la casa de otro club.", ef:{plata:-8,moral:1}, grupos:{hinchada:3,directorio:-2,anfp:1}, mem:"llevaste el clásico a la casa de Unión Española", cierra:true},
          {t:"Jugar en El Teniente, en Rancagua", d:"Más lejos: la hinchada viaja o no va.", ef:{plata:5,moral:-2}, grupos:{hinchada:-6,comunidad:-2,directorio:2}, mem:"mandaste el clásico a Rancagua", cierra:true},
          {t:"Presionar para que te devuelvan el Nacional", d:"Haces ruido y el Instituto se acuerda de ti.", ef:{prestigio:2,plata:-3}, grupos:{anfp:-3,prensa:2,hinchada:4}, mem:"presionaste para recuperar el Nacional", cierra:true}
         ]}
      ]
    },{
      id:"uch_h_plata", t:"Deudas azules", desc:"La U vendió figuras para pagar y se quebró en 2006. Hoy la plata vuelve a mandar.",
      capitulos:[
        {id:"uch_h_plata_1", t:"La figura a México", ctx:"En los años 80, con la rama de fútbol desvinculada de la universidad desde 1980, varias figuras de la U fueron transferidas al fútbol mexicano, principalmente para pagar las deudas del club. Hoy llega una oferta por tu mejor jugador.",
         ops:[
          {t:"Vender y pagar deudas", d:"Alivias la caja; el camarín queda sin su figura.", ef:{plata:30,moral:-3,prestigio:-2}, grupos:{camarin:-6,hinchada:-5,directorio:5,tecnico:-3}, mem:"vendiste a tu figura para pagar deudas", va:"uch_h_plata_2"},
          {t:"No venderlo", d:"La figura se queda; la deuda también.", ef:{plata:-12,moral:3,prestigio:2}, grupos:{hinchada:6,camarin:5,directorio:-4}, mem:"te negaste a vender a tu figura aunque la caja lo pedía", va:"uch_h_plata_2"},
          {t:"Vender con cláusula de recompra", d:"Menos plata hoy y una puerta abierta.", ef:{plata:15,moral:-1}, grupos:{directorio:2,hinchada:-2,camarin:-2}, mem:"vendiste a tu figura con cláusula de recompra", va:"uch_h_plata_2"}
         ]},
        {id:"uch_h_plata_2", t:"La deuda con el Fisco", ctx:"En 2006 la Corte de Apelaciones de Santiago decretó la quiebra del club por deudas cercanas a 5700 millones de pesos con la Tesorería General de la República. Hoy hay que ordenar los pagos antes de fin de año y la caja alcanza solo para una parte.",
         ops:[
          {t:"Pagar primero a la Tesorería", d:"Evitas el riesgo mayor; se atrasan los sueldos.", ef:{plata:-25,moral:-3,prestigio:2}, grupos:{anfp:4,camarin:-6,directorio:3}, mem:"pagaste primero a la Tesorería y atrasaste los sueldos", va:"uch_h_plata_3"},
          {t:"Pagar primero los sueldos", d:"El camarín contento; la deuda crece.", ef:{plata:-15,moral:4}, grupos:{camarin:6,tecnico:3,anfp:-5,directorio:-3}, mem:"pagaste primero los sueldos y dejaste crecer la deuda", va:"uch_h_plata_3"},
          {t:"Plan de pagos con todos", d:"A todos un poco: tiempo a cambio de intereses.", ef:{plata:-8,prestigio:-1,capital:2}, grupos:{directorio:2,camarin:-2,anfp:-1,prensa:-2}, mem:"armaste un plan de pagos con todos los acreedores", va:"uch_h_plata_3"}
         ]},
        {id:"uch_h_plata_3", t:"El plan B si bajas", ctx:"En 2021 la U llegó a la última fecha con opciones claras de descender y se salvó con el «Milagro de Rancagua»; en 2022 quedó a tres puntos de perder la categoría. Hoy, otra vez en la parte baja, hay que decidir el presupuesto de contingencia.",
         ops:[
          {t:"Guardar plata para la Primera B", d:"Prudencia, pero el plantel lo lee como rendición.", ef:{plata:12,moral:-4,prestigio:-2,capital:2}, grupos:{camarin:-6,hinchada:-4,directorio:6}, mem:"guardaste plata para la Primera B y el camarín lo tomó como rendición", cierra:true},
          {t:"Gastar todo en salvarse", d:"Refuerzos ahora; si bajas, no queda nada.", ef:{plata:-30,moral:5,prestigio:2}, grupos:{camarin:6,hinchada:7,directorio:-6,tecnico:3}, mem:"gastaste todo en salvar la categoría", cierra:true},
          {t:"Fichar poco y tirar de cantera", d:"Un camino intermedio.", ef:{plata:-8,moral:1,capital:2}, grupos:{comunidad:3,hinchada:2,tecnico:-2}, mem:"apostaste por la cantera para salvar la categoría", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- UNIVERSIDAD CATÓLICA · "Los Cruzados", "UC", "La Franja" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_Universidad_Católica_(fútbol) (consultado 2026-11-17). Hechos verificados contra el texto
     de la página (scripts/historia/UC.json); redactado a mano desde los hechos (7.9151). */
  UC:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_Universidad_Católica_(fútbol)", consultado:"2026-11-17",
    apodos:["Los Cruzados","UC","La Franja"],
    hitos:[
      {anio:1937,hito:"Fundación oficial",txt:"El 21 de abril un grupo de deportistas de la Pontificia Universidad Católica se escinde del Club Universitario de Deportes y funda oficialmente la rama de fútbol."},
      {anio:1938,hito:"Un solo cupo universitario",txt:"La Asociación Central de Fútbol solo podía recibir a un equipo universitario en Primera. La Católica pierde 6-2 con Colo-Colo en el Apertura y su ingreso se posterga hasta 1939."},
      {anio:1949,hito:"Primer título",txt:"El 27 de noviembre gana 2-1 a Audax Italiano y consigue su primer torneo oficial de Primera, con Sergio Livingstone y José Manuel Moreno, llegado ese año desde River Plate."},
      {anio:1956,hito:"Primer descenso",txt:"Cae a Segunda, un hecho inédito para la institución. El 10 de noviembre gana 3-2 a Deportes La Serena el título de Segunda y vuelve a la Serie de Honor."},
      {anio:1971,hito:"Se vende Independencia",txt:"La Pontificia Universidad Católica vende el Estadio Independencia para saldar sus deudas (debía las imposiciones de sus funcionarios) y el estadio es demolido. En 1973 el equipo desciende por segunda vez."},
      {anio:1987,hito:"La Máquina",txt:"Campeón con un equipo formado exclusivamente por jugadores chilenos, al que llaman «La Máquina» o «Aplanadora Cruzada»: 10 puntos de ventaja sobre Colo-Colo."},
      {anio:1988,hito:"San Carlos de Apoquindo",txt:"El 4 de septiembre se inaugura el estadio propio, cuyo primer proyecto era de 1972. Tras la venta de Independencia, el club había arrendado otros recintos."},
      {anio:1993,hito:"Final de Libertadores",txt:"Pierde la final de la Copa Libertadores con São Paulo: cae 5-1 en Brasil y gana 2-0 en Santiago (5-3 en el global para los brasileños). Es uno de los cuatro equipos chilenos que han jugado una final y el último en hacerlo."},
      {anio:2009,hito:"Cruzados SADP",txt:"Se crea Cruzados SADP, concesionaria que asume por cuarenta años, renovables, los derechos comerciales y financieros del fútbol profesional y formativo de la Universidad Católica."},
      {anio:2010,hito:"Campeón del Bicentenario",txt:"Colo-Colo le sacaba 7 puntos a pocas fechas del final y la Católica remonta: 4-2 a la U y 3-2 a Cobreloa. El 5 de diciembre golea 5-0 a Everton y es el «Campeón del Bicentenario»."},
      {anio:2021,hito:"Tetracampeón",txt:"Gana su estrella número 16 y es el primer club en ganar cuatro torneos largos consecutivos (2018-2021). Después viene una baja en su desempeño."},
      {anio:2025,hito:"Claro Arena",txt:"El 23 de agosto reinaugura San Carlos de Apoquindo, llamado Claro Arena por patrocinio, tras tres años de remodelación. Su capacidad queda en 20 249 espectadores."}
    ],
    arcos:[{
      id:"uc_h_casa", t:"La casa de la Franja", desc:"Un estadio vendido en 1971, otro inaugurado en 1988 y uno remodelado con nombre de auspiciador.",
      capitulos:[
        {id:"uc_h_casa_1", t:"Independencia en venta", ctx:"En 1971 la Pontificia Universidad Católica vendió el Estadio Independencia para saldar sus deudas: debía las imposiciones de sus funcionarios y la dirigencia estaba dividida sobre cómo afrontar el momento. Hoy la universidad, que aún tiene parte del patrimonio del club, te pide vender un terreno del complejo de entrenamiento.",
         ops:[
          {t:"Vender el terreno", d:"Resuelves el hoyo de la universidad; el club pierde un activo.", ef:{plata:25,prestigio:-2,capital:-3}, grupos:{directorio:4,hinchada:-6,comunidad:-3}, mem:"vendiste un terreno del club para ayudar a la universidad", va:"uc_h_casa_2"},
          {t:"Negarte", d:"Proteges el patrimonio; la universidad se enoja.", ef:{prestigio:2,capital:2}, grupos:{hinchada:5,directorio:-6,comunidad:2}, mem:"te negaste a vender el terreno del club", va:"uc_h_casa_2"},
          {t:"Arrendarlo con opción de compra", d:"Cobras hoy sin perder el terreno; arriendas tu propia casa.", ef:{plata:10,capital:-1}, grupos:{directorio:1,hinchada:-2,sponsors:2}, mem:"arrendaste el terreno del club con opción de compra", va:"uc_h_casa_2"}
         ]},
        {id:"uc_h_casa_2", t:"Tres años de obras", ctx:"San Carlos de Apoquindo se inauguró en 1988 y fue remodelado durante tres años hasta agosto de 2025; el aforo subió de 14 000 a 20 249. Hoy las obras de una tribuna se atrasan y el calendario no espera.",
         ops:[
          {t:"Jugar de local en otra cancha", d:"Pagas arriendo y pierdes el calor de tu gente.", ef:{plata:-10,moral:-2}, grupos:{hinchada:-5,anfp:2,directorio:3}, mem:"mandaste al equipo a jugar de local en otra cancha por las obras", va:"uc_h_casa_3"},
          {t:"Acelerar las obras con recargo", d:"Pagas por apurar y vuelves antes.", ef:{plata:-20,prestigio:2}, grupos:{hinchada:6,sponsors:3,directorio:-4}, mem:"pagaste un recargo para terminar antes las obras", va:"uc_h_casa_3"},
          {t:"Jugar con la obra a medio terminar", d:"Aforo reducido y riesgo de sanción.", ef:{plata:5,prestigio:-2}, grupos:{anfp:-6,hinchada:2,comunidad:-2}, mem:"jugaste con la tribuna a medio terminar y la ANFP te miró mal", va:"uc_h_casa_3"}
         ]},
        {id:"uc_h_casa_3", t:"El nombre del estadio", ctx:"En 2022 se anunció un contrato de naming rights con Claro y desde agosto de 2025 el estadio se llama Claro Arena. Hoy un nuevo auspiciador ofrece mucha más plata si rebautizas las tribunas que llevan nombres de ídolos del club.",
         ops:[
          {t:"Aceptar el rebautizo", d:"Entra plata fresca; la hinchada lo siente como una venta.", ef:{plata:30,prestigio:-3}, grupos:{sponsors:8,directorio:4,hinchada:-9,comunidad:-3}, mem:"rebautizaste las tribunas históricas por plata", cierra:true},
          {t:"Rechazar: las tribunas se quedan", d:"Cuidas la memoria; la caja lo paga.", ef:{plata:-10,prestigio:2}, grupos:{hinchada:8,comunidad:4,sponsors:-6}, mem:"rechazaste cambiar los nombres de las tribunas", cierra:true},
          {t:"Auspicio sin tocar los nombres", d:"Menos plata y el mismo respeto.", ef:{plata:12}, grupos:{sponsors:3,hinchada:2,directorio:-2}, mem:"aceptaste el auspicio sin tocar los nombres de las tribunas", cierra:true}
         ]}
      ]
    },{
      id:"uc_h_maquina", t:"La Máquina", desc:"Un equipo de campeones que envejece, una cantera que reclama minutos y un fichaje de nombre grande.",
      capitulos:[
        {id:"uc_h_maquina_1", t:"Después del tetra", ctx:"Tras el tetracampeonato de 2018-2021 comenzó una baja en el desempeño: en 2022 la Católica perdió la final de la Supercopa con Colo-Colo y terminó séptima, y en 2023 y 2024 quedó eliminada en la primera fase de la Sudamericana. Hoy la hinchada pide renovar el plantel campeón.",
         ops:[
          {t:"Renovar el plantel campeón", d:"Sangre nueva; se van los que ganaron todo.", ef:{plata:-15,moral:-3,prestigio:2,capital:2}, grupos:{camarin:-5,hinchada:-2,tecnico:3,prensa:3}, mem:"renovaste el plantel campeón y se fueron los de siempre", va:"uc_h_maquina_2"},
          {t:"Reforzar a los de siempre", d:"Cuidas el camarín; el ciclo envejece.", ef:{plata:-10,moral:4}, grupos:{camarin:6,hinchada:3,prensa:-4,directorio:-2}, mem:"reforzaste a los campeones en vez de renovarlos", va:"uc_h_maquina_2"},
          {t:"Vender a los más caros", d:"Caja hoy y menos equipo mañana.", ef:{plata:30,moral:-4,prestigio:-3}, grupos:{directorio:5,camarin:-7,hinchada:-6}, mem:"vendiste a los más caros del plantel campeón", va:"uc_h_maquina_2"}
         ]},
        {id:"uc_h_maquina_2", t:"Todos chilenos", ctx:"El campeón de 1987 se recuerda por ser un equipo formado exclusivamente por jugadores chilenos, la «Aplanadora Cruzada», con 10 puntos de ventaja sobre Colo-Colo. Hoy el técnico pide dos extranjeros y la cantera reclama minutos.",
         ops:[
          {t:"Priorizar la cantera", d:"Minutos para los de casa.", ef:{plata:5,moral:2,prestigio:-1,capital:3}, grupos:{comunidad:4,hinchada:3,tecnico:-4}, mem:"le diste los minutos a la cantera en vez de fichar", va:"uc_h_maquina_3"},
          {t:"Fichar los dos extranjeros", d:"El técnico los tiene; la cantera espera.", ef:{plata:-18,prestigio:2}, grupos:{tecnico:6,camarin:-3,comunidad:-3,hinchada:2}, mem:"fichaste dos extranjeros y la cantera quedó esperando", va:"uc_h_maquina_3"},
          {t:"Uno y uno", d:"Un fichaje y un debut de la cantera.", ef:{plata:-8,moral:1}, grupos:{tecnico:2,comunidad:1,camarin:-1}, mem:"fichaste a un extranjero y debutaste a uno de la cantera", va:"uc_h_maquina_3"}
         ]},
        {id:"uc_h_maquina_3", t:"Las estrellas de nombre grande", ctx:"En 1994, un año después de perder la final de la Copa Libertadores 1993, el directorio fichó a dos figuras de renombre mundial, seleccionados de Argentina y campeones de la Copa América 1993. Hoy te ofrecen dos veteranos de nombre grande, con sueldos que desordenan la planilla.",
         ops:[
          {t:"Firmarlos", d:"Prensa, estadio lleno y una planilla desordenada.", ef:{plata:-30,prestigio:4,moral:2}, grupos:{hinchada:8,prensa:6,sponsors:4,camarin:-6,directorio:-5}, mem:"firmaste a dos veteranos de nombre grande y se desordenó la planilla", cierra:true},
          {t:"Decir que no", d:"Orden en la planilla; la ilusión se enfría.", ef:{plata:8,prestigio:-2}, grupos:{directorio:5,hinchada:-5,prensa:-3}, mem:"dijiste que no a los veteranos de nombre grande", cierra:true},
          {t:"Uno solo, con sueldo atado a resultados", d:"Un nombre grande con el riesgo repartido.", ef:{plata:-12,prestigio:2}, grupos:{hinchada:3,camarin:-2,directorio:1}, mem:"fichaste a un solo veterano con el sueldo atado a resultados", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- COBRELOA · "Zorros del Desierto", "Loínos", "Mineros", "Naranjas" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Cobreloa (consultado 2026-11-17). Hechos verificados contra el texto de la página
     (scripts/historia/CBL.json); redactado a mano desde los hechos (7.9151). CBL es Cobreloa; Cobresal es COB. */
  CBL:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Cobreloa", consultado:"2026-11-17",
    apodos:["Zorros del Desierto","Loínos","Mineros","Naranjas"],
    hitos:[
      {anio:1977,hito:"Ahora o nunca",txt:"Tras postulaciones rechazadas por la lejanía de Calama, el 7 de enero la ACF aprueba su ingreso a Segunda con 38 votos a favor. Nace sobre el amateur Deportes El Loa, con el apoyo de Codelco."},
      {anio:1978,hito:"Debut y subcampeón",txt:"Debuta en Primera el 5 de marzo en Calama y le gana 4-2 a Colo-Colo. Termina segundo con 49 puntos, cuatro menos que el campeón, Palestino."},
      {anio:1980,hito:"Primer título",txt:"Campeón de Primera por primera vez, tras pelear el título con la Universidad de Chile hasta la última fecha, cuando golea 3-0 a Lota Schwager."},
      {anio:1981,hito:"Final con Flamengo",txt:"Subcampeón de América: pierde la final de la Libertadores con Flamengo en tres partidos (1-2, 1-0 y 0-2 en el desempate de Montevideo)."},
      {anio:1982,hito:"Otra final, otro título",txt:"Pierde la final de la Libertadores con Peñarol (0-0 y 0-1 en el último minuto) y ese año es campeón nacional por segunda vez, al golear 5-0 a Deportes La Serena."},
      {anio:1985,hito:"Récord de localía",txt:"Entre 1980 y 1985 estuvo invicto 91 partidos oficiales de local, un récord en Chile. Se corta el 22 de septiembre con un 2-3 ante Cobresal, y ese año gana su tercera estrella."},
      {anio:1992,hito:"Quinta estrella",txt:"Campeón por quinta vez, con una racha de 26 partidos invicto en la temporada, y le quita a Colo-Colo el tetracampeonato."},
      {anio:2015,hito:"Primer descenso",txt:"El 30 de abril desciende «por secretaría», tras un fallo del Tribunal de Disciplina de la ANFP que le resta tres puntos, después de 38 temporadas en Primera. Sigue una crisis, con dos directivas paralelas."},
      {anio:2022,hito:"A las puertas",txt:"Con 20 triunfos y un 67 % de rendimiento, el ascenso se le escapa en la última fecha y pierde 5-0 en casa el playoff con Deportes Copiapó. En 2018 había perdido otra final con Cobresal."},
      {anio:2023,hito:"Campeón de la B",txt:"El 15 de octubre, en Talca, gana 2-1 a Rangers con un gol en el minuto 96 y vuelve a Primera tras ocho años y medio. Es campeón de la Primera B por primera vez."},
      {anio:2024,hito:"Segundo descenso",txt:"De vuelta en Primera termina 15.º con 31 puntos y 17 derrotas, y desciende por segunda vez en su historia."}
    ],
    arcos:[{
      id:"cbl_h_ahora", t:"Ahora o nunca", desc:"El club nació de una campaña de toda la ciudad y de la plata de la minera. Hoy esa deuda con Calama se cobra.",
      capitulos:[
        {id:"cbl_h_ahora_1", t:"La minera y la camiseta", ctx:"En 1976 Calama y Chuquicamata se movilizaron con el comité «Pro Ingreso al Fútbol Rentado» y Codelco apoyaría íntegramente la iniciativa; en 1977 nació Cobreloa. Hoy una empresa contratista de la minería ofrece un auspicio grande a cambio de que su marca ocupe todo el frente de la camiseta.",
         ops:[
          {t:"Aceptar el auspicio completo", d:"Plata para la temporada; la hinchada lo ve como una venta.", ef:{plata:30,prestigio:-2}, grupos:{sponsors:8,directorio:4,hinchada:-7,comunidad:-3}, mem:"le vendiste todo el frente de la camiseta a una contratista minera", va:"cbl_h_ahora_2"},
          {t:"Rechazarlo", d:"Mantienes la camiseta; la caja se queda corta.", ef:{plata:-8,prestigio:2}, grupos:{hinchada:7,comunidad:4,sponsors:-6}, mem:"rechazaste un auspicio grande para cuidar la camiseta", va:"cbl_h_ahora_2"},
          {t:"Negociar solo una parte del frente", d:"Un espacio para la marca y el resto para el club.", ef:{plata:14}, grupos:{sponsors:3,hinchada:-2,directorio:2}, mem:"negociaste solo una parte del frente de la camiseta", va:"cbl_h_ahora_2"}
         ]},
        {id:"cbl_h_ahora_2", t:"La casa en Calama", ctx:"El Estadio Municipal de Calama, inaugurado en 1952, es de la Municipalidad y no tenía certificación para recibir partidos internacionales de alta convocatoria: la vuelta de la final de la Libertadores de 1982 se jugó en el Estadio Nacional, en Santiago. Hoy una llave de copa internacional te obliga a elegir sede.",
         ops:[
          {t:"Jugarla en Calama igual", d:"Tu gente en tu cancha; la certificación se discute.", ef:{prestigio:-2}, grupos:{hinchada:8,comunidad:4,anfp:-5}, mem:"te empeñaste en jugar la copa en Calama", va:"cbl_h_ahora_3"},
          {t:"Irte a otra ciudad", d:"Cumples la norma; la hinchada se queda sin partido.", ef:{plata:-10,moral:-2,prestigio:1}, grupos:{anfp:4,hinchada:-7,comunidad:-3}, mem:"sacaste la copa de Calama para cumplir la norma", va:"cbl_h_ahora_3"},
          {t:"Pagar las mejoras que piden", d:"El municipio pone la cancha y tú pones la plata.", ef:{plata:-20,prestigio:2,capital:2}, grupos:{anfp:4,comunidad:4,directorio:-4}, mem:"pagaste las mejoras del estadio municipal para poder jugar en casa", va:"cbl_h_ahora_3"}
         ]},
        {id:"cbl_h_ahora_3", t:"Lejos de todo", ctx:"En 1967 Calama volvió a postular al profesionalismo y fue rechazada por la misma razón de siempre: la lejanía con la capital. Hoy el fixture te manda a cuatro viajes largos seguidos y el presupuesto de pasajes no alcanza.",
         ops:[
          {t:"Viajar con el plantel completo", d:"Más cansancio y más gasto, ningún riesgo deportivo.", ef:{plata:-15,moral:2}, grupos:{camarin:4,tecnico:3,directorio:-3}, mem:"viajaste con el plantel completo pese al gasto", cierra:true},
          {t:"Viajar liviano con juveniles", d:"Ahorras; el técnico se queja y el resultado se arriesga.", ef:{plata:10,moral:-2,prestigio:-1}, grupos:{tecnico:-5,camarin:-2,directorio:3,comunidad:2}, mem:"mandaste a los juveniles de viaje para ahorrar", cierra:true},
          {t:"Pedir a la ANFP agrupar los viajes", d:"Calama de nuevo pidiendo permiso.", ef:{prestigio:1,plata:-3}, grupos:{anfp:3,prensa:2,hinchada:-1}, mem:"le pediste a la ANFP que agrupara los viajes de Calama", cierra:true}
         ]}
      ]
    },{
      id:"cbl_h_caida", t:"Caída y regreso", desc:"Un descenso por secretaría, una temporada con cuatro técnicos y un regreso que duró un año.",
      capitulos:[
        {id:"cbl_h_caida_1", t:"El fallo de secretaría", ctx:"El 30 de abril de 2015 Cobreloa descendió por primera vez «por secretaría»: la Segunda Sala del Tribunal de Disciplina de la ANFP le restó tres puntos, tras 38 temporadas en Primera. Hoy el Tribunal abre un expediente por la inscripción de uno de tus jugadores a pocas fechas del final.",
         ops:[
          {t:"Apelar y pelear en la ANFP", d:"Defiendes el cupo; gastas en abogados y quedas marcado.", ef:{plata:-10,prestigio:-1}, grupos:{anfp:-5,prensa:3,hinchada:5,directorio:2}, mem:"peleaste el expediente en la ANFP hasta el final", va:"cbl_h_caida_2"},
          {t:"Sacar al jugador y acatar", d:"Pierdes al jugador, no pierdes puntos.", ef:{moral:-3,prestigio:2}, grupos:{anfp:5,camarin:-4,tecnico:-3}, mem:"sacaste al jugador observado para no perder puntos", va:"cbl_h_caida_2"},
          {t:"Revisar toda la planilla de inscripciones", d:"Cuesta plata y tiempo, pero duermes tranquilo.", ef:{plata:-8,capital:3}, grupos:{anfp:3,directorio:2,camarin:-1}, mem:"revisaste una por una las inscripciones del plantel", va:"cbl_h_caida_2"}
         ]},
        {id:"cbl_h_caida_2", t:"Cuatro técnicos", ctx:"En el torneo 2016-17, ya en la Primera B, Cobreloa tuvo cuatro entrenadores en una sola temporada; uno de ellos duró cuatro fechas. Hoy, tras cuatro partidos sin ganar, el directorio te pide cortar al técnico.",
         ops:[
          {t:"Cortar al técnico", d:"Respuesta rápida; repites el ciclo.", ef:{plata:-8,moral:-3}, grupos:{directorio:5,hinchada:3,tecnico:-6,prensa:2}, mem:"cortaste al técnico a las cuatro fechas", va:"cbl_h_caida_3"},
          {t:"Respaldarlo", d:"Aguantas la presión; si no resulta, es tu cabeza.", ef:{moral:3,prestigio:-1}, grupos:{tecnico:6,camarin:4,hinchada:-5,directorio:-4}, mem:"respaldaste al técnico contra el directorio", va:"cbl_h_caida_3"},
          {t:"Fijarle un plazo de ocho fechas", d:"Das aire, pero con reloj.", ef:{moral:1}, grupos:{tecnico:2,directorio:2,hinchada:-2}, mem:"le pusiste un plazo de ocho fechas al técnico", va:"cbl_h_caida_3"}
         ]},
        {id:"cbl_h_caida_3", t:"El año después de subir", ctx:"En 2023 Cobreloa fue campeón de la Primera B y volvió a Primera tras ocho años y medio; en 2024 terminó 15.º con 31 puntos y volvió a descender. Hoy, recién ascendido, tienes que decidir cuánto gastar en el plantel.",
         ops:[
          {t:"Gastar fuerte en refuerzos", d:"Plantel de Primera; si falla, el hoyo es profundo.", ef:{plata:-30,moral:3,prestigio:3}, grupos:{hinchada:7,tecnico:4,directorio:-6,sponsors:2}, mem:"gastaste fuerte en refuerzos tras el ascenso", cierra:true},
          {t:"Confiar en el plantel campeón", d:"Lealtad con los que subieron; Primera es otro nivel.", ef:{plata:5,moral:4,prestigio:-3}, grupos:{camarin:6,hinchada:2,tecnico:-2,prensa:-4}, mem:"confiaste en el plantel que subió a Primera", cierra:true},
          {t:"Armar un plantel mixto", d:"Unos cuantos refuerzos y la base campeona.", ef:{plata:-14,moral:2,capital:2}, grupos:{tecnico:3,camarin:2,directorio:-2}, mem:"armaste un plantel mixto con la base que ascendió", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- SANTIAGO WANDERERS · "Decano", "Caturros", "Porteños" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Santiago_Wanderers (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/SW.json); redactado a mano desde los hechos. */
  SW:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Santiago_Wanderers", consultado:"2026-12-22",
    apodos:["Decano","Caturros","Porteños","Panzers"],
    hitos:[
      {anio:1892,hito:"Nace el Decano",txt:"El 15 de agosto, según su estatuto, se funda en el Barrio Puerto de Valparaíso. No hay documentos oficiales que avalen la fecha: hay investigadores que la sitúan entre 1895 y 1896."},
      {anio:1908,hito:"El verde",txt:"Llegan desde Europa camisetas verdes que quedan como definitivas. Una versión las atribuye a la deuda de un marinero británico con un hotel ligado al club."},
      {anio:1942,hito:"Bicampeón porteño",txt:"Gana en 1941 y 1942 la Asociación Porteña de Fútbol Profesional, una liga profesional con sede en Valparaíso, paralela a la de Santiago."},
      {anio:1958,hito:"Primer título",txt:"El 30 de noviembre empata 2-2 con O'Higgins en la última fecha y es campeón de la Asociación Central por primera vez."},
      {anio:1968,hito:"Los Panzers",txt:"Segundo título de Primera, sellado en la última fecha con un empate ante Audax. El plantel queda en la historia como «Los Panzers»."},
      {anio:1977,hito:"Primer descenso",txt:"Cae a Segunda tras 34 temporadas consecutivas en Primera. La gana en 1978 y vuelve a bajar en 1980."},
      {anio:1992,hito:"El salvavidas de los micros",txt:"En su centenario, con riesgo de bajar a Tercera y en grave crisis, un grupo de socios busca al empresariado autobusero. Un empresario microbusero asume y el club se salva."},
      {anio:2001,hito:"Campeón tras 33 años",txt:"En la última fecha le gana 4-2 a Audax Italiano en el Estadio Nacional, ante 50.000 personas llegadas en su mayoría desde Valparaíso."},
      {anio:2007,hito:"Patrimonio de Valparaíso",txt:"El 11 de enero es nombrado «Patrimonio Intangible de Valparaíso». Ese año, en crisis, termina bajando a Primera B."},
      {anio:2017,hito:"Copa y descenso",txt:"Gana la Copa Chile (3-1 a la U) y el mismo año baja en la promoción. Juega la Libertadores 2018 desde la Primera B, algo inédito en Chile."},
      {anio:2021,hito:"De vuelta a la B",txt:"Tras ascender en 2019, pierde casi toda la primera rueda, suma dos puntos en ella y no alcanza a salvarse: el 9 de noviembre queda sin opciones."}
    ],
    arcos:[{
      id:"sw_h_puerto", t:"El Decano del puerto", desc:"Se llama Santiago y es de Valparaíso. La camiseta, la sede y la cancha también tienen historia.",
      capitulos:[
        {id:"sw_h_puerto_1", t:"Santiago o Valparaíso", ctx:"Los fundadores de 1892 antepusieron «Santiago» para diferenciarse del Valparaíso Wanderers, y en 2007 el club fue nombrado Patrimonio Intangible de Valparaíso. Ha habido iniciativas para cambiar el nombre, con gran rechazo de parte de la afición y la dirigencia. Hoy un auspiciador regional pone plata si el club pasa a llamarse Valparaíso Wanderers.",
         ops:[
          {t:"Defender el nombre Santiago", d:"El nombre no se vende, aunque la caja lo sienta.", ef:{plata:-8,prestigio:2}, grupos:{hinchada:7,socios:4,sponsors:-7}, mem:"te negaste a cambiarle el nombre al Decano", va:"sw_h_puerto_2"},
          {t:"Someterlo a voto de los socios", d:"Deciden ellos; la pelea queda adentro por semanas.", ef:{moral:-2,prestigio:1}, grupos:{socios:8,hinchada:-3,directorio:-3}, mem:"pusiste a votación el nombre del club", va:"sw_h_puerto_2"},
          {t:"Empujar el cambio", d:"Entra plata y se rompe algo con tu gente.", ef:{plata:25,prestigio:-4}, grupos:{sponsors:8,comunidad:2,hinchada:-10,socios:-6}, mem:"quisiste cambiar el nombre de Santiago Wanderers por plata", va:"sw_h_puerto_2"}
         ]},
        {id:"sw_h_puerto_2", t:"La Casa Ballivián", ctx:"La sede social, la Casa Ballivián, fue construida en 1924 y el club la compró en 1997 en 120 millones de pesos. Tras la concesión del fútbol ya hubo rumores de venta que se descartaron. Hoy la mantención es cara y llega una oferta por la casa.",
         ops:[
          {t:"Vender la casa", d:"Caja al tiro; el puerto pierde un lugar.", ef:{plata:30,prestigio:-3,capital:-3}, grupos:{directorio:4,socios:-9,comunidad:-6}, mem:"vendiste la Casa Ballivián", va:"sw_h_puerto_3"},
          {t:"Restaurarla y abrirla al barrio", d:"Gastas en ladrillos, no en delanteros.", ef:{plata:-18,prestigio:2,capital:3}, grupos:{socios:6,comunidad:8,tecnico:-4}, mem:"restauraste la Casa Ballivián y la abriste al barrio", va:"sw_h_puerto_3"},
          {t:"Arrendar un piso para mantenerla", d:"La casa se paga sola, a medias.", ef:{plata:8}, grupos:{directorio:3,socios:-3,comunidad:-1}, mem:"arrendaste parte de la Casa Ballivián para sostenerla", va:"sw_h_puerto_3"}
         ]},
        {id:"sw_h_puerto_3", t:"Sin Playa Ancha", ctx:"En 1962 y en 1978 Playa Ancha no estuvo disponible y Wanderers tuvo que jugar en Sausalito, el estadio del rival, en Viña. Hoy te avisan que el Elías Figueroa, propiedad del Instituto Nacional de Deportes, se cierra justo para un partido grande.",
         ops:[
          {t:"Jugar en Sausalito", d:"Cancha buena y cerca; es la casa de Everton.", ef:{plata:6,moral:-2}, grupos:{anfp:3,directorio:2,hinchada:-6}, mem:"llevaste al Decano a jugar a la casa de Everton", cierra:true},
          {t:"Pelear con el Instituto por tu cancha", d:"El puerto hace ruido y tú quedas al medio.", ef:{prestigio:1,plata:-5}, grupos:{hinchada:7,comunidad:3,anfp:-6}, mem:"peleaste para que Playa Ancha no se cerrara", cierra:true},
          {t:"Irte a otra ciudad", d:"Ni Viña ni pelea: tu gente viaja lejos.", ef:{plata:-10,moral:-1,prestigio:1}, grupos:{hinchada:-4,comunidad:-3,sponsors:3}, mem:"sacaste el partido grande a otra ciudad para no jugar en Viña", cierra:true}
         ]}
      ]
    },{
      id:"sw_h_caja", t:"Plata del puerto", desc:"Jugadores en cooperativa, microbuseros al rescate y un accionista que pidió que le devolvieran la plata.",
      capitulos:[
        {id:"sw_h_caja_1", t:"No alcanza para los sueldos", ctx:"En los años 80, después del descenso de 1984, los problemas económicos fueron tales que los jugadores armaron una cooperativa para pagar los sueldos y pasaron a ser dueños del club. Hoy el mes no cierra y el camarín lo sabe.",
         ops:[
          {t:"Dar al plantel un porcentaje de la taquilla", d:"Juegan por lo suyo; la caja pierde control.", ef:{plata:-6,moral:4}, grupos:{camarin:8,directorio:-5,hinchada:2}, mem:"compartiste la taquilla con el plantel para pasar el mes", va:"sw_h_caja_2"},
          {t:"Pedir un préstamo y pagar todo", d:"Se paga hoy, se cobra con intereses.", ef:{plata:-14,moral:2,capital:-2}, grupos:{camarin:4,directorio:-4,socios:-2}, mem:"te endeudaste para pagar los sueldos", va:"sw_h_caja_2"},
          {t:"Atrasar y prometer", d:"Ganas tiempo y pierdes la palabra.", ef:{plata:10,moral:-6,prestigio:-2}, grupos:{camarin:-9,prensa:-4,directorio:3}, mem:"atrasaste los sueldos con una promesa", va:"sw_h_caja_2"}
         ]},
        {id:"sw_h_caja_2", t:"Los del transporte", ctx:"En 1992, al borde de Tercera, un grupo de socios fue a buscar respaldo al empresariado autobusero de la V Región; en octubre un microbusero tomó el mando y el club se salvó. Hoy un grupo de empresarios locales ofrece rescatar la temporada a cambio del control.",
         ops:[
          {t:"Entregarles el control", d:"Se salva el año; mandan ellos.", ef:{plata:28,prestigio:-1}, grupos:{directorio:-7,socios:-6,hinchada:4,sponsors:4}, mem:"entregaste el control a empresarios locales para salvar la temporada", va:"sw_h_caja_3"},
          {t:"Aceptar plata sin ceder el mando", d:"Ponen menos y miran con desconfianza.", ef:{plata:10}, grupos:{socios:4,directorio:2,sponsors:-4}, mem:"aceptaste plata local sin entregar el mando", va:"sw_h_caja_3"},
          {t:"Hacer una campaña de socios", d:"El puerto pone lo que puede.", ef:{plata:6,moral:-2,capital:2}, grupos:{socios:8,comunidad:6,tecnico:-4}, mem:"saliste a buscar socios antes que un dueño", va:"sw_h_caja_3"}
         ]},
        {id:"sw_h_caja_3", t:"Que me devuelvan la plata", ctx:"En la temporada 2016-17 el principal accionista dejó de apoyar al club y pidió que le devolvieran mil millones de pesos. Hoy tu mayor aportante avisa que se va y quiere cobrar lo que puso.",
         ops:[
          {t:"Pagarle vendiendo jugadores", d:"Cierras la deuda; el equipo queda en los huesos.", ef:{plata:8,moral:-6,prestigio:-3}, grupos:{directorio:5,camarin:-7,hinchada:-8}, mem:"desarmaste el plantel para devolverle la plata al accionista", cierra:true},
          {t:"Negociar cuotas largas", d:"Alivio hoy, hipoteca mañana.", ef:{plata:-12,capital:-1,moral:1}, grupos:{directorio:-3,camarin:2,prensa:-3}, mem:"firmaste cuotas largas con el accionista que se iba", cierra:true},
          {t:"Buscar quién lo reemplace", d:"Sales a la calle a pedir, con la crisis a la vista.", ef:{plata:12,prestigio:-2}, grupos:{sponsors:5,prensa:-4,socios:-3}, mem:"saliste a buscar otro aportante en plena crisis", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- UNIÓN ESPAÑOLA · "La Furia", "El Rojo", "Hispanos" ----------
     Fuente: https://es.wikipedia.org/wiki/Unión_Española (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/UES.json); redactado a mano desde los hechos. */
  UES:{
    fuente:"https://es.wikipedia.org/wiki/Unión_Española", consultado:"2026-12-22",
    apodos:["La Furia","El Rojo","Hispanos"],
    hitos:[
      {anio:1897,hito:"El Centro Español",txt:"El 18 de mayo, inmigrantes y descendientes de españoles fundan el Centro Español de Instrucción y Recreación. En 1934 el club toma el nombre de Unión Española."},
      {anio:1923,hito:"Santa Laura",txt:"El 10 de mayo se inaugura el estadio, hoy el recinto de fútbol profesional más antiguo del país y apodado la «catedral del fútbol chileno»."},
      {anio:1939,hito:"La guerra de España",txt:"Para no herir susceptibilidades por la guerra civil española juega un solo partido como «Central» y entra en receso. Otros clubes se llevan casi todo el plantel."},
      {anio:1943,hito:"Primer título",txt:"Tres años después de armar un equipo de juveniles que terminó último, suma dos futbolistas experimentados y es campeón por primera vez."},
      {anio:1975,hito:"Final de Libertadores",txt:"Campeón nacional y subcampeón de América: pierde la final en tres partidos con Independiente de Argentina."},
      {anio:1997,hito:"Descenso en el centenario",txt:"El 20 de diciembre, al perder 2-0 con Antofagasta, baja por primera vez. Vuelve como campeón de la Primera B en 1999."},
      {anio:2007,hito:"Quiebra",txt:"El 4 de abril se declara la quiebra de la Corporación. En 2008 un empresario español toma los derechos del club y la concesión del estadio por 30 años."},
      {anio:2008,hito:"Milagro de Santa Laura",txt:"En la vuelta de la Liguilla de Promoción va perdiendo 0-3 en casa con Deportes Puerto Montt y empata 3-3: se queda en Primera."},
      {anio:2010,hito:"Se demuele la sede",txt:"La sede de Carmen 110, inaugurada en 1962, fue hipotecada, quedó abandonada y saqueada, y se demuele para construir departamentos."},
      {anio:2013,hito:"Séptima estrella",txt:"Campeón del torneo de Transición y luego de la primera Supercopa de Chile, meses después de perder por penales la final con Huachipato."},
      {anio:2025,hito:"Segundo descenso",txt:"Juega gran parte de la primera rueda fuera de Santa Laura por el cambio de luminarias y baja por segunda vez en su historia, la primera en 28 años."}
    ],
    arcos:[{
      id:"ues_h_catedral", t:"La catedral", desc:"Un estadio propio, una sede que se perdió y una hinchada que no olvida quién decidió.",
      capitulos:[
        {id:"ues_h_catedral_1", t:"Obras en Santa Laura", ctx:"En 2025 una inversión en nuevas luminarias obligó a jugar gran parte de la primera rueda fuera de Santa Laura, y el año terminó en descenso. Hoy hay otra obra necesaria en el estadio y el calendario no se mueve.",
         ops:[
          {t:"Hacer la obra ahora y salir de casa", d:"El estadio queda bien; el equipo, de allegado.", ef:{plata:-18,moral:-4,capital:3}, grupos:{directorio:3,hinchada:-6,tecnico:-4}, mem:"sacaste al equipo de Santa Laura para hacer las obras", va:"ues_h_catedral_2"},
          {t:"Dejarla para el receso", d:"Juegas en casa con el recinto a mal traer.", ef:{moral:2,prestigio:-2}, grupos:{hinchada:5,anfp:-5,sponsors:-3}, mem:"postergaste las obras para no salir de Santa Laura", va:"ues_h_catedral_2"},
          {t:"Obra de noche, pagando recargo", d:"Ni te vas ni esperas: pagas.", ef:{plata:-26,prestigio:2}, grupos:{hinchada:4,comunidad:-4,directorio:-6}, mem:"pagaste un recargo para hacer las obras sin dejar Santa Laura", va:"ues_h_catedral_2"}
         ]},
        {id:"ues_h_catedral_2", t:"Lo que se hipoteca", ctx:"La sede de Carmen 110 se inauguró en 1962; con la crisis fue embargada, hipotecada a un banco y en 2010 demolida para levantar departamentos. Hoy un banco ofrece crédito grande si pones un bien del club en garantía.",
         ops:[
          {t:"Poner el bien en garantía", d:"Plata para competir; el patrimonio en juego.", ef:{plata:30,capital:-3}, grupos:{tecnico:5,directorio:2,socios:-8}, mem:"pusiste patrimonio del club en garantía de un crédito", va:"ues_h_catedral_3"},
          {t:"No hipotecar nada", d:"Plantel más corto, casa intacta.", ef:{plata:-6,moral:-3,prestigio:1}, grupos:{socios:7,hinchada:3,tecnico:-6}, mem:"te negaste a hipotecar el patrimonio de Unión", va:"ues_h_catedral_3"},
          {t:"Crédito chico sin garantía", d:"Poca plata y cara.", ef:{plata:10,prestigio:-1}, grupos:{directorio:-2,tecnico:-2,socios:2}, mem:"preferiste un crédito chico y caro antes que arriesgar un bien", va:"ues_h_catedral_3"}
         ]},
        {id:"ues_h_catedral_3", t:"Los de la galería", ctx:"El fútbol se maneja como sociedad anónima desde 2005 y la hinchada ha mantenido una postura crítica hacia ella. La barra Furia Roja, de la galería Honorino Landa, impulsa además recuperar la identidad del barrio de Independencia. Hoy te piden una mesa de trabajo con voz en las decisiones.",
         ops:[
          {t:"Abrir la mesa", d:"Escuchas; después tienes que cumplir.", ef:{moral:3,plata:-3}, grupos:{hinchada:9,comunidad:5,directorio:-7}, mem:"abriste una mesa de trabajo con la Furia Roja", cierra:true},
          {t:"Solo actividades de barrio", d:"Cancha y talleres sí, decisiones no.", ef:{plata:-6,prestigio:1}, grupos:{comunidad:7,hinchada:-2,directorio:-1}, mem:"apoyaste a la barra en el barrio sin darle voto", cierra:true},
          {t:"Cerrar la puerta", d:"El club se maneja arriba.", ef:{moral:-4,prestigio:-1}, grupos:{directorio:6,sponsors:3,hinchada:-9}, mem:"le cerraste la puerta a la galería", cierra:true}
         ]}
      ]
    },{
      id:"ues_h_colonia", t:"La colonia y el barrio", desc:"Nació como centro de inmigrantes españoles. Hoy tiene que decidir para quién juega y con quién se levanta.",
      capitulos:[
        {id:"ues_h_colonia_1", t:"La fiesta de la colonia", ctx:"El club nació en 1897 como centro de inmigrantes españoles y sus colores aluden a la bandera de España; hasta 2008, para votar por presidente había que ser español o hijo de españoles. Hoy socios antiguos piden una temporada centrada en la herencia española.",
         ops:[
          {t:"Volcar el año a la herencia", d:"La colonia responde; el barrio mira de lejos.", ef:{plata:15,prestigio:1}, grupos:{socios:8,sponsors:5,comunidad:-6}, mem:"dedicaste la temporada a la herencia española", va:"ues_h_colonia_2"},
          {t:"Volcar el año al barrio", d:"Independencia entra; parte de la colonia se siente fuera.", ef:{plata:-8,moral:2}, grupos:{comunidad:9,hinchada:5,socios:-6}, mem:"abriste el club al barrio de Independencia", va:"ues_h_colonia_2"},
          {t:"Juntar las dos cosas", d:"Más actividades, más cuenta.", ef:{plata:-10,prestigio:1}, grupos:{socios:2,comunidad:3,directorio:-4}, mem:"quisiste que la colonia y el barrio celebraran juntos", va:"ues_h_colonia_2"}
         ]},
        {id:"ues_h_colonia_2", t:"Los pollos de hoy", ctx:"En 1940, con el plantel desmantelado, Unión armó un equipo de juveniles, «los pollos», que terminó último; en 1943, con dos experimentados, fue campeón. Hoy hay que rehacer el plantel y la caja es corta.",
         ops:[
          {t:"Apostar por los juveniles", d:"Barato y propio; se van a comer goleadas.", ef:{plata:12,prestigio:-3,capital:3}, grupos:{comunidad:5,hinchada:-5,camarin:-3}, mem:"armaste el plantel con los pollos de la casa", va:"ues_h_colonia_3"},
          {t:"Fichar experiencia", d:"Resultado antes; los chicos miran.", ef:{plata:-22,moral:3,prestigio:2}, grupos:{camarin:4,hinchada:6,directorio:-6}, mem:"gastaste en experiencia y dejaste esperando a los juveniles", va:"ues_h_colonia_3"},
          {t:"Juveniles con dos referentes", d:"La receta de 1943, sin garantías.", ef:{plata:-8,moral:2}, grupos:{camarin:3,tecnico:3,directorio:-2}, mem:"rodeaste a los juveniles con dos referentes", va:"ues_h_colonia_3"}
         ]},
        {id:"ues_h_colonia_3", t:"El clásico de colonias", ctx:"Unión y Audax Italiano juegan el clásico de colonias desde los años 20, y la final de la Liguilla Pre-Libertadores 2010 la ganó Unión. Hoy la televisión ofrece plata por llevar el clásico a un horario de día de semana.",
         ops:[
          {t:"Aceptar el horario", d:"Plata segura y galerías a medio llenar.", ef:{plata:20,moral:-2}, grupos:{sponsors:7,hinchada:-7,comunidad:-3}, mem:"vendiste el horario del clásico de colonias", cierra:true},
          {t:"Exigir fin de semana", d:"Tu gente puede ir; la tele pasa la cuenta.", ef:{plata:-8,moral:3}, grupos:{hinchada:7,comunidad:3,anfp:-4}, mem:"defendiste el clásico de colonias en fin de semana", cierra:true},
          {t:"Aceptar y rebajar el costo a socios", d:"Compensas la hora con plata tuya.", ef:{plata:8}, grupos:{socios:5,hinchada:-2,directorio:-3}, mem:"cambiaste la hora del clásico y compensaste a los socios", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- EVERTON · "Ruleteros", "Oro y Cielo" ----------
     Fuente: https://es.wikipedia.org/wiki/Everton_de_Viña_del_Mar (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/EVE.json); redactado a mano desde los hechos. */
  EVE:{
    fuente:"https://es.wikipedia.org/wiki/Everton_de_Viña_del_Mar", consultado:"2026-12-22",
    apodos:["Ruleteros","Oro y Cielo","Guata Amarilla"],
    hitos:[
      {anio:1909,hito:"Nace en el cerro Alegre",txt:"El 24 de junio un grupo de adolescentes funda el Everton Football Club en Valparaíso, en honor al Everton de Liverpool, que estaba de gira por Argentina."},
      {anio:1943,hito:"Se muda a Viña",txt:"El 3 de julio la Asociación Porteña autoriza el traslado a Viña del Mar. Al año siguiente se incorpora a la Asociación Central."},
      {anio:1949,hito:"Los ruleteros",txt:"Compra sede y amplía el estadio con bonos entre los socios. El Casino de Viña del Mar lo apadrina con el 0,03 % de sus ingresos: de ahí el apodo."},
      {anio:1950,hito:"Campeón fuera de Santiago",txt:"Con muchos jugadores formados en casa le gana 1-0 el desempate a Unión Española: primer equipo no capitalino en ser campeón nacional. Repite en 1952."},
      {anio:1972,hito:"Primer descenso",txt:"Con problemas administrativos insostenibles y solo siete triunfos en 34 partidos, baja por primera vez. Vuelve en 1974."},
      {anio:1976,hito:"Tercera estrella",txt:"Iguala en puntos con Unión Española y gana el título en dos partidos de definición: 0-0 y 3-1."},
      {anio:1984,hito:"Copa Chile",txt:"Con Fernando Riera en la banca gana la Copa Chile, 3-0 a Universidad Católica."},
      {anio:2008,hito:"Cuarta estrella",txt:"Pierde 0-2 la ida de la final con Colo-Colo y gana 3-0 en Viña: campeón del Apertura y fin del pentacampeonato albo."},
      {anio:2015,hito:"Casa nueva, sede subastada",txt:"El 3 de junio reabre Sausalito, demolido y reconstruido. A fines de año la histórica sede de Viana se subasta por malos negocios de la dirigencia."},
      {anio:2016,hito:"Llega el Grupo Pachuca",txt:"El grupo mexicano compra el 80 % de las acciones; en 2019 se queda con la totalidad del club."},
      {anio:2024,hito:"Patrimonio y sede",txt:"El 1 de julio es declarado Patrimonio Intangible de la ciudad, y la Corporación consigue nuevamente una sede, frente a la plaza México."},
      {anio:2025,hito:"Salvado",txt:"Con tres entrenadores en la temporada, se salva del descenso y termina 14.º."}
    ],
    arcos:[{
      id:"eve_h_jardin", t:"La Ciudad Jardín y los dueños de fuera", desc:"Un club de Viña con propietarios mexicanos, una sede que se remató y un estadio municipal.",
      capitulos:[
        {id:"eve_h_jardin_1", t:"El modelo que viene de México", ctx:"En 2016 el Grupo Pachuca compró el 80 % del club y en 2019 el total; su plan era traer su modelo social, deportivo y comercial. Hoy la casa matriz manda a implementar su manual completo y la gente de Viña pide que se respete lo propio.",
         ops:[
          {t:"Aplicar el manual completo", d:"Orden y respaldo; Viña pone la mirada de reojo.", ef:{plata:18,prestigio:1}, grupos:{directorio:8,hinchada:-6,comunidad:-5}, mem:"aplicaste en Everton el manual de la casa matriz", va:"eve_h_jardin_2"},
          {t:"Defender lo viñamarino", d:"Te ganas la galería y una llamada desde México.", ef:{plata:-10,moral:2}, grupos:{hinchada:8,comunidad:5,directorio:-8}, mem:"defendiste la forma de ser de Viña frente a los dueños", va:"eve_h_jardin_2"},
          {t:"Adaptar el manual a la ciudad", d:"Más lento y más caro que copiar.", ef:{plata:-5,prestigio:1}, grupos:{comunidad:3,directorio:-2,tecnico:2}, mem:"adaptaste el modelo de los dueños a la ciudad", va:"eve_h_jardin_2"}
         ]},
        {id:"eve_h_jardin_2", t:"La sede que se remató", ctx:"A fines de 2015 la sede de calle Viana fue subastada por malos negocios de los dirigentes; recién a mediados de 2024 la Corporación volvió a tener casa, frente a la plaza México. Hoy te proponen ceder esas oficinas a un auspiciador a cambio de plata.",
         ops:[
          {t:"Ceder las oficinas", d:"Plata fresca; los socios, otra vez sin techo.", ef:{plata:22,prestigio:-2}, grupos:{sponsors:7,socios:-9,comunidad:-4}, mem:"cediste la sede recuperada a un auspiciador", va:"eve_h_jardin_3"},
          {t:"Dejarla para los socios", d:"La casa no se toca; la caja sigue corta.", ef:{plata:-6,capital:2}, grupos:{socios:8,comunidad:4,sponsors:-5}, mem:"cuidaste la sede que costó tantos años recuperar", va:"eve_h_jardin_3"},
          {t:"Compartirla en días hábiles", d:"La casa sigue, con visitas pagadas.", ef:{plata:9}, grupos:{sponsors:3,socios:-3,directorio:2}, mem:"compartiste la sede con un auspiciador", va:"eve_h_jardin_3"}
         ]},
        {id:"eve_h_jardin_3", t:"Sausalito no es tuyo", ctx:"Sausalito es de la Municipalidad de Viña; para la Copa América 2015 fue demolido y vuelto a levantar, y Everton estuvo casi tres años sin su casa. Hoy el municipio pide el estadio para un evento grande en plena fecha de local.",
         ops:[
          {t:"Prestarlo y salir a otra cancha", d:"El municipio agradece; tu gente viaja o no va.", ef:{plata:6,moral:-3}, grupos:{comunidad:4,hinchada:-7,tecnico:-3}, mem:"le prestaste Sausalito al municipio y sacaste al equipo de Viña", cierra:true},
          {t:"Pelear tu fecha", d:"Juegas en casa y quedas mal con el dueño.", ef:{moral:3,prestigio:-1}, grupos:{hinchada:7,comunidad:-6,directorio:-3}, mem:"peleaste con el municipio por tu fecha en Sausalito", cierra:true},
          {t:"Pedir a la ANFP cambiar el día", d:"Todos ceden algo y alguien queda debiendo.", ef:{plata:-6,prestigio:1}, grupos:{anfp:-4,comunidad:3,sponsors:-2,hinchada:2}, mem:"reprogramaste el partido para que cupiera todo en Sausalito", cierra:true}
         ]}
      ]
    },{
      id:"eve_h_ruleta", t:"La ruleta", desc:"El apodo salió del Casino, los primeros títulos salieron de la casa y en 2025 se probaron tres entrenadores.",
      capitulos:[
        {id:"eve_h_ruleta_1", t:"La casa apuesta", ctx:"En 1949 el Casino de Viña del Mar apadrinó al club con el 0,03 % de sus ingresos, y de ahí viene «ruleteros». Hoy una casa de apuestas ofrece el auspicio más grande del año y quiere su nombre en la camiseta.",
         ops:[
          {t:"Firmar", d:"Caja llena; parte de tu gente no quiere ver eso en el pecho.", ef:{plata:30,prestigio:-3}, grupos:{sponsors:8,directorio:5,comunidad:-8}, mem:"pusiste una casa de apuestas en la camiseta ruletera", va:"eve_h_ruleta_2"},
          {t:"Rechazar", d:"La camiseta queda limpia y el presupuesto, flaco.", ef:{plata:-12,prestigio:2}, grupos:{comunidad:7,hinchada:2,directorio:-6}, mem:"rechazaste el auspicio de las apuestas", va:"eve_h_ruleta_2"},
          {t:"Firmar sin ir en la camiseta", d:"Carteles sí, pecho no: pagan menos.", ef:{plata:12}, grupos:{sponsors:2,comunidad:-3,directorio:1}, mem:"aceptaste las apuestas solo en los carteles", va:"eve_h_ruleta_2"}
         ]},
        {id:"eve_h_ruleta_2", t:"Los de la casa", ctx:"En 1950 Everton prefirió fortalecer sus inferiores antes que traer extranjeros, y fue el primer campeón de fuera de Santiago. Hoy el técnico pide tres refuerzos y en la cantera hay uno que empuja por cada puesto.",
         ops:[
          {t:"Subir a los canteranos", d:"Crecen jugando; los puntos sufren.", ef:{plata:10,prestigio:-2,capital:3}, grupos:{comunidad:5,hinchada:2,tecnico:-7}, mem:"le diste la camiseta a la cantera en vez de reforzar", va:"eve_h_ruleta_3"},
          {t:"Traer los tres refuerzos", d:"El técnico sonríe; los juveniles miran desde la banca.", ef:{plata:-24,moral:2,prestigio:2}, grupos:{tecnico:8,camarin:-4,comunidad:-3}, mem:"trajiste los tres refuerzos y sentaste a la cantera", va:"eve_h_ruleta_3"},
          {t:"Un refuerzo y dos de la casa", d:"Nadie queda del todo conforme.", ef:{plata:-8,moral:1}, grupos:{tecnico:-2,comunidad:3,hinchada:1}, mem:"mezclaste un refuerzo con dos canteranos", va:"eve_h_ruleta_3"}
         ]},
        {id:"eve_h_ruleta_3", t:"El tercer entrenador", ctx:"En 2025 Everton tuvo tres entrenadores en una sola temporada y se salvó del descenso terminando 14.º. Hoy el equipo vuelve a hundirse y el directorio quiere otro cambio.",
         ops:[
          {t:"Cambiar de técnico", d:"Golpe de efecto y finiquito.", ef:{plata:-14,moral:3}, grupos:{directorio:6,tecnico:-8,prensa:3}, mem:"cambiaste de técnico para zafar del fondo", cierra:true},
          {t:"Sostener el proceso", d:"Si sale mal, la cuenta es tuya.", ef:{moral:-2,prestigio:2}, grupos:{camarin:4,tecnico:7,directorio:-7,hinchada:-4}, mem:"sostuviste al técnico cuando pedían su cabeza", cierra:true},
          {t:"Reforzar al cuerpo técnico", d:"Más gente, más sueldos, un jefe molesto.", ef:{plata:-9,capital:1}, grupos:{camarin:2,tecnico:-3,directorio:2}, mem:"le sumaste gente al cuerpo técnico en vez de echarlo", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- PALESTINO · "Árabes", "Tino-Tino" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_Palestino (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/PAL.json); redactado a mano desde los hechos. Identidad y política: solo lo que dice la fuente, sin opinar. */
  PAL:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_Palestino", consultado:"2026-12-22",
    apodos:["Árabes","Tino-Tino","Baisanos"],
    hitos:[
      {anio:1920,hito:"La colonia funda su club",txt:"El 20 de agosto miembros de la colonia palestina en Chile fundan el Palestina Football Club. En 1941 nace formalmente el Club Deportivo Palestino."},
      {anio:1952,hito:"Entra y asciende",txt:"Se incorpora a la nueva Segunda División y la gana esa misma temporada, 4-2 en penales a Rangers."},
      {anio:1955,hito:"Primera estrella",txt:"Campeón de Primera con nueve puntos de ventaja. Por lo que gastó en refuerzos, la prensa los llama los «millonarios»."},
      {anio:1970,hito:"Primer descenso",txt:"Pierde una definición con Unión La Calera y baja. Vuelve como campeón de Segunda en 1972 y estrena los «Martes de Palestino» en Santa Laura."},
      {anio:1978,hito:"Segunda estrella",txt:"Campeón tras ganarle 3-1 a Colo-Colo, con Elías Figueroa. Venía de 44 partidos invicto en torneos nacionales, récord del fútbol chileno."},
      {anio:1988,hito:"La Cisterna",txt:"Consigue en comodato el estadio municipal y lo reconstruye casi por completo. Ese mismo año termina último y desciende por segunda vez."},
      {anio:2003,hito:"Una carta desde Ramala",txt:"En plena crisis financiera, el líder palestino Yasser Arafat envía una carta a La Cisterna pidiendo apoyo para que el club no desaparezca."},
      {anio:2014,hito:"El mapa en la camiseta",txt:"El número 1 pasa a ser el mapa de Palestina previo a 1948. Hay críticas y la ANFP multa y obliga a cambiarlo; el club lleva la silueta al pecho."},
      {anio:2016,hito:"Gira a Palestina",txt:"Gana 2-1 de visita a Flamengo por la Sudamericana y en diciembre el plantel viaja a Palestina: amistosos y clínicas en campos de refugiados."},
      {anio:2018,hito:"Copa Chile",txt:"Campeón invicto, 4-2 en el global a Audax Italiano: su primer título oficial en cuatro décadas."}
    ],
    arcos:[{
      id:"pal_h_pecho", t:"Lo que se lleva en el pecho", desc:"Los colores de una bandera, una camiseta que fue sancionada y un plantel que ha viajado a Palestina.",
      capitulos:[
        {id:"pal_h_pecho_1", t:"El diseño de este año", ctx:"En 2014 el club reemplazó el número 1 por el mapa de Palestina previo a 1948: agrupaciones judías lo consideraron una incitación política, la ANFP multó y obligó a rediseñar; el club lo defendió como identidad. Hoy llega un diseño que puede traer otro expediente.",
         ops:[
          {t:"Presentarlo tal cual", d:"La colectividad lo siente suyo; el Tribunal puede pasar la cuenta.", ef:{plata:-8,prestigio:1}, grupos:{comunidad:8,socios:5,anfp:-9,sponsors:-3}, mem:"sacaste la camiseta aunque podía costar una sanción", va:"pal_h_pecho_2"},
          {t:"Consultarlo antes con la ANFP", d:"Sin sorpresas y con tijera ajena.", ef:{moral:-1}, grupos:{anfp:6,comunidad:-4,prensa:2}, mem:"llevaste el diseño a la ANFP antes de estrenarlo", va:"pal_h_pecho_2"},
          {t:"Buscar otro símbolo de la cultura", d:"Dice lo tuyo de otra forma; a algunos les parece poco.", ef:{plata:12}, grupos:{comunidad:2,socios:-4,sponsors:3}, mem:"buscaste otro símbolo para la camiseta", va:"pal_h_pecho_2"}
         ]},
        {id:"pal_h_pecho_2", t:"La invitación a viajar", ctx:"En diciembre de 2016 el plantel, con cuerpo técnico y dirigentes, hizo una gira por Palestina con amistosos y clínicas en campos de refugiados. Hoy llega otra invitación y choca con la pretemporada.",
         ops:[
          {t:"Viajar con todo el plantel", d:"Un viaje que marca; las piernas llegan tarde.", ef:{plata:-16,moral:3}, grupos:{comunidad:9,socios:4,tecnico:-8}, mem:"llevaste al plantel completo a Palestina", va:"pal_h_pecho_3"},
          {t:"Mandar una delegación juvenil", d:"Se cumple sin mover al primer equipo.", ef:{plata:-7,capital:2}, grupos:{comunidad:3,tecnico:3,socios:-2}, mem:"mandaste a los juveniles a la gira", va:"pal_h_pecho_3"},
          {t:"Quedarte a preparar el torneo", d:"El fútbol primero; la colectividad toma nota.", ef:{plata:4,moral:1}, grupos:{tecnico:6,comunidad:-7,socios:-4}, mem:"dejaste pasar la invitación para hacer pretemporada", va:"pal_h_pecho_3"}
         ]},
        {id:"pal_h_pecho_3", t:"Un partido por la hermandad", ctx:"En enero de 2016 Palestino recibió en La Cisterna al Ahli Al-Khaleel, campeón de la liga palestina, en el «Partido por la Hermandad». Hoy se puede repetir, pero cae en una semana con dos fechas del torneo.",
         ops:[
          {t:"Jugarlo con titulares", d:"Fiesta grande y piernas pesadas el fin de semana.", ef:{plata:10,moral:-3}, grupos:{comunidad:8,hinchada:4,tecnico:-6}, mem:"jugaste con titulares el partido por la hermandad", cierra:true},
          {t:"Jugarlo con suplentes", d:"Se cumple; el visitante esperaba más.", ef:{plata:3}, grupos:{comunidad:3,tecnico:2,socios:-3}, mem:"recibiste a la visita con un equipo alternativo", cierra:true},
          {t:"Aplazarlo para otro año", d:"Cuidas los puntos y enfrías un lazo.", ef:{moral:2,prestigio:-1}, grupos:{camarin:3,comunidad:-7,sponsors:-2}, mem:"aplazaste el partido por la hermandad", cierra:true}
         ]}
      ]
    },{
      id:"pal_h_cisterna", t:"La casa chica", desc:"Un estadio que otro club descartó, una quiebra con remate y los martes en Santa Laura.",
      capitulos:[
        {id:"pal_h_cisterna_1", t:"El grande quiere venir", ctx:"Desde 1988 Palestino juega en La Cisterna, pero por años el aforo estuvo limitado a menos de 6000 y los partidos con Colo-Colo, la U y la Católica no se podían jugar ahí; en 2018 se autorizó. Hoy toca recibir a un grande.",
         ops:[
          {t:"Jugar en La Cisterna", d:"Tu cancha y tu gente; la taquilla es chica.", ef:{plata:-6,moral:4}, grupos:{socios:6,comunidad:4,directorio:-4}, mem:"recibiste al grande en La Cisterna", va:"pal_h_cisterna_2"},
          {t:"Arrendar un estadio grande", d:"Recaudas y juegas de visita en tu propio partido.", ef:{plata:20,moral:-4}, grupos:{directorio:6,hinchada:-6,camarin:-2}, mem:"mudaste la localía para recaudar con un grande", va:"pal_h_cisterna_2"},
          {t:"Invertir en ampliar el aforo", d:"Pagas hoy por partidos futuros.", ef:{plata:-22,capital:4}, grupos:{comunidad:5,hinchada:3,tecnico:-4,directorio:-3}, mem:"invertiste en La Cisterna para recibir a los grandes", va:"pal_h_cisterna_2"}
         ]},
        {id:"pal_h_cisterna_2", t:"Se necesita capital", ctx:"En 2003 el club ya estaba en una dura crisis financiera; ahogado en deudas, Palestino pidió la quiebra y fue el primer club de Primera en ser sociedad anónima; en el remate, de unos 800 millones de pesos, el único postor fue un grupo de familias de origen árabe. Hoy hace falta un aumento de capital.",
         ops:[
          {t:"Pedir a las familias de siempre", d:"El club queda en casa y los favores se cobran.", ef:{plata:15}, grupos:{comunidad:5,directorio:5,socios:-7}, mem:"pediste el capital a las familias de la colectividad", va:"pal_h_cisterna_3"},
          {t:"Abrir a un inversionista de afuera", d:"Más plata y otro dueño de las decisiones.", ef:{plata:30,prestigio:1}, grupos:{directorio:-4,comunidad:-9,sponsors:6}, mem:"abriste el capital a un inversionista de afuera", va:"pal_h_cisterna_3"},
          {t:"Vender jugadores en vez de acciones", d:"Nadie entra; el equipo se achica.", ef:{plata:20,moral:-5,prestigio:-2}, grupos:{socios:3,camarin:-6,hinchada:-4}, mem:"vendiste jugadores para no abrir la propiedad", va:"pal_h_cisterna_3"}
         ]},
        {id:"pal_h_cisterna_3", t:"Los martes", ctx:"En 1972, la temporada en que ganó la Segunda y volvió a Primera, Palestino empezó a jugar los martes en Santa Laura, algo inédito cuando solo se jugaba el fin de semana. Hoy la televisión ofrece pagar por recuperar un horario fijo entre semana.",
         ops:[
          {t:"Volver a los martes", d:"Pantalla propia y galería casi vacía.", ef:{plata:18,prestigio:1}, grupos:{sponsors:6,hinchada:-6,camarin:-2}, mem:"volviste a jugar los martes por la tele", cierra:true},
          {t:"Mantener el fin de semana", d:"La familia puede ir; la plata no llega.", ef:{plata:-6,moral:2}, grupos:{comunidad:6,socios:3,sponsors:-5}, mem:"dejaste a Palestino jugando el fin de semana", cierra:true},
          {t:"Probar un par de fechas", d:"Media apuesta, medio ruido.", ef:{plata:7}, grupos:{prensa:4,hinchada:-3,sponsors:2}, mem:"probaste el horario entre semana en un par de fechas", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- AUDAX ITALIANO · "Tanos", "Audinos", "Itálicos" ----------
     Fuente: https://es.wikipedia.org/wiki/Audax_Italiano (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/AUD.json); redactado a mano desde los hechos. */
  AUD:{
    fuente:"https://es.wikipedia.org/wiki/Audax_Italiano", consultado:"2026-12-22",
    apodos:["Tanos","Audinos","Itálicos"],
    hitos:[
      {anio:1910,hito:"Un club de ciclismo",txt:"El 30 de noviembre, en una sombrerería, miembros de la colonia italiana fundan el Audax Club Ciclista Italiano. «Audax» es latín y significa «osado»."},
      {anio:1921,hito:"Llega el fútbol",txt:"Los hermanos Domingo y Tito Fruttero fundan la rama de fútbol. En 1933 el club es uno de los fundadores de la Liga Profesional."},
      {anio:1932,hito:"La tribuna que se cayó",txt:"La final con Colo-Colo se suspende cuando se derrumba una tribuna del Estadio Italiano y estalla una trifulca. El título se otorga a los dos."},
      {anio:1936,hito:"Primera estrella",txt:"Campeón profesional por primera vez, con siete triunfos, dos empates y una derrota. Repite en 1946 y 1948."},
      {anio:1957,hito:"Cuarta estrella",txt:"Campeón con el técnico húngaro Ladislao Pakozdi, tres puntos sobre la U. Es su último título de Primera División."},
      {anio:1971,hito:"Primer descenso",txt:"Pierde 2-1 con Lota Schwager el partido que define la categoría. Vuelve a Primera en 1976."},
      {anio:1987,hito:"La Florida",txt:"Tras un acuerdo con la municipalidad empieza a jugar de local en el Estadio Municipal de La Florida, en Segunda División."},
      {anio:2001,hito:"La sede por un terreno",txt:"Permuta la sede de calle Lira, comprada en 1936, por un terreno de 12 hectáreas en El Peñón para un complejo deportivo."},
      {anio:2006,hito:"A la Libertadores",txt:"Pierde la final del Clausura con Colo-Colo y clasifica por primera vez a la Copa Libertadores."},
      {anio:2008,hito:"Estadio reconstruido",txt:"El Bicentenario de La Florida, municipal y en comodato al club por 30 años, se reinaugura para un mundial femenino."},
      {anio:2022,hito:"Un escudo votado",txt:"Los hinchas, abonados y entidades italianas votan un escudo modernizado que conserva la rueda de bicicleta."}
    ],
    arcos:[{
      id:"aud_h_rueda", t:"La rueda y la bandera", desc:"Nació pedaleando, con colores italianos y apellidos de la colonia. Hoy juega para una comuna.",
      capitulos:[
        {id:"aud_h_rueda_1", t:"El escudo otra vez", ctx:"El escudo lleva la rueda de bicicleta de los orígenes y la bandera italiana; en 2022 hinchas, abonados y entidades italianas votaron su versión moderna. Hoy una agencia propone otro cambio, sin rueda, para vender más camisetas.",
         ops:[
          {t:"Sacar la rueda", d:"Se ve moderno y vende; los de siempre no lo reconocen.", ef:{plata:16,prestigio:-3}, grupos:{sponsors:6,socios:-9,hinchada:-6}, mem:"le sacaste la rueda de bicicleta al escudo", va:"aud_h_rueda_2"},
          {t:"No tocar lo votado", d:"Se respeta la votación y se pierde el negocio.", ef:{plata:-6,prestigio:1}, grupos:{socios:7,hinchada:4,sponsors:-6}, mem:"defendiste el escudo que votaron los hinchas", va:"aud_h_rueda_2"},
          {t:"Edición especial de ciclismo", d:"Camiseta aparte, costo aparte.", ef:{plata:-8,capital:1}, grupos:{comunidad:6,socios:2,directorio:-4}, mem:"sacaste una camiseta que recuerda al club ciclista", va:"aud_h_rueda_2"}
         ]},
        {id:"aud_h_rueda_2", t:"Italiano o floridano", ctx:"Tras la reconstrucción del estadio en 2008 la sociedad que administra el club pasó a llamarse Audax Italiano La Florida para identificarse con la comuna. Hoy hay plata para una sola campaña: la colonia o el barrio.",
         ops:[
          {t:"Volcarte a La Florida", d:"Llega gente nueva; la colonia se siente de visita.", ef:{plata:-8,moral:2}, grupos:{comunidad:9,hinchada:4,socios:-6}, mem:"volcaste el club hacia La Florida", va:"aud_h_rueda_3"},
          {t:"Volver a la colonia", d:"Aportes seguros; la comuna sigue de largo.", ef:{plata:14}, grupos:{socios:6,sponsors:4,comunidad:-8}, mem:"volviste a apoyarte en la colonia italiana", va:"aud_h_rueda_3"},
          {t:"Partir la campaña en dos", d:"Alcanza poco para cada uno.", ef:{plata:-4,prestigio:-1}, grupos:{comunidad:3,socios:2,directorio:-3}, mem:"repartiste la campaña entre la colonia y la comuna", va:"aud_h_rueda_3"}
         ]},
        {id:"aud_h_rueda_3", t:"El clásico criollo", ctx:"Hasta los años 50 Audax y Colo-Colo jugaban el «clásico criollo», porque eran los únicos con plantel totalmente nacional, y en 1957 Audax ganó su cuarta estrella. Hoy te ofrecen tres extranjeros a buen precio.",
         ops:[
          {t:"Traer a los tres", d:"Más nivel; la cantera espera sentada.", ef:{plata:-20,moral:2,prestigio:2}, grupos:{tecnico:7,camarin:-5,comunidad:-3}, mem:"llenaste los cupos con tres extranjeros", cierra:true},
          {t:"Plantel chileno y de casa", d:"La idea vieja, con un torneo que no perdona.", ef:{plata:8,prestigio:-2,capital:3}, grupos:{comunidad:6,hinchada:2,tecnico:-7}, mem:"apostaste por un plantel chileno", cierra:true},
          {t:"Uno solo, el que falta", d:"Un puesto cubierto y los otros parchados.", ef:{plata:-7}, grupos:{tecnico:2,camarin:2,directorio:2,hinchada:-3}, mem:"trajiste un solo extranjero", cierra:true}
         ]}
      ]
    },{
      id:"aud_h_florida", t:"La Florida", desc:"Un estadio municipal en comodato, pasto sintético y un complejo que salió de vender la sede.",
      capitulos:[
        {id:"aud_h_florida_1", t:"El grande se va de casa", ctx:"Desde 1996 Audax ha tenido que llevar partidos con los grandes fuera de La Florida por seguridad, y tras incidentes el estadio quedó inhabilitado para recibir a la Católica. Hoy la autoridad pide mover un partido grande.",
         ops:[
          {t:"Moverlo al Santa Laura o al Nacional", d:"Más taquilla y menos localía.", ef:{plata:14,moral:-4}, grupos:{anfp:4,hinchada:-6,comunidad:2}, mem:"sacaste el partido grande de La Florida", va:"aud_h_florida_2"},
          {t:"Pagar más seguridad y quedarte", d:"Juegas en casa con la cuenta a tu nombre.", ef:{plata:-18,moral:3}, grupos:{hinchada:7,comunidad:-4,directorio:-4}, mem:"pagaste seguridad extra para no dejar La Florida", va:"aud_h_florida_2"},
          {t:"Jugar en casa sin visita", d:"Orden y medio estadio.", ef:{plata:-8,prestigio:-1,moral:1}, grupos:{anfp:3,comunidad:4,sponsors:-5}, mem:"jugaste el partido grande sin hinchada visitante", va:"aud_h_florida_2"}
         ]},
        {id:"aud_h_florida_2", t:"La alfombra", ctx:"En 2011 el Bicentenario estrenó un césped artificial nuevo y Audax tuvo que irse a Quillota mientras lo instalaban. Hoy la carpeta está gastada y el cuerpo médico avisa que hay que cambiarla.",
         ops:[
          {t:"Cambiarla ahora", d:"Piernas cuidadas, localía prestada.", ef:{plata:-24,moral:-2,capital:3}, grupos:{camarin:6,tecnico:3,hinchada:-5}, mem:"cambiaste la carpeta aunque hubo que salir de casa", va:"aud_h_florida_3"},
          {t:"Aguantar una temporada", d:"Ahorras; el camarín juega con miedo.", ef:{plata:10,moral:-3}, grupos:{directorio:4,camarin:-7,prensa:-3}, mem:"estiraste una carpeta gastada otra temporada", va:"aud_h_florida_3"},
          {t:"Que la municipalidad ponga la mitad", d:"Se comparte el gasto y también la agenda.", ef:{plata:-10,prestigio:-1}, grupos:{comunidad:3,directorio:-2,camarin:2}, mem:"negociaste la carpeta a medias con la municipalidad", va:"aud_h_florida_3"}
         ]},
        {id:"aud_h_florida_3", t:"Las doce hectáreas", ctx:"En 2001 el club permutó la histórica sede de calle Lira por un terreno de 12 hectáreas en El Peñón para levantar un complejo deportivo. Hoy una inmobiliaria quiere comprar una parte.",
         ops:[
          {t:"Vender una parte", d:"Caja grande una sola vez.", ef:{plata:30,capital:-4}, grupos:{directorio:6,socios:-8,comunidad:-3}, mem:"vendiste parte del terreno de El Peñón", cierra:true},
          {t:"No vender ni un metro", d:"El futuro intacto; el presente apretado.", ef:{plata:-8,capital:3}, grupos:{socios:7,tecnico:3,directorio:-5}, mem:"no vendiste ni un metro del terreno del club", cierra:true},
          {t:"Arrendar canchas al barrio", d:"Entra algo de plata; los cadetes pierden horas.", ef:{plata:9,moral:-1}, grupos:{comunidad:7,tecnico:-4,sponsors:2}, mem:"arrendaste canchas del complejo para sostenerlo", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- O'HIGGINS · "La Celeste", "Capo de Provincia" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_O'Higgins (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/OHI.json); redactado a mano desde los hechos. La tragedia de Tomé (2013) va solo como hecho: NUNCA como dilema. */
  OHI:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_O'Higgins", consultado:"2026-12-22",
    apodos:["Capo de Provincia","O'Hi O'Hi","La Celeste","Rancagüinos"],
    hitos:[
      {anio:1955,hito:"Una fusión y una moneda",txt:"El 7 de abril se fusionan América y O'Higgins Braden. Con el directorio empatado, el primer presidente se elige lanzando una moneda al aire."},
      {anio:1964,hito:"Campeón de Segunda",txt:"Gana la Segunda División con amplia ventaja y vuelve rápido a Primera."},
      {anio:1980,hito:"Semifinal de América",txt:"Llega a semifinales de la Copa Libertadores. Por la poca capacidad de El Teniente debe hacer de local en el Estadio Nacional."},
      {anio:1983,hito:"6-1 y una final",txt:"Le gana 6-1 a Colo-Colo y llega a su primera final de Copa Chile, que pierde con Universidad Católica."},
      {anio:1985,hito:"Lo que no se vendió",txt:"Desciende en plena crisis. Codelco pide cambiar el nombre a Cobresur a cambio de apoyo; se descarta porque habría significado caer a Tercera."},
      {anio:1998,hito:"Ascenso con los de casa",txt:"Vuelve a Primera con un plantel formado mayoritariamente en el club."},
      {anio:2005,hito:"Sociedad anónima",txt:"Al borde de la quiebra, el club es comprado y pasa a ser sociedad anónima. Un cambio de escudo se frena con firmas y protestas de hinchas y vecinos."},
      {anio:2012,hito:"Final perdida",txt:"Primera final de torneo corto: la pierde por penales con la Universidad de Chile."},
      {anio:2013,hito:"Luto y primera estrella",txt:"En febrero mueren 16 hinchas al caer su bus en la Cuesta Caracoles de Tomé. En diciembre, sin haber jugado en Rancagua, el club es campeón: 1-0 a la Católica."},
      {anio:2014,hito:"Supercampeón",txt:"Gana la Supercopa por penales a Iquique e inaugura el complejo Monasterio Celeste, en Requínoa."},
      {anio:2025,hito:"Nuevos dueños",txt:"Desde julio el club es administrado por el Grupo Caliente."}
    ],
    arcos:[{
      id:"ohi_h_celeste", t:"Lo que no se negocia", desc:"Un nombre que no se cambió, un escudo que la gente defendió y dueños que llegan de fuera.",
      capitulos:[
        {id:"ohi_h_celeste_1", t:"El nombre tiene precio", ctx:"En 1985, descendido y en crisis, Codelco pidió que el club pasara a llamarse Cobresur a cambio de apoyo; se descartó porque habría costado los derechos y caer a Tercera. Hoy una empresa ofrece plata grande si su nombre va pegado al del club.",
         ops:[
          {t:"Aceptar el nombre con apellido", d:"La caja respira; en la galería no lo van a decir nunca.", ef:{plata:28,prestigio:-4}, grupos:{sponsors:8,directorio:3,hinchada:-10,socios:-5}, mem:"le pusiste apellido comercial a O'Higgins", va:"ohi_h_celeste_2"},
          {t:"O'Higgins a secas", d:"El nombre se queda y el presupuesto se achica.", ef:{plata:-10,prestigio:2}, grupos:{hinchada:8,comunidad:4,sponsors:-7}, mem:"defendiste que el club se llame O'Higgins a secas", va:"ohi_h_celeste_2"},
          {t:"Vender la camiseta, no el nombre", d:"Menos plata y ningún cambio en el acta.", ef:{plata:10}, grupos:{sponsors:2,hinchada:-2,directorio:-1}, mem:"vendiste espacio en la camiseta pero no el nombre", va:"ohi_h_celeste_2"}
         ]},
        {id:"ohi_h_celeste_2", t:"El fénix", ctx:"Cuando la sociedad anónima tomó el club en 2005 se pensó en cambiar el escudo del fénix y los colores; con firmas y protestas de hinchas y vecinos de Rancagua no se tocó. Hoy marketing trae un rediseño.",
         ops:[
          {t:"Estrenar el escudo nuevo", d:"Vende camisetas y abre una pelea.", ef:{plata:14,prestigio:-2}, grupos:{sponsors:5,hinchada:-9,comunidad:-4}, mem:"cambiaste el escudo del fénix", va:"ohi_h_celeste_3"},
          {t:"Preguntar a la gente", d:"Deciden ellos y se demora una temporada.", ef:{plata:-5,prestigio:1}, grupos:{socios:7,hinchada:4,directorio:-4}, mem:"sometiste el escudo a consulta", va:"ohi_h_celeste_3"},
          {t:"Guardar el rediseño", d:"Nada cambia y lo pagado se pierde.", ef:{plata:-8}, grupos:{hinchada:3,socios:2,sponsors:-4}, mem:"guardaste el rediseño en un cajón", va:"ohi_h_celeste_3"}
         ]},
        {id:"ohi_h_celeste_3", t:"Los dueños nuevos", ctx:"Desde julio de 2025 el club es administrado por el Grupo Caliente. Hoy la propiedad pide recortar gastos y vender al mejor jugador antes del receso.",
         ops:[
          {t:"Cumplir la orden", d:"La cuenta cierra; el equipo se queda cojo.", ef:{plata:30,moral:-6,prestigio:-2}, grupos:{directorio:8,camarin:-6,hinchada:-8}, mem:"vendiste a tu figura porque la propiedad lo pidió", cierra:true},
          {t:"Defender al plantel", d:"Te juegas el puesto con los que pagan.", ef:{plata:-10,moral:4}, grupos:{camarin:6,hinchada:6,directorio:-10}, mem:"defendiste al plantel frente a los dueños", cierra:true},
          {t:"Vender a fin de año", d:"Plazo para todos y una oferta que puede no volver.", ef:{plata:6,moral:-1}, grupos:{directorio:2,camarin:1,hinchada:-3}, mem:"negociaste vender recién a fin de temporada", cierra:true}
         ]}
      ]
    },{
      id:"ohi_h_casa", t:"La casa y el semillero", desc:"Un estadio que es de la minera, un complejo lejos de la ciudad y una cantera que alguna vez alimentó a todos.",
      capitulos:[
        {id:"ohi_h_casa_1", t:"El Teniente no es tuyo", ctx:"El Teniente es de Codelco División El Teniente, y en 2013 el club fue campeón jugando de local en otras ciudades mientras lo remodelaban. Hoy la minera avisa que necesita el estadio en una fecha tuya.",
         ops:[
          {t:"Mudar el partido a Santiago", d:"Buena taquilla posible y tu gente en la carretera.", ef:{plata:8,moral:-3}, grupos:{directorio:4,hinchada:-7,comunidad:-3}, mem:"llevaste la localía fuera de Rancagua", va:"ohi_h_casa_2"},
          {t:"Pedir que se corra la fecha", d:"Rancagua juega en Rancagua y la ANFP te anota.", ef:{plata:-5,prestigio:-1}, grupos:{hinchada:5,anfp:-6,comunidad:2}, mem:"pediste reprogramar para no salir de El Teniente", va:"ohi_h_casa_2"},
          {t:"Negociar con la minera", d:"Te dejan la fecha a cambio de actividades para sus trabajadores.", ef:{plata:-9}, grupos:{comunidad:5,hinchada:3,tecnico:-3}, mem:"negociaste con la minera para quedarte en casa", va:"ohi_h_casa_2"}
         ]},
        {id:"ohi_h_casa_2", t:"Lejos de Rancagua", ctx:"Monasterio Celeste, inaugurado en 2014, está en Requínoa, a 24 kilómetros; ya antes el complejo La Gamboína, alejado, dejó a familias sin meter a sus hijos a la escuela del club. Hoy hay plata para una sola cosa.",
         ops:[
          {t:"Poner traslado para los niños", d:"Más chicos llegan; la plata no va a refuerzos.", ef:{plata:-14,capital:3}, grupos:{comunidad:9,socios:4,tecnico:-4}, mem:"pusiste traslado para que los niños lleguen al complejo", va:"ohi_h_casa_3"},
          {t:"Abrir una escuela en la ciudad", d:"Cerca de la gente y con otra cuenta que sostener.", ef:{plata:-10,moral:-1}, grupos:{comunidad:7,socios:3,directorio:-5}, mem:"abriste una escuela del club dentro de Rancagua", va:"ohi_h_casa_3"},
          {t:"Gastarlo en el primer equipo", d:"Puntos hoy; la base queda lejos.", ef:{plata:-8,moral:3}, grupos:{tecnico:5,camarin:3,comunidad:-7}, mem:"gastaste en el primer equipo y dejaste la base lejos", va:"ohi_h_casa_3"}
         ]},
        {id:"ohi_h_casa_3", t:"La camada", ctx:"En la primera mitad de los 90 O'Higgins fue una de las principales canteras de Chile, y en 1998 ascendió con un plantel formado en casa. Hoy un grande ofrece llevarse a tus dos mejores juveniles antes de que debuten.",
         ops:[
          {t:"Vender a los dos", d:"Plata segura por jugadores que no viste.", ef:{plata:24,prestigio:-3,capital:-2}, grupos:{directorio:6,hinchada:-5,tecnico:-6}, mem:"vendiste a dos juveniles antes de que debutaran", cierra:true},
          {t:"Hacerlos debutar aquí", d:"Si salen buenos, ganas; si no, perdiste la oferta.", ef:{plata:-8,moral:2,capital:3}, grupos:{hinchada:6,comunidad:4,directorio:-6}, mem:"te quedaste con los juveniles y los hiciste debutar", cierra:true},
          {t:"Uno se va y uno se queda", d:"Repartes el riesgo y el enojo.", ef:{plata:11}, grupos:{directorio:2,tecnico:-2,hinchada:-2}, mem:"vendiste a un juvenil y te quedaste con el otro", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- HUACHIPATO · "Acereros", "Campeón del Sur" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_Huachipato (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/HUA.json); redactado a mano desde los hechos. */
  HUA:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_Huachipato", consultado:"2026-12-22",
    apodos:["Acereros","Campeón del Sur","Los de la Usina","Negriazules","Siderúrgicos"],
    hitos:[
      {anio:1947,hito:"Nace en el taller",txt:"El 7 de junio trabajadores del taller de estructuras de la Compañía Siderúrgica Huachipato fundan el club. El nombre es mapudungún: «trampa para cazar aves»."},
      {anio:1966,hito:"A Primera",txt:"Campeón de Segunda. En 1967 es el primer equipo del Biobío en jugar en la máxima categoría."},
      {anio:1973,hito:"Varados en Honduras",txt:"El golpe de Estado sorprende al plantel de gira por Centroamérica, que no puede volver a Chile hasta fines de septiembre."},
      {anio:1974,hito:"Campeón del Sur",txt:"Gana el torneo en la última fecha, jugada en febrero de 1975, con un autogol de Aviación. Primer campeón del Biobío y del sur de Chile."},
      {anio:1978,hito:"Descenso",txt:"Baja a Segunda. Vuelve en 1982 por una promoción que consideró su convocatoria, pese a haber terminado vigésimo."},
      {anio:2009,hito:"Estadio de acero",txt:"Demolido Las Higueras, se inaugura en el mismo terreno el estadio CAP, construido íntegramente de acero y propio."},
      {anio:2012,hito:"Segunda estrella",txt:"Tras 38 años, gana el Clausura: empata la serie con Unión Española sobre el final y la define por penales."},
      {anio:2014,hito:"Sociedad anónima",txt:"Pierde la final de Copa Chile con Iquique y el fútbol pasa a una sociedad anónima, que profesionaliza a ocho juveniles."},
      {anio:2021,hito:"Salvado por un fallo",txt:"Termina penúltimo, pero Melipilla queda descendido tras una denuncia de la U y otros nueve clubes. Huachipato juega la liguilla con Copiapó y se salva."},
      {anio:2023,hito:"Tercera estrella",txt:"Gana 2-0 a Audax en la última fecha, Cobresal pierde y el acero es campeón."},
      {anio:2025,hito:"Copa Chile",txt:"Gana la Copa Chile por primera vez."}
    ],
    arcos:[{
      id:"hua_h_acero", t:"El club del acero", desc:"Nacido en un taller de la siderúrgica, con estadio propio de acero y cantera como sello.",
      capitulos:[
        {id:"hua_h_acero_1", t:"El nombre del estadio", ctx:"En 2009 se inauguró el estadio de acero en Las Higueras, que hasta 2015 se llamó CAP. Hoy una marca sin nada que ver con la usina ofrece pagar por ponerle su nombre.",
         ops:[
          {t:"Vender el nombre", d:"Plata fija y un letrero que a la gente le suena ajeno.", ef:{plata:24,prestigio:-2}, grupos:{sponsors:8,directorio:4,comunidad:-7,hinchada:-4}, mem:"vendiste el nombre del estadio de acero", va:"hua_h_acero_2"},
          {t:"Que siga ligado al acero", d:"Identidad intacta y una caja más corta.", ef:{plata:-9,prestigio:2}, grupos:{comunidad:7,hinchada:4,sponsors:-6}, mem:"dejaste el estadio ligado al acero", va:"hua_h_acero_2"},
          {t:"Vender solo una tribuna", d:"La marca entra por la puerta chica.", ef:{plata:9}, grupos:{sponsors:2,comunidad:-2,directorio:-1}, mem:"le vendiste una tribuna a una marca", va:"hua_h_acero_2"}
         ]},
        {id:"hua_h_acero_2", t:"Los juveniles de la usina", ctx:"En 2014 la nueva sociedad anónima profesionalizó de una vez a ocho juveniles; desde fines de los 90 el club se distingue por formar. Hoy el técnico pide gastar en experiencia.",
         ops:[
          {t:"Firmar a la camada", d:"Sueldos chicos y errores de juveniles.", ef:{plata:6,moral:-2,capital:3}, grupos:{comunidad:4,tecnico:-7,hinchada:-2}, mem:"apostaste por profesionalizar a tu camada", va:"hua_h_acero_3"},
          {t:"Traer experiencia", d:"El técnico gana; la cantera espera.", ef:{plata:-20,moral:3,prestigio:2}, grupos:{tecnico:7,camarin:-3,comunidad:-5}, mem:"gastaste en experiencia y frenaste a la cantera", va:"hua_h_acero_3"},
          {t:"Préstamos a clubes de la B", d:"Se foguean fuera y aquí falta recambio.", ef:{plata:4,moral:-3}, grupos:{tecnico:2,camarin:-2,directorio:4}, mem:"mandaste a tus juveniles a préstamo", va:"hua_h_acero_3"}
         ]},
        {id:"hua_h_acero_3", t:"La casa propia se arrienda", ctx:"Huachipato es de los pocos clubes chilenos con estadio propio, el de acero inaugurado en 2009. Hoy otro equipo de la zona pide arrendarlo media temporada.",
         ops:[
          {t:"Arrendarlo", d:"Entra plata y la cancha sufre el doble.", ef:{plata:18,moral:-2}, grupos:{directorio:6,camarin:-6,hinchada:-4}, mem:"arrendaste el estadio a otro equipo", cierra:true},
          {t:"Decir que no", d:"La cancha es tuya y el vecino se ofende.", ef:{plata:-6,moral:2}, grupos:{hinchada:5,camarin:3,comunidad:-5}, mem:"no prestaste tu estadio", cierra:true},
          {t:"Solo un par de fechas", d:"Algo de caja sin regalar la casa.", ef:{plata:7}, grupos:{comunidad:3,camarin:-2,directorio:1}, mem:"arrendaste el estadio solo un par de fechas", cierra:true}
         ]}
      ]
    },{
      id:"hua_h_usina", t:"Ganar desde el sur", desc:"Un promovido por decisión, un salvado por un fallo y un campeón que rinde de visita y sufre en casa.",
      capitulos:[
        {id:"hua_h_usina_1", t:"La denuncia", ctx:"En 2021 Huachipato terminaba penúltimo y bajaba, hasta que una denuncia de la U y otros nueve clubes contra Deportes Melipilla dejó a ese club descendido. Hoy aparecen papeles raros en un rival directo y te invitan a firmar la presentación.",
         ops:[
          {t:"Firmar la denuncia", d:"Puede salvarte; nadie va a olvidar que la firmaste.", ef:{moral:2,prestigio:-3}, grupos:{directorio:5,anfp:-4,prensa:5,hinchada:2}, mem:"firmaste la denuncia contra un rival directo", va:"hua_h_usina_2"},
          {t:"Quedarte al margen", d:"Se decide en la cancha, también si te toca bajar.", ef:{moral:-2,prestigio:2}, grupos:{directorio:-6,camarin:4,prensa:-2}, mem:"no firmaste la denuncia y lo dejaste a la cancha", va:"hua_h_usina_2"},
          {t:"Pedir que investigue la ANFP", d:"Avisas sin encabezar; quedas a medias con todos.", ef:{plata:-4}, grupos:{anfp:4,directorio:-2,prensa:2}, mem:"pediste a la ANFP que investigara sin sumarte a la denuncia", va:"hua_h_usina_2"}
         ]},
        {id:"hua_h_usina_2", t:"Bien de visita, mal en casa", ctx:"En la Libertadores 2013 Huachipato sumó 7 puntos de visita, con un triunfo sobre Grêmio, y apenas 1 de local. Hoy toca copa y la casa no está pesando.",
         ops:[
          {t:"Llevarlo a Concepción", d:"Más público posible y menos tu cancha.", ef:{plata:12,moral:-2}, grupos:{hinchada:-5,comunidad:-3,directorio:5}, mem:"mudaste la copa a Concepción", va:"hua_h_usina_3"},
          {t:"Quedarte en Las Higueras", d:"Talcahuano ve copa; la taquilla es corta.", ef:{plata:-7,moral:2}, grupos:{hinchada:6,comunidad:4,directorio:-4}, mem:"jugaste la copa en tu estadio de Talcahuano", va:"hua_h_usina_3"},
          {t:"Jugar como si fueras de visita", d:"Cerrado atrás en casa: rinde y aburre.", ef:{prestigio:-1}, grupos:{tecnico:5,camarin:2,hinchada:-6,prensa:-3}, mem:"planteaste los partidos de local como de visita", va:"hua_h_usina_3"}
         ]},
        {id:"hua_h_usina_3", t:"El precio de ser campeón", ctx:"El club fue campeón en 1974, volvió a serlo 38 años después, en 2012, y otra vez en 2023. Hoy quieren llevarse a medio equipo y tú decides si la ventana es para competir o para vender.",
         ops:[
          {t:"Vender y rearmar", d:"El modelo de formar y vender, con un año flaco.", ef:{plata:30,moral:-5,capital:2}, grupos:{directorio:7,hinchada:-7,camarin:-5}, mem:"vendiste a medio equipo para rearmar desde abajo", cierra:true},
          {t:"Retener a todos", d:"Sueldos arriba para pelear de nuevo.", ef:{plata:-24,moral:5,prestigio:3}, grupos:{camarin:6,hinchada:6,directorio:-8}, mem:"retuviste al plantel aunque costó caro", cierra:true},
          {t:"Vender dos, renovar al resto", d:"Ni liquidación ni fiesta.", ef:{plata:10,moral:-1}, grupos:{directorio:3,camarin:-2,hinchada:-2}, mem:"vendiste a dos y renovaste al resto", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- COQUIMBO UNIDO · "Piratas", "Barbón" ----------
     Fuente: https://es.wikipedia.org/wiki/Coquimbo_Unido (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/COQ.json); redactado a mano desde los hechos. */
  COQ:{
    fuente:"https://es.wikipedia.org/wiki/Coquimbo_Unido", consultado:"2026-12-22",
    apodos:["Piratas","Aurinegro","Barbón","Filibustero"],
    hitos:[
      {anio:1958,hito:"El club del puerto",txt:"Se decide en la municipalidad un club que represente a toda la ciudad; el 30 de agosto queda fundado. Los colores vienen de partidos de 1903 contra marinos británicos."},
      {anio:1962,hito:"Ascenso y pirata",txt:"Campeón de Segunda el 9 de diciembre. De ese año es el pirata en el escudo, ligado a las historias de piratas del puerto."},
      {anio:1974,hito:"Fuera del profesionalismo",txt:"Desciende a su asociación de origen. Vuelve en 1976 gracias a un dirigente que aporta plata y pone en la camiseta el logo de su pesquera."},
      {anio:1977,hito:"Campeón de Segunda",txt:"Gana la división y regresa a Primera."},
      {anio:1991,hito:"Subcampeón",txt:"Recién ascendido, es segundo detrás de Colo-Colo y clasifica a la Libertadores, único club de la Cuarta Región en jugarla."},
      {anio:2005,hito:"Final del Apertura",txt:"Pierde la final con Unión Española."},
      {anio:2007,hito:"Once años abajo",txt:"Desciende tras 16 temporadas en Primera y no vuelve hasta ganar la Primera B en 2018."},
      {anio:2020,hito:"Semifinal y descenso",txt:"Llega a semifinales de la Copa Sudamericana y termina último en el torneo nacional."},
      {anio:2021,hito:"Vuelta inmediata",txt:"Con mundialistas en el plantel, gana la B en la última fecha y regresa."},
      {anio:2025,hito:"Primera estrella",txt:"El 2 de noviembre gana 2-0 a La Calera y es campeón por primera vez, con una racha de 16 triunfos seguidos que iguala la del Ballet Azul."}
    ],
    arcos:[{
      id:"coq_h_pirata", t:"Los piratas del puerto", desc:"Un escudo nacido de historias de puerto, una pesquera que salvó el club y un coloso que no siempre está disponible.",
      capitulos:[
        {id:"coq_h_pirata_1", t:"El logo de la empresa", ctx:"En 1974 el club cayó a su asociación de origen; volvió en 1976 gracias a un dirigente que puso plata y el logo de su pesquera en la camiseta. Hoy una empresa del puerto ofrece financiarte si manda en las decisiones.",
         ops:[
          {t:"Aceptar con mando incluido", d:"Plata segura y un patrón.", ef:{plata:28}, grupos:{sponsors:7,directorio:-7,socios:-6,hinchada:2}, mem:"le diste mando a una empresa del puerto a cambio de plata", va:"coq_h_pirata_2"},
          {t:"Solo auspicio", d:"Pagan menos por la camiseta sola.", ef:{plata:10}, grupos:{sponsors:2,directorio:3,comunidad:-2}, mem:"aceptaste a la empresa solo como auspiciador", va:"coq_h_pirata_2"},
          {t:"Juntar varios comerciantes", d:"Nadie manda; cuesta cobrarles a todos.", ef:{plata:4,moral:-2}, grupos:{comunidad:8,socios:5,sponsors:-4}, mem:"juntaste al comercio del puerto antes que entregar el club", va:"coq_h_pirata_2"}
         ]},
        {id:"coq_h_pirata_2", t:"Sin el Coloso", ctx:"En 2020 la CONMEBOL inhabilitó el Sánchez Rumoroso para la semifinal y en 2021 el césped lo dejó fuera hasta la fecha 10. Hoy vuelven a cerrarlo y el alternativo, La Pampilla, es para 4000.",
         ops:[
          {t:"Jugar en La Pampilla", d:"En Coquimbo, apretados y con gente afuera.", ef:{plata:-10,moral:2}, grupos:{comunidad:7,hinchada:-4,anfp:-3}, mem:"jugaste en La Pampilla para no salir del puerto", va:"coq_h_pirata_3"},
          {t:"Buscar un estadio grande fuera", d:"Recaudación y un viaje para el pirata.", ef:{plata:8,moral:-3}, grupos:{directorio:5,hinchada:-7,comunidad:-4}, mem:"sacaste al equipo de Coquimbo por el estadio", va:"coq_h_pirata_3"},
          {t:"Pagar la reparación urgente", d:"Vuelves antes; la caja queda pelada.", ef:{plata:-22,capital:2}, grupos:{hinchada:6,comunidad:4,directorio:-6,tecnico:-2}, mem:"pagaste de urgencia para volver al Coloso", va:"coq_h_pirata_3"}
         ]},
        {id:"coq_h_pirata_3", t:"El clásico de la región", ctx:"El rival tradicional es La Serena: en 1983 ascendieron juntos y en 2014 Coquimbo le ganó 4-0, la mayor goleada del clásico. Hoy la autoridad propone jugarlo sin hinchada visitante.",
         ops:[
          {t:"Aceptar sin visitas", d:"Partido tranquilo y media fiesta.", ef:{plata:-8,prestigio:-1}, grupos:{anfp:6,comunidad:3,hinchada:-7}, mem:"aceptaste un clásico sin visitas", cierra:true},
          {t:"Pelear por las dos hinchadas", d:"Fiesta completa y la responsabilidad en tu firma.", ef:{plata:10,prestigio:1}, grupos:{hinchada:7,anfp:-6,comunidad:-4}, mem:"peleaste por un clásico con las dos hinchadas", cierra:true},
          {t:"Cupo chico y controlado", d:"Entran pocos, pagas más guardias.", ef:{plata:-12,moral:1}, grupos:{hinchada:2,anfp:2,comunidad:2,directorio:-4}, mem:"negociaste un cupo controlado para la visita", cierra:true}
         ]}
      ]
    },{
      id:"coq_h_estrella", t:"Después de la estrella", desc:"Sesenta y siete años para el primer título. Ahora toca no desarmarse.",
      capitulos:[
        {id:"coq_h_estrella_1", t:"El campeón se desarma", ctx:"El 2 de noviembre de 2025 Coquimbo fue campeón por primera vez, con 16 triunfos seguidos. Hoy los representantes hacen fila por los titulares.",
         ops:[
          {t:"Vender en el mejor momento", d:"Nunca valieron tanto; el equipo queda irreconocible.", ef:{plata:30,moral:-5,prestigio:-2}, grupos:{directorio:8,hinchada:-9,camarin:-4}, mem:"vendiste al equipo campeón", va:"coq_h_estrella_2"},
          {t:"Subir sueldos y retener", d:"El grupo sigue; la planilla se dispara.", ef:{plata:-25,moral:5,prestigio:2}, grupos:{camarin:7,hinchada:7,directorio:-8}, mem:"subiste sueldos para retener a los campeones", va:"coq_h_estrella_2"},
          {t:"Dejar ir a los que pidan salir", d:"Sin peleas en el camarín y sin control de quién se va.", ef:{plata:12,moral:-1}, grupos:{camarin:2,hinchada:-4,tecnico:-6}, mem:"dejaste ir a los campeones que pidieron salir", va:"coq_h_estrella_2"}
         ]},
        {id:"coq_h_estrella_2", t:"La figura a mitad de año", ctx:"En 2024 se fue la figura, Luciano Cabral, a México, y el equipo pasó 11 partidos sin ganar. Hoy llega una oferta por tu jugador clave en plena segunda rueda.",
         ops:[
          {t:"Venderlo ahora", d:"Plata al contado y un hueco imposible de llenar.", ef:{plata:26,moral:-6}, grupos:{directorio:6,camarin:-5,hinchada:-6}, mem:"vendiste a la figura en plena segunda rueda", va:"coq_h_estrella_3"},
          {t:"Retenerlo hasta fin de año", d:"Se queda enojado y quizás valga menos.", ef:{plata:-8,prestigio:1}, grupos:{hinchada:6,directorio:-6,camarin:-2}, mem:"retuviste a tu figura contra su voluntad", va:"coq_h_estrella_3"},
          {t:"Vender con reemplazo cerrado", d:"Pagas caro al que llega y con apuro.", ef:{plata:8,moral:-2}, grupos:{tecnico:-3,directorio:3,hinchada:-2}, mem:"vendiste a la figura con el reemplazo ya amarrado", va:"coq_h_estrella_3"}
         ]},
        {id:"coq_h_estrella_3", t:"Volver a ser chico", ctx:"El mismo club que fue campeón en 2025 ganó un solo partido de 34 en 1965 y pasó once años en la B desde 2007. Hoy hay que decidir en qué gastar lo que dejó la gloria.",
         ops:[
          {t:"Un complejo de entrenamiento", d:"Futuro firme y un presente más pobre.", ef:{plata:-22,capital:4,moral:-2}, grupos:{socios:7,tecnico:3,hinchada:-4}, mem:"gastaste la plata del título en infraestructura", cierra:true},
          {t:"Refuerzos para repetir", d:"Todo a la cancha.", ef:{plata:-28,moral:5,prestigio:3}, grupos:{hinchada:8,camarin:3,directorio:-7}, mem:"apostaste la plata del título a repetirlo", cierra:true},
          {t:"Guardar para los años flacos", d:"Prudente y frío.", ef:{plata:12,prestigio:-2}, grupos:{directorio:7,hinchada:-7,camarin:-3}, mem:"guardaste la plata del título para los años flacos", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- COBRESAL · "Mineros", "Legionarios" · (COB es Cobresal; CBL es Cobreloa) ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Cobresal (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/COB.json); redactado a mano desde los hechos. */
  COB:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Cobresal", consultado:"2026-12-22",
    apodos:["Mineros","Legionarios","Inmortales","Milagro del Desierto"],
    hitos:[
      {anio:1979,hito:"Nace en la altura",txt:"El 5 de mayo se funda en El Salvador, campamento minero de Atacama a 2600 metros. Su insignia lleva el símbolo de Codelco y un casco minero."},
      {anio:1983,hito:"A Primera",txt:"Campeón de Segunda con 12 puntos de ventaja."},
      {anio:1984,hito:"Subcampeón al debutar",txt:"En su primer año en Primera queda a 2 puntos de la Católica."},
      {anio:1986,hito:"Invicto en América",txt:"No pierde ningún partido de la Copa Libertadores y aun así queda eliminado."},
      {anio:1987,hito:"Copa Chile",txt:"Gana la final 2-0 a Colo-Colo en Antofagasta, con goles de Iván Zamorano y Sergio Salgado."},
      {anio:2005,hito:"Anuncian el cierre",txt:"Codelco anuncia el cierre del campamento de El Salvador. El club estudia mudarse o fusionarse; los habitantes rechazan irse."},
      {anio:2010,hito:"Más años de vida",txt:"El gobierno anuncia que la vida útil del yacimiento se alarga al menos hasta 2021: el club sigue en casa."},
      {anio:2015,hito:"Campeón entre aluviones",txt:"Con aluviones en Atacama que obligan a hacer de local en Santiago, gana el Clausura el 26 de abril: primer título de Primera."},
      {anio:2017,hito:"Descenso",txt:"Se va casi todo el plantel campeón y el 13 de mayo, dos años después del título, baja a Primera B."},
      {anio:2018,hito:"Vuelve",txt:"Gana la promoción a Cobreloa, 4-3 en el global."},
      {anio:2023,hito:"Subcampeón",txt:"Segundo en Primera, como en 1984 y 1988."}
    ],
    arcos:[{
      id:"cob_h_campamento", t:"El campamento", desc:"La mina decide si hay pueblo, y si no hay pueblo, ¿de quién es el club?",
      capitulos:[
        {id:"cob_h_campamento_1", t:"Irse o quedarse", ctx:"En 2005 Codelco anunció el cierre de El Salvador y el club barajó mudarse a Copiapó, Vallenar, Chañaral o San Bernardo; los habitantes no querían. Hoy un inversionista ofrece salvar las cuentas si la localía se va a una ciudad grande.",
         ops:[
          {t:"Mudar la localía", d:"Más público posible y un campamento sin equipo.", ef:{plata:30,prestigio:-3}, grupos:{sponsors:8,directorio:5,comunidad:-12,hinchada:-9}, mem:"sacaste a Cobresal de El Salvador", va:"cob_h_campamento_2"},
          {t:"El club no se mueve", d:"La altura es la casa; la caja sigue justa.", ef:{plata:-12,prestigio:2}, grupos:{comunidad:10,hinchada:7,sponsors:-6}, mem:"dijiste que Cobresal no se mueve de El Salvador", va:"cob_h_campamento_2"},
          {t:"Un par de partidos afuera", d:"Pruebas la plaza sin irte del todo.", ef:{plata:10}, grupos:{directorio:3,comunidad:-4,camarin:-2}, mem:"llevaste un par de partidos fuera del campamento", va:"cob_h_campamento_2"}
         ]},
        {id:"cob_h_campamento_2", t:"Las galerías vacías", ctx:"Con la emigración, en el Clausura 2008 Cobresal promedió 1231 personas por partido, en un estadio para 12 000. Hoy toca decidir cómo llenar algo de El Cobre.",
         ops:[
          {t:"Traer gente en bus desde la región", d:"Galería con ruido y una cuenta de transporte.", ef:{plata:-12,moral:4}, grupos:{comunidad:7,sponsors:2,directorio:-6}, mem:"llevaste gente de la región a El Cobre", va:"cob_h_campamento_3"},
          {t:"Regalar entradas a las faenas", d:"Los turnos llegan; la taquilla desaparece.", ef:{plata:-7,moral:2}, grupos:{comunidad:8,socios:-4,hinchada:2}, mem:"abriste El Cobre a las faenas", va:"cob_h_campamento_3"},
          {t:"Apostar por la transmisión", d:"La plata está en la pantalla; el estadio queda para los de siempre.", ef:{plata:9,moral:-2}, grupos:{sponsors:5,comunidad:-6,camarin:-2}, mem:"priorizaste la transmisión sobre las galerías", va:"cob_h_campamento_3"}
         ]},
        {id:"cob_h_campamento_3", t:"Dónde crecen los cadetes", ctx:"El anuncio de 2010 alargó la vida de la mina al menos hasta 2021, y las divisiones inferiores del club están en San Bernardo, lejos del campamento. Hoy piden decidir dónde se invierte en la cantera.",
         ops:[
          {t:"Fortalecer San Bernardo", d:"Más chicos donde hay chicos; menos identidad minera.", ef:{plata:-12,capital:3}, grupos:{tecnico:6,comunidad:-6,directorio:2}, mem:"reforzaste la cantera en San Bernardo", cierra:true},
          {t:"Subir la base a El Salvador", d:"Los niños del campamento tienen club; son pocos.", ef:{plata:-16,prestigio:1}, grupos:{comunidad:10,hinchada:4,tecnico:-6}, mem:"llevaste la cantera al campamento", cierra:true},
          {t:"Recortar la cantera", d:"Ahorro inmediato y nadie que venga detrás.", ef:{plata:14,capital:-3}, grupos:{directorio:6,comunidad:-7,tecnico:-4}, mem:"recortaste las divisiones inferiores", cierra:true}
         ]}
      ]
    },{
      id:"cob_h_milagro", t:"Milagro en el desierto", desc:"Ser campeón desde un campamento fue posible. Sostenerlo es otra cosa.",
      capitulos:[
        {id:"cob_h_milagro_1", t:"El camino cortado", ctx:"En 2015 los aluviones que afectaron a Atacama y al campamento obligaron al equipo a ser local en Santiago. Hoy un sistema frontal amenaza los caminos justo antes de recibir a un rival directo.",
         ops:[
          {t:"Trasladar el partido", d:"Nadie se arriesga en la ruta; pierdes la altura.", ef:{plata:-10,moral:-2}, grupos:{anfp:4,camarin:3,hinchada:-6}, mem:"moviste el partido antes de que se cortara el camino", va:"cob_h_milagro_2"},
          {t:"Mantenerlo en El Cobre", d:"Tu cancha; si el camino se corta, el problema es tuyo.", ef:{moral:3,prestigio:-1}, grupos:{hinchada:5,comunidad:3,anfp:-5,camarin:-3}, mem:"insististe en jugar en El Cobre con los caminos en duda", va:"cob_h_milagro_2"},
          {t:"Subir al plantel una semana antes", d:"Se juega en casa a costa de hotel y familias.", ef:{plata:-14,moral:-1}, grupos:{tecnico:4,camarin:-4,comunidad:4}, mem:"encerraste al plantel en el campamento para asegurar el partido", va:"cob_h_milagro_2"}
         ]},
        {id:"cob_h_milagro_2", t:"Se quieren ir todos", ctx:"Tras el título de 2015 se fue la mayoría del plantel y en 2017 el club descendió. Hoy, después de una buena campaña, pasa lo mismo.",
         ops:[
          {t:"Dejarlos ir y cobrar", d:"La caja mejor de la historia y un equipo nuevo.", ef:{plata:28,moral:-5,prestigio:-2}, grupos:{directorio:8,hinchada:-7,tecnico:-6}, mem:"dejaste partir al plantel tras la buena campaña", va:"cob_h_milagro_3"},
          {t:"Pagar por quedarse en la altura", d:"Sueldos de ciudad grande en un pueblo chico.", ef:{plata:-26,moral:4}, grupos:{camarin:8,hinchada:4,directorio:-8}, mem:"pagaste de más para que el plantel se quedara en la altura", va:"cob_h_milagro_3"},
          {t:"Retener a la columna", d:"Tres se quedan, el resto se va.", ef:{plata:6,moral:-2}, grupos:{camarin:2,directorio:2,hinchada:-2}, mem:"retuviste solo a la columna del equipo", va:"cob_h_milagro_3"}
         ]},
        {id:"cob_h_milagro_3", t:"Copa a 2600 metros", ctx:"En 1986 Cobresal jugó la Libertadores sin perder un partido, y en 1987 ganó la Copa Chile en Antofagasta. Hoy te ofrecen plata por llevar tu próximo partido internacional lejos de la altura.",
         ops:[
          {t:"Jugar en la ciudad que paga", d:"Taquilla y pantalla; regalas tu ventaja.", ef:{plata:22,moral:-4}, grupos:{sponsors:6,comunidad:-7,hinchada:-6}, mem:"vendiste la localía de un partido internacional", cierra:true},
          {t:"Que suban a El Salvador", d:"El rival sufre la altura y tu caja también sufre.", ef:{plata:-9,prestigio:2}, grupos:{comunidad:8,hinchada:7,directorio:-5}, mem:"hiciste subir al rival a El Salvador", cierra:true},
          {t:"Copiapó, a medio camino", d:"Algo de público y algo de región.", ef:{plata:6,moral:-1}, grupos:{comunidad:-2,hinchada:-3,anfp:3}, mem:"llevaste el partido internacional a Copiapó", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- ÑUBLENSE · "Diablos Rojos", Chillán ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_Ñublense (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/NUB.json); redactado a mano desde los hechos. */
  NUB:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_Ñublense", consultado:"2026-12-22",
    apodos:["Diablos Rojos","el Rojo"],
    hitos:[
      {anio:1916,hito:"Nace en el liceo",txt:"El 20 de agosto un grupo de estudiantes, encabezado por un profesor del Liceo de Hombres de Chillán, funda el Liceo Football Club."},
      {anio:1959,hito:"Al profesionalismo",txt:"La asociación acepta su postulación. Falta todavía el césped del estadio municipal, que era un arenal."},
      {anio:1976,hito:"Primer ascenso",txt:"Campeón de Segunda, sube a Primera."},
      {anio:1978,hito:"Consomé",txt:"Muere de cáncer a los 35 años el técnico Nelson Oyarzún, apodado «Consomé». Esa tarde el equipo le gana 2-1 a Colo-Colo. El estadio lleva su nombre."},
      {anio:1983,hito:"Ñuble Unido",txt:"Baja a Tercera con una gran deuda y cambia de nombre para no quebrar. En 1985 gana invicto, sube y recupera su nombre."},
      {anio:1996,hito:"El plantel se va",txt:"Los jugadores deciden autodespedirse por los sueldos impagos."},
      {anio:2004,hito:"La final con Curicó",txt:"El 28 de diciembre le gana 2-0 a Curicó Unido la definición de Tercera y vuelve al fútbol profesional. Nace el clásico."},
      {anio:2006,hito:"De vuelta arriba",txt:"Dos años después de salir de Tercera sube a Primera, y luego pasa a ser sociedad anónima."},
      {anio:2008,hito:"Primera copa",txt:"Clasifica por primera vez a la Copa Sudamericana, jugando de local en Linares y Chillán Viejo mientras rehacen su estadio."},
      {anio:2020,hito:"Campeón de la B",txt:"Lidera de principio a fin y en enero de 2021 sella el ascenso con un 5-0 a Copiapó."},
      {anio:2022,hito:"Subcampeón",txt:"Segundo en Primera, su mejor campaña, y clasificado a la fase de grupos de la Libertadores."},
      {anio:2024,hito:"Final de Copa Chile",txt:"Juega su primera final y la pierde 1-0 con la Universidad de Chile en el Estadio Nacional."}
    ],
    arcos:[{
      id:"nub_h_mercado", t:"La galería del mercado", desc:"Los locatarios del mercado sostuvieron al club cuando no había nadie más. La galería todavía se acuerda.",
      capitulos:[
        {id:"nub_h_mercado_1", t:"El auspicio grande y el chico", ctx:"En los primeros años del profesionalismo, desde 1959, surgió La Barra del Mercado, de locatarios del Mercado de Chillán, que incluso sostuvo económicamente al club en malas épocas. Hoy una cadena de supermercados ofrece el auspicio principal y el mercado se siente traicionado.",
         ops:[
          {t:"Firmar con la cadena", d:"Plata grande y una galería ofendida.", ef:{plata:28,prestigio:-1}, grupos:{sponsors:8,directorio:4,comunidad:-10,hinchada:-4}, mem:"firmaste con la cadena por encima del mercado", va:"nub_h_mercado_2"},
          {t:"Quedarte con el mercado", d:"Lealtad que no paga sueldos.", ef:{plata:-10,moral:2}, grupos:{comunidad:10,hinchada:6,sponsors:-7}, mem:"elegiste a los locatarios del mercado", va:"nub_h_mercado_2"},
          {t:"Cadena en el pecho, mercado en la manga", d:"Entra casi todo y nadie queda contento.", ef:{plata:16}, grupos:{sponsors:3,comunidad:-3,directorio:1}, mem:"repartiste la camiseta entre la cadena y el mercado", va:"nub_h_mercado_2"}
         ]},
        {id:"nub_h_mercado_2", t:"Sin estadio en Chillán", ctx:"En 2008 hubo que jugar en Linares y Chillán Viejo por la remodelación, y en 2022 en Talcahuano por reparaciones. Hoy el municipio, dueño del Nelson Oyarzún, anuncia obras.",
         ops:[
          {t:"Aceptar el exilio completo", d:"El estadio queda bien; la gente te ve lejos.", ef:{plata:-12,moral:-3,capital:3}, grupos:{comunidad:2,hinchada:-7,anfp:3}, mem:"sacaste a Ñublense de Chillán mientras duraron las obras", va:"nub_h_mercado_3"},
          {t:"Obras por partes", d:"Te quedas, con aforo recortado y ruido.", ef:{plata:-8,prestigio:-1}, grupos:{hinchada:5,anfp:-4,directorio:-2}, mem:"jugaste en Chillán con el estadio a medio hacer", va:"nub_h_mercado_3"},
          {t:"Pedir que las obras esperen", d:"Juegas en casa y quedas mal con el municipio.", ef:{moral:3,prestigio:-2}, grupos:{hinchada:4,comunidad:-6,camarin:3}, mem:"pediste al municipio postergar las obras", va:"nub_h_mercado_3"}
         ]},
        {id:"nub_h_mercado_3", t:"El clásico con Curicó", ctx:"Desde la definición de Tercera de 2004 Curicó Unido es el archirrival, y en 2022 se volvieron a jugar un cupo de Libertadores. Hoy la hinchada exige ganar ese partido aunque cueste el torneo.",
         ops:[
          {t:"Todo al clásico", d:"Premio especial y titulares exigidos.", ef:{plata:-12,moral:4}, grupos:{hinchada:9,comunidad:4,tecnico:-6,directorio:-3}, mem:"pusiste todo en el clásico con Curicó", cierra:true},
          {t:"Rotar pensando en la tabla", d:"Cuidas las piernas y te lo van a cobrar.", ef:{moral:-2,prestigio:1}, grupos:{tecnico:6,camarin:2,hinchada:-9}, mem:"rotaste el plantel en el clásico", cierra:true},
          {t:"Titulares sin premio extra", d:"Se juega en serio y sin gastar de más.", ef:{plata:3}, grupos:{camarin:-4,hinchada:4,directorio:2}, mem:"jugaste el clásico con los titulares y sin premios", cierra:true}
         ]}
      ]
    },{
      id:"nub_h_sueldos", t:"Cuando no se paga", desc:"Un nombre cambiado para no quebrar y un plantel que se fue solo. La gloria no borra eso.",
      capitulos:[
        {id:"nub_h_sueldos_1", t:"El mes que no llega", ctx:"En 1996 el plantel decidió autodespedirse porque no le pagaban. Hoy la caja alcanza para los sueldos o para las deudas con proveedores, no para las dos cosas.",
         ops:[
          {t:"Primero los sueldos", d:"El camarín responde; te cortan proveedores.", ef:{plata:-12,moral:5}, grupos:{camarin:8,sponsors:-5,directorio:-3}, mem:"pagaste primero los sueldos", va:"nub_h_sueldos_2"},
          {t:"Primero las deudas", d:"La operación sigue; el plantel mira la salida.", ef:{plata:-6,moral:-6}, grupos:{camarin:-10,directorio:5,sponsors:3}, mem:"dejaste al plantel esperando su sueldo", va:"nub_h_sueldos_2"},
          {t:"Vender un titular y pagar todo", d:"Nadie queda debiendo y falta uno en la cancha.", ef:{plata:8,prestigio:-2,moral:-1}, grupos:{camarin:2,hinchada:-7,tecnico:-6}, mem:"vendiste un titular para ponerte al día", va:"nub_h_sueldos_2"}
         ]},
        {id:"nub_h_sueldos_2", t:"Vender el nombre para salvarse", ctx:"En 1983, con una gran deuda, el club tuvo que llamarse Ñuble Unido para no quebrar, hasta que en 1985 recuperó su nombre. Hoy un plan de salvataje propone una sociedad nueva con otra marca.",
         ops:[
          {t:"Aceptar la marca nueva", d:"La deuda se ordena; la gente no reconoce a su equipo.", ef:{plata:26,prestigio:-5}, grupos:{directorio:7,hinchada:-11,comunidad:-6}, mem:"aceptaste cambiar la marca del club para salvar la caja", va:"nub_h_sueldos_3"},
          {t:"Pagar con el nombre puesto", d:"Cuotas largas y plantel chico.", ef:{plata:-12,moral:-3,prestigio:2}, grupos:{hinchada:8,socios:5,tecnico:-6}, mem:"pagaste la deuda sin tocar el nombre", va:"nub_h_sueldos_3"},
          {t:"Buscar salvavidas locales", d:"Empresarios de la zona, con sus condiciones.", ef:{plata:12}, grupos:{comunidad:5,sponsors:4,directorio:-7}, mem:"buscaste salvavidas en la zona", va:"nub_h_sueldos_3"}
         ]},
        {id:"nub_h_sueldos_3", t:"Cuando viene la copa", ctx:"En 2022 Ñublense fue subcampeón y en 2023 jugó la Libertadores; empató con Flamengo y ese mismo año peleaba abajo en el torneo local. Hoy vuelve a haber dos frentes.",
         ops:[
          {t:"Apostar a la copa", d:"Noches grandes con la tabla en rojo.", ef:{plata:10,prestigio:4,moral:-3}, grupos:{hinchada:5,sponsors:5,tecnico:-5}, mem:"priorizaste la copa sobre el torneo", cierra:true},
          {t:"Cuidar la categoría", d:"Sin épica y sin susto.", ef:{plata:-4,prestigio:-3,moral:2}, grupos:{directorio:5,camarin:2,hinchada:-6}, mem:"priorizaste la categoría sobre la copa", cierra:true},
          {t:"Ampliar el plantel", d:"Alcanza para ambos frentes si la plata aguanta.", ef:{plata:-24,moral:2}, grupos:{tecnico:7,camarin:-3,directorio:-7}, mem:"ampliaste el plantel para pelear en dos frentes", cierra:true}
         ]}
      ]
    }]
  }
};
/* se suma a lo que ya hay: hitos en la LÍNEA (el del mismo año y nombre se reemplaza por el de acá, más completo) y arcos
   en ARCOS_EQUIPO (sin duplicar ids). Corre una vez al cargar, después de data-historico.js y data-storylines.js. */
(function sumarHistoriaClubes(){
  Object.keys(HISTORIA_CLUBES).forEach(function(id){
    const H=HISTORIA_CLUBES[id];
    if(typeof HISTORIA_LINEA==="object"&&H.hitos){
      if(!HISTORIA_LINEA[id]) HISTORIA_LINEA[id]=[];
      const L=HISTORIA_LINEA[id];
      H.hitos.forEach(function(h){
        const i=L.findIndex(function(x){ return x&&x.anio===h.anio&&(x.hito===h.hito||x.anio!==2026); });
        if(i>=0&&L[i].hito!=="Hoy") L[i]={anio:h.anio,hito:h.hito,txt:h.txt,fuente:H.fuente}; else if(i<0) L.push({anio:h.anio,hito:h.hito,txt:h.txt,fuente:H.fuente});
      });
    }
    /* los arcos con historia real van PRIMERO: storylines.js arcoElegible toma el primero que no se jugó, y lo primero que
       el jugador vive con el club tiene que enseñarle algo verdadero (antes salía el genérico "Rengo a no bajar") */
    if(typeof ARCOS_EQUIPO==="object"&&H.arcos){
      if(!ARCOS_EQUIPO[id]) ARCOS_EQUIPO[id]=[];
      const nuevos=H.arcos.filter(function(a){ return !ARCOS_EQUIPO[id].some(function(x){ return x.id===a.id; }); });
      ARCOS_EQUIPO[id]=nuevos.concat(ARCOS_EQUIPO[id]);
    }
  });
})();
