"use strict";
/* ============================================================
   FUTBOLINI · temporadas.js  (7.9157)
   UNA TEMPORADA = UN TEXTO CORTO. Se escribe en js/temporada-AAAA.js solo lo que CAMBIÓ respecto del año anterior
   (quién subió, quién bajó, técnicos, fichajes, cupos a copas, fixture) y el juego arma el resto.
   Una línea por cosa, en castellano:

     [ASCENSOS]          Cobreloa: B -> Primera
     [TECNICOS]          Colo-Colo: Fernando Ortiz
     [FICHAJES]          Arnaldo Castillo: O'Higgins -> Colo-Colo
                         Felipe Mora: afuera -> U. de Chile | DEL | 33 años | nivel 76
     [COPAS]             Libertadores: Colo-Colo, U. de Chile, Coquimbo Unido, Everton
     [FECHAS]            Primera: 31/1 7/2 14/2 …          (o  Primera: desde 31/1)
     [PARTIDOS]          Fecha 1
                         Cobreloa - Colo-Colo
     [CLUBES NUEVOS]     Quintero Unido | sigla QUU | ciudad Quintero | estadio … | aforo 2500 | colores #6cb6e8 #ffffff
     [FUERZA]            Cobreloa: 66
     [SITUACION]         Cobreloa: Campeón de la B, vuelve a Primera después de dos años.
     [MOMENTO]           Rangers: peor | Bajó a Segunda | Texto para el jugador, en buena onda.      (o  mejor)
     [FUENTES]           https://…

   Con # empieza un comentario. Si algo está mal escrito, el juego no se cae: lo anota con el número de línea.
   Revisar:  node scripts/temporada.js        Año nuevo:  node scripts/temporada.js nueva 2028
   También se puede editar desde el celular: modo desarrollador → 📅 Temporada.
   ============================================================ */
const _tempTextos={}, TEMPORADAS={}, CLUBES_NUEVOS=[];
const TEMP_DIVS=[2026,"2026b","2026c"];
const TEMP_NOMBRE_DIV={2026:"Primera","2026b":"Primera B","2026c":"Segunda"};
let TEMP_ACT=null, _tempAntes=null, _tempDt0={};
function tempDtOriginal(id){ return TEMP_ACT?_tempDt0[id]:null; }   /* el técnico de 2026, aunque la partida sea de otra temporada */

function temporada(anio,texto){ _tempTextos[anio]=String(texto||""); delete TEMPORADAS[anio]; }
function temporadasDisponibles(){ _tempPropias(); return Object.keys(_tempTextos).map(Number).sort((a,b)=>a-b); }
/* las temporadas que creaste tú en el juego (un año que no viene de fábrica) */
let _tempLeidas=false;
function _tempPropias(){
  if(_tempLeidas) return; _tempLeidas=true;
  try{ for(let i=0;i<localStorage.length;i++){ const m=(localStorage.key(i)||"").match(/^futbolini_temporada_(\d{4})$/); if(m&&_tempTextos[m[1]]==null) _tempTextos[m[1]]=""; } }catch(e){}
}
/* el texto que manda: el tuyo (si lo editaste en el juego) o el que viene */
function _tempClave(anio){ return "futbolini_temporada_"+anio; }
function temporadaPropia(anio){ try{ return localStorage.getItem(_tempClave(anio))||null; }catch(e){ return null; } }
function temporadaTexto(anio){ return temporadaPropia(anio)||_tempTextos[anio]||""; }
function temporadaDe(anio){
  _tempPropias();
  if(!anio||_tempTextos[anio]==null||!temporadaTexto(anio)) return null;
  if(!TEMPORADAS[anio]) TEMPORADAS[anio]=leerTemporada(+anio,temporadaTexto(anio));
  return TEMPORADAS[anio];
}

/* la última temporada escrita: dice dónde está HOY cada club y en qué momento viene */
function temporadaHoy(){ const L=temporadasDisponibles(); for(let i=L.length-1;i>=0;i--){ const T=temporadaDe(L[i]); if(T&&T.div) return T; } return null; }
function momentoClub(id){ const T=temporadaHoy(); return (T&&T.momento[id])||null; }
/* "Primera" · "Primera B" · "Segunda" · "Amateur" (salió del fútbol profesional) · null si no es un club chileno de estas temporadas */
function divisionHoy(id){
  const T=temporadaHoy(); if(!T) return null;
  const k=TEMP_DIVS.find(d=>T.div[d].indexOf(id)>=0); if(k!=null) return TEMP_NOMBRE_DIV[k];
  return TEMP_DIVS.some(d=>(({2026:typeof LIGA_2026!=="undefined"?LIGA_2026:[],"2026b":typeof LIGA_B_2026!=="undefined"?LIGA_B_2026:[],"2026c":typeof LIGA_C_2026!=="undefined"?LIGA_C_2026:[]})[d]).some(c=>c.id===id))?"Amateur":null;
}

