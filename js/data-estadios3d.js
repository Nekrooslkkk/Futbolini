"use strict";
/* ============================================================
   FUTBOLINI · data-estadios3d.js — 7.9154 · CÓMO ES CADA ESTADIO DE CHILE (para el 3D)
   Pedido del autor (22 dic 2026): "los estadios, más detalles realistas, que se vean como los estadios de Chile. Que el
   Monumental se vea más del Monumental, y el paisaje como los paisajes del Monumental".
   La referencia son las fotos con crédito que ya trae el juego (img/estadios, img/FUENTES.md): butacas, escaleras, techos,
   torres y lo que se ve detrás. Es una maqueta parecida, no un plano: medidas y detalles aproximados.
   Agregar o corregir un estadio es UNA línea acá:
     s  butacas: colores en hex, del que más hay al que menos     p  dibujo: salpicado · bloques · filas · liso
     e  color de las escaleras                                    f  cada lado: 0 talud · 1 sin techo · 2 con techo · 3 dos bandejas
     tc techo corto: qué parte del largo cubre (0 a 1)            l  letras hechas con butacas, por lado (y su color)
     pal palcos: franja blanca arriba de la tribuna (qué parte del largo)
     pista 1 = pista atlética alrededor                           t  color de las torres de luz
     aro 1 = letreros arriba de la tribuna del frente             r  paisaje (E3D_PAISAJE); si falta, sale de la ciudad
   Lados: pac = la principal (la cámara de la tele) · and = la del frente · oes y est = detrás de los arcos.
   Sin línea propia, un estadio usa los colores del club y el tamaño por aforo, como siempre.
   ============================================================ */
