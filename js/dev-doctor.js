"use strict";
/* ============================================================
   FUTBOLINI · dev-doctor.js   (7.9021 · el modo dev deja de ser solo trampas)

   El panel dev tenía botones para HACER cosas (dar plata, lesionar, saltar año)
   pero ninguno para COMPROBAR que el juego está sano. Esto es lo segundo:
   corre diagnósticos sobre la partida de verdad y da un veredicto.

   REGLA DEL REPO (CLAUDE.md): cada parche deja el doctor mejor que como estaba.
   Si arreglás un bug, el chequeo que lo habría cazado se agrega ACÁ, no solo en
   los tests: los tests corren en CI, el doctor corre sobre la partida del jugador.

   Cómo se agrega un chequeo nuevo: `devDoctorRegistrar({id, area, n, fn})`.
   `fn()` devuelve {ok:bool, txt:"qué pasó", detalle:[...]} o lanza.
   ============================================================ */

var DOCTOR_CHECKS=[];
/* 7.9078 · dónde vive cada chequeo (archivo:línea), para ir directo a arreglarlo */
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
/* 7.9155 · para los chequeos que tiran los dados (simulan jugadas al azar): si sale mal, se mide otra vez desde cero y solo
   falla si sale mal las DOS veces. Algo roto de verdad falla siempre; una racha rara, no (acusaba en falso 1 de cada ~50) */
function _dazar(fn){ const a=fn(); if(a.ok) return a; const b=fn(); if(b.ok) b.txt+=" (segunda medición)"; return b; }
/* 7.9076 · el código de una función con todas sus envolturas (cada wrap guarda _orig): así un
   chequeo que busca algo en el fuente no se engaña cuando alguien la envuelve */
function _docFuente(fn){ let s="", f=fn, n=0; while(f&&n<12){ s+=String(f)+"\n"; f=f._orig; n++; } return s; }
function _dnum(v){ return typeof v==="number" && isFinite(v); }

/* ============ ÁREA: MOTOR Y TABLAS ============
   Acá van los invariantes que SIEMPRE tienen que cumplirse. Si uno falla, la
   tabla que ve el jugador está mintiendo. */

/* pj = pg+pe+pp, y pts = pg*puntosVictoria + pe, para todos los clubes */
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

/* los goles a favor de la liga tienen que igualar los goles en contra */
devDoctorRegistrar({id:"goles_cuadran", area:"motor", n:"Los goles de la liga cuadran", fn:function(){
  if(!E||!E.tabla) return _dok("sin partida");
  var pool=(typeof clubesLigaActual==="function")?clubesLigaActual():[];
  var gf=0, gc=0, pj=0;
  (pool||[]).forEach(function(c){ var t=E.tabla[c.id]; if(!t) return; gf+=t.gf||0; gc+=t.gc||0; pj+=t.pj||0; });
  if(gf!==gc) return _dmal("GF "+gf+" ≠ GC "+gc+" (diferencia "+(gf-gc)+"): hay partidos contados a medias");
  if(pj%2!==0) return _dmal("suma de PJ impar ("+pj+"): algún partido quedó contado una sola vez");
  return _dok("GF=GC="+gf+" · PJ total "+pj);
}});

/* nadie puede quedarse sin jugar mientras el resto juega */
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

/* el calendario del jugador no puede tener huecos ni rivales fantasma */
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

/* 7.9025 · el cuelgue de la Liguilla de la B: el índice apuntando a un partido ya
   jugado deja al jugador apretando Avanzar para siempre. */
devDoctorRegistrar({id:"idx_no_pegado", area:"motor", n:"El próximo partido no está ya jugado", fn:function(){
  if(!E||!E.calendario) return _dok("sin partida");
  var p=E.calendario[E.idx];
  if(!p) return _dok("temporada terminada");
  if(p.jugado) return _dmal("E.idx="+E.idx+" apunta a un partido YA jugado ("+(p.torneo||p.tipo)+" vs "+p.rivalNombre+"): Avanzar no avanza");
  /* y el orden: ningún partido jugado después de uno sin jugar (salvo el propio idx) */
  var desorden=[];
  for(var i=E.idx+1;i<E.calendario.length;i++){ if(E.calendario[i].jugado) desorden.push(i+": "+(E.calendario[i].torneo||E.calendario[i].tipo)+" vs "+E.calendario[i].rivalNombre); }
  return desorden.length?_dmal(desorden.length+" partido(s) jugados DESPUÉS del próximo (inserción mal fechada)",desorden)
                        :_dok("apunta a "+(p.torneo||p.tipo)+" vs "+p.rivalNombre);
}});
/* la tabla ordenada tiene que ser consistente con los puntos */
devDoctorRegistrar({id:"orden_tabla", area:"motor", n:"El orden de la tabla respeta los puntos", fn:function(){
  if(typeof tablaOrdenada!=="function") return _dok("sin tabla");
  var arr=tablaOrdenada(), malos=[];
  for(var i=1;i<arr.length;i++){
    if((arr[i].pts||0)>(arr[i-1].pts||0)) malos.push(arr[i].n+" ("+arr[i].pts+") va debajo de "+arr[i-1].n+" ("+arr[i-1].pts+")");
  }
  return malos.length?_dmal("la tabla está mal ordenada",malos):_dok(arr.length+" equipos en orden");
}});