/* guardar tu versión (null = volver a la de fábrica) y olvidar lo leído: el año siguiente se arma sobre este */
function temporadaGuardar(anio,texto){
  try{ if(texto==null) localStorage.removeItem(_tempClave(anio)); else localStorage.setItem(_tempClave(anio),texto); }catch(e){ return false; }
  if(_tempTextos[anio]==null) _tempTextos[anio]=""; else if(texto==null&&!_tempTextos[anio]) delete _tempTextos[anio];
  Object.keys(TEMPORADAS).forEach(a=>{ if(+a>=+anio) delete TEMPORADAS[a]; });
  if(typeof E!=="undefined"&&E&&E.tempBase&&typeof activarLiga==="function") activarLiga(E.eraBase);
  return true;
}
function temporadaMolde(anio){
  const p=temporadaDe(anio-1), nom=nombreDeClubTemp, L=d=>p?p.div[d].map(nom).join(", "):"";
  return "\n# Temporada "+anio+". Escribe SOLO lo que cambió respecto de "+(anio-1)+". Borra los ejemplos que no uses (las líneas con # no cuentan).\n\n"+
"[ASCENSOS]\n# Primera "+(anio-1)+": "+L(2026)+"\n# Primera B "+(anio-1)+": "+L("2026b")+"\n# Segunda "+(anio-1)+": "+L("2026c")+"\n# Club: B -> Primera\n# Club: Primera -> B\n# Club: Segunda -> B\n# Club: B -> Segunda sur\n# Club: Segunda -> afuera\n\n"+
"[CLUBES NUEVOS]\n# Nombre | sigla ABC | ciudad X | estadio Y | aforo 3000 | colores #112233 #ffffff | fuerza 44 | fundado 1950 | técnico Z\n\n"+
"[TECNICOS]\n# Colo-Colo: Nombre Apellido\n\n[FUERZA]\n# de 30 a 95. Solo si un club cambió harto.\n# Cobreloa: 66\n\n"+
"[FICHAJES]\n# Jugador: Club de antes -> Club nuevo\n# Jugador: Club -> afuera\n# Jugador: afuera -> Club | DEL | 26 años | nivel 70\n\n"+
"[SITUACION]\n# una frase por club: en qué anda este año\n# Cobreloa: Campeón de la B, vuelve a Primera.\n\n[COPAS]\n# Libertadores: Club, Club, Club, Club\n# Sudamericana: Club, Club, Club, Club\n# Supercopa: Club vs Club; Club vs Club | 20/1 | Estadio\n\n"+
"[FECHAS]\n# Primera: desde 30/1\n# Primera B: desde 20/2\n\n[PARTIDOS]\n# Fecha 1\n# Club local - Club visita\n\n[FUENTES]\n";
}
function temporadaArchivo(anio,texto){
  return '"use strict";\n/* TEMPORADA '+anio+' — se edita este texto: una línea por cosa, solo lo que cambió respecto de '+(anio-1)+'.\n'+
'   Revisar: node scripts/temporada.js '+anio+'   ·   al final: node scripts/juntar.js   ·   cómo se escribe: js/temporadas.js */\n'+
"temporada("+anio+", `"+String(texto).replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${")+"`);\n";
}

/* ---------- nombres: "U. Católica", "Dep. Concepción" o "S. Wanderers" son el mismo club ---------- */
function _tempNorm(s){
  return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/['’`]/g,"").replace(/[^a-z0-9]+/g," ").trim();
}
const _TEMP_ABREV={u:"universidad", d:"deportes", dep:"deportes", dptes:"deportes", s:"santiago", stgo:"santiago", a:"atletico", gral:"general", pto:"puerto", sta:"santa"};
const _TEMP_VACIAS={de:1, del:1, la:1, el:1, cd:1, club:1, fc:1};
function _tempFichas(s){ return _tempNorm(s).split(" ").map(x=>_TEMP_ABREV[x]||x).filter(x=>x&&!_TEMP_VACIAS[x]); }
function _tempClubes(nuevos){
  const out=[], ya={};
  [typeof LIGA_2026!=="undefined"?LIGA_2026:[], typeof LIGA_B_2026!=="undefined"?LIGA_B_2026:[], typeof LIGA_C_2026!=="undefined"?LIGA_C_2026:[], CLUBES_NUEVOS, nuevos||[]]
    .forEach(L=>L.forEach(c=>{ if(!ya[c.id]){ ya[c.id]=1; out.push(c); } }));
  return out;
}
/* → {id} si calza uno solo; {varios:[…]} si es ambiguo; {} si no existe */
function tempClub(nombre,nuevos){
  const L=_tempClubes(nuevos), t=String(nombre||"").trim(), n=_tempNorm(t);
  const ex=L.find(c=>c.id===t)||L.find(c=>_tempNorm(c.n)===n||_tempNorm(c.c)===n);
  if(ex) return {id:ex.id};
  const f=_tempFichas(t); if(!f.length) return {};
  const calza=c=>{ const g=_tempFichas(c.n); return f.every(x=>g.indexOf(x)>=0); };
  const igual=L.filter(c=>{ const g=_tempFichas(c.n); return calza(c)&&g.length===f.length; });
  if(igual.length===1) return {id:igual[0].id};
  const v=L.filter(calza);
  return v.length===1?{id:v[0].id}:(v.length?{varios:v.map(c=>c.n)}:{});
}

/* ---------- leer ---------- */
const _TEMP_AFUERA=/^(afuera|fuera|libre|retiro|se retira|exterior|extranjero|-)$/;
function _tempDiv(s){
  const n=_tempNorm(s);
  if(/^(primera|primera division|liga de primera|a)$/.test(n)) return {div:2026};
  if(/^(b|primera b|ascenso|liga de ascenso)$/.test(n)) return {div:"2026b"};
  const m=n.match(/^(?:segunda|segunda division|c)(?: (norte|sur))?$/);
  if(m) return {div:"2026c", zona:m[1]||null};
  if(_TEMP_AFUERA.test(String(s||"").trim().toLowerCase())||/^(tercera|tercera a|nuevo|desafiliado)$/.test(n)) return {div:null};
  return null;
}
function _tempFecha(s){ const m=String(s||"").match(/(\d{1,2})\s*[\/.-]\s*(\d{1,2})/); if(!m) return null; const d=+m[1], me=+m[2]; return (d>=1&&d<=31&&me>=1&&me<=12)?{m:me,d:d}:null; }
/* el año anterior: la temporada escrita del año pasado o la base 2026 del juego */
function _tempBase(anio){
  const p=temporadaDe(anio-1);
  if(p) return {div:_tempCopia(p.div), zonas:Object.assign({},p.zonas), dt:Object.assign({},p.dt), fuerza:Object.assign({},p.fuerza), prev:p};
  const z={}; LIGA_C_2026.forEach(c=>{ z[c.id]=c.z; });
  return {div:{2026:LIGA_2026.map(c=>c.id),"2026b":LIGA_B_2026.map(c=>c.id),"2026c":LIGA_C_2026.map(c=>c.id)}, zonas:z, dt:{}, fuerza:{}, prev:null};
}
function _tempCopia(o){ return JSON.parse(JSON.stringify(o)); }