const E3D_REAL={
  /* Primera */
  CC: {s:["#eceeee","#16181b"], p:"salpicado", e:"#d8a51d", f:{pac:1,and:1,oes:1,est:1}, pal:{and:.5,pac:.62}, t:"#eef1f3", aro:1, r:"macul"},
  UCH:{s:["#c5282f","#eff1f2","#1f4fa3"], p:"bloques", e:"#dfe3e6", f:{pac:2,and:1,oes:1,est:1}, tc:{pac:.6}, pista:1, t:"#e6eaed", r:"santiago"},
  UC: {s:["#f1f4f6","#1d3f8f"], p:"bloques", e:"#c9d0d6", f:{pac:2,and:2,oes:2,est:2}, r:"precordillera"},
  UES:{s:["#b5141f","#efb51a"], p:"bloques", e:"#e6b31c", f:{pac:2,and:1,oes:1,est:1}, l:{and:["U  E","#f3bd1d","#b5141f"]}, t:"#d9dee2", aro:1, r:"santiago"},
  PAL:{s:["#1f8a3c","#f1f1f1","#c7252b"], p:"bloques", e:"#8d9297", r:"santiago"},
  AUD:{s:["#1c7a43","#eef1ee"], p:"bloques", e:"#d5dadd", f:{pac:2,and:2,oes:1,est:1}, r:"precordillera"},
  EVE:{s:["#2f7fd0","#f2c21a","#eef2f5"], p:"salpicado", e:"#efc01c", f:{pac:2,and:1,oes:1,est:1}, t:"#cfd6db", r:"vina"},
  COQ:{s:["#f0c01b","#17191c"], p:"bloques", e:"#c9ced2", f:{pac:3,and:3,oes:2,est:2}, borde:"#7c3a2c", r:"coquimbo"},
  LSE:{s:["#8c1f2f","#efe9e2"], p:"bloques", e:"#d8d2ca", f:{pac:2,and:2,oes:2,est:2}, r:"coquimbo"},
  HUA:{s:["#1d57b5","#17191d"], p:"bloques", e:"#e2b51c", f:{pac:2,and:2,oes:1,est:1}, t:"#4d7dba", r:"biobio"},
  DCO:{s:["#1d4fa8","#f0c01b"], p:"salpicado", e:"#d5dadd", f:{pac:2,and:2,oes:2,est:2}, pista:1, r:"biobio"},
  UDC:{s:["#1d4fa8","#f0c01b"], p:"salpicado", e:"#d5dadd", f:{pac:2,and:2,oes:2,est:2}, pista:1, r:"biobio"},
  OHI:{s:["#5fb4e6","#f1f5f7"], p:"salpicado", e:"#cdd5da", f:{pac:2,and:2,oes:1,est:1}, r:"valle"},
  NUB:{s:["#c4202a","#f1f1f1"], p:"bloques", e:"#dadfe2", f:{pac:2,and:2,oes:2,est:2}, r:"valle"},
  CAL:{s:["#c8202b","#d63a42"], p:"liso", e:"#d9dcdf", f:{pac:2,and:1,oes:0,est:0}, r:"aconcagua"},
  LIM:{s:["#b8232c","#1a1c1f"], p:"bloques", e:"#9a9fa3", r:"aconcagua"},
  COB:{s:["#d9601f","#eee7dc"], p:"bloques", e:"#b9a88c", f:{pac:2,and:1,oes:1,est:1}, r:"desierto"},
  /* Primera B */
  SW: {s:["#0f7a45","#f2f5f2"], p:"bloques", e:"#d8dedb", f:{pac:2,and:2,oes:1,est:1}, r:"valparaiso"},
  CBL:{s:["#ee7a1a","#f2ebe0"], p:"bloques", e:"#d9cbb5", f:{pac:2,and:2,oes:1,est:1}, r:"desierto"},
  ANT:{s:["#3aa0d8","#f0f3f5","#2a4f7c"], p:"salpicado", e:"#d9d4c8", f:{pac:2,and:2,oes:2,est:2}, pista:1, r:"nortecosta"},
  IQQ:{s:["#2f9fd6","#f1f4f5"], p:"bloques", e:"#d9d4c8", f:{pac:2,and:2,oes:1,est:1}, r:"nortecosta"},
  SMA:{s:["#1d6fc0","#f1f3f5"], p:"bloques", e:"#d9cfbd", f:{pac:2,and:1,oes:1,est:1}, pista:1, r:"nortecosta"},
  COP:{s:["#1f8a4c","#eef1ee"], p:"liso", e:"#d5d0c4", f:{pac:2,and:1,oes:0,est:0}, r:"desierto"},
  TEM:{s:["#1f7a44","#f0f3f0"], p:"bloques", e:"#ccd3d0", f:{pac:2,and:2,oes:1,est:1}, pista:1, r:"araucania"},
  PMO:{s:["#2475b8","#eef2f4"], p:"bloques", e:"#c9d2d6", f:{pac:2,and:1,oes:1,est:1}, r:"lagos"},
  RAN:{s:["#c2222b","#17191c"], p:"bloques", e:"#c9ced2", f:{pac:2,and:1,oes:1,est:1}, pista:1, r:"valle"},
  CUR:{s:["#c2222b","#f1f1f1"], p:"bloques", e:"#c9ced2", r:"valle"},
  SLQ:{s:["#efc01c","#1a1c1f"], p:"bloques", e:"#c9ced2", f:{pac:2,and:2,oes:1,est:1}, r:"aconcagua"},
  USF:{s:["#c2222b","#f1f1f1"], p:"bloques", e:"#c9ced2", r:"andes"},
  MAG:{s:["#7fc4ea","#f1f4f6"], p:"bloques", e:"#b9bfc4", r:"valle"},
  REC:{s:["#e2b51c","#17191c"], p:"bloques", e:"#b9bfc4", r:"santiago"},
  SCR:{s:["#c2222b","#f1f1f1"], p:"bloques", e:"#b9bfc4", r:"valle"},
  SMO:{s:["#1a1c1f","#f1f1f1"], p:"filas", e:"#b9bfc4", r:"santiago"},
  OSO:{s:["#1d57b5","#f1f3f5"], p:"bloques", e:"#c9d0d4", r:"lagos"}
};
/* los paisajes: andes = alto de la cordillera (0 a 1) · nieve · cerros = lomas cercanas (alto) · suelo = cómo son
   (verde: bosque · seco: matorral · arena: desierto) · mar · volcan · ciudad (edificios) · arboles */
