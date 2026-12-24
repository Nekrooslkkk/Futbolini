"use strict";
/* ============================================================
   FUTBOLINI · gente.js  (7.9162)
   QUIÉN HABLA EN PLOP. Dos capas para que cada club suene a su gente y el muro no se repita:
   1) data-gente.js: frases que solo puede decir ese club (su historia, su estadio, su mala suerte).
   2) BARRIO × GENTE_ARMADA: qué se come, dónde se juntan, quién es el vecino y qué se grita, cruzado con lo que pasó
      en TU partido (marcador, goleador, rival, puesto). Son 48 clubes × 30 plantillas.
   fraseGente(que, club) entrega una que no se haya dicho hace poco. Los clubes sin ficha usan los textos de siempre.
   ============================================================ */
/*         come · dónde se juntan · el vecino · el grito · [cuentas, si no están en data-gente.js] */
const BARRIO={
  CC:["el anticucho de la salida","Pedrero","los azules","dale albo"], UCH:["el sánguche de potito","la avenida Grecia","los albos","vamos la u"], UC:["el churrasco en marraqueta","Las Condes","los azules","vamos cruzados"],
  CBL:["la calapurca","la plaza 23 de Marzo","los de Antofagasta","vamos loa"], SW:["la chorrillana","Playa Ancha","los de Viña","vamos decano"], UES:["la tortilla","Independencia","los tanos","vamos furia"],
  EVE:["la empanada de mariscos","la avenida Valparaíso","los del puerto","vamos everton"], PAL:["el shawarma","la Gran Avenida","los tanos","vamos tino-tino"], AUD:["la pizza a la piedra","La Florida","los hispanos","vamos audax"],
  OHI:["la empanada de horno","la Alameda de Rancagua","los de Talca","o'hi o'hi"], HUA:["el congrio frito de Lenga","Las Higueras","los de Conce","vamos huachipato"], COQ:["la empanada de camarón queso","el Barrio Inglés","los papayeros","vamos pirata"],
  COB:["la cazuela del casino","el campamento","los de Calama","vamos cobresal"], NUB:["la longaniza","la avenida Libertad","los de Conce","vamos ñublense"], CAL:["el sánguche de mechada","la plaza de La Calera","los quillotanos","vamos calera"],
  LSE:["la papaya en jugo","la avenida del Mar","los del puerto","vamos granate"], DCO:["el sánguche de la Vega Monumental","la plaza Perú","los acereros","vamos conce"], UDC:["las papas fritas del casino","el Foro","los lilas","vamos campanil"],
  LIM:["la ensalada de tomate","la plaza de Limache","los quillotanos","vamos limache"], SLQ:["la palta","la plaza de Quillota","los caleranos","vamos san luis"], ANT:["la empanada de albacora","la costanera","los loínos","vamos puma"],
  MAG:["el pernil con papas","San Bernardo","los que se fueron el 25","vamos academia"], REC:["el shawarma de Patronato","la Vega","los de Independencia","vamos reco"], PMO:["el curanto","Angelmó","los de Osorno","vamos delfín"],
  SMA:["las aceitunas de Azapa","el paseo 21 de Mayo","los iquiqueños","vamos santo"], COP:["el cabrito","la Alameda de Copiapó","los de La Serena","vamos león"], TEM:["el asado con merkén","la feria Pinto","los de Chillán","vamos pije"],
  IQQ:["el chumbeque","el paseo Baquedano","los ariqueños","vamos dragón"], USF:["la chicha de Curimón","la plaza de San Felipe","los de Los Andes","uní uní"], CUR:["la torta","la Alameda de Curicó","los talquinos","vamos curi"],
  SCR:["la plateada al vino","la plaza de Santa Cruz","los de San Fernando","vamos unión"], RAN:["el completo de la Uno Sur","la Uno Sur","los curicanos","vamos rangers"], SMO:["la piscola","el bar de siempre","los que se acuestan temprano","vamos chago"],
  LSC:["el pan de mina","la plaza de Lota","los de Conce","vamos lamparita"], LIN:["la cazuela de campo","la plaza de Linares","los talquinos","vamos depo"], REN:["las cerezas","la plaza de Rengo","los rancagüinos","vamos rengo"],
  TRA:["la empanada de horno","la plaza de Los Andes","los de San Felipe","vamos cóndor",["@condor_de_los_andes","@trasandino_late"]], COL:["la parrillada","la plaza de Colina","los de Santiago","vamos colina",["@colina_grita","@chicureo_no_es_todo"]],
  OVA:["el queso de cabra","la plaza de Ovalle","los papayeros","vamos ovalle",["@limari_grita","@ovalle_de_ley"]], CNA:["la empanada de mariscos","la caleta Higuerillas","los viñamarinos","vamos concón",["@concon_grita","@la_boca_late"]],
  BSA:["el cabrito","la plaza de Salamanca","los ovallinos","vamos brujas",["@brujo_del_choapa","@salamanca_grita"]], RSJ:["el completo","la avenida Las Industrias","los de La Florida","vamos real",["@san_joaquin_grita","@real_de_barrio"]],
  SCI:["el sánguche de la pega","Lo Barnechea","los cruzados","vamos city",["@city_del_mapocho","@city_late"]], OSO:["el kuchen","la plaza de Osorno","los de Puerto Montt","vamos osorno",["@toro_de_osorno","@rahue_grita"]],
  CLC:["el pastel de choclo","la plaza de San Fernando","los de Santa Cruz","vamos colchagua",["@colchagua_de_ley","@herradura_late"]], GVE:["los porotos granados","la plaza de San Vicente","los rancagüinos","vamos general",["@tagua_tagua_grita","@general_de_ley"]],
  QUU:["la merluza frita","la caleta de Quintero","los de Concón","vamos quintero",["@quintero_resiste","@la_bahia_grita"]], LAU:["el cordero al palo","la plaza de Buin","los de San Bernardo","vamos lautaro",["@buin_grita","@toqui_de_ley"]]
};
const GENTE_ARMADA={
  gana:["{MARC}. hoy invito {come}, mañana vemos cómo se paga","gol de {GOL} y en {calle} se abrazaron hasta los que no se hablan","que alguien les avise a {vecino}: {MARC}","{GOL}, pídeme lo que quieras. {come} de por vida",
    "vengo de {calle} y no se puede pasar. {grito}","{MARC} a {RIVAL}. {grito} y a dormir tranquilo","mi viejo no celebra nunca. hoy apareció con {come}","ganamos y ya hay uno en {calle} diciendo que él lo había dicho"],
  pierde:["{MARC}. esto no se arregla ni con {come}","hoy {vecino} duermen felices. eso es lo que más duele","caminé hasta {calle} sin decir una palabra","{RIVAL} nos ganó y en {calle} no volaba una mosca",
    "había prometido {come} si ganábamos. cenamos pan con té","{MARC} con {RIVAL}. mañana en la pega me van a esperar todos","apagué la tele, salí a {calle} y estaban todos igual que yo"],
  empata:["{MARC} con {RIVAL}. ni para celebrar en {calle} ni para encerrarse","un punto. {vecino} se ríen bajito y nosotros haríamos lo mismo","empate. {come} para llevar y a la casa","{MARC}. en {calle} nadie sabe si putear o aplaudir"],
  semana:["vamos {POS}° y en {calle} hay tres técnicos por mesa","el que lleve {come} a la cancha se sienta conmigo","¿alguien viaja a ver a {RIVAL}? quedan dos puestos y se comparte {come}","soñé que perdíamos con {vecino}. me levanté enojado con todos",
    "en {calle} apareció un lienzo. no lo voy a repetir acá","mi hija preguntó por qué sufro tanto. le puse la camiseta y no preguntó más","se viene {RIVAL}. hoy no duermo, mañana tampoco","si salimos campeones cierro {calle} yo mismo"],
  pique:["{vecino} van a ser hinchas de ustedes esta fecha. pobres","ya compramos {come} para celebrar. no nos hagan botarla","en {calle} nadie sabe cómo forman ustedes. y nadie preguntó"]
};
/* el mismo id fue otro club antes: COB es Cobreloa hasta 2008; CBS es Cobresal en esas épocas */
function idGente(id,anio){ if(id==="CBS") return "COB"; if(id==="COB"&&(anio||2026)<2009) return "CBL"; return id; }
function cuentasDe(id,anio){ const k=idGente(id,anio), g=GENTE_CLUB[k], b=BARRIO[k]; return (g&&g.h)||(b&&b[4])||(typeof PLOP_CLUB==="object"&&PLOP_CLUB[k]&&PLOP_CLUB[k].h)||null; }
/* quién habla: seis de cada diez veces, alguien de tu club; el resto, cuentas de barrio que sirven para cualquiera */
function hinchaAlAzar(){ return (Math.random()<0.6&&genteDelClub())||elige(HANDLES_HINCHA); }
function cuentaRival(p){ p=p||((typeof proximoPartido==="function")?proximoPartido():null); const h=p&&p.rivalId?cuentasDe(p.rivalId,E.anio):null; return h?elige(h):null; }
function genteDelClub(){ const h=E?cuentasDe(E.club,E.anio):null; return h?elige(h):null; }
/* "2014~L~frase" → {txt, desde, casa, viaje}. El año también se deduce de lo que la frase nombra */
function leerFrase(s){
  const r={txt:String(s),desde:0,casa:false,viaje:false}; let m;
  while((m=/^(\d{4}|L|V)~/.exec(r.txt))){ if(m[1]==="L") r.casa=true; else if(m[1]==="V") r.viaje=true; else r.desde=+m[1]; r.txt=r.txt.slice(m[0].length); }
  let a; const l=/\b(1[89]\d\d|20[0-3]\d)\b/g, c=/\b(?:el|del|desde el) (\d\d)\b(?! (?:de|por|minutos|kil))/g;
  while((a=l.exec(r.txt))) r.desde=Math.max(r.desde,+a[1]); while((a=c.exec(r.txt))) if(+a[1]>=25) r.desde=Math.max(r.desde,1900+(+a[1]));
  return r;
}
function _hechosPartido(d){
  const p=(typeof proximoPartido==="function")?proximoPartido():null; d=d||{};
  return {MARC:d.yo!=null?d.yo+"-"+d.otro:null, RIVAL:d.rival||(p&&p.rivalNombre)||null, GOL:d.gol||null, POS:(E.temporada&&E.temporada.pj>2&&typeof posicionEnTabla==="function")?posicionEnTabla():null};
}
/* que: gana · pierde · empata · semana · pique.  d: {yo,otro,rival,gol,local}. Devuelve {h,txt} o null si ese club no tiene voz */
function fraseGente(que,id,d){
  if(!E) return null; d=d||{};
  const anio=E.anio||2026, k=idGente(id||E.club,anio), g=GENTE_CLUB[k], b=BARRIO[k], h=cuentasDe(id||E.club,anio); if(!h) return null;
  const propias=((g&&g[que])||[]).map(leerFrase).filter(f=>f.desde<=anio&&!(f.casa&&d.local===false)&&!(f.viaje&&d.local!==false)).map(f=>f.txt);
  const H=_hechosPartido(d), armadas=b?(GENTE_ARMADA[que]||[]).map(t=>{ let ok=true; const s=t.replace(/\{([A-Za-z]+)\}/g,(m,q)=>{ const v=({come:b[0],calle:b[1],vecino:b[2],grito:b[3]})[q]||H[q]; if(v==null) ok=false; return v; }); return ok?s.replace(/\b([Dd]e|[Aa]) el (?=\S)/g,"$1l "):null; }).filter(Boolean):[];
  if(!Array.isArray(E.plopDichas)) E.plopDichas=[];
  const nueva=L=>L.filter(t=>E.plopDichas.indexOf(semilla(t))<0), p=nueva(propias), a=nueva(armadas);
  let pool=(p.length&&(Math.random()<0.6||!a.length))?p:a; if(!pool.length) pool=propias.concat(armadas); if(!pool.length) return null;
  const txt=elige(pool); E.plopDichas.push(semilla(txt)); if(E.plopDichas.length>160) E.plopDichas.splice(0,E.plopDichas.length-160);
  return {h:elige(h),txt:txt};
}
/* publica una frase de la gente; si el club no tiene voz, publica lo de siempre (respaldo) */
function publicarGente(que,d,tono,respaldo,extra){
  const c=tocaChilensis()?fraseChilensis(que,d):null; if(c) return postProc(hinchaChilensis(),"hincha",c,tono,extra);   /* 7.9166 */
  const f=(Math.random()<0.75||!respaldo)?fraseGente(que,E.club,d):null;
  if(f) return postProc(f.h,"hincha",f.txt,tono,extra);
  return respaldo?postProc(hinchaAlAzar(),"hincha",respaldo,tono,extra):null;
}
/* el rival de la fecha habla con su propia voz */
function publicarRival(respaldo){
  const p=(typeof proximoPartido==="function")?proximoPartido():null, f=p&&p.rivalId?fraseGente("pique",p.rivalId,{local:p.local,rival:E.clubNombre}):null;
  return f?postProc(f.h,"rival",f.txt,"malo",{club:p.rivalId}):postProc(cuentaRival(p)||"@hincha_rival","rival",respaldo,"malo");
}