function leerTemporada(anio,texto){
  const T={anio:+anio, div:null, zonas:null, dt:null, fuerza:null, fichajes:[], lib:[], sud:[], supercopa:null, situacion:{}, momento:{}, fechas:{}, partidos:{}, nuevos:[],
    movidas:[], fuentes:[], errores:[], avisos:[], lineas:0, _pl:null};
  const base=_tempBase(+anio); T.div=base.div; T.zonas=base.zonas; T.dt=base.dt; T.fuerza=base.fuerza; T.prev=base.prev?base.prev.anio:null;
  const mal=(n,t)=>{ T.errores.push({linea:n, t:t}); }, ojo=(n,t)=>{ T.avisos.push({linea:n, t:t}); };
  const club=(n,s)=>{ const r=tempClub(s,T.nuevos); if(r.id) return r.id;
    mal(n,r.varios?('"'+String(s).trim()+'" puede ser '+r.varios.join(" o ")+": escribe el nombre completo"):('no conozco al club "'+String(s).trim()+'"')); return null; };
  const filas=String(texto||"").split("\n").map((l,i)=>({n:i+1, l:l}));
  let sec="", nFecha=0;
  const porSec={}; 
  filas.forEach(f=>{
    const h=f.l.match(/^\s*\[(.+?)\]/);
    if(h){ sec=_tempNorm(h[1]); if(!_TEMP_SECCIONES[sec]) mal(f.n,"no conozco la sección ["+h[1]+"]. Son: "+Object.keys(_TEMP_SECCIONES).map(x=>x.toUpperCase()).join(", ")); porSec[sec]=porSec[sec]||[]; return; }
    const l=(sec==="fuentes"?f.l:f.l.replace(/(^|\s)#(?![0-9a-fA-F]{6}\b).*$/,"")).trim(); if(!l) return;
    if(!sec){ mal(f.n,'"'+l.slice(0,40)+'" está antes de la primera [SECCIÓN]'); return; }
    T.lineas++; porSec[sec].push({n:f.n, l:l});
  });
  /* los clubes nuevos primero: el resto del texto los nombra */
  (porSec["clubes nuevos"]||[]).forEach(f=>{ const c=_tempClubNuevo(f,mal); if(c) T.nuevos.push(c); });
  T.nuevos.forEach(_tempRegistrar);
  Object.keys(porSec).forEach(s=>{ if(s==="clubes nuevos"||!_TEMP_SECCIONES[s]) return; nFecha=0;
    porSec[s].forEach(f=>_TEMP_SECCIONES[s](T,f,{mal:mal, ojo:ojo, club:club, base:base, fecha:(v)=>{ if(v!=null) nFecha=v; return nFecha; }})); });
  _tempCerrar(T,mal,ojo);
  return T;
}
function _tempClubNuevo(f,mal){
  const p=f.l.split("|").map(x=>x.trim()), c={n:p[0]};
  p.slice(1).forEach(x=>{ const m=x.match(/^(\S+)\s+(.+)$/); if(!m) return; const k=_tempNorm(m[1]), v=m[2].trim();
    if(k==="sigla") c.id=v.toUpperCase(); else if(k==="ciudad") c.ciudad=v; else if(k==="estadio") c.est=/^estadio/i.test(v)?v:"Estadio "+v; else if(k==="aforo") c.aforo=parseInt(v.replace(/\D/g,""),10);
    else if(k==="colores") c.colores=v.match(/#[0-9a-fA-F]{6}/g)||[]; else if(k==="fuerza") c.fuerza=+v; else if(k==="fundado") c.fund=+v; else if(k==="tecnico"||k==="dt") c.dt=v; else if(k==="corto") c.c=v; else if(k==="sobre") c.desc=v;
    else mal(f.n,'en '+c.n+' no entiendo "'+x+'"'); });
  const falta=["id","ciudad","est","aforo"].filter(k=>!c[k]);
  if(falta.length){ mal(f.n,"a "+c.n+" le falta "+falta.map(k=>({id:"la sigla",ciudad:"la ciudad",est:"el estadio",aforo:"el aforo"})[k]).join(", ")); return null; }
  const choca=_tempClubes().find(x=>x.id===c.id&&x.n!==c.n);
  if(choca||(typeof LIGA_ARG_2026!=="undefined"&&LIGA_ARG_2026.some(x=>x.id===c.id))||(typeof LIGA91!=="undefined"&&LIGA91.some(x=>x.id===c.id))){ mal(f.n,"la sigla "+c.id+" ya la usa otro club"); return null; }
  c.c=c.c||c.n; c.fuerza=c.fuerza||44; c.colores=(c.colores&&c.colores.length)?c.colores:["#5a6b7a","#ffffff"]; if(c.colores.length<2) c.colores.push("#ffffff");
  c.esc="⚪"; c.nuevo=true; return c;
}
const _TEMP_SECCIONES={
  ascensos:function(T,f,o){
    const m=f.l.match(/^(.+?):\s*(.+?)\s*(?:->|→|=>)\s*(.+)$/); if(!m) return o.mal(f.n,'se escribe así:  Cobreloa: B -> Primera');
    const id=o.club(f.n,m[1]); if(!id) return;
    const de=_tempDiv(m[2]), a=_tempDiv(m[3]);
    if(!de||!a) return o.mal(f.n,'no conozco la división "'+(!de?m[2]:m[3])+'". Son: Primera, B, Segunda norte, Segunda sur, afuera');
    const hoy=TEMP_DIVS.find(d=>T.div[d].indexOf(id)>=0), nom=x=>x==null?"fuera del fútbol profesional":TEMP_NOMBRE_DIV[x];
    if((hoy===undefined?null:hoy)!==de.div) return o.mal(f.n,nombreDeClubTemp(id)+" estaba en "+nom(hoy===undefined?null:hoy)+", no en "+nom(de.div));
    if(hoy!==undefined) T.div[hoy]=T.div[hoy].filter(x=>x!==id);
    delete T.zonas[id];
    if(a.div!=null){ T.div[a.div].push(id); if(a.div==="2026c") T.zonas[id]=a.zona||de.zona||null; }
    T.movidas.push({id:id, de:de.div, a:a.div});
  },
  tecnicos:function(T,f,o){
    const m=f.l.match(/^(.+?):\s*(.+)$/); if(!m) return o.mal(f.n,'se escribe así:  Colo-Colo: Fernando Ortiz');
    const id=o.club(f.n,m[1]); if(id) T.dt[id]=m[2].trim();
  },
  fuerza:function(T,f,o){
    const m=f.l.match(/^(.+?):\s*(\d{2})$/); if(!m) return o.mal(f.n,'se escribe así:  Cobreloa: 66   (de 30 a 95)');
    const id=o.club(f.n,m[1]); if(!id) return; const v=+m[2];
    if(v<30||v>95) return o.mal(f.n,"la fuerza va de 30 a 95"); T.fuerza[id]=v;
  },
  fichajes:function(T,f,o){
    const p=f.l.split("|").map(x=>x.trim()), m=p[0].match(/^(.+?):\s*(.+?)\s*(?:->|→|=>)\s*(.+)$/);
    if(!m) return o.mal(f.n,"se escribe así:  Arnaldo Castillo: O'Higgins -> Colo-Colo");
    const fi={n:m[1].trim(), linea:f.n, pos:null, edad:null, nivel:null};
    p.slice(1).forEach(x=>{ const t=x.toUpperCase(); if(/^(ARQ|DEF|VOL|DEL)$/.test(t)) fi.pos=t; else if(/\d/.test(x)&&/nivel/i.test(x)) fi.nivel=+x.replace(/\D/g,""); else if(/^\d{2}( años)?$/i.test(x)) fi.edad=+x.replace(/\D/g,""); else o.mal(f.n,'no entiendo "'+x+'": puesto (ARQ, DEF, VOL, DEL), "26 años" o "nivel 70"'); });
    const lado=s=>{ const t=s.trim(); if(_TEMP_AFUERA.test(t.toLowerCase())) return {id:null}; const r=tempClub(t,T.nuevos); if(r.id) return {id:r.id};
      if(r.varios) return {error:'"'+t+'" puede ser '+r.varios.join(" o ")}; return {id:null, otro:t}; };
    const de=lado(m[2]), a=lado(m[3]);
    if(de.error||a.error) return o.mal(f.n,de.error||a.error);
    fi.de=de.id; fi.a=a.id; fi.otro=de.otro||a.otro||null;
    if(!fi.de&&!fi.a) return o.mal(f.n,fi.n+": ninguno de los dos clubes es del juego ("+m[2].trim()+" y "+m[3].trim()+")");
    if(!fi.de&&!fi.pos) return o.mal(f.n,fi.n+" viene de afuera: falta el puesto, por ejemplo  | DEL | 26 años | nivel 70");
    T.fichajes.push(fi);
  },
  situacion:function(T,f,o){
    const m=f.l.match(/^(.+?):\s*(.+)$/); if(!m) return o.mal(f.n,'se escribe así:  Cobreloa: Campeón de la B, vuelve a Primera.');
    const id=o.club(f.n,m[1]); if(id) T.situacion[id]=m[2].trim();
  },
  /* 7.9162 · el club que viene de tocar fondo (o de salir campeón): se marca en el selector y se explica en su ficha */
  momento:function(T,f,o){
    const m=f.l.match(/^(.+?):\s*(peor|mejor)\s*\|\s*([^|]+?)\s*\|\s*(.+)$/i); if(!m) return o.mal(f.n,"se escribe así:  Rangers: peor | Bajó a Segunda | Estuvieron toda la primera rueda sin ganar.");
    const id=o.club(f.n,m[1]); if(id) T.momento[id]={malo:/peor/i.test(m[2]), t:m[3].trim(), d:m[4].trim()};
  },
  copas:function(T,f,o){
    const m=f.l.match(/^(.+?):\s*(.+)$/); if(!m) return o.mal(f.n,"se escribe así:  Libertadores: Colo-Colo, Universidad de Chile");
    const k=_tempNorm(m[1]);
    if(k==="supercopa"){
      const p=m[2].split("|").map(x=>x.trim());
      const semis=p[0].split(";").map(s=>s.split(/\s+(?:vs|v\/s|-)\s+/i)).filter(s=>s.length===2).map(s=>s.map(x=>o.club(f.n,x)));
      if(semis.length!==2||semis.some(s=>!s[0]||!s[1])) return o.mal(f.n,"la Supercopa se escribe:  Supercopa: A vs B; C vs D | 19/1 | sede");
      T.supercopa={semis:semis, f:_tempFecha(p[1])||{m:1,d:20}, sede:p[2]||null}; return;
    }
    const key=/libertadores/.test(k)?"lib":(/sudamericana/.test(k)?"sud":null);
    if(!key) return o.mal(f.n,'no conozco la copa "'+m[1]+'": Libertadores, Sudamericana o Supercopa');
    T[key]=m[2].split(",").map(x=>o.club(f.n,x)).filter(Boolean);
  },
  fechas:function(T,f,o){
    const m=f.l.match(/^(.+?):\s*(.+)$/), d=m&&_tempDiv(m[1]); if(!m||!d||d.div==null) return o.mal(f.n,"se escribe así:  Primera: 31/1 7/2 14/2   (o  Primera B: desde 20/2)");
    if(/desde/i.test(m[2])){ const i=_tempFecha(m[2]); if(!i) return o.mal(f.n,'no entiendo la fecha "'+m[2]+'"'); T.fechas[d.div]={desde:i}; return; }
    const L=m[2].split(/[\s,]+/).filter(Boolean).map(_tempFecha);
    if(L.some(x=>!x)) return o.mal(f.n,"hay una fecha mal escrita: van como 31/1");
    if(L.some((x,i)=>i&&(x.m*100+x.d)<=(L[i-1].m*100+L[i-1].d))) return o.mal(f.n,"las fechas tienen que ir en orden");
    T.fechas[d.div]={lista:L};
  },
  partidos:function(T,f,o){
    const h=f.l.match(/^fecha\s+(\d{1,2})\b/i);
    if(h){ o.fecha(+h[1]); return; }
    if(!o.fecha()) return o.mal(f.n,'falta decir de qué fecha es: escribe antes una línea "Fecha 1"');
    const m=f.l.match(/^(.+?)\s+(?:-|–|vs\.?|v\/s)\s+(.+)$/i); if(!m) return o.mal(f.n,"se escribe así:  Cobreloa - Colo-Colo");
    const a=o.club(f.n,m[1]), b=o.club(f.n,m[2]); if(!a||!b) return;
    T._sueltos=T._sueltos||[]; T._sueltos.push({fecha:o.fecha(), l:a, v:b, linea:f.n});
  },
  fuentes:function(T,f){ T.fuentes.push(f.l); },
  "clubes nuevos":function(){}
};
function nombreDeClubTemp(id){ const c=_tempClubes().find(x=>x.id===id); return c?c.n:id; }
/* lo que se puede revisar recién con todo leído */
function _tempCerrar(T,mal,ojo){
  const nP=T.div[2026].length, nB=T.div["2026b"].length, nC=T.div["2026c"].length;
  if(nP!==16) mal(0,"la Primera queda con "+nP+" clubes y son 16: revisa quién sube y quién baja");
  if(nB!==16) mal(0,"la Primera B queda con "+nB+" clubes y son 16: revisa quién sube y quién baja");
  if(nC<10||nC>16) mal(0,"la Segunda queda con "+nC+" clubes: revisa los ascensos");
  const sinZ=T.div["2026c"].filter(id=>!T.zonas[id]);
  if(sinZ.length) mal(0,"falta decir si van en la zona norte o sur: "+sinZ.map(nombreDeClubTemp).join(", "));
  const nn=T.div["2026c"].filter(id=>T.zonas[id]==="norte").length; if(!sinZ.length&&Math.abs(nn-(nC-nn))>1) ojo(0,"las zonas de Segunda quedan disparejas: "+nn+" al norte y "+(nC-nn)+" al sur");
  if(T.lib.length&&T.sud.length&&T.lib.some(id=>T.sud.indexOf(id)>=0)) mal(0,"hay un club en la Libertadores y en la Sudamericana a la vez");
  ["lib","sud"].forEach(k=>{ if(T[k].length>4) mal(0,"Chile tiene 4 cupos por copa y hay "+T[k].length+" en "+(k==="lib"?"la Libertadores":"la Sudamericana")); });
  Object.keys(T.fechas).forEach(d=>{ const L=T.fechas[d].lista, n=(T.div[d].length-1)*2; if(L&&d!=="2026c"&&L.length!==n) mal(0,TEMP_NOMBRE_DIV[d]+" juega "+n+" fechas y hay "+L.length+" días anotados"); });
  (T._sueltos||[]).forEach(p=>{
    const d=TEMP_DIVS.find(x=>T.div[x].indexOf(p.l)>=0&&T.div[x].indexOf(p.v)>=0);
    if(d===undefined) return mal(p.linea,nombreDeClubTemp(p.l)+" y "+nombreDeClubTemp(p.v)+" no están en la misma división");
    const P=T.partidos[d]=T.partidos[d]||{}, F=P[p.fecha]=P[p.fecha]||[];
    const rep=F.find(x=>[x[0],x[1]].some(y=>y===p.l||y===p.v));
    if(rep) return mal(p.linea,"en la fecha "+p.fecha+" "+(rep.indexOf(p.l)>=0?nombreDeClubTemp(p.l):nombreDeClubTemp(p.v))+" ya tiene otro partido");
    F.push([p.l,p.v]);
  });
  delete T._sueltos;
  Object.keys(T.partidos).forEach(d=>{ const c=_tempRuedas(T,d); if(c.suelta) ojo(0,TEMP_NOMBRE_DIV[d]+": el fixture está incompleto ("+c.suelta+"). Se respeta la fecha 1 y el resto lo sortea el juego hasta que pegues la rueda completa"); });
}

/* ---------- fixture: el oficial si está la rueda completa; si no, uno sorteado que respeta la fecha 1 ---------- */
function _tempRuedas(T,d){
  const n=T.div[d].length, P=T.partidos[d]||{}, por=n/2, r=n-1;
  const llena=(a,b)=>{ for(let i=a;i<=b;i++) if(!P[i]||P[i].length!==por) return false; return true; };
  const ida=llena(1,r), vuelta=ida&&llena(r+1,2*r);
  const hay=Object.keys(P).reduce((s,k)=>s+P[k].length,0);
  return {ida:ida, vuelta:vuelta, suelta:(!ida&&Object.keys(P).some(k=>+k>1))?(hay+" de "+(n*r)+" partidos"):null};
}
function fixtureTemporada(T,d){
  const ids=T.div[d], P=T.partidos[d]||{}, c=_tempRuedas(T,d), r=ids.length-1;
  if(c.ida){ const F=[]; for(let i=1;i<=r;i++) F.push(P[i].map(x=>x.slice()));
    return F.concat(c.vuelta?F.map((x,i)=>P[r+1+i].map(y=>y.slice())):F.map(x=>x.map(y=>[y[1],y[0]]))); }
  /* sorteo con semilla fija: el orden de la lista decide los cruces; los de la fecha 1 conocidos van frente a frente */
  const rr=(typeof azarFijo==="function")?azarFijo(semilla("fixture"+T.anio+d)):Math.random, L=ids.slice();
  for(let i=L.length-1;i>0;i--){ const j=Math.floor(rr()*(i+1)), t=L[i]; L[i]=L[j]; L[j]=t; }
  const fijos=(P[1]||[]), usados={}; fijos.forEach(p=>{ usados[p[0]]=usados[p[1]]=1; });
  const libres=L.filter(id=>!usados[id]), n=L.length, o=[];
  fijos.forEach((p,i)=>{ o[i]=p[0]; o[n-1-i]=p[1]; });
  for(let i=0;i<n;i++) if(!o[i]) o[i]=libres.shift();
  return fixturesLiga(o.map(id=>({id:id})));
}
/* Primera B 2026: los 240 cruces reales, fecha por fecha y con su localía (ficha del torneo, Wikipedia, 23 dic 2026). Antes los sorteaba el juego. */
const FIXTURE_B_2026=`
SMA-SCR SW-REC UES-SLQ IQQ-USF RAN-ANT PMO-COP CBL-TEM CUR-MAG
REC-UES SCR-CBL USF-SW COP-RAN ANT-PMO TEM-IQQ MAG-SMA SLQ-CUR
USF-ANT CBL-CUR IQQ-SMA PMO-REC RAN-SLQ SW-SCR COP-TEM UES-MAG
REC-USF IQQ-CBL MAG-TEM SLQ-COP ANT-UES CUR-RAN PMO-SCR SMA-SW
UES-PMO RAN-REC SCR-CUR SW-ANT COP-IQQ TEM-SLQ USF-SMA CBL-MAG
REC-TEM SMA-UES PMO-SW CUR-COP ANT-IQQ CBL-USF SLQ-SCR MAG-RAN
UES-CBL USF-CUR SCR-MAG IQQ-PMO COP-REC SW-SLQ TEM-ANT RAN-SMA
RAN-UES REC-CUR MAG-SW SMA-CBL SCR-USF ANT-COP SLQ-IQQ PMO-TEM
COP-SMA USF-MAG CUR-PMO TEM-RAN REC-ANT CBL-SLQ UES-SCR IQQ-SW
UES-CUR SCR-IQQ RAN-PMO MAG-COP SW-TEM CBL-ANT SLQ-USF SMA-REC
PMO-MAG IQQ-RAN REC-SCR TEM-UES SW-CBL ANT-SLQ COP-USF CUR-SMA
MAG-REC CBL-COP USF-RAN CUR-SW SLQ-PMO SMA-ANT UES-IQQ SCR-TEM
REC-CBL RAN-SW IQQ-CUR TEM-USF ANT-SCR PMO-SMA SLQ-MAG COP-UES
REC-SLQ SW-UES USF-PMO SMA-TEM MAG-IQQ CBL-RAN SCR-COP CUR-ANT
SLQ-SMA PMO-CBL COP-SW IQQ-REC RAN-SCR ANT-MAG UES-USF TEM-CUR
MAG-CUR COP-PMO REC-SW TEM-CBL SCR-SMA ANT-RAN USF-IQQ SLQ-UES
IQQ-TEM SW-USF CUR-SLQ CBL-SCR PMO-ANT RAN-COP SMA-MAG UES-REC
SLQ-RAN SMA-IQQ ANT-USF CUR-CBL MAG-UES REC-PMO SCR-SW TEM-COP
UES-ANT SCR-PMO USF-REC SW-SMA CBL-IQQ TEM-MAG COP-SLQ RAN-CUR
PMO-UES MAG-CBL REC-RAN ANT-SW SMA-USF SLQ-TEM IQQ-COP CUR-SCR
RAN-MAG UES-SMA SW-PMO USF-CBL IQQ-ANT SCR-SLQ COP-CUR TEM-REC
SMA-RAN REC-COP PMO-IQQ MAG-SCR CBL-UES ANT-TEM CUR-USF SLQ-SW
USF-SCR SW-MAG UES-RAN IQQ-SLQ COP-ANT TEM-PMO CUR-REC CBL-SMA
SW-IQQ RAN-TEM PMO-CUR MAG-USF SCR-UES SLQ-CBL SMA-COP ANT-REC
PMO-RAN TEM-SW CUR-UES REC-SMA COP-MAG IQQ-SCR ANT-CBL USF-SLQ
MAG-PMO SMA-CUR SCR-REC RAN-IQQ SLQ-ANT UES-TEM USF-COP CBL-SW
REC-MAG SW-CUR TEM-SCR ANT-SMA COP-CBL PMO-SLQ RAN-USF IQQ-UES
SW-RAN MAG-SLQ CBL-REC CUR-IQQ USF-TEM SMA-PMO SCR-ANT UES-COP
IQQ-MAG RAN-CBL UES-SW PMO-USF SLQ-REC COP-SCR TEM-SMA ANT-CUR
CUR-TEM SW-COP MAG-ANT SMA-SLQ USF-UES SCR-RAN CBL-PMO REC-IQQ`.trim().split("\n").map(l=>l.split(" ").map(p=>p.split("-")));
/* el fixture que usa el juego: el de la temporada escrita si es la del año, o el sorteo de siempre */
function fixtureDeLiga(clubs,base,anio){
  const T=(TEMP_ACT&&TEMP_ACT.anio===anio&&TEMP_ACT.div[base])?TEMP_ACT:null;
  if(T&&T.div[base].length===clubs.length&&clubs.every(c=>T.div[base].indexOf(c.id)>=0)) return fixtureTemporada(T,base);
  if(base==="2026b"&&anio===2026&&clubs.length===16&&FIXTURE_B_2026[0].every(p=>p.every(id=>clubs.some(c=>c.id===id)))) return FIXTURE_B_2026.map(f=>f.map(p=>p.slice()));
  return fixturesLiga(clubs);
}
/* ---------- qué días se juega ----------
   Antes, la Primera B 2026 y TODA segunda temporada partían el 27 de abril (las fechas de 1991). */
/* Primera B 2026: primer día de cada fecha, de la ficha del torneo (Wikipedia, 23 dic 2026). La 16 se jugó aplazada: va su fin de semana. */
const FECHAS_B_2026="20/2 27/2 6/3 13/3 20/3 27/3 10/4 17/4 25/4 30/4 8/5 16/5 21/5 30/5 5/6 17/7 24/7 31/7 7/8 11/8 15/8 21/8 29/8 4/9 8/9 13/9 10/10 16/10 23/10 30/10".split(" ").map(_tempFecha);
function _tempCorrer(L,anio){
  /* mismo día de la semana y la misma época del año, otro año */
  return L.map(f=>{ const a=new Date(2026,f.m-1,f.d), b=new Date(anio,f.m-1,f.d); let k=(a.getDay()-b.getDay()+7)%7; if(k>3) k-=7; b.setDate(b.getDate()+k);
    return b.getFullYear()===anio?{m:b.getMonth()+1,d:b.getDate()}:{m:f.m,d:f.d}; });
}
function fechasLiga(anio,n,base){
  const real=base==="2026b"?FECHAS_B_2026:((typeof LIGA_CC_2026!=="undefined")?LIGA_CC_2026.map(p=>({m:p.f.m,d:p.f.d})).sort((a,b)=>a.m*100+a.d-b.m*100-b.d):null);
  if(anio<2010||!real||(base!==2026&&base!=="2026b")) return fechasTemporada();
  let L=_tempCorrer(real,anio);
  const T=(TEMP_ACT&&TEMP_ACT.anio===anio)?TEMP_ACT:null, F=T&&T.fechas[base];
  if(F&&F.lista&&F.lista.length>=n) L=F.lista.map(f=>({m:f.m,d:f.d}));
  else if(F&&F.desde){ const a=new Date(anio,L[0].m-1,L[0].d), b=new Date(anio,F.desde.m-1,F.desde.d), k=Math.round((b-a)/86400000); if(Math.abs(k)<=21) L=L.map((f,i)=>{ if(i>4) return f; const x=new Date(anio,f.m-1,f.d); x.setDate(x.getDate()+k); return {m:x.getMonth()+1,d:x.getDate()}; }); }
  return L.length>=n?L.slice(0,n):fechasTemporada();
}

/* ---------- planteles: los del año pasado, con un año más, y las movidas ---------- */
function plantelesTemporada(T){
  if(T._pl) return T._pl;
  const prev=T.prev?plantelesTemporada(temporadaDe(T.prev)):null, out={}, norm=_tempNorm;
  _tempClubes(T.nuevos).forEach(c=>{ const src=prev?prev[c.id]:((typeof PLANTELES_REALES!=="undefined"&&PLANTELES_REALES[c.id])||{})[T.anio-1]; if(src) out[c.id]=src.map(a=>{ const b=a.slice(); b[2]=(b[2]||25)+1; return b; }); });
  const tipico=id=>{ const L=(out[id]||[]).map(a=>a[3]).sort((a,b)=>a-b); return L.length?L[Math.floor(L.length*0.6)]:(((_tempClubes(T.nuevos).find(c=>c.id===id)||{}).fuerza)||55); };
  T.fichajes.forEach(fi=>{
    let fila=null; const n=norm(fi.n);
    if(fi.de&&out[fi.de]){ const i=out[fi.de].findIndex(a=>norm(a[0])===n); if(i>=0) fila=out[fi.de].splice(i,1)[0]; else T.avisos.push({linea:fi.linea, t:fi.n+" no está en el plantel "+(T.anio-1)+" de "+nombreDeClubTemp(fi.de)}); }
    if(!fi.a) return;
    if(!fila){ if(!fi.pos) return; const nv=fi.nivel||tipico(fi.a); fila=[fi.n,fi.pos,fi.edad||26,nv,Math.min(95,nv+(((fi.edad||26)<=23)?8:3)),Math.max(4,Math.round(nv*nv/115)),Math.max(20,Math.round(nv*nv/17)),[]]; }
    if(fi.pos) fila[1]=fi.pos; if(fi.edad) fila[2]=fi.edad; if(fi.nivel) fila[3]=fi.nivel;
    out[fi.a]=out[fi.a]||[]; if(!out[fi.a].some(a=>norm(a[0])===n)) out[fi.a].push(fila);
  });
  return (T._pl=out);
}

/* ---------- poner / sacar: con una partida de esa temporada los datos del juego son los de ese año; con otra, los de siempre ---------- */
function temporadaPoner(T){
  if(TEMP_ACT===(T||null)) return;
  if(_tempAntes){ _tempAntes.forEach(f=>f()); _tempAntes=null; }
  TEMP_ACT=T||null; if(typeof clubMapaTodosReset==="function") clubMapaTodosReset();
  if(!T) return;
  const vuelta=[], C=_tempClubes(T.nuevos), pone=(o,k,v)=>{ const tenia=Object.prototype.hasOwnProperty.call(o,k), a=o[k]; vuelta.push(()=>{ if(tenia) o[k]=a; else delete o[k]; }); o[k]=v; };
  _tempDt0={}; Object.keys(T.dt).forEach(id=>{ if(CLUB_INFO_2026[id]){ _tempDt0[id]=CLUB_INFO_2026[id].dt; pone(CLUB_INFO_2026[id],"dt",T.dt[id]); } });
  Object.keys(T.fuerza).forEach(id=>{ const c=C.find(x=>x.id===id); if(c) pone(c,"fuerza",T.fuerza[id]); });
  Object.keys(T.situacion).forEach(id=>{ const t=T.situacion[id], h=(typeof idClubCanon==="function")?idClubCanon(id,2026):id; if(CLUB_INFO_2026[id]) pone(CLUB_INFO_2026[id],"desc",t);
    if(typeof SITUACION_CLUB==="object") pone(SITUACION_CLUB,id,t); if(typeof HISTORIA_BETA==="object"){ if(!HISTORIA_BETA[h]) pone(HISTORIA_BETA,h,{}); pone(HISTORIA_BETA[h],"actual",""); } });
  const P=plantelesTemporada(T); Object.keys(P).forEach(id=>{ if(!PLANTELES_REALES[id]) PLANTELES_REALES[id]={}; pone(PLANTELES_REALES[id],T.anio,P[id]); });
  _tempAntes=vuelta;
}
/* un club que no existía en el juego: identidad, camiseta, caja e índices, todo aproximado */
function _tempRegistrar(c){
  const ya=CLUBES_NUEVOS.find(x=>x.id===c.id); if(ya) Object.assign(ya,c); else CLUBES_NUEVOS.push(c);
  const c1=c.colores[0], c2=c.colores[1], f=c.fuerza;
  if(typeof CLUB_INFO_2026!=="undefined") CLUB_INFO_2026[c.id]={n:c.n, esc:c.esc, est:c.est, dt:c.dt||"el cuerpo técnico", desc:c.desc||("Club de "+c.ciudad+". Llega al fútbol profesional: todo por armar."), ciudad:c.ciudad, colores:c.colores, fund:c.fund};
  if(typeof IND_BASE_2026!=="undefined") IND_BASE_2026[c.id]={plantel:f,moral:60,hinchada:38,socios:28,cantera:42,estadio:34,prestigio:34,riesgo:46};
  if(typeof CAJA_BASE_2026!=="undefined") CAJA_BASE_2026[c.id]={plata:165,deuda:40};
  if(typeof ESTATUTO_INICIAL!=="undefined") ESTATUTO_INICIAL[c.id]={propiedad:"club_social",modelo:"vendedor",identidad:"regional",barra:"tolerancia",finanzas:"austeridad",anfp:"bloque_chicos"};
  if(typeof PODER_CLUB!=="undefined") PODER_CLUB[c.id]={directorio:48,socios:42,hinchada:48,camarin:52,tecnico:48,prensa:34,anfp:36,sponsors:32,comunidad:62};
  if(typeof CLUB_META!=="undefined") CLUB_META[c.id]={esc:c.esc, ciudad:c.ciudad, colores:c.colores, fund:c.fund};
  if(typeof ESCUDOS_CLUB!=="undefined") ESCUDOS_CLUB[c.id]={c1:c1,c2:c2,txt:c.id};
  if(typeof KITS!=="undefined") KITS[c.id]={local:[c1,c2,c1], visita:[c2,c1,c2], franja:null};
  if(typeof ESTADIOS_DATA!=="undefined") ESTADIOS_DATA[c.id]={nombre:c.est, aforo:c.aforo};
  if(typeof clubMapaTodosReset==="function") clubMapaTodosReset();
}
/* en qué división parte un club esa temporada (null = ese año no juega) */
function tempDivisionDe(T,id){ const d=T&&TEMP_DIVS.find(x=>T.div[x].indexOf(id)>=0); return d===undefined||!T?null:d; }
/* los puntos de partida "2027 · Primera" del selector */
function puntosTemporadas(id){
  return temporadasDisponibles().map(a=>{ const T=temporadaDe(a), d=tempDivisionDe(T,id); return d==null||T.div[2026].length!==16||T.div["2026b"].length!==16?null:{k:"t"+a, tipo:"base", base:d, anio:a, temp:a, etq:a+" · "+TEMP_NOMBRE_DIV[d]}; }).filter(Boolean);
}
function resumenTemporada(T){
  const nom=id=>nombreDeClubTemp(id), L=(d,a)=>T.movidas.filter(m=>m.de===d&&m.a===a).map(m=>nom(m.id));
  const o=[]; const di=(t,x)=>{ if(x.length) o.push(t+": "+x.join(", ")); };
  di("Suben a Primera",L("2026b",2026)); di("Bajan a la B",L(2026,"2026b")); di("Suben a la B",L("2026c","2026b")); di("Bajan a Segunda",L("2026b","2026c"));
  di("Entran a Segunda",L(null,"2026c")); di("Salen del fútbol profesional",T.movidas.filter(m=>m.a==null).map(m=>nom(m.id)));
  di("Libertadores",T.lib.map(nom)); di("Sudamericana",T.sud.map(nom));
  o.push(T.fichajes.length+" movidas de jugadores · "+Object.keys(T.dt).length+" técnicos");
  return o;
}
