"use strict";
/* ============================================================
   TEMPORADA 2027 — acá se edita la temporada. Es solo este texto: una línea por cosa.
   Lo que no está escrito queda igual que en 2026 (los planteles, con un año más).
   Después:  node scripts/juntar.js   y para revisar:  node scripts/temporada.js 2027
   Cómo se escribe cada sección: js/temporadas.js (arriba) o GUIA_HUMANO.md ▸ "Una temporada nueva".
   ============================================================ */
temporada(2027, `
# Actualizado el 22 de diciembre de 2026. El mercado sigue abierto: faltan muchos fichajes.

[CLUBES NUEVOS]
Quintero Unido   | sigla QUU | ciudad Quintero | estadio Municipal Raúl Vargas Verdejo | aforo 2500 | colores #87ceff #111111 | fuerza 44 | fundado 1962 | técnico Marcelo Palma | sobre Los Tiburones Celestes vuelven al fútbol profesional después de 40 años, como campeones de la Tercera A.
Lautaro de Buin  | sigla LAU | ciudad Buin | estadio Lautaro de Buin | aforo 3700 | colores #ffde00 #111111 | fuerza 45 | fundado 1923 | técnico Carlos Encinas | sobre El Toqui, del sur de la Región Metropolitana. Bajó en 2024 y volvió ganándole la final del segundo ascenso a Malleco Unido.

[ASCENSOS]
Cobreloa:                    B -> Primera
San Luis de Quillota:        B -> Primera
Unión La Calera:             Primera -> B
Universidad de Concepción:   Primera -> B
Trasandino:                  Segunda -> B
Rangers:                     B -> Segunda sur
Quintero Unido:              nuevo -> Segunda norte
Lautaro de Buin:             nuevo -> Segunda norte
Santiago Morning:            Segunda -> afuera
Real San Joaquín:            Segunda -> afuera
Santiago City:               Segunda -> afuera      # desafiliado, según T13

[TECNICOS]
Audax Italiano:              Ezequiel Medrán
Cobreloa:                    Mario Salas
Cobresal:                    Ronald Fuentes
Deportes La Serena:          Nicolás Núñez
Ñublense:                    Vicente Núñez
Palestino:                   Francisco Meneghini
Universidad Católica:        Cristian Pellerano
Santiago Wanderers:          Felipe Gutiérrez
Unión Española:              César Bravo

[FICHAJES]
Arnaldo Castillo:       O'Higgins -> Colo-Colo
Claudio Aquino:         Colo-Colo -> afuera
Javier Méndez:          Colo-Colo -> afuera
Matías Fernández:       Colo-Colo -> afuera
Felipe Mora:            afuera -> Universidad de Chile | DEL | 33 años | nivel 77
Marcelo Díaz:           Universidad de Chile -> retiro
Cristopher Toselli:     Universidad de Chile -> afuera
Thiago Servín:          afuera -> Universidad Católica | DEF | 23 años | nivel 74
Francisco Salinas:      Coquimbo Unido -> Universidad Católica
Gary Medel:             Universidad Católica -> afuera
Eugenio Mena:           Universidad Católica -> afuera
Diego Valencia:         Universidad Católica -> afuera
Tomás Asta-Buruaga:     Universidad Católica -> afuera
Agustín Farías:         Universidad Católica -> afuera
Fernando Zuqui:         Universidad Católica -> afuera
Bernardo Cerezo:        Universidad Católica -> afuera
Martín Gómez:           Universidad Católica -> afuera
Juan Ignacio Díaz:      Universidad Católica -> afuera
Agustín García Basso:   Universidad Católica -> afuera
Alfred Canales:         Universidad Católica -> afuera
Marcos Camarda:         Santiago Wanderers -> Coquimbo Unido
Lucas Pratto:           Coquimbo Unido -> afuera
Nicolás Johansen:       Coquimbo Unido -> afuera
Carlos Morales:         Deportes Limache -> Deportes Concepción
Axel Herrera:           Santiago Wanderers -> Deportes Concepción
Joaquín Larrivey:       Deportes Concepción -> afuera
Erik de los Santos:     afuera -> Huachipato | VOL | nivel 70      # edad: no la encontré, va 26 por defecto
Lionel Altamirano:      Huachipato -> Ñublense
Osvaldo Bosso:          Ñublense -> afuera
Bryan Rabello:          O'Higgins -> afuera
Bryan Carrasco:         Palestino -> afuera
José Bizama:            Palestino -> afuera
Jonathan Benítez:       Palestino -> afuera
Ronnie Fernández:       Palestino -> afuera
Sebastián Gallegos:     Palestino -> afuera
Germán Estigarribia:    Deportes Recoleta -> San Luis de Quillota
Diego González:         San Luis de Quillota -> afuera
Nicolás Peranic:        San Luis de Quillota -> afuera

[SITUACION]
Cobreloa:                    Campeón de la Primera B 2026. El naranja vuelve a Primera dos años después de bajar, y parte en Calama contra el campeón.
San Luis de Quillota:        Vuelve a Primera después de ocho años: igualó en puntos con Cobreloa y subió por la liguilla, ganándole la final a Antofagasta.
Unión La Calera:             Bajó con 33 puntos, los mismos de Cobresal. Reclamó contra Cobresal y Limache en el tribunal de la ANFP; mientras no digan otra cosa, le toca la B.
Universidad de Concepción:   Última en la Primera 2026, con 26 puntos. Un año duró el regreso: a armar todo de nuevo en la B.
Trasandino:                  Campeón de la Segunda 2026. Los Andes sube a la B con un plantel de Segunda y un presupuesto de Segunda.
Rangers:                     Último en la Primera B 2026, con 22 puntos. Talca cae a la Segunda División: menos plata, menos tele y la misma exigencia.
Colo-Colo:                   Campeón 2026. Ahora hay que defenderlo y jugar la Libertadores, con la deuda y la hinchada de siempre.

# Se ve en rojo (peor) o en verde (mejor) al elegir club. Hechos reales contados en buena onda: sin nombrar a nadie.
[MOMENTO]
Universidad de Concepción:   peor | Descendió a la Primera B | Subieron campeones de la B y al año siguiente se echaron el ramo completo. Tuvieron cinco profes en una sola temporada y uno duró cinco partidos antes de irse a hacer clases a Uruguay. Terminaron últimos con 26 puntos y bajaron jugando contra La Calera que también bajó o sea se hundieron abrazados al bote del lado. Lo bueno es que llegas tú y más abajo cuesta llegar. Lo malo es que el segundo profe seguro pensó lo mismo.
Unión La Calera:             peor | Descendió a la Primera B | En la cancha juntaron puntos de sobra para salvarse. El problema fue contar. Pusieron seis extranjeros en dos partidos cuando se podían cinco y el tribunal les quitó seis puntos. Terminaron igualados con Cobresal en 33 y bajaron por diferencia de gol el mismo día que le ganaron a la U. Es el único descenso que se evitaba con los dedos de una mano. Tu primera tarea como jefe es contar hasta cinco.
Rangers:                     peor | Cayó a Segunda por primera vez en su historia | Jugaron toda la primera rueda sin ganar un partido y hubo diarios que los pusieron como el peor equipo del continente. Igual llegaron a la última fecha con opción de salvarse porque el fútbol es cruel y le gusta ilusionar. Empataron cero a cero y chao. Nadie en Talca te va a pedir un milagro. Con ganar uno antes de julio ya te invitan un completo.
Santiago Morning:            peor | Dos descensos seguidos y al fútbol amateur | El 2025 se cayeron de la B y el 2026 se cayeron de la Segunda. Quisieron salvarse en tribunales y tampoco resultó. Acá empiezas en 2026 que es cuando todavía se podía hacer algo. El Chago ha visto cerrar todos los bares del centro y sigue parado en la barra así que esto no lo mata.
Real San Joaquín:            peor | Terminó último y salió del fútbol profesional | Último en la última división que se transmite por alguna parte. Más abajo ya es domingo en la mañana con parrilla al lado de la cancha. Empiezas en 2026 con todo por perder y casi nadie mirando. Es el mejor lugar del mundo para equivocarse gratis.
Santiago City:               peor | Desafiliado por el tribunal | Peleaban arriba y terminaron sin torneo. El tribunal de la ANFP los desafilió por documentación falsa en unos finiquitos y la segunda sala lo confirmó. O sea ni subieron ni bajaron porque los borraron de la lista. Empiezas en 2026 antes del enredo. Revisa primero los papeles y después al nueve.
Cobreloa:                    mejor | Campeón de la B y de vuelta en Primera | El zorro volvió a Primera y Calama vuelve a ser ese lugar donde los equipos de Santiago se quedan sin aire a los veinte minutos. Llegas con la gente contenta y eso en el fútbol dura más o menos tres fechas. Aprovecha.
San Luis de Quillota:        mejor | Subió por la liguilla después de ocho años | Igualaron arriba y les tocó ganarse el ascenso por el camino largo. Quillota está de fiesta y las paltas también. Ahora viene la parte difícil que es quedarse.
Trasandino:                  mejor | Campeón de la Segunda | Los Andes sube a la B con plantel de Segunda y sueldos de Segunda. Todo el mundo está feliz hasta que alguien pregunte quién paga los viajes. Ese alguien vas a ser tú.
Colo-Colo:                   mejor | Campeón 2026 | Salieron campeones con 65 puntos y ocho de ventaja. Suena a que te toca lo fácil. No es así porque acá salir segundo se vive como un funeral con himno.

[COPAS]
Libertadores:   Colo-Colo, Universidad de Chile, Coquimbo Unido, Everton
Sudamericana:   Deportes Limache, Deportes La Serena, Ñublense, Universidad Católica
Supercopa:      Colo-Colo vs Universidad Católica; Universidad de Chile vs Coquimbo Unido | 20/1 | Estadio Francisco Sánchez Rumoroso

[FECHAS]
# La Primera parte el fin de semana del 31 de enero (RedGol). Las demás son tentativas (Wikipedia): se corrigen cuando salga el fixture.
Primera:     31/1 7/2 14/2 21/2 28/2 7/3 14/3 21/3 4/4 11/4 18/4 25/4 9/5 16/5 23/5 1/8 8/8 15/8 22/8 29/8 5/9 12/9 10/10 17/10 24/10 31/10 7/11 21/11 28/11 5/12
Primera B:   desde 20/2

[PARTIDOS]
# Cuando la ANFP publique el fixture, se pega acá completo. Mientras, el resto de los cruces los sortea el juego.
Fecha 1
Cobreloa - Colo-Colo

[FUENTES]
https://www.t13.cl/noticia/deportes13/san-luis-fue-ultimo-ascensos-descensos-futbol-chileno-2026
https://www.t13.cl/noticia/deportes13/especial-movidas-todos-refuerzos-liga-primera-2027-altas-bajas-26-27
https://www.alairelibre.cl/futbol/primera-b/primera-b-2027-equipos-la-calera-udec-trasandino/
https://www.emol.com/noticias/Deportes/2026/11/14/1217125/lautaro-buin-ascenso-tercera-division.html
https://www.emol.com/noticias/Deportes/2026/10/17/1214439/quintero-unido-campeon-tercera-division.html
https://www.campeonatochileno.cl/noticias/san-luis-de-quillota-vuelve-a-primera-division-tras-ocho-anos/
https://redgol.cl/chile/volver-a-primera-union-espanola-anuncia-su-nuevo-entrenador-para-el-2027
https://redgol.cl/campeonato-nacional/liga-de-primera-fecha-inicio-temporada-2027-duelo-de-campeones
https://www.emol.com/noticias/Deportes/2026/12/17/1220285/universidadcatolica-thiagoservin-contrato-video.html
https://es.wikipedia.org/wiki/Liga_de_Primera_2027
https://es.wikipedia.org/wiki/Supercopa_de_Chile_2027
https://es.wikipedia.org/wiki/Copa_Libertadores_2027
https://es.wikipedia.org/wiki/Copa_Sudamericana_2027
# [MOMENTO]: descensos de 2026
https://www.biobiochile.cl/noticias/deportes/futbol/futbol-nacional/2026/11/30/cinco-tecnicos-y-refuerzos-al-debe-un-desglose-al-fugaz-descenso-de-udec-en-liga-de-primera.shtml
https://www.emol.com/noticias/Deportes/2026/12/06/1219249/lacalera-descenso-cobresal-ohiggins.html
https://www.theclinic.cl/2026/04/08/tribunal-de-disciplina-de-la-anfp-ratifica-sancion-contra-union-la-calera-perderan-seis-puntos-por-exceder-el-numero-de-extranjeros-en-cancha/amp/
https://www.emol.com/noticias/Deportes/2026/11/15/1217172/rangers-desciende-segunda-penal.html
https://www.encancha.cl/futbol-chileno/primera-b/2026/05/17/rangers-y-una-pesima-campana-en-primera-b-que-lo-tiene-como-el-peor-equipo-de-sudamerica/
https://www.emol.com/noticias/Deportes/2026/11/23/1217969/santiago-morning-descenso-futbol-amateur.html
https://www.emol.com/noticias/Deportes/2026/12/01/1218742/santiago-city-desafiliado-anfp-morning.html
https://en.wikipedia.org/wiki/2026_Liga_de_Primera
`);
