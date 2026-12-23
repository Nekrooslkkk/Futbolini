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
`);