const E3D_PAISAJE={
  macul:        {andes:.86, nieve:1, cerros:.2,  suelo:"seco",  ciudad:.55, arboles:.5},
  santiago:     {andes:.72, nieve:1, cerros:.16, suelo:"seco",  ciudad:.8,  arboles:.4},
  precordillera:{andes:.97, nieve:1, cerros:.42, suelo:"seco",  ciudad:.35, arboles:.6},
  andes:        {andes:.82, nieve:1, cerros:.4,  suelo:"seco",  ciudad:.12, arboles:.6},
  valle:        {andes:.6,  nieve:1, cerros:.14, suelo:"verde", ciudad:.18, arboles:.95},
  aconcagua:    {andes:.42, nieve:1, cerros:.46, suelo:"seco",  ciudad:.14, arboles:.7},
  vina:         {andes:0,   nieve:0, cerros:.46, suelo:"verde", ciudad:.4,  arboles:1, mar:1},
  valparaiso:   {andes:0,   nieve:0, cerros:.52, suelo:"seco",  ciudad:.95, arboles:.4, mar:1, casas:1},
  coquimbo:     {andes:.2,  nieve:0, cerros:.34, suelo:"arena", ciudad:.45, arboles:.2, mar:1, casas:1},
  desierto:     {andes:.44, nieve:0, cerros:.4,  suelo:"arena", ciudad:.08, arboles:0},
  nortecosta:   {andes:0,   nieve:0, cerros:.74, suelo:"arena", ciudad:.5,  arboles:.05, mar:1},
  biobio:       {andes:0,   nieve:0, cerros:.4,  suelo:"verde", ciudad:.4,  arboles:1, mar:1},
  araucania:    {andes:.3,  nieve:1, cerros:.3,  suelo:"verde", ciudad:.2,  arboles:1, volcan:1},
  lagos:        {andes:.34, nieve:1, cerros:.28, suelo:"verde", ciudad:.15, arboles:1, volcan:1, mar:1},
  mendoza:      {andes:.8,  nieve:1, cerros:.12, suelo:"seco",  ciudad:.35, arboles:.7},
  llano:        {andes:0,   nieve:0, cerros:.03, suelo:"verde", ciudad:.7,  arboles:.8}
};
/* una ciudad sin estadio en la tabla: su paisaje */
const E3D_CIUDAD=[[/^(Santiago|San Bernardo|Colina|Puente Alto|Buin)$/,"santiago"],[/^(Los Andes|San Felipe)$/,"andes"],
  [/^(Rancagua|Rengo|San Fernando|San Vicente|Santa Cruz|Curicó|Talca|Linares|Chillán)$/,"valle"],[/^(La Calera|Limache|Quillota|Ovalle|Salamanca)$/,"aconcagua"],
  [/^(Viña del Mar|Concón)$/,"vina"],[/^Valparaíso$/,"valparaiso"],[/^(Coquimbo|La Serena)$/,"coquimbo"],[/^(Calama|El Salvador|Copiapó)$/,"desierto"],
  [/^(Antofagasta|Iquique|Arica)$/,"nortecosta"],[/^(Concepción|Talcahuano|Coronel|Lota)$/,"biobio"],[/^Temuco$/,"araucania"],[/^(Osorno|Puerto Montt|Valdivia)$/,"lagos"],[/^Mendoza$/,"mendoza"],
  [/^(Buenos Aires|La Plata|Avellaneda|Lanús|Banfield|Florencio Varela|Florida Este|Rosario|Santa Fe|Junín|Mar del Plata|Río Cuarto|Santiago del Estero|Córdoba|Victoria|Vicente López)$/,"llano"]];
function e3dPaisajeDe(casa,ciudad){
  const R=casa&&E3D_REAL[casa]; if(R&&R.r&&E3D_PAISAJE[R.r]) return R.r;
  const c=E3D_CIUDAD.find(x=>x[0].test(String(ciudad||""))); return c?c[1]:"valle";
}
