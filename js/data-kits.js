"use strict";
/* ============================================================
   FUTBOLINI 7.9112 · data-kits.js (7.9160: uniformes reales 2026 de Primera y B)
   Camiseta, short y medias por club. Se carga ANTES de cancha.js.
   local/visita: [camiseta, short, medias] en #rrggbb.
   franja: null | "vertical" rayas | "horizontal" una franja en el pecho | "aros" | "banda" diagonal | "centro" franja al medio
   y costados de franjaColor2 | "cuartos" | "mitad" | "cruz" | "ve" (solo si el patrón está en la fuente).
   Regla: si la ficha trae dos colores, la camiseta es el primero, el short el segundo
   y las medias repiten la camiseta. No se agrega un tercer color ni una raya.
   Un id, un kit. COB es Cobresal en 2026 y Cobreloa en 1991: los dos son naranja y negro.

   Fuera (sin short y medias con fuente; no se inventan):
   PDM, ELR, GCX, MST, BCN, SNA, NAC, LBL (Liga Metropolitana 1925).
   ENG: Litoral Press, 19 abr 2025, sobre el partido del 31 may 1925, dice camiseta azul.
   El short y las medias no aparecen. Queda fuera.
   ============================================================ */
const KITS={
  /* ---- 7.9160 · Primera y Primera B 2026: los colores del uniforme que muestra la ficha de cada club en es.wikipedia.org
     (cuadro «Uniforme», local y visita, consultado el 23 dic 2026). Antes salían del par de colores del club y muchos estaban mal:
     Coquimbo era lisa, Palestino verde entera, Magallanes azul, Recoleta verde. El detalle fino (tramas, cuellos) se simplifica. ---- */
  CC: {local:["#ffffff","#111111","#ffffff"], visita:["#111111","#ffffff","#111111"], franja:null},
  /* Colo-Colo: camiseta blanca, pantalón negro (Wikipedia, «Colores»). Lleva el crespón negro por David Arellano (js/camisetas.js llevaCrespon). */
  UCH:{local:["#0a37b8","#0a37b8","#0a37b8"], visita:["#ffffff","#ffffff","#ffffff"], franja:null},
  /* Azul entera; el rojo va solo en detalles. */
  UC: {local:["#ffffff","#0b4da2","#ffffff"], visita:["#e0141e","#ffffff","#0b5cc0"], franja:"horizontal", franjaColor:"#0b5cc0"},
  /* Blanca con la franja azul en el pecho; de visita, roja. */
  EVE:{local:["#2464bf","#2464bf","#2464bf"], visita:["#edcc37","#edcc37","#ffdd00"], franja:null},
  /* 2026: azul entera, y amarilla de visita. */
  PAL:{local:["#ffffff","#111111","#111111"], visita:["#111111","#111111","#111111"], franja:"centro", franjaColor:"#e0141e", franjaColor2:"#1f6e24"},
  /* Franja roja al centro, blanca al lado y verde en los costados. */
  COQ:{local:["#ffc414","#111111","#111111"], visita:["#ffffff","#ffffff","#ffffff"], franja:"cuartos", franjaColor:"#111111"},
  /* A cuartos amarillos y negros. */
  AUD:{local:["#00995c","#00995c","#00995c"], visita:["#ffffff","#ffffff","#ffffff"], franja:null},
  HUA:{local:["#2060af","#111111","#111111"], visita:["#ffffff","#ffffff","#ffffff"], franja:"vertical", franjaColor:"#111111"},
  /* Azul con rayas negras. */
  OHI:{local:["#83ccf9","#83ccf9","#83ccf9"], visita:["#ffe600","#111111","#f0d600"], franja:null},
  /* Celeste entera; amarilla y negra de visita. */
  NUB:{local:["#e8101a","#e8101a","#e8101a"], visita:["#111111","#111111","#111111"], franja:null},
  COB:{local:["#ff6600","#ff6600","#ffffff"], visita:["#0a7f0a","#0a7f0a","#0a7f0a"], franja:null},
  /* COB 2026 es Cobresal. En 1991 el mismo id es Cobreloa: ver KITS_ANTES. */
  CAL:{local:["#ee1111","#ee1111","#ee1111"], visita:["#ffffff","#ffffff","#ffffff"], franja:"vertical", franjaColor:"#ffffff"},
  /* Roja con rayas blancas. */
  LSE:{local:["#8b0f14","#8b0f14","#8b0f14"], visita:["#ffffff","#ffffff","#ffffff"], franja:null},
  /* Granate. */
  DCO:{local:["#643792","#ffffff","#643792"], visita:["#ffffff","#643792","#ffffff"], franja:null},
  /* Lila. */
  UDC:{local:["#ffcc00","#0a1240","#0a1240"], visita:["#ffffff","#ffffff","#ffffff"], franja:"horizontal", franjaColor:"#003da5"},
  /* Amarilla con franja azul (Sala de Prensa UdeC, 2 may 2025), short y medias azul marino. */
  LIM:{local:["#111111","#111111","#111111"], visita:["#f2f2f2","#ffffff","#ffffff"], franja:"centro", franjaColor:"#111111", franjaColor2:"#c8141e"},
  /* Negra con los costados rojos. */

  /* ---- Primera B 2026, misma fuente ---- */
  SW: {local:["#206040","#ffffff","#206040"], visita:["#ffffff","#206040","#ffffff"], franja:null},
  CBL:{local:["#ff6600","#ff6600","#ff6600"], visita:["#ffffff","#ffffff","#ffffff"], franja:null},
  SLQ:{local:["#ffdf00","#111111","#ffdf00"], visita:["#111111","#111111","#111111"], franja:null},
  ANT:{local:["#0044aa","#0044aa","#ffffff"], visita:["#ee1111","#111111","#111111"], franja:"mitad", franjaColor:"#ffffff", franjaVisita:"mitad", franjaColorVisita:"#111111"},
  /* Mitad azul, mitad blanca; de visita, mitad roja y mitad negra (Unión Bellavista, uno de los clubes que se fusionaron). */
  MAG:{local:["#ffffff","#ffffff","#ffffff"], visita:["#ffa8ca","#111111","#111111"], franja:"vertical", franjaColor:"#66ccee"},
  /* Albiceleste a rayas verticales desde 1908; rosada de visita en 2026. */
  UES:{local:["#db2220","#2156a2","#111111"], visita:["#ffffff","#ffffff","#ffffff"], franja:null},
  /* Roja, short azul y medias negras. */
  REC:{local:["#001a57","#001a57","#001a57"], visita:["#ffffff","#ffffff","#ffffff"], franja:null},
  /* Azul marino. El texto del artículo describe un uniforme anterior; se usa el cuadro. */
  PMO:{local:["#ffffff","#009242","#ffffff"], visita:["#111111","#111111","#111111"], franja:null},
  SMA:{local:["#00aaee","#00aaee","#00aaee"], visita:["#ee1111","#ee1111","#ee1111"], franja:null},
  COP:{local:["#ffffff","#ffffff","#ffffff"], visita:["#ee1111","#ee1111","#ee1111"], franja:null},
  TEM:{local:["#028132","#ffffff","#ffffff"], visita:["#111111","#111111","#111111"], franja:"aros", franjaColor:"#ffffff"},
  /* Verde con aros blancos. */
  IQQ:{local:["#80cfff","#111111","#111111"], visita:["#ffffff","#ffffff","#ffffff"], franja:null},
  /* Celeste, short y medias negras (también en el texto del artículo). */
  USF:{local:["#ffffff","#ffffff","#ffffff"], visita:["#ee1111","#ee1111","#ee1111"], franja:null},
  CUR:{local:["#ffffff","#111111","#ffffff"], visita:["#ee1111","#ee1111","#ee1111"], franja:"banda", franjaColor:"#ee1111"},
  /* Blanca con franja diagonal roja, short negro, medias blancas (también en el texto). */
  SCR:{local:["#003399","#ffffff","#ffffff"], visita:["#0066cc","#0066cc","#0066cc"], franja:"cruz", franjaColor:"#ffffff"},
  /* Azul con cruz blanca según el cuadro. */
  RAN:{local:["#ee1111","#ee1111","#ee1111"], visita:["#ffffff","#ffffff","#ffffff"], franja:"vertical", franjaColor:"#111111"},
  /* Rojinegra. */

  /* ---- Segunda · CLUB_META (Wikipedia / ANFP / ASIFUCH, comentario del archivo) ---- */
  TRA:{local:["#007a33","#ffffff","#007a33"], visita:["#ffffff","#007a33","#ffffff"], franja:null},
  COL:{local:["#0055a4","#ffffff","#0055a4"], visita:["#ffffff","#0055a4","#ffffff"], franja:null},
  OVA:{local:["#f36c21","#111111","#f36c21"], visita:["#111111","#f36c21","#f36c21"], franja:null},
  CNA:{local:["#0055a4","#ffffff","#0055a4"], visita:["#ffffff","#0055a4","#ffffff"], franja:null},
  BSA:{local:["#4b2e83","#ffffff","#4b2e83"], visita:["#ffffff","#4b2e83","#ffffff"], franja:null},
  RSJ:{local:["#ffffff","#007a33","#ffffff"], visita:["#007a33","#ffffff","#007a33"], franja:null},
  SCI:{local:["#111111","#e89bb8","#111111"], visita:["#e89bb8","#111111","#e89bb8"], franja:null},
  /* Santiago City: negro y rosa, CLUB_META (EN wiki). */
  SMO:{local:["#ffffff","#111111","#ffffff"], visita:["#ffc020","#111111","#111111"], franja:"ve", franjaColor:"#111111", franjaVisita:"ve", franjaColorVisita:"#111111"},
  /* Santiago Morning: blanca con la V negra, short negro, medias blancas; de visita, amarilla con la V negra (Wikipedia, 23 dic 2026). */
  LSC:{local:["#007a33","#ffffff","#007a33"], visita:["#ffffff","#007a33","#ffffff"], franja:null},
  OSO:{local:["#c8102e","#111111","#c8102e"], visita:["#111111","#c8102e","#c8102e"], franja:null},
  LIN:{local:["#c8102e","#ffffff","#c8102e"], visita:["#ffffff","#c8102e","#ffffff"], franja:null},
  /* Linares es albirrojo (data-segunda2026). El emoji azul de la ficha no es el color. */
  CLC:{local:["#ffd100","#007a33","#ffd100"], visita:["#007a33","#ffd100","#007a33"], franja:null},
  GVE:{local:["#007a33","#ffffff","#007a33"], visita:["#ffffff","#007a33","#ffffff"], franja:null},
  /* General Velásquez: CLUB_META «Verdes» (Wikipedia EN/PT). El emoji rojo de data-segunda2026 no se usa. */
  REN:{local:["#ffd100","#5eb1e8","#ffd100"], visita:["#5eb1e8","#ffd100","#5eb1e8"], franja:null},

  /* ---- 1991 y 2006, fuera del selector 2026, con fuente ---- */
  FV: {local:["#ffd100","#111111","#ffd100"], visita:["#111111","#ffd100","#ffd100"], franja:null},
  /* Fernández Vial, aurinegro. CLUB_META. */
  CBS:{local:["#f36c21","#111111","#f36c21"], visita:["#111111","#f36c21","#f36c21"], franja:null},
  /* Cobresal en 1991 y 2006. En 2026 el mismo club es el id COB. Mismo par. */

  /* ---- Argentina · CLUB_META_ARG (js/data-planteles.js, Wikipedia) salvo la línea que corrige ---- */
  RIV:{local:["#ffffff","#111111","#ffffff"], visita:["#e31837","#ffffff","#e31837"], franja:"banda", franjaColor:"#e31837"},
  /* River: blanca con banda roja, short negro, medias blancas (Wikipedia). La alternativa roja va lisa: la faja es del blanco. */
  BOC:{local:["#003da5","#003da5","#003da5"], visita:["#ffd100","#003da5","#ffd100"], franja:"horizontal", franjaColor:"#ffd100", franjaVisita:"horizontal", franjaColorVisita:"#003da5"},
  /* Boca: azul con banda horizontal amarilla (Wikipedia). */
  RAC:{local:["#7ec8e3","#111111","#7ec8e3"], visita:["#ffffff","#111111","#ffffff"], franja:"vertical", franjaColor:"#ffffff", franjaVisita:"vertical", franjaColorVisita:"#7ec8e3"},
  /* Racing: celeste y blanco a rayas verticales, short negro. */
  IND:{local:["#e31837","#e31837","#e31837"], visita:["#ffffff","#e31837","#ffffff"], franja:null},
  /* Independiente, liso. El Rojo. */
  VEL:{local:["#ffffff","#003da5","#ffffff"], visita:["#003da5","#ffffff","#003da5"], franja:"ve", franjaColor:"#003da5", franjaVisita:"ve", franjaColorVisita:"#ffffff"},
  /* Vélez: blanco y azul (Wikipedia). CLUB_META_ARG pone negro como segundo hex; el short es azul. */
  SLO:{local:["#003da5","#003da5","#003da5"], visita:["#ffffff","#003da5","#ffffff"], franja:"vertical", franjaColor:"#e31837", franjaVisita:"vertical", franjaColorVisita:"#e31837"},
  /* San Lorenzo, azulgrana a rayas verticales. */
  ELP:{local:["#e31837","#111111","#e31837"], visita:["#ffffff","#111111","#ffffff"], franja:"vertical", franjaColor:"#ffffff", franjaVisita:"vertical", franjaColorVisita:"#e31837"},
  /* Estudiantes LP: rojo y blanco a rayas, short negro. */
  ROS:{local:["#003da5","#003da5","#003da5"], visita:["#ffd100","#003da5","#ffd100"], franja:"vertical", franjaColor:"#ffd100", franjaVisita:"vertical", franjaColorVisita:"#003da5"},
  /* Rosario Central: azul y amarillo a rayas verticales. */
  TAL:{local:["#003da5","#ffffff","#003da5"], visita:["#ffffff","#003da5","#ffffff"], franja:"vertical", franjaColor:"#ffffff", franjaVisita:"vertical", franjaColorVisita:"#003da5"},
  /* Talleres: azul y blanco a rayas verticales. */
  HUR:{local:["#ffffff","#ffffff","#ffffff"], visita:["#e31837","#ffffff","#e31837"], franja:null},
  /* Huracán: camiseta blanca. El globo es el escudo, no una franja. El rojo de CLUB_META_ARG no es el short. */
  LAN:{local:["#6b2d3c","#6b2d3c","#ffffff"], visita:["#ffffff","#6b2d3c","#ffffff"], franja:null},
  /* Lanús, granate liso. CLUB_META_ARG. */
  ARG:{local:["#e31837","#e31837","#e31837"], visita:["#ffffff","#e31837","#ffffff"], franja:null},
  NEW:{local:["#e31837","#111111","#e31837"], visita:["#111111","#e31837","#111111"], franja:"vertical", franjaColor:"#111111", franjaVisita:"vertical", franjaColorVisita:"#e31837"},
  /* Newell's: rojo y negro a rayas verticales. */
  BEL:{local:["#7ec8e3","#ffffff","#7ec8e3"], visita:["#ffffff","#7ec8e3","#ffffff"], franja:null},
  /* Belgrano: celeste (Wikipedia). CLUB_META_ARG trae #003da5, que no es ese celeste. Sin raya. */
  DYJ:{local:["#ffd100","#007a33","#ffd100"], visita:["#007a33","#ffd100","#007a33"], franja:null},
  INS:{local:["#e31837","#ffffff","#e31837"], visita:["#ffffff","#e31837","#ffffff"], franja:"vertical", franjaColor:"#ffffff", franjaVisita:"vertical", franjaColorVisita:"#e31837"},
  /* Instituto: rojo y blanco a rayas verticales. */
  UNI:{local:["#e31837","#ffffff","#e31837"], visita:["#ffffff","#e31837","#ffffff"], franja:"vertical", franjaColor:"#ffffff", franjaVisita:"vertical", franjaColorVisita:"#e31837"},
  /* Unión de Santa Fe: rojo y blanco a rayas verticales. */
  GLP:{local:["#ffffff","#003da5","#ffffff"], visita:["#003da5","#ffffff","#003da5"], franja:null},
  TUC:{local:["#7ec8e3","#ffffff","#7ec8e3"], visita:["#ffffff","#7ec8e3","#ffffff"], franja:"vertical", franjaColor:"#ffffff", franjaVisita:"vertical", franjaColorVisita:"#7ec8e3"},
  /* Atlético Tucumán: celeste y blanco a rayas. CLUB_META_ARG ya trae #7ec8e3. */
  TIG:{local:["#003da5","#003da5","#003da5"], visita:["#ffffff","#003da5","#ffffff"], franja:"vertical", franjaColor:"#e31837", franjaVisita:"vertical", franjaColorVisita:"#e31837"},
  /* Tigre: azul y rojo a rayas verticales. */
  BAN:{local:["#007a33","#ffffff","#007a33"], visita:["#ffffff","#007a33","#ffffff"], franja:"vertical", franjaColor:"#ffffff", franjaVisita:"vertical", franjaColorVisita:"#007a33"},
  /* Banfield: verde y blanco a rayas verticales. */
  PLA:{local:["#ffffff","#5c4033","#ffffff"], visita:["#5c4033","#ffffff","#5c4033"], franja:"horizontal", franjaColor:"#5c4033", franjaVisita:"horizontal", franjaColorVisita:"#ffffff"},
  /* Platense: blanco con faja marrón. CLUB_META_ARG #5c4033. */
  CCO:{local:["#ffffff","#111111","#ffffff"], visita:["#111111","#ffffff","#111111"], franja:"vertical", franjaColor:"#111111", franjaVisita:"vertical", franjaColorVisita:"#ffffff"},
  /* Central Córdoba (SdE): blanco y negro a rayas verticales. */
  IRV:{local:["#003da5","#ffffff","#003da5"], visita:["#ffffff","#003da5","#ffffff"], franja:null},
  SAR:{local:["#007a33","#ffffff","#007a33"], visita:["#ffffff","#007a33","#ffffff"], franja:null},
  ALD:{local:["#007a33","#ffd100","#007a33"], visita:["#ffd100","#007a33","#ffd100"], franja:null},
  GME:{local:["#ffffff","#003da5","#ffffff"], visita:["#003da5","#ffffff","#003da5"], franja:null},
  RIE:{local:["#111111","#ffffff","#111111"], visita:["#ffffff","#111111","#ffffff"], franja:null},
  ERC:{local:["#1d4fa0","#111111","#ffffff"], visita:["#ffffff","#1d4fa0","#ffffff"], franja:null},
  /* Estudiantes RC: footballkitarchive, local 2026 (22 ene 2026), liso, azul/negro/blanco. CLUB_META_ARG rojo no es ese kit. */
  BAR:{local:["#ffffff","#111111","#c8102e"], visita:["#111111","#111111","#111111"], franja:"vertical", franjaColor:"#c8102e"}
  /* Barracas: Wikipedia, uniforme titular, blanca con franjas verticales rojas y medias rojas. Short negro: footballkitarchive 2026 lista negro entre los tres colores. Alternativa toda negra (Wikipedia). */
};

