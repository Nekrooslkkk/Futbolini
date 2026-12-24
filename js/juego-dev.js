"use strict";
/* Futbolini · 7.9168 · 19 archivos en uno, armado por scripts/juntar.js (mismo código que js/papa-armar.js). NO SE EDITA A MANO: se editan los archivos de js/orden.txt y se corre node scripts/juntar.js */

/* ==== js/dev-esquema.js ==== */
"use strict";
















function _devMapa(nombre){
  try{
    switch(nombre){
      case "CLUB_INFO_2026":   return (typeof CLUB_INFO_2026   !=="undefined")?CLUB_INFO_2026   :null;
      case "CLUB_META":        return (typeof CLUB_META        !=="undefined")?CLUB_META        :null;
      case "IND_BASE_2026":    return (typeof IND_BASE_2026    !=="undefined")?IND_BASE_2026    :null;
      case "CAJA_BASE_2026":   return (typeof CAJA_BASE_2026   !=="undefined")?CAJA_BASE_2026   :null;
      case "ESTATUTO_INICIAL": return (typeof ESTATUTO_INICIAL !=="undefined")?ESTATUTO_INICIAL :null;
      case "PODER_CLUB":       return (typeof PODER_CLUB       !=="undefined")?PODER_CLUB       :null;
      case "SITUACION_CLUB":   return (typeof SITUACION_CLUB   !=="undefined")?SITUACION_CLUB   :null;
      case "HISTORIA_LINEA":   return (typeof HISTORIA_LINEA   !=="undefined")?HISTORIA_LINEA   :null;
      case "EPOCAS_CLUB":      return (typeof EPOCAS_CLUB      !=="undefined")?EPOCAS_CLUB      :null;
      case "ESTADIOS_DATA":    return (typeof ESTADIOS_DATA    !=="undefined")?ESTADIOS_DATA    :null;
      case "ESCUDOS_CLUB":     return (typeof ESCUDOS_CLUB     !=="undefined")?ESCUDOS_CLUB     :null;
      case "ESCUDOS_FOTOS":    return (typeof ESCUDOS_FOTOS    !=="undefined")?ESCUDOS_FOTOS    :null;
      case "PLANTELES_REALES": return (typeof PLANTELES_REALES !=="undefined")?PLANTELES_REALES :null;
      case "LIGAS":            return (typeof LIGAS            !=="undefined")?LIGAS            :null;
      case "ERA":              return (typeof ERA              !=="undefined")?ERA              :null;
      case "DECISIONES":       return (typeof DECISIONES       !=="undefined")?DECISIONES       :null;
    }
  }catch(e){}
  return null;
}
function _devDe(nombre,id){ var m=_devMapa(nombre); return (m&&m[id]!=null)?m[id]:null; }

function _devTxt(v){
  if(typeof v!=="string") return null;
  var t=v.trim();
  if(!t || /^(PEGA_LINK|TODO|—|-)$/i.test(t)) return null;
  return t;
}

function _devNums(o,claves){
  if(!o||typeof o!=="object") return null;
  for(var i=0;i<claves.length;i++){ if(typeof o[claves[i]]!=="number") return null; }
  return o;
}





var DEV_SIN_DATO={
  "SCI.fund":"Fundación no documentada con certeza (2020 vs 2022). No se inventa."
};
if(typeof CLASICOS_AFA_JUSTIFICADOS==="object") Object.assign(DEV_SIN_DATO,CLASICOS_AFA_JUSTIFICADOS);
function devJustificado(id,campo){ return DEV_SIN_DATO[id+"."+campo]||null; }

var IND_CLAVES=["plantel","moral","hinchada","socios","cantera","estadio","prestigio","riesgo"];







var ESQUEMA_CLUB=[
  
  {k:"nombre",   grupo:"identidad", n:"Nombre del club",        req:true, tipo:"texto", donde:"CLUB_INFO_2026[id].n",
   get:function(id){ var o=_devDe("CLUB_INFO_2026",id); return o?_devTxt(o.n):null; },
   set:function(id,v){ _devSet("CLUB_INFO_2026",id,"n",v); try{ if(typeof CLUB_INFO!=="undefined"&&CLUB_INFO[id]) CLUB_INFO[id].n=v; }catch(e){} }},
  {k:"desc",     grupo:"identidad", n:"Descripción (quién es)", req:true, tipo:"parrafo", donde:"CLUB_INFO_2026[id].desc",
   get:function(id){ var o=_devDe("CLUB_INFO_2026",id); return o?_devTxt(o.desc):null; },
   set:function(id,v){ _devSet("CLUB_INFO_2026",id,"desc",v); }},
  {k:"dt",       grupo:"identidad", n:"Técnico",                req:true, tipo:"texto", donde:"CLUB_INFO_2026[id].dt",
   get:function(id){ var o=_devDe("CLUB_INFO_2026",id); var t=o?_devTxt(o.dt):null;
                     return (t&&t!=="el cuerpo técnico")?t:null; },
   set:function(id,v){ _devSet("CLUB_INFO_2026",id,"dt",v); }},
  {k:"ciudad",   grupo:"identidad", n:"Ciudad",                 req:true, tipo:"texto", donde:"CLUB_META[id].ciudad",
   get:function(id){ var o=_devDe("CLUB_META",id); return o?_devTxt(o.ciudad):null; },
   set:function(id,v){ _devSet("CLUB_META",id,"ciudad",v); }},
  {k:"fund",     grupo:"identidad", n:"Año de fundación",       req:true, tipo:"numero", donde:"CLUB_META[id].fund",
   get:function(id){ var o=_devDe("CLUB_META",id); return (o&&typeof o.fund==="number")?o.fund:null; },
   set:function(id,v){ _devSet("CLUB_META",id,"fund",parseInt(v,10)||null); }},
  {k:"colores",  grupo:"identidad", n:"Colores (hex)",          req:true, tipo:"json", donde:"CLUB_META[id].colores",
   get:function(id){ var o=_devDe("CLUB_META",id); return (o&&o.colores&&o.colores.length>=2)?o.colores:null; },
   set:function(id,v){ _devSet("CLUB_META",id,"colores",v); }},

  
  {k:"ind",      grupo:"numeros",   n:"Indicadores (los 8)",    req:true, tipo:"json", donde:"IND_BASE_2026[id]",
   get:function(id){ return _devNums(_devDe("IND_BASE_2026",id), IND_CLAVES); },
   set:function(id,v){ _devPone("IND_BASE_2026",id,v); }},
  {k:"caja",     grupo:"numeros",   n:"Caja (plata y deuda)",   req:true, tipo:"json", donde:"CAJA_BASE_2026[id]",
   get:function(id){ return _devNums(_devDe("CAJA_BASE_2026",id), ["plata","deuda"]); },
   set:function(id,v){ _devPone("CAJA_BASE_2026",id,v); }},
  {k:"estatuto", grupo:"numeros",   n:"Estatuto del club",      req:true, tipo:"json", donde:"ESTATUTO_INICIAL[id]",
   get:function(id){ var o=_devDe("ESTATUTO_INICIAL",id); return (o&&Object.keys(o).length>=4)?o:null; },
   set:function(id,v){ _devPone("ESTATUTO_INICIAL",id,v); }},
  {k:"poder",    grupo:"numeros",   n:"Mapa de poder",          req:true, tipo:"json", donde:"PODER_CLUB[id]",
   get:function(id){ var o=_devDe("PODER_CLUB",id); return (o&&Object.keys(o).length>=5)?o:null; },
   set:function(id,v){ _devPone("PODER_CLUB",id,v); }},

  
  {k:"situacion",grupo:"alma", n:"Situación (por qué juego a esto)", req:true, tipo:"parrafo", donde:"SITUACION_CLUB[id]",
   get:function(id){ return _devTxt(_devDe("SITUACION_CLUB",id)); },
   set:function(id,v){ _devPone("SITUACION_CLUB",id,v); }},
  {k:"historia", grupo:"alma", n:"Línea de historia (hitos)",   req:true, tipo:"json", donde:"HISTORIA_LINEA[id]",
   get:function(id){ var a=_devDe("HISTORIA_LINEA",id); return (a&&a.length)?a:null; },
   set:function(id,v){ _devPone("HISTORIA_LINEA",id,v); }},
  {k:"clasico",  grupo:"alma", n:"Clásico / rival",             req:true, tipo:"lista", donde:"RIVALIDADES_2026 (+ trío grande en partido.js)",
   get:function(id){ var r=devRivalesDe(id); return r.length?r:null; },
   set:function(id,v){ devPonerRivales(id,v); }},
  {k:"gloria",   grupo:"alma", n:"Época dorada (botón oro)",    req:true, tipo:"json", donde:"EPOCAS_CLUB[id] / era base con gloria",
   get:function(id){ var a=_devDe("EPOCAS_CLUB",id); if(a&&a.length) return a;
     

     return GLORIA_ERA_BASE[id]?[{anio:GLORIA_ERA_BASE[id],etq:"era base",eraBase:true}]:null; },
   set:function(id,v){ _devPone("EPOCAS_CLUB",id,v); }},

  
  {k:"estadio",  grupo:"cancha", n:"Estadio (sectores y precios)", req:true, tipo:"json", donde:"ESTADIOS_DATA[id]",
   get:function(id){ var o=_devDe("ESTADIOS_DATA",id);
                     return (o&&o.nombre&&typeof o.aforo==="number"&&o.sectores&&o.sectores.length)?o:null; },
   set:function(id,v){ _devPone("ESTADIOS_DATA",id,v); }},
  {k:"escudo",   grupo:"cancha", n:"Escudo estilizado (colores)", req:true, tipo:"json", donde:"ESCUDOS_CLUB[id]",
   get:function(id){ var o=_devDe("ESCUDOS_CLUB",id); return (o&&o.c1)?o:null; },
   set:function(id,v){ _devPone("ESCUDOS_CLUB",id,v); }},
  {k:"escudoImg",grupo:"cancha", n:"Escudo archivo (svg/png)",  req:false, tipo:"json", donde:"ESCUDOS_FOTOS[id]",
   get:function(id){ var o=_devDe("ESCUDOS_FOTOS",id); return (o&&o.src)?o:null; },
   set:function(id,v){ _devPone("ESCUDOS_FOTOS",id,v); }},
  {k:"decisiones",grupo:"alma", n:"Decisión propia del club",  req:true, tipo:"ro", donde:"DECISIONES (campo .club)",
   get:function(id){ var n=devDecisionesDe(id); return n.length?n:null; }},

  {k:"plantel",  grupo:"cancha", n:"Plantel real documentado",  req:false, tipo:"ro", donde:"PLANTELES_REALES[id]",
   get:function(id){ var o=_devDe("PLANTELES_REALES",id);
                     if(!o) return null; var k=Object.keys(o); return k.length?o:null; }},
];


function _devSet(nombre,id,campo,valor){
  var m=_devMapa(nombre); if(!m) return false;
  if(!m[id]||typeof m[id]!=="object") m[id]={};
  if(valor===null||valor==="") delete m[id][campo]; else m[id][campo]=valor;
  return true;
}
function _devPone(nombre,id,valor){
  var m=_devMapa(nombre); if(!m) return false;
  if(valor===null) delete m[id]; else m[id]=valor;
  return true;
}

function devPonerRivales(id,lista){
  try{
    if(typeof RIVALIDADES_2026==="undefined") return false;
    for(var i=RIVALIDADES_2026.length-1;i>=0;i--){
      var p=RIVALIDADES_2026[i];
      if(p[0]===id||p[1]===id) RIVALIDADES_2026.splice(i,1);
    }
    (lista||[]).forEach(function(r){ if(r&&r!==id) RIVALIDADES_2026.push([id,r]); });
    return true;
  }catch(e){ return false; }
}



var GLORIA_ERA_BASE={ CC:1991 };




var CLASICO_HARDCODE=["CC","UCH","UC"];



function devDecisionesDe(id){
  var out=[];
  try{
    var D=_devMapa("DECISIONES"); if(!D||!D.length) return out;
    D.forEach(function(d){ if(d && d.club===id) out.push(d.id||"?"); });
  }catch(e){}
  return out;
}





function devEsJugable(id){
  try{
    var a=_devMapa("CLUB_INFO_2026"), b=(typeof CLUB_INFO!=="undefined")?CLUB_INFO:null;
    if(a&&a[id]) return true;
    if(b&&b[id]) return true;
  }catch(e){}
  return false;
}


function devRivalesDe(id){
  var out=[];
  if(CLASICO_HARDCODE.indexOf(id)>=0){
    CLASICO_HARDCODE.forEach(function(x){ if(x!==id) out.push(x); });
  }
  try{
    var R=(typeof RIVALIDADES_2026!=="undefined")?RIVALIDADES_2026:null;
    if(!R) return out;
    R.forEach(function(p){
      if(p[0]===id && out.indexOf(p[1])<0) out.push(p[1]);
      else if(p[1]===id && out.indexOf(p[0])<0) out.push(p[0]);
    });
  }catch(e){}
  return out;
}


var ESQUEMA_LIGA=[
  {k:"clubs",   n:"Array de clubes",            req:true, donde:"LIGAS[era]",
   get:function(era){ var L=_devDe("LIGAS",era); return (L&&L.length)?L:null; }},
  {k:"nombre",  n:"Nombre del torneo",          req:true, donde:"ERA[era].n",
   get:function(era){ var o=_devDe("ERA",era); return o?_devTxt(o.n):null; }},
  {k:"desc",    n:"Descripción de la época",    req:true, donde:"ERA[era].desc",
   get:function(era){ var o=_devDe("ERA",era); return o?_devTxt(o.desc):null; }},
  {k:"puntos",  n:"Puntos por victoria",        req:true, donde:"ERA[era].puntosVictoria",
   get:function(era){ var o=_devDe("ERA",era); return (o&&typeof o.puntosVictoria==="number")?o.puntosVictoria:null; }},
  {k:"pais",    n:"País / federación",          req:true, donde:"ERA[era].pais / paisDeEra()",
   get:function(era){ var o=_devDe("ERA",era); var p=o?_devTxt(o.pais):null;
     if(p) return p;
     try{ if(typeof paisDeEra==="function") return _devTxt(paisDeEra(era)); }catch(e){}
     return null; }},
];


var DEV_GRUPOS=[
  {k:"identidad", n:"Identidad", ic:"🪪"},
  {k:"numeros",   n:"Números",   ic:"📊"},
  {k:"alma",      n:"Alma",      ic:"❤️"},
  {k:"cancha",    n:"Cancha y cara", ic:"🏟️"}
];



function aplicarParcheClubes(parche){
  if(!parche||typeof parche!=="object") return 0;
  var n=0;
  Object.keys(parche).forEach(function(id){
    var campos=parche[id]||{};
    Object.keys(campos).forEach(function(k){
      var c=null;
      for(var i=0;i<ESQUEMA_CLUB.length;i++) if(ESQUEMA_CLUB[i].k===k){ c=ESQUEMA_CLUB[i]; break; }
      if(!c||typeof c.set!=="function") return;
      try{ c.set(id, campos[k]); n++; }catch(e){}
    });
  });
  return n;
}



function parsearPegarClub(txt){
  var out={}, lines=String(txt||"").split(/\r?\n/);
  lines.forEach(function(ln){
    var m=String(ln).match(/^\s*([A-Za-zÁÉÍÓÚÑáéíóúñ_]+)\s*[:：]\s*(.+)\s*$/);
    if(!m) return;
    var k=m[1].toLowerCase().replace(/[áà]/g,"a").replace(/[éè]/g,"e").replace(/[íì]/g,"i").replace(/[óò]/g,"o").replace(/[úù]/g,"u");
    var v=m[2].trim();
    if(k==="id"||k==="codigo"||k==="sigla") out.id=v.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);
    else if(k==="nombre"||k==="club") out.nombre=v;
    else if(k==="ciudad") out.ciudad=v;
    else if(k==="fund"||k==="fundacion") out.fund=parseInt(v,10)||null;
    else if(k==="dt"||k==="tecnico") out.dt=v;
    else if(k==="desc"||k==="descripcion") out.desc=v;
    else if(k==="situacion") out.situacion=v;
    else if(k==="liga"||k==="era") out.liga=v;
  });
  return out;
}
function _devLimpiaTxt(s,max){
  if(typeof textoLimpio==="function") return textoLimpio(s,max||400);
  s=String(s==null?"":s).replace(/<[^>]*>/g,"");
  return s.trim().slice(0,max||400);
}
function _devPonerEnLiga(era,id,nombre){
  try{
    era=String(era==null?"2026":era);
    if(typeof LIGAS==="undefined"||!LIGAS[era]) return false;
    var hay=false;
    LIGAS[era].forEach(function(c){
      if(c&&c.id===id){ hay=true; if(nombre) c.n=nombre; }
    });
    if(hay) return true;
    LIGAS[era].push({id:id, n:nombre||id, c:nombre||id, fuerza:55, aforo:8000, est:"Estadio", ciudad:""});
    return true;
  }catch(e){ return false; }
}
function crearClubDesdePegar(txt){
  var d=parsearPegarClub(txt);
  if(!d.id||d.id.length<2) return {ok:false,msg:"Falta el ID (2 a 6 letras, ej. SMO)"};
  d.nombre=_devLimpiaTxt(d.nombre||"",80);
  if(!d.nombre) return {ok:false,msg:"Falta el nombre"};
  var id=d.id;
  _devSet("CLUB_INFO_2026",id,"n",d.nombre);
  if(d.desc) _devSet("CLUB_INFO_2026",id,"desc",_devLimpiaTxt(d.desc,400));
  if(d.dt) _devSet("CLUB_INFO_2026",id,"dt",_devLimpiaTxt(d.dt,80));
  if(d.ciudad) _devSet("CLUB_META",id,"ciudad",_devLimpiaTxt(d.ciudad,80));
  if(d.fund && d.fund>1800 && d.fund<2100) _devSet("CLUB_META",id,"fund",d.fund);
  if(d.situacion) _devPone("SITUACION_CLUB",id,_devLimpiaTxt(d.situacion,500));
  try{ if(typeof CLUB_INFO!=="undefined"&&CLUB_INFO[id]) CLUB_INFO[id].n=d.nombre;
       else if(typeof CLUB_INFO!=="undefined") CLUB_INFO[id]={n:d.nombre}; }catch(e){}
  if(d.liga) _devPonerEnLiga(d.liga,id,d.nombre);
  return {ok:true,id:id,nombre:d.nombre,liga:d.liga||null};
}
function PEGAR_CLUB_EJEMPLO(){
  return "ID: XXX\nnombre: Club de ejemplo\nciudad: Santiago\nfund: 1909\ndt: Cuerpo técnico\nliga: 2026\ndesc: Quién es este club, en una frase.\nsituacion: Por qué el jugador elige dirigir acá.";
}

;
/* ==== js/dev-auditor.js ==== */
"use strict";














var DEV_CLUB_REF="CC";   


function devIdsLiga(era){
  try{
    var L=(typeof LIGAS!=="undefined")?LIGAS[era]:null;
    if(L&&L.length) return L.map(function(c){ return c.id; });
  }catch(e){}
  return [];
}

function devErasLiga(){
  var out=[];
  try{ if(typeof LIGAS==="object") Object.keys(LIGAS).forEach(function(k){ if(devIdsLiga(k).length) out.push(k); }); }catch(e){}
  return out;
}


function auditarClub(id){
  var tiene=[], faltan=[], extra=[], justi=[], reqTot=0, reqOk=0;
  ESQUEMA_CLUB.forEach(function(c){
    var v=null;
    try{ v=c.get(id); }catch(e){ v=null; }
    var hay=(v!=null);
    var motivo=(!hay && typeof devJustificado==="function")?devJustificado(id,c.k):null;
    if(motivo){ justi.push({k:c.k,n:c.n,motivo:motivo}); return; }   
    if(c.req){ reqTot++; if(hay) reqOk++; }
    (hay?(c.req?tiene:extra):faltan).push({k:c.k, n:c.n, grupo:c.grupo, req:!!c.req});
  });
  return {
    id:id,
    pct: reqTot?Math.round(reqOk/reqTot*100):0,
    reqOk:reqOk, reqTot:reqTot,
    tiene:tiene, faltan:faltan, extra:extra, justificados:justi,
    faltanReq: faltan.filter(function(f){ return f.req; })
  };
}


function auditarLiga(era){
  var todos=devIdsLiga(era);
  var jug=todos.filter(function(id){ return typeof devEsJugable!=="function" || devEsJugable(id); });
  var soloRival=todos.filter(function(id){ return jug.indexOf(id)<0; });
  var ids=jug, fichas=ids.map(auditarClub);
  var suma=fichas.reduce(function(s,f){ return s+f.pct; },0);
  
  var cuenta={};
  fichas.forEach(function(f){ f.faltanReq.forEach(function(x){ cuenta[x.k]=(cuenta[x.k]||0)+1; }); });
  var huecos=Object.keys(cuenta).map(function(k){ return {k:k, n:(devCampo(k)||{}).n||k, cuantos:cuenta[k]}; })
    .sort(function(a,b){ return b.cuantos-a.cuantos; });
  return {
    era:era,
    nombre:((typeof ERA!=="undefined"&&ERA[era]&&ERA[era].n)||String(era)),
    clubes:ids.length, soloRival:soloRival,
    pct: ids.length?Math.round(suma/ids.length):0,
    huecos:huecos,
    fichas:fichas.sort(function(a,b){ return a.pct-b.pct; })
  };
}


function auditarTodo(){
  return devErasLiga().map(auditarLiga).sort(function(a,b){ return a.pct-b.pct; });
}


function devCampo(k){
  for(var i=0;i<ESQUEMA_CLUB.length;i++) if(ESQUEMA_CLUB[i].k===k) return ESQUEMA_CLUB[i];
  return null;
}

function devFaltanCampo(k){
  var c=devCampo(k); if(!c) return [];
  var vistos={}, out=[];
  devErasLiga().forEach(function(era){
    devIdsLiga(era).forEach(function(id){
      if(vistos[id]) return; vistos[id]=1;
      var v=null; try{ v=c.get(id); }catch(e){}
      if(v==null) out.push(id);
    });
  });
  return out;
}


function auditarFormato(era){
  var faltan=[], tiene=[];
  ESQUEMA_LIGA.forEach(function(c){
    var v=null; try{ v=c.get(era); }catch(e){}
    (v!=null?tiene:faltan).push({k:c.k, n:c.n});
  });
  return {era:era, pct:Math.round(tiene.length/(tiene.length+faltan.length)*100), tiene:tiene, faltan:faltan};
}


function devInforme(){
  var L=[], todo=auditarTodo();
  L.push("═══ RIGOR DE FUTBOLINI · vara = "+DEV_CLUB_REF+" ═══");
  todo.forEach(function(r){
    L.push("");
    L.push("▸ "+r.nombre+"  ["+r.era+"]  "+r.pct+"%  ("+r.clubes+" clubes)");
    var f=auditarFormato(r.era);
    if(f.faltan.length) L.push("   formato incompleto: "+f.faltan.map(function(x){return x.n;}).join(", "));
    r.huecos.slice(0,6).forEach(function(h){ L.push("   falta "+h.n+" en "+h.cuantos+" clubes"); });
    var peores=r.fichas.slice(0,3).map(function(x){ return x.id+" "+x.pct+"%"; }).join(" · ");
    if(peores) L.push("   peores: "+peores);
    if(r.soloRival.length) L.push("   (fuera del promedio, solo rivales: "+r.soloRival.join(", ")+")");
  });
  return L.join("\n");
}

;
/* ==== js/dev-editor.js ==== */
"use strict";
















(function(){
  
  window.pintarAccesoEditor=function(host){ try{ _pintarAccesoEditor(host); }catch(e){ console.error("editor:",e); } };

  var LLAVE_PARCHE="futbolini_dev_parche";
  var TAB="rigor", CLUB_SEL=null, LIGA_SEL=null;

  
  function parcheLeer(){
    try{ var s=localStorage.getItem(LLAVE_PARCHE); return s?JSON.parse(s):{}; }catch(e){ return {}; }
  }
  function parcheGuardar(p){
    try{ localStorage.setItem(LLAVE_PARCHE, JSON.stringify(p)); return true; }catch(e){ return false; }
  }
  function parcheSet(id,campo,valor){
    var p=parcheLeer(); if(!p[id]) p[id]={};
    p[id][campo]=valor; parcheGuardar(p); return p;
  }
  function parcheBorrar(){ try{ localStorage.removeItem(LLAVE_PARCHE); }catch(e){} }
  function parcheCuenta(){
    var p=parcheLeer(), n=0;
    Object.keys(p).forEach(function(id){ n+=Object.keys(p[id]||{}).length; });
    return n;
  }
  
  try{
    var p0=parcheLeer();
    if(Object.keys(p0).length && typeof aplicarParcheClubes==="function") aplicarParcheClubes(p0);
  }catch(e){}

  
  function _pintarAccesoEditor(host){
    if(typeof devOn!=="function" || !devOn()) return;
    var v=host||document.getElementById("vista"); if(!v) return;
    if(v.querySelector(".dev-editor-acceso")) return;
    var p=panel("Editor de contenido","🧱","agua");
    p.classList.add("dev-editor-acceso");
    p.cuerpo.appendChild(el("p","mini",
      "Edita clubes, ligas y datos sin tocar archivos. Mide el <b>rigor</b> de cada club contra Colo-Colo y te dice qué falta. Lo editado queda como parche y se exporta a un .js."));
    var n=parcheCuenta();
    if(n) p.cuerpo.appendChild(el("p","mini","Tienes <b>"+n+"</b> campo(s) editados sin exportar."));
    var b=el("button","btn-aqua ancho verde","🧱 Abrir editor");
    b.onclick=function(){ abrirEditorContenido(); };
    p.cuerpo.appendChild(b);
    v.appendChild(p);
  }

  
  function barraPct(pct){
    var c = pct>=95?"#2fa84f" : pct>=75?"#d68a1f" : "#c0392b";
    return '<div class="dev-barra"><i style="width:'+pct+'%;background:'+c+'"></i></div>';
  }
  function chip(txt,cls){ return el("span","dev-chip"+(cls?" "+cls:""),txt); }

  
  function abrirEditorContenido(){
    modal(function(box){
      box.classList.add("dev-editor");
      box.appendChild(el("div","cab",'<span class="ic">🧱</span><span>Editor de contenido · Futbolini</span>'));
      var c=el("div","cuerpo"); box.appendChild(c);

      var tabs=el("div","fichas dev-tabs");
      [["rigor","📏 Rigor"],["club","🏟️ Club"],["nuevo","➕ Nuevo"],["liga","🏆 Liga"],["temporada","📅 Temporada"],["alma","📚 Alma"],["doctor","🩺 Doctor"],["exportar","💾 Exportar"]].forEach(function(t){
        var b=el("button","ficha",t[1]);
        b.setAttribute("aria-pressed",TAB===t[0]?"true":"false");
        b.onclick=function(){ TAB=t[0]; pintar(); };
        tabs.appendChild(b);
      });

      var cont=el("div","dev-cont");
      function pintar(){
        c.innerHTML=""; c.appendChild(tabs);
        Array.prototype.forEach.call(tabs.children,function(b,i){
          b.setAttribute("aria-pressed",["rigor","club","nuevo","liga","temporada","alma","doctor","exportar"][i]===TAB?"true":"false");
        });
        cont.innerHTML=""; c.appendChild(cont);
        if(TAB==="rigor") pintarRigor(cont,pintar);
        else if(TAB==="club") pintarClub(cont,pintar);
        else if(TAB==="nuevo") pintarNuevo(cont,pintar);
        else if(TAB==="liga") pintarLiga(cont,pintar);
        else if(TAB==="temporada"){ if(typeof devPintarTemporada==="function") devPintarTemporada(cont); else cont.appendChild(el("p","mini","El editor de temporadas no cargó.")); }
        else if(TAB==="alma"){ if(typeof devPintarCobertura==="function") devPintarCobertura(cont); else cont.appendChild(el("p","mini","Analizador de contenido no cargó.")); }
        else if(TAB==="doctor"){ if(typeof devPintarDoctor==="function") devPintarDoctor(cont); else cont.appendChild(el("p","mini","Doctor no cargó.")); }
        else pintarExportar(cont,pintar);
        var x=el("button","btn-aqua ancho","Cerrar"); x.style.marginTop="10px";
        x.onclick=cerrarModal; c.appendChild(x);
      }
      pintar();
    },{clase:"ancho"});
  }

  
  function pintarRigor(cont,repintar){
    cont.appendChild(el("p","mini",
      "Cada club se mide contra <b>"+DEV_CLUB_REF+"</b>: si tiene los mismos campos llenos, va 100%. "+
      "Los datos que <i>a propósito</i> no existen (sin fuente) no cuentan en contra."));
    var busca=el("input","dev-in"); busca.type="search"; busca.placeholder="Filtrar por nombre o ID…"; busca.style.margin="6px 0";
    var solo=el("label","mini"); var chk=el("input"); chk.type="checkbox";
    solo.appendChild(chk); solo.appendChild(document.createTextNode(" solo los que no llegan a 100%"));
    var host=el("div");
    function dibujar(){
      host.innerHTML="";
      var q=(busca.value||"").toLowerCase().trim();
      var todo=auditarTodo();
      todo.forEach(function(r){
        var p=el("div","dev-liga");
        var cab=el("div","dev-liga-cab");
        var tit=el("b"); tit.textContent=r.nombre||"";
        var mini=el("span","mini"); mini.textContent=" ["+r.era+"] · "+r.clubes+" clubes";
        var pct=el("b","dev-pct"); pct.textContent=r.pct+"%";
        cab.appendChild(tit); cab.appendChild(mini); cab.appendChild(pct);
        p.appendChild(cab);
        p.appendChild(el("div",null,barraPct(r.pct)));
        var grid=el("div","dev-grid");
        r.fichas.forEach(function(f){
          if(chk.checked && f.pct>=100) return;
          var nom=_nombreDe(f.id)||"";
          if(q && (f.id+" "+nom).toLowerCase().indexOf(q)<0) return;
          var b=el("button","dev-club"+(f.pct>=100?" ok":(f.pct>=75?" medio":" mal")));
          var ib=el("b"); ib.textContent=f.id; b.appendChild(ib);
          var sp=el("span"); sp.textContent=f.pct+"%"; b.appendChild(sp);
          b.title=nom+(f.faltanReq.length?(" · Falta: "+f.faltanReq.map(function(x){return x.n;}).join(", ")):" · Completo");
          b.onclick=function(){ CLUB_SEL=f.id; TAB="club"; repintar(); };
          grid.appendChild(b);
        });
        if(!grid.children.length) return;
        p.appendChild(grid);
        host.appendChild(p);
      });
    }
    busca.oninput=dibujar; chk.onchange=dibujar;
    cont.appendChild(busca); cont.appendChild(solo); cont.appendChild(host); dibujar();
  }

  
  function pintarClub(cont,repintar){
    
    var sel=el("select","dev-select");
    var vistos={};
    devErasLiga().forEach(function(era){
      var og=document.createElement("optgroup");
      og.label=((typeof ERA!=="undefined"&&ERA[era]&&ERA[era].n)||era)+" ["+era+"]";
      devIdsLiga(era).forEach(function(id){
        if(vistos[id]) return; vistos[id]=1;
        var o=document.createElement("option"); o.value=id;
        var a=auditarClub(id);
        o.textContent=id+" · "+((_nombreDe(id))||"")+"  ("+a.pct+"%)";
        og.appendChild(o);
      });
      if(og.children.length) sel.appendChild(og);
    });
    try{
      var idsP=Object.keys(parcheLeer()||{});
      var ogP=document.createElement("optgroup"); ogP.label="Parche (nuevos / editados)";
      idsP.forEach(function(id){
        if(vistos[id]) return; vistos[id]=1;
        var o=document.createElement("option"); o.value=id;
        o.textContent=id+" · "+((_nombreDe(id))||"(nuevo)")+"  (parche)";
        ogP.appendChild(o);
      });
      if(ogP.children.length) sel.appendChild(ogP);
    }catch(e){}
    if(!CLUB_SEL) CLUB_SEL=sel.value||"CC";
    sel.value=CLUB_SEL;
    sel.onchange=function(){ CLUB_SEL=sel.value; repintar(); };
    var busca=el("input","dev-in"); busca.type="search"; busca.placeholder="Buscar en el selector…";
    busca.style.marginBottom="6px";
    busca.oninput=function(){
      var q=(busca.value||"").toLowerCase();
      Array.prototype.forEach.call(sel.querySelectorAll("option"),function(o){
        o.hidden=!!q && (o.textContent||"").toLowerCase().indexOf(q)<0;
      });
    };
    var nav=el("div","dev-acc");
    nav.style.margin="4px 0 8px";
    function mover(delta){
      var ops=sel.querySelectorAll("option:not([hidden])");
      var idx=-1;
      for(var i=0;i<ops.length;i++) if(ops[i].value===sel.value){ idx=i; break; }
      var n=ops[(idx+delta+ops.length)%ops.length];
      if(n){ sel.value=n.value; CLUB_SEL=n.value; repintar(); }
    }
    var bp=el("button","btn-aqua chico gris","← Anterior"); bp.onclick=function(){ mover(-1); };
    var bn=el("button","btn-aqua chico gris","Siguiente →"); bn.onclick=function(){ mover(1); };
    nav.appendChild(bp); nav.appendChild(bn);
    nav.appendChild(el("span","mini","  Alt+← / Alt+→"));
    cont.appendChild(busca);
    cont.appendChild(sel);
    cont.appendChild(nav);
    if(!cont._navKeys){
      cont._navKeys=true;
      var host=cont.closest(".dev-editor")||document;
      host.addEventListener("keydown", function(ev){
        if(!ev.altKey) return;
        if(ev.key==="ArrowLeft"){ ev.preventDefault(); mover(-1); }
        if(ev.key==="ArrowRight"){ ev.preventDefault(); mover(1); }
      });
    }

    var a=auditarClub(CLUB_SEL);
    var cab=el("div","dev-club-cab");
    var nb=el("b"); nb.textContent=_nombreDe(CLUB_SEL)||CLUB_SEL;
    var idsp=el("span","mini"); idsp.textContent=" "+CLUB_SEL+" ";
    var pct=el("b","dev-pct"); pct.textContent=a.pct+"%";
    cab.appendChild(nb); cab.appendChild(idsp); cab.appendChild(pct);
    cab.appendChild(el("div",null,barraPct(a.pct)));
    cont.appendChild(cab);
    if(a.faltanReq && a.faltanReq.length){
      var jump=el("p","mini"); jump.appendChild(document.createTextNode("Falta: "));
      a.faltanReq.forEach(function(x,i){
        var s=el("button","btn-aqua chico gris"); s.textContent=x.n||x.k||"?"; s.style.margin="0 4px 4px 0";
        s.onclick=function(){
          var labs=cont.querySelectorAll(".dev-lab b");
          for(var j=0;j<labs.length;j++){
            if((labs[j].textContent||"")=== (x.n||"")){
              var wrap=labs[j].closest(".dev-campo"); if(wrap) wrap.scrollIntoView({block:"center"});
              var inp=wrap && wrap.querySelector("input,textarea"); if(inp) inp.focus();
              break;
            }
          }
        };
        jump.appendChild(s);
      });
      cont.appendChild(jump);
    }
    if(a.justificados&&a.justificados.length){
      a.justificados.forEach(function(j){
        cont.appendChild(el("p","mini dev-justi","🤍 <b>"+j.n+"</b> no se llena a propósito: "+j.motivo));
      });
    }

    DEV_GRUPOS.forEach(function(g){
      var campos=ESQUEMA_CLUB.filter(function(x){ return x.grupo===g.k; });
      if(!campos.length) return;
      cont.appendChild(el("h3","sub",g.ic+" "+g.n));
      campos.forEach(function(campo){ cont.appendChild(_filaCampo(campo,CLUB_SEL,repintar)); });
    });
  }

  function _nombreDe(id){
    try{
      if(typeof CLUB_INFO_2026!=="undefined" && CLUB_INFO_2026[id] && CLUB_INFO_2026[id].n) return CLUB_INFO_2026[id].n;
      if(typeof CLUB_INFO!=="undefined" && CLUB_INFO[id] && CLUB_INFO[id].n) return CLUB_INFO[id].n;
    }catch(e){}
    return null;
  }

  
  function _filaCampo(campo,id,repintar){
    var val=null; try{ val=campo.get(id); }catch(e){}
    var fila=el("div","dev-campo"+(val==null&&campo.req?" falta":""));
    var lab=el("label","dev-lab");
    lab.innerHTML="<b>"+campo.n+"</b> <span class='mini'>"+campo.donde+"</span>"+(val==null&&campo.req?" <span class='dev-falta'>falta</span>":"");
    fila.appendChild(lab);

    if(campo.tipo==="ro" || typeof campo.set!=="function"){
      fila.appendChild(el("div","mini dev-ro", val==null?"—":"(solo lectura) "+_resumen(val)));
      return fila;
    }
    var entrada, esJson=(campo.tipo==="json"||campo.tipo==="lista");
    if(esJson){
      entrada=el("textarea","dev-ta");
      entrada.rows=(campo.tipo==="lista")?2:5;
      entrada.value = val==null?"":JSON.stringify(val,null,1);
      entrada.placeholder = campo.tipo==="lista"?'["UCH","UC"]':"{ }";
    }else if(campo.tipo==="parrafo"){
      entrada=el("textarea","dev-ta"); entrada.rows=3; entrada.value=val==null?"":String(val);
    }else{
      entrada=el("input","dev-in");
      entrada.type=(campo.tipo==="numero")?"number":"text";
      entrada.value=val==null?"":String(val);
    }
    fila.appendChild(entrada);

    var acc=el("div","dev-acc");
    if(esJson && !String(entrada.value||"").trim()){
      var bp=el("button","btn-aqua chico gris","Plantilla");
      bp.onclick=function(){
        if(campo.k==="ind") entrada.value=JSON.stringify({plantel:50,moral:50,hinchada:50,socios:40,cantera:45,estadio:45,prestigio:40,riesgo:50},null,1);
        else if(campo.k==="caja") entrada.value=JSON.stringify({plata:80,deuda:40},null,1);
        else if(campo.k==="colores") entrada.value='["#111111","#ffffff"]';
        else if(campo.tipo==="lista") entrada.value='["CC"]';
        else entrada.value="{ }";
        entrada.focus();
      };
      acc.appendChild(bp);
    }
    var bg=el("button","btn-aqua chico verde","Guardar");
    var msg=el("span","mini dev-msg","");
    bg.onclick=function(){
      var nuevo;
      if(esJson){
        var t=entrada.value.trim();
        if(!t){ nuevo=null; }
        else {
          try{ nuevo=JSON.parse(t); }
          catch(err){ msg.textContent="❌ JSON inválido: "+err.message; msg.className="mini dev-msg mal"; return; }
        }
      }else if(campo.tipo==="numero"){
        if(!String(entrada.value).trim()){ nuevo=null; }
        else { nuevo=parseInt(entrada.value,10); if(isNaN(nuevo)){ msg.textContent="❌ no es número"; return; } }
      }else{
        nuevo=entrada.value.trim();
        if(!nuevo) nuevo=null;
      }
      try{ campo.set(id,nuevo); }catch(err){ msg.textContent="❌ "+err.message; return; }
      parcheSet(id,campo.k,nuevo);
      msg.textContent="✅ guardado (parche)"; msg.className="mini dev-msg bien";
      if(typeof aviso==="function") aviso("Guardado: "+campo.n+" de "+id);
      setTimeout(repintar,350);
    };
    acc.appendChild(bg); acc.appendChild(msg);
    fila.appendChild(acc);
    entrada.addEventListener("input", function(){ entrada.dataset.dirty="1"; });
    entrada.addEventListener("blur", function(){
      if(entrada.dataset.dirty==="1"){ entrada.dataset.dirty=""; bg.click(); }
    });
    return fila;
  }
  function _resumen(v){
    try{
      if(Array.isArray(v)) return v.length+" entrada(s)";
      if(typeof v==="object") return Object.keys(v).join(", ").slice(0,80);
      return String(v).slice(0,80);
    }catch(e){ return "—"; }
  }

  
  function pintarNuevo(cont,repintar){
    cont.appendChild(el("p","mini","Crea o <b>mejora</b> un club. Si el ID ya existe, se actualiza (no se duplica). Si cambia el nombre, también se espeja en la ficha 1991. El HTML se recorta. Si pones liga, el club aparece en el selector."));
    var grid=el("div","pegar-grid");
    function campo(lbl,ph,cls){
      var lab=el("label"); lab.textContent=lbl;
      var i=el("input","dev-in"); i.placeholder=ph||""; if(cls) lab.className=cls;
      lab.appendChild(i); grid.appendChild(lab); return i;
    }
    var iId=campo("ID (2-6 letras)","SMO");
    var iNom=campo("Nombre","Club de ejemplo");
    var iCiu=campo("Ciudad","Santiago");
    var iFund=campo("Fundación","1909"); iFund.type="number";
    var iDt=campo("DT","Cuerpo técnico");
    var iLiga=campo("Liga (2026, 2026b, 2026c, 1991, arg2026…)","2026");
    iLiga.value="2026";
    var labD=el("label","span2"); labD.textContent="Descripción";
    var iDesc=el("textarea","dev-ta"); iDesc.rows=2; iDesc.placeholder="Quién es este club, en una frase.";
    labD.appendChild(iDesc); grid.appendChild(labD);
    var labS=el("label","span2"); labS.textContent="Situación (por qué dirigir acá)";
    var iSit=el("textarea","dev-ta"); iSit.rows=2; iSit.placeholder="Por qué el jugador elige este club.";
    labS.appendChild(iSit); grid.appendChild(labS);
    cont.appendChild(grid);

    var det=el("details","pegar-adv");
    var sum=el("summary"); sum.textContent="O pega un bloque de texto (PEGAR)";
    det.appendChild(sum);
    var ta=el("textarea","dev-ta"); ta.rows=8;
    ta.value=(typeof PEGAR_CLUB_EJEMPLO==="function")?PEGAR_CLUB_EJEMPLO():"ID: XXX\nnombre: Club de ejemplo";
    det.appendChild(ta);
    det.appendChild(el("p","mini","Formato: ID / nombre / ciudad / fund / dt / liga / desc / situacion. Una clave por línea."));
    cont.appendChild(det);

    var msg=el("p","mini","");
    var bg=el("button","btn-aqua ancho verde","Crear / mejorar club");
    bg.style.marginTop="8px";
    function bloqueDeForm(){
      var id=(iId.value||"").trim(), nom=(iNom.value||"").trim();
      if(!id&&!nom) return ta.value;
      return "ID: "+id+"\nnombre: "+nom+"\nciudad: "+(iCiu.value||"")+"\nfund: "+(iFund.value||"")+"\ndt: "+(iDt.value||"")+"\nliga: "+(iLiga.value||"")+"\ndesc: "+(iDesc.value||"")+"\nsituacion: "+(iSit.value||"");
    }
    bg.onclick=function(){
      if(typeof crearClubDesdePegar!=="function"){ msg.textContent="Motor de PEGAR no cargó"; return; }
      var r=crearClubDesdePegar(bloqueDeForm());
      if(!r.ok){ msg.textContent="❌ "+r.msg; msg.className="mini dev-msg mal"; return; }
      var p=(typeof parsearPegarClub==="function")?parsearPegarClub(bloqueDeForm()):{};
      if(p.nombre) parcheSet(r.id,"nombre",p.nombre);
      if(p.desc) parcheSet(r.id,"desc",p.desc);
      if(p.dt) parcheSet(r.id,"dt",p.dt);
      if(p.ciudad) parcheSet(r.id,"ciudad",p.ciudad);
      if(p.fund) parcheSet(r.id,"fund",p.fund);
      if(p.situacion) parcheSet(r.id,"situacion",p.situacion);
      msg.textContent="✅ "+r.id+" · "+r.nombre+(r.liga?" · liga "+r.liga:"")+" — abre en Club para números, historia y clásico.";
      msg.className="mini dev-msg bien";
      CLUB_SEL=r.id;
      if(typeof aviso==="function") aviso("Club "+r.id+" listo. Sigue en la pestaña Club.");
      TAB="club"; setTimeout(repintar,280);
    };
    var ir=el("button","btn-aqua chico","Abrir en Club →"); ir.style.marginTop="6px";
    ir.onclick=function(){ TAB="club"; repintar(); };
    cont.appendChild(bg); cont.appendChild(ir); cont.appendChild(msg);
    cont.appendChild(el("p","mini","Plantel y decisiones propias siguen en los .js (no se inventan acá). Segunda 2026 = cantera."));
  }

  
  function pintarLiga(cont,repintar){
    cont.appendChild(el("p","mini","Estado del <b>formato</b> de cada torneo (no de sus clubes)."));
    devErasLiga().forEach(function(era){
      var f=auditarFormato(era), r=auditarLiga(era);
      var d=el("div","dev-liga");
      d.innerHTML="<div class='dev-liga-cab'><b>"+r.nombre+"</b> <span class='mini'>["+era+"]</span><b class='dev-pct'>"+f.pct+"%</b></div>"+barraPct(f.pct);
      var ul=el("div","mini");
      f.tiene.forEach(function(x){ ul.appendChild(chip("✓ "+x.n,"ok")); });
      f.faltan.forEach(function(x){ ul.appendChild(chip("✗ "+x.n,"mal")); });
      d.appendChild(ul);
      d.appendChild(el("p","mini","Clubes de este torneo: <b>"+r.pct+"%</b> de rigor promedio."));
      cont.appendChild(d);
    });
    _pintarLigaNueva(cont);
  }

  


  function _pintarLigaNueva(cont){
    var wrap=el("div","dev-liga-nueva");
    wrap.appendChild(el("h3","dev-h3","➕ Liga nueva — generar .js"));
    wrap.appendChild(el("p","mini","Copia el formato de una liga existente. Llenás nombre, clave de época y los clubes; el motor deriva fuerza→indicadores, caja, estatuto y poder. Un club por línea: <code>ID | Nombre | Ciudad | fuerza(30-90) | aforo | Estadio</code>."));
    var grid=el("div","pegar-grid");
    function campo(lbl,ph,val,span){
      var lab=el("label"); if(span) lab.className="span2"; lab.textContent=lbl;
      var i=el("input","dev-in"); i.placeholder=ph||""; if(val!=null) i.value=val;
      lab.appendChild(i); grid.appendChild(lab); return i;
    }
    var iNom=campo("Nombre de la liga","Superliga Danesa");
    var iEra=campo("Clave de época (única)","din2026");
    
    var labB=el("label"); labB.textContent="Época base (hereda reglas)";
    var selB=el("select","dev-select");
    ["2026","2026b","2026c","1991","2006","arg2026"].forEach(function(k){
      var o=document.createElement("option"); o.value=k; o.textContent=k; selB.appendChild(o);
    });
    labB.appendChild(selB); grid.appendChild(labB);
    var iPais=campo("País (federación: chile, argentina…)","dinamarca");
    var iPts=campo("Puntos por victoria","3"); iPts.type="number"; iPts.value="3";
    wrap.appendChild(grid);

    var labC=el("label","span2"); labC.textContent="Clubes (uno por línea)";
    var taC=el("textarea","dev-ta"); taC.rows=6;
    taC.placeholder="FCK | FC København | Copenhague | 78 | 38000 | Parken\nBIF | Brøndby IF | Brøndby | 72 | 28000 | Brøndby Stadion";
    labC.appendChild(taC); wrap.appendChild(labC);

    

    var labR=el("label","mini"); labR.style.display="flex"; labR.style.gap="6px"; labR.style.alignItems="center"; labR.style.margin="4px 0";
    var chkR=el("input"); chkR.type="checkbox"; chkR.checked=true;
    labR.appendChild(chkR); labR.appendChild(document.createTextNode(" Clonar a rigor Colo-Colo (cada club al 100%, aplicado en vivo)"));
    wrap.appendChild(labR);

    var acc=el("div","dev-acc");
    var bGen=el("button","btn-aqua chico verde","⚙ Generar .js");
    var bCop=el("button","btn-aqua chico","📋 Copiar"); bCop.disabled=true;
    var bDes=el("button","btn-aqua chico","⬇ Descargar .js"); bDes.disabled=true;
    acc.appendChild(bGen); acc.appendChild(bCop); acc.appendChild(bDes);
    wrap.appendChild(acc);
    var msg=el("p","mini dev-msg","");
    var salida=el("textarea","dev-ta"); salida.rows=12; salida.readOnly=true; salida.style.display="none";
    wrap.appendChild(msg); wrap.appendChild(salida);
    cont.appendChild(wrap);

    bGen.onclick=function(){
      var meta={
        nombre:_lp(iNom.value,60), eraKey:_claveEra(iEra.value),
        baseEra:selB.value, pais:_lp(iPais.value,24).toLowerCase().replace(/[^a-z]/g,""),
        pts:Math.max(1,Math.min(3,parseInt(iPts.value,10)||3))
      };
      if(!meta.eraKey){ msg.textContent="❌ Falta la clave de época (solo letras/números, ej: din2026)."; msg.className="mini dev-msg mal"; return; }
      var clubs=_parseClubesLiga(taC.value);
      if(!clubs.length){ msg.textContent="❌ No leí ningún club válido. Formato: ID | Nombre | Ciudad | fuerza | aforo | Estadio."; msg.className="mini dev-msg mal"; return; }
      var txt=_scaffoldLiga(meta,clubs);
      var extra="";
      if(chkR.checked && typeof devClonarLigaRigor==="function"){
        var r=devClonarLigaRigor(clubs,meta);
        if(r&&r.ok){
          
          if(typeof devExportarLigaRigor==="function"){ var full=devExportarLigaRigor(clubs,meta); if(full) txt=full; }
          extra=" · 🟢 Clonada a rigor Colo-Colo: liga al "+(r.pct!=null?r.pct+"%":"100%")+". El .js de abajo YA trae todo el rigor (persistente). Datos duros marcados 'por documentar'.";
          CLUB_SEL=clubs[0].id;
        }
      }
      salida.value=txt; salida.style.display="block";
      bCop.disabled=false; bDes.disabled=false;
      msg.textContent="✅ Liga "+meta.eraKey+" con "+clubs.length+" club(es). Guarda el .js en js/, agrégalo a index.html DESPUÉS de liga-registrar.js."+extra;
      msg.className="mini dev-msg bien";
    };
    bCop.onclick=function(){ try{ salida.select(); document.execCommand("copy"); if(typeof aviso==="function") aviso("Copiado"); }catch(e){ if(typeof aviso==="function") aviso("Cópialo a mano (Ctrl+C)"); } };
    bDes.onclick=function(){
      try{
        var blob=new Blob([salida.value],{type:"text/javascript"});
        var a=document.createElement("a"); a.href=URL.createObjectURL(blob);
        a.download="data-liga-"+(_claveEra(iEra.value)||"nueva")+".js";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
      }catch(e){ if(typeof aviso==="function") aviso("No se pudo descargar; copia el texto"); }
    };
  }
  
  function _lp(s,max){ return (typeof textoLimpio==="function")?textoLimpio(s,max):String(s==null?"":s).replace(/<[^>]*>/g,"").trim().slice(0,max||80); }
  function _claveEra(s){ return String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,16); }
  function _parseClubesLiga(txt){
    var out=[];
    String(txt||"").split(/\n+/).forEach(function(ln){
      ln=ln.trim(); if(!ln) return;
      var p=ln.split("|").map(function(x){ return x.trim(); });
      var id=String(p[0]||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);
      var nom=_lp(p[1],48);
      if(!id||!nom) return;
      var fuerza=Math.max(30,Math.min(90,parseInt(p[3],10)||55));
      var aforo=Math.max(0,parseInt((p[4]||"").replace(/[^0-9]/g,""),10)||0);
      out.push({ id:id, n:nom, c:_lp(p[2],32)||nom, fuerza:fuerza, aforo:aforo,
                 est:_lp(p[5],48)||("Estadio de "+(_lp(p[2],32)||nom)), ciudad:_lp(p[2],32)||"" });
    });
    return out;
  }
  function _jsStr(s){ return '"'+String(s==null?"":s).replace(/\\/g,"\\\\").replace(/"/g,'\\"')+'"'; }
  function _scaffoldLiga(meta,clubs){
    var fecha=new Date().toISOString().slice(0,10);
    var varName="LIGA_"+meta.eraKey.toUpperCase().replace(/[^A-Z0-9]/g,"_");
    var lineas=clubs.map(function(c){
      return "  { id:"+_jsStr(c.id)+", n:"+_jsStr(c.n)+", c:"+_jsStr(c.c)+", fuerza:"+c.fuerza+
             ", aforo:"+c.aforo+", est:"+_jsStr(c.est)+", ciudad:"+_jsStr(c.ciudad)+", z:\"—\" }";
    }).join(",\n");
    return '"use strict";\n'+
      '/* ============================================================\n'+
      '   FUTBOLINI · data-liga-'+meta.eraKey+'.js\n'+
      '   Liga generada por el Editor de contenido el '+fecha+'.\n'+
      '   Cargar en index.html DESPUÉS de liga-registrar.js.\n'+
      '   El motor deriva indicadores, caja, estatuto y poder de la fuerza (0-90).\n'+
      '   INTEGRIDAD: pon nombres/estadios REALES y documentados; nada inventado como real.\n'+
      '   ============================================================ */\n'+
      'var '+varName+'=[\n'+lineas+'\n];\n'+
      'if(typeof registrarLiga==="function"){\n'+
      '  registrarLiga({\n'+
      '    eraKey:'+_jsStr(meta.eraKey)+',\n'+
      '    clubs:'+varName+',\n'+
      '    baseEra:'+_jsStr(meta.baseEra)+',\n'+
      '    nombre:'+_jsStr(meta.nombre||("Liga "+meta.eraKey))+',\n'+
      '    era:{ n:'+_jsStr(meta.nombre||meta.eraKey)+(meta.pais?', pais:'+_jsStr(meta.pais):'')+', puntosVictoria:'+meta.pts+' }\n'+
      '  });\n'+
      '}\n';
  }

  
  function pintarExportar(cont,repintar){
    var p=parcheLeer(), n=parcheCuenta();
    cont.appendChild(el("p","mini",
      "Lo editado vive en tu navegador. Para hacerlo <b>permanente</b>: copia este archivo, guárdalo como "+
      "<code>js/data-parche-dev.js</code> y agrégalo al final de <code>index.html</code>. Ahí queda en git."));
    if(!n){ cont.appendChild(el("div","resul mitad","Todavía no editaste nada.")); return; }
    cont.appendChild(el("p","mini","<b>"+n+"</b> campo(s) en "+Object.keys(p).length+" club(es)."));
    var txt=_generarArchivo(p);
    var ta=el("textarea","dev-ta"); ta.rows=14; ta.value=txt; ta.readOnly=true;
    cont.appendChild(ta);
    var acc=el("div","dev-acc");
    var bc=el("button","btn-aqua chico verde","📋 Copiar");
    bc.onclick=function(){
      try{ ta.select(); document.execCommand("copy"); aviso("Copiado"); }
      catch(e){ aviso("Cópialo a mano (Ctrl+C)"); }
    };
    var bd=el("button","btn-aqua chico","⬇ Descargar .js");
    bd.onclick=function(){
      try{
        var blob=new Blob([txt],{type:"text/javascript"});
        var a=document.createElement("a");
        a.href=URL.createObjectURL(blob); a.download="data-parche-dev.js";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
      }catch(e){ aviso("No se pudo descargar; copia el texto"); }
    };
    var bx=el("button","btn-aqua chico rojo","🗑 Borrar parche");
    bx.onclick=function(){
      if(!confirm("¿Borrar TODO lo editado? (se recarga para volver a los datos originales)")) return;
      parcheBorrar(); aviso("Parche borrado"); try{ location.reload(); }catch(e){ repintar(); }
    };
    acc.appendChild(bc); acc.appendChild(bd); acc.appendChild(bx);
    cont.appendChild(acc);
  }

  function _generarArchivo(p){
    var fecha=new Date().toISOString().slice(0,10);
    return '"use strict";\n'+
      '/* ============================================================\n'+
      '   FUTBOLINI · data-parche-dev.js\n'+
      '   Generado por el Editor de contenido el '+fecha+'.\n'+
      '   Cargar DESPUÉS de dev-esquema.js (que trae aplicarParcheClubes).\n'+
      '   Cada clave es un club; cada campo, uno del ESQUEMA_CLUB.\n'+
      '   ============================================================ */\n'+
      'var DEV_PARCHE_GUARDADO='+JSON.stringify(p,null,2)+';\n'+
      '(function(){\n'+
      '  if(typeof aplicarParcheClubes==="function") aplicarParcheClubes(DEV_PARCHE_GUARDADO);\n'+
      '})();\n';
  }

  
  window.abrirEditorContenido=abrirEditorContenido;
})();

;
/* ==== js/dev-clonar.js ==== */
"use strict";



















(function(){

  
  function _setRigor(k,id,v){
    if(typeof ESQUEMA_CLUB==="undefined") return;
    for(var i=0;i<ESQUEMA_CLUB.length;i++){
      if(ESQUEMA_CLUB[i].k===k && typeof ESQUEMA_CLUB[i].set==="function"){ ESQUEMA_CLUB[i].set(id,v); return; }
    }
  }
  
  function _justif(id,k,motivo){
    if(typeof DEV_SIN_DATO==="object" && DEV_SIN_DATO) DEV_SIN_DATO[id+"."+k]=motivo;
  }
  
  function _perfilFuerza(f){
    f=f||55;
    if(f>=78) return { desc:"uno de los pesos pesados", meta:"Te contratan para ganar el título y competir en el continente." };
    if(f>=70) return { desc:"un club consolidado", meta:"El objetivo es meterse arriba y pelear un cupo internacional." };
    if(f>=60) return { desc:"un club de mitad de tabla", meta:"Estabilizar el club y soñar con dar el salto es el mandato." };
    return { desc:"un club chico", meta:"Sobrevivir en la categoría y crecer de a poco es la misión." };
  }
  
  function _hash(s){ var h=0,i; s=String(s||""); for(i=0;i<s.length;i++){ h=(h*31+s.charCodeAt(i))>>>0; } return h; }
  function _colorDe(id,off){ var h=(_hash(id)+(off||0)*97)%360; return "hsl("+h+",55%,45%)"; }
  function _coloresDe(club){
    if(club && club.colores && club.colores.length>=2) return club.colores.slice(0,2);
    return [_colorDe(club&&club.id,0), _colorDe(club&&club.id,1)];
  }
  
  function _sectoresDe(aforo,fuerza){
    var base=Math.max(1000,aforo||12000);
    


    var p=Math.round((5000+(Math.max(30,Math.min(90,fuerza||55))-30)*70)/100)*100;   
    return [
      { n:"Galería (popular)", tipo:"popular", cuota:0.40, precio:p },
      { n:"Tribuna lateral",   tipo:"tribuna", cuota:0.34, precio:Math.round(p*2.1) },
      { n:"Tribuna central",   tipo:"tribuna", cuota:0.18, precio:Math.round(p*3.0) },
      { n:"Palco",             tipo:"premium", cuota:0.08, precio:Math.round(p*5.2) }
    ];
  }
  
  function _decisionGenerica(id,nombre,anio){
    return {
      id:"clon_"+id, club:id, anio:anio||2026, buzon:"institucional", peso:"bajo", mes:6,
      t:nombre+": primera reunión de directorio",
      d:"Asumes en "+nombre+". El directorio quiere conocer tu norte. (Carta base del clonador — editala en el editor para darle alma propia al club.)",
      posturas:{directorio:0,hinchada:0,prensa:0},
      op:[
        {t:"Proyecto a largo plazo", d:"Paciencia y proceso.", dif:40, grupos:{directorio:3,hinchada:-1},
         bien:{txt:"El directorio te da tiempo.",ef:{}}, mitad:{txt:"Te miran de reojo.",ef:{}}, mal:{txt:"Dudan de tu plan.",ef:{}}},
        {t:"Prometer resultados ya", d:"Ilusión inmediata, presión inmediata.", dif:52, grupos:{hinchada:4,directorio:-2},
         bien:{txt:"La gente se ilusiona.",ef:{}}, mitad:{txt:"Aplauso tibio.",ef:{}}, mal:{txt:"Te queda grande el traje.",ef:{}}}
      ]
    };
  }

  
  


  function devClonarLigaRigor(clubs, meta){
    if(!clubs||!clubs.length||!meta||!meta.eraKey) return {ok:false, msg:"faltan clubes o clave de época"};
    var anio=parseInt(meta.baseEra,10)||2026;

    
    if(typeof registrarLiga==="function"){
      registrarLiga({
        eraKey:meta.eraKey, clubs:clubs, baseEra:meta.baseEra||2026,
        nombre:meta.nombre||("Liga "+meta.eraKey),
        era:{ n:meta.nombre||meta.eraKey, pais:(meta.pais||undefined), puntosVictoria:meta.pts||3 }
      });
    }

    
    clubs.forEach(function(c,i){
      var id=c.id; if(!id) return;
      var col=_coloresDe(c);
      var tier=_perfilFuerza(c.fuerza), ciu=(c.ciudad||c.c||"la región");
      
      _setRigor("desc", id, (c.n||id)+", "+tier.desc+" de "+ciu+". (Ficha base del clonador — completar con fuente.)");
      if(c.ciudad) _setRigor("ciudad", id, c.ciudad); else _justif(id,"ciudad","Ciudad por documentar (no se inventa).");
      if(typeof c.fund==="number" && c.fund>1800) _setRigor("fund", id, c.fund); else _justif(id,"fund","Año de fundación por documentar (no se inventa).");
      _setRigor("colores", id, col);
      
      _setRigor("situacion", id, "Diriges a "+(c.n||id)+". "+tier.meta+" Historia, clásico y DT se completan en el editor.");
      _justif(id,"dt","DT por documentar (no se inventa un nombre real).");
      _justif(id,"historia","Línea de historia por documentar con fuente.");
      _justif(id,"gloria","Época dorada por documentar.");
      
      _setRigor("estadio", id, { nombre:(c.est||("Estadio de "+(c.ciudad||c.n||id))), aforo:(c.aforo||12000), sectores:_sectoresDe(c.aforo,c.fuerza) });
      _setRigor("escudo", id, { c1:col[0], c2:col[1]||"#ffffff" });
      
      try{
        if(typeof DECISIONES!=="undefined" && !DECISIONES.some(function(d){return d&&d.club===id;}))
          DECISIONES.push(_decisionGenerica(id, c.n||id, anio));
      }catch(e){}
    });

    


    try{
      if(typeof RIVALIDADES_2026!=="undefined" && clubs.length>=2){
        for(var k=0;k<clubs.length;k++){
          var a=clubs[k].id, b=clubs[(k+1)%clubs.length].id;
          if(a&&b&&a!==b && !RIVALIDADES_2026.some(function(p){ return (p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a); }))
            RIVALIDADES_2026.push([a,b]);
        }
      } else if(clubs.length===1){ _justif(clubs[0].id,"clasico","Liga de un club: sin rival."); }
    }catch(e){}

    var pct=null;
    try{ if(typeof auditarLiga==="function") pct=auditarLiga(meta.eraKey).pct; }catch(e){}
    return { ok:true, era:meta.eraKey, clubes:clubs.length, pct:pct };
  }

  



  function _mapa(nombre){ return (typeof _devMapa==="function")?_devMapa(nombre):null; }
  function _slice(nombre,ids){ var m=_mapa(nombre)||{}, o={}; ids.forEach(function(id){ if(m[id]!=null) o[id]=m[id]; }); return o; }
  function _jstr(s){ return '"'+String(s==null?"":s).replace(/\\/g,"\\\\").replace(/"/g,'\\"')+'"'; }
  function devExportarLigaRigor(clubs, meta){
    if(!clubs||!clubs.length||!meta||!meta.eraKey) return "";
    var ids=clubs.map(function(c){return c.id;});
    var fecha=new Date().toISOString().slice(0,10);
    var varName="LIGA_"+meta.eraKey.toUpperCase().replace(/[^A-Z0-9]/g,"_");
    var J=function(o){ return JSON.stringify(o,null,0); };
    
    var lineas=clubs.map(function(c){
      return "  {id:"+_jstr(c.id)+",n:"+_jstr(c.n)+",c:"+_jstr(c.c||c.n)+",fuerza:"+(c.fuerza||55)+
             ",aforo:"+(c.aforo||0)+",est:"+_jstr(c.est||"")+",ciudad:"+_jstr(c.ciudad||"")+",z:\"—\"}";
    }).join(",\n");
    
    var infos=_slice("CLUB_INFO_2026",ids), metas=_slice("CLUB_META",ids), inds=_slice("IND_BASE_2026",ids),
        cajas=_slice("CAJA_BASE_2026",ids), estat=_slice("ESTATUTO_INICIAL",ids), poder=_slice("PODER_CLUB",ids),
        sit=_slice("SITUACION_CLUB",ids), estad=_slice("ESTADIOS_DATA",ids), esc=_slice("ESCUDOS_CLUB",ids),
        hist=_slice("HISTORIA_LINEA",ids), epo=_slice("EPOCAS_CLUB",ids);
    var D=_mapa("DECISIONES")||[]; var decs=D.filter(function(d){ return d && ids.indexOf(d.club)>=0; });
    var R=(typeof RIVALIDADES_2026!=="undefined")?RIVALIDADES_2026:[];
    var rivs=R.filter(function(p){ return ids.indexOf(p[0])>=0 || ids.indexOf(p[1])>=0; });
    var sd={}; if(typeof DEV_SIN_DATO==="object") Object.keys(DEV_SIN_DATO).forEach(function(k){ if(ids.indexOf(String(k).split(".")[0])>=0) sd[k]=DEV_SIN_DATO[k]; });

    return '"use strict";\n'+
      '/* ============================================================\n'+
      '   FUTBOLINI · data-liga-'+meta.eraKey+'.js  (LIGA A RIGOR COLO-COLO)\n'+
      '   Generada por el Editor ('+fecha+'). Cada club al 100% de rigor.\n'+
      '   Cargar en index.html DESPUÉS de liga-registrar.js y dev-esquema.js.\n'+
      '   INTEGRIDAD: los datos duros (DT/fundación/historia/gloria) van marcados\n'+
      '   como "por documentar" en DEV_SIN_DATO — reemplazalos con fuente real.\n'+
      '   ============================================================ */\n'+
      'var '+varName+'=[\n'+lineas+'\n];\n'+
      'if(typeof registrarLiga==="function"){ registrarLiga({eraKey:'+_jstr(meta.eraKey)+',clubs:'+varName+
        ',baseEra:'+_jstr(meta.baseEra||"2026")+',nombre:'+_jstr(meta.nombre||meta.eraKey)+
        ',era:{n:'+_jstr(meta.nombre||meta.eraKey)+(meta.pais?',pais:'+_jstr(meta.pais):'')+',puntosVictoria:'+(meta.pts||3)+'}}); }\n'+
      '(function(){\n'+
      '  function fus(mapa,data){ if(typeof mapa!=="object"||!mapa) return; Object.keys(data).forEach(function(id){ mapa[id]=Object.assign(mapa[id]||{},data[id]); }); }\n'+
      '  function put(mapa,data){ if(typeof mapa!=="object"||!mapa) return; Object.keys(data).forEach(function(id){ mapa[id]=data[id]; }); }\n'+
      '  try{ if(typeof CLUB_INFO_2026!=="undefined") fus(CLUB_INFO_2026,'+J(infos)+'); }catch(e){}\n'+
      '  try{ if(typeof CLUB_INFO!=="undefined") Object.keys('+J(infos)+').forEach(function(id){ if(!CLUB_INFO[id]) CLUB_INFO[id]=CLUB_INFO_2026[id]; }); }catch(e){}\n'+
      '  try{ if(typeof CLUB_META!=="undefined") fus(CLUB_META,'+J(metas)+'); }catch(e){}\n'+
      '  try{ if(typeof IND_BASE_2026!=="undefined") put(IND_BASE_2026,'+J(inds)+'); }catch(e){}\n'+
      '  try{ if(typeof CAJA_BASE_2026!=="undefined") put(CAJA_BASE_2026,'+J(cajas)+'); }catch(e){}\n'+
      '  try{ if(typeof ESTATUTO_INICIAL!=="undefined") put(ESTATUTO_INICIAL,'+J(estat)+'); }catch(e){}\n'+
      '  try{ if(typeof PODER_CLUB!=="undefined") put(PODER_CLUB,'+J(poder)+'); }catch(e){}\n'+
      '  try{ if(typeof SITUACION_CLUB!=="undefined") put(SITUACION_CLUB,'+J(sit)+'); }catch(e){}\n'+
      '  try{ if(typeof ESTADIOS_DATA!=="undefined") put(ESTADIOS_DATA,'+J(estad)+'); }catch(e){}\n'+
      '  try{ if(typeof ESCUDOS_CLUB!=="undefined") put(ESCUDOS_CLUB,'+J(esc)+'); }catch(e){}\n'+
      '  try{ if(typeof HISTORIA_LINEA!=="undefined") put(HISTORIA_LINEA,'+J(hist)+'); }catch(e){}\n'+
      '  try{ if(typeof EPOCAS_CLUB!=="undefined") put(EPOCAS_CLUB,'+J(epo)+'); }catch(e){}\n'+
      '  try{ if(typeof DECISIONES!=="undefined"){ '+J(decs)+'.forEach(function(d){ if(!DECISIONES.some(function(x){return x.id===d.id;})) DECISIONES.push(d); }); } }catch(e){}\n'+
      '  try{ if(typeof RIVALIDADES_2026!=="undefined"){ '+J(rivs)+'.forEach(function(p){ if(!RIVALIDADES_2026.some(function(q){return (q[0]===p[0]&&q[1]===p[1])||(q[0]===p[1]&&q[1]===p[0]);})) RIVALIDADES_2026.push(p); }); } }catch(e){}\n'+
      '  try{ if(typeof DEV_SIN_DATO==="object") Object.assign(DEV_SIN_DATO,'+J(sd)+'); }catch(e){}\n'+
      '})();\n';
  }

  window.devClonarLigaRigor=devClonarLigaRigor;
  window.devExportarLigaRigor=devExportarLigaRigor;
})();

;
/* ==== js/dev-cobertura.js ==== */
"use strict";












(function(){

  
  function _DEC(){ return (typeof DECISIONES!=="undefined")?DECISIONES:[]; }
  function _ARC(){ return (typeof ARCOS_EQUIPO!=="undefined")?ARCOS_EQUIPO:{}; }
  function _PLA(){ return (typeof PLANTELES_REALES!=="undefined")?PLANTELES_REALES:{}; }

  
  function auditarContenido(id){
    var dec=_DEC().filter(function(d){ return d && d.club===id; });
    var porAnio={}; dec.forEach(function(d){ var a=d.anio||"s/año"; porAnio[a]=(porAnio[a]||0)+1; });
    var arcos=(_ARC()[id]||[]).length;
    var pr=_PLA()[id];
    var plantelReal=!!(pr && Object.keys(pr).length);
    var total=dec.length+arcos;
    var nivel=total>=6?"rico":(total>=2?"medio":"pobre");
    return { id:id, decisiones:dec.length, porAnio:porAnio, arcos:arcos, plantelReal:plantelReal, total:total, nivel:nivel };
  }

  
  function _clubesDirigibles(){
    var set={}, push=function(o){ if(o) Object.keys(o).forEach(function(k){ set[k]=1; }); };
    push(typeof CLUB_INFO!=="undefined"?CLUB_INFO:null);
    push(typeof CLUB_INFO_2026!=="undefined"?CLUB_INFO_2026:null);
    var out=Object.keys(set).filter(function(id){ return typeof devEsJugable!=="function" || devEsJugable(id); });
    return out;
  }

  
  function devInformeCobertura(){
    var ids=_clubesDirigibles(), ricos=[], medios=[], pobres=[];
    ids.forEach(function(id){
      var c=auditarContenido(id);
      (c.nivel==="rico"?ricos:c.nivel==="medio"?medios:pobres).push(c);
    });
    return { total:ids.length, ricos:ricos, medios:medios, pobres:pobres,
             pctRico: ids.length?Math.round(ricos.length/ids.length*100):0 };
  }

  
  function devPintarCobertura(cont){
    if(typeof el!=="function") return;
    var inf=devInformeCobertura();
    cont.appendChild(el("p","mini","Mide el <b>alma propia</b> de cada club (decisiones que solo le pasan a él + arcos de historia), no solo si la ficha está llena. Muestra dónde el juego se siente genérico. La vara es <b>Colo-Colo</b>."));
    var res=el("div","dev-liga");
    res.innerHTML="<div class='dev-liga-cab'><b>Cobertura de contenido</b> <span class='mini'>"+inf.total+" clubes dirigibles</span><b class='dev-pct'>"+inf.pctRico+"% ricos</b></div>";
    res.appendChild(el("div","mini",
      "<span style='color:#2fa84f'>● Ricos "+inf.ricos.length+"</span> · <span style='color:#d68a1f'>● Medios "+inf.medios.length+"</span> · <span style='color:#c0392b'>● Pobres "+inf.pobres.length+"</span>"));
    cont.appendChild(res);
    function tabla(titulo,lista,color){
      if(!lista.length) return;
      var d=el("div","dev-liga");
      d.appendChild(el("div","dev-liga-cab","<b style='color:"+color+"'>"+titulo+"</b> <span class='mini'>"+lista.length+"</span>"));
      var grid=el("div","dev-grid");
      lista.sort(function(a,b){ return b.total-a.total; }).forEach(function(c){
        var b=el("button","dev-club"+(c.nivel==="rico"?" ok":c.nivel==="medio"?" medio":" mal"));
        b.innerHTML="<b>"+c.id+"</b><span>"+c.decisiones+"d·"+c.arcos+"a</span>";
        var anios=Object.keys(c.porAnio).filter(function(x){return x!=="s/año";});
        b.title=c.id+": "+c.decisiones+" decisiones ("+ (anios.length?("años "+anios.join(", ")):"sin año") +"), "+c.arcos+" arco(s), plantel real: "+(c.plantelReal?"sí":"no");
        if(typeof CLUB_SEL!=="undefined"){ b.onclick=function(){ CLUB_SEL=c.id; }; }
        grid.appendChild(b);
      });
      d.appendChild(grid);
      cont.appendChild(d);
    }
    tabla("🔴 Pobres — a rellenar primero (0-1 de contenido)", inf.pobres, "#c0392b");
    tabla("🟠 Medios — les falta alma (2-5)", inf.medios, "#d68a1f");
    tabla("🟢 Ricos — la vara", inf.ricos, "#2fa84f");
    cont.appendChild(el("p","mini","Cómo subir a un club: darle <b>decisiones propias</b> (cartas que solo le pasan a él, con <code>club:\"ID\"</code>) y <b>arcos</b> de historia. Colo-Colo tiene 15+ decisiones; ese es el listón del <i>alma</i>. Elige un club arriba y créale una acá abajo:"));
    if(typeof devPintarNuevaDecision==="function") devPintarNuevaDecision(cont);
  }

  window.auditarContenido=auditarContenido;
  window.devInformeCobertura=devInformeCobertura;
  window.devPintarCobertura=devPintarCobertura;
})();

;
/* ==== js/dev-doctor.js ==== */
"use strict";















var DOCTOR_CHECKS=[];

function _docDonde(){
  try{
    var st=String(new Error().stack||"").split("\n");
    for(var i=0;i<st.length;i++){
      var m=/\/(js\/[\w.-]+\.js)(?:\?[^:]*)?:(\d+)/.exec(st[i]);
      if(m&&!/_docDonde|devDoctorRegistrar/.test(st[i])) return m[1]+":"+m[2];
    }
  }catch(e){}
  return "";
}
function devDoctorRegistrar(c){
  if(!c||!c.id||typeof c.fn!=="function") return false;
  if(DOCTOR_CHECKS.some(function(x){ return x.id===c.id; })) return false;
  DOCTOR_CHECKS.push({id:c.id, area:c.area||"general", n:c.n||c.id, fn:c.fn, pesado:!!c.pesado, asinc:!!c.asinc, donde:c.donde||_docDonde(), arreglo:c.arreglo||""});
  return true;
}
function _dok(txt,detalle){ return {ok:true, txt:txt||"", detalle:detalle||[]}; }
function _dmal(txt,detalle){ return {ok:false, txt:txt||"", detalle:detalle||[]}; }


function _dazar(fn){ const a=fn(); if(a.ok) return a; const b=fn(); if(b.ok) b.txt+=" (segunda medición)"; return b; }


function _docFuente(fn){ let s="", f=fn, n=0; while(f&&n<12){ s+=String(f)+"\n"; f=f._orig; n++; } return s; }
function _dnum(v){ return typeof v==="number" && isFinite(v); }






devDoctorRegistrar({id:"tabla_coherente", area:"motor", n:"La tabla cuadra consigo misma", fn:function(){
  if(!E||!E.tabla) return _dok("sin partida");
  var pv=(typeof puntosVictoria==="function")?puntosVictoria():3, malos=[];
  Object.keys(E.tabla).forEach(function(id){
    var t=E.tabla[id]||{};
    if(!_dnum(t.pj)||!_dnum(t.pts)||!_dnum(t.gf)||!_dnum(t.gc)){ malos.push(id+": números rotos"); return; }
    if((t.pg||0)+(t.pe||0)+(t.pp||0)!==t.pj) malos.push(id+": PJ "+t.pj+" ≠ "+(t.pg||0)+"+"+(t.pe||0)+"+"+(t.pp||0));
    var esp=(t.pg||0)*pv+(t.pe||0);
    if(esp!==t.pts) malos.push(id+": pts "+t.pts+" ≠ "+esp+" (victoria vale "+pv+")");
  });
  return malos.length?_dmal(malos.length+" club(es) con la fila mal",malos):_dok(Object.keys(E.tabla).length+" filas cuadran");
}});


devDoctorRegistrar({id:"goles_cuadran", area:"motor", n:"Los goles de la liga cuadran", fn:function(){
  if(!E||!E.tabla) return _dok("sin partida");
  var pool=(typeof clubesLigaActual==="function")?clubesLigaActual():[];
  var gf=0, gc=0, pj=0;
  (pool||[]).forEach(function(c){ var t=E.tabla[c.id]; if(!t) return; gf+=t.gf||0; gc+=t.gc||0; pj+=t.pj||0; });
  if(gf!==gc) return _dmal("GF "+gf+" ≠ GC "+gc+" (diferencia "+(gf-gc)+"): hay partidos contados a medias");
  if(pj%2!==0) return _dmal("suma de PJ impar ("+pj+"): algún partido quedó contado una sola vez");
  return _dok("GF=GC="+gf+" · PJ total "+pj);
}});


devDoctorRegistrar({id:"nadie_sin_jugar", area:"motor", n:"Ningún club queda sin jugar", fn:function(){
  if(!E||!E.tabla) return _dok("sin partida");
  var pool=(typeof clubesLigaActual==="function")?clubesLigaActual():[];
  if(!pool||pool.length<2) return _dok("liga sin pool");
  var pjs=pool.map(function(c){ return (E.tabla[c.id]&&E.tabla[c.id].pj)||0; });
  var max=Math.max.apply(null,pjs), min=Math.min.apply(null,pjs);
  if(max===0) return _dok("todavía no se juega nada");
  var rezagados=pool.filter(function(c){ return ((E.tabla[c.id]&&E.tabla[c.id].pj)||0)<=max-2; })
                    .map(function(c){ return (c.n||c.id)+" ("+((E.tabla[c.id]&&E.tabla[c.id].pj)||0)+" de "+max+")"; });
  return rezagados.length?_dmal(rezagados.length+" club(es) atrasados 2+ fechas",rezagados)
                         :_dok("todos entre "+min+" y "+max+" PJ");
}});


devDoctorRegistrar({id:"calendario_sano", area:"motor", n:"El calendario no tiene huecos", fn:function(){
  if(!E||!E.calendario) return _dok("sin partida");
  var malos=[];
  E.calendario.forEach(function(c,i){
    if(!c){ malos.push("fecha "+i+": vacía"); return; }
    if(!c.rivalNombre) malos.push("fecha "+i+": sin rival");
    if(c.jugado && (!_dnum(c.gf)||!_dnum(c.gc))) malos.push("fecha "+i+" ("+c.rivalNombre+"): jugado sin marcador");
    if(c.rivalId && c.rivalId===E.club) malos.push("fecha "+i+": el club juega contra sí mismo");
  });
  return malos.length?_dmal(malos.length+" problema(s) en el calendario",malos.slice(0,12))
                     :_dok(E.calendario.length+" compromisos, "+E.calendario.filter(function(c){return c.jugado;}).length+" jugados");
}});



devDoctorRegistrar({id:"idx_no_pegado", area:"motor", n:"El próximo partido no está ya jugado", fn:function(){
  if(!E||!E.calendario) return _dok("sin partida");
  var p=E.calendario[E.idx];
  if(!p) return _dok("temporada terminada");
  if(p.jugado) return _dmal("E.idx="+E.idx+" apunta a un partido YA jugado ("+(p.torneo||p.tipo)+" vs "+p.rivalNombre+"): Avanzar no avanza");
  
  var desorden=[];
  for(var i=E.idx+1;i<E.calendario.length;i++){ if(E.calendario[i].jugado) desorden.push(i+": "+(E.calendario[i].torneo||E.calendario[i].tipo)+" vs "+E.calendario[i].rivalNombre); }
  return desorden.length?_dmal(desorden.length+" partido(s) jugados DESPUÉS del próximo (inserción mal fechada)",desorden)
                        :_dok("apunta a "+(p.torneo||p.tipo)+" vs "+p.rivalNombre);
}});

devDoctorRegistrar({id:"orden_tabla", area:"motor", n:"El orden de la tabla respeta los puntos", fn:function(){
  if(typeof tablaOrdenada!=="function") return _dok("sin tabla");
  var arr=tablaOrdenada(), malos=[];
  for(var i=1;i<arr.length;i++){
    if((arr[i].pts||0)>(arr[i-1].pts||0)) malos.push(arr[i].n+" ("+arr[i].pts+") va debajo de "+arr[i-1].n+" ("+arr[i-1].pts+")");
  }
  return malos.length?_dmal("la tabla está mal ordenada",malos):_dok(arr.length+" equipos en orden");
}});




devDoctorRegistrar({id:"precios_entrada", area:"motor", n:"Precios de entrada en escala", fn:function(){
  if(typeof ESTADIOS_DATA!=="object") return _dok("sin estadios");
  var fuera=[];
  Object.keys(ESTADIOS_DATA).forEach(function(id){
    ((ESTADIOS_DATA[id]||{}).sectores||[]).forEach(function(s){
      var pr=s.precio||0;
      if(pr && (pr<2000 || pr>80000)) fuera.push(id+" · "+s.n+": "+pr);
    });
  });
  return fuera.length?_dmal(fuera.length+" sector(es) con precio fuera de escala (2.000–80.000)",fuera.slice(0,20))
                     :_dok(Object.keys(ESTADIOS_DATA).length+" estadios con precios en escala");
}});

devDoctorRegistrar({id:"taquilla_escala", area:"motor", n:"La taquilla del club no está desbocada", fn:function(){
  if(!E||typeof taquilla!=="function") return _dok("sin partida");
  var t=taquilla({tipo:"liga",local:true}).ingreso;
  var sem=(typeof ingresoSemanal==="function")?ingresoSemanal():0;
  if(t>40*Math.max(1,sem)) return _dmal("una taquilla de local ("+t+") vale más de 40 semanas de ingresos ("+sem+"/sem)");
  return _dok("taquilla de local "+t+" · ingresos semanales "+sem);
}});


devDoctorRegistrar({id:"taquilla_vs_costos", area:"motor", n:"La taquilla no aplasta al resto de la economía", fn:function(){
  if(!E||typeof taquilla!=="function"||typeof egresosAnuales!=="function") return _dok("sin partida");
  var locales=(E.calendario||[]).filter(function(p){ return p.local && !p.amistoso; }).length;
  var tq=taquilla({tipo:"liga",local:true}).ingreso*locales;
  var eg=egresosAnuales(), costos=0; Object.keys(eg).forEach(function(k){ costos+=eg[k]||0; });
  var ratio=costos?tq/costos:0;
  var txt="taquilla estimada "+Math.round(tq)+" ("+locales+" de local) · costos "+Math.round(costos)+" · ×"+(Math.round(ratio*10)/10);
  return ratio>3?_dmal(txt+": la taquilla sola paga 3+ años de costos, la plata deja de importar"):_dok(txt);
}});




function devSimularYRevisar(temporadas, opts2){
  temporadas=Math.max(1,Math.min(10,temporadas||2));
  if(!E) return _dmal("no hay partida abierta");
  var snap=(typeof clonarPartida==="function")?clonarPartida(E):null;
  if(!snap) return _dmal("no se pudo respaldar la partida (no se simula nada)");
  var problemas=[], detalle=[], t0=Date.now();
  try{
    E._bulkSim=true;
    for(var s=0;s<temporadas;s++){
      var anio=E.anio, vueltas=0;
      while(typeof proximoPartido==="function" && proximoPartido() && vueltas<200){
        var p=proximoPartido();
        if(!p.jugado){
          var P=iniciarPartido(p,"simular");
          if(typeof correrHasta==="function") correrHasta(P,90);
          terminarPartido(P);
          

          if(!P.amistoso && typeof procesarSemanaRapido==="function"){ try{ procesarSemanaRapido(); }catch(e){ problemas.push("procesarSemanaRapido explotó: "+e.message); } }
        } else if(typeof procesarSemanaPostPartido==="function"){ procesarSemanaPostPartido(); }
        vueltas++;
      }
      if(vueltas>=200) problemas.push("temporada "+anio+": el calendario no termina nunca (200 vueltas)");
      
      ["tabla_coherente","goles_cuadran","nadie_sin_jugar","orden_tabla"].forEach(function(id){
        var c=DOCTOR_CHECKS.filter(function(x){ return x.id===id; })[0];
        if(!c) return;
        var r=c.fn();
        if(!r.ok) problemas.push("temporada "+anio+" · "+c.n+": "+r.txt);
      });
      var camp=(typeof tablaOrdenada==="function")?tablaOrdenada()[0]:null;
      var tOrd=(typeof tablaOrdenada==="function")?tablaOrdenada():[];
      var miPos=tOrd.findIndex(function(f){ return f.id===E.club; })+1;
      detalle.push("temporada "+anio+": "+vueltas+" compromisos · puntero "+((camp&&camp.n)||"?")+" ("+((camp&&camp.pts)||0)+" pts)"+
        " · tu club "+(miPos||"?")+"° · caja "+Math.round(E.plata||0)+" · deuda "+Math.round(E.deuda||0));
      if(opts2&&opts2.registro) opts2.registro.push({anio:anio, campeon:camp&&camp.id, pos:miPos, plata:Math.round(E.plata||0), deuda:Math.round(E.deuda||0)});
      








      if(typeof finDeTemporada==="function"){ try{ finDeTemporada(); }catch(e){ problemas.push("temporada "+anio+": finDeTemporada explotó — "+e.message); } }
      if(typeof nuevoAnio==="function"){ try{ nuevoAnio(); }catch(e){ problemas.push("temporada "+anio+": nuevoAnio explotó — "+e.message); } }
      if(E.anio===anio) problemas.push("temporada "+anio+": el año no avanzó al cerrar");
      
      var pool2=(typeof clubesLigaActual==="function")?clubesLigaActual():[];
      var sinFila=(pool2||[]).filter(function(c){ return !E.tabla[c.id]; }).map(function(c){ return c.id; });
      

      var ligaEntera=(typeof LIGA_ACT!=="undefined"&&LIGA_ACT)?LIGA_ACT:pool2;
      var sobran=Object.keys(E.tabla||{}).filter(function(id){ return !(ligaEntera||[]).some(function(c){ return c.id===id; }); });
      if(sinFila.length) problemas.push("temporada "+anio+": tras cerrar, "+sinFila.length+" club(es) del torneo sin fila ("+sinFila.slice(0,6).join(",")+")");
      if(sobran.length) problemas.push("temporada "+anio+": tras cerrar, "+sobran.length+" fila(s) de clubes que ya no están ("+sobran.slice(0,6).join(",")+")");
    }
  }catch(e){ problemas.push("EXCEPCIÓN simulando: "+e.message); }
  var ms=Date.now()-t0;
  try{ if(typeof restaurarPartida==="function") restaurarPartida(snap); }catch(e){ problemas.push("no se pudo restaurar la partida: "+e.message); }
  detalle.push("tiempo: "+ms+" ms ("+Math.round(ms/temporadas)+" ms por temporada)");
  if(ms/temporadas>9000) problemas.push("va lento: "+Math.round(ms/temporadas)+" ms por temporada");
  return problemas.length?_dmal(problemas.length+" problema(s) simulando "+temporadas+" temporada(s)",problemas.concat(detalle))
                         :_dok(temporadas+" temporada(s) simuladas y cerradas sin romper nada",detalle);
}
devDoctorRegistrar({id:"sim_temporadas", area:"simulacion", n:"Simular temporadas y revisar el cierre", pesado:true,
  fn:function(){ return devSimularYRevisar(2); }});


devDoctorRegistrar({id:"cobertura", area:"contenido", n:"Ningún club sin alma propia", fn:function(){
  if(typeof devInformeCobertura!=="function") return _dok("auditor no cargado");
  var inf=devInformeCobertura();
  var txt=inf.total+" dirigibles · "+inf.ricos.length+" ricos · "+inf.medios.length+" medios · "+inf.pobres.length+" pobres";
  return inf.pobres.length?_dmal(txt,inf.pobres.map(function(c){ return c.id+" ("+c.total+" ítems)"; })):_dok(txt);
}});
devDoctorRegistrar({id:"epocas", area:"contenido", n:"Ninguna época arranca vacía", fn:function(){
  if(typeof epocasHuerfanas!=="function") return _dok("auditor de épocas no cargado");
  var h=epocasHuerfanas();
  return h.length?_dmal(h.length+" época(s) sin decisión propia",h.map(function(x){ return x.club+" "+x.anio+" · "+x.etq; }))
                 :_dok("las 84 épocas tienen contenido propio");
}});

devDoctorRegistrar({id:"estadios_cruzados", area:"contenido", n:"Nadie nombra el estadio de otro club", fn:function(){
  if(typeof ALMA_EPOCA==="undefined") return _dok("sin contenido de época");
  var estDe={};
  [typeof LIGA_2026!=="undefined"?LIGA_2026:[], typeof LIGA_B_2026!=="undefined"?LIGA_B_2026:[],
   typeof LIGA_C_2026!=="undefined"?LIGA_C_2026:[], typeof LIGA_ARG_2026!=="undefined"?LIGA_ARG_2026:[],
   typeof LIGA91!=="undefined"?LIGA91:[]].forEach(function(L){
    (L||[]).forEach(function(c){ if(c&&c.id&&c.est) (estDe[c.id]=estDe[c.id]||[]).push(String(c.est).replace(/^Estadio\s+/i,"").toLowerCase()); });
  });
  var AMB=["nacional","el cobre","municipal"], cruces=[];
  function distintivo(e){ return e.split(/\s+/).length>=2 && e.length>=10 && AMB.indexOf(e)<0; }
  ALMA_EPOCA.forEach(function(x){
    var txt=[x.t,x.ctx].concat((x.op||[]).map(function(o){ return o.t+" "+o.d; })).join(" ").toLowerCase();
    var propios=estDe[x.c]||[];
    Object.keys(estDe).forEach(function(otro){
      if(otro===x.c) return;
      estDe[otro].forEach(function(e){
        if(!distintivo(e)||propios.indexOf(e)>=0) return;
        if(txt.indexOf(e)>=0) cruces.push(x.c+" "+x.a+' dice "'+e+'" (es de '+otro+")");
      });
    });
  });
  return cruces.length?_dmal(cruces.length+" cruce(s) de estadio",cruces):_dok("sin cruces");
}});

devDoctorRegistrar({id:"mundo_epoca", area:"contenido", n:"El mundo de fondo respeta el año", fn:function(){
  if(!E||!E.mundo) return _dok("sin mundo");
  var anio=E.anio||2026;
  if(anio>=2010) return _dok(anio+": era moderna, el mundo modelado corresponde");
  var txt=JSON.stringify({p:E.mundo.pais||[],v:E.mundo.vida||[],n:E.mundo.noticias||[]});
  var mal=["Sudamericana","Copa de la Liga","Copa Argentina","Libertadores"].filter(function(w){ return txt.indexOf(w)>=0; });
  return mal.length?_dmal(anio+" nombra torneos que no existían: "+mal.join(", "))
                   :_dok(anio+": el mundo de fondo está podado, sin anacronismos");
}});




devDoctorRegistrar({id:"ui_secciones", area:"interfaz", n:"Secciones sin botones muertos ni desborde", pesado:true, fn:function(){
  if(typeof render!=="function"||typeof SEC==="undefined") return _dok("sin UI");
  var secOrig=SEC, problemas=[], vistas=0;
  var secs=["escritorio","institucion","finanzas","plantel","mercado","estadio","calendario","historia","carrera","vida"];
  try{
    secs.forEach(function(s){
      try{ SEC=s; render(); if(typeof cerrarModal==="function") cerrarModal(); }
      catch(e){ problemas.push(s+": EXPLOTA al renderizar — "+e.message); return; }
      vistas++;
      var v=document.getElementById("vista"); if(!v) return;
      var bs=v.querySelectorAll("button"), mudos=0;
      for(var i=0;i<bs.length;i++){ if(!bs[i].disabled && typeof bs[i].onclick!=="function" && !bs[i].getAttribute("onclick")) mudos++; }
      if(mudos) problemas.push(s+": "+mudos+" botón(es) sin acción");
      var ps=v.querySelectorAll(".panel");
      for(var j=0;j<ps.length;j++){
        var cu=ps[j].querySelector(".cuerpo");
        if(cu && (cu.textContent||"").trim().length<3){
          var cab=(ps[j].querySelector(".cab")||{}).textContent||"?";
          problemas.push(s+": panel vacío «"+cab.trim().slice(0,28)+"»");
        }
      }
      var d=document.documentElement;
      var over=d.scrollWidth-d.clientWidth;
      if(over>2) problemas.push(s+": desborde horizontal de "+over+"px");
    });
  } finally { try{ SEC=secOrig; render(); }catch(e){} }
  return problemas.length?_dmal(problemas.length+" problema(s) en "+vistas+" secciones",problemas)
                         :_dok(vistas+" secciones limpias: sin botones muertos, paneles vacíos ni desborde");
}});

devDoctorRegistrar({id:"barra_alcanzable", area:"interfaz", n:"Todo lo de la barra se puede tocar", fn:function(){
  var br=document.getElementById("barra"); if(!br) return _dok("sin barra");
  var cs=getComputedStyle(br), desborda=br.scrollWidth-br.clientWidth;
  if(desborda<=2) return _dok("la barra entra completa");
  if(cs.overflowX==="auto"||cs.overflowX==="scroll") return _dok("sobran "+desborda+"px pero la barra se desliza");
  return _dmal("sobran "+desborda+"px y la barra NO se desliza (overflow-x:"+cs.overflowX+"): hay botones inalcanzables");
}});


devDoctorRegistrar({id:"copas_proximos", area:"interfaz", n:"Las copas del país muestran lo que viene, no solo lo jugado", fn:function(){
  if(!E||!E.mundo||!E.mundo.copas) return _dok("sin mundo de copas");
  if(typeof copasPaisProximos!=="function"||typeof copasPaisConPendientes!=="function") return _dmal("copas-vivas.js no está cargado");
  if(!copasPaisConPendientes()) return _dok("todas las copas de grupo ya terminaron su fase; nada pendiente que mostrar");
  var prox=copasPaisProximos(20);
  return prox.length?_dok(prox.length+' cruce(s) pendiente(s) listados, con "—"'):
    _dmal("hay copas con rondas por jugar pero el panel no muestra ningún cruce sin jugar");
}});


devDoctorRegistrar({id:"copas_grupo_partidos", area:"interfaz", n:"Los paneles de grupo muestran sus partidos", fn:function(){
  if(!E||!E.mundo||!E.mundo.copas) return _dok("sin mundo de copas");
  if(typeof copaGrupoFixture!=="function") return _dmal("copaGrupoFixture no está cargado");
  var vacios=[], grupos=0;
  ["chile","copaLiga","lib","sud"].forEach(function(tk){
    var pack=E.mundo.copas[tk]; if(!pack||!pack.grupos) return;
    Object.keys(pack.grupos).forEach(function(L){
      grupos++;
      var r=copaGrupoFixture(tk,L);
      if(!r||!r.filas||!r.filas.length) vacios.push(tk+" "+L);
    });
  });
  if(!grupos) return _dok("sin grupos de copa este año");
  return vacios.length?_dmal(vacios.length+" de "+grupos+" grupo(s) sin ningún partido listado",vacios)
                      :_dok("los "+grupos+" grupos de copa tienen su lista de partidos");
}});




devDoctorRegistrar({id:"sim_progreso_visible", area:"interfaz", n:"Simular temporadas muestra fecha, posición y campeón anterior", fn:function(){
  if(typeof _simTextoProgreso!=="function") return _dmal("_simTextoProgreso no está cargado");
  var txt=_simTextoProgreso({temp:2,tope:5,anio:2027,club:"Club de Prueba",fecha:8,totFechas:30,pos:3,campeonAnterior:"Otro Club (60 pts)"});
  var falta=[];
  if(txt.indexOf("8")<0||txt.indexOf("30")<0) falta.push("el texto no muestra la fecha (8/30)");
  if(txt.indexOf(typeof ordinal==="function"?ordinal(3):"3°")<0) falta.push("el texto no muestra la posición");
  if(txt.indexOf("Otro Club")<0) falta.push("el texto no muestra el campeón anterior");
  if(typeof avanzarRapidoLote!=="function") falta.push("avanzarRapidoLote no existe (la corrida quedaría bloqueante)");
  else if(avanzarRapidoLote.toString().indexOf("setTimeout")<0) falta.push("avanzarRapidoLote no cede el hilo (no usa setTimeout): volvería a trabar la UI");
  return falta.length?_dmal(falta.length+" problema(s)",falta)
                     :_dok("el overlay puede mostrar fecha, posición y campeón anterior; la corrida cede el hilo entre lotes");
}});

devDoctorRegistrar({id:"arco_escena_3d", area:"interfaz", n:"Penal, tiro libre y córner se patean en la cancha", fn:function(){
  var falta=[];
  if(typeof _abrirEscenaArco!=="function") falta.push("_abrirEscenaArco no está");
  if(typeof minijuegoPenal!=="function"||_docFuente(minijuegoPenal).indexOf("_abrirEscenaArco")<0) falta.push("el penal no abre la escena");
  if(typeof minijuegoTiroLibre!=="function"||_docFuente(minijuegoTiroLibre).indexOf("_abrirEscenaArco")<0) falta.push("el tiro libre no abre la escena");
  if(typeof minijuegoCorner!=="function"||_docFuente(minijuegoCorner).indexOf("_abrirEscenaArco")<0) falta.push("el córner no abre la escena");
  if(typeof mostrarAccion!=="function") falta.push("mostrarAccion no está");
  else {
    var src=_docFuente(mostrarAccion);
    if(src.indexOf("minijuegoPenal")<0) falta.push("dirigir un penal no entra al minijuego");
    var iDir=src.indexOf('P.modo==="dirigir"');
    var iForm=src.indexOf("¿Quién patea");
    if(iDir<0) falta.push("no hay atajo dirigir → escena");
    if(iForm>=0 && iDir>=0 && iForm<iDir) falta.push("el formulario de 3 sale ANTES que la cancha");
  }
  var svg=(typeof htmlArcoVivo==="function")?htmlArcoVivo({modo:"penal"}):"";
  if(!/arco-arq/.test(svg)) falta.push("el arco no trae arquero");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("se abre la escena 3d con arco y arquero, no un listado");
}});



function _docArcoSvg(){
  var NS="http://www.w3.org/2000/svg", svg=document.createElementNS(NS,"svg");
  svg.setAttribute("viewBox","0 0 360 240"); svg.setAttribute("width","360"); svg.setAttribute("height","240");
  svg.style.cssText="position:absolute;left:-9999px;top:0;visibility:hidden";
  svg.innerHTML=htmlArcoVivo({modo:"penal"});
  document.body.appendChild(svg);
  return svg;
}

function _docArcoGuante(aim, ataja){
  var svg=_docArcoSvg(), arq=svg.querySelector("#arco-arq");
  var D=_arqDestino(arq,"izq",{aim:aim,ataja:ataja});
  _arqPose(arq, D.x0+D.dx, D.y0+D.dy, D.esc, D.rot, D.brazo);
  var c=svg.querySelector("#arco-mano-izq").getCTM();
  
  var tgt=(typeof arcoL2S==="function")?arcoL2S(svg,aim.cx,aim.cy):{x:aim.cx,y:aim.cy};
  svg.remove();
  return Math.hypot(c.e-tgt.x, c.f-tgt.y);
}
function _docArcoMedir(){
  if(typeof document==="undefined"||!document.body||typeof htmlArcoVivo!=="function") return null;
  var r={};
  try{
    var svg=_docArcoSvg();
    r.altoArq=svg.querySelector("#arco-arq").getBBox().height; r.altoArco=168-38;
    svg.remove();
    var aim={cx:70,cy:60,tercio:"izq",alt:"alto",fuera:false};
    r.distAtaja=_docArcoGuante(aim,true);
    r.distGol=_docArcoGuante(aim,false);
  }catch(e){ r.error=e.message; }
  return r;
}
devDoctorRegistrar({id:"arco_arte", area:"interfaz", n:"El arco se ve como un arco (arquero, cámara, atajada)", fn:function(){
  var falta=[];
  var html=(typeof htmlArcoVivo==="function")?htmlArcoVivo({modo:"penal"}):"";
  if(!/arco-brazo-izq/.test(html)||!/arco-brazo-der/.test(html)) falta.push("el arquero no tiene brazos que se estiren");
  if(!/arcoMalla/.test(html)) falta.push("el arco no tiene red con fondo");
  if(!/arco-bola-sombra/.test(html)) falta.push("la pelota no tiene sombra en el pasto");
  if(typeof _arcoMontarSvg!=="function"||/slice/.test(String(_arcoMontarSvg))) falta.push("la cámara recorta (slice): en celu se pierden los palos");
  if(typeof _arcoPunto!=="function"||String(_arcoPunto).indexOf("getScreenCTM")<0) falta.push("el dedo no se traduce con la matriz real del SVG");
  var m=_docArcoMedir();
  if(m&&m.error) falta.push("medición falló: "+m.error);
  else if(m){
    var prop=m.altoArq/m.altoArco;
    if(!(prop>0.62&&prop<0.9)) falta.push("el arquero mide "+Math.round(prop*100)+"% del arco (una persona real: ~75%)");
    if(!(m.distAtaja<12)) falta.push("cuando ataja, el guante queda a "+Math.round(m.distAtaja)+" de la pelota");
    if(!(m.distGol>10)) falta.push("cuando es gol por su lado, el guante igual toca la pelota ("+Math.round(m.distGol)+")");
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta)
    :_dok(m?("arquero "+Math.round(m.altoArq/m.altoArco*100)+"% del arco; guante a "+Math.round(m.distAtaja)+" cuando ataja, a "+Math.round(m.distGol)+" cuando no llega"):"arte presente (sin DOM para medir)");
}});



devDoctorRegistrar({id:"ajustes_ventana", area:"interfaz", n:"Ajustes abre como ventana y trae el login por código", fn:function(){
  var falta=[];
  if(typeof abrirAjustes!=="function") falta.push("abrirAjustes no existe");
  if(typeof document!=="undefined"){
    var b=document.getElementById("btnAjustes");
    if(b && String(b.onclick).indexOf("abrirAjustes")<0) falta.push("el ⚙️ no abre la ventana");
    if(typeof vistaAjustes==="function"){
      var vista=document.getElementById("vista"), antes=vista?vista.innerHTML.length:0;
      var host=document.createElement("div");
      try{ vistaAjustes(host); }catch(e){ falta.push("vistaAjustes explota: "+e.message); }
      var despues=vista?vista.innerHTML.length:0;
      if(!host.querySelector(".panel")) falta.push("vistaAjustes no pinta en la ventana");
      if(despues!==antes) falta.push("algo de Ajustes se pintó en #vista en vez de la ventana (una envoltura sin host)");
      if(typeof nubeActiva==="function"&&nubeActiva()&&!(typeof nubeLogueado==="function"&&nubeLogueado())){
        if(!/Código al correo/.test(host.textContent)) falta.push("la cuenta no ofrece código al correo");
        var foco=host.querySelector(".nube-login");
        if(!foco) falta.push("no aparece el formulario de cuenta");
      }
    }
  }
  if(typeof nubePedirCodigo!=="function"||typeof nubeVerificarCodigo!=="function") falta.push("falta el flujo OTP en nube.js");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("⚙️ abre ventana; todo se pinta adentro; código al correo disponible");
}});



function devProbarLoginCodigo(){
  var t0=Date.now(), falta=[];
  if(typeof nubePedirCodigo!=="function"||typeof nubeVerificarCodigo!=="function")
    return Promise.resolve({ok:false, txt:"falta el flujo OTP", detalle:["nubePedirCodigo/nubeVerificarCodigo"]});
  var fetchOrig=window.fetch, sesion=null, llamadas=[];
  try{ sesion=localStorage.getItem(NUBE_LLAVE_SESION); }catch(e){}
  var hastaOrig=_nubeOtpHasta;
  window.fetch=function(u,o){
    u=String(u); llamadas.push(u);
    function J(st,j){ return Promise.resolve(new Response(JSON.stringify(j),{status:st,headers:{"Content-Type":"application/json"}})); }
    if(u.indexOf("/auth/v1/otp")>=0) return J(200,{});
    if(u.indexOf("/auth/v1/verify")>=0){
      var bd={}; try{ bd=JSON.parse(o.body); }catch(e){}
      return bd.token==="424242"?J(200,{access_token:"t",refresh_token:"r",expires_in:3600,user:{id:"dev",email:bd.email}}):J(400,{msg:"Token has expired or is invalid"});
    }
    return J(200,[]);
  };
  _nubeOtpHasta=0;
  var mail="doctor@futbolini.test";
  function restaurar(){
    window.fetch=fetchOrig; _nubeOtpHasta=hastaOrig;
    try{ if(sesion) localStorage.setItem(NUBE_LLAVE_SESION,sesion); else localStorage.removeItem(NUBE_LLAVE_SESION); }catch(e){}
  }
  return nubePedirCodigo(mail).then(function(r){
    if(!r.ok) falta.push("pedir código falla: "+r.msg);
    if(!llamadas.some(function(u){ return u.indexOf("/auth/v1/otp")>=0; })) falta.push("no llama a /auth/v1/otp");
    return nubePedirCodigo(mail);
  }).then(function(r2){
    if(r2.ok) falta.push("deja pedir otro código al tiro (sin espera de 60 s)");
    return nubeVerificarCodigo(mail,"000000");
  }).then(function(r3){
    if(r3.ok) falta.push("acepta un código malo");
    return nubeVerificarCodigo(mail,"424242");
  }).then(function(r4){
    if(!r4.ok) falta.push("rechaza el código bueno: "+r4.msg);
    else if(!(typeof nubeLogueado==="function"&&nubeLogueado())) falta.push("verificó pero no quedó la sesión");
    else if(nubeEmail()!==mail) falta.push("la sesión quedó con otro correo");
  }).catch(function(e){ falta.push("explotó: "+(e&&e.message)); })
  .then(function(){
    restaurar();
    return {ok:!falta.length, ms:Date.now()-t0, detalle:falta,
      txt:falta.length?(falta.length+" problema(s)"):"pide, espera 60 s, rechaza el malo, entra con el bueno; sesión restaurada"};
  });
}




function devEconomiaClubes(anio, base){
  anio=anio||2026;
  var snap=(typeof E!=="undefined"&&E&&typeof clonarPartida==="function")?clonarPartida(E):null;
  var out=[];
  try{
    activarLiga(base||baseEra(anio));
    var D=datosEra(base||baseEra(anio)), ids=Object.keys(D.info||{});
    ids.forEach(function(id){
      try{
        if(nuevaPartida(id,anio,"historico")===false) return;
        var ing=ingresosAnuales(), eg=egresosAnuales();
        var locales=(E.calendario||[]).filter(function(p){ return p.local&&!p.amistoso; }).length;
        var taq=taquilla({tipo:"liga",local:true}).ingreso*locales;
        var fijos=ing.tv+ing.sponsors+ing.socios+(ing.digital||0);
        var nivel=(typeof mediaPlantel==="function")?Math.round(mediaPlantel()):0;
        out.push({id:id, n:E.clubNombre, nivel:nivel, planilla:eg.planilla, operacion:eg.operacion,
          fijos:Math.round(fijos), taquilla:Math.round(taq), balance:Math.round(fijos+taq-eg.planilla-eg.operacion-eg.intereses)});
      }catch(e){ out.push({id:id, error:e.message}); }
    });
  } finally {
    if(snap&&typeof restaurarPartida==="function") restaurarPartida(snap);
  }
  return out.sort(function(a,b){ return (b.nivel||0)-(a.nivel||0); });
}










var _CAL_CLAVES=["plantel","ind","memoria","logros","_memId"];
function _calFoto(){ var f={}; _CAL_CLAVES.forEach(function(k){ f[k]=(k in E)?JSON.stringify(E[k]):undefined; }); return f; }
function _calVolver(f){ _CAL_CLAVES.forEach(function(k){ if(f[k]===undefined) delete E[k]; else E[k]=JSON.parse(f[k]); }); }
function _calNuevo(n, difs){
  n=n||120; difs=difs||[-12,-6,0,6,12];
  if(!E||typeof iniciarPartido!=="function") return null;
  var st={n:n, difs:difs, out:[], esc:[], i:0, j:0, hechos:0, total:n*difs.length*2, snap:clonarPartida(E), mathR:Math.random, rnd:null};
  if(typeof azarFijo==="function"&&typeof semilla==="function") st.rnd=azarFijo(semilla("calibrar|"+(E.club||"")+"|"+n+"|"+difs.join(",")));
  

  st.moldes=(E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }); if(E.ind) E.ind.moral=60;
  E._bulkSim=true;
  var fz=fuerzaEquipo(onceIdeal()); st.mio=(fz.ataque+fz.orden)/2;
  difs.forEach(function(d){ [true,false].forEach(function(local){ st.esc.push({d:d,local:local,w:0,e:0,l:0,wi:0,ei:0,li:0}); }); });
  st.foto=_calFoto();
  return st;
}
function _calPaso(st, cuantos){
  if(st.rnd) Math.random=st.rnd;
  try{
    while(cuantos-- > 0 && st.i<st.esc.length){
      var s=st.esc[st.i], d=s.d, local=s.local;
      


      var part=Object.assign({},st.moldes[st.j%st.moldes.length],{local:local, fuerzaRival:Math.round(st.mio-d), jugado:false, tipo:"liga", fecha:"cal"+st.j});
      var P=iniciarPartido(part,"simular"); correrHasta(P,90);
      var gm=local?P.gl:P.gv, gr=local?P.gv:P.gl;
      if(gm>gr) s.w++; else if(gm===gr) s.e++; else s.l++;
      _calVolver(st.foto);
      var a={id:"_a",fuerza:st.mio}, b={id:"_b",fuerza:st.mio-d};
      var g=local?_golesSimulados(a,b):_golesSimulados(b,a);
      var ga=local?g[0]:g[1], gb=local?g[1]:g[0];
      if(ga>gb) s.wi++; else if(ga===gb) s.ei++; else s.li++;
      st.hechos++;
      if(++st.j>=st.n){
        var ptsM=(3*s.w+s.e)/st.n, ptsI=(3*s.wi+s.ei)/st.n;
        st.out.push({dif:d, local:local, motor:[s.w,s.e,s.l], ia:[s.wi,s.ei,s.li], ptsMotor:Math.round(ptsM*100)/100, ptsIA:Math.round(ptsI*100)/100, brecha:Math.round((ptsM-ptsI)*100)/100});
        st.i++; st.j=0;
      }
    }
  } finally { Math.random=st.mathR; }
  return st.i>=st.esc.length;
}
function _calCerrar(st){ Math.random=st.mathR; restaurarPartida(st.snap); }
function devCalibrarMotor(n, difs){
  var st=_calNuevo(n, difs); if(!st) return null;
  try{ _calPaso(st, Infinity); } finally { _calCerrar(st); }
  return st.out;
}
function devCalibrarMotorAsync(n, difs, onProgreso, onListo){
  var st=_calNuevo(n, difs); if(!st){ if(onListo) onListo(null); return null; }
  var ctl={cancelar:false};
  function paso(){
    var fin=false;
    try{ fin=ctl.cancelar||(E&&E._bulkCancel)||_calPaso(st, 40); }
    catch(e){ _calCerrar(st); if(onListo) onListo(null, e); return; }
    if(onProgreso) onProgreso(st.hechos, st.total);
    if(fin){ var canc=ctl.cancelar||(E&&E._bulkCancel); _calCerrar(st); if(E) delete E._bulkCancel; if(onListo) onListo(canc?null:st.out); return; }
    setTimeout(paso, 0);
  }
  setTimeout(paso, 0);
  return ctl;
}


devDoctorRegistrar({id:"fuerza_calibrada", area:"motor", pesado:true, n:"Tu once rinde lo que dice la tabla (no hay ventaja por ser el jugador)", fn:function(){
  if(typeof nuevaPartida!=="function"||typeof fuerzaEquipo!=="function") return _dok("sin motor");
  var snap=(E&&typeof clonarPartida==="function")?clonarPartida(E):null, falta=[], det=[];
  try{
    ["CC","AUD","LIM"].forEach(function(id){
      if(nuevaPartida(id,2026,"historico")===false) return;
      var fz=fuerzaEquipo(onceIdeal()), ef=(fz.ataque+fz.orden)/2, t=fuerzaTablaPropia();
      var dif=Math.round((ef-t)*10)/10;
      det.push(id+": tabla "+t+" · tu once "+Math.round(ef*10)/10+" · dif "+dif);
      if(Math.abs(dif)>2) falta.push(id+" juega "+dif+" puntos distinto de lo que es en la tabla");
    });
  } finally { if(snap) restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" club(es) descalibrados",falta.concat(det)):_dok("tu once = fuerza de tabla (±2)",det);
}});
devDoctorRegistrar({id:"economia_escala", area:"motor", pesado:true, n:"Nadie se hace rico (ni quiebra) solo por ser grande o chico", fn:function(){
  if(typeof devEconomiaClubes!=="function") return _dok("sin radiografía");
  var r=devEconomiaClubes(2026).filter(function(x){ return !x.error; });
  if(!r.length) return _dmal("no se pudo medir ningún club");
  var bal=r.map(function(x){ return x.balance; }), max=Math.max.apply(null,bal), min=Math.min.apply(null,bal);
  var top=r.filter(function(x){ return x.balance===max; })[0], bot=r.filter(function(x){ return x.balance===min; })[0];
  var txt="balance anual sin gestionar: de "+min+" ("+bot.id+") a +"+max+" ("+top.id+")";
  var falta=[];
  if(max>1200) falta.push(top.id+" gana "+max+" al año sin hacer nada: la plata deja de importar");
  if(min<-900) falta.push(bot.id+" pierde "+(-min)+" al año hagas lo que hagas");
  if(max-min>2000) falta.push("la brecha entre clubes ("+(max-min)+") hace el juego trivial arriba e imposible abajo");
  return falta.length?_dmal(txt,falta):_dok(txt);
}});
devDoctorRegistrar({id:"motor_vs_ia", area:"simulacion", pesado:true, n:"Tus partidos responden a la fuerza igual que los de la IA", fn:function(){
  if(typeof devCalibrarMotor!=="function"||!E) return _dok("sin partida");
  if(E._fuerzaV!==2) return _dok("partida con escala vieja (anterior a 7.9029): no aplica");
  


  var r=devCalibrarMotor(200,[-10,0,10]);
  var m=r.reduce(function(s,x){ return s+x.brecha; },0)/r.length;
  var det=r.map(function(x){ return "dif "+x.dif+(x.local?" L":" V")+": motor "+x.ptsMotor+" pts vs IA "+x.ptsIA; });
  var txt="brecha media "+(Math.round(m*100)/100)+" pts/partido";
  return Math.abs(m)>0.25?_dmal(txt+(m>0?": el club del jugador saca ventaja":": el club del jugador queda castigado"),det):_dok(txt,det);
}});




devDoctorRegistrar({id:"offline_listo", area:"interfaz", n:"Se juega sin internet y no se sirve código viejo", fn:function(){
  if(typeof document==="undefined") return _dok("sin DOM");
  var falta=[], det=[];
  var v=(typeof VERSION!=="undefined")?VERSION:"?";
  var viejos=[].slice.call(document.querySelectorAll("script[src],link[rel=stylesheet][href]")).map(function(n){ return n.getAttribute("src")||n.getAttribute("href"); })
    .filter(function(u){ return u && !/^(https?:)?\/\//.test(u) && /\?v=/.test(u) && u.split("?v=")[1]!==v; });
  if(viejos.length) falta.push(viejos.length+" archivo(s) con ?v= distinto de "+v+" (el navegador puede servir código viejo): "+viejos.slice(0,3).join(", "));
  if(!document.querySelector('link[rel=manifest]')) falta.push("falta el manifiesto (no se puede instalar como app)");
  if(typeof offlineRegistrar!=="function"||typeof panelOffline!=="function") falta.push("falta offline.js");
  if(typeof offlineSoportado==="function"&&offlineSoportado()){
    var ctl=navigator.serviceWorker&&navigator.serviceWorker.controller;
    det.push(ctl?"service worker activo":"service worker todavía no controla la página (recargá una vez)");
    if(typeof OFFLINE!=="undefined"&&OFFLINE.estado) det.push(OFFLINE.estado.archivos+" archivos guardados · v"+OFFLINE.estado.version);
    if(typeof OFFLINE!=="undefined"&&OFFLINE.estado&&OFFLINE.estado.version!==v) falta.push("la copia offline es de v"+OFFLINE.estado.version+", el juego es v"+v);
  } else det.push("abierto como archivo o sin soporte: el modo sin internet se activa al jugarlo desde la web");
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat(det)):_dok("versiones al día"+(det.length?" · "+det[0]:""),det);
}});



devDoctorRegistrar({id:"calendario_vivo", area:"interfaz", n:"El Calendario muestra tu tabla real y repeticiones honestas", fn:function(){
  if(!E||typeof mundoFilasLiga!=="function"||typeof _ligaKeyJugador!=="function") return _dok("sin partida");
  if(!E.mundo&&typeof mundoInit==="function") mundoInit();
  var k=_ligaKeyJugador(), falta=[];
  if(k&&E.mundo&&E.mundo.ligas&&E.mundo.ligas[k]&&E.tabla&&E.tabla[E.club]){
    var fila=mundoFilasLiga(k).filter(function(f){ return f.id===E.club; })[0], t=E.tabla[E.club];
    if(!fila) falta.push("tu club no aparece en la tabla del Calendario");
    else if(fila.pj!==t.pj||fila.pts!==t.pts) falta.push("el Calendario dice "+fila.pj+" PJ / "+fila.pts+" pts y la tabla real "+t.pj+" / "+t.pts);
  }
  if(typeof modalRepeticion==="function"&&String(modalRepeticion).indexOf("statsReales")<0)
    falta.push("la repetición muestra estadísticas aunque estén en cero (se ven rotas en partidos simulados)");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("tabla del Calendario = tabla real; repeticiones sin datos inventados");
}});




function _docMismo(a,b){ a=(a||[]).slice().sort(); b=(b||[]).slice().sort(); return a.length===b.length&&a.every(function(x,i){ return x===b[i]; }); }
devDoctorRegistrar({id:"universo_ligas", area:"motor", n:"El país del Calendario es el que se juega (ascensos incluidos)", fn:function(){
  if(!E||!E.mundo) return _dok("sin partida");
  if(!(E.eraBase===2026||E.eraBase==="2026"||E.eraBase==="2026b"||E.eraBase==="2026c")) return _dok("esta época no usa ascensos entre divisiones");
  if(E.mundo.ver!==2) return _dmal("el registro del país es el viejo (dos universos): se rearma al jugar la próxima fecha");
  var falta=[], L=E.mundo.ligas||{}, M=E.ligaMod||{};
  if(L["2026"]&&M[2026]&&!_docMismo(L["2026"].ids,M[2026])) falta.push("Primera del Calendario ≠ Primera vigente ("+L["2026"].ids.filter(function(id){ return M[2026].indexOf(id)<0; }).join(",")+" sobran)");
  if(L["2026b"]&&M["2026b"]&&!_docMismo(L["2026b"].ids,M["2026b"])) falta.push("la B del Calendario ≠ la B vigente ("+L["2026b"].ids.filter(function(id){ return M["2026b"].indexOf(id)<0; }).join(",")+" sobran)");
  if(M["2026c"]&&(L["2026cN"]||L["2026cS"])){
    var c=((L["2026cN"]||{}).ids||[]).concat((L["2026cS"]||{}).ids||[]);
    if(!_docMismo(c,M["2026c"])) falta.push("la Segunda del Calendario ≠ la Segunda vigente");
  }
  var w=[["resolverCopa",typeof resolverCopa==="function"&&resolverCopa._uni],["finDeTemporada",typeof finDeTemporada==="function"&&finDeTemporada._uni],
    ["procesarAscensoDescenso",typeof procesarAscensoDescenso==="function"&&procesarAscensoDescenso._uni],["_ordenSimDiv",typeof _ordenSimDiv==="function"&&_ordenSimDiv._uni]];
  w.forEach(function(x){ if(!x[1]) falta.push(x[0]+" no está enganchado al registro único"); });
  return falta.length?_dmal(falta.length+" descuadre(s)",falta):_dok("ligas del Calendario = divisiones vigentes; copas y cierre enganchados");
}});
devDoctorRegistrar({id:"universo_copas_jugador", area:"motor", n:"Tus partidos de copa están en las tablas y cuadros del país", fn:function(){
  if(!E||!E.mundo||E.mundo.ver!==2||!E.calendario) return _dok("sin registro único todavía");
  var falta=[], n=0;
  E.calendario.forEach(function(p){
    if(!p||!p.jugado||p.tipo!=="copa") return;
    var tor=p.torneo==="Copa Chile"?"chile":(p.torneo==="Copa de la Liga"?"copaLiga":(p.torneo==="Liguilla de Ascenso"?"ligB":null));
    if(!tor) return;
    n++;
    var a=p.local?E.club:p.rivalId, b=p.local?p.rivalId:E.club, ok=false;
    if(/^Grupo /.test(p.ronda||"")){
      var g=E.mundo.copas[tor]&&E.mundo.copas[tor].grupos&&E.mundo.copas[tor].grupos[(p.ronda||"").replace(/^Grupo\s+/,"")];
      if(!g){ falta.push(p.torneo+" "+p.ronda+": el grupo no existe en el país"); return; }
      ok=Object.keys(g.res||{}).some(function(k){ var x=k.split("|"); return x[1]===a&&x[2]===b; });
    } else {
      var L=(typeof mundoLlaveDe==="function")?mundoLlaveDe(p):null;
      ok=!!(L&&L.t.legs[L.i]);
    }
    if(!ok) falta.push(p.torneo+" "+p.ronda+" vs "+(p.rivalNombre||p.rivalId)+" ("+(p.f?p.f.d+"/"+p.f.m:"")+") no está en el registro");
  });
  if(!n) return _dok("todavía no jugaste copa este año");
  return falta.length?_dmal(falta.length+" de "+n+" partido(s) tuyos no cuentan en el país",falta):_dok("tus "+n+" partido(s) de copa cuentan en las tablas y cuadros");
}});
devDoctorRegistrar({id:"universo_liguilla", area:"motor", n:"La liguilla de la B tiene cuadro y sube el que la gana", fn:function(){
  if(!E||!E.mundo||E.mundo.ver!==2) return _dok("sin registro único todavía");
  var lb=E.mundo.ligB;
  if(!lb) return _dok("la B todavía no termina su fase regular");
  var falta=[];
  if(!lb.rondas||!lb.rondas.Cuartos||lb.rondas.Cuartos.length!==3) falta.push("cuartos incompletos (deben ser 3: 3°–8°, 4°–7°, 5°–6°)");
  if(lb.rondas.Semifinal&&lb.rondas.Semifinal.every(function(t){ return t.a!==lb.tabla[1]&&t.b!==lb.tabla[1]; })) falta.push("el 2° de la fase regular no está en semis");
  (E.calendario||[]).forEach(function(p){
    if(!p||p.torneo!=="Liguilla de Ascenso") return;
    var L=(typeof mundoLlaveDe==="function")?mundoLlaveDe(p):null;
    if(!L) falta.push("tu partido de "+p.ronda+" vs "+(p.rivalNombre||p.rivalId)+" no es una llave del cuadro");
  });
  if(lb.campeon&&E.ascensoAnio===E.anio&&E.ligaMod&&(E.ligaMod[2026]||[]).indexOf(lb.campeon)<0)
    falta.push(((typeof _nomClub==="function")?_nomClub(lb.campeon):lb.campeon)+" ganó la liguilla pero no subió");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("cuadro completo"+(lb.campeon?"; campeón "+((typeof _nomClub==="function")?_nomClub(lb.campeon):lb.campeon):""));
}});


devDoctorRegistrar({id:"rivales_con_nombre", area:"motor", n:"Todos tus rivales salen con jugadores con nombre", fn:function(){
  if(!E||!E.calendario||typeof plantelRival!=="function") return _dok("sin partida");
  var relleno=/^el \d+ de /i, malos={}, n=0;
  var snap=(typeof clonarPartida==="function")?clonarPartida(E):null;
  try{
    E.calendario.forEach(function(p){
      if(!p||(!p.rivalId&&!p.rivalNombre)) return;
      n++;
      [p.rivalId||p.rivalNombre, p.rivalNombre||p.rivalId].forEach(function(q){
        var xi=plantelRival(q, p.fuerzaRival)||[];
        if(xi.length<11||xi.some(function(j){ return !j||!j.n||relleno.test(j.n); })) malos[(p.torneo||(p.tipo==="liga"?"liga":p.tipo))+" vs "+(p.rivalNombre||p.rivalId)]=1;
      });
    });
  } finally { if(snap&&typeof restaurarPartida==="function") restaurarPartida(snap); }
  var lista=Object.keys(malos);
  return lista.length?_dmal(lista.length+" rival(es) con once de relleno",lista.slice(0,8)):_dok("los rivales de tus "+n+" partidos tienen once con nombre");
}});


devDoctorRegistrar({id:"calendario_sin_saltos", area:"motor", n:"Ningún partido queda salteado en tu calendario", fn:function(){
  if(!E||!E.calendario) return _dok("sin partida");
  var salt=E.calendario.slice(0,Math.min(E.idx||0,E.calendario.length)).filter(function(p){ return p&&!p.jugado; });
  var falta=salt.map(function(p){ return (p.torneo||(p.tipo==="liga"?"liga":p.tipo))+(p.ronda?" "+p.ronda:"")+" vs "+(p.rivalNombre||p.rivalId)+" ("+(p.f?p.f.d+"/"+p.f.m:"")+")"; });
  
  if(typeof _insertarYOrdenar==="function"){
    var E0=E, prueba={calendario:[{f:{m:3,d:1},jugado:true},{f:{m:3,d:8},jugado:false},{f:{m:3,d:15},jugado:false}], idx:0};
    try{
      E=prueba; _insertarYOrdenar([{f:{m:4,d:1},jugado:false}]); E.idx++;
      if(E.calendario[E.idx]!==prueba.calendario[1]) falta.push("insertar una llave durante un partido se saltea el siguiente (prueba: quedó en el "+(E.idx+1)+"° en vez del 2°)");
    }finally{ E=E0; }
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sin partidos salteados; insertar llaves no mueve el puntero de más");
}});
devDoctorRegistrar({id:"llave_global", area:"motor", n:"Las llaves se definen por el global (y la tanda también)", fn:function(){
  var falta=[];
  if(typeof _mGlobal!=="function") return _dmal("mundo.js sin cuadros");
  var g=_mGlobal({unica:false, legs:[{ga:2,gb:1},{ga:1,gb:0}]});
  if(g[0]!==2||g[1]!==2) falta.push("ida 2-1 y vuelta 1-0 (local el otro) debería dar 2-2 en el global y da "+g.join("-"));
  if(typeof marcadorDefine!=="function"||!marcadorDefine._uni) falta.push("la tanda no mira el global del cuadro (miraba solo el partido de vuelta)");
  if(typeof intentarDesempate==="function"&&String(intentarDesempate).indexOf("m[0]!==m[1]")>=0) falta.push("después del alargue se corta sin tanda si la vuelta no está empatada aunque el global sí");
  if(typeof pideProrroga==="function"&&pideProrroga({tipo:"copa",torneo:"Liguilla de Ascenso",ronda:"Cuartos"})) falta.push("los cuartos de la liguilla tienen alargue (las bases dicen penales directo)");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("global bien sumado; tanda y alargue según las bases");
}});



function devMedirGoles(n){
  n=n||120;
  if(!E||!E.calendario||typeof iniciarPartido!=="function"||typeof clonarPartida!=="function") return null;
  var molde=E.calendario.filter(function(p){ return p&&p.tipo==="liga"; });
  if(!molde.length) return null;
  var snap=clonarPartida(E), bulk=E._bulkSim, g=0, emp=0, g4=0;
  try{
    for(var i=0;i<n;i++){
      E._bulkSim=true;
      var pp=Object.assign({},molde[i%molde.length],{jugado:false});
      var P=iniciarPartido(pp,"simular"); correrHasta(P,90);
      var a=P.gl, b=P.gv; g+=a+b; if(a===b) emp++; if(Math.abs(a-b)>=4) g4++;
      restaurarPartida(snap);
    }
  } finally { restaurarPartida(snap); E._bulkSim=bulk; }
  return { n:n, goles:g/n, empates:emp/n, goleadas:g4/n };
}


function devMedirCorreccion(n){
  n=n||150;
  if(!E||!E.calendario||typeof aplicarMomento!=="function") return null;
  var molde=E.calendario.filter(function(p){ return p&&p.tipo==="liga"; });
  if(!molde.length) return null;
  var snap=clonarPartida(E), bulk=E._bulkSim;
  var casos={nada:{}, ataque:{ataque:5,riesgoPlan:3,desgaste:2}, cerrar:{orden:4,ataque:-3,riesgoPlan:-1}}, out={};
  try{
    Object.keys(casos).forEach(function(k){
      var gf=0, gc=0;
      for(var i=0;i<n;i++){
        E._bulkSim=true;
        var pp=Object.assign({},molde[i%molde.length],{jugado:false});
        var P=iniciarPartido(pp,"simular"); correrHasta(P,60);
        var m0=miMarcador(P); aplicarMomento(P,casos[k]); correrHasta(P,90);
        var m1=miMarcador(P); gf+=m1[0]-m0[0]; gc+=m1[1]-m0[1];
        restaurarPartida(snap);
      }
      out[k]={gf:gf/n, gc:gc/n};
    });
  } finally { restaurarPartida(snap); E._bulkSim=bulk; }
  return out;
}
devDoctorRegistrar({id:"correcciones_pesan", area:"motor", n:"Las decisiones en vivo se notan (y cada una dice qué hace)", fn:function(){
  var falta=[];
  if(typeof aplicarMomento!=="function"||typeof peligro!=="function"||typeof iniciarPartido!=="function") return _dmal("sin motor de partido");
  var molde=(E&&E.calendario||[]).filter(function(p){ return p&&p.tipo==="liga"; })[0];
  if(!molde) return _dok("sin partida para medir");
  var snap=clonarPartida(E), bulk=E._bulkSim, det="";
  try{
    E._bulkSim=true;
    var base=iniciarPartido(Object.assign({},molde,{jugado:false}),"simular");
    base.min=60; base.iner={cor:0,ataj:0,falta:0};
    var copia=function(){ var q=Object.assign({},base); q.iner={cor:0,ataj:0,falta:0}; return q; };
    var p0=peligro(copia());
    var todas=[].concat(TACTICAS_INICIO,TACTICAS_ABAJO,TACTICAS_ARRIBA,TACTICAS_EMPATE);
    todas.forEach(function(o){
      var q=copia(); aplicarMomento(q,o.ef); var p1=peligro(q), ef=o.ef||{};
      if((ef.ataque||0)>=4 && p1.yo<p0.yo*1.10) falta.push("«"+o.t+"» casi no suma llegadas ("+Math.round((p1.yo/p0.yo-1)*100)+" %)");
      if((ef.orden||0)>=3 && p1.el>p0.el*0.92) falta.push("«"+o.t+"» casi no cierra ("+Math.round((p1.el/p0.el-1)*100)+" % de llegadas del rival)");
    });
    if(typeof efectoLegible!=="function") falta.push("las alternativas no dicen qué hacen (sin efectoLegible)");
    if(typeof MOMENTO_OPCIONES==="undefined"||MOMENTO_OPCIONES<5) falta.push("hay 4 alternativas o menos por momento");
    
    if(typeof efectoApoyo!=="function") falta.push("las barras de ánimo/confianza/criterio son adorno (sin efectoApoyo)");
    else {
      var qh=copia(); qh.apoyo={hinchada:90,plantel:90,criterio:50,momentos:0}; var ph=peligro(qh);
      if(!(ph.yo>p0.yo && ph.el<p0.el)) falta.push("hinchada y plantel altos no cambian el partido");
    }
    if(typeof arengarBarra!=="function") falta.push("sin botón de la barra");
    else {
      var h0=E.ind.hinchada, qb=copia(); qb.apoyo={hinchada:50,plantel:50,criterio:50,momentos:0}; qb.lineas=[];
      var r1=arengarBarra(qb), r2=arengarBarra(qb);
      if(!r1||r2) falta.push("la barra se puede arengar "+(r1?"más de una vez":"cero veces")+" por partido");
      if(E.ind.hinchada!==Math.min(100,h0+1)) falta.push("arengar a la barra no suma +1 de hinchada ("+h0+" → "+E.ind.hinchada+")");
    }
    var qa=copia(); aplicarMomento(qa,{ataque:5,riesgoPlan:3}); var pa=peligro(qa);
    var qc=copia(); aplicarMomento(qc,{orden:4,ataque:-3,riesgoPlan:-1}); var pc=peligro(qc);
    det="ir a buscarlo: llegadas propias "+(pa.yo/p0.yo*100-100).toFixed(0)+" %, del rival +"+(pa.el/p0.el*100-100).toFixed(0)+" % · cerrarse: rival "+(pc.el/p0.el*100-100).toFixed(0)+" %";
  } finally { restaurarPartida(snap); E._bulkSim=bulk; }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});
devDoctorRegistrar({id:"gol_se_ve", area:"interfaz", n:"El gol se ve (también en modo liviano) y el del rival no molesta", fn:function(){
  var falta=[];
  if(typeof document==="undefined"||!document.body) return _dok("sin pantalla");
  if(typeof golCelDuracion!=="function") return _dmal("sin golCelDuracion");
  var b=document.body, tenia=b.classList.contains("perf");
  var prueba=function(clase){ var d=document.createElement("div"); d.className=clase; d.style.visibility="hidden"; b.appendChild(d);
    var ms=parseFloat(getComputedStyle(d).animationDuration)*1000||0; d.remove(); return ms; };
  try{
    b.classList.add("perf");
    var cel=prueba("gol-cel"), toast=prueba("gol-toast");
    if(cel<800) falta.push("en modo liviano el festejo dura "+Math.round(cel)+" ms: el gol es un parpadeo invisible");
    if(toast<800) falta.push("en modo liviano el aviso de gol rival dura "+Math.round(toast)+" ms");
  } finally { b.classList.toggle("perf",tenia); }
  if(!tenia && golCelDuracion(true)<2500) falta.push("el gol propio dura menos de 2,5 s");
  if(golCelDuracion(false)>=golCelDuracion(true)) falta.push("el gol rival se festeja igual o más que el propio");
  if(String(celebrarGol).indexOf("gol-toast")<0) falta.push("el gol rival tapa la pantalla completa");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("gol propio "+golCelDuracion(true)+" ms con reloj detenido · rival: zócalo de "+golCelDuracion(false)+" ms");
}});
devDoctorRegistrar({id:"canal_coherente", area:"contenido", n:"El canal de TV calza con la época y el torneo", fn:function(){
  var falta=[];
  if(typeof canalDelPartido!=="function"||!E) return _dok("sin partida");
  var a0=E.anio, eb=E.eraBase;
  try{
    E.eraBase="historico";
    [1991,1998,2008,2015].forEach(function(an){ E.anio=an;
      var c=canalDelPartido({tipo:"liga",local:true,rivalId:"x"});
      if(/TNT/.test(c.n)) falta.push(an+": dice "+c.n+" (TNT Sports llegó en 2019)");
      var cl=canalDelPartido({tipo:"copa",torneo:"Copa Libertadores",local:true,rivalId:"x"});
      if(/ESPN|TNT/.test(cl.n)&&an<2019) falta.push(an+": la Libertadores sale por "+cl.n);
    });
    E.anio=2026;
    var am=canalDelPartido({tipo:"amistoso",local:true,rivalId:"x"});
    if(/TNT|ESPN|CDF/.test(am.n)) falta.push("un amistoso sale por "+am.n);
    var lg=canalDelPartido({tipo:"liga",local:true,rivalId:"x"});
    if(!lg.d||lg.d.length<12) falta.push("el canal no dice qué torneo es");
  } finally { E.anio=a0; E.eraBase=eb; }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("canal según la época (abierta → CDF → TNT) y amistosos sin TV");
}});
devDoctorRegistrar({id:"dominio_final", area:"motor", n:"Al final del partido hay gráfico de dominio y consejos para mejorar", fn:function(){
  var falta=[];
  if(typeof registrarDominio!=="function"||typeof consejosPartido!=="function") return _dmal("sin gráfico de dominio");
  var molde=(E&&E.calendario||[]).filter(function(p){ return p&&p.tipo==="liga"; })[0];
  if(!molde) return _dok("sin partida para medir");
  var snap=clonarPartida(E), bulk=E._bulkSim, det="";
  try{
    E._bulkSim=true;
    var P=iniciarPartido(Object.assign({},molde,{jugado:false}),"simular"); correrHasta(P,90);
    var n=(P.dom||[]).length;
    if(n<15) falta.push("el partido registró solo "+n+" tramos de dominio (se necesitan 15+)");
    var vs=(P.dom||[]).map(function(x){ return x.v; }), rango=vs.length?Math.max.apply(null,vs)-Math.min.apply(null,vs):0;
    if(n && rango<0.2) falta.push("la curva es plana (rango "+rango.toFixed(2)+"): no muestra los momentos del partido");
    var c=consejosPartido(P);
    if(!c.length||c.length>3) falta.push(c.length+" consejos (se esperan 1 a 3)");
    c.forEach(function(x){ if(!/^Para /.test(x.t)) falta.push("consejo que no dice qué mejorar: «"+x.t+"»"); });
    det=n+" tramos · rango "+rango.toFixed(2)+" · "+c.map(function(x){ return x.t; }).join(" / ");
  } finally { restaurarPartida(snap); E._bulkSim=bulk; }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});
devDoctorRegistrar({id:"llaves_en_vivo", area:"interfaz", n:"Las llaves ajenas de tu ronda se pueden ver en vivo", fn:function(){
  if(typeof llavesEnVivo!=="function"||typeof marcarLlavesParaVer!=="function") return _dmal("sin vista de llaves en vivo");
  var lb=E&&E.mundo&&E.mundo.ligB;
  var pend=(E&&E.calendario||[]).slice(E.idx||0).find(function(p){ return p&&!p.jugado; });
  if(!lb||!pend||pend.torneo!=="Liguilla de Ascenso") return _dok("sin liguilla en curso (nada que ver)");
  var ant={Semifinal:"Cuartos",FINAL:"Semifinal"}[pend.ronda];
  if(!ant||!lb.rondas[ant]) return _dok("tu primera ronda de liguilla");
  var ajenas=lb.rondas[ant].filter(function(t){ return !(t.a===E.club||t.b===E.club)&&t.gana; });
  if(!ajenas.length) return _dok("sin llaves ajenas resueltas");
  var L=E.llavesVer;
  if(!L||L.ronda!==ant||L.anio!==E.anio) return _dmal("los "+ant.toLowerCase()+" se jugaron y no hay cómo verlos",["solo llegó un aviso: falta marcarLlavesParaVer(\"ligB\",\""+ant+"\")"]);
  return _dok(ajenas.length+" llave(s) de "+ant+" para ver"+(L.vista?" (ya las viste)":""));
}});
devDoctorRegistrar({id:"cancha_cenital", area:"interfaz", n:"La cancha del partido: proporción real, liviana y con repetición del gol", fn:function(){
  var falta=[];
  if(typeof _cvSize!=="function"||typeof _cvDraw!=="function"||typeof _cvNuevoEstado!=="function") return _dmal("sin cancha cenital");
  if(typeof document==="undefined"||!document.body) return _dok("sin pantalla");
  var caja=document.createElement("div"); caja.style.cssText="position:absolute;left:-9999px;top:0;width:900px";
  var cv=document.createElement("canvas"); caja.appendChild(cv); document.body.appendChild(caja);
  try{
    var s=_cvSize(cv), ratio=cv._w/cv._h;
    if(Math.abs(ratio-105/68)>0.03) falta.push("la cancha no respeta 105×68 (proporción "+ratio.toFixed(2)+")");
    var st=_cvNuevoEstado(null), g=cv.getContext("2d"), t0=performance.now();
    for(var i=0;i<30;i++){ _cvStep(null,0.016,st); _cvDraw(g,s.w,s.h,st,null); }
    var ms=(performance.now()-t0)/30;
    if(ms>4) falta.push("cada cuadro cuesta "+ms.toFixed(1)+" ms (con 4+ ms se traba en celulares)");
    var st2=_cvNuevoEstado(null); _cvArmarGol(st2,1,"x",10); var dentro=false;
    for(var k=0;k<700&&st2.seq;k++){ _cvStep(null,0.03,st2); if(st2.seq&&st2.ball.x>1.0) dentro=true; }   
    if(!dentro) falta.push("la repetición del gol no termina con la pelota en la red");
    if(typeof cvRepeticionGol!=="function") falta.push("no se pueden volver a ver los goles en la repetición");
    var enc=0; st.jug.forEach(function(a,i){ st.jug.forEach(function(b,j){ if(j>i&&Math.hypot(a.x-b.x,a.y-b.y)<0.01) enc++; }); });
    if(enc) falta.push(enc+" pares de jugadores parados uno encima del otro");
    var det="proporción "+ratio.toFixed(2)+" · "+ms.toFixed(2)+" ms por cuadro";
  } finally { caja.remove(); }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});
devDoctorRegistrar({id:"calendario_decisiones", area:"motor", n:"Decisiones de días y horarios miran tu calendario (y la ANFP pesa)", fn:function(){
  var falta=[];
  if(typeof textoConDia!=="function"||typeof efectoCalendario!=="function"||typeof aplicarFixtureANFP!=="function") return _dmal("sin calendario-real.js");
  var loc=typeof proximoLocal==="function"?proximoLocal():null;
  if(!loc) return _dok("sin partido de local por delante");
  var snap=clonarPartida(E), det="";
  try{
    var dia=nombreDiaDe(loc);
    var t=resolverTokens("Domingo, entrada barata. El domingo es sagrado.",E);
    if(dia!=="domingo" && /omingo/.test(t)) falta.push("una decisión dice «domingo» y tu próximo partido de local es el "+dia);
    var sinPromo=taquilla(Object.assign({},loc,{promo:null}));
    efectoCalendario("Domingo, entrada barata");
    var p2=proximoLocal(), conPromo=taquilla(p2);
    if(!(p2&&p2.promo&&conPromo.gente>sinPromo.gente)) falta.push("«entrada barata» no cambia la entrada del partido real ("+sinPromo.gente+" → "+conPromo.gente+" personas)");
    restaurarPartida(snap);
    var toc=aplicarFixtureANFP("castigo");
    if(!toc.length) falta.push("votar contra los grandes no toca tu fixture");
    else if(!toc.some(function(p){ return p.promo&&p.promo.motivo; })) falta.push("el castigo de la ANFP no se explica en el partido");
    restaurarPartida(snap);
    var tv=(typeof BOLSA!=="undefined")&&BOLSA.find(function(x){ return x.id==="b_tv_horario"; });
    if(tv && tv.cuando(E) && !proximoLocalFinde()) falta.push("la TV pide mover un partido de fin de semana y el tuyo no es de fin de semana");
    var fx=(typeof BOLSA!=="undefined")&&BOLSA.find(function(x){ return x.id==="b_anfp_fixture"; });
    if(fx && fx.cuando(E) && !tramoApretado()) falta.push("aparece «el viaje imposible» sin tramo apretado en tu fixture");
    det="próximo de local: "+dia+" "+loc.f.d+"/"+loc.f.m+" ante "+loc.rivalNombre+(tramoApretado()?" · hay tramo apretado":"");
  } finally { restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});
devDoctorRegistrar({id:"noticias_relevantes", area:"contenido", n:"Las noticias son de tu club o de rivales que te importan", fn:function(){
  var falta=[];
  if(typeof titularesSemana!=="function"||typeof idsRelevantes!=="function") return _dmal("sin filtro de noticias");
  if(!E||!E.calendario) return _dok("sin partida");
  var idx0=E.idx, vistos={}, malas={};
  try{
    for(var k=0;k<14;k++){ E.idx=(idx0||0)+k;
      (titularesSemana()||[]).forEach(function(n){ vistos[n.t]=1;
        var c=typeof NOTICIAS_COND!=="undefined"&&NOTICIAS_COND[n.t];
        if(c){ try{ if(!c()) malas[n.t]=1; }catch(e){ malas[n.t]=1; } }
        if(/tutorial|Calendario muestra|Hecho de tabla/i.test((n.t||"")+" "+(n.d||""))) malas[n.t]=1;
      });
    }
  } finally { E.idx=idx0; }
  Object.keys(malas).forEach(function(t){ falta.push("titular que no te corresponde o que es una nota de desarrollo: «"+t+"»"); });
  var rel=idsRelevantes();
  (typeof mundoNoticias==="function"?mundoNoticias():[]).forEach(function(n){
    if((n.idA||n.idB) && !(rel[n.idA]||rel[n.idB])) falta.push("noticia de clubes ajenos a tu liga: «"+n.t+"»");
    if(/^Copa Chile · Grupo /.test(n.t||"")) falta.push("noticia de un grupo de Copa Chile que no es el tuyo: «"+n.t+"»");
  });
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok(Object.keys(vistos).length+" titulares distintos en 14 semanas, todos pertinentes");
}});
devDoctorRegistrar({id:"institucion_limites", area:"motor", n:"Institución: topes reales (3 pactos por temporada, nada repetible sin fin)", fn:function(){
  var falta=[];
  if(typeof pactar!=="function"||typeof pactosVigentes!=="function") return _dmal("sin mesa de la barra");
  var snap=clonarPartida(E);
  var avisoOrig=window.aviso; window.aviso=function(){};
  try{
    normalizarBarra(); E.barra.pactos=[]; E.plata=Math.max(E.plata||0,500);
    ["aliento","logistica","no_vender","no_bajar","extra"].forEach(function(t,i){ pactar({tipo:t,quien:t==="no_vender"?"X"+i:null,resumen:t,costo:0}); });
    if(pactosVigentes()>3) falta.push("se pueden tener "+pactosVigentes()+" pactos en pie (el tope es 3)");
    if(E.barra.pactos.some(function(p){ return p.tipo==="no_bajar"; }) && E.barra.pactos.some(function(p){ return p.tipo==="no_vender"; })) falta.push("«no vender al ídolo» y «no rematar el plantel» cuentan como dos pactos (son la misma promesa)");
    E.anio=(E.anio||2026)+1; normalizarBarra();
    if(pactosVigentes()!==0) falta.push("los pactos del año pasado siguen contando ("+pactosVigentes()+")");
    restaurarPartida(snap);
    if(typeof hacerJugadaPoder==="function"&&typeof jugadaUsada!=="function") falta.push("las jugadas de poder se repiten sin límite");
    if(typeof cambiarEstatuto==="function"&&String(cambiarEstatuto).indexOf("est_")<0) falta.push("los estatutos se pueden cambiar ida y vuelta sin límite");
    if(typeof aplicarInteraccion==="function"){
      var nOrig=window.notificar; window.notificar=function(){};
      try{ E.flags=E.flags||{}; delete E.flags.soploIdx; E.capital=Math.max(E.capital||0,50);
        var r1=aplicarInteraccion({t:"x",soplo:true}), r2=aplicarInteraccion({t:"x",soplo:true});
        if(r1.ok&&r2.ok) falta.push("el soplo anónimo se compra dos veces en la misma fecha");
      } finally { window.notificar=nOrig; }
    }
  } finally { window.aviso=avisoOrig; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("3 pactos por temporada · jugadas y estatutos una vez por temporada · soplo cada 4 fechas");
}});
devDoctorRegistrar({id:"finanzas_realistas", area:"motor", n:"Finanzas con montos reales (CM con sueldo) y una bolsa que se mueve", fn:function(){
  var falta=[];
  if(typeof sueldoCMAnual!=="function") falta.push("el CM no tiene sueldo: se paga una vez y nunca más");
  else {
    var snap=clonarPartida(E);
    try{
      E.staff=E.staff||{}; E.staff.cm=false; var c0=costoSemanal();
      E.staff.cm=true; var c1=costoSemanal();
      if(!(c1>c0)) falta.push("con CM contratado el costo semanal no sube ("+c0+" → "+c1+")");
      if(sueldoCMAnual()>60) falta.push("el CM cuesta "+plata(sueldoCMAnual())+" al año (un CM real ronda 15 M)");
      if(typeof CM_CONTRATO!=="undefined"&&CM_CONTRATO>10) falta.push("contratar al CM cuesta "+plata(CM_CONTRATO));
    } finally { restaurarPartida(snap); }
  }
  if(typeof actualizarBolsa==="function"&&typeof invertirBolsa==="function"){
    var snap2=clonarPartida(E);
    try{
      normalizarBolsa(); var h0=E.bolsa.historia.length; actualizarBolsa();
      if(E.bolsa.historia.length<=h0 && h0<40) falta.push("la acción no registra la semana");
      var p0=E.bolsa.precio; golpeBolsa(1); if(E.bolsa.precio===p0) falta.push("ganar un partido no mueve la acción");
      E.personal.bolsillo=100; invertirBolsa(50); var rec=liquidarBolsa(1);
      if(Math.abs(rec-50)>2) falta.push("comprar y vender al mismo precio no devuelve lo invertido ("+rec+" de 50)");
    } finally { restaurarPartida(snap2); }
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("CM "+plata(typeof CM_SUELDO_MES!=="undefined"?CM_SUELDO_MES:0)+"/mes en el flujo · bolsa semanal y por partido");
}});
devDoctorRegistrar({id:"plantel_vivo", area:"motor", n:"Plantel: charlas con memoria, renovar funciona, once sin lesionados, química por continuidad", fn:function(){
  var falta=[];
  if(typeof charlaJugador!=="function"||typeof renovarContrato!=="function") return _dmal("sin acciones de plantel");
  var snap=clonarPartida(E), av=window.aviso, pn=window.pushNotif; window.aviso=function(){}; window.pushNotif=function(){};
  try{
    var j=(E.plantel||[]).filter(function(x){ return !x.vendido&&!x.cedido; })[0];
    if(j){
      j._charlaIdx=null; var r1=charlaJugador(j,"banco"), r2=charlaJugador(j,"banco");
      if(!r1) falta.push("«Hablar y apoyar» no hace nada");
      if(r2) falta.push("se puede hablar con el mismo jugador sin límite (la moral sube con cada clic)");
      if(!(j.charlas&&j.charlas.length)) falta.push("el cuerpo técnico no recuerda las charlas");
      E.plata=500; j.contrato=j.contrato||{}; j.contrato.hasta=E.anio; var ok=false;
      try{ ok=renovarContrato(j); }catch(e){ falta.push("«Renovar» se rompe: "+e.message); }
      if(!ok) falta.push("no se puede renovar a un jugador al que le termina el contrato");
      else if(renovarContrato(j)) falta.push("se puede renovar dos veces seguidas (+4 años)");
    }
    if(typeof charlaGrupal==="function"){ E.flags=E.flags||{}; var g1=charlaGrupal("banco"), g2=charlaGrupal("banco"); if(!g1||g2) falta.push("la charla al grupo no funciona una vez por semana"); }
    else falta.push("no hay «hablar con todos»");
    var les=(E.plantel||[]).filter(function(x){ return !x.vendido; })[1]; if(les){ les.lesion=3; E.tactica.xiManual=null;
      if(onceIdeal().indexOf(les)>=0) falta.push("el once automático pone a un lesionado"); }
    if(typeof registrarJuntos==="function"){ var o=onceIdeal(), a=o[0], b=o[1]; if(a&&b){ var q0=quimicaPar(a,b); for(var i=0;i<10;i++) registrarJuntos(o); if(!(quimicaPar(a,b)>q0)) falta.push("jugar juntos no sube la química del par"); } }
    else falta.push("la química no depende de jugar juntos");
  } finally { window.aviso=av; window.pushNotif=pn; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("charla 1/semana con memoria · renovar ok · grupo · once sin lesionados · química por continuidad");
}});
devDoctorRegistrar({id:"mercado_busqueda", area:"motor", n:"Mercado: se busca en TODOS los clubes y el ayudante recomienda con porqué", fn:function(){
  var falta=[];
  if(typeof poolMercadoReal!=="function"||typeof _normBusq!=="function") return _dmal("sin búsqueda de mercado");
  var pool=poolMercadoReal(), clubes={}; pool.forEach(function(j){ clubes[j.clubId]=1; });
  var nClub=Object.keys(clubes).length;
  if(nClub<(eraVieja()?10:20)) falta.push("la búsqueda solo cubre "+nClub+" clubes");
  if(E.club!=="CC"){ var q=_normBusq("colo colo"), cc=pool.filter(function(j){ return _normBusq(j.club).indexOf(q)>=0; }).length;
    if(!cc) falta.push("buscar «colo colo» no encuentra a nadie de Colo-Colo"); }
  if(typeof recomendadosMercado==="function"){
    var rec=recomendadosMercado();
    if(rec.some(function(j){ return !j._porque; })) falta.push("hay recomendados sin porqué");
  } else falta.push("no hay recomendados del ayudante");
  var det=pool.length+" jugadores de "+nClub+" clubes";
  if(typeof bajaDeDivision==="function"&&miDivision()>1){
    var arriba=pool.filter(function(j){ return bajaDeDivision(j); })[0];
    if(arriba){ var of={sueldo:arriba.pidesueldo,rol:"titular"}; var conBaja=interesJugador(arriba,of);
      var copia=Object.assign({},arriba,{clubId:E.club}); var sinBaja=interesJugador(copia,of);
      if(!(conBaja<sinBaja)) falta.push("a un jugador de Primera le da lo mismo bajar de categoría"); det+=" · bajar pesa "+(conBaja-sinBaja); }
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});
devDoctorRegistrar({id:"estadio_dibujado", area:"interfaz", n:"Estadio dibujado que sube obra por obra; butacas que calzan con el aforo real", fn:function(){
  var falta=[];
  if(typeof etapaEstadio!=="function"||typeof svgEstadio!=="function") return _dmal("sin estadio dibujado");
  var snap=clonarPartida(E), det="";
  try{
    E.obrasHechas=[]; E.ind.estadio=50; var e0=etapaEstadio();
    E.obras={tipo:"remodelacion",semanas:1,resta:1}; var nOrig=window.notificar; window.notificar=function(){};
    try{ avanzarObras(); } finally { window.notificar=nOrig; }
    var e1=etapaEstadio();
    if(!(e1>e0)) falta.push("terminar una obra no sube el estadio dibujado (etapa "+e0+" → "+e1+")");
    var a=svgEstadio({etapa:2,ocup:0.5,completo:false}), c=svgEstadio({etapa:5,ocup:0.9,completo:true});
    if(c.length<a.length*1.2) falta.push("el estadio completo casi no se distingue del intermedio");
    if(typeof taquillaPorSector==="function"){ var sec=taquillaPorSector(null), tot=0; sec.forEach(function(x){ tot+=x.cap; });
      if(tot>aforoActual()) falta.push("se venden "+tot+" butacas en un estadio de "+aforoActual());
      det="etapa "+e0+"→"+e1+" con una obra · butacas "+tot+" de "+aforoActual(); }
  } finally { restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});
devDoctorRegistrar({id:"plop_vivo", area:"interfaz", n:"PLOP!: sin repetidos, likes con la cuenta correcta, respuestas a lo que escribiste, análisis en vivo", fn:function(){
  var falta=[];
  if(typeof textoSinSentido!=="function") falta.push("responder «cf» trae respuestas de comunicado");
  else { if(!textoSinSentido("cf")) falta.push("«cf» no se reconoce como texto sin sentido"); if(textoSinSentido("vamos con todo el domingo")) falta.push("una frase normal se toma como sin sentido"); }
  if(typeof postProc==="function"&&E){
    var tl=(E.timeline||[]).slice(), n0=(E.timeline||[]).length;
    postProc("@doc1","hincha","texto de prueba del doctor","neutro"); postProc("@doc2","hincha","texto de prueba del doctor","neutro");
    if((E.timeline||[]).length-n0>1) falta.push("el feed publica dos veces el mismo texto ajeno");
    E.timeline=tl;
  }
  if(typeof cuentaPlop!=="function") falta.push("los likes y respuestas se firman siempre como el DT");
  else { var pe=REDES_PEST; try{ REDES_PEST="club"; if(cuentaPlop()===handleDT()&&handleClub()!==handleDT()) falta.push("desde la cuenta oficial se firma como el DT"); } finally { REDES_PEST=pe; } }
  if(typeof tickerAnalisis==="function"){ var P={min:31,ticker:[],stats:{pos:0.5},dom:[],part:{},gl:0,gv:0}; tickerAnalisis(P);
    if(!P.ticker.some(function(x){ return /📊/.test(x.texto); })) falta.push("el análisis en vivo no sale a los 30'"); }
  else falta.push("Plop en vivo sin análisis");
  if(typeof logoPlop!=="function") falta.push("PLOP! no se abre como ventana de navegador");
  if(typeof plopPistas==="function"){ var Q={min:40,ticker:[],part:{},gl:0,gv:0}; var pi=plopPistas(Q,"ataque");
    if(pi.length!==3||pi.some(function(x){ return Q.ticker.indexOf(x)<0; })) falta.push("las pistas de las decisiones no son mensajes del chat en vivo");
    else if(pi.filter(function(x){ return x.dir==="ataque"; }).length<2) falta.push("las pistas no marcan lo que pide la mayoría"); }
  else falta.push("las decisiones muestran pistas aparte del chat (texto obvio)");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sin repetidos · cuenta correcta · «cf» confunde · análisis 30/60/80 · ventana plop.com");
}});
devDoctorRegistrar({id:"economia_real", area:"motor", n:"Mercado a escala chilena real: precios por nivel y edad, compradores que pueden pagar, libres y préstamos", fn:function(){
  var falta=[];
  if(typeof valorMercado!=="function") return _dmal("sin economía real (economia-real.js)");
  var infl=(typeof inflacionEra==="function")?inflacionEra():1, k=infl/1.4;
  var v62=valorMercado({nivel:62,edad:25,proy:62,contrato:{hasta:(E.anio||2026)+2}}), v80=valorMercado({nivel:80,edad:25,proy:80,contrato:{hasta:(E.anio||2026)+2}});
  if(v62<25*k||v62>60*k) falta.push("un nivel 62 vale "+plata(v62)+" (esperado ~40 M de 2026)");
  if(v80<400*k||v80>1000*k) falta.push("un nivel 80 vale "+plata(v80)+" (esperado ~650 M de 2026)");
  if(v80<v62*8) falta.push("la figura (80) vale apenas "+(v80/v62).toFixed(1)+"× un suplente (62): los precios son casi lineales");
  var pool=(typeof poolMercadoReal==="function")?poolMercadoReal():[];
  var raros=pool.filter(function(j){ return j.valor>0 && (j.precio/j.valor>1.25||j.precio/j.valor<0.8); }).length;
  if(raros>pool.length*0.05) falta.push(raros+" precios de compra no calzan con el valor (¿inflación contada dos veces?)");
  if(typeof compradorPara==="function"){ var cmp=compradorPara({nivel:85,edad:26},Math.random,1400*k);
    if(cmp.id && divisionDe(cmp.id)>1) falta.push("un club de "+(divisionDe(cmp.id)===2?"la B":"Segunda")+" compra una figura de "+plata(1400*k)); }
  var lib=(typeof jugadoresLibres==="function")?jugadoresLibres():[];
  if(lib.length<10) falta.push("hay "+lib.length+" jugadores libres");
  if(lib.some(function(j){ return j.precio>0; })) falta.push("un libre pide pase");
  if(typeof pedirPrestamo==="function"&&typeof devolverPrestamos==="function"){
    var snap=clonarPartida(E), pf=window.puedeFirmar, gu=window.guardar, nt=window.notificar;
    window.puedeFirmar=function(){ return true; }; window.guardar=function(){}; window.notificar=function(){};
    try{ E.plata=Math.max(E.plata||0,500); var cand=prestables()[0];
      if(cand){ var r=pedirPrestamo(cand); if(!r.ok) falta.push("pedir a préstamo falla: "+r.msg);
        else { E.anio=(E.anio||2026); devolverPrestamos(); var vuelve=(E.cpu.sq[cand.clubId]||[]).some(function(x){ return x.n===cand.n; });
          if(!vuelve) falta.push("el prestado no vuelve a su club al cierre"); } }
    } finally { window.puedeFirmar=pf; window.guardar=gu; window.notificar=nt; restaurarPartida(snap); }
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("niv 62 "+plata(v62)+" · niv 80 "+plata(v80)+" · "+lib.length+" libres · préstamos ida y vuelta");
}});
devDoctorRegistrar({id:"calendario_sofa", area:"interfaz", n:"Calendario tipo SofaScore: buscar, fichas de equipo, tablas con forma, copas", fn:function(){
  var falta=[];
  if(typeof vistaCalendarioSofa!=="function") return _dmal("sin Calendario nuevo");
  if(!(typeof mundoEra2026==="function"&&mundoEra2026()&&E&&E.mundo)) return _dok("época sin universo: usa la vista clásica");
  var idx=_csIndiceEquipos(), ligas=_csLigas(), nLig=0; ligas.forEach(function(l){ nLig+=(E.mundo.ligas[l.k].ids||[]).length; });
  if(idx.length<nLig*0.95) falta.push("el buscador encuentra "+idx.length+" de "+nLig+" equipos");
  var riv=ligas.length?(E.mundo.ligas[ligas[0].k].ids||[]).filter(function(id){ return id!==E.club; })[0]:null;
  if(riv){
    var ps=_csPartidosEquipo(riv), L=E.mundo.ligas[ligas[0].k];
    if(!ps.length) falta.push("la ficha de "+riv+" no tiene fixture");
    var jugados=ps.filter(function(p){ return p.jugado; }).length, tab=(mundoFilasLiga(ligas[0].k).filter(function(f){ return f.id===riv; })[0]||{}).pj||0;
    if(jugados!==tab) falta.push("la ficha de "+_csNom(riv)+" dice "+jugados+" jugados y la tabla "+tab);
    if(typeof cpuPlantel==="function"&&!cpuPlantel(riv).length) falta.push("la ficha de "+_csNom(riv)+" no muestra plantel");
  }
  var det=idx.length+" equipos buscables · "+ligas.length+" ligas · "+_csCopasDisponibles().length+" copas";
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});
devDoctorRegistrar({id:"conmebol_ko", area:"motor", n:"Libertadores y Sudamericana: fase final simulada y con llaves", fn:function(){
  var falta=[], det=[];
  if(typeof conmebolKO!=="function") return _dmal("sin fase final CONMEBOL");
  if(!E||!E.mundo||!E.mundo.copas) return _dok("sin partida");
  ["lib","sud"].forEach(function(t){
    var pack=E.mundo.copas[t]; if(!pack||!pack.grupos||!Object.keys(pack.grupos).length) return;
    var ko=conmebolKO(t);
    if((pack.ronda||0)>=6 && !ko){ falta.push(t+": terminaron los grupos y no hay cuadro"); return; }
    if(!ko){ det.push(t+": grupos en curso"); return; }
    var r0=ko.rondas[ko.orden[0]]||[];
    if(r0.some(function(x){ return !x.a||!x.b; })) falta.push(t+": hay llaves con un equipo vacío");
    var hoy=mundoFechaHoy();
    r0.forEach(function(x){ x.fechas.forEach(function(f,i){ if(!x.mia && _mfn(f)<=_mfn(hoy) && !(x.legs&&x.legs[i])) falta.push(t+": un partido del "+f.d+"/"+f.m+" ya debió jugarse"); }); });
    var ko2=conmebolKO(t);
    if(JSON.stringify(ko2.rondas[ko.orden[0]].map(function(x){ return x.gana; }))!==JSON.stringify(r0.map(function(x){ return x.gana; }))) falta.push(t+": el cuadro cambia cada vez que se mira");
    det.push(t+": "+ko.orden[0]+(ko.campeon?" · campeón "+_cnNom(t,ko.campeon):""));
  });
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok(det.join(" · ")||"sin copas CONMEBOL");
}});
devDoctorRegistrar({id:"amistosos", area:"motor", n:"Amistosos: pretemporada sin cruzar la cordillera, cachet por tamaño, tu copa con reglas", fn:function(){
  var falta=[];
  if(typeof rivalesPretemporada!=="function"||typeof presupuestoAmistoso!=="function"||typeof crearCopaPropia!=="function") return _dmal("sin sistema de amistosos");
  var cruzan=rivalesPretemporada().filter(function(x){ return paisDeClub(x.id)!==paisDeClub(E.club); }).length;
  if(cruzan) falta.push(cruzan+" rivales de pretemporada cruzan la cordillera");
  var infl=(typeof inflacionEra==="function")?inflacionEra()/1.4:1;
  var g=["CC","UCH","UC"].filter(function(id){ return id!==E.club; })[0], cg=cachetDe(g);
  if(cg<12*infl||cg>45*infl) falta.push("un grande cobra "+plata(cg)+" por un amistoso (real 15–40 M)");
  if(SPONSORS_CL.some(function(sp){ return ["Copec","Sodimac","Ripley","Jumbo","Unimarc","Cristal","Escudo","Soprole","Bilz","Carozzi","Lucchetti","Falabella","Entel","Colun"].indexOf(sp)>=0; })) falta.push("un sponsor usa la marca real sin cambiar la letra");
  if(typeof esLlaveDirecta==="function"&&!esLlaveDirecta({tipo:"amistoso",copaPropia:true})) falta.push("la copa propia no se define en penales si empata");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("pretemporada sin cruzar · cachet grande "+plata(cg)+" · copa con penales/alargue según reglas");
}});
devDoctorRegistrar({id:"vida_real", area:"motor", n:"Vida: la orientación filtra de verdad y la familia exige una visita por temporada", fn:function(){
  var falta=[];
  if(typeof candidatoPasaFiltro!=="function"||typeof generoCandidato!=="function") return _dmal("sin filtro de Match");
  var snap=clonarPartida(E);
  try{
    E.perfil.genero="M"; E.perfil.orientacion="Hetero";
    var malos=poolCandidatos().filter(function(c){ return candidatoPasaFiltro(c) && generoCandidato(c)!=="F"; }).length;
    if(malos) falta.push("con orientación hetero (hombre) aparecen "+malos+" perfiles que no son mujeres");
    E.perfil.orientacion="Gay";
    var malos2=poolCandidatos().filter(function(c){ return candidatoPasaFiltro(c) && generoCandidato(c)!=="M"; }).length;
    if(malos2) falta.push("con orientación gay (hombre) aparecen "+malos2+" perfiles que no son hombres");
    if(typeof sembrarVisitaObligada==="function"){
      E.flags=E.flags||{}; delete E.flags["visitaObl_"+E.anio]; E.perfil.vidaSocial={agenda:[]}; E.idx=Math.ceil((E.calendario||[]).length*0.85); E.decPend=[];
      var d=sembrarVisitaObligada();
      if(!d||!E.decPend.some(function(x){ return x.id===d.id&&x.peso==="alto"; })) falta.push("pasada la temporada sin ver a la familia, no aparece la visita obligada");
    } else falta.push("no hay visita familiar obligada");
  } finally { restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("Match filtra por orientación · visita familiar obligada por temporada");
}});
devDoctorRegistrar({id:"vida_familia", area:"motor", n:"Vida: embarazo de 9 meses, un hijo a la vez y primera cita real", fn:function(){
  var falta=[];
  if(typeof primeraCita!=="function") falta.push("no hay primera cita: invitar a salir no pasa nada");
  if(typeof CHARLAS_MATCH!=="undefined"&&typeof CHARLAS_EXTRA!=="undefined"&&CHARLAS_MATCH.concat(CHARLAS_EXTRA).length<6) falta.push("el chat del Match tiene muy pocas preguntas");
  if(typeof tickSemana!=="function"||!tickSemana._vrB) falta.push("tickSemana no cuenta las semanas de embarazo");
  if(typeof SEMANAS_EMBARAZO==="undefined"||SEMANAS_EMBARAZO<30) falta.push("el embarazo dura "+(typeof SEMANAS_EMBARAZO==="undefined"?"0":SEMANAS_EMBARAZO)+" semanas (real ≈ 36–40)");
  var snap=clonarPartida(E), gu=window.guardar, nt=window.notificar, rd=window.render, av=window.aviso, avisos=[];
  try{
    window.guardar=function(){}; window.notificar=function(){}; window.render=function(){}; window.aviso=function(t){ avisos.push(t); };
    var p=E.perfil; p.pareja={n:"Prueba",nivel:80}; p.hijos=[]; p.embarazo=null; p.ultimoParto=null;
    tenerHijo();
    if(!p.embarazo) falta.push("tener un hijo no parte con un embarazo");
    if(p.hijos.length) falta.push("el hijo nace al tiro (debería tardar nueve meses)");
    tenerHijo();
    if(p.hijos.length) falta.push("se puede pedir un segundo hijo con uno en camino");
    if(p.embarazo&&typeof nacerHijo==="function"){
      p.embarazo.semanas=SEMANAS_EMBARAZO-1; nacerHijo();
      if(p.hijos.length!==1||p.embarazo) falta.push("el parto no deja exactamente un hijo");
      tenerHijo();
      if(p.embarazo) falta.push("se puede encargar otro hijo el mismo año del parto");
    }
    
    if(typeof iniciarCrisisHijo!=="function") falta.push("no hay crisis con aviso: un hijo podría morir de golpe");
    else {
      p.hijos=[{nombre:"Prueba",nacido:E.anio-5}]; p.crisisHijo=null; E.decPend=[];
      var cr=iniciarCrisisHijo(p.hijos[0],"neumonia");
      if(!cr||p.hijos[0].fallecido) falta.push("la crisis mata al hijo en el mismo momento");
      if(!E.decPend.some(function(x){ return x.peso==="alto"&&E.decProc[x.id]&&E.decProc[x.id].crisisHijo; })) falta.push("la crisis no te pide decidir nada");
      var r1=null; for(var w=0;w<30&&p.crisisHijo;w++) r1=tickCrisisHijo(w>=cr.total-1?false:null);
      if(p.crisisHijo) falta.push("la crisis no termina nunca");
      if(r1!=="salio"||p.hijos[0].fallecido) falta.push("con riesgo cero, el hijo igual muere");
      if(!E.decPend.some(function(x){ return E.decProc[x.id]&&E.decProc[x.id].crisisHijo===2; })) falta.push("a mitad de la crisis no aparece la segunda decisión");
    }
  } catch(e){ falta.push("falló la prueba: "+e.message); }
  finally { window.guardar=gu; window.notificar=nt; window.render=rd; window.aviso=av; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("embarazo de "+SEMANAS_EMBARAZO+" semanas · uno a la vez · primera cita con persona real · pérdida solo con aviso y decisiones");
}});
devDoctorRegistrar({id:"vida_patrimonio", area:"motor", n:"Vida: el patrimonio se valoriza/deprecia a precio real y las apuestas pagan con margen de casa", fn:function(){
  var falta=[];
  if(typeof PATRIMONIO==="undefined"||typeof cierrePatrimonio!=="function") return _dmal("sin patrimonio vivo");
  var k=_kEra(), dep=PATRIMONIO.filter(function(a){ return a.id==="deptoN"; })[0];
  if(!dep||dep.costo<100||dep.costo>260) falta.push("un depto en Ñuñoa cuesta "+(dep?dep.costo:"?")+" M (real 2026 ≈ 130–220 M)");
  var baratos=PATRIMONIO.filter(function(a){ return a.tipo==="prop"&&a.id!=="reloj"&&a.costo<50; });
  if(baratos.length) falta.push("propiedades a precio de juguete: "+baratos.map(function(a){ return a.t; }).join(", "));
  var snap=clonarPartida(E), nt=window.notificar, gu=window.guardar, rd=window.render, av=window.aviso;
  try{
    window.notificar=function(){}; window.guardar=function(){}; window.render=function(){}; window.aviso=function(){};
    E.personal.propiedades=[]; E.personal.autos=[]; E.personal.bolsillo=100000; E.ind.prestigio=50;
    comprarLujo(dep); comprarLujo(PATRIMONIO.filter(function(a){ return a.id==="cam4x4"; })[0]);
    var d=E.personal.propiedades[0], c=E.personal.autos[0];
    if(!d||!c) falta.push("comprar no deja el bien en tu patrimonio");
    else {
      var vd=d.valor, vc=c.valor, b0=E.personal.bolsillo, tot0=patrimonioTotal();
      if(Math.abs(tot0-(b0+vd+vc))>0.05) falta.push("el patrimonio total no suma bolsillo + bienes");
      var b=cierrePatrimonio();
      if(!(d.valor>vd)) falta.push("el departamento no se valoriza");
      if(!(c.valor<vc*0.92)) falta.push("la camioneta no se deprecia");
      if(!(b.mant>0)) falta.push("los bienes no cobran mantención");
      var antes=E.personal.bolsillo, neto=venderBien(c);
      if(!(neto<c.valor&&E.personal.bolsillo>antes)) falta.push("vender no paga el valor menos el corretaje");
      if(E.personal.autos.length) falta.push("vendido, el auto sigue en tu garaje");
    }
    comprarLujo(PATRIMONIO.filter(function(a){ return a.id==="heli"; })[0]);
    if(E.personal.autos.length) falta.push("con prestigio 50 se puede comprar un helicóptero (req 85)");
    
    var ca=cuotas1X2({id:"a",fuerza:60},{id:"b",fuerza:60}), marg=1/ca.L+1/ca.X+1/ca.V-1;
    if(marg<0.03||marg>0.12) falta.push("margen de la casa "+Math.round(marg*100)+" % (real 6–8 %)");
    var cf=cuotas1X2({id:"a",fuerza:80},{id:"b",fuerza:45});
    if(!(cf.L<cf.V)) falta.push("el favorito paga más que el débil");
    E.personal.apuestas=[{anio:E.anio,idx:E.idx,a:"a",b:"b",na:"A",nb:"B",pick:"L",monto:10,cuota:2.5,mio:false}];
    var part=E.calendario[E.idx]; if(part){ part.jugado=true; E.ultimaFecha=[{a:"A",b:"B",ga:2,gb:0}];
      var bb=E.personal.bolsillo; resolverApuestas();
      if(Math.abs(E.personal.bolsillo-bb-25)>0.01) falta.push("una apuesta ganada a 2,50 no paga 2,5 veces");
      if(E.personal.apuestas.length) falta.push("la apuesta resuelta sigue pendiente"); }
  } catch(e){ falta.push("falló la prueba: "+e.message); }
  finally { window.notificar=nt; window.guardar=gu; window.render=rd; window.aviso=av; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok(PATRIMONIO.length+" bienes a precio real · se valorizan/deprecian · margen de la casa "+Math.round(MARGEN_CASA*100)+" %");
}});
devDoctorRegistrar({id:"prensa_real", area:"motor", n:"Prensa, trivia y clima: respuestas que calzan, matemática variada y clima que cambia el plan", fn:function(){
  var falta=[];
  var sin=(typeof preguntasSinRespuesta==="function")?preguntasSinRespuesta():["(sin chequeo)"];
  if(sin.length) falta.push(sin.length+" preguntas de prensa caen en respuestas comodín (ej.: «"+sin[0]+"»)");
  if(typeof nPreguntasConf!=="function") falta.push("la conferencia no mide la importancia del partido");
  else {
    var nNormal=nPreguntasConf({tipo:"liga",rivalId:"___",rivalNombre:"x"}), nFinal=nPreguntasConf({tipo:"copa",ronda:"FINAL",torneo:"Copa Chile"});
    if(nNormal<3) falta.push("un partido normal trae "+nNormal+" preguntas (mínimo 3)");
    if(!(nFinal>nNormal)) falta.push("una final trae las mismas preguntas que un partido normal ("+nFinal+")");
  }
  if(typeof modalConferencia==="function"&&/textarea/.test(String(modalConferencia))) falta.push("la conferencia todavía deja escribir texto libre");
  try{
    var part=(E.calendario||[]).filter(function(x){ return x&&x.tipo==="liga"; })[0];
    if(part){
      var L=preguntasConferencia(part), comodin=0;
      L.forEach(function(q){ (q.ops||[]).forEach(function(o){ if(/^(Bajar el perfil|Salir con confianza|Un palo y a la cancha|Bancarlo de frente|Un palo y a la siguiente)$/.test(o.t)) comodin++; }); });
      if(comodin) falta.push(comodin+" respuestas comodín en la conferencia de hoy");
    }
  }catch(e){ falta.push("la conferencia no se arma: "+e.message); }
  
  var formas={}, malas=0, nivel=0, P={min:50,part:part||{}};
  for(var i=0;i<60;i++){
    var t=triviaMate(); formas[t.q.replace(/[0-9.,%$]+/g,"#")]=1;
    var m=momentoTrivia(P); if(!m.op||m.op.length!==3||m.op.filter(function(o){ return o.ok; }).length!==1) malas++;
    if(/nivel de |¿cuánto nivel/i.test(m.q)) nivel++;
  }
  E.triviaVistas=[];
  if(Object.keys(formas).length<8) falta.push("la matemática de la trivia tiene solo "+Object.keys(formas).length+" formas distintas");
  if(malas) falta.push(malas+" trivias sin exactamente una respuesta correcta");
  if(nivel) falta.push("la trivia pregunta el «nivel» de un jugador");
  
  if(typeof efectosClimaPlan!=="function") falta.push("el clima no toca el plan");
  else {
    if(!efectosClimaPlan("lluvia",{estilo:"Control y toque"}).length) falta.push("la lluvia no castiga el toque corto");
    if(!efectosClimaPlan("calor",{presion:"Alta"}).length) falta.push("el calor no castiga la presión alta");
    if(!(CLIMA_PUBLICO.lluvia<1)) falta.push("la lluvia no baja el público");
    if(part){ var snap=clonarPartida(E); try{ var P2=iniciarPartido(Object.assign({},part,{clima:"frio"}),"simular"); if(!(P2&&P2.lesionClima>1)) falta.push("el frío no sube el riesgo de lesión"); } finally { restaurarPartida(snap); } }
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("0 respuestas comodín · conferencia según el partido · "+Object.keys(formas).length+" formas de matemática · clima con efecto en plan, público y lesiones");
}});
devDoctorRegistrar({id:"historia_carrera", area:"interfaz", n:"Historia, Carrera y Avisos funcionan con cualquier club y llevan registro", fn:function(){
  var falta=[];
  if(typeof fichaClub!=="function"||typeof panelCarreraNumeros!=="function") return _dmal("sin Historia/Carrera nuevas");
  var ids=[].concat(Object.keys(typeof CLUB_INFO_2026!=="undefined"?CLUB_INFO_2026:{}),Object.keys(typeof CLUB_INFO!=="undefined"?CLUB_INFO:{}));
  var sinNombre=ids.filter(function(id){ return nomClubCualquiera(id)===id; });
  if(sinNombre.length) falta.push(sinNombre.length+" clubes sin nombre en Historia: "+sinNombre.slice(0,5).join(", "));
  var sinFicha=ids.filter(function(id){ var f=fichaClub(id); return !f.ciudad&&!f.estadio; });
  var snap=clonarPartida(E);
  try{
    E.carrera.clubes=(E.carrera.clubes||[]).concat([{club:"ZZZ_NO_EXISTE",desde:E.anio-2,hasta:E.anio-1,titulos:[]}]);
    try{ panelCarreraNumeros(); panelEraEnClub(); panelFichaClub(); }catch(e){ falta.push("Carrera/Historia se caen con un club sin ficha: "+e.message); }
    var r0=_recClub(E.club), pj=r0.pj;
    registrarPartidoHistoria({tipo:"liga",rivalNombre:"Prueba",torneo:"Liga"},5,0,["Uno","Uno"]);
    var r=E.records.porClub[E.club];
    if(r.pj!==pj+1||!r.mayorGol||r.goles.Uno<2) falta.push("los récords del club no se registran partido a partido");
    registrarPartidoHistoria({tipo:"amistoso"},9,0,[]);
    if(E.records.porClub[E.club].pj!==pj+1) falta.push("los amistosos cuentan para los récords");
    E.repHist=[]; registrarRepTemporada(); registrarRepTemporada();
    if(E.repHist.length!==1) falta.push("la reputación se guarda dos veces en la misma temporada");
  } finally { restaurarPartida(snap); }
  if(temaAviso({t:"Balance 1992: 5° en el Nacional",d:"$ 3 M"})!=="partido") falta.push("el registro clasifica mal los balances de temporada");
  if(temaAviso({t:"Te lesionaste",d:""})==="plata") falta.push("el registro clasifica mal por el detalle");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok(ids.length+" clubes con nombre · "+(ids.length-sinFicha.length)+" con ficha (ciudad o estadio) · récords y reputación por temporada");
}});
devDoctorRegistrar({id:"ajustes_orden", area:"interfaz", n:"Ajustes en pestañas, partidas en tarjetas y Modo Dios editable", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  if(typeof AJ_TABS==="undefined") return _dmal("Ajustes sin pestañas");
  var falta=[], snap=clonarPartida(E), host=document.createElement("div");
  host.style.cssText="position:absolute;left:-9999px;top:0;width:400px;visibility:hidden"; document.body.appendChild(host);
  try{
    E.flags.modoDios=true; E.flags.modoDiosUsado=true;
    vistaAjustes(host);
    var tabs=host.querySelectorAll(".aj-tab"), pans=[].slice.call(host.querySelectorAll(":scope > .panel"));
    if(tabs.length<3) falta.push("Ajustes tiene "+tabs.length+" pestañas");
    var sin=pans.filter(function(p){ return !p.dataset.ajtab; });
    if(sin.length) falta.push(sin.length+" paneles sin pestaña");
    var vis=pans.filter(function(p){ return p.style.display!=="none"; }).map(function(p){ return p.dataset.ajtab; });
    if(vis.some(function(t){ return t!==vis[0]; })) falta.push("se ven paneles de dos pestañas a la vez");
    if(!host.querySelector(".mp-lista")) falta.push("la lista de partidas no está en Ajustes");
    if(tabs.length!==AJ_TABS.length) falta.push("se ven "+tabs.length+" pestañas y son "+AJ_TABS.length);
    [].forEach.call(host.querySelectorAll(".aj-grupo"),function(g){ if(!g.querySelector(".lb")) falta.push("un grupo de ajustes sin nombre: "+g.textContent.trim().slice(0,40)); });
    if(!pans.some(function(p){ return p.dataset.ajtab==="cancha"&&/Cancha del partido|Penales/.test(p.textContent); })) falta.push("lo del partido (3D, balón parado) no está en su pestaña");
    if([].some.call(host.querySelectorAll('.panel[data-ajtab="partida"] > .cuerpo > .btn-aqua.rojo'),function(b){ return !b.hidden; })) falta.push("un botón de borrar quedó suelto al lado de las partidas (va en Más opciones)");
    if(!host.querySelector(".dios-editor input")) falta.push("el Modo Dios no deja editar valores a mano");
    var trucos=pans.filter(function(p){ return p.dataset.ajtab==="trucos"; }).map(_tituloPanel).join(",");
    if(!/Modo Dios/.test(trucos)) falta.push("el Modo Dios no está en Trucos");
    var m0=E.ind.moral; if(!devSetRuta("ind.moral",m0===50?51:50)||E.ind.moral===m0) falta.push("el editor de la partida no escribe en E");
  } catch(e){ falta.push("Ajustes se cae: "+e.message); }
  finally { host.remove(); restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok(AJ_TABS.length+" pestañas · partidas en tarjetas · Dios y estado editables");
}});
devDoctorRegistrar({id:"arco_3d", area:"interfaz", n:"Arco 3D: cámara real (arco 3:1), traducción exacta al dedo y escenario que no crece", fn:function(){
  var falta=[];
  if(typeof camaraArco!=="function"||typeof arcoL2S!=="function") return _dmal("sin cámara 3D del arco");
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  var NS="http://www.w3.org/2000/svg";
  ["penal","tl","corner"].forEach(function(modo){
    var svg=document.createElementNS(NS,"svg"); svg.setAttribute("viewBox","0 0 360 240");
    svg.style.cssText="position:absolute;left:-9999px;top:0;width:360px;height:240px;visibility:hidden";
    svg.innerHTML=htmlArcoVivo({modo:modo,barrera:modo==="tl",bolaX:modo==="corner"?40:180,bolaY:modo==="corner"?222:220,lado:"izq"});
    document.body.appendChild(svg);
    try{
      var cam=_camDe(svg);
      

      if(!cam.frontal&&typeof _arcoVista==="function"){
        var caja=document.createElement("div"); caja.style.cssText="position:absolute;left:-9999px;top:0;width:358px;height:475px";
        var sv2=svg.cloneNode(true); caja.appendChild(sv2); document.body.appendChild(caja);
        try{ _arcoVista(sv2); var vb2=(sv2.getAttribute("viewBox")||"").split(/\s+/).map(Number);
          if(!(vb2[2]>=355)) falta.push("córner en celu: el encuadre muestra solo "+Math.round(vb2[2])+" de 360 de ancho (arco o el que cobra quedan cortados)"); }
        finally{ caja.remove(); }
      }
      
      var pg=svg.querySelector("#a3-pateador");
      if(pg){ var px=+pg.getAttribute("data-x"), py=+pg.getAttribute("data-y"), pk=+pg.getAttribute("data-esc"), cab=py-pk*ARCO3D.pxMetro*1.85;
        if(px<60||px>330||py>242||cab<0) falta.push(modo+": el pateador queda fuera de cuadro (x "+Math.round(px)+", pies "+Math.round(py)+", cabeza "+Math.round(cab)+")"); }
      if(cam.frontal){
        var a=arcoL2S(svg,50,38), b=arcoL2S(svg,310,168), r=(b.x-a.x)/(b.y-a.y);
        if(Math.abs(r-3)>0.06) falta.push(modo+": el arco mide "+r.toFixed(2)+":1 (uno real: 3:1)");
      } else {
        
        var zp=arcoL2S(svg,70,50), zc=arcoL2S(svg,180,141), zs=arcoL2S(svg,290,50);
        var sep=Math.min(Math.hypot(zp.x-zc.x,zp.y-zc.y),Math.hypot(zs.x-zc.x,zs.y-zc.y),Math.hypot(zp.x-zs.x,zp.y-zs.y));
        
        
        if(sep<18) falta.push("córner: primer palo, penal y segundo palo quedan a "+Math.round(sep)+" px entre sí (no se puede apuntar)");
        if(typeof arcoIman!=="function"||!svg.querySelector("#arco-iman .a3-iman")) falta.push("córner: sin imán de destinos (con la cámara PES no se puede apuntar en celu)");
        else { var zc2=arcoL2S(svg,84,78), q2=arcoIman(svg,zc2.x+9,zc2.y+5); if(!(q2.x===84&&q2.y===78)) falta.push("córner: el imán no atrapa el dedo cerca del primer palo"); }
      }
      [[70,60],[180,100],[290,150],[120,168]].forEach(function(p){
        var s=arcoL2S(svg,p[0],p[1]), q=arcoS2L(svg,s.x,s.y);
        if(Math.hypot(q.x-p[0],q.y-p[1])>0.5) falta.push(modo+": el dedo en ("+p+") vuelve como ("+q.x.toFixed(1)+","+q.y.toFixed(1)+")");
      });
      var kb=cam.frontal?proyectar(cam,0,0,cam.Zb).k:arcoL2S(svg,cam.lbx,cam.lby).k, kg=cam.frontal?proyectar(cam,0,0,0).k:arcoL2S(svg,180,60).k;
      if(!(kg/kb<0.8)) falta.push(modo+": la pelota no se achica al llegar al arco (sin perspectiva: "+(kg/kb).toFixed(2)+")");
      if(!svg.querySelector(".a3-cal line")) falta.push(modo+": la cancha no tiene líneas en perspectiva");
      if(svg.querySelectorAll("pattern[id^=a3g]").length<10) falta.push(modo+": la tribuna tiene menos de 10 filas de gente");
    } catch(e){ falta.push(modo+": "+e.message); }
    finally { svg.remove(); }
  });
  
  if(typeof efectoDeTrazo!=="function") falta.push("no hay tiro por deslizamiento");
  else {
    var rapido=efectoDeTrazo([{x:180,y:215,t:0},{x:180,y:150,t:30},{x:180,y:90,t:60}]);
    var suave=efectoDeTrazo([{x:180,y:215,t:0},{x:182,y:180,t:120},{x:180,y:150,t:260}]);
    var curva=efectoDeTrazo([{x:180,y:215,t:0},{x:240,y:150,t:150},{x:180,y:90,t:300}]);
    if(!rapido||rapido.efecto!=="potente") falta.push("un trazo rápido no sale potente");
    if(!suave||suave.efecto!=="picadita") falta.push("un trazo corto y suave no sale picada");
    if(!curva||!(curva.curl>0.3)) falta.push("un trazo abombado a la derecha no da comba a la derecha");
  }
  if(typeof efectoConPotencia!=="function") falta.push("no hay barra de potencia al deslizar");
  else {
    if(efectoConPotencia({curl:0},0.3).efecto!=="colocado") falta.push("con poca potencia no sale colocado");
    if(efectoConPotencia({curl:0},0.75).efecto!=="potente") falta.push("con la barra en naranjo no sale potente");
    if(!efectoConPotencia({curl:0},0.99).pasado) falta.push("pasarse de potencia no eleva el tiro");
  }
  if(!/a3-pateador/.test(htmlArcoVivo({modo:"penal"}))) falta.push("el penal no tiene pateador de espalda");
  if(!(typeof cerrarModal==="function"&&cerrarModal._a3)) falta.push("la ventana puede cerrarse en medio del festejo");
  var st=document.createElement("div"); st.className="modal escena-3d"; st.innerHTML='<div class="e3d-stage"><div class="e3d-world"></div></div>';
  st.style.cssText="position:absolute;left:-9999px;visibility:hidden"; document.body.appendChild(st);
  var pos=getComputedStyle(st.querySelector(".e3d-world")).position; st.remove();
  if(pos!=="absolute") falta.push("el dibujo no vive en una capa absoluta: el escenario puede crecer con él");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("penal y tiro libre con arco 3:1 · córner con zonas separadas · dedo ida y vuelta exacto · pelota con perspectiva · escenario fijo");
}});
devDoctorRegistrar({id:"chat_vivo", area:"interfaz", n:"Chat en vivo completo, pistas marcadas solo en el chat y Avanzar grande abajo", fn:function(){
  var falta=[];
  if(typeof TICKER_MAX==="undefined"||TICKER_MAX<100) falta.push("el chat en vivo se corta a "+(typeof TICKER_MAX==="undefined"?18:TICKER_MAX)+" mensajes (debe guardar el partido entero)");
  if(typeof tickerCharla!=="function") falta.push("el chat no tiene charla entre jugadas (se muere)");
  else {
    var Q={min:20,ticker:[],once:[{n:"Juan Pérez"},{n:"Luis Soto"}],part:{rivalNombre:"Rival",sede:"Estadio"},gl:0,gv:0}, textos={};
    for(var i=0;i<14;i++){ Q.min=20+i; var x=tickerCharla(Q); if(x) textos[x.texto]=1; }
    if(Object.keys(textos).length<8) falta.push("la charla del chat repite mucho ("+Object.keys(textos).length+" distintas de 14)");
  }
  if(typeof mostrarMomento==="function"&&/fg-opina/.test(String(mostrarMomento))) falta.push("las pistas vuelven a salir dentro de la caja de decisión");
  if(typeof burbujaChat!=="function") falta.push("el chat no tiene burbujas");
  if(typeof document!=="undefined"&&document.body){
    var b=document.getElementById("btnAvanzar");
    if(b&&getComputedStyle(b).display!=="none") falta.push("el Avanzar chico de la barra sigue a la vista");
    if(typeof pintarAvanceGrande!=="function") falta.push("no hay botón grande de avanzar abajo");
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("chat de "+TICKER_MAX+" mensajes con charla variada · pistas solo en el chat · Avanzar grande abajo");
}});
devDoctorRegistrar({id:"plop_antiguo", area:"interfaz", n:"PLOP! se ve como el Twitter de 2009 dentro de la ventana Aero", fn:function(){
  if(typeof document==="undefined"||!document.body||typeof vistaRedes!=="function") return _dok("sin DOM");
  if(typeof plopAntiguo!=="function") return _dmal("PLOP! sin el formato antiguo");
  var falta=[], v=document.getElementById("vista"); if(!v) return _dok("sin vista");
  var snap=clonarPartida(E), sec=SEC, html=v.innerHTML;
  try{
    if(typeof redesDisponibles==="function"&&!redesDisponibles()) return _dok("esta época no tiene redes");
    v.innerHTML=""; vistaRedes();
    var r=v.querySelector(".plopt");
    if(!r) falta.push("PLOP! no arma el formato antiguo");
    else {
      if(!r.querySelector(".plopt-main")||!r.querySelector(".plopt-lado")) falta.push("falta la columna principal o la barra lateral");
      if(!/Qué está pasando|Qué estás pensando/.test(r.textContent)) falta.push("no está el «¿Qué está pasando?»");
      var cards=r.querySelectorAll(".plop-card"), sinAv=[].filter.call(cards,function(c){ return !c.querySelector(".plopt-av"); });
      if(sinAv.length) falta.push(sinAv.length+" posts sin avatar");
    }
  } catch(e){ falta.push("PLOP! se cae: "+e.message); }
  finally { v.innerHTML=html; SEC=sec; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("ventana IE · cielo · «¿Qué está pasando?» · línea de tiempo con avatares · barra lateral");
}});
devDoctorRegistrar({id:"calendario_aero", area:"interfaz", n:"Calendario con estilo Aero y sin choques de clases genéricas", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  var falta=[], v=document.getElementById("vista"); if(!v) return _dok("sin vista");
  var snap=clonarPartida(E), sec=SEC, html=v.innerHTML, ds=v.dataset.sec;
  try{
    E.uiCal=E.uiCal||{}; var t0=E.uiCal.tab; E.uiCal.tab="tablas"; SEC="calendario"; v.innerHTML=""; v.dataset.sec="calendario";
    (typeof vistaCalendario==="function"?vistaCalendario:function(){})();
    var td=v.querySelector(".cs-tabla td.pos");
    if(!v.querySelector(".cs")){ E.uiCal.tab=t0; return _dok("esta época usa el calendario clásico (sin tablas SofaScore)"); }
    if(!td) falta.push("la tabla del calendario no se pintó");
    else {
      var cs=getComputedStyle(td);
      if(cs.display!=="table-cell") falta.push("la posición de la tabla se pinta como caja («.pos» genérica de base.css choca): "+cs.display);
      if(!/gradient/.test(cs.backgroundImage)) falta.push("la posición no tiene su esfera de color");
    }
    var tab=v.querySelector(".cs-tab.on");
    if(tab&&!/gradient/.test(getComputedStyle(tab).backgroundImage)) falta.push("la pestaña activa no tiene el vidrio Aero");
    E.uiCal.tab=t0;
  } catch(e){ falta.push("el calendario se cae: "+e.message); }
  finally { v.innerHTML=html; v.dataset.sec=ds; SEC=sec; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("pestañas de vidrio · posiciones en esferas por zona · celdas sin choque de clases");
}});
devDoctorRegistrar({id:"pantallas_pc", area:"interfaz", n:"En PC las ventanas de sección usan el ancho (sin media pantalla vacía)", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  var falta=[], v=document.getElementById("vista"); if(!v) return _dok("sin vista");
  var snap=clonarPartida(E), sec=SEC, html=v.innerHTML, ds=v.dataset.sec;
  try{
    ["finanzas","vida"].forEach(function(s){
      SEC=s; v.innerHTML=""; v.dataset.sec=s;
      var fn={finanzas:typeof vistaFinanzas==="function"?vistaFinanzas:null, vida:typeof vistaVida==="function"?vistaVida:null}[s];
      if(!fn) return; fn();
      var w=v.querySelector(":scope > .ventana-so.in-vista"); if(!w) return;
      

      if(!v.classList.contains("con-ventana")||v.style.getPropertyValue("column-count")!=="1")
        falta.push(s+": la ventana no marca #vista para ocupar el ancho (sigue repartida en columnas)");
    });
  } catch(e){ falta.push("se cae al medir: "+e.message); }
  finally { v.innerHTML=html; v.dataset.sec=ds; SEC=sec; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("Finanzas y Vida ocupan el ancho y reparten sus paneles en columnas");
}});

devDoctorRegistrar({id:"alma_pareja", area:"contenido", n:"Todos los clubes con alma propia de verdad (6+ ítems, sin citas inventadas)", fn:function(){
  if(typeof devInformeCobertura!=="function") return _dok("auditor no cargado");
  var inf=devInformeCobertura(), falta=[];
  var base=function(c){ var i=typeof CLUB_INFO_2026!=="undefined"&&CLUB_INFO_2026[c.id]; return !(i&&i.registrado); };   
  inf.medios.concat(inf.pobres).filter(base).forEach(function(c){ falta.push(c.id+" tiene "+c.total+" ítems propios (la vara es 6)"); });
  var citas=(typeof DECISIONES!=="undefined"?DECISIONES:[]).filter(function(d){ return /^alma77_/.test(d.id)&&/[«»"“”]/.test(String(d.t)+" "+String(d.d)); });
  if(citas.length) falta.push(citas.length+" dilemas nuevos traen texto entre comillas (¿frase puesta en boca de alguien?)");
  return falta.length?_dmal(falta.length+" problema(s)",falta.slice(0,20)):_dok(inf.total+" clubes dirigibles, todos con 6+ ítems propios");
}});

devDoctorRegistrar({id:"quimica_inicial", area:"motor", n:"La química de un club nuevo no decide los partidos (se construye jugando)", arreglo:"quimicaEquipo (js/partido.js): la química heredada se expresa con E.juntos; revisa el factor 'expresa'.", fn:function(){
  if(typeof quimicaEquipo!=="function") return _dmal("sin química");
  var snap=clonarPartida(E), falta=[], v=[];
  try{
    E.juntos={};
    var q0=quimicaEquipo(onceIdeal());
    if(!(q0.expresa<=0.5)) falta.push("sin partidos juntos la química ya pesa "+Math.round((q0.expresa||1)*100)+" % (debería arrancar cerca del 40 %)");
    if(Math.abs(q0.bono)>2.5) falta.push("este club arranca con química "+q0.bono.toFixed(1)+" (la vara es ±2,5)");
    var once=onceIdeal(); for(var i=0;i<14;i++) registrarJuntos(once);
    var q1=quimicaEquipo(once);
    if(!(q1.expresa>=0.99)) falta.push("después de 14 partidos juntos la química no se expresa entera ("+Math.round(q1.expresa*100)+" %)");
  } catch(e){ falta.push("falló: "+e.message); }
  finally { restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("arranca al 40 % y se expresa entera con el once jugando junto");
}});


devDoctorRegistrar({id:"ventanas_abren", area:"interfaz", n:"Previa, conferencia, ajustes, amistosos y decisiones abren sin romperse", pesado:true,
  arreglo:"Abre la ventana que falla desde la consola y mira el error; si es una decisión, busca su id con decisionPorId(id).", fn:function(){
  if(typeof document==="undefined"||!document.body||typeof modal!=="function") return _dok("sin DOM");
  var falta=[], snap=clonarPartida(E), sec=SEC;
  (E.decPend||[]).forEach(function(x){ if(typeof decisionPorId==="function"&&!decisionPorId(x.id)) falta.push("decisión pendiente sin datos: "+x.id); });
  var part=(typeof proximoPartido==="function")?proximoPartido():null;
  var abrir={
    previa:function(){ if(part) pantallaPrevia(part); },
    conferencia:function(){ if(part&&typeof modalConferencia==="function") modalConferencia(part); },
    ajustes:function(){ if(typeof abrirAjustes==="function") abrirAjustes(); },
    amistosos:function(){ if(typeof modalAmistosos==="function") modalAmistosos(); },
    decision:function(){ var x=(E.decPend||[])[0]; if(x&&typeof decisionPorId==="function"&&decisionPorId(x.id)) abrirDecision(decisionPorId(x.id),true); }
  };
  try{
    Object.keys(abrir).forEach(function(k){
      try{ cerrarModal(); abrir[k](); }
      catch(e){ falta.push(k+": explota al abrir — "+e.message); return; }
      var m=document.querySelector("#capa-modal .modal");
      if(m&&m.scrollWidth-m.clientWidth>2) falta.push(k+": desborda "+(m.scrollWidth-m.clientWidth)+" px dentro de la ventana");
    });
  } finally { try{ if(typeof _A3_FEST!=="undefined") _A3_FEST=null; cerrarModal(); }catch(e){} restaurarPartida(snap); SEC=sec; try{ render(); }catch(e){} }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("5 ventanas abren limpias · decisiones pendientes con datos");
}});


devDoctorRegistrar({id:"poder_sombra", area:"vida", n:"La sombra del poder: sube, se apaga, entra a tu casa y cobra",
  arreglo:"Mira js/poder-sombra.js: los envoltorios (_sb/_sb2), sombraDesglose() y el filtro req de SOMBRA_CASA/FAVORES_PODER.", fn:function(){
  if(typeof sombraActual!=="function"||typeof SOMBRA_CASA==="undefined") return _dmal("no cargó js/poder-sombra.js",["falta el script en index.html"]);
  var falta=[], snap=clonarPartida(E);
  try{
    [["doparEquipo","_sb"],["desviarFondos","_sb"],["apostar","_sb"],["resolverDecision","_sb2"],["tickSemana","_sb2"],["vistaVida","_sb"],["vistaCarrera","_sb"]].forEach(function(x){
      if(!(window[x[0]]&&window[x[0]][x[1]])) falta.push(x[0]+" no pasa por la sombra (se pisó el envoltorio)"); });
    [SOMBRA_CASA,FAVORES_PODER].forEach(function(L){ L.forEach(function(ev){ ev.op.forEach(function(o,i){
      if(!o[2]||!Object.keys(o[2]).length) falta.push(ev.id+" opción "+(i+1)+" no tiene consecuencia personal"); }); }); });
    E.sombra={log:[],vistos:{},ultEvento:-99,ultFavor:-99}; E.flags=E.flags||{}; delete E.flags.desfalco; delete E.flags.investigacionAbierta;
    if(E.fed) E.fed.sospecha=0;
    var s0=sombraActual(); anotarSombra("doping",22,"sonda del doctor"); var s1=sombraActual();
    if(!(s1>s0)) falta.push("anotarSombra no sube la sombra ("+s0+"→"+s1+")");
    E.sombra.log[0].anio=(E.anio||0)-3; var s3=sombraActual();
    if(!(s3<s1&&s3>0)) falta.push("lo viejo no se apaga (o desaparece del todo): "+s1+"→"+s3+" a tres años");
    if(sembrarSombraCasa("allanamiento")) falta.push("hay allanamiento sin investigación abierta");
    E.flags.investigacionAbierta=true;
    var d=sembrarSombraCasa("allanamiento");
    if(!d) falta.push("con investigación abierta no llega el allanamiento");
    else {
      if(!(typeof decisionPorId==="function"&&decisionPorId(d.id))) falta.push("la decisión de la sombra no se encuentra por id");
      var b0=E.perfil.bienestar, bo0=E.personal.bolsillo=Math.max(E.personal.bolsillo||0,50);
      var r=resolverDecision(d,0);
      if(!r) falta.push("la decisión del allanamiento no se puede resolver");
      else if(!(E.perfil.bienestar<b0&&E.personal.bolsillo<bo0)) falta.push("resolver el allanamiento no toca tu vida (bienestar "+b0+"→"+E.perfil.bienestar+")");
      if(E.sombra.abogado==null) falta.push("elegir abogado no deja al abogado cobrando");
      else if(!(cobrarAbogado()>0)) falta.push("el abogado no cobra con la investigación abierta");
    }
    E.ind.prestigio=10; E.capital=0; if(E.fed) E.fed.presidente=false; E.sombra.ultFavor=-99;
    if(sembrarFavor()) falta.push("llegan favores del poder a quien no tiene poder");
    var f=sembrarFavor("reloj"), sf=sombraActual();
    if(f){ resolverDecision(f,0); if(!(sombraActual()>sf)) falta.push("aceptar el reloj no suma sombra"); }
  } catch(e){ falta.push("explota: "+e.message); }
  finally { restaurarPartida(snap); }
  (E.decPend||[]).forEach(function(x){ if(/^proc_(sombra|favor)_/.test(x.id)&&!(E.decProc&&E.decProc[x.id])) falta.push("pendiente sin datos: "+x.id); });
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sombra "+sombraActual()+"/100 en la partida · "+SOMBRA_CASA.length+" golpes en casa · "+FAVORES_PODER.length+" favores");
}});



function _docSondaAero7(){
  var host=document.createElement("div"); host.style.cssText="position:absolute;left:-9999px;top:0;width:500px";
  host.innerHTML='<div class="ventana-so"><div class="so-barra"><span class="so-titulo">x</span></div><div class="so-cuerpo">y</div></div>'+
    '<div id="barraDatos"><div class="bd" style="position:relative;height:40px"><div class="k">Caja</div><span class="vida-delta sube">+1</span></div></div>';
  document.body.appendChild(host); void host.offsetHeight;
  var bar=host.querySelector(".so-barra"), cb=getComputedStyle(bar), ct=getComputedStyle(host.querySelector(".so-titulo")), cd=getComputedStyle(host.querySelector(".vida-delta"));
  var r={barraFondo:cb.backgroundColor+" "+cb.backgroundImage, titulo:ct.color, deltaTop:parseFloat(cd.top)};
  host.remove(); return r;
}
devDoctorRegistrar({id:"aero_coherente", area:"interfaz", n:"Aero de Windows 7 coherente: una hoja, Selawik, ventanas por sección", pesado:true,
  arreglo:"Todo el look Aero vive en css/aero7.css y js/aero7.js. Si falta una ventana, mira AERO7_SIN_VENTANA; si falta la letra, /fonts y las @font-face.", fn:function(){
  if(typeof document==="undefined"||!document.body||typeof render!=="function") return _dok("sin DOM");
  var falta=[];
  var links=[].slice.call(document.querySelectorAll('link[rel="stylesheet"]')).map(function(l){ return l.getAttribute("href")||""; });
  var i7=links.findIndex(function(h){ return /aero7\.css/.test(h); });
  if(i7<0) falta.push("css/aero7.css no está en index.html");
  else ["aero.css","so.css","pulido.css"].forEach(function(n){ var k=links.findIndex(function(h){ return h.indexOf("css/"+n)>=0; }); if(k>i7) falta.push(n+" carga DESPUÉS de aero7.css y le pisa el look"); });
  var hayFuente=false; try{ document.fonts.forEach(function(f){ if(/Selawik/.test(f.family)) hayFuente=true; }); }catch(e){}
  if(!hayFuente) falta.push("no está registrada la letra Selawik (@font-face en aero7.css)");
  var tema=document.body.getAttribute("data-tema"), sec=SEC, snap=(typeof clonarPartida==="function"&&E)?clonarPartida(E):null;
  try{
    document.body.setAttribute("data-tema","aero");
    var fd=getComputedStyle(document.body).getPropertyValue("--f-dato");
    if(/mono|Consolas|Lucida Console/i.test(fd)) falta.push("los números del tema Aero siguen en letra monoespaciada ("+fd.trim()+")");
    var so=_docSondaAero7();
    if(!/rgba\(0, 0, 0, 0\) none/.test(so.barraFondo)) falta.push("la barra de título de las ventanas tiene fondo propio ("+so.barraFondo.slice(0,60)+"): vuelve el título negro sobre azul oscuro");
    if(!/rgb\(0, 0, 0\)/.test(so.titulo)) falta.push("el título de las ventanas no es negro con brillo (Win7): "+so.titulo);
    if(window.innerWidth>900&&!(so.deltaTop>=30)) falta.push("el «+$ M» de la barra tapa la etiqueta del dato (debe ir debajo del chip)");
    if(E){
      ["institucion","finanzas","plantel","mercado","calendario","historia","carrera","vida"].forEach(function(s){
        SEC=s; render();
        var v=document.getElementById("vista"), w=v.querySelectorAll(":scope > .ventana-so.in-vista");
        if(w.length!==1) falta.push(s+": "+w.length+" ventanas en la vista (debe ser 1)");
        else if(!w[0].querySelector(":scope > .so-dir")) falta.push(s+": la ventana no tiene barra de direcciones");
        else if(!(w[0]._cuerpo||w[0].querySelector(".so-cuerpo")).children.length) falta.push(s+": ventana vacía");
      });
      SEC="escritorio"; render();
      if(document.querySelector("#vista > .ventana-so.in-vista")) falta.push("el Escritorio quedó dentro de una ventana (debe ser el fondo, con paneles sueltos)");
    }
  } catch(e){ falta.push("explota: "+e.message); }
  finally { document.body.setAttribute("data-tema",tema||"aero"); if(snap) restaurarPartida(snap); SEC=sec; try{ render(); }catch(e){} }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("aero7.css al final · Selawik · 8 secciones en su ventana con dirección · escritorio suelto");
}});

devDoctorRegistrar({id:"ranuras_img", area:"contenido", n:"Ranuras de imagen: declaradas bien y presentes si están marcadas listas",
  arreglo:"Edita js/data-ranuras.js: pon listo:true SOLO si el archivo está en esa ruta exacta (minúsculas, sin espacios).", fn:function(){
  if(typeof RANURAS_IMG==="undefined") return _dmal("no cargó js/data-ranuras.js",["falta el script en index.html"]);
  var falta=[], ids={}, listas=0;
  RANURAS_IMG.forEach(function(r){
    if(ids[r.id]) falta.push("id repetido: "+r.id); ids[r.id]=1;
    if(!/^img\/aero\/[a-z0-9-]+\.(png|jpg|jpeg|webp|svg)$/.test(r.archivo||"")) falta.push(r.id+": ruta rara «"+r.archivo+"» (va en img/aero/, minúsculas, sin espacios)");
    if(!r.que||!r.medida) falta.push(r.id+": sin descripción o medida (el humano no sabe qué hacer)");
    if(r.listo){ listas++;
      if(typeof location!=="undefined"&&/^https?:/.test(location.protocol)){
        try{ var x=new XMLHttpRequest(); x.open("HEAD",r.archivo,false); x.send(); if(x.status>=400) falta.push(r.id+": marcada lista pero "+r.archivo+" no está ("+x.status+")"); }catch(e){}
      }
    }
  });
  if(typeof SECCIONES!=="undefined") SECCIONES.forEach(function(s){ if(s[0]!=="ajustes"&&!ids["sec-"+s[0]]) falta.push("la sección "+s[0]+" no tiene ranura de ícono"); });
  var faltan=RANURAS_IMG.filter(function(r){ return !r.listo; }).map(function(r){ return r.archivo; });
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok(listas+" de "+RANURAS_IMG.length+" imágenes puestas"+(faltan.length?" · pendientes (ver GUIA_HUMANO.md): "+faltan.length:""));
}});



devDoctorRegistrar({id:"partido_pc_estable", area:"interfaz", n:"Partido en PC: la página no se corre sola y la decisión va a lo ancho",
  arreglo:"pintarPartido (ui-partido.js) no debe anclar el relato con body.pv-2col; partidoDosColumnas (interfaz-aero.js) pone .momento-vivo bajo .marcador-vivo.", fn:function(){
  var falta=[];
  if(typeof pintarPartido!=="function"||_docFuente(pintarPartido).indexOf("pv-2col")<0) falta.push("el ancla del relato corre la página en cada repintado del partido a dos columnas");
  if(typeof partidoDosColumnas!=="function"||String(partidoDosColumnas).indexOf("marcador-vivo")<0) falta.push("la decisión del partido se va a la columna angosta de la derecha (queda cortada)");
  if(typeof arrancarPartido!=="function"||!arrancarPartido._arriba) falta.push("el partido arranca con el scroll de la previa (se ve la mitad de abajo)");
  if(typeof document!=="undefined"&&document.body&&document.body.classList.contains("pv-2col")){
    var m=document.querySelector(".pv-der .momento-vivo"); if(m) falta.push("en vivo: hay una decisión dentro de la columna derecha");
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sin corrimiento · decisión bajo el marcador · arranca arriba");
}});


devDoctorRegistrar({id:"metas_realistas", area:"contenido", n:"Metas de temporada posibles para el plantel y la división",
  arreglo:"js/metas-real.js: ajustarMetasReales() es la última capa sobre generarObjetivos(); rankingFuerza() mide tu lugar real.", fn:function(){
  if(!E||!E.objetivos) return _dok("sin partida");
  if(typeof ajustarMetasReales!=="function") return _dmal("no cargó js/metas-real.js",["falta el script en index.html"]);
  var falta=[], div=divisionActual(), rk=rankingFuerza(), pj=partidosLiga();
  E.objetivos.forEach(function(o){
    if(div>1&&METAS_CONTINENTAL.test((o.t||"")+" "+(o.torneo||""))) falta.push("«"+o.t+"» en división "+div+": fuera de Primera no se clasifica a copas continentales");
    if(o.id==="dep"&&typeof o.meta==="number"&&o.meta<rk.rank-2) falta.push("«"+o.t+"» pide terminar "+o.meta+"° con el "+rk.rank+"° plantel de "+rk.n);
    if(o.id==="vic"&&o.meta>Math.round(pj*0.65)) falta.push("«"+o.t+"» en "+pj+" partidos de liga: casi nadie gana tanto");
  });
  if(rk.rank>9&&E.objetivos.some(function(o){ return o.id==="sud27"; })) falta.push("piden Sudamericana con el "+rk.rank+"° plantel de "+rk.n);
  return falta.length?_dmal(falta.length+" meta(s) imposible(s)",falta):_dok("división "+div+" · "+rk.rank+"° plantel de "+rk.n+" · "+E.objetivos.length+" metas posibles");
}});


function _docSondaBarra(){
  var h=document.createElement("div"); h.style.cssText="position:absolute;left:-9999px;top:0;width:300px";
  h.innerHTML='<div class="barrita"><i style="width:60%;--c:#4fc34a"></i></div><div class="aviso">x</div>';
  document.body.appendChild(h); void h.offsetHeight;
  var a=getComputedStyle(h.querySelector(".barrita i"),"::after"), av=getComputedStyle(h.querySelector(".aviso"));
  var r={pulso:a.animationName, pulsoVisible:a.display!=="none", aviso:av.animationName, trans:av.transitionDuration};
  h.remove(); return r;
}
devDoctorRegistrar({id:"animaciones_off", area:"interfaz", n:"Barras con movimiento Vista · Animaciones OFF deja todo quieto",
  arreglo:"css/temas7.css: sección 1 (barras) y 2 (body.anim-off). El Modo liviano (body.perf) no debe congelar las barras.", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches) return _dok("el sistema pide menos movimiento: todo quieto por diseño");
  var b=document.body, off=b.classList.contains("anim-off"), perf=b.classList.contains("perf"), falta=[];
  try{
    b.classList.remove("anim-off","perf");
    var on=_docSondaBarra(); if(on.pulso==="none"||!on.pulso||!on.pulsoVisible) falta.push("las barras no tienen el pulso de Vista (animación "+on.pulso+")");
    b.classList.add("perf");
    var lv=_docSondaBarra(); if(lv.pulso==="none"||!lv.pulsoVisible) falta.push("el Modo liviano congela las barras (debe apagar solo lo pesado)");
    b.classList.remove("perf"); b.classList.add("anim-off");
    var q=_docSondaBarra(); if(q.pulsoVisible&&q.pulso!=="none") falta.push("con Animaciones OFF la barra sigue moviéndose");
    if(q.aviso!=="none") falta.push("con Animaciones OFF los avisos siguen animados ("+q.aviso+")");
  } finally { b.classList.toggle("anim-off",off); b.classList.toggle("perf",perf); }
  if(typeof barrasLlenar!=="function") falta.push("las barras no se llenan al entrar a una sección (falta barrasLlenar en aero7.js)");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("barras vivas (también en liviano) · OFF deja todo quieto");
}});
function _docColorFondo(e){
  for(var n=e;n&&n!==document.documentElement;n=n.parentElement){
    var cs=getComputedStyle(n), m=(cs.backgroundImage||"").match(/rgba?\([^)]+\)/);
    if(m){ var v=m[0].match(/[\d.]+/g); if(v.length<4||+v[3]>0.5) return m[0]; }
    var bc=cs.backgroundColor, a=(bc.match(/[\d.]+/g)||[]); if(bc&&a.length&&(a.length<4||+a[3]>0.5)) return bc;
  }
  return "rgb(255,255,255)";
}
devDoctorRegistrar({id:"temas_legibles", area:"interfaz", n:"Los 4 temas se leen: contraste real, letra de pantalla, oscuro de verdad", pesado:true,
  arreglo:"Colores de cada tema en css/temas7.css (negro/claro/insano, variables --t-*) y css/aero7.css (aero).", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  var b=document.body, tema=b.getAttribute("data-tema")||"aero", falta=[], det=[];
  var h=null;
  try{
    ["aero","negro","claro","insano"].forEach(function(t){
      
      if(h) h.remove();
      b.setAttribute("data-tema",t);
      h=document.createElement("div"); h.style.cssText="position:absolute;left:-9999px;top:0;width:500px";
      h.innerHTML='<section class="panel"><div class="cab"><span class="ic">x</span><span>Título</span></div><div class="cuerpo"><p class="t1">Texto del panel</p><p class="mini">nota</p></div></section>';
      document.body.appendChild(h); void h.offsetHeight;
      var p=h.querySelector(".t1"), fondo=_docColorFondo(p), k=_docContraste(getComputedStyle(p).color,fondo);
      var km=_docContraste(getComputedStyle(h.querySelector(".mini")).color,fondo);
      var ff=getComputedStyle(p).fontFamily;
      det.push(t+": texto "+(Math.round(k*10)/10)+" · nota "+(Math.round(km*10)/10));
      if(k<4.5) falta.push(t+": el texto de los paneles no se lee (contraste "+(Math.round(k*10)/10)+", mínimo 4,5)");
      if(km<3) falta.push(t+": las notas chicas casi no se ven (contraste "+(Math.round(km*10)/10)+")");
      if(/^\s*"?(Times|serif|monospace|Consolas|Lucida Console)/i.test(ff)) falta.push(t+": letra "+ff.split(",")[0]+" (debe ser la de pantalla, Selawik)");
      if(t==="negro"&&_docLum(fondo)>0.06) falta.push("DarkAero no es oscuro: el fondo de los paneles tiene luminancia "+(Math.round(_docLum(fondo)*100)/100));
    });
  } finally { b.setAttribute("data-tema",tema); if(h) h.remove(); }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat(det)):_dok(det.join(" · "),det);
}});


devDoctorRegistrar({id:"tuit_gol_neutro", area:"contenido", n:"Un gol común en neutro no fuerza tuit (la erupción es solo chilensis)",
  arreglo:"No sumes ctx:\"gol_propio\" a TUITS_MOMENTO (va en TUITS_IDIOMA.cl). Ver data-plop-equipo.js.", fn:function(){
  if(typeof tuitDeCtx!=="function"||typeof TUITS_MOMENTO==="undefined") return _dok("sin tuits");
  var n=TUITS_MOMENTO.filter(function(x){ return x.ctx==="gol_propio"; }).length;
  var idi=(typeof IDIOMA!=="undefined")?IDIOMA:"neutro", falta=[];
  if(n) falta.push(n+" tuit(s) de gol común en el pool global: en neutro cada gol sale con tuit forzado");
  try{ if(typeof setIdioma==="function"){ setIdioma("neutro"); for(var i=0;i<12;i++){ if(tuitDeCtx("gol_propio")){ falta.push("tuitDeCtx(gol_propio) devuelve tuit en neutro"); break; } } } }
  finally{ if(typeof setIdioma==="function") setIdioma(idi); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("gol común en neutro: sin tuit forzado");
}});

devDoctorRegistrar({id:"temporadas_archivo", area:"motor", n:"Temporadas pasadas: cada fecha anotada, tabla reconstruida = tabla real, archivo liviano",
  arreglo:"js/temporadas-archivo.js: simularResto/nuevoAnio/aceptarClub llevan el enganche _arch; tablaDeArchivo() rehace la tabla.", fn:function(){
  if(typeof archivoAnotarFecha!=="function") return _dmal("no cargó js/temporadas-archivo.js",["falta el script en index.html"]);
  var falta=[];
  ["simularResto","nuevoAnio","aceptarClub","nuevaPartida"].forEach(function(n){ if(!(window[n]&&window[n]._arch)) falta.push(n+" no anota en el archivo (se pisó el enganche)"); });
  if(!E) return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sin partida");
  
  var A=E.archivo||{temps:[]}, act=A.actual;
  Object.keys(E.tabla||{}).forEach(function(id){ var x=E.tabla[id]; if(x&&Math.abs(x.pts||0)>=900) falta.push(id+" quedó con "+x.pts+" pts en la tabla (un puntaje de ordenar se quedó pegado)"); });
  if(act&&act.fechas&&act.fechas.length&&!act.desde){
    var rec=tablaDeArchivo(act,act.fechas.length);
    var mal=rec.filter(function(r){ var x=E.tabla&&E.tabla[r.id]; return x&&(x.pts!==r.pts||x.gf!==r.gf||x.gc!==r.gc||x.pj!==r.pj); });
    if(mal.length) falta.push("la temporada en curso no cuadra: "+mal.slice(0,3).map(function(r){ return r.id+" "+r.pts+" pts anotados vs "+E.tabla[r.id].pts; }).join(", "));
  }
  (A.temps||[]).forEach(function(t){ if(t.descuadres&&t.n>=6) falta.push(t.anio+" "+t.club+": "+t.descuadres+" equipos no cuadran con la tabla real"); });
  var kb=Math.round(JSON.stringify(A).length/1024);
  if(kb>600) falta.push("el archivo pesa "+kb+" KB (el tope razonable es 600): revisar ARCHIVO_COMPLETAS");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok((A.temps||[]).length+" temporada(s) archivada(s) · en curso "+((act&&act.fechas.length)||0)+" fecha(s) · "+kb+" KB");
}});

devDoctorRegistrar({id:"plop_perfil", area:"interfaz", n:"PLOP: perfil editable como red social, sin tocar tu nombre real",
  arreglo:"js/plop-perfil.js: guardarPerfilPlop() guarda plopNombre/plopUser/plopBio; cabeceraPerfilPlop() pinta el perfil.", fn:function(){
  if(typeof guardarPerfilPlop!=="function") return _dmal("no cargó js/plop-perfil.js",["falta el script en index.html"]);
  if(!E||!E.perfil) return _dok("sin partida");
  var falta=[], snap=clonarPartida(E);
  try{
    var real=E.perfil.nombre;
    if(!guardarPerfilPlop("Nombre de prueba","@sonda_doc","bio de prueba")){
      if(handleDT()!=="@sonda_doc") falta.push("guardar el perfil no cambia tu @ (queda "+handleDT()+")");
      if(plopNombreVisible()!=="Nombre de prueba") falta.push("guardar el perfil no cambia el nombre visible");
      if(E.perfil.nombre!==real) falta.push("cambiar el nombre de PLOP cambió tu nombre real ("+real+" → "+E.perfil.nombre+")");
    } else falta.push("un perfil válido fue rechazado");
    if(!guardarPerfilPlop("x","@","")) falta.push("acepta un usuario vacío («@»)");
    var cab=cabeceraPerfilPlop();
    if(!cab.querySelector(".plopp-editar")) falta.push("el perfil no tiene «Editar perfil»");
    if(cab.textContent.indexOf("Nombre de prueba")<0) falta.push("la cabecera del perfil no muestra el nombre visible");
  } catch(e){ falta.push("explota: "+e.message); }
  finally{ restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("perfil editable · nombre real intacto · usuario validado");
}});

devDoctorRegistrar({id:"pizarra_quimica", area:"motor", n:"Pizarra automática no empeora, recuerda por formación y deja llegar a 100",
  arreglo:"js/pizarra-auto.js: asegurarPizarra(), pizarraOptima(), sesionDuplas(); techo de química en partido.js (clamp 100).", fn:function(){
  if(typeof asegurarPizarra!=="function") return _dmal("no cargó js/pizarra-auto.js",["falta el script en index.html"]);
  if(!E||!E.tactica||typeof onceIdeal!=="function") return _dok("sin partida");
  var falta=[], snap=clonarPartida(E);
  try{
    var once=onceIdeal(), t=E.tactica;
    t.pizarra=null; t.pizQuimica=null; t._pizGente=null;
    var clasica=quimicaEquipo(once).prom; asegurarPizarra(once); var auto=quimicaEquipo(once).prom;
    if(auto<clasica) falta.push("la pizarra automática empeora la química ("+clasica+" → "+auto+")");
    
    t.form="3-5-2"; asegurarPizarra(once); t.pizarra=pizarraDesdeFormacion(once); t.pizarras["3-5-2"]={manual:t.pizarra};
    t.form="4-4-2"; asegurarPizarra(once);
    if(t.pizarra) falta.push("al cambiar de formación se arrastra la pizarra manual de la otra");
    t.form="3-5-2"; asegurarPizarra(once);
    if(!t.pizarra) falta.push("al volver a una formación no vuelve su pizarra guardada");
    
    t.pizarra=null; E.afinidad={}; E.juntos=E.juntos||{};
    paresConectados(once).forEach(function(pr){ var k=pr[0].n<pr[1].n?pr[0].n+"|"+pr[1].n:pr[1].n+"|"+pr[0].n; E.afinidad[k]=AFINIDAD_MAX; E.juntos[k]=30; });
    var tope=quimicaEquipo(once).prom;
    if(tope<100) falta.push("con todas las duplas trabajadas la química tope es "+tope+" (debe llegar a 100)");
    E.flags=E.flags||{}; delete E.flags.duplasSem; var s1=sesionDuplas(once), s2=sesionDuplas(once);
    if(s2.ok) falta.push("la sesión de duplas se puede repetir en la misma semana");
  } catch(e){ falta.push("explota: "+e.message); }
  finally{ restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("automática ≥ clásica · memoria por formación · tope 100 · 1 sesión por semana");
}});

devDoctorRegistrar({id:"arco_realismo", area:"interfaz", n:"Penal/TL/córner con luz y textura; el Modo liviano lo apaga",
  arreglo:"js/arco-realismo.js envuelve _a3Pasto, _a3Tribuna, _figPersona y htmlArcoVivo (flag _real3).", fn:function(){
  if(typeof htmlArcoVivo!=="function") return _dok("sin escena del arco");
  var falta=[], b=document.body, perf=b.classList.contains("perf");
  ["_a3Pasto","_a3Tribuna","_figPersona","htmlArcoVivo"].forEach(function(n){ if(!(window[n]&&window[n]._real3)) falta.push(n+" sin la capa de realismo (se pisó el enganche)"); });
  try{
    b.classList.remove("perf");
    ["penal","tl","corner"].forEach(function(m){ var h=htmlArcoVivo({modo:m,barrera:m==="tl"});
      if(h.indexOf("url(#a3Grano)")<0) falta.push(m+": el pasto no tiene grano");
      if(h.indexOf("url(#a3Contorno)")<0) falta.push(m+": las figuras no tienen contorno");
      if(h.indexOf("url(#a3Noche)")<0) falta.push(m+": la tribuna no tiene la bruma de noche"); });
    b.classList.add("perf");
    if(htmlArcoVivo({modo:"penal"}).indexOf("url(#a3Contorno)")>=0) falta.push("en Modo liviano siguen los filtros caros");
  } finally { b.classList.toggle("perf",perf); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("grano, contorno, noche y brillo en penal/TL/córner · liviano los apaga");
}});


devDoctorRegistrar({id:"arco_gl", area:"interfaz", n:"Arco en 3D real: three.js local, cámara idéntica al SVG, respaldo sin WebGL", pesado:true,
  arreglo:"js/arco-gl.js: _glCamara/_glProyeccion arman la cámara desde camaraArco; three.js vive en js/vendor/three.min.js.", fn:function(){
  if(typeof arcoGLMontar!=="function") return _dmal("no cargó js/arco-gl.js",["falta el script en index.html"]);
  var falta=[];
  var pre=document.querySelector('link[href*="vendor/three.min.js"]'); if(!pre) falta.push("three.js no está en index.html (sin eso no queda guardado para jugar sin internet)");
  if(!(window._arcoMontarSvg&&window._arcoMontarSvg._gl)) falta.push("_arcoMontarSvg no monta el 3D (se pisó el enganche)");
  if(typeof THREE==="undefined") return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("three.js todavía no cargó (se carga solo, en segundo plano): se revisa en la próxima corrida");
  
  ["penal","corner"].forEach(function(modo){
    var cam=camaraArco(modo,"izq"), cg=_glCamara(cam), W=360, H=240, f=cam.F;
    cg.projectionMatrix.set(2*f/W,0,(W-2*180)/W,0, 0,2*f/H,(2*cam.cy-H)/H,0, 0,0,-1.0015,-0.6,0,0,-1,0);
    [[0,0,0],[3.66,2.44,0],[-9.16,0,5.5],[0,0,11]].forEach(function(p){
      var v=new THREE.Vector3(p[0],p[1],p[2]).project(cg), x=(v.x+1)/2*W, y=(1-v.y)/2*H, s=proyectar(cam,p[0],p[1],p[2]);
      if(Math.hypot(x-s.x,y-s.y)>0.6) falta.push(modo+": el punto ("+p+") cae a "+Math.hypot(x-s.x,y-s.y).toFixed(1)+" px del SVG");
    });
  });
  var j=jugador3D({kit:["#ff0000","#000000"],num:9}), box=new THREE.Box3().setFromObject(j), alto=box.max.y-box.min.y;
  if(alto<1.6||alto>2.0) falta.push("los jugadores 3D miden "+alto.toFixed(2)+" m (deben medir cerca de 1,8)");
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("cámara 3D = cámara SVG al píxel · jugador de "+alto.toFixed(2)+" m · three.js local");
}});
devDoctorRegistrar({id:"motor_goles", area:"motor", n:"Marcadores creíbles y VAR solo en jugadas dudosas", fn:function(){
  var falta=[];
  if(typeof VAR_REVISION==="undefined"||!(VAR_REVISION.gol<=0.3)) falta.push("el VAR revisa todos (o casi todos) los goles: no dejan gritar");
  if(typeof MOTOR_GOL==="undefined") falta.push("sin perillas MOTOR_GOL en partido.js");
  else if(MOTOR_GOL.corner.max>0.15) falta.push("los córners terminan en gol hasta "+Math.round(MOTOR_GOL.corner.max*100)+" % (real ≈ 3–5 %)");
  var m=devMedirGoles(200);   
  if(m){
    if(m.goles>3.4||m.goles<2.0) falta.push("promedio de "+m.goles.toFixed(2)+" goles por partido (esperado 2,0–3,4; la liga real ronda 2,6)");
    if(m.empates<0.12) falta.push("solo "+Math.round(m.empates*100)+" % de empates (real 25–28 %)");
    if(m.goleadas>0.10) falta.push(Math.round(m.goleadas*100)+" % de partidos con 4+ goles de diferencia (real ≈ 3 %)");
  }
  var det=m?(m.goles.toFixed(2)+" goles/partido · "+Math.round(m.empates*100)+" % empates · "+(m.goleadas*100).toFixed(1)+" % goleadas (4+)"):"sin partida para medir";
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});



devDoctorRegistrar({id:"rendimiento_ui", area:"interfaz", n:"La escena del penal no crece sola y el fondo no gasta de más", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  var falta=[];
  if(typeof _arcoVista==="function"){
    

    var NS="http://www.w3.org/2000/svg", box=document.createElement("div"), svg=document.createElementNS(NS,"svg");
    box.style.cssText="position:absolute;left:-9999px;top:0;width:632px;height:425px;visibility:hidden";
    svg.setAttribute("viewBox","0 -1 360 241"); box.appendChild(svg); document.body.appendChild(box);
    try{
      _arcoVista(svg); var v1=svg.getAttribute("viewBox");
      if(v1!=="0 -1 360 241") falta.push("la escena del penal se re-escala por un pelo ("+v1+"): en PC crece sola");
    } finally { box.remove(); }
    var st=document.createElement("div"); st.className="modal escena-3d"; st.innerHTML='<div class="e3d-stage"></div>';
    st.style.cssText="position:absolute;left:-9999px;visibility:hidden"; document.body.appendChild(st);
    var ar=getComputedStyle(st.firstChild).aspectRatio; st.remove();
    if(!ar||ar==="auto") falta.push("el escenario del penal toma el alto del dibujo (sin aspect-ratio)");
  }
  var cj=document.body.classList.contains("con-juego"), au=document.querySelector("#fondo .aurora");
  if(au){
    if(!cj) document.body.classList.add("con-juego");
    var ps=getComputedStyle(au).animationPlayState;
    if(!cj) document.body.classList.remove("con-juego");
    if(ps!=="paused") falta.push("el fondo aurora se sigue moviendo dentro del juego (re-desenfoca el vidrio en cada cuadro)");
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("escena estable; fondo quieto dentro del juego");
}});



devDoctorRegistrar({id:"deuda_centavos", area:"motor", n:"Una deuda de centavos no revienta la semana",
  arreglo:"js/motor.js tickCuotaDeuda: si recotarDeuda no arma plan, la deuda se da por pagada.", fn:function(){
  if(!E||typeof tickCuotaDeuda!=="function") return _dok("sin partida");
  var snap=clonarPartida(E), falta=[];
  try{
    [0.3,0.49,1,400].forEach(function(d){
      E.deuda=d; E.deudaPlan=null; E.plata=1000;
      try{ tickCuotaDeuda(); if(typeof cuotaDeuda==="function") cuotaDeuda(); }catch(e){ falta.push("deuda "+d+": "+e.message); }
      if(!(E.deuda>=0)) falta.push("deuda "+d+" quedó en "+E.deuda);
    });
  } finally { restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("deudas de 0,3 a 400 se cobran sin reventar");
}});

devDoctorRegistrar({id:"cupo_extranjeros", area:"motor", n:"Cupo de extranjeros: no entra uno más con el cupo lleno; los nacionales sí",
  arreglo:"js/extranjeros.js: CUPO_EXT (Bases ANFP 2026) y los enganches _ext de modalComprar/ejecutarPreacuerdo/cerrarFichaje.", fn:function(){
  if(typeof cupoPermite!=="function") return _dmal("no cargó js/extranjeros.js",["falta el script en index.html"]);
  var falta=[];
  ["modalComprar","ejecutarPreacuerdo","cerrarFichaje","pintarResultadosMercado"].forEach(function(n){ if(!(window[n]&&window[n]._ext)) falta.push(n+" no respeta el cupo (se pisó el enganche)"); });
  if(!E||!E.plantel) return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sin partida");
  var c=cupoExtranjeros(), snap=clonarPartida(E), det="";
  try{
    var gu=window.guardar, nt=window.notificar; window.guardar=function(){}; window.notificar=function(){};
    try{
      E.plata=99999;
      var base={pos:"VOL",edad:26,nivel:60,proy:60,valor:50,sueldo:5,precio:10,pidesueldo:5};
      while(extranjerosPlantel().length<c.inscritos) E.plantel.push(Object.assign({},base,{n:"_sonda_ext_"+E.plantel.length,rasgos:["extranjero"]}));
      var n0=E.plantel.length;
      cerrarFichaje(Object.assign({},base,{n:"_sonda_ext_extra",rasgos:["extranjero"]}),{precio:1,sueldo:1,rol:"titular"});
      if(E.plantel.length!==n0) falta.push("con el cupo lleno ("+c.inscritos+") igual se inscribió un extranjero más");
      cerrarFichaje(Object.assign({},base,{n:"_sonda_nac",rasgos:[]}),{precio:1,sueldo:1,rol:"titular"});
      if(E.plantel.length!==n0+1) falta.push("con el cupo lleno no se pudo fichar a un NACIONAL (el cupo es solo para extranjeros)");
      if(typeof esClubArg==="function"&&(E.anio|0)>=2010&&E.eraBase!=="arg2026"){
        var arg=(typeof idsArgentina==="function"?idsArgentina():[])[0];
        if(arg&&!esExtranjero(Object.assign({},base,{n:"_sonda_arg",rasgos:[],clubId:arg}))) falta.push("un jugador de la liga argentina ("+arg+") no cuenta como extranjero para un club chileno");
      }
    } finally { window.guardar=gu; window.notificar=nt; }
  } finally { restaurarPartida(snap); }
  
  if(typeof listaIdeal==="function"&&typeof topeCitadosExt==="function"){
    var lis=listaIdeal(), nx=lis.filter(esExtranjero).length, tp=topeCitadosExt();
    if(nx>tp) falta.push("la lista del partido lleva "+nx+" extranjeros (tope "+tp+" citados)");
    if(!(onceIdeal&&onceIdeal._ext)||!(listaIdeal&&listaIdeal._ext)) falta.push("onceIdeal/listaIdeal no aplican el tope de citados (se pisó el enganche)");
  }
  det=etiquetaCupo();
  var fu=(typeof resumenCupoPartido==="function")?resumenCupoPartido():""; if(fu) det+=" · "+fu;
  if(extranjerosPlantel().length>c.inscritos) det+=" · tu plantel real viene sobre el cupo (no se va nadie; solo no entran más)";
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok(det);
}});


var VOSEO_RX=/(?:^|[^\wáéíóúñ])(vos|sos|podés|tenés|querés|sabés|hacés|decís|venís|quedás|perdés|seguís|ganás|jugás|dormís|pagá|vendé|cedé|bajá|subí la|cerrá|mirá|pensá|jugá|tomá|hacé|tené|andá|fijate|cont[aá](?:me|nos)|mand[aá](?:me|nos)|av[ií]s[aá](?:me|nos)|acord[aá]te|reunite|arreglate|(?:pregunt|gan|and|jug|qued|dej|llev|compr|busc|tir|sac|apur|prepar|olvid|imagin|cuid)a(?:le|les|lo|la|los|las|te)|(?:hac|pon|dec|ped|met|corr|ofrec|escrib)[ei]l(?:e|es|o|a|os|as)|(?:resolv|mov|pon|vend|ced|eleg|ped|cerr|pens|mostr|entend|defend|volv|sub|escrib)[aeí]?(?:el[ao]s?|al[ao]s?|il[ao]s?)|podís|tenís|querís|sabís|jugái|negociái|dejái|firmái)(?![\wáéíóúñ])/i;
function devVoseo(){
  var out=[], vistos={};
  function mira(donde,txt){ if(!txt||out.length>=12) return; var m=String(txt).match(VOSEO_RX); if(m){ var k=donde+m[1]; if(vistos[k]) return; vistos[k]=1;
    var i=String(txt).toLowerCase().indexOf(m[1].toLowerCase()); out.push(donde+": «"+String(txt).slice(Math.max(0,i-40),i+30).replace(/\s+/g," ")+"»"); } }
  ["BOLSA","DECISIONES","EVENTOS","CRISIS","LOGROS","DEC_PROC","ESTATUTOS","GRUPOS","INTERACCIONES","LUJOS","REPUTACION","SALIDAS","ENCADENADAS","CHARLAS_MATCH","VIDA_PROC","ALMA_9077","ALMA_EPOCA"].forEach(function(n){
    var v=globalPorNombre(n);
    if(v===undefined) return;
    var txt; try{ txt=JSON.stringify(v); }catch(e){ return; }
    (txt.match(/"(?:[^"\\]|\\.){12,}"/g)||[]).forEach(function(s){ mira(n,s); });
  });
  if(typeof FRASES!=="undefined"&&FRASES.neutro) Object.keys(FRASES.neutro).forEach(function(k){ mira("FRASES.neutro."+k,FRASES.neutro[k]); });
  return out;
}
devDoctorRegistrar({id:"sin_voseo", area:"contenido", pesado:true, n:"La voz del juego es de tú (voseo solo en argentinos o en Chilensis)",
  arreglo:"Cambiar la forma por la de tú (puedes, tienes, eres, piensa, cierra…). Los personajes argentinos van en ALMA_ARG / data-argentina*.", fn:function(){
  var falta=devVoseo();
  
  if(E&&typeof render==="function"&&E.eraBase!=="arg2026"){
    var sec=SEC, idi=(typeof IDIOMA!=="undefined")?IDIOMA:null;
    try{ if(idi!==null) IDIOMA="neutro";
      ["escritorio","finanzas","plantel","mercado","calendario","historia","vida"].forEach(function(s){ SEC=s; try{ render(); }catch(e){ return; }
        var v=document.getElementById("vista"); var t=v?v.innerText:""; var m=t.match(VOSEO_RX);
        if(m&&falta.length<14){ var i=t.toLowerCase().indexOf(m[1].toLowerCase()); falta.push("pantalla "+s+": «"+t.slice(Math.max(0,i-40),i+30).replace(/\s+/g," ")+"»"); } });
    } finally { if(idi!==null) IDIOMA=idi; SEC=sec; try{ render(); }catch(e){} }
  }
  return falta.length?_dmal(falta.length+" texto(s) con voseo fuera de lugar",falta):_dok("sin voseo en datos ni en pantalla (idioma neutro)");
}});

devDoctorRegistrar({id:"pateo", area:"interfaz", n:"Pateo: la velocidad del trazo es la potencia, teclado en PC, 3D que se apaga solo si va lento",
  arreglo:"js/arco3d.js (velPicoTrazo, potDeVelocidad, _a3Teclado) y js/arco-gl.js (ARCOGL_VIG, _glApagarPorLento).", fn:function(){
  var falta=[];
  if(typeof potDeVelocidad!=="function"||typeof velPicoTrazo!=="function") return _dmal("no hay potencia por velocidad",["falta velPicoTrazo/potDeVelocidad en arco3d.js"]);
  var ef=function(v){ return efectoConPotencia({curl:0},potDeVelocidad(v)); };
  if(ef(0.5).efecto!=="colocado") falta.push("un trazo suave (0,5) no sale colocado");
  if(ef(1.6).efecto!=="potente") falta.push("un trazo rápido (1,6) no sale potente");
  if(!ef(2.6).pasado) falta.push("un trazo a lo bestia (2,6) no se eleva");
  var lento=velPicoTrazo([{x:180,y:215,t:0},{x:180,y:200,t:100},{x:180,y:185,t:200}]), rapido=velPicoTrazo([{x:180,y:215,t:0},{x:180,y:215,t:400},{x:180,y:120,t:450}]);
  if(!(rapido>lento*3)) falta.push("la velocidad pico no ve el latigazo final (una pausa al empezar baja el tiro)");
  if(!document._a3Teclado) falta.push("no hay teclado en PC (flechas apuntan, Espacio patea)");
  if(typeof ARCOGL_VIG==="undefined"||typeof _glApagarPorLento!=="function") falta.push("el 3D no tiene vigilante de fluidez: en un equipo sin GPU se traba");
  else if(typeof arcoGLMontar==="function"&&!/_glApagarPorLento/.test(_docFuente(arcoGLMontar))) falta.push("arcoGLMontar no usa el vigilante (se pisó)");
  if(typeof arcoGLApagado==="function"){ var prev=null; try{ prev=localStorage.getItem("futbolini_arcogl"); localStorage.setItem("futbolini_arcogl","lento"); if(!arcoGLApagado()) falta.push("con el 3D marcado lento igual se intenta montar"); }catch(e){} finally{ try{ if(prev===null) localStorage.removeItem("futbolini_arcogl"); else localStorage.setItem("futbolini_arcogl",prev); }catch(e){} } }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("suave → colocado · rápido → potente · a lo bestia → se eleva · teclado · vigilante 3D");
}});


devDoctorRegistrar({id:"partido_orden", area:"interfaz", n:"Partido: marcador, cancha y pregunta a la vista (celu y PC)",
  arreglo:"js/interfaz-aero.js: partidoDosColumnas (ubica la pregunta), css-partido-orden (pregunta compacta), chatMostrarPistas (no mueve la página).", fn:function(){
  var falta=[];
  if(typeof partidoDosColumnas!=="function") return _dmal("no está partidoDosColumnas",["falta interfaz-aero.js"]);
  var src=_docFuente(partidoDosColumnas);
  if(!/partido-hud/.test(src)) falta.push("en celu la pregunta no va bajo la cancha");
  if(!/der\.insertBefore\(mom/.test(src)) falta.push("en PC la pregunta no va arriba de la columna derecha (empuja la cancha fuera de pantalla)");
  var css=document.getElementById("css-partido-orden"), t=css?css.textContent:"";
  if(!/mv-compacto/.test(t)) falta.push("falta el estilo de la pregunta compacta");
  if(!/overflow-anchor:none/.test(t)) falta.push("sin overflow-anchor:none el chat en vivo arrastra la página al fondo");
  if(typeof chatMostrarPistas==="function"&&/movil\|\|r\.top<0/.test(_docFuente(chatMostrarPistas))) falta.push("chatMostrarPistas vuelve a bajar la página al chat en el celu");
  
  if(typeof marcadorTxt==="function"&&E){ var tx=marcadorTxt({part:{local:false,rivalNombre:"LocalX"},gl:2,gv:0}); if(tx.indexOf("(LocalX 2 - 0")!==0) falta.push("el relato pone el resultado al revés del marcador: «"+tx+"»"); }
  ["mostrarMomento","mostrarAccion"].forEach(function(n){ var f=window[n]; var ok=false; while(f){ if(f._pv){ ok=true; break; } f=f._orig; } if(!ok) falta.push(n+" no reubica la pregunta (se pisó el enganche)"); });
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("pregunta compacta: bajo la cancha en celu, al lado en PC; la página no se va al chat");
}});


devDoctorRegistrar({id:"arranque_justo", area:"motor", n:"Un club chico no nace en llamas (caja, decisiones, umbrales, ayudante)",
  arreglo:"js/arranque-justo.js (fila de decisiones, escalaCajaClub, puntajeAyudante), data-segunda2026.js (caja) y motor.js aplicarEfectos (riesgo por caja negativa 1 vez por semana).", fn:function(){
  if(typeof escalaCajaClub!=="function"||typeof puntajeAyudante!=="function") return _dmal("no cargó js/arranque-justo.js",["falta el script en index.html"]);
  var falta=[], snap=E?clonarPartida(E):null;
  var gu=window.guardar, nt=window.notificar; window.guardar=function(){}; window.notificar=function(){};
  try{
    if(nuevaPartida("TRA",2026,"historico")!==false){
      if(E.plata<150) falta.push("Trasandino arranca con "+E.plata+" de caja (menos de 3 meses de planilla)");
      if((E.decPend||[]).length>ARRANQUE_MAX_PEND) falta.push("arranca con "+E.decPend.length+" decisiones pendientes (tope "+ARRANQUE_MAX_PEND+")");
      var bs=[].concat(typeof BOLSA!=="undefined"?BOLSA:[]).filter(function(d){ return d&&d.id==="b_sueldos"; })[0];
      if(bs){ var p0=E.plata; E.plata=100; var chico=!!bs.cuando(E); E.plata=p0; if(chico) falta.push("a un club de planilla chica le salta «no alcanza para la planilla» con 100 de caja (umbral de Primera)"); }
      var r0=E.ind.riesgo; aplicarEfectos({plata:-99999}); aplicarEfectos({plata:-99999}); aplicarEfectos({plata:-99999});
      if(E.ind.riesgo-r0>3.5) falta.push("quedar en rojo 3 veces la misma semana subió el riesgo "+Math.round(E.ind.riesgo-r0)+" (debe ser 3)");
    }
    var d=(typeof decisionPorId==="function")?decisionPorId("b_medico_infiltrar"):null;
    if(d&&d.op&&d.op.length>=2&&!(puntajeAyudante(d.op[0],E)>puntajeAyudante(d.op[1],E))) falta.push("el ayudante prefiere infiltrar al ídolo antes que hacerle caso al médico (no ve los desenlaces)");
    if(!(delegarDecisionesPendientes&&delegarDecisionesPendientes._aj)) falta.push("al simular vuelve a decidir «la primera que se pueda pagar»");
  } finally { window.guardar=gu; window.notificar=nt; if(snap) restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("caja de Segunda sana, ≤"+ARRANQUE_MAX_PEND+" decisiones al empezar, umbrales a escala, riesgo por quiebra 1×/semana, ayudante prudente");
}});


function devEscudos(){
  var ids={}, add=function(id,n){ if(id&&!ids[id]) ids[id]=n||id; };
  ["LIGA_2026","LIGA_B_2026","LIGA_C_2026","LIGA_2006","LIGA_1925","LIGA_ARG_2026"].forEach(function(k){ var L=globalPorNombre(k); if(!L) return; (Array.isArray(L)?L:Object.keys(L).map(function(x){ return L[x]; })).forEach(function(c){ if(c&&c.id) add(c.id,c.n||c.c); }); });
  try{ (POOL_CONMEBOL||[]).forEach(function(c){ if(c&&c.n) add(c.n,c.n); }); }catch(e){}
  var r={total:0,archivo:0,oficial:0,estilizado:0,generado:0,sin:[]};
  Object.keys(ids).forEach(function(id){ r.total++;
    var f=(typeof ESCUDOS_FOTOS!=="undefined")&&(ESCUDOS_FOTOS[id]||ESCUDOS_FOTOS["n:"+ids[id]]);
    if(f&&f.tipo==="oficial") r.oficial++;   
    else if(f&&f.tipo==="commons") r.archivo++; else if(f||ESCUDOS_CLUB[id]||ESCUDOS_NOMBRE[ids[id]]) r.estilizado++;
    else if(typeof escudoHTML==="function"&&escudoHTML(id,18,"")) r.generado++; else r.sin.push(id); });
  return r;
}
devDoctorRegistrar({id:"escudos_todos", area:"contenido", n:"Todos los clubes tienen escudo (libre, estilizado o generado)",
  arreglo:"js/data-escudos.js: ESCUDOS_FOTOS (archivos libres en img/clubes, créditos en img/FUENTES.md), ESCUDOS_CLUB/ESCUDOS_NOMBRE y _escDatos (generado).", fn:function(){
  if(typeof escudoHTML!=="function") return _dmal("no cargó data-escudos.js");
  var r=devEscudos(), txt=r.total+" clubes: "+r.oficial+" oficiales · "+r.archivo+" con escudo libre de Commons · "+r.estilizado+" estilizados · "+r.generado+" generados";
  var falta=[];
  if(r.sin.length) falta.push(r.sin.length+" club(es) sin escudo: "+r.sin.slice(0,8).join(", "));
  if(typeof escudoHTML==="function"&&!escudoHTML("__club_que_no_existe__",18,"")) falta.push("un club desconocido se queda sin escudo (falta el generado)");
  var mv=(typeof _pintarPartidoCuerpo==="function")?_docFuente(_pintarPartidoCuerpo):""; if(!/eq-esc/.test(mv)) falta.push("el marcador del partido no muestra los escudos");
  return falta.length?_dmal(falta.length+" problema(s) · "+txt,falta):_dok(txt);
}});


function devEscudoCarga(src){ return new Promise(function(ok){ var im=new Image(), t=setTimeout(function(){ ok({src:src,ok:false,w:0,por:"tarda"}); },8000);
  im.onload=function(){ clearTimeout(t); ok({src:src,ok:im.naturalWidth>0,w:im.naturalWidth}); };
  im.onerror=function(){ clearTimeout(t); ok({src:src,ok:false,w:0,por:"no carga"}); }; im.src=src; }); }
devDoctorRegistrar({id:"escudos_oficiales", area:"contenido", asinc:true,
  n:"Escudos oficiales: los 32 cargan nítidos, se usan en todo el juego y si uno falta cae al estilizado",
  arreglo:"js/data-escudos.js ESCUDOS_OFICIALES (img/clubes/oficial/{ID}.webp, 256 px) · _escFall (respaldo) · img/FUENTES.md ▸ Escudos oficiales",
  fn:async function(){
    if(typeof ESCUDOS_OFICIALES==="undefined"||typeof escudoHTML!=="function") return _dmal("falta ESCUDOS_OFICIALES en js/data-escudos.js");
    var f=[], L=ESCUDOS_OFICIALES;
    if(L.length<32) f.push("hay "+L.length+" escudos oficiales (el autor trajo 32)");
    L.forEach(function(id){ var e=ESCUDOS_FOTOS[id];
      if(!e||e.tipo!=="oficial") f.push(id+": no usa su escudo oficial");
      else if(escudoHTML(id,30,"").indexOf(e.src)<0) f.push(id+": el escudo que se pinta no es el oficial"); });
    var rs=await Promise.all(L.map(function(id){ return devEscudoCarga("img/clubes/oficial/"+id+".webp"); }));
    var malos=rs.filter(function(r){ return !r.ok; }), chicos=rs.filter(function(r){ return r.ok&&r.w<128; });
    if(malos.length) f.push(malos.length+" no cargan: "+malos.slice(0,6).map(function(r){ return r.src.split("/").pop()+" ("+r.por+")"; }).join(", "));
    if(chicos.length) f.push(chicos.length+" se ven borrosos (menos de 128 px): "+chicos.slice(0,6).map(function(r){ return r.src.split("/").pop(); }).join(", "));
    
    var caja=document.createElement("div"); caja.style.cssText="position:absolute;left:-9999px"; document.body.appendChild(caja);
    try{ var id0=L[0], viejo=_ESC_FALLO[id0];
      caja.innerHTML=escudoHTML(id0,30,""); var img=caja.querySelector("img");
      if(!img) f.push("el escudo oficial no sale como imagen");
      else { _escFall(img,id0,30,""); if(!caja.querySelector("svg")&&!caja.textContent) f.push("si el escudo oficial no carga, el club se queda sin escudo"); }
      if(viejo) _ESC_FALLO[id0]=viejo; else delete _ESC_FALLO[id0];
    } finally { caja.remove(); }
    var txt=L.length+" oficiales · "+(rs.length-malos.length)+" cargan · "+Math.min.apply(null,rs.map(function(r){ return r.w||9999; }))+" px el más chico";
    return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
  }});



function _devUltimaFecha(club,anio,esFase){
  if(nuevaPartida(club,anio,"historico")===false) return "no se pudo crear la partida";
  E._bulkSim=true;
  var fase1=E.calendario.filter(function(p){ return p.tipo==="liga"&&esFase(p); });
  if(fase1.length<2) return "calendario sin primera fase ("+fase1.length+")";
  var ult=fase1[fase1.length-1];
  fase1.forEach(function(p){ if(p!==ult) p.jugado=true; });
  E.idx=E.calendario.indexOf(ult);
  var P=iniciarPartido(ult,"simular"); correrHasta(P,90); terminarPartido(P);
  return null;
}
devDoctorRegistrar({id:"ganchos_instalados", area:"motor", pesado:true, n:"Los torneos pasan de fase (Argentina, 2006, Segunda)",
  arreglo:"Si un archivo envuelve una función que nace en un archivo posterior, el envoltorio va en una función que se llama al cargar y otra vez en DOMContentLoaded (ver _hookArgTardio, _hookFase2006).", fn:function(){
  if(typeof terminarPartido!=="function"||typeof iniciarPartido!=="function") return _dmal("no hay motor de partido");
  var falta=[], det=[], snap=E?clonarPartida(E):null, gu=window.guardar, nt=window.notificar, av=window.aviso;
  window.guardar=function(){}; window.notificar=function(){}; window.aviso=function(){};
  try{
    var casos=[
      ["Argentina","BOC",2026,function(p){ return p.fase==="apertura"||!p.fase; },function(){ return E.flags&&E.flags.argFase==="clausura"; },"se juega solo el Apertura (no arranca el Clausura)"],
      ["2006","CC",2006,function(p){ return p.fase==="apertura"||!p.fase; },function(){ return E.flags&&E.flags.fase2006&&E.flags.fase2006!=="apertura"; },"después del Apertura no vienen los playoffs"],
      ["Segunda","TRA",2026,function(p){ return p.fase==="zonal"||!p.fase; },function(){ return E.flags&&!!E.flags.segundaFase&&E.flags.segundaFase!=="zonal"; },"después de la zona no vienen las liguillas"]
    ];
    casos.forEach(function(c){
      try{ var err=_devUltimaFecha(c[1],c[2],c[3]); if(err){ det.push(c[0]+": "+err); return; }
        if(!c[4]()) falta.push(c[0]+": "+c[5]); else det.push(c[0]+" ok"); }
      catch(e){ falta.push(c[0]+": explotó "+e.message); }
    });
  } finally { window.guardar=gu; window.notificar=nt; window.aviso=av; if(snap) restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" torneo(s) trabados",falta.concat(det)):_dok(det.join(" · "));
}});
devDoctorRegistrar({id:"rendimiento", area:"interfaz", n:"Rinde en un celu barato: guardado agrupado, cinta sin scrollIntoView, secciones medidas", pesado:true,
  arreglo:"js/rendimiento.js (guardarAgrupado/guardarAhora) y js/ui.js pintarDock (scrollLeft solo al cambiar de sección).", fn:function(){
  var falta=[];
  if(typeof devRendimiento!=="function") return _dmal("no cargó js/rendimiento.js",["falta el script en index.html"]);
  if(!(window.guardar&&window.guardar._rend)) falta.push("guardar() no está agrupado: cada acción vuelve a escribir la partida entera");
  if(typeof pintarDock==="function"&&/scrollIntoView\(/.test(_docFuente(pintarDock))) falta.push("pintarDock usa scrollIntoView en cada repintado (25 % del tiempo en un celu lento)");
  if(typeof guardarAhora==="function"&&(_docFuente(guardarAhora).match(/JSON\.stringify/g)||[]).length>1) falta.push("guardarAhora convierte la partida a texto más de una vez");
  
  if(typeof _cvSize==="function"&&/parentNode\.clientWidth\)\|\|canvas\.clientWidth|window\.innerHeight\|\|800\)\*0\.42/.test(_docFuente(_cvSize))) falta.push("la cancha vuelve a medir la página en cada cuadro (clientWidth/innerHeight en _cvSize)");
  if(typeof _cvAncho!=="function") falta.push("falta _cvAncho (ancho de la cancha por ResizeObserver)");
  if(!E) return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sin partida: solo se revisó el código");
  var r=devRendimiento();
  if(!r.agrupa) falta.push("5 guardar() seguidos no se juntaron en uno");
  if(r.kbPartida>3000) falta.push("la partida pesa "+r.kbPartida+" KB (guardar se pone lento; revisar qué crece sin tope)");
  var txt="peor sección: "+r.peor+" "+r.secciones[r.peor]+" ms · partida "+r.kbPartida+" KB · a texto "+r.stringify+" ms";
  return falta.length?_dmal(falta.length+" problema(s) · "+txt,falta):_dok(txt);
}});
devDoctorRegistrar({id:"scroll_estable", area:"interfaz", n:"Apretar un botón no te manda arriba (ni en el partido)", fn:function(){
  var falta=[];
  if(typeof _renderCuerpo!=="function") falta.push("repintar una sección vacía la página y el scroll vuelve arriba");
  if(typeof pintarPartido!=="function"||_docFuente(pintarPartido).indexOf("ancla")<0) falta.push("los botones del partido (pausa, velocidad, cancha) sacan el relato de la vista");
  if(typeof irA!=="function"||_docFuente(irA).indexOf("cambia")<0) falta.push("volver a apretar la misma sección te manda arriba");
  if(!falta.length && E && document.body && !document.body.classList.contains("con-modal") && !document.body.classList.contains("en-partido")){
    var y0=window.scrollY, alto=document.documentElement.scrollHeight-innerHeight;
    if(alto<=200){ var vv=document.getElementById("vista"); if(vv){ vv.style.minHeight=(innerHeight+800)+"px"; alto=document.documentElement.scrollHeight-innerHeight; } }
    if(alto>200){
      window.scrollTo(0,Math.min(300,alto)); var y1=window.scrollY; render();
      var vv2=document.getElementById("vista"); if(vv2&&!vv2.children.length) falta.push("repintar dejó la sección vacía");   
      if(Math.abs(window.scrollY-y1)>2) falta.push("probado en vivo: render() movió el scroll de "+y1+" a "+window.scrollY);
      window.scrollTo(0,y0);
    }
    var vx=document.getElementById("vista"); if(vx) vx.style.minHeight="";
  }
  

  if(E&&typeof render==="function"&&!document.body.classList.contains("con-modal")&&!document.body.classList.contains("en-partido")){
    var secA=SEC;
    try{ SEC="mercado"; render();
      var ci=document.querySelector("#vista .so-cuerpo,#vista .window-body");
      if(ci&&ci.scrollHeight>ci.clientHeight+400){
        ci.scrollTop=300; var yi=ci.scrollTop; render();
        var ci2=document.querySelector("#vista .so-cuerpo,#vista .window-body");
        if(ci2&&Math.abs(ci2.scrollTop-yi)>2) falta.push("celu: repintar Mercado devuelve el scroll de la ventana a "+Math.round(ci2.scrollTop)+" (estabas en "+yi+")");
      }
    } finally { SEC=secA; try{ render(); }catch(e){} }
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("el scroll se queda donde estabas");
}});



devDoctorRegistrar({id:"ui_sin_duplicados", area:"interfaz", n:"Cada cosa tiene un solo botón (sin duplicados)", fn:function(){
  var falta=[];
  if(typeof SECCIONES!=="undefined"&&SECCIONES.some(function(s){ return s[0]==="avisos"; })) falta.push("Avisos está en el menú además de la 🔔 de arriba");
  var cam=document.getElementById("campanaAvisos");
  if(cam&&getComputedStyle(cam).display!=="none") falta.push("hay una campana flotante además de la de la barra");
  var srcE=String(typeof vistaEscritorio==="function"?vistaEscritorio:"");
  if(/"Ir al partido"/.test(srcE)) falta.push("el Escritorio repite el botón Jugar (\"Ir al partido\")");
  if(/Lo que se espera de ti/.test(srcE)) falta.push("las metas se repiten en el Escritorio");
  if(/Entradas y estadio/.test(String(typeof vistaFinanzas==="function"?vistaFinanzas:""))) falta.push("Finanzas repite un botón a Estadio");
  if(/pla_ir_pizarra/.test(String(typeof vistaPlantel==="function"?vistaPlantel:""))) falta.push("Plantel repite el botón de la previa");
  if(typeof modalCharlaCapitan==="function"&&String(modalCharlaCapitan).indexOf("_claveCharla")<0) falta.push("la charla con el capitán se puede repetir sin límite");
  return falta.length?_dmal(falta.length+" duplicado(s)",falta):_dok("un botón por cosa; charla con el capitán, una por semana");
}});


devDoctorRegistrar({id:"ayudante_hace", area:"motor", n:"Lo que el ayudante ofrece hacer, lo hace de verdad", fn:function(){
  if(!E||typeof ayudanteAcciones!=="function") return _dmal("ayudante.js no está cargado");
  var acc=ayudanteAcciones(), falta=[], snap=clonarPartida(E);
  try{
    acc.forEach(function(a){
      var antes=JSON.stringify(E), txt=ayudanteHacer(a.id);
      if(!txt) falta.push("«"+a.t+"»: no hizo nada");
      else if(JSON.stringify(E)===antes) falta.push("«"+a.t+"»: dice que lo hizo pero no cambió nada");
    });
  } finally { restaurarPartida(snap); }
  if(acc.some(function(a){ return !a.porque; })) falta.push("hay acciones sin explicar por qué");
  return falta.length?_dmal(falta.length+" acción(es) de mentira",falta):_dok(acc.length?(acc.length+" acción(es) disponibles, todas hacen algo y explican por qué"):"nada que arreglar ahora");
}});


function _docLum(rgb){
  var m=String(rgb).match(/[\d.]+/g); if(!m) return 1;
  var c=m.slice(0,3).map(function(v){ v=+v/255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); });
  return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2];
}
function _docContraste(a,b){ var x=_docLum(a), y=_docLum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
devDoctorRegistrar({id:"legibilidad_ui", area:"interfaz", n:"Los botones y menús se leen (el brillo no tapa el texto)", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  var falta=[], det=[];
  if(document.body.dataset.tema==="aero"){
    ["", "verde", "rojo"].forEach(function(v){
      var b=document.createElement("button"); b.className="btn-aqua"+(v?" "+v:""); b.textContent="x";
      b.style.cssText="position:absolute;left:-9999px"; document.body.appendChild(b);
      var cs=getComputedStyle(b), bg=cs.backgroundImage||"", m=bg.match(/rgba\(255,\s*255,\s*255,\s*([\d.]+)\)/);
      var blanco=m?+m[1]:0, txt=cs.color;
      if(_docLum(txt)>0.8 && blanco>0.55) falta.push("botón "+(v||"azul")+": texto blanco sobre brillo blanco al "+Math.round(blanco*100)+"%");
      det.push("botón "+(v||"azul")+": brillo "+Math.round(blanco*100)+"%");
      b.remove();
    });
  } else det.push("tema "+document.body.dataset.tema+": brillo de botones no aplica");
  var act=document.querySelector('#menu .mi[aria-selected="true"], #menu .mi[aria-current="page"]');
  if(act && act.offsetParent && document.body.classList.contains("nav-lateral")){   
    
    var col=getComputedStyle(act).color, fondo="rgb(214,236,255)";
    if(_docLum(col)>0.5){
      var stops=function(e){ return (getComputedStyle(e).backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(function(x){ var n=x.match(/[\d.]+/g).map(Number); return [n[0],n[1],n[2],n.length>3?n[3]:1]; }); };
      var base=stops(document.getElementById("menu"))[0]||[20,40,70,1], st=stops(act);
      if(st.length){ var a=st.reduce(function(t,x){ return t+x[3]; },0)/st.length;
        var rgb=[0,1,2].map(function(i){ var m=st.reduce(function(t,x){ return t+x[i]; },0)/st.length; return Math.round(m*a+base[i]*(1-a)); });
        fondo="rgb("+rgb.join(",")+")"; }
    }
    

    if(typeof _dgFondo==="function"&&_dgCol(col)&&/rgb\(/.test(getComputedStyle(act).backgroundImage)) fondo="rgb("+_dgFondo(act,_dgCol(col)).slice(0,3).map(Math.round).join(",")+")";
    var k=_docContraste(col,fondo);
    det.push("canal activo: contraste "+(Math.round(k*10)/10));
    if(k<4.5) falta.push("el canal activo de la barra lateral no se lee (contraste "+(Math.round(k*10)/10)+", mínimo 4,5)");
  }
  var op=document.createElement("div"); op.className="op"; op.innerHTML='<div class="req">x</div>'; op.style.cssText="position:absolute;left:-9999px";
  document.body.appendChild(op);
  if(/mono|console|consolas/i.test(getComputedStyle(op.firstChild).fontFamily)) falta.push("las descripciones de las opciones van en monoespaciada");
  op.remove();
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat(det)):_dok("se lee: "+det.join(" · "),det);
}});


devDoctorRegistrar({id:"vida_visible", area:"interfaz", n:"El juego tiene vida: retrato que envejece, plata que se siente, historia en orden", fn:function(){
  var falta=[], det=[];
  if(typeof retratoSVG!=="function"||typeof estadoRetrato!=="function") falta.push("falta el retrato del DT (retrato.js)");
  else if(E&&E.perfil){
    var b0=E.perfil.bienestar, sg0=E.temporada&&E.temporada.sinGanar;
    E.perfil.bienestar=90; if(E.temporada) E.temporada.sinGanar=0; var bien=estadoRetrato(), svgBien=retratoSVG();
    E.perfil.bienestar=15; if(E.temporada) E.temporada.sinGanar=4; var mal=estadoRetrato(), svgMal=retratoSVG();
    E.perfil.bienestar=b0; if(E.temporada) E.temporada.sinGanar=sg0;
    det.push("estrés tranquilo "+bien.estres+" → al límite "+mal.estres);
    if(mal.estres-bien.estres<40) falta.push("el retrato casi no cambia con el estrés ("+bien.estres+"→"+mal.estres+")");
    if(svgBien===svgMal) falta.push("el dibujo es idéntico con o sin estrés");
    if(typeof AVATARES!=="undefined"&&AVATARES.indexOf("retrato")<0) falta.push("el retrato no está entre los avatares");
    if(E.perfil.avatar&&E.perfil.avatar!=="retrato"&&E.perfil.avatar!=="😎"&&String(E.perfil.avatar).indexOf("orb-")!==0) falta.push("avatar desconocido: "+E.perfil.avatar);
  }
  if(typeof pintarBarra!=="function"||!pintarBarra._vida) falta.push("la barra no anima los cambios de plata (vida-ui.js)");
  if(typeof _lineaHistoriaPropia==="function"&&E){
    var L=_lineaHistoriaPropia(typeof _idHistoriaClub==="function"?_idHistoriaClub():E.club);
    for(var i=1;i<L.length;i++) if((L[i].anio||0)<(L[i-1].anio||0)){ falta.push("la línea de historia sale desordenada ("+L[i-1].anio+" antes que "+L[i].anio+")"); break; }
    det.push(L.length+" hitos en la historia");
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat(det)):_dok(det.join(" · "),det);
}});


devDoctorRegistrar({id:"celu_prolijo", area:"interfaz", n:"En celu: ventanas a su medida, sin pestañas de PC en el partido, textos que suenan bien", fn:function(){
  var falta=[], det=[];
  if(typeof resolverTokens==="function"&&E){
    var t=resolverTokens("El médico no quiere infiltrar al {IDOLO} y se lo dice del {CAPITAN}.",E);
    if(/\b(al|del) [A-ZÁÉÍÓÚÑ][a-záéíóúñ]+ [A-ZÁÉÍÓÚÑ]/.test(t)) falta.push("artículo delante de nombre completo: «"+t+"»");
    det.push("tokens: «"+t.slice(0,60)+"…»");
  }
  var celu=typeof window!=="undefined"&&window.matchMedia&&window.matchMedia("(max-width:720px)").matches;
  if(!celu){ det.push("pantalla ancha: las reglas de celu no aplican acá"); }
  else if(typeof modal==="function"&&typeof cerrarModal==="function"&&!document.querySelector("#capa-modal .modal")){
    modal(function(box){ box.appendChild(el("div","cab","<span>prueba</span>")); var c=el("div","cuerpo"); c.appendChild(el("p",null,"corto")); box.appendChild(c); });
    var m=document.querySelector("#capa-modal .modal"), h=m?m.getBoundingClientRect().height:0, vh=window.innerHeight;
    cerrarModal();
    det.push("ventana corta: "+Math.round(h)+"px de "+vh);
    if(h>vh*0.6) falta.push("una ventana de 2 líneas ocupa "+Math.round(h/vh*100)+"% de la pantalla (queda un hueco vacío)");
    var ep=document.body.classList.contains("en-partido"); document.body.classList.add("en-partido");
    var menu=document.getElementById("menu"), vis=menu&&getComputedStyle(menu).display!=="none";
    if(!ep) document.body.classList.remove("en-partido");
    if(vis) falta.push("en el partido aparecen las pestañas de PC arriba");
  }
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat(det)):_dok(det.join(" · "),det);
}});




devDoctorRegistrar({id:"tuits_sin_repetir", area:"contenido", n:"Ningún tuit del mismo contexto repite el texto exacto (pool real, no inflado)",
  arreglo:"Un mismo ctx no debe tener dos entradas con el mismo txt en TUITS_MOMENTO (data-tuits.js / data-tuits-76.js / data-voz.js / data-plop-equipo.js).", fn:function(){
  if(typeof TUITS_MOMENTO==="undefined"||!Array.isArray(TUITS_MOMENTO)) return _dok("sin pool de tuits");
  var porCtx={}, dupes=[];
  TUITS_MOMENTO.forEach(function(t){
    if(!t||!t.ctx||!t.txt) return;
    porCtx[t.ctx]=porCtx[t.ctx]||{};
    if(porCtx[t.ctx][t.txt]) dupes.push(t.ctx+": «"+t.txt.slice(0,50)+"…»");
    else porCtx[t.ctx][t.txt]=1;
  });
  return dupes.length?_dmal(dupes.length+" tuit(s) repetido(s) dentro de su propio contexto",dupes.slice(0,8)):
    _dok((TUITS_MOMENTO.length)+" tuits en el pool, sin repetidos dentro de su contexto");
}});



devDoctorRegistrar({id:"vida_eventos", area:"contenido", n:"Eventos y dilemas de Vida: bien formados, corren, plata a escala del sueldo, sin voseo",
  arreglo:"js/reputacion.js: VIDA_PROC (req opcional) y DILEMAS_CITA; frases en js/vida-hoy.js. La plata personal va con costoVida(a,b).", fn:function(){
  if(typeof VIDA_PROC==="undefined"||typeof DILEMAS_CITA==="undefined") return _dmal("no cargó js/reputacion.js");
  var falta=[], vistos={}, voseo=/(?:^|[^a-záéíóúñ])(vos|tenés|sabés|hacé|decí|mirá|contame|llevame|\w+(?:ái|ís))(?![a-záéíóúñ])/i, snap=clonarPartida(E), poder=0, textos=[];
  var revisa=function(s,donde){ if(!s) return; textos.push(s); if(voseo.test(s)&&!/país|maíz|raíz/i.test(s)) falta.push(donde+": voseo en «"+s.slice(0,50)+"»"); };
  try{
    VIDA_PROC.forEach(function(ev,i){
      if(!ev.t||!ev.d||!Array.isArray(ev.op)||ev.op.length<2){ falta.push("VIDA_PROC["+i+"] mal formado"); return; }
      if(vistos[ev.t]) falta.push("evento repetido: "+ev.t); vistos[ev.t]=1;
      revisa(ev.t,ev.t); revisa(ev.d,ev.t);
      try{ if(ev.req) ev.req(); }catch(e){ falta.push(ev.t+": req explota — "+e.message); }
      var src=""; ev.op.forEach(function(o,j){
        if(!o.t||typeof o.run!=="function"){ falta.push(ev.t+" opción "+(j+1)+" sin run"); return; }
        revisa(o.t,ev.t); src+=String(o.run);
        try{ var r=o.run(); if(!r||typeof r!=="string") falta.push(ev.t+" opción "+(j+1)+" no devuelve texto"); else revisa(r,ev.t+" (resultado)");
          if(!isFinite(E.personal.bolsillo)||!isFinite(E.perfil.bienestar)) falta.push(ev.t+" opción "+(j+1)+" deja NaN en bolsillo o bienestar"); }
        catch(e){ falta.push(ev.t+" opción "+(j+1)+" explota — "+e.message); }
      });
      if(/bolsillo/.test(src)&&/[^a-zA-Z_.]ri\(/.test(src)) falta.push(ev.t+": plata personal con ri() (usa costoVida)");
      if(/_vpSombra\(|anotarSombra|aplicarGrupos|aplicarRep/.test(src)) poder++;
    });
    DILEMAS_CITA.forEach(function(d,i){
      if(!d.t||!d.d||!Array.isArray(d.op)||d.op.length<2||d.op.some(function(o){ return !o.t||typeof o.ok!=="number"; })) falta.push("DILEMAS_CITA["+i+"] mal formado");
      else { revisa(d.t,d.t); revisa(d.d,d.t); d.op.forEach(function(o){ revisa(o.t,d.t); }); }
    });
    if(typeof verdadesDeTuVida==="function") verdadesDeTuVida().forEach(function(v){ revisa(v.t,"Tu vida hoy"); });
  } catch(e){ falta.push("explota: "+e.message); }
  finally { restaurarPartida(snap); }
  if(poder<8) falta.push("solo "+poder+" eventos tocan poder, grupos o sombra (el mínimo es 8)");
  var rep={}; textos.forEach(function(s){ rep[s]=(rep[s]||0)+1; });
  Object.keys(rep).forEach(function(s){ if(rep[s]>1&&s.length>25) falta.push("texto repetido ("+rep[s]+"×): «"+s.slice(0,50)+"»"); });
  return falta.length?_dmal(falta.length+" problema(s)",falta.slice(0,10)):_dok(VIDA_PROC.length+" eventos ("+poder+" cruzan el poder) · "+DILEMAS_CITA.length+" dilemas de cita");
}});



devDoctorRegistrar({id:"balon_parado_textos", area:"contenido", n:"Balón parado: relato variado por minuto y marcador, instrucción intacta, carteles cortos",
  arreglo:"js/ui-partido.js: _BP_RELATO / _BP_INSTR / introBalonParado; js/cancha.js: CV_CARTELES (máx. 22 caracteres antes del nombre).", fn:function(){
  if(typeof introBalonParado!=="function"||typeof _BP_RELATO==="undefined") return _dmal("no está introBalonParado en ui-partido.js");
  var falta=[], voseo=/(?:^|[^a-záéíóúñ])(vos|tenés|sabés|hacé|decí|mirá|\w+(?:ái|ís))(?![a-záéíóúñ])/i, marc={g:[2,0],e:[1,1],p:[0,2]}, n=0;
  ["penal","tl","corner"].forEach(function(tipo){
    if(_BP_RELATO[tipo].length<6) falta.push(tipo+": menos de 6 variantes de relato");
    Object.keys(marc).forEach(function(m){ ["n","t"].forEach(function(t){
      var P={min:t==="t"?85:30,gl:marc[m][0],gv:marc[m][1],once:[],part:{local:true}}, vistos={}, ant=null;
      if(typeof miMarcador!=="function") return;
      for(var i=0;i<12;i++){
        var s=introBalonParado(tipo,P,{n:"Pérez"},{n:"Soto"}); n++;
        if(!s||s.indexOf("<b>")<0) falta.push(tipo+" "+m+t+": sin nombre en <b>");
        if(s===ant) falta.push(tipo+" "+m+t+": repite la misma línea dos veces seguidas");
        if(voseo.test(s)) falta.push(tipo+": voseo en «"+s.slice(0,40)+"»");
        vistos[s]=1; ant=s;
      }
      if(Object.keys(vistos).length<2) falta.push(tipo+" "+m+t+": una sola variante posible (no hay con qué variar)");
    }); });
  });
  if(typeof CV_CARTELES==="object") Object.keys(CV_CARTELES).forEach(function(k){ CV_CARTELES[k].forEach(function(s){ if(s.length>22) falta.push("cartel «"+s+"» pasa de 22 caracteres ("+s.length+")"); }); });
  else falta.push("falta CV_CARTELES en cancha.js");
  ["penal","tl","corner"].forEach(function(t){ if(!_BP_INSTR[t]||_BP_INSTR[t].length<40) falta.push("falta la instrucción de "+t); });
  return falta.length?_dmal(falta.length+" problema(s)",falta.slice(0,10)):_dok(n+" cartuchos probados en 3 tipos × 6 situaciones · "+Object.keys(CV_CARTELES).length+" carteles de repetición");
}});


function devDoctor(opts){
  opts=opts||{};
  var res={ok:0, mal:0, checks:[], t0:Date.now()};
  DOCTOR_CHECKS.forEach(function(c){
    if(c.asinc) return;   
    if(opts.soloRapidos && c.pesado) return;
    if(opts.area && c.area!==opts.area) return;
    var r, t=(typeof performance!=="undefined"?performance.now():Date.now());
    try{ r=c.fn()||_dok(""); }
    catch(e){ r=_dmal("EXCEPCIÓN: "+e.message); }
    r.id=c.id; r.area=c.area; r.n=c.n; r.donde=c.donde; r.arreglo=c.arreglo;
    r.ms=Math.round((typeof performance!=="undefined"?performance.now():Date.now())-t);
    res.checks.push(r);
    if(r.ok) res.ok++; else res.mal++;
  });
  res.ms=Date.now()-res.t0;
  res.total=res.ok+res.mal;
  res.veredicto=res.mal===0?"sano":(res.mal<=2?"con detalles":"roto");
  if(!opts.sinHistoria) _docHistoria(res);
  return res;
}


async function devDoctorCompleto(opts){
  opts=opts||{};
  var res=devDoctor(Object.assign({},opts,{sinHistoria:true}));
  var t0=Date.now();
  var lista=DOCTOR_CHECKS.filter(function(c){ return c.asinc&&!(opts.soloRapidos&&c.pesado)&&!(opts.area&&c.area!==opts.area); });
  for(var i=0;i<lista.length;i++){
    var c=lista[i], r, t=(typeof performance!=="undefined"?performance.now():Date.now());
    try{ r=await Promise.race([Promise.resolve(c.fn()), new Promise(function(ok){ setTimeout(function(){ ok(_dmal("no terminó en 30 s")); },30000); })])||_dok(""); }
    catch(e){ r=_dmal("EXCEPCIÓN: "+(e&&e.message||e)); }
    r.id=c.id; r.area=c.area; r.n=c.n; r.donde=c.donde; r.arreglo=c.arreglo; r.asinc=true;
    r.ms=Math.round((typeof performance!=="undefined"?performance.now():Date.now())-t);
    res.checks.push(r);
    if(r.ok) res.ok++; else res.mal++;
  }
  res.ms+=Date.now()-t0;
  res.total=res.ok+res.mal;
  res.veredicto=res.mal===0?"sano":(res.mal<=2?"con detalles":"roto");
  if(!opts.sinHistoria) _docHistoria(res);
  return res;
}

var DOCTOR_HIST_KEY="futbolini_doctor_hist";
function _docHistoria(res){
  var prev=null;
  try{ var h=JSON.parse(localStorage.getItem(DOCTOR_HIST_KEY)||"[]"); prev=h[0]||null;
    h.unshift({t:Date.now(), v:(typeof VERSION!=="undefined"?VERSION:""), ok:res.checks.filter(function(c){ return c.ok; }).map(function(c){ return c.id; }), mal:res.checks.filter(function(c){ return !c.ok; }).map(function(c){ return c.id; })});
    if(h.length>12) h.length=12; localStorage.setItem(DOCTOR_HIST_KEY,JSON.stringify(h)); }catch(e){}
  res.cambios={rotos:[],arreglados:[]};
  if(prev){
    res.checks.forEach(function(c){
      if(!c.ok&&prev.ok.indexOf(c.id)>=0) res.cambios.rotos.push(c.id);
      if(c.ok&&prev.mal.indexOf(c.id)>=0) res.cambios.arreglados.push(c.id);
      c.nuevo=!c.ok&&prev.ok.indexOf(c.id)>=0;
    });
    res.previa={v:prev.v, t:prev.t};
  }
  return res.cambios;
}

function devDoctorTexto(res){
  res=res||devDoctor();
  var l=["FUTBOLINI · DOCTOR — "+res.veredicto.toUpperCase()+" ("+res.ok+"/"+res.total+" en "+res.ms+" ms)"];
  if(res.cambios&&(res.cambios.rotos.length||res.cambios.arreglados.length))
    l.push("desde la corrida anterior: "+res.cambios.rotos.length+" se rompieron ("+res.cambios.rotos.join(", ")+") · "+res.cambios.arreglados.length+" se arreglaron");
  var areas={};
  res.checks.forEach(function(c){ (areas[c.area]=areas[c.area]||[]).push(c); });
  Object.keys(areas).forEach(function(a){
    l.push("");
    l.push("["+a.toUpperCase()+"]");
    areas[a].forEach(function(c){
      l.push((c.ok?"  OK  ":"  MAL ")+c.n+" — "+c.txt+(c.ms>300?"  ⏱"+c.ms+"ms":""));
      if(!c.ok){ l.push("        📍 "+(c.donde||"?")+"  (id: "+c.id+")"); if(c.arreglo) l.push("        🔧 "+c.arreglo); (c.detalle||[]).slice(0,10).forEach(function(d){ l.push("        · "+d); }); }
    });
  });
  return l.join("\n");
}


function devPintarDoctor(cont){
  if(typeof el!=="function"||!cont) return;
  cont.appendChild(el("p","mini","Corre diagnósticos sobre <b>la partida abierta</b>. Los pesados (simular temporadas, barrer secciones) trabajan sobre una copia y restauran solo. Nada de lo que pruebes acá queda guardado."));
  var caja=el("div","dev-liga");
  cont.appendChild(caja);
  var acciones=el("div","fichas"); acciones.style.margin="6px 0";
  cont.appendChild(acciones);
  var salida=el("div"); cont.appendChild(salida);

  function pintarRes(res){
    salida.innerHTML="";
    var col=res.veredicto==="sano"?"#2fa84f":(res.veredicto==="con detalles"?"#d68a1f":"#c0392b");
    caja.innerHTML="<div class='dev-liga-cab'><b style='color:"+col+"'>"+res.veredicto.toUpperCase()+"</b>"+
      " <span class='mini'>"+res.ok+" de "+res.total+" chequeos · "+res.ms+" ms</span></div>"+
      (res.cambios&&(res.cambios.rotos.length||res.cambios.arreglados.length)?"<div class='mini'>Desde la corrida anterior"+(res.previa&&res.previa.v?" ("+res.previa.v+")":"")+": <b style='color:#c0392b'>"+res.cambios.rotos.length+" se rompieron</b> · <b style='color:#2fa84f'>"+res.cambios.arreglados.length+" se arreglaron</b></div>":"");
    var areas={};
    res.checks.forEach(function(c){ (areas[c.area]=areas[c.area]||[]).push(c); });
    Object.keys(areas).forEach(function(a){
      salida.appendChild(el("h3","sub",{motor:"⚙️ Motor y tablas",simulacion:"⏩ Simulación",
        contenido:"📚 Contenido",interfaz:"📱 Interfaz"}[a]||a));
      areas[a].forEach(function(c){
        var f=el("div","fila"+(c.ok?"":" mal"));
        f.innerHTML="<span>"+(c.ok?"✅":"❌")+" "+escHtml(c.n)+(c.nuevo?" <b style='color:#c0392b'>· se rompió recién</b>":"")+"</span><b class='mini'>"+escHtml(c.txt||"")+(c.ms>300?" ⏱"+c.ms+" ms":"")+"</b>";
        salida.appendChild(f);
        if(!c.ok){
          var d=el("details"); d.open=true; d.appendChild(el("summary","mini","📍 "+escHtml(c.donde||"?")+" · id "+escHtml(c.id)+((c.detalle||[]).length?" · "+c.detalle.length+" detalle(s)":"")));
          if(c.arreglo) d.appendChild(el("div","mini","🔧 "+escHtml(c.arreglo)));
          (c.detalle||[]).slice(0,25).forEach(function(x){ d.appendChild(el("div","mini","· "+escHtml(String(x)))); });
          salida.appendChild(d);
        }
      });
    });
  }
  function correr(opts,label){
    salida.innerHTML=""; salida.appendChild(el("p","mini","⏳ "+label+"…"));
    setTimeout(function(){
      
      var p=(typeof devDoctorCompleto==="function")?devDoctorCompleto(opts):Promise.resolve(devDoctor(opts));
      p.then(function(res){
        pintarRes(res);
        if(typeof aviso==="function") aviso("🩺 "+res.veredicto+" · "+res.ok+"/"+res.total);
      }).catch(function(e){ salida.innerHTML=""; salida.appendChild(el("p","mini","Explotó: "+e.message)); });
    },30);
  }
  function btn(txt,fn){ var b=el("button","ficha",txt); b.onclick=fn; acciones.appendChild(b); return b; }
  btn("🩺 Revisar todo",function(){ correr({},"revisando todo"); });
  btn("⚡ Solo lo rápido",function(){ correr({soloRapidos:true},"chequeos rápidos"); });
  btn("⚙️ Motor",function(){ correr({area:"motor"},"motor y tablas"); });
  btn("📚 Contenido",function(){ correr({area:"contenido"},"contenido"); });
  btn("📱 Interfaz",function(){ correr({area:"interfaz"},"interfaz"); });
  btn("⏩ Simular 5 temporadas",function(){
    salida.innerHTML=""; salida.appendChild(el("p","mini","⏳ simulando 5 temporadas sobre una copia…"));
    setTimeout(function(){
      var r=devSimularYRevisar(5); r.id="sim5"; r.area="simulacion"; r.n="Simular 5 temporadas";
      pintarRes({ok:r.ok?1:0, mal:r.ok?0:1, total:1, ms:0, veredicto:r.ok?"sano":"roto", checks:[r]});
    },30);
  });
  btn("💰 Radiografía económica",function(){
    salida.innerHTML=""; salida.appendChild(el("p","mini","⏳ abriendo cada club sobre una copia…"));
    setTimeout(function(){
      var r=devEconomiaClubes(E&&E.anio>=2010?2026:(E?E.anio:2026));
      salida.innerHTML="";
      salida.appendChild(el("p","mini","Balance de un año <b>sin gestionar</b> (TV+sponsors+socios+taquilla − planilla − operación − intereses). Sirve para calibrar: arriba debe sobrar para ambición; abajo, tener que vender."));
      r.forEach(function(x){
        if(x.error){ salida.appendChild(el("div","fila mal","<span>"+escHtml(x.id)+"</span><b class='mini'>"+escHtml(x.error)+"</b>")); return; }
        salida.appendChild(el("div","fila"+(x.balance<-500?" mal":""),"<span>"+escHtml(x.n||x.id)+" · nivel "+x.nivel+"</span><b class='mini'>planilla "+x.planilla+" · taquilla "+x.taquilla+" · balance "+(x.balance>0?"+":"")+x.balance+"</b>"));
      });
    },30);
  });
  btn("🎯 Calibrar motor vs IA",function(){
    salida.innerHTML=""; salida.appendChild(el("p","mini","⏳ jugando partidos de prueba sobre una copia…"));
    var pinta=(typeof pintarSimOverlay==="function")?pintarSimOverlay:function(){};
    pinta("🎯 Calibrando motor vs IA","Arrancando…",true);
    devCalibrarMotorAsync(150, null, function(h,t){
      pinta("🎯 Calibrando motor vs IA",h+" de "+t+" partidos de prueba ("+Math.round(100*h/t)+"%). La página sigue viva: puedes cancelar.",true);
    }, function(r){
      if(typeof cerrarSimOverlay==="function") cerrarSimOverlay();
      salida.innerHTML="";
      if(!r){ salida.appendChild(el("p","mini","Calibración cancelada: tu partida quedó como estaba.")); return; }
      salida.appendChild(el("p","mini","Puntos por partido de TU motor vs el modelo de la IA, a igual diferencia de fuerza. Brecha cerca de 0 = nadie tiene ventaja por ser el jugador. Ajuste actual: c="+(MOTOR_AJUSTE&&MOTOR_AJUSTE.c)+" · s="+(MOTOR_AJUSTE&&MOTOR_AJUSTE.s)+"."));
      (r||[]).forEach(function(x){
        salida.appendChild(el("div","fila"+(Math.abs(x.brecha)>0.35?" mal":""),"<span>dif "+x.dif+(x.local?" · local":" · visita")+"</span><b class='mini'>motor "+x.ptsMotor+" · IA "+x.ptsIA+" · brecha "+x.brecha+"</b>"));
      });
    });
  });
  btn("✉️ Probar login por código",function(){
    salida.innerHTML=""; salida.appendChild(el("p","mini","⏳ probando el flujo con un servidor simulado (no manda correos)…"));
    devProbarLoginCodigo().then(function(r){
      pintarRes({ok:r.ok?1:0, mal:r.ok?0:1, total:1, ms:r.ms||0, veredicto:r.ok?"sano":"roto",
        checks:[{id:"login_codigo", area:"interfaz", n:"Login por código al correo (simulado)", ok:r.ok, txt:r.txt, detalle:r.detalle||[]}]});
    });
  });
  btn("📋 Copiar informe",function(){
    (typeof devDoctorCompleto==="function"?devDoctorCompleto({}):Promise.resolve(devDoctor())).then(function(res){
      var t=devDoctorTexto(res);
      try{ navigator.clipboard.writeText(t); if(typeof aviso==="function") aviso("Informe copiado"); }
      catch(e){ try{ console.log(t); if(typeof aviso==="function") aviso("Informe en la consola (F12)"); }catch(x){} }
    });
  });
  correr({soloRapidos:true},"chequeos rápidos");
}


devDoctorRegistrar({id:"pie_limpio", area:"interfaz",
  n:"El pie solo dice Futbolini y la versión (sin dramatización, Frutiger ni Apoyar)",
  arreglo:"js/ui.js piePintar() · index.html #pieTxt",
  fn:function(){
    if(typeof piePintar==="function") piePintar();
    var pt=document.getElementById("pieTxt");
    if(!pt) return _dmal("no hay #pieTxt");
    var t=pt.textContent||"", f=[];
    if(/dramatizaci[oó]n/i.test(t)) f.push("sigue diciendo dramatización");
    if(/frutiger/i.test(t)) f.push("sigue diciendo Frutiger");
    if(/apoyar/i.test(t)) f.push("sigue diciendo Apoyar");
    if(t.indexOf("Futbolini")<0) f.push("no dice Futbolini");
    if(typeof VERSION!=="undefined" && t.indexOf(VERSION)<0) f.push("no muestra la versión "+VERSION);
    if(/\s{2,}/.test(t)||/·/.test(t)) f.push("hueco o separador de más: «"+t+"»");
    return f.length?_dmal(f.join(" · "),f):_dok("«"+t+"»");
  }});
devDoctorRegistrar({id:"tiempo_jugado", area:"interfaz",
  n:"El tiempo jugado sube con la pestaña visible, no oculto, y queda en la partida",
  arreglo:"js/partidas.js tiempoJugadoSumar() / E.tiempoJugado · E.tiempoHoy",
  fn:function(){
    if(typeof tiempoJugadoSumar!=="function") return _dmal("falta tiempoJugadoSumar");
    if(!E) return _dok("sin partida abierta");
    var antes=E.tiempoJugado, hoy=E.tiempoHoy, ses=_tjSesion, forz=_tjForzar, f=[];
    try{
      _tjForzar=false;
      if(tiempoJugadoSumar(5)!==0) f.push("con la pestaña oculta igual sumó tiempo");
      if((E.tiempoJugado||0)!==(antes||0) && antes!=null) f.push("oculto escribió E.tiempoJugado");
      if(antes==null && E.tiempoJugado!=null) f.push("oculto creó E.tiempoJugado");
      _tjForzar=true;
      var sum=tiempoJugadoSumar(4);
      if(!(sum>=3.9)) f.push("visible no sumó (devolvió "+sum+")");
      if(!((+E.tiempoJugado||0) >= (antes||0)+3.9)) f.push("E.tiempoJugado no subió");
      if(!E.tiempoHoy || !(E.tiempoHoy.seg>=3.9)) f.push("el tiempo de hoy no quedó en la partida");
      var copia=JSON.parse(JSON.stringify(E));
      if(!(copia.tiempoJugado>=(antes||0)+3.9)) f.push("al guardar se pierde tiempoJugado");
      if(!copia.tiempoHoy || copia.tiempoHoy.seg<3.9) f.push("al guardar se pierde el tiempo de hoy");
      var n=document.getElementById("guardadoTxt");
      var re=_tjRelojTxt("11:27");
      var labH=(typeof T==="function")?T("reloj_hoy","hoy"):"hoy";
      var labT=(typeof T==="function")?T("reloj_total","total"):"total";
      if(re.indexOf(labH)<0||re.indexOf(labT)<0) f.push("el reloj no muestra hoy y total («"+re+"»)");
      if(/^guardado/i.test(re)) f.push("el reloj de éxito empieza como un guardado");
      if(n && n.classList.contains("guardado-mal")){
        var prev=n.textContent;
        relojPintar();
        if(n.textContent!==prev) f.push("el reloj tapó el aviso de que NO se guardó");
      }
    }catch(e){ f.push("explotó: "+(e&&e.message||e)); }
    finally{
      if(antes==null) delete E.tiempoJugado; else E.tiempoJugado=antes;
      if(hoy==null) delete E.tiempoHoy; else E.tiempoHoy=hoy;
      _tjSesion=ses; _tjForzar=forz;
      if(typeof relojPintar==="function") relojPintar();
    }
    return f.length?_dmal(f.join(" · "),f):_dok("oculto 0 · visible +4 s · sobrevive al JSON de la partida");
  }});
devDoctorRegistrar({id:"avisos_vista", area:"interfaz",
  n:"Los avisos duran ≥ 4,5 s, se apilan de a 3 y no tapan Avanzar",
  arreglo:"js/util.js aviso() · css/interfaz-club.css",
  fn:function(){
    var cont=document.getElementById("avisos");
    if(!cont||typeof aviso!=="function") return _dmal("no hay aviso() o #avisos");
    var f=[], ang=_avisoAngosto; _avisoAngosto=function(){ return false; };   
    try{
      [].slice.call(cont.children).forEach(function(n){ if(n._avisoT) clearTimeout(n._avisoT); n.remove(); });
      aviso("uno"); aviso("dos"); aviso("tres largo ".repeat(10)); aviso("cuatro");
      var ns=[].slice.call(cont.querySelectorAll(":scope > .aviso"));
      if(ns.length!==3) f.push("quedaron "+ns.length+" avisos (máximo 3)");
      if(ns.some(function(n){ return n.textContent==="uno"; })) f.push("el 4.º no echó al más viejo");
      ns.forEach(function(n){
        var d=+n.getAttribute("data-dura");
        if(!(d>=4500)) f.push("«"+n.textContent.slice(0,24)+"» dura "+d+" ms (mínimo 4500 si no le pasas tiempo)");
      });
      var largo=ns.filter(function(n){ return n.textContent.indexOf("tres largo")>=0; })[0];
      if(largo && +largo.getAttribute("data-dura")<7000) f.push("el texto largo dura "+largo.getAttribute("data-dura")+" (7000)");
      var src=(typeof _docFuente==="function")?_docFuente(aviso):String(aviso);
      if(src.indexOf("aviso-sale")<0) f.push("no se van con fade (aviso-sale)");
      var hoja=false;
      try{
        for(var i=0;i<document.styleSheets.length;i++){
          if((document.styleSheets[i].href||"").indexOf("interfaz-club.css")>=0) hoja=true;
        }
      }catch(e){}
      if(!hoja) f.push("falta css/interfaz-club.css");
      aviso("corto", 1200);
      var corto=cont.lastElementChild;
      if(!corto || +corto.getAttribute("data-dura")!==1200) f.push("no respeta los milisegundos que le pasas");
      if(cont.children.length>3) f.push("hay "+cont.children.length+" avisos a la vista");
      function pisa(a,b){
        if(!a||!b||a.width<2||a.height<2||b.width<2||b.height<2) return false;
        return !(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom);
      }
      var av=document.getElementById("btnAvanzar");
      var dock=document.querySelector(".dock-avanza");
      [].slice.call(cont.children).forEach(function(n){
        var r=n.getBoundingClientRect();
        if(av && pisa(r, av.getBoundingClientRect())) f.push("un aviso tapa el botón Avanzar");
        if(dock && pisa(r, dock.getBoundingClientRect())) f.push("un aviso tapa Avanzar del dock");
      });
    }catch(e){ f.push("explotó: "+(e&&e.message||e)); }
    finally{
      _avisoAngosto=ang; _avisoCola.length=0;
      [].slice.call(cont.children).forEach(function(n){ if(n._avisoT) clearTimeout(n._avisoT); n.remove(); });
    }
    return f.length?_dmal(f.join(" · "),f):_dok("3 a la vista · ≥ 4,5 s (7 s si es largo) · no tapa Avanzar");
  }});


devDoctorRegistrar({id:"entradas_sin_repetir", area:"motor",
  n:"Bajar las entradas solo si el precio vacía el estadio, y una vez por temporada",
  arreglo:"js/motor.js entradasMedicion() · js/ayudante.js id precios · js/data-decisiones-plus.js b_hinchada_precios",
  fn:function(){
    if(!E||typeof entradasMedicion!=="function"||typeof ayudanteAcciones!=="function") return _dmal("falta entradasMedicion");
    var snap=clonarPartida(E), f=[];
    function oferta(){ return ayudanteAcciones().filter(function(a){ return a.id==="precios"; }); }
    try{
      E._bulkSim=true;
      E.flags=E.flags||{};
      E.ind.hinchada=20;
      E.precios=(typeof preciosDefault==="function")?preciosDefault():E.precios;
      delete E.flags["ay_precios_temp_"+E.anio];
      var cortes=0;
      for(var w=0;w<8;w++){
        E.idx=w;
        delete E.flags["ay_precios_"+E.anio+"_"+w];
        if(oferta().length){ ayudanteHacer("precios"); cortes++; }
      }
      if(cortes) f.push("con el precio de la época y la hinchada baja igual bajó "+cortes+" veces");
      var medJusto=entradasMedicion();
      if(medJusto.ofrecer) f.push("la medición ofrece bajar con el precio justo");
      var d=(typeof decisionPorId==="function")?decisionPorId("b_hinchada_precios"):null;
      if(d&&d.cuando&&d.cuando(E)) f.push("«la galería se queja del precio» sale con el precio justo");
      var justo=(typeof preciosDefault==="function")?preciosDefault():{};
      E.precios={};
      Object.keys(justo).forEach(function(k){ E.precios[k]=Math.round(justo[k]*2.4); });
      E.ind.hinchada=22;
      delete E.flags["ay_precios_temp_"+E.anio];
      var ofrecio=0, despues=0;
      for(var w2=0;w2<6;w2++){
        E.idx=w2;
        delete E.flags["ay_precios_"+E.anio+"_"+w2];
        var hay=oferta().length;
        if(hay){ if(ofrecio) despues++; ofrecio++; ayudanteHacer("precios"); }
      }
      if(!ofrecio) f.push("con las entradas al doble y el estadio vacío no ofreció bajar");
      if(despues) f.push("después del recorte volvió a bajar "+despues+" veces en la misma temporada");
      var ratioFin=(typeof precioPromedioRatio==="function")?precioPromedioRatio():9;
      if(ofrecio && ratioFin>1.08) f.push("el recorte no llegó al precio justo (quedó en "+ratioFin.toFixed(2)+"×)");
      if(d&&d.cuando&&d.cuando(E)&&ofrecio) f.push("la queja de la galería sigue con el precio ya justo");
    }catch(e){ f.push("explotó: "+(e&&e.message||e)); }
    finally{ restaurarPartida(snap); }
    return f.length?_dmal(f.join(" · "),f):_dok("precio justo: no baja · precio que vacía: una vez en la temporada");
  }});
devDoctorRegistrar({id:"textos_pasado_rival", area:"contenido",
  n:"Un texto en pasado nombra al último rival, no al próximo, y no sale en la fecha 1",
  arreglo:"js/data-plantel.js rivalAnterior/publicarTextoRival · js/data-plop-equipo.js {RIVAL_ANT}",
  fn:function(){
    if(typeof resolverTokens!=="function"||typeof publicarTextoRival!=="function"||typeof rivalAnterior!=="function") return _dmal("falta el token del rival anterior");
    var snap=clonarPartida(E), f=[], plantillas=[];
    
    var PROX=/Palestino/.test(E.clubNombre||"")?"Audax Italiano":"Palestino", ANT=/^Universidad de Chile/.test(E.clubNombre||"")?"Unión Española":"Universidad de Chile";
    try{
      if(typeof PLOP_TPL==="object") Object.keys(PLOP_TPL).forEach(function(k){ (PLOP_TPL[k]||[]).forEach(function(t){ if(String(t).indexOf("{RIVAL_ANT}")>=0) plantillas.push(t); if(/\{RIVAL\}/.test(t)) f.push("plantilla de partido sigue con {RIVAL}: "+String(t).slice(0,70)); }); });
      if(typeof PLOP_MEME!=="undefined") PLOP_MEME.forEach(function(t){ if(t&&t.txt&&t.txt.indexOf("{RIVAL_ANT}")>=0) plantillas.push(t.txt); if(t&&t.txt&&/\{RIVAL\}/.test(t.txt)) f.push("meme sigue con {RIVAL}"); });
      if(plantillas.length<8) f.push("quedaron pocas plantillas con el rival del partido ("+plantillas.length+")");
      E.calendario=[
        {jugado:true,tipo:"liga",rivalNombre:ANT,gf:1,gc:0,local:true},
        {jugado:false,tipo:"liga",rivalNombre:PROX,local:true}
      ];
      E.idx=1;
      if(rivalAnterior()!==ANT) f.push("el anterior no es "+ANT+" ("+rivalAnterior()+")");
      var previa=resolverTokens("Se viene el clásico ante {RIVAL}", E);
      if(previa.indexOf(PROX)<0) f.push("la previa no nombra al próximo");
      if(previa.indexOf(ANT)>=0) f.push("la previa nombró al anterior");
      plantillas.forEach(function(t){
        var r=resolverTokens(t, E);
        if(r.indexOf(ANT)<0) f.push("en pasado no nombra al último: "+String(t).slice(0,60));
        if(r.indexOf(PROX)>=0) f.push("en pasado nombra al próximo: "+String(t).slice(0,60));
      });
      var vivo=publicarTextoRival("{RIVAL_ANT} nos ganó en casa.", {RIVAL_ANT:PROX});
      if(!vivo||vivo.indexOf(PROX)<0||vivo.indexOf(ANT)>=0) f.push("en la cancha el tuit no nombra al que estás jugando");
      E.calendario[0].jugado=false; E.idx=0;
      if(rivalAnterior()) f.push("en la fecha 1 hay un rival anterior");
      plantillas.forEach(function(t){
        var s=publicarTextoRival(t, null);
        if(s) f.push("en la fecha 1 igual salió: "+String(s).slice(0,60));
      });
      var crudo=resolverTokens(plantillas[0], E);
      if(crudo&&(crudo.indexOf(ANT)>=0||crudo.indexOf(PROX)>=0)) f.push("en la fecha 1 el token se rellenó con un rival");
    }catch(e){ f.push("explotó: "+(e&&e.message||e)); }
    finally{ restaurarPartida(snap); }
    return f.length?_dmal(f.slice(0,4).join(" · "), f):_dok(plantillas.length+" plantillas de partido nombran al último, la previa al próximo, la fecha 1 calla");
  }});
devDoctorRegistrar({id:"trivia_sana", area:"contenido",
  n:"La trivia no pregunta edad ni nivel, no cuenta en el primer partido y en la copa no pregunta la tabla",
  arreglo:"js/partido.js triviaCandidatos()",
  fn:function(){
    if(typeof triviaCandidatos!=="function") return _dmal("falta triviaCandidatos");
    var snap=clonarPartida(E), f=[];
    

    if(typeof _opsTxt==="function"){ for(var kk=0;kk<12;kk++){ var oo=_opsTxt("A",["B","B","B","A"]).op, uu={}; oo.forEach(function(o){ uu[o]=1; });
      if(oo.length!==3||Object.keys(uu).length!==3){ f.push("_opsTxt arma opciones repetidas cuando la lista trae nombres repetidos ("+oo.join(" / ")+")"); break; } } }
    function mala(q){
      if(!q||!q.op||q.op.length!==3){ f.push("sin 3 opciones: "+(q&&q.q)); return; }
      var u={}; q.op.forEach(function(o){ u[o]=1; });
      if(Object.keys(u).length!==3) f.push("opciones repetidas: "+q.q);
      if(!(q.sol>=0&&q.sol<3)) f.push("respuesta fuera de rango: "+q.q);
      if(/edad|nivel|veterano|goles lleva|goles hizo/i.test(q.q)) f.push("pregunta que no va: "+q.q);
    }
    try{
      E.calendario=[
        {jugado:true,tipo:"liga",rivalNombre:"Everton",gf:2,gc:0,local:true},
        {jugado:true,tipo:"copa",torneo:"Copa Chile",rivalNombre:"Magallanes",gf:0,gc:1,local:true,ronda:"Primera fase"},
        {jugado:true,tipo:"liga",rivalNombre:"Audax Italiano",gf:1,gc:0,local:false},
        {jugado:false,tipo:"liga",rivalNombre:"Palestino",local:true}
      ];
      E.idx=3;
      if(E.temporada){ E.temporada.pts=6; E.temporada.pj=2; E.temporada.pg=2; E.temporada.gf=3; }
      var liga=triviaCandidatos({part:E.calendario[3],min:20});
      liga.forEach(mala);
      var pts=liga.filter(function(q){ return /puntos llevas en el campeonato/.test(q.q); });
      if(!pts.length) f.push("en el campeonato, ya jugado, no pregunta los puntos");
      else if(pts[0].op[pts[0].sol]!=="6") f.push("los puntos no cuadran ("+pts[0].op[pts[0].sol]+")");
      var pj=liga.filter(function(q){ return /contando campeonato y copas/.test(q.q)&&/llevas jugados/.test(q.q); });
      if(!pj.length) f.push("no cuenta campeonato y copas");
      else if(pj[0].op[pj[0].sol]!=="3") f.push("los partidos jugados no son 3 ("+pj[0].op[pj[0].sol]+")");
      var pg=liga.filter(function(q){ return /Cuántos ganaste, contando/.test(q.q); });
      if(!pg.length) f.push("no pregunta los ganados de todo");
      else if(pg[0].op[pg[0].sol]!=="2") f.push("los ganados no son 2 ("+pg[0].op[pg[0].sol]+")");
      ["Copa Libertadores","Copa Chile"].forEach(function(torneo){
        var copa=triviaCandidatos({part:{tipo:"copa",torneo:torneo,rivalNombre:"Boca Juniors",rivalId:"BOC",ronda:"Fase de grupos",local:true},min:20});
        copa.forEach(mala);
        copa.forEach(function(q){
          if(/puntos llevas|puesto va/i.test(q.q)) f.push("en "+torneo+" pregunta la tabla: "+q.q);
        });
      });
      E.calendario.forEach(function(p){ p.jugado=false; });
      E.idx=0;
      if(E.temporada){ E.temporada.pts=0; E.temporada.pj=0; E.temporada.pg=0; }
      var cero=triviaCandidatos({part:E.calendario[0],min:12});
      cero.forEach(function(q){
        mala(q);
        if(/puntos|puesto|ganaste|jugados|fechas van|último partido/i.test(q.q)) f.push("en el primer partido pregunta un conteo: "+q.q);
      });
      if(String(triviaCandidatos).indexOf(".edad")>=0||/nivel de/.test(String(triviaCandidatos))) f.push("el generador sigue armando edad o nivel");
    }catch(e){ f.push("explotó: "+(e&&e.message||e)); }
    finally{ restaurarPartida(snap); }
    return f.length?_dmal(f.slice(0,4).join(" · "), f):_dok("sin edad ni nivel · el primer partido no cuenta · la copa no pregunta la tabla · 3 opciones");
  }});
devDoctorRegistrar({id:"ayudante_sin_caja", area:"interfaz",
  n:"El ayudante informa sin caja de texto",
  arreglo:"js/ui.js vistaEscritorio (se sacó #ay-input)",
  fn:function(){
    if(!E||typeof render!=="function") return _dok("sin partida");
    var sec=(typeof SEC!=="undefined")?SEC:null, f=[];
    try{
      if(typeof SEC!=="undefined") SEC="escritorio";
      render();
      if(document.getElementById("ay-input")||document.getElementById("ay-btn")) f.push("sigue la caja de texto del ayudante");
      var vista=document.getElementById("vista");
      var txt=vista?(vista.textContent||""):"";
      if(/Pregúntale lo que quieras/i.test(txt)) f.push("sigue el «pregúntale lo que quieras»");
      if(txt.indexOf("Ayudante")<0) f.push("desapareció el panel del ayudante");
    }catch(e){ f.push("explotó: "+(e&&e.message||e)); }
    finally{ if(sec!=null&&typeof SEC!=="undefined") SEC=sec; try{ render(); }catch(e){} }
    return f.length?_dmal(f.join(" · "),f):_dok("informe del ayudante, sin caja ni «pregúntale»");
  }});


;
/* ==== js/dev-decisiones.js ==== */
"use strict";






















(function(){

  var BUZONES=["institucional","refuerzos","finanzas","camarin","preparacion","hinchada","cantera","prensa","gris"];
  var GRUPOS_OK=["directorio","socios","hinchada","camarin","tecnico","prensa","anfp","sponsors","comunidad"];
  var EF_OK=["plata","deuda","moral","riesgo","prestigio"];

  function _lp(s,max){ return (typeof textoLimpio==="function")?textoLimpio(s,max):String(s==null?"":s).replace(/<[^>]*>/g,"").trim().slice(0,max||200); }

  
  function _efectos(txt){
    var g={}, ef={};
    String(txt||"").split(/[,\s]+/).forEach(function(tok){
      tok=tok.trim(); if(!tok) return;
      var m=tok.match(/^([+-])([a-záéíóúñ]+)(?::(\d+))?$/i);
      if(!m) return;
      var signo=(m[1]==="-")?-1:1, k=m[2].toLowerCase(), mag=m[3]?parseInt(m[3],10):null;
      if(GRUPOS_OK.indexOf(k)>=0) g[k]=signo*(mag||6);
      else if(EF_OK.indexOf(k)>=0) ef[k]=signo*(mag||(k==="plata"||k==="deuda"?80:6));
    });
    return {grupos:g, ef:ef};
  }

  function parsearPegarDecision(txt){
    var o={op:[]};
    String(txt||"").split(/\n+/).forEach(function(ln){
      ln=ln.trim(); if(!ln) return;
      var i=ln.indexOf(":"); if(i<0) return;
      var k=ln.slice(0,i).trim().toLowerCase(), v=ln.slice(i+1).trim();
      if(k==="club") o.club=String(v).toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);
      else if(k==="anio"||k==="año") o.anio=(/^\d{4}$/.test(v))?parseInt(v,10):"siempre";
      else if(k==="buzon"||k==="buzón") o.buzon=(BUZONES.indexOf(v.toLowerCase())>=0?v.toLowerCase():"institucional");
      else if(k==="titulo"||k==="título") o.t=_lp(v,80);
      else if(k==="contexto"||k==="desc"||k==="d") o.d=_lp(v,320);
      else if(k==="op"||k==="opcion"||k==="opción"){
        var parts=v.split("|");
        var ef=_efectos(parts[1]||"");
        o.op.push({ t:_lp(parts[0],70), grupos:ef.grupos, ef:ef.ef });
      }
    });
    return o;
  }

  
  function _construir(p){
    if(!p.club) return {ok:false, msg:"falta club: ID"};
    if(!p.t) return {ok:false, msg:"falta titulo:"};
    if(!p.op || p.op.length<2) return {ok:false, msg:"faltan al menos 2 op:"};
    var anio=(typeof p.anio==="number")?p.anio:null;
    var id="dev_"+p.club.toLowerCase()+"_"+((typeof DECISIONES!=="undefined"?DECISIONES.length:0))+"_"+Math.floor(Math.random()*1000);
    var op=p.op.slice(0,3).map(function(o){
      var neg={}; Object.keys(o.ef||{}).forEach(function(k){ neg[k]=-Math.abs(o.ef[k]); });
      return {
        t:o.t||"Opción", d:"", dif:45,
        grupos:o.grupos||{},
        bien:{ txt:"Salió bien.", ef:o.ef||{} },
        mitad:{ txt:"Quedó a medias.", ef:{} },
        mal:{ txt:"Salió mal.", ef:neg }
      };
    });
    var dec={ id:id, club:p.club, buzon:p.buzon||"institucional", peso:"medio", mes:(2+Math.floor(Math.random()*8)),
              t:p.t, d:p.d||(p.t+"."), posturas:{}, op:op };
    if(anio) dec.anio=anio;   
    return {ok:true, dec:dec};
  }

  function crearDecisionDesde(txt){
    var p=parsearPegarDecision(txt);
    var r=_construir(p);
    if(!r.ok) return r;
    try{ if(typeof DECISIONES!=="undefined") DECISIONES.push(r.dec); }catch(e){ return {ok:false, msg:"no se pudo insertar"}; }
    return {ok:true, id:r.dec.id, club:r.dec.club};
  }

  
  function devExportarDecisiones(club){
    var D=(typeof DECISIONES!=="undefined")?DECISIONES:[];
    var mias=D.filter(function(d){ return d && (!club || d.club===club) && /^dev_/.test(d.id||""); });
    if(!mias.length) return "";
    var fecha=new Date().toISOString().slice(0,10);
    return '"use strict";\n'+
      '/* FUTBOLINI · data-decisiones-'+(club||"dev").toLowerCase()+'.js\n'+
      '   Decisiones propias generadas por el editor el '+fecha+'. Cargar tras data-decisiones.js.\n'+
      '   Son cartas de JUEGO — dales sabor real de la historia del club al editarlas. */\n'+
      '(function(){ if(typeof DECISIONES==="undefined") return;\n'+
      '  var nuevas='+JSON.stringify(mias,null,1)+';\n'+
      '  nuevas.forEach(function(d){ if(!DECISIONES.some(function(x){return x.id===d.id;})) DECISIONES.push(d); });\n'+
      '})();\n';
  }

  
  function devPintarNuevaDecision(cont){
    if(typeof el!=="function") return;
    var sel=(typeof CLUB_SEL!=="undefined" && CLUB_SEL)?CLUB_SEL:"";
    var wrap=el("div","dev-liga-nueva");
    wrap.appendChild(el("h3","dev-h3","➕ Nueva decisión propia"+(sel?(" · "+sel):"")));
    wrap.appendChild(el("p","mini","Le da <b>alma</b> a un club: una carta que solo le pasa a él. Escribe el formato y créala en vivo (la cobertura sube al toque). Efectos tras <code>|</code>: <code>+hinchada -moral +plata:120</code>."));
    var ta=el("textarea","dev-ta"); ta.rows=8;
    ta.value="club: "+(sel||"UCH")+"\nanio: 2026\nbuzon: hinchada\ntitulo: La barra pide cabezas\ncontexto: Tras la derrota, la hinchada exige salidas y hay ruido en el predio.\nop: Bancar el proceso | +tecnico -hinchada\nop: Sacar a un referente | +hinchada -moral -camarin";
    wrap.appendChild(ta);
    var acc=el("div","dev-acc");
    var bCrear=el("button","btn-aqua chico verde","✨ Crear en vivo");
    var bExp=el("button","btn-aqua chico","💾 Exportar .js del club"); bExp.disabled=!sel;
    acc.appendChild(bCrear); acc.appendChild(bExp);
    wrap.appendChild(acc);
    var msg=el("p","mini dev-msg","");
    var salida=el("textarea","dev-ta"); salida.rows=10; salida.readOnly=true; salida.style.display="none";
    wrap.appendChild(msg); wrap.appendChild(salida);
    bCrear.onclick=function(){
      var r=crearDecisionDesde(ta.value);
      if(!r.ok){ msg.textContent="❌ "+r.msg; msg.className="mini dev-msg mal"; return; }
      var n=(typeof auditarContenido==="function")?auditarContenido(r.club).decisiones:"?";
      msg.textContent="✅ Decisión creada para "+r.club+" (ahora tiene "+n+" propias). Vuelve a la vista de arriba para ver el color subir.";
      msg.className="mini dev-msg bien"; bExp.disabled=false;
      if(typeof aviso==="function") aviso("Alma +1 para "+r.club);
    };
    bExp.onclick=function(){
      var txt=devExportarDecisiones(sel);
      if(!txt){ msg.textContent="Este club no tiene decisiones creadas acá todavía."; msg.className="mini dev-msg"; return; }
      salida.value=txt; salida.style.display="block";
      try{ salida.select(); document.execCommand("copy"); if(typeof aviso==="function") aviso("Copiado"); }catch(e){}
      msg.textContent="✅ .js de "+sel+" listo (copiado). Guárdalo en js/ y agrégalo a index.html tras data-decisiones.js.";
      msg.className="mini dev-msg bien";
    };
    cont.appendChild(wrap);
  }

  window.parsearPegarDecision=parsearPegarDecision;
  window.crearDecisionDesde=crearDecisionDesde;
  window.devExportarDecisiones=devExportarDecisiones;
  window.devPintarNuevaDecision=devPintarNuevaDecision;
})();

;
/* ==== js/dev-banco.js ==== */
"use strict";











function bancoClubes(){
  return (typeof clubesElegibles==="function")?clubesElegibles().lista.map(c=>c.id):[];
}
function _bNum(x){ return typeof x==="number"&&isFinite(x); }

function validarDatosClub(id){
  const fallas=[];
  let pts=[];
  try{ pts=puntosDeInicio(id); }catch(e){ return [id+": puntosDeInicio explotó ("+e.message+")"]; }
  if(!pts.length) fallas.push(id+": no tiene ninguna época para empezar");
  pts.forEach(pt=>{
    const ai=argsInicio(id,pt,"historico",false);
    let base=(typeof baseEra==="function")?baseEra(ai.anio):pt.base;
    const ex=ai.extra||{};
    if(ex.epoca&&ex.epoca.liga) base=ex.epoca.liga;
    base={B:"2026b",C:"2026c",ARG:"arg2026","2006":2006,"1925":1925}[ex.categoria]||base;
    const D=datosEra(base), et=id+" "+pt.etq;
    const info=D.info[id], ind=D.ind[id], caja=D.caja[id];
    if(!info){ fallas.push(et+": sin ficha del club (CLUB_INFO de la época "+base+")"); return; }
    if(!info.n) fallas.push(et+": la ficha no trae nombre");
    if(!ind) fallas.push(et+": sin indicadores (IND_BASE)");
    else ["hinchada","prestigio","plantel"].forEach(k=>{ if(!_bNum(ind[k])) fallas.push(et+": indicador «"+k+"» no es número"); });
    if(!caja) fallas.push(et+": sin caja inicial (CAJA_BASE)");
    else ["plata","deuda"].forEach(k=>{ if(!_bNum(caja[k])) fallas.push(et+": caja «"+k+"» no es número"); });
    if(pt.tipo==="gloria"&&pt.ep&&!pt.ep.etq&&!pt.ep.anio) fallas.push(et+": época de gloria sin año ni etiqueta");
  });
  if(typeof escudoSVG==="function"&&!escudoSVG(id,24)) fallas.push(id+": sin escudo");
  if(typeof colorDeClub==="function"&&!colorDeClub(id)) fallas.push(id+": sin color de club");
  return fallas;
}
function validarDatosTodos(){
  const out=[]; bancoClubes().forEach(id=>validarDatosClub(id).forEach(f=>out.push(f)));
  return out;
}

function _bPlantelVivo(){ return (E.plantel||[]).filter(j=>!j.vendido&&!j.cedido&&!j.retirado); }


function fixtureProblemas(){
  if(!E||!E.calendario) return [];
  const liga=((typeof LIGA_ACT!=="undefined"&&LIGA_ACT)?LIGA_ACT:[]).map(c=>c.id), out=[];
  E.calendario.filter(p=>p.tipo==="liga"&&!p.jugado&&Array.isArray(p.jornada)&&!/liguilla|playoff/i.test(p.fase||"")).forEach(p=>{   
    const n={}, fuera=[];
    p.jornada.forEach(q=>{ if(!q||q[0]==="__BYE__"||q[1]==="__BYE__"||q[0]===q[1]) return;
      [q[0],q[1]].forEach(id=>{ n[id]=(n[id]||0)+1; if(liga.length&&liga.indexOf(id)<0&&fuera.indexOf(id)<0) fuera.push(id); }); });
    const dos=Object.keys(n).filter(id=>n[id]>1);
    if(dos.length) out.push("fecha "+p.fecha+": "+dos.join(",")+" juega(n) dos veces");
    if(fuera.length) out.push("fecha "+p.fecha+": "+fuera.join(",")+" no está en la liga");
  });
  return out;
}
function _bRevisarEstado(momento,f){
  if(!E){ f.push(momento+": no hay partida"); return; }
  ["plata","deuda"].forEach(k=>{ if(!_bNum(E[k])) f.push(momento+": E."+k+" = "+E[k]); });
  Object.keys(E.ind||{}).forEach(k=>{ if(typeof E.ind[k]==="number"&&!isFinite(E.ind[k])) f.push(momento+": indicador "+k+" = "+E.ind[k]); });
  const vivos=_bPlantelVivo();
  if(vivos.length<18) f.push(momento+": plantel con "+vivos.length+" jugadores (mínimo 18)");
  if(!vivos.some(j=>j.pos==="ARQ")) f.push(momento+": plantel sin arquero");
  const malos=vivos.filter(j=>!_bNum(j.nivel)||!j.n||!j.pos);
  if(malos.length) f.push(momento+": "+malos.length+" jugador(es) sin nombre, puesto o nivel ("+malos.slice(0,3).map(j=>j.n||"?").join(", ")+")");
  if(!E.tabla||!E.tabla[E.club]) f.push(momento+": tu club no está en la tabla");
  const pool=(typeof clubesLigaActual==="function")?clubesLigaActual():[];
  if(!pool.some(c=>c.id===E.club)) f.push(momento+": tu club no está en su propia liga");
  const sinFila=pool.filter(c=>!E.tabla[c.id]).map(c=>c.id);
  if(sinFila.length) f.push(momento+": "+sinFila.length+" rival(es) sin fila en la tabla ("+sinFila.slice(0,4).join(",")+")");
  const nan=Object.keys(E.tabla||{}).filter(k=>{ const x=E.tabla[k]; return !x||!_bNum(x.pts)||!_bNum(x.gf); });
  if(nan.length) f.push(momento+": filas de tabla con números rotos ("+nan.slice(0,4).join(",")+")");
  if(typeof proximoPartido==="function"&&!proximoPartido()) f.push(momento+": no hay próximo partido (calendario vacío)");
  economiaProblemas().forEach(x=>f.push(momento+": "+x));
  if(typeof cupoExtranjeros==="function"&&!cupoExtranjeros()) f.push(momento+": sin regla de cupo de extranjeros");
  fixtureProblemas().slice(0,3).forEach(x=>f.push(momento+": fixture · "+x));
  if(typeof ingresoPersonalSemanal==="function"&&typeof planillaAnualClub==="function"){ const s=ingresoPersonalSemanal(), pl=planillaAnualClub(E);
    if(pl>0&&s*52>pl*0.35) f.push(momento+": el DT cobra "+s+" M/semana con planilla "+Math.round(pl)+" M/año"); }
}
function bancoUno(id,pt,modo,temps){
  const f=[], t0=Date.now(), nT=Math.max(1,Math.min(10,temps|0||1));
  const snap=(typeof E!=="undefined"&&E&&typeof clonarPartida==="function")?clonarPartida(E):null;
  const errs=[], ce=console.error, rd=window.riesgoDestitucion, gu=window.guardar;
  window.guardar=function(){};   
  console.error=function(){ errs.push(Array.prototype.map.call(arguments,x=>x&&x.message?x.message:String(x)).join(" ").slice(0,160)); };
  let resumen="", despedido=false;
  try{
    const ai=argsInicio(id,pt,modo||"historico",false);
    const ok=nuevaPartida(ai.id,ai.anio,ai.modo,ai.extra);
    if(ok===false||!E||E.club!==id){ f.push("no arrancó (nuevaPartida devolvió "+ok+", club "+(E&&E.club)+")"); return {fallas:f,resumen:""}; }
    if(E.modo!==(modo||"historico")) f.push("modo "+E.modo+" en vez de "+modo);
    _bRevisarEstado("arranque",f);
    const anioIni=E.anio, liga0=E.eraBase, partes=[];
    for(let k=0;k<nT&&!f.length;k++){
      const anio0=E.anio, deuda0=Math.round(E.deuda), caja0=Math.round(E.plata), club0=E.club;
      let r=null, diag="";
      
      window.riesgoDestitucion=function(){ const v=rd.apply(this,arguments); diag="dir "+Math.round(E.grupos.directorio.aprob)+" · malos "+(E.carrera.malos|0)+" · caja "+caja0+"→"+Math.round(E.plata)+" · deuda "+deuda0+"→"+Math.round(E.deuda); return v; };
      E._bulkSim=true;
      try{
        r=simularTemporadasSync(1);
        
        if(r&&r.freno&&E.dinastia&&E.dinastia.sucesionPendiente&&typeof asumirSucesor==="function"){ asumirSucesor(); r=simularTemporadasSync(1); }
      }catch(e){ f.push(anio0+": la temporada explotó: "+e.message+" @"+((e.stack||"").split("\n")[1]||"").trim()); }
      window.riesgoDestitucion=rd;
      if(E) E._bulkSim=false;
      const desp=E.club!==club0;
      if(desp&&k===0) despedido=true;
      if(r&&r.freno) f.push(anio0+": la temporada se frenó: "+r.freno);
      if(E.anio<=anio0) f.push(anio0+": el año no avanzó ("+anio0+" → "+E.anio+")");
      const A=E.archivo||{temps:[]}, t=(A.temps||[]).filter(x=>x.anio===anio0&&x.club===club0).pop();
      if(!t) f.push("la temporada "+anio0+" no quedó en el archivo");
      else if(t.descuadres) f.push("archivo "+anio0+": "+t.descuadres+" equipos no cuadran con la tabla real");
      if(!E.carrera.fin&&!E.carrera.enParo) _bRevisarEstado(E.anio+" (año siguiente)",f);
      partes.push(desp?"DESPEDIDO ("+String(E.carrera.motivo||"").slice(0,60)+" · "+diag+") → "+E.club:diag);
      if(E.carrera.fin) break;
    }
    resumen=anioIni+"→"+E.anio+" · "+(liga0!==E.eraBase?liga0+"→"+E.eraBase+" · ":"")+partes.join(" | ");
    if(despedido) resumen="DESPEDIDO · "+resumen;
  }catch(e){ f.push("EXCEPCIÓN: "+e.message+" @"+((e.stack||"").split("\n")[1]||"").trim()); }
  finally{
    console.error=ce; window.riesgoDestitucion=rd; window.guardar=gu;
    errs.slice(0,4).forEach(x=>f.push("console.error: "+x));
    if(snap&&typeof restaurarPartida==="function"){ try{ restaurarPartida(snap); }catch(e){} }
  }
  return {fallas:f,resumen:resumen,despedido:despedido,ms:Date.now()-t0};
}

if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"datos_clubes", area:"contenido", n:"Cada club elegible tiene lo mínimo para arrancar en cada época",
    arreglo:"js/dev-banco.js validarDatosClub(): ficha, indicadores, caja, escudo y color por época. Al agregar un club, completa lo que diga.",
    fn:function(){
      const ids=bancoClubes(); if(!ids.length) return _dmal("no se pudo leer la lista de clubes (clubesElegibles)");
      const f=validarDatosTodos();
      return f.length?_dmal(f.length+" dato(s) faltante(s)",f):_dok(ids.length+" clubes elegibles con datos completos en todas sus épocas");
    }});
  devDoctorRegistrar({id:"ayudante_directorio", area:"motor", n:"El ayudante no le quita apoyo a un directorio que ya está en rojo",
    arreglo:"js/arranque-justo.js pesoGrupoAyudante(): el peso de un grupo sube cuando su aprobación baja de 20.",
    fn:function(){
      if(typeof puntajeAyudante!=="function") return _dmal("no cargó js/arranque-justo.js");
      const trato={t:"trato",dif:20,grupos:{camarin:12,directorio:-8}}, nada={t:"nada",dif:20};
      const est=a=>({plata:500,deuda:0,grupos:{directorio:{aprob:a},camarin:{aprob:30}},plantel:[]});
      const f=[];
      if(!(puntajeAyudante(trato,est(50))>puntajeAyudante(nada,est(50)))) f.push("con el directorio en +50 no acepta +12 camarín / −8 directorio (debería)");
      if(!(puntajeAyudante(trato,est(-60))<puntajeAyudante(nada,est(-60)))) f.push("con el directorio en −60 igual le resta −8 (así se echaba a medio banco en la primera temporada)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("con directorio +50 negocia, con −60 lo cuida");
    }});
  devDoctorRegistrar({id:"banco_tu_club", area:"simulacion", n:"Banco: tu club juega una temporada entera desde su primera época", pesado:true,
    arreglo:"js/dev-banco.js bancoUno(). Para todos los clubes: bash test/banco.sh",
    fn:function(){
      if(!E) return _dok("sin partida");
      const id=E.club, pt=puntosDeInicio(id)[0]; if(!pt) return _dmal(id+" sin época de inicio");
      const r=bancoUno(id,pt,"historico");
      return r.fallas.length?_dmal(id+" · "+pt.etq+": "+r.fallas.length+" falla(s)",r.fallas):_dok(id+" · "+pt.etq+" · "+r.resumen);
    }});
}



var BANCO_SECCIONES=["escritorio","institucion","finanzas","plantel","mercado","estadio","redes","calendario","historia","carrera","vida","avisos","ajustes"];
function probarSaveViejo(est){
  const f=[], snap=(typeof E!=="undefined"&&E&&typeof clonarPartida==="function")?clonarPartida(E):null;
  const errs=[], ce=console.error, secPrev=(typeof SEC!=="undefined")?SEC:"escritorio", gu=window.guardar;
  window.guardar=function(){};
  console.error=function(){ errs.push(Array.prototype.map.call(arguments,x=>x&&x.message?x.message:String(x)).join(" ").slice(0,160)); };
  let resumen="";
  try{
    E=JSON.parse(JSON.stringify(est));
    try{ normalizarEstado(); if(typeof aplicarEstatutosMod==="function") aplicarEstatutosMod(); }
    catch(e){ f.push("no carga: "+e.message); return {fallas:f,resumen:""}; }
    _bRevisarEstado("al cargar",f);
    BANCO_SECCIONES.forEach(s=>{ try{ SEC=s; render(); }catch(e){ f.push("la sección «"+s+"» explota: "+e.message); } });
    const anio0=E.anio;
    try{ E._bulkSim=true; simularTemporadasSync(1); }catch(e){ f.push("terminar la temporada explota: "+e.message); }
    if(E) E._bulkSim=false;
    if(E.anio<=anio0) f.push("el año no avanzó ("+anio0+" → "+E.anio+")");
    if(!E.carrera.fin&&!E.carrera.enParo) _bRevisarEstado("año siguiente",f);
    resumen=E.club+" "+anio0+"→"+E.anio;
  }catch(e){ f.push("EXCEPCIÓN: "+e.message); }
  finally{
    console.error=ce; window.guardar=gu;
    errs.slice(0,4).forEach(x=>f.push("console.error: "+x));
    try{ SEC=secPrev; }catch(e){}
    if(snap&&typeof restaurarPartida==="function"){ try{ restaurarPartida(snap); }catch(e){} }
  }
  return {fallas:f,resumen:resumen};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"save_ida_vuelta", area:"motor", n:"Tu partida guardada vuelve a cargar, se pinta entera y termina su temporada", pesado:true,
    arreglo:"js/dev-banco.js probarSaveViejo(). Saves de versiones viejas: bash test/saves.sh",
    fn:function(){
      if(!E) return _dok("sin partida");
      const r=probarSaveViejo(clonarPartida(E));
      return r.fallas.length?_dmal(r.fallas.length+" falla(s) al recargar tu partida",r.fallas):_dok("recargada, "+BANCO_SECCIONES.length+" secciones pintadas · "+r.resumen);
    }});
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"banco_no_guarda", area:"motor", n:"Las pruebas del banco no pisan tu partida guardada",
    arreglo:"js/dev-banco.js: bancoUno/probarSaveViejo apagan guardar() mientras corren y lo devuelven al final.",
    fn:function(){
      const gu=window.guardar; let n=0;
      window.guardar=function(){ n++; };
      const f=[];
      try{
        const id=(E&&E.club)||"CC", pt=puntosDeInicio(id)[0];
        const pre=window.guardar; bancoUno(id,pt,"historico",0);
        if(window.guardar!==pre) f.push("bancoUno no devolvió guardar() como estaba");
      }catch(e){ f.push("EXCEPCIÓN: "+e.message); }
      finally{ window.guardar=gu; }
      if(n) f.push("bancoUno guardó "+n+" vez/veces mientras corría (pisa la partida real)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("el banco corre sin guardar y deja guardar() intacto");
    }, pesado:true});
  
  devDoctorRegistrar({id:"apertura_cada_anio", area:"motor", n:"Argentina y 2006: cada año vuelve a tener Apertura y Clausura",
    arreglo:"js/motor.js nuevoAnio(): resetea E.flags.argFase/fase2006 a \"apertura\" y borra E.tablaApertura antes del calendario.",
    fn:function(){
      if(!E) return _dok("sin partida");
      const snap=clonarPartida(E), gu=window.guardar, f=[];
      window.guardar=function(){};
      try{
        E._bulkSim=true;
        E.flags.argFase="clausura"; E.flags.fase2006="clausura"; E.tablaApertura={X:{pts:9}}; E.temporadaApertura={pts:9};
        nuevoAnio();
        if(E.flags.argFase!=="apertura") f.push("argFase quedó en «"+E.flags.argFase+"» al empezar el año (el Clausura argentino no se siembra)");
        if(E.flags.fase2006!=="apertura") f.push("fase2006 quedó en «"+E.flags.fase2006+"» al empezar el año (el Clausura 2006 no se siembra)");
        if(E.tablaApertura) f.push("la tabla del Apertura del año anterior sigue viva (suma puntos viejos al año nuevo)");
      }catch(e){ f.push("EXCEPCIÓN: "+e.message); }
      finally{ window.guardar=gu; restaurarPartida(snap); }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("año nuevo: fase en Apertura y sin tabla vieja");
    }});
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"fixture_limpio", area:"motor", n:"Cada fecha de liga: nadie juega dos veces ni aparece un club que no está en la liga",
    arreglo:"js/data-liga.js emparejarFecha(): los cruces oficiales solo si los dos clubes siguen en la liga; construirCalendario descarta el fixture real si un rival ya no está.",
    fn:function(){
      if(!E) return _dok("sin partida");
      const p=fixtureProblemas();
      return p.length?_dmal(p.length+" fecha(s) con cruces rotos",p):_dok(E.calendario.filter(x=>x.tipo==="liga"&&!x.jugado).length+" fechas de liga por jugar, limpias");
    }});
}
if(typeof devDoctorRegistrar==="function"){
  
  devDoctorRegistrar({id:"cambio_club_vida", area:"motor", n:"Al cambiar de club tu vida viaja contigo (edad, familia, patrimonio, logros, sombra)",
    arreglo:"js/carrera.js aceptarClub(): copia PERSONALES (perfil, personal, logros, sombra, records, dinastia, config, _slot) a la partida nueva.",
    fn:function(){
      if(!E) return _dok("sin partida");
      const snap=clonarPartida(E), gu=window.guardar, f=[];
      window.guardar=function(){};
      try{
        E._bulkSim=true;
        E.perfil=E.perfil||{}; E.perfil.nacimiento="1961-03-03"; E.perfil.hijos=[{nombre:"Hijo de prueba"}];
        E.personal=E.personal||{}; E.personal.bolsillo=7777;
        E.logros=E.logros||{}; E.logros._prueba={anio:E.anio};
        if(typeof _sombraE==="function"){ _sombraE().log.push({tipo:"prueba",peso:9,anio:E.anio}); }
        E._slot=E._slot||"slot_prueba"; const slot=E._slot;
        const otro=(ofertaDeRescate()[0]||{}).id; if(!otro) return _dok("sin club de rescate para probar");
        aceptarClub(otro,E.anio);
        if(!E.perfil||E.perfil.nacimiento!=="1961-03-03") f.push("la fecha de nacimiento cambió (el DT rejuvenece al cambiar de club)");
        if(!E.perfil||!(E.perfil.hijos||[]).some(h=>h.nombre==="Hijo de prueba")) f.push("se perdieron los hijos");
        if(!E.personal||E.personal.bolsillo!==7777) f.push("se perdió tu patrimonio personal (bolsillo)");
        if(!E.logros||!E.logros._prueba) f.push("se perdieron los logros");
        if(typeof _sombraE==="function"&&!((E.sombra||{}).log||[]).some(x=>x.tipo==="prueba")) f.push("la sombra se borró (cambiar de club lavaba el pasado)");
        if(E._slot!==slot) f.push("la partida perdió su ranura (queda duplicada en Mis partidas)");
        if(E.club!==otro) f.push("no quedó en el club nuevo");
      }catch(e){ f.push("EXCEPCIÓN: "+e.message); }
      finally{ window.guardar=gu; restaurarPartida(snap); }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("edad, hijos, bolsillo, logros, sombra y ranura viajan contigo");
    }});
}
if(typeof devDoctorRegistrar==="function"){
  

  devDoctorRegistrar({id:"cancha_sin_parpadeo", area:"interfaz", n:"La cancha del partido nunca se muestra vacía ni se aplasta con las preguntas",
    arreglo:"js/cancha.js montarCancha() dibuja al tiro y canchaReusable() devuelve el mismo canvas; el alto con pregunta lo pone _cvSize (no CSS).",
    fn:function(){
      if(typeof montarCancha!=="function"||typeof _cvDraw!=="function") return _dmal("sin cancha");
      const f=[];
      if(typeof canchaReusable!=="function") f.push("falta canchaReusable(): cada repintado del partido pone un canvas nuevo (en blanco)");
      const guard={st:_cvSt,cv:_cvCanvas,raf:_cvRAF};
      const caja=document.createElement("div"); caja.style.cssText="position:absolute;left:-9999px;top:0;width:360px";
      const cv=document.createElement("canvas"); caja.appendChild(cv); document.body.appendChild(caja);
      try{
        _cvRAF=0; _cvSt=null;
        montarCancha(cv);
        if(_cvRAF) cancelAnimationFrame(_cvRAF);
        const g=cv.getContext("2d"), d=g.getImageData(0,0,cv.width,cv.height).data;
        let min=765,max=0; for(let i=0;i<d.length;i+=4*97){ const v=d[i]+d[i+1]+d[i+2]; if(v<min) min=v; if(v>max) max=v; }
        if(max-min<60) f.push("recién montada, la cancha está lisa (vacía hasta el cuadro siguiente: el parpadeo verde)");
      }catch(e){ f.push("EXCEPCIÓN: "+e.message); }
      finally{ caja.remove(); _cvSt=guard.st; _cvCanvas=guard.cv; _cvRAF=guard.raf; }
      let css=""; try{ Array.from(document.querySelectorAll("style")).forEach(s=>{ css+=s.textContent; }); }catch(e){}
      if(/hay-momento[^{]*\.cancha2d\{max-height/.test(css)) f.push("hay un max-height de CSS para la cancha con pregunta abierta (la aplasta y la estira: parpadea)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("se dibuja al montarla, se reutiliza entre repintados y el alto lo decide _cvSize");
    }});
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"boton_texto_chico", area:"interfaz", n:"El texto chico de un botón se lee (mismo color que el botón)",
    arreglo:"css/pulido.css: html body .btn-aqua .mini{color:inherit}",
    fn:function(){
      const b=document.createElement("button"); b.className="btn-aqua ancho"; b.innerHTML="<b>x</b><div class='mini'>y</div>";
      const caja=document.createElement("div"); caja.className="modal"; caja.style.cssText="position:absolute;left:-9999px"; caja.appendChild(b); document.body.appendChild(caja);
      try{ const cb=getComputedStyle(b).color, cm=getComputedStyle(b.querySelector(".mini")).color;
        return cb===cm?_dok("el texto chico usa el color del botón ("+cb+")"):_dmal("texto chico "+cm+" sobre un botón de texto "+cb+" (en los azules no se lee)"); }
      finally{ caja.remove(); }
    }});
}
if(typeof devDoctorRegistrar==="function"){
  
  devDoctorRegistrar({id:"balon_parado_poblado", area:"interfaz", n:"Córner y tiro libre en 3D con la cancha poblada, todos donde manda el reglamento",
    arreglo:"js/arco-gl.js sitiosExtras(cam): atacantes, defensores y árbitro por jugada; _glExtras los pone en la escena.",
    fn:function(){
      if(typeof sitiosExtras!=="function") return _dmal("falta sitiosExtras (el 3D solo muestra al pateador, la barrera y el arquero)");
      const f=[], det=[];
      const casos=[{n:"córner",cam:{frontal:false,sg:1},min:16},{n:"córner izq",cam:{frontal:false,sg:-1},min:16},{n:"tiro libre",cam:{frontal:true,modo:"tl",Zb:20},min:10},{n:"penal",cam:{frontal:true,modo:"penal",Zb:11},min:8}];
      casos.forEach(c=>{
        const r=sitiosExtras(c.cam), j=r.sitios.filter(q=>q.eq!=="arb");
        det.push(c.n+": "+j.length+" jugadores + "+(r.sitios.length-j.length)+" árbitro");
        if(j.length<c.min) f.push(c.n+": solo "+j.length+" jugadores de relleno (mínimo "+c.min+")");
        if(!r.sitios.some(q=>q.eq==="arb")) f.push(c.n+": sin árbitro");
        if(c.cam.modo==="penal") r.sitios.forEach(q=>{ const d=Math.hypot(q.x,q.z-11), dentro=q.z<16.5&&Math.abs(q.x)<20.16;
          if(q.eq!=="arb"&&(dentro||d<9.15||q.z<11)) f.push("penal: un jugador en ("+q.x+","+q.z+") está dentro del área o a menos de 9,15 m"); });
        if(c.cam.modo==="tl") r.sitios.forEach(q=>{ if(q.eq==="def"&&Math.hypot(q.x,q.z-c.cam.Zb)<9.15) f.push("tiro libre: un defensor a menos de 9,15 m de la pelota"); if(q.eq!=="arb"&&q.z<8&&Math.abs(q.x)<3.66) f.push("tiro libre: alguien parado delante del arco (tapa dónde apuntas)"); });
        if(!c.cam.frontal){ const ocup={}; r.sitios.forEach(q=>{ const k=Math.round(q.x)+","+Math.round(q.z); if(ocup[k]) f.push(c.n+": dos jugadores en el mismo lugar ("+k+")"); ocup[k]=1; }); }
      });
      return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det.join(" · "));
    }});
}
if(typeof devDoctorRegistrar==="function"){
  

  devDoctorRegistrar({id:"vida_a_escala", area:"motor", n:"Vida: el sueldo es del contrato con el club y los gastos van a su escala",
    arreglo:"js/reputacion.js sueldoContratoDT() (≈22 % de la planilla / 52), factorVida() y costoVida(); js/motor.js paga el sueldo a dos decimales.",
    fn:function(){
      if(!E) return _dok("sin partida");
      if(typeof sueldoContratoDT!=="function"||typeof costoVida!=="function") return _dmal("faltan sueldoContratoDT/costoVida (el sueldo es igual en todos los clubes)");
      const f=[], s=ingresoPersonalSemanal(), pl=(typeof planillaAnualClub==="function")?planillaAnualClub(E):0;
      if(pl>0&&s*52>pl*0.35) f.push("el DT cobra "+plata(s)+" por semana con una planilla de "+plata(pl)+" al año (más de un tercio de la planilla)");
      let caro=0; for(let i=0;i<20;i++) if(costoVida(0.2,0.9)>s*0.5) caro++;
      if(caro) f.push("una cita cuesta más de media semana de sueldo");
      const guard=E.contratoDT;
      try{ E.contratoDT={club:"__otro__",sueldo:999}; if(sueldoContratoDT()===999) f.push("el contrato no se rehace al cambiar de club (el sueldo de un grande te sigue a la Segunda)"); }
      finally{ E.contratoDT=guard; }
      if(typeof tickSemana==="function"&&/bolsillo\+ingresoPersonalSemanal\(\)\)\)/.test(_docFuente(tickSemana))) f.push("el sueldo semanal se redondea a entero (se come los sueldos chicos)");
      if(typeof verdadesDeTuVida==="function"&&!verdadesDeTuVida().length) f.push("«Tu vida hoy» sale vacía");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("sueldo "+plata(s)+"/semana · planilla "+plata(pl)+"/año · cita ≤ media semana");
    }});
}
if(typeof devDoctorRegistrar==="function"){
  

  function fijosAtrapados(){
    const out=[], props=["filter","transform","backdropFilter","webkitBackdropFilter","perspective"];
    [].slice.call(document.querySelectorAll("#barra,.dock-avanza,.barra-jugar,.ctrlPartido,#btnAvanzar,nav.dock-cinta")).forEach(n=>{
      if(!n.isConnected||getComputedStyle(n).position!=="fixed") return;
      for(let a=n.parentElement;a&&a!==document.documentElement;a=a.parentElement){
        const cs=getComputedStyle(a);
        const p=props.find(k=>cs[k]&&cs[k]!=="none");
        const will=/transform|filter|perspective/.test(cs.willChange||""), cont=/paint|layout|strict|content/.test(cs.contain||"");
        if(p||will||cont){ out.push((n.id?"#"+n.id:"."+String(n.className).split(" ")[0])+" queda atrapado por "+(a.id?"#"+a.id:a.tagName.toLowerCase()+(a.className&&typeof a.className==="string"?"."+a.className.split(" ")[0]:""))+" ("+(p||(will?"will-change":"contain"))+": "+(p?cs[p]:(cs.willChange||cs.contain))+")"); break; }
      }
    });
    return out;
  }
  devDoctorRegistrar({id:"fijos_sin_atrapar", area:"interfaz", n:"En todos los temas, la barra de Jugar y lo fijo quedan pegados a la pantalla",
    arreglo:"css/temas7.css: nada de filter/transform/backdrop-filter en body ni en ancestros de lo fijo (el tema insano animaba filter en body).",
    fn:function(){
      if(typeof document==="undefined"||!document.body) return _dok("sin pantalla");
      const temaPrev=document.body.getAttribute("data-tema"), f=[];
      const temas=["aero","negro","claro","insano"];
      try{
        temas.forEach(t=>{ document.body.setAttribute("data-tema",t); fijosAtrapados().forEach(x=>f.push(t+": "+x)); });
        
        const prueba=document.createElement("div"); prueba.className="barra-jugar"; prueba.style.cssText="position:fixed;left:0;bottom:0;width:1px;height:1px;opacity:0";
        document.body.appendChild(prueba);
        try{ temas.forEach(t=>{ document.body.setAttribute("data-tema",t);
          for(let a=document.body;a&&a!==document.documentElement;a=a.parentElement){ const cs=getComputedStyle(a); if((cs.filter&&cs.filter!=="none")||(cs.transform&&cs.transform!=="none")){ f.push(t+": el "+a.tagName.toLowerCase()+" lleva filter/transform (todo lo fijo se va al final de la página)"); break; } } }); }
        finally{ prueba.remove(); }
      } finally { if(temaPrev==null) document.body.removeAttribute("data-tema"); else document.body.setAttribute("data-tema",temaPrev); }
      const uniq=f.filter((x,i)=>f.indexOf(x)===i);
      return uniq.length?_dmal(uniq.length+" problema(s)",uniq):_dok(temas.length+" temas revisados: lo fijo queda pegado a la pantalla");
    }});
}
if(typeof devDoctorRegistrar==="function"){
  

  devDoctorRegistrar({id:"cancha_textura_liviana", area:"rendimiento", n:"La textura del estadio se arma con pocos trazos y antes del partido",
    arreglo:"js/cancha.js _cvTextura(): público en un Path2D por color; precalentarCancha() la arma en un momento muerto.",
    fn:function(){
      if(typeof _cvTextura!=="function") return _dmal("sin cancha");
      const f=[], P=CanvasRenderingContext2D.prototype, of=P.fill, oa=P.arc; let fills=0, arcs=0;
      const guard=_cvFondo; let ms=0;
      P.fill=function(){ fills++; return of.apply(this,arguments); }; P.arc=function(){ arcs++; return oa.apply(this,arguments); };
      try{ _cvFondo=null; const a=performance.now(); _cvTextura(8); ms=performance.now()-a; }
      catch(e){ f.push("EXCEPCIÓN: "+e.message); }
      finally{ P.fill=of; P.arc=oa; _cvFondo=guard; }
      if(fills+arcs>400) f.push("armar la textura hace "+fills+" fill() y "+arcs+" arc() (el público se pinta de a uno: ~2 s de trabón al entrar al partido en un celu barato)");
      if(typeof precalentarCancha!=="function") f.push("falta precalentarCancha(): la textura se arma en el primer cuadro del partido");
      return f.length?_dmal(f.length+" problema(s)",f):_dok(fills+" fill() y "+arcs+" arc() · "+Math.round(ms)+" ms a 8 px/m · se arma antes del partido");
    }});
  
  devDoctorRegistrar({id:"kits_clubes", area:"datos", n:"Cada club elegible tiene camiseta, short y medias en hex",
    arreglo:"js/data-kits.js KITS: local y visita de 3 hex #rrggbb. franja solo vertical, horizontal o banda.",
    fn:function(){
      if(typeof KITS!=="object"||typeof revisarKits!=="function") return _dmal("falta js/data-kits.js (KITS / revisarKits)");
      if(typeof clubesElegibles!=="function") return _dmal("sin clubesElegibles");
      const ids=clubesElegibles().lista.map(function(c){ return c.id; });
      const r=revisarKits(ids, KITS);
      const det=r.sin.map(function(id){ return "sin kit: "+id; }).concat(r.mal);
      return r.ok?_dok(r.con+"/"+r.total+" clubes elegibles con kit"):_dmal(r.sin.length+" sin kit, "+r.mal.length+" color(es) malo(s)", det);
    }});
}
if(typeof devDoctorRegistrar==="function"){
  
  devDoctorRegistrar({id:"duelos_seguros", area:"interfaz", n:"Duelos: sala con código y clave, mensajes del rival validados, acceso desde Ajustes",
    arreglo:"js/multi.js mpValidarMsg() (lista blanca de tipos, números y clubes), _mpNombreLimpio/_mpEsc, panelDuelos() en Ajustes. Prueba completa: bash test/duelo.sh",
    fn:function(){
      if(typeof mpValidarMsg!=="function"||typeof modalDuelo!=="function") return _dmal("no cargó js/multi.js");
      const f=[], J=JSON.stringify, club=(mpClubes()[0]||{}).id;
      const malos=[["tipo desconocido",J({tipo:"eval",x:1})],["club que no existe",J({tipo:"club",club:"<img src=x>"})],["jugada fuera de rango",J({tipo:"duelo_pick",n:1,idx:7})],
        ["goles negativos",J({tipo:"duelo_res",n:1,gHost:-1,gGuest:0,pH:0,pG:0})],["mensaje gigante",J({tipo:"hola",nombre:"x".repeat(3000)})],["no es JSON","{{{"]];
      malos.forEach(x=>{ if(mpValidarMsg(x[1])!==null) f.push("acepta un mensaje con "+x[0]); });
      if(club&&!mpValidarMsg(J({tipo:"club",club:club}))) f.push("rechaza un club válido");
      const n=mpValidarMsg(J({tipo:"hola",nombre:"<b onclick=x>Ana</b>"}));
      if(!n||/[<>]/.test(n.nombre)) f.push("el nombre del rival pasa con etiquetas HTML");
      for(let i=0;i<20;i++){ const c=mpCodigoNuevo(); if(!mpCodigoValido(c)){ f.push("código de sala inválido: "+c); break; } }
      if(mpNormalizarCodigo(" ab-c d9 ")!=="ABCD9") f.push("el código no se normaliza (mayúsculas, sin espacios)");
      
      if(typeof vistaAjustes==="function"&&typeof E!=="undefined"&&E){
        const caja=document.createElement("div"), snap=clonarPartida(E); caja.style.cssText="position:absolute;left:-9999px;width:400px;visibility:hidden"; document.body.appendChild(caja);
        try{ vistaAjustes(caja);
          const pd=[].slice.call(caja.querySelectorAll(".panel")).find(p=>/Duelos/.test((p.querySelector(".cab")||{}).textContent||""));
          if(!pd) f.push("los duelos no aparecen en Ajustes");
          else if(pd.dataset&&pd.dataset.ajtab!==undefined&&pd.dataset.ajtab!=="duelos") f.push("el panel de duelos cae en la pestaña «"+pd.dataset.ajtab+"» y no en la suya");
        }catch(e){ f.push("Ajustes se cae: "+e.message); }
        finally{ caja.remove(); restaurarPartida(snap); }
      }
      if(typeof dueloLugar!=="function"||!DUELO_LUGARES.some(x=>x[0]===dueloLugar())) f.push("no se sabe dónde va el acceso rápido a duelos");
      if(typeof cargarPeerJS!=="function") f.push("falta cargarPeerJS (PeerJS tiene que bajar recién al abrir Duelos)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("mensajes validados, nombres limpios, códigos de 5 letras, en Ajustes (acceso rápido: "+dueloLugar()+")");
    }});
  
  devDoctorRegistrar({id:"ligas_proximamente", area:"contenido", n:"Ligas «Próximamente» a la vista y sin arrancar partida",
    arreglo:"js/data-proximamente.js LIGAS_PROXIMAMENTE; en js/ui.js pickerClubes() sus tarjetas solo avisan.",
    fn:function(){
      if(typeof LIGAS_PROXIMAMENTE==="undefined") return _dmal("no cargó js/data-proximamente.js");
      const f=[], det=[];
      LIGAS_PROXIMAMENTE.forEach(l=>{ det.push(l.bandera+" "+l.n+": "+l.clubes.length+" clubes");
        if(l.clubes.length<10) f.push(l.n+": solo "+l.clubes.length+" clubes"); if(new Set(l.clubes).size!==l.clubes.length) f.push(l.n+": clubes repetidos"); });
      if(typeof pickerClubes!=="function") return _dmal("sin selector");
      const liga=LIGAS_PROXIMAMENTE[0], clave="futbolini_picker_f"; let prev=null; try{ prev=localStorage.getItem(clave); localStorage.setItem(clave,"pronto:"+liga.id); }catch(e){}
      const caja=document.createElement("div"); caja.style.cssText="position:absolute;left:-9999px;width:600px"; document.body.appendChild(caja);
      const np=window.nuevaPartida, ep=window.elegirEpoca, av=window.aviso; let arranco=0, avisos=0;
      window.nuevaPartida=function(){ arranco++; }; window.elegirEpoca=function(){ arranco++; }; window.aviso=function(){ avisos++; };
      try{ pickerClubes(caja); const c=caja.querySelector(".pick-pronto");
        if(!c) f.push("el selector no muestra las tarjetas de "+liga.n); else { c.click(); if(arranco) f.push("una tarjeta «Próximamente» arranca partida"); if(!avisos) f.push("una tarjeta «Próximamente» no dice nada al tocarla"); } }
      catch(e){ f.push("EXCEPCIÓN: "+e.message); }
      finally{ window.nuevaPartida=np; window.elegirEpoca=ep; window.aviso=av; caja.remove(); try{ if(prev==null) localStorage.removeItem(clave); else localStorage.setItem(clave,prev); }catch(e){} }
      return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det.join(" · ")+" · con candado");
    }});
}
if(typeof devDoctorRegistrar==="function"){
  

  devDoctorRegistrar({id:"xss_partida_cargada", area:"seguridad", n:"Una partida manipulada no ejecuta código al cargarla y recorrer las secciones", pesado:true,
    arreglo:"js/motor.js normalizarEstado() limpia todo lo que escribe el jugador; al pintar, escHtml().",
    fn:function(){
      if(!E||typeof normalizarEstado!=="function") return _dok("sin partida");
      const snap=clonarPartida(E), secPrev=SEC, gu=window.guardar, f=[];
      const X='<img src=x onerror="window.__xssDoc=(window.__xssDoc||0)+1">';
      window.__xssDoc=0; window.guardar=function(){};
      try{
        const est=JSON.parse(JSON.stringify(E));
        est.perfil=est.perfil||{}; est.perfil.nombre="Ana"+X; est.perfil.pareja={n:"Bea"+X,desde:E.anio,nivel:60};
        est.perfil.hijos=[{nombre:"Hijo"+X,nacido:E.anio-5}]; est.perfil.plopNombre="P"+X; est.perfil.plopUser="u"+X; est.perfil.plopBio="b"+X;
        est.perfil.tinder={matches:[{n:"M"+X,bio:"x"+X,anio:E.anio}]};
        if(est.dinastia){ est.dinastia.linaje="L"+X; est.dinastia.raiz="R"+X; }
        est.clubNombre="C"+X; est.dt="D"+X;
        
        est.notifs=(est.notifs||[]).concat([{t:"Aviso"+X,d:"det"+X,tipo:"malo",anio:E.anio}]);
        est.bandeja=(est.bandeja||[]).concat([{t:"B"+X,d:"d"+X}]);
        est.cronica=(est.cronica||[]).concat([{t:"Cr"+X,txt:"c"+X,anio:E.anio}]);
        est.memoria=(est.memoria||[]).concat([{id:"m",tipo:"x",txt:"mem"+X,anio:E.anio,idx:0,usado:0}]);
        est.sombra={log:[{tipo:"x",peso:1,txt:"s"+X,anio:E.anio}],vistos:{},ultEvento:-99,ultFavor:-99};
        if(est.perfil.vidaSocial) est.perfil.vidaSocial.agenda=[{t:"Ag"+X,modo:"m"+X,anio:E.anio,txt:"a"+X}];
        est.perfil.avatarImg="https://rastreo.example/pixel.png";
        est.ind=Object.assign(JSON.parse('{"__proto__":{"contaminado":1}}'),est.ind);
        E=est; normalizarEstado();
        if(({}).contaminado||Object.prototype.contaminado) f.push("una partida contaminó Object.prototype");
        if(E.perfil.avatarImg) f.push("la foto de perfil acepta una URL externa (rastrea a quien abre la partida)");
        
        ["escritorio","plantel","redes","carrera","vida","historia","avisos"].forEach(s=>{
          try{ SEC=s; render(); }catch(e){ f.push("la sección «"+s+"» explota con la partida manipulada: "+e.message); return; }
          const vivos=[].filter.call(document.querySelectorAll("img"),i=>/__xssDoc/.test(i.getAttribute("onerror")||""));
          vivos.forEach(i=>i.removeAttribute("onerror"));
          if(vivos.length) f.push("«"+s+"»: "+vivos.length+" <img onerror> inyectada(s) desde la partida (ej.: "+(vivos[0].parentElement?vivos[0].parentElement.textContent.slice(0,40):"")+")");
        });
      }catch(e){ f.push("EXCEPCIÓN: "+e.message); }
      finally{ window.guardar=gu; restaurarPartida(snap); SEC=secPrev; try{ render(); }catch(e){} }
      if(window.__xssDoc) f.push("se ejecutó código "+window.__xssDoc+" vez/veces");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("partida envenenada (nombres, pareja, avisos, crónica, memoria, sombra, agenda, foto, __proto__) limpia en 7 secciones");
    }});
}




function cspPolitica(){
  const m=typeof document!=="undefined"&&document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  if(!m) return null; const d={};
  String(m.getAttribute("content")||"").split(";").forEach(x=>{ const p=x.trim().split(/\s+/); if(p[0]) d[p[0].toLowerCase()]=p.slice(1); });
  return d;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"csp_estricta", area:"interfaz", n:"Seguridad: la CSP deja correr solo el código del juego y hablar solo con servidores conocidos",
    arreglo:"index.html <meta http-equiv=\"Content-Security-Policy\"> (script-src 'self', sin inline ni eval) · imágenes que fallan: atributos data-esc-id / data-ocultar-si-falla (js/data-escudos.js _imgFallo) · bloqueos en CSP_VIOLACIONES (js/util.js)",
    fn:function(){
      const f=[], d=cspPolitica();
      if(!d) return _dmal("index.html no tiene CSP: cualquier HTML que se cuele puede correr código y mandar tus datos afuera");
      const pruebas=!!document.querySelector('meta[name="futbolini-pruebas"]');
      const sc=d["script-src"]||d["default-src"]||[];
      ["'unsafe-inline'","*","https:","http:","data:","blob:"].forEach(x=>{ if(sc.indexOf(x)>=0) f.push("script-src permite "+x); });
      if(sc.indexOf("'unsafe-eval'")>=0&&!pruebas) f.push("script-src permite 'unsafe-eval'");
      [["object-src","'none'"],["base-uri","'self'"],["form-action","'none'"],["frame-src","'none'"]].forEach(x=>{ if(!d[x[0]]||d[x[0]].join(" ")!==x[1]) f.push(x[0]+" tiene que ser "+x[1]); });
      ["img-src","connect-src","style-src","font-src","default-src"].forEach(k=>{ (d[k]||[]).forEach(v=>{ if(v==="*"||v==="https:"||v==="http:") f.push(k+" abierto a cualquier sitio ("+v+")"); }); });
      if(sc.indexOf("'unsafe-eval'")<0){ let corre=false; try{ corre=(new Function("return 1"))()===1; }catch(e){} if(corre) f.push("la CSP está escrita pero no se aplica (eval corrió)"); }
      const inl=[]; document.querySelectorAll("*").forEach(el=>{ for(const a of el.attributes){ if(/^on/i.test(a.name)){ inl.push("<"+el.tagName.toLowerCase()+" "+a.name+">"); break; } } });
      if(inl.length) f.push(inl.length+" elemento(s) con "+inl[0]+" en pantalla: la CSP lo bloquea, usa addEventListener");
      document.querySelectorAll('script[src],link[rel="stylesheet"][href]').forEach(el=>{ const u=el.getAttribute("src")||el.getAttribute("href")||"";
        if(/^https?:/i.test(u)&&!/^https:\/\/fonts\.googleapis\.com\//.test(u)&&!el.integrity) f.push("se carga "+u.slice(0,60)+" de un CDN sin huella (integrity): si lo cambian allá, corre acá"); });
      if(typeof AERO_7_WINDOW_SRI==="undefined"||!/^sha(256|384|512)-/.test(AERO_7_WINDOW_SRI)) f.push("7.css del CDN sin huella (js/ventanas.js AERO_7_WINDOW_SRI)");
      const base=(typeof SERVIDOR_CONFIG!=="undefined"&&SERVIDOR_CONFIG.base)||"";
      if(base){ let host=""; try{ host=new URL(base).origin; }catch(e){}
        if(!/^https:/.test(base)) f.push("el servidor propio no usa https: "+base);
        else if(!(d["connect-src"]||[]).some(v=>v===host||(v.indexOf("*.")>=0&&host.endsWith(v.split("*")[1])))) f.push("el servidor propio "+host+" no está en connect-src"); }
      const v=(typeof CSP_VIOLACIONES!=="undefined"?CSP_VIOLACIONES:[]);
      if(v.length) f.push(v.length+" bloqueo(s) de la CSP en esta sesión: "+v.slice(0,3).join(" · "));
      return f.length?_dmal(f.length+" problema(s)",f):_dok("solo código propio, sin eval, sin HTML con onclick; "+Object.keys(d).length+" reglas; 0 bloqueos");
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"partida_externa_no_pisa", area:"motor", n:"Seguridad: una partida importada o bajada de la nube no pisa otra de tus partidas",
    arreglo:"js/ui.js adoptarPartidaExterna() (cargarPartidaArchivo y el botón Bajar partida) · js/motor.js normalizarEstado() valida _slot",
    fn:function(){
      if(typeof adoptarPartidaExterna!=="function") return _dmal("falta adoptarPartidaExterna(): la partida de afuera guarda en la ranura que trae");
      const f=[], prev=E;
      try{
        E={club:"UC",_slot:"pActual"};
        if(adoptarPartidaExterna({club:"CC",_slot:"pOtraTuya"})._slot!=="pActual") f.push("con una partida abierta, la importada no ocupa su ranura (pisa la que traía en el archivo)");
        E=null;
        const n=adoptarPartidaExterna({club:"CC",_slot:"pOtraTuya"})._slot;
        if(n==="pOtraTuya"||!n) f.push("sin partida abierta, la importada usa la ranura del archivo en vez de una nueva");
      }finally{ E=prev; }
      ["cargarPartidaArchivo","pintarSesionNube"].forEach(nom=>{ const fn=window[nom]; if(typeof fn!=="function") return;
        const src=typeof _docFuente==="function"?_docFuente(fn):String(fn);
        if(/E\s*=\s*(nuevo|r\.estado)\s*;/.test(src)) f.push(nom+"() asigna la partida de afuera sin adoptarPartidaExterna()"); });
      if(E&&E._slot!=null&&!/^[A-Za-z0-9_-]{1,40}$/.test(String(E._slot))) f.push("tu partida tiene una ranura con forma rara: "+String(E._slot).slice(0,30));
      return f.length?_dmal(f.length+" problema(s)",f):_dok("la de afuera ocupa la ranura que reemplaza, o una nueva");
    }});
}




function animacionesQueRepintan(){
  const OK={transform:1,opacity:1,offset:1,easing:1,composite:1,computedOffset:1};
  const malas={};
  (typeof document!=="undefined"&&document.getAnimations?document.getAnimations():[]).forEach(a=>{
    if(a.playState!=="running"||!a.effect) return;
    const t=a.effect.getTiming?a.effect.getTiming():{}; if(t.iterations!==Infinity) return;
    const props={}; (a.effect.getKeyframes?a.effect.getKeyframes():[]).forEach(k=>Object.keys(k).forEach(p=>{ if(!OK[p]) props[p]=1; }));
    const ps=Object.keys(props); if(!ps.length) return;
    const nom=a.animationName||"(js)"; malas[nom]=ps.join("/");
  });
  return malas;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"reposo_sin_repintar", area:"rendimiento", n:"Con el juego quieto no hay animaciones que repinten la pantalla sin parar",
    arreglo:"css/*.css: la @keyframes infinita tiene que animar solo transform/opacity (mover un ::before/::after más grande en vez de background-position, escalar un anillo en vez de box-shadow). Chequeo estático en test/correr_dev.sh",
    fn:function(){
      const secPrev=SEC, f=[];
      try{ ["escritorio","plantel","finanzas","vida"].forEach(s=>{ SEC=s; try{ render(); }catch(e){}
        const m=animacionesQueRepintan(); Object.keys(m).forEach(k=>{ const x="«"+s+"»: "+k+" anima "+m[k]; if(f.indexOf(x)<0&&f.length<8) f.push(x); }); }); }
      finally{ SEC=secPrev; try{ render(); }catch(e){} }
      return f.length?_dmal(f.length+" animación(es) infinita(s) que repintan",f):_dok("todas las animaciones infinitas van por transform/opacity (0 repintado en reposo)");
    }});
}




if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"liviano_paneles", area:"rendimiento", n:"Modo liviano: los paneles fuera de pantalla no se calculan, y nada fijo queda encerrado en uno",
    arreglo:"css/temas7.css (html body.perf #vista .panel{content-visibility:auto}) · si un panel necesita algo position:fixed/sticky adentro, sácalo del panel (al body) o excluye ese panel",
    fn:function(){
      if(typeof document==="undefined"||!document.body) return _dok("sin pantalla");
      const b=document.body, tenia=b.classList.contains("perf"), secPrev=SEC, f=[]; let vistos=0;
      try{ b.classList.add("perf");
        ["escritorio","plantel","calendario","mercado","institucion","vida","finanzas"].forEach(s=>{ SEC=s; try{ render(); }catch(e){}
          document.querySelectorAll("#vista .panel").forEach(pn=>{ vistos++;
            if(getComputedStyle(pn).contentVisibility!=="auto"&&f.length<6&&!f.some(x=>/no tiene content/.test(x))) f.push("«"+s+"»: el panel no tiene content-visibility:auto en Modo liviano (se calcula entero aunque no se vea)");
            pn.querySelectorAll("*").forEach(x=>{ const p=getComputedStyle(x).position; if((p==="fixed"||p==="sticky")&&f.length<8) f.push("«"+s+"»: <"+x.tagName.toLowerCase()+" class='"+String(x.className).slice(0,30)+"'> es "+p+" dentro de un panel: en Modo liviano queda encerrado"); }); }); });
      } finally { b.classList.toggle("perf",tenia); SEC=secPrev; try{ render(); }catch(e){} }
      return f.length?_dmal(f.length+" problema(s)",f):_dok(vistos+" paneles en 7 secciones: se saltan fuera de pantalla y nada fijo queda adentro");
    }});
}




if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"modo_papa", area:"rendimiento", n:"🥔 Modo papa: junta el juego sin cambiarlo y deja la pantalla liviana",
    arreglo:"js/papa-armar.js (papaTransformar/papaHTML/papaUnir, las usa sw.js) · js/papa.js (modoPapaSet, botones) · css/temas7.css (html.papa) · cancha.js _cvLiviano · arco-gl.js arcoGLApagado. Prueba entera: bash test/papa.sh",
    fn:function(){
      const f=[];
      if(typeof papaTransformar!=="function"||typeof papaHTML!=="function"||typeof papaUnir!=="function") return _dmal("no cargó js/papa-armar.js");
      if(typeof modoPapa!=="function"||typeof modoPapaSet!=="function") return _dmal("no cargó js/papa.js");
      const t=papaTransformar('const A=1;\n  const b=2;\nlet ÑANDÚ=3;\nconst name=4;');
      if(!/^var A=1;/m.test(t)||!/^  const b=2;/m.test(t)||!/^var ÑANDÚ=3;/m.test(t)) f.push("papaTransformar no convierte bien los const/let de primer nivel: "+t.replace(/\n/g," ⏎ "));
      if(!/^const name=4;/m.test(t)) f.push("papaTransformar convierte un nombre que ya existe en window (name): pisaría al navegador");
      const h=papaHTML('<html lang="es"><head><meta http-equiv="Content-Security-Policy" content="x"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?f" rel="stylesheet"></head><body><script src="js/util.js?v=9"></script>\n<script src="js/ui.js?v=9"></script>\n</body></html>',"9");
      if((h.match(/<script/g)||[]).length!==2||h.indexOf(PAPA_ARCHIVO+"?v=9")<0||h.indexOf(PAPA_GUARDIA+"?v=9")<0) f.push("papaHTML no deja exactamente el paquete + la guardia");
      if(!/class="papa"/.test(h)) f.push("papaHTML no marca <html class=\"papa\"> (el primer cuadro saldría pesado)");
      if(/<link[^>]+fonts\.g/.test(h)) f.push("papaHTML deja las fuentes de Google (una espera de red en celus flacos)");
      if(h.indexOf("Content-Security-Policy")<0) f.push("papaHTML se comió la CSP");
      if(!/self\.__papaOK=1/.test(papaUnir([{u:"a.js",src:"var x=1;"}]))) f.push("el paquete no marca que llegó entero: la guardia no sabría si falló");
      if(typeof PAPA_GUARDIA_JS!=="string"||PAPA_GUARDIA_JS.indexOf("normal=1")<0) f.push("la guardia no vuelve al modo normal si el paquete falla");
      if(typeof PAPA_GUARDIA_JS==="string"&&PAPA_GUARDIA_JS.indexOf("location.search")<0) f.push("la guardia puede quedar en bucle (no mira si ya está en ?normal=1)");
      
      const html=document.documentElement, tenia=html.classList.contains("papa"), secPrev=SEC; let prevLS=null;
      try{ prevLS=localStorage.getItem("futbolini_papa"); }catch(e){}
      try{
        html.classList.add("papa"); try{ localStorage.setItem("futbolini_papa","1"); }catch(e){}
        SEC="escritorio"; try{ render(); }catch(e){}
        const inf=(document.getAnimations?document.getAnimations():[]).filter(a=>a.playState==="running"&&a.effect&&a.effect.getTiming&&a.effect.getTiming().iterations===Infinity);
        if(inf.length) f.push(inf.length+" animación(es) infinitas siguen corriendo en Modo papa ("+(inf[0].animationName||"?")+")");
        const pn=document.querySelector("#vista .panel");
        if(pn){ const cs=getComputedStyle(pn); if(cs.boxShadow!=="none") f.push("los paneles tienen sombra en Modo papa"); if(cs.contentVisibility!=="auto") f.push("los paneles fuera de pantalla se calculan en Modo papa"); }
        const au=document.querySelector("#fondo .aurora"); if(au&&getComputedStyle(au).display!=="none") f.push("el fondo animado (aurora) sigue en Modo papa");
        if(typeof _cvLiviano==="function"&&!_cvLiviano()) f.push("la cancha no usa su versión liviana en Modo papa");
        if(typeof arcoGLApagado==="function"&&!arcoGLApagado()) f.push("el balón parado sigue en 3D en Modo papa");
        const host=document.createElement("div"); try{ vistaAjustes(host); }catch(e){}
        if(!/Modo papa/.test(host.textContent||"")) f.push("Ajustes no ofrece el botón 🥔 Modo papa");
      } finally {
        html.classList.toggle("papa",tenia);
        try{ if(prevLS===null) localStorage.removeItem("futbolini_papa"); else localStorage.setItem("futbolini_papa",prevLS); }catch(e){}
        SEC=secPrev; try{ render(); }catch(e){}
      }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("junta sin cambiar el código (const→var solo arriba, nada de window), guardia lista, y la pantalla queda liviana"+(papaCargaJunta()?" · este arranque vino juntado":""));
    }});
}




if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"cupo_copa_se_juega", area:"motor", n:"El cupo a Libertadores ganado en la liga se juega al año siguiente, en cualquier época",
    arreglo:"js/data-copas2026.js: construirCalendario (envoltorio _copas33) siembra el grupo desde 1960 · cuposEpocaChile() · resolverCopa acepta las copas sorteadas (notaId SIM…)",
    fn:function(){
      if(typeof construirCalendario!=="function"||typeof cuposDesdeTemporada!=="function"||!E) return _dok("sin partida");
      const f=[], flagsPrev=JSON.stringify(E.flags||{}), anioPrev=E.anio, eraPrev=E.eraBase;
      try{
        E.flags=E.flags||{};
        [1990,1992,2007,2027].forEach(y=>{ E.flags.cupoLib=true; E.flags.cupoSud=false;
          let cal=[]; try{ cal=construirCalendario(E.club,y,true)||[]; }catch(e){ f.push(y+": construirCalendario explotó ("+e.message+")"); }
          const lib=cal.filter(p=>p.tipo==="copa"&&p.torneo==="Copa Libertadores");
          if(!lib.length) f.push("con cupo ganado, la Libertadores "+y+" no aparece en el calendario");
          else if(lib.length<6) f.push("Libertadores "+y+": solo "+lib.length+" partidos de grupo"); });
        E.eraBase=1991;
        const q=(anio,pos)=>{ E.anio=anio; return cuposDesdeTemporada(pos,false,false); };
        if(q(1925,1).lib) f.push("1925: el campeón clasifica a una Libertadores que todavía no existe (nace en 1960)");
        if(!q(1991,1).lib||!q(1991,2).lib) f.push("1991: el campeón o el 2° no clasifican a Libertadores");
        if(q(1991,3).lib) f.push("1991: el 3° clasifica (Chile tenía 2 cupos)");
        if(q(1991,5).sud) f.push("1991: da Sudamericana, que nace en 2002");
        if(q(1964,2).lib) f.push("1964: el 2° clasifica (hasta 1965 Chile llevaba 1 cupo)");
        if(!q(1966,2).lib) f.push("1966: el 2° no clasifica (desde ahí son 2)");
        if(q(1999,3).lib) f.push("1999: el 3° clasifica (el tercer cupo parte en 2000)");
        if(!q(2000,3).lib) f.push("2000: el 3° no clasifica");
        if(q(2016,4).lib) f.push("2016: el 4° clasifica (el cuarto cupo parte en 2017)");
        if(!q(2017,4).lib) f.push("2017: el 4° no clasifica");
        if(q(2001,8).sud) f.push("2001: da Sudamericana, que nace en 2002");
        if(!q(2002,5).sud) f.push("2002: no da Sudamericana");
      } finally { E.flags=JSON.parse(flagsPrev); E.anio=anioPrev; E.eraBase=eraPrev; }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("con cupo, la Libertadores aparece en 1990, 1992, 2007 y 2027; cupos por época (nada antes de 1960)");
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"desenlace_copa", area:"interfaz", n:"Al terminar un partido de copa se dice si pasaste, saliste campeón o quedaste fuera",
    arreglo:"js/ui.js fotoCopa()/desenlaceCopa() · js/ui-partido.js cerrarPartido · js/ui.js simularDesdeAvance y jugarRapidoConRegistro",
    fn:function(){
      if(typeof desenlaceCopa!=="function"||typeof fotoCopa!=="function") return _dmal("falta desenlaceCopa/fotoCopa");
      if(!E) return _dok("sin partida");
      const f=[], calPrev=E.calendario, flagsPrev=JSON.stringify(E.flags||{}), titPrev=(E.titulos||[]).slice();
      const mk=(ronda,jug)=>({tipo:"copa",torneo:"Copa Prueba",ronda:ronda,jugado:!!jug,f:{m:6,d:1},rivalNombre:"X"});
      try{
        E.flags=E.flags||{};
        let semi=mk("Semifinal"); E.calendario=[semi]; let foto=fotoCopa(semi); semi.jugado=true; E.calendario.push(mk("FINAL"));
        let d=desenlaceCopa(semi,foto,true); if(!d||d.tipo!=="pasa"||!/FINAL/.test(d.txt)) f.push("ganar la semifinal no dice «Pasaste a FINAL» ("+(d&&d.txt)+")");
        semi=mk("Semifinal"); E.calendario=[semi]; foto=fotoCopa(semi); semi.jugado=true;
        d=desenlaceCopa(semi,foto,false); if(!d||d.tipo!=="fuera") f.push("perder la semifinal no dice «fuera» (dice: "+(d&&d.txt)+")");
        let fin=mk("FINAL"); E.calendario=[fin]; foto=fotoCopa(fin); fin.jugado=true;
        d=desenlaceCopa(fin,foto,true); if(!d||d.tipo!=="campeon") f.push("ganar la final no dice «Campeón»");
        d=desenlaceCopa(fin,foto,false); if(!d||d.tipo!=="sub") f.push("perder la final no dice «Subcampeón»");
        const g1=mk("Grupo A"), g2=mk("Grupo A"); E.calendario=[g1,g2]; foto=fotoCopa(g1); g1.jugado=true;
        if(desenlaceCopa(g1,foto,true)) f.push("a mitad de grupo ya anuncia un desenlace");
      } finally { E.calendario=calPrev; E.flags=JSON.parse(flagsPrev); E.titulos=titPrev; }
      const src=(n)=>{ const fn=window[n]; return typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):""; };
      if(!/desenlaceCopa/.test(src("cerrarPartido"))) f.push("el final del partido dirigido no muestra el desenlace de copa");
      if(!/desenlaceCopa/.test(src("simularDesdeAvance"))) f.push("el final simulado no muestra el desenlace de copa");
      if(!/penales/.test(src("simularDesdeAvance"))) f.push("el final simulado no cuenta los penales (un 1-1 ganado en penales sale «Empate»)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("semifinal, final, grupo y penales: dice lo que pasó");
    }});
  devDoctorRegistrar({id:"resultados_forzados", area:"motor", n:"Modo Dios / dev: «Ganar todo», «Perder todo» y «No echar» hacen lo que dicen",
    arreglo:"js/partido.js iniciarPartido/terminarPartido (E.flags.diosTodo) · js/carrera.js riesgoDestitucion/destituir (E.flags.diosNoEchar) · js/ui.js bloqueResultadosForzados",
    fn:function(){
      if(!E||typeof clonarPartida!=="function"||typeof restaurarPartida!=="function") return _dok("sin partida");
      const f=[], snap=clonarPartida(E), gu=window.guardar;
      try{
        window.guardar=function(){};
        ["ganar","perder"].forEach(m=>{ for(let i=0;i<3;i++){ const part=proximoPartido(); if(!part||part.jugado) break;
          E.flags.diosTodo=m; const P=iniciarPartido(part,"simular"); correrHasta(P,90); const r=terminarPartido(P)||{};
          const ok=m==="ganar"?r.yo>r.otro:r.yo<r.otro; if(!ok){ f.push("«"+(m==="ganar"?"Ganar":"Perder")+" todo» dejó un "+r.yo+"-"+r.otro); break; } } });
        E.flags.diosNoEchar=true; E.carrera.malos=5;
        if(riesgoDestitucion()) f.push("con «No echar» el directorio igual puede echarte");
        destituir("prueba del doctor"); if(E.carrera.enParo) f.push("con «No echar» destituir() igual te deja sin club");
        const host=document.createElement("div"); E.flags.modoDios=true; if(typeof bloqueResultadosForzados==="function") bloqueResultadosForzados(host);
        if(!/Ganar todo/.test(host.textContent)||!/Perder todo/.test(host.textContent)||!/No echar/.test(host.textContent)) f.push("faltan los botones Ganar todo / Perder todo / No echar");
      } catch(e){ f.push("explotó: "+e.message); }
      finally { window.guardar=gu; restaurarPartida(snap); }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("ganar y perder forzados cumplen, y con «No echar» nadie te echa");
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"calendario_todo", area:"interfaz", n:"Calendario: se ve todo (pestañas, todas las fechas de tu liga, copas del año, tabla entera)",
    arreglo:"js/calendario-sofa.js _csResultados/_csFechasLiga · css/pulido.css .cs-tabs (flex-wrap en celu) · js/temporadas-archivo.js archivoCopasDelAnio/_repeCopasHTML · js/ui-jornada.js _jorTabla",
    fn:function(){
      const f=[];
      const src=(n)=>{ const fn=window[n]; return typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):""; };
      if(typeof archivoCopasDelAnio!=="function"||!/copas/.test(src("archivoCerrar"))) f.push("el archivo de temporadas no guarda las copas del año");
      if(typeof _jorTabla==="function"&&E&&typeof tablaOrdenada==="function"&&tablaOrdenada().length){
        const jPrev=E.ultimaJornada, host=document.createElement("div");
        try{ E.ultimaJornada={mio:{club:E.clubNombre,pos:1,posAntes:1},mov:[],mundo:[]}; _jorTabla(host); }catch(e){} finally{ E.ultimaJornada=jPrev; }
        if(!host.querySelector("details.jor-full")) f.push("«La fecha se juega» no ofrece la tabla entera");
      }
      if(E&&typeof mundoEra2026==="function"&&mundoEra2026()&&E.mundo&&E.mundo.ver===2&&typeof _csResultados==="function"){
        const secPrev=SEC, u=_csUI(), tabPrev=u.tab, ligaPrev=u.ligaRes;
        try{
          u.tab="resultados"; u.ligaRes=null; SEC="calendario"; render();
          const on=document.querySelector("#vista .cs-chips .ficha[aria-pressed='true']");
          if(on&&!/★/.test(on.textContent)) f.push("Resultados no abre en tu liga (abre en «"+on.textContent.trim()+"»)");
          const key=(typeof _ligaKeyJugador==="function")?_ligaKeyJugador():null, L=key&&E.mundo.ligas[key];
          const n=document.querySelectorAll("#vista details.cs-fecha-res").length;
          if(L&&(L.ronda||0)>0&&n<(L.ronda||0)) f.push("Resultados muestra "+n+" fechas de "+L.ronda+" jugadas");
          const tabs=document.querySelector("#vista .cs-tabs");
          if(tabs){ const r=tabs.getBoundingClientRect(); const fuera=[...tabs.querySelectorAll(".cs-tab")].filter(t=>{ const b=t.getBoundingClientRect(); return b.right>r.right+2||b.left<r.left-2; });
            if(fuera.length) f.push(fuera.length+" pestaña(s) del calendario quedan fuera de la pantalla ("+fuera.map(t=>t.textContent.trim()).join(", ")+")"); }
        } finally { u.tab=tabPrev; u.ligaRes=ligaPrev; SEC=secPrev; try{ render(); }catch(e){} }
      }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("pestañas a la vista, todas las fechas de tu liga, copas en la repetición y tabla entera");
    }});
}




if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"cancha3d_motor", area:"interfaz", n:"Cancha 3D: es una cámara de la simulación (mismo _cvSt) y cae al 2D en Modo papa",
    arreglo:"js/cancha3d.js (montarCanchaAuto, cancha3dActivo) · js/ui-partido.js monta con montarCanchaAuto · interruptor en Ajustes ▸ Pantalla",
    fn:function(){
      const f=[];
      ["montarCanchaAuto","cancha3dActivo","cancha3dSoportado","detenerCancha3D"].forEach(n=>{ if(typeof window[n]!=="function") f.push("falta "+n+"() (no cargó js/cancha3d.js)"); });
      if(typeof CAM3D==="undefined"||!CAM3D||typeof CAM3D.lado!=="number") f.push("CAM3D (la cámara, única fuente de verdad) no está definida");
      
      const src=(typeof pantallaPartido==="function"&&typeof _docFuente==="function")?_docFuente(pantallaPartido):"";
      
      const txt=[window.pantallaPartido,window.montarHUD,window.pintarPartido].map(fn=>typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):"").join("\n");
      
      
      const s3=["montarCancha3D","_c3dCuadro","_c3dSincronizar","_c3dPartido"].map(n=>{ const fn=window[n]; return typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):""; }).join("\n");
      
      if(s3){ if(!/_cvStep|cvPasoVisible\(/.test(s3)) f.push("la cancha 3D no avanza con _cvStep/cvPasoVisible: estaría desconectada de la simulación");
        if(/cvPasoVisible\(/.test(s3)&&typeof cvPasoVisible==="function"&&!/_cvStep\(/.test(String(cvPasoVisible))) f.push("cvPasoVisible no llama a _cvStep: la cancha 3D quedaría quieta para siempre");
        if(!/_cvSt|est\.st/.test(s3)) f.push("la cancha 3D no lee _cvSt: no reflejaría la simulación"); }
      
      if(typeof cancha3dActivo==="function"){
        const html=document.documentElement, tenia=html.classList.contains("papa");
        const cfgPrev=E&&E.config?JSON.parse(JSON.stringify(E.config)):null;
        try{ if(E){ E.config=E.config||{}; E.config.cancha3d=true; delete E.config.cancha3dPapa; }
          html.classList.add("papa");
          if(typeof cancha3dSoportado==="function"&&cancha3dSoportado()&&cancha3dActivo()) f.push("en Modo papa la cancha 3D no cae al 2D liviano");
        } finally { html.classList.toggle("papa",tenia); if(E) E.config=cfgPrev||{}; }
      }
      
      if(s3 && !/\(simX-0\.5\)\*105|\(b\.x-0\.5\)\*105|worldZ/.test(s3.replace(/\s/g,""))&&!/105/.test(s3)) f.push("el mapeo sim→cancha no usa las medidas reales (105×68)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("el 3D corre sobre la misma simulación (_cvStep/_cvSt), mapea 105×68 y cae al 2D en Modo papa");
    }});
}


if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"sonido_callado", area:"interfaz", n:"El sonido se calla con Animaciones OFF y con el interruptor",
    arreglo:"js/sonido.js sonidoPermitido(). No hay mp3: es WebAudio.",
    fn:function(){
      if(typeof sonidoPermitido!=="function"||typeof sonar!=="function") return _dmal("no cargó js/sonido.js",["falta el script en index.html"]);
      var b=document.body, tenia=b.classList.contains("anim-off"), prev=null, f=[];
      try{ prev=localStorage.getItem("futbolini3_sonido"); }catch(e){}
      try{
        localStorage.removeItem("futbolini3_sonido");
        b.classList.remove("anim-off");
        if(!sonidoPermitido()) f.push("con las animaciones prendidas el sonido queda mudo");
        b.classList.add("anim-off");
        if(sonidoPermitido()) f.push("con Animaciones OFF el sonido sigue activo");
        b.classList.remove("anim-off");
        localStorage.setItem("futbolini3_sonido","off");
        if(sonidoPermitido()) f.push("con Sonido off sigue activo");
        sonar("gol");
      }finally{
        b.classList.toggle("anim-off",tenia);
        try{ if(prev==null) localStorage.removeItem("futbolini3_sonido"); else localStorage.setItem("futbolini3_sonido",prev); }catch(e){}
      }
      if(String(celebrarGol).indexOf("gol-toast")<0) f.push("el festejo del gol perdió el zócalo del rival");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("callado con Animaciones OFF y con Sonido off");
    }});
}





function _docRespaldoPartidas(){
  const r={E:E, ls:{}, ultimo:PARTIDAS.ultimo, estado:PARTIDAS.estado, ram:_ram[LLAVE]};
  [LLAVE,SLOTS_LLAVE,ACTIVO_LLAVE].forEach(k=>{ r.ls[k]=_lsTxt(k); });
  const n=document.getElementById("guardadoTxt"); r.txt=n?n.textContent:null; r.clase=n?n.className:"";
  r.cartel=document.getElementById("guardadoFallo");
  return r;
}
function _docRestaurarPartidas(r){
  Object.keys(r.ls).forEach(k=>{ if(r.ls[k]==null) _lsQuitar(k); else _lsPoner(k,r.ls[k]); });
  E=r.E; PARTIDAS.ultimo=r.ultimo; PARTIDAS.estado=r.estado;
  if(r.ram===undefined) delete _ram[LLAVE]; else _ram[LLAVE]=r.ram;
  if(E){ if(typeof initLigaMod==="function") initLigaMod(); if(typeof activarLiga==="function") activarLiga(E.eraBase); }
  const n=document.getElementById("guardadoTxt"); if(n&&r.txt!=null){ n.textContent=r.txt; n.className=r.clase; }
  const c=document.getElementById("guardadoFallo"); if(c&&c!==r.cartel) c.remove();
  if(r.cartel&&!r.cartel.isConnected) document.body.appendChild(r.cartel);
}


async function _docBdConfiable(){
  if(typeof _bdSoporta!=="function"||!_bdSoporta()) return false;
  const t=Date.now(), ll=await bdLlaves();
  return ll!==null&&(Date.now()-t)<1000;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"guardado_honesto", area:"motor", asinc:true,
    n:"Guardar nunca miente: con el navegador lleno lo dice y ofrece descargar; con espacio guarda y se relee igual",
    arreglo:"js/partidas.js partidaEscribir()/partidaGuardarYa()/avisoGuardado() · js/rendimiento.js guardarAhora() devuelve {ok,parcial,err}",
    fn:async function(){
      if(!E||!E.club) return _dok("sin partida abierta");
      if(typeof _hayStorageExterno==="function"&&_hayStorageExterno()) return _dok("guardado del entorno (window.storage): no se prueba acá");
      if(typeof guardarPendienteYa==="function") await guardarPendienteYa();
      const f=[], resp=_docRespaldoPartidas(), id="doctorG"+Date.now().toString(36), setOrig=Storage.prototype.setItem;
      const conBD=await _docBdConfiable(), apagPrev=PARTIDAS.apagada;
      let donde="";
      try{
        E=JSON.parse(JSON.stringify(resp.E)); E._slot=id; delete E._guardadoEn;
        
        PARTIDAS.apagada=true;
        Storage.prototype.setItem=function(k,v){ if(String(v).length>20000) throw new DOMException("lleno (prueba del doctor)","QuotaExceededError"); return setOrig.apply(this,arguments); };
        const r1=await guardarAhora();
        Storage.prototype.setItem=setOrig; PARTIDAS.apagada=!conBD;
        const reloj=document.getElementById("guardadoTxt"), txt1=reloj?reloj.textContent:"";
        if(!r1||typeof r1.ok!=="boolean") f.push("guardarAhora() no dice si quedó guardado (devuelve "+JSON.stringify(r1)+")");
        else if(r1.ok) f.push("con el navegador lleno dice que guardó (ok:true, en "+r1.donde.join("+")+")");
        if(reloj&&/^guardado/i.test(txt1)) f.push("el reloj de guardado dice «"+txt1+"» sin haber guardado");
        const cartel=document.getElementById("guardadoFallo");
        if(!cartel) f.push("no aparece el cartel de «No se pudo guardar tu partida»");
        else if(!/Descargar/.test(cartel.textContent)) f.push("el cartel no ofrece descargar la partida");
        
        const r2=await guardarAhora();
        if(!r2||!r2.ok) f.push("con espacio no pudo guardar ("+(r2&&r2.err||"sin respuesta")+")");
        else donde=r2.donde.join("+");
        if(document.getElementById("guardadoFallo")) f.push("el cartel de error sigue ahí después de guardar bien");
        const leida=(typeof partidaLeer==="function")?await partidaLeer(id):null;
        if(!leida) f.push("lo que se guardó no se puede volver a leer");
        else if(_selloDe(leida)!==_selloDe(E)) f.push("al releer vuelve otra copia (sello "+_selloDe(leida)+" ≠ "+_selloDe(E)+")");
      } catch(e){ f.push("explotó: "+(e&&e.message||e)); }
      finally {
        Storage.prototype.setItem=setOrig; PARTIDAS.apagada=!conBD;
        try{ await partidaBorrarDatos(id); }catch(e){}
        PARTIDAS.apagada=apagPrev;
        _docRestaurarPartidas(resp);
      }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("lleno → lo dice y ofrece descargar · con espacio → guarda ("+donde+") y se relee igual"+(conBD?"":" · IndexedDB lenta o ausente acá: probado sobre localStorage"));
    }});

  devDoctorRegistrar({id:"partidas_inventario", area:"motor", asinc:true,
    n:"Tus partidas guardadas: todas tienen datos, ninguna quedó fuera de la lista, y hay espacio",
    arreglo:"js/partidas.js partidasMantener() (mudanza a IndexedDB, rescate de las que no están en la lista, fichas sin datos) · Ajustes ▸ Mis partidas",
    fn:async function(){
      if(typeof partidasMantener!=="function") return _dmal("falta js/partidas.js en index.html");
      const rep=await partidasMantener(), f=[], lista=await slotsLista();
      const nom=id=>{ const s=lista.find(x=>x.id===id); return s?((s.clubNombre||s.club)+" "+(s.anio||"")).trim():id; };
      const pct=Math.round(rep.usoLS/5.2e6*100);
      if(rep.sinDatos.length) f.push(rep.sinDatos.length+" partida(s) de tu lista sin datos (el navegador no las alcanzó a guardar): "+rep.sinDatos.map(nom).join(", ")+" · quítalas en Ajustes ▸ Mis partidas o cárgalas desde un archivo descargado");
      if(rep.bd&&rep.quedanLS) f.push(rep.quedanLS+" partida(s) siguen en localStorage aunque hay IndexedDB (la mudanza falló): "+rep.errores.slice(0,3).join(" · "));
      if(pct>=80) f.push("localStorage al "+pct+"% "+(rep.bd?"(revisa qué más se guarda ahí)":"y sin IndexedDB: descarga y borra las partidas viejas"));
      if(PARTIDAS.ultimo&&!PARTIDAS.ultimo.ok) f.push("el último guardado de esta sesión falló: "+(PARTIDAS.ultimo.err||"?"));
      if(E&&E._slot&&PARTIDAS.ultimo&&PARTIDAS.ultimo.ok&&PARTIDAS.ultimo.id===E._slot&&!rep.conDatos.has(E._slot)) f.push("la partida abierta dice que se guardó pero no aparece entre las guardadas");
      const det=[rep.total+" en la lista", rep.bd?(rep.enBD+" en IndexedDB"):"sin IndexedDB (todo en localStorage)", "localStorage "+pct+"%"];
      if(rep.movidas) det.push(rep.movidas+" mudada(s) a IndexedDB ahora");
      if(rep.recuperadas.length) det.push(rep.recuperadas.length+" rescatada(s) que no estaban en la lista");
      return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det.join(" · "));
    }});

  devDoctorRegistrar({id:"continuar_carga", area:"motor", asinc:true,
    n:"Continuar abre la copia más nueva, y una partida sin datos (o que no carga) lo dice en vez de quedarse muda",
    arreglo:"js/motor.js cargarPartida() lee con partidaLeer() (la copia más nueva) · js/partidas.js partidaRapidaInicio() · js/ui.js arranquePintarLista()/abrirPartidaDeLista()",
    fn:async function(){
      if(!E||!E.club) return _dok("sin partida abierta");
      if(typeof _hayStorageExterno==="function"&&_hayStorageExterno()) return _dok("guardado del entorno (window.storage): no se prueba acá");
      if(typeof guardarPendienteYa==="function") await guardarPendienteYa();
      const f=[], resp=_docRespaldoPartidas(), id="doctorC"+Date.now().toString(36), av=window.aviso, ne=window.normalizarEstado, dichos=[];
      const conBD=await _docBdConfiable(), apagPrev=PARTIDAS.apagada;
      PARTIDAS.apagada=!conBD;
      const base=JSON.parse(JSON.stringify(resp.E)); base._slot=id;
      const copia=(t,marca)=>Object.assign({},base,{_guardadoEn:t, _docMarca:marca});
      const durable=async est=>{ const txt=JSON.stringify(est);
        if(typeof bdEscribir==="function"&&_bdSoporta()&&await bdEscribir(id,{id:id,t:est._guardadoEn,club:est.club,anio:est.anio,txt:txt})) return "IndexedDB";
        _lsPoner(slotKey(id),txt); return "localStorage"; };
      let lugar="";
      try{
        window.aviso=function(t){ dichos.push(String(t)); };
        
        lugar=await durable(copia(1000,"vieja"));
        _lsPoner(LLAVE,JSON.stringify(copia(2000,"nueva")));
        let ok=false; try{ ok=await cargarPartida(id); }catch(e){ f.push("cargarPartida explotó: "+e.message); }
        if(!ok) f.push("cargarPartida no abre una partida que sí tiene datos ("+lugar+" + copia rápida)");
        else if(E._docMarca!=="nueva") f.push("Continuar abre la copia "+(E._docMarca||"?")+" de "+lugar+" aunque la copia rápida es más nueva");
        E=resp.E;
        
        lugar=await durable(copia(3000,"nueva"));
        _lsPoner(LLAVE,JSON.stringify(copia(1000,"vieja")));
        const lista=[{id:id, club:base.club, clubNombre:base.clubNombre, anio:base.anio, guardado:Date.now(), t:3000}];
        if(typeof partidaRapidaInicio==="function"){ const g=await partidaRapidaInicio(id,lista); if(g&&_selloDe(g)<3000) f.push("al abrir el juego toma la copia rápida vieja aunque la lista dice que hay una más nueva"); }
        ok=false; try{ ok=await cargarPartida(id); }catch(e){}
        if(!ok||E._docMarca!=="nueva") f.push("con la copia rápida vieja, Continuar no abre la nueva de "+lugar);
        E=resp.E;
        
        if(typeof partidaBorrarDatos==="function") await partidaBorrarDatos(id); else _lsQuitar(slotKey(id));
        _lsQuitar(LLAVE);
        let r=null; try{ r=await cargarPartida(id); }catch(e){ f.push("cargarPartida de una partida sin datos explota: "+e.message); }
        if(r) f.push("cargarPartida de una partida sin datos dice que cargó");
        E=resp.E;
        if(typeof arranquePintarLista==="function"){
          PARTIDAS.estado={sinDatos:[id], conDatos:new Set()};
          const cont=document.createElement("div"); cont._salir=function(){};
          arranquePintarLista(cont,lista);
          const b=cont.querySelector(".arranque-btn");
          if(!b||!b.classList.contains("arr-rota")) f.push("en la pantalla de inicio, una partida sin datos sale como botón normal (que no hace nada)");
        } else f.push("falta arranquePintarLista() (la lista de partidas del inicio)");
        
        await durable(copia(4000,"rompe"));
        window.normalizarEstado=function(){ throw new Error("prueba del doctor"); };
        dichos.length=0;
        let ok2=null;
        try{ ok2=(typeof abrirPartidaDeLista==="function")?await abrirPartidaDeLista(id):await cargarPartida(id); }
        catch(e){ f.push("abrir una partida que no carga revienta el botón (error sin atrapar: "+e.message+")"); }
        finally{ window.normalizarEstado=ne; }
        if(ok2) f.push("una partida que no carga se da por abierta");
        if(!dichos.some(t=>/no abre|no carga/i.test(t))) f.push("abrir una partida que no carga no le dice nada al jugador");
        if(E!==resp.E) f.push("una partida que no carga deja cambiada la partida abierta");
      } catch(e){ f.push("explotó: "+(e&&e.message||e)); }
      finally {
        window.aviso=av; window.normalizarEstado=ne;
        try{ if(typeof partidaBorrarDatos==="function") await partidaBorrarDatos(id); }catch(e){}
        _lsQuitar(slotKey(id));
        PARTIDAS.apagada=apagPrev;
        _docRestaurarPartidas(resp);
      }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("abre la copia más nueva ("+lugar+" o copia rápida), y una sin datos o que no carga lo dice"+(conBD?"":" · IndexedDB lenta o ausente acá: probado sobre localStorage"));
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"corner_salida", area:"interfaz", n:"El córner nunca deja el partido pegado (salida ✕, vigilante, y se puede apagar)",
    arreglo:"js/ui-partido.js minijuegoCorner() (bsalir, vigilante 6 s, try/catch → _cornerSalida) · cornerMinijuegoOn() en pasoEnVivo/mostrarAccion · Ajustes ▸ Pantalla",
    fn:function(){
      const f=[];
      if(typeof cornerMinijuegoOn!=="function") return _dmal("falta cornerMinijuegoOn(): el córner no se puede apagar");
      const src=(n)=>{ const fn=window[n]; return typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):""; };
      const mc=src("minijuegoCorner");
      if(!/_cornerSalida/.test(mc)) f.push("el córner no tiene salida de emergencia (_cornerSalida)");
      if(!/setTimeout\(function\(\)\{ if\(!box\._cornerFin\)/.test(mc.replace(/\s+/g," ").replace(/\s/g,""))&&!/_cornerFin\)\s*_cornerSalida/.test(mc)) f.push("sin vigilante: si la animación se corta el modal queda abierto");
      if(!/Que se juegue solo/.test(mc)) f.push("falta el botón para cerrar el córner");
      if(!/cornerMinijuegoOn/.test(src("pasoEnVivo")+src("_pasoTrasTramo")+src("cornerSeTiraSolo"))) f.push(    "con el minijuego apagado el partido igual se detiene en cada córner");
      
      if(E&&typeof mostrarAccion==="function"&&typeof P_ACTUAL!=="undefined"){
        const cfg=E.config?JSON.parse(JSON.stringify(E.config)):null, pPrev=P_ACTUAL, gu=window.guardar, pp=window.pintarPartido, rp=window.reanudarPronto;
        try{
          window.guardar=function(){}; window.pintarPartido=function(){}; window.reanudarPronto=function(){};
          E.config=E.config||{}; E.config.cornerMini=false;
          const part=(typeof proximoPartido==="function")?proximoPartido():null;
          if(part){
            P_ACTUAL=iniciarPartido(part,"dirigir");
            mostrarAccion({tipo:"corner",aFavor:true});
            if(document.querySelector("#capa-modal .modal")) f.push("con el minijuego apagado igual se abre la escena del córner");
          }
        } catch(e){ f.push("explotó: "+e.message); }
        finally { cerrarModal(); P_ACTUAL=pPrev; E.config=cfg||{}; window.guardar=gu; window.pintarPartido=pp; window.reanudarPronto=rp; }
      }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("✕ siempre, vigilante de 6 s, error atrapado y apagable");
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"tres_d_no_cambia_solo", area:"interfaz", n:"El 3D lento no se cambia solo a 2D: lo ofrece (y si falla, avisa)",
    arreglo:"js/arco-gl.js ofrecerAliviar3D() en el vigilante de arcoGLMontar · js/cancha3d.js vigilar() + aviso en el catch de cuadro()",
    fn:function(){
      const f=[], src=(n)=>{ const fn=window[n]; return typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):""; };
      if(typeof ofrecerAliviar3D!=="function") return _dmal("falta ofrecerAliviar3D(): el 3D se apagaría solo");
      const ag=src("arcoGLMontar").replace(/\s+/g," ");
      if(/\{ ?_glApagarPorLento\(est\); ?return; ?\}/.test(ag)) f.push("el balón parado 3D se apaga solo cuando va lento (sin preguntar)");
      if(ag&&!/ofrecerAliviar3D/.test(ag)) f.push("el balón parado 3D no ofrece pasar al dibujo");
      const c3=["montarCancha3D","_c3dCuadro","_c3dVigilar"].map(src).join("\n");   
      if(c3&&!/ofrecerAliviar3D/.test(c3)) f.push("la cancha 3D del partido no ofrece pasar al 2D cuando va lenta");
      if(c3&&!/aviso\(/.test(c3)) f.push("si la cancha 3D falla cae al 2D sin avisar");
      let prev=null; try{ prev=localStorage.getItem("futbolini_3d_nopreg"); localStorage.removeItem("futbolini_3d_nopreg"); }catch(e){}
      try{
        const h=document.createElement("div"); let acepto=0;
        const chip=ofrecerAliviar3D(h,"prueba",function(){ acepto++; });
        if(!chip) f.push("ofrecerAliviar3D no muestra nada");
        else { const b=chip.querySelector("button"); if(b) b.click(); if(acepto!==1||h.querySelector(".a3-ofrece")) f.push("«Pasar a 2D» no hace el cambio"); }
        const ch2=ofrecerAliviar3D(h,"prueba",function(){}); if(ch2){ const bs=ch2.querySelectorAll("button"); bs[bs.length-1].click(); }
        if(ofrecerAliviar3D(h,"prueba",function(){})) f.push("después de «Seguir así» vuelve a preguntar");
      } finally { try{ if(prev==null) localStorage.removeItem("futbolini_3d_nopreg"); else localStorage.setItem("futbolini_3d_nopreg",prev); }catch(e){} }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("lento → se ofrece pasar a 2D (no se cambia solo); «Seguir así» no vuelve a preguntar; error → aviso");
    }});
}


if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"charla_grupal_mide", area:"motor", n:"Hablar con todo el plantel cuenta lo que de verdad cambió (y apoyar puede sonar vacío)",
    arreglo:"js/ui.js charlaGrupal() mide moral+forma antes/después; lejos() = fuera de los 18 citados (pretemporada) · charlaGrupalTxt() sin ceros",
    fn:function(){
      if(!E||!E.plantel||typeof charlaGrupal!=="function") return _dok("sin partida");
      const f=[], snap=clonarPartida(E), gu=window.guardar, av=window.aviso;
      try{
        window.guardar=function(){}; window.aviso=function(){};
        const vivos=E.plantel.filter(j=>!j.vendido&&!j.cedido);
        if(vivos.length<4) return _dok("plantel chico");
        vivos.forEach((j,i)=>{ j.moral=i%3===0?100:(i%3===1?40:65); j.forma=70; j.minutosTemporada=i%4===0?0:900; });
        if(E.flags) Object.keys(E.flags).filter(k=>/^charlaGrupal_|^charla_/.test(k)).forEach(k=>delete E.flags[k]);
        vivos.forEach(j=>{ delete j._charlaIdx; delete j._charlaAnio; });
        const antes=vivos.map(j=>(j.moral||0)+(j.forma||0));
        const r=charlaGrupal("banco")||{};
        let sube=0,baja=0,igual=0; vivos.forEach((j,i)=>{ const d=Math.round((j.moral+j.forma)-antes[i]); if(d>0) sube++; else if(d<0) baja++; else igual++; });
        if(r.sube!==sube||r.baja!==baja) f.push("el aviso dice "+r.sube+" bien / "+r.baja+" mal, pero cambiaron "+sube+" para arriba / "+baja+" para abajo");
        if(!baja) f.push("apoyar a todos nunca le cae mal a nadie (ni al que no juega): siempre «0 lo sintieron»");
        const tx=typeof charlaGrupalTxt==="function"?charlaGrupalTxt(r):"";
        if(/(^|\D)0 /.test(tx)) f.push("el texto muestra un cero que parece error: «"+tx+"»");
        
        restaurarPartida(snap); window.guardar=function(){}; window.aviso=function(){};
        if(E.flags) Object.keys(E.flags).filter(k=>/^charlaGrupal_/.test(k)).forEach(k=>delete E.flags[k]);
        E.plantel.forEach(j=>{ j.minutosTemporada=0; j.moral=70; delete j._charlaIdx; delete j._charlaAnio; });
        const r0=charlaGrupal("banco")||{}, t0=charlaGrupalTxt(r0);
        if(!r0.baja&&E.plantel.filter(j=>!j.vendido&&!j.cedido).length>18) f.push("en pretemporada apoyar a todos sigue diciendo que a nadie le sonó vacío: «"+t0+"»");
        if(/(^|\D)0 /.test(t0)) f.push("pretemporada: el texto muestra un cero que parece error: «"+t0+"»");
      } catch(e){ f.push("explotó: "+e.message); }
      finally { window.guardar=gu; window.aviso=av; restaurarPartida(snap); }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("cuenta lo que cambió de verdad; al que no juega el apoyo le suena vacío");
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"vida_patrimonio_visible", area:"interfaz", n:"Vida: el patrimonio se ve (panel, resumen de arriba y salto sin quedar bajo la barra)",
    arreglo:"js/vida-real.js panelPatrimonio() · js/vida-hoy.js chip 💎 de Tu vida hoy · css/pulido.css #vista section.panel{scroll-margin-top}",
    fn:function(){
      if(!E||!E.perfil) return _dok("sin partida");
      const f=[], secPrev=SEC;
      try{
        SEC="vida"; render();
        const v=document.getElementById("vista");
        const pan=[...v.querySelectorAll("section.panel")].find(p=>/Patrimonio/.test((p.querySelector(".cab")||{}).textContent||""));
        if(!pan) f.push("no hay panel de Patrimonio en Vida");
        else {
          if(!/Patrimonio total/.test(pan.textContent)) f.push("el panel no muestra el patrimonio total");
          const mt=parseFloat(getComputedStyle(pan).scrollMarginTop)||0, bar=document.querySelector(".barra,#barra,header");
          const alto=bar?bar.getBoundingClientRect().height:0;
          if(alto>0&&mt<alto-2) f.push("al saltar a Patrimonio la cabecera queda bajo la barra fija ("+Math.round(mt)+" px de margen, barra de "+Math.round(alto)+")");
        }
        const hoy=v.querySelector(".vida-hoy");
        if(hoy&&!/patrimonio/i.test((hoy.querySelector(".vh-chips")||{}).textContent||"")) f.push("«Tu vida hoy» no dice tu patrimonio (solo el bolsillo)");
        if(hoy&&!/Patrimonio/.test((hoy.querySelector(".vh-nav")||{}).textContent||"")) f.push("los accesos de Vida no llevan a Patrimonio");
      } catch(e){ f.push("explotó: "+e.message); }
      finally { SEC=secPrev; try{ render(); }catch(e){} }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("panel, resumen 💎 y salto visibles");
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"anfp_no_se_fuga", area:"contenido", n:"El Consejo de Presidentes y la TV de la ANFP no le llegan a quien no vota (Segunda, AFA, 1925)",
    arreglo:"js/data-caza-97.js decisionCabeEnClub() (bloque Segunda) · js/data-proc.js generarDecisionProc/sembrarDecisionProcDeCategoria pasan el filtro",
    fn:function(){
      if(!E||typeof decisionCabeEnClub!=="function"||typeof DEC_PROC==="undefined") return _dok("sin partida");
      const f=[], snap=clonarPartida(E), gu=window.guardar;
      const fuga=(eti,blob)=>{ const b=String(blob).toLowerCase();
        if(eti==="seg"&&/consejo de presidentes|reparto de (la )?tv|contrato de (la )?televisi|derechos de (la )?transmisi/.test(b)) return true;
        if(eti!=="seg"&&/quil[ií]n|\banfp\b/.test(b)) return true; return false; };
      try{
        window.guardar=function(){};
        [["CLC",2026,{categoria:"C"},"seg"],["RIV",2026,{categoria:"ARG"},"afa"],["CC",1925,null,"1925"]].forEach(c=>{
          try{ E=null; nuevaPartida(c[0],c[1],"historico",c[2]||undefined); }catch(e){ return; }
          if(!E) return;
          const malas=decisionesDisponibles().filter(d=>fuga(c[3],JSON.stringify(d))).map(d=>d.id);
          if(malas.length) f.push(c[0]+" "+c[1]+": cartas de la ANFP que no le tocan: "+malas.slice(0,4).join(", "));
          let n=0; for(let i=0;i<120;i++){ const d=generarDecisionProc(); if(d&&fuga(c[3],JSON.stringify(d))){ n++; if(n===1) f.push(c[0]+" "+c[1]+": evento generado «"+(d.t||"?")+"» no le toca"); } }
        });
      } catch(e){ f.push("explotó: "+e.message); }
      finally { window.guardar=gu; restaurarPartida(snap); }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("Segunda, AFA y 1925 sin Consejo de Presidentes ni TV de la ANFP (120 eventos generados por caso)");
    }});
}




if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"cancha3d_fisica_rinde", area:"interfaz", n:"Cancha 3D: remates con física, arquero que ataja y escena que se reusa y dibuja barato",
    arreglo:"js/cancha.js _cvDecidir/_cvJuego (zFin, afuera, saque, atajada) · js/cancha3d.js montarCancha3D (reuso), _c3dPiezas (instanciado), _c3dSincronizar (arquero)",
    fn:function(){
      const f=[], det=[];
      if(typeof _cvNuevoEstado!=="function"||typeof _cvDecidir!=="function") return _dmal("falta la simulación de cancha.js");
      
      let al=0, afu=0, malosAl=0, malosAf=0, saque=0, retenida=0, rapidos=0;
      for(let n=0;n<160;n++){
        const st=_cvNuevoEstado(null), del=st.jug.findIndex(p=>p.mio&&p.rol==="fwd");
        st.jug[del].x=0.86; st.jug[del].y=0.5; st.own=del; st.ball.x=0.87; st.ball.y=0.5;
        
        if(typeof cvOrdenar==="function") cvOrdenar(st,Math.random()<0.4?"afuera":"atajada",true,{});
        _cvDecidir(st,null);
        const q=st.pase; if(!q||!q.tiro){ f.push("forzando un remate no sale tiro"); break; }
        const altoM=(q.zFin||0)*11, ladoM=Math.abs(q.y1-0.5)*68;
        if(q.afuera){ afu++; if(altoM<=2.44&&ladoM<=3.66) malosAf++; }
        else { al++; if(altoM>2.3||ladoM>3.66) malosAl++; }
        if(q.dur<0.4) rapidos++;
        for(let i=0;i<120&&(st.pase||st.saque);i++) _cvStep(null,0.02,st);
        if(q.afuera&&(st.ultimaSalida==="arco"||st.ultimaSalida==="corner")) saque++;   
        if(!q.afuera&&(st.ultimoRemate==="atajada"||st.ultimoRemate==="rechazo"||(st.own>=0&&st.jug[st.own].rol==="gk"))) retenida++;
      }
      if(rapidos) f.push(rapidos+" remate(s) llegan en menos de 0,4 s: el arquero no alcanza ni a moverse");
      if(malosAl) f.push(malosAl+" remate(s) «al arco» van por arriba del travesaño o fuera de los palos");
      if(malosAf) f.push(malosAf+" remate(s) «afuera» entran por el arco (no van ni al lado ni por arriba)");
      if(afu&&saque<afu*0.9) f.push("después de un remate afuera no hay saque de arco ("+saque+" de "+afu+")");
      if(al&&retenida<al*0.9) f.push("el arquero no ataja ni rechaza los tiros al arco ("+retenida+" de "+al+")");
      det.push(al+" al arco · "+afu+" afuera · "+saque+" saques de arco");
      
      if(typeof THREE!=="undefined"&&typeof cancha3dSoportado==="function"&&cancha3dSoportado()&&typeof montarCancha3D==="function"&&E){
        const host=document.createElement("div"); host.style.cssText="position:fixed;left:-9999px;top:0;width:480px;height:270px"; document.body.appendChild(host);
        const prevEst=C3D.est, stPrev=(typeof _cvSt!=="undefined")?_cvSt:null, P={part:{local:true,rivalId:"UCH"}, gl:0, gv:0, min:10};
        try{
          if(prevEst) C3D.est=null;
          const est=montarCancha3D(host,P);
          if(!est){ f.push("montarCancha3D no arma la escena con WebGL disponible"); }
          else {
            const n0=C3D.montajes;
            const host2=document.createElement("div"); host2.style.cssText=host.style.cssText; document.body.appendChild(host2);
            montarCancha3D(host2,P);
            if(typeof C3D.montajes!=="number"||C3D.montajes!==n0) f.push("repintar el partido rearma la escena 3D entera (debería reusarse)");
            if(est.canvas.parentNode!==host2) f.push("al repintar, el 3D no se muda al contenedor nuevo");
            est.renderer.info.reset(); est.renderer.render(est.scene,est.camGL);
            const calls=est.renderer.info.render.calls; det.push(calls+" llamadas de dibujo");
            if(calls>70) f.push("la cancha 3D hace "+calls+" llamadas de dibujo por cuadro (tope 70): algo dejó de estar instanciado");
            
            const S=_cvSt, gi=S.jug.findIndex(p=>!p.mio&&p.rol==="gk"), g=S.jug[gi];
            S.pase={x0:0.8,y0:0.5,x1:0.985,y1:0.54,t:0.3,dur:0.6,to:gi,tiro:true,zFin:0.1}; g._dive=0.8;
            _c3dSincronizar(est,0.016);
            const m=new THREE.Matrix4(), q=new THREE.Quaternion(), pos=new THREE.Vector3(), sc=new THREE.Vector3();
            est.piezas.torso.getMatrixAt(gi,m); m.decompose(pos,q,sc);
            const inclinado=Math.abs(new THREE.Euler().setFromQuaternion(q,"YXZ").z)>0.4;
            if(!inclinado) f.push("con el remate encima el arquero no se tira (queda parado: «se congela»)");
            S.pase=null; g._dive=0; S.own=gi; S.atajada={gk:gi,t:1,z:0.1};
            _c3dSincronizar(est,0.016);
            if(est.bola.position.y<0.6) f.push("el arquero ataja pero la pelota queda en el pasto, no en sus manos");
            host2.remove();
          }
        } catch(e){ f.push("el 3D explotó: "+e.message); }
        finally {
          
          if(C3D.est!==prevEst) detenerCancha3D();
          host.remove(); _cvSt=stPrev; C3D.est=prevEst;
          if(prevEst&&prevEst.canvas.isConnected&&!prevEst.raf){ prevEst.ultT=performance.now(); prevEst.raf=requestAnimationFrame(t=>_c3dCuadro(prevEst,t)); }
        }
      } else det.push("sin WebGL o three.js acá: solo se revisó la simulación");
      return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det.join(" · "));
    }});
}



if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"barra_potencia", area:"interfaz", n:"Balón parado: mantener Espacio carga la barra de potencia y soltar patea con esa potencia",
    arreglo:"js/arco3d.js _a3Teclado (Espacio → _a3CargaEmpieza) + keyup _a3CargaSuelta · efectoConPotencia · CSS .a3-pot",
    fn:function(){
      const f=[];
      if(typeof _a3CargaEmpieza!=="function"||typeof _a3CargaSuelta!=="function") return _dmal("falta la carga con Espacio (_a3CargaEmpieza/_a3CargaSuelta)");
      const src=(typeof _docFuente==="function")?_docFuente(_a3Teclado):String(_a3Teclado);
      if(!/_a3CargaEmpieza/.test(src)) f.push("Espacio patea al tiro en vez de cargar la potencia");
      if(typeof efectoConPotencia!=="function") f.push("falta efectoConPotencia");
      else {
        if(efectoConPotencia({},0.15).efecto!=="colocado") f.push("un toque corto no sale colocado");
        if(efectoConPotencia({},0.75).efecto!=="potente") f.push("cargar a 3/4 no sale potente");
        if(!efectoConPotencia({},0.97).pasado) f.push("cargar a tope no eleva el tiro (no hay riesgo en pasarse)");
      }
      if(!document._a3Teclado) f.push("el teclado del balón parado no está escuchando");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("toque = colocado · ¾ = potente · a tope = se eleva; en el celu, la velocidad del dedo");
    }});
}




if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"tabla_forma_propia", area:"interfaz", n:"Tablas: tu club tiene su forma y sus resultados como todos (también en la Segunda)",
    arreglo:"js/calendario-sofa.js _csPartidosEquipo (filtro de fase y fxRonda)",
    fn:function(){
      if(!E||!E.mundo||!E.mundo.ligas||typeof _csForma!=="function"||typeof _csLigaDe!=="function") return _dok("sin mundo de ligas en esta época");
      const key=_csLigaDe(E.club); if(!key) return _dok("tu liga no está en el mundo de esta época");
      const jugados=(E.calendario||[]).filter(p=>p&&p.tipo==="liga"&&p.jugado&&!(p.fase&&/liguilla|playoff|final|semi|cuartos|octavos/i.test(p.fase))).length;
      if(!jugados) return _dok("todavía no juegas partidos de liga");
      const f=_csForma(E.club);
      if(!f.length) return _dmal("jugaste "+jugados+" partido(s) de liga y tu club sale sin forma en la tabla");
      return _dok("tu forma: "+f.join(" ")+" ("+jugados+" jugados)");
    }});
}




function devFisicaCancha(seg){
  const st=_cvNuevoEstado(null), dt=1/30, N=Math.round(30*(seg||120));
  const m={pases:0,botes:0,maxZ:0,maxJug:0,maxBola:0,teleport:0,nan:0,muerta:0,salidas:0};
  let prevB={x:st.ball.x,y:st.ball.y}, prevSaque=null, run=0, prevPase=null; const pos=st.jug.map(p=>({x:p.x,y:p.y}));
  for(let i=0;i<N;i++){
    _cvStep(null,dt,st);
    const b=st.ball, reanudo=prevSaque&&!st.saque; if(st.saque&&st.saque!==prevSaque) m.salidas++; prevSaque=st.saque;
    if(st.pase&&st.pase!==prevPase) m.pases++; prevPase=st.pase;
    if(![b.x,b.y,b.z].every(isFinite)){ m.nan++; break; }
    m.maxZ=Math.max(m.maxZ,b.z*11);
    const vb=Math.hypot((b.x-prevB.x)*105,(b.y-prevB.y)*68)/dt; prevB={x:b.x,y:b.y};
    if(!st.saque&&!reanudo&&!st.seq){ m.maxBola=Math.max(m.maxBola,vb); if(vb>45) m.teleport++; }
    st.jug.forEach((p,k)=>{ const v=Math.hypot((p.x-pos[k].x)*105,(p.y-pos[k].y)*68)/dt; if(!st.saque&&!reanudo) m.maxJug=Math.max(m.maxJug,v); pos[k]={x:p.x,y:p.y}; });
    const libre=st.own<0&&!st.saque, quieta=Math.hypot(b.vx||0,b.vy||0)<0.3;
    if(libre&&quieta&&!(st.persigue&&st.persigue.length)){ run++; m.muerta=Math.max(m.muerta,run*dt); } else run=0;
  }
  m.botes=st.botes||0;
  return m;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"fisica_partido", area:"motor", n:"Física de la cancha: velocidades humanas, pelota que vuela, pica y rueda, sin teletransportes",
    arreglo:"js/cancha.js CV_FIS, _cvFisicaPelota, _cvPasar (patada raso/elevada), _cvControlar, _cvSalida · js/pelota-parada.js _cvSaquePaso, _cvMover (m/s), con dueño: tope 12 m/s al traer la pelota",
    fn:function(){
      if(typeof _cvNuevoEstado!=="function"||typeof _cvStep!=="function") return _dmal("falta la simulación de cancha.js");
      const m=devFisicaCancha(360), f=[];   
      if(m.nan) f.push("la simulación se rompe (números NaN)");
      if(m.maxJug>9.8) f.push("un jugador corre a "+m.maxJug.toFixed(1)+" m/s (un velocista de fútbol llega a ~9)");
      if(m.teleport) f.push("la pelota se teletransporta "+m.teleport+" vez/veces (más de 45 m/s de un cuadro a otro)");
      if(m.maxBola>36) f.push("la pelota va a "+m.maxBola.toFixed(1)+" m/s (un remate fuerte ronda 30)");
      if(m.botes<4) f.push("en 6 minutos la pelota casi no pica ("+m.botes+" botes): no hay balones por arriba o no cae con gravedad");
      if(m.muerta>3) f.push("la pelota queda muerta "+m.muerta.toFixed(1)+" s sin que nadie la vaya a buscar");
      if(m.pases<90) f.push("en 6 minutos hay solo "+m.pases+" pases/remates: el juego se traba");
      const txt="6 min: "+m.pases+" pases · "+m.botes+" botes · alto máx "+m.maxZ.toFixed(1)+" m · jugador máx "+m.maxJug.toFixed(1)+" m/s · pelota máx "+m.maxBola.toFixed(1)+" m/s · "+m.salidas+" salidas";
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }});
}


function _docBp3dEnvuelto(n){
  let f=typeof window!=="undefined"?window[n]:null;
  for(let i=0;f&&i<6;i++){ if(f._bp3d) return f; f=f._orig; }
  return null;
}
function devBp3dLey(N){
  N=N||400;
  const P={iner:{}}, ARQ={n:"arq",nivel:72}, pat={n:"pat",nivel:72,rasgos:[]}, Z=BP3D.ARCO.z, m={pen:0,penN:0,bajo:0,alto:0,cor:0,corN:0};
  for(let i=0;i<N;i++){
    const jp={tipo:"penal",P:P,ARQ:ARQ,pat:pat,bola:{x:0,z:Z-11,lado:1},mira:{x:(Math.random()*2-1)*3.3,y:0.15+Math.random()*2.1}};
    const o=_bpResolver(jp,"colocado"); m.penN++; if(o.res==="gol") m.pen++;
    
    const tb={x:0,z:Z-20,lado:1}, mb={tipo:"tl",P:P,ARQ:ARQ,pat:pat,bola:tb,mira:{x:0.4+Math.random()*0.4,y:0.5+Math.random()*0.4}};
    if(_bpResolver(mb,"colocado").res==="barrera") m.bajo++;
    const ma={tipo:"tl",P:P,ARQ:ARQ,pat:pat,bola:tb,mira:{x:0.4+Math.random()*0.4,y:2.15+Math.random()*0.15}};
    if(_bpResolver(ma,"colocado").res==="barrera") m.alto++;
    const jc={tipo:"corner",P:P,ARQ:ARQ,pat:pat,cabeceador:pat,bola:{x:33.6,z:Z-0.6,lado:1},mira:{x:(Math.random()*2-1)*4,z:Z-6-Math.random()*6}};
    const c=_bpResolver(jc,"colocado"); m.corN++; if(c.res==="gol") m.cor++;
  }
  return m;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"bp3d_misma_ley", area:"interfaz", n:"Penal, tiro libre y córner en la cancha 3D: misma ley que el minijuego, mira orientada, barrera física, sin jugadas dobles",
    arreglo:"js/bp3d.js (bp3dALegado, _bpResolver, _bpVuelo, envolver: BP3D.activo.P===P) · js/ui-partido.js pasoEnVivo (el reloj espera con BP3D.activo)",
    fn:function(){
      if(typeof BP3D==="undefined"||typeof _bpResolver!=="function") return _dmal("falta js/bp3d.js en index.html");
      const f=[];
      ["minijuegoPenal","minijuegoTiroLibre","minijuegoCorner"].forEach(n=>{ const w=_docBp3dEnvuelto(n);
        if(!w) f.push(n+" no pasa por la cancha 3D (falta el envoltorio de bp3d.js)");
        else if(String(w).indexOf("BP3D.activo.P===P")<0) f.push(n+": un repintado durante la jugada abre otra encima (el gol contaba doble)"); });
      
      if(typeof _bpCerrar==="function"){ const sc=String(_bpCerrar), iT=sc.indexOf('onRes!=="function"){'), iR=sc.indexOf("reanudarPronto");
        if(iT<0||iR<0||iR<iT) f.push("_bpCerrar reanuda el partido también en la tanda: se patean dos penales seguidos"); }
      if(typeof pasoEnVivo==="function"&&String(pasoEnVivo).indexOf("BP3D.activo")<0) f.push("pasoEnVivo no espera al balón parado 3D: el reloj corre mientras pateas");
      
      const zi=penZona(bp3dALegado(2.8,0.6).x,bp3dALegado(2.8,0.6).y), zd=penZona(bp3dALegado(-2.8,0.6).x,bp3dALegado(-2.8,0.6).y), zc=penZona(bp3dALegado(0,1.9).x,bp3dALegado(0,1.9).y);
      if(zi.tercio!=="izq"||zd.tercio!=="der"||zc.tercio!=="centro"||zc.alt!=="alto") f.push("la mira está dada vuelta: izquierda 3D → "+zi.tercio+", derecha → "+zd.tercio+", centro alto → "+zc.tercio+"/"+zc.alt);
      const ida=bp3dDesdeLegado(bp3dALegado(1.7,1.1).x,bp3dALegado(1.7,1.1).y);
      if(Math.abs(ida.x-1.7)>0.01||Math.abs(ida.y-1.1)>0.01) f.push("bp3dDesdeLegado no deshace bp3dALegado");
      const m=devBp3dLey(400), pen=m.pen/m.penN, cor=m.cor/m.corN;
      if(pen<0.55||pen>0.93) f.push("penales 3D: "+Math.round(pen*100)+"% de gol (la ley de siempre da ~70–85%)");
      if(m.bajo<360) f.push("un tiro libre rasante al medio pasa la barrera "+(400-m.bajo)+"/400 veces");
      if(m.alto>40) f.push("un tiro libre por arriba de la barrera (2,2 m) la pega "+m.alto+"/400 veces: la barrera no usa la parábola");
      if(cor>0.35) f.push("córner 3D: "+Math.round(cor*100)+"% de gol (cornerResolver da ~3–15%, como el fútbol real)");
      const txt="penal "+Math.round(pen*100)+"% gol · TL rasante "+m.bajo+"/400 a la barrera, por arriba "+m.alto+"/400 · córner "+Math.round(cor*100)+"% gol";
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }});
}


function devAccionesCancha(seg){
  const st=_cvNuevoEstado(null), dt=1/30, N=Math.round(30*(seg||360)), vistos=new Set(), n={};
  for(let i=0;i<N;i++){ _cvStep(null,dt,st);
    st.jug.forEach(p=>{ if(p._acc&&!vistos.has(p._acc)){ vistos.add(p._acc); n[p._acc.tipo]=(n[p._acc.tipo]||0)+1; } }); }
  return n;
}
function _docTiposAccion(){
  const src=[_cvPasar,_cvDecidir,_cvControlar,_cvCabezazo,_cvDividida,_cvQuite].filter(f=>typeof f==="function").map(String).join("\n");
  const t=new Set(); src.replace(/_cvAccion\([^,]+,\s*"([a-z]+)"/g,(m,k)=>t.add(k));
  const c=String(_cvControlar).match(/"(atrapa|control|muslo|pecho|cabeza)"/g)||[]; c.forEach(k=>t.add(k.replace(/"/g,"")));
  String(_cvPasar).replace(/"(centro|patada)"/g,(m,k)=>t.add(k));
  return [...t];
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"acciones_cancha", area:"motor", n:"Toques con movimiento: cabezazos, pecho, divididas y quites en cantidades reales, y un gesto 3D para cada uno",
    arreglo:"js/cancha.js _cvAccion, _cvControlar (pie/muslo/pecho), _cvCabezazo, _cvDividida, _cvQuite · js/cancha3d.js C3D_ACCIONES, _c3dGesto",
    fn:function(){ return _dazar(function(){
      if(typeof _cvAccion!=="function"||typeof _cvCabezazo!=="function") return _dmal("faltan las acciones en cancha.js (_cvAccion/_cvCabezazo)");
      
      const n=devAccionesCancha(1080), f=[], g=k=>n[k]||0;
      const aire=g("cabeza"), pecho=g("pecho")+g("muslo"), suelo=g("dividida")+g("entrada"), rem=g("remate"), pases=g("patada")+g("centro");
      if(aire<9) f.push("en 18 minutos hay "+aire+" cabezazos (en la realidad ~20): los balones largos no llegan a la cabeza");
      if(pecho<6) f.push("en 18 minutos casi nadie la para con el pecho o el muslo ("+pecho+")");
      if(suelo<9) f.push("en 18 minutos hay "+suelo+" divididas/quites: nadie disputa la pelota");
      if(suelo>135) f.push("en 18 minutos hay "+suelo+" divididas/quites: parece rugby");
      if(rem>42) f.push("en 18 minutos hay "+rem+" remates (en la realidad 3–6): ritmo de futbolito");
      if(pases<120) f.push("en 18 minutos hay solo "+pases+" pases");
      if(typeof C3D_ACCIONES!=="undefined"){
        const sin=_docTiposAccion().filter(k=>!C3D_ACCIONES[k]);
        if(sin.length) f.push("acciones sin gesto en la cancha 3D (se verían como si nada): "+sin.join(", "));
      }
      if(typeof _c3dClave==="function"&&/JSON\.parse|JSON\.stringify/.test(String(_c3dClave))) f.push("_c3dClave copia con JSON en cada cuadro: en el compu papa traba");
      const txt="18 min: "+pases+" pases · "+aire+" cabezazos · "+pecho+" pecho/muslo · "+suelo+" divididas/quites · "+rem+" remates";
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }); }});
  
  devDoctorRegistrar({id:"medidor_potencia", area:"interfaz", n:"Balón parado 3D: la potencia es una línea que va y viene (verde bien, roja muy fuerte)",
    arreglo:"js/bp3d.js medidorPotencia, medidorValor, medidorPeriodo, MEDIDOR_ZONAS · bp3dJugar (Espacio/click paran la línea)",
    fn:function(){
      if(typeof medidorValor!=="function"||typeof medidorZona!=="function") return _dmal("falta el medidor en js/bp3d.js");
      const f=[], T=medidorPeriodo(70,false); let mn=1,mx=0,salto=0,prev=null;
      for(let t=0;t<=T*1.5;t+=T/200){ const v=medidorValor(t,T); mn=Math.min(mn,v); mx=Math.max(mx,v); if(prev!=null) salto=Math.max(salto,Math.abs(v-prev)); prev=v; }
      if(mn>0.02||mx<0.98) f.push("la línea no recorre toda la barra ("+mn.toFixed(2)+"–"+mx.toFixed(2)+")");
      if(salto>0.05) f.push("la línea salta en vez de moverse ("+salto.toFixed(2)+" de un paso al otro)");
      if(!(medidorPeriodo(85,false)>medidorPeriodo(60,false))) f.push("el buen pateador no tiene la línea más lenta");
      if(!(medidorPeriodo(70,true)<medidorPeriodo(70,false))) f.push("la presión (tanda, final) no acelera la línea");
      const z=[0.15,0.45,0.8,0.97].map(v=>medidorZona(v).k).join(",");
      if(z!=="flojo,bien,fuerte,bestia") f.push("las zonas no calzan: "+z+" (gris flojo, verde bien, amarillo fuerte, rojo a lo bestia)");
      if(typeof bp3dJugar==="function"){ const s=String(bp3dJugar); if(s.indexOf("medidorPotencia")<0) f.push("el balón parado 3D no usa la línea de potencia"); if(/A3_CARGA_MS/.test(s)) f.push("el balón parado 3D sigue con la barra que se carga apretando"); }
      if(typeof _bpResolver==="function"&&String(_bpResolver).indexOf("jug.pot")<0) f.push("la potencia no cambia el resultado del córner (flojo/a lo bestia)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("línea de ida y vuelta en "+T.toFixed(1)+" s (nivel 70) · zonas "+z);
    }});
}

function devBp3dJugadaSigue(N){
  N=N||60;
  const Z=BP3D.ARCO.z, out={n:0,gol:0,colgada:0,nan:0,tiempos:[],fines:{}};
  const pat=(S,v)=>_cvPatear(S,v[0],v[1],v[2]);
  const enArco=(S,x,y)=>{ S.ball.x=_bpSX(Z); S.ball.y=_bpSY(x); S.ball.z=y/11; };
  const casos=[
    ["penal",(S)=>{ enArco(S,2,0.8); pat(S,[-_bpRnd(4,9),_bpRnd(2,7),_bpRnd(0.5,3)]); S.ultToque=false; }],
    ["penal",(S,idx)=>{ enArco(S,3.66,1); pat(S,[-_bpRnd(6,11),-_bpRnd(1,5),_bpRnd(0.5,3)]); S.ultToque=true; S.noToca=idx.pat; }],
    ["tl",(S)=>{ S.ball.x=_bpSX(Z-11); S.ball.y=_bpSY(2); S.ball.z=0.15; pat(S,[-_bpRnd(5,10),_bpRnd(-5,5),_bpRnd(1,4)]); S.ultToque=false; }],
    ["corner",(S)=>{ S.ball.x=_bpSX(Z-8); S.ball.y=_bpSY(0); S.ball.z=0.17; pat(S,[-_bpRnd(11,17),_bpRnd(-6,6),_bpRnd(5,9)]); S.ultToque=false; }]];
  casos.forEach(([tipo,armar])=>{
    for(let r=0;r<N;r++){
      const S=_cvNuevoEstado(null);
      const bola=tipo==="corner"?{x:33.6,z:Z-0.6,lado:1,gkX:0}:(tipo==="tl"?{x:4,z:Z-20,lado:1,gkX:-1.8}:{x:0,z:Z-11,lado:1,gkX:0});
      const idx=_bpAcomodar(S,tipo,bola), jug={S:S,idx:idx,tipo:tipo};
      armar(S,idx); _bpVivoIniciar(jug);
      let res=null, t=0;
      for(let k=0;k<30*14&&!res;k++){ res=_bpVivoPaso(jug.vivo,S,1/30); t+=1/30; if(![S.ball.x,S.ball.y,S.ball.z].every(isFinite)){ out.nan++; break; } }
      out.n++; if(!res) out.colgada++; else { out.fines[res]=(out.fines[res]||0)+1; if(res==="gol") out.gol++; }
      out.tiempos.push(t);
    }
  });
  out.tiempos.sort((a,b)=>a-b);
  return out;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"bp3d_corner_no_afuera", area:"interfaz", n:"Córner 3D: el centro va donde apuntas (no se va afuera solo) y la mira no se mueve camino al botón",
    arreglo:"js/bp3d.js _bpResolver (córner: afuera solo a lo bestia o fuera del área) · bp3dJugar (click fija la mira; pasar el mouse mueve solo la mira fantasma)",
    fn:function(){
      if(typeof _bpResolver!=="function") return _dmal("falta js/bp3d.js");
      const f=[], Z=BP3D.ARCO.z, P={iner:{}}, ARQ={n:"arq",nivel:72}, pat={n:"pat",nivel:72,rasgos:[]};
      let afueraAzar=0, afueraBien=0; const N=600;
      for(let i=0;i<N;i++){
        const mira={x:(Math.random()*2-1)*12, y:1.8, z:Z-2-Math.random()*14};
        const j1={tipo:"corner",P:P,ARQ:ARQ,pat:pat,cabeceador:pat,bola:{x:33.6,z:Z-0.6,lado:1},mira:mira,pot:Math.random()};
        if(_bpResolver(j1,j1.pot>=0.6?"potente":"colocado").res==="afuera") afueraAzar++;
        const j2=Object.assign({},j1,{pot:0.3+Math.random()*0.3});
        if(_bpResolver(j2,"colocado").res==="afuera") afueraBien++;
      }
      if(afueraBien>0) f.push("con la línea en verde y apuntando al área, "+afueraBien+"/"+N+" centros se van afuera (el bug: siempre afuera)");
      if(afueraAzar>N*0.12) f.push("apuntando al área con cualquier potencia, "+afueraAzar+"/"+N+" se van afuera (solo debería pasar en rojo, ~8 %)");
      if(typeof bp3dJugar==="function"){ const s=String(bp3dJugar);
        if(!/pointermove[\s\S]{0,160}if\(apretado\)\s*apuntar\(ev\);\s*else[^;]*fantasma\(ev\)/.test(s)) f.push("pasar el mouse vuelve a mover la mira de verdad: al ir al botón ¡Cobrar! el centro se va al banderín");
        if(/Math\.abs\(m\.x\)>10\.5/.test(String(_bpResolver))) f.push("vuelve la regla vieja: un centro al segundo palo (|x|>10,5 m) cuenta como afuera"); }
      const txt="apuntando al área: "+afueraBien+"/"+N+" afuera en verde · "+afueraAzar+"/"+N+" con potencia al azar (solo el rojo)";
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }});
  devDoctorRegistrar({id:"bp3d_jugada_sigue", area:"motor", n:"Balón parado 3D: la jugada sigue hasta que la sacan (rebote, palo, barrera) y el gol de rebote es raro pero posible",
    arreglo:"js/bp3d.js _bpDesenlace, _bpVivoIniciar, _bpVivoPaso, BP3D_VIVO · js/cancha.js st.bpVivo, _cvBpGol, _cvSalida (golDentro), noToca",
    fn:function(){
      if(typeof _bpVivoPaso!=="function"||typeof _cvBpGol!=="function") return _dmal("falta la jugada viva (bp3d.js _bpVivoPaso / cancha.js _cvBpGol)");
      let m=devBp3dJugadaSigue(50); if(!m.gol) m=devBp3dJugadaSigue(250);   
      const f=[], med=m.tiempos[m.n>>1], tasa=m.gol/m.n;
      if(m.nan) f.push("la simulación se rompe (NaN) en "+m.nan+" jugadas");
      if(m.colgada) f.push(m.colgada+" jugadas no terminan nunca (quedan colgadas)");
      if(med>4.5) f.push("la segunda pelota tarda "+med.toFixed(1)+" s en resolverse (en la cancha, 2–4 s)");
      if(tasa>0.08) f.push("gol de rebote en "+Math.round(tasa*100)+" % de las segundas pelotas (tiene que ser raro: ~2–4 %)");
      if(m.gol===0) f.push("en "+m.n+" segundas pelotas nunca hubo gol de rebote: el autor pidió que sea posible");
      if(typeof _bpDesenlace==="function"&&!/gol\|\|jug\.opts\.tanda/.test(String(_bpDesenlace))) f.push("en la tanda habría rebote (reglamento: en la tanda no hay segunda pelota)");
      if(typeof _bpCerrar==="function"&&!/S\.bpVivo=null/.test(String(_bpCerrar))) f.push("_bpCerrar no apaga st.bpVivo: el partido podría hacer goles por la física");
      if(typeof _bpPatear==="function"&&String(_bpPatear).indexOf("Adelantar")<0) f.push("después de patear sigue «Que se juegue solo»: resolvería de nuevo lo que ya pateaste");
      const txt=m.n+" segundas pelotas: "+Object.keys(m.fines).map(k=>k+" "+m.fines[k]).join(" · ")+" · mediana "+med.toFixed(1)+" s · rebote-gol "+(tasa*100).toFixed(1)+" %";
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }});
}

function devRepeticionSintetica(conGol){
  
  const est={}, o=_c3dGestoVacio(), bola={position:{x:0,y:0.15,z:0}, quaternion:{x:0,y:0,z:0,w:1}};
  for(let k=0;k<6*60;k++){
    const t=k/60, off=_c3dFotoNueva(est,1/60); if(off<0) continue;
    bola.position.x=Math.sin(t)*2; bola.position.z=10+t*(conGol?8.5:6.5); bola.position.y=0.3;
    for(let i=0;i<22;i++){ o.x=i; o.z=i*2+t; o.yaw=t; _c3dGrabarJug(est.grab.buf,off,i,o); }
    _c3dGrabarBola(est.grab.buf,off,bola);
  }
  return est.grab;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"repeticion_gol", area:"interfaz", n:"Repetición del gol: solo goles, 3 cámaras en cámara lenta, con tiempo, el reloj espera y se puede saltar",
    arreglo:"js/cancha3d.js C3D_REP, _c3dFotoNueva/_c3dGrabarJug/_c3dGrabarBola (grabadora), _c3dGolEnGrabacion, _c3dRepPlan, c3dRepetir, _c3dRepPintar (reloj), _c3dRepFin (Saltar) · bp3d.js _bpTerminar",
    fn:function(){
      if(typeof _c3dRepPlan!=="function"||typeof _c3dFotoNueva!=="function") return _dmal("falta la repetición en js/cancha3d.js");
      const f=[], conGol=_c3dRepPlan(devRepeticionSintetica(true)), sinGol=_c3dRepPlan(devRepeticionSintetica(false));
      if(sinGol) f.push("hay repetición de una jugada sin gol (el autor: «si es gol, nomás repetición»)");
      if(!conGol) f.push("no encuentra el gol en la grabación: no habría repetición");
      else {
        if(conGol.plan.length<3) f.push("la repetición tiene "+conGol.plan.length+" cámara(s) (pedidas: 3)");
        if(conGol.plan.some(c=>!(c.vel<1))) f.push("alguna cámara no va en cámara lenta");
        if(conGol.total<7) f.push("la repetición dura "+conGol.total.toFixed(1)+" s: muy rápida («darle tiempo»)");
        if(conGol.total>26) f.push("la repetición dura "+conGol.total.toFixed(1)+" s: se hace eterna");
        if(Math.abs(conGol.gol.t-((52.5-10)/8.5))>0.1) f.push("el gol queda mal ubicado en la grabación ("+conGol.gol.t.toFixed(2)+" s)");
      }
      const sp=String(_c3dRepPintar||""), sf=String(_c3dRepFin||""), ss=String(_c3dSincronizar||"");
      if(!/_celHasta/.test(sp)) f.push("el reloj del partido no espera durante la repetición");
      if(!/_celHasta=Date\.now\(\)\+/.test(sf)) f.push("al terminar o saltar la repetición el reloj no se libera");
      if(!/_c3dFotoNueva/.test(ss)||!/S\.seq\.tipo==="gol"/.test(ss)) f.push("la cancha 3D no graba o no lanza la repetición después del gol del partido");
      if(typeof _bpTerminar==="function"&&String(_bpTerminar).indexOf("c3dRepetir")<0) f.push("el gol de un balón parado 3D no tiene repetición");
      
      if(typeof _c3dSacarModelo==="function"&&!/est\.rep\)\s*_c3dRepFin/.test(String(_c3dSacarModelo))) f.push("sacar el maniquí en medio de la repetición borra la grabación y la cancha 3D se cae al 2D");
      if(!/if\(!est\.grab\|\|!est\.grab\.buf\)/.test(sp)) f.push("la repetición no se protege si le falta la grabación (se cae la cancha 3D)");
      const txt=conGol?(conGol.plan.map(c=>c.n+" ×"+c.vel).join(" · ")+" · "+conGol.total.toFixed(1)+" s"):"";
      return f.length?_dmal(f.length+" problema(s)",f.concat(txt?[txt]:[])):_dok(txt);
    }});
}

function devSuavidadCarrera(){
  const o=_c3dGestoVacio(), prev=_c3dGestoVacio(), campos=g=>[g.lift,g.pitch,g.twist,g.pelvis||0].concat(g.legs.map(l=>[l.t,l.k,l.a,l.p]).flat(),g.arms.map(a=>[a.s,a.a,a.e]).flat());
  let salto=0, dondeV=0, contra=0, n=0;
  for(const fase of [0,0.7,1.6,2.5,3.3,4.4,5.5]){
    let primero=true;
    for(let v=0;v<=9.0001;v+=0.05){ _c3dCarrera(_c3dCopia(o,C3D_QUIETO),v,fase,0,0);
      if(!primero){ const a=campos(o), b=campos(prev); for(let k=0;k<a.length;k++){ const d=Math.abs(a[k]-b[k]); if(d>salto){ salto=d; dondeV=v; } } }
      _c3dCopia(prev,o); primero=false; }
  }
  
  for(let f=0;f<Math.PI*2;f+=0.05){ _c3dCarrera(_c3dCopia(o,C3D_QUIETO),6,f,0,0); const L=o.legs[0].t, A=o.arms[0].s-0.05;
    if(Math.abs(L)>0.15&&Math.abs(A)>0.15){ n++; if(L*A<0) contra++; } }
  return {salto:salto, dondeV:dondeV, contra:n?contra/n:0};
}
function devInercia(){
  
  const p={x:0.3,y:0.5,rol:"mid",mio:true}, dt=1/60; let t=0, t8=null;
  for(let i=0;i<600;i++){ _cvMover(p,0.6,0.5,0.3,dt); t+=dt; const v=Math.hypot(p.vx||0,p.vy||0); if(t8==null&&v>=7.9){ t8=t; break; } }
  const q={x:0.5,y:0.5,rol:"mid",mio:true,vx:7,vy:0}; let vmin=9, tVuelta=null; t=0;
  for(let i=0;i<600;i++){ _cvMover(q,0.2,0.5,0.3,dt); t+=dt; const v=Math.hypot(q.vx,q.vy); vmin=Math.min(vmin,v); if(tVuelta==null&&q.vx<-5){ tVuelta=t; break; } }
  return {t8:t8, vmin:vmin, tVuelta:tVuelta};
}
function devPatadaPreparada(seg){
  const st=_cvNuevoEstado(null), dt=1/30, o=_cvPasar; let n=0, prep=0;
  _cvPasar=function(st2,to){ const de=st2.own>=0?st2.jug[st2.own]:null; if(de&&!st2.saque){ n++; if(de._acc&&de._acc.previa&&de._acc.t>=0.15) prep++; } return o.apply(this,arguments); };
  try{ for(let i=0;i<Math.round((seg||120)/dt);i++) _cvStep(null,dt,st); } finally { _cvPasar=o; }
  return {n:n, prep:prep};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"movimiento_suave", area:"interfaz", n:"Movimiento sin robotismo: brazos contra piernas, sin saltos de pose, inercia al correr y patada con preparación",
    arreglo:"js/cancha3d.js _c3dCarrera (brazos contra piernas, mezcla continua), fase por ritmo de pasos e inclinación en _c3dSincronizar · js/cancha.js _cvMover (inercia), patada previa en _cvJuego/_cvPasar",
    fn:function(){
      if(typeof _c3dCarrera!=="function"||typeof _cvMover!=="function") return _dmal("faltan _c3dCarrera / _cvMover");
      const f=[], c=devSuavidadCarrera(), m=devInercia(), k=devPatadaPreparada(120);
      if(c.contra<0.95) f.push("los brazos van del mismo lado que las piernas ("+Math.round(c.contra*100)+" % contra): camina como robot");
      if(c.salto>0.1) f.push("la pose salta "+c.salto.toFixed(2)+" rad al cambiar 0,05 m/s de velocidad (cerca de "+c.dondeV.toFixed(2)+" m/s): se ve un corte");
      if(m.t8==null||m.t8<1.1) f.push("de quieto a 8 m/s en "+(m.t8==null?"nunca":m.t8.toFixed(2)+" s")+" (un jugador tarda 1,5–2 s: arranque instantáneo = robot)");
      if(m.vmin>3.5) f.push("se da vuelta corriendo a 7 m/s sin frenar (velocidad mínima "+m.vmin.toFixed(1)+" m/s): giro en seco");
      if(m.tVuelta!=null&&m.tVuelta<0.9) f.push("se da vuelta en "+m.tVuelta.toFixed(2)+" s: demasiado rápido para una persona");
      if(k.n<20) f.push("en 2 minutos hay solo "+k.n+" pases desde el pie");
      else if(k.prep/k.n<0.6) f.push("solo "+k.prep+"/"+k.n+" pases salen con la pierna ya preparada: la pelota sale antes que el gesto");
      const txt="brazos contra piernas "+Math.round(c.contra*100)+" % · salto máx "+c.salto.toFixed(3)+" rad · 0→8 m/s en "+(m.t8||0).toFixed(2)+" s · giro: baja a "+m.vmin.toFixed(1)+" m/s, vuelta en "+(m.tVuelta||0).toFixed(2)+" s · patadas preparadas "+k.prep+"/"+k.n;
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }});
}


function devBarridas(seg){
  const st=_cvNuevoEstado(null), dt=1/30, o=_cvAccion; let entradas=0, barridas=0, lanzas=0;
  _cvAccion=function(p,tipo,dur,extra){ if(tipo==="entrada"){ entradas++; if(extra&&extra.barrida) barridas++; } if(tipo==="lanza") lanzas++; return o.apply(this,arguments); };
  try{ for(let i=0;i<Math.round((seg||360)/dt);i++) _cvStep(null,dt,st); } finally { _cvAccion=o; }
  return {entradas:entradas, barridas:barridas, lanzas:lanzas};
}
function devLanzamiento(){
  
  const st=_cvNuevoEstado(null), dt=1/60, gi=st.jug.findIndex(p=>p.rol==="gk"&&p.mio); if(gi<0) return {err:"sin arquero"};
  const g=st.jug[gi]; g._acc=null; g._diveT=null; g.vx=g.vy=0;
  st.jug.forEach((p,i)=>{ if(i!==gi){ p.x=_cvX(!p.mio,0.3); p.y=0.9; } });
  const ci=st.jug.findIndex((p,i)=>i!==gi&&p.mio&&p.rol!=="gk"), c=st.jug[ci]; c.x=g.x+_cvX(true,0)*0+20/CV_FIS.L*(g.mio?1:-1); c.y=g.y; c.vx=c.vy=0;
  st.ball.x=g.x; st.ball.y=g.y; st.own=gi; st.atajada={gk:gi,t:5,z:0}; st.prox=0.9; st.pase=null; st.saque=null; st.seq=null;
  for(let k=0;k<240&&!st.pase;k++) _cvStep(null,dt,st);
  const q=st.pase; return {lanza:!!(q&&q.lanza), z0:q?(st.ball.z||0)*CV_FIS.alto:0, accTipo:g._acc&&g._acc.tipo, accT:g._acc?g._acc.t:0, a:q?q.to:-1, comp:ci};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"ual2_acciones", area:"interfaz", asinc:true,
    n:"Barridas de verdad y el arquero que se para con la animación y saca con la mano (UAL2, CC0)",
    arreglo:"js/cancha.js _cvQuite (barrida), _cvCompaneroLanzar/_cvLanzar/_cvDecidir (con la mano), CV_ESTIRADA.levanta · js/cancha3d.js C3D_CLIP_ACC/_c3dClipAccion, _c3dEstirada (LayToIdle), _c3dPoseModelo, C3D_FJ=32 · js/modelo3d.js M3D_CLIPS/modelo3dAndar(clip) · img/modelos/jugador.glb (scripts/modelo_jugador.py con el 2.º paquete)",
    fn:async function(){
      if(typeof _c3dClipAccion!=="function"||typeof _cvLanzar!=="function") return _dmal("faltan la barrida/el lanzamiento (cancha.js _cvLanzar, cancha3d.js _c3dClipAccion)");
      const f=[], s=devBarridas(1080), L=devLanzamiento();   
      


      if(s.entradas&&s.barridas/s.entradas>0.55) for(let k=0;k<2;k++){ const t=devBarridas(1080); s.entradas+=t.entradas; s.barridas+=t.barridas; s.lanzas+=t.lanzas; s.min=(s.min||18)+18; }
      if(s.barridas<1) f.push("en 18 minutos no hubo ninguna barrida ("+s.entradas+" entradas de pie)");
      
      if(s.entradas&&s.barridas/s.entradas>0.6) f.push("casi todas las entradas son barridas ("+s.barridas+"/"+s.entradas+"): parece rugby");
      if(!L.lanza) f.push("el arquero con la pelota en las manos y un compañero a 20 m no sale con la mano");
      else { if(L.z0<1.5) f.push("el lanzamiento no sale de la mano (sale a "+L.z0.toFixed(2)+" m)");
        if(L.accTipo!=="lanza"||L.accT<0.4) f.push("la pelota sale antes del latigazo (el gesto va en "+(L.accT||0).toFixed(2)+" s)"); }
      
      const b1=_c3dClipAccion({tipo:"entrada",barrida:true},0.3), b2=_c3dClipAccion({tipo:"entrada",barrida:true},0.6), b3=_c3dClipAccion({tipo:"entrada",barrida:true},0.8);
      if(!(b1&&b1.n==="Slide_Start"&&b2.n==="Slide_Loop"&&b3.n==="Slide_Exit")) f.push("la barrida no va tirarse → deslizar → pararse");
      if(_c3dClipAccion({tipo:"entrada"},0.5)) f.push("la entrada de pie usa la animación de barrida");
      const gk={rol:"gk",_ang:0}; cvEstiradaIniciar(gk,1,0.6); gk._diveT=CV_ESTIRADA.carga+CV_ESTIRADA.vuelo+CV_ESTIRADA.suelo+0.4*CV_ESTIRADA.levanta;
      const og=_c3dEstirada(_c3dCopia(_c3dGestoVacio(),C3D_QUIETO),gk,cvEstiradaFase(gk),0,false);
      if(og.clipN!=="LayToIdle"||!(og.clipW>0.9)) f.push("el arquero no se para con la animación LayToIdle");
      if(!(C3D_FJ>=32)||!/clipN/.test(String(_c3dGrabarJugM))||!/M3D_CLIPS\[/.test(String(_c3dRepPintar))) f.push("la repetición no graba la barrida ni el arquero (C3D_FJ, _c3dGrabarJugM, _c3dRepPintar)");
      
      let txtM="";
      if(typeof modelo3dCargar==="function"){
        if(typeof cargarThree==="function"&&typeof THREE==="undefined"){ try{ await cargarThree(); }catch(e){} }
        if(typeof THREE!=="undefined"&&await modelo3dCargar()){
          const D=MODELO3D.datos, falta=M3D_CLIPS.filter(n=>!D.clips[n]);
          if(falta.length) f.push("el modelo no trae: "+falta.join(", ")+" (regenerar con scripts/modelo_jugador.py y el paquete UAL2)");
          else {
            const I=modelo3dInstancia(modelo3dMaterial()), cad=(clip)=>{ I.pesoLoco=1; modelo3dAndar(I,0,0,0,clip); I.raiz.updateMatrixWorld(true); return I.H.pelvis.getWorldPosition(new THREE.Vector3()).y; };
            const pie=cad(null), suelo=cad(b2), sube=cad({n:"LayToIdle",t:1.5,w:1}), tirado=cad({n:"LayToIdle",t:0,w:1});
            I.pesoLoco=1; modelo3dAndar(I,0,0,0,_c3dClipAccion({tipo:"lanza"},0.3)); I.raiz.updateMatrixWorld(true); const mano=I.H.hand_r.getWorldPosition(new THREE.Vector3()).y;
            if(!(suelo<0.35)) f.push("en plena barrida la cadera queda a "+suelo.toFixed(2)+" m (no se tira al pasto)");
            if(!(tirado<0.3&&sube>0.75)) f.push("pararse del suelo no va del pasto ("+tirado.toFixed(2)+" m) a de pie ("+sube.toFixed(2)+" m)");
            if(!(mano>1.15)) f.push("al preparar el lanzamiento la mano no va arriba ("+mano.toFixed(2)+" m)");
            I.malla.material.dispose(); I.mezcla.stopAllAction();
            txtM=" · cadera de pie "+pie.toFixed(2)+" → barrida "+suelo.toFixed(2)+" m · mano al lanzar "+mano.toFixed(2)+" m";
          }
        }
      }
      const txt=(s.min||18)+" min: "+s.entradas+" entradas, "+s.barridas+" barridas, "+s.lanzas+" salidas con la mano · lanzamiento de prueba: "+(L.lanza?"sale de "+L.z0.toFixed(2)+" m en el latigazo ("+L.accT.toFixed(2)+" s)":"no")+txtM;
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }});
}


var DEV_GRUPOS_ARCO=["directorio","socios","hinchada","camarin","tecnico","prensa","anfp","sponsors","comunidad"];
function devHistoriaClubes(){
  const r={clubes:[],hitos:0,arcos:0,caps:0,f:[]};
  if(typeof HISTORIA_CLUBES!=="object") return r;
  Object.keys(HISTORIA_CLUBES).forEach(id=>{
    const H=HISTORIA_CLUBES[id]; r.clubes.push(id);
    if(!/^https:\/\//.test(H.fuente||"")) r.f.push(id+": sin fuente (https)");
    if(!/^\d{4}-\d{2}-\d{2}$/.test(H.consultado||"")) r.f.push(id+": sin fecha de consulta de la fuente");
    const hs=H.hitos||[], anios={}; r.hitos+=hs.length;
    if(hs.length<6) r.f.push(id+": "+hs.length+" hitos (se piden 6 o más)");
    hs.forEach(h=>{
      if(!(h.anio>=1850&&h.anio<=2026)) r.f.push(id+": hito sin año válido ("+h.hito+")");
      if(anios[h.anio]) r.f.push(id+": dos hitos en "+h.anio); anios[h.anio]=1;
      if((h.txt||"").length>230) r.f.push(id+": el hito "+h.anio+" es muy largo");
      if(/[«"“][^»"”]{3,}[»"”]\s*,?\s*(dijo|afirmó|declaró|aseguró)/i.test(h.txt||"")) r.f.push(id+": el hito "+h.anio+" atribuye una frase");
      

      if(/denunci|malvers|fraude|desv[ií]o|vendi[óo] el cupo|fines personales/i.test(h.txt||"")&&/\b(?!Deportes|Club|Tercera|Segunda|Primera|Universidad|San|Santa)[A-ZÁÉÍÓÚ][a-záéíóúñ]+ [A-ZÁÉÍÓÚ][a-záéíóúñ]{2,}\b/.test(h.txt||"")) r.f.push(id+": el hito "+h.anio+" acusa a alguien con nombre y apellido");
    });
    
    const L=(typeof _lineaHistoriaPropia==="function")?_lineaHistoriaPropia(id):[];
    hs.forEach(h=>{ if(!L.some(x=>x.anio===h.anio&&x.txt===h.txt)) r.f.push(id+": el hito "+h.anio+" no llega a la línea de Historia"); });
    const propios=(typeof ARCOS_EQUIPO==="object"&&ARCOS_EQUIPO[id])||[];
    (H.arcos||[]).forEach((a,ia)=>{ r.arcos++;
      const caps=a.capitulos||[], ids={}; caps.forEach(c=>{ ids[c.id]=1; }); r.caps+=caps.length;
      if(caps.length<3) r.f.push(a.id+": "+caps.length+" capítulos (se piden 3)");
      if(propios.indexOf(a)!==ia) r.f.push(a.id+": no quedó PRIMERO en los arcos del club (sale antes el genérico)");
      caps.forEach((c,i)=>{ const ult=i===caps.length-1;
        if((c.ops||[]).length<2) r.f.push(c.id+": menos de 2 opciones");
        if(/denunci|malvers|fraude|desv[ií]o|vendi[óo] el cupo|fines personales/i.test(c.ctx||"")&&/\b(?!Deportes|Club|Tercera|Segunda|Primera|Universidad|San|Santa|Hoy|En)[A-ZÁÉÍÓÚ][a-záéíóúñ]+ [A-ZÁÉÍÓÚ][a-záéíóúñ]{2,}\b/.test(c.ctx||"")) r.f.push(c.id+": el contexto acusa a alguien con nombre y apellido");
        if(!/\b(19|20)\d\d\b/.test(c.ctx||"")&&!/selecciones|tricampeon/i.test(c.ctx||"")) r.f.push(c.id+": el contexto no se ancla en un hecho con año");
        if(/subir (el |los )?precio|bajar (las )?entradas|precio de las entradas/i.test((c.ctx||"")+" "+(c.ops||[]).map(o=>o.t).join(" "))) r.f.push(c.id+": vuelve el dilema genérico de los precios");
        (c.ops||[]).forEach(o=>{
          if(ult&&!o.cierra) r.f.push(c.id+": «"+o.t+"» no cierra el arco");
          if(!ult&&!ids[o.va]) r.f.push(c.id+": «"+o.t+"» va a un capítulo que no existe");
          if(!o.mem) r.f.push(c.id+": «"+o.t+"» sin recuerdo (mem)");
          const g=o.grupos||{}, e=o.ef||{}; Object.keys(g).forEach(k=>{ if(DEV_GRUPOS_ARCO.indexOf(k)<0||Math.abs(g[k])>20) r.f.push(c.id+": grupo raro "+k+"="+g[k]); });
          if(Math.abs(e.plata||0)>120) r.f.push(c.id+": plata fuera de escala");
          const v=Object.keys(g).map(k=>g[k]).concat(Object.keys(e).map(k=>e[k]));
          if(!v.some(x=>x<0)||!v.some(x=>x>0)) r.f.push(c.id+": «"+o.t+"» no tiene costo y beneficio (opción gratis)");
        });
      });
    });
  });
  return r;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"historia_clubes", area:"contenido", n:"Historia real de los clubes: hechos con fuente que llegan a Historia y arcos propios bien hechos",
    arreglo:"js/data-historia-clubes.js (HISTORIA_CLUBES: fuente, hitos, arcos) · scripts/historia_clubes.py (DeepSeek desde scripts/historia/<ID>.json, revisión a mano) · js/ui.js _lineaHistoriaPropia · js/storylines.js arcoElegible",
    fn:function(){
      if(typeof HISTORIA_CLUBES!=="object") return _dmal("falta js/data-historia-clubes.js en index.html");
      const r=devHistoriaClubes(), total=(typeof devEscudos==="function")?devEscudos().total:0;
      const txt=r.clubes.length+" club(es) con historia real ("+r.clubes.join(", ")+") · "+r.hitos+" hitos · "+r.arcos+" arcos / "+r.caps+" capítulos"+(total?" · faltan "+Math.max(0,46-r.clubes.length)+" de los 46 de Chile":"");
      return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat([txt])):_dok(txt);
    }});
}

function devEstiradaArquero(durTiro){
  const p={rol:"gk",_ang:0}, o=_c3dGestoVacio(), dt=1/120, ini=cvEstiradaInicio(durTiro,0.16);
  let t=0, tirado=false, flota=0, alLlegar=null, minSuelo=9, baja=0, ult=null, maxCad=0, fin=null;
  for(let k=0;k<1500;k++){
    if(!tirado&&t>=ini){ cvEstiradaIniciar(p,1,0.6); tirado=true; } else if(tirado) cvEstiradaPaso(p,dt);
    const F=cvEstiradaFase(p);
    if(tirado&&!F){ fin=t; break; }
    if(F){ _c3dEstirada(_c3dCopia(o,C3D_QUIETO),p,F,0,false); const cad=o.lift+C3D_ESTIRADA.cadera, giro=Math.abs(o.roll);
      if(giro>1.0&&cad>0.6) flota+=dt;                              
      if(alLlegar==null&&t>=durTiro) alLlegar={f:F.f,u:F.u};
      if(F.f==="suelo") minSuelo=Math.min(minSuelo,cad);
      if(F.f==="levanta"){ if(ult!=null&&cad<ult-1e-6) baja++; ult=cad; maxCad=Math.max(maxCad,cad); } }
    t+=dt;
  }
  return {ini:ini, flota:flota, alLlegar:alLlegar, minSuelo:minSuelo, baja:baja, maxCad:maxCad, fin:fin, dive:p._dive, diveT:p._diveT};
}

function devArqueroTiros(seg){
  const st=_cvNuevoEstado(null), dt=1/30, r=[]; let q=null, ini=null;
  for(let k=0;k<Math.round((seg||240)/dt);k++){
    _cvStep(null,dt,st);
    const pa=st.pase;
    if(q&&pa!==q){ if(ini!=null) r.push({ini:ini,dur:q.dur}); q=null; ini=null; }
    if(pa&&pa.tiro&&!q){ q=pa; ini=null; }
    if(q){ const g=st.jug[q.to]; if(g&&g.rol==="gk"&&ini==null&&g._diveT!=null) ini=q.t; }
  }
  return r;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"arquero_estirada", area:"interfaz", n:"El arquero se tira a tiempo, cae al pasto (no flota) y se levanta con las piernas",
    arreglo:"js/cancha.js CV_ESTIRADA/cvEstiradaIniciar/cvEstiradaPaso/cvEstiradaInicio (en _cvJuego) · js/cancha3d.js _c3dEstirada y _c3dPoseModelo (la cadera baja con giro) · js/bp3d.js _bpPaso (balón parado)",
    fn:function(){
      if(typeof cvEstiradaFase!=="function"||typeof _c3dEstirada!=="function") return _dmal("falta la estirada con tiempos (cancha.js cvEstiradaFase / cancha3d.js _c3dEstirada)");
      const f=[], txt=[];
      [0.45,0.8,1.1].forEach(d=>{ const e=devEstiradaArquero(d), s="tiro de "+d+" s";
        if(e.ini<0.15) f.push(s+": se tira a los "+e.ini.toFixed(2)+" s, antes de poder reaccionar");
        if(!e.alLlegar||(e.alLlegar.f!=="vuelo"&&e.alLlegar.f!=="carga")) f.push(s+": cuando llega la pelota ya está "+(e.alLlegar?(e.alLlegar.f==="suelo"?"en el suelo (se tiró antes)":e.alLlegar.f):"–"));
        else if(d>=0.7&&!(e.alLlegar.f==="vuelo"&&e.alLlegar.u>=0.6)) f.push(s+": llega a la pelota estirado solo al "+Math.round((e.alLlegar.f==="vuelo"?e.alLlegar.u:0)*100)+" % (tarde)");
        if(e.flota>0.08) f.push(s+": queda acostado en el aire "+e.flota.toFixed(2)+" s (flotando)");
        if(e.minSuelo>0.32) f.push(s+": tirado, la cadera queda a "+e.minSuelo.toFixed(2)+" m (no toca el pasto)");
        if(e.baja>0||e.maxCad>0.96) f.push(s+": al levantarse sube y baja / vuela (cadera hasta "+e.maxCad.toFixed(2)+" m)");
        if(e.fin==null||e.dive!==0||e.diveT!=null) f.push(s+": nunca termina de levantarse");
        txt.push(d+" s → se tira a los "+e.ini.toFixed(2)+" s"); });
      const tiros=devArqueroTiros(240), malos=tiros.filter(x=>x.ini<0.15||x.ini<x.dur-0.75);
      if(malos.length) f.push(malos.length+"/"+tiros.length+" estiradas en la simulación salen antes de tiempo (ej. a los "+malos[0].ini.toFixed(2)+" s de un tiro de "+malos[0].dur.toFixed(2)+" s)");
      if(typeof _bpPaso==="function"&&!/cvEstiradaInicio\(/.test(String(_bpPaso))) f.push("en el balón parado 3D el arquero se tira sin mirar cuándo llega la pelota");
      if(typeof _c3dPoseModelo==="function"&&!/o\.roll\?\(o\.lift|roll\?lift:/.test(String(_c3dPoseModelo))) f.push("el maniquí no baja la cadera al estirarse (queda acostado en el aire)");
      if(typeof _c3dSincronizar==="function"&&!/_c3dEstirada\(/.test(String(_c3dSincronizar))) f.push("la cancha 3D no dibuja la estirada por fases");
      const t2=txt.join(" · ")+" · en 4 min de simulación: "+tiros.length+" estiradas";
      return f.length?_dmal(f.length+" problema(s)",f.concat([t2])):_dok(t2);
    }});
}


function devCanchaPausa(){
  const f=[], st0=(typeof _cvSt!=="undefined")?_cvSt:null, pa0=PAUSADO, mo0=MOMENTO_OPS, st=_cvNuevoEstado(null);
  const foto=()=>[st.ball.x,st.ball.y,st.ball.z||0].concat(st.jug.map(p=>p.x+p.y*7)).map(v=>v.toFixed(5)).join(",");
  const pasos=(n)=>{ for(let i=0;i<n;i++) cvPasoVisible(null,1/30); };
  try{ _cvSt=st; PAUSADO=false; MOMENTO_OPS=[]; pasos(90);   
    PAUSADO=true; let a=foto(); pasos(45); if(foto()!==a) f.push("en pausa la cancha se sigue moviendo (siguen jugando)");
    PAUSADO=false; MOMENTO_OPS=[{}]; a=foto(); pasos(45); if(foto()!==a) f.push("con una pregunta abierta la cancha sigue jugando (si no eliges, no tiene que pasar nada)");
    MOMENTO_OPS=[]; a=foto(); pasos(45); if(foto()===a) f.push("sin pausa la cancha no se mueve");
  } finally { _cvSt=st0; PAUSADO=pa0; MOMENTO_OPS=mo0; }
  return f;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"cancha_pausa", area:"interfaz", n:"En pausa (o con una pregunta abierta) la cancha 2D y 3D queda quieta; sin pausa, juega",
    arreglo:"js/cancha.js cvCongelada/cvPasoVisible (y _cvFrame) · js/cancha3d.js _c3dCuadro (dtv: pasos, cámara y repetición quietos) · js/bp3d.js y ui-partido.js partidoTeclas (Espacio en el balón parado)",
    fn:function(){
      if(typeof cvPasoVisible!=="function"||typeof cvCongelada!=="function") return _dmal("falta cvPasoVisible/cvCongelada en js/cancha.js");
      if(typeof PAUSADO==="undefined"||typeof MOMENTO_OPS==="undefined") return _dok("sin la pantalla del partido cargada: se prueba en el juego completo");
      const f=devCanchaPausa();
      if(typeof _cvFrame==="function"&&!/cvPasoVisible\(/.test(String(_cvFrame))) f.push("la cancha 2D mueve la simulación sin mirar la pausa");
      if(typeof _c3dCuadro==="function"){ const s=String(_c3dCuadro);
        if(!/cvPasoVisible\(/.test(s)) f.push("la cancha 3D mueve la simulación sin mirar la pausa");
        if(!/_c3dSincronizar\(est,dtv\)/.test(s)||!/_c3dRepPintar\(est,dtv\)/.test(s)) f.push("en pausa la 3D sigue animando (pasos, cámara o repetición)"); }
      if(typeof partidoTeclas==="function"&&!/BP3D/.test(String(partidoTeclas))) f.push("Espacio en el balón parado 3D también pausa el partido (el reloj queda parado sin aviso)");
      const pd=PAUSADO, P=(typeof P_ACTUAL!=="undefined")?P_ACTUAL:null;
      return f.length?_dmal(f.length+" problema(s)",f):_dok("pausa, pregunta abierta y VAR congelan la cancha; sin pausa juega"+(P?" · partido en curso "+(pd?"(en pausa)":"(corriendo)"):""));
    }});
}

function devManiquiSuma(){ let peor=0, donde=0;
  for(let v=0;v<=9.5;v+=0.1){ const s=Object.keys(MODELO3D.pesos).reduce((a,k)=>a+_m3dPeso(k,v),0); if(Math.abs(s-1)>peor){ peor=Math.abs(s-1); donde=v; } }
  return {peor:peor, donde:donde}; }


function devManiquiCredito(){
  const f=[], C=(typeof MODELO3D_CREDITO==="string")?MODELO3D_CREDITO:"";
  if(!/Quaternius/.test(C)||!/CC0/.test(C)) f.push("el crédito del maniquí no nombra a Quaternius y la licencia CC0");
  const inventa=/captur|mocap|personas reales/i;
  if(inventa.test(C)) f.push("el crédito dice que las animaciones son capturadas de personas: la fuente (quaternius.com) no lo dice");
  if(typeof vistaAjustes!=="function"||typeof E==="undefined"||!E||typeof clonarPartida!=="function") return f;
  const caja=document.createElement("div"), snap=clonarPartida(E); caja.style.cssText="position:absolute;left:-9999px;width:400px;visibility:hidden"; document.body.appendChild(caja);
  try{ if(!E.config) E.config={}; E.config.cancha3d=true; vistaAjustes(caja);
    const t=caja.textContent||"", i=t.indexOf("Jugadores 3D");
    if(i>=0){ const sec=t.slice(i,i+700);   
      if(C&&sec.indexOf(C)<0) f.push("Ajustes ▸ Jugadores 3D no muestra el crédito del maniquí (Quaternius, CC0)");
      if(inventa.test(sec)) f.push("Ajustes ▸ Jugadores 3D dice que las animaciones son capturadas de personas (no está en la fuente)"); }
  }catch(e){ f.push("Ajustes se cae al pintarse: "+e.message); }
  finally{ caja.remove(); restaurarPartida(snap); }
  return f;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"modelo_jugador", area:"interfaz", asinc:true,
    n:"Jugadores 3D realistas: el maniquí CC0 carga (también sin servidor), viste los colores del club, los gestos mueven bien los huesos y el crédito no inventa nada",
    arreglo:"js/modelo3d.js (modelo3dCargar: .glb o el .js en base64 con file://; _m3dLeerGLB; modelo3dMaterial; modelo3dAndar; modelo3dGesto; MODELO3D_CREDITO) · img/modelos/jugador.glb/.js (scripts/modelo_jugador.py) · js/cancha3d.js _c3dUsarModelo/_c3dPoseModelo/vigilante · js/ui.js vistaAjustes ▸ Jugadores 3D",
    fn:async function(){
      if(typeof modelo3dCargar!=="function") return _dmal("falta js/modelo3d.js en index.html");
      const f=devManiquiCredito(), s=devManiquiSuma();
      if(s.peor>0.01) f.push("la mezcla quieto/caminar/trotar/piquear no suma 1 a "+s.donde.toFixed(1)+" m/s (el cuerpo se achica o se deforma)");
      if(typeof _c3dVigilar==="function"&&String(_c3dVigilar).indexOf("_c3dSacarModelo")<0) f.push("si el maniquí va lento, el vigilante no vuelve a los jugadores clásicos antes de ofrecer el 2D");
      if(typeof c3dModeloQuerido==="function"&&c3dModeloQuerido({perfil:{plano:true}})) f.push("en calidad Antigua se usaría el maniquí (tiene que ir el cuerpo clásico)");
      if(typeof cargarThree==="function"&&typeof THREE==="undefined"){ try{ await cargarThree(); }catch(e){} }
      if(typeof THREE==="undefined") return f.length?_dmal(f.length+" problema(s)",f):_dok("sin three.js en este navegador: se prueba en test/cancha3d");
      
      const m=modelo3dMaterial(), sh={uniforms:{}, vertexShader:THREE.ShaderLib.lambert.vertexShader, fragmentShader:THREE.ShaderLib.lambert.fragmentShader};
      m.onBeforeCompile(sh); m.dispose();
      if(sh.vertexShader.indexOf("vKitA=kitA")<0||sh.fragmentShader.indexOf("uKit[")<0||sh.fragmentShader.indexOf("diffuse*kc")<0) f.push("los colores del club no se enganchan al sombreador de three.js (los jugadores saldrían sin camiseta)");
      const ok=await modelo3dCargar();
      if(!ok) return _dmal("el maniquí no carga: "+(MODELO3D.error||"?"),f);
      const D=MODELO3D.datos, kA=D.geo.attributes.kitA, kB=D.geo.attributes.kitB, cuenta=[0,0,0,0,0,0,0,0];
      if(!kA||!kB) f.push("el modelo no trae las zonas del uniforme");
      else for(let k=0;k<kA.count;k++){ const w=[kA.getX(k),kA.getY(k),kA.getZ(k),kA.getW(k),kB.getX(k),kB.getY(k),kB.getZ(k),kB.getW(k)]; cuenta[w.indexOf(Math.max(...w))]++; }
      ["piel","camiseta","short","medias","botines","pelo","manos"].forEach((n,k)=>{ if(!cuenta[k]) f.push("ninguna parte del cuerpo es «"+n+"»"); });
      if(D.juntas.length<60) f.push("el esqueleto tiene "+D.juntas.length+" huesos (esperados 65)");
      ["Idle_Loop","Walk_Loop","Jog_Fwd_Loop","Sprint_Loop"].forEach(k=>{ if(!D.clips[k]) f.push("falta la animación "+k); });
      
      const I=modelo3dInstancia(modelo3dMaterial()), v=new THREE.Vector3(), pos=n=>I.H[n].getWorldPosition(new THREE.Vector3());
      I.pesoLoco=0; modelo3dAndar(I,0,0); I.raiz.updateMatrixWorld(true);
      const pd0=pos("foot_r"), pi0=pos("foot_l"), md0=pos("hand_r"), mi0=pos("hand_l");
      const g=_c3dGestoVacio(); g.legs[0].t=-0.95; modelo3dGesto(I,g,1); I.raiz.updateMatrixWorld(true);
      const pd1=pos("foot_r"), pi1=pos("foot_l");
      if(!(pd1.z-pd0.z>0.25)) f.push("la patada no lleva el pie derecho adelante ("+(pd1.z-pd0.z).toFixed(2)+" m): los gestos están dados vuelta");
      if(pi1.distanceTo(pi0)>0.05) f.push("mover la pierna derecha mueve también la izquierda");
      modelo3dAndar(I,0,0); const h=_c3dGestoVacio(); h.arms[0].a=-1.0; h.arms[1].a=1.0; modelo3dGesto(I,h,1); I.raiz.updateMatrixWorld(true);
      const md1=pos("hand_r"), mi1=pos("hand_l");
      if(!(md1.x<md0.x-0.15&&mi1.x>mi0.x+0.15)) f.push("abrir los brazos (pecho) no abre las manos hacia afuera");
      I.malla.material.dispose(); I.mezcla.stopAllAction();
      const txt="maniquí "+D.geo.attributes.position.count+" vértices · "+D.juntas.length+" huesos · "+Object.keys(D.clips).length+" animaciones · vía "+(MODELO3D.via||"?")+" · zonas "+cuenta.slice(0,7).join("/")+" · patada: pie +"+(pd1.z-pd0.z).toFixed(2)+" m";
      return f.length?_dmal(f.length+" problema(s)",f.concat([txt])):_dok(txt);
    }});
}

async function devJugadorRealista(){
  const f=[], det=[];
  if(typeof modelo3dCargarReal!=="function"||typeof MODELO3D_REAL==="undefined") return {f:["falta el jugador realista (modelo3d.js modelo3dCargarReal)"],det:det};
  const C=(typeof MODELO3D_REAL_CREDITO==="string")?MODELO3D_REAL_CREDITO:"";
  if(!/Quaternius/.test(C)||!/CC0/.test(C)) f.push("el crédito del realista no nombra a Quaternius y la licencia CC0");
  if(/captur|mocap|escane|personas reales|jugadores reales/i.test(C)) f.push("el crédito del realista promete algo que la fuente no dice (captura, escaneo o caras de jugadores reales)");
  if(typeof c3dQuiereReal!=="function") f.push("la cancha 3D no sabe pedir el realista (cancha3d.js c3dQuiereReal)");
  if(typeof cargarThree==="function"&&typeof THREE==="undefined"){ try{ await cargarThree(); }catch(e){} }
  if(typeof THREE==="undefined") return {f:f,det:["sin three.js en este navegador: se prueba en test/cancha3d"]};
  
  const ok=await modelo3dCargarReal();
  if(!ok) return {f:f.concat(["el realista no carga: "+(MODELO3D_REAL.error||"?")]),det:det};
  const D=MODELO3D_REAL.datos;
  if(!D.tex) f.push("el realista llegó sin su textura (piel y cara): saldría pintado liso");
  const m=modelo3dMaterial(null,D), sh={uniforms:{}, vertexShader:THREE.ShaderLib.lambert.vertexShader, fragmentShader:THREE.ShaderLib.lambert.fragmentShader};
  m.onBeforeCompile(sh); m.dispose();
  if(sh.vertexShader.indexOf("m3dOcu")<0||sh.vertexShader.indexOf("gl_Position=vec4(2.0")<0) f.push("los peinados que no son del jugador no se esconden (saldrían los tres encima)");
  if(sh.fragmentShader.indexOf("m3dPiel")<0||sh.fragmentShader.indexOf("uAtlas")<0||sh.fragmentShader.indexOf("diffuse*kc")<0) f.push("la piel y el uniforme del realista no se enganchan al sombreador de three.js");
  if(!(D.extra&&D.extra.cortes&&D.extra.cortes.manga>0&&D.extra.cortes.cuello>1)) f.push("el realista no trae los bordes del uniforme (cuello, manga, short, medias): saldrían en serrucho");
  else if(sh.fragmentShader.indexOf("uCuelloZ")<0) f.push("los bordes rectos del uniforme no se enganchan al sombreador");
  const g=D.geo.attributes;
  if(!g.uvR) f.push("el realista no trae coordenadas de textura");
  if(!g.peinado) f.push("el realista no trae los peinados");
  const cuenta=[0,0,0,0,0,0,0,0], pein=[0,0,0,0];
  if(g.kitA&&g.kitB) for(let k=0;k<g.kitA.count;k++){ const w=[g.kitA.getX(k),g.kitA.getY(k),g.kitA.getZ(k),g.kitA.getW(k),g.kitB.getX(k),g.kitB.getY(k),g.kitB.getZ(k),g.kitB.getW(k)]; cuenta[w.indexOf(Math.max(...w))]++; }
  if(g.peinado) for(let k=0;k<g.peinado.count;k++) pein[Math.min(3,g.peinado.getX(k))]++;
  ["piel","camiseta","short","medias","botines","pelo","manos","ojos"].forEach((n,k)=>{ if(!cuenta[k]) f.push("ninguna parte del realista es «"+n+"»"); });
  ["rapado","partido","barba"].forEach((n,k)=>{ if(!pein[k+1]) f.push("falta el peinado «"+n+"»"); });
  if(typeof MODELO3D!=="undefined"&&MODELO3D.datos){ const falta=Object.keys(MODELO3D.datos.clips).filter(n=>!D.clips[n]); if(falta.length) f.push("al realista le faltan animaciones del maniquí: "+falta.join(", ")); }
  else ["Idle_Loop","Walk_Loop","Jog_Fwd_Loop","Sprint_Loop"].concat(typeof M3D_CLIPS!=="undefined"?M3D_CLIPS:[]).forEach(k=>{ if(!D.clips[k]) f.push("falta la animación "+k); });
  const esc=(D.extra&&D.extra.escala)||0;
  if(!(esc>0.9&&esc<1.2)) f.push("la escala de la pierna del realista es rara ("+esc+"): la zancada no calzaría");
  
  const I=modelo3dInstancia(modelo3dMaterial(null,D),D), pos=n=>I.H[n].getWorldPosition(new THREE.Vector3());
  I.pesoLoco=1; modelo3dAndar(I,0,0); I.raiz.updateMatrixWorld(true);
  const cab=pos("Head"), pi=pos("foot_l"), pd=pos("foot_r");
  if(!(cab.y>1.45&&cab.y<1.95)) f.push("quieto, la cabeza del realista queda a "+cab.y.toFixed(2)+" m (las animaciones no calzan con su esqueleto)");
  if(!(Math.max(pi.y,pd.y)<0.25&&Math.min(pi.y,pd.y)>-0.08)) f.push("quieto, los pies del realista no pisan el suelo ("+pi.y.toFixed(2)+" / "+pd.y.toFixed(2)+" m)");
  if(Math.abs(cab.x-(pi.x+pd.x)/2)>0.25||Math.abs(cab.z-(pi.z+pd.z)/2)>0.3) f.push("quieto, el realista queda inclinado (la cabeza no está sobre los pies)");
  

  let peorAng=0, peorClip="";
  if(typeof modelo3dCargar==="function"&&await modelo3dCargar()){
    const HU=["spine_03","Head","upperarm_r","lowerarm_l","thigh_l","calf_r","foot_l"];
    const reposo=DD=>{ const J=modelo3dInstancia(new THREE.MeshBasicMaterial(),DD); J.raiz.updateMatrixWorld(true); const q={};
      HU.forEach(n=>{ q[n]=J.H[n].getWorldQuaternion(new THREE.Quaternion()).invert(); }); J.mezcla.stopAllAction(); return q; };
    const rM=reposo(MODELO3D.datos), rR=reposo(D), M=modelo3dInstancia(new THREE.MeshBasicMaterial(),MODELO3D.datos);
    ["Idle_Loop","Walk_Loop","Jog_Fwd_Loop","Sprint_Loop","Slide_Loop"].forEach(c=>{ [0,0.37,0.71].forEach(u=>{
      [I,M].forEach(J=>{ Object.keys(J.acciones).forEach(k=>{ const ac=J.acciones[k]; ac.enabled=k===c; ac.setEffectiveWeight(k===c?1:0); if(k===c) ac.time=u*ac.getClip().duration; }); J.mezcla.update(0); J.raiz.updateMatrixWorld(true); });
      HU.forEach(n=>{ const dR=I.H[n].getWorldQuaternion(new THREE.Quaternion()).multiply(rR[n]), dM=M.H[n].getWorldQuaternion(new THREE.Quaternion()).multiply(rM[n]);
        const ang=2*Math.acos(Math.min(1,Math.abs(dR.dot(dM))))*180/Math.PI; if(ang>peorAng){ peorAng=ang; peorClip=c+" "+n; } }); }); });
    M.mezcla.stopAllAction();
    if(peorAng>4) f.push("las animaciones no están redirigidas al esqueleto del realista: en "+peorClip+" gira "+peorAng.toFixed(1)+"° distinto que el maniquí");
  }
  I.pesoLoco=0; modelo3dAndar(I,0,0); I.raiz.updateMatrixWorld(true);
  const p0=pos("foot_r"), gg=_c3dGestoVacio(); gg.legs[0].t=-0.95; modelo3dGesto(I,gg,1); I.raiz.updateMatrixWorld(true);
  const p1=pos("foot_r");
  if(!(p1.z-p0.z>0.25)) f.push("en el realista la patada no lleva el pie derecho adelante ("+(p1.z-p0.z).toFixed(2)+" m)");
  
  if(typeof modelo3dCuerpo!=="function") f.push("todos los realistas miden lo mismo (falta modelo3dCuerpo)");
  else { I.pesoLoco=1; modelo3dAndar(I,0,0); modelo3dCuerpo(I,{talla:1.06,cabeza:1.04,grosor:1.06}); I.raiz.updateMatrixWorld(true); const alta=pos("Head").y;
    modelo3dCuerpo(I,{talla:0.94}); I.raiz.updateMatrixWorld(true); const baja=pos("Head").y; modelo3dCuerpo(I,{}); I.raiz.updateMatrixWorld(true);
    if(!(alta-baja>0.12)) f.push("la estatura no cambia la figura ("+(alta-baja).toFixed(2)+" m entre el más alto y el más bajo)");
    if(Math.abs(pos("Head").y-cab.y)>0.01) f.push("después de cambiar la estatura no vuelve a la normal");
    det.push("estaturas: cabeza "+baja.toFixed(2)+"–"+alta.toFixed(2)+" m"); }
  if(typeof _cvLook==="function"){ const tal=[], ojo=[0,0,0]; for(let i=0;i<22;i++){ const L=_cvLook({},i); tal.push(L.talla||1); ojo[L.ojos||0]++; }
    if(Math.max(...tal)-Math.min(...tal)<0.05) f.push("los 22 de la cancha tienen casi la misma estatura");
    if(!ojo[0]||ojo[0]<ojo[1]+ojo[2]) f.push("los ojos café no son la mayoría ("+ojo.join("/")+")"); }
  
  const mt=I.malla.material, U=mt.userData.u;
  modelo3dPintar(mt,{piel:"#5e3a22",camiseta:"#fff",short:"#000",medias:"#fff",botines:"#111",pelo:"#111",manos:"#f3f6fa",peinado:0,barba:true});
  if(!U||!U.uTinte) f.push("el realista se pinta con el material del maniquí (sin piel, sin peinados)");
  else { if(!(U.uTinte.value.r<0.3)) f.push("el tono de piel del jugador no llega al realista");
    if(U.uPeinado.value!==0||U.uBarba.value!==1) f.push("el peinado/barba del jugador no llega al realista");
    if(U.uGuante.value!==1) f.push("el arquero realista no lleva guantes");
    if(!U.uOjoW) f.push("el realista no tiene color de ojos");
    else { modelo3dPintar(mt,{piel:"#e0ac7e",ojos:2}); if(U.uOjoW.value!==1||!(U.uOjo.value.b>U.uOjo.value.r)) f.push("los ojos azules no llegan al sombreador"); } }
  mt.dispose(); I.mezcla.stopAllAction();
  det.push("realista "+g.position.count+" vértices · "+Object.keys(D.clips).length+" animaciones · vía "+(MODELO3D_REAL.via||"?")+" · zonas "+cuenta.join("/")+" · peinados "+pein.slice(1).join("/")+" · quieto: cabeza "+cab.y.toFixed(2)+" m · pose igual al maniquí (máx "+peorAng.toFixed(1)+"°) · patada +"+(p1.z-p0.z).toFixed(2)+" m");
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"jugador_realista", area:"interfaz", asinc:true,
    n:"Jugadores realistas (beta): el personaje CC0 de Quaternius carga con su textura, las animaciones del maniquí le calzan, cada uno con su piel, peinado y barba, y el crédito no promete caras de jugadores reales",
    arreglo:"js/modelo3d.js (MODELO3D_REAL, modelo3dCargarReal, _m3dTextura, _m3dMaterialReal, modelo3dPintar) · img/modelos/jugador_real.glb/.js (scripts/modelo_realista.py) · js/cancha3d.js c3dQuiereReal/_c3dIntentarModelo/_c3dPintar · js/cancha.js _cvLook (peinado, barba) · js/ui.js Ajustes ▸ Jugadores 3D",
    fn:async function(){ const r=await devJugadorRealista(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

function devEstadio3D(){
  const f=[], det=[];
  if(typeof c3dPlanEstadio!=="function") return {f:["falta estadio3d.js (c3dPlanEstadio)"],det:det};
  const visita=id=>c3dPlanEstadio({part:{local:false,rivalId:id,tipo:"liga"}});
  const con=p=>E3D_LADOS.filter(id=>p.lados[id].tipo>0).length;
  
  const grandes=Object.keys(CLUB_POR_ID||{}).filter(id=>(CLUB_POR_ID[id].aforo||0)>=30000);
  const chicos=Object.keys(CLUB_POR_ID||{}).filter(id=>id!==E.club&&(CLUB_POR_ID[id].aforo||99999)<4500);
  grandes.slice(0,3).forEach(id=>{ if(id===E.club) return; const p=visita(id);
    
    if(!p.olla||con(p)<4||(!p.ficha&&!E3D_LADOS.some(l=>p.lados[l].techo))) f.push(id+" ("+p.aforo+") no sale como olla"+(p.ficha?"":" con techo")+": "+p.tamano); });
  chicos.slice(0,3).forEach(id=>{ const p=visita(id);
    if(con(p)>=4&&E3D_LADOS.every(l=>p.lados[l].techo)) f.push(id+" ("+p.aforo+") sale con cuatro tribunas techadas: un estadio chico no es así"); });
  
  const prox=(E.calendario||[]).find(x=>x&&x.local&&!x.jugado);
  if(prox&&typeof ingresoPartidoLocal==="function"){
    const part=Object.assign({},prox,{hora:null}), p=c3dPlanEstadio({part:part}), real=ingresoPartidoLocal(part).gente;
    if(p.fuente!=="taquilla") f.push("de local el público no sale de la taquilla (fuente: "+p.fuente+")");
    else if(Math.abs(p.gente-real)>Math.max(2,real*0.01)) f.push("el estadio muestra "+p.gente+" personas y la taquilla dice "+real);
    const pop=(typeof sectoresActuales==="function"?sectoresActuales():[]).filter(s=>_e3TipoSector(s)==="popular");
    const lado=p.lados.oes.tipo?"oes":"and", antes=p.lados[lado].ocup, guard=E.precios;
    if(pop.length){ const nuevo=Object.assign({},E.precios||preciosDefault()); pop.forEach(s=>nuevo[s.id]=(nuevo[s.id]||s.ref)*4);
      E.precios=nuevo; let despues=antes; try{ despues=c3dPlanEstadio({part:part}).lados[lado].ocup; }finally{ E.precios=guard; }
      if(!(despues<antes-0.02)) f.push("con la galería al cuádruple de precio la galería se ve igual de llena ("+antes.toFixed(2)+" → "+despues.toFixed(2)+")");
      det.push("galería "+Math.round(antes*100)+"% → "+Math.round(despues*100)+"% al subir el precio"); }
    const fl=E.flags||(E.flags={}), tc=fl.tribunaCerrada; fl.tribunaCerrada=true;
    try{ const pc=c3dPlanEstadio({part:part}); if(!E3D_LADOS.some(l=>pc.lados[l].cerrada&&pc.lados[l].ocup===0)) f.push("con la tribuna clausurada el estadio se ve igual"); }
    finally{ if(tc===undefined) delete fl.tribunaCerrada; else fl.tribunaCerrada=tc; }
    det.push(p.gente+" personas en el "+(p.nombre||"estadio")+" ("+p.tamano+", "+con(p)+" lados)");
  }
  
  [["15:00","dia"],["18:00","tarde"],["21:00","noche"],[null,"noche"]].forEach(h=>{ const a=_e3Ambiente({hora:h[0]}); if(a!==h[1]) f.push("a las "+(h[0]||"(sin hora)")+" el estadio sale de "+a+" (debería ser "+h[1]+")"); });
  
  const inf=(typeof C3D!=="undefined"&&C3D.est&&typeof c3dEstadioInforme==="function")?c3dEstadioInforme(C3D.est):null;
  if(inf){ if(inf.techos&&inf.pilares<inf.techos*2) f.push("hay "+inf.techos+" techo(s) con solo "+inf.pilares+" pilar(es): techos flotando");
    if(inf.llamadas>18) f.push("el estadio hace "+inf.llamadas+" llamadas de dibujo (tope 18): algo dejó de ir junto");
    det.push(inf.gradas+" tribunas · "+inf.techos+" techos · "+inf.pilares+" pilares · "+inf.torres+" torres · "+inf.llamadas+" llamadas"); }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"estadio_3d", area:"interfaz", n:"Estadio 3D: tamaño real por aforo, la gente de la taquilla, la hora del partido y techos que no flotan",
    arreglo:"js/estadio3d.js c3dPlanEstadio/_e3Ocupacion/_e3Ambiente/_e3Techo · cancha3d.js _c3dPartido (lo monta)",
    fn:function(){ const r=devEstadio3D(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"repeticion_primero", area:"interfaz", asinc:true,
    n:"Después de un gol, el balón parado espera a que termine (o salten) la repetición",
    arreglo:"js/bp3d.js envolver (P._bpEspera) + bp3dRepeticionEnCurso · js/cancha3d.js _c3dCuadro (la repetición arranca solo con !est.bp)",
    fn:async function(){
      const f=[];
      if(typeof bp3dRepeticionEnCurso!=="function") return _dmal("falta bp3dRepeticionEnCurso (bp3d.js): la jugada se abre encima de la repetición");
      if(typeof _c3dCuadro==="function"&&String(_c3dCuadro).indexOf("!est.bp")<0) f.push("la repetición puede arrancar dentro de la capa del balón parado (se agranda)");
      const w=window.minijuegoCorner;
      if(!w||!w._bp3d) return f.length?_dmal(f.length+" problema(s)",f):_dok("sin el enganche 3D acá: se revisó el código");
      const W=window, e0=C3D.est, bj=W.bp3dJugar, bd=W.bp3dDisponible, pa=(typeof P_ACTUAL!=="undefined")?P_ACTUAL:null;   
      const fake={rep:{}}, P={min:30,gl:1,gv:0}; let abiertas=0;
      try{
        C3D.est=fake; W.bp3dJugar=function(){ abiertas++; return true; }; W.bp3dDisponible=function(){ return true; }; P_ACTUAL=P;
        w(P);
        if(abiertas) f.push("con la repetición andando, el córner se abrió encima");
        if(!(P._celHasta>Date.now())) f.push("mientras la jugada espera, el reloj del partido sigue corriendo");
        fake.rep=null; await new Promise(ok=>setTimeout(ok,750));
        if(abiertas!==1) f.push("terminada la repetición, el córner no se abrió (se abrió "+abiertas+" veces)");
      } catch(e){ f.push("explotó: "+e.message); }
      finally {
        C3D.est=e0; W.bp3dJugar=bj; W.bp3dDisponible=bd; P_ACTUAL=pa;
        if(e0&&e0.canvas&&e0.canvas.isConnected&&!e0.raf&&typeof _c3dCuadro==="function"){ e0.ultT=performance.now(); e0.raf=requestAnimationFrame(t=>_c3dCuadro(e0,t)); }
      }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("la jugada esperó la repetición (reloj quieto) y se abrió al terminar");
    }});
}

if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"syntergia_no_frena", area:"interfaz",
    n:"Con Syntergia encendida, avanzar no se frena por una crisis, una decisión que bloquea ni el cartel de pendientes",
    arreglo:"js/ayudante.js syntergiaDespeja (y la envoltura de avanzar) · js/ui.js delegarCrisis/delegarDecisionesPendientes",
    fn:function(){
      if(typeof syntergiaDespeja!=="function") return _dmal("falta syntergiaDespeja (ayudante.js): una crisis traba a Syntergia");
      if(typeof avanzar!=="function"||!avanzar._syn) return _dmal("avanzar no pasa por Syntergia: con el piloto encendido igual se frena");
      const snap=(typeof clonarPartida==="function")?clonarPartida(E):null, ca=window.crisisActiva, f=[];
      if(!snap) return _dok("sin clonarPartida acá: se revisó que exista el despeje");
      try{
        E.piloto={on:true};
        window.crisisActiva=function(){ return (E.flags&&E.flags.crisis_doctor)?null:{id:"doctor",t:"Crisis de prueba",op:[{t:"Aguantar",ef:{}}]}; };
        const h=syntergiaDespeja();
        if(window.crisisActiva()) f.push("con Syntergia encendida la crisis sigue ahí: avanzar se frena");
        if(typeof decisionesBloqueantes==="function"&&decisionesBloqueantes().length) f.push("quedan decisiones que bloquean el avance");
        if(!(E.flags&&E.flags["pendAviso_"+E.anio+"_"+E.idx])) f.push("el cartel «Atiende antes de avanzar» igual saltaría");
        if(!h.some(x=>/Crisis/.test(x))) f.push("el informe de Syntergia no cuenta la crisis que resolvió");
      } catch(e){ f.push("explotó: "+e.message); }
      finally{ window.crisisActiva=ca; E=snap; }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("Syntergia despeja la crisis, lo que bloquea y el cartel, y lo deja en su informe");
    }});
}

function devSimHasta(){
  const f=[], det=[];
  if(typeof avanzarRapido!=="function"||typeof simCrisisFreno!=="function") return {f:["falta la simulación con opciones (ui.js simCrisisFreno)"],det:det};
  const W=window, snap=(typeof clonarPartida==="function")?clonarPartida(E):null, ca=W.crisisActiva, gu=W.guardar;
  if(!snap) return {f:[],det:["sin clonarPartida acá"]};
  try{
    W.guardar=function(){}; E._bulkSim=true;
    
    const pend=(E.calendario||[]).slice(E.idx||0).filter(x=>x&&!x.jugado);
    if(pend.length>3){
      const meta=pend[3], r=avanzarRapido(false,{hasta:meta,delegarCrisis:true});
      if(proximoPartido()!==meta) f.push("«simular hasta» no se paró en el partido elegido (quedó en "+(proximoPartido()?simEtiquetaPartido(proximoPartido()):"ninguno")+")");
      if(meta.jugado) f.push("«simular hasta» jugó el partido que elegiste: ese lo juegas tú");
      if(!/elegiste/.test(r.freno||"")) f.push("al llegar al partido elegido no dice por qué se paró");
      det.push("hasta el 4.º partido: "+r.partidos+" simulados");
    }
    
    W.crisisActiva=function(){ return (E.flags&&E.flags.crisis_doctorSim)?null:{id:"doctorSim",t:"Crisis de prueba",op:[{t:"Aguantar",ef:{}}]}; };
    const n0=(E.calendario||[]).filter(x=>x.jugado).length;
    const r1=avanzarRapido(false,{delegarCrisis:false});
    if(!r1.crisis) f.push("sin la casilla, una crisis no frena la simulación ni la ofrece para resolver");
    if((E.calendario||[]).filter(x=>x.jugado).length!==n0) f.push("sin la casilla, con la crisis encima igual se jugó un partido");
    const r2=avanzarRapido(false,{delegarCrisis:true});
    if(r2.crisis) f.push("con la casilla marcada la crisis igual frena la simulación");
    if(!(r2.delegadas||[]).length) f.push("con la casilla marcada la crisis no queda anotada como delegada");
    det.push("crisis: se para sin casilla, se delega con casilla");
  } catch(e){ f.push("explotó: "+e.message); }
  finally{ W.crisisActiva=ca; W.guardar=gu; E=snap; }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"sim_hasta_y_crisis", area:"interfaz",
    n:"Simular hasta el partido que elijas y la casilla de las crisis (se para y pregunta, o la delega y sigue)",
    arreglo:"js/ui.js avanzarRapido/avanzarRapidoLote (opts.hasta, opts.delegarCrisis), simCrisisFreno, simLote, modalAvanceRapido, modalResumenSim (extra.crisis)",
    fn:function(){ const r=devSimHasta(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

function devEstrellas(){
  const f=[], det=[];
  if(typeof estrellasTemporada!=="function") return {f:["falta estrellas.js"],det:det};
  const snap=(typeof clonarPartida==="function")?clonarPartida(E):null; if(!snap) return {f:[],det:["sin clonarPartida acá"]};
  try{
    
    const copas={}; (E.calendario||[]).forEach(p=>{ if(p&&p.tipo==="copa"&&p.torneo) copas[p.torneo]=true; });
    E.titulos=(E.titulos||[]).filter(t=>String(t).indexOf(E.anio+" · ")!==0).concat([E.anio+" · Campeón de la Primera División"],Object.keys(copas).map(c=>E.anio+" · "+c));
    E.plata=-500;
    const todo=estrellasTemporada({campeon:true,copa:true,ev:{nivel:"excelente"}});
    if(!todo.ganoTodo) f.push("ganando la liga y todas las copas ("+Object.keys(copas).length+") no cuenta como «ganó todo»");
    if(todo.nGrandes!==3) f.push("ganándolo todo no se prenden las 3 estrellas grandes ("+todo.nGrandes+")");
    
    E.titulos=(E.titulos||[]).filter(t=>String(t).indexOf(E.anio+" · ")!==0);
    const malo=estrellasTemporada({campeon:false,copa:false,ev:{nivel:"fallido"}});
    if(malo.nGrandes!==0) f.push("una temporada sin título, sin meta y con la caja en rojo saca "+malo.nGrandes+" estrella(s) grande(s)");
    
    if(malo.maestro) f.push("hay juego maestro sin ganar nada");
    const P=ESTRELLAS_PUNTAJE;
    [todo,malo].forEach(r=>{ const esp=r.nGrandes*P.grande+r.nChicas*P.chica+r.titulos*P.titulo+(r.maestro?P.maestro:0); if(r.puntaje!==esp) f.push("el puntaje ("+r.puntaje+") no calza con la fórmula ("+esp+")"); });
    if(todo.maestro&&todo.nChicas<5) f.push("juego maestro con "+todo.nChicas+" estrellas chicas");
    
    E.titulos=(E.titulos||[]).concat([E.anio+" · Copa de prueba"]); E.plata=100; E.deuda=0;
    E.temporada=Object.assign({},E.temporada,{pj:10,pts:30,gf:20,gc:5}); E.ind.moral=80; E.ind.hinchada=(E.estrellasIni?E.estrellasIni.hinchada:50)+5;
    E.estrellasIni=Object.assign({},E.estrellasIni||{},{anio:E.anio,deuda:0,hinchada:E.ind.hinchada-5});
    const j=(E.plantel||[])[0]; if(j){ j.edad=19; j.minutosTemporada=900; }
    const ocho=estrellasTemporada({campeon:false,copa:true,ev:{nivel:"cumplido"}});
    if(ocho.nGrandes+ocho.nChicas!==8) f.push("forzando las 8 estrellas salen "+(ocho.nGrandes+ocho.nChicas)+" (revisa la medición)");
    else if(ocho.maestro) f.push("las 8 estrellas sin ganar la liga ya dan juego maestro: tiene que ser ganarlo TODO");
    else if(!ocho.perfecta) f.push("las 3 grandes no marcan «temporada perfecta»");
    det.push("ganarlo todo: "+todo.nGrandes+"+"+todo.nChicas+" ("+todo.puntaje+" pts"+(todo.maestro?", maestro":"")+") · temporada mala: "+malo.nGrandes+"+"+malo.nChicas);
  } catch(e){ f.push("explotó: "+e.message); }
  finally{ E=snap; }
  
  if(!(E&&E.estrellasIni)) f.push("la partida no tiene la foto del inicio de temporada (estrellasFotoInicio): hinchada y deuda no se pueden medir");
  if(typeof nuevoAnio!=="function"||!nuevoAnio._est) f.push("nuevoAnio no anota las estrellas de la temporada");
  if(typeof cerrarTemporada!=="function"||!cerrarTemporada._est) f.push("el Balance de la temporada no muestra las estrellas");
  const k=(typeof estrellasCarrera==="function")?estrellasCarrera():null; if(k) det.push("carrera: "+k.puntaje+" pts en "+k.temporadas+" temporada(s)");
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"estrellas_temporada", area:"motor",
    n:"Estrellas de la temporada: 3 grandes (metas) + 5 chicas (puntos), ganarlo todo las prende, juego maestro y puntaje",
    arreglo:"js/estrellas.js estrellasTemporada/estrellasAnotar/bloqueEstrellas y sus enganches (finDeTemporada, nuevoAnio, cerrarTemporada, vistaEscritorio)",
    fn:function(){ const r=devEstrellas(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

function devPlopEntiende(){
  const f=[], det=[];
  if(typeof plopTema!=="function") return {f:["falta plop-vivo.js (plopTema)"],det:det};
  
  const casos=[["Hoy murió un ex jugador del club. Mis condolencias a su familia","luto"],["No a la violencia en los estadios. Vengan en familia","violencia"],
    ["El árbitro nos robó el partido, penal no cobrado","arbitro"],["Bienvenido a nuestro nuevo refuerzo","refuerzo"],["Ganamos y la gente lo disfrutó","triunfo"],
    ["Perdimos, duele, pero nos vamos a levantar","derrota"],["Pido perdón por lo que dije ayer","disculpas"],["Fuerza crack, pronta recuperación de tu lesión","lesion"],
    ["Los cabros de la cantera están listos","cantera"],["¿Qué once ponen ustedes?","pregunta"]];
  let bien=0; casos.forEach(c=>{ const t=plopTema(c[0]); if(t===c[1]) bien++; else f.push("«"+c[0].slice(0,40)+"…» lo lee como "+(t||"nada")+" (es "+c[1]+")"); });
  det.push(bien+"/"+casos.length+" temas reconocidos");
  
  if(typeof PLOP_BANCO==="undefined") f.push("falta el banco de respuestas (js/data-plop-banco.js)");
  else { let n=0; PLOP_TEMAS.forEach(x=>{ const B=PLOP_BANCO[x[0]]; if(!B){ f.push("el banco no tiene el tema "+x[0]); return; }
      if((B.hincha||[]).length<6) f.push("tema "+x[0]+": solo "+(B.hincha||[]).length+" respuestas de hinchas");
      if(PLOP_SERIOS.indexOf(x[0])>=0&&((B.troll||[]).length||(B.rival||[]).length)) f.push("tema serio "+x[0]+" con trolls o rivales en el banco");
      Object.keys(B).forEach(k=>{ (B[k]||[]).forEach(s=>{ n++; if(String(s).length>130) f.push("respuesta larga en "+x[0]+"/"+k); }); }); });
    det.push(n+" respuestas en el banco"); }
  
  const snap=(typeof clonarPartida==="function")?clonarPartida(E):null;
  if(snap&&typeof responderHilo==="function"&&typeof PLOP_BANCO!=="undefined"){
    try{
      const t={id:"doctor_luto",autor:"@club",texto:"Hoy murió un ex jugador del club. Mis condolencias.",hilo:[],replies:0,tipo:"club"};
      E.timeline=[t].concat(E.timeline||[]);
      responderHilo(t,t.texto);
      if((t.hilo||[]).length) f.push("las respuestas llegan todas de golpe ("+t.hilo.length+" al tiro): tienen que ir llegando");
      if(!(t.hiloPend||[]).length) f.push("después de publicar no queda nadie escribiendo (t.hiloPend vacío)");
      plopLlegaRespuestas(Date.now()+120000);
      const banco=[].concat(...Object.values(PLOP_BANCO.luto||{}));
      const club=(E&&E.clubNombre)||"el club";
      const part=(typeof proximoPartido==="function")&&proximoPartido(), riv=(part&&part.rivalNombre)||"el rival";
      const okSet=new Set(banco.map(b=>b.replace(/\{CLUB\}/g,club).replace(/\{RIVAL\}/g,riv)));
      const fuera=(t.hilo||[]).filter(h=>!okSet.has(h.texto));
      if(!(t.hilo||[]).length) f.push("pasado el rato no llegó ninguna respuesta");
      if(fuera.length) f.push(fuera.length+" respuesta(s) a un post de luto no son del cajón de luto: «"+fuera[0].texto.slice(0,50)+"»");
      

      const esTroll=a=>/troll|rival|del_otro_lado|humo/.test(a)||(typeof PLOP_TROLLS!=="undefined"&&PLOP_TROLLS.indexOf(a)>=0);
      let colado=(t.hilo||[]).find(h=>esTroll(h.autor));
      for(let k=0;k<40&&!colado;k++){ const u={id:"doctor_luto"+k,autor:"@club",texto:"Falleció un histórico del club. Nuestras condolencias a su familia.",hilo:[],replies:0,tipo:"club"};
        E.timeline.unshift(u); responderHilo(u,u.texto); plopLlegaRespuestas(Date.now()+120000); colado=(u.hilo||[]).find(h=>esTroll(h.autor)); }
      if(colado) f.push("a un post de luto le contestan trolls o rivales ("+colado.autor+": «"+String(colado.texto).slice(0,40)+"»)");
      det.push("luto: "+(t.hilo||[]).length+" respuestas en serio");
    } catch(e){ f.push("explotó: "+e.message); }
    finally{ E=snap; }
  }
  
  if(typeof renderPostEl==="function"&&typeof document!=="undefined"){
    const s0=(typeof SEC!=="undefined")?SEC:null;
    try{ SEC="redes"; const d=renderPostEl({id:"x",autor:"@prueba",texto:"hola",likes:1,hilo:[{autor:"@a",texto:"b"}],replies:1,tipo:"hincha"});
      if(!d.classList.contains("plopt-tw")) f.push("un post que llega en vivo no toma el estilo de PLOP! (salen los botones viejos encima)");
      if(d.querySelector(".hilo-linea")) f.push("en la línea de tiempo el post trae el hilo adentro (tiene que ser «💬 N respuestas»)");
      if(!d.querySelector(".plop-conv-link")) f.push("el post no ofrece «ver conversación»");
    } catch(e){ f.push("renderPostEl explotó: "+e.message); }
    finally{ if(s0!==null) SEC=s0; }
  }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"plop_entiende", area:"interfaz",
    n:"PLOP! entiende lo que publicas (tema), contesta en serio a lo serio, las respuestas llegan de a poco y los posts en vivo no traen los botones viejos",
    arreglo:"js/plop-vivo.js plopTema/plopRespuestasTema/plopProgramar/plopLlegaRespuestas y los enganches · js/data-plop-banco.js · interfaz-aero.js plopCardAntiguo",
    fn:function(){ const r=devPlopEntiende(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

function devCopaEpocas(){
  const f=[], det=[];
  if(typeof copaChileModelo!=="function") return {f:["falta copas-epocas.js"],det:det};
  
  if(!/^https:\/\//.test(COPA_CHILE_FUENTE.url)||!COPA_CHILE_FUENTE.consultado) f.push("la historia de la Copa Chile no dice de dónde salió");
  if(COPA_CHILE_HISTORIA.length<40) f.push("la historia tiene solo "+COPA_CHILE_HISTORIA.length+" ediciones");
  if(COPA_CHILE_HISTORIA.some(h=>!h.formato)) f.push("hay ediciones sin formato");
  const snap=(typeof clonarPartida==="function")?clonarPartida(E):null; if(!snap) return {f:f,det:["sin clonarPartida acá"]};
  try{
    E.copaChile=null;
    
    if(copaChileModeloId(2026)!=="clasica") f.push("2026 no es el formato real (Primera y B)");
    const seq=[]; for(let y=2027;y<=2066;y++) seq.push(copaChileModeloId(y));
    const otra=seq.slice(); E.copaChile=null; const seq2=[]; for(let y=2027;y<=2066;y++) seq2.push(copaChileModeloId(y));
    if(seq.join()!==seq2.join()) f.push("el modelo de cada año cambia si se vuelve a calcular (no es estable para la partida)");
    const distintos=new Set(seq).size; if(distintos<2) f.push("en 40 años la Copa Chile nunca cambió de formato");
    let run=1; for(let i=1;i<seq.length;i++){ if(seq[i]===seq[i-1]) run++; else { if(run<2&&i-run>0) f.push("un formato duró solo 1 año ("+(2026+i)+")"); run=1; } }
    det.push(distintos+" formatos en 40 años: "+[...new Set(seq)].map(id=>COPA_CHILE_MODELOS[id].n).join(" · "));
    
    const P=new Set(_cchIds("2026")), B=new Set(_cchIds("2026b")), C=new Set(_cchIds("2026cN").concat(_cchIds("2026cS")));
    const cat=id=>P.has(id)?"P":(B.has(id)?"B":(C.has(id)?"C":(/^AMA/.test(id)?"A":"?")));
    Object.keys(COPA_CHILE_MODELOS).forEach((id,k)=>{
      const anio=2040+k; E.anio=anio; E.copaChile={mod:{2026:"clasica"}}; E.copaChile.mod[anio]=id;
      const s=mundoSorteoCopaChile(anio), L=Object.keys(s||{}), todos=[].concat(...L.map(x=>s[x]));
      if(L.length!==8||todos.length!==32) { f.push(COPA_CHILE_MODELOS[id].n+": el sorteo no da 8 grupos de 4 ("+L.length+" grupos)"); return; }
      if(new Set(todos).size!==32) f.push(COPA_CHILE_MODELOS[id].n+": hay clubes repetidos en el sorteo");
      const g=COPA_CHILE_MODELOS[id].grupo;
      L.forEach(x=>{ const cs=s[x].map(cat).sort().join(""), esp=g.map(c=>c==="X"?"?":c).slice().sort().join("");
        if(g[3]==="X"){ if(!(s[x].filter(i=>cat(i)==="P").length===2&&s[x].filter(i=>cat(i)==="B").length===1&&/[CA]/.test(cat(s[x][3])))) f.push(COPA_CHILE_MODELOS[id].n+": el grupo "+x+" no es 2 de Primera + 1 de la B + 1 chico ("+cs+")"); }
        else if(cs!==esp) f.push(COPA_CHILE_MODELOS[id].n+": el grupo "+x+" es "+cs+" (debería ser "+esp+")"); });
      if(g[3]==="X"&&!todos.some(i=>/^AMA/.test(i))) f.push("«La Copa de Todos» sin campeones amateur invitados");
      const mio=E.club, div=(typeof divisionVigenteDe==="function")?divisionVigenteDe(mio):null;
      if((div==="P"||div==="B")&&todos.indexOf(mio)<0) f.push(COPA_CHILE_MODELOS[id].n+": tu club ("+div+") quedó fuera del sorteo");
      if(typeof copaFinalUnica==="function"&&copaFinalUnica("chile")!==(COPA_CHILE_MODELOS[id].finalUnica!==false)) f.push(COPA_CHILE_MODELOS[id].n+": la final no respeta el formato (única/ida y vuelta)");
    });
    
    E.copaChile={mod:{2026:"clasica"}}; E.anio=2049; const s1=JSON.stringify(mundoSorteoCopaChile(2050)); E.anio=2050; const s2=JSON.stringify(mundoSorteoCopaChile(2050));
    if(s1!==s2) f.push("el sorteo de la Copa Chile sale distinto según cuándo se pide: tu grupo no es el del país y tu llave nunca se arma");
    
    const am=(typeof clubLookup==="function")?clubLookup("AMA1"):null; if(!am||!am.n) f.push("los campeones amateur invitados no existen para el juego (clubLookup)");
  } catch(e){ f.push("explotó: "+e.message); }
  finally{ E=snap; }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"copa_chile_epocas", area:"motor",
    n:"La Copa Chile cambia con los años: historia real con fuente, formatos estables por partida y sorteos que cumplen lo que dicen",
    arreglo:"js/copas-epocas.js COPA_CHILE_HISTORIA/COPA_CHILE_MODELOS, copaChileModeloId, copaChileSorteoModelo y los enganches · mundo.js _mAvanzarKO (copaFinalUnica)",
    fn:function(){ const r=devCopaEpocas(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

function devGolDelMotor(){
  const f=[], det=[];
  if(typeof cvGolEnCancha!=="function"||typeof _cvGuionGol!=="function") return {f:["falta el gol en la cancha (pelota-parada.js cvGolEnCancha)"],det:det};
  const tipos=["jugada","cabeza","tiro libre","penal","autogol","rebote","emergencia"], resumen=[];
  tipos.forEach(tipo=>{ let tt=0;
    for(const lado of [1,-1]){
      const st=_cvNuevoEstado(null), J=st.jug, mio=lado>0; for(let n=0;n<90;n++) _cvStep(null,0.04,st);
      const noms=J.map((p,i)=>p.mio?("Jugador"+i):null), k=J.findIndex((p,i)=>p.mio&&p.rol==="mid"), cx={tipo:tipo==="emergencia"?"jugada":tipo,noms:noms,guion:tipo==="emergencia"};
      if(tipo==="emergencia") _cvArmarGol(st,lado,mio?"Jugador"+k:"Rival",30,cx); else if(!cvGolEnCancha(st,mio,mio?"Jugador"+k:"Rival",30,cx,"")) { f.push(tipo+": no arma la jugada del gol"); continue; }
      let alto=0, barrera=0, t=0, cruce=null, golpe=null, prev=null;
      for(;t<32&&!(st.seq&&st.seq.red&&(st.seq.t>st.seq.tGol+0.6||st.seq.fisico&&st.seq.t>0.6));t+=0.02){
        if(st.parado){ barrera=Math.max(barrera,J.filter(p=>p._barrera).length); prev=st.parado; }
        else if(prev&&golpe==null){ const p=J[prev.pat]; golpe=Math.hypot((p.x-prev.bx)*105,(p.y-prev.by)*68); }
        _cvStep(null,0.02,st); if(!(st.seq&&st.seq.red)) alto=Math.max(alto,(st.ball.z||0)*11); else if(!cruce) cruce={y:st.ball.y,g:st.seq.goleador}; }
      tt=Math.max(tt,t); const quien=tipo+(mio?" (tuyo)":" (rival)");
      if(!cruce){ f.push(quien+": en 32 s la pelota no entró"); continue; }
      const dentro=(mio?st.ball.x>=0.999:st.ball.x<=0.001)&&Math.abs(st.ball.y-0.5)*68<3.75; if(!dentro) f.push(quien+": la pelota no termina adentro del arco");
      if(mio&&tipo!=="autogol"&&cruce.g!==k) f.push(quien+": el que la mete no es el goleador del motor ("+cruce.g+" en vez de "+k+")");
      if((tipo==="penal"||tipo==="tiro libre"||tipo==="cabeza")&&!(golpe<1.4)) f.push(quien+": la pelota salió con el que patea a "+(golpe==null?"?":golpe.toFixed(1))+" m");
      if(tipo==="cabeza"&&alto<1.6) f.push("cabeza: el centro no sube (máx "+alto.toFixed(1)+" m)");
      if(tipo==="tiro libre"&&barrera<3) f.push("tiro libre: no hay barrera ("+barrera+")");
    }
    resumen.push(tipo+" "+tt.toFixed(0)+" s");
  });
  det.push(resumen.join(" · "));
  
  if(typeof _cvStep==="function"&&typeof _cvNombres==="function"){
    const P={once:(E&&E.plantel||[]).slice(0,11),part:{local:true},gl:0,gv:0,golesDetalle:[],dom:[{v:0}]};
    const st=_cvNuevoEstado(P), noms=_cvNombres(P)||[], k=st.jug.findIndex((p,i)=>p.mio&&p.rol==="fwd");
    
    const J2=[{mio:true,rol:"gk"},{mio:true,rol:"def"},{mio:true,rol:"fwd"},{mio:true,rol:"fwd"}], n2=["Pérez","Soto","Pérez","Paz"]; n2.completos=["Luis Pérez","Juan Soto","Iván Pérez","Leo Paz"];
    [["Iván Pérez",2],["Pérez",2],["Leo Paz",3],["Juan Soto",1]].forEach(q=>{ const v=_cvIdxGoleador(J2,q[0],n2); if(v!==q[1]) f.push("con apellidos repetidos, el gol de "+q[0]+" lo remata otro ("+v+" en vez de "+q[1]+")"); });
    if(k>=0&&noms[k]){ const quien=(noms.completos&&noms.completos[k])||noms[k]; P.golesDetalle.push({min:20,quien:quien,propio:true,tipo:"jugada"}); P.gl=1;
      _cvStep(P,0.02,st); _cvArmarGol(st,1,quien,20,{tipo:"jugada",noms:noms});   
      if(!st.seq||st.seq.goleador!==k) f.push("con el once de verdad, el gol no lo remata el goleador del motor");
      else det.push("gol de "+noms[k]+" rematado por "+noms[k]); }
  }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"gol_del_motor", area:"interfaz",
    n:"El gol que decide el motor es el que se ve: lo remata el goleador, arranca donde está la pelota y cada tipo (cabeza, tiro libre, penal, autogol, rebote) se ve como fue",
    arreglo:"js/pelota-parada.js (cvGolEnCancha, cvParadoArmar) · js/cancha.js _cvGuionGol/_cvArmarGol/_cvPasoGol (st.seq.guion) · _cvStep pasa los nombres (_cvNombres)",
    fn:function(){ const r=devGolDelMotor(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}




function devEscritorioVista(){
  const f=[], det=[];
  if(typeof vdCrear!=="function"||typeof VD==="undefined") return {f:["falta el escritorio Vista (js/escritorio-vista.js)"],det:det};
  if(typeof document==="undefined"||typeof getComputedStyle!=="function") return {f:f,det:["sin navegador"]};
  let w=null;
  try{
    w=vdCrear("correo"); if(!w) return {f:["vdCrear no arma la ventana del correo"],det:det};
    w.style.left="-6000px"; w.style.top="0px";
    w.classList.remove("vd-entra"); try{ w.getAnimations().forEach(a=>a.finish()); }catch(e){}   
    const cs=getComputedStyle(w);
    if(w.getAttribute("role")==="dialog") f.push("la ventana lleva role=dialog: con la clase .window, 7.css la deja invisible (opacity 0)");
    if(cs.visibility!=="visible"||+cs.opacity<0.99) f.push("la ventana del escritorio queda invisible (visibility "+cs.visibility+", opacity "+cs.opacity+")");
    if(cs.position!=="fixed") f.push("la ventana no flota (position "+cs.position+")");
    const tp=cs.transitionProperty||"";
    if(/(^|,\s*)(all|z-index)(\s*,|$)/.test(tp)&&parseFloat(cs.transitionDuration)>0) f.push("la ventana anima el z-index («"+tp+"»): la nueva queda un rato detrás de la anterior");
    if(typeof panel==="function"){
      const pn=panel("Prueba","🧪"); pn.classList.add("vd-en-ventana"); (w._cuerpo||w).appendChild(pn);
      const cab=pn.querySelector(":scope > .cab");
      if(cab&&getComputedStyle(cab).display!=="none") f.push("adentro de la ventana el panel repite su cabecera (el tema Aero le gana a la regla)");
    }
    const filas=w.querySelectorAll(".wm-fila").length, carp=w.querySelectorAll(".wm-carpeta").length;
    if(carp<4) f.push("Windows Mail sin sus 4 carpetas ("+carp+")");
    const ms=correoMensajes(), decs=(E&&E.decPend||[]).filter(x=>typeof decisionPorId==="function"&&decisionPorId(x.id)).length;
    if(ms.filter(x=>x.dec).length!==decs) f.push("el correo no trae todas las decisiones sobre la mesa ("+ms.filter(x=>x.dec).length+" de "+decs+")");
    const enEntrada=correoEnCarpeta(ms,(VD.correo&&VD.correo.carpeta)||"entrada").length;
    if(filas!==enEntrada) f.push("la lista del correo muestra "+filas+" filas y la carpeta tiene "+enEntrada);
    det.push("ventana visible y adelante · correo: "+ms.length+" mensajes ("+decs+" decisiones), "+ms.filter(x=>!x.leido).length+" sin leer");
  } catch(e){ f.push("explotó: "+e.message); }
  finally{ if(w&&w.parentNode) w.parentNode.removeChild(w); }
  if(typeof JUEGO_ARCHIVOS!=="undefined"&&!(JUEGO_ARCHIVOS.indexOf("js/escritorio-vista.js")>=0&&JUEGO_ARCHIVOS.indexOf("js/correo.js")>=0)) f.push("js/juego.js no trae el escritorio o el correo (rearmar con node scripts/juntar.js)");
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"escritorio_vista", area:"interfaz",
    n:"El escritorio Vista se puede usar: las ventanas se ven, la nueva queda adelante, no repiten cabecera, y el correo (Windows Mail) trae todo lo que hay",
    arreglo:"js/escritorio-vista.js (vdArmar, vdCrear, vdOrden, vdTareas) · js/correo.js (correoMontar, correoMensajes) · css/interfaz-club.css ▸ 7.9146 · rearmar js/juego.js con node scripts/juntar.js · prueba de punta a punta: test/escritorio.mjs",
    fn:function(){ const r=devEscritorioVista(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}


async function devJugadoresLod(){
  const f=[], det=[];
  if(typeof modelo3dLod!=="function"||typeof _c3dLod!=="function") return {f:["falta la malla liviana de los jugadores (modelo3d.js modelo3dLod, cancha3d.js _c3dLod)"],det:det};
  if(typeof _c3dCuadro==="function"&&String(_c3dCuadro).indexOf("_c3dLod(")<0) f.push("la cancha 3D no elige la malla por distancia en cada cuadro (_c3dLod fuera de _c3dCuadro)");
  if(typeof cargarThree==="function"&&typeof THREE==="undefined"){ try{ await cargarThree(); }catch(e){} }
  if(typeof THREE==="undefined") return {f:f,det:["sin three.js en este navegador: se prueba en test/cancha3d"]};
  const modelos=[["maniquí",MODELO3D,modelo3dCargar,0.32,7]];
  if(typeof MODELO3D_REAL!=="undefined") modelos.push(["realista",MODELO3D_REAL,modelo3dCargarReal,0.45,8]);
  for(const [nom,M,cargar,tope,zonas] of modelos){
    if(!(await cargar())){ f.push("el "+nom+" no carga: "+(M.error||"?")); continue; }
    const D=M.datos;
    if(!D.lod){ f.push("el "+nom+" no trae la malla liviana (correr python3 scripts/modelo_lod.py "+M.url+")"); continue; }
    const t0=D.geo.index.count/3, t1=D.lod.geo.index.count/3;
    if(t1/t0>tope) f.push("la liviana del "+nom+" no es liviana: "+t1+" de "+t0+" triángulos ("+Math.round(100*t1/t0)+" %, tope "+Math.round(tope*100)+" %)");
    const nomL=D.lod.juntas.map(k=>D.j.nodes[k].name), dedos=nomL.filter(n=>/^(index|middle|pinky|ring|thumb)_/.test(n));
    if(dedos.length||nomL.length>30) f.push("el esqueleto liviano del "+nom+" tiene "+nomL.length+" huesos"+(dedos.length?" y todavía mueve dedos":""));
    const g=D.lod.geo.attributes, cu=[0,0,0,0,0,0,0,0];
    for(let k=0;k<g.kitA.count;k++){ const w=[g.kitA.getX(k),g.kitA.getY(k),g.kitA.getZ(k),g.kitA.getW(k),g.kitB.getX(k),g.kitB.getY(k),g.kitB.getZ(k),g.kitB.getW(k)]; cu[w.indexOf(Math.max(...w))]++; }
    if(cu.slice(0,zonas).some(x=>!x)) f.push("a la liviana del "+nom+" le falta una zona del uniforme ("+cu.join("/")+")");
    D.geo.computeBoundingBox(); D.lod.geo.computeBoundingBox();
    const a0=D.geo.boundingBox.max.y-D.geo.boundingBox.min.y, a1=D.lod.geo.boundingBox.max.y-D.lod.geo.boundingBox.min.y;
    if(Math.abs(a1-a0)>0.05) f.push("la liviana del "+nom+" no mide lo mismo ("+a1.toFixed(2)+" m contra "+a0.toFixed(2)+" m)");
    
    const I=modelo3dInstancia(modelo3dMaterial(null,D),D), pos=n=>I.H[n].getWorldPosition(new THREE.Vector3());
    const pie=()=>{ I.pesoLoco=0; modelo3dAndar(I,0,0); const gg=_c3dGestoVacio(); gg.legs[0].t=-0.95; modelo3dGesto(I,gg,1); I.raiz.updateMatrixWorld(true); return pos("foot_r"); };
    const p0=pie(), p0b=pie();
    if(p0b.distanceTo(p0)>0.01) f.push("el gesto del "+nom+" se acumula: la misma patada dos cuadros seguidos mueve el pie "+p0b.distanceTo(p0).toFixed(2)+" m más (el mezclador no reescribe un hueso que no cambió)");
    if(!modelo3dLod(I,true)||I.malla.geometry!==D.lod.geo||I.malla.skeleton!==I.esqLod) f.push("el "+nom+" no pasa a la malla liviana");
    if(I.H.index_01_l&&I.H.index_01_l.parent) f.push("con la liviana el "+nom+" sigue moviendo los dedos (40 huesos de más por jugador)");
    const p1=pie();
    if(p1.distanceTo(p0)>0.01) f.push("con la liviana el "+nom+" patea distinto ("+p1.distanceTo(p0).toFixed(2)+" m de diferencia en el pie)");
    try{ I.malla.skeleton.update(); }catch(e){ f.push("el esqueleto liviano del "+nom+" explota: "+e.message); }
    modelo3dLod(I,false);
    if(I.malla.geometry!==D.geo||I.malla.skeleton!==I.esq||(I.H.index_01_l&&!I.H.index_01_l.parent)) f.push("el "+nom+" no vuelve a la malla completa (o se queda sin dedos)");
    
    const est={m3d:[I], camGL:{position:new THREE.Vector3(0,1,0), fov:40}, canvas:{height:720}};
    const a=d=>{ est.camGL.position.set(0,0.9,d); _c3dLod(est); return I.lod; };
    I.raiz.position.set(0,0,0);
    if(a(40)!==true) f.push("a 40 m el "+nom+" va con la malla completa");
    if(a(3)!==false) f.push("a 3 m (penal, repetición) el "+nom+" sigue con la liviana");
    const dBorde=1.85*(720/(2*Math.tan(20*Math.PI/180)))/C3D_LOD_PX;   
    a(40); const b1=a(dBorde*0.97), b2=(a(3),a(dBorde*1.03));
    if(b1!==true||b2!==false) f.push("en el borde ("+dBorde.toFixed(1)+" m) el "+nom+" cambiaría de malla de ida y vuelta (parpadeo)");
    
    const U=I.malla.material.userData.u, sh={uniforms:{}, vertexShader:THREE.ShaderLib.lambert.vertexShader, fragmentShader:THREE.ShaderLib.lambert.fragmentShader};
    I.malla.material.onBeforeCompile(sh);
    if(!U.uCortar||U.uCortar.value!==1||sh.fragmentShader.indexOf("uCorteA")<0) f.push("el "+nom+" no corta los bordes del uniforme en línea recta (saldrían en serrucho)");
    I.malla.material.dispose(); I.mezcla.stopAllAction();
    det.push(nom+": "+t0+" → "+t1+" triángulos ("+Math.round(100*t1/t0)+" %), "+D.juntas.length+" → "+nomL.length+" huesos");
  }
  if(typeof C3D!=="undefined"&&C3D.est&&C3D.est.m3d) det.push("en este partido: "+(C3D.est.lodN||0)+" de 22 con la liviana");
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"jugadores_lod", area:"interfaz", asinc:true,
    n:"Rendimiento 3D: de lejos los jugadores van con la malla liviana (sin dedos, 25 huesos) y de cerca con la completa, sin parpadear; el uniforme se corta en línea recta",
    arreglo:"scripts/modelo_lod.py (meshes[1]+skins[1] de img/modelos/*.glb) · js/modelo3d.js (_m3dLeerGLB lod, modelo3dInstancia esqLod/dedos, modelo3dLod, M3D_GLSL_CORTES, _m3dCortes) · js/cancha3d.js _c3dLod/C3D_LOD_PX (en _c3dCuadro y _c3dCuadroUno)",
    fn:async function(){ const r=await devJugadoresLod(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}






function devC3dTele(){
  const f=[], det=[];
  if(typeof CAM3D_TV==="undefined"||typeof c3dCamTV!=="function") return {f:["no existe la cámara de la tele (CAM3D_TV / c3dCamTV en js/cancha3d.js)"],det:det};
  const A=CAM3D_TV.ancha, M=CAM3D_TV.media, pic=Math.atan2(A.alto,A.lado)*180/Math.PI;
  if(!(A.lado>=40&&A.alto>=14&&A.fov<=27)) f.push("la cámara de la tele quedó cerca o con lente corto (lado "+A.lado+", alto "+A.alto+", fov "+A.fov+"): se ven 5 jugadores y puro pasto");
  if(pic<14||pic>26) f.push("la cámara de la tele mira en "+pic.toFixed(0)+"° (tiene que ir entre 14° y 26°: más picado es vista de dron, menos no se entiende la cancha)");
  if(!(M.lado<A.lado&&M.lado>=28)) f.push("la cámara intermedia (celular / Celular papa) tiene que ir más cerca que la ancha, pero no encima (lado "+M.lado+")");
  if(c3dCamTV({canvas:{clientWidth:1280},perfil:{}})!==A) f.push("en una pantalla ancha no sale la cámara ancha");
  if(c3dCamTV({canvas:{clientWidth:390},perfil:{}})!==M) f.push("en el celular no sale la cámara intermedia (los jugadores quedarían de 4 pixeles)");
  if(c3dCamTV({canvas:{clientWidth:1280},perfil:{plano:true}})!==M) f.push("el Celular papa no usa la cámara intermedia");
  det.push("cámara a "+A.lado+" m, "+A.alto+" m de alto, lente "+A.fov+"° ("+pic.toFixed(0)+"° de picado)");
  
  const P=(typeof C3D_PERFIL!=="undefined")?C3D_PERFIL:{}, cfg=(typeof E!=="undefined"&&E&&E.config)||null;
  if(!P.alta||!P.media||!P.antigua) f.push("falta un perfil de calidad (alta / media / antigua)");
  else { if(P.alta.plano||P.media.plano) f.push("Alta y Normal tienen que usar los jugadores con modelo, no los clásicos");
    if(!P.antigua.plano) f.push("el Celular papa tiene que usar los jugadores antiguos (livianos)");
    if(!(P.alta.pr>P.media.pr&&P.media.pr>P.antigua.pr)) f.push("los tres modos no bajan de resolución en orden (alta > normal > papa)"); }
  let papa=false; try{ papa=document.documentElement.classList.contains("papa"); }catch(e){}
  if(cfg&&typeof c3dCalidad==="function"){
    const q0=cfg.c3dCalidad, j0=cfg.c3dJugadores;
    try{
      if(!papa) ["alta","media","antigua"].forEach(q=>{ cfg.c3dCalidad=q; if(c3dCalidad()!==q) f.push("eliges «"+q+"» en Ajustes y el juego usa «"+c3dCalidad()+"»"); });
      if(typeof c3dQuiereReal==="function"&&typeof modelo3dCargarReal==="function"){
        delete cfg.c3dJugadores; if(!c3dQuiereReal()) f.push("sin elegir nada salen los maniquíes: los jugadores REALISTAS tienen que ser los de siempre");
        cfg.c3dJugadores="modelo"; if(c3dQuiereReal()) f.push("pides el maniquí en Ajustes y salen los realistas igual");
      }
    } finally { if(q0===undefined) delete cfg.c3dCalidad; else cfg.c3dCalidad=q0; if(j0===undefined) delete cfg.c3dJugadores; else cfg.c3dJugadores=j0; }
    det.push("modo de ahora: "+({alta:"Alta",media:"Normal",antigua:"Celular papa"}[c3dCalidad()]||c3dCalidad()));
  }
  
  if(typeof document!=="undefined"&&typeof _c3dPastoCanvas==="function"){
    try{ const c=_c3dPastoCanvas(256), d=c.getContext("2d").getImageData(0,0,c.width,c.height).data; let r=0,g=0,b=0,n=0;
      for(let i=0;i<d.length;i+=16){ if(d[i]>200&&d[i+1]>200&&d[i+2]>200) continue; r+=d[i]; g+=d[i+1]; b+=d[i+2]; n++; }
      r/=n; g/=n; b/=n;
      if(g/r>1.9||g>125) f.push("el pasto es verde flúor (rojo "+r.toFixed(0)+", verde "+g.toFixed(0)+"): un pasto de verdad tiene el verde a menos de 1,9 veces el rojo");
      det.push("pasto rgb("+r.toFixed(0)+","+g.toFixed(0)+","+b.toFixed(0)+")");
    }catch(e){ f.push("no pude medir el pasto: "+e.message); }
  }
  if(typeof E3D_AMB!=="undefined"&&E3D_AMB.dia){ const L=E3D_AMB.dia.hemi[2]+E3D_AMB.dia.sol[1];
    if(L>1.7) f.push("la luz de día suma "+L.toFixed(2)+" (más de 1,7 quema el pasto y las camisetas blancas)"); }
  if(typeof document!=="undefined"&&typeof _e3TexPublico==="function"&&typeof E3D!=="undefined"){
    try{ const c=_e3TexPublico({tipo:"galeria",ocup:0,cols:["#cc0000","#0000cc"],nA:32,aw:8,semilla:7,fase:0}), d=c.getContext("2d").getImageData(0,0,c.width,c.height).data; let l=0,n=0;
      for(let i=0;i<d.length;i+=4){ l+=0.3*d[i]+0.59*d[i+1]+0.11*d[i+2]; n++; } l/=n;
      if(l>90) f.push("la galería vacía es cemento claro (luz "+l.toFixed(0)+" de 255, tope 90): con gente encima se ve como confeti");
      det.push("galería vacía: luz "+l.toFixed(0));
    }catch(e){ f.push("no pude medir la galería: "+e.message); }
  }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"c3d_tele", area:"interfaz",
    n:"Cancha 3D como transmisión: cámara lejos y alta con lente largo, jugadores realistas por defecto, tres modos (Alta · Normal · Celular papa), pasto natural, luz que no quema y galería en sombra",
    arreglo:"js/cancha3d.js (CAM3D_TV, c3dCamTV, c3dCalidad, c3dQuiereReal, C3D_PERFIL, _c3dPastoCanvas) · js/estadio3d.js (E3D_AMB, _e3TexPublico) · js/ui.js (Ajustes ▸ Cancha 3D: los tres modos)",
    fn:function(){ const r=devC3dTele(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}






function devParidadClubes(){
  const inf=(typeof devInformeCobertura==="function")?devInformeCobertura():null;
  if(!inf) return null;
  const H=(typeof HISTORIA_CLUBES!=="undefined")?HISTORIA_CLUBES:{};
  const todos=inf.ricos.concat(inf.medios,inf.pobres).map(c=>({id:c.id, dec:c.decisiones, arcos:c.arcos, historia:!!H[c.id], total:c.total}));
  const cc=todos.find(c=>c.id==="CC"), vara=cc?cc.total:0;
  todos.forEach(c=>{ c.pct=vara?Math.round(100*c.total/vara):0; });
  const orden=todos.slice().sort((a,b)=>a.total-b.total), med=orden.length?orden[orden.length>>1].total:0;
  return {vara:vara, clubes:todos, mediana:med, sinHistoria:todos.filter(c=>!c.historia).map(c=>c.id), flacos:orden.filter(c=>c.id!=="CC").slice(0,8), piso:orden.length?orden[0].total:0};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"paridad_clubes", area:"contenido",
    n:"Paridad entre clubes: cuánto contenido propio tiene cada club comparado con Colo-Colo (decisiones, arcos, historia). Cuenta la brecha y no deja que ninguno baje del piso",
    arreglo:"js/dev-banco.js devParidadClubes · contenido: DECISIONES con club:\"ID\" (js/data-*.js), ARCOS_EQUIPO, js/data-historia-clubes.js (scripts/historia_clubes.py con hechos verificados)",
    fn:function(){ const r=devParidadClubes(); if(!r) return _dok("sin informe de cobertura en esta partida");
      const f=[]; if(!r.vara) f.push("Colo-Colo no tiene contenido propio medible: la vara se perdió");
      r.clubes.filter(c=>c.total<6).forEach(c=>f.push(c.id+" bajó del piso: "+c.total+" cosas propias (decisiones + arcos); el piso es 6"));
      const txt="vara Colo-Colo: "+r.vara+" · mediana de los "+r.clubes.length+" clubes: "+r.mediana+" ("+Math.round(100*r.mediana/(r.vara||1))+" %) · sin historia propia: "+r.sinHistoria.length+" · los más flacos: "+r.flacos.map(c=>c.id+" "+c.total).join(", ");
      return f.length?_dmal(f.length+" club(es) bajo el piso",f.concat([txt])):_dok(txt); }});
}





function devCanchaGrande(){
  const f=[], det=[];
  if(typeof partidoCanchaGrande!=="function"||typeof canchaCine!=="function"||typeof canchaFuerte!=="function") return {f:["no existe la cancha grande (partidoCanchaGrande / canchaCine / canchaFuerte en js/ui-partido.js)"],det:det};
  if(typeof _c3dTam==="function"&&String(_c3dTam).indexOf("cv.clientWidth")<0) f.push("_c3dTam mide el canvas por su rectángulo en pantalla: girado 90° en la pantalla completa el partido se dibuja aplastado (tiene que usar clientWidth/clientHeight)");
  if(typeof document==="undefined"||!document.body) return {f:f,det:det};
  const B=document.body, teniaCine=B.classList.contains("cancha-cine"), teniaPart=B.classList.contains("en-partido");
  if(teniaCine){ det.push("(la cancha está a pantalla completa ahora: no se mide)"); return {f:f,det:det}; }
  const h=document.createElement("div"); h.className="partido-cancha cancha-grande"; h.style.visibility="hidden";
  const fl=document.createElement("div"); fl.className="flash-cancha"; fl.textContent="gol"; h.appendChild(fl);
  const bt=document.createElement("button"); bt.className="cancha-cine-btn"; bt.textContent="⛶"; h.appendChild(bt);
  try{
    B.appendChild(h); B.classList.add("en-partido","cancha-cine");
    const cs=getComputedStyle(h), r=h.getBoundingClientRect(), W=window.innerWidth, H=window.innerHeight;
    if(cs.position!=="fixed") f.push("a pantalla completa la cancha no queda fija sobre la pantalla (position "+cs.position+")");
    const mf=document.createElement("div"); mf.className="modal-fondo"; mf.style.display="none"; B.appendChild(mf); const zM=+getComputedStyle(mf).zIndex||0; mf.remove();
    if(zM&&!(+cs.zIndex<zM)) f.push("la cancha a pantalla completa (capa "+cs.zIndex+") tapa las ventanas de decisión (capa "+zM+"): el partido quedaría esperando una respuesta que no se ve");
    else if(Math.abs(r.left)>2||Math.abs(r.top)>2||Math.abs(r.width-W)>3||Math.abs(r.height-H)>3) f.push("a pantalla completa la cancha no tapa la pantalla: "+Math.round(r.left)+","+Math.round(r.top)+" "+Math.round(r.width)+"×"+Math.round(r.height)+" en una de "+W+"×"+H);
    if(W<=720&&H>W&&h.clientWidth<h.clientHeight) f.push("con el teléfono parado la cancha a pantalla completa no se gira (queda "+h.clientWidth+"×"+h.clientHeight+")");
    if(getComputedStyle(fl).position!=="absolute") f.push("el aviso de gol no va encima de la cancha: empuja la página cada vez que aparece");
    const cb=getComputedStyle(bt); if(parseFloat(cb.height)<34||parseFloat(cb.minWidth)<34) f.push("el botón ⛶ es muy chico para el dedo ("+cb.minWidth+" × "+cb.height+")");
    det.push("pantalla completa "+Math.round(r.width)+"×"+Math.round(r.height)+(h.clientWidth>h.clientHeight&&H>W?" (girada: "+h.clientWidth+"×"+h.clientHeight+")":""));
  }catch(e){ f.push("no pude medir la cancha grande: "+e.message); }
  finally{ B.classList.remove("cancha-cine"); if(!teniaPart) B.classList.remove("en-partido"); h.remove(); }
  

  if(window.innerWidth<=720){ try{
    const w=document.createElement("div"); w.className="partido-wrap"; w.style.visibility="hidden"; const pn=document.createElement("div"); pn.className="panel"; pn.textContent="x"; w.appendChild(pn);
    (document.getElementById("vista")||B).appendChild(w); const aw=w.getBoundingClientRect().width, pw=pn.getBoundingClientRect().width; w.remove();
    if(aw-pw>2) f.push("en el celular el panel del partido se encoge a su contenido ("+Math.round(pw)+" de "+Math.round(aw)+" px): en cada repintado sale angosto y después crece");
    else det.push("panel del partido a todo el ancho ("+Math.round(pw)+" px)");
  }catch(e){} }
  det.push(canchaFuerte()?"este equipo usa el modelo fuerte: la cancha se agranda":"este equipo va con el modelo antiguo o 2D: la cancha no se agranda (a propósito)");
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"cancha_grande", area:"interfaz",
    n:"Partido en el celular: con el modelo fuerte la cancha va de borde a borde y ⛶ la pone a pantalla completa (girada si el teléfono está parado); el aviso de gol no empuja la página",
    arreglo:"js/ui-partido.js (partidoCanchaGrande, canchaCine, canchaFuerte, CANCHA_CINE) · css/interfaz-club.css (bloque 7.9149: .cancha-grande, body.cancha-cine, .flash-cancha, .cancha-cine-btn) · js/cancha3d.js _c3dTam",
    fn:function(){ const r=devCanchaGrande(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}





function devAzarSano(){
  const f=[], det=[];
  if(typeof azarFijo!=="function"||typeof semilla!=="function") return {f:["no existe azarFijo / semilla"],det:det};
  const sem=["calibrar|COB|200|-10,0,10","calibrar|CC|200|-10,0,10","CC-2026","xi|COB|2026","doctor|azar|1","doctor|azar|2","doctor|azar|3","doctor|azar|4"];
  let peor=1e9, dif=0;
  sem.forEach(function(k){
    const s0=semilla(k), r=azarFijo(s0), N=40000, o=new Float64Array(N);
    let x=s0;
    for(let i=0;i<N;i++){ o[i]=r(); if(i<60){ x=(x*1103515245+12345)&0x7fffffff; if(Math.abs(o[i]-x/0x7fffffff)>1e-9) dif++; } }
    
    let per=0; for(let p=1;p<=N-48&&!per;p++){ let igual=true; for(let i=N-48;i<N;i++){ if(o[i]!==o[i-p]){ igual=false; break; } } if(igual) per=p; }
    if(per){ peor=Math.min(peor,per); f.push("la semilla «"+k+"» se repite cada "+per+" números: en tiradas largas el azar da vueltas en redondo"); }
    let m=0; const dec=new Array(10).fill(0); for(let i=0;i<N;i++){ m+=o[i]; dec[Math.min(9,Math.floor(o[i]*10))]++; if(!(o[i]>=0&&o[i]<1)) f.push("«"+k+"» dio un número fuera de [0,1): "+o[i]); }
    m/=N; const desv=Math.max.apply(null,dec.map(function(c){ return Math.abs(c-N/10)/(N/10); }));
    if(Math.abs(m-0.5)>0.02||desv>0.12) f.push("«"+k+"» no reparte parejo: media "+m.toFixed(3)+", un decil se desvía "+Math.round(desv*100)+" %");
  });
  if(dif) f.push(dif+" de los primeros 60 números de alguna semilla ya no son los de siempre: las partidas guardadas y los planteles generados cambiarían");
  det.push(sem.length+" semillas × 40.000 números: sin ciclos, parejos, y los primeros 60 de cada una idénticos a los de siempre");
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"azar_sano", area:"motor",
    n:"El azar con semilla no se repite en tiradas largas y sus primeros números son los de siempre (las partidas guardadas no cambian)",
    arreglo:"js/data-plantel.js azarFijo (secuencia de siempre hasta que se repetiría; después mulberry32). No cambiar la multiplicación por Math.imul a secas: cambia todos los mundos guardados",
    fn:function(){ const r=devAzarSano(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}











function devJugadaDelMotor(){
  const f=[], det=[];
  
  const hay={cvOrdenar:typeof cvOrdenar, _cvOrdenDecide:typeof _cvOrdenDecide, _cvOrdenPaso:typeof _cvOrdenPaso, _cvRematar:typeof _cvRematar, cvEventoMotor:typeof cvEventoMotor, cvEsperar:typeof cvEsperar,
    cvRevelar:typeof cvRevelar, cvOculto:typeof cvOculto, cvGolSinVer:typeof cvGolSinVer, cvCanchaViva:typeof cvCanchaViva, _pasoTrasTramo:typeof _pasoTrasTramo};
  const falta=Object.keys(hay).filter(function(n){ return hay[n]!=="function"; });
  if(falta.length) return {f:["falta la jugada del motor en la cancha: "+falta.join(", ")],det:det};
  const paso=0.033, correr=function(st,seg,cada){ for(let t=0;t<seg;t+=paso){ _cvStep(null,paso,st); if(cada&&cada(t)===false) break; } };
  
  { const st=_cvNuevoEstado(null); let tiros=0, prev=null; correr(st,90,function(){ if(st.pase&&st.pase.tiro&&st.pase!==prev){ tiros++; prev=st.pase; } });
    if(tiros) f.push("en 90 s de juego suelto la cancha inventó "+tiros+" remate(s) que el motor nunca contó"); }
  
  let fis=0, guion=0, sinRed=0, lejos=0, ajeno=0, erro=0, tGol=[], N=40;
  for(let k=0;k<N;k++){
    const st=_cvNuevoEstado(null), mio=k%2===0; correr(st,3+((k*7)%11));
    if(st.seq||st.orden) continue;
    cvOrdenar(st,"gol",mio,{quien:"x"}); const od=st.orden; let visto=false, medido=false, t0=0;
    correr(st,24,function(t){ t0=t;
      if(od.remato&&!medido&&st.pase){ medido=true; const p=st.jug[od.rematador]; if(!p||Math.hypot((p.x-st.pase.x0)*105,(p.y-st.pase.y0)*68)>1.6) lejos++; if(p&&p.mio!==mio) ajeno++; }
      if(st.seq&&st.seq.red){ visto=true; return false; } });
    if(!visto){ sinRed++; continue; }
    if(st.seq.fisico) fis++; else { guion++; if(od.remato) erro++; } tGol.push(t0);
  }
  if(erro>2) f.push(erro+" de "+N+" remates «de gol» no entraron (cruzan la línea por fuera del palo o los tapan): el gol terminó saliendo por el guion, tarde");
  if(sinRed) f.push(sinRed+" de "+N+" goles ordenados no terminaron con la pelota en la red");
  if(fis<N*0.7) f.push("solo "+fis+" de "+N+" goles se jugaron con la física (el resto cayó al guion): la orden no está saliendo");
  if(lejos) f.push(lejos+" remate(s) salieron con el rematador a más de 1,6 m de la pelota: la pelota se movió sola");
  if(ajeno) f.push(ajeno+" gol(es) los remató un jugador del otro equipo");
  tGol.sort(function(a,b){ return a-b; });
  det.push("goles: "+fis+" con física + "+guion+" con guion de "+N+" (mediana "+(tGol.length?tGol[tGol.length>>1].toFixed(1):"?")+" s)");
  
  let cumpl=0, M=20;
  for(let k=0;k<M;k++){ const st=_cvNuevoEstado(null); correr(st,3+((k*5)%9)); if(st.seq) continue;
    cvOrdenar(st,k%2?"atajada":"afuera",k%3===0,{}); const od=st.orden; correr(st,CV_ORDEN.tope+3,function(){ return !!st.orden; }); if(od.cumplida) cumpl++; }
  if(cumpl<M*0.75) f.push("solo "+cumpl+" de "+M+" remates ordenados (atajado / afuera) llegaron a rematarse en su plazo");
  det.push("remates: "+cumpl+" de "+M+" cumplidos");
  
  { const st=_cvNuevoEstado(null); st.ball.x=0.4; st.ball.y=0.3; st.own=-1; _cvArmarGol(st,1,"x",30,{tipo:"jugada",noms:[],guion:true});
    cvCorteYa(st); const R=st.seq.guion.R.filter(function(r){ return r.i>=0; }); let gestos=0; const visto={};
    for(let n=0;n<700&&st.seq&&!st.seq.red;n++){ _cvStep(null,0.02,st); st.jug.forEach(function(p,i){ if(p._acc&&!visto[i]){ visto[i]=true; gestos++; } }); }
    if(gestos<Math.min(2,R.length)) f.push("en el gol con guion los jugadores no hacen el gesto del toque ("+gestos+" de "+R.length+"): la pelota pasa por su lado");
    if(!R.some(function(r){ return r.toma; })) f.push("en el gol con guion la primera pelota sale sola: nadie llega a jugarla"); }
  
  const fuente=String(pintarPartido)+String(actualizarPartidoVivo);
  if(!(fuente.match(/cvGolSinVer\(/g)||[]).length) f.push("pintarPartido / actualizarPartidoVivo no esperan a la cancha: el marcador cuenta el gol antes de que se vea");
  if(String(pasoEnVivo).indexOf("cvEventoMotor")<0) f.push("el tramo del partido no le avisa a la cancha lo que pasó (cvEventoMotor)");
  if(typeof _c3dSincronizar==="function"&&!/seq\.red\|\|/.test(String(_c3dSincronizar))) f.push("el cartel del gol en 3D sale antes de que la pelota entre");
  if(cvEsperar({modo:"simular"},function(){} )!==false) f.push("en modo simular (sin cancha) la pantalla se queda esperando");
  if(cvCanchaViva({modo:"dirigir",terminado:true})) f.push("con el partido terminado la cancha sigue contando como viva");
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"jugada_del_motor", area:"motor", pesado:true,
    n:"El partido es una sola cosa: lo que decide el motor (gol, remate atajado, remate afuera) se JUEGA en la cancha con la misma física, y el marcador y el ¡GOOOL! salen después de verlo",
    arreglo:"js/cancha.js (cvOrdenar, _cvOrdenDecide, _cvOrdenPaso, _cvRematar, cvEventoMotor, cvEsperar/cvRevelar/cvGolSinVer, _cvGuionGol toma y toques) · js/ui-partido.js (pasoEnVivo → _pasoTrasTramo, pintarPartido, actualizarPartidoVivo) · js/cancha3d.js (cartel)",
    fn:function(){ return _dazar(function(){ const r=devJugadaDelMotor(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }); }});
}






function devTelaJugadores(){
  const f=[], det=[];
  if(typeof M3D_GLSL_TELA!=="string"||typeof M3D_GLSL_TELA_U!=="string"||typeof _m3dTexNumeros!=="function"||typeof _m3dLuz!=="function") return {f:["falta la tela de los jugadores (M3D_GLSL_TELA en js/modelo3d.js)"],det:det};
  const llaves=function(t){ return (t.match(/\{/g)||[]).length-(t.match(/\}/g)||[]).length; };
  if(llaves(M3D_GLSL_TELA)!==0||llaves(M3D_GLSL_TELA_U)!==0) f.push("el sombreador de la tela no cierra sus llaves: no compila y los jugadores salen negros o no salen");
  if(typeof THREE==="undefined"){ det.push("sin three.js cargado acá: se revisó solo el texto del sombreador"); }
  else {
    const falso=function(){ return {uniforms:{}, vertexShader:"#include <common>\n#include <begin_vertex>\n#include <project_vertex>", fragmentShader:"#include <common>\nvec4 diffuseColor = vec4( diffuse, opacity );"}; };
    const mats=[["maniquí",modelo3dMaterial(null,null)]];
    if(typeof _m3dMaterialReal==="function") mats.push(["realista",_m3dMaterialReal(null,{tex:null,extra:{}})]);
    mats.forEach(function(par){ const m=par[1], sh=falso(); try{ m.onBeforeCompile(sh); }catch(e){ f.push("el material del "+par[0]+" revienta al armarse: "+e.message); return; }
      if(sh.fragmentShader.split("m3dNumero(").length-1<3||sh.fragmentShader.indexOf("kc=uVivo")<0) f.push(    "el "+par[0]+" no lleva la tela (número, vivos, pliegues): camiseta lisa de maniquí");
      if(llaves(sh.fragmentShader)!==0) f.push("el sombreador del "+par[0]+" quedó con las llaves descuadradas");
      
      [["#f4f4f4","#111111","camiseta blanca"],["#12203f","#12203f","camiseta oscura con short igual"]].forEach(function(c){
        modelo3dPintar(m,{piel:"#c68b5c",camiseta:c[0],short:c[1],medias:c[0],botines:"#111",pelo:"#111",num:10});
        const U=m.userData.u, lum=function(C){ return 0.2126*C.r+0.7152*C.g+0.0722*C.b; }, lc=lum(U.uKit.value[1]);
        if(Math.abs(lum(U.uNumCol.value)-lc)<0.25) f.push(par[0]+", "+c[2]+": el número no contrasta con la camiseta (no se lee)");
        if(Math.abs(lum(U.uVivo.value)-lc)<0.08) f.push(par[0]+", "+c[2]+": el vivo del cuello y las mangas es del mismo tono que la camiseta");
        if(U.uNum.value!==10||U.uTela.value!==1) f.push(par[0]+": pintar no deja el dorsal o la tela puestos"); });
      modelo3dPintar(m,{camiseta:"#fff",short:"#000",num:7,tela:false}); if(m.userData.u.uTela.value!==0) f.push(par[0]+": la tela no se puede apagar");
      m.dispose(); });
    
    const t=_m3dTexNumeros(), c=t&&t.image;
    if(!c||!c.getContext) f.push("no existe la textura de los números");
    else { const d=c.getContext("2d").getImageData(0,0,c.width,c.height).data, w=c.width/10, tinta=[];
      for(let k=0;k<10;k++){ let n=0; for(let y=0;y<c.height;y+=2) for(let x=Math.floor(k*w);x<Math.floor((k+1)*w);x+=2) if(d[(y*c.width+x)*4]>128) n++; tinta.push(n); }
      if(tinta.some(function(n){ return n<20; })) f.push("al dorsal le faltan cifras (sin tinta): "+tinta.join(","));
      if(tinta[1]>=tinta[8]) f.push("las cifras del dorsal se ven iguales (el 1 pesa lo mismo que el 8): la fuente no cargó");
      det.push("dorsal: 10 cifras"); }
  }
  
  if(typeof C3D!=="undefined"&&C3D.est&&C3D.est.m3d&&C3D.est.m3d.length===22){
    const N=C3D.est.m3d.map(function(I){ const u=I.malla.material.userData.u; return u&&u.uNum?u.uNum.value:0; });
    if(N.some(function(n){ return !(n>=1&&n<=99); })) f.push("hay jugadores sin dorsal en la cancha: "+N.join(","));
    [N.slice(0,11),N.slice(11)].forEach(function(e,k){ if(new Set(e).size!==11) f.push("el equipo "+(k?"rival":"propio")+" repite dorsales: "+e.join(",")); });
    det.push("en la cancha: los 22 con dorsal");
  }
  
  if(typeof c3dConsola!=="function"||typeof c3dClave!=="function") f.push("falta el estilo consola (c3dConsola / c3dClave en js/cancha3d.js)");
  else if(typeof E!=="undefined"&&E&&E.config){ const a=E.config.c3dLook;
    try{ E.config.c3dLook="consola"; if(!c3dConsola()||!/\+consola$/.test(c3dClave())) f.push("eliges el estilo consola y la escena no cambia");
      E.config.c3dLook=""; if(c3dConsola()) f.push("el estilo consola no se puede apagar"); }
    finally{ if(a===undefined) delete E.config.c3dLook; else E.config.c3dLook=a; }
    if(typeof C3D!=="undefined"&&C3D.est&&C3D.est.consola&&C3D.est.canvas.width>C3D_CONSOLA_ANCHO+40) f.push("el estilo consola dibuja a "+C3D.est.canvas.width+" puntos de ancho (tope "+C3D_CONSOLA_ANCHO+"): no se ve el pixel");
    det.push("estilo consola: "+(c3dConsola()?"puesto":"apagado")); }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"tela_jugadores", area:"interfaz",
    n:"Jugadores 3D con tela (pliegues, vivos, escudo, dorsal en la espalda, medias con vuelta) y estilo consola pixelado: nada de camisetas lisas de maniquí",
    arreglo:"js/modelo3d.js (M3D_GLSL_TELA, M3D_GLSL_TELA_U, _m3dTexNumeros, _m3dTelaU, modelo3dPintar: num / vivo / numCol / tela) · js/cancha3d.js (num en la pintada, c3dConsola, c3dClave, C3D_CONSOLA_ANCHO, _c3dTam) · js/ui.js (Ajustes ▸ Estilo consola)",
    fn:function(){ const r=devTelaJugadores(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

;
/* ==== js/dev-3d.js ==== */
"use strict";






function devEstadiosChile(){
  const f=[], det=[]; if(typeof E3D_REAL==="undefined"||typeof e3dPaisajeDe!=="function") return {f:["falta js/data-estadios3d.js"],det:det};
  const hex=/^#[0-9a-f]{6}$/i, lista=[].concat(typeof LIGA_2026!=="undefined"?LIGA_2026:[],typeof LIGA_B_2026!=="undefined"?LIGA_B_2026:[]).map(c=>c.id);
  const sin=lista.filter(id=>!E3D_REAL[id]); if(sin.length) f.push(sin.length+" club(es) sin estadio propio (salen genéricos): "+sin.join(", "));
  const usados={}; Object.keys(E3D_REAL).forEach(id=>{ const R=E3D_REAL[id];
    if(!CLUB_META[id]) f.push(id+": no existe en CLUB_META (¿sigla mal escrita?)");
    if(!R.s||!R.s.length||R.s.some(c=>!hex.test(c))) f.push(id+": butacas sin color válido");
    if(R.r&&!E3D_PAISAJE[R.r]) f.push(id+": el paisaje «"+R.r+"» no existe"); usados[R.r||"?"]=(usados[R.r||"?"]||0)+1;
    ["f","tc","pal"].forEach(k=>{ if(R[k]) Object.keys(R[k]).forEach(l=>{ if(["pac","and","oes","est"].indexOf(l)<0) f.push(id+": lado «"+l+"» no existe en "+k); }); }); });
  const CC=E3D_REAL.CC; if(!CC||CC.r!=="macul"||!CC.pal) f.push("el Monumental perdió sus palcos o la vista a la cordillera desde Macul");
  det.push(lista.length+" clubes de Primera y B · "+Object.keys(E3D_REAL).length+" estadios con ficha · "+Object.keys(usados).length+" paisajes en uso");
  return {f:f,det:det};
}

async function devPelotaEnRed(){
  if(typeof THREE==="undefined"&&typeof cargarThree==="function"){ try{ await Promise.race([cargarThree(),new Promise(ok=>setTimeout(ok,8000))]); }catch(e){} }
  const f=[], det=[]; if(typeof cvPelotaEnRed!=="function"||typeof _cvFisicaPelota!=="function") return {f:["falta cvPelotaEnRed (js/cancha.js)"],det:det};
  let tocaron=0, n=0, hondo=0; const F=CV_FIS;
  [1,-1].forEach(lado=>[8,18,30].forEach(v=>[0.1,1.1,2.2].forEach(h=>[0,-3.3,3.3].forEach(x=>{ n++;
    const st={jug:[],ball:{x:lado>0?1.0005:-0.0005,y:0.5+x/F.A,z:h/F.alto,vx:v*lado,vy:x*0.8,vz:0},redToco:false,own:-1}, b=st.ball;
    for(let i=0;i<120;i++){ _cvFisicaPelota(st,1/60); cvPelotaEnRed(st); const p=(lado>0?b.x-1:-b.x)*F.L; hondo=Math.max(hondo,p);
      if(p>CV_RED.fondo+0.25){ f.push("a "+v+" m/s y "+h+" m la pelota atraviesa la red ("+p.toFixed(2)+" m)"); break; }
      if(p<0){ f.push("a "+v+" m/s y "+h+" m la pelota del gol vuelve a la cancha"); break; }
      if(Math.abs(b.y-0.5)*F.A>CV_RED.ancho||(b.z||0)*F.alto>CV_RED.alto+0.05){ f.push("a "+v+" m/s la pelota sale por el costado o el techo del arco"); break; } }
    if(st.redToco) tocaron++; }))));
  if(tocaron<n*0.66) f.push("solo "+tocaron+" de "+n+" goles tocan la red: se frena antes de llegar");
  det.push(tocaron+" de "+n+" goles tocan la red · fondo máximo "+hondo.toFixed(2)+" m");
  if(typeof red3dCrear==="function"&&typeof THREE!=="undefined"){
    try{ const g=new THREE.Group(), N=red3dCrear(g,1), est={redes:[N],bola:{position:new THREE.Vector3(1,1,52.9)}}; let max=0;
      for(let i=0;i<60;i++){ const b=est.bola.position; b.z=Math.min(54.2,b.z+18/60); red3dCuadro(est,1/60); max=Math.max(max,N.max); }
      if(!N.golpes||max<0.12) f.push("el gol no infla la red 3D (se movió "+max.toFixed(2)+" m)"); if(max>1.4) f.push("la red se estira "+max.toFixed(2)+" m: explotó el resorte");
      for(let i=0;i<300;i++) red3dCuadro(est,1/60); est.bola.position.set(0,0.1,0); for(let i=0;i<300;i++) red3dCuadro(est,1/60);
      if(N.max>0.02||N.viva>0) f.push("la red no se queda quieta después del gol (gasta cálculo todo el partido)");
      det.push("la red 3D se infla "+max.toFixed(2)+" m y se calma"); N.geo.dispose();
    }catch(e){ f.push("la red 3D explotó: "+e.message); } }
  return {f:f,det:det};
}

function devVueloBalonParado(){
  const f=[], det=[]; if(typeof _bpCamino!=="function") return {f:["falta _bpCamino (js/bp3d.js)"],det:det};
  const Z=BP3D.ARCO.z, b={x:2,z:Z-22,lado:1}, d={x:-2.8,y:2,z:Z}, V=_bpVuelo(Math.hypot(d.x-b.x,d.z-b.z),d.y,21);
  [0,1.8,-1.8].forEach(r=>{ const a=_bpCamino(b,d,V,r,0), z=_bpCamino(b,d,V,r,1); if(Math.hypot(a.x-b.x,a.z-b.z)>0.02) f.push("con rosca "+r+" la pelota no parte de donde está"); if(Math.hypot(z.x-d.x,z.z-d.z,z.y-d.y)>0.05) f.push("con rosca "+r+" la pelota no llega a la mira"); });
  const u=_bpFracInv(9.15/Math.hypot(d.x-b.x,d.z-b.z)), recta=_bpCamino(b,d,V,0,u), der=_bpCamino(b,d,V,1.8,u), abre=recta.x-der.x;
  if(abre<1) f.push("la rosca a la derecha se abre "+abre.toFixed(2)+" m en la barrera (menos de 1 m no la esquiva)");
  const v0=_bpCamino(b,d,V,0,0.05).z-b.z, v1=d.z-_bpCamino(b,d,V,0,0.95).z; if(!(v1<v0*0.92)) f.push("la pelota no pierde velocidad en el aire");
  const malo=_bpRosca({rosca:1,pat:{nivel:55,rasgos:[]}}), crack=_bpRosca({rosca:1,pat:{nivel:55,rasgos:["tiro libre"]}}); if(!(crack>malo*1.5)) f.push("al que sabe pegarle la pelota le dobla lo mismo que al que no");
  det.push("rosca: "+abre.toFixed(2)+" m en la barrera · llega al "+Math.round(v1/v0*100)+"% de la velocidad de salida · mal pateador "+malo.toFixed(1)+" m, especialista "+crack.toFixed(1)+" m");
  return {f:f,det:det};
}

function devTomasTele(){
  const f=[], det=[]; if(typeof c3dEntradaQuiere!=="function") return {f:["falta js/entrada3d.js"],det:det};
  const c=E.config||(E.config={}), g=c.c3dIntro, P={min:0}, est={P:P,perfil:{},estadio:{plan:{}}};
  try{ delete c.c3dIntro; if(!c3dEntradaQuiere(est)) f.push("la entrada de la tele no parte al empezar el partido");
    P._entrada=true; if(c3dEntradaQuiere(est)) f.push("la entrada de la tele se repite en el mismo partido"); P._entrada=false; P.min=20; if(c3dEntradaQuiere(est)) f.push("la entrada de la tele parte con el partido andando");
    P.min=0; c.c3dIntro=false; if(c3dEntradaQuiere(est)) f.push("Ajustes apaga la entrada y sale igual");
  } finally { if(g===undefined) delete c.c3dIntro; else c.c3dIntro=g; }
  if(ENTRADA3D.dur>8) f.push("la entrada dura "+ENTRADA3D.dur+" s: más de 8 aburre"); det.push("entrada "+ENTRADA3D.dur+" s, una vez por partido y se puede apagar");
  const e=typeof C3D!=="undefined"&&C3D.est; if(e&&e.estadio&&e.estadio.techoPac&&!e.entrada&&!e.rep&&!e.bp){ const p=e.camGL.position; if(p.x>E3_LAT&&e.estadio.techoPac.visible) f.push("el techo de la tribuna principal tapa la cancha a la cámara de la tele"); else det.push("el techo de la tribuna principal no tapa la cámara"); }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  const _d3=(id,n,arreglo,mide)=>devDoctorRegistrar({id:id,area:"interfaz",n:n,arreglo:arreglo,asinc:mide===devPelotaEnRed,fn:function(){ const di=r=>r.f.length?_dmal(r.f.length+" problema(s)",r.f.slice(0,12).concat(r.det)):_dok(r.det.join(" · ")), r=mide(); return r&&r.then?r.then(di):di(r); }});
  _d3("estadios_chile","Cada club de Primera y Primera B tiene su estadio 3D (butacas, techos, palcos) y el paisaje de su ciudad","js/data-estadios3d.js: una línea por club en E3D_REAL",devEstadiosChile);
  _d3("gol_en_la_red","En el gol la pelota llega a la red, la infla y queda adentro del arco","js/cancha.js cvPelotaEnRed/CV_RED · js/red3d.js · js/bp3d.js (A.red)",devPelotaEnRed);
  _d3("vuelo_balon_parado","Tiro libre y penal: el aire frena la pelota, la rosca se abre y vuelve, y la barrera usa el mismo camino que se ve","js/bp3d.js _bpCamino/_bpFrac/_bpRosca",devVueloBalonParado);
  _d3("tomas_tele","La entrada de la tele sale una vez, se puede apagar y ningún techo tapa la cámara","js/entrada3d.js · js/estadio3d.js (S.techoPac)",devTomasTele);
}

;
/* ==== js/dev-orden.js ==== */
"use strict";





function _docComoCelu(fn){
  var es=window.esMovil, mem=JSON.stringify(plegarMemoria()), set=Store.set, sec=SEC;
  try{ window.esMovil=function(){ return true; }; Store.set=function(k){ if(k==="futbolini8_plegados") return; return set.apply(Store,arguments); }; _plegMem={}; return fn(); }
  finally{ window.esMovil=es; Store.set=set; try{ _plegMem=JSON.parse(mem); }catch(e){ _plegMem={}; } SEC=sec; render(); }
}
devDoctorRegistrar({id:"celu_paneles", area:"interfaz", n:"En el celu los paneles se pliegan: abre lo primero y lo urgente, y los atajos abren el panel al que te llevan", arreglo:"js/plegar.js (plegarVista, plegarAbrir) · js/ui.js _resaltar · css/estilo8.css ▸ 7.9155", fn:function(){
  if(typeof document==="undefined"||!document.body||!E||!E.club) return _dok("sin partida");
  if(typeof plegarVista!=="function") return _dmal("falta js/plegar.js");
  var f=[], n=0, pleg=0;
  _docComoCelu(function(){
    ["mercado","institucion","finanzas","vida"].forEach(function(s){
      irA("escritorio"); irA(s);
      var ps=[].slice.call(document.querySelectorAll("#vista .panel.plegable")), cer=ps.filter(function(p){ return p.classList.contains("plegado"); }); n+=ps.length; pleg+=cer.length;
      if(ps.length<3){ f.push(s+": solo "+ps.length+" panel(es) se pliegan"); return; }
      if(!cer.length) f.push(s+": parte todo abierto");
      cer.filter(function(p){ return p.matches(".grave,.alerta"); }).forEach(function(p){ f.push(s+": un panel urgente parte cerrado: "+_tituloPanel(p)); });
      ps.forEach(function(p){ if(p.querySelectorAll(":scope > .cab > .pleg").length!==1) f.push(s+": «"+_tituloPanel(p)+"» tiene "+p.querySelectorAll(":scope > .cab > .pleg").length+" flechas"); });
      if(cer[0]){ var c=cer[0], cab=c.querySelector(":scope > .cab"); cab.click(); if(c.classList.contains("plegado")) f.push(s+": tocar la cabecera no abre el panel"); cab.click(); if(!c.classList.contains("plegado")) f.push(s+": tocarla otra vez no lo cierra");
        plegarAbrir(c.querySelector(".cuerpo")||c); if(c.classList.contains("plegado")) f.push(s+": un atajo te lleva a un panel cerrado"); }
    });
  });
  return f.length?_dmal(f.length+" problema(s)",f):_dok(n+" paneles plegables en 4 secciones · "+pleg+" parten cerrados · tocar abre y cierra");
}});
devDoctorRegistrar({id:"finanzas_orden", area:"economia", n:"Finanzas: un solo diagnóstico, los números calzan con el motor y ningún botón paga más de lo que hay", arreglo:"js/ui.js estadoPlata, _finComoEstamos, vistaFinanzas (fila Abonar)", fn:function(){
  if(typeof document==="undefined"||!document.body||!E||!E.club) return _dok("sin partida");
  var f=[], snap=clonarPartida(E), sec=SEC, gu=window.guardar, co=window.confirm, av=window.aviso, casos=0;
  try{
    window.guardar=function(){}; window.confirm=function(){ return true; }; window.aviso=function(){};
    [[1200,3000,"mixto"],[40,2500,"sin caja"],[900,0,"sin deuda"],[90000,300,"rico"]].forEach(function(c){
      casos++; E.plata=c[0]; E.deuda=c[1]; irA("escritorio"); irA("finanzas");
      var v=document.getElementById("vista"), x=estadoPlata(), como=v.querySelectorAll(".fin-como");
      if(como.length!==1){ f.push(c[2]+": hay "+como.length+" paneles de diagnóstico"); return; }
      if(Math.abs(x.neto-(ingresoSemanal()+taquillaSemanal()-costoSemanal()-Math.min(cuotaDeuda(),E.deuda)))>0.3) f.push(c[2]+": el resultado semanal no es entra menos sale"); if(E.deuda>0&&!/Cuota de la deuda/.test(v.textContent)) f.push(c[2]+": la cuota de la deuda no se muestra");
      if((x.nivel==="verde")!==!!como[0].querySelector(".resul.bien")) f.push(c[2]+": el color no calza con el estado ("+x.nivel+")");
      var pasos=como[0].querySelectorAll(".fin-paso"); if(!pasos.length||pasos.length>3) f.push(c[2]+": "+pasos.length+" pasos (van 1 a 3)");
      [].forEach.call(pasos,function(p){ if(!p.querySelector("button")||!p.querySelector("button").onclick) f.push(c[2]+": un paso sin botón: "+p.textContent.slice(0,40)); });
      var tit=[].map.call(v.querySelectorAll(".panel > .cab"),function(q){ return q.textContent.replace(/\?$/,"").trim(); }), rep=tit.filter(function(t,i){ return tit.indexOf(t)!==i; }); if(rep.length) f.push(c[2]+": paneles repetidos: "+rep.join(", "));
      var fila=[].filter.call(v.querySelectorAll(".fin-fila"),function(q){ return /Abonar/.test(q.textContent); })[0]; if(!fila){ f.push(c[2]+": falta la fila Abonar"); return; }
      var bs=fila.querySelectorAll("button"), todo=bs[bs.length-1], a=E.plata, d=E.deuda;
      if(!todo.disabled){ todo.click(); if(E.plata<0||E.deuda<0) f.push(c[2]+": «Todo» dejó caja "+E.plata+" y deuda "+E.deuda); if(Math.round(a-E.plata)!==Math.round(d-E.deuda)) f.push(c[2]+": pagó "+(a-E.plata)+" y la deuda bajó "+(d-E.deuda)); }
      else if(a>=1&&d>=1) f.push(c[2]+": con caja y deuda no deja abonar todo");
    });
  } catch(e){ f.push("Finanzas se cae: "+e.message); }
  finally{ window.guardar=gu; window.confirm=co; window.aviso=av; restaurarPartida(snap); SEC=sec; render(); }
  return f.length?_dmal(f.length+" problema(s)",f):_dok(casos+" cajas distintas: un diagnóstico, pasos con botón y abonos que calzan peso a peso");
}});
devDoctorRegistrar({id:"calendario_meses", area:"interfaz", n:"Calendario por mes: están todos los partidos, una vez, y el mes del próximo parte abierto", arreglo:"js/calendario-sofa.js _csPartidos (details.cs-mesc)", fn:function(){
  if(typeof document==="undefined"||!document.body||!E||!E.club) return _dok("sin partida");
  if(!(typeof mundoEra2026==="function"&&mundoEra2026()&&E.mundo&&E.mundo.ver===2)) return _dok("otra época: usa el calendario clásico");
  var f=[], u=_csUI(), tab=u.tab, fil=u.filtro, mes=u.meses, sec=SEC, d=document.createElement("div"), tot=(E.calendario||[]).length;
  try{ u.filtro="todos"; u.meses=null; _csPartidos(d);
    var filas=d.querySelectorAll(".cs-mesc .cs-fila").length, sum=[].reduce.call(d.querySelectorAll(".cs-mesc > summary span"),function(a,s){ return a+(parseInt(s.textContent,10)||0); },0), prox=proximoPartido();
    if(filas!==tot) f.push("hay "+filas+" partidos en la lista y "+tot+" en tu calendario"); if(sum!==tot) f.push("los títulos de los meses suman "+sum+" partidos y son "+tot);
    if(prox){ var p=d.querySelector(".cs-fila.prox"); if(!p) f.push("el próximo partido no está marcado"); else if(!p.closest("details").open) f.push("el mes del próximo partido parte cerrado"); }
    var ab=d.querySelectorAll(".cs-mesc[open]").length; if(ab>2) f.push(ab+" meses parten abiertos");
  } catch(e){ f.push("se cae: "+e.message); } finally{ u.tab=tab; u.filtro=fil; u.meses=mes; SEC=sec; }
  return f.length?_dmal(f.length+" problema(s)",f):_dok(tot+" partidos en "+d.querySelectorAll(".cs-mesc").length+" meses");
}});


devDoctorRegistrar({id:"barra_jerarquia", area:"interfaz", n:"Barra: caja y deuda grandes, lo tuyo junto, cada tarjeta abre su sección, y ningún brillo tapa la letra de un botón",
  arreglo:"js/ui.js ▸ pintarBarra · css/base.css ▸ .bd-plata, .bd-yo, .btn-aqua::after (z-index:-1)", fn:function(){
  if(typeof document==="undefined"||!document.getElementById("barraDatos")||!E||!E.club) return _dok("sin partida");
  var f=[], sec=SEC, snap=clonarPartida(E), gu=window.guardar, bd=document.getElementById("barraDatos"), ids=SECCIONES.map(function(x){ return x[0]; });
  try{ window.guardar=function(){}; pintarBarra(); var T=[].slice.call(bd.querySelectorAll(".bd")), n=T.map(function(x){ return x.querySelector(".k").textContent; });
    ["Fecha","Caja","Deuda","Tu plata","Capital","Imagen"].forEach(function(k){ if(n.filter(function(x){ return x===k; }).length!==1) f.push("«"+k+"» aparece "+n.filter(function(x){ return x===k; }).length+" veces"); });
    if(bd.children.length>5) f.push(bd.children.length+" tarjetas sueltas: la barra vuelve a pesar todo igual");
    if(window.innerWidth>1100&&bd.offsetWidth){ var px=function(q){ return parseFloat(getComputedStyle(bd.querySelector(q)).fontSize); }; if(!(px(".bd-plata .v")>px(".bd-yo .v")*1.2)) f.push("la caja no se ve más grande que lo secundario"); }
    for(var i=0;i<T.length;i++){ var d=[].slice.call(bd.querySelectorAll(".bd"))[i]; if(typeof d.onclick!=="function"){ f.push("«"+n[i]+"» no abre nada"); continue; } SEC="escritorio"; d.onclick(); if(ids.indexOf(SEC)<0||SEC==="escritorio") f.push("«"+n[i]+"» lleva a «"+SEC+"»"); }
    var b=el("button","btn-aqua","Prueba"); document.body.appendChild(b); var c=getComputedStyle(b,"::after"); if(c.display!=="none"&&c.content!=="none"&&!(parseInt(c.zIndex,10)<0)) f.push("el brillo del botón va sobre la letra (z-index "+c.zIndex+")"); b.remove();
  } catch(e){ f.push("se cae: "+e.message); } finally{ window.guardar=gu; restaurarPartida(snap); SEC=sec; render(); }
  return f.length?_dmal(f.length+" problema(s)",f):_dok(n.length+" datos en "+bd.children.length+" tarjetas, todas llevan a su sección");
}});

;
/* ==== js/dev-temporada.js ==== */
"use strict";







var _dtAnio=0, _dtTexto=null, _dtForma="fichaje";
function _dtBorrador(anio){ return "futbolini_borrador_temporada_"+anio; }

function temporadaAgregarLinea(texto,seccion,linea){
  const L=String(texto||"").split("\n"), es=x=>{ const m=x.match(/^\s*\[(.+?)\]/); return m?_tempNorm(m[1]):null; }, k=_tempNorm(seccion);
  let i=L.findIndex(x=>es(x)===k);
  if(i<0) return L.join("\n").replace(/\s*$/,"")+"\n\n["+seccion+"]\n"+linea+"\n";
  let fin=i+1, j=i+1; for(;j<L.length&&!es(L[j]);j++) if(L[j].trim()) fin=j+1;
  L.splice(fin,0,linea); return L.join("\n");
}
function devPintarTemporada(cont){
  const TT=temporadasDisponibles(); if(!_dtAnio||TT.indexOf(_dtAnio)<0) _dtAnio=TT[TT.length-1]||0;
  const pinta=()=>{ cont.innerHTML=""; devPintarTemporada(cont); };
  const fila=el("div","fichas dev-tabs");
  TT.forEach(a=>{ const b=el("button","ficha",String(a)); b.setAttribute("aria-pressed",a===_dtAnio?"true":"false"); b.onclick=()=>{ _dtAnio=a; _dtTexto=null; pinta(); }; fila.appendChild(b); });
  const sig=(TT[TT.length-1]||2026)+1, nb=el("button","ficha","➕ "+sig);
  nb.onclick=()=>{ if(temporadaGuardar(sig,temporadaMolde(sig))){ _dtAnio=sig; _dtTexto=null; pinta(); } else aviso("Este navegador no deja guardar"); };
  fila.appendChild(nb); cont.appendChild(fila);
  if(!_dtAnio) return;
  const anio=_dtAnio;
  if(_dtTexto==null){ try{ _dtTexto=localStorage.getItem(_dtBorrador(anio)); }catch(e){} if(_dtTexto==null) _dtTexto=temporadaTexto(anio); }
  const ta=el("textarea","dev-ta dt-texto"); ta.value=_dtTexto; ta.spellcheck=false; ta.rows=16; ta.setAttribute("aria-label","Texto de la temporada "+anio);
  const res=el("div","dt-res"), leer=()=>leerTemporada(anio,ta.value);
  const irA=n=>{ const L=ta.value.split("\n"); let p=0; for(let i=0;i<n-1;i++) p+=L[i].length+1; ta.focus(); ta.setSelectionRange(p,p+(L[n-1]||"").length); ta.scrollTop=Math.max(0,(n-4)*(ta.scrollHeight/Math.max(1,L.length))); };
  let T=null, bUsar=null;
  const revisar=()=>{
    _dtTexto=ta.value; try{ if(_dtTexto!==temporadaTexto(anio)) localStorage.setItem(_dtBorrador(anio),_dtTexto); else localStorage.removeItem(_dtBorrador(anio)); }catch(e){}
    T=leer(); plantelesTemporada(T); res.innerHTML="";
    const v=el("p","mini"); v.textContent=T.errores.length?("❌ "+T.errores.length+" cosa(s) por corregir"):("✅ Se lee bien: "+T.lineas+" líneas"); v.className="dt-veredicto "+(T.errores.length?"mal":"bien"); res.appendChild(v);
    T.errores.concat(T.avisos).slice(0,30).forEach((x,i)=>{ const b=el("button","dt-linea"+(i<T.errores.length?" mal":"")); b.type="button"; b.textContent=(x.linea?"Línea "+x.linea+": ":"")+x.t; if(x.linea) b.onclick=()=>irA(x.linea); res.appendChild(b); });
    if(!T.errores.length) resumenTemporada(T).forEach(x=>{ const p=el("p","mini"); p.textContent=x; res.appendChild(p); });
    if(bUsar) bUsar.disabled=!!T.errores.length||_dtTexto===temporadaTexto(anio);
  };
  
  const fr=el("div","dt-forma"), tipos=[["fichaje","Fichaje"],["tecnico","Técnico"],["ascenso","Sube o baja"]], fb=el("div","fichas");
  tipos.forEach(t=>{ const b=el("button","ficha",t[1]); b.setAttribute("aria-pressed",_dtForma===t[0]?"true":"false"); b.onclick=()=>{ _dtForma=t[0]; _dtTexto=ta.value; pinta(); }; fb.appendChild(b); });
  fr.appendChild(fb);
  const base=temporadaDe(anio)||leer(), clubes=[]; TEMP_DIVS.forEach(d=>base.div[d].forEach(id=>clubes.push([nombreDeClubTemp(id),nombreDeClubTemp(id)])));
  clubes.sort((a,b)=>a[0].localeCompare(b[0],"es"));
  const campo=(ph,num)=>{ const i=el("input","dev-in"); i.placeholder=ph; i.setAttribute("aria-label",ph); if(num){ i.type="number"; i.inputMode="numeric"; } fr.appendChild(i); return i; };
  const lista=(ph,ops)=>{ const s=el("select","dev-select"); s.setAttribute("aria-label",ph); const o0=el("option"); o0.value=""; o0.textContent=ph; s.appendChild(o0); ops.forEach(o=>{ const x=el("option"); x.value=o[0]; x.textContent=o[1]; s.appendChild(x); }); fr.appendChild(s); return s; };
  const mete=(sec,l)=>{ ta.value=temporadaAgregarLinea(ta.value,sec,l); revisar(); aviso("Agregado: "+l); };
  const boton=fn=>{ const b=el("button","btn-aqua ancho","➕ Agregar"); b.type="button"; b.onclick=fn; fr.appendChild(b); };
  if(_dtForma==="fichaje"){
    const n=campo("Nombre del jugador"), de=lista("¿De dónde viene?",[["afuera","De otro país o libre"]].concat(clubes)), a=lista("¿A dónde va?",[["afuera","Se va del fútbol chileno"],["retiro","Se retira"]].concat(clubes));
    const po=lista("Puesto (si viene de afuera)",[["ARQ","Arquero"],["DEF","Defensa"],["VOL","Volante"],["DEL","Delantero"]]), ed=campo("Edad (si viene de afuera)",true), nv=campo("Nivel de 40 a 95 (si lo sabes)",true);
    boton(()=>{ if(!n.value.trim()||!de.value||!a.value) return aviso("Falta el nombre, de dónde viene o a dónde va"); if(de.value==="afuera"&&!po.value) return aviso("Si viene de afuera, elige el puesto");
      mete("FICHAJES",n.value.trim()+": "+de.value+" -> "+a.value+(de.value==="afuera"?" | "+po.value:"")+(ed.value?" | "+ed.value+" años":"")+(nv.value?" | nivel "+nv.value:"")); n.value=""; });
  } else if(_dtForma==="tecnico"){
    const c=lista("Club",clubes), n=campo("Nombre del técnico"); boton(()=>{ if(!c.value||!n.value.trim()) return aviso("Falta el club o el nombre"); mete("TECNICOS",c.value+": "+n.value.trim()); n.value=""; });
  } else {
    const c=lista("Club",clubes), D=[["Primera","Primera"],["B","Primera B"],["Segunda norte","Segunda, zona norte"],["Segunda sur","Segunda, zona sur"],["afuera","Fuera del fútbol profesional"]], a=lista("¿Dónde juega ahora?",D);
    boton(()=>{ if(!c.value||!a.value) return aviso("Falta el club o la división"); const T1=leer(), r=tempClub(c.value,T1.nuevos), d=r.id&&TEMP_DIVS.find(x=>T1.div[x].indexOf(r.id)>=0); if(d==null) return aviso("Ese club ya está afuera");
      mete("ASCENSOS",c.value+": "+({2026:"Primera","2026b":"B","2026c":"Segunda"})[d]+" -> "+a.value); });
  }
  cont.appendChild(fr); cont.appendChild(ta); cont.appendChild(res);
  const bar=el("div","dt-botones"), bt=(t,cls,fn)=>{ const b=el("button","btn-aqua"+(cls?" "+cls:""),t); b.type="button"; b.onclick=fn; bar.appendChild(b); return b; };
  bUsar=bt("Usar en mi juego","verde",()=>{ revisar(); if(T.errores.length) return; if(temporadaGuardar(anio,ta.value)){ try{ localStorage.removeItem(_dtBorrador(anio)); }catch(e){} aviso("Listo: ya puedes partir una carrera en "+anio); pinta(); } else aviso("Este navegador no deja guardar"); });
  bt("Copiar","",()=>{ if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(()=>aviso("Copiado"),()=>{ ta.select(); aviso("Selecciónalo y cópialo a mano"); }); else { ta.select(); aviso("Selecciónalo y cópialo a mano"); } });
  bt("Bajar .js","",()=>{ const u=URL.createObjectURL(new Blob([temporadaArchivo(anio,ta.value)],{type:"text/javascript"})), x=el("a"); x.href=u; x.download="temporada-"+anio+".js"; x.click(); setTimeout(()=>URL.revokeObjectURL(u),2000); });
  if(temporadaPropia(anio)||_dtTexto!==temporadaTexto(anio)) bt(_tempTextos[anio]?"Volver a la original":"Borrar esta temporada","gris",()=>{ if(!confirm("¿Borrar tus cambios de "+anio+"? No se puede deshacer.")) return; try{ localStorage.removeItem(_dtBorrador(anio)); }catch(e){} temporadaGuardar(anio,null); _dtTexto=null; pinta(); });
  cont.appendChild(bar);
  let t=0; ta.oninput=()=>{ clearTimeout(t); t=setTimeout(revisar,400); }; revisar();
}


if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"temporadas_escritas", area:"contenido", n:"Cada temporada escrita (js/temporada-AAAA.js) se lee sin errores y arma sus tres divisiones",
    arreglo:"node scripts/temporada.js dice la línea. Formato: arriba de js/temporadas.js.",
    fn:function(){
      const f=[], L=temporadasDisponibles(); if(!L.length) return _dmal("no hay ninguna temporada escrita después de 2026");
      L.forEach(a=>{ const T=temporadaDe(a); if(!T) return f.push(a+": vacía"); plantelesTemporada(T);
        T.errores.forEach(x=>f.push(a+(x.linea?" línea "+x.linea:"")+": "+x.t)); T.avisos.filter(x=>/no está en el plantel/.test(x.t)).forEach(x=>f.push(a+" línea "+x.linea+": "+x.t)); if(!T.fuentes.length&&!temporadaPropia(a)) f.push(a+": sin [FUENTES]");
        T.div[2026].concat(T.div["2026b"],T.div["2026c"]).forEach(id=>{ if(!CLUB_INFO_2026[id]||!CLUB_INFO_2026[id].n) f.push(a+": "+id+" no tiene ficha"); });
        [2026,"2026b"].forEach(d=>{ const F=fixtureTemporada(T,d), v={}, n=T.div[d].length; F.forEach((r,i)=>{ if(new Set([].concat.apply([],r)).size!==n) f.push(a+" "+TEMP_NOMBRE_DIV[d]+": en la fecha "+(i+1)+" alguien no juega o juega dos veces"); r.forEach(p=>{ v[p.join("-")]=(v[p.join("-")]||0)+1; }); });
          if(F.length!==2*(n-1)||Object.keys(v).length!==n*(n-1)) f.push(a+" "+TEMP_NOMBRE_DIV[d]+": el fixture tiene "+F.length+" fechas y "+Object.keys(v).length+" cruces distintos (van "+(2*(n-1))+" y "+(n*(n-1))+")");
          const u=T.partidos[d]&&T.partidos[d][1]; (u||[]).forEach(p=>{ if(!F[0].some(x=>x[0]===p[0]&&x[1]===p[1])) f.push(a+": la fecha 1 no respeta "+p.join("-")); }); }); });
      return f.length?_dmal(f.length+" problema(s) en las temporadas escritas",f):_dok(L.map(a=>a+": "+temporadaDe(a).lineas+" líneas").join(" · ")+", sin errores");
    }});
  devDoctorRegistrar({id:"temporada_se_devuelve", area:"motor", n:"Jugar una temporada escrita no deja los datos de 2026 cambiados",
    arreglo:"js/temporadas.js temporadaPoner(): todo lo que cambia se anota en _tempAntes y se devuelve; js/data-liga.js activarLiga() la llama.",
    fn:function(){
      const a=temporadasDisponibles()[0], T=a&&temporadaDe(a); if(!T) return _dok("sin temporadas escritas");
      const antes=TEMP_ACT, foto=()=>JSON.stringify([Object.keys(CLUB_INFO_2026).map(k=>k+CLUB_INFO_2026[k].dt),_tempClubes().map(c=>c.id+c.fuerza),Object.keys(PLANTELES_REALES).filter(k=>PLANTELES_REALES[k][a]).length]), f=[];
      try{ temporadaPoner(null); const f0=foto(); temporadaPoner(T); const f1=foto(), dt=Object.keys(T.dt).filter(id=>CLUB_INFO_2026[id].dt!==T.dt[id]); temporadaPoner(null);
        if(f1===f0) f.push("poner "+a+" no cambia nada"); if(dt.length) f.push("no quedó el técnico escrito de "+dt.join(", ")); if(foto()!==f0) f.push("al salir de "+a+" quedaron técnicos, fuerzas o planteles cambiados en 2026"); }
      finally{ temporadaPoner(antes); }
      return f.length?_dmal(f[0],f):_dok(a+" se pone y se saca limpio");
    }});
  devDoctorRegistrar({id:"calendario_sin_choques", area:"motor", n:"Nadie juega dos partidos el mismo día ni al día siguiente, y la liga no parte en abril",
    arreglo:"js/calendario-real.js acomodarCalendario() y js/temporadas.js fechasLiga().",
    fn:function(){
      const f=[], sE=E, act=TEMP_ACT;
      const CASOS=[["CC",2026,2026],["UC",2026,2026],["SW",2026,"2026b"],["CC",2028,2026],["SW",2028,"2026b"]]; temporadasDisponibles().forEach(a=>{ const T=temporadaDe(a); if(T) CASOS.push([T.div[2026][0],a,2026,T],[T.div["2026b"][0],a,"2026b",T]); });
      try{ CASOS.forEach(k=>{ const T=k[3]||null;
          E={club:k[0],anio:k[1],eraBase:k[2],flags:{},copas:null,tempBase:T?T.anio:null,ligaMod:T?_tempCopia(T.div):null,zonaSeg:T?Object.assign({},T.zonas):null};
          activarLiga(k[2]); const cal=construirCalendario(k[0],k[1],true), L=cal.filter(p=>p.tipo==="liga"), nom=k[0]+" "+k[1];
          const ch=choquesCalendario(cal,k[1],2); if(ch.length) f.push(nom+": "+ch.length+" partido(s) pegados, por ejemplo "+ch[0].map(p=>(p.torneo||"liga")+" "+p.f.d+"/"+p.f.m).join(" y "));
          if(L.length!==30) f.push(nom+": "+L.length+" fechas de liga (son 30)"); else if(L[0].f.m>3) f.push(nom+": la liga parte el "+L[0].f.d+"/"+L[0].f.m+" (en Chile parte entre enero y marzo)"); }); }
      catch(e){ f.push("se cayó: "+e.message); }
      finally{ E=sE; if(E) activarLiga(E.eraBase); else temporadaPoner(act); }
      if(sE&&sE.calendario&&(sE.anio||0)>=2010){ const ch=choquesCalendario(sE.calendario.slice(sE.idx||0),sE.anio,1); if(ch.length) f.push("tu partida: "+ch.length+" día(s) con dos partidos"); }
      return f.length?_dmal(f.length+" problema(s) de fechas",f):_dok(CASOS.length+" calendarios armados: ningún partido pegado a otro y la liga parte cuando corresponde");
    }});
  devDoctorRegistrar({id:"fixture_b_2026", area:"contenido", n:"La Primera B 2026 usa sus 240 cruces reales",
    arreglo:"js/temporadas.js FIXTURE_B_2026 (ficha del torneo).",
    fn:function(){
      const v={}, ids=LIGA_B_2026.map(c=>c.id), f=[]; FIXTURE_B_2026.forEach((r,i)=>{ if(new Set([].concat.apply([],r)).size!==16) f.push("fecha "+(i+1)+" incompleta"); r.forEach(p=>{ v[p.join("-")]=1; p.forEach(x=>{ if(ids.indexOf(x)<0) f.push("fecha "+(i+1)+": "+x+" no es de la B"); }); }); });
      if(FIXTURE_B_2026.length!==30||Object.keys(v).length!==240) f.push(FIXTURE_B_2026.length+" fechas y "+Object.keys(v).length+" cruces");
      const act=TEMP_ACT, F=(function(){ try{ TEMP_ACT=null; return fixtureDeLiga(LIGA_B_2026,"2026b",2026); } finally{ TEMP_ACT=act; } })(); if(JSON.stringify(F[0])!==JSON.stringify(FIXTURE_B_2026[0])) f.push("el juego no lo está usando");
      return f.length?_dmal(f[0],f):_dok("30 fechas, 240 cruces, y el juego los usa");
    }});
  devDoctorRegistrar({id:"dia_cero", area:"interfaz", n:"El primer día no te retan por una tabla que todavía no existe",
    arreglo:"js/carrera.js progresoObjetivo() (posición) · js/historia-carrera.js panelEraEnClub() (mejor campaña) · js/ui.js bloqueRivalPasado (rival de copa).",
    fn:function(){
      if(!E||!E.temporada) return _dok("sin partida");
      const f=[], tmp=E.temporada, m={tipo:"pos",meta:1,t:"Salir campeón"};
      try{ E.temporada=Object.assign({},tmp,{pj:0}); const p=progresoObjetivo(m); if(p.estado!=="encamino"||/Vas /.test(p.txt)) f.push("con 0 partidos la meta de posición sale «"+p.estado+"» ("+p.txt+")");
        const g=progresoObjetivo({tipo:"grupo",grupo:"sponsors",meta:999,t:"x"}); if(g.estado==="riesgo") f.push("con 0 partidos la meta de un grupo ya sale en riesgo ("+g.txt+")");
        if(typeof panelEraEnClub==="function"&&/Mejor campaña/.test(panelEraEnClub().textContent)&&!(E.archivo&&(E.archivo.temps||[]).some(t=>t.club===E.club))) f.push("con 0 partidos ya hay «Mejor campaña»");
        E.temporada=Object.assign({},tmp,{pj:12}); const u=E.tabla&&progresoObjetivo({tipo:"pos",meta:-3,t:"imposible"}); if(u&&u.estado!=="riesgo") f.push("con 12 partidos una meta imposible no avisa"); }
      finally{ E.temporada=tmp; }
      return f.length?_dmal(f[0],f):_dok("sin partidos no hay «meta en riesgo» ni «mejor campaña»; desde la quinta fecha sí avisa");
    }});
  devDoctorRegistrar({id:"propias_siguen", area:"contenido", n:"Desde el segundo año cada club sigue teniendo decisiones suyas, y ninguna habla de algo que ya pasó",
    arreglo:"js/motor.js decisionVigente() y textoVigente(). A un club sin nada propio se le escribe (molde: js/data-nuevos-2027.js).",
    fn:function(){
      const sE=E, act=TEMP_ACT, f=[], a=temporadasDisponibles()[0], T=a&&temporadaDe(a); if(!T) return _dok("sin temporadas escritas"); let n=0, tot=0;
      try{ [2026,"2026b","2026c"].forEach(d=>{ T.div[d].forEach(id=>{ E={club:id,anio:a,eraBase:d,flags:{},decHechas:{},decPend:[],tempBase:a,ligaMod:_tempCopia(T.div),zonaSeg:Object.assign({},T.zonas)}; activarLiga(d); E.dt=(CLUB_INFO_2026[id]||{}).dt||"";
          const L=DECISIONES.filter(x=>x.club===id&&decisionVigente(x,a)); n++; tot+=L.length; if(L.length<2) f.push((CLUB_INFO_2026[id]||{}).n+" ("+id+"): "+L.length+" decisión(es) suyas en "+a);
          L.filter(x=>x.anio<a&&/\b20[0-2]\d\b/.test(textoDecision(x))).forEach(x=>f.push(x.id+" habla de un año que ya pasó")); }); }); }
      catch(e){ f.push("se cayó: "+e.message); }
      finally{ E=sE; if(E) activarLiga(E.eraBase); else temporadaPoner(act); }
      return f.length?_dmal(f.length+" club(es) o texto(s) por ver",f):_dok(n+" clubes en "+a+", "+(tot/n).toFixed(1)+" decisiones propias cada uno");
    }});
  devDoctorRegistrar({id:"temporada_editor", area:"interfaz", n:"El editor de temporadas escribe la línea en su sección y avisa el error con su línea",
    arreglo:"js/dev-temporada.js temporadaAgregarLinea() y devPintarTemporada().",
    fn:function(){
      const f=[], a=temporadasDisponibles()[0]; if(!a) return _dok("sin temporadas escritas");
      let t=temporadaAgregarLinea(temporadaTexto(a),"TECNICOS","Coquimbo Unido: Prueba Doctor"); let T=leerTemporada(a,t); if(T.dt.COQ!=="Prueba Doctor"||T.errores.length) f.push("la línea del técnico no quedó en su sección");
      t=temporadaAgregarLinea("[ASCENSOS]\n","FUERZA","Cobreloa: 66"); if(!/\[FUERZA\]\nCobreloa: 66/.test(t)) f.push("no creó la sección que faltaba");
      T=leerTemporada(a,temporadaTexto(a)+"\n[TECNICOS]\nColo Colito: Nadie"); const n=(temporadaTexto(a)+"\n[TECNICOS]\nColo Colito: Nadie").split("\n").length; if(!T.errores.some(x=>x.linea===n&&/Colo Colito/.test(x.t))) f.push("un club mal escrito no se avisa con su línea");
      const m=temporadaMolde(a+1), M=leerTemporada(a+1,m); if(M.errores.length) f.push("el molde de un año nuevo trae errores: "+M.errores[0].t);
      return f.length?_dmal(f[0],f):_dok("formularios, errores con línea y molde del año siguiente");
    }});
}

;
/* ==== js/dev-firme.js ==== */
"use strict";







function _firmeCasos(base,hondo){
  const L=[], malos=[["borrado",e=>undefined],["null",()=>null],["texto",()=>"x"],["número",()=>-1],["lista",()=>[]],["objeto",()=>({})]];
  Object.keys(base).forEach(k=>{ if(/^(club|anio)$/.test(k)) return;
    malos.forEach(m=>L.push([k,m[0],e=>{ const v=m[1](); if(v===undefined) delete e[k]; else e[k]=v; }]));
    const x=base[k]; if(!hondo||!x||typeof x!=="object") return;
    if(Array.isArray(x)) [null,"x"].concat([{}]).forEach(v=>L.push([k,"lista con "+JSON.stringify(v),e=>{ e[k].unshift(v&&typeof v==="object"?{}:v); }]));
    else Object.keys(x).forEach(q=>{ L.push([k+"."+q,"borrado",e=>{ delete e[k][q]; }]); L.push([k+"."+q,"null",e=>{ e[k][q]=null; }]); L.push([k+"."+q,"texto",e=>{ e[k][q]="x"; }]); });
  });
  return L;
}
function probarPartidasRotas(o){
  o=o||{}; const sE=E, sSec=SEC, g0=guardar, c0=console.warn, e0=console.error, av=aviso, base=JSON.stringify(E), casos=_firmeCasos(JSON.parse(base),!!o.hondo), malas={}; let n=0;
  const salto=o.salto||1, t0=Date.now(), tope=o.tope||60000;
  guardar=function(){ return Promise.resolve(true); }; aviso=function(){}; console.warn=function(){}; console.error=function(){};
  try{
    for(let i=(o.desde||0)%salto;i<casos.length;i+=salto){ if(Date.now()-t0>tope) break;
      const c=casos[i]; let mal=""; E=JSON.parse(base); try{ c[2](E); normalizarEstado(); }catch(e){ mal="no abre: "+e.message; }
      if(!mal&&o.pintar) for(const s of o.pintar){ try{ SEC=s; render(); }catch(e){ mal=s+": "+e.message; break; } }
      if(!mal&&(!E.plantel||!E.plantel.length||!E.calendario||!E.calendario.length||!E.tabla||!E.tabla[E.club]||typeof E.plata!=="number")) mal="abre, pero sin plantel, fixture, tabla o caja";
      n++; if(mal){ const k=c[0].replace(/\d+/g,"#")+" · "+mal.slice(0,90); (malas[k]=malas[k]||[]).push(c[1]); } }
  } finally{ guardar=g0; aviso=av; console.warn=c0; console.error=e0; E=sE; SEC=sSec; if(E&&typeof activarLiga==="function") activarLiga(E.eraBase); if(o.pintar) try{ render(); }catch(e){} }
  return {casos:casos.length, probados:n, ms:Date.now()-t0, malas:Object.keys(malas).map(k=>k+" ← "+malas[k].join(", "))};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"partida_danada", area:"guardado", n:"Una partida dañada igual abre: la pieza rota se rearma y lo demás queda como estaba",
    arreglo:"js/motor.js sacarLoRoto() (saca lo que no tiene la forma que toca) y rearmarLoQueFalta(). Campo nuevo de la partida: agrégalo a FORMA_OBJETOS o FORMA_LISTAS.",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const r=probarPartidasRotas({salto:7,desde:(E.idx||0)%7,tope:6000}); let f=r.malas.slice(0,8);
      const sE=E, g0=guardar, av=aviso, w=console.warn; guardar=function(){ return Promise.resolve(true); }; let dicho=""; aviso=function(t){ dicho=String(t); }; console.warn=function(){};
      try{ E=JSON.parse(JSON.stringify(sE)); const plata0=E.plata, n0=E.plantel.length; delete E.calendario; normalizarEstado(); if(!E.calendario||!E.calendario.length) f.push("sin fixture no se arma otro"); if(E.plata!==plata0||E.plantel.length!==n0) f.push("al reparar el fixture cambió la caja o el plantel"); if(!/dañada/.test(dicho)) f.push("se rearmó el fixture y no se le avisa al jugador"); }
      finally{ guardar=g0; aviso=av; console.warn=w; E=sE; activarLiga(E.eraBase); }
      return f.length?_dmal(f.length+" forma(s) de dañar la partida la dejan sin abrir",f):_dok(r.probados+" daños distintos probados: todas abren con plantel, fixture, tabla y caja");
    }});
  devDoctorRegistrar({id:"abrir_no_cambia", area:"guardado", n:"Cerrar y volver a abrir la partida la deja igual: ni jugadores, ni plata, ni recuerdos de regalo o perdidos",
    arreglo:"js/motor.js normalizarEstado(): completa lo que falta, no agrega. Si algo recién vale al reabrir, le falta a nuevaPartida().",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const sE=E, f=[], av=aviso, w=console.warn; aviso=function(){}; console.warn=function(){};
      const foto=e=>({ "la caja":e.plata, "la deuda":e.deuda, "los jugadores":(e.plantel||[]).map(j=>j.n).join("|"), "los recuerdos":(e.memoria||[]).length, "el correo":(e.bandeja||[]).length, "las decisiones":(e.decPend||[]).length, "los efectos activos":(e.mods||[]).map(m=>m.id).sort().join("|"), "la tabla":JSON.stringify(e.tabla), "el fixture":(e.calendario||[]).length+"/"+e.idx, "los objetivos":(e.objetivos||[]).length });
      try{ const s=JSON.stringify(sE), r=sacarLoRoto(JSON.parse(s)); if(r.length) f.push("a una partida sana se le saca: "+r.join(", "));
        E=JSON.parse(s); const a=foto(E); normalizarEstado(); aplicarEstatutosMod(); const b=foto(E); Object.keys(a).forEach(k=>{ if(a[k]!==b[k]) f.push("al reabrir cambia(n) "+k); }); }
      finally{ E=sE; aviso=av; console.warn=w; activarLiga(E.eraBase); }
      return f.length?_dmal(f[0],f):_dok("caja, plantel, recuerdos, correo, tabla y efectos quedan iguales");
    }});
  devDoctorRegistrar({id:"partida_no_se_cruza", area:"guardado", n:"Al cambiar de partida se suelta lo de la anterior: el partido a medias, la simulación y las ventanas",
    arreglo:"js/ui-partido.js soltarLoAbierto() y partidoEsDeAca(). Quien ponga E=null o cambie E desde un botón, llama antes a soltarLoAbierto().",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const f=[], P0=P_ACTUAL, pid=E._pid;
      try{ E._pid="esta"; P_ACTUAL={_pid:"otra",part:{},gl:0,gv:0}; if(partidoEnCurso()) f.push("un partido de OTRA partida cuenta como en curso: su resultado se le anotaría a este club");
        P_ACTUAL={_pid:"esta",part:{},gl:0,gv:0}; if(!partidoEnCurso()) f.push("el partido de esta misma partida no se reconoce"); }
      finally{ P_ACTUAL=P0; if(pid===undefined) delete E._pid; else E._pid=pid; }
      const sE=JSON.stringify(E); try{ const p=proximoPartido()||E.calendario[0]; if(p&&iniciarPartido(p,"simular")._pid!==E._pid) f.push("iniciarPartido no marca de qué partida es"); }finally{ E=JSON.parse(sE); activarLiga(E.eraBase); }
      [["cambiarDeClub",cambiarDeClub],["continuarPartida",continuarPartida],["borrarPartidaUI",borrarPartidaUI],["cargarPartidaArchivo",cargarPartidaArchivo]].forEach(x=>{ if(!/soltarLoAbierto\(\)/.test(_docFuente(x[1]))) f.push(x[0]+" cambia de partida sin soltar lo abierto"); });
      if(!/_simTk/.test(_docFuente(simularTemporadasAsync))) f.push("la simulación larga no tiene sello: seguiría corriendo sobre otra partida");
      return f.length?_dmal(f[0],f):_dok("un partido o una simulación solo valen en la partida donde empezaron");
    }});
  devDoctorRegistrar({id:"partido_en_espera", area:"interfaz", n:"Con el partido en espera nada lo vuelve a dibujar encima del escritorio, y al volver no se repite lo que ya se jugó",
    arreglo:"js/ui-partido.js partidoEnEspera(): la llaman pintarPartido, correrEnVivo, mostrarMomento, mostrarAccion, mostrarVar, pasoTandaVivo y modalEntretiempo.",
    fn:function(){
      if(!E||!E.club||partidoEnCurso()) return _dok(partidoEnCurso()?"hay un partido abierto: se mira en otra corrida":"sin partida");
      const f=[], P0=P_ACTUAL, T0=TIMER, ops=MOMENTO_OPS, pa=PAUSADO, v=document.getElementById("vista"), antes=v?v.innerHTML.length:0;
      try{ const P=P_ACTUAL={_pid:E._pid,part:{local:true,rivalNombre:"x"},gl:0,gv:0,min:30,lineas:[],momentos:[],modo:"dirigir",_holdUI:{kind:"vivo"}}; MOMENTO_OPS=[];
        const cae=(n,fn)=>{ try{ fn(); }catch(e){ f.push(n+" sigue andando con el partido en espera"); } };
        cae("pintarPartido",()=>pintarPartido()); TIMER=null; cae("correrEnVivo",()=>correrEnVivo()); if(TIMER){ clearInterval(TIMER); f.push("el reloj del partido vuelve a andar estando en espera"); }
        cae("mostrarMomento",()=>mostrarMomento()); if(P._holdUI.kind!=="momento") f.push("la pregunta que iba a salir se pierde");
        cae("mostrarAccion",()=>mostrarAccion({tipo:"penal"})); if(P._holdUI.kind!=="accion"||!P._holdUI.ev) f.push("el penal que iba a salir se pierde");
        if(v&&v.innerHTML.length!==antes) f.push("el partido se dibujó encima de la pantalla");
        P._holdUI=null; P._holdKind="ht"; correrEnVivo(); clearInterval(TIMER); if(P._holdKind) f.push("al volver se abre otra vez la charla del entretiempo"); }
      finally{ P_ACTUAL=P0; TIMER=T0; MOMENTO_OPS=ops; PAUSADO=pa; }
      return f.length?_dmal(f[0],f):_dok("en espera nadie lo pinta ni lo mueve; lo pendiente aparece al volver");
    }});
  devDoctorRegistrar({id:"titulos_sin_token", area:"contenido", n:"Ningún aviso ni evento muestra una marca sin llenar ({IDOLO}, {CLUB})",
    arreglo:"js/motor.js tirarEvento() y notificar() pasan título y texto por resolverTokens(). Marca nueva: agrégala en js/data-plantel.js resolverTokens().",
    fn:function(){
      if(!E||!E.club||typeof EVENTOS==="undefined") return _dok("sin partida");
      const f=[]; let n=0; EVENTOS.forEach(ev=>{ if(ev.op) return; ["t","d"].forEach(k=>{ const s=resolverTokens(String(ev[k]||""),E).replace("{JUGADOR}","x"), m=s.match(/\{[A-ZÁÉÍÓÚÑ_]{2,}\}/); n++; if(m) f.push(m[0]+" queda a la vista en «"+String(ev[k]).slice(0,50)+"»"); }); });
      if(typeof _amPartido==="function"){ const p=_amPartido((LIGA_ACT.find(x=>x.id!==E.club)||{}).id,{local:true,sede:undefined}); if(!p.sede) f.push("un amistoso de local sale sin estadio («De local en undefined»)"); }
      if(!/resolverTokens\(ev\.t/.test(_docFuente(tirarEvento))) f.push("tirarEvento no llena las marcas del título");
      return f.length?_dmal(f.length+" texto(s) con la marca a la vista",f):_dok(n+" títulos y textos de eventos, todos llenos");
    }});
  devDoctorRegistrar({id:"avisos_en_fila", area:"interfaz", n:"En el celular los avisos salen de a uno y no se repiten (tres apilados tapaban los botones)",
    arreglo:"js/util.js aviso(): _avisoCola y _avisoAngosto().",
    fn:function(){
      const c=document.getElementById("avisos"); if(!c) return _dok("sin caja de avisos");
      const ang=_avisoAngosto, cola=_avisoCola.slice(), habia=[].slice.call(c.children), f=[]; habia.forEach(x=>x.remove()); _avisoCola.length=0;
      try{ _avisoAngosto=function(){ return true; }; aviso("doctor uno"); aviso("doctor uno"); aviso("doctor dos"); aviso("doctor tres"); if(c.children.length!==1) f.push("en pantalla angosta quedan "+c.children.length+" avisos a la vez"); if(_avisoCola.length!==2) f.push("la fila de avisos tiene "+_avisoCola.length+" y debían ser 2");
        [].slice.call(c.children).forEach(x=>{ clearTimeout(x._avisoT); x.remove(); }); _avisoCola.length=0; _avisoAngosto=function(){ return false; }; aviso("doctor uno"); aviso("doctor dos"); aviso("doctor dos"); if(c.children.length!==2) f.push("en PC quedan "+c.children.length+" y debían ser 2 (el repetido no cuenta)"); }
      finally{ _avisoAngosto=ang; [].slice.call(c.children).forEach(x=>{ clearTimeout(x._avisoT); x.remove(); }); _avisoCola.length=0; cola.forEach(x=>_avisoCola.push(x)); habia.forEach(x=>c.appendChild(x)); }
      return f.length?_dmal(f[0],f):_dok("uno a la vez en el celular, hasta tres en PC, sin repetidos");
    }});
  devDoctorRegistrar({id:"nada_tapa_partido", area:"interfaz", n:"Durante el partido no queda ninguna ventana del escritorio encima",
    arreglo:"css/interfaz-club.css: body.en-partido y body.en-previa esconden .vd-win y #vd-tareas.",
    fn:function(){
      const f=[], b=document.body, tenia={p:b.classList.contains("en-partido"),v:b.classList.contains("en-previa")}, w=document.createElement("div"); w.className="vd-win ventana-so window"; w.style.visibility="hidden"; b.appendChild(w);
      try{ ["en-partido","en-previa"].forEach(c=>{ b.classList.remove("en-partido","en-previa"); b.classList.add(c); if(getComputedStyle(w).display!=="none") f.push("con «"+c+"» una ventana del escritorio sigue encima (en el celular tapa el partido entero)"); }); }
      finally{ w.remove(); b.classList.toggle("en-partido",tenia.p); b.classList.toggle("en-previa",tenia.v); }
      return f.length?_dmal(f[0],f):_dok("previa y partido quedan libres");
    }});
}

;
/* ==== js/dev-mesa.js ==== */
"use strict";






function _enCopia(fn){
  const sE=E, g0=guardar, av=aviso, nt=notificar, pn=window.pushNotif; let r;
  guardar=function(){ return Promise.resolve(true); }; aviso=function(){}; notificar=function(){}; if(pn) window.pushNotif=function(){};
  try{ E=JSON.parse(JSON.stringify(sE)); activarLiga(E.eraBase); r=fn(); } finally{ guardar=g0; aviso=av; notificar=nt; if(pn) window.pushNotif=pn; E=sE; if(E) activarLiga(E.eraBase); }
  return r;
}
function probarMesas(o){
  o=o||{};
  return _enCopia(()=>{
    const pool=poolMercadoReal(), paso=Math.max(1,Math.floor(pool.length/(o.n||60))), r={n:0,paga:0,regatea:0,rebaja:[],insulta:0,repite:0,miente:[],bajo:[],terco:0,rondas:[]};
    for(let i=0;i<pool.length;i+=paso){
      const j=pool[i], of=(p,x)=>Object.assign({precio:p,pago:"contado",sueldo:j.pidesueldo,anios:2,rol:"titular"},x); r.n++;
      const nueva=()=>{ delete E.mesas[j.n]; return mesaCompra(j); };
      if(!E.mesas) E.mesas={};
      
      ["titular","suplente"].forEach(rol=>{ const u=mesaJugador(j,of(1,{rol:rol,anios:1})); if(!u.ok&&u.sueldo&&!mesaJugador(j,of(1,{rol:rol,anios:1,sueldo:u.sueldo})).ok) r.miente.push(j.n); });
      const q=mesaJugador(j,of(1));
      if(!q.ok&&q.sueldo==null) r.terco++;
      const s=q.ok?j.pidesueldo:(q.sueldo||j.pidesueldo*1.9);
      
      let m=nueva(), x=mesaOfertar(m,j,of(m.pide,{sueldo:s})); if(x.club) r.paga++;
      
      m=nueva(); let p=m.pide*0.8, k=0; const ini=m.pide; x={}; while(k++<12){ x=mesaOfertar(m,j,of(p,{sueldo:s})); if(x.club||x.rota) break; p=Math.min(m.pide,p+(m.pide-p)*0.45); }
      if(x.club){ r.regatea++; r.rebaja.push(1-p/ini); r.rondas.push(k); if(p<m.piso*0.965) r.bajo.push(j.n); }
      
      m=nueva(); for(k=0;k<8;k++){ x=mesaOfertar(m,j,of(m.base*0.35,{sueldo:s})); if(x.club||x.rota) break; } if(x.rota&&k<=3) r.insulta++;
      m=nueva(); for(k=0;k<8;k++){ x=mesaOfertar(m,j,of(m.pide*0.72,{sueldo:s})); if(x.club||x.rota) break; m._f=m._f||m.pide*0.72; } if(x.rota||x.club) r.repite++;
      delete E.mesas[j.n];
    }
    return r;
  });
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"mesa_compra", area:"motor", n:"La mesa de fichajes: pagar cierra, regatear rebaja, insultar rompe y nadie miente con lo que pide",
    arreglo:"js/negociacion.js ▸ mesaCompra (piso y precio), mesaOfertar (rondas y paciencia), mesaJugador (sueldo que dice = sueldo con que firma).",
    fn:function(){
      if(!E||!E.club||!E.plantel) return _dok("sin partida");
      const r=probarMesas({n:60}), f=[], prom=L=>L.reduce((a,b)=>a+b,0)/Math.max(1,L.length), reb=prom(r.rebaja); if(!r.n) return _dmal("el mercado no tiene a nadie",["poolMercadoReal() vacío"]);
      if(r.paga<r.n) f.push("pagar lo que piden no cierra con el club en "+(r.n-r.paga)+" de "+r.n);
      if(r.miente.length) f.push("dicen un sueldo y después no firman con ese: "+r.miente.slice(0,4).join(", "));
      if(r.regatea<r.n*0.8) f.push("regatear con criterio solo cierra "+r.regatea+" de "+r.n); if(reb<0.02||reb>0.22) f.push("regatear rebaja "+Math.round(reb*100)+" % en promedio (se espera entre 2 y 22)");
      if(r.bajo.length) f.push("se vende por debajo del piso del club: "+r.bajo.slice(0,3).join(", ")); if(r.insulta<r.n) f.push("ofrecer una miseria no los hace pararse en "+(r.n-r.insulta)+" de "+r.n); if(r.repite<r.n) f.push("repetir la misma oferta no cansa a nadie en "+(r.n-r.repite));
      _enCopia(()=>{ const j=poolMercadoReal()[0], m=mesaCompra(j), of={precio:m.pide*0.8,pago:"contado",sueldo:j.pidesueldo,anios:2,rol:"titular"}; mesaOfertar(m,j,of); const pide=m.pide; if(mesaCompra(j).pide!==pide||mesaCompra(j).ronda!==1) f.push("cerrar y abrir la mesa la reinicia: se puede probar gratis hasta que salga");
        for(let k=0;k<9;k++) mesaOfertar(m,j,Object.assign({},of,{precio:1e-3})); if(mesaCompra(j).rota==null) f.push("la mesa rota se abre como nueva"); E.idx+=MESA_FRIO+1; if(mesaCompra(j).rota!=null) f.push("el club no vuelve a contestar nunca"); });
      return f.length?_dmal(f[0],f):_dok(r.n+" fichajes negociados: regatear rebaja "+Math.round(reb*100)+" % en "+prom(r.rondas).toFixed(1)+" rondas · "+r.terco+" no vienen ni con plata");
    }});
  devDoctorRegistrar({id:"mesa_paga", area:"motor", n:"Lo que firmas en la mesa se paga: cuotas, 20 % futuro y tope al vender",
    arreglo:"js/negociacion.js ▸ cobrarVenta, anotarCuota, pagarCuotas; js/mercado.js ▸ cerrarFichaje y responderOferta.",
    fn:function(){
      if(!E||!E.club||!E.plantel) return _dok("sin partida");
      const f=[], cerca=(a,b)=>Math.abs(a-b)<0.3;
      _enCopia(()=>{
        const j=poolMercadoReal().find(x=>typeof cupoPermite!=="function"||cupoPermite(x).ok); if(!j) return; E.plata=1e6; E.cuotasPend=[]; const c0=E.plata;
        const nu=cerrarFichaje(j,{precio:100,sueldo:j.pidesueldo,rol:"titular",anios:2,pago:"cuotas",comision:5}); if(!cerca(c0-E.plata,55)) f.push("en 2 cuotas hoy salen "+(c0-E.plata)+" y debían ser 55");
        if(nu.contrato.hasta!==E.anio+1) f.push("firmó 2 años y el contrato dice "+nu.contrato.hasta); if(!E.cuotasPend.length) f.push("la segunda cuota no quedó anotada");
        const c1=E.plata; pagarCuotas(); if(E.plata!==c1) f.push("la cuota se cobra antes de tiempo"); const q=E.cuotasPend[0]; if(q){ E.anio=q.anio; E.idx=q.idx; pagarCuotas(); pagarCuotas(); if(!cerca(c1-E.plata,50)) f.push("la segunda cuota cobra "+(c1-E.plata)+" y debían ser 50"); }
        E.cuotasPend=[{mio:false,club:"X",n:"Y",monto:80,anio:E.anio,idx:0}]; E.plata=30; const d0=E.deuda||0; pagarCuotas(); if(!cerca(E.plata,0)||!cerca(E.deuda-d0,55)) f.push("sin plata para la cuota no queda como deuda");
        nu.futura={pct:0.2,club:"X"}; E.plata=0; cobrarVenta(nu,100,"contado","Z"); if(!cerca(E.plata,80)) f.push("con 20 % futuro entran "+E.plata+" de 100 y debían ser 80");
        E.cuotasPend=[]; E.plata=0; delete nu.futura; cobrarVenta(nu,100,"cuotas","Z"); if(!cerca(E.plata,50)||!E.cuotasPend.some(x=>x.mio&&cerca(x.monto,50))) f.push("al vender en cuotas no quedan mitad y mitad");
        
        let suma=0, n=0; E.plantel.filter(x=>!x.vendido).slice(0,20).forEach((x,i)=>{ const of={id:"dm"+i,jid:x.n,comprador:"Z",monto:100}, m=mesaVenta(of,x); let p=150, r={}; for(let k=0;k<9&&!r.cierra&&!r.rota;k++){ r=mesaPedir(m,x,of,{precio:p,pago:"contado"}); p=Math.max(m.ofrece,p-(p-m.ofrece)*0.4); } const v=r.cierra?m.final:m.ofrece; if(v>m.tope*1.06) f.push("pagan "+v+" con un tope de "+m.tope); suma+=v; n++; });
        if(n&&suma/n<104) f.push("pedir más casi no sirve: suben "+(suma/n-100).toFixed(1)+" %");
      });
      return f.length?_dmal(f[0],f):_dok("cuotas, deuda si no alcanza, porcentaje futuro, contrato y ventas calzan");
    }});
  devDoctorRegistrar({id:"contratos_vencen", area:"motor", n:"Los contratos vencen de verdad: unos renuevan, otros se van libres, y nunca te dejan sin equipo",
    arreglo:"js/negociacion.js ▸ vencerContratos() (lo llama nuevoAnio) y avisarContratos() a mitad de año.",
    fn:function(){
      if(!E||!E.club||!E.plantel) return _dok("sin partida");
      const f=[]; let det="";
      _enCopia(()=>{ const vivos=E.plantel.filter(j=>!j.vendido&&!j.cedido&&!j.prestamo); vivos.forEach(j=>{ j.contrato=j.contrato||{}; j.contrato.hasta=E.anio; j.moral=30; }); const n0=plantelDisponible(); E.anio++; const se=vencerContratos();
        if(n0>PLANTEL_MIN_VENTA+1&&!se.length) f.push("con todos los contratos vencidos y el camarín por el suelo no se va nadie"); if(se.length>4||plantelDisponible()<Math.min(n0,PLANTEL_MIN_VENTA)) f.push("se van "+se.length+" y quedas con "+plantelDisponible());
        if(E.plantel.some(j=>!j.vendido&&!j.cedido&&!j.prestamo&&j.contrato&&j.contrato.hasta<E.anio)) f.push("quedan jugadores con el contrato vencido"); if(E.plantel.filter(j=>j.pos==="ARQ"&&!j.vendido).length<Math.min(2,vivos.filter(j=>j.pos==="ARQ").length)) f.push("te deja sin arqueros"); det=se.length+" se van con el peor camarín posible"; });
      const v=contratosPorVencer(); return f.length?_dmal(f[0],f):_dok(det+" · este año se vencen "+v.length);
    }});
  devDoctorRegistrar({id:"mercado_epoca", area:"contenido", n:"Cada época con su gente: ni Otamendi en 1991 ni clubes amateurs de 1925 en 2026",
    arreglo:"js/data-plantel.js ▸ idsClubesCpu(), anioPlantelReal() y limpiarCpuEpoca() (partidas viejas).",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const f=[], pool=poolMercadoReal(), vieja=eraVieja(), hoy={}, viejo={};
      Object.keys(PLANTELES_REALES).forEach(id=>Object.keys(PLANTELES_REALES[id]).forEach(y=>PLANTELES_REALES[id][y].forEach(a=>{ (+y>=2026?hoy:viejo)[a[0]]=1; })));
      if(vieja){ const x=pool.filter(j=>j.real&&hoy[j.n]&&!viejo[j.n]); if(x.length) f.push("en "+E.anio+" se vende gente de 2026: "+x.slice(0,4).map(j=>j.n+" ("+j.club+")").join(", ")); }
      else { const am=((typeof LIGAS==="object"&&LIGAS[1925])||[]).map(c=>c.id).filter(id=>!((LIGA_2026||[]).concat(LIGA_B_2026||[],LIGA_C_2026||[]).some(c=>c.id===id))), x=pool.filter(j=>am.indexOf(j.clubId)>=0); if(x.length) f.push(x.length+" jugadores de clubes que ya no existen: "+x.slice(0,3).map(j=>j.n+" ("+j.club+")").join(", ")); }
      const nom={}; idsClubesCpu().forEach(id=>{ const n=_nomClubCpu(id); if(nom[n]) f.push(n+" está dos veces ("+nom[n]+" y "+id+")"); nom[n]=id; });
      const rec=recomendadosMercado(); if(rec.some(j=>typeof cupoPermite==="function"&&!cupoPermite(j).ok&&!/cupo/.test(j._porque||""))) f.push("el ayudante recomienda extranjeros sin cupo y sin decirlo"); if(!rec.length) f.push("el ayudante no recomienda a nadie");
      return f.length?_dmal(f[0],f):_dok(Object.keys(nom).length+" clubes y "+pool.length+" jugadores, todos de "+E.anio+" · "+rec.length+" recomendados");
    }});
}

;
/* ==== js/dev-camisetas.js ==== */
"use strict";




function _contraste8(a,b){ const L=h=>{ const n=parseInt(String(h).slice(1),16), f=v=>{ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); }; return 0.2126*f(n>>16&255)+0.7152*f(n>>8&255)+0.0722*f(n&255); }, x=L(a), y=L(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
if(typeof devDoctorRegistrar==="function"){
devDoctorRegistrar({id:"camisetas_club", area:"contenido", n:"Cada club tiene su camiseta dibujada: local y visita se distinguen y el número se lee",
  arreglo:"js/data-kits.js (colores y franja con fuente) · js/camisetas.js ▸ camisetaSVG", fn:function(){
  const ids=clubesElegibles().lista.map(c=>c.id), sin=[], f=[];
  ids.forEach(id=>{
    if(!piezaKit(id,false)) sin.push(id);
    const a=kitDeClub(id,false), b=kitDeClub(id,true);
    if(_cvLejos(a.camiseta,b.camiseta)<90&&JSON.stringify([a.franja,a.short])===JSON.stringify([b.franja,b.short])) f.push(id+": local y visita casi iguales ("+a.camiseta+" / "+b.camiseta+")");
    [a,b].forEach((k,i)=>{ const h=camisetaSVG({club:id,visita:!!i,num:8,espalda:true}), m=h.match(/<text[^>]*fill='(#[0-9a-f]{6})'/i);
      if(!m) f.push(id+": sin número"); else if(_contraste8(m[1],k.camiseta)<3) f.push(id+(i?" visita":" local")+": el número no se lee ("+m[1]+" sobre "+k.camiseta+")");
      if(/undefined|NaN|null/.test(h)) f.push(id+": el dibujo trae un dato vacío"); });
  });
  return f.length?_dmal(f.length+" problema(s)",f.slice(0,12)):_dok(ids.length+" clubes con su camiseta"+(sin.length?" · solo con los dos colores: "+sin.join(", "):""));
}});
devDoctorRegistrar({id:"dorsales", area:"plantel", n:"Cada jugador tiene su número, sin repetir, y es el mismo que lleva en la cancha (también el que entra)",
  arreglo:"js/camisetas.js ▸ repartirDorsales, dorsalDe · js/cancha.js ▸ _cvNumeros", fn:function(){
  if(!E) return _dok("sin partida");
  if(!hayDorsales()){ const st=_cvNuevoEstado({once:onceIdeal(),part:{local:true}}); _cvNumeros(st,{once:onceIdeal(),part:{local:true}}); return st.jug.some(p=>p.num!=="")||E.plantel.some(j=>dorsalDe(j))?_dmal("en "+E.anio+" las camisetas no llevaban número",["js/camisetas.js ▸ hayDorsales"]):_dok("en "+E.anio+" todavía no se usaban números: camisetas lisas"); }
  const f=_enCopia(()=>{
    const m=[], viv=E.plantel.filter(j=>!j.vendido&&!j.cedido); viv.forEach(dorsalDe);
    const D=viv.map(j=>j.dorsal); if(D.some(d=>!(d>=1&&d<=99))) m.push("hay jugadores sin número"); if(new Set(D).size!==D.length) m.push("números repetidos: "+D.filter((d,i)=>D.indexOf(d)!==i).join(","));
    
    const v=viv[2], libre=v.dorsal, nu=Object.assign({},viv[3],{n:"_sonda_dorsal",dorsal:viv[4].dorsal}); v.vendido=true; E.plantel.push(nu); repartirDorsales();
    if(v.dorsal) m.push("el vendido se quedó con el "+libre); if(nu.dorsal===viv[4].dorsal||!nu.dorsal) m.push("el que llegó pisa el "+viv[4].dorsal);
    if(ponerDorsal(nu,viv[4].dorsal)) m.push("dejó elegir un número ocupado");
    
    const once=onceIdeal(), P={once:once,part:{local:true}}, st=_cvNuevoEstado(P); _cvNumeros(st,P);
    const ve=()=>st.jug.slice(0,11).map(p=>p.num).sort((a,b)=>a-b).join(), debe=L=>L.map(dorsalDe).sort((a,b)=>a-b).join();
    if(once.length===11&&ve()!==debe(once)) m.push("en la cancha salen "+ve()+" y el once lleva "+debe(once));
    const banca=E.plantel.find(j=>!j.vendido&&!j.cedido&&once.indexOf(j)<0&&j.pos!=="ARQ"), sale=once.find(j=>banca&&j.pos===banca.pos);
    if(banca&&sale){ P.once=once.map(x=>x===sale?banca:x); _cvNumeros(st,P); if(ve()!==debe(P.once)) m.push("el que entra no lleva su número"); }
    return m; });
  return f.length?_dmal("números mal repartidos",f):_dok(E.plantel.filter(j=>!j.vendido).length+" con número propio, el mismo en la ficha y en la cancha");
}});
devDoctorRegistrar({id:"dorsales_reales", area:"contenido", n:"Los números reales de 2026 son de jugadores que están en el plantel y no se repiten",
  arreglo:"js/data-dorsales.js (un nombre cambió en js/data-2026*.js, o hay dos con el mismo número)", fn:function(){
  const f=[]; let n=0;
  Object.keys(DORSALES_2026).forEach(id=>{ const d=DORSALES_2026[id], v=Object.keys(d).map(k=>d[k]); n+=v.length; if(new Set(v).size!==v.length) f.push(id+": números repetidos"); if(v.some(x=>!(x>=1&&x<=99))) f.push(id+": número fuera de 1–99"); if(!clubLookup(id)) f.push(id+": ese club no existe"); });
  if(E&&E.anio===2026&&DORSALES_2026[E.club]&&(E.idx||0)<2){ const g=E.plantel.filter(j=>j.real).map(j=>j.n), no=Object.keys(DORSALES_2026[E.club]).filter(k=>g.indexOf(k)<0); if(no.length>4) f.push(E.club+": no están en el plantel "+no.slice(0,6).join(", ")); }
  return f.length?_dmal("números reales con problemas",f):_dok(n+" números reales en "+Object.keys(DORSALES_2026).length+" clubes");
}});
devDoctorRegistrar({id:"rol_titular", area:"plantel", n:"La ficha dice «titular» a once jugadores, no a uno por puesto", arreglo:"js/ui.js ▸ rolProbable · js/camisetas.js ▸ cuposDePuesto", fn:function(){
  if(!E) return _dok("sin partida");
  const t={}; E.plantel.filter(j=>!j.vendido&&!j.cedido).forEach(j=>{ const r=rolProbable(j); if(r==="titular") t[j.pos]=(t[j.pos]||0)+1; });
  const mal=["ARQ","DEF","VOL","DEL"].filter(p=>{ const hay=E.plantel.filter(j=>!j.vendido&&!j.cedido&&j.pos===p&&!(j.lesion>0)&&!estaSuspendido(j)).length; return (t[p]||0)>cuposDePuesto(p)||((t[p]||0)<cuposDePuesto(p)-2&&hay>=cuposDePuesto(p)+2); });
  return mal.length?_dmal("titulares mal contados",mal.map(p=>p+": "+(t[p]||0)+" y juegan "+cuposDePuesto(p))):_dok("titulares por puesto: "+["ARQ","DEF","VOL","DEL"].map(p=>p+" "+(t[p]||0)).join(" · "));
}});
devDoctorRegistrar({id:"cartas_cacique", area:"contenido", n:"Las cartas propias de Colo-Colo sirven también después de 2026 y cada una trae su hecho con fuente", arreglo:"js/data-cacique.js: sin años en el texto; el hecho y la fuente van en `historia`", fn:function(){
  const f=[], ids=new Set(DECISIONES.map(d=>d.id));
  DECISIONES_CACIQUE.forEach(d=>{ if(!ids.has(d.id)) f.push(d.id+" no llega al juego"); if(/\b(19|20)\d\d\b/.test(textoDecision(d))) f.push(d.id+" lleva un año en el texto"); if(!/Fuente: /.test(d.historia||"")) f.push(d.id+" sin fuente"); if(!d.op||d.op.length<3) f.push(d.id+" con menos de tres salidas"); });
  if(E&&E.club==="CC"&&E.eraBase===2026){ const v=DECISIONES.filter(d=>d.club==="CC"&&d.anio===2026).filter(d=>textoVigente(textoDecision(d),"CC")).length; if(v<6) f.push("para 2027 quedan solo "+v+" cartas propias"); }
  return f.length?_dmal(f.length+" problema(s)",f):_dok(DECISIONES_CACIQUE.length+" cartas de Colo-Colo con fuente y sin fecha de vencimiento");
}});
}

devDoctorRegistrar({id:"choque_camisetas", area:"contenido", n:"En ningún cruce los dos equipos salen parecidos, y el local va con la titular",
  arreglo:"js/cancha.js ▸ kitsDeCruce, kitsChocan · js/data-kits.js", fn:function(){
  if(typeof kitsDeCruce!=="function") return _dmal("falta kitsDeCruce()");
  const f=[], grupos={}; let n=0, cambios=0;
  clubesElegibles().lista.forEach(c=>{ const g=String(c.div||c.liga||c.pais||"todos"); (grupos[g]=grupos[g]||[]).push(c.id); });
  Object.keys(grupos).forEach(g=>grupos[g].forEach(a=>grupos[g].forEach(b=>{ if(a===b) return; n++; const r=kitsDeCruce(a,b);
    const ar=coloresArquero(r.local.camiseta,r.visita.camiseta,r.local.franjaColor,r.visita.franjaColor);
    if([r.local.camiseta,r.visita.camiseta].some(c=>_cvLejos(c,ar.mio)<90||_cvLejos(c,ar.riv)<90)||_cvLejos(ar.mio,ar.riv)<90) f.push(a+"–"+b+": un arquero se confunde ("+ar.mio+", "+ar.riv+")");
    if(kitsChocan(r.local,r.visita)) f.push(a+"–"+b+": "+r.local.camiseta+" contra "+r.visita.camiseta);
    if(r.local.camiseta!==kitDeClub(a,false).camiseta) f.push(a+" de local no usa la titular");
    if(r.visita.camiseta!==kitDeClub(b,false).camiseta) cambios++; })));
  
  const caso=(x,y,ch)=>{ if(kitsChocan(kitDeClub(x,false),kitDeClub(y,false))!==ch) f.push("«"+x+" y "+y+(ch?" se confunden» y no lo ve":" se distinguen» y las cambia")); };
  if(KITS.CAL){ caso("CAL","NUB",true); caso("CC","UC",true); caso("CC","UCH",false); caso("COQ","CC",false); }
  return f.length?_dmal(f.length+" problema(s)",f.slice(0,12)):_dok(n+" cruces revisados; en "+cambios+" el que visita usa la alternativa");
}});

devDoctorRegistrar({id:"apariencia_jugadores", area:"contenido", n:"Cada jugador de la cancha tiene piel, pelo y estatura válidos, y se ve igual de un partido a otro",
  arreglo:"js/cancha.js ▸ _cvLook (ojo con >> sobre números sin signo) y _cvNumeros (p.nom)", fn:function(){
  const f=[], pelo={}, piel={}; let n=0;
  const mira=(L,q)=>{ n++; pelo[L.pelo]=(pelo[L.pelo]||0)+1; piel[L.piel]=(piel[L.piel]||0)+1;
    if(CV_PELO.indexOf(L.pelo)<0) f.push(q+": pelo "+L.pelo); if(CV_PIEL.indexOf(L.piel)<0) f.push(q+": piel "+L.piel);
    if(!(L.talla>=0.94&&L.talla<=1.07)) f.push(q+": estatura ×"+L.talla); if([0,1,2].indexOf(L.ojos)<0) f.push(q+": ojos "+L.ojos); if(!(L.cabeza>=0.96&&L.cabeza<=1.05&&L.grosor>=0.94&&L.grosor<=1.09)) f.push(q+": cuerpo fuera de rango"); };
  for(let i=0;i<22;i++) mira(_cvLook({},i),"lugar "+i);
  const nom=((E&&E.plantel)||[]).map(j=>j.n).concat(Array.from({length:200},(x,i)=>"Prueba "+i)); nom.forEach(x=>{ const a=_cvLook({nom:x},3), b=_cvLook({nom:x},17); mira(a,x); if(JSON.stringify(a)!==JSON.stringify(b)) f.push(x+" cambia de cara según el puesto"); });
  if(Object.keys(pelo).length<5||Object.keys(piel).length<5) f.push("todos se parecen: "+Object.keys(pelo).length+" pelos y "+Object.keys(piel).length+" pieles");
  return f.length?_dmal(f.length+" problema(s)",f.slice(0,12)):_dok(n+" apariencias revisadas, "+Object.keys(piel).length+" tonos de piel y "+Object.keys(pelo).length+" de pelo");
}});

;
/* ==== js/dev-carrera.js ==== */
"use strict";






var ECO_SOBRE=14, ECO_CAJA=5, ECO_VENTA=7000;   
function economiaProblemas(){
  if(!E.nacio) return [];   
  const f=[], F=fuerzaTablaPropia(), m=mediaPlantel(), pl=planillaAnual()||1;
  if(F!=null&&m-F>ECO_SOBRE&&!(E.flags&&E.flags.dios)) f.push("el plantel promedia "+Math.round(m)+" y el club es de "+F+" (subió solo)");
  const sinVentas=E.plata-(typeof libroVentas==="function"?libroVentas():0);   
  if(sinVentas>pl*ECO_CAJA&&sinVentas>montoEra(3000)) f.push("la caja tiene "+Math.round(E.plata)+" M, "+Math.round(E.plata/pl)+" planillas anuales");
  const crio=E.plantel.filter(j=>!j.real&&j.edad<=19&&j.nivel>84)[0]; if(crio) f.push(crio.n+" tiene "+crio.edad+" años y nivel "+crio.nivel);
  const caro=E.plantel.filter(j=>!j.vendido&&(j.valor||0)>ECO_VENTA*(j.real?1.4:1)*_infl()/INFL_2026)[0]; if(caro) f.push(caro.n+" vale "+Math.round(caro.valor)+" M (tope creíble "+ECO_VENTA+")");
  return f;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"economia_club", area:"motor", n:"La caja, el plantel y los precios de tu partida son creíbles",
    arreglo:"js/dev-carrera.js economiaProblemas(); el nivel sale de js/motor.js nivelJuvenil(), nivelDeReferencia() y nuevoAnio().",
    fn:function(){ if(!E||!E.plantel) return _dok("sin partida"); const f=economiaProblemas();
      return f.length?_dmal(f.length+" cosa(s) fuera de rango",f):_dok("plantel "+Math.round(mediaPlantel())+" para un club de "+fuerzaTablaPropia()+" · caja "+plata(E.plata)); }});
  devDoctorRegistrar({id:"gente_propia", area:"contenido", n:"En PLOP cada club chileno habla con su gente: cuentas propias, frases que no comparte con nadie y nada de un año que no ha llegado",
    arreglo:"js/data-gente.js (frases por club) y js/gente.js (BARRIO, GENTE_ARMADA, fraseGente).",
    fn:function(){
      if(typeof GENTE_CLUB==="undefined") return _dmal("falta js/data-gente.js"); const f=[], T=temporadaHoy(), ids={}, min={gana:2,pierde:2,semana:4,pique:3};
      { const b0=_tempBase(2027).div; TEMP_DIVS.forEach(k=>(b0[k]||[]).forEach(i=>ids[i]=1)); } if(T) TEMP_DIVS.forEach(k=>T.div[k].forEach(i=>ids[i]=1));
      const L=Object.keys(ids); L.forEach(i=>{ if(!cuentasDe(i,2026)) f.push(i+": sin cuentas propias"); if(!BARRIO[idGente(i,2026)]) f.push(i+": falta en BARRIO (qué se come, dónde se juntan, el vecino, el grito)"); });
      const de={}; let n=0; Object.keys(GENTE_CLUB).forEach(k=>Object.keys(min).forEach(l=>{ const x=GENTE_CLUB[k][l]||[]; if(x.length<min[l]) f.push(k+"."+l+": "+x.length+" frase(s), mínimo "+min[l]);
        x.forEach(t=>{ const q=leerFrase(t); n++; if(q.txt.length>140) f.push(k+": frase de "+q.txt.length+" letras"); if(de[q.txt]&&de[q.txt]!==k) f.push("«"+q.txt.slice(0,40)+"» la dicen "+de[q.txt]+" y "+k); de[q.txt]=k; }); }));
      if(E) _enCopia(()=>{ E.anio=2012; Object.keys(GENTE_CLUB).forEach(k=>["gana","pierde","semana","pique"].forEach(l=>{ for(let i=0;i<4;i++){ const q=fraseGente(l,k,{yo:1,otro:0,rival:"X",local:true}); const a=q&&(q.txt.match(/\b20[1-3]\d\b/g)||[]).filter(y=>+y>2012); if(a&&a.length) f.push(k+" en 2012 habla de "+a[0]+": «"+q.txt.slice(0,50)+"»"); } }));
        E.anio=2026; const dichas={}; let rep=0; E.plopDichas=[]; E.club="UDC"; for(let i=0;i<24;i++){ const q=fraseGente("semana","UDC",{}); if(q){ if(dichas[q.txt]&&i<10) rep++; dichas[q.txt]=1; if(/ (de|a) el [a-z]/.test(q.txt)) f.push("«"+q.txt+"»: falta la contracción"); } } if(rep) f.push(rep+" repetidas en diez posts seguidos"); });
      return f.length?_dmal(f.length+" problema(s)",f.slice(0,20)):_dok(L.length+" clubes con voz · "+n+" frases propias, ninguna compartida, más "+Object.keys(GENTE_ARMADA).reduce((s,k)=>s+GENTE_ARMADA[k].length,0)+" plantillas de barrio");
    }});
  devDoctorRegistrar({id:"momento_clubes", area:"datos", n:"El que bajó se ve en rojo, en la división donde está hoy y con su porqué",
    arreglo:"js/temporada-2027.js ▸ [MOMENTO] y [ASCENSOS]; lo pinta pickerClubes()/elegirEpoca() en js/ui.js.",
    fn:function(){
      const T=temporadaHoy(); if(!T) return _dok("sin temporadas escritas"); const f=[], b=_tempBase(T.anio).div, nom=nombreDeClubTemp; let n=0; const pos=(D,i)=>TEMP_DIVS.findIndex(d=>D[d].indexOf(i)>=0);
      TEMP_DIVS.forEach((d,x)=>(b[d]||[]).forEach(i=>{ const y=pos(T.div,i), m=T.momento[i]; if(y===x) return; const bajo=y<0||y>x; n++; if(!m) f.push(nom(i)+(bajo?" bajó":" subió")+" y no tiene [MOMENTO]"); else if(m.malo!==bajo) f.push(nom(i)+": el momento dice lo contrario de lo que pasó"); }));
      Object.keys(T.momento).forEach(i=>{ const d=T.momento[i].d; if(d.length<90) f.push(nom(i)+": explicación muy corta"); if(/;/.test(d)) f.push(nom(i)+": el autor pidió escribirlo sin punto y coma"); if((d.match(/,/g)||[]).length>2) f.push(nom(i)+": demasiadas comas para sonar a conversación"); });
      return f.length?_dmal(f.length+" problema(s)",f):_dok(n+" clubes cambiaron de división en "+(T.anio-1)+", todos con su explicación");
    }});
  devDoctorRegistrar({id:"montos_a_escala", area:"motor", n:"Premios y decisiones pagan a la escala del club y de la época",
    arreglo:"js/caja-anual.js montoEra()/aEscala()/premioLiga(); los usan resolverDecision, requisitoCumplido, tirarEvento e ingresosAnuales (js/motor.js).",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      return _enCopia(()=>{ const f=[], pago=t=>{ const k=t/planillaAnual(); E.plantel.forEach(j=>{ j.sueldo=j.sueldo*k; }); };
        const cobra=()=>{ E.plata=1e6; const p0=E.plata; resolverDecision({id:"doc_esc",buzon:"finanzas",posturas:{},op:[{t:"x",ef:{plata:-200},bien:{txt:"",ef:{}},mitad:{txt:"",ef:{}},mal:{txt:"",ef:{}}}]},0); return p0-E.plata; };
        E.eraBase=1925; E.anio=1925; pago(90); if(ingresosAnuales().tv) f.push("en 1925 entran derechos de TV"); if(premioLiga(1)>70) f.push("el campeón de 1925 cobra "+premioLiga(1)+" M con una planilla de 90"); let c=cobra(); if(c>40) f.push("en 1925 una decisión de 200 cuesta "+c+" M");
        E.plata=30; if(!requisitoCumplido({req:{plata:200}}).ok) f.push("en 1925 una opción de 200 pide más de lo que cobra");
        E.eraBase="2026c"; E.anio=2026; pago(400); c=cobra(); if(c<60||c>100) f.push("a un club con planilla de 400 M una decisión de 200 le cuesta "+c+" M (debería ser cerca de 80)");
        E.eraBase=2026; pago(3000); c=cobra(); if(c!==200) f.push("a un grande una decisión de 200 le cuesta "+c+" M");
        return f.length?_dmal(f.length+" problema(s)",f):_dok("1925, Segunda y un grande pagan distinto por la misma decisión"); });
    }});
  devDoctorRegistrar({id:"reparto_anual", area:"motor", n:"La plata que sobra no se acumula para siempre: en enero alguien la pide",
    arreglo:"js/caja-anual.js decisionReparto(), reajustePorCaja() y el enganche de nuevoAnio.",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      const f=[]; let t="";
      ["sa_deportiva","club_social"].forEach(prop=>[0,1,2].forEach(i=>_enCopia(()=>{
        E.estatutos.propiedad=prop; const pl=planillaAnual(); E.plata=pl*6; E.capital=60; const d=decisionReparto(pl*2); if(!d){ f.push(prop+": con 6 planillas en caja nadie pide nada"); return; }
        if(d.reparto<pl*2*REPARTO_LEY-1) f.push(prop+": piden "+d.reparto+", menos que el 30 % de la utilidad"); if(!E.decPend.some(x=>x.id===d.id)) f.push(prop+": la decisión no quedó pendiente");
        const debe=-(d.op[i].ef.plata||0), a=E.plata, r=resolverDecision(d,i); if(!r) f.push(prop+": la opción «"+d.op[i].t+"» no se puede elegir"); else if(Math.abs((a-E.plata)-debe)>1) f.push(prop+": «"+d.op[i].t+"» cobró "+Math.round(a-E.plata)+" y decía "+Math.round(debe)); t=plata(d.reparto);
      })));
      _enCopia(()=>{ const pl=planillaAnual(); E.plata=pl*0.4; if(decisionReparto(0)) f.push("con la caja corta igual piden repartir"); const s0=reajustePorCaja(); if(s0) f.push("con la caja corta la planilla sube igual"); E.plata=pl*9; const s=reajustePorCaja(); if(!(s>0.1&&s<=0.15)) f.push("con 9 planillas en caja los sueldos subieron "+Math.round(s*100)+" %"); });
      if(!(window.nuevoAnio&&nuevoAnio._caja)) f.push("nuevoAnio no llama al reparto");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("dos modelos de club, tres salidas cada uno · con 6 planillas piden "+t);
    }});
  devDoctorRegistrar({id:"juveniles_creibles", area:"motor", n:"Los juveniles suben con un nivel de juvenil, aunque la cantera esté al máximo",
    arreglo:"js/motor.js nivelJuvenil() y JUV_NIVEL (medianas de los planteles escritos a mano).",
    fn:function(){
      const f=[], rr=azarFijo(semilla("juv|doctor")), q=(a,k)=>a.sort((x,y)=>x-y)[Math.floor((a.length-1)*k)]; let joyas=0;
      [[17,34,50],[18,42,58],[19,47,63],[20,52,68]].forEach(e=>{ const n=[]; for(let i=0;i<400;i++) n.push(nivelJuvenil(rr,e[0],100,68).nivel); const md=q(n,0.5), mx=q(n,1);
        if(md<e[1]||md>e[2]) f.push("a los "+e[0]+" años la mediana es "+md+" (debería ir de "+e[1]+" a "+e[2]+")"); if(mx>76) f.push("a los "+e[0]+" años apareció uno de nivel "+mx); });
      for(let i=0;i<1000;i++) if(nivelJuvenil(rr,18,100,68).proy>=83) joyas++;
      if(joyas<20||joyas>200) f.push(joyas+" de cada 1.000 son joyas con la cantera llena (deberían ser entre 20 y 200)");
      const alto=[]; for(let i=0;i<300;i++) alto.push(nivelJuvenil(rr,18,100,86).nivel); if(q(alto,0.5)<=52) f.push("un club grande no saca mejores juveniles que uno chico");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("mediana por edad en rango · "+joyas+" joyas cada 1.000 con la cantera llena");
    }});
  devDoctorRegistrar({id:"relleno_sin_espiral", area:"motor", n:"Completar el plantel a fin de año no te regala figuras",
    arreglo:"js/motor.js rellenarPlantelLista(), nivelDeReferencia() y mejoraCedido(): se mira la fuerza del club, no E.ind.plantel (que las decisiones suben hasta 100).",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      return _enCopia(()=>{ const f=[], F=fuerzaTablaPropia()||60; E.ind.plantel=100; E.plantel=E.plantel.slice(0,8); const antes=E.plantel.slice(); rellenarPlantelLista();
        const nuevos=E.plantel.filter(j=>antes.indexOf(j)<0), mx=Math.max.apply(null,nuevos.map(j=>j.nivel)); if(!nuevos.length) f.push("no completó el plantel"); if(mx>Math.max(76,F+4)) f.push("con el índice de plantel en 100 llegó un relleno de nivel "+mx+" a un club de "+F);
        if(Math.abs(nivelDeReferencia()-F)>8) f.push("nivelDeReferencia() se aleja más de 8 de la fuerza del club");
        const j={nivel:70,proy:72,edad:20}; let mj=0; for(let i=0;i<60;i++) mj=Math.max(mj,mejoraCedido(j)); if(mj>4) f.push("un préstamo sube +"+mj+" a alguien que está a 2 de su techo");
        return f.length?_dmal(f.length+" problema(s)",f):_dok(nuevos.length+" juveniles, el mejor de nivel "+mx+" (club de "+F+")"); });
    }});
  devDoctorRegistrar({id:"mundo_sigue", area:"motor", n:"Al cambiar de club el mundo sigue: mismo año, mismas divisiones y el plantel que ese club tiene hoy", pesado:true,
    arreglo:"js/cambio-club.js aceptarClub() (DEL_MUNDO, _plantelRecibido) y `extra.sigue` en js/motor.js nuevaPartida().",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      const f=[]; let t="";
      [false,true].forEach(medio=>_enCopia(()=>{
        const como=medio?"a mitad de año: ":"al cierre: "; if(E.carrera.enParo||E.carrera.fin) return;
        E._bulkSim=true; E.flags.diosNoEchar=true; if(E.dinastia) E.dinastia.sucesionPendiente=false; if(temporadaCerrada()) nuevoAnio();
        if(medio) for(let k=0;k<5&&proximoPartido();k++) avanzarRapido(false);
        else { for(let k=0;k<12&&proximoPartido();k++){ if(E.dinastia) E.dinastia.sucesionPendiente=false; delegarCrisis(); avanzarRapido(true); } finDeTemporada(); if(E.liguillaPend) liguillaResolverAscenso(false); }
        delete E.flags.diosNoEchar;
        const anio=E.anio, viejo=E.club, bolsillo=E.personal.bolsillo; E.titulos.push("de prueba"); destituir("prueba del doctor");
        const o=ofertasDeTrabajo().concat(ofertaDeRescate())[0]; if(!o){ f.push(como+"nadie te llama"); return; }
        const divs=()=>JSON.stringify(E.ligaMod?Object.keys(E.ligaMod).map(k=>E.ligaMod[k].slice().sort()):0), d0=divs(), eran=cpuPlantel(o.id).map(j=>j.n), mios=E.plantel.filter(j=>!j.vendido).map(j=>j.n);
        if(!aceptarClub(o.id)){ f.push(como+"aceptarClub() no dejó asumir en "+o.id); return; }
        if(E.anio!==anio+1) f.push(como+"el año pasó de "+anio+" a "+E.anio); if(E.club!==o.id) f.push(como+"quedaste en "+E.club);
        if(!medio&&divs()!==d0) f.push(como+"las divisiones cambiaron con el cambio de club");
        if(E.ligaMod&&E.ligaMod[E.eraBase]&&E.ligaMod[E.eraBase].indexOf(E.club)<0) f.push(como+E.club+" no juega en la división "+E.eraBase);
        const siguen=E.plantel.filter(j=>eran.indexOf(j.n)>=0).length; if(eran.length>=16&&siguen<eran.length*0.5) f.push(como+"solo "+siguen+" de los "+eran.length+" jugadores que tenía el club");
        const alla=((E.cpu&&E.cpu.sq[viejo])||[]).map(j=>j.n); if(mios.filter(n=>alla.indexOf(n)>=0).length<mios.length*0.4) f.push(como+"tu club anterior perdió el plantel que le dejaste");
        if(E.cpu&&E.cpu.sq[E.club]) f.push(como+"tu plantel nuevo está duplicado en el mundo"); if(E.titulos.indexOf("de prueba")<0) f.push(como+"perdiste tus títulos");
        if(medio&&Math.abs(E.personal.bolsillo-bolsillo)>Math.max(60,bolsillo)) f.push(como+"tu bolsillo pasó de "+bolsillo+" a "+E.personal.bolsillo+" sin trabajar");
        const T=((E.archivo&&E.archivo.temps)||[]).filter(x=>x.anio===anio); if(T.length!==1) f.push(como+"el archivo tiene "+T.length+" veces la temporada "+anio); else if(T[0].descuadres) f.push(como+"la temporada archivada no cuadra ("+T[0].descuadres+")");
        if(!proximoPartido()) f.push(como+"el club nuevo no tiene partidos"); t+=(t?" · ":"")+viejo+" → "+E.club+" "+E.anio;
      }));
      return f.length?_dmal(f.length+" problema(s)",f):_dok(t||"sin club que cambiar");
    }});
  devDoctorRegistrar({id:"sin_club_no_juega", area:"interfaz", n:"Sin club no aparece «Jugar» ni la simulación rápida",
    arreglo:"js/ui.js pintarDock() y render(): miran E.carrera.enParo y E.carrera.fin.",
    fn:function(){
      if(!E||!E.carrera||typeof pintarDock!=="function") return _dok("sin partida");
      const f=[], mv=window.esMovil, enParo=E.carrera.enParo; window.esMovil=()=>true;
      try{ E.carrera.enParo=true; pintarDock(); const d=document.getElementById("dock"); if(d&&!d.classList.contains("oculto")&&d.querySelector(".dock-avanza")) f.push("la barra de abajo ofrece «"+d.querySelector(".dock-avanza").textContent.trim()+"» estando sin club"); }
      finally{ window.esMovil=mv; E.carrera.enParo=enParo; pintarDock(); }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("la barra se esconde hasta que asumes en otro club");
    }});
  devDoctorRegistrar({id:"ofertas_creibles", area:"motor", n:"Te llaman clubes a la altura de tu nombre, y son los mismos si recargas",
    arreglo:"js/cambio-club.js ofertasDeTrabajo(), exigenciaDe() y clubTeVeta().",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      return _enCopia(()=>{ const f=[], ids=l=>l.map(x=>x.id).join(); E.flags.cisma=false; E.titulos=[]; E.rep=repDeInicio();
        const a=ofertasDeTrabajo(), r=ofertaDeRescate(); if(ids(a)!==ids(ofertasDeTrabajo())||ids(r)!==ids(ofertaDeRescate())) f.push("las ofertas cambian cada vez que se dibuja la pantalla");
        if(a.length+r.length<2) f.push("solo "+(a.length+r.length)+" club(es) para elegir"); if(a.length>3) f.push(a.length+" ofertas: es una lista, no un llamado");
        if(a.concat(r).some(o=>o.id===E.club)) f.push("te ofrecen el club que te acaba de echar"); if(a.some(o=>esClasico({rivalId:o.id}))) f.push("te llama el clásico rival");
        const mia=_fuerzaClubId(E.club); a.filter(o=>_fuerzaClubId(o.id)-mia>16).forEach(o=>f.push("te echan de un club de "+mia+" y te llama "+o.n+", de "+_fuerzaClubId(o.id)));
        const L=ligasDelMundo(), todos=L.reduce((x,l)=>x.concat(l.ids),[]); a.concat(r).forEach(o=>{ if(todos.indexOf(o.id)<0) f.push(o.id+" no existe en este mundo"); });
        E.rep={publica:15,credibilidad:15,prensa:20,dureza:40}; const b=ofertasDeTrabajo(); if(b.length&&b[0].exigencia>16) f.push("con el nombre por el suelo igual te llama "+b[0].n);
        E.carrera.clubes=(E.carrera.clubes||[]).concat((r.length?[r[0]]:[]).map(o=>({club:o.id,desde:E.anio-2,hasta:E.anio-1,titulos:[]}))); if(r.length&&ofertaDeRescate().some(o=>o.id===r[0].id)) f.push("vuelve a llamarte el club que te echó hace un año");
        return f.length?_dmal(f.length+" problema(s)",f):_dok(a.length+" llamados y "+r.length+" desde abajo: "+a.concat(r).map(o=>o.id).join(", ")); });
    }});
}


devDoctorRegistrar({
  id:"fixture_primera_2026",
  area:"contenido",
  n:"Liga de Primera 2026: los 16 clubes tienen las 30 fechas (T13)",
  arreglo:"js/data-fixture2026.js, js/data-liga.js y js/data-grok.js. real es local-visita. El 2/10 UDC-Huachipato queda null.",
  fn:function(){
    var ids=["CC","UCH","UC","EVE","PAL","COQ","AUD","HUA","OHI","NUB","COB","CAL","LSE","DCO","UDC","LIM"];
    var mal=[];
    if(typeof FIXTURES_OFICIALES!=="object") return _dmal("no hay FIXTURES_OFICIALES");
    ids.forEach(function(id){
      var fx=(FIXTURES_OFICIALES[id]||{})[2026];
      if(!fx||fx.length!==30) mal.push(id+" no tiene 30 fechas");
    });
    var ohi=((FIXTURES_OFICIALES.OHI||{})[2026]||[]).filter(function(p){ return p.fecha===1; })[0];
    if(!ohi||ohi.rival!=="DCO"||ohi.local!==true||ohi.real!=="2-1") mal.push("la fecha 1 no es O'Higgins 2-1 D. Concepción");
    var cc20=((FIXTURES_OFICIALES.CC||{})[2026]||[]).filter(function(p){ return p.fecha===20; })[0];
    if(!cc20||cc20.real!=="1-2"||cc20.local!==false) mal.push("Colo-Colo fecha 20 (en la U) no es 1-2");
    var udc=((FIXTURES_OFICIALES.UDC||{})[2026]||[]).filter(function(p){ return p.fecha===23; })[0];
    if(!udc||udc.rival!=="HUA"||udc.real!==null) mal.push("U. de Concepción vs Huachipato del 2/10 no tiene que traer marcador");
    if(typeof CORTE_2026!=="object"||CORTE_2026.m!==10||CORTE_2026.d!==1) mal.push("el corte no está en el 1/10");
    if(!TABLA_2026_CORTE||!TABLA_2026_CORTE.CC||TABLA_2026_CORTE.CC.pts!==54||TABLA_2026_CORTE.CC.pj!==23) mal.push("la tabla del corte no tiene a Colo-Colo con 54 puntos");
    if(!TABLA_2026_CORTE.UDC||TABLA_2026_CORTE.UDC.pj!==22||!TABLA_2026_CORTE.HUA||TABLA_2026_CORTE.HUA.pj!==22) mal.push("UDC o Huachipato no están en 22 PJ");
    for(var n=1;n<=30;n++){
      var visto={}, pares=0, roto=false;
      ids.forEach(function(id){
        var fx=(FIXTURES_OFICIALES[id]||{})[2026]||[];
        var m=null;
        for(var i=0;i<fx.length;i++) if(fx[i].fecha===n) m=fx[i];
        if(!m){ roto=true; return; }
        var casa=m.local?id:m.rival, vis=m.local?m.rival:id;
        var k=casa<vis?casa+"-"+vis:vis+"-"+casa;
        if(visto[k]) return;
        if(visto[casa]||visto[vis]) roto=true;
        visto[k]=1; visto[casa]=visto[vis]=1; pares++;
        var otro=((FIXTURES_OFICIALES[m.rival]||{})[2026]||[]).filter(function(p){ return p.fecha===n; })[0];
        if(!otro||otro.rival!==id||otro.local===m.local||otro.real!==m.real){ mal.push("fecha "+n+" "+id+" no calza con "+m.rival); }
      });
      if(roto||pares!==8) mal.push("fecha "+n+" no cierra en 8 partidos");
    }
    return mal.length?_dmal(mal[0], mal.slice(0,8)):_dok("16 clubes × 30 fechas, corte al 1/10, Colo-Colo 54 pts");
  }
});


;
/* ==== js/dev-partido.js ==== */
"use strict";





function _docPartidoVivo(fn,modo){
  const molde=(E&&E.calendario||[]).filter(p=>p&&p.tipo==="liga")[0]; if(!molde) return null;
  const snap=clonarPartida(E), pa=P_ACTUAL, cv=_cvSt, viva=cvCanchaViva, bulk=E._bulkSim, mc=_momCache, ce=cvCongelada;
  try{ E._bulkSim=true; const P=iniciarPartido(Object.assign({},molde,{jugado:false}),modo||"dirigir"); P.apoyo=P.apoyo||{hinchada:50,plantel:50,criterio:50,momentos:0}; return fn(P); }
  finally{ restaurarPartida(snap); if(bulk) E._bulkSim=bulk; P_ACTUAL=pa; _cvSt=cv; cvCanchaViva=viva; cvCongelada=ce; _momCache=mc; }
}

function devMomentosVivos(){
  const f=[], det=[]; let ops=0, cambios=0, gritos=0; const mal=t=>/undefined|null|NaN|\[object|Infinity|\(\)|  /.test(t)||/\b(vos|tenés|podés|querés|sabés|hacés)\b/i.test(t);
  const prep={
    roja_mia:P=>{ const j=P.once.find(x=>x.pos==="DEF"); expulsar(P,j,P.min,true); P._urg={tipo:"roja",quien:j.n,pos:j.pos}; },
    roja_rival:P=>{ const j=P.rivalPlantel.find(x=>x.pos==="DEF"); expulsar(P,j,P.min,true); P._urg={tipo:"rojaRival",quien:j.n,pos:j.pos}; },
    cambio_rival:P=>{ P.gl=P.part.local?1:0; P.gv=P.part.local?0:1; let ev=null; for(let i=0;i<60&&!(ev&&ev.cambioPlan);i++) ev=rivalMueve(P,70); P._urg=ev; },
    comienzo:P=>{ P.min=12; }, amarilla:P=>{ const j=P.once.find(x=>x.pos==="DEF"); P.amar={}; P.amar[j.n]=1; P.amarRiv={}; P.amarRiv[P.rivalPlantel[3].n]=1; },
    cansado:P=>{ P.once[6].cansancio=20; }, gol_recibido:P=>{ anotaRival(P,P.min-2); }, encerrados:P=>{ P.dom=[1,2,3,4].map(m=>({m:m,v:-0.6})); }, no_entra:P=>{ P.dom=[1,2,3,4].map(m=>({m:m,v:0.6})); P.stats.remMio=12; },
    arquero_rival:P=>{ P.stats.arcMio=7; }, cuidar_uno:P=>{ P.min=82; anotaPropio(P,60); }, ultima_carga:P=>{ P.min=86; anotaRival(P,40); }, goleador:P=>{ anotaPropio(P,40); }, tribuna:P=>{ P.part.local=true; P.apoyo.hinchada=20; },
    cabros:P=>{ P.min=70; anotaPropio(P,20); anotaPropio(P,30); const j=bancaPartido(P).find(x=>x.pos!=="ARQ"); if(j) j.edad=18; }, goleada_en_contra:P=>{ [10,20,30].forEach(m=>anotaRival(P,m)); }, arbitro:P=>{ P.tarjetas=["a","b","c"]; }, clima:P=>{ P.part.clima="lluvia"; }, clasico:P=>{ P.clasico=true; }};
  SITUACIONES.forEach(function(s){
    const climas=s.id==="clima"?["lluvia","viento","calor"]:[null];
    climas.forEach(function(cl){ let n=1; for(let k=0;k<n;k++){ const r=_docPartidoVivo(function(P){
      P.min=60; P.stats.remMio=5; if(prep[s.id]) prep[s.id](P); if(cl) P.part.clima=cl;
      const x=lecturaVivo(P), d=s.cuando(P,x); if(!d) return "nunca aparece (cuando() no da con la situación armada)";
      const m=s.arma(P,d,x), l=(m&&m.op||[]).filter(Boolean); n=l.length;
      if(k===0){ ops+=l.length; if(l.length<4) return "solo "+l.length+" opciones"; const tx=[m.t,m.d].concat(l.map(o=>o.t),l.map(o=>o.d)).join(" | "); if(mal(tx)) return "texto roto: "+tx.slice(0,200);
        if(l.some(o=>!Object.keys(o.ef||{}).length&&!(o.ex||[]).length)) return "hay una opción que no dice qué hace"; }
      const o=l[k], once0=P.once.map(j=>j.n).join(), c0=P.cambios, foto=()=>[P.ataque,P.orden,P.desgaste,P.riesgoPlan,P.empuje].map(v=>(v||0).toFixed(3)).join(), f0=foto();
      aplicarMomento(P,o.ef); if(o.hace) o.hace(P);
      const esCambio=(o.ex||[]).some(e=>e[0]==="🔄"); if(esCambio){ cambios++; if(P.cambios!==c0+1||P.once.map(j=>j.n).join()===once0) return "«"+o.t+"» dice que cambia a un jugador y no lo cambia"; }
      if((o.ex||[]).some(e=>e[0]==="📣"||e[0]==="👤")){ gritos++; if(!Object.keys(P._gritos||{}).length) return "«"+o.t+"» no le llega a la cancha"; }
      if(Object.keys(o.ef||{}).length&&foto()===f0) return "«"+o.t+"» no mueve nada";
      return ""; }); if(r) { f.push(s.id+(cl?" ("+cl+")":"")+": "+r); break; } if(r===null) return; } });
  });
  det.push(SITUACIONES.length+" situaciones, "+ops+" opciones ("+cambios+" con cambio de jugador de verdad, "+gritos+" que se ven en la cancha)");
  
  let mom=0, viv=0, triv=0; const vist={};
  for(let k=0;k<14;k++) _docPartidoVivo(function(P){ let g=0; while(!P.terminado&&P.min<90&&g++<200){ if(P.momentoIdx<P.momentos.length&&P.min>=P.momentos[P.momentoIdx]){ const m=momentoActual(P); mom++; if(m.tipo==="trivia") triv++; else if(m.sit){ viv++; vist[m.sit]=1; } P.momentoIdx++; const o=elige(m.op); if(m.tipo!=="trivia"&&!o.doping){ aplicarMomento(P,o.ef); if(o.hace) o.hace(P); } }
    const ev=tickPartido(P); actualizarStats(P,ev); actualizarApoyo(P); momentoUrgente(P,ev); } });
  if(mom&&viv<(mom-triv)*0.6) f.push("solo "+viv+" de "+(mom-triv)+" preguntas salen de lo que pasa en el partido");
  if(Object.keys(vist).length<7) f.push("en 14 partidos solo aparecieron "+Object.keys(vist).length+" situaciones distintas");
  det.push("14 partidos: "+(mom/14).toFixed(1)+" preguntas por partido, "+viv+" sobre lo que pasa, "+triv+" trivias, "+(mom-viv-triv)+" generales · "+Object.keys(vist).length+" situaciones distintas");
  return {f:f,det:det};
}
devDoctorRegistrar({id:"momentos_vivos", area:"motor", pesado:true, n:"Las preguntas del partido salen de lo que pasa (roja, cansado, cambio del rival, tribuna…) y cada opción hace lo que dice",
  arreglo:"js/momentos.js (SITUACIONES, situacionViva, momentoUrgente) · js/partido.js momentoActual · js/ui-partido.js mostrarMomento (o.hace)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); const r=devMomentosVivos(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});


devDoctorRegistrar({id:"tarjetas_reglamento", area:"motor", n:"Dos amarillas son roja (para los dos equipos), el expulsado no vuelve, la cancha queda con diez y se pierde la fecha siguiente",
  arreglo:"js/partido.js (tarjetaTramo, expulsar, cerrarTarjetas, estaSuspendido, HOMBRE_MENOS, hacerCambio) · js/cancha.js (_cvExpulsados, _cvNombres)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); const f=[], det=[];
  _docPartidoVivo(function(P){
    P.min=50; const p0=peligro(P); let ev=null, g=0; P.amar={}; while(g++<900&&!(ev&&ev.tipo==="roja")) ev=tarjetaTramo(P,50,true);
    if(!ev||ev.tipo!=="roja"){ f.push("con 900 amarillas nadie vio la segunda"); return; }
    const pasados=Object.keys(P.amar).filter(n=>P.amar[n]>=2&&P.once.some(j=>j.n===n)); if(pasados.length) f.push(pasados[0]+" tiene dos amarillas y sigue jugando");
    if(P.once.length!==10||P.diezYo!==1) f.push("tras la roja hay "+P.once.length+" en cancha"); const ido=E.plantel.find(j=>j.n===ev.quien);
    if(bancaPartido(P).indexOf(ido)>=0) f.push("el expulsado puede volver a entrar desde la banca");
    const p1=peligro(P); if(!(p1.yo<p0.yo*0.85&&p1.el>p0.el*1.1)) f.push("jugar con diez casi no pesa (tus llegadas ×"+(p1.yo/p0.yo).toFixed(2)+", las de ellos ×"+(p1.el/p0.el).toFixed(2)+")");
    const st=_cvNuevoEstado(P); _cvExpulsados(st,P,false); const enC=st.jug.filter(p=>p.mio===true).length, noms=_cvNombres(P); if(enC!==10) f.push("en la cancha siguen "+enC+" tuyos");
    const k=P._fuera.yo[0]; if(noms.length!==11||noms[k]!=="") f.push("los nombres de la cancha se corrieron con la expulsión");
    for(let t=0;t<30;t+=0.05) _cvStep(null,0.05,st); if(!st.jug[k].oculto) f.push("el expulsado no se va de la cancha"); if(st.own===k) f.push("el expulsado sigue con la pelota");
    const part=P.part; P.amar={}; const s=cerrarTarjetas(P); if(!s.some(x=>x.n===ido.n)) f.push("la roja no deja suspendido"); if(!estaSuspendido(ido,part)) f.push("el suspendido puede jugar la próxima");
    const sig=(E.calendario||[]).findIndex(c=>c&&c.tipo==="liga"); if(sig>=0){ const i0=E.idx; E.idx=sig; if(onceIdeal().indexOf(ido)>=0) f.push("el suspendido sale en el once"); E.idx=i0; }
    cerrarTarjetas({part:part,amar:{}}); if(estaSuspendido(ido,part)) f.push("cumplió la fecha y sigue suspendido");
    const otro=E.plantel.find(j=>j!==ido&&!j.vendido); otro.amarillas={liga:TARJ.limites[0]-1}; const am={}; am[otro.n]=1; cerrarTarjetas({part:part,amar:am}); if(!estaSuspendido(otro,part)) f.push("con "+TARJ.limites[0]+" amarillas nadie queda suspendido");
    det.push("con diez: tus llegadas ×"+(p1.yo/p0.yo).toFixed(2)+", las de ellos ×"+(p1.el/p0.el).toFixed(2)); });
  _docPartidoVivo(function(P){ P.min=50; P.amarRiv={}; let ev=null,g=0; while(g++<900&&!(ev&&ev.tipo==="rojaRival")) ev=tarjetaTramo(P,50,false); if(P.rivalPlantel.length!==10||!P.diezEl) f.push("al rival no lo expulsan nunca");
    const st=_cvNuevoEstado(P); _cvExpulsados(st,P,true); if(st.jug.filter(p=>p.mio===false).length!==10) f.push("el rival expulsado sigue en la cancha"); });
  _docPartidoVivo(function(P){ P.min=60; P.cansancio=8; const d=P.once.filter(j=>j.pos==="DEF")[0], n=bancaPartido(P).filter(j=>j.pos==="DEL")[0]; if(!d||!n) return; const a0=P.ataque,o0=P.orden; hacerCambio(P,d,n); if(!(P.ataque>a0&&P.orden<o0&&P.cansancio<8)) f.push("sacar un defensa y meter un delantero no cambia nada"); });
  return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok("roja, suspensión y diez en cancha para los dos equipos · "+det.join(" · ")); }});


devDoctorRegistrar({id:"gritos_banda", area:"motor", n:"Las órdenes desde la banda se ven en la cancha y, al apagarlas, devuelven justo lo que cambiaron",
  arreglo:"js/gritos.js · js/cancha.js (_cvPlanVivo, _cvPesoOrden)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const f=[], det=[];
  _docPartidoVivo(function(P){ const foto=()=>[P.ataque,P.orden,P.riesgoPlan,P.desgaste,P.cierre||0].map(v=>v.toFixed(6)).join(), f0=foto();
    GRITOS.forEach(g=>{ P._nGritos=0; if(!gritoPoner(P,g.id,null,true)){ f.push(g.id+": no se puede pedir"); return; } if(foto()===f0) f.push(g.id+": no mueve nada"); gritoSacar(P,g.id); if(foto()!==f0) f.push(g.id+": al apagarlo no vuelve como estaba"); });
    P._nGritos=0; gritoPoner(P,"izq",null,true); gritoPoner(P,"der",null,true); if(gritoActivo(P,"izq")) f.push("izquierda y derecha a la vez"); ["corto","arriba","marca","calma"].forEach(i=>gritoPoner(P,i,null,true)); if(Object.keys(P._gritos).length>GRITOS_MAX) f.push("quedan "+Object.keys(P._gritos).length+" órdenes prendidas a la vez"); });
  
  const mide=function(pone){ return _docPartidoVivo(function(P){ E.tactica.bloque="Medio"; E.tactica.mentalidad="Equilibrado"; pone(P); const st=_cvNuevoEstado(P); let y=0,x=0,n=0,cerca=0,nm=0; for(let t=0;t<240;t+=0.05){ st.pl=null; _cvPlanVivo(st,P); const pl=st.pl; _cvStep(null,0.05,st); st.pl=pl; const o=st.own>=0?st.jug[st.own]:null; if(o&&o.mio===true){ y+=o.y; n++; } x+=st.jug.filter(p=>p.mio===true&&p.rol==="def").reduce((a,p)=>a+p.x,0)/4; if(pl.marca&&o&&o.mio!==true){ nm++; const a=st.jug[pl.marca.mi],b=st.jug[pl.marca.ri]; if(Math.hypot((a.x-b.x)*105,(a.y-b.y)*68)<6) cerca++; } } return {y:n?y/n:0.5,x:x/4800,cerca:nm?cerca/nm:1}; }); };
  const I=mide(P=>{ gritoPoner(P,"izq",null,true); }), D=mide(P=>{ gritoPoner(P,"der",null,true); }), U=mide(P=>{ gritoPoner(P,"arriba",null,true); }), A=mide(P=>{ gritoPoner(P,"atras",null,true); }), M=mide(P=>{ gritoPoner(P,"marca",null,true); });
  if(I&&D){ if(D.y-I.y<0.1) f.push("cargar por la izquierda o por la derecha se ve igual en la cancha ("+I.y.toFixed(2)+" y "+D.y.toFixed(2)+")"); if((U.x-A.x)*105<5) f.push("la línea casi no se mueve entre «achiquen» y «todos atrás» ("+((U.x-A.x)*105).toFixed(1)+" m)"); if(M.cerca<0.5) f.push("el que marca encima casi nunca está cerca ("+Math.round(M.cerca*100)+" % del tiempo que la tiene el rival)");
    det.push("la pelota se carga "+Math.round(Math.abs(D.y-I.y)*68)+" m de un lado a otro · la línea sube "+((U.x-A.x)*105).toFixed(0)+" m · marca encima a menos de 6 m el "+Math.round(M.cerca*100)+" % del tiempo que la tiene el rival"); }
  return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det.join(" · ")); }); }});


devDoctorRegistrar({id:"var_y_corner", area:"motor", pesado:true, n:"El gol se ve antes del VAR (anulado no se festeja ni saca del medio) y el córner del motor se tira en la cancha",
  arreglo:"js/cancha.js (cvEventoMotor, cvGolAntes, cvGolAnulado, cvOrdenarCorner, _cvOrdenCorner2) · js/ui-partido.js (mostrarVar, pasoEnVivo)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const f=[], det=[]; let tCor=[], tVar=[], cum={}, tot={}, arrN=0;
  const corre=function(P,seg,hasta){ const st=_cvSt; let t=0; for(;t<seg&&!hasta();t+=0.05){ if(st.espera) st.espera.tope=Date.now()+60000; P._celHasta=0; _cvStep(P,0.05); } return t; };
  for(let k=0;k<8;k++) _docPartidoVivo(function(P){ cvCanchaViva=function(){ return true; }; P_ACTUAL=P; P.min=30; const mio=k%2===0, anula=k%4>=2; _cvSeed(P); _cvSt._P=P; for(let t=0;t<4+k;t+=0.05) _cvStep(P,0.05);
    let visto=0; const ev={tipo:"varCheck",kind:mio?"gol":"golRival",min:30,pre:mio?prepararGol(P):prepararGolRival(P)}, st=_cvSt; st.seq=null; st.saque=null;
    if(!cvEventoMotor(P,ev,function(){ visto++; })){ f.push("el gol en revisión no pasa por la cancha"); return; }
    tVar.push(corre(P,40,()=>visto>0)); if(!visto){ f.push("VAR: la pantalla nunca se entera ("+ev.pre.tipo+")"); return; }
    if(!(st.seq&&st.seq.red)) f.push("VAR: se revisa un gol que todavía no entró"); if(P.gl+P.gv) f.push("VAR: el marcador cambió antes de la revisión");
    if(anula){ cvGolAnulado(P); let medio=false; corre(P,3,()=>{ if(st.ball.x===0.5&&st.ball.y===0.5) medio=true; return false; }); if(medio) f.push("VAR: gol anulado y sacan del medio"); if(st.golVisto) f.push("VAR: el gol anulado sigue pendiente"); }
    else { const s=st.seq; if(mio) anotaPropio(P,30,ev.pre); else anotaRival(P,30,ev.pre); _cvStep(P,0.05); if(st.orden||(st.seq&&st.seq!==s)) f.push("VAR: el gol validado se juega de nuevo"); if((P.golesDetalle||[]).length&&P.golesDetalle[0].quien!==ev.pre.j.n) f.push("VAR: lo anota otro"); if(st.golVisto) f.push("VAR: gol validado que sigue pendiente"); } });
  for(let k=0;k<24;k++) _docPartidoVivo(function(P){ cvCanchaViva=function(){ return true; }; P_ACTUAL=P; P.min=30; const mio=k%3!==2, res=["gol","atajada","afuera","despeje"][k%4]; _cvSeed(P); _cvSt._P=P; for(let t=0;t<3+k%7;t+=0.05) _cvStep(P,0.05); const st=_cvSt; st.seq=null;
    const pre=cornerDecide(P,mio); pre.res=res; let visto=0; if(!cvEventoMotor(P,{tipo:"corner",min:30,aFavor:mio,pre:pre},function(){ visto++; })){ f.push("el córner no llega a la cancha"); return; }
    let saco=false; const t=corre(P,45,()=>{ if((st.saque&&st.saque.tipo==="corner")||(st.parado&&st.parado.tipo==="corner")) saco=true; return visto>0; }); tCor.push(t); tot[res]=(tot[res]||0)+1;
    if(!visto){ f.push("córner ("+res+"): la pantalla nunca se entera"); return; } if(!saco) f.push("córner ("+res+"): nadie fue al banderín");
    if(res==="gol"){ if(!(st.seq&&st.seq.red)) f.push("córner de gol sin la pelota en la red"); if(st.seq&&st.seq.fisico) cum.gol=(cum.gol||0)+1; else arrN++; centroCorner(P,pre,mio); const s=st.seq; _cvStep(P,0.05); if(st.orden||(st.seq&&st.seq!==s)) f.push("córner de gol que se juega dos veces"); }
    else if(st.ultimoRemate) cum[res]=(cum[res]||0)+1; });
  const med=l=>l.slice().sort((a,b)=>a-b)[l.length>>1]||0; const hechos=Object.keys(cum).reduce((s,k)=>s+cum[k],0), todos=Object.keys(tot).reduce((s,k)=>s+tot[k],0);
  if(hechos<todos*0.55) f.push("solo "+hechos+" de "+todos+" córners terminan jugados en la cancha"); if(med(tCor)>14) f.push("un córner tarda "+med(tCor).toFixed(0)+" s: el partido se hace eterno"); if(Math.max.apply(null,tCor)>24) f.push("hubo un córner de "+Math.max.apply(null,tCor).toFixed(0)+" s");
  det.push("VAR: el gol se ve a los "+med(tVar).toFixed(1)+" s y recién ahí se revisa"); det.push("córners: "+hechos+" de "+todos+" jugados hasta el final (mediana "+med(tCor).toFixed(1)+" s; "+JSON.stringify(cum)+")");
  const u=f.filter((x,i)=>f.indexOf(x)===i); return u.length?_dmal(u.length+" problema(s)",u.concat(det)):_dok(det.join(" · ")); }); }});


devDoctorRegistrar({id:"tarjetas_chile", area:"motor", n:"Las tarjetas y las rojas por partido se parecen a las del fútbol chileno (5,9 y 0,35), a los dos equipos por igual",
  arreglo:"js/partido.js TARJ (yo, el, directa, conAmarilla)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){
    const r={n:0,mias:0,suyas:0,rojas:0}, N=260; _docPartidoVivo(function(){ const molde=E.calendario.filter(p=>p&&p.tipo==="liga"), limpia=clonarPartida(E);
      for(let k=0;k<N;k++){ E._bulkSim=true; const P=iniciarPartido(Object.assign({},molde[k%molde.length],{jugado:false}),"simular"); let g=0; while(!P.terminado&&P.min<90&&g++<200){ const ev=tickPartido(P); if(ev&&/^(tarjeta|roja)Rival$/.test(ev.tipo)) r.suyas++; else if(ev&&/^(tarjeta|roja)$/.test(ev.tipo)) r.mias++; }
        r.n++; r.rojas+=(P.expulsados||[]).length+(P.expulsadosRiv||[]).length; if(k%30===29) restaurarPartida(limpia); } });
    const f=[]; if(!r.n) return _dok("sin fechas de liga"); const t=(r.mias+r.suyas)/r.n, ro=r.rojas/r.n, txt=t.toFixed(1)+" tarjetas por partido ("+(r.mias/r.n).toFixed(1)+" tuyas, "+(r.suyas/r.n).toFixed(1)+" de ellos) y "+ro.toFixed(2)+" rojas";
    if(t<4.2||t>8) f.push(txt+": en Chile son 5,9"); if(ro<0.15||ro>0.62) f.push(txt+": en Chile son 0,35 rojas"); if(r.mias>r.suyas*1.6||r.suyas>r.mias*1.6) f.push(txt+": las tarjetas caen siempre para el mismo lado");
    return f.length?_dmal(f.length+" problema(s)",f):_dok(txt); }); }});




function devPelotaSola(){
  const F=CV_FIS, dt=1/30, M={n:0,dueno:0,lejos:0,mal:{},corte:0}, usado={};
  const mide=function(st,seg,etq,hasta){ let px=st.ball.x, py=st.ball.y, vx=0, vy=0, ini=true, cor=st.cortes||0, otra=st.otraPelota||0, palo=st.alPalo||0;
    const pos=st.jug.map(p=>({x:p.x,y:p.y}));
    for(let i=0;i<seg/dt;i++){ if(hasta&&hasta(st)) break; _cvStep(null,dt,st); M.n++; const b=st.ball, nx=(b.x-px)*F.L/dt, ny=(b.y-py)*F.A/dt, dv=Math.hypot(nx-vx,ny-vy);
      const corto=cor!==(st.cortes||0), salto=st.jug.some((p,k)=>!p.fuera&&!p.oculto&&Math.hypot((p.x-pos[k].x)*F.L,(p.y-pos[k].y)*F.A)/dt>14); st.jug.forEach((p,k)=>{ pos[k].x=p.x; pos[k].y=p.y; });
      if(corto){ cor=st.cortes||0; const t=cvCorteTapa(st); if(!t||t.u<0.97) M.corte++; px=b.x; py=b.y; ini=true; continue; }
      if(salto) M.mal[etq+": un jugador aparece en otro lado"]=(M.mal[etq+": un jugador aparece en otro lado"]||0)+1;
      const cambio=otra!==(st.otraPelota||0)||palo!==(st.alPalo||0); otra=st.otraPelota||0; palo=st.alPalo||0;
      if(st.own>=0){ M.dueno++; if(_cvDistM(st.jug[st.own],b)>(st.jug[st.own].rol==="gk"?2.8:1.8)) M.lejos++; }
      if(!ini&&!cambio&&dv>4&&(b.z||0)*F.alto<3&&b.x>0.004&&b.x<0.996&&b.y>-0.03&&b.y<1.03){ let d=99; st.jug.forEach(p=>{ if(!p.fuera&&!p.oculto) d=Math.min(d,_cvDistM(p,b),Math.hypot((p.x-px)*F.L,(p.y-py)*F.A)); }); if(d>2.7) M.mal[etq]=(M.mal[etq]||0)+1; }
      px=b.x; py=b.y; vx=nx; vy=ny; ini=false; } };
  const calienta=function(k){ const st=_cvNuevoEstado(null); for(let i=0;i<50+k*37;i++) _cvStep(null,dt,st); return st; };
  { const st=calienta(1); mide(st,150,"juego abierto"); usado.laterales=st.laterales||0; usado.salidas=st.otraPelota||0;
    if(!usado.laterales){ mide(st,60,"juego abierto"); const F0=st.ball; st.saque=null; st.own=-1; st.pase=null; F0.x=0.4; F0.y=0.99; F0.z=0; F0.vx=1; F0.vy=8; st.ultToque=true; mide(st,14,"lateral"); usado.laterales=st.laterales||0; if(!usado.laterales) M.mal["pelota afuera por el costado: nadie hizo el lateral"]=1; } }
  ["penal","tiro libre","cabeza","autogol","rebote","jugada"].forEach(function(t){ for(let k=0;k<4;k++){ const st=calienta(k); cvGolEnCancha(st,k%2===0,"x",30,{tipo:t,noms:[]},""); let red=false; mide(st,34,"gol de "+t,s=>{ if(s.seq&&s.seq.red) red=true; return red; }); if(!red) M.mal["gol de "+t+": no entró"]=1; } });
  { const st=calienta(2); _cvArmarGol(st,1,"x",30,{tipo:"jugada",guion:true,noms:[]}); mide(st,30,"gol de emergencia",s=>!!(s.seq&&s.seq.red)); }
  [["penal","atajada"],["penal","afuera"],["penal","palo"],["libre","barrera"],["libre","palo"],["libre","atajada"],["corner","despeje"],["corner","afuera"]].forEach(function(q){ for(let k=0;k<2;k++){ const st=calienta(k+1); cvParadoArmar(st,{tipo:q[0],mio:!k,res:q[1],gol:-1}); mide(st,20,q[0]+" "+q[1],s=>!s.parado&&!s.orden&&!s.corte); if(st.golDentro||(st.seq&&st.seq.red)) M.mal[q[0]+" "+q[1]+": terminó en gol"]=1; } });
  return {M:M,usado:usado};
}
devDoctorRegistrar({id:"pelota_sola", area:"motor", pesado:true, n:"La pelota solo cambia de rumbo si alguien la toca, el dueño la tiene al pie y nadie aparece en otro lado sin un corte de cámara",
  arreglo:"js/pelota-parada.js (cvParadoArmar, _cvParadoPaso, _cvSaquePaso, cvCorte) · js/cancha.js (_cvPasoGol, _cvJuego, _cvControlar)",
  fn:function(){ return _dazar(function(){ const r=devPelotaSola(), M=r.M, f=Object.keys(M.mal).map(k=>k+" · "+M.mal[k]+" vez/veces"+(/: /.test(k)?"":" la pelota se movió sin nadie a 2,7 m"));
    if(M.lejos) f.push("en "+M.lejos+" de "+M.dueno+" cuadros la pelota está a más de 1,8 m de su dueño"); if(M.corte) f.push(M.corte+" cambio(s) de escena sin que el corte tape la pantalla");
    const det=M.n+" cuadros · "+r.usado.salidas+" pelotas afuera y "+r.usado.laterales+" laterales en 150 s"; return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det); }); }});



function devPalco(){
  const f=[], det=[], MESAS=["chat","estadio","seguridad","caja"], TIPOS=["spam","troll","insulto","racismo","amenaza","critica","tesoro"], EF=["plata","animo","tension","clima","censura","informe","hinchada","moral","riesgo","socios","gr","rep"], ids={};
  const ef=(q,e)=>{ if(!e) return; Object.keys(e).forEach(k=>{ if(EF.indexOf(k)<0) f.push(q+": efecto «"+k+"» no existe"); }); if(e.gr) Object.keys(e.gr).forEach(k=>{ if(!E.grupos[k]) f.push(q+": grupo «"+k+"» no existe"); }); if(e.rep) Object.keys(e.rep).forEach(k=>{ if(E.rep[k]===undefined) f.push(q+": reputación «"+k+"» no existe"); }); if(Math.abs(e.plata||0)>0.1) f.push(q+": mueve "+Math.round(e.plata*100)+" % de la taquilla de una vez"); };
  PALCO_CASOS.concat([PALCO_CAMISETA]).forEach(c=>{ if(ids[c.id]) f.push(c.id+": está dos veces"); ids[c.id]=true; if(MESAS.indexOf(c.panel)<0) f.push(c.id+": mesa «"+c.panel+"»"); if(!c.t||!c.d||!c.nada||!c.nada.t) f.push(c.id+": le falta texto"); if(!c.op||c.op.length<2||c.op.length>3) f.push(c.id+": necesita 2 o 3 opciones");
    (c.op||[]).forEach(o=>{ if(!o.t||!o.si||(o.p!=null&&(!o.no||!o.bien||!o.mal))) f.push(c.id+" · "+o.t+": falta lo que pasa"); if((o.t||"").length>44) f.push(c.id+": botón largo «"+o.t+"»"); ef(c.id,o.ef); ef(c.id,o.bien); ef(c.id,o.mal); }); ef(c.id,c.nada&&c.nada.ef); if(c.desde&&c.hasta&&c.desde>c.hasta) f.push(c.id+": años al revés"); });
  PALCO_MSJ.forEach(m=>{ if(TIPOS.indexOf(m.tipo)<0||!m.t) f.push("mensaje roto: "+(m.t||m.tipo)); });
  [[2026,true],[2026,false],[2000,true],[2000,false]].forEach(x=>{ const l=PALCO_CASOS.filter(c=>!(c.desde>x[0])&&!(c.hasta<x[0])&&(c.local===undefined||c.local===x[1])); if(l.length<(x[1]?12:5)) f.push("solo "+l.length+" casos en "+x[0]+(x[1]?" de local":" de visita")); });
  _docPartidoVivo(function(P0){ const base=clonarPartida(E), part0=P0.part; const sale={};
    ["nada","todo"].forEach(est=>{ let plata=0, hin=0, n=0; for(let k=0;k<6;k++){ restaurarPartida(base); const l=E.calendario.filter(p=>p&&!p.jugado&&p.tipo==="liga"), pt=l[k%Math.max(1,l.length)]||part0, P=iniciarPartido(pt,"seguir"); P_ACTUAL=P; const L=palcoDe(P), plan=JSON.stringify(E.tactica); let g=0;
        while(!P.terminado&&P.min<90&&g++<300){ const ev=tickPartido(P); if(/^(penal|penalRival|lesion|tiroLibre)$/.test(ev.tipo)) resolverEventoAuto(P,ev); actualizarApoyo(P); tickerPost(P,ev); palcoMinuto(P,ev); if(L.abiertos.length>PALCO_ABIERTOS) f.push("hay "+L.abiertos.length+" casos abiertos a la vez");
          if(est==="todo"){ if(L.abiertos[0]) palcoElegir(P,L.abiertos[0].c.id,0); palcoPorRevisar(P).forEach(t=>palcoMensaje(P,t,"ban")); } }
        if(JSON.stringify(E.tactica)!==plan) f.push("tu ayudante te cambió el plan guardado"); if(!P.cambios) f.push("el ayudante no hizo ningún cambio"); if((P.cambios||0)>(P.cambiosMax||3)) f.push("más cambios de los permitidos"); if(Object.keys(L.vistos).length<4) f.push("solo "+Object.keys(L.vistos).length+" casos en todo el partido");
        const c1=E.plata, r=palcoCierre(P,{}), c2=E.plata; if(!r) f.push("no hay resumen al final"); else { if(r.total<0?c2>c1:c2<c1) f.push("la plata del palco no llegó a la caja"); plata+=r.total/L.T; hin+=r.ef.hinchada; } if(palcoCierre(P,{})||E.plata!==c2) f.push("el palco se cobra dos veces"); n++; }
      sale[est]=[plata/n,hin/n]; det.push((est==="nada"?"sin tocar nada":"atendiendo todo")+": "+(sale[est][0]*100).toFixed(1)+" % de la taquilla, hinchada "+(hin/n).toFixed(1)); });
    if(sale.nada[0]<-0.06||sale.nada[1]<-1.2) f.push("mirar sin tocar castiga mucho"); if(sale.todo[0]>0.2) f.push("atender todo deja demasiada plata"); if(sale.todo[0]<sale.nada[0]) f.push("atender bien rinde menos que no hacer nada");
    
    const P=iniciarPartido(part0,"seguir"); P_ACTUAL=P; P.min=40; const L=palcoDe(P), h=L.chat.censura, t={m:40,autor:"@prueba_doctor",texto:"x",tipo:"critica"}; P.ticker=[t]; palcoMensaje(P,t,"ban"); if(!(L.chat.censura>h)) f.push("banear un reclamo justo no se nota"); if(P.ticker.length) f.push("el mensaje baneado sigue ahí");
    const caja=palcoPanel(P); if(caja.querySelectorAll(".pal-tab").length!==palcoMesas(P).length) f.push("faltan mesas en el panel"); if(!palcoABanca(P)||P.modo!=="dirigir") f.push("no se puede bajar a la banca"); if(P.momentos[P.momentoIdx]<=40) f.push("al bajar a la banca te preguntan por minutos que ya pasaron"); });
  return {f:f.filter((x,i)=>f.indexOf(x)===i),det:det};
}
devDoctorRegistrar({id:"palco", area:"partido", pesado:true, n:"Desde el palco: casos completos, el partido se juega solo, se cobra una vez y no rompe la economía", arreglo:"js/data-palco.js (textos) · js/palco.js (palcoMinuto, palcoAyudante, palcoCierre) · js/palco-vista.js",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const r=devPalco(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(PALCO_CASOS.length+" casos y "+PALCO_MSJ.length+" mensajes · "+r.det.join(" · ")); }); }});


function devPartidoPegado(nT){
  const o=_cvPasar, r={n:nT||40,hueco:0,cadena:0,pegados:0,pases:0,ej:""}; let t=0, ult=0, n=0;
  _cvPasar=function(){ ult=t; n++; return o.apply(this,arguments); };
  try{ for(let q=0;q<r.n;q++){ const st=_cvNuevoEstado(null), dt=1/30; let era=null, cad=0, peg=false; t=ult=0; let ant=null, quieto=0;
      for(let i=0;i<3600;i++){ t=i*dt; const u0=ult; _cvStep(null,dt,st); if(ult!==u0||st.own>=0) cad=0; if(st.saque&&st.saque!==era){ cad++; if(cad>r.cadena){ r.cadena=cad; r.ej=st.saque.tipo; } } era=st.saque||null; if(t-ult>r.hueco) r.hueco=t-ult; if(t-ult>25) peg=true; }
      if(peg) r.pegados++; } } finally { _cvPasar=o; }
  r.pases=n/r.n; return r;
}
devDoctorRegistrar({id:"partido_pegado", area:"motor", pesado:true, n:"El partido no se queda pegado: los saques no se encadenan sin que nadie juegue y no pasan 25 s sin un pase", arreglo:"js/pelota-parada.js _cvLateral (la pelota parte dentro de la cancha) · js/cancha.js _cvSalida · devPartidoPegado()",
  fn:()=>{ if(typeof _cvLateral!=="function") return _dmal("falta el balón parado"); const r=devPartidoPegado(40), f=[]; if(r.cadena>=4) f.push(r.cadena+" saques seguidos sin que nadie la juegue ("+r.ej+")"); if(r.pegados>1) f.push(r.pegados+" de "+r.n+" tramos con más de 25 s sin un pase (el peor, "+r.hueco.toFixed(0)+" s)"); if(r.pases<28) f.push("solo "+r.pases.toFixed(0)+" pases en dos minutos");
    return f.length?_dmal(f.join(" · ")):_dok(r.pases.toFixed(0)+" pases cada 2 min · lo más largo sin pase: "+r.hueco.toFixed(0)+" s · saques seguidos: "+r.cadena); }});

;
/* ==== js/dev-pulso.js ==== */
"use strict";



var _dpPal=t=>String(t).toLowerCase().normalize("NFD").replace(/[^a-z{} ]/g,"").split(/\s+/).filter(x=>x.length>2);

function _dpIgual(a,b){ const A=_dpPal(a), B=_dpPal(b); if(!A.length||!B.length) return 0; return A.filter(x=>B.indexOf(x)>=0).length/Math.max(A.length,B.length); }
function devPulsoTextos(){
  const f=[], sec=SECCIONES.map(s=>s.id||s[0]), fich=Object.keys(pulsoFichas()), usa=(q,t)=>{ (String(t).match(/\{([A-Z]+)\}/g)||[]).forEach(x=>{ if(fich.indexOf(x.slice(1,-1))<0) f.push(q+": la ficha "+x+" no existe"); }); if(/[áéíóú]s (que|a)\b.*\bvos\b|\btenés\b|\bpodés\b|\bmirá\b/i.test(t)) f.push(q+": voseo en «"+t+"»"); };
  PULSO_TEMAS.forEach(t=>{ if(!t.n||!t.ic||!t.b) f.push(t.id+": le falta nombre, dibujo o botón"); if(sec.indexOf(t.ir)<0) f.push(t.id+": lleva a la sección «"+t.ir+"», que no existe"); ["bien","mal","prensa"].forEach(k=>{ if(!t[k]||!t[k].length) f.push(t.id+": sin frases «"+k+"»"); (t[k]||[]).forEach(x=>usa(t.id,x)); }); });
  PULSO_OLAS.forEach(o=>{ const q="ola «"+o.id+"»"; if(!PULSO_TEMAS.some(t=>t.id===o.tema)) f.push(q+": tema «"+o.tema+"»"); if(!PULSO_SI[o.si]) f.push(q+": condición «"+o.si+"»"); if(!o.t||!o.d||!o.quien) f.push(q+": le falta texto"); if(o.gente.length<4||o.pagada.length<3) f.push(q+": pocas frases");
    o.gente.concat(o.pagada,[o.t,o.d]).forEach(x=>usa(q,x)); if(/[A-ZÁÉÍÓÚÑ]/.test(o.quien||"")) f.push(q+": quien la paga va por cargo, sin nombres («"+o.quien+"»)");
    
    for(let i=1;i<o.pagada.length;i++) if(_dpIgual(o.pagada[0],o.pagada[i])<0.7) f.push(q+": las pagadas tienen que ser casi calcadas («"+o.pagada[i]+"»)");
    for(let i=0;i<o.gente.length;i++) for(let j=i+1;j<o.gente.length;j++) if(_dpIgual(o.gente[i],o.gente[j])>0.5) f.push(q+": dos personas dicen lo mismo («"+o.gente[j]+"»)"); });
  return f;
}

function devPulsoSenales(n){
  let bien=0, una=0; for(let i=0;i<n;i++){ const pag=i%2===0, s=_pulSenales(pag), k=PULSO_SENALES.filter(x=>s[x.id]>=x.pag[0]).length, d=PULSO_SENALES.filter(x=>s[x.id]>x.real[1]).length; if(pag?k>=3:d<=1) bien++; if(PULSO_SENALES.some(x=>s[x.id]>x.real[1]&&s[x.id]<x.pag[0])) una++; }
  return {bien:bien/n,una:una/n};
}
function devPulsoJuega(){
  const f=[], base=clonarPartida(E), lee=()=>[(E.ind.hinchada||0),(E.rep.credibilidad||0),(E.rep.publica||0)], F0=PULSO_FILTRO;
  try{
    [true,false].forEach(pag=>["frente","acusar","averiguar","pasar"].forEach(op=>{ restaurarPartida(base); E.pulso=null; E.plata=Math.max(E.plata,500); E.ind.hinchada=60; E.rep.credibilidad=50; E.rep.publica=50; const o=pulsoNuevaOla("renuncia",pag); if(!o){ f.push("la ola no nace"); return; }
      const a=lee(), r=pulsoResponder(op), b=lee(), q=(pag?"pagada":"real")+" · "+op; if(!r||!r.txt) f.push(q+": no contesta nada");
      if(op==="averiguar"){ if(!pulsoDe().ola||!(pulsoDe().ola.sabe||pulsoDe().ola.pide)) f.push(q+": no averigua"); pulsoSemana(); const x=pulsoDe().ola; if(x&&!x.sabe) f.push(q+": pasó el partido y no llegó la respuesta"); if(x&&pag){ const c=E.rep.credibilidad; if(!pulsoResponder("pruebas")||!(E.rep.credibilidad>c)) f.push("mostrar las pruebas no sirve de nada"); } }
      else if(pulsoDe().ola&&!(pag&&op==="frente")) f.push(q+": la ola sigue abierta");
      if(!pag&&op==="acusar"&&!(b[0]<a[0]&&b[1]<a[1])) f.push("tratar de bot a gente de verdad sale gratis"); if(!pag&&op==="frente"&&!(b[1]>a[1])) f.push("dar la cara con gente de verdad no se nota"); }));
    
    restaurarPartida(base); E.pulso=null; E.plata=500; const c0=E.plata; pulsoEncargar("imagen"); if(!pulsoDe().enc||!(E.plata<c0)) f.push("encargar cuentas no cobra o no queda andando"); const cr=E.rep.credibilidad; pulsoFiltran(); if(pulsoDe().enc||!(E.rep.credibilidad<cr)) f.push("que se filtre la factura no cuesta nada");
    
    const x=pulsoFoto(), q=x.quien; if(q.gente+q.prensa+q.rival+q.raras!==100||Object.keys(q).some(k=>q[k]<0)) f.push("los que hablan no suman 100"); if(x.temas.length<4) f.push("solo "+x.temas.length+" temas en la conversación"); if(x.temas.some(t=>isNaN(t.pct)||isNaN(t.animo))) f.push("un tema con número roto");
    for(let i=0;i<4;i++) pulsoPublicar(3); [["quien","prensa",t=>t.tipo==="prensa"],["quien","raras",t=>/\d{5}$/.test(t.autor)],["tema",x.temas[0].id,t=>pulsoTemaDe(t)===x.temas[0].id]].forEach(c=>{ PULSO_FILTRO=Object.assign({quien:"",animo:"",tema:""},{[c[0]]:c[1]}); if((E.timeline||[]).filter(pulsoPasa).some(t=>!c[2](t))) f.push("el filtro «"+c[1]+"» deja pasar otras cosas"); });
    PULSO_FILTRO={quien:"",animo:"",tema:""}; const g={}; (E.timeline||[]).slice(0,30).filter(t=>t.tema&&!t.ola&&!t.rara).forEach(t=>{ const k=t.tipo+firmaPost(t.texto); if(g[k]) f.push("se repite en el muro: «"+t.texto+"»"); g[k]=1; });
    
    restaurarPartida(base); E.pulso=null; E.anio=1998; const n=(E.timeline||[]).length; pulsoSemana(); if((E.timeline||[]).length!==n||pulsoDe().ola) f.push("hay olas en PLOP en 1998");
  } finally { PULSO_FILTRO=F0; restaurarPartida(base); }
  return f.filter((x,i)=>f.indexOf(x)===i);
}

function devGaleria(){
  const f=[], c={}; let con=0, n=0, rep=0, tot=0, caso=0;
  _docPartidoVivo(function(P0){
    const base=clonarPartida(E), L=E.calendario.filter(p=>p&&!p.jugado&&p.tipo==="liga");
    for(let k=0;k<5;k++){ restaurarPartida(base); const P=iniciarPartido(L[k%Math.max(1,L.length)]||P0.part,"dirigir"); P_ACTUAL=P; let g=0, miro=false;
      while(!P.terminado&&P.min<90&&g++<300){ const ev=tickPartido(P); if(/^(penal|penalRival|lesion|tiroLibre)$/.test(ev.tipo)) resolverEventoAuto(P,ev); actualizarApoyo(P); tickerPost(P,ev); tickerAnalisis(P); if(ev.tipo==="nada"&&Math.random()<0.5) tickerCharla(P); if(ev.tipo==="nada"&&Math.random()<0.2) tickerAmbiente(P); galeriaMinuto(P);
        P._pide.forEach(q=>{ c[q.id]=1; if(q.j&&q.id!=="cabro"&&!P.once.some(j=>j.n===q.j)) f.push("piden que salga alguien que no está en la cancha"); if(/\{|undefined|NaN/.test(q.txt+q.pct)) f.push("pedido roto: «"+q.txt+"»"); }); if(P._pide.reduce((s,q)=>s+q.pct,0)>100) f.push("los pedidos suman más de 100 %");
        if(P.min>=62&&!miro){ miro=true; n++; if(P._pide.length) con++; const q=P._pide.find(x=>/sale|amarilla/.test(x.id)), j=q&&P.once.find(x=>x.n===q.j), b=bancaPartido(P).find(x=>x.pos!=="ARQ"); if(q&&j&&b&&q.pct>=12){ const a=P._palAnimo||0; hacerCambio(P,j,b); if(!galeriaCaso(P,{sale:j.n,entra:b.n})||!((P._palAnimo||0)>a)) f.push("hacerle caso a la galería no se nota"); else caso++; } } }
      const v={}; P.ticker.forEach(t=>{ tot++; if(v[t.texto]&&t.tipo!=="gol") rep++; v[t.texto]=1; if(/\b(en el|del|al)[.…!,]/.test(t.texto)) f.push("frase cortada: «"+t.texto+"»"); });
      const caja=galeriaCaja(P); if(!caja.querySelector(".gal-f")) f.push("la caja de la galería sale vacía"); }
    const Q=iniciarPartido(P0.part,"dirigir"); Q.ticker=[]; Q.min=30; empujarTicker(Q,"@a","así no se puede, "+Q.min+"'","malo"); Q.min=44; empujarTicker(Q,"@b","así no se puede, "+Q.min+"'","malo"); if(Q.ticker.length!==1) f.push("el mismo mensaje entra dos veces al chat");
    if(_sinMinuto("VAR en el 64'. El juez va al monitor.",64)!=="VAR en el 64'. El juez va al monitor."||_sinMinuto("Se nos va el partido, 88' 😔",88)!=="Se nos va el partido 😔") f.push("el minuto se borra donde no toca");
  });
  if(rep) f.push(rep+" mensajes repetidos en el mismo partido"); if(con<n*0.6) f.push("en "+(n-con)+" de "+n+" partidos la galería no pide nada a los 62'");
  return {f:f.filter((x,i)=>f.indexOf(x)===i),txt:tot+" mensajes sin repetir en 5 partidos · piden "+Object.keys(c).length+" cosas distintas · le hicimos caso "+caso+" veces"};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"pulso", area:"contenido", n:"El pulso: temas y olas completos, las cuentas falsas se reconocen leyendo, y cada respuesta tiene consecuencias", arreglo:"js/data-pulso.js (textos) · js/pulso.js (pulsoPesos, pulsoResponder, pulsoSemana).",
    fn:function(){ if(!E||!E.club) return _dok("sin partida"); const f=devPulsoTextos(), s=devPulsoSenales(400); if(s.bien<0.99) f.push("leyendo las señales solo se acierta el "+Math.round(s.bien*100)+" %"); if(s.una<0.3) f.push("ninguna señal engaña: es demasiado fácil"); if(redesDisponibles()) devPulsoJuega().forEach(x=>f.push(x));
      return f.length?_dmal(f.length+" problema(s)",f):_dok(PULSO_TEMAS.length+" temas y "+PULSO_OLAS.length+" olas · una señal engaña en el "+Math.round(s.una*100)+" % · cada respuesta se nota"); }});
  devDoctorRegistrar({id:"galeria", area:"partido", pesado:true, n:"La galería pide cosas que salen de la cancha y el chat del partido no se repite", arreglo:"js/galeria.js (galeriaPedidos, tickerPon) · js/redes.js (tickerCharla, tickerAmbiente).",
    fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const r=devGaleria(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.txt)):_dok(r.txt); }); }});
}

async function devRepintarNoSalta(secs){
  const b=document.body, tenia=b.classList.contains("perf"), prev=SEC, y0=window.scrollY, f=[], cuadro=()=>new Promise(r=>{ let ya=false; const z=()=>{ if(!ya){ ya=true; r(); } }; requestAnimationFrame(()=>setTimeout(z,40)); setTimeout(z,160); }); let n=0;
  const mide=()=>[].map.call(document.querySelectorAll("#vista .panel"),p=>Math.round(p.getBoundingClientRect().height));
  try{ b.classList.add("perf"); for(const s of secs){ irA(s); await cuadro(); await cuadro(); const L=[].slice.call(document.querySelectorAll("#vista .panel")); if(L.length<3) continue; for(let y=0,g=0;y<document.documentElement.scrollHeight&&g++<14;y+=window.innerHeight*0.9){ window.scrollTo(0,y); await cuadro(); } await cuadro(); const a=mide(); render(); const z=mide(); n++;
      const mal=a.map((h,i)=>Math.abs(h-(z[i]||0))).reduce((x,d)=>x+(d>12?d:0),0); if(a.length!==z.length) continue; if(mal>40) f.push("«"+nomSeccion(s,s)+"»: al repintar los paneles cambian de alto en "+mal+" px y la página salta"); await cuadro(); } }
  finally{ b.classList.toggle("perf",tenia); irA(prev); window.scrollTo(0,y0); }
  return {f:f,n:n};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"repintar_no_salta", area:"interfaz", asinc:true, n:"Repintar una sección no corre la página (Modo liviano)", arreglo:"js/ui.js altosPoner(): los paneles nuevos nacen con el alto de los anteriores.",
    fn:async function(){ if(!E||!E.club||typeof document==="undefined"||!document.body||!window.innerWidth) return _dok("sin pantalla"); if(document.body.classList.contains("en-partido")) return _dok("hay un partido en juego: no se toca la pantalla"); const pinta=await new Promise(z=>{ requestAnimationFrame(()=>z(true)); setTimeout(()=>z(false),400); }); if(!pinta) return _dok("la pantalla no está dibujando cuadros"); const r=await devRepintarNoSalta(["institucion","mercado","estadio"]); return r.f.length?_dmal(r.f.length+" sección(es) saltan",r.f):_dok(r.n+" secciones repintadas sin moverse"); }});
}

async function devScrollMano(){
  const f=[], prev=SEC, y0=window.scrollY||0, lim=()=>document.documentElement.scrollHeight-window.innerHeight; let n=0, sin=0;
  
  const cuadro=()=>new Promise(z=>{ const t=setTimeout(()=>{ sin++; z(); },1500); requestAnimationFrame(()=>requestAnimationFrame(()=>{ clearTimeout(t); z(); })); });
  try{ irA("institucion"); await cuadro(); if(lim()<260) return {f:f,n:0};
    render(); window.dispatchEvent(new WheelEvent("wheel",{deltaY:200})); window.scrollTo({top:200,behavior:"instant"}); await cuadro(); await cuadro(); n++; if(Math.abs(window.scrollY-200)>4) f.push("bajaste a 200 px y la página te dejó en "+Math.round(window.scrollY));
    window.scrollTo({top:120,behavior:"instant"}); await cuadro(); render(); window.scrollTo({top:0,behavior:"instant"}); await cuadro(); await cuadro(); n++; if(Math.abs(window.scrollY-120)>4) f.push("sin que nadie se moviera, el repintado dejó la página en "+Math.round(window.scrollY)+" y estaba en 120"); }
  finally{ irA(prev); window.scrollTo({top:y0,behavior:"instant"}); }
  return sin?{f:[],n:0,sin:true}:{f:f,n:n};
}
if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"scroll_de_la_mano", area:"interfaz", asinc:true, n:"Repintar no te quita el scroll de las manos", arreglo:"js/ui.js render(): _manoScroll cuenta rueda, dedo y teclado; el «volver a donde estabas» solo corre si no te moviste.",
  fn:async function(){ if(!E||!E.club||typeof document==="undefined"||!document.body||!window.innerWidth) return _dok("sin pantalla"); if(document.body.classList.contains("en-partido")||document.body.classList.contains("con-modal")) return _dok("hay un partido o una ventana abierta: no se toca la pantalla"); const pinta=await new Promise(z=>{ requestAnimationFrame(()=>z(true)); setTimeout(()=>z(false),400); }); if(!pinta) return _dok("la pantalla no está dibujando cuadros");
    const r=await devScrollMano(); return r.f.length?_dmal(r.f.join(" · "),r.f):_dok(r.sin?"la pantalla dejó de dibujar cuadros: no se pudo mirar":r.n?"te deja donde quedaste":"la sección es corta: no hay scroll"); }});

function devLibro(){
  const f=[], det=[]; const base=clonarPartida(E), bulk=E._bulkSim;
  try{ E.libro=null; libroDe(); const ini=E.plata; let n=0, taq=0; for(let k=0;k<6;k++){ const pt=proximoPartido(); if(!pt) break; const P=iniciarPartido(pt,"simular"); E._bulkSim=true; correrHasta(P,90); terminarPartido(P); taq+=pt.caja||0; tickSemana(); n++; }
    cobrarVenta({n:"Prueba Doctor"},120,"contado","X"); aplicarEfectos({plata:-7}); const F=libroFilas(), s=F.reduce((x,q)=>x+q.v,0), q=k=>(F.find(x=>x.k===k)||{v:0}).v; if(Math.abs(s-(E.plata-ini))>1) f.push("el libro suma "+Math.round(s)+" y la caja cambió "+Math.round(E.plata-ini));
    if(Math.abs(q("ventas")-120)>0.2) f.push("una venta de 120 quedó anotada como "+q("ventas")); if(n&&!(q("sueldos")<0)) f.push("los sueldos no aparecen"); if(n&&!(q("fijo")>0)) f.push("la TV y los sponsors no aparecen"); if(taq>1&&!(q("partidos")>0)) f.push("la taquilla no aparece");
    const mov=F.reduce((x,z)=>x+Math.abs(z.v),0); if(Math.abs(q("otros"))>mov*0.12+8) f.push("«Lo demás» es "+Math.round(q("otros"))+" M: hay una función que mueve plata y no está en LIBRO_DE");
    if(!libroPanel().querySelectorAll(".lib-f").length) f.push("el panel sale vacío"); if(_libPila.length) f.push("quedó una medición abierta"); det.push(n+" semanas · "+F.length+" motivos · lo demás "+Math.round(q("otros")*10)/10+" M"); }
  finally{ restaurarPartida(base); if(bulk) E._bulkSim=bulk; }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"libro_caja", area:"motor", n:"«El año en plata» cuadra con la caja y cada movimiento tiene su motivo", arreglo:"js/libro-caja.js LIBRO_DE: ahí se anota qué función mueve la plata y por qué.",
    fn:function(){ if(!E||!E.club||!proximoPartido()) return _dok("sin partida por jugar"); const r=devLibro();
      
      const bL=clonarPartida(E); try{ [{a:E.anio,club:E.club,ini:5,c:null},{a:E.anio,club:E.club,ini:5,c:{fijo:"x",nada:3,constructor:1}},{a:E.anio,club:E.club,ini:5,c:{},hist:[null,{a:"<img src=x>",ini:1,fin:2,c:{}},{a:2020,ini:1,fin:2,c:[]}]},"hola",7].forEach(m=>{ E.libro=m; try{ if(/<img/.test(libroPanel().innerHTML)) r.f.push("un libro ajeno cuela código"); libroFilas(); libroVentas(); }catch(e){ r.f.push("un libro dañado bota Finanzas: "+e.message); } }); } finally{ restaurarPartida(bL); }
      return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"ritmo_caja", area:"motor", pesado:true, n:"El ritmo semanal que muestra Finanzas es el que pasa de verdad, y estirar el plazo de la deuda lo alivia", arreglo:"js/ui.js estadoPlata() · js/motor.js taquillaSemanal(), cuotaDeuda(), cambiarPlazoDeuda().",
    fn:function(){ if(!E||!E.club||!proximoPartido()) return _dok("sin partida por jugar"); return _dazar(function(){ const f=[], base=clonarPartida(E); let dice=0, real=0, n=0, esc=1;
      try{ for(let k=0;k<3;k++){ restaurarPartida(base); E.plata=Math.max(E.plata,planillaAnual()); E.libro=null; libroDe(); for(let i=0;i<10;i++){ const pt=proximoPartido(); if(!pt) break; dice+=estadoPlata().neto; esc=costoSemanal()+cuotaDeuda(); const P=iniciarPartido(pt,"simular"); E._bulkSim=true; correrHasta(P,90); terminarPartido(P); tickSemana(); n++; } const L=libroDe().c; real+=(L.fijo||0)+(L.sueldos||0)+(L.partidos||0)+(L.deuda||0); }
        dice/=n||1; real/=n||1; if(Math.abs(dice-real)>Math.max(12,esc*0.55)) f.push("Finanzas dice "+Math.round(dice)+" M por semana y pasan "+Math.round(real));
        restaurarPartida(base); E.deuda=1600; E.plazoDeuda=16; recotarDeuda(); const a=cuotaDeuda(), i0=interesTotal(16); cambiarPlazoDeuda(48); if(!(cuotaDeuda()<a*0.5)) f.push("estirar el plazo no baja la cuota"); if(!(interesTotal(48)>i0*2)) f.push("estirar el plazo sale gratis"); }
      finally{ restaurarPartida(base); } return f.length?_dmal(f[0],f):_dok("dice "+Math.round(dice)+" M por semana, pasan "+Math.round(real)); }); }});
}

var CHIL_GARABATO=/(^|[^\p{L}])(kl|ql|qlo|kla|qla|culia[od]?[ao]?|ctm|csm|conchetumare|maraco|wea|weá|pico|hueá)(?=$|[^\p{L}])/iu;
var CHIL_CUANDO=["gana","pierde","empata","semana","semana+","semana-","cancha","cancha+","cancha-"], CHIL_FICHAS=["CLUB","RIVAL","MARC","GOL","POS","J"], CHIL_NOMBRES=/\{(J|GOL|DT|JUG|VENDIDO|FICHADO|JOVEN|GOLEADOR)\}/;
function revisarChilensis(){
  const e=[], vistas={}, tabla={flog:{},"2014":{},hoy:{}}; CHILENSIS_FRASES.forEach((x,i)=>{ const q="frase "+(i+1)+" «"+String(x&&x.t).slice(0,44)+"»"; if(!x||!x.t){ e.push(q+": sin texto"); return; }
    if(CHIL_CUANDO.indexOf(x.c)<0) e.push(q+": c no existe: "+x.c); const ep=x.e?x.e.split(" "):["flog","2014","hoy"]; ep.forEach(k=>{ if(!tabla[k]) e.push(q+": época que no existe: "+k); else if(!x.f) tabla[k][x.c]=(tabla[k][x.c]||0)+1; });
    (x.t.match(/\{(\w+)\}/g)||[]).forEach(k=>{ if(CHIL_FICHAS.indexOf(k.slice(1,-1))<0) e.push(q+": ficha que no existe: "+k); }); if(CHIL_GARABATO.test(x.t)){ if(!x.f) e.push(q+": lleva garabato y le falta f:true"); if(CHIL_NOMBRES.test(x.t)) e.push(q+": garabato junto a una persona real"); } else if(x.f) e.push(q+": dice f:true y no lleva garabato");
    if(x.t.length>200) e.push(q+": muy larga"); if(/;/.test(x.t)) e.push(q+": nadie escribe con punto y coma"); if(/\b(presidente|presidenta|el presi|la presi)\b/i.test(x.t)) e.push(q+": quien juega puede ser cualquiera: «presi», sin el ni la");
    if(typeof VOSEO_RX!=="undefined"&&VOSEO_RX.test(x.t)) e.push(q+": voseo argentino"); const k=x.t.toLowerCase().replace(/[^\p{L}]/gu,""); if(vistas[k]) e.push(q+": repetida"); vistas[k]=1; });
  const n=FRASES.neutro, c=FRASES.cl, faltan=Object.keys(n).filter(k=>c[k]==null), iguales=Object.keys(n).filter(k=>c[k]===n[k]);
  Object.keys(c).forEach(k=>{ if(n[k]==null){ return; } const f=s=>(String(s).match(/\{\w+\}|<\/?\w+/g)||[]).sort().join(); if(f(n[k])!==f(c[k])) e.push("FRASES.cl."+k+": no tiene las mismas {fichas} o etiquetas que el neutro"); });
  return {error:e,faltan:faltan,iguales:iguales,tabla:tabla,total:CHILENSIS_FRASES.length};
}

function devChilensis(){
  const f=[], C=(typeof HANDLES_HINCHA!=="undefined"?HANDLES_HINCHA:[]).concat((typeof _plopHinchas==="function"?_plopHinchas():[]).map(x=>typeof x==="string"?x:(x&&x.h)||"")).filter(Boolean), T="¿También estás, hermano? Porque quiero ver a @el_diez y #VamosTodos en https://a.cl/Que ahora."; let det=[];
  [2008,2014,2026].forEach(a=>{ const e={}, salidas={}; C.forEach(c=>{ const x=chilensis(c,T,a,"bueno"), k=comoEscribeCuenta(c,a)||"normal"; e[k]=(e[k]||0)+1; salidas[x]=1; if(x!==chilensis(c,T,a,"bueno")) f.push(c+" no escribe siempre igual");
      if(x.indexOf("@el_diez")<0||x.indexOf("#VamosTodos")<0||x.indexOf("https://a.cl/Que")<0) f.push(a+": se rompió una @cuenta, #etiqueta o enlace"); if(/\b(ql|kl|culiao|wn)\b/i.test(x)) f.push(a+": le agregó un insulto a una frase limpia"); });
    if(C.length>=8&&Object.keys(e).length<3) f.push(a+": todas las cuentas escriben parecido ("+Object.keys(e).join(", ")+")"); if(a>2011&&e.fotolog) f.push(a+": alguien sigue escribiendo como en el fotolog"); det.push(a+": "+Object.keys(e).map(k=>k+" "+e[k]).join(", ")); });
  if(comoEscribe({autor:"@DeporteTotal",tipo:"prensa",texto:T,anio:2008})!==T) f.push("la prensa escribe como hincha"); if(comoEscribe({autor:"@x",tipo:"hincha",rara:true,texto:T,anio:2026})!==T) f.push("una cuenta pagada se disfrazó: se pierde la pista"); if(comoEscribe({autor:"@x",texto:T,anio:1991})!==T) f.push("en 1991 no hay redes y alguien abrevia");
  const R=revisarChilensis(); R.error.slice(0,8).forEach(x=>f.push(x)); det.push(R.total+" frases · en el modo Chilensis faltan "+R.faltan.length+" textos y "+R.iguales.length+" siguen en neutro");
  return {f:f.filter((x,i)=>f.indexOf(x)===i),det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"chilensis", area:"redes", n:"Cada cuenta escribe a su manera (fotolog 2008, 2014, hoy) sin romper @cuentas ni agregar insultos", arreglo:"js/chilensis.js: CH_CORTO, CH_FOTOLOG, comoEscribeCuenta().", fn:function(){ const r=devChilensis(); return r.f.length?_dmal(r.f[0],r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}

;
/* ==== js/dev-ropa.js ==== */
"use strict";





function revisarRopa(D,geo,juntas,corte,fina){
  const mal=[], R=_ropaCoser(D,geo,corte,fina); if(!R) return ["no se pudo tomar medidas"]; const T=R.T, M=R.M, n=T.pos.length/3, H=_ropaHuesos(D,geo,R,juntas);
  if(T.pos.some(v=>!isFinite(v))) mal.push("puntos rotos");
  for(let v=0;v<n;v++){ let s=0; for(let k=0;k<4;k++){ s+=H.w[v*4+k]; if(H.w[v*4+k]>0&&H.i[v*4+k]>=juntas.length){ mal.push("hueso que no existe"); v=n; break; } } if(v<n&&Math.abs(s-1)>0.01){ mal.push("peso "+s.toFixed(2)+" en un punto"); break; } }
  const caja=(tipo,fn)=>{ const c={x:0,z0:9,z1:-9,y0:9,y1:-9,n:0}; for(let v=0;v<n;v++) if(Math.floor(T.ropa[v*3])===tipo&&(!fn||fn(T.pos[v*3],T.pos[v*3+1],T.ropa[v*3]%1))){ c.n++; c.x=Math.max(c.x,Math.abs(T.pos[v*3])); c.y0=Math.min(c.y0,T.pos[v*3+1]); c.y1=Math.max(c.y1,T.pos[v*3+1]); c.z0=Math.min(c.z0,T.pos[v*3+2]); c.z1=Math.max(c.z1,T.pos[v*3+2]); } return c; };
  
  const pecho=caja(1,(x,y)=>Math.abs(y-R.Y(1.32))<0.05), cin=caja(1,(x,y)=>Math.abs(y-R.Y(1.12))<0.075), cam=caja(1), sh=caja(3);
  if(cin.x<pecho.x*0.86) mal.push("la camiseta se mete en la cintura ("+(cin.x*200).toFixed(0)+" cm contra "+(pecho.x*200).toFixed(0)+")");
  if(cam.y0>sh.y1-0.05) mal.push("la camiseta no alcanza a tapar el short");
  
  const P=geo.attributes.position.array, bra=_ropaCaja(_ropaBrazos(P,M),(x,y)=>Math.abs(Math.abs(x)-R.fin+0.02)<0.02&&y>M.hy-0.13), man=caja(2,(x,y,d)=>Math.abs(Math.abs(x)-R.fin)<0.004&&d<0.4), mus=_ropaCaja(P,(x,y)=>x>0.004&&x<0.3&&Math.abs(y-R.short)<0.02), bor=caja(3,(x,y,d)=>Math.abs(y-R.short)<0.012&&d<0.4);
  if(man.n&&bra.n&&(man.y1<bra.y1||man.y0>bra.y0)) mal.push("el brazo se sale de la manga"); if(bor.n&&mus.n&&(bor.x<mus.x1||bor.z1<mus.z1||bor.z0>mus.z0)) mal.push("el muslo se sale del short");
  return mal;
}
async function _ropaModelos(){ const L=[]; if(await modelo3dCargar()) L.push(["maniquí",MODELO3D.datos]); if(typeof modelo3dCargarReal==="function"&&await modelo3dCargarReal()) L.push(["realista",MODELO3D_REAL.datos]); return L; }
async function devRopa(){
  const o=[]; for(const [nom,D] of await _ropaModelos()){ const b=D.desnudo||{geo:D.geo,lod:D.lod&&D.lod.geo};
    Object.keys(ROPA_CORTE).forEach(c=>{ const t=performance.now(), g=_ropaVestirGeo(D,b.geo,D.juntas,c,true), ms=performance.now()-t; o.push({modelo:nom,corte:c,ms:Math.round(ms),antes:g.userData.antes,ahora:g.userData.ahora,cosidos:g.userData.cosidos,mal:revisarRopa(D,b.geo,D.juntas,c,true).join(" · ")}); g.dispose(); }); }
  if(console.table) console.table(o); return o;
}
if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"ropa_jugadores",area:"3D",n:"La ropa de los jugadores 3D: cuelga, tapa y no se sale nada (los dos modelos, las tres épocas)",arreglo:"js/ropa3d.js (_ropaCoser, _ropaHuesos, ROPA_CORTE)",pesado:true,asinc:true,
  fn:async()=>{ if(typeof THREE==="undefined"&&typeof cargarThree==="function"){ try{ await cargarThree(); }catch(e){} } if(typeof THREE==="undefined") return _dok("sin 3D en este equipo");
    const L=await _ropaModelos(); if(!L.length) return _dok("sin modelos que vestir (¿sin internet?)"); const mal=[]; let tri=[];
    for(const [nom,D] of L){ const b=D.desnudo||{geo:D.geo,lod:D.lod&&D.lod.geo}; for(const c of Object.keys(ROPA_CORTE)){ revisarRopa(D,b.geo,D.juntas,c,true).forEach(x=>mal.push(nom+" "+c+": "+x)); if(D.lod) revisarRopa(D,b.lod,D.lod.juntas,c,false).forEach(x=>mal.push(nom+" liviano "+c+": "+x)); }
      const g=_ropaVestirGeo(D,b.geo,D.juntas,"hoy",true), u=g.userData; tri.push(nom+" "+u.antes+"→"+u.ahora); if(u.ahora>u.antes*1.1) mal.push(nom+": vestido pesa "+Math.round((u.ahora/u.antes-1)*100)+" % más que desnudo"); if(u.tapados<400) mal.push(nom+": casi no se sacó cuerpo tapado ("+u.tapados+")"); g.dispose(); }
    for(let i=0;i<40;i++) if(ropaBotin("j"+i,1991)!=="#15161a"){ mal.push("botines de color en 1991"); break; } if(new Set(Array.from({length:60},(_,i)=>ropaBotin("j"+i,2026))).size<5) mal.push("todos con los mismos botines en 2026");
    return mal.length?_dmal(mal.slice(0,6).join(" · ")):_dok("triángulos: "+tri.join(" · ")); }});

if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"movimientos",area:"3D",n:"Los gestos sacados de un video calzan con el cuerpo y quedan puestos",arreglo:"js/data-movimientos.js · python scripts/video_a_movimiento.py video.mp4 --accion remate",
  fn:()=>{ const mal=[], K=Object.keys(MOVIMIENTOS); K.forEach(k=>{ const e=movimientoMalo(MOVIMIENTOS[k]); if(!C3D_ACCIONES[k]) mal.push(k+": el juego no tiene ese gesto"); else if(e) mal.push(k+": "+e); else if(C3D_ACCIONES[k].length!==MOVIMIENTOS[k].claves.length) mal.push(k+": no quedó puesto"); });
    if(!movimientoMalo({claves:[[0,{L0:{k:9}}],[1,{}]]})||!movimientoMalo({claves:[[0,{}]]})||!movimientoMalo(null)) mal.push("la revisión deja pasar un gesto imposible"); if(C3D_ACCIONES.centro!==C3D_ACCIONES.remate) mal.push("el centro y el remate dejaron de ser el mismo gesto");
    Object.keys(C3D_ACCIONES).forEach(k=>{ const C=C3D_ACCIONES[k]; if(C[0][0]!==0||C[C.length-1][0]!==1) mal.push(k+" no parte en 0 y termina en 1"); });
    return mal.length?_dmal(mal.join(" · ")):_dok(K.length?K.length+" de video ("+K.join(", ")+")":"ninguno de video todavía: "+Object.keys(C3D_ACCIONES).length+" dibujados a mano"); }});

if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"caras",area:"3D",n:"Cada jugador 3D tiene su propia cara y el pelo de su época",arreglo:"js/cara3d.js (caraDe, peloDeEpoca, caraPoner) · js/cancha3d.js _c3dPintar",
  fn:()=>{ const mal=[], N=(E.plantel||[]).map(j=>j.n), C=N.map(caraDe), d=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])*(v-b[i]),0)); let min=9, par="";
    if(C.some(c=>c.length!==CARA_N||c.some(v=>!(v>=-1&&v<=1)))) mal.push("rasgos fuera de rango"); N.forEach((n,i)=>{ for(let k=i+1;k<N.length;k++){ if(N[k]===n) continue; const x=d(C[i],C[k]); if(x<min){ min=x; par=n+" y "+N[k]; } } }); if(N.length>3&&min<0.12) mal.push("casi gemelos: "+par);
    if(N[0]&&String(caraDe(N[0]))!==String(C[0])) mal.push("la cara cambia entre un partido y otro"); const L=(y)=>{ let n=0; for(let i=0;i<300;i++) if(peloDeEpoca("j"+i,y)[0]>0) n++; return n/3; }; const a=L(1991), b=L(2026); if(!(a>25&&b<20&&a>b)) mal.push("melenas: "+a.toFixed(0)+" % en 1991 y "+b.toFixed(0)+" % hoy");
    if(typeof _c3dPintar==="function"&&String(_c3dPintar).indexOf("caraDe(")<0) mal.push("la cancha no le pone la cara a nadie");
    return mal.length?_dmal(mal.join(" · ")):_dok("la pareja más parecida se separa "+min.toFixed(2)+" · melenas: "+a.toFixed(0)+" % en 1991, "+b.toFixed(0)+" % hoy"); }});

;
/* ==== js/dev-diseno.js ==== */
"use strict";






function _dgLum(c){ const f=v=>{ v/=255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4); }; return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]); }
function _dgCol(s){ const m=/rgba?\(([^)]+)\)/.exec(s||""); if(!m) return null; const v=m[1].split(/[ ,\/]+/).map(Number); return [v[0],v[1],v[2],v[3]==null||isNaN(v[3])?1:v[3]]; }
function _dgMezcla(a,b){ return [0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1); }


function _dgFondo(e,txt){
  const pila=[]; let n=e; const lt=_dgLum(txt);
  while(n&&n!==document.documentElement){ const cs=getComputedStyle(n);
    if(cs.backgroundImage&&cs.backgroundImage!=="none"){ const L=(cs.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(_dgCol).filter(x=>x&&x[3]>.55);
      if(L.length>1){ L.sort((a,b)=>Math.abs(_dgLum(a)-lt)-Math.abs(_dgLum(b)-lt)); const m=L[Math.floor(L.length/2)]; pila.push([m[0],m[1],m[2],1]); break; } }
    const k=_dgCol(cs.backgroundColor); if(k&&k[3]>0){ pila.push(k); if(k[3]>=.98) break; } n=n.parentElement; }
  let r=document.body.dataset.tema==="negro"?[6,12,10,1]:[196,232,240,1];
  for(let i=pila.length-1;i>=0;i--) r=_dgMezcla(pila[i],r);
  return r;
}
function devAuditaDiseno(raiz){
  const out={contraste:[],redondos:[]}, visto={}, rd={};
  (raiz||document).querySelectorAll("#vista *,#menu *,#dock *,#barra *,#capa-modal *,.avance-grande *").forEach(e=>{
    const r=e.getBoundingClientRect(); if(r.width<2||r.height<2||e.closest(".plop-ie,.c3d-hud,svg,.arr-inner")) return;
    const cs=getComputedStyle(e); if(cs.visibility!=="visible"||+cs.opacity<.3) return;
    const br=parseFloat(cs.borderTopLeftRadius)||0, nom=(typeof e.className==="string"&&e.className)?e.className.split(" ").slice(0,2).join("."):e.tagName.toLowerCase();
    if(br>6&&r.width>60&&r.height>26&&Math.abs(r.width-r.height)>8&&((_dgCol(cs.backgroundColor)||[0,0,0,0])[3]>.05||cs.backgroundImage!=="none"||parseFloat(cs.borderTopWidth)>0)&&!rd[nom]){ rd[nom]=1; out.redondos.push(nom+" ("+Math.round(br)+" px)"); }
    const t=[].filter.call(e.childNodes,n=>n.nodeType===3&&n.textContent.trim().length>1).map(n=>n.textContent.trim()).join(" ");
    if(!t||!/[a-z0-9áéíóúñ]/i.test(t)||visto[nom]) return;
    const cc=_dgCol(cs.color); if(!cc) return;
    const bg=_dgFondo(e,cc), a=_dgLum(_dgMezcla(cc,bg)), d=_dgLum(bg), k=(Math.max(a,d)+.05)/(Math.min(a,d)+.05);
    if(k<2.6){ visto[nom]=1; out.contraste.push(nom+" «"+t.slice(0,28)+"» "+k.toFixed(1)+":1"); }
  });
  return out;
}
function devDiseno8(){
  const f=[], det=[], tema=document.body.dataset.tema;
  if(typeof ico8!=="function"||typeof ICO8==="undefined") return {f:["faltan los íconos propios (js/iconos8.js)"],det:det};
  
  const faltan=SECCIONES.map(s=>s[0]).concat(typeof VD_ICONOS!=="undefined"?VD_ICONOS.map(d=>d.id):[]).filter(id=>!ICO8[id]);
  if(faltan.length) f.push("sin ícono propio: "+faltan.join(", "));
  const defs=new Set((ICO8_DEF.match(/id="([^"]+)"/g)||[]).map(x=>x.slice(4,-1))), rotos=[];
  Object.keys(ICO8).forEach(k=>(ICO8[k].match(/url\(#([^)]+)\)/g)||[]).forEach(u=>{ const id=u.slice(5,-1); if(!defs.has(id)) rotos.push(k+"→"+id); }));
  if(rotos.length) f.push("íconos que apuntan a un degradado que no existe: "+rotos.slice(0,4).join(", "));
  Object.keys(ICO8_EMOJI).forEach(e=>{ if(!ICO8[ICO8_EMOJI[e]]) f.push("el emoji "+e+" apunta a un ícono que no existe"); });
  det.push(Object.keys(ICO8).length+" íconos propios");
  
  const hojas=[].map.call(document.querySelectorAll('link[rel="stylesheet"]'),l=>l.getAttribute("href")||""), propias=hojas.filter(h=>/^css\//.test(h)&&!/vendor/.test(h));
  if(!propias.some(h=>/estilo8\.css/.test(h))) f.push("no se cargó css/estilo8.css (el diseño de la 8.0)");
  else if(!/estilo8\.css/.test(propias[propias.length-1])) f.push("css/estilo8.css no quedó al final: otra hoja lo pisa ("+propias[propias.length-1]+")");
  if(!document.body.classList.contains("e8")) f.push("el <body> perdió la clase e8: el diseño nuevo no se aplica");
  
  const mk=document.querySelector("#barra .marca-letras"); if(!mk) f.push("la barra no lleva la marca (img/marca/futbolini.svg)"); else if(mk.complete&&!mk.naturalWidth) f.push("la marca no cargó (img/marca/futbolini.svg)");
  
  [].forEach.call(document.querySelectorAll("#vista .explica,#capa-modal .explica"),p=>{ const c=p.closest(".panel,.ventana-so,.vd-win,.modal"); if(!p.classList.contains("fija")&&c&&!c.querySelector(".cab-ayuda")&&!(c.parentElement&&c.parentElement.closest(".panel,.ventana-so,.vd-win,.modal")||{querySelector:()=>null}).querySelector(".cab-ayuda")) f.push("una explicación quedó escondida sin su «?»: «"+p.textContent.slice(0,40)+"»"); });
  if(tema==="aero"||tema==="negro"){
    
    const j=document.getElementById("avanceGrande"), v=document.getElementById("vista");
    if(j&&v&&document.body.classList.contains("nav-lateral")&&!j.classList.contains("oculto")){ const a=j.getBoundingClientRect(), b=v.getBoundingClientRect(); if(a.width&&a.right>b.left+2&&a.left<b.right) f.push("el botón Jugar tapa el contenido (llega a "+Math.round(a.right)+" px y la sección parte en "+Math.round(b.left)+")"); }
    
    if(window.innerWidth<=720&&!document.body.classList.contains("en-partido")){ const aj=document.getElementById("btnAjustes"); if(aj&&aj.offsetParent){ const r=aj.getBoundingClientRect(); if(r.right>window.innerWidth+1) f.push("en el celular el botón Ajustes queda fuera de la pantalla ("+Math.round(r.right)+" de "+window.innerWidth+" px)"); } }
    const A=devAuditaDiseno(document);
    if(A.contraste.length) f.push("textos que casi no se leen: "+A.contraste.slice(0,6).join(" · "));
    if(A.redondos.length) f.push("esquinas redondas (el diseño es cuadrado): "+A.redondos.slice(0,6).join(", "));
    det.push("sección «"+(typeof SEC!=="undefined"?SEC:"?")+"»: contraste y esquinas revisados");
  }
  return {f:f,det:det};
}



function _btnNombre(b){ let t=b.innerText||""; b.querySelectorAll(".pip,.vd-glob").forEach(g=>{ t=t.replace(g.innerText,""); });
  return (t||b.getAttribute("aria-label")||b.title||"").replace(/[^a-záéíóúñü0-9 ]/gi," ").replace(/\s+/g," ").trim().toLowerCase(); }
function _btnSeVe(b){ const r=b.getBoundingClientRect(), cs=getComputedStyle(b); return r.width>3&&r.height>3&&cs.visibility!=="hidden"&&cs.display!=="none"&&!b.closest(".oculto"); }
function devBotonesRepetidos(){
  const f=[], por={}, capa=document.getElementById("capa-modal"), raiz=(capa&&capa.children.length)?capa:document.body;
  const B=[].slice.call(raiz.querySelectorAll("button,a[href],[role=button]")).filter(b=>_btnSeVe(b)&&!b.closest(".barra-datos"));   
  B.forEach(b=>{ const k=_btnNombre(b); if(k.length>2&&!/^[\d mk]+$/.test(k)) (por[k]=por[k]||[]).push(b); });
  Object.keys(por).forEach(k=>{ const L=por[k]; if(L.length<2) return;
    const firma=b=>(((b.parentElement&&b.parentElement.className)||"")+"|"+b.className).replace(/\b(on|sel|activo|gris|verde|rojo|azul|bien|mal|mitad|alerta)\b/g,"").replace(/\s+/g," ").trim();
    const tipos=[...new Set(L.map(firma))]; if(tipos.length>1) f.push("«"+k.slice(0,30)+"» está "+L.length+" veces ("+tipos.slice(0,3).map(t=>t.replace(/\s+/g,".").slice(0,34)).join(" / ")+")"); });
  if(document.body.matches(".en-previa,.en-partido")) ["btnAvanzar","btnRapido","avanceGrande"].map(i=>document.getElementById(i)).concat([].slice.call(document.querySelectorAll(".dock-avanza"))).filter(b=>b&&_btnSeVe(b)).forEach(b=>f.push("adentro del partido sigue el botón «"+_btnNombre(b).slice(0,24)+"»"));
  return {f:f,n:B.length};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"diseno8", area:"interfaz", asinc:true,
    n:"Diseño de la 8.0: íconos y marca propios, vidrio cuadrado, textos que se leen, explicaciones detrás de «?», Jugar sin tapar nada y la barra del celular entera",
    arreglo:"css/estilo8.css · js/iconos8.js · js/fondo8.js · js/explica.js · scripts/marca.py · js/dev-diseno.js (devAuditaDiseno)",
    fn:async function(){ await new Promise(function(ok){ setTimeout(ok,0); });   
      const r=devDiseno8(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
  devDoctorRegistrar({id:"botones_repetidos", area:"interfaz",
    n:"Ningún botón repetido en la pantalla abierta, y «Jugar» se va cuando ya estás adentro del partido",
    arreglo:"js/dev-diseno.js devBotonesRepetidos() · js/interfaz-aero.js pintarAvanceGrande() · js/ui.js pintarDock() · css/estilo8.css (.en-previa / .en-partido). Todas las pantallas: bash test/escritorio.sh",
    fn:function(){ const r=devBotonesRepetidos(); return r.f.length?_dmal(r.f.length+" repetido(s)",r.f):_dok(r.n+" botones a la vista, ninguno repetido"); }});
}

;
;self.__papaOK=1;
self.TALLER_ARCHIVOS=["js/dev-esquema.js","js/dev-auditor.js","js/dev-editor.js","js/dev-clonar.js","js/dev-cobertura.js","js/dev-doctor.js","js/dev-decisiones.js","js/dev-banco.js","js/dev-3d.js","js/dev-orden.js","js/dev-temporada.js","js/dev-firme.js","js/dev-mesa.js","js/dev-camisetas.js","js/dev-carrera.js","js/dev-partido.js","js/dev-pulso.js","js/dev-ropa.js","js/dev-diseno.js"];