/* 7.9025 · los precios de entrada de Argentina estaban en otra escala (aforo × 6,67:
   popular de Boca a 360.000). Cualquier sector fuera de la banda de precios reales
   chilenos del repo es sospechoso: la plata va en millones de pesos chilenos. */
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
/* y el efecto: ninguna taquilla de local puede ser 20× la mediana de la liga */
devDoctorRegistrar({id:"taquilla_escala", area:"motor", n:"La taquilla del club no está desbocada", fn:function(){
  if(!E||typeof taquilla!=="function") return _dok("sin partida");
  var t=taquilla({tipo:"liga",local:true}).ingreso;
  var sem=(typeof ingresoSemanal==="function")?ingresoSemanal():0;
  if(t>40*Math.max(1,sem)) return _dmal("una taquilla de local ("+t+") vale más de 40 semanas de ingresos ("+sem+"/sem)");
  return _dok("taquilla de local "+t+" · ingresos semanales "+sem);
}});
/* 7.9026 · la taquilla de una temporada cubría 7× los costos anuales de Colo-Colo: la
   caja subía sola y la plata dejaba de importar. Con la calibración queda en ~1,6×. */
devDoctorRegistrar({id:"taquilla_vs_costos", area:"motor", n:"La taquilla no aplasta al resto de la economía", fn:function(){
  if(!E||typeof taquilla!=="function"||typeof egresosAnuales!=="function") return _dok("sin partida");
  var locales=(E.calendario||[]).filter(function(p){ return p.local && !p.amistoso; }).length;
  var tq=taquilla({tipo:"liga",local:true}).ingreso*locales;
  var eg=egresosAnuales(), costos=0; Object.keys(eg).forEach(function(k){ costos+=eg[k]||0; });
  var ratio=costos?tq/costos:0;
  var txt="taquilla estimada "+Math.round(tq)+" ("+locales+" de local) · costos "+Math.round(costos)+" · ×"+(Math.round(ratio*10)/10);
  return ratio>3?_dmal(txt+": la taquilla sola paga 3+ años de costos, la plata deja de importar"):_dok(txt);
}});
/* ============ ÁREA: SIMULACIÓN ============ */
/* Corre temporadas COMPLETAS sobre una copia y revisa que al final todo cierre.
   Usa el snapshot de Grok (clonarPartida/restaurarPartida) para no tocar la
   partida real del jugador. Es el chequeo pesado. */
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
          /* 7.9029 · cerrar la semana como el avance rápido real: sin esto el
             harness no cobraba sueldos ni costos y todo club "se hacía rico" */
          if(!P.amistoso && typeof procesarSemanaRapido==="function"){ try{ procesarSemanaRapido(); }catch(e){ problemas.push("procesarSemanaRapido explotó: "+e.message); } }
        } else if(typeof procesarSemanaPostPartido==="function"){ procesarSemanaPostPartido(); }
        vueltas++;
      }
      if(vueltas>=200) problemas.push("temporada "+anio+": el calendario no termina nunca (200 vueltas)");
      /* invariantes al cierre */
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
      /* OJO (aprendido a los golpes): NO se llama `cerrarTemporada()` acá.
         Esa función hace `finDeTemporada()` y después abre un MODAL; el año
         avanza recién cuando el jugador aprieta el botón (ui.js `_seguir`),
         que es quien llama a `nuevoAnio()` → `reiniciarTabla()`.
         Llamándola desde un harness, el estado queda a mitad de camino: la
         tabla mezcla filas de la temporada vieja con el plantel de ligas ya
         ascendidas/descendidas. Eso NO es un bug del motor — es un transitorio
         que el jugador nunca ve — pero hacía que este doctor reportara
         "GF ≠ GC" y "cerrar no avanzó el año" en falso. Se usa el camino sin UI. */
      if(typeof finDeTemporada==="function"){ try{ finDeTemporada(); }catch(e){ problemas.push("temporada "+anio+": finDeTemporada explotó — "+e.message); } }
      if(typeof nuevoAnio==="function"){ try{ nuevoAnio(); }catch(e){ problemas.push("temporada "+anio+": nuevoAnio explotó — "+e.message); } }
      if(E.anio===anio) problemas.push("temporada "+anio+": el año no avanzó al cerrar");
      /* tras reiniciarTabla, el pool y las filas tienen que corresponderse */
      var pool2=(typeof clubesLigaActual==="function")?clubesLigaActual():[];
      var sinFila=(pool2||[]).filter(function(c){ return !E.tabla[c.id]; }).map(function(c){ return c.id; });
      /* en ligas zonales (Segunda, Argentina) la tabla trae las dos zonas a propósito:
         lo que sobra se mide contra la liga entera, no contra tu zona (7.9029) */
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

/* ============ ÁREA: CONTENIDO ============ */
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
/* 7.9017 · el error de "La Portada": un club nombrando el estadio de otro */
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
/* 7.9013 · el mundo de fondo no puede ser anacrónico */
devDoctorRegistrar({id:"mundo_epoca", area:"contenido", n:"El mundo de fondo respeta el año", fn:function(){
  if(!E||!E.mundo) return _dok("sin mundo");
  var anio=E.anio||2026;
  if(anio>=2010) return _dok(anio+": era moderna, el mundo modelado corresponde");
  var txt=JSON.stringify({p:E.mundo.pais||[],v:E.mundo.vida||[],n:E.mundo.noticias||[]});
  var mal=["Sudamericana","Copa de la Liga","Copa Argentina","Libertadores"].filter(function(w){ return txt.indexOf(w)>=0; });
  return mal.length?_dmal(anio+" nombra torneos que no existían: "+mal.join(", "))
                   :_dok(anio+": el mundo de fondo está podado, sin anacronismos");
}});