/* El mismo id fue otro club antes: COB era Cobreloa en 1991 y 2006, no Cobresal. */
const KITS_ANTES={COB:"CBL"};
/* La pieza que se pone: local, o visita si el partido lo pide. La franja de la alternativa no se pinta sobre la titular. */
function piezaKit(id, visita){
  if(typeof E!=="undefined"&&E&&E.anio<2009&&KITS_ANTES[id]) id=KITS_ANTES[id];
  const k=(typeof KITS==="object")&&id&&KITS[id];
  if(!k||!k.local||k.local.length<3) return null;
  const vis=!!visita && k.visita && k.visita.length>=3;
  const a=vis?k.visita:k.local;
  return {
    camiseta:a[0], short:a[1], medias:a[2],
    franja:vis?(k.franjaVisita||null):(k.franja||null),
    franjaColor:vis?(k.franjaColorVisita||null):(k.franjaColor||null),
    franjaColor2:vis?(k.franjaColor2Visita||null):(k.franjaColor2||null)
  };
}

/* Puro: lo usa el doctor kits_clubes. ids = clubes elegibles. Un color que no es #rrggbb entra en mal. */
function revisarKits(ids, kits){
  const HEX=/^#[0-9a-fA-F]{6}$/;
  const FRANJA={vertical:1, horizontal:1, banda:1, centro:1, cuartos:1, aros:1, mitad:1, cruz:1, ve:1};
  const mal=[], sin=[];
  const K=kits||{};
  (ids||[]).forEach(function(id){
    const k=K[id];
    if(!k){ sin.push(id); return; }
    ["local","visita"].forEach(function(lado){
      const a=k[lado];
      if(!a||a.length<3){ mal.push(id+" "+lado+" incompleto"); return; }
      for(let i=0;i<3;i++) if(!HEX.test(String(a[i]||""))) mal.push(id+" "+lado+"["+i+"]="+a[i]);
    });
    if(k.franja!=null && !FRANJA[k.franja]) mal.push(id+" franja="+k.franja);
    if(k.franja && !HEX.test(String(k.franjaColor||""))) mal.push(id+" franjaColor="+k.franjaColor);
    if(k.franjaColor2!=null && !HEX.test(String(k.franjaColor2))) mal.push(id+" franjaColor2="+k.franjaColor2);
    if(k.franjaVisita!=null && !FRANJA[k.franjaVisita]) mal.push(id+" franjaVisita="+k.franjaVisita);
    if(k.franjaVisita && !HEX.test(String(k.franjaColorVisita||""))) mal.push(id+" franjaColorVisita="+k.franjaColorVisita);
  });
  return {ok:!mal.length && !sin.length, sin:sin, mal:mal, con:(ids||[]).length-sin.length, total:(ids||[]).length};
}
