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
  },
  /* ---------- UNIÓN LA CALERA · "Cementeros", "Rojos" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Unión_La_Calera (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/CAL.json); redactado a mano desde los hechos. */
  CAL:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Unión_La_Calera", consultado:"2026-12-22",
    apodos:["Cementeros","Rojos"],
    hitos:[
      {anio:1954,hito:"De muchos clubes, uno",txt:"El 26 de enero nace Deportes La Calera por una fusión. Luego se une con Deportes Melón, de Cemento Melón y Minas Navío, y queda Unión La Calera, de rojo."},
      {anio:1961,hito:"Primer ascenso",txt:"Sube por primera vez a Primera División, donde se mantiene hasta 1974."},
      {anio:1977,hito:"La ciudad lo rescata",txt:"En plena crisis, con sueldos pagados por un plan municipal de empleo y riesgo de desaparecer, gente de La Calera se hace cargo del club."},
      {anio:1984,hito:"De vuelta a Primera",txt:"Sube y es campeón del ascenso. La fiesta junta a más de diez mil personas en las calles. Baja en 1986."},
      {anio:1990,hito:"Tercera y regreso",txt:"En febrero cae a Tercera por primera vez y sale de las ligas profesionales. Ese mismo año recupera la categoría."},
      {anio:2000,hito:"Campeón de Tercera",txt:"Tras caer otra vez en 1995, se corona campeón a estadio lleno al ganarle 2-1 a Copiapó."},
      {anio:2010,hito:"Regreso tras 25 años",txt:"Subcampeón de la Primera B, vuelve a la máxima categoría."},
      {anio:2017,hito:"Ascenso por penales",txt:"Campeón del torneo de Transición de la B, gana la promoción a Santiago Wanderers desde los doce pasos."},
      {anio:2018,hito:"El escudo ajeno",txt:"Un exdirigente registra el escudo tradicional con fines comerciales. Desde 2019 el club usa otro y los hinchas protestan. El equipo clasifica a su primera copa."},
      {anio:2020,hito:"Subcampeón",txt:"La mejor campaña de su historia: segundo en Primera y primera clasificación a la Copa Libertadores."},
      {anio:2021,hito:"Vuelve la U",txt:"El escudo tradicional regresa a las camisetas, junto a la insignia nueva."}
    ],
    arcos:[{
      id:"cal_h_escudo", t:"De quién es el club", desc:"Un escudo registrado por un particular, una crisis que salvó la propia ciudad y un estadio con nombre de dirigente.",
      capitulos:[
        {id:"cal_h_escudo_1", t:"La marca registrada", ctx:"A mediados de 2018 un exdirigente registró el escudo tradicional con fines comerciales y el club pasó a usar otro desde 2019, con protestas de la hinchada. Hoy el dueño de un registro te pide plata por una marca que la gente siente suya.",
         ops:[
          {t:"Pagar y recuperar", d:"La galería celebra; el plantel paga la cuenta.", ef:{plata:-22,prestigio:2}, grupos:{hinchada:10,comunidad:5,directorio:-5,tecnico:-4}, mem:"pagaste para que la marca volviera al club", va:"cal_h_escudo_2"},
          {t:"Pelearlo en tribunales", d:"Sale caro, lento y sin garantía.", ef:{plata:-9,prestigio:1}, grupos:{hinchada:4,prensa:5,directorio:-3}, mem:"fuiste a pelear la marca del club", va:"cal_h_escudo_2"},
          {t:"Seguir con el diseño nuevo", d:"No se gasta un peso y la gente no perdona.", ef:{plata:7,prestigio:-3}, grupos:{directorio:4,hinchada:-10,socios:-5}, mem:"dejaste la marca tradicional en manos ajenas", va:"cal_h_escudo_2"}
         ]},
        {id:"cal_h_escudo_2", t:"Que pague el municipio", ctx:"En los años 70 el club estuvo al borde de desaparecer: la Municipalidad pagó sueldos con un plan de empleo y en 1977 gente de La Calera tomó el mando. Hoy la caja no alcanza y el alcalde ofrece ayudar.",
         ops:[
          {t:"Aceptar la ayuda municipal", d:"Se salva el mes; el municipio querrá opinar.", ef:{plata:18,prestigio:-1}, grupos:{comunidad:4,directorio:-6,anfp:-2}, mem:"aceptaste plata municipal para sostener al club", va:"cal_h_escudo_3"},
          {t:"Llamar a los caleranos de siempre", d:"Ponen poco y piden sillón.", ef:{plata:9}, grupos:{socios:7,comunidad:5,directorio:-4}, mem:"buscaste a la gente de La Calera para salvar el club", va:"cal_h_escudo_3"},
          {t:"Apretarse solos", d:"Sin deudas con nadie y con menos plantel.", ef:{plata:6,moral:-5}, grupos:{directorio:5,camarin:-6,hinchada:-3}, mem:"recortaste antes que pedir ayuda", va:"cal_h_escudo_3"}
         ]},
        {id:"cal_h_escudo_3", t:"La casa del rival", ctx:"En 2018 Calera hizo de local en Quillota, la ciudad de San Luis, su máximo rival, y ahí le ganó 6-1 a la U. Hoy el Nicolás Chahuán necesita obras y vuelven a ofrecerte esa cancha.",
         ops:[
          {t:"Irse a Quillota", d:"Cancha grande en la casa del clásico.", ef:{plata:12,moral:-1}, grupos:{sponsors:4,hinchada:-9,comunidad:-4}, mem:"llevaste la localía a Quillota", cierra:true},
          {t:"Quedarse con aforo reducido", d:"En La Calera, apretados y con plata de menos.", ef:{plata:-10,moral:2}, grupos:{hinchada:7,comunidad:4,anfp:-5}, mem:"te quedaste en La Calera con el estadio a medias", cierra:true},
          {t:"Buscar otra ciudad", d:"Ni Quillota ni casa: todos viajan.", ef:{plata:-8,prestigio:1}, grupos:{hinchada:-3,comunidad:-3,camarin:-2,anfp:3}, mem:"evitaste Quillota buscando otra cancha", cierra:true}
         ]}
      ]
    },{
      id:"cal_h_altura", t:"De Tercera a Libertadores", desc:"El mismo club que cayó al fútbol amateur peleó un título hasta el final. Ninguna de las dos cosas dura sola.",
      capitulos:[
        {id:"cal_h_altura_1", t:"Borrón y plantel nuevo", ctx:"En 2017 se rehízo el plantel completo y el equipo pasó del fondo de la tabla a ganar el torneo de Transición de la B y subir. Hoy el técnico pide otra limpieza total.",
         ops:[
          {t:"Limpiar el plantel", d:"Finiquitos caros y un camarín de desconocidos.", ef:{plata:-20,moral:-2,prestigio:1}, grupos:{tecnico:8,camarin:-8,hinchada:-2}, mem:"rehiciste el plantel entero", va:"cal_h_altura_2"},
          {t:"Cambiar solo lo urgente", d:"Menos ruido y los mismos problemas.", ef:{plata:-6,moral:1}, grupos:{camarin:3,tecnico:-5,hinchada:-2}, mem:"cambiaste apenas lo urgente", va:"cal_h_altura_2"},
          {t:"No gastar y confiar", d:"La caja agradece; el técnico, no.", ef:{plata:10,prestigio:-2}, grupos:{directorio:5,tecnico:-8,camarin:3}, mem:"negaste la limpieza y confiaste en los que estaban", va:"cal_h_altura_2"}
         ]},
        {id:"cal_h_altura_2", t:"El goleador se va", ctx:"En 2018, después de una gran primera rueda, el goleador partió a México y el equipo perdió ocho partidos seguidos. Hoy, en la mitad del torneo, llega una oferta por tu delantero.",
         ops:[
          {t:"Venderlo", d:"Plata que el club no suele ver.", ef:{plata:30,moral:-6}, grupos:{directorio:7,camarin:-4,hinchada:-7}, mem:"vendiste al goleador a mitad de torneo", va:"cal_h_altura_3"},
          {t:"Retenerlo", d:"Juega molesto y la oferta puede no volver.", ef:{plata:-8,moral:1,prestigio:1}, grupos:{hinchada:6,directorio:-7,camarin:-1}, mem:"retuviste al goleador", va:"cal_h_altura_3"},
          {t:"Vender y traer dos", d:"Se gasta casi todo y hay que adaptarlos.", ef:{plata:6,moral:-3}, grupos:{tecnico:-3,camarin:-2,directorio:3}, mem:"vendiste al goleador y trajiste dos reemplazos", va:"cal_h_altura_3"}
         ]},
        {id:"cal_h_altura_3", t:"Copa o torneo", ctx:"En la Sudamericana 2022 Calera igualó en puntos y diferencia de goles con Santos y quedó fuera por un solo gol; ese año terminó 11.º y sin copa siguiente. Hoy vuelve a chocar la copa con el torneo.",
         ops:[
          {t:"Todo a la copa", d:"Noches que no se olvidan y tabla descuidada.", ef:{plata:8,prestigio:4,moral:-3}, grupos:{hinchada:6,sponsors:4,tecnico:-4}, mem:"apostaste por la copa sobre el torneo", cierra:true},
          {t:"Todo al torneo", d:"Seguro y gris.", ef:{plata:-4,prestigio:-3,moral:2}, grupos:{directorio:4,camarin:2,hinchada:-6}, mem:"guardaste titulares para el torneo", cierra:true},
          {t:"Reforzar para los dos", d:"La planilla queda al límite.", ef:{plata:-22,moral:2}, grupos:{tecnico:6,camarin:-3,directorio:-7}, mem:"reforzaste el plantel para dos frentes", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES LA SERENA · "Granates", "Papayeros" · (LSE es La Serena; LSC es Lota Schwager) ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_La_Serena (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/LSE.json); redactado a mano desde los hechos. */
  LSE:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_La_Serena", consultado:"2026-12-22",
    apodos:["Granates","Papayeros"],
    hitos:[
      {anio:1955,hito:"El primero del norte",txt:"El 9 de diciembre nace el club sobre la selección amateur, tres veces campeona nacional. Es el primer equipo del norte en el profesionalismo."},
      {anio:1958,hito:"Casi campeón",txt:"Recién ascendido, termina tercero en Primera, a un punto del campeón."},
      {anio:1960,hito:"Copa Chile",txt:"Le gana 4-1 a Santiago Wanderers la final."},
      {anio:1976,hito:"Fin de una época",txt:"Termina último y baja, tras 14 años seguidos en Primera."},
      {anio:1996,hito:"De vuelta",txt:"Campeón de la segunda categoría. Ya lo había sido en 1957 y 1987."},
      {anio:2009,hito:"Limpieza y semifinal",txt:"Último en el Apertura, saca a diez jugadores, suma gente formada en casa y llega a semifinales en el Clausura."},
      {anio:2012,hito:"Otra caída",txt:"Baja a la Primera B, donde vive crisis de plata e institucionales."},
      {anio:2020,hito:"Ascenso por penales",txt:"En enero gana a Temuco la definición del torneo 2019 en el Estadio Nacional."},
      {anio:2022,hito:"Cae todo",txt:"Descienden el primer equipo, todas las categorías masculinas y la rama femenina. Estalla una crisis dirigencial."},
      {anio:2023,hito:"Quién decidía",txt:"Una demanda de un exgerente sostiene que las decisiones las tomaba un representante; un reportaje de televisión informa pagos irregulares atribuidos a él."},
      {anio:2024,hito:"Campeón de la B",txt:"Gana la Primera B y vuelve a la máxima categoría."}
    ],
    arcos:[{
      id:"lse_h_mando", t:"Quién manda", desc:"El club ha buscado plata donde fuera. La pregunta es qué se entrega a cambio.",
      capitulos:[
        {id:"lse_h_mando_1", t:"El representante amigo", ctx:"En 2023 un exgerente sostuvo en una demanda que las decisiones del club las tomaba un representante. Hoy un agente te ofrece traer medio plantel a bajo costo si le dejas opinar en todo.",
         ops:[
          {t:"Abrirle la puerta", d:"Plantel barato; el mando se diluye.", ef:{plata:16,prestigio:-4}, grupos:{directorio:4,tecnico:-7,hinchada:-5,prensa:-4}, mem:"dejaste que un representante metiera mano en el plantel", va:"lse_h_mando_2"},
          {t:"Negociar jugador por jugador", d:"Más trabajo y precios peores.", ef:{plata:-8,prestigio:1}, grupos:{tecnico:5,directorio:-2,sponsors:2}, mem:"trataste con el representante jugador por jugador", va:"lse_h_mando_2"},
          {t:"No tratar con él", d:"Limpio y con el plantel corto.", ef:{moral:-3,prestigio:3}, grupos:{hinchada:5,prensa:3,directorio:-5,tecnico:-3}, mem:"cerraste la puerta al representante", va:"lse_h_mando_2"}
         ]},
        {id:"lse_h_mando_2", t:"Plata de fuera", ctx:"En 2013, con una crisis acentuada, la sociedad que manejaba el club salió a buscar inversionistas y sacó a gran parte del plantel. Hoy vuelve a faltar caja y hay un grupo interesado.",
         ops:[
          {t:"Venderle parte del club", d:"Entra plata y otro que manda.", ef:{plata:28}, grupos:{directorio:-6,socios:-7,sponsors:6,hinchada:-2}, mem:"vendiste parte del club a inversionistas", va:"lse_h_mando_3"},
          {t:"Recortar el plantel", d:"Se ahorra a costa del camarín.", ef:{plata:14,moral:-5,prestigio:-2}, grupos:{camarin:-8,directorio:4,hinchada:-4}, mem:"recortaste el plantel para cuadrar la caja", va:"lse_h_mando_3"},
          {t:"Buscar apoyo en el comercio local", d:"Muchos aportes chicos.", ef:{plata:5,moral:-1}, grupos:{comunidad:8,sponsors:3,directorio:-3}, mem:"buscaste plata en el comercio de la ciudad", va:"lse_h_mando_3"}
         ]},
        {id:"lse_h_mando_3", t:"Primero las cotizaciones", ctx:"En 2014-15 un rival quiso quitarle la categoría por los pagos de cotizaciones; la ANFP lo rechazó y La Serena se salvó. Hoy hay plata para las cotizaciones o para los premios prometidos, no para ambos.",
         ops:[
          {t:"Pagar las cotizaciones", d:"Nada que reprochar; el camarín se siente estafado.", ef:{plata:-9,moral:-5,prestigio:2}, grupos:{anfp:5,camarin:-6,directorio:3}, mem:"pusiste las cotizaciones antes que los premios", cierra:true},
          {t:"Pagar los premios", d:"El grupo responde; queda un flanco abierto.", ef:{plata:-9,moral:6,prestigio:-3}, grupos:{camarin:8,anfp:-8,prensa:-3}, mem:"pagaste los premios y dejaste las cotizaciones atrás", cierra:true},
          {t:"Vender un jugador y pagar todo", d:"Cumples con todos y pierdes en la cancha.", ef:{plata:6,prestigio:-1}, grupos:{anfp:3,camarin:2,hinchada:-7,tecnico:-5}, mem:"vendiste un jugador para pagarle a todos", cierra:true}
         ]}
      ]
    },{
      id:"lse_h_portada", t:"La Portada", desc:"Un estadio municipal, una cantera que alguna vez salvó el año y un ídolo que se despidió mal.",
      capitulos:[
        {id:"lse_h_portada_1", t:"Sacar a los que sobran", ctx:"En 2009, tras terminar último, el club excluyó a diez jugadores, sumó formados en casa y llegó a semifinales. Hoy el equipo va colista.",
         ops:[
          {t:"Cortar y subir juveniles", d:"Golpe fuerte, sin garantía de repetirlo.", ef:{plata:-12,moral:-3,capital:3}, grupos:{hinchada:5,comunidad:4,camarin:-9}, mem:"sacaste a varios y subiste a los juveniles", va:"lse_h_portada_2"},
          {t:"Fichar encima", d:"Planilla inflada y caras nuevas.", ef:{plata:-22,moral:2,prestigio:1}, grupos:{tecnico:6,camarin:-3,directorio:-7}, mem:"fichaste encima del plantel que iba último", va:"lse_h_portada_2"},
          {t:"Aguantar al grupo", d:"Paz adentro y bronca afuera.", ef:{plata:4,moral:3}, grupos:{camarin:6,hinchada:-9,prensa:-3}, mem:"respaldaste al plantel que iba último", va:"lse_h_portada_2"}
         ]},
        {id:"lse_h_portada_2", t:"La despedida del capitán", ctx:"En 2018 el capitán y goleador histórico se retiró en La Portada: lo sacaron en el segundo tiempo y el equipo perdió con un autogol. Hoy tu referente anuncia que se retira y el partido vale puntos.",
         ops:[
          {t:"Los noventa para él", d:"Se despide como merece, cueste lo que cueste.", ef:{moral:4,prestigio:-1}, grupos:{hinchada:8,camarin:5,tecnico:-6}, mem:"dejaste que el capitán jugara entero su despedida", va:"lse_h_portada_3"},
          {t:"Que mande el técnico", d:"Se juega por los puntos.", ef:{moral:-2,prestigio:1}, grupos:{tecnico:6,hinchada:-7,camarin:-3}, mem:"dejaste que el técnico sacara al capitán en su despedida", va:"lse_h_portada_3"},
          {t:"Homenaje aparte, con amistoso", d:"Cuesta plata y se separa la fiesta de los puntos.", ef:{plata:-9}, grupos:{hinchada:4,comunidad:3,tecnico:2,directorio:-4}, mem:"le organizaste al capitán un homenaje aparte", va:"lse_h_portada_3"}
         ]},
        {id:"lse_h_portada_3", t:"El estadio es de todos", ctx:"La Portada es municipal y se remodeló desde 2013 con fondos públicos; su nombre viene de la antigua puerta de piedra de la ciudad. Hoy el municipio quiere usarla para un evento en fecha de partido.",
         ops:[
          {t:"Ceder el recinto", d:"El alcalde queda contento; tu gente viaja.", ef:{plata:7,moral:-3}, grupos:{comunidad:4,hinchada:-8,camarin:-2}, mem:"cediste La Portada para un evento", cierra:true},
          {t:"Defender la fecha", d:"Juegas en casa y el dueño toma nota.", ef:{moral:3,prestigio:-1}, grupos:{hinchada:7,comunidad:-6,directorio:-2}, mem:"peleaste tu fecha en La Portada", cierra:true},
          {t:"Jugar en horario incómodo", d:"Caben los dos y nadie queda feliz.", ef:{plata:-5,prestigio:1}, grupos:{comunidad:3,sponsors:-5,hinchada:-2}, mem:"moviste el horario para compartir La Portada", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES CONCEPCIÓN · "León de Collao", "Lilas" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Social_y_de_Deportes_Concepción (consultado 2026-12-22). Hechos verificados contra el texto de
     la página (scripts/historia/DCO.json); redactado a mano desde los hechos. */
  DCO:{
    fuente:"https://es.wikipedia.org/wiki/Club_Social_y_de_Deportes_Concepción", consultado:"2026-12-22",
    apodos:["León de Collao","Lilas","Conce"],
    hitos:[
      {anio:1966,hito:"Cuatro clubes, uno lila",txt:"Galvarino, Liverpool, Juvenil Unido y Santa Fe se fusionan, con apoyo de Lord Cochrane, para dar a la ciudad un equipo profesional."},
      {anio:1975,hito:"Subcampeón",txt:"Segundo en Primera, a dos puntos de Unión Española, con jugadores formados en casa como base."},
      {anio:1981,hito:"Primer descenso",txt:"Baja a Segunda con deudas que van a pesar por décadas. Vuelve en 1984 con un penal en el último minuto."},
      {anio:1991,hito:"Libertadores",txt:"Juega por primera vez la Copa Libertadores y pasa a segunda fase."},
      {anio:2001,hito:"Segunda Libertadores",txt:"Le gana 3-2 a San Lorenzo, avanza y cae con Vasco da Gama. La copa evita por un rato el receso."},
      {anio:2008,hito:"Castigo",txt:"Sin acreditar financiamiento, pierde puntos, queda fuera del Clausura y baja a Primera B."},
      {anio:2016,hito:"Desafiliado",txt:"El 26 de abril el Consejo de Presidentes lo expulsa del fútbol profesional: 38 votos a favor y 3 en contra. Los hinchas reactivan el Club Social."},
      {anio:2018,hito:"Desde Tercera B",txt:"Empieza de nuevo en la quinta categoría y asciende."},
      {anio:2019,hito:"Vuelta al profesionalismo",txt:"Le gana 3-2 a Limache ante unas 28.000 personas en Collao y vuelve a ser profesional."},
      {anio:2020,hito:"Al borde",txt:"Pierde el partido clave en Segunda; un fallo contra Vallenar, por sueldos impagos, lo mantiene en la categoría."},
      {anio:2025,hito:"De vuelta arriba",txt:"Un fallo de enero lo sube a Primera B y en diciembre gana la liguilla en Calama: regresa a Primera después de 17 años."}
    ],
    arcos:[{
      id:"dco_h_resistencia", t:"La resistencia", desc:"Concesionarias que prometieron plata, un castigo, una expulsión y los hinchas que lo levantaron.",
      capitulos:[
        {id:"dco_h_resistencia_1", t:"Los salvadores", ctx:"En 2007 se vendió el 90 % del club a inversionistas por unos 1000 millones de pesos; en 2008 los recursos no llegaban, hubo sueldos atrasados y vino el castigo. Hoy otro grupo promete plata grande a cambio del control.",
         ops:[
          {t:"Entregar el control", d:"Caja ahora; si no cumplen, ya no mandas.", ef:{plata:30,prestigio:-2}, grupos:{directorio:-7,socios:-9,hinchada:-4,sponsors:6}, mem:"entregaste el control del León a un grupo que prometió plata", va:"dco_h_resistencia_2"},
          {t:"Exigir garantías antes", d:"Se demoran y algunos se bajan.", ef:{plata:5,moral:-2}, grupos:{socios:5,directorio:2,sponsors:-4}, mem:"pediste garantías antes de firmar con los inversionistas", va:"dco_h_resistencia_2"},
          {t:"Seguir con lo que hay", d:"Sin dueño nuevo y con la billetera flaca.", ef:{plata:-8,moral:-3,prestigio:2}, grupos:{socios:9,hinchada:6,tecnico:-7}, mem:"preferiste un club pobre y propio", va:"dco_h_resistencia_2"}
         ]},
        {id:"dco_h_resistencia_2", t:"Acredita el presupuesto", ctx:"En 2008 el club no pudo acreditar financiamiento y bajó por fallo; en 2016 fue desafiliado. Hoy la ANFP pide respaldo del presupuesto y faltan números.",
         ops:[
          {t:"Recortar hasta que cuadre", d:"Se cumple con un plantel mucho menor.", ef:{plata:12,moral:-6,prestigio:-2}, grupos:{anfp:7,camarin:-7,hinchada:-4}, mem:"recortaste el plantel para acreditar el presupuesto", va:"dco_h_resistencia_3"},
          {t:"Salir a buscar avales", d:"Favores que se devuelven.", ef:{plata:8,prestigio:-1}, grupos:{anfp:3,directorio:-6,sponsors:4}, mem:"juntaste avales para que la ANFP te creyera", va:"dco_h_resistencia_3"},
          {t:"Campaña de socios", d:"La gente responde, aunque no alcanza de inmediato.", ef:{plata:6,moral:2}, grupos:{socios:9,hinchada:5,anfp:-6}, mem:"le pediste a la gente que salvara el presupuesto", va:"dco_h_resistencia_3"}
         ]},
        {id:"dco_h_resistencia_3", t:"Los que no se fueron", ctx:"En 2016 un grupo de hinchas reactivó el Club Social, marchó por la ciudad y llevó más de 18.000 personas a Collao. Hoy los socios piden voz en las decisiones grandes.",
         ops:[
          {t:"Darles voto", d:"El club vuelve a ser de ellos y decide más lento.", ef:{moral:3,plata:-4}, grupos:{socios:10,hinchada:7,directorio:-8}, mem:"les diste voto a los socios que levantaron el club", cierra:true},
          {t:"Solo informar", d:"Cuentas claras, sin voto.", ef:{prestigio:1}, grupos:{socios:-3,directorio:4,hinchada:-2}, mem:"les rendiste cuentas a los socios sin darles voto", cierra:true},
          {t:"Mandar desde arriba", d:"Rápido y con la galería en contra.", ef:{plata:9,moral:-3}, grupos:{directorio:6,socios:-10,hinchada:-7}, mem:"dejaste fuera a los que habían salvado el club", cierra:true}
         ]}
      ]
    },{
      id:"dco_h_leon", t:"El león sin casa", desc:"Siete estadios en 910 días, un león registrado por otros y una cantera a la que se le pidió demasiado.",
      capitulos:[
        {id:"dco_h_leon_1", t:"Sin Collao", ctx:"Con las obras para la Copa América 2015, Concepción jugó de local en siete estadios durante 910 días, sobre todo en Hualpén. Hoy Collao, que es municipal, vuelve a cerrarse.",
         ops:[
          {t:"Volver a Hualpén", d:"Cerca y chico: la cancha hay que acondicionarla.", ef:{plata:-9,moral:-2}, grupos:{hinchada:4,comunidad:3,anfp:-5}, mem:"volviste a Hualpén para no salir de la zona", va:"dco_h_leon_2"},
          {t:"Arrendar un estadio grande fuera", d:"Cancha buena, galerías vacías.", ef:{plata:-12,prestigio:1}, grupos:{camarin:4,hinchada:-9,directorio:-2}, mem:"sacaste al León de Concepción", va:"dco_h_leon_2"},
          {t:"Pelear fechas en Collao", d:"Partidos en casa a ratos y con la autoridad molesta.", ef:{moral:2,prestigio:-1}, grupos:{hinchada:7,comunidad:-6,anfp:-2}, mem:"peleaste cada fecha posible en Collao", va:"dco_h_leon_2"}
         ]},
        {id:"dco_h_leon_2", t:"Recuperar el león", ctx:"En 1998 el club cambió el escudo municipal por una cabeza de león, que quedó registrada a nombre de la antigua sociedad anónima; al volver como corporación usó otra vez el águila. Hoy se puede negociar.",
         ops:[
          {t:"Comprar el registro", d:"Vuelve el león; se va plata de refuerzos.", ef:{plata:-16,prestigio:2}, grupos:{hinchada:8,sponsors:3,tecnico:-5}, mem:"compraste de vuelta el león", va:"dco_h_leon_3"},
          {t:"Quedarse con el águila", d:"La historia de la ciudad, sin costo y sin el símbolo querido.", ef:{plata:6,prestigio:-1}, grupos:{comunidad:4,directorio:3,hinchada:-7}, mem:"te quedaste con el águila en el pecho", va:"dco_h_leon_3"},
          {t:"Diseñar un león nuevo", d:"Cuesta menos que comprar y a muchos les sabe a copia.", ef:{plata:-5}, grupos:{sponsors:4,socios:-4,hinchada:-2}, mem:"mandaste dibujar un león nuevo", va:"dco_h_leon_3"}
         ]},
        {id:"dco_h_leon_3", t:"Que salven los cabros", ctx:"En 2002, ahogado en deudas, el club les encargó salvar la categoría a los juveniles campeones sub-20 de 2000, y no alcanzó. Hoy la tabla aprieta y la cantera es lo único barato.",
         ops:[
          {t:"Cargarles el equipo", d:"Ahorro grande y mucho peso sobre chicos.", ef:{plata:14,moral:-4,capital:2}, grupos:{directorio:5,hinchada:-4,tecnico:-6}, mem:"les cargaste a los juveniles la permanencia", cierra:true},
          {t:"Rodearlos de experiencia", d:"Cuesta, pero no quedan solos.", ef:{plata:-20,moral:4,prestigio:2}, grupos:{camarin:6,hinchada:4,directorio:-7}, mem:"rodeaste a la cantera con gente de experiencia", cierra:true},
          {t:"Meterlos de a poco", d:"Ni ahorro ni apuesta completa.", ef:{plata:-5,moral:1}, grupos:{tecnico:4,comunidad:2,directorio:-2}, mem:"fuiste subiendo a los juveniles de a poco", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- UNIVERSIDAD DE CONCEPCIÓN · "Campanil" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_Universidad_de_Concepción_(fútbol) (consultado 2026-12-22). Hechos verificados contra
     el texto de la página (scripts/historia/UDC.json); redactado a mano desde los hechos. */
  UDC:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_Universidad_de_Concepción_(fútbol)", consultado:"2026-12-22",
    apodos:["Campanil","UdeC","U de Conce","Los del Foro"],
    hitos:[
      {anio:1994,hito:"El club de la universidad",txt:"El 8 de agosto nace la rama de fútbol, heredera del Club Deportivo Universitario de estudiantes y funcionarios."},
      {anio:1997,hito:"Al profesionalismo",txt:"Campeón de Tercera División, sube a la Primera B."},
      {anio:2002,hito:"Primera vez arriba",txt:"Subcampeón de la B, asciende a Primera División."},
      {anio:2004,hito:"Libertadores a los diez años",txt:"Juega la Copa Libertadores tras su primer año en Primera, y también la Sudamericana."},
      {anio:2007,hito:"Final del Clausura",txt:"Llega a la final y la pierde con Colo-Colo."},
      {anio:2009,hito:"Primera Copa Chile",txt:"El 17 de febrero le gana 2-1 a Deportes Ovalle: su primer título como profesional."},
      {anio:2012,hito:"Primer descenso",txt:"Tras diez años seguidos arriba, pierde la promoción con Everton. Vuelve en 2013 como campeón de la B."},
      {anio:2015,hito:"Segunda Copa",txt:"Gana la Copa Chile 2014-15, 3-2 a Palestino."},
      {anio:2018,hito:"Subcampeón",txt:"Segundo en Primera y clasificado a la fase de grupos de la Libertadores."},
      {anio:2021,hito:"Partido único",txt:"Pierde 1-0 con Colo-Colo el duelo por la permanencia del torneo 2020 y baja por segunda vez."},
      {anio:2025,hito:"Campeón y de vuelta",txt:"Gana 3-0 en Copiapó en la última fecha y es campeón de la Liga de Ascenso."}
    ],
    arcos:[{
      id:"udc_h_campanil", t:"Bajo el Campanil", desc:"Un club que pertenece a una universidad, juega en un estadio que no es suyo y alguna vez tuvo alumnos en el plantel.",
      capitulos:[
        {id:"udc_h_campanil_1", t:"Exámenes o entrenamiento", ctx:"En 1999 en el plantel convivían alumnos regulares de la universidad con los refuerzos. Hoy tres de tus juveniles quieren estudiar una carrera y chocan con los horarios.",
         ops:[
          {t:"Acomodar los entrenamientos", d:"El club cumple su sello; el técnico pierde horas.", ef:{plata:-4,prestigio:3}, grupos:{comunidad:8,socios:4,tecnico:-7}, mem:"acomodaste los entrenamientos para que estudiaran", va:"udc_h_campanil_2"},
          {t:"Fútbol primero", d:"Se gana disciplina y se pierde identidad.", ef:{moral:-2,prestigio:-2}, grupos:{tecnico:7,comunidad:-6,camarin:-2}, mem:"les dijiste a los juveniles que el fútbol va primero", va:"udc_h_campanil_2"},
          {t:"Becas y horario parcial", d:"Sale plata y nadie queda del todo cómodo.", ef:{plata:-11,capital:3}, grupos:{comunidad:4,directorio:-3,tecnico:-2}, mem:"pusiste becas para que no dejaran de estudiar", va:"udc_h_campanil_2"}
         ]},
        {id:"udc_h_campanil_2", t:"El convenio", ctx:"En 2001 el club firmó un convenio de cooperación con Huachipato y en 2002 subió a Primera. Hoy un club más grande propone una alianza con jugadores a préstamo y voz en el fútbol.",
         ops:[
          {t:"Firmar la alianza", d:"Plantel mejor y decisiones compartidas.", ef:{plata:14,prestigio:-2}, grupos:{tecnico:5,directorio:-5,hinchada:-4}, mem:"firmaste una alianza con un club más grande", va:"udc_h_campanil_3"},
          {t:"Rechazarla", d:"Autonomía y plantel corto.", ef:{plata:-6,prestigio:2}, grupos:{socios:5,hinchada:3,tecnico:-6}, mem:"rechazaste tutelas sobre el Campanil", va:"udc_h_campanil_3"},
          {t:"Solo préstamos", d:"Sin voz ajena, y te mandan a los que no usan.", ef:{plata:5,moral:-1}, grupos:{camarin:-3,tecnico:2,directorio:2}, mem:"aceptaste préstamos sin firmar alianza", va:"udc_h_campanil_3"}
         ]},
        {id:"udc_h_campanil_3", t:"Collao se comparte", ctx:"Collao es municipal y lo comparten tres clubes; la UdeC ha tenido que irse a Talcahuano y, en 2009 y 2010, a Yumbel. Hoy te topas en la misma fecha con Deportes Concepción.",
         ops:[
          {t:"Ceder y salir de la ciudad", d:"Sin pelea con el vecino; tu gente no llega.", ef:{plata:-7,moral:-3}, grupos:{anfp:4,hinchada:-7,comunidad:2}, mem:"cediste Collao y te fuiste a otra cancha", cierra:true},
          {t:"Pelear la fecha", d:"Te quedas en casa y enciendes a la ciudad.", ef:{moral:3,prestigio:-1}, grupos:{hinchada:7,comunidad:-6,anfp:-3}, mem:"peleaste Collao contra Deportes Concepción", cierra:true},
          {t:"Proponer doble jornada", d:"Comparten gastos y el pasto lo resiente.", ef:{plata:9,moral:-1}, grupos:{comunidad:3,camarin:-6,sponsors:3}, mem:"propusiste una doble jornada en Collao", cierra:true}
         ]}
      ]
    },{
      id:"udc_h_frentes", t:"Dos frentes", desc:"Copa internacional y descenso pueden tocar en años seguidos. A este club ya le pasó.",
      capitulos:[
        {id:"udc_h_frentes_1", t:"El cansancio de la copa", ctx:"En 2018 la UdeC fue subcampeón; en 2019, jugando la Libertadores, acusó el cansancio y era colista cuando se suspendió el torneo. Hoy clasificas a una copa con un plantel justo.",
         ops:[
          {t:"Fichar para la copa", d:"Llegan nombres y sube la planilla.", ef:{plata:-22,prestigio:3}, grupos:{hinchada:6,sponsors:5,directorio:-7,camarin:-2}, mem:"reforzaste el plantel pensando en la copa", va:"udc_h_frentes_2"},
          {t:"Jugar la copa con suplentes", d:"El torneo a salvo, la vitrina regalada.", ef:{prestigio:-4,moral:1}, grupos:{tecnico:3,hinchada:-7,sponsors:-4}, mem:"mandaste suplentes a la copa", va:"udc_h_frentes_2"},
          {t:"Titulares en todo", d:"Épica y piernas fundidas.", ef:{plata:8,moral:-4,prestigio:2}, grupos:{hinchada:5,camarin:-7,directorio:3}, mem:"jugaste todo con los titulares", va:"udc_h_frentes_2"}
         ]},
        {id:"udc_h_frentes_2", t:"Los campeones de abajo", ctx:"En 2021 el Sub-21 fue campeón invicto mientras el primer equipo peleaba no caer a Segunda. Hoy la juvenil gana todo y el equipo grande no.",
         ops:[
          {t:"Subirlos de golpe", d:"Aire fresco y sin red.", ef:{plata:7,moral:-2,capital:3}, grupos:{hinchada:6,camarin:-6,comunidad:3}, mem:"subiste de golpe a los campeones juveniles", va:"udc_h_frentes_3"},
          {t:"Dejarlos madurar", d:"Se cuida la cantera y sigue faltando gol.", ef:{moral:-1,capital:2}, grupos:{tecnico:3,hinchada:-6,comunidad:2}, mem:"dejaste madurar a la juvenil", va:"udc_h_frentes_3"},
          {t:"Fichar experiencia", d:"Los chicos miran cómo les tapan el puesto.", ef:{plata:-18,moral:3}, grupos:{camarin:5,comunidad:-5,directorio:-4}, mem:"fichaste por encima de la juvenil campeona", va:"udc_h_frentes_3"}
         ]},
        {id:"udc_h_frentes_3", t:"El tercer entrenador", ctx:"En 2012 pasaron tres entrenadores por el Campanil y el año terminó en el primer descenso. Hoy el directorio quiere cortar al segundo de la temporada.",
         ops:[
          {t:"Cortarlo", d:"Cambio inmediato y otro finiquito.", ef:{plata:-13,moral:2}, grupos:{directorio:6,tecnico:-8,prensa:2}, mem:"cambiaste otra vez de entrenador", cierra:true},
          {t:"Sostenerlo", d:"Estabilidad con tu nombre de aval.", ef:{moral:-2,prestigio:2}, grupos:{tecnico:7,camarin:3,directorio:-7,hinchada:-4}, mem:"sostuviste al entrenador para no repetir la historia", cierra:true},
          {t:"Poner a alguien de la casa", d:"Barato y verde.", ef:{plata:-4,prestigio:-2}, grupos:{comunidad:5,camarin:2,prensa:-4}, mem:"le entregaste la banca a alguien de la casa", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES LIMACHE · "Tomateros" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Limache (consultado 2026-12-22). Hechos verificados contra el texto de la página
     (scripts/historia/LIM.json); redactado a mano desde los hechos. Club nuevo: poca historia. */
  LIM:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Limache", consultado:"2026-12-22",
    apodos:["Tomateros","Cerveceros","El tomate mecánico"],
    hitos:[
      {anio:2012,hito:"La ciudad vuelve a tener equipo",txt:"El 8 de noviembre se funda el club, cuatro años después de la desafiliación de Deportes Municipal Limache."},
      {anio:2013,hito:"Campeón al debutar",txt:"Gana la Tercera B en su primer año."},
      {anio:2018,hito:"Primera Copa Chile",txt:"Juega el torneo por primera vez y cae por penales con Copiapó."},
      {anio:2019,hito:"Se escapa el ascenso",txt:"Pierde 3-2 con Deportes Concepción el partido decisivo."},
      {anio:2020,hito:"Profesional",txt:"Gana la Tercera A, con la final por penales ya en febrero de 2021."},
      {anio:2021,hito:"Sin cancha en casa",txt:"Limache no tiene un recinto que cumpla las exigencias: se muda a Quillota y desde 2023 a La Calera."},
      {anio:2023,hito:"Campeón de Segunda",txt:"Una sola derrota en 26 partidos, la mejor campaña de la división."},
      {anio:2024,hito:"A Primera",txt:"En su primer año en la B gana la liguilla: 4-3 en penales a Rangers en Talca. Sube sin haber descendido nunca."},
      {anio:2025,hito:"Debut y final",txt:"Le gana a Colo-Colo por el torneo y por la Copa Chile, y es subcampeón de esta última."}
    ],
    arcos:[{
      id:"lim_h_casa", t:"El tomate sin casa", desc:"Nació para que Limache tuviera equipo y juega en la ciudad de otros.",
      capitulos:[
        {id:"lim_h_casa_1", t:"Traer el equipo de vuelta", ctx:"Desde que llegó al profesionalismo en 2021, Limache juega fuera porque en la ciudad no hay un recinto que cumpla las exigencias. Hoy hay una propuesta para acondicionar una cancha propia.",
         ops:[
          {t:"Invertir en Limache", d:"La casa en camino y el plantel flaco.", ef:{plata:-24,capital:4}, grupos:{comunidad:10,hinchada:7,tecnico:-7,directorio:-5}, mem:"invertiste para que Limache volviera a jugar en casa", va:"lim_h_casa_2"},
          {t:"Seguir arrendando", d:"Se compite mejor y se echa raíz en otro lado.", ef:{plata:8,moral:1}, grupos:{tecnico:4,comunidad:-7,hinchada:-4}, mem:"seguiste jugando en estadio ajeno", va:"lim_h_casa_2"},
          {t:"Pedirle la mitad al municipio", d:"Menos gasto y plazos de otros.", ef:{plata:-9,prestigio:-1}, grupos:{comunidad:5,hinchada:2,directorio:-3}, mem:"pediste al municipio compartir la obra", va:"lim_h_casa_2"}
         ]},
        {id:"lim_h_casa_2", t:"La comunidad quiere parte", ctx:"El club se fundó en 2012 porque la comunidad quería volver a tener quién representara a la ciudad. Hoy un grupo de vecinos pide entrar como socios con voz.",
         ops:[
          {t:"Abrir el registro de socios", d:"Gente adentro, y con opinión.", ef:{plata:6,moral:1}, grupos:{socios:9,comunidad:7,directorio:-7}, mem:"abriste el club a los socios de Limache", va:"lim_h_casa_3"},
          {t:"Abonos sin voto", d:"Entra plata, no entra nadie a la mesa.", ef:{plata:10,prestigio:-1}, grupos:{directorio:4,comunidad:-5,hinchada:2}, mem:"vendiste abonos sin dar voz", va:"lim_h_casa_3"},
          {t:"Dejarlo como está", d:"Se decide rápido y se enfría el barrio.", ef:{moral:1}, grupos:{directorio:5,comunidad:-8,socios:-4}, mem:"dejaste el club en las mismas manos", va:"lim_h_casa_3"}
         ]},
        {id:"lim_h_casa_3", t:"El grande quiere taquilla", ctx:"En 2025 Limache le ganó dos veces a Colo-Colo en Quillota, por el torneo y por la copa. Hoy te ofrecen llevar ese partido a un estadio grande en la capital.",
         ops:[
          {t:"Venderlo", d:"La recaudación del año en una tarde.", ef:{plata:26,moral:-5}, grupos:{directorio:7,hinchada:-9,camarin:-4}, mem:"vendiste la localía contra un grande", cierra:true},
          {t:"Jugarlo en la zona", d:"Ahí ya supiste ganarlo.", ef:{plata:-5,moral:4}, grupos:{hinchada:8,comunidad:5,directorio:-4}, mem:"jugaste contra el grande cerca de tu gente", cierra:true},
          {t:"Más entradas para la visita", d:"Caja mayor, de visita en tu partido.", ef:{plata:12,moral:-2}, grupos:{sponsors:4,hinchada:-5,anfp:2}, mem:"llenaste el estadio con hinchada ajena", cierra:true}
         ]}
      ]
    },{
      id:"lim_h_sinbajar", t:"Nunca supimos bajar", desc:"Doce años subiendo. Nadie en el club sabe cómo se vive al revés.",
      capitulos:[
        {id:"lim_h_sinbajar_1", t:"La primera vez abajo", ctx:"Entre 2012 y 2024 Limache subió hasta Primera sin conocer el descenso. Hoy la tabla te deja peleando abajo y el camarín no conoce ese miedo.",
         ops:[
          {t:"Decir la verdad al grupo", d:"Nombrar el descenso asusta y ordena.", ef:{moral:-3,prestigio:2}, grupos:{camarin:-4,tecnico:6,prensa:3}, mem:"le hablaste de descenso al plantel sin adornos", va:"lim_h_sinbajar_2"},
          {t:"Proteger el ánimo", d:"Nadie se asusta; nadie se prepara.", ef:{moral:4,prestigio:-2}, grupos:{camarin:5,directorio:-5,prensa:-3}, mem:"evitaste hablar de descenso", va:"lim_h_sinbajar_2"},
          {t:"Traer gente que ya la vivió", d:"Oficio caro.", ef:{plata:-18,moral:1}, grupos:{tecnico:4,camarin:-4,hinchada:4}, mem:"trajiste jugadores con oficio de tabla baja", va:"lim_h_sinbajar_2"}
         ]},
        {id:"lim_h_sinbajar_2", t:"Se llevan al técnico", ctx:"Los ascensos de 2023 y 2024 se lograron manteniendo al mismo técnico. Hoy un club más grande quiere llevárselo.",
         ops:[
          {t:"Igualar la oferta", d:"Se queda, y sube la vara para todos.", ef:{plata:-16,moral:3}, grupos:{tecnico:9,camarin:3,directorio:-8}, mem:"pagaste para retener al técnico de los ascensos", va:"lim_h_sinbajar_3"},
          {t:"Cobrar y dejarlo ir", d:"Caja y un camarín huérfano.", ef:{plata:18,moral:-5}, grupos:{directorio:6,camarin:-7,hinchada:-6}, mem:"dejaste partir al técnico de los ascensos", va:"lim_h_sinbajar_3"},
          {t:"Retenerlo por contrato", d:"Se queda a la fuerza.", ef:{moral:-2,prestigio:-1}, grupos:{hinchada:3,tecnico:-7,directorio:2}, mem:"obligaste al técnico a cumplir su contrato", va:"lim_h_sinbajar_3"}
         ]},
        {id:"lim_h_sinbajar_3", t:"Los veteranos del ascenso", ctx:"En el título de Segunda de 2023 las figuras fueron un goleador y un arquero; en 2025 el goleador seguía marcando en Primera. Hoy a tus referentes se les notan los años.",
         ops:[
          {t:"Renovarles", d:"Lealtad con quienes subieron.", ef:{plata:-12,moral:4,prestigio:-1}, grupos:{camarin:7,hinchada:6,tecnico:-5}, mem:"renovaste a los que te subieron", cierra:true},
          {t:"Cambiar la base", d:"Piernas nuevas y un adiós que duele.", ef:{plata:-8,moral:-5,capital:2}, grupos:{tecnico:6,hinchada:-7,camarin:-5}, mem:"cerraste el ciclo de los que te subieron", cierra:true},
          {t:"Uno se queda, con otro rol", d:"Se conserva la voz del camarín.", ef:{plata:3,moral:-1}, grupos:{camarin:2,directorio:3,hinchada:-2}, mem:"dejaste a un referente con un rol menor", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- SAN LUIS DE QUILLOTA · "Canarios", "Santo" ----------
     Fuente: https://es.wikipedia.org/wiki/San_Luis_de_Quillota (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/SLQ.json); redactado a mano desde los hechos. */
  SLQ:{
    fuente:"https://es.wikipedia.org/wiki/San_Luis_de_Quillota", consultado:"2026-12-22",
    apodos:["Canarios","Santo"],
    hitos:[
      {anio:1919,hito:"Nace en un colegio",txt:"Alumnos y exalumnos del Instituto Quillota, con un hermano marista, fundan el club. En 1921 toma el nombre de San Luis."},
      {anio:1953,hito:"Al profesionalismo",txt:"Entra al fútbol profesional desde la liga de su ciudad."},
      {anio:1955,hito:"El tren de la victoria",txt:"El plantel llega tarde a Los Andes y pierde el partido sin jugarlo. Es campeón igual y sube por primera vez a Primera."},
      {anio:1957,hito:"Tercero de Chile",txt:"Pelea el título y termina tercero, su mejor campaña en Primera."},
      {anio:1958,hito:"Quillota marcha",txt:"Lo descienden en los escritorios por una inscripción. Cerca de 8.000 quillotanos marchan sobre Santiago; el fallo se mantiene y ese año vuelve a subir."},
      {anio:1962,hito:"De 0-3 a 5-3",txt:"En la última fecha, Colo-Colo le gana 0-3 en Quillota. San Luis da vuelta el partido y se salva."},
      {anio:1980,hito:"Campeón de Segunda",txt:"Gana el Apertura y el campeonato de la división, y vuelve a la máxima categoría."},
      {anio:1990,hito:"Tercera",txt:"Cae a Tercera División y tarda más de una década en salir."},
      {anio:2003,hito:"Vuelta al profesionalismo",txt:"Campeón de Tercera, con Humberto Suazo de goleador."},
      {anio:2009,hito:"Regreso a Primera",txt:"Sube por la liguilla haciendo de local en Limache mientras reconstruyen su estadio. Baja al año siguiente."},
      {anio:2015,hito:"Otro título",txt:"Campeón de Primera B 2014-15, sube a Primera. Desciende en 2018."}
    ],
    arcos:[{
      id:"slq_h_escritorio", t:"Los puntos de escritorio", desc:"Una ciudad entera marchó por un fallo. La memoria sigue ahí.",
      capitulos:[
        {id:"slq_h_escritorio_1", t:"La inscripción dudosa", ctx:"En 1958 una inscripción mal hecha le costó la categoría a San Luis en los escritorios. Hoy tu secretaría avisa que el contrato de un refuerzo tiene una firma que no calza y el partido es el domingo.",
         ops:[
          {t:"No alinearlo", d:"Pierdes al refuerzo, no arriesgas puntos.", ef:{moral:-3,prestigio:2}, grupos:{tecnico:-7,directorio:5,hinchada:-2}, mem:"dejaste fuera al refuerzo hasta ordenar los papeles", va:"slq_h_escritorio_2"},
          {t:"Jugar y rezar", d:"Gana el equipo hoy; los puntos quedan expuestos.", ef:{moral:3,prestigio:-4}, grupos:{tecnico:6,directorio:-6,prensa:4}, mem:"jugaste con un contrato dudoso", va:"slq_h_escritorio_2"},
          {t:"Pedir pronunciamiento", d:"Se paga asesoría y se demora.", ef:{plata:-8,moral:-1}, grupos:{anfp:5,camarin:-2,tecnico:-3}, mem:"pediste que la asociación aclarara antes de jugar", va:"slq_h_escritorio_2"}
         ]},
        {id:"slq_h_escritorio_2", t:"La marcha", ctx:"El 8 de mayo de 1958 cerca de 8.000 quillotanos marcharon sobre Santiago. Hoy un fallo te quita puntos y la hinchada quiere salir a la calle.",
         ops:[
          {t:"Encabezar la marcha", d:"La ciudad te siente suyo; la asociación toma nota.", ef:{plata:-6,prestigio:2}, grupos:{hinchada:11,comunidad:7,anfp:-10}, mem:"encabezaste a la ciudad contra un fallo", va:"slq_h_escritorio_3"},
          {t:"Apelar por las vías", d:"Sobrio, lento y sin épica.", ef:{plata:-5,prestigio:1}, grupos:{anfp:5,hinchada:-6,directorio:3}, mem:"apelaste el fallo sin salir a la calle", va:"slq_h_escritorio_3"},
          {t:"Aceptar el fallo", d:"Se cierra el tema y se trabaja.", ef:{plata:2,moral:-4}, grupos:{anfp:6,hinchada:-10,camarin:-3}, mem:"aceptaste el fallo que te quitó puntos", va:"slq_h_escritorio_3"}
         ]},
        {id:"slq_h_escritorio_3", t:"Volver en la cancha", ctx:"Después del fallo de 1958, San Luis jugó Segunda con casi el mismo plantel y salió campeón. Hoy te ofrecen desarmar el equipo para aguantar el año.",
         ops:[
          {t:"Sostener al plantel", d:"Se gasta como si nada hubiera pasado.", ef:{plata:-18,moral:5}, grupos:{camarin:8,directorio:-8,hinchada:4}, mem:"mantuviste al plantel para devolver el golpe", cierra:true},
          {t:"Vender la mitad", d:"Caja sana y equipo nuevo.", ef:{plata:20,moral:-6}, grupos:{directorio:7,camarin:-8,hinchada:-5}, mem:"desarmaste el plantel tras el fallo", cierra:true},
          {t:"Cinco se quedan", d:"Un punto medio que no contenta.", ef:{plata:4,moral:-2}, grupos:{tecnico:-4,camarin:-2,directorio:3}, mem:"guardaste solo una columna del equipo", cierra:true}
         ]}
      ]
    },{
      id:"slq_h_cantera", t:"Amarillo y negro", desc:"El color se defendió en 1984 porque la gente pidió. El utilero tiene un complejo con su nombre.",
      capitulos:[
        {id:"slq_h_cantera_1", t:"El color", ctx:"En 1984 un grupo de hinchas pidió volver al negro tradicional en lugar del azul, y se aceptó. Hoy un sponsor paga bien si la camiseta cambia de tono.",
         ops:[
          {t:"Aceptar el cambio", d:"Entra plata, sale identidad.", ef:{plata:16,prestigio:-3}, grupos:{sponsors:8,hinchada:-10,socios:-4}, mem:"le cambiaste el color a la camiseta por plata", va:"slq_h_cantera_2"},
          {t:"Defender el amarillo y negro", d:"El contrato se achica.", ef:{plata:-7,prestigio:3}, grupos:{hinchada:8,sponsors:-8}, mem:"defendiste los colores del club", va:"slq_h_cantera_2"},
          {t:"Solo la alternativa", d:"La principal no se toca.", ef:{plata:6,prestigio:-1}, grupos:{sponsors:3,hinchada:-2,directorio:2}, mem:"cediste el color solo en la alternativa", va:"slq_h_cantera_2"}
         ]},
        {id:"slq_h_cantera_2", t:"Los que no salen en la foto", ctx:"En 2022 el complejo de entrenamiento tomó el nombre del utilero del club. Hoy los funcionarios de siempre llevan meses sin reajuste y el plantel pide un refuerzo.",
         ops:[
          {t:"Reajustar a la gente de la casa", d:"El refuerzo se cae.", ef:{plata:-10,moral:2}, grupos:{comunidad:6,tecnico:-7,camarin:4}, mem:"pagaste primero a los de la casa", va:"slq_h_cantera_3"},
          {t:"Traer el refuerzo", d:"Los de siempre esperan otra vez.", ef:{plata:-10,moral:-3}, grupos:{tecnico:7,camarin:-4,comunidad:-6}, mem:"postergaste a los funcionarios por un refuerzo", va:"slq_h_cantera_3"},
          {t:"Mitad y mitad", d:"Nadie queda conforme.", ef:{plata:-12,moral:-1}, grupos:{comunidad:2,tecnico:-3,directorio:-4}, mem:"repartiste la poca plata entre todos", va:"slq_h_cantera_3"}
         ]},
        {id:"slq_h_cantera_3", t:"El clásico del interior", ctx:"El clásico con Unión La Calera lleva más de cien partidos oficiales, con San Luis arriba y un 7-0 en 1988 como mayor goleada. Hoy te ofrecen mover ese partido a otra ciudad por una buena suma.",
         ops:[
          {t:"Jugarlo en casa", d:"Menos plata y el Lucio Fariña lleno.", ef:{plata:-5,moral:4}, grupos:{hinchada:9,comunidad:5,directorio:-5}, mem:"dejaste el clásico en Quillota", cierra:true},
          {t:"Venderlo", d:"La caja respira y la ciudad no entiende.", ef:{plata:24,moral:-5}, grupos:{directorio:7,hinchada:-11,comunidad:-7}, mem:"vendiste la localía del clásico", cierra:true},
          {t:"Llevarlo con buses", d:"Se paga el viaje de la hinchada.", ef:{plata:12,moral:-2}, grupos:{hinchada:-4,sponsors:4,comunidad:-3}, mem:"moviste el clásico pero llevaste a tu gente", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES ANTOFAGASTA · "Pumas", "CDA" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Antofagasta (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/ANT.json); redactado a mano desde los hechos. */
  ANT:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Antofagasta", consultado:"2026-12-22",
    apodos:["Pumas","CDA","Albicelestes"],
    hitos:[
      {anio:1966,hito:"Fusión obligada",txt:"Unión Bellavista y Portuario Atacama se unen: o había acuerdo o Antofagasta quedaba sin fútbol profesional."},
      {anio:1968,hito:"El Quillotazo",txt:"Campeón de Segunda con un gol ante San Luis en la definición de enero de 1969. Primer ascenso."},
      {anio:1979,hito:"Nombre definitivo",txt:"Tras llamarse Regional desde 1974, pasa a ser Club de Deportes Antofagasta."},
      {anio:1983,hito:"9-0 y arriba",txt:"Asciende goleando a Lota Schwager en el Regional. Baja al año siguiente."},
      {anio:1991,hito:"Ascenso por votación",txt:"Se quedó fuera en la cancha, pero Naval se retira y el Consejo de Presidentes aprueba su subida por 9 a 5."},
      {anio:2005,hito:"Vuelta a Primera",txt:"Asciende en Quillota; descenderá de nuevo a fines de 2008."},
      {anio:2011,hito:"Campeón de la B",txt:"Gana el título y regresa a Primera, donde se quedará once temporadas."},
      {anio:2018,hito:"Cuarto de Chile",txt:"La mejor posición de su historia. Gana 4-3 a Colo-Colo en el Monumental después de ir abajo 3-1."},
      {anio:2019,hito:"Maracaná",txt:"Primer partido internacional: 0-0 con Fluminense en Río."},
      {anio:2022,hito:"Sudamericana y descenso",txt:"Juega la fase de grupos y el mismo año baja a la B."},
      {anio:2023,hito:"Sin casa",txt:"Por deudas, un juicio y el pasto, no puede usar el Calvo y Bascuñán hasta julio. Hace de local en Calama."}
    ],
    arcos:[{
      id:"ant_h_estadio", t:"El estadio no es tuyo", desc:"El Calvo y Bascuñán es de la municipalidad. Las deudas ya te dejaron afuera una vez.",
      capitulos:[
        {id:"ant_h_estadio_1", t:"La cuenta atrasada", ctx:"En 2023 el club no pudo usar su estadio por deudas y un juicio de la municipalidad. Hoy llega otra cuenta por el uso del recinto.",
         ops:[
          {t:"Pagar completo", d:"Te quedas sin margen para fichar.", ef:{plata:-24,prestigio:3}, grupos:{comunidad:7,tecnico:-7,directorio:-3}, mem:"pagaste al municipio antes que reforzar", va:"ant_h_estadio_2"},
          {t:"Negociar cuotas", d:"Se gana tiempo y se acumula interés.", ef:{plata:-9,prestigio:-1}, grupos:{directorio:4,comunidad:-2}, mem:"pactaste cuotas por el estadio", va:"ant_h_estadio_2"},
          {t:"Discutir la cobranza", d:"Si pierdes, pierdes la cancha.", ef:{plata:5,prestigio:-3}, grupos:{comunidad:-10,prensa:6,hinchada:-4}, mem:"peleaste la cuenta del estadio", va:"ant_h_estadio_2"}
         ]},
        {id:"ant_h_estadio_2", t:"Local a 200 kilómetros", ctx:"Ese 2023 los Pumas hicieron de local en Calama, la ciudad de Cobreloa. Hoy la cancha necesita resiembra y hay que elegir dónde jugar.",
         ops:[
          {t:"Ir a Calama", d:"Barato y en casa del rival.", ef:{plata:-4,moral:-4}, grupos:{hinchada:-9,camarin:-3,directorio:4}, mem:"te fuiste a jugar a Calama", va:"ant_h_estadio_3"},
          {t:"Arrendar en la ciudad", d:"Cancha chica, gente cerca.", ef:{plata:-12,moral:2}, grupos:{hinchada:7,tecnico:-5,comunidad:3}, mem:"buscaste una cancha en Antofagasta", va:"ant_h_estadio_3"},
          {t:"Jugar sobre pasto malo", d:"Se cuida la caja y no las piernas.", ef:{plata:3,moral:-3}, grupos:{camarin:-8,tecnico:-6,hinchada:4}, mem:"jugaste en el Regional sin esperar el pasto", va:"ant_h_estadio_3"}
         ]},
        {id:"ant_h_estadio_3", t:"La galería que falta", ctx:"En 2007 la municipalidad demolió una galería para un escenario de espectáculos. Hoy quieren usar tu estadio para un concierto en fin de semana de partido.",
         ops:[
          {t:"Ceder la fecha", d:"El municipio queda contento.", ef:{plata:6,moral:-3}, grupos:{comunidad:3,hinchada:-8,anfp:-4}, mem:"cediste tu fecha por un concierto", cierra:true},
          {t:"Exigir la cancha", d:"Se tensa la relación que necesitas.", ef:{plata:-5,prestigio:2}, grupos:{comunidad:-7,hinchada:7,prensa:3}, mem:"exigiste jugar en tu estadio", cierra:true},
          {t:"Cambiar el horario", d:"El plantel juega sobre una cancha apurada.", ef:{plata:-3,moral:-2}, grupos:{camarin:-4,comunidad:4,tecnico:-3}, mem:"moviste el partido para que cupieran ambos", cierra:true}
         ]}
      ]
    },{
      id:"ant_h_cupo", t:"Once años arriba", desc:"El equipo se acostumbró a Primera y en 2022 se cayó igual.",
      capitulos:[
        {id:"ant_h_cupo_1", t:"Los titulares impuestos", ctx:"En 1981 el técnico se fue porque dirigentes quisieron imponerle jugadores como titulares. Hoy dos directores te piden que juegue un fichaje de ellos.",
         ops:[
          {t:"Respaldar al técnico", d:"El directorio se molesta.", ef:{moral:4,prestigio:1}, grupos:{tecnico:10,directorio:-9,camarin:4}, mem:"protegiste la oncena del técnico", va:"ant_h_cupo_2"},
          {t:"Pedir que juegue", d:"Tu director técnico toma nota.", ef:{moral:-4,capital:2}, grupos:{directorio:7,tecnico:-10,camarin:-5}, mem:"metiste mano en la formación", va:"ant_h_cupo_2"},
          {t:"Que entre desde la banca", d:"Arreglo que nadie cree.", ef:{moral:-1,prestigio:-1}, grupos:{tecnico:-3,directorio:2}, mem:"negociaste minutos para un fichaje de directores", va:"ant_h_cupo_2"}
         ]},
        {id:"ant_h_cupo_2", t:"El descenso", ctx:"En 2022 Antofagasta jugó la fase de grupos de la Sudamericana y terminó bajando. Hoy copa y tabla se te cruzan.",
         ops:[
          {t:"Priorizar la liga", d:"Se regala el viaje internacional.", ef:{prestigio:-3,moral:2}, grupos:{tecnico:5,hinchada:-5,sponsors:-5}, mem:"guardaste titulares para no bajar", va:"ant_h_cupo_3"},
          {t:"Ir por la copa", d:"Premio y vitrina; la tabla aprieta.", ef:{plata:12,prestigio:2,moral:-5}, grupos:{hinchada:6,tecnico:-5,camarin:-3}, mem:"apostaste por la copa", va:"ant_h_cupo_3"},
          {t:"Rotar con juveniles", d:"Se mide la cantera a la mala.", ef:{moral:-3,capital:1}, grupos:{camarin:-3,comunidad:4,hinchada:-2}, mem:"repartiste los partidos con juveniles", va:"ant_h_cupo_3"}
         ]},
        {id:"ant_h_cupo_3", t:"Volver sin atajos", ctx:"En 1991 el ascenso llegó por votación porque otro club se retiró. Hoy, perdida la liguilla, hay rumores de una vacante en los escritorios.",
         ops:[
          {t:"Gestionar el cupo", d:"Se habla con todos los presidentes.", ef:{plata:-10,prestigio:-2}, grupos:{anfp:4,prensa:5,hinchada:3}, mem:"hiciste lobby por una vacante", cierra:true},
          {t:"Ganarlo en la cancha", d:"Otro año en la B y a la vista de todos.", ef:{plata:-5,moral:2,prestigio:3}, grupos:{hinchada:-3,directorio:-6,camarin:4}, mem:"dijiste que se sube jugando", cierra:true},
          {t:"Callar y esperar", d:"Sin gasto y sin control.", ef:{plata:3,prestigio:-1}, grupos:{directorio:-3,hinchada:-4,prensa:-2}, mem:"dejaste el cupo al azar", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- MAGALLANES · "La Academia", "Manojito de claveles" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_Magallanes (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/MAG.json); redactado a mano desde los hechos. */
  MAG:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_Magallanes", consultado:"2026-12-22",
    apodos:["La Academia","Manojito de claveles","Carabeleros","El Viejo y Querido"],
    hitos:[
      {anio:1897,hito:"En la Escuela Normal",txt:"Nace como Club Atlético Escuela Normal, alumnos de preceptores de Santiago."},
      {anio:1904,hito:"Se llama Magallanes",txt:"Toma el nombre del estrecho. En 1908 adopta el albiceleste."},
      {anio:1925,hito:"De aquí salió Colo-Colo",txt:"Un grupo de jugadores se va, tras el rechazo a sus reformas, y forma Colo-Colo."},
      {anio:1933,hito:"Primer campeón",txt:"Gana 2-1 a Colo-Colo la definición del primer torneo profesional de Chile."},
      {anio:1935,hito:"Tricampeón",txt:"Tercer título seguido, el primero en lograrlo en el país."},
      {anio:1938,hito:"Cuarta estrella",txt:"Su último título de Primera División."},
      {anio:1985,hito:"Los Comandos en la Libertadores",txt:"Ganó la liguilla de 1983 y juega por primera vez la copa; vence a Bella Vista en el Centenario."},
      {anio:1986,hito:"La caída larga",txt:"Desciende y pasarán 36 años hasta volver a la serie de honor."},
      {anio:1995,hito:"De vuelta de Tercera",txt:"Tras dos años en Tercera, regresa al profesionalismo."},
      {anio:2010,hito:"Otra vez campeón de Tercera",txt:"Cayó de nuevo en 2006; vuelve con el título."},
      {anio:2022,hito:"Magallanazo",txt:"Campeón de Primera B y de la Copa Chile. En 2023 gana la Supercopa, juega la Libertadores y desciende."}
    ],
    arcos:[{
      id:"mag_h_viejo", t:"El Viejo y Querido", desc:"El primer campeón profesional de Chile, con una cancha para 3.500 personas.",
      capitulos:[
        {id:"mag_h_viejo_1", t:"Las cuatro estrellas", ctx:"Las cuatro estrellas de Magallanes son de 1933, 1934, 1935 y 1938. Hoy un asesor dice que seguir hablando de eso ahuyenta a la gente joven.",
         ops:[
          {t:"Contar la historia en los colegios", d:"Sale plata y no se ve pronto.", ef:{plata:-8,prestigio:3}, grupos:{comunidad:8,socios:5,directorio:-4}, mem:"llevaste la historia del club a los colegios", va:"mag_h_viejo_2"},
          {t:"Campaña solo de hoy", d:"Fresca y sin memoria.", ef:{plata:4,prestigio:-2}, grupos:{sponsors:6,socios:-8}, mem:"dejaste las estrellas fuera de la campaña", va:"mag_h_viejo_2"},
          {t:"Camiseta retro", d:"Vende bien y suena a museo.", ef:{plata:10,prestigio:-1}, grupos:{hinchada:4,tecnico:-2,sponsors:3}, mem:"vendiste la nostalgia en camiseta", va:"mag_h_viejo_2"}
         ]},
        {id:"mag_h_viejo_2", t:"La casa", ctx:"En 1923 el club inauguró estadio propio en Independencia, en un terreno comprado con plata de socios; con el profesionalismo deambuló por varias canchas. Hoy puedes juntar para un recinto propio o para el plantel.",
         ops:[
          {t:"Juntar para la casa", d:"El plantel queda corto.", ef:{plata:-20,moral:-3,prestigio:3}, grupos:{socios:11,tecnico:-8,camarin:-3}, mem:"empezaste a juntar para una casa propia", va:"mag_h_viejo_3"},
          {t:"Mejorar el plantel", d:"Se gana hoy y se arrienda mañana.", ef:{plata:-16,moral:4}, grupos:{tecnico:7,socios:-7,hinchada:3}, mem:"preferiste el plantel a la casa propia", va:"mag_h_viejo_3"},
          {t:"Seguir en San Bernardo", d:"El acuerdo con el municipio basta.", ef:{plata:7,prestigio:-1}, grupos:{comunidad:4,socios:-3,directorio:3}, mem:"seguiste de local en San Bernardo sin proyecto propio", va:"mag_h_viejo_3"}
         ]},
        {id:"mag_h_viejo_3", t:"El clásico que se apagó", ctx:"El clásico de la chilenidad con Colo-Colo, el más grande de los primeros años, se enfrió con los descensos; en 2023 volvió por la Supercopa. Hoy te toca de nuevo y puedes mover la localía a un estadio grande.",
         ops:[
          {t:"Jugar en San Bernardo", d:"Pocas entradas, tu gente cerca.", ef:{plata:-6,moral:4}, grupos:{hinchada:8,comunidad:6,directorio:-7}, mem:"recibiste al clásico en tu cancha", cierra:true},
          {t:"Ir a un estadio grande", d:"La galería será albo.", ef:{plata:22,moral:-4}, grupos:{directorio:7,hinchada:-8,camarin:-3}, mem:"le entregaste la galería al rival por la taquilla", cierra:true},
          {t:"Exigir mitad y mitad", d:"Más trámites y más seguridad que pagar.", ef:{plata:5,prestigio:1}, grupos:{anfp:-4,hinchada:4,directorio:-2}, mem:"peleaste media galería para los tuyos", cierra:true}
         ]}
      ]
    },{
      id:"mag_h_caida", t:"Treinta y seis años", desc:"El club sabe lo que es caer, volver y volver a caer.",
      capitulos:[
        {id:"mag_h_caida_1", t:"Terminar último", ctx:"En 2006 terminó último y bajó a Tercera en la peor campaña de su historia. Hoy vas colista a mitad de año.",
         ops:[
          {t:"Cambiar de técnico", d:"Desde 2000 pasaron ocho técnicos en cuatro años.", ef:{plata:-10,moral:-2}, grupos:{hinchada:5,camarin:-5,tecnico:-8}, mem:"sacaste al técnico con el equipo abajo", va:"mag_h_caida_2"},
          {t:"Bancarlo", d:"Riesgo completo, con tu firma.", ef:{moral:2,prestigio:-2}, grupos:{tecnico:9,hinchada:-8,camarin:4}, mem:"bancaste al técnico en la mala", va:"mag_h_caida_2"},
          {t:"Reforzar a mitad de año", d:"Oficio caro y contratos cortos.", ef:{plata:-18,moral:1}, grupos:{tecnico:4,directorio:-7,camarin:-3}, mem:"trajiste refuerzos de emergencia", va:"mag_h_caida_2"}
         ]},
        {id:"mag_h_caida_2", t:"El salto", ctx:"En 2022 ganó la B y la Copa Chile; en 2023, con Libertadores y Sudamericana encima, bajó. Hoy subes y tienes copa.",
         ops:[
          {t:"Armar dos equipos", d:"La planilla se dobla.", ef:{plata:-30,moral:2}, grupos:{camarin:-2,directorio:-9,hinchada:6,tecnico:7}, mem:"armaste plantel largo para copa y liga", va:"mag_h_caida_3"},
          {t:"Liga primero", d:"La copa se juega con lo que hay.", ef:{prestigio:-2,plata:-4}, grupos:{tecnico:4,hinchada:-6,sponsors:-5}, mem:"sacrificaste la copa por la categoría", va:"mag_h_caida_3"},
          {t:"Todo a la copa", d:"Noches grandes y tabla en rojo.", ef:{plata:14,prestigio:3,moral:-6}, grupos:{hinchada:8,tecnico:-5,directorio:-3}, mem:"te la jugaste por la copa", va:"mag_h_caida_3"}
         ]},
        {id:"mag_h_caida_3", t:"La sociedad anónima", ctx:"Desde 2000 lo administra una sociedad anónima, y en esos primeros años desfilaron ocho entrenadores en cuatro. Hoy un grupo nuevo ofrece comprar el control.",
         ops:[
          {t:"Vender", d:"Entra plata y sales de la mesa de las decisiones.", ef:{plata:35,prestigio:-4}, grupos:{directorio:6,socios:-10,hinchada:-7}, mem:"abriste la venta del control del club", cierra:true},
          {t:"Rechazar", d:"El club sigue corto.", ef:{plata:-6,prestigio:2}, grupos:{socios:7,directorio:-6,tecnico:-3}, mem:"rechazaste a los compradores", cierra:true},
          {t:"Vender una parte", d:"Dos mandos en el mismo camarín.", ef:{plata:16,prestigio:-1}, grupos:{directorio:-4,socios:-3,sponsors:5}, mem:"dejaste entrar socios nuevos con parte del control", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES RECOLETA · "Reco", "Albiazules" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Recoleta (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/REC.json); redactado a mano desde los hechos. */
  REC:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Recoleta", consultado:"2026-12-22",
    apodos:["Reco","Albiazules","Textileros","Recoletanos"],
    hitos:[
      {anio:2014,hito:"Nace el Reco",txt:"Club de la comuna, impulsado desde el municipio. Debuta en Tercera B con derrota."},
      {anio:2015,hito:"Campeón de Tercera B",txt:"Primer título y primer ascenso, en su segundo año."},
      {anio:2016,hito:"Al profesionalismo",txt:"Segundo ascenso seguido, como subcampeón de la Tercera A."},
      {anio:2017,hito:"Debut con goleada",txt:"5-0 a Deportes Pintana en su estreno como profesional."},
      {anio:2021,hito:"Campeón de Segunda",txt:"Gana la categoría y sube a Primera B."},
      {anio:2022,hito:"Primera B",txt:"Empata 0-0 con Fernández Vial en el debut y hace de local en Santa Laura."},
      {anio:2023,hito:"Estadio ampliado",txt:"El Leonel Sánchez Lineros pasa a 2.000 espectadores para recibir partidos de la categoría."}
    ],
    arcos:[{
      id:"rec_h_comuna", t:"El club de la comuna", desc:"Nació en 2014 porque el municipio quiso un equipo. Eso se cobra.",
      capitulos:[
        {id:"rec_h_comuna_1", t:"El que empujó", ctx:"En 2013 el alcalde de Recoleta quiso crear el club. Hoy el municipio cambia de prioridades y revisa lo que pone.",
         ops:[
          {t:"Buscar sponsors", d:"Hay que vender un equipo chico.", ef:{plata:-5,prestigio:2}, grupos:{sponsors:8,directorio:-3,comunidad:-2}, mem:"saliste a buscar plata fuera del municipio", va:"rec_h_comuna_2"},
          {t:"Ofrecer trabajo comunal", d:"Escuelas y talleres a cambio de apoyo.", ef:{plata:8,moral:-2}, grupos:{comunidad:10,camarin:-4,tecnico:-3}, mem:"amarraste el apoyo con trabajo en la comuna", va:"rec_h_comuna_2"},
          {t:"Apretar el presupuesto", d:"Plantel más corto.", ef:{plata:6,moral:-5}, grupos:{directorio:5,camarin:-6,hinchada:-4}, mem:"recortaste el plantel por el apoyo que se achica", va:"rec_h_comuna_2"}
         ]},
        {id:"rec_h_comuna_2", t:"Dos mil butacas", ctx:"En 2018 el estadio quedó en 1.000 espectadores y en 2023 subió a 2.000 para poder jugar la B. Hoy un partido grande pide más.",
         ops:[
          {t:"Jugar igual en Recoleta", d:"La gente de la comuna queda dentro, o casi.", ef:{plata:-4,moral:3}, grupos:{comunidad:9,hinchada:6,directorio:-5}, mem:"jugaste el partido grande en tu cancha", va:"rec_h_comuna_3"},
          {t:"Arrendar un estadio", d:"Más entradas y menos casa.", ef:{plata:12,moral:-3}, grupos:{directorio:5,comunidad:-7,hinchada:-4}, mem:"llevaste el partido grande fuera de la comuna", va:"rec_h_comuna_3"},
          {t:"Pedir otra ampliación", d:"Obra municipal que puede no salir.", ef:{plata:-10,prestigio:1}, grupos:{comunidad:4,anfp:3,directorio:-4}, mem:"pediste ampliar de nuevo el estadio", va:"rec_h_comuna_3"}
         ]},
        {id:"rec_h_comuna_3", t:"Santa Laura", ctx:"En 2022 el debut en la B se jugó con localía en Santa Laura, por un acuerdo con Unión Española. Hoy la hinchada de siempre pide no volver a mudarse.",
         ops:[
          {t:"Prometer no salir", d:"Quedas amarrado a una cancha chica.", ef:{plata:-6,prestigio:1}, grupos:{hinchada:9,comunidad:7,directorio:-6}, mem:"prometiste quedarte en Recoleta", cierra:true},
          {t:"Mudarse cuando convenga", d:"Libertad para la caja.", ef:{plata:10,prestigio:-2}, grupos:{directorio:6,hinchada:-8,socios:-4}, mem:"dejaste la localía a lo que pague", cierra:true},
          {t:"Consultar a los socios", d:"Proceso lento y público.", ef:{plata:-2,moral:-1}, grupos:{socios:8,directorio:-4,hinchada:3}, mem:"dejaste que los socios opinaran sobre la localía", cierra:true}
         ]}
      ]
    },{
      id:"rec_h_subir", t:"Dos ascensos seguidos", desc:"En tres años pasó de no existir a ser profesional. Sostenerlo es otra cosa.",
      capitulos:[
        {id:"rec_h_subir_1", t:"El envión", ctx:"En 2015 y 2016 el Reco encadenó dos ascensos. Hoy el técnico pide mantener a todos y la caja no da.",
         ops:[
          {t:"Mantener el grupo", d:"Sueldos que pesan todo el año.", ef:{plata:-15,moral:5}, grupos:{camarin:8,tecnico:6,directorio:-9}, mem:"sostuviste el plantel que subió", va:"rec_h_subir_2"},
          {t:"Renovar la mitad", d:"Más barato y menos química.", ef:{plata:6,moral:-4}, grupos:{directorio:5,camarin:-7,hinchada:-2}, mem:"rompiste la mitad del grupo que ascendió", va:"rec_h_subir_2"},
          {t:"Canteranos de la comuna", d:"Gente del barrio, sin experiencia.", ef:{plata:3,moral:-2,capital:1}, grupos:{comunidad:9,tecnico:-6,hinchada:4}, mem:"le diste el puesto a gente de la comuna", va:"rec_h_subir_2"}
         ]},
        {id:"rec_h_subir_2", t:"La copa que se fue", ctx:"En 2016, siendo favorito, quedó fuera de la Copa Absoluta en primera fase. Hoy te toca un cruce de copa contra un rival grande.",
         ops:[
          {t:"Ir con todo", d:"Taquilla y vitrina, piernas al límite.", ef:{plata:8,moral:-2,prestigio:2}, grupos:{hinchada:7,tecnico:-4,camarin:-2}, mem:"peleaste la copa con titulares", va:"rec_h_subir_3"},
          {t:"Guardar titulares", d:"El objetivo es la tabla.", ef:{prestigio:-2,moral:1}, grupos:{tecnico:6,hinchada:-6,sponsors:-3}, mem:"regalaste la copa para cuidar la liga", va:"rec_h_subir_3"},
          {t:"Vender la localía", d:"Caja inmediata.", ef:{plata:18,moral:-4}, grupos:{directorio:6,hinchada:-9,comunidad:-5}, mem:"vendiste la localía del cruce grande", va:"rec_h_subir_3"}
         ]},
        {id:"rec_h_subir_3", t:"El primer profesional", ctx:"En 2017 el debut profesional fue un 5-0 a Pintana. Hoy un juvenil que ilusiona tiene una oferta antes de cumplir un año en el plantel.",
         ops:[
          {t:"Venderlo", d:"La caja de un club chico respira.", ef:{plata:20,moral:-4}, grupos:{directorio:8,hinchada:-6,camarin:-3}, mem:"vendiste al juvenil a la primera oferta", cierra:true},
          {t:"Retenerlo un año", d:"Puede lesionarse y no volver la oferta.", ef:{plata:-6,moral:3}, grupos:{hinchada:6,tecnico:4,directorio:-7}, mem:"retuviste al juvenil una temporada", cierra:true},
          {t:"Vender con porcentaje", d:"Menos hoy, apuesta a mañana.", ef:{plata:9,moral:-2}, grupos:{directorio:-2,hinchada:-3,socios:3}, mem:"lo vendiste guardando un porcentaje", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES PUERTO MONTT · "Delfines", "Hijos del Temporal" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Puerto_Montt (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/PMO.json); redactado a mano desde los hechos. */
  PMO:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Puerto_Montt", consultado:"2026-12-22",
    apodos:["Albiverdes","Delfines","Hijos del Temporal","El Velero"],
    hitos:[
      {anio:1983,hito:"Fútbol en el sur austral",txt:"Nace con apoyo de la ciudad. Debuta ganando 2-1 a Concepción en Collao."},
      {anio:1996,hito:"Primera vez arriba",txt:"Gana 3-1 a Ñublense en Chillán y sube a Primera."},
      {anio:2001,hito:"Promesas y descenso",txt:"Hay reclamos de jugadores por promesas incumplidas, problemas de plata y baja a la B."},
      {anio:2002,hito:"Campeón de la B",txt:"Primer título del club y regreso inmediato."},
      {anio:2007,hito:"Se acaba la estadía",txt:"Desciende en la liguilla de promoción tras cinco años en Primera."},
      {anio:2009,hito:"Chiloé",txt:"Lleva por primera vez el fútbol profesional a la isla, en Castro."},
      {anio:2012,hito:"A la tercera categoría",txt:"Termina último y baja a Segunda División."},
      {anio:2015,hito:"Vuelve a la B",txt:"Campeón de Segunda 2014-15, golea 4-0 a San Antonio Unido."},
      {anio:2016,hito:"Un gol",txt:"Cae en la final del ascenso ante Everton: gana la vuelta 1-0 con estadio lleno y le faltó uno."},
      {anio:2023,hito:"Por diferencia de goles",txt:"Gana en la última fecha y baja igual: Recoleta lo supera por diferencia de gol."},
      {anio:2025,hito:"Regreso",txt:"Campeón de Segunda, vuelve a la Liga de Ascenso."}
    ],
    arcos:[{
      id:"pmo_h_delfin", t:"El temporal", desc:"Un club con ciudad, hinchada y escudo que se discute.",
      capitulos:[
        {id:"pmo_h_delfin_1", t:"El escudo", ctx:"En 2016 el club cambió el cuestionado salmón del escudo por un delfín. Hoy una salmonera quiere volver a la camiseta con mucha plata.",
         ops:[
          {t:"Aceptar el auspicio", d:"El dinero llega; la discusión también.", ef:{plata:25,prestigio:-3}, grupos:{sponsors:9,hinchada:-6,comunidad:-4}, mem:"pusiste la marca salmonera en la camiseta", va:"pmo_h_delfin_2"},
          {t:"Rechazarlo", d:"Presupuesto más flaco.", ef:{plata:-8,prestigio:3}, grupos:{hinchada:7,sponsors:-9,directorio:-5}, mem:"rechazaste el auspicio salmonero", va:"pmo_h_delfin_2"},
          {t:"Solo en la estática", d:"Menos plata, menos ruido.", ef:{plata:9,prestigio:-1}, grupos:{sponsors:3,hinchada:-2,directorio:2}, mem:"dejaste la marca solo en las canchas", va:"pmo_h_delfin_2"}
         ]},
        {id:"pmo_h_delfin_2", t:"El Chancho Lorenzo", ctx:"La estatua del Chancho Lorenzo salió del Chinquihue con la remodelación y volvió en 2024 por presión ciudadana. Hoy una obra nueva la quiere mover otra vez.",
         ops:[
          {t:"Que se quede", d:"La obra se encarece.", ef:{plata:-7,prestigio:1}, grupos:{hinchada:9,comunidad:6,directorio:-5}, mem:"defendiste al Chancho Lorenzo en su sitio", va:"pmo_h_delfin_3"},
          {t:"Moverla", d:"Obra ordenada y gente enojada.", ef:{plata:4,prestigio:-2}, grupos:{directorio:4,hinchada:-9,prensa:6}, mem:"dejaste que movieran la estatua", va:"pmo_h_delfin_3"},
          {t:"Que decidan los hinchas", d:"Se abre una discusión que dura semanas.", ef:{plata:-2,moral:-1}, grupos:{socios:7,comunidad:4,directorio:-4}, mem:"consultaste el destino de la estatua", va:"pmo_h_delfin_3"}
         ]},
        {id:"pmo_h_delfin_3", t:"Castro", ctx:"En 2009 el club jugó por primera vez fútbol profesional en Chiloé. Hoy te piden repetirlo: la isla paga, el viaje cansa.",
         ops:[
          {t:"Ir a la isla", d:"Ruta, transbordo y gente nueva.", ef:{plata:7,moral:-3}, grupos:{comunidad:8,tecnico:-6,sponsors:4}, mem:"llevaste un partido a Chiloé", cierra:true},
          {t:"Quedarse en Chinquihue", d:"La localía se respeta.", ef:{plata:-3,moral:3}, grupos:{tecnico:6,hinchada:4,comunidad:-5}, mem:"no sacaste el partido de Chinquihue", cierra:true},
          {t:"Ir con juveniles", d:"Gesto barato y sin peso.", ef:{prestigio:-2,plata:3}, grupos:{comunidad:3,hinchada:-3,anfp:-3}, mem:"mandaste juveniles a la isla", cierra:true}
         ]}
      ]
    },{
      id:"pmo_h_promesas", t:"Promesas y diferencia de goles", desc:"Este club sabe lo que cuesta creerle a cualquiera y lo que vale un gol.",
      capitulos:[
        {id:"pmo_h_promesas_1", t:"El inversionista", ctx:"En 2001 un empresario llegó con promesas, los jugadores reclamaron incumplimientos y el club terminó descendiendo. Hoy otro promete plata grande.",
         ops:[
          {t:"Exigir respaldo antes", d:"Puede que se vaya.", ef:{plata:-4,prestigio:2}, grupos:{directorio:-5,camarin:4,prensa:2}, mem:"pediste garantías antes de firmar", va:"pmo_h_promesas_2"},
          {t:"Firmar ya", d:"Ilusión inmediata.", ef:{plata:20,moral:2,prestigio:-3}, grupos:{hinchada:6,directorio:5,socios:-8}, mem:"firmaste sin revisar las garantías", va:"pmo_h_promesas_2"},
          {t:"Decir que no", d:"Sigues con lo que hay.", ef:{plata:-6,moral:-2}, grupos:{socios:6,directorio:-7,hinchada:-3}, mem:"rechazaste al inversionista", va:"pmo_h_promesas_2"}
         ]},
        {id:"pmo_h_promesas_2", t:"Premios", ctx:"En 2023 el club ofreció premios al plantel para no bajar y no alcanzó. Hoy quedan tres fechas y pelea la permanencia.",
         ops:[
          {t:"Poner premios", d:"La caja se va si el equipo responde.", ef:{plata:-16,moral:5}, grupos:{camarin:7,directorio:-8}, mem:"pusiste premios para salvarte", va:"pmo_h_promesas_3"},
          {t:"Pagar lo atrasado primero", d:"Menos épica, más confianza.", ef:{plata:-12,moral:2,prestigio:1}, grupos:{camarin:5,tecnico:4,directorio:-5}, mem:"te pusiste al día antes de ofrecer premios", va:"pmo_h_promesas_3"},
          {t:"Apelar a la camiseta", d:"Gratis, y se nota.", ef:{plata:2,moral:-4}, grupos:{camarin:-7,hinchada:3,directorio:4}, mem:"pediste compromiso sin poner un peso", va:"pmo_h_promesas_3"}
         ]},
        {id:"pmo_h_promesas_3", t:"El gol que falta", ctx:"En 2023 Puerto Montt ganó la última fecha y descendió igual por diferencia de gol. Hoy vas ganando 1-0 en la última y el rival directo gana su partido.",
         ops:[
          {t:"Ir por más goles", d:"Se abre la defensa.", ef:{moral:-2,prestigio:2}, grupos:{hinchada:8,tecnico:-6}, mem:"mandaste al equipo a buscar la diferencia de gol", cierra:true},
          {t:"Cuidar el triunfo", d:"Depender de otro.", ef:{moral:1,prestigio:-2}, grupos:{tecnico:6,hinchada:-7,directorio:-3}, mem:"cuidaste el 1-0 y miraste la otra cancha", cierra:true},
          {t:"Que decidan en la cancha", d:"No das órdenes desde la tribuna.", ef:{capital:1,moral:-1}, grupos:{camarin:5,tecnico:3,directorio:-4}, mem:"dejaste el final en manos del plantel", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- SAN MARCOS DE ARICA · "El Santo", "Bravos del Morro" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_San_Marcos_de_Arica (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/SMA.json); redactado a mano desde los hechos. */
  SMA:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_San_Marcos_de_Arica", consultado:"2026-12-22",
    apodos:["El Santo","Bravos del Morro"],
    hitos:[
      {anio:1978,hito:"Fútbol en la frontera",txt:"Nace como Norte-Arica y ese mismo año pasa a llamarse Deportes Arica."},
      {anio:1981,hito:"Primer ascenso",txt:"Gana el Apertura y sube a Primera."},
      {anio:1985,hito:"Primer descenso",txt:"Termina penúltimo y pierde la categoría."},
      {anio:2005,hito:"Vencer o vencer",txt:"La planilla más cara de la categoría y aun así cae a Tercera. Llega a conversarse jugar en el fútbol peruano."},
      {anio:2007,hito:"San Marcos",txt:"Con su nuevo nombre, es campeón de Tercera y vuelve a la B."},
      {anio:2012,hito:"Triple título",txt:"Gana la B y vuelve a Primera después de 27 años."},
      {anio:2014,hito:"Sube otra vez",txt:"Bajó en 2013 y regresa con un empate ante Lota Schwager."},
      {anio:2016,hito:"Por goles",txt:"Baja con la misma diferencia de gol que San Luis, que hizo más."},
      {anio:2019,hito:"Campeón sin terminar",txt:"El torneo se detiene en octubre y la ANFP lo declara campeón y ascendido."},
      {anio:2021,hito:"Castigo",txt:"La mala inscripción de un juvenil le cuesta el descenso."}
    ],
    arcos:[{
      id:"sma_h_puerta", t:"La puerta norte", desc:"Lejos de todo, los viajes y la plata pesan el doble.",
      capitulos:[
        {id:"sma_h_puerta_1", t:"La campaña de salvación", ctx:"En 2005 Arica lanzó 'Vencer o vencer' con la planilla más cara y cayó igual a Tercera. Hoy te piden gastar todo para no bajar.",
         ops:[
          {t:"Gastar todo", d:"Si sale mal no queda nada.", ef:{plata:-28,moral:4}, grupos:{hinchada:8,directorio:-10,camarin:4}, mem:"te jugaste la caja por la permanencia", va:"sma_h_puerta_2"},
          {t:"Gastar con tope", d:"Refuerzos discretos.", ef:{plata:-10,moral:1,prestigio:1}, grupos:{tecnico:-3,hinchada:-2,directorio:4}, mem:"reforzaste con un tope claro", va:"sma_h_puerta_2"},
          {t:"No gastar", d:"Se prepara la caída.", ef:{plata:6,moral:-6}, grupos:{directorio:5,hinchada:-10,camarin:-5}, mem:"decidiste no gastar aunque se venía el descenso", va:"sma_h_puerta_2"}
         ]},
        {id:"sma_h_puerta_2", t:"Otra liga", ctx:"Ese 2005 se conversó que Arica jugara en el fútbol peruano por los costos de la Tercera. Hoy los pasajes se comen el presupuesto.",
         ops:[
          {t:"Viajar por tierra", d:"Ahorro y piernas cansadas.", ef:{plata:10,moral:-5}, grupos:{camarin:-8,tecnico:-5,directorio:6}, mem:"mandaste al plantel en bus", va:"sma_h_puerta_3"},
          {t:"Volar siempre", d:"Caro y el equipo llega entero.", ef:{plata:-16,moral:3}, grupos:{camarin:6,tecnico:5,directorio:-7}, mem:"pagaste vuelos aunque dolió", va:"sma_h_puerta_3"},
          {t:"Pedir apoyo a la región", d:"Lobby lento.", ef:{plata:6,prestigio:-1}, grupos:{comunidad:6,sponsors:4,anfp:-3}, mem:"fuiste a buscar plata regional para viajar", va:"sma_h_puerta_3"}
         ]},
        {id:"sma_h_puerta_3", t:"La inscripción", ctx:"En 2021 la mala inscripción de un juvenil le costó el descenso. Hoy falta un papel de un juvenil y el técnico lo quiere en cancha.",
         ops:[
          {t:"Sentarlo", d:"El chico lo toma mal.", ef:{moral:-2,prestigio:2}, grupos:{directorio:5,tecnico:-6,camarin:-2}, mem:"sentaste al juvenil hasta tener el papel", cierra:true},
          {t:"Ponerlo", d:"Si alguien reclama, pierdes todo.", ef:{moral:3,prestigio:-4}, grupos:{tecnico:6,directorio:-8,prensa:4}, mem:"alineaste a un juvenil con el papel pendiente", cierra:true},
          {t:"Contratar un encargado", d:"Cuesta, y ordena de ahí en adelante.", ef:{plata:-9,moral:-1}, grupos:{directorio:3,tecnico:-2,anfp:5}, mem:"pusiste a alguien a revisar cada inscripción", cierra:true}
         ]}
      ]
    },{
      id:"sma_h_morro", t:"Del Morro", desc:"Wiphala en la camiseta y estadio de Mundial.",
      capitulos:[
        {id:"sma_h_morro_1", t:"La wiphala", ctx:"Desde 2011 la camiseta lleva la wiphala, símbolo del pueblo aimara. Hoy un auspiciador quiere ese espacio para su logo.",
         ops:[
          {t:"Mantener la wiphala", d:"El auspiciador baja la oferta.", ef:{plata:-8,prestigio:3}, grupos:{comunidad:10,sponsors:-8}, mem:"mantuviste la wiphala en la camiseta", va:"sma_h_morro_2"},
          {t:"Ceder el espacio", d:"Plata, y una comunidad que lo siente.", ef:{plata:18,prestigio:-4}, grupos:{sponsors:8,comunidad:-12,hinchada:-5}, mem:"cambiaste la wiphala por un logo", va:"sma_h_morro_2"},
          {t:"Correr el logo", d:"Acuerdo más chico.", ef:{plata:7,moral:-1}, grupos:{sponsors:-2,comunidad:3,directorio:-2}, mem:"buscaste otro lugar para el auspiciador", va:"sma_h_morro_2"}
         ]},
        {id:"sma_h_morro_2", t:"El agua", ctx:"Para el Mundial de 1962 Arica racionó el agua tres días a la semana para que creciera el pasto del Dittborn. Hoy hay que regar en plena escasez.",
         ops:[
          {t:"Regar igual", d:"La cancha se ve bien, los vecinos no.", ef:{prestigio:-3,moral:2}, grupos:{tecnico:5,comunidad:-10,prensa:5}, mem:"regaste la cancha en plena escasez", va:"sma_h_morro_3"},
          {t:"Regar lo mínimo", d:"Césped duro y lesiones.", ef:{moral:-4,prestigio:2}, grupos:{comunidad:6,camarin:-7,tecnico:-4}, mem:"recortaste el riego", va:"sma_h_morro_3"},
          {t:"Invertir en recirculación", d:"Obra cara en un estadio municipal.", ef:{plata:-20,prestigio:2}, grupos:{comunidad:7,directorio:-7,sponsors:3}, mem:"pusiste plata en ahorrar agua", va:"sma_h_morro_3"}
         ]},
        {id:"sma_h_morro_3", t:"Sudamericana", ctx:"En 2015 se perdió un cupo a la Sudamericana por penales con la Católica. Hoy el plantel llega a una definición así y el capitán pide premio por adelantado.",
         ops:[
          {t:"Pagar el adelanto", d:"Camarín contento, caja en rojo.", ef:{plata:-12,moral:5}, grupos:{camarin:8,directorio:-8}, mem:"adelantaste el premio antes de la definición", cierra:true},
          {t:"Premio solo si se gana", d:"Sobrio y tenso.", ef:{plata:2,moral:-3}, grupos:{directorio:5,camarin:-6,tecnico:-2}, mem:"ofreciste premio solo contra resultado", cierra:true},
          {t:"Que lo negocien entre todos", d:"Se abre una discusión antes del partido.", ef:{plata:-5,moral:-2}, grupos:{camarin:3,tecnico:-7,hinchada:-2}, mem:"abriste la discusión del premio la semana clave", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES COPIAPÓ · "León de Atacama" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Copiapó (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/COP.json); redactado a mano desde los hechos. */
  COP:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Copiapó", consultado:"2026-12-22",
    apodos:["León de Atacama","Albirrojos"],
    hitos:[
      {anio:1999,hito:"Después de la quiebra",txt:"Nace como la primera Sociedad Anónima Deportiva del país, tras la caída de Regional Atacama."},
      {anio:2002,hito:"Campeón de Tercera",txt:"Tras dos finales perdidas, golea 7-1 a Malleco Unido y sube."},
      {anio:2003,hito:"Debut 0-5",txt:"Gana en La Serena en su primer partido profesional."},
      {anio:2007,hito:"Puntos perdidos",txt:"Fue el que más sumó, pero un error de inscripción le quita 5 puntos."},
      {anio:2012,hito:"Vuelve a la B",txt:"Descendió en 2011 y gana la definición de Segunda."},
      {anio:2015,hito:"El aluvión",txt:"El agua y el lodo cubren su estadio. Juega en Tierra Amarilla, Vallenar y Caldera."},
      {anio:2021,hito:"La liguilla suspendida",txt:"Termina segundo; la definición se suspende y hay jugadores que deben buscar alojamiento porque sus contratos terminan."},
      {anio:2022,hito:"0-5 en Calama",txt:"Golea a Cobreloa y sube por primera vez a Primera División."},
      {anio:2023,hito:"Permanencia",txt:"Se salva en la última fecha, ante Everton."},
      {anio:2024,hito:"Descenso",txt:"Vuelve a la Primera B."}
    ],
    arcos:[{
      id:"cop_h_aluvion", t:"Barro", desc:"Atacama sabe lo que es perder la cancha.",
      capitulos:[
        {id:"cop_h_aluvion_1", t:"La cancha bajo el agua", ctx:"En 2015 el aluvión dejó el Luis Valenzuela cubierto de agua y lodo. Hoy una lluvia fuerte deja el estadio inutilizable.",
         ops:[
          {t:"Jugar en otra comuna", d:"Viaje y galerías vacías.", ef:{plata:-6,moral:-4}, grupos:{comunidad:7,hinchada:-5,tecnico:-3}, mem:"te llevaste la localía a la provincia", va:"cop_h_aluvion_2"},
          {t:"Arrendar lejos con cancha buena", d:"Caro, y tu gente no llega.", ef:{plata:-15,moral:2}, grupos:{tecnico:5,hinchada:-8,directorio:-4}, mem:"arrendaste cancha lejos de Copiapó", va:"cop_h_aluvion_2"},
          {t:"Poner plata en limpiar", d:"Ayudas a la ciudad y a la cancha.", ef:{plata:-20,prestigio:3}, grupos:{comunidad:10,directorio:-7,camarin:2}, mem:"pusiste plata y manos para limpiar el estadio", va:"cop_h_aluvion_2"}
         ]},
        {id:"cop_h_aluvion_2", t:"Sin donde dormir", ctx:"A fines de 2021, con la liguilla suspendida, hubo jugadores que tuvieron que buscar alojamiento porque sus contratos terminaban. Hoy el calendario se vuelve a correr.",
         ops:[
          {t:"Extender y alojar", d:"Nadie queda en la calle.", ef:{plata:-14,moral:6}, grupos:{camarin:10,directorio:-8,tecnico:4}, mem:"extendiste contratos y alojaste a los tuyos", va:"cop_h_aluvion_3"},
          {t:"Extender solo a titulares", d:"Camarín partido en dos.", ef:{plata:-6,moral:-5}, grupos:{camarin:-9,tecnico:3,directorio:3}, mem:"salvaste solo los contratos de los titulares", va:"cop_h_aluvion_3"},
          {t:"Que cada uno se arregle", d:"Se ahorra y se rompe algo.", ef:{plata:5,moral:-9,prestigio:-2}, grupos:{directorio:4,camarin:-11,prensa:6}, mem:"dejaste a los jugadores a su suerte", va:"cop_h_aluvion_3"}
         ]},
        {id:"cop_h_aluvion_3", t:"El penal", ctx:"En enero de 2022 la final con Huachipato se perdió con un penal muy discutido. Hoy te cobran otro así en una definición.",
         ops:[
          {t:"Protestar en la cancha", d:"La hinchada aplaude, el tribunal mira.", ef:{prestigio:-2,moral:4}, grupos:{hinchada:9,anfp:-10,camarin:5}, mem:"dejaste que el plantel protestara", cierra:true},
          {t:"Reclamar por escrito", d:"Formal y sin efecto en el resultado.", ef:{plata:-4,prestigio:2}, grupos:{anfp:3,hinchada:-6,directorio:3}, mem:"reclamaste por la vía formal", cierra:true},
          {t:"Callarse", d:"Se aguanta.", ef:{capital:1,moral:-5}, grupos:{anfp:5,hinchada:-9,camarin:-4}, mem:"tragaste el penal en silencio", cierra:true}
         ]}
      ]
    },{
      id:"cop_h_leon", t:"Verde, rojo y blanco", desc:"La ciudad no olvida al Regional Atacama.",
      capitulos:[
        {id:"cop_h_leon_1", t:"La herencia", ctx:"En 1998 Regional Atacama quebró por malas administraciones. Hoy te ofrecen fichar a lo grande con deuda.",
         ops:[
          {t:"Endeudarse", d:"Plantel para soñar.", ef:{plata:20,moral:4,prestigio:-3}, grupos:{hinchada:7,directorio:-6,socios:-8}, mem:"firmaste deuda para reforzar", va:"cop_h_leon_2"},
          {t:"Gastar lo que entra", d:"Plantel modesto.", ef:{plata:-4,moral:-3,prestigio:2}, grupos:{socios:7,tecnico:-6,hinchada:-4}, mem:"no gastaste un peso que no tenías", va:"cop_h_leon_2"},
          {t:"Vender para fichar", d:"Se va uno bueno.", ef:{plata:8,moral:-4}, grupos:{directorio:5,hinchada:-6,tecnico:3}, mem:"vendiste para poder comprar", va:"cop_h_leon_2"}
         ]},
        {id:"cop_h_leon_2", t:"Los colores", ctx:"Entre 2005 y 2006 el club usó blanco y rojo por el cariño de la ciudad a Regional Atacama. Hoy unos socios quieren volver a esos colores.",
         ops:[
          {t:"Volver al rojo", d:"Memoria de la ciudad por sobre la del club.", ef:{plata:-5,prestigio:1}, grupos:{comunidad:8,hinchada:-3,socios:4}, mem:"volviste a los colores del viejo equipo", va:"cop_h_leon_3"},
          {t:"Quedarse con los propios", d:"Algunos no lo perdonan.", ef:{plata:2,prestigio:-1}, grupos:{hinchada:3,socios:-7,comunidad:-3}, mem:"mantuviste los colores actuales", va:"cop_h_leon_3"},
          {t:"Alternativa homenaje", d:"Guiño que se vende.", ef:{plata:10,prestigio:-1}, grupos:{sponsors:4,comunidad:3,socios:-2}, mem:"sacaste una alternativa en recuerdo del Regional", va:"cop_h_leon_3"}
         ]},
        {id:"cop_h_leon_3", t:"Cinco puntos", ctx:"En 2007 Copiapó fue el que más sumó y un error de inscripción le quitó 5 puntos. Hoy tu secretaría la lleva una sola persona.",
         ops:[
          {t:"Contratar apoyo", d:"Plata que no se ve en la cancha.", ef:{plata:-10,prestigio:2}, grupos:{directorio:4,tecnico:-3,anfp:4}, mem:"reforzaste la secretaría", cierra:true},
          {t:"Que revise el técnico", d:"Se le carga otra pega.", ef:{plata:2,moral:-3}, grupos:{tecnico:-8,directorio:3,camarin:-2}, mem:"le encargaste los papeles al técnico", cierra:true},
          {t:"Confiar", d:"Hasta que un día falla.", ef:{plata:3,prestigio:-2}, grupos:{directorio:-5,prensa:-3,camarin:2}, mem:"dejaste la secretaría como estaba", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES TEMUCO · "El Pije" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Temuco (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/TEM.json); redactado a mano desde los hechos. */
  TEM:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Temuco", consultado:"2026-12-22",
    apodos:["El Pije","León de Ñielol"],
    hitos:[
      {anio:1916,hito:"La fecha oficial",txt:"Nace Green Cross, cuya fecha el club celebra como propia. La corporación Deportes Temuco llega en 1960."},
      {anio:1965,hito:"Fusión y estadio",txt:"Se une con Green Cross de Santiago y se inaugura el Germán Becker."},
      {anio:1969,hito:"A un partido",txt:"Tercero de Primera: pierde 0-1 con la U en la última fecha y queda fuera de la Libertadores."},
      {anio:1985,hito:"Vuelve el nombre",txt:"Tras el receso por deudas, la ciudad elige en un concurso llamarlo otra vez Deportes Temuco."},
      {anio:1991,hito:"Campeón y arriba",txt:"Golea 7-0 a Colchagua y regresa a Primera tras siete años."},
      {anio:1998,hito:"Sin sueldos",txt:"Los jugadores no se presentan, un plantel juvenil pierde 9-0 y el club baja."},
      {anio:2001,hito:"Campeón de la B",txt:"Tras ser marginado por deudas en 1999, vuelve y gana el título."},
      {anio:2007,hito:"Tercera",txt:"Cae a Tercera División."},
      {anio:2013,hito:"Absorción",txt:"Absorbe a Unión Temuco, que tenía cupo en Primera B y poco público."},
      {anio:2016,hito:"Quinto título de B",txt:"Campeón de Primera B, sube a la máxima categoría."},
      {anio:2018,hito:"Sudamericana y descenso",txt:"Gana en Argentina a San Lorenzo, pierde la serie por un error de inscripción y ese año baja."}
    ],
    arcos:[{
      id:"tem_h_sueldos", t:"La plata del mes", desc:"Temuco sabe lo que pasa cuando no se paga.",
      capitulos:[
        {id:"tem_h_sueldos_1", t:"No se presentan", ctx:"En 1998 el plantel no se presentó a jugar por sueldos impagos y un equipo de juveniles perdió 9-0. Hoy te deben un mes de sueldo y el capitán te avisa que no viajan.",
         ops:[
          {t:"Pagar a todos ya", d:"La caja queda en cero.", ef:{plata:-26,moral:5}, grupos:{camarin:10,directorio:-9}, mem:"pagaste antes de que dejaran de jugar", va:"tem_h_sueldos_2"},
          {t:"Pagar a una parte", d:"El camarín se divide.", ef:{plata:-12,moral:-6}, grupos:{camarin:-9,directorio:3,tecnico:-4}, mem:"pagaste solo a algunos para que viajaran", va:"tem_h_sueldos_2"},
          {t:"Viajar con juveniles", d:"Se ahorra y se expone a los chicos.", ef:{plata:6,prestigio:-4,moral:-5}, grupos:{hinchada:-11,camarin:-7,prensa:7}, mem:"mandaste juveniles a cubrir una deuda", va:"tem_h_sueldos_2"}
         ]},
        {id:"tem_h_sueldos_2", t:"La cuota", ctx:"En 2012 Temuco quedó fuera de la fase final por pagar tarde una cuota de 110 millones. Hoy vence una inscripción y la plata está en el sueldo de los jugadores.",
         ops:[
          {t:"Pagar la cuota", d:"Sueldos atrasados una semana.", ef:{plata:-10,moral:-5,prestigio:1}, grupos:{anfp:5,camarin:-8,directorio:3}, mem:"pagaste la cuota antes que los sueldos", va:"tem_h_sueldos_3"},
          {t:"Pagar sueldos", d:"Arriesgas la competencia.", ef:{plata:-10,moral:4,prestigio:-3}, grupos:{camarin:7,anfp:-8,hinchada:-3}, mem:"pagaste al plantel y dejaste la cuota para después", va:"tem_h_sueldos_3"},
          {t:"Pedir prórroga", d:"Se gestiona con reloj en contra.", ef:{plata:-5,prestigio:-1}, grupos:{anfp:-3,directorio:-4,prensa:3}, mem:"pediste plazo para una cuota", va:"tem_h_sueldos_3"}
         ]},
        {id:"tem_h_sueldos_3", t:"Comida fría", ctx:"En 2023 el plantel publicó reclamos por atrasos, comidas frías y falta de agua en el entrenamiento, y la dirigencia los desmintió. Hoy los reclamos te llegan a ti.",
         ops:[
          {t:"Arreglar y reconocer", d:"Cuesta y deja constancia de que pasaba.", ef:{plata:-12,prestigio:-1,moral:4}, grupos:{camarin:9,prensa:3,directorio:-6}, mem:"arreglaste las condiciones y lo reconociste", cierra:true},
          {t:"Desmentir", d:"La dirigencia tranquila, el camarín no.", ef:{moral:-6,prestigio:-2}, grupos:{directorio:5,camarin:-10,prensa:5}, mem:"desmentiste los reclamos del plantel", cierra:true},
          {t:"Arreglarlo en silencio", d:"Se corrige sin dar la razón a nadie.", ef:{plata:-8,moral:1}, grupos:{camarin:3,directorio:-3,prensa:-2}, mem:"corregiste por dentro sin decir nada", cierra:true}
         ]}
      ]
    },{
      id:"tem_h_plaza", t:"La plaza", desc:"El Becker, un récord de 31.000 personas y una ciudad que se enoja.",
      capitulos:[
        {id:"tem_h_plaza_1", t:"El récord", ctx:"En 1966 el equipo le ganó a la selección soviética ante más de 31.000 personas. Hoy un promotor quiere traer a un grande extranjero cobrando caro.",
         ops:[
          {t:"Traerlo", d:"Recaudación grande, piernas cargadas.", ef:{plata:20,moral:-3}, grupos:{sponsors:7,tecnico:-8,comunidad:3}, mem:"trajiste un amistoso de lujo", va:"tem_h_plaza_2"},
          {t:"Priorizar la liga", d:"Sin fiesta.", ef:{plata:-3,moral:2}, grupos:{tecnico:7,sponsors:-6,hinchada:-3}, mem:"rechazaste el amistoso", va:"tem_h_plaza_2"},
          {t:"Jugarlo con suplentes", d:"Se cobra menos y se cuida más.", ef:{plata:9,prestigio:-2}, grupos:{hinchada:-5,tecnico:3,directorio:3}, mem:"ofreciste suplentes en el amistoso", va:"tem_h_plaza_2"}
         ]},
        {id:"tem_h_plaza_2", t:"Quince minutos parados", ctx:"En 2022 los hinchas protestaron contra la dirigencia y el partido se detuvo unos 15 minutos. Hoy la galería amenaza con repetirlo.",
         ops:[
          {t:"Sentarte con ellos", d:"Te comprometes a algo que puede no salir.", ef:{plata:-6,moral:2}, grupos:{hinchada:9,directorio:-7,comunidad:4}, mem:"recibiste a la hinchada antes del partido", va:"tem_h_plaza_3"},
          {t:"Pedir más seguridad", d:"Orden y distancia.", ef:{plata:-7,prestigio:-2}, grupos:{anfp:4,hinchada:-11,prensa:3}, mem:"llenaste el estadio de guardias", va:"tem_h_plaza_3"},
          {t:"No decir nada", d:"Se deja correr.", ef:{prestigio:-3,capital:1}, grupos:{hinchada:-6,directorio:3,prensa:5}, mem:"callaste ante la protesta", va:"tem_h_plaza_3"}
         ]},
        {id:"tem_h_plaza_3", t:"Dos clubes en uno", ctx:"En 2013 se sumó a Unión Temuco, que jugaba con poca gente pero tenía cupo y plata. Hoy otro club de la zona propone unir fuerzas.",
         ops:[
          {t:"Unir", d:"Estabilidad a cambio de identidad.", ef:{plata:18,prestigio:-3}, grupos:{directorio:8,hinchada:-8,socios:-6}, mem:"abriste la puerta a una fusión", cierra:true},
          {t:"Rechazar", d:"Solos y con lo que hay.", ef:{plata:-7,prestigio:2}, grupos:{socios:6,hinchada:5,directorio:-6}, mem:"rechazaste unirte a otro club", cierra:true},
          {t:"Convenio de cadetes", d:"Un paso corto.", ef:{plata:4,moral:-1}, grupos:{comunidad:6,directorio:-2,tecnico:-3}, mem:"firmaste solo un convenio de divisiones menores", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES IQUIQUE · "Dragones celestes" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Iquique (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/IQQ.json); redactado a mano desde los hechos. */
  IQQ:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Iquique", consultado:"2026-12-22",
    apodos:["Dragones celestes"],
    hitos:[
      {anio:1978,hito:"El dragón nace",txt:"Se funda un 21 de mayo, desde el club amateur Estrella de Chile."},
      {anio:1979,hito:"Sube al primer año",txt:"Campeón de Segunda en su temporada de estreno."},
      {anio:1980,hito:"Copa ante Colo-Colo",txt:"Gana 2-1 la final de Copa Chile en el Nacional."},
      {anio:1991,hito:"Descenso",txt:"Baja tras once años en Primera."},
      {anio:1999,hito:"Con cadetes",txt:"Con sueldos impagos se finiquita al plantel; los cadetes juegan la promoción y pierden la categoría."},
      {anio:2003,hito:"Municipal Iquique",txt:"Caído a Tercera y endeudado, cambia de nombre para poder competir."},
      {anio:2010,hito:"Copa y nombre",txt:"Sube, gana la Copa Chile por penales y recupera el nombre Deportes Iquique."},
      {anio:2013,hito:"Libertadores",txt:"Primera participación: elimina a León por penales y llega a los grupos."},
      {anio:2014,hito:"Tercera Copa Chile",txt:"Vence 3-1 a Huachipato en el Monumental."},
      {anio:2020,hito:"Vuelve a la B",txt:"Desciende por la tabla de promedios."},
      {anio:2023,hito:"Regreso",txt:"Gana la liguilla a Wanderers por penales."}
    ],
    arcos:[{
      id:"iqq_h_tierra", t:"Tierra de campeones", desc:"Un estadio que se demolió, otro que se estrenó en 2020 y años jugando donde se podía.",
      capitulos:[
        {id:"iqq_h_tierra_1", t:"Sin estadio", ctx:"En 2016 se demolió el Tierra de Campeones y el equipo jugó en Cavancha, Alto Hospicio y Calama. Hoy la cancha entra en obras.",
         ops:[
          {t:"Ir a Calama", d:"Más aforo y lejos de casa.", ef:{plata:-8,moral:-4}, grupos:{hinchada:-9,directorio:4,sponsors:3}, mem:"te llevaste la localía a Calama", va:"iqq_h_tierra_2"},
          {t:"Quedarte en una cancha chica", d:"La ciudad cerca, la taquilla chica.", ef:{plata:-10,moral:3}, grupos:{hinchada:8,comunidad:6,directorio:-7}, mem:"jugaste en cancha chica para no irte", va:"iqq_h_tierra_2"},
          {t:"Repartir sedes", d:"Nadie entrena tranquilo.", ef:{plata:-5,moral:-3}, grupos:{tecnico:-8,comunidad:4,hinchada:2}, mem:"repartiste la localía entre varias canchas", va:"iqq_h_tierra_2"}
         ]},
        {id:"iqq_h_tierra_2", t:"La copa lejos", ctx:"En 2017 la Libertadores se jugó en Calama porque el estadio estaba en reconstrucción. Hoy clasificas a una copa y tu cancha no da el aforo.",
         ops:[
          {t:"Aceptar el traslado", d:"La copa se juega de visita siempre.", ef:{plata:6,moral:-4,prestigio:1}, grupos:{hinchada:-8,tecnico:-3,anfp:4}, mem:"jugaste la copa fuera de Iquique", va:"iqq_h_tierra_3"},
          {t:"Ampliar de urgencia", d:"Obra cara con plazo corto.", ef:{plata:-24,prestigio:3}, grupos:{comunidad:9,directorio:-9}, mem:"gastaste en ampliar para jugar la copa en casa", va:"iqq_h_tierra_3"},
          {t:"Pedir excepción", d:"Depende de otros.", ef:{plata:-3,prestigio:-2}, grupos:{anfp:-6,prensa:5,hinchada:4}, mem:"pediste jugar la copa con aforo corto", va:"iqq_h_tierra_3"}
         ]},
        {id:"iqq_h_tierra_3", t:"Sueldos de fin de año", ctx:"En 1999, con sueldos impagos, se finiquitó al plantel y los cadetes perdieron la categoría. Hoy la plata no alcanza para diciembre.",
         ops:[
          {t:"Vender para pagar", d:"Se va lo mejor.", ef:{plata:18,moral:-5}, grupos:{directorio:5,hinchada:-9,camarin:-3}, mem:"vendiste para cubrir sueldos", cierra:true},
          {t:"Pedir apoyo al municipio", d:"El municipio querrá mandar.", ef:{plata:14,prestigio:-2}, grupos:{comunidad:5,directorio:-7,socios:-3}, mem:"pediste plata municipal para pagar", cierra:true},
          {t:"Recortar contratos", d:"Camarín roto.", ef:{plata:8,moral:-8}, grupos:{camarin:-11,directorio:6}, mem:"recortaste contratos a fin de año", cierra:true}
         ]}
      ]
    },{
      id:"iqq_h_dragon", t:"El dragón", desc:"Cambió de nombre, se achicó y volvió.",
      capitulos:[
        {id:"iqq_h_dragon_1", t:"El nombre", ctx:"En 2003 el club pasó a llamarse Municipal Iquique para sobrevivir y en 2010 recuperó su nombre. Hoy un auspiciador quiere ponerle su marca al nombre.",
         ops:[
          {t:"Aceptar", d:"Mucha plata, otro nombre.", ef:{plata:28,prestigio:-5}, grupos:{sponsors:9,hinchada:-12,socios:-5}, mem:"vendiste el nombre del club a una marca", va:"iqq_h_dragon_2"},
          {t:"Rechazar", d:"La caja sufre.", ef:{plata:-8,prestigio:3}, grupos:{hinchada:8,socios:5,sponsors:-9}, mem:"defendiste el nombre Deportes Iquique", va:"iqq_h_dragon_2"},
          {t:"Marca en el estadio", d:"Acuerdo más chico.", ef:{plata:12,prestigio:-1}, grupos:{comunidad:-2,sponsors:4,directorio:2}, mem:"dejaste la marca en el estadio y no en el club", va:"iqq_h_dragon_2"}
         ]},
        {id:"iqq_h_dragon_2", t:"Once años y abajo", ctx:"En 2020 se cayó por promedios después de casi once años en Primera. Hoy vas último en la tabla de promedios.",
         ops:[
          {t:"Cambiar de técnico", d:"Sacudón inmediato.", ef:{plata:-10,moral:1}, grupos:{hinchada:5,tecnico:-8,camarin:-4}, mem:"cambiaste de técnico para salvar el promedio", va:"iqq_h_dragon_3"},
          {t:"Reforzar caro", d:"Se hipoteca el año siguiente.", ef:{plata:-22,moral:3}, grupos:{tecnico:7,directorio:-8}, mem:"reforzaste caro contra el descenso", va:"iqq_h_dragon_3"},
          {t:"Apostar por la casa", d:"Juveniles bajo presión.", ef:{plata:4,moral:-4,capital:1}, grupos:{comunidad:6,hinchada:-5,tecnico:-3}, mem:"le diste la pelea a los juveniles", va:"iqq_h_dragon_3"}
         ]},
        {id:"iqq_h_dragon_3", t:"Liguilla por penales", ctx:"En 2023 se volvió a Primera ganando por penales. Hoy llegas a una definición así y el arquero titular viene lesionado.",
         ops:[
          {t:"Que juegue igual", d:"El arquero arriesga su físico.", ef:{moral:3,prestigio:-3}, grupos:{hinchada:5,camarin:-4,tecnico:-6}, mem:"hiciste jugar lesionado a tu arquero", cierra:true},
          {t:"Poner al suplente", d:"Toda la presión sobre él.", ef:{moral:-3,prestigio:2}, grupos:{tecnico:7,hinchada:-5}, mem:"confiaste la definición al suplente", cierra:true},
          {t:"Que decidan el técnico y el médico", d:"No es tu decisión.", ef:{moral:1,capital:-1}, grupos:{tecnico:5,camarin:4,directorio:-5}, mem:"dejaste la decisión al cuerpo técnico", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- UNIÓN SAN FELIPE · "Uní Uní" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Deportivo_Unión_San_Felipe (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/USF.json); redactado a mano desde los hechos. */
  USF:{
    fuente:"https://es.wikipedia.org/wiki/Club_Deportivo_Unión_San_Felipe", consultado:"2026-12-22",
    apodos:["Uní Uní","Albirrojos","Aconcagüinos"],
    hitos:[
      {anio:1956,hito:"Dos en uno",txt:"Internacional y Tarcisio se fusionan en San Felipe."},
      {anio:1961,hito:"Primer ascenso",txt:"Sube a Primera División; bajará en 1968."},
      {anio:1971,hito:"Campeón de Chile",txt:"Un año después de ganar la Segunda, gana el título de Primera: nadie más lo ha hecho consecutivo."},
      {anio:1972,hito:"Libertadores",txt:"Gana 3-2 a la U en el Nacional y termina último de su grupo."},
      {anio:1981,hito:"Salvado",txt:"Termina último y se queda porque Aviación se retira."},
      {anio:2000,hito:"Campeón de la B",txt:"Sube a Primera invicto de local."},
      {anio:2005,hito:"Promedio y sociedad anónima",txt:"Desciende y ese año pasa a ser S.A.D.P."},
      {anio:2009,hito:"Copa Chile",txt:"Gana la B y vence 3-0 a Municipal Iquique en la final de copa."},
      {anio:2010,hito:"Penales en Sudamericana",txt:"Elimina a Guaraní con su arquero atajando tres."},
      {anio:2012,hito:"Descenso",txt:"Cae a la B en medio de triangulaciones de pases."},
      {anio:2020,hito:"A penales",txt:"Pierde la final de ascenso con Melipilla."}
    ],
    arcos:[{
      id:"usf_h_pases", t:"Pases de papel", desc:"Un club chico es cómodo para mover firmas ajenas.",
      capitulos:[
        {id:"usf_h_pases_1", t:"El jugador que no viene", ctx:"En 2012 el club se vio envuelto en triangulaciones de pases de jugadores que nunca jugaron acá. Hoy un intermediario ofrece inscribir uno así por una comisión.",
         ops:[
          {t:"Aceptar", d:"Plata fácil y un riesgo que no controlas.", ef:{plata:22,prestigio:-5}, grupos:{directorio:4,prensa:9,anfp:-9}, mem:"prestaste el club para un pase de papel", va:"usf_h_pases_2"},
          {t:"Rechazar", d:"La caja sigue igual.", ef:{plata:-5,prestigio:3}, grupos:{anfp:6,directorio:-7}, mem:"rechazaste inscribir a un jugador que no jugaría", va:"usf_h_pases_2"},
          {t:"Consultar a la asociación", d:"Se pierde el negocio y queda registro.", ef:{plata:-3,prestigio:2}, grupos:{anfp:7,directorio:-5,sponsors:-2}, mem:"preguntaste antes de firmar un pase raro", va:"usf_h_pases_2"}
         ]},
        {id:"usf_h_pases_2", t:"Jugar en Quillota", ctx:"En 2011 los arreglos del Municipal te mandaron a Quillota, a 65 kilómetros. Hoy vuelven las obras.",
         ops:[
          {t:"Mudarse", d:"Cancha buena y galería vacía.", ef:{plata:-6,moral:-4}, grupos:{hinchada:-9,tecnico:4,comunidad:-5}, mem:"te llevaste la localía lejos de San Felipe", va:"usf_h_pases_3"},
          {t:"Jugar entre obras", d:"La gente cerca, el riesgo también.", ef:{plata:-4,prestigio:-2}, grupos:{hinchada:7,camarin:-6,anfp:-3}, mem:"jugaste con el estadio a medio arreglar", va:"usf_h_pases_3"},
          {t:"Buses para los socios", d:"Gasto extra y gesto.", ef:{plata:-12,moral:2}, grupos:{socios:9,hinchada:3,directorio:-6}, mem:"llevaste a los socios en bus a Quillota", va:"usf_h_pases_3"}
         ]},
        {id:"usf_h_pases_3", t:"La parte baja", ctx:"Entre 2011 y 2012 el club pasó de salvarse en la promoción a descender. Hoy peleas abajo y te piden apurar contratos.",
         ops:[
          {t:"Contratar a la rápida", d:"Nombres sin revisar.", ef:{plata:-16,moral:2,prestigio:-2}, grupos:{hinchada:6,tecnico:-6,directorio:-3}, mem:"fichaste a la rápida para no bajar", cierra:true},
          {t:"Traer poco y revisado", d:"Lento y seguro.", ef:{plata:-8,moral:-1,prestigio:1}, grupos:{tecnico:-2,hinchada:-4,directorio:3}, mem:"fichaste poco y revisando todo", cierra:true},
          {t:"No traer a nadie", d:"El plantel aguanta como pueda.", ef:{plata:5,moral:-6}, grupos:{directorio:5,camarin:-5,hinchada:-9}, mem:"no reforzaste en la pelea por la permanencia", cierra:true}
         ]}
      ]
    },{
      id:"usf_h_hazana", t:"El año 71", desc:"Un club de provincia campeón de Chile: la vara quedó ahí.",
      capitulos:[
        {id:"usf_h_hazana_1", t:"La vara", ctx:"En 1971 San Felipe fue campeón con Luis Santibáñez y al año siguiente quedó penúltimo. Hoy tu técnico campeón quiere irse.",
         ops:[
          {t:"Retenerlo con aumento", d:"Se rompe la escala de sueldos.", ef:{plata:-18,moral:4}, grupos:{tecnico:8,directorio:-8,camarin:2}, mem:"pagaste para que el técnico campeón se quedara", va:"usf_h_hazana_2"},
          {t:"Dejarlo ir", d:"Caja sana, incertidumbre.", ef:{plata:10,moral:-6}, grupos:{directorio:6,hinchada:-8,camarin:-4}, mem:"dejaste partir al técnico campeón", va:"usf_h_hazana_2"},
          {t:"Promover al ayudante", d:"Continuidad barata.", ef:{plata:-2,moral:-2,capital:1}, grupos:{camarin:4,hinchada:-3,prensa:-3}, mem:"subiste al ayudante a la banca", va:"usf_h_hazana_2"}
         ]},
        {id:"usf_h_hazana_2", t:"La copa sin cancha", ctx:"En 1972 la Libertadores se jugó en el Nacional porque el estadio propio no cumplía. Hoy pasa lo mismo y el partido en Santiago paga mejor.",
         ops:[
          {t:"Jugar en Santiago", d:"Recaudación y sin localía.", ef:{plata:18,moral:-3,prestigio:1}, grupos:{directorio:6,hinchada:-6,comunidad:-5}, mem:"jugaste la copa en Santiago", va:"usf_h_hazana_3"},
          {t:"Arreglar la cancha", d:"Obra que come el premio.", ef:{plata:-22,prestigio:2}, grupos:{comunidad:10,hinchada:6,directorio:-8}, mem:"gastaste el premio en tu estadio", va:"usf_h_hazana_3"},
          {t:"Buscar cancha del valle", d:"Menos plata y más cerca.", ef:{plata:3,moral:-1}, grupos:{comunidad:3,hinchada:2,sponsors:-5}, mem:"jugaste la copa en el valle", va:"usf_h_hazana_3"}
         ]},
        {id:"usf_h_hazana_3", t:"Tres penales", ctx:"En 2010 el arquero atajó tres penales para pasar en la Sudamericana. Hoy ese arquero tiene oferta antes de la siguiente fase.",
         ops:[
          {t:"Venderlo ahora", d:"Plata y arco nuevo.", ef:{plata:20,moral:-5}, grupos:{directorio:6,tecnico:-8,hinchada:-5}, mem:"vendiste al arquero antes de la fase", cierra:true},
          {t:"Venderlo después", d:"La oferta puede caerse.", ef:{plata:2,moral:3}, grupos:{hinchada:5,tecnico:5,directorio:-5}, mem:"retuviste al arquero hasta el final de la copa", cierra:true},
          {t:"Renovarle", d:"Caro para un club de este tamaño.", ef:{plata:-14,moral:4}, grupos:{camarin:5,hinchada:6,directorio:-9}, mem:"le renovaste al arquero de los penales", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- CURICÓ UNIDO · "El Curi" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Provincial_Curicó_Unido (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/CUR.json); redactado a mano desde los hechos. */
  CUR:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Provincial_Curicó_Unido", consultado:"2026-12-22",
    apodos:["El Curi","Torteros","Albirrojos","La banda sangre"],
    hitos:[
      {anio:1973,hito:"Curicano de verdad",txt:"Nace tras la disolución de Badminton, para representar a la ciudad."},
      {anio:1984,hito:"Las bases cambian",txt:"Juega la final que daba ascenso y el cambio de bases lo deja abajo."},
      {anio:1989,hito:"Gana a la U",txt:"2-1 en La Granja, bajo la lluvia y con cerca de 8 mil personas."},
      {anio:1991,hito:"Quince años abajo",txt:"En enero juega su último partido profesional antes de una larga Tercera."},
      {anio:2005,hito:"Vuelta",txt:"Campeón de Tercera, goleando 4-0 a Iberia."},
      {anio:2006,hito:"De sus socios",txt:"La asamblea ratifica que sea Corporación y no sociedad anónima."},
      {anio:2008,hito:"Primera vez arriba",txt:"Campeón de Primera B."},
      {anio:2017,hito:"Otra vez campeón",txt:"Vuelve a Primera tras una racha de 20 fechas invicto."},
      {anio:2022,hito:"Copa Libertadores",txt:"Tercero en Primera, la mejor campaña de su historia."},
      {anio:2023,hito:"Cincuentenario amargo",txt:"Último en la tabla y descenso, el año de los 50."},
      {anio:2025,hito:"Fuera de la ciudad",txt:"Juega en Santa Cruz y Molina por obras y elimina a la U de la Copa Chile."}
    ],
    arcos:[{
      id:"cur_h_socios", t:"De los socios", desc:"En 2006 eligieron no ser sociedad anónima. Eso también hay que pagarlo.",
      capitulos:[
        {id:"cur_h_socios_1", t:"Vender o no", ctx:"En 2006 los socios ratificaron que Curicó Unido fuera Corporación. Hoy un grupo ofrece plata para convertirlo en sociedad anónima.",
         ops:[
          {t:"Llevarlo a asamblea", d:"Que decidan ellos.", ef:{plata:-3,moral:-1}, grupos:{socios:10,directorio:-6,hinchada:4}, mem:"pusiste la venta en manos de la asamblea", va:"cur_h_socios_2"},
          {t:"Impulsar la venta", d:"Caja fresca y guerra interna.", ef:{plata:30,prestigio:-4}, grupos:{directorio:6,socios:-12,hinchada:-10}, mem:"empujaste la sociedad anónima", va:"cur_h_socios_2"},
          {t:"Cerrar la puerta", d:"Sin discusión y sin plata.", ef:{plata:-9,prestigio:2}, grupos:{hinchada:7,socios:3,directorio:-8}, mem:"descartaste la venta del club", va:"cur_h_socios_2"}
         ]},
        {id:"cur_h_socios_2", t:"Las rifas", ctx:"A fines de los 90 había hinchas organizando rifas en el estadio para juntar plata. Hoy, después de 2024, la caja está otra vez vacía.",
         ops:[
          {t:"Pedirle a la gente", d:"Ponen lo que no tienen.", ef:{plata:14,prestigio:-2}, grupos:{hinchada:5,comunidad:-5,socios:3}, mem:"pediste a los hinchas que sostuvieran al club", va:"cur_h_socios_3"},
          {t:"Recortar primero", d:"El plantel paga.", ef:{plata:8,moral:-7}, grupos:{camarin:-9,directorio:6,tecnico:-5}, mem:"recortaste antes de pasar el sombrero", va:"cur_h_socios_3"},
          {t:"Crédito", d:"Deuda con firma tuya.", ef:{plata:20,prestigio:-3}, grupos:{directorio:-7,socios:-6,hinchada:2}, mem:"endeudaste a la corporación", va:"cur_h_socios_3"}
         ]},
        {id:"cur_h_socios_3", t:"El atraso", ctx:"En 2024 los atrasos de pagos costaron restas de puntos. Hoy solo alcanza para las cotizaciones o para los sueldos.",
         ops:[
          {t:"Cotizaciones primero", d:"El castigo se evita; el camarín reclama.", ef:{moral:-5,prestigio:2}, grupos:{anfp:6,camarin:-8}, mem:"pusiste al día las cotizaciones", cierra:true},
          {t:"Sueldos primero", d:"Puntos en riesgo.", ef:{moral:4,prestigio:-4}, grupos:{camarin:8,anfp:-9,hinchada:-3}, mem:"pagaste sueldos y dejaste las cotizaciones", cierra:true},
          {t:"Vender a un titular", d:"Se paga todo y se debilita.", ef:{plata:6,moral:-3}, grupos:{tecnico:-8,hinchada:-5,directorio:4}, mem:"vendiste un titular para pagar todo", cierra:true}
         ]}
      ]
    },{
      id:"cur_h_granja", t:"La Granja", desc:"Una ciudad que puede quedarse sin equipo en casa.",
      capitulos:[
        {id:"cur_h_granja_1", t:"Las obras", ctx:"En 2025 el equipo jugó en Santa Cruz y Molina por las obras de La Granja. Hoy la obra se atrasa.",
         ops:[
          {t:"Seguir en Molina", d:"Cerca, chico y prestado.", ef:{plata:-5,moral:-3}, grupos:{comunidad:4,hinchada:-4,tecnico:-2}, mem:"seguiste de local en Molina", va:"cur_h_granja_2"},
          {t:"Volver con aforo parcial", d:"La gente vuelve, la obra molesta.", ef:{plata:-8,moral:4}, grupos:{hinchada:9,anfp:-4,directorio:-4}, mem:"volviste a La Granja a medio terminar", va:"cur_h_granja_2"},
          {t:"Arrendar en Talca", d:"En casa del clásico rival.", ef:{plata:6,moral:-5}, grupos:{hinchada:-11,directorio:3,sponsors:3}, mem:"arrendaste cancha en la ciudad del rival", va:"cur_h_granja_2"}
         ]},
        {id:"cur_h_granja_2", t:"El goleador", ctx:"En 2019 se fue el goleador a mitad de año y vinieron dos meses sin ganar. Hoy llega la oferta por el tuyo.",
         ops:[
          {t:"Venderlo", d:"Respira la caja.", ef:{plata:24,moral:-6}, grupos:{directorio:7,hinchada:-9}, mem:"vendiste al goleador a mitad de año", va:"cur_h_granja_3"},
          {t:"Retenerlo", d:"Plata que no vuelve.", ef:{plata:-7,moral:3}, grupos:{hinchada:8,directorio:-8,tecnico:4}, mem:"retuviste al goleador", va:"cur_h_granja_3"},
          {t:"Vender con reemplazo firmado", d:"Menos plata y menos vacío.", ef:{plata:9,moral:-2}, grupos:{tecnico:3,socios:2,hinchada:-4}, mem:"vendiste con el reemplazo listo", va:"cur_h_granja_3"}
         ]},
        {id:"cur_h_granja_3", t:"Libertadores y abajo", ctx:"En 2022 fue tercero y en 2023, con Libertadores, terminó último. Hoy clasificas a una copa.",
         ops:[
          {t:"Ampliar plantel", d:"Cuesta lo que no hay.", ef:{plata:-22,moral:3}, grupos:{tecnico:8,directorio:-9}, mem:"armaste plantel largo para la copa", cierra:true},
          {t:"Cuidar la liga", d:"La copa se juega a medias.", ef:{prestigio:-2,moral:1}, grupos:{tecnico:5,hinchada:-6,sponsors:-4}, mem:"sacrificaste la copa por la tabla", cierra:true},
          {t:"Vender la localía copera", d:"Taquilla en estadio grande.", ef:{plata:20,moral:-4}, grupos:{directorio:5,hinchada:-8,socios:-4}, mem:"jugaste la copa lejos por la taquilla", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- DEPORTES SANTA CRUZ · "Unionistas" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Santa_Cruz (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/SCR.json); redactado a mano desde los hechos. */
  SCR:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Santa_Cruz", consultado:"2026-12-22",
    apodos:["Unionistas","Albiazules","Comerciantes"],
    hitos:[
      {anio:1913,hito:"Unión Comercio",txt:"Dos clubes rivales, Unión y Comercio, se juntan en uno."},
      {anio:1983,hito:"Al fútbol profesional",txt:"Invitado a Segunda División, pasa a llamarse Unión Santa Cruz."},
      {anio:1991,hito:"Campeón en Laja",txt:"Con más de 2.000 hinchas viajados, gana 1-0 y vuelve a subir."},
      {anio:1997,hito:"Las cuentas",txt:"Con las finanzas desordenadas, vuelve a descender."},
      {anio:2012,hito:"Reorganización",txt:"Campeón de Tercera B, sube a la Tercera A."},
      {anio:2014,hito:"Vuelta tras 17 años",txt:"Regresa al profesionalismo, en Segunda División."},
      {anio:2018,hito:"A la B",txt:"Campeón de Segunda, vuelve a la Primera B tras 21 años."}
    ],
    arcos:[{
      id:"scr_h_cuentas", t:"Las cuentas", desc:"El club ya se quebró de a poco una vez.",
      capitulos:[
        {id:"scr_h_cuentas_1", t:"Contratos grandes", ctx:"Antes de 1997 los contratos excesivos y el gasto sin control fueron quebrando al club. Hoy te piden traer a un nombre caro.",
         ops:[
          {t:"Traerlo", d:"Ilusión y planilla desbordada.", ef:{plata:-22,moral:4,prestigio:1}, grupos:{hinchada:9,directorio:-9}, mem:"fichaste un nombre fuera de escala", va:"scr_h_cuentas_2"},
          {t:"No traerlo", d:"La galería se queja.", ef:{plata:5,moral:-3}, grupos:{directorio:6,hinchada:-8}, mem:"rechazaste un contrato fuera de escala", va:"scr_h_cuentas_2"},
          {t:"Buscar quién lo pague", d:"Un tercero entra a opinar.", ef:{plata:-6,prestigio:-2}, grupos:{sponsors:7,directorio:-5,socios:-4}, mem:"dejaste que un tercero pagara el fichaje", va:"scr_h_cuentas_2"}
         ]},
        {id:"scr_h_cuentas_2", t:"El que no cobra", ctx:"Desde fines de 2010 un técnico sostuvo al equipo muchas veces sin cobrar. Hoy tu entrenador ofrece rebajarse el sueldo.",
         ops:[
          {t:"Aceptar", d:"Se ahorra a costa suya.", ef:{plata:8,prestigio:-2}, grupos:{directorio:4,tecnico:-5,camarin:-3}, mem:"aceptaste que el técnico se rebajara el sueldo", va:"scr_h_cuentas_3"},
          {t:"No aceptar", d:"Se le paga lo justo.", ef:{plata:-9,prestigio:2}, grupos:{tecnico:8,directorio:-6}, mem:"le pagaste completo al técnico", va:"scr_h_cuentas_3"},
          {t:"Pagar el resto después", d:"Deuda con nombre y apellido.", ef:{plata:4,moral:-1,prestigio:-1}, grupos:{tecnico:-3,directorio:2,prensa:3}, mem:"quedaste debiendo parte del sueldo al técnico", va:"scr_h_cuentas_3"}
         ]},
        {id:"scr_h_cuentas_3", t:"Orden primero", ctx:"En 2012 el club se reorganizó en lo deportivo y en la plata y fue campeón. Hoy quieren saltarse el presupuesto para subir.",
         ops:[
          {t:"Respetar el presupuesto", d:"Se sube más lento, si se sube.", ef:{plata:3,prestigio:2,moral:-3}, grupos:{socios:6,hinchada:-6}, mem:"respetaste el presupuesto", cierra:true},
          {t:"Pasarte", d:"Todo o nada.", ef:{plata:-26,moral:5}, grupos:{hinchada:8,directorio:-9,socios:-5}, mem:"rompiste el presupuesto para subir", cierra:true},
          {t:"Subir el tope a mitad", d:"Según cómo vaya la tabla.", ef:{plata:-10,moral:1}, grupos:{tecnico:3,directorio:-3,prensa:2}, mem:"dejaste el presupuesto según la tabla", cierra:true}
         ]}
      ]
    },{
      id:"scr_h_joaco", t:"La herencia de don Joaco", desc:"El estadio lleva el nombre del fundador y los terrenos quedaron para el deporte de la comuna.",
      capitulos:[
        {id:"scr_h_joaco_1", t:"El nombre", ctx:"En 1983 el fundador, con 96 años, no quería cambiar el nombre y la asamblea lo convenció. Hoy te proponen otro cambio para vender mejor.",
         ops:[
          {t:"Cambiarlo", d:"Marca nueva, socios heridos.", ef:{plata:14,prestigio:-3}, grupos:{sponsors:7,socios:-10,hinchada:-7}, mem:"cambiaste el nombre del club", va:"scr_h_joaco_2"},
          {t:"Mantenerlo", d:"Sin plata nueva.", ef:{plata:-5,prestigio:2}, grupos:{socios:7,comunidad:5,sponsors:-7}, mem:"mantuviste el nombre de siempre", va:"scr_h_joaco_2"},
          {t:"Llevarlo a asamblea", d:"Como en 1983.", ef:{plata:-2,moral:-1}, grupos:{socios:8,directorio:-5,prensa:3}, mem:"llevaste el cambio de nombre a asamblea", va:"scr_h_joaco_2"}
         ]},
        {id:"scr_h_joaco_2", t:"Los terrenos", ctx:"El fundador del club de 1913 ayudó a comprar los terrenos del estadio, que luego se donaron a la municipalidad. Hoy el municipio quiere cobrarte más por usar el Joaquín Muñoz.",
         ops:[
          {t:"Pagar", d:"Sin pelea.", ef:{plata:-10,prestigio:1}, grupos:{comunidad:6,directorio:-4}, mem:"pagaste el nuevo cobro del estadio", va:"scr_h_joaco_3"},
          {t:"Recordarles la historia", d:"Puede salir bien o muy mal.", ef:{plata:3,prestigio:-1}, grupos:{comunidad:-8,hinchada:7,prensa:6}, mem:"le enrostraste la donación al municipio", va:"scr_h_joaco_3"},
          {t:"Canjear por escuelas", d:"Trabajo en vez de plata.", ef:{plata:-3,moral:-2}, grupos:{comunidad:9,tecnico:-4}, mem:"canjeaste el cobro por escuelas de fútbol", va:"scr_h_joaco_3"}
         ]},
        {id:"scr_h_joaco_3", t:"Mil hinchas viajando", ctx:"En 1991 más de 2.000 personas siguieron al equipo para verlo campeón en otra región. Hoy hay un partido decisivo fuera y la gente pide ayuda para ir.",
         ops:[
          {t:"Poner buses", d:"Gasto que se ve.", ef:{plata:-9,moral:5}, grupos:{hinchada:10,comunidad:4,directorio:-6}, mem:"pusiste buses para la hinchada", cierra:true},
          {t:"Que se organicen", d:"La caja queda igual.", ef:{plata:2,moral:-3}, grupos:{directorio:4,hinchada:-7}, mem:"dejaste que la hinchada viajara por su cuenta", cierra:true},
          {t:"Buscar un auspiciador", d:"Con logo en los buses.", ef:{plata:3,prestigio:-1}, grupos:{sponsors:5,hinchada:3,comunidad:-3}, mem:"consiguiste un auspiciador para los buses", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- RANGERS · "Piducanos", "Rojinegros" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_Social_de_Deportes_Rangers (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/RAN.json); redactado a mano desde los hechos. */
  RAN:{
    fuente:"https://es.wikipedia.org/wiki/Club_Social_de_Deportes_Rangers", consultado:"2026-12-22",
    apodos:["Piducanos","Rojinegros","Gigante del Maule"],
    hitos:[
      {anio:1902,hito:"Los que no podían pagar",txt:"Estudiantes sin plata para las cuotas de otro club fundan Rangers en Talca."},
      {anio:1953,hito:"En Primera",txt:"Debuta ganándole 4-3 a Universidad Católica."},
      {anio:1969,hito:"Subcampeón",txt:"Su mejor campaña, que lo lleva a la Libertadores de 1970."},
      {anio:1976,hito:"Primer descenso",txt:"Baja tras 23 años en Primera."},
      {anio:1988,hito:"Campeón de Segunda",txt:"Primer título profesional."},
      {anio:2002,hito:"Centenario grande",txt:"Elimina a Colo-Colo en el Monumental y pierde la final del Apertura con la UC."},
      {anio:2008,hito:"Los socios piden la quiebra",txt:"Con una deuda cercana a 1.000 millones, la asamblea la vota para salvar al club."},
      {anio:2009,hito:"Un extranjero de más",txt:"La resta de puntos lo manda abajo; va a la justicia ordinaria y la FIFA da un ultimátum."},
      {anio:2010,hito:"El remate",txt:"El club se vende en subasta, entre fallos y apelaciones."},
      {anio:2011,hito:"Regreso",txt:"Empata 3-3 con Everton con diez y sube."},
      {anio:2014,hito:"A la B",txt:"Desciende por la tabla acumulada."}
    ],
    arcos:[{
      id:"ran_h_quiebra", t:"La quiebra", desc:"Talca ya vio al club en remate.",
      capitulos:[
        {id:"ran_h_quiebra_1", t:"El voto", ctx:"En 2008 los socios votaron pedir la quiebra como única salida. Hoy la deuda crece y te piden decidir.",
         ops:[
          {t:"Citar a los socios", d:"Se muestran los números.", ef:{plata:-4,prestigio:2}, grupos:{socios:10,directorio:-7,prensa:5}, mem:"abriste las cuentas a los socios", va:"ran_h_quiebra_2"},
          {t:"Vender al que ofrezca", d:"Se salva el mes.", ef:{plata:26,prestigio:-4}, grupos:{directorio:5,socios:-11,hinchada:-8}, mem:"entregaste el club al primer comprador", va:"ran_h_quiebra_2"},
          {t:"Aguantar", d:"La deuda sigue.", ef:{plata:-8,moral:-4}, grupos:{directorio:-5,camarin:-5,hinchada:4}, mem:"pateaste la deuda un año más", va:"ran_h_quiebra_2"}
         ]},
        {id:"ran_h_quiebra_2", t:"El sexto extranjero", ctx:"En 2009 un cambio puso un extranjero de más y costó el descenso. Hoy tienes el cupo lleno y el técnico quiere otro en la banca.",
         ops:[
          {t:"No citarlo", d:"El técnico se molesta.", ef:{moral:-2,prestigio:2}, grupos:{tecnico:-7,directorio:6}, mem:"frenaste el cambio que podía costar puntos", va:"ran_h_quiebra_3"},
          {t:"Citarlo con control", d:"Depende de que nadie se equivoque.", ef:{moral:2,prestigio:-2}, grupos:{tecnico:5,directorio:-5}, mem:"citaste un extranjero de más en la nómina", va:"ran_h_quiebra_3"},
          {t:"Liberar un cupo", d:"Se finiquita a otro.", ef:{plata:-12,moral:-3}, grupos:{tecnico:4,camarin:-7,prensa:3}, mem:"finiquitaste a un extranjero para liberar cupo", va:"ran_h_quiebra_3"}
         ]},
        {id:"ran_h_quiebra_3", t:"Los tribunales", ctx:"En 2009 Rangers recurrió a la justicia ordinaria y la FIFA amenazó a la federación; tuvo que retirarse. Hoy te castigan y creen que se equivocaron.",
         ops:[
          {t:"Ir a la justicia ordinaria", d:"La galería aplaude; el fútbol te cierra.", ef:{prestigio:-4,plata:-8}, grupos:{hinchada:9,anfp:-12,prensa:7}, mem:"llevaste un castigo a los tribunales", cierra:true},
          {t:"Apelar dentro del fútbol", d:"Lento y con pocas opciones.", ef:{plata:-5,prestigio:1}, grupos:{anfp:5,hinchada:-7}, mem:"apelaste por las vías del fútbol", cierra:true},
          {t:"Cumplir el castigo", d:"Se empieza de abajo.", ef:{moral:-5,prestigio:2}, grupos:{anfp:7,hinchada:-10,camarin:-4}, mem:"acataste el castigo sin pelear", cierra:true}
         ]}
      ]
    },{
      id:"ran_h_plaza", t:"Buena plaza", desc:"En 1982 el público salvó la categoría por decreto.",
      capitulos:[
        {id:"ran_h_plaza_1", t:"Salvados por la gente", ctx:"En 1982 Rangers terminó último y se quedó en Primera porque Talca llevaba público. Hoy se habla de repartir cupos por taquilla.",
         ops:[
          {t:"Apoyar la idea", d:"Conveniente y poco limpio.", ef:{plata:6,prestigio:-4}, grupos:{anfp:4,hinchada:3,prensa:8}, mem:"apoyaste que la taquilla pese en los cupos", va:"ran_h_plaza_2"},
          {t:"Oponerte", d:"Coherente y solo.", ef:{plata:-3,prestigio:3}, grupos:{anfp:-7,directorio:-4}, mem:"te opusiste a repartir cupos por público", va:"ran_h_plaza_2"},
          {t:"No opinar", d:"Que decidan otros.", ef:{capital:1,prestigio:-1}, grupos:{directorio:3,hinchada:-5}, mem:"evitaste opinar sobre los cupos", va:"ran_h_plaza_2"}
         ]},
        {id:"ran_h_plaza_2", t:"Última fecha", ctx:"En 1994, ya descendido, Rangers perdió 7-1 en la última fecha y hubo acusaciones que nunca se comprobaron. Hoy, ya sin nada que jugar, el rival necesita golearte.",
         ops:[
          {t:"Ir con titulares", d:"Se juega en serio aunque duela.", ef:{moral:-2,prestigio:3}, grupos:{tecnico:6,anfp:5,camarin:-4}, mem:"jugaste en serio el partido sin premio", va:"ran_h_plaza_3"},
          {t:"Darles la cancha a juveniles", d:"Nadie podrá decir que no avisaste.", ef:{prestigio:-3,moral:1}, grupos:{comunidad:5,prensa:6,anfp:-6}, mem:"pusiste juveniles en un partido que definía a otros", va:"ran_h_plaza_3"},
          {t:"Premio por competir", d:"Plata en un año perdido.", ef:{plata:-9,prestigio:2}, grupos:{camarin:6,directorio:-8}, mem:"pusiste premio para que el plantel compitiera", va:"ran_h_plaza_3"}
         ]},
        {id:"ran_h_plaza_3", t:"La Noche Rojinegra", ctx:"El club presenta cada año a sus fichajes en la Noche Rojinegra, tradición que en 2019 estrenó el estadio remodelado. Hoy la caja no alcanza para organizarla.",
         ops:[
          {t:"Hacerla igual", d:"La ilusión cuesta.", ef:{plata:-8,moral:5}, grupos:{hinchada:9,directorio:-5}, mem:"organizaste la noche aunque faltaba plata", cierra:true},
          {t:"Suspenderla", d:"Ahorro y mensaje feo.", ef:{plata:4,moral:-4}, grupos:{hinchada:-10,sponsors:-5,directorio:4}, mem:"suspendiste la Noche Rojinegra", cierra:true},
          {t:"Hacerla en el complejo", d:"Chica y barata.", ef:{plata:-2,moral:1}, grupos:{socios:6,sponsors:-3,hinchada:-3}, mem:"achicaste la presentación del plantel", cierra:true}
         ]}
      ]
    }]
  },
  /* ---------- SANTIAGO MORNING · "Chago", "Microbuseros" ----------
     Fuente: https://es.wikipedia.org/wiki/Club_de_Deportes_Santiago_Morning (consultado 2026-12-22). Hechos verificados contra el texto de la
     página (scripts/historia/SMO.json); redactado a mano desde los hechos. */
  SMO:{
    fuente:"https://es.wikipedia.org/wiki/Club_de_Deportes_Santiago_Morning", consultado:"2026-12-22",
    apodos:["Chago","Bohemios","La V Negra","Microbuseros"],
    hitos:[
      {anio:1903,hito:"Santiago Football Club",txt:"Alumnos del Liceo Valentín Letelier fundan el club del que nace el Chago."},
      {anio:1936,hito:"La fusión",txt:"Santiago y Morning Star se juntan en Santiago Morning."},
      {anio:1942,hito:"Campeón de Chile",txt:"Gana 4-0 a Badminton en la última fecha."},
      {anio:1956,hito:"Primer descenso",txt:"Baja a Segunda; vuelve como campeón en 1959."},
      {anio:1985,hito:"Sin plata",txt:"Recién campeón de Tercera, desiste de jugar en Segunda por motivos económicos."},
      {anio:1996,hito:"El gremio de las micros",txt:"El club pasa al gremio de los autobuses y ese año sale campeón de Tercera."},
      {anio:1998,hito:"Vuelta a Primera",txt:"Sube tras 16 años."},
      {anio:2005,hito:"Primero de la tabla",txt:"Asciende directo."},
      {anio:2010,hito:"Minuto 117",txt:"Un gol en el alargue lo salva ante Antofagasta."},
      {anio:2018,hito:"Campeonas",txt:"Su rama femenina gana el primero de tres títulos seguidos."},
      {anio:2025,hito:"A la tercera categoría",txt:"Desciende a Segunda; el TAS rechaza la apelación por cotizaciones impagas."}
    ],
    arcos:[{
      id:"smo_h_micro", t:"La micro", desc:"Un gremio salvó al club y la plata siempre ha sido el problema.",
      capitulos:[
        {id:"smo_h_micro_1", t:"El dueño del gremio", ctx:"En 1996 el club pasó al gremio de los autobuses, que lo sacó de Tercera. Hoy un gremio ofrece salvarte y quedarse con las decisiones.",
         ops:[
          {t:"Aceptar", d:"Hay plata y hay dueño.", ef:{plata:28,prestigio:-2}, grupos:{directorio:-8,socios:-7,camarin:5}, mem:"entregaste el mando a cambio de salvar el club", va:"smo_h_micro_2"},
          {t:"Aceptar solo el auspicio", d:"Menos plata y más libertad.", ef:{plata:10,moral:-1}, grupos:{sponsors:7,directorio:-3,socios:-2}, mem:"tomaste la plata sin soltar el mando", va:"smo_h_micro_2"},
          {t:"Rechazar", d:"Solos otra vez.", ef:{plata:-9,prestigio:2}, grupos:{socios:8,hinchada:4,directorio:-7}, mem:"rechazaste que un gremio mandara en el club", va:"smo_h_micro_2"}
         ]},
        {id:"smo_h_micro_2", t:"Las cotizaciones", ctx:"En 2025 las cotizaciones impagas pesaron hasta el final: el TAS rechazó la apelación y bajó el equipo. Hoy debes cotizaciones y quieres fichar.",
         ops:[
          {t:"Pagar lo atrasado", d:"Sin fichajes.", ef:{plata:-18,prestigio:3,moral:2}, grupos:{camarin:9,tecnico:-7}, mem:"pagaste las cotizaciones antes de fichar", va:"smo_h_micro_3"},
          {t:"Fichar primero", d:"La deuda sigue corriendo.", ef:{plata:-14,prestigio:-4,moral:2}, grupos:{tecnico:7,anfp:-9,camarin:-6}, mem:"fichaste con cotizaciones sin pagar", va:"smo_h_micro_3"},
          {t:"Repactar", d:"Se gana tiempo.", ef:{plata:-7,prestigio:-1}, grupos:{anfp:3,directorio:-4,camarin:-3}, mem:"repactaste la deuda previsional", va:"smo_h_micro_3"}
         ]},
        {id:"smo_h_micro_3", t:"No poder jugar", ctx:"En 1985, recién campeón de Tercera, el club no jugó Segunda por falta de plata. Hoy ganaste el ascenso y la categoría cuesta más de lo que entra.",
         ops:[
          {t:"Subir igual", d:"A la categoría con deuda.", ef:{plata:-20,prestigio:2,moral:5}, grupos:{hinchada:9,directorio:-9}, mem:"subiste aunque no alcanzaba", cierra:true},
          {t:"Renunciar al cupo", d:"Se salva la caja y se rompe el camarín.", ef:{plata:9,moral:-9,prestigio:-3}, grupos:{hinchada:-12,camarin:-10,directorio:6}, mem:"renunciaste a la categoría ganada", cierra:true},
          {t:"Subir con juveniles", d:"Barato y sufrido.", ef:{plata:-4,moral:-4}, grupos:{comunidad:5,tecnico:-6,hinchada:3}, mem:"subiste con lo que había en casa", cierra:true}
         ]}
      ]
    },{
      id:"smo_h_casa", t:"Sin casa", desc:"Es de Recoleta y juega en La Pintana.",
      capitulos:[
        {id:"smo_h_casa_1", t:"La Pintana", ctx:"Ante la falta de un estadio profesional en Recoleta, el club es local en La Pintana; en 2005 lo fue en la USACH. Hoy te ofrecen mudarte otra vez.",
         ops:[
          {t:"Quedarte en La Pintana", d:"Al menos es fijo.", ef:{plata:-3,moral:2}, grupos:{comunidad:4,tecnico:3,socios:-4}, mem:"te quedaste en La Pintana", va:"smo_h_casa_2"},
          {t:"Arrendar más céntrico", d:"Más caro, más gente quizá.", ef:{plata:-12,prestigio:1}, grupos:{hinchada:7,directorio:-6}, mem:"buscaste un estadio más céntrico", va:"smo_h_casa_2"},
          {t:"Vender localías", d:"Se juega donde paguen.", ef:{plata:16,moral:-5}, grupos:{directorio:6,hinchada:-10,socios:-5}, mem:"jugaste donde pagaran más", va:"smo_h_casa_2"}
         ]},
        {id:"smo_h_casa_2", t:"Las campeonas", ctx:"Desde 2018 la rama femenina ganó tres títulos seguidos y jugó la Libertadores. Hoy la caja obliga a elegir dónde recortar.",
         ops:[
          {t:"Sostener a las campeonas", d:"El plantel masculino sufre.", ef:{plata:-10,prestigio:3}, grupos:{comunidad:10,tecnico:-6,directorio:-4}, mem:"defendiste la rama femenina", va:"smo_h_casa_3"},
          {t:"Recortar la rama", d:"Se ahorra borrando lo mejor que tienes.", ef:{plata:12,prestigio:-4}, grupos:{directorio:5,comunidad:-12,prensa:9}, mem:"recortaste el equipo femenino", va:"smo_h_casa_3"},
          {t:"Recortar parejo", d:"Nadie queda entero.", ef:{plata:6,moral:-6}, grupos:{camarin:-7,directorio:3,comunidad:-2}, mem:"recortaste por igual a las dos ramas", va:"smo_h_casa_3"}
         ]},
        {id:"smo_h_casa_3", t:"Salvarse al final", ctx:"En 2010 un gol en el minuto 117 salvó la categoría. Hoy vas a la promoción y el plantel quiere concentrarse fuera toda la semana.",
         ops:[
          {t:"Concentrar", d:"Caro y tenso.", ef:{plata:-9,moral:4}, grupos:{camarin:5,tecnico:6,directorio:-7}, mem:"concentraste al plantel antes de la promoción", cierra:true},
          {t:"Semana normal", d:"Cada uno en su casa.", ef:{plata:2,moral:-2}, grupos:{directorio:4,tecnico:-5}, mem:"preparaste la promoción como una semana más", cierra:true},
          {t:"Abrir el entrenamiento", d:"La gente empuja y distrae.", ef:{plata:-2,moral:1}, grupos:{hinchada:8,tecnico:-7,comunidad:3}, mem:"abriste la práctica a la hinchada", cierra:true}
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