/* ============ ÁREA: INTERFAZ ============ */
/* Barre todas las secciones buscando botones muertos, paneles vacíos y desborde
   horizontal. Es lo que yo venía haciendo a mano con sondas; ahora vive acá. */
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
/* 7.9020 · nada de la barra puede quedar fuera de alcance */
devDoctorRegistrar({id:"barra_alcanzable", area:"interfaz", n:"Todo lo de la barra se puede tocar", fn:function(){
  var br=document.getElementById("barra"); if(!br) return _dok("sin barra");
  var cs=getComputedStyle(br), desborda=br.scrollWidth-br.clientWidth;
  if(desborda<=2) return _dok("la barra entra completa");
  if(cs.overflowX==="auto"||cs.overflowX==="scroll") return _dok("sobran "+desborda+"px pero la barra se desliza");
  return _dmal("sobran "+desborda+"px y la barra NO se desliza (overflow-x:"+cs.overflowX+"): hay botones inalcanzables");
}});
/* 7.9022 · bug reportado por el autor: las copas del país solo mostraban lo
   YA jugado (20 filas, 0 con "—"). El jugador nunca veía qué se venía. */
devDoctorRegistrar({id:"copas_proximos", area:"interfaz", n:"Las copas del país muestran lo que viene, no solo lo jugado", fn:function(){
  if(!E||!E.mundo||!E.mundo.copas) return _dok("sin mundo de copas");
  if(typeof copasPaisProximos!=="function"||typeof copasPaisConPendientes!=="function") return _dmal("copas-vivas.js no está cargado");
  if(!copasPaisConPendientes()) return _dok("todas las copas de grupo ya terminaron su fase; nada pendiente que mostrar");
  var prox=copasPaisProximos(20);
  return prox.length?_dok(prox.length+' cruce(s) pendiente(s) listados, con "—"'):
    _dmal("hay copas con rondas por jugar pero el panel no muestra ningún cruce sin jugar");
}});
/* los sub-paneles "Grupo X" (Copa Chile / CONMEBOL) dibujaban la tabla del
   grupo con CERO filas de partidos: no se veía quién jugaba contra quién. */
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
/* 7.9022 · pedido del autor: que se VEA qué está pasando al simular varias
   temporadas (fecha, posición, campeón anterior), no solo el año; y que la
   corrida ceda el hilo (no trabe la UI). Se prueba la MISMA función que usa
   la pantalla real (_simTextoProgreso), no una copia que se puede desalinear. */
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
/* 7.9025 · el penal no puede volver a ser un formulario de 3 botones */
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

/* 7.9027 · el arco se ve como un arco: el arquero mide lo que mide una persona,
   la cámara no recorta los palos y el guante llega a la pelota cuando ataja */
function _docArcoSvg(){
  var NS="http://www.w3.org/2000/svg", svg=document.createElementNS(NS,"svg");
  svg.setAttribute("viewBox","0 0 360 240"); svg.setAttribute("width","360"); svg.setAttribute("height","240");
  svg.style.cssText="position:absolute;left:-9999px;top:0;visibility:hidden";
  svg.innerHTML=htmlArcoVivo({modo:"penal"});
  document.body.appendChild(svg);
  return svg;
}
/* cada medida en un SVG nuevo: Chromium cachea la matriz si ya se midió (getBBox) */
function _docArcoGuante(aim, ataja){
  var svg=_docArcoSvg(), arq=svg.querySelector("#arco-arq");
  var D=_arqDestino(arq,"izq",{aim:aim,ataja:ataja});
  _arqPose(arq, D.x0+D.dx, D.y0+D.dy, D.esc, D.rot, D.brazo);
  var c=svg.querySelector("#arco-mano-izq").getCTM();
  /* 7.9068 · la lógica apunta en coordenadas del arco; el guante vive en pantalla */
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

/* 7.9027 · Ajustes es una ventana: ⚙️ la abre, todo se pinta ADENTRO (las envolturas
   de otros archivos no pueden tirarlo a #vista) y la cuenta ofrece el código al correo */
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

/* 7.9027 · prueba el login por código de punta a punta SIN red ni correos:
   simula el servidor, pide código, prueba uno malo y uno bueno, y deja todo como estaba. */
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

/* 7.9029 · radiografía económica: abre cada club de una época (sobre una copia)
   y mide planilla, ingresos fijos, taquilla estimada y el balance del año.
   Sirve para calibrar: si todos ganan plata sin hacer nada, no hay juego. */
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

/* 7.9029 · ¿tus partidos responden a la fuerza igual que los de la IA?
   Juega N partidos del motor del jugador (sin tocar la partida: copia y
   restaura) contra rivales con diferencia de fuerza controlada, y compara
   ganados/empates/perdidos contra el modelo de la IA (_golesSimulados).
   Si el motor amplifica diferencias, el club que controlás gana todo o se hunde. */
/* 7.9037 · "Calibrar motor vs IA" congelaba la página: 1.500 partidos y, antes de cada uno, se
   clonaba el juego entero (200+ KB de JSON). Un partido simulado solo toca plantel, indicadores y
   memoria: se guarda y restaura eso. El botón corre por tandas (progreso y cancelar). Azar
   sembrado: números estables entre corridas (no idénticos: el relato recuerda frases usadas). */
var _CAL_CLAVES=["plantel","ind","memoria","logros","_memId"];
function _calFoto(){ var f={}; _CAL_CLAVES.forEach(function(k){ f[k]=(k in E)?JSON.stringify(E[k]):undefined; }); return f; }
function _calVolver(f){ _CAL_CLAVES.forEach(function(k){ if(f[k]===undefined) delete E[k]; else E[k]=JSON.parse(f[k]); }); }
function _calNuevo(n, difs){
  n=n||120; difs=difs||[-12,-6,0,6,12];
  if(!E||typeof iniciarPartido!=="function") return null;
  var st={n:n, difs:difs, out:[], esc:[], i:0, j:0, hechos:0, total:n*difs.length*2, snap:clonarPartida(E), mathR:Math.random, rnd:null};
  if(typeof azarFijo==="function"&&typeof semilla==="function") st.rnd=azarFijo(semilla("calibrar|"+(E.club||"")+"|"+n+"|"+difs.join(",")));
  /* 7.9161 · todo el calendario, no un partido: con un solo molde Limache jugaba 200 veces contra Colo-Colo con viento y salía «castigado».
     El ánimo va en neutro: que un club deprimido rinda menos está bien; acá se mide el motor, no tu camarín. */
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
      /* 7.9093 · el árbitro sale de la fecha: con un solo molde los 200 partidos tenían EL MISMO árbitro, y si
         tocaba uno casero la brecha salía -0,37 (Segunda: TRA, CNA) sin que el motor tuviera nada. Ahora rota
         como en una temporada real (1 de cada 5 es casero, a favor o en contra según la localía). */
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

/* 7.9029 · tres chequeos del equilibrio. Todos corren sobre copias y restauran. */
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
  /* 7.9078 · 200 por escenario y tope 0,25: medido en 7.9056→7.9077 (sin cambios de motor) la brecha
     por club va de −0,18 (UCH) a +0,20 (COQ) con media de liga 0,03 (c=5). Con tope 0,2 el chequeo
     fallaba según el club y el estado del azar, no por el motor (test/doctor.sh lo destapó). */
  var r=devCalibrarMotor(200,[-10,0,10]);
  var m=r.reduce(function(s,x){ return s+x.brecha; },0)/r.length;
  var det=r.map(function(x){ return "dif "+x.dif+(x.local?" L":" V")+": motor "+x.ptsMotor+" pts vs IA "+x.ptsIA; });
  var txt="brecha media "+(Math.round(m*100)/100)+" pts/partido";
  return Math.abs(m)>0.25?_dmal(txt+(m>0?": el club del jugador saca ventaja":": el club del jugador queda castigado"),det):_dok(txt,det);
}});

/* 7.9030 · el juego tiene que poder vivir sin internet, y el navegador no puede
   servir JS viejo: los ?v= de index.html tienen que ser la VERSION actual
   (estuvieron clavados en 7.9024 durante 5 parches). */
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

/* 7.9030 · el Calendario dice la verdad: tu liga = tabla real (no una copia que el
   avance rápido dejaba en 0) y las repeticiones no inventan estadísticas en cero */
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

/* 7.9035 · UN SOLO UNIVERSO. Bug reportado por el autor jugando con Rangers: ascendían
   Wanderers y Cobreloa y el Calendario los mostraba de nuevo en la B; la liguilla de la B
   no se jugaba si no eras vos (subía el 2° sin jugar); la Copa de la Liga decía 0 PJ. */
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
/* 7.9035 · "el 1 de NUB" en el once probable y "el 7 de UdeC" en el partido: el rival de
   otra división (o extranjero, o de un año sin plantel) salía con nombres de relleno */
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
/* 7.9035 · un partido salteado: clasificar a una llave durante terminarPartido movía el
   puntero al próximo sin jugar y el idx++ se comía uno (quedaba sin jugar para siempre) */
devDoctorRegistrar({id:"calendario_sin_saltos", area:"motor", n:"Ningún partido queda salteado en tu calendario", fn:function(){
  if(!E||!E.calendario) return _dok("sin partida");
  var salt=E.calendario.slice(0,Math.min(E.idx||0,E.calendario.length)).filter(function(p){ return p&&!p.jugado; });
  var falta=salt.map(function(p){ return (p.torneo||(p.tipo==="liga"?"liga":p.tipo))+(p.ronda?" "+p.ronda:"")+" vs "+(p.rivalNombre||p.rivalId)+" ("+(p.f?p.f.d+"/"+p.f.m:"")+")"; });
  /* prueba sin tocar tu partida: insertar una llave con el partido actual ya jugado */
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

/* 7.9042 · el motor goleaba de más (~4 goles, 16 % de empates, 12 % de goleadas por 4+) y el VAR
   frenaba TODOS los goles. Simula partidos de tu próxima fecha sin tocar tu partida. */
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
/* 7.9042 · ¿las correcciones en vivo se notan? Del 60' al 90', goles a favor y en contra
   con cada tipo de consigna vs no tocar nada. */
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
    /* las barras de apoyo hacen algo, y la barra se arenga UNA vez (+1 hinchada) */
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
    for(var k=0;k<700&&st2.seq;k++){ _cvStep(null,0.03,st2); if(st2.seq&&st2.ball.x>1.0) dentro=true; }   /* 7.9138 · el gol con guion puede durar hasta ~10 s (balón parado) */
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
    /* 7.9069 · la pérdida llega con aviso: crisis con semanas y decisiones, nunca de golpe */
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
    /* apuestas: la casa se queda con su margen y el pago cuadra */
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
  /* trivia */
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
  /* clima */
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
      /* 7.9104 · en un escenario vertical de celu el córner usa el ancho entero (si no, el arco y el que cobra quedan
         cortados en los bordes) */
      if(!cam.frontal&&typeof _arcoVista==="function"){
        var caja=document.createElement("div"); caja.style.cssText="position:absolute;left:-9999px;top:0;width:358px;height:475px";
        var sv2=svg.cloneNode(true); caja.appendChild(sv2); document.body.appendChild(caja);
        try{ _arcoVista(sv2); var vb2=(sv2.getAttribute("viewBox")||"").split(/\s+/).map(Number);
          if(!(vb2[2]>=355)) falta.push("córner en celu: el encuadre muestra solo "+Math.round(vb2[2])+" de 360 de ancho (arco o el que cobra quedan cortados)"); }
        finally{ caja.remove(); }
      }
      /* 7.9102 · el que patea entra entero en cuadro (antes quedaba cortado en el borde izquierdo del celu) */
      var pg=svg.querySelector("#a3-pateador");
      if(pg){ var px=+pg.getAttribute("data-x"), py=+pg.getAttribute("data-y"), pk=+pg.getAttribute("data-esc"), cab=py-pk*ARCO3D.pxMetro*1.85;
        if(px<60||px>330||py>242||cab<0) falta.push(modo+": el pateador queda fuera de cuadro (x "+Math.round(px)+", pies "+Math.round(py)+", cabeza "+Math.round(cab)+")"); }
      if(cam.frontal){
        var a=arcoL2S(svg,50,38), b=arcoL2S(svg,310,168), r=(b.x-a.x)/(b.y-a.y);
        if(Math.abs(r-3)>0.06) falta.push(modo+": el arco mide "+r.toFixed(2)+":1 (uno real: 3:1)");
      } else {
        /* córner: primer palo, punto penal y segundo palo tienen que verse separados para apuntar */
        var zp=arcoL2S(svg,70,50), zc=arcoL2S(svg,180,141), zs=arcoL2S(svg,290,50);
        var sep=Math.min(Math.hypot(zp.x-zc.x,zp.y-zc.y),Math.hypot(zs.x-zc.x,zs.y-zc.y),Math.hypot(zp.x-zs.x,zp.y-zs.y));
        /* 7.9092 · cámara PES (el arco queda al fondo): se exige 14 px y el imán que atrapa el dedo */
        /* 7.9102 · cámara más atrás y con zoom: ~21 px. Se exige 18 */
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
  /* 7.9070 · tiro por deslizamiento, pateador de espalda y festejo que no se corta */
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
      /* 7.9078 · se revisa el mecanismo, no el layout: Chrome entrega el ancho viejo si se lee en el
         mismo instante en que se pinta (medido: 583 px sincrónico, 1170 px un cuadro después) */
      if(!v.classList.contains("con-ventana")||v.style.getPropertyValue("column-count")!=="1")
        falta.push(s+": la ventana no marca #vista para ocupar el ancho (sigue repartida en columnas)");
    });
  } catch(e){ falta.push("se cae al medir: "+e.message); }
  finally { v.innerHTML=html; v.dataset.sec=ds; SEC=sec; restaurarPartida(snap); }
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("Finanzas y Vida ocupan el ancho y reparten sus paneles en columnas");
}});
/* 7.9077 · la vara del alma sube: ningún club dirigible por debajo de "rico" (6+ ítems propios) */
devDoctorRegistrar({id:"alma_pareja", area:"contenido", n:"Todos los clubes con alma propia de verdad (6+ ítems, sin citas inventadas)", fn:function(){
  if(typeof devInformeCobertura!=="function") return _dok("auditor no cargado");
  var inf=devInformeCobertura(), falta=[];
  var base=function(c){ var i=typeof CLUB_INFO_2026!=="undefined"&&CLUB_INFO_2026[c.id]; return !(i&&i.registrado); };   /* ligas creadas por el jugador no cuentan */
  inf.medios.concat(inf.pobres).filter(base).forEach(function(c){ falta.push(c.id+" tiene "+c.total+" ítems propios (la vara es 6)"); });
  var citas=(typeof DECISIONES!=="undefined"?DECISIONES:[]).filter(function(d){ return /^alma77_/.test(d.id)&&/[«»"“”]/.test(String(d.t)+" "+String(d.d)); });
  if(citas.length) falta.push(citas.length+" dilemas nuevos traen texto entre comillas (¿frase puesta en boca de alguien?)");
  return falta.length?_dmal(falta.length+" problema(s)",falta.slice(0,20)):_dok(inf.total+" clubes dirigibles, todos con 6+ ítems propios");
}});
/* 7.9079 · un DT que recién llega no puede arrancar con la química decidida por un sorteo */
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
/* 7.9080 · barrido de la revisión para la beta, dejado adentro: las ventanas que más se usan abren sin
   explotar ni desbordar, y toda decisión pendiente tiene sus datos */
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
/* 7.9081 · poder y corrupción: la sombra sube con lo que haces, se apaga con los años, entra a tu casa
   (el allanamiento solo con investigación abierta) y los favores llegan solo a quien tiene poder */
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
/* 7.9082 · el Aero es UNO: aero7.css manda, la letra es Selawik (no monoespaciada), cada sección vive en
   su ventana de Explorador (el Escritorio no: es el escritorio) y los títulos van negros sobre vidrio claro */
/* mide el estilo real sobre una ventana y un "+$ M" de prueba (leer las reglas de la hoja no sirve con file://) */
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
/* 7.9082 · las imágenes que pone el humano (js/data-ranuras.js): bien declaradas y, si están marcadas, que existan */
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
/* 7.9083 · reporte del autor: "al ir al partido sale todo a la derecha y no se lee nada en PC" + "el panel de
   preguntas quedó chico y cortado". Causa: el ancla del relato corría la página en cada repintado (a dos columnas
   el relato vive a la derecha) y la decisión se metía en la columna angosta. */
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
/* 7.9083 · reporte del autor: Linares (Segunda) tenía de meta "Clasificar a Sudamericana". Las metas tienen que ser
   posibles para ESE plantel en ESA división */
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
/* 7.9087 · reporte del autor: "no se ve el movimiento de las barras", "que el oscuro sea oscuro de verdad",
   "que se lean bien las letras" y "todo lo animado se quita con Animaciones OFF, con doctor" */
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
      /* sonda NUEVA por tema: con la misma, Chrome devolvía el estilo del tema anterior (medido en doctor.sh) */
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
/* 7.9087 · un pack nuevo de tuits metió memes de gol al pool global y el gol común en neutro volvió a forzar tuit
   (regla 7.70). Cualquier pack de texto que se sume después pasa por acá. */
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
/* 7.9088 · temporadas pasadas: el registro se engancha, la tabla reconstruida es la real y el archivo no revienta */
devDoctorRegistrar({id:"temporadas_archivo", area:"motor", n:"Temporadas pasadas: cada fecha anotada, tabla reconstruida = tabla real, archivo liviano",
  arreglo:"js/temporadas-archivo.js: simularResto/nuevoAnio/aceptarClub llevan el enganche _arch; tablaDeArchivo() rehace la tabla.", fn:function(){
  if(typeof archivoAnotarFecha!=="function") return _dmal("no cargó js/temporadas-archivo.js",["falta el script en index.html"]);
  var falta=[];
  ["simularResto","nuevoAnio","aceptarClub","nuevaPartida"].forEach(function(n){ if(!(window[n]&&window[n]._arch)) falta.push(n+" no anota en el archivo (se pisó el enganche)"); });
  if(!E) return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("sin partida");
  /* 7.9093 · la Segunda (zonas de 7 con fecha libre) ya no se exime: las fechas libres también se anotan */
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
/* 7.9089 · PLOP: perfil de red social (nombre visible, @usuario, bio) que no toca tu nombre real */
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
/* 7.9089 · pizarra por formación y automática; química alcanzable a 100 en cualquier formación */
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
    /* memoria por formación: una manual en 3-5-2 vuelve al volver a 3-5-2 */
    t.form="3-5-2"; asegurarPizarra(once); t.pizarra=pizarraDesdeFormacion(once); t.pizarras["3-5-2"]={manual:t.pizarra};
    t.form="4-4-2"; asegurarPizarra(once);
    if(t.pizarra) falta.push("al cambiar de formación se arrastra la pizarra manual de la otra");
    t.form="3-5-2"; asegurarPizarra(once);
    if(!t.pizarra) falta.push("al volver a una formación no vuelve su pizarra guardada");
    /* techo: con duplas trabajadas al máximo y partidos juntos se llega a 100 */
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
/* 7.9090 · el arco con luz y textura (reporte: "se ve muy feo y Paint"); liviano lo apaga */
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
/* 7.9092 · penal, tiro libre y córner en 3D real (three.js). La cámara 3D tiene que caer en el mismo píxel
   que la del SVG (si no, la pelota 3D no está donde el dedo apunta). Sin WebGL, queda el SVG. */
devDoctorRegistrar({id:"arco_gl", area:"interfaz", n:"Arco en 3D real: three.js local, cámara idéntica al SVG, respaldo sin WebGL", pesado:true,
  arreglo:"js/arco-gl.js: _glCamara/_glProyeccion arman la cámara desde camaraArco; three.js vive en js/vendor/three.min.js.", fn:function(){
  if(typeof arcoGLMontar!=="function") return _dmal("no cargó js/arco-gl.js",["falta el script en index.html"]);
  var falta=[];
  var pre=document.querySelector('link[href*="vendor/three.min.js"]'); if(!pre) falta.push("three.js no está en index.html (sin eso no queda guardado para jugar sin internet)");
  if(!(window._arcoMontarSvg&&window._arcoMontarSvg._gl)) falta.push("_arcoMontarSvg no monta el 3D (se pisó el enganche)");
  if(typeof THREE==="undefined") return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("three.js todavía no cargó (se carga solo, en segundo plano): se revisa en la próxima corrida");
  /* la cámara 3D proyecta igual que la del SVG: 4 puntos del mundo en penal y en córner */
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
  var m=devMedirGoles(200);   /* 200: con 120 el ruido cruzaba los topes (medido: goleadas 1,7–8,3 %) */
  if(m){
    if(m.goles>3.4||m.goles<2.0) falta.push("promedio de "+m.goles.toFixed(2)+" goles por partido (esperado 2,0–3,4; la liga real ronda 2,6)");
    if(m.empates<0.12) falta.push("solo "+Math.round(m.empates*100)+" % de empates (real 25–28 %)");
    if(m.goleadas>0.10) falta.push(Math.round(m.goleadas*100)+" % de partidos con 4+ goles de diferencia (real ≈ 3 %)");
  }
  var det=m?(m.goles.toFixed(2)+" goles/partido · "+Math.round(m.empates*100)+" % empates · "+(m.goleadas*100).toFixed(1)+" % goleadas (4+)"):"sin partida para medir";
  return falta.length?_dmal(falta.length+" problema(s)",falta.concat([det])):_dok(det);
}});

/* 7.9037 · rendimiento: la escena del penal crecía sola en PC y el fondo animado obligaba a
   re-desenfocar todos los paneles de vidrio en cada cuadro */
devDoctorRegistrar({id:"rendimiento_ui", area:"interfaz", n:"La escena del penal no crece sola y el fondo no gasta de más", fn:function(){
  if(typeof document==="undefined"||!document.body) return _dok("sin DOM");
  var falta=[];
  if(typeof _arcoVista==="function"){
    /* el bug: cada recálculo subía una décima y el escenario seguía al dibujo. Un escenario que
       mide un pelo más que el dibujo NO puede mover el viewBox (si no, crece sin fin). */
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

/* 7.9038 · "apretar cualquier cosa me manda arriba" y "se pierde el relato del partido" */
/* 7.9094 · una deuda de centavos (0 < deuda < 0,5) reventaba la semana: sim_temporadas lo cazaba a veces (LIM) */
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
/* 7.9095 · cupo de extranjeros: no se inscribe uno más sobre el cupo (fichaje directo ni preacuerdo) */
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
  /* 7.9096 · la lista del partido (once + banca) respeta el tope de citados */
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
/* 7.9096 · la voz del juego es de TÚ (CLAUDE.md, GUIA_HUMANO §4): voseo solo en personajes argentinos o en el
   idioma Chilensis. Se escanean los datos en memoria y lo que se pinta en cada sección (idioma neutro). */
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
  /* lo que se pinta: cada sección en idioma neutro, en una partida chilena */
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
/* 7.9102 · sistema de pateo: potencia = velocidad del trazo, teclado en PC, y el 3D que se apaga solo si no da */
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
/* 7.9105 · la pantalla del partido ordenada: en PC la pregunta al lado de la cancha; en celu justo bajo la cancha y sin que
   la página se vaya al chat (antes la hoja tapaba media pantalla y chatMostrarPistas bajaba la página) */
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
  /* 7.9108 · el relato y el marcador dicen el resultado en el mismo orden (local primero) */
  if(typeof marcadorTxt==="function"&&E){ var tx=marcadorTxt({part:{local:false,rivalNombre:"LocalX"},gl:2,gv:0}); if(tx.indexOf("(LocalX 2 - 0")!==0) falta.push("el relato pone el resultado al revés del marcador: «"+tx+"»"); }
  ["mostrarMomento","mostrarAccion"].forEach(function(n){ var f=window[n]; var ok=false; while(f){ if(f._pv){ ok=true; break; } f=f._orig; } if(!ok) falta.push(n+" no reubica la pregunta (se pisó el enganche)"); });
  return falta.length?_dmal(falta.length+" problema(s)",falta):_dok("pregunta compacta: bajo la cancha en celu, al lado en PC; la página no se va al chat");
}});
/* 7.9106 · arranque justo: la Segunda nacía quebrada (caja ~2 meses), con 9–10 decisiones pendientes, umbrales de plata
   de Primera y un ayudante que al simular elegía la opción cara; caía en crisis de escándalo en la semana 5 */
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
/* 7.9107 · todos los clubes con escudo (pedido del autor: "añade TODOS los logos"): archivo libre de Commons si hay,
   estilizado con sus colores si no, y generado con la sigla para el resto (1925, CONMEBOL por nombre) */
function devEscudos(){
  var ids={}, add=function(id,n){ if(id&&!ids[id]) ids[id]=n||id; };
  ["LIGA_2026","LIGA_B_2026","LIGA_C_2026","LIGA_2006","LIGA_1925","LIGA_ARG_2026"].forEach(function(k){ var L=globalPorNombre(k); if(!L) return; (Array.isArray(L)?L:Object.keys(L).map(function(x){ return L[x]; })).forEach(function(c){ if(c&&c.id) add(c.id,c.n||c.c); }); });
  try{ (POOL_CONMEBOL||[]).forEach(function(c){ if(c&&c.n) add(c.n,c.n); }); }catch(e){}
  var r={total:0,archivo:0,oficial:0,estilizado:0,generado:0,sin:[]};
  Object.keys(ids).forEach(function(id){ r.total++;
    var f=(typeof ESCUDOS_FOTOS!=="undefined")&&(ESCUDOS_FOTOS[id]||ESCUDOS_FOTOS["n:"+ids[id]]);
    if(f&&f.tipo==="oficial") r.oficial++;   /* 7.9132 · escudo oficial (marca del club, lo trajo el autor) */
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
/* 7.9132 · los 32 escudos oficiales que trajo el autor ("que se vean bien siempre"): cada archivo carga de verdad y nítido
   (≥128 px), el club los usa en vez del libre/estilizado, y si un archivo falta el club NO se queda sin escudo */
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
    /* el respaldo: un <img> que falla se cambia por el estilizado, no queda un hueco */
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
/* 7.9108 · un envoltorio escrito en un archivo que carga ANTES que la función que envuelve no se instala nunca (el typeof
   da "undefined" y se salta en silencio). Así la liga argentina se jugaba sin Clausura. Se revisa que estén todos. */
/* se juega de verdad la última fecha de la primera fase y se mira si el torneo pasa a la siguiente */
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
  /* 7.9107 · la cancha del partido medía la página en cada cuadro (clientWidth, innerHeight): tirones en celu barato */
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
      var vv2=document.getElementById("vista"); if(vv2&&!vv2.children.length) falta.push("repintar dejó la sección vacía");   /* con la página corta el alto sostenido escondía esto */
      if(Math.abs(window.scrollY-y1)>2) falta.push("probado en vivo: render() movió el scroll de "+y1+" a "+window.scrollY);
      window.scrollTo(0,y0);
    }
    var vx=document.getElementById("vista"); if(vx) vx.style.minHeight="";
  }
  /* 7.9103 · en el celu el scroll vive DENTRO de la ventana Aero: un repintado de la misma sección la recreaba y te
     mandaba arriba (filtros de Mercado, Plantel, Calendario). Se prueba en Mercado si la ventana tiene scroll propio. */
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

/* 7.9039 · pantallas sin duplicados: el autor contó 3 botones de Avisos, 2 de Jugar, un "Ir al
   Estadio" suelto en Finanzas, una pizarra en Plantel y metas repetidas en el Escritorio */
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

/* 7.9040 · el ayudante HACE: cada problema que muestra tiene que resolverse con su botón */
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

/* 7.9032 · legibilidad: el vidrio Aero no puede tapar el texto */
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
  if(act && act.offsetParent && document.body.classList.contains("nav-lateral")){   /* 7.9153: en el celular el lateral no se ve (manda el dock) */
    /* 7.9082 · el fondo se estima de verdad (gradiente del canal sobre el del lateral): el lateral ya no es siempre celeste */
    var col=getComputedStyle(act).color, fondo="rgb(214,236,255)";
    if(_docLum(col)>0.5){
      var stops=function(e){ return (getComputedStyle(e).backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(function(x){ var n=x.match(/[\d.]+/g).map(Number); return [n[0],n[1],n[2],n.length>3?n[3]:1]; }); };
      var base=stops(document.getElementById("menu"))[0]||[20,40,70,1], st=stops(act);
      if(st.length){ var a=st.reduce(function(t,x){ return t+x[3]; },0)/st.length;
        var rgb=[0,1,2].map(function(i){ var m=st.reduce(function(t,x){ return t+x[i]; },0)/st.length; return Math.round(m*a+base[i]*(1-a)); });
        fondo="rgb("+rgb.join(",")+")"; }
    }
    /* 7.9153 · el canal lleva ahora un degradado opaco (los colores del club) con un brillo de vidrio encima: promediar todas las
       franjas juntas daba un gris que no existe. Se mira la franja opaca más parecida al texto (js/dev-diseno.js _dgFondo) */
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

/* 7.9033 · lo que da vida no se puede apagar sin que el doctor lo note */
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

/* 7.9033b · lo que en celu se veía como "bug de mierda" */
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

/* 7.9091 (Claude) · bug real cazado a mano: data-tuits.js y data-tuits-76.js traían decenas de tuits
   copiados palabra por palabra en el mismo ctx (mismo chiste, misma cuenta) → el pool de "no repite
   en 10 fechas" estaba mintiendo. Se corrigió a mano; este chequeo evita que vuelva a colarse. */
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

/* 7.9111 (Sonnet 5.5) · eventos de Vida que cruzan tu vida con tu poder: bien formados, corren sin explotar,
   la plata personal va por costoVida (nunca ri()), sin voseo en lo que lees y sin textos repetidos */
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

/* 7.9111 (Sonnet 5.5) · el cartel del balón parado: el relato cambia con el minuto y el marcador y no repite
   seguido; la instrucción de cómo cobrar queda igual; los carteles de la repetición caben (22 caracteres) */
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

/* ============ MOTOR DEL DOCTOR ============ */
function devDoctor(opts){
  opts=opts||{};
  var res={ok:0, mal:0, checks:[], t0:Date.now()};
  DOCTOR_CHECKS.forEach(function(c){
    if(c.asinc) return;   /* 7.9125 · los que esperan al navegador (IndexedDB) corren en devDoctorCompleto */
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
/* 7.9125 · el doctor entero, también los chequeos asíncronos (los que esperan a IndexedDB: guardar, cargar, inventario
   de partidas). Cada uno con tope de 30 s: uno que no contesta cuenta como MAL, no cuelga al doctor. */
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
/* 7.9078 · historia: qué se rompió o se arregló desde la corrida anterior (en este navegador) */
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
/* texto plano, para pegar en el chat de trabajo o en un issue */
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

/* ============ CARA: pestaña 🩺 del editor ============ */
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
      /* 7.9125 · con los chequeos asíncronos (partidas guardadas, IndexedDB) */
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

/* 7.9140 · pie, reloj de sesión y avisos Vista. Fallan con el comportamiento viejo. */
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
    var f=[], ang=_avisoAngosto; _avisoAngosto=function(){ return false; };   /* 7.9158 · esto mide la pila de PC; la fila del celular la mira avisos_en_fila */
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

/* 7.9144 · entradas, rival en pasado, trivia del partido y la caja del ayudante. */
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
    /* 7.9153 · el rival de prueba no puede ser tu propio club (con Palestino, el chequeo se quejaba de sí mismo) */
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
    /* 7.9147 · directo y sin azar: una lista con el mismo nombre repetido (dos clubes que comparten estadio) no puede dar
       dos opciones iguales. Antes esto solo saltaba 1 de cada ~10 corridas */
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

