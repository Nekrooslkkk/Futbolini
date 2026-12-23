"use strict";
/* ============================================================
   FUTBOLINI · dev-banco.js — 7.9110 · BANCO DE PRUEBAS POR EQUIPO + VALIDADOR DE DATOS
   Pedido del autor (camino a la 8.00): "pulir lo que hay y después sea solo añadir equipos y probar que
   cada equipo funcione correctamente, histórico o normal".
   · validarDatosClub(id): lo mínimo que un club necesita para arrancar en cada época que el jugador puede
     elegir (nombre, indicadores, caja, escudo, color, estadio). Es lo que corre al agregar un club nuevo.
   · bancoUno(id,punto,modo): arranca la partida por el MISMO camino del botón "Empezar" (argsInicio),
     revisa el arranque, juega una temporada entera y revisa el cierre y el año siguiente. Respalda y
     restaura la partida del jugador: se puede correr sobre una partida real sin tocarla.
   · test/banco.sh corre bancoUno para TODOS los clubes × épocas × modos, en paralelo.
   ============================================================ */
function bancoClubes(){
  return (typeof clubesElegibles==="function")?clubesElegibles().lista.map(c=>c.id):[];
}
function _bNum(x){ return typeof x==="number"&&isFinite(x); }
/* ---------- validador de datos (liviano, sin simular) ---------- */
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
/* ---------- una partida de punta a punta ---------- */
function _bPlantelVivo(){ return (E.plantel||[]).filter(j=>!j.vendido&&!j.cedido&&!j.retirado); }
/* 7.9110 · cada fecha de liga: nadie juega dos veces y nadie de fuera de la liga (el fixture real 2026 metía a un
   club que la simulación ya había descendido) */
function fixtureProblemas(){
  if(!E||!E.calendario) return [];
  const liga=((typeof LIGA_ACT!=="undefined"&&LIGA_ACT)?LIGA_ACT:[]).map(c=>c.id), out=[];
  E.calendario.filter(p=>p.tipo==="liga"&&!p.jugado&&Array.isArray(p.jornada)&&!/liguilla|playoff/i.test(p.fase||"")).forEach(p=>{   /* lo jugado ya pasó: se miran las que faltan */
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
  window.guardar=function(){};   /* nuevaPartida guarda: sin esto el banco pisaría la partida real del jugador */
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
      /* lo que ve el directorio justo antes de decidir si te echa (para leer un despido en el informe) */
      window.riesgoDestitucion=function(){ const v=rd.apply(this,arguments); diag="dir "+Math.round(E.grupos.directorio.aprob)+" · malos "+(E.carrera.malos|0)+" · caja "+caja0+"→"+Math.round(E.plata)+" · deuda "+deuda0+"→"+Math.round(E.deuda); return v; };
      E._bulkSim=true;
      try{
        r=simularTemporadasSync(1);
        /* relevo generacional: el jugador elige heredero y sigue; el banco hace lo mismo */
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
/* ---------- doctor ---------- */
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
/* ---------- partidas guardadas con versiones viejas (test/saves.sh) ----------
   Carga el estado por el mismo camino que el arranque (E=save; normalizarEstado; aplicarEstatutosMod), pinta
   cada sección, termina la temporada y revisa. Devuelve {fallas, resumen}. Respalda y restaura la partida real. */
const BANCO_SECCIONES=["escritorio","institucion","finanzas","plantel","mercado","estadio","redes","calendario","historia","carrera","vida","avisos","ajustes"];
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
  /* 7.9110 · Apertura/Clausura: cada año nuevo parte en Apertura, sin la tabla del Apertura anterior */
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
  /* 7.9110 · cambiar de club (despido, rescate u oferta) no te cambia la vida: edad, familia, plata, logros, sombra */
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
  /* 7.9111 · el parpadeo verde del celu: cada repintado del partido ponía un canvas nuevo y vacío, y en modo liviano el
     primer dibujo se saltaba; además, con pregunta abierta un max-height de CSS aplastaba la cancha y la estiraba de vuelta */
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
  /* 7.9111 · "hay como 5 en cancha": el 3D completa cada jugada con los que faltan, en posiciones de reglamento */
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
  /* 7.9111 · la plata de la vida a la escala del club: antes el DT de Segunda cobraba 8 M por semana (casi lo de
     Colo-Colo), una cita costaba hasta 30 M y el bolsillo se redondeaba a entero cada semana */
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
  /* 7.9113 · en el tema insano la barra de Jugar quedaba al final de la página: el body llevaba un filter animado, y un
     filter/transform/backdrop-filter en un ANCESTRO vuelve relativo a él todo lo position:fixed. Se revisa en cada tema. */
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
        /* y un fijo de prueba, por si en esta pantalla no hay barra de Jugar */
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
  /* 7.9113 · entrar al partido trababa ~2 s en un celu barato: la textura del estadio pintaba 17 mil personas con un
     fill() cada una, y se armaba en el primer cuadro del partido. Ahora va por lotes de color y se arma antes. */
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
  /* 7.9114 · cada club del selector trae camiseta, short y medias en hex. Sin fuente, no entra (y acá se lista). */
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
  /* 7.9116 · duelos en sala: lo que manda el rival se valida, los nombres se escapan, códigos cortos y viven en Ajustes */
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
      /* de comportamiento: se pinta Ajustes en una caja aparte y se busca el panel, en su pestaña */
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
  /* 7.9116 · ligas próximamente: se ven en el selector, pero no arrancan partida */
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
  /* 7.9116 · una partida compartida como archivo es texto de otra persona: el nombre de la pareja vivía en .n y al
     cargar se limpiaba .nombre, así que un archivo manipulado ejecutaba código al abrir Vida */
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
        /* 7.9117 · y los cientos de textos que no escribe el jugador pero viajan en el archivo */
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
        /* se mira el DOM apenas se pinta cada sección: el onerror se dispara después y el repintado siguiente lo borra */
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

/* 7.9118 · CSP: el juego solo corre su propio código y solo habla con servidores de la lista. Se mira la política, que de
   verdad esté activa (eval tiene que fallar), que nada en pantalla dependa de onclick/onerror escritos en el HTML y que
   el navegador no haya bloqueado nada que el juego necesitaba. */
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

/* 7.9118 · importar un archivo o bajar de la nube reemplaza TU partida actual, nunca otra de Mis partidas por calzar
   el _slot que traía de otro aparato. */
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

/* 7.9119 · con el juego quieto no puede haber nada repintándose sin parar. Una animación infinita solo puede mover
   transform/opacity (eso lo hace la tarjeta gráfica); left/width/background-position/box-shadow/filter obligan al
   navegador a recalcular y pintar 60 veces por segundo: 8–11 % de CPU en reposo en un PC, el doble en un celu flaco. */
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

/* 7.9119 · en Modo liviano los paneles fuera de la pantalla no se calculan (content-visibility). Eso encierra lo que
   tengan adentro: un position:fixed dentro de un panel dejaría de pegarse a la pantalla, y algo que se sale del panel
   se recortaría. Se mira que el ahorro esté puesto y que ningún panel tenga adentro algo fijo o pegajoso. */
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

/* 7.9120 · 🥔 Modo papa: que junte bien (misma lógica que usa sw.js) y que al prenderlo la pantalla quede de verdad
   liviana. La prueba completa (el doctor entero corriendo DENTRO del juego juntado, y el service worker de punta a
   punta) está en test/papa.sh. */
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
      /* la pantalla con html.papa */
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

/* 7.9121 · bug del autor: "gané con Colo-Colo pero no clasifiqué (por ende no se simuló)". En las épocas históricas el
   campeón quedaba marcado con cupo pero la Libertadores del año siguiente nunca se armaba (el sorteo corría solo desde
   2027), y en 1925 daba cupo a una copa que no existía. */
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

/* 7.9121 · "cuando termina el partido a veces no dice que ganaste (Copa Chile, Copa de la Liga)": el final del partido
   (dirigido o simulado) y el resumen de simulación dicen pasaste / campeón / subcampeón / fuera, con penales. */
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

/* 7.9121 · calendario "que se pueda ver todo": pestañas visibles en el celu, Resultados de TU liga con todas las fechas,
   copas del año en la repetición y la tabla entera en «La fecha se juega». */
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

/* 7.9122 · cancha 3D (cámara estilo FIFA): es una VISTA de la simulación, no un dibujo aparte. El doctor verifica que
   el módulo cargó, que el mapeo sim→mundo es coherente, que corre sobre el mismo _cvSt (alineado con la simulación) y
   que en Modo papa cae al cenital 2D. Lo visual lo juzga el autor; esto cuida que no se desconecte de la simulación. */
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"cancha3d_motor", area:"interfaz", n:"Cancha 3D: es una cámara de la simulación (mismo _cvSt) y cae al 2D en Modo papa",
    arreglo:"js/cancha3d.js (montarCanchaAuto, cancha3dActivo) · js/ui-partido.js monta con montarCanchaAuto · interruptor en Ajustes ▸ Pantalla",
    fn:function(){
      const f=[];
      ["montarCanchaAuto","cancha3dActivo","cancha3dSoportado","detenerCancha3D"].forEach(n=>{ if(typeof window[n]!=="function") f.push("falta "+n+"() (no cargó js/cancha3d.js)"); });
      if(typeof CAM3D==="undefined"||!CAM3D||typeof CAM3D.lado!=="number") f.push("CAM3D (la cámara, única fuente de verdad) no está definida");
      /* el partido monta con montarCanchaAuto, no con montarCancha directo (si no, nunca saldría el 3D) */
      const src=(typeof pantallaPartido==="function"&&typeof _docFuente==="function")?_docFuente(pantallaPartido):"";
      /* pantallaPartido puede no existir con ese nombre: busco en la función que arma el HUD */
      const txt=[window.pantallaPartido,window.montarHUD,window.pintarPartido].map(fn=>typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):"").join("\n");
      /* el 3D tiene que leer el estado de la simulación, no uno propio: montarCancha3D usa _cvSeed/_cvStep/_cvSt */
      /* 7.9126 · el 3D se partió en funciones (construir / cuadro / sincronizar): se lee todo el módulo */
      const s3=["montarCancha3D","_c3dCuadro","_c3dSincronizar","_c3dPartido"].map(n=>{ const fn=window[n]; return typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):""; }).join("\n");
      /* 7.9132 · avanza por cvPasoVisible (que llama a _cvStep si no está en pausa): las dos cuentan como conectada */
      if(s3){ if(!/_cvStep|cvPasoVisible\(/.test(s3)) f.push("la cancha 3D no avanza con _cvStep/cvPasoVisible: estaría desconectada de la simulación");
        if(/cvPasoVisible\(/.test(s3)&&typeof cvPasoVisible==="function"&&!/_cvStep\(/.test(String(cvPasoVisible))) f.push("cvPasoVisible no llama a _cvStep: la cancha 3D quedaría quieta para siempre");
        if(!/_cvSt|est\.st/.test(s3)) f.push("la cancha 3D no lee _cvSt: no reflejaría la simulación"); }
      /* Modo papa: cancha3dActivo() tiene que dar false con html.papa (salvo que se fuerce) */
      if(typeof cancha3dActivo==="function"){
        const html=document.documentElement, tenia=html.classList.contains("papa");
        const cfgPrev=E&&E.config?JSON.parse(JSON.stringify(E.config)):null;
        try{ if(E){ E.config=E.config||{}; E.config.cancha3d=true; delete E.config.cancha3dPapa; }
          html.classList.add("papa");
          if(typeof cancha3dSoportado==="function"&&cancha3dSoportado()&&cancha3dActivo()) f.push("en Modo papa la cancha 3D no cae al 2D liviano");
        } finally { html.classList.toggle("papa",tenia); if(E) E.config=cfgPrev||{}; }
      }
      /* mapeo coherente: el módulo mapea sim(0..1)→metros centrados (±52.5 largo, ±34 ancho) */
      if(s3 && !/\(simX-0\.5\)\*105|\(b\.x-0\.5\)\*105|worldZ/.test(s3.replace(/\s/g,""))&&!/105/.test(s3)) f.push("el mapeo sim→cancha no usa las medidas reales (105×68)");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("el 3D corre sobre la misma simulación (_cvStep/_cvSt), mapea 105×68 y cae al 2D en Modo papa");
    }});
}

/* 7.9123 · el sonido es un oscilador, no un archivo. Animaciones OFF y el interruptor lo callan. */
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

/* 7.9125 · PARTIDA PERDIDA (bug urgente del autor: "aprieto Continuar y no carga la partida anterior"). Con ~9 partidas
   localStorage se llenaba, el error de espacio se tragaba, el juego decía "guardado" y la ranura quedaba vacía o vieja.
   Estos chequeos corren sobre la partida y el navegador REALES del jugador: prueban con una ranura de prueba aparte
   y dejan la copia rápida, la lista y la partida activa como estaban (byte a byte). */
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
/* ¿IndexedDB contesta rápido acá? (en las pruebas sin pantalla el tiempo es virtual y la base tarda "segundos"): si no,
   la prueba se hace sobre localStorage, que es el mismo camino que usa el juego cuando la base no está */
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
        /* 1) navegador lleno: lo grande no entra en localStorage y no hay IndexedDB */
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
        /* 2) con espacio: guarda de verdad, el cartel se va, y se relee la misma copia */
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
        /* a) la copia durable quedó vieja y la nueva solo alcanzó la copia rápida (se cerró la pestaña al guardar) */
        lugar=await durable(copia(1000,"vieja"));
        _lsPoner(LLAVE,JSON.stringify(copia(2000,"nueva")));
        let ok=false; try{ ok=await cargarPartida(id); }catch(e){ f.push("cargarPartida explotó: "+e.message); }
        if(!ok) f.push("cargarPartida no abre una partida que sí tiene datos ("+lugar+" + copia rápida)");
        else if(E._docMarca!=="nueva") f.push("Continuar abre la copia "+(E._docMarca||"?")+" de "+lugar+" aunque la copia rápida es más nueva");
        E=resp.E;
        /* b) al revés: la durable es la nueva y la copia rápida quedó vieja → manda la lista (sello t) */
        lugar=await durable(copia(3000,"nueva"));
        _lsPoner(LLAVE,JSON.stringify(copia(1000,"vieja")));
        const lista=[{id:id, club:base.club, clubNombre:base.clubNombre, anio:base.anio, guardado:Date.now(), t:3000}];
        if(typeof partidaRapidaInicio==="function"){ const g=await partidaRapidaInicio(id,lista); if(g&&_selloDe(g)<3000) f.push("al abrir el juego toma la copia rápida vieja aunque la lista dice que hay una más nueva"); }
        ok=false; try{ ok=await cargarPartida(id); }catch(e){}
        if(!ok||E._docMarca!=="nueva") f.push("con la copia rápida vieja, Continuar no abre la nueva de "+lugar);
        E=resp.E;
        /* c) ficha sin datos: cargarPartida dice false sin explotar y en el inicio sale marcada, no como botón mudo */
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
        /* d) datos que hacen explotar la carga: el jugador se entera y su partida abierta no cambia */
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

/* 7.9125 · "el córner pega el juego": el minijuego siempre tiene salida (✕, vigilante si la animación se corta, error
   atrapado) y se puede apagar (Ajustes ▸ Pantalla: los córners se juegan solos). */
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
      if(!/Que se juegue solo/.test(mc)) f.push("falta el botón ✕ para cerrar el córner");
      if(!/cornerMinijuegoOn/.test(src("pasoEnVivo")+src("_pasoTrasTramo")+src("cornerSeTiraSolo"))) f.push(   /* 7.9150 · el tramo se parte en dos: lo de después del motor vive en _pasoTrasTramo */ "con el minijuego apagado el partido igual se detiene en cada córner");
      /* apagado: mostrarAccion no abre el modal */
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

/* 7.9125 · el autor: "la cancha 3D se cambia sola a 2D cuando laguea; no debe cambiar solo". Si va lenta se OFRECE
   pasar al 2D (chip chico); si explota, se avisa. Nada se autodegrada sin avisar. */
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"tres_d_no_cambia_solo", area:"interfaz", n:"El 3D lento no se cambia solo a 2D: lo ofrece (y si falla, avisa)",
    arreglo:"js/arco-gl.js ofrecerAliviar3D() en el vigilante de arcoGLMontar · js/cancha3d.js vigilar() + aviso en el catch de cuadro()",
    fn:function(){
      const f=[], src=(n)=>{ const fn=window[n]; return typeof fn==="function"?(typeof _docFuente==="function"?_docFuente(fn):String(fn)):""; };
      if(typeof ofrecerAliviar3D!=="function") return _dmal("falta ofrecerAliviar3D(): el 3D se apagaría solo");
      const ag=src("arcoGLMontar").replace(/\s+/g," ");
      if(/\{ ?_glApagarPorLento\(est\); ?return; ?\}/.test(ag)) f.push("el balón parado 3D se apaga solo cuando va lento (sin preguntar)");
      if(ag&&!/ofrecerAliviar3D/.test(ag)) f.push("el balón parado 3D no ofrece pasar al dibujo");
      const c3=["montarCancha3D","_c3dCuadro","_c3dVigilar"].map(src).join("\n");   /* 7.9126 · el 3D se partió en funciones */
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

/* 7.9125 · "Apoyar a todos dice siempre 0 lo sintieron": el conteo tiene que salir de lo que de verdad cambió */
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
        /* 7.9127 · lo que el autor ve de verdad: pretemporada (nadie jugó un minuto), moral normal, plantel real */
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

/* 7.9125 · "el patrimonio desapareció de Vida": se ve el panel, el resumen de arriba lo dice, y el salto "Ir a" no lo
   deja escondido bajo la barra fija. (vida_patrimonio revisa la plata; esto revisa que se VEA.) */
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

/* 7.9125 · "Quilín sale con Colchagua": la carta del Consejo de Presidentes / reparto de la TV se colaba a la Segunda
   (y a la AFA y a 1925) porque los eventos generados (data-proc.js) no pasaban por decisionCabeEnClub. */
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

/* 7.9126 · cancha 3D reconstruida: el remate tiene física (bajo el travesaño y entre los palos si va al arco; al lado o
   por arriba si no, con saque de arco), el arquero se tira y la retiene, la escena se REUSA entre repintados (antes se
   rearmaba entera en cada gol/entretiempo: un tirón cada vez) y dibuja barato (todo instanciado). */
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"cancha3d_fisica_rinde", area:"interfaz", n:"Cancha 3D: remates con física, arquero que ataja y escena que se reusa y dibuja barato",
    arreglo:"js/cancha.js _cvDecidir/_cvJuego (zFin, afuera, saque, atajada) · js/cancha3d.js montarCancha3D (reuso), _c3dPiezas (instanciado), _c3dSincronizar (arquero)",
    fn:function(){
      const f=[], det=[];
      if(typeof _cvNuevoEstado!=="function"||typeof _cvDecidir!=="function") return _dmal("falta la simulación de cancha.js");
      /* 1) física del remate, sobre una simulación aparte */
      let al=0, afu=0, malosAl=0, malosAf=0, saque=0, retenida=0, rapidos=0;
      for(let n=0;n<160;n++){
        const st=_cvNuevoEstado(null), del=st.jug.findIndex(p=>p.mio&&p.rol==="fwd");
        st.jug[del].x=0.86; st.jug[del].y=0.5; st.own=del; st.ball.x=0.87; st.ball.y=0.5;
        /* 7.9150 · nadie remata por su cuenta: el remate es una ORDEN del motor (cvOrdenar) con su resultado */
        if(typeof cvOrdenar==="function") cvOrdenar(st,Math.random()<0.4?"afuera":"atajada",true,{});
        _cvDecidir(st,null);
        const q=st.pase; if(!q||!q.tiro){ f.push("forzando un remate no sale tiro"); break; }
        const altoM=(q.zFin||0)*11, ladoM=Math.abs(q.y1-0.5)*68;
        if(q.afuera){ afu++; if(altoM<=2.44&&ladoM<=3.66) malosAf++; }
        else { al++; if(altoM>2.3||ladoM>3.66) malosAl++; }
        if(q.dur<0.4) rapidos++;
        for(let i=0;i<120&&(st.pase||st.saque);i++) _cvStep(null,0.02,st);
        if(q.afuera&&(st.ultimaSalida==="arco"||st.ultimaSalida==="corner")) saque++;   /* 7.9127 · con física: saque de arco o córner */
        if(!q.afuera&&(st.ultimoRemate==="atajada"||st.ultimoRemate==="rechazo"||(st.own>=0&&st.jug[st.own].rol==="gk"))) retenida++;
      }
      if(rapidos) f.push(rapidos+" remate(s) llegan en menos de 0,4 s: el arquero no alcanza ni a moverse");
      if(malosAl) f.push(malosAl+" remate(s) «al arco» van por arriba del travesaño o fuera de los palos");
      if(malosAf) f.push(malosAf+" remate(s) «afuera» entran por el arco (no van ni al lado ni por arriba)");
      if(afu&&saque<afu*0.9) f.push("después de un remate afuera no hay saque de arco ("+saque+" de "+afu+")");
      if(al&&retenida<al*0.9) f.push("el arquero no ataja ni rechaza los tiros al arco ("+retenida+" de "+al+")");
      det.push(al+" al arco · "+afu+" afuera · "+saque+" saques de arco");
      /* 2) la escena 3D (solo si hay WebGL y three.js cargado) */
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
            /* arquero: se tira con el remate y la retiene */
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
          /* deja el partido en vivo como estaba: su escena 3D y su simulación (el doctor puede correr en medio de un partido) */
          if(C3D.est!==prevEst) detenerCancha3D();
          host.remove(); _cvSt=stPrev; C3D.est=prevEst;
          if(prevEst&&prevEst.canvas.isConnected&&!prevEst.raf){ prevEst.ultT=performance.now(); prevEst.raf=requestAnimationFrame(t=>_c3dCuadro(prevEst,t)); }
        }
      } else det.push("sin WebGL o three.js acá: solo se revisó la simulación");
      return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det.join(" · "));
    }});
}

/* 7.9126 · balón parado estilo Score Hero: en PC se MANTIENE Espacio para cargar la barra y al soltar se patea con esa
   potencia (antes Espacio pateaba al tiro con la potencia del botón); en el celu la potencia es la velocidad del dedo. */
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

/* 7.9127 · "faltan equipos en las tablas": en la Segunda (y Argentina/2006) tus partidos traen fase y la tabla los
   descartaba: tu club salía sin forma ni resultados en su ficha. Cada club de la liga del jugador tiene que tener su
   forma si ya jugó. */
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

/* 7.9127 · física realista de la pelota (pedido del autor: "física, gravedad y toques realistas"). Juega 2 minutos de
   la simulación de la cancha en una copia aparte y mide: nadie corre a más de ~9,8 m/s, la pelota no se teletransporta
   ni pasa de ~36 m/s, pica cuando cae, nunca queda muerta sin que nadie la vaya a buscar, y no hay números rotos. */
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
    arreglo:"js/cancha.js CV_FIS, _cvFisicaPelota, _cvPasar (patada raso/elevada), _cvControlar, _cvSalida/_cvReanudar, _cvMover (m/s), con dueño: tope 12 m/s al traer la pelota",
    fn:function(){
      if(typeof _cvNuevoEstado!=="function"||typeof _cvStep!=="function") return _dmal("falta la simulación de cancha.js");
      const m=devFisicaCancha(360), f=[];   /* 6 min: con 2 el arquero que chupaba la pelota salía 1 de cada 3 veces */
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
/* 7.9127 · balón parado dentro de la cancha 3D (bp3d.js): mismas probabilidades que el minijuego de siempre,
   mira bien orientada, barrera física con la misma parábola que se ve, y un repintado no abre la jugada dos veces */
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
    /* tiro libre de frente a 20 m: rasante contra la barrera vs por arriba de ella */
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
      /* 7.9129 · todo reanudarPronto de _bpCerrar tiene que estar DESPUÉS del "si no es la tanda" (onRes) */
      if(typeof _bpCerrar==="function"){ const sc=String(_bpCerrar), iT=sc.indexOf('onRes!=="function"){'), iR=sc.indexOf("reanudarPronto");
        if(iT<0||iR<0||iR<iT) f.push("_bpCerrar reanuda el partido también en la tanda: se patean dos penales seguidos"); }
      if(typeof pasoEnVivo==="function"&&String(pasoEnVivo).indexOf("BP3D.activo")<0) f.push("pasoEnVivo no espera al balón parado 3D: el reloj corre mientras pateas");
      /* la mira: lo que ves a la izquierda es la izquierda del arco de siempre */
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
/* 7.9128 · "que si la pelota los toca haya movimiento": la simulación dispara acciones (patear, controlar con pie/muslo/
   pecho, cabecear, dividida, quite) en cantidades de fútbol de verdad, y la cámara 3D tiene un gesto para cada una */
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
      /* 7.9130 · 18 minutos de muestra (con 6 el azar daba 2 cabezazos de vez en cuando: falla sin bug) */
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
  /* 7.9128 · la potencia es una línea que va y viene: verde bien, roja muy fuerte; el buen pateador la tiene más lenta */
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
/* 7.9129 · "cuidar el bug de que siempre salga afuera" (córner) y "la jugada termina cuando la sacan de ahí" */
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
      let m=devBp3dJugadaSigue(50); if(!m.gol) m=devBp3dJugadaSigue(250);   /* 7.9155 · es azar: 1 de cada 50 corridas salía sin ningún gol en 200 y el doctor acusaba en falso */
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
/* 7.9129 · "repeticiones buenas, darle tiempo; si es gol, nomás repetición; tener 3 cámaras" */
function devRepeticionSintetica(conGol){
  /* graba 6 s de una jugada inventada (la pelota corre hacia el arco y, si conGol, entra) con la grabadora de verdad */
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
      /* 7.9130 · cambiar de cuerpo (maniquí ↔ clásicos) borra la grabación: si pasa durante la repetición, la cancha se caía */
      if(typeof _c3dSacarModelo==="function"&&!/est\.rep\)\s*_c3dRepFin/.test(String(_c3dSacarModelo))) f.push("sacar el maniquí en medio de la repetición borra la grabación y la cancha 3D se cae al 2D");
      if(!/if\(!est\.grab\|\|!est\.grab\.buf\)/.test(sp)) f.push("la repetición no se protege si le falta la grabación (se cae la cancha 3D)");
      const txt=conGol?(conGol.plan.map(c=>c.n+" ×"+c.vel).join(" · ")+" · "+conGol.total.toFixed(1)+" s"):"";
      return f.length?_dmal(f.length+" problema(s)",f.concat(txt?[txt]:[])):_dok(txt);
    }});
}
/* 7.9129 · "que los esqueletos sean más smooth, todavía hay robotismo" */
function devSuavidadCarrera(){
  const o=_c3dGestoVacio(), prev=_c3dGestoVacio(), campos=g=>[g.lift,g.pitch,g.twist,g.pelvis||0].concat(g.legs.map(l=>[l.t,l.k,l.a,l.p]).flat(),g.arms.map(a=>[a.s,a.a,a.e]).flat());
  let salto=0, dondeV=0, contra=0, n=0;
  for(const fase of [0,0.7,1.6,2.5,3.3,4.4,5.5]){
    let primero=true;
    for(let v=0;v<=9.0001;v+=0.05){ _c3dCarrera(_c3dCopia(o,C3D_QUIETO),v,fase,0,0);
      if(!primero){ const a=campos(o), b=campos(prev); for(let k=0;k<a.length;k++){ const d=Math.abs(a[k]-b[k]); if(d>salto){ salto=d; dondeV=v; } } }
      _c3dCopia(prev,o); primero=false; }
  }
  /* brazos contra piernas: con la pierna derecha adelante (t<0) el brazo derecho va atrás (s>0) */
  for(let f=0;f<Math.PI*2;f+=0.05){ _c3dCarrera(_c3dCopia(o,C3D_QUIETO),6,f,0,0); const L=o.legs[0].t, A=o.arms[0].s-0.05;
    if(Math.abs(L)>0.15&&Math.abs(A)>0.15){ n++; if(L*A<0) contra++; } }
  return {salto:salto, dondeV:dondeV, contra:n?contra/n:0};
}
function devInercia(){
  /* un jugador quieto sale a buscar un punto a 30 m; después, lanzado a 7 m/s, le piden darse vuelta */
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
/* 7.9134 · "¿meto lo de la UAL2? Sí por favor, hazlo con la barrida y el arquero": barridas de verdad en las entradas y el
   arquero que se para con la animación y sale CON LA MANO */
function devBarridas(seg){
  const st=_cvNuevoEstado(null), dt=1/30, o=_cvAccion; let entradas=0, barridas=0, lanzas=0;
  _cvAccion=function(p,tipo,dur,extra){ if(tipo==="entrada"){ entradas++; if(extra&&extra.barrida) barridas++; } if(tipo==="lanza") lanzas++; return o.apply(this,arguments); };
  try{ for(let i=0;i<Math.round((seg||360)/dt);i++) _cvStep(null,dt,st); } finally { _cvAccion=o; }
  return {entradas:entradas, barridas:barridas, lanzas:lanzas};
}
function devLanzamiento(){
  /* el arquero propio con la pelota en las manos y un compañero a 20 m: tiene que salir con la mano, en el latigazo */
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
      const f=[], s=devBarridas(1080), L=devLanzamiento();   /* 18 min: ~15 entradas (con 6 min, 0 barridas en 5 pasaba 1 de cada 13 veces) */
      /* 7.9139 · con ~19 entradas y 4 de cada 10 barridas, pasar del 70 % sale por puro azar ~1 de cada 300 veces (pasó en una
         partida de Trasandino: 14/19; medido: 38,5 % en 60 corridas, ninguna sobre 70 %). Si se ve alto, se mide 36 min más
         antes de acusar (con ~55 entradas, pasar del 60 % por azar es ~1 en 2.000) */
      if(s.entradas&&s.barridas/s.entradas>0.55) for(let k=0;k<2;k++){ const t=devBarridas(1080); s.entradas+=t.entradas; s.barridas+=t.barridas; s.lanzas+=t.lanzas; s.min=(s.min||18)+18; }
      if(s.barridas<1) f.push("en 18 minutos no hubo ninguna barrida ("+s.entradas+" entradas de pie)");
      /* el umbral: con 4 de cada 10 se miden 38 %; con 8 de cada 10, 67 % (el que se barre queda en el suelo y entra menos) */
      if(s.entradas&&s.barridas/s.entradas>0.6) f.push("casi todas las entradas son barridas ("+s.barridas+"/"+s.entradas+"): parece rugby");
      if(!L.lanza) f.push("el arquero con la pelota en las manos y un compañero a 20 m no sale con la mano");
      else { if(L.z0<1.5) f.push("el lanzamiento no sale de la mano (sale a "+L.z0.toFixed(2)+" m)");
        if(L.accTipo!=="lanza"||L.accT<0.4) f.push("la pelota sale antes del latigazo (el gesto va en "+(L.accT||0).toFixed(2)+" s)"); }
      /* la barrida y el pararse, en tramos que siguen (sin saltos de animación) */
      const b1=_c3dClipAccion({tipo:"entrada",barrida:true},0.3), b2=_c3dClipAccion({tipo:"entrada",barrida:true},0.6), b3=_c3dClipAccion({tipo:"entrada",barrida:true},0.8);
      if(!(b1&&b1.n==="Slide_Start"&&b2.n==="Slide_Loop"&&b3.n==="Slide_Exit")) f.push("la barrida no va tirarse → deslizar → pararse");
      if(_c3dClipAccion({tipo:"entrada"},0.5)) f.push("la entrada de pie usa la animación de barrida");
      const gk={rol:"gk",_ang:0}; cvEstiradaIniciar(gk,1,0.6); gk._diveT=CV_ESTIRADA.carga+CV_ESTIRADA.vuelo+CV_ESTIRADA.suelo+0.4*CV_ESTIRADA.levanta;
      const og=_c3dEstirada(_c3dCopia(_c3dGestoVacio(),C3D_QUIETO),gk,cvEstiradaFase(gk),0,false);
      if(og.clipN!=="LayToIdle"||!(og.clipW>0.9)) f.push("el arquero no se para con la animación LayToIdle");
      if(!(C3D_FJ>=32)||!/clipN/.test(String(_c3dGrabarJugM))||!/M3D_CLIPS\[/.test(String(_c3dRepPintar))) f.push("la repetición no graba la barrida ni el arquero (C3D_FJ, _c3dGrabarJugM, _c3dRepPintar)");
      /* con el maniquí: las animaciones están y mueven la cadera de verdad */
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
/* 7.9133 · "armar la historia de los clubes: de Deportes Rengo ni idea, la idea es al menos aprender; que sus capítulos no
   sean siempre los mismos" → la historia real (js/data-historia-clubes.js) llega a la pantalla y sus arcos están bien hechos */
const DEV_GRUPOS_ARCO=["directorio","socios","hinchada","camarin","tecnico","prensa","anfp","sponsors","comunidad"];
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
      /* 7.9141 · una acusación (denuncia, desvío de plata, venta del cupo) no lleva el nombre de una persona real: basta con el
         cargo ("el gerente de entonces"). Integridad: el juego no señala a nadie con nombre y apellido */
      if(/denunci|malvers|fraude|desv[ií]o|vendi[óo] el cupo|fines personales/i.test(h.txt||"")&&/\b(?!Deportes|Club|Tercera|Segunda|Primera|Universidad|San|Santa)[A-ZÁÉÍÓÚ][a-záéíóúñ]+ [A-ZÁÉÍÓÚ][a-záéíóúñ]{2,}\b/.test(h.txt||"")) r.f.push(id+": el hito "+h.anio+" acusa a alguien con nombre y apellido");
    });
    /* que llegue a la pantalla de Historia (la línea pasa por un filtro de textos ajenos) */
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
/* 7.9132 · "el arquero que se tira antes y queda flotando, no sirve": la estirada con la pose de verdad, cuadro a cuadro */
function devEstiradaArquero(durTiro){
  const p={rol:"gk",_ang:0}, o=_c3dGestoVacio(), dt=1/120, ini=cvEstiradaInicio(durTiro,0.16);
  let t=0, tirado=false, flota=0, alLlegar=null, minSuelo=9, baja=0, ult=null, maxCad=0, fin=null;
  for(let k=0;k<1500;k++){
    if(!tirado&&t>=ini){ cvEstiradaIniciar(p,1,0.6); tirado=true; } else if(tirado) cvEstiradaPaso(p,dt);
    const F=cvEstiradaFase(p);
    if(tirado&&!F){ fin=t; break; }
    if(F){ _c3dEstirada(_c3dCopia(o,C3D_QUIETO),p,F,0,false); const cad=o.lift+C3D_ESTIRADA.cadera, giro=Math.abs(o.roll);
      if(giro>1.0&&cad>0.6) flota+=dt;                              /* acostado y con la cadera alta = flotando */
      if(alLlegar==null&&t>=durTiro) alLlegar={f:F.f,u:F.u};
      if(F.f==="suelo") minSuelo=Math.min(minSuelo,cad);
      if(F.f==="levanta"){ if(ult!=null&&cad<ult-1e-6) baja++; ult=cad; maxCad=Math.max(maxCad,cad); } }
    t+=dt;
  }
  return {ini:ini, flota:flota, alLlegar:alLlegar, minSuelo:minSuelo, baja:baja, maxCad:maxCad, fin:fin, dive:p._dive, diveT:p._diveT};
}
/* en la simulación de verdad: cuándo se tira el arquero en cada remate que le va al arco */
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
/* 7.9132 · "cuando pausas, que obvio la cancha también esté pausada, porque siguen jugando xd" + "si no eliges, que no pase
   nada": se juega la simulación de verdad con pausa, con una pregunta abierta y sin nada, y se mira si se mueve */
function devCanchaPausa(){
  const f=[], st0=(typeof _cvSt!=="undefined")?_cvSt:null, pa0=PAUSADO, mo0=MOMENTO_OPS, st=_cvNuevoEstado(null);
  const foto=()=>[st.ball.x,st.ball.y,st.ball.z||0].concat(st.jug.map(p=>p.x+p.y*7)).map(v=>v.toFixed(5)).join(",");
  const pasos=(n)=>{ for(let i=0;i<n;i++) cvPasoVisible(null,1/30); };
  try{ _cvSt=st; PAUSADO=false; MOMENTO_OPS=[]; pasos(90);   /* que arranque el juego */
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
/* 7.9130 · "que los esqueletos sean más smooth, más suaves, realistas" + "si descargas modelos, sería genial (PES 2006)" */
function devManiquiSuma(){ let peor=0, donde=0;
  for(let v=0;v<=9.5;v+=0.1){ const s=Object.keys(MODELO3D.pesos).reduce((a,k)=>a+_m3dPeso(k,v),0); if(Math.abs(s-1)>peor){ peor=Math.abs(s-1); donde=v; } }
  return {peor:peor, donde:donde}; }
/* 7.9131 · integridad del crédito del maniquí: nombra a Quaternius y la licencia, y no inventa "captura de movimiento"
   (la fuente, quaternius.com, solo dice CC0 y hecho en Blender). Devuelve los problemas; pinta Ajustes en una caja aparte */
function devManiquiCredito(){
  const f=[], C=(typeof MODELO3D_CREDITO==="string")?MODELO3D_CREDITO:"";
  if(!/Quaternius/.test(C)||!/CC0/.test(C)) f.push("el crédito del maniquí no nombra a Quaternius y la licencia CC0");
  const inventa=/captur|mocap|personas reales/i;
  if(inventa.test(C)) f.push("el crédito dice que las animaciones son capturadas de personas: la fuente (quaternius.com) no lo dice");
  if(typeof vistaAjustes!=="function"||typeof E==="undefined"||!E||typeof clonarPartida!=="function") return f;
  const caja=document.createElement("div"), snap=clonarPartida(E); caja.style.cssText="position:absolute;left:-9999px;width:400px;visibility:hidden"; document.body.appendChild(caja);
  try{ if(!E.config) E.config={}; E.config.cancha3d=true; vistaAjustes(caja);
    const t=caja.textContent||"", i=t.indexOf("Jugadores 3D");
    if(i>=0){ const sec=t.slice(i,i+700);   /* sin WebGL no se muestra la sección: no hay nada que revisar */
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
      /* el sombreador de colores tiene que engancharse al de three (si three cambia, los colores se pierden sin avisar) */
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
      /* los gestos mueven bien: muslo derecho adelante → el pie derecho va adelante; pecho → las manos se abren */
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
/* 7.9139 · "las caras TIENEN QUE SER MODELOS realistas libres tipo PES 2006": el jugador realista (Quaternius, CC0) */
async function devJugadorRealista(){
  const f=[], det=[];
  if(typeof modelo3dCargarReal!=="function"||typeof MODELO3D_REAL==="undefined") return {f:["falta el jugador realista (modelo3d.js modelo3dCargarReal)"],det:det};
  const C=(typeof MODELO3D_REAL_CREDITO==="string")?MODELO3D_REAL_CREDITO:"";
  if(!/Quaternius/.test(C)||!/CC0/.test(C)) f.push("el crédito del realista no nombra a Quaternius y la licencia CC0");
  if(/captur|mocap|escane|personas reales|jugadores reales/i.test(C)) f.push("el crédito del realista promete algo que la fuente no dice (captura, escaneo o caras de jugadores reales)");
  if(typeof c3dQuiereReal!=="function") f.push("la cancha 3D no sabe pedir el realista (cancha3d.js c3dQuiereReal)");
  if(typeof cargarThree==="function"&&typeof THREE==="undefined"){ try{ await cargarThree(); }catch(e){} }
  if(typeof THREE==="undefined") return {f:f,det:["sin three.js en este navegador: se prueba en test/cancha3d"]};
  /* el sombreador: piel con textura, uniforme encima, peinados que se esconden (si three cambia, se pierde sin avisar) */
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
  /* las animaciones redirigidas al esqueleto: quieto, de pie (pies en el suelo, cabeza arriba) y la patada lleva el pie adelante */
  const I=modelo3dInstancia(modelo3dMaterial(null,D),D), pos=n=>I.H[n].getWorldPosition(new THREE.Vector3());
  I.pesoLoco=1; modelo3dAndar(I,0,0); I.raiz.updateMatrixWorld(true);
  const cab=pos("Head"), pi=pos("foot_l"), pd=pos("foot_r");
  if(!(cab.y>1.45&&cab.y<1.95)) f.push("quieto, la cabeza del realista queda a "+cab.y.toFixed(2)+" m (las animaciones no calzan con su esqueleto)");
  if(!(Math.max(pi.y,pd.y)<0.25&&Math.min(pi.y,pd.y)>-0.08)) f.push("quieto, los pies del realista no pisan el suelo ("+pi.y.toFixed(2)+" / "+pd.y.toFixed(2)+" m)");
  if(Math.abs(cab.x-(pi.x+pd.x)/2)>0.25||Math.abs(cab.z-(pi.z+pd.z)/2)>0.3) f.push("quieto, el realista queda inclinado (la cabeza no está sobre los pies)");
  /* la misma pose que el maniquí: cada hueso gira DESDE SU REPOSO lo mismo que en el maniquí. Copiar las rotaciones crudas
     del maniquí (otra pose de reposo) deja el cuerpo torcido respecto de cómo está esculpido */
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
  /* 7.9140 · cada uno con su cuerpo: la estatura escala la figura entera (la cabeza sube) y vuelve; los ojos de color llegan */
  if(typeof modelo3dCuerpo!=="function") f.push("todos los realistas miden lo mismo (falta modelo3dCuerpo)");
  else { I.pesoLoco=1; modelo3dAndar(I,0,0); modelo3dCuerpo(I,{talla:1.06,cabeza:1.04,grosor:1.06}); I.raiz.updateMatrixWorld(true); const alta=pos("Head").y;
    modelo3dCuerpo(I,{talla:0.94}); I.raiz.updateMatrixWorld(true); const baja=pos("Head").y; modelo3dCuerpo(I,{}); I.raiz.updateMatrixWorld(true);
    if(!(alta-baja>0.12)) f.push("la estatura no cambia la figura ("+(alta-baja).toFixed(2)+" m entre el más alto y el más bajo)");
    if(Math.abs(pos("Head").y-cab.y)>0.01) f.push("después de cambiar la estatura no vuelve a la normal");
    det.push("estaturas: cabeza "+baja.toFixed(2)+"–"+alta.toFixed(2)+" m"); }
  if(typeof _cvLook==="function"){ const tal=[], ojo=[0,0,0]; for(let i=0;i<22;i++){ const L=_cvLook({},i); tal.push(L.talla||1); ojo[L.ojos||0]++; }
    if(Math.max(...tal)-Math.min(...tal)<0.05) f.push("los 22 de la cancha tienen casi la misma estatura");
    if(!ojo[0]||ojo[0]<ojo[1]+ojo[2]) f.push("los ojos café no son la mayoría ("+ojo.join("/")+")"); }
  /* pintar: el tono de piel llega al sombreador, el pelado no muestra peinado y el arquero lleva guantes */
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
/* 7.9135 · el estadio 3D sale del partido: tamaño por aforo, gente de la taquilla, hora, sin techos flotando */
function devEstadio3D(){
  const f=[], det=[];
  if(typeof c3dPlanEstadio!=="function") return {f:["falta estadio3d.js (c3dPlanEstadio)"],det:det};
  const visita=id=>c3dPlanEstadio({part:{local:false,rivalId:id,tipo:"liga"}});
  const con=p=>E3D_LADOS.filter(id=>p.lados[id].tipo>0).length;
  /* 1) tamaño real: el grande es una olla con techo, el chico no tiene cuatro tribunas techadas */
  const grandes=Object.keys(CLUB_POR_ID||{}).filter(id=>(CLUB_POR_ID[id].aforo||0)>=30000);
  const chicos=Object.keys(CLUB_POR_ID||{}).filter(id=>id!==E.club&&(CLUB_POR_ID[id].aforo||99999)<4500);
  grandes.slice(0,3).forEach(id=>{ if(id===E.club) return; const p=visita(id);
    /* 7.9154 · si el estadio tiene su ficha (data-estadios3d.js) manda la ficha: el Monumental es una olla sin techo */
    if(!p.olla||con(p)<4||(!p.ficha&&!E3D_LADOS.some(l=>p.lados[l].techo))) f.push(id+" ("+p.aforo+") no sale como olla"+(p.ficha?"":" con techo")+": "+p.tamano); });
  chicos.slice(0,3).forEach(id=>{ const p=visita(id);
    if(con(p)>=4&&E3D_LADOS.every(l=>p.lados[l].techo)) f.push(id+" ("+p.aforo+") sale con cuatro tribunas techadas: un estadio chico no es así"); });
  /* 2) de local, la gente es la de la taquilla (el mismo "Fueron X personas") y los precios se ven en la galería */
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
  /* 3) la hora del partido */
  [["15:00","dia"],["18:00","tarde"],["21:00","noche"],[null,"noche"]].forEach(h=>{ const a=_e3Ambiente({hora:h[0]}); if(a!==h[1]) f.push("a las "+(h[0]||"(sin hora)")+" el estadio sale de "+a+" (debería ser "+h[1]+")"); });
  /* 4) lo que se armó en la escena (si hay 3D): techos con pilares hasta el suelo y pocas llamadas de dibujo */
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
/* 7.9135 · bug de Vicente: gol y enseguida un córner/penal/tiro libre → la jugada pisaba la repetición (y la agrandaba) */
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
      const W=window, e0=C3D.est, bj=W.bp3dJugar, bd=W.bp3dDisponible, pa=(typeof P_ACTUAL!=="undefined")?P_ACTUAL:null;   /* reemplazos temporales (no envoltorios) */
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
/* 7.9135 · bug de Vicente: Syntergia "deja de funcionar y te pide atender algo" (una crisis la frenaba hasta fin de temporada) */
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
/* 7.9136 · simular hasta el partido que elijas + la casilla de las crisis (pedido del autor) */
function devSimHasta(){
  const f=[], det=[];
  if(typeof avanzarRapido!=="function"||typeof simCrisisFreno!=="function") return {f:["falta la simulación con opciones (ui.js simCrisisFreno)"],det:det};
  const W=window, snap=(typeof clonarPartida==="function")?clonarPartida(E):null, ca=W.crisisActiva, gu=W.guardar;
  if(!snap) return {f:[],det:["sin clonarPartida acá"]};
  try{
    W.guardar=function(){}; E._bulkSim=true;
    /* 1) hasta un partido: se para justo antes y ese queda sin jugar */
    const pend=(E.calendario||[]).slice(E.idx||0).filter(x=>x&&!x.jugado);
    if(pend.length>3){
      const meta=pend[3], r=avanzarRapido(false,{hasta:meta,delegarCrisis:true});
      if(proximoPartido()!==meta) f.push("«simular hasta» no se paró en el partido elegido (quedó en "+(proximoPartido()?simEtiquetaPartido(proximoPartido()):"ninguno")+")");
      if(meta.jugado) f.push("«simular hasta» jugó el partido que elegiste: ese lo juegas tú");
      if(!/elegiste/.test(r.freno||"")) f.push("al llegar al partido elegido no dice por qué se paró");
      det.push("hasta el 4.º partido: "+r.partidos+" simulados");
    }
    /* 2) con una crisis: sin la casilla se para y la ofrece; con la casilla la delega y sigue */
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
/* 7.9136 · las estrellas de la temporada (3 grandes + 5 chicas, juego maestro, puntaje) */
function devEstrellas(){
  const f=[], det=[];
  if(typeof estrellasTemporada!=="function") return {f:["falta estrellas.js"],det:det};
  const snap=(typeof clonarPartida==="function")?clonarPartida(E):null; if(!snap) return {f:[],det:["sin clonarPartida acá"]};
  try{
    /* 1) ganarlo todo enciende las 3 grandes sí o sí (aunque la caja esté en rojo) */
    const copas={}; (E.calendario||[]).forEach(p=>{ if(p&&p.tipo==="copa"&&p.torneo) copas[p.torneo]=true; });
    E.titulos=(E.titulos||[]).filter(t=>String(t).indexOf(E.anio+" · ")!==0).concat([E.anio+" · Campeón de la Primera División"],Object.keys(copas).map(c=>E.anio+" · "+c));
    E.plata=-500;
    const todo=estrellasTemporada({campeon:true,copa:true,ev:{nivel:"excelente"}});
    if(!todo.ganoTodo) f.push("ganando la liga y todas las copas ("+Object.keys(copas).length+") no cuenta como «ganó todo»");
    if(todo.nGrandes!==3) f.push("ganándolo todo no se prenden las 3 estrellas grandes ("+todo.nGrandes+")");
    /* 2) sin título, sin meta y con la caja en rojo: ninguna grande */
    E.titulos=(E.titulos||[]).filter(t=>String(t).indexOf(E.anio+" · ")!==0);
    const malo=estrellasTemporada({campeon:false,copa:false,ev:{nivel:"fallido"}});
    if(malo.nGrandes!==0) f.push("una temporada sin título, sin meta y con la caja en rojo saca "+malo.nGrandes+" estrella(s) grande(s)");
    /* 3) el juego maestro pide ganarlo todo Y las 8 estrellas; el puntaje es la fórmula a la vista */
    if(malo.maestro) f.push("hay juego maestro sin ganar nada");
    const P=ESTRELLAS_PUNTAJE;
    [todo,malo].forEach(r=>{ const esp=r.nGrandes*P.grande+r.nChicas*P.chica+r.titulos*P.titulo+(r.maestro?P.maestro:0); if(r.puntaje!==esp) f.push("el puntaje ("+r.puntaje+") no calza con la fórmula ("+esp+")"); });
    if(todo.maestro&&todo.nChicas<5) f.push("juego maestro con "+todo.nChicas+" estrellas chicas");
    /* 4) las 8 estrellas sin ganarlo todo: temporada perfecta, pero NO juego maestro */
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
  /* 4) que se anoten solas: la foto del inicio y el paso de año */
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
/* 7.9137 · PLOP! que entiende el tema, respuestas que llegan de a poco y posts sin los botones viejos (pedido del autor) */
function devPlopEntiende(){
  const f=[], det=[];
  if(typeof plopTema!=="function") return {f:["falta plop-vivo.js (plopTema)"],det:det};
  /* 1) reconoce el tema de lo que publicas */
  const casos=[["Hoy murió un ex jugador del club. Mis condolencias a su familia","luto"],["No a la violencia en los estadios. Vengan en familia","violencia"],
    ["El árbitro nos robó el partido, penal no cobrado","arbitro"],["Bienvenido a nuestro nuevo refuerzo","refuerzo"],["Ganamos y la gente lo disfrutó","triunfo"],
    ["Perdimos, duele, pero nos vamos a levantar","derrota"],["Pido perdón por lo que dije ayer","disculpas"],["Fuerza crack, pronta recuperación de tu lesión","lesion"],
    ["Los cabros de la cantera están listos","cantera"],["¿Qué once ponen ustedes?","pregunta"]];
  let bien=0; casos.forEach(c=>{ const t=plopTema(c[0]); if(t===c[1]) bien++; else f.push("«"+c[0].slice(0,40)+"…» lo lee como "+(t||"nada")+" (es "+c[1]+")"); });
  det.push(bien+"/"+casos.length+" temas reconocidos");
  /* 2) el banco: cada tema con respuestas suficientes y sin trolls en lo serio */
  if(typeof PLOP_BANCO==="undefined") f.push("falta el banco de respuestas (js/data-plop-banco.js)");
  else { let n=0; PLOP_TEMAS.forEach(x=>{ const B=PLOP_BANCO[x[0]]; if(!B){ f.push("el banco no tiene el tema "+x[0]); return; }
      if((B.hincha||[]).length<6) f.push("tema "+x[0]+": solo "+(B.hincha||[]).length+" respuestas de hinchas");
      if(PLOP_SERIOS.indexOf(x[0])>=0&&((B.troll||[]).length||(B.rival||[]).length)) f.push("tema serio "+x[0]+" con trolls o rivales en el banco");
      Object.keys(B).forEach(k=>{ (B[k]||[]).forEach(s=>{ n++; if(String(s).length>130) f.push("respuesta larga en "+x[0]+"/"+k); }); }); });
    det.push(n+" respuestas en el banco"); }
  /* 3) un post de luto: la gente responde en serio, de a poco */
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
      /* 7.9138 · antes se probaba UN post y el troll colado (HANDLES_HINCHA trae @cuenta_troll) salía 1 de cada ~5 corridas:
         ahora se prueban 40 posts de luto seguidos (con 10 todavía se escapaba 1 de cada 4) */
      const esTroll=a=>/troll|rival|del_otro_lado|humo/.test(a)||(typeof PLOP_TROLLS!=="undefined"&&PLOP_TROLLS.indexOf(a)>=0);
      let colado=(t.hilo||[]).find(h=>esTroll(h.autor));
      for(let k=0;k<40&&!colado;k++){ const u={id:"doctor_luto"+k,autor:"@club",texto:"Falleció un histórico del club. Nuestras condolencias a su familia.",hilo:[],replies:0,tipo:"club"};
        E.timeline.unshift(u); responderHilo(u,u.texto); plopLlegaRespuestas(Date.now()+120000); colado=(u.hilo||[]).find(h=>esTroll(h.autor)); }
      if(colado) f.push("a un post de luto le contestan trolls o rivales ("+colado.autor+": «"+String(colado.texto).slice(0,40)+"»)");
      det.push("luto: "+(t.hilo||[]).length+" respuestas en serio");
    } catch(e){ f.push("explotó: "+e.message); }
    finally{ E=snap; }
  }
  /* 4) un post pintado en vivo dentro de PLOP! sale con el estilo 2009 (sin los 4 botones viejos encima) */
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
/* 7.9138 · la Copa Chile cambia con los años: historia real con fuente + modelos que cambian el sorteo y tu calendario */
function devCopaEpocas(){
  const f=[], det=[];
  if(typeof copaChileModelo!=="function") return {f:["falta copas-epocas.js"],det:det};
  /* 1) la historia real, con fuente */
  if(!/^https:\/\//.test(COPA_CHILE_FUENTE.url)||!COPA_CHILE_FUENTE.consultado) f.push("la historia de la Copa Chile no dice de dónde salió");
  if(COPA_CHILE_HISTORIA.length<40) f.push("la historia tiene solo "+COPA_CHILE_HISTORIA.length+" ediciones");
  if(COPA_CHILE_HISTORIA.some(h=>!h.formato)) f.push("hay ediciones sin formato");
  const snap=(typeof clonarPartida==="function")?clonarPartida(E):null; if(!snap) return {f:f,det:["sin clonarPartida acá"]};
  try{
    E.copaChile=null;
    /* 2) 2026 es el formato real; después cambia, pero nunca antes de 2 años y siempre igual para la misma partida */
    if(copaChileModeloId(2026)!=="clasica") f.push("2026 no es el formato real (Primera y B)");
    const seq=[]; for(let y=2027;y<=2066;y++) seq.push(copaChileModeloId(y));
    const otra=seq.slice(); E.copaChile=null; const seq2=[]; for(let y=2027;y<=2066;y++) seq2.push(copaChileModeloId(y));
    if(seq.join()!==seq2.join()) f.push("el modelo de cada año cambia si se vuelve a calcular (no es estable para la partida)");
    const distintos=new Set(seq).size; if(distintos<2) f.push("en 40 años la Copa Chile nunca cambió de formato");
    let run=1; for(let i=1;i<seq.length;i++){ if(seq[i]===seq[i-1]) run++; else { if(run<2&&i-run>0) f.push("un formato duró solo 1 año ("+(2026+i)+")"); run=1; } }
    det.push(distintos+" formatos en 40 años: "+[...new Set(seq)].map(id=>COPA_CHILE_MODELOS[id].n).join(" · "));
    /* 3) cada modelo arma el sorteo que dice (8 grupos de 4, sin repetidos, con el jugador adentro si su categoría juega) */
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
    /* 4) BUG viejo: el sorteo de un año sale IGUAL lo pida tu calendario (antes de cambiar de año) o el país (después) */
    E.copaChile={mod:{2026:"clasica"}}; E.anio=2049; const s1=JSON.stringify(mundoSorteoCopaChile(2050)); E.anio=2050; const s2=JSON.stringify(mundoSorteoCopaChile(2050));
    if(s1!==s2) f.push("el sorteo de la Copa Chile sale distinto según cuándo se pide: tu grupo no es el del país y tu llave nunca se arma");
    /* 5) los invitados existen para el resto del juego */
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
/* 7.9138 · el gol que decide el motor es el que se ve: lo hace el goleador, arranca donde está la pelota y cada tipo se ve como fue */
function devGolDelMotor(){
  const f=[], det=[];
  if(typeof _cvGuionGol!=="function"||typeof _cvNuevoEstado!=="function") return {f:["falta el gol con guion (cancha.js _cvGuionGol)"],det:det};
  const tipos=["jugada","cabeza","tiro libre","penal","autogol","rebote"], resumen=[];
  tipos.forEach(tipo=>{
    for(const lado of [1,-1]){
      const st=_cvNuevoEstado(null), J=st.jug;
      /* la pelota en un lugar cualquiera (no en el medio) */
      st.ball.x=0.35+Math.random()*0.3; st.ball.y=0.2+Math.random()*0.6; const b0={x:st.ball.x,y:st.ball.y};
      const noms=J.map((p,i)=>p.mio?("Jugador"+i):null), k=J.findIndex((p,i)=>p.mio&&p.rol==="mid");
      _cvArmarGol(st,lado,lado>0?"Jugador"+k:"Rival",30,{tipo:tipo,noms:noms});
      const s=st.seq, mio=lado>0;
      if(!s){ f.push(tipo+": no arma la jugada del gol"); continue; }
      /* 7.9138 · el reloj del partido espera mientras se cuenta el gol (_cvStep, tope 9 s): un gol eterno lo deja parado */
      if(s.dur>9.5) f.push(tipo+": la jugada del gol dura "+s.dur.toFixed(1)+" s (el reloj del partido espera; tope 9 s)");
      if(lado>0&&tipo!=="autogol"&&s.goleador!==k) f.push(tipo+": el que remata no es el goleador del motor ("+s.goleador+" en vez de "+k+")");
      if(tipo==="autogol"&&J[s.goleador]&&J[s.goleador].mio===mio) f.push("autogol: lo mete uno del equipo que festeja (debería desviarla un rival)");
      let salto=0, alturaMax=0, barrera=0, cercaRemate=null, prev={x:st.ball.x,y:st.ball.y}, minDist=9;
      const tRem=s.guion.K[s.guion.K.length-2].t;
      salto=Math.hypot((st.ball.x-b0.x)*105,(st.ball.y-b0.y)*68);
      for(let n=0;n<600&&st.seq;n++){
        _cvPasoGol(st,0.02);
        if(!st.seq) break;
        alturaMax=Math.max(alturaMax,(st.ball.z||0)*11);
        if(st.barrera) barrera=Math.max(barrera,J.filter(p=>p._barrera).length);
        if(Math.abs(st.seq.t-tRem)<0.03&&cercaRemate==null){ const g=J[s.goleador]; cercaRemate=g?Math.hypot((g.x-st.ball.x)*105,(g.y-st.ball.y)*68):99; }
        if(st.seq.t>tRem&&st.seq.t<st.seq.tGol){ const g=J[s.goleador]; if(g) minDist=Math.min(minDist,Math.hypot((g.x-st.ball.x)*105,(g.y-st.ball.y)*68)); }
        prev={x:st.ball.x,y:st.ball.y};
      }
      const gx=mio?1:0, dentro=(mio?prev.x>=0.999:prev.x<=0.001)&&Math.abs(prev.y-0.5)*68<3.66;
      if(salto>0.5) f.push(tipo+": la pelota se teletransporta al empezar ("+salto.toFixed(1)+" m)");
      if(!dentro) f.push(tipo+(lado>0?" (tuyo)":" (rival)")+": la pelota no termina adentro del arco");
      if(cercaRemate!=null&&cercaRemate>3.5&&tipo!=="penal"&&tipo!=="tiro libre") f.push(tipo+": el goleador está a "+cercaRemate.toFixed(1)+" m de la pelota cuando la remata");
      if(tipo==="cabeza"&&alturaMax<1.6) f.push("cabeza: el centro no sube (máx "+alturaMax.toFixed(1)+" m)");
      if(tipo==="tiro libre"&&barrera<3) f.push("tiro libre: no hay barrera ("+barrera+")");
      if(lado>0) resumen.push(tipo+" ok");
    }
  });
  det.push(resumen.join(" · "));
  /* desde el motor: el gol del partido arma la jugada con el nombre del goleador de tu once */
  if(typeof _cvStep==="function"&&typeof _cvNombres==="function"){
    const P={once:(E&&E.plantel||[]).slice(0,11),part:{local:true},gl:0,gv:0,golesDetalle:[],dom:[{v:0}]};
    const st=_cvNuevoEstado(P), noms=_cvNombres(P)||[], k=st.jug.findIndex((p,i)=>p.mio&&p.rol==="fwd");
    /* 7.9154 · dos con el mismo apellido, y el arquero con el apellido del goleador: el gol es del que dice el motor */
    const J2=[{mio:true,rol:"gk"},{mio:true,rol:"def"},{mio:true,rol:"fwd"},{mio:true,rol:"fwd"}], n2=["Pérez","Soto","Pérez","Paz"]; n2.completos=["Luis Pérez","Juan Soto","Iván Pérez","Leo Paz"];
    [["Iván Pérez",2],["Pérez",2],["Leo Paz",3],["Juan Soto",1]].forEach(q=>{ const v=_cvIdxGoleador(J2,q[0],n2); if(v!==q[1]) f.push("con apellidos repetidos, el gol de "+q[0]+" lo remata otro ("+v+" en vez de "+q[1]+")"); });
    if(k>=0&&noms[k]){ const quien=(noms.completos&&noms.completos[k])||noms[k]; P.golesDetalle.push({min:20,quien:quien,propio:true,tipo:"jugada"}); P.gl=1;
      _cvStep(P,0.02,st);
      /* _cvStep con estado propio no mira el marcador: se arma como lo haría el partido en vivo */
      if(!st.seq){ const mk={yo:1}; _cvArmarGol(st,1,quien,20,{tipo:"jugada",noms:noms}); }
      if(!st.seq||st.seq.goleador!==k) f.push("con el once de verdad, el gol no lo remata el goleador del motor");
      else det.push("gol de "+noms[k]+" rematado por "+noms[k]); }
  }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"gol_del_motor", area:"interfaz",
    n:"El gol que decide el motor es el que se ve: lo remata el goleador, arranca donde está la pelota y cada tipo (cabeza, tiro libre, penal, autogol, rebote) se ve como fue",
    arreglo:"js/cancha.js _cvGuionGol/_cvArmarGol/_cvPasoGol (st.seq.guion) · _cvStep pasa los nombres (_cvNombres)",
    fn:function(){ const r=devGolDelMotor(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}
/* 7.9146 · "las UI de escritorio están re bugeadas y no se pueden usar": las ventanas del escritorio Vista se VEN, se
   apilan bien, y el correo (Windows Mail) muestra lo que hay. Los tres bugs de 7.9145, cada uno con su chequeo:
   role=dialog + .window (7.css la escondía), la transición de "todo" (el z-index se animaba y la ventana nueva quedaba
   detrás) y la cabecera repetida adentro. Corre sobre la partida real: arma una ventana fuera de la pantalla y la saca. */
function devEscritorioVista(){
  const f=[], det=[];
  if(typeof vdCrear!=="function"||typeof VD==="undefined") return {f:["falta el escritorio Vista (js/escritorio-vista.js)"],det:det};
  if(typeof document==="undefined"||typeof getComputedStyle!=="function") return {f:f,det:["sin navegador"]};
  let w=null;
  try{
    w=vdCrear("correo"); if(!w) return {f:["vdCrear no arma la ventana del correo"],det:det};
    w.style.left="-6000px"; w.style.top="0px";
    w.classList.remove("vd-entra"); try{ w.getAnimations().forEach(a=>a.finish()); }catch(e){}   /* se mide quieta, no en plena animación de entrada */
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
/* 7.9147 · rendimiento del 3D: la malla LIVIANA de los jugadores (de lejos) y los bordes rectos del uniforme del maniquí.
   Medido en celular: 306.000 triángulos por cuadro con 22 maniquíes completos → 75.000 con la liviana. */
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
    /* un jugador: cambia de malla y de esqueleto, suelta los dedos, y vuelve; la patada mueve el pie igual en las dos */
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
    /* la regla: lejos liviana, cerca completa, y en el borde no parpadea */
    const est={m3d:[I], camGL:{position:new THREE.Vector3(0,1,0), fov:40}, canvas:{height:720}};
    const a=d=>{ est.camGL.position.set(0,0.9,d); _c3dLod(est); return I.lod; };
    I.raiz.position.set(0,0,0);
    if(a(40)!==true) f.push("a 40 m el "+nom+" va con la malla completa");
    if(a(3)!==false) f.push("a 3 m (penal, repetición) el "+nom+" sigue con la liviana");
    const dBorde=1.85*(720/(2*Math.tan(20*Math.PI/180)))/C3D_LOD_PX;   /* la distancia donde mide justo el umbral */
    a(40); const b1=a(dBorde*0.97), b2=(a(3),a(dBorde*1.03));
    if(b1!==true||b2!==false) f.push("en el borde ("+dBorde.toFixed(1)+" m) el "+nom+" cambiaría de malla de ida y vuelta (parpadeo)");
    /* los bordes rectos del uniforme llegan al sombreador */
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

/* 7.9148 · LA CANCHA 3D SE VE COMO TRANSMISIÓN, no como juego indie. El autor: "se ve muy maniquís cualquiera, no se parece
   en nada a PES 2006, los estadios están muy mal hechos". Lo que este chequeo cuida (todo medido, nada a ojo):
   la cámara va lejos y alta con lente largo (se ve medio equipo y la tribuna del frente); los realistas son los jugadores
   de siempre en Alta y Normal; existen los TRES modos (Alta · Normal · Celular papa) y se pueden elegir; el pasto no es
   verde flúor; la luz de día no quema; el cemento de la galería va en sombra (la gente no se ve como confeti). */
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
  /* los tres modos se pueden elegir (fuera del Modo papa, que siempre va con el antiguo) y cada uno es lo que dice */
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
  /* el pasto y la luz: medidos en la textura de verdad */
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

/* 7.9148 · PARIDAD ENTRE CLUBES. El autor: "que jugar con cualquiera se sienta como lo que logré con Colo-Colo". La pestaña
   Cobertura decía "100 % ricos" porque su vara era 6 cosas propias; Colo-Colo tiene 16. Acá se mide contra Colo-Colo DE
   VERDAD: decisiones propias, arcos e historia propia de cada club dirigible. No falla por la brecha (es trabajo de
   contenido, se cierra de a poco): la CUENTA siempre, y falla si un club baja del piso de hoy (6 cosas propias) o si
   Colo-Colo deja de ser medible. Devuelve {vara, clubes:[{id,dec,arcos,historia,total,pct}], mediana, sinHistoria, flacos}. */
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

/* 7.9149 · LA CANCHA GRANDE en el celular (pedido del autor: "en partidos la pantalla se agranda si es el modelo fuerte").
   Se prueba con las piezas de verdad, sin partido: la cancha del modelo fuerte lleva el botón ⛶; a pantalla completa
   tapa la pantalla entera colgando del <body>; el aviso de gol va ENCIMA de la cancha (no empuja la página); y el 3D
   mide el canvas por su tamaño de diseño (girado con CSS no se aplasta). */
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
  /* el panel del partido mide el ancho completo desde el primer cuadro (en el celular se encogía a su contenido y crecía
     un cuadro después, en cada repintado: "la pantalla se agranda") */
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

/* 7.9149 · EL AZAR CON SEMILLA NO DA VUELTAS EN REDONDO. azarFijo perdía precisión y se repetía a los ~15.000 números
   (con algunas semillas a los 500). Tres cosas, medidas: (1) los primeros números de cada semilla son EXACTAMENTE los de
   siempre (ninguna partida guardada cambia); (2) en 40.000 números seguidos no hay ciclo (se busca el final de la tirada
   más atrás); (3) siguen parejos (media y deciles). */
function devAzarSano(){
  const f=[], det=[];
  if(typeof azarFijo!=="function"||typeof semilla!=="function") return {f:["no existe azarFijo / semilla"],det:det};
  const sem=["calibrar|COB|200|-10,0,10","calibrar|CC|200|-10,0,10","CC-2026","xi|COB|2026","doctor|azar|1","doctor|azar|2","doctor|azar|3","doctor|azar|4"];
  let peor=1e9, dif=0;
  sem.forEach(function(k){
    const s0=semilla(k), r=azarFijo(s0), N=40000, o=new Float64Array(N);
    let x=s0; 
    for(let i=0;i<N;i++){ o[i]=r(); if(i<60){ x=(x*1103515245+12345)&0x7fffffff; if(Math.abs(o[i]-x/0x7fffffff)>1e-9) dif++; } }
    /* ciclo: ¿los últimos 48 números ya habían salido, en el mismo orden, más atrás? */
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

/* 7.9150 · LA JUGADA DEL MOTOR SE JUEGA EN LA CANCHA (y la pantalla se entera después). El autor: "la pelota tiene vida
   propia, el jugador jamás está dentro de ese mundo; cuando sale gol, sale ANTES: debería suceder DENTRO del partido y
   después la pantalla de GOL". Se mide sobre simulaciones aparte (no toca tu partido):
   · juego suelto: nadie remata por su cuenta (los remates son los del motor);
   · orden de GOL: la pelota termina en la red SIEMPRE; la mayoría jugada con la física (pases, control, remate) y el
     resto con el guion; al rematar, el que le pega está encima de la pelota (no se mueve sola) y es de su equipo;
   · orden de remate atajado / afuera: se cumple en su plazo;
   · el guion (penal, tiro libre, córner, autogol, rebote): cada toque tiene su gesto;
   · la pantalla: existen la espera y la red de seguridad de los que pintan, el cartel del gol sale con la pelota adentro,
     y sin cancha a la vista NO se espera (nunca queda trabado). */
function devJugadaDelMotor(){
  const f=[], det=[];
  /* sin eval: la CSP del juego lo prohíbe y en el Modo papa las funciones no cuelgan de window */
  const hay={cvOrdenar:typeof cvOrdenar, _cvOrdenDecide:typeof _cvOrdenDecide, _cvOrdenPaso:typeof _cvOrdenPaso, _cvRematar:typeof _cvRematar, cvEventoMotor:typeof cvEventoMotor, cvEsperar:typeof cvEsperar,
    cvRevelar:typeof cvRevelar, cvOculto:typeof cvOculto, cvGolSinVer:typeof cvGolSinVer, cvCanchaViva:typeof cvCanchaViva, _pasoTrasTramo:typeof _pasoTrasTramo};
  const falta=Object.keys(hay).filter(function(n){ return hay[n]!=="function"; });
  if(falta.length) return {f:["falta la jugada del motor en la cancha: "+falta.join(", ")],det:det};
  const paso=0.033, correr=function(st,seg,cada){ for(let t=0;t<seg;t+=paso){ _cvStep(null,paso,st); if(cada&&cada(t)===false) break; } };
  /* 1) juego suelto */
  { const st=_cvNuevoEstado(null); let tiros=0, prev=null; correr(st,90,function(){ if(st.pase&&st.pase.tiro&&st.pase!==prev){ tiros++; prev=st.pase; } });
    if(tiros) f.push("en 90 s de juego suelto la cancha inventó "+tiros+" remate(s) que el motor nunca contó"); }
  /* 2) goles ordenados */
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
  /* 3) remates ordenados */
  let cumpl=0, M=20;
  for(let k=0;k<M;k++){ const st=_cvNuevoEstado(null); correr(st,3+((k*5)%9)); if(st.seq) continue;
    cvOrdenar(st,k%2?"atajada":"afuera",k%3===0,{}); const od=st.orden; correr(st,CV_ORDEN.tope+3,function(){ return !!st.orden; }); if(od.cumplida) cumpl++; }
  if(cumpl<M*0.75) f.push("solo "+cumpl+" de "+M+" remates ordenados (atajado / afuera) llegaron a rematarse en su plazo");
  det.push("remates: "+cumpl+" de "+M+" cumplidos");
  /* 4) el guion: cada toque con su gesto */
  { const st=_cvNuevoEstado(null); st.ball.x=0.4; st.ball.y=0.3; st.own=-1; _cvArmarGol(st,1,"x",30,{tipo:"rebote",noms:[]});
    const R=st.seq.guion.R.filter(function(r){ return r.i>=0; }); let gestos=0; const visto={};
    for(let n=0;n<700&&st.seq&&!st.seq.red;n++){ _cvPasoGol(st,0.02); st.jug.forEach(function(p,i){ if(p._acc&&!visto[i]){ visto[i]=true; gestos++; } }); }
    if(gestos<Math.min(2,R.length)) f.push("en el gol con guion los jugadores no hacen el gesto del toque ("+gestos+" de "+R.length+"): la pelota pasa por su lado");
    if(!R.some(function(r){ return r.toma; })) f.push("en el gol con guion la primera pelota sale sola: nadie llega a jugarla"); }
  /* 5) la pantalla */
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

/* 7.9151 · LA TELA DE LOS JUGADORES y el ESTILO CONSOLA. El autor: "siguen siendo maniquís; no se ve ese pixelado que igual
   le daba realismo a los FIFA o PES". Se revisa sin dibujar nada: el bloque de la tela está en los DOS materiales y cierra
   bien sus llaves; el dorsal existe para las 10 cifras y no son todas iguales; el número y el vivo contrastan con la
   camiseta (blanca y oscura); se puede apagar; y en un partido 3D en curso los 22 llevan su número, sin repetir por equipo.
   Estilo consola: se puede elegir, cambia la clave de la escena y dibuja a 640 puntos de ancho. */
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
      if(sh.fragmentShader.split("m3dNumero(").length-1<3||sh.fragmentShader.indexOf("kc=uVivo")<0) f.push(   /* la definición + sus dos usos (espalda y pecho) */ "el "+par[0]+" no lleva la tela (número, vivos, pliegues): camiseta lisa de maniquí");
      if(llaves(sh.fragmentShader)!==0) f.push("el sombreador del "+par[0]+" quedó con las llaves descuadradas");
      /* contraste del número y del vivo */
      [["#f4f4f4","#111111","camiseta blanca"],["#12203f","#12203f","camiseta oscura con short igual"]].forEach(function(c){
        modelo3dPintar(m,{piel:"#c68b5c",camiseta:c[0],short:c[1],medias:c[0],botines:"#111",pelo:"#111",num:10});
        const U=m.userData.u, lum=function(C){ return 0.2126*C.r+0.7152*C.g+0.0722*C.b; }, lc=lum(U.uKit.value[1]);
        if(Math.abs(lum(U.uNumCol.value)-lc)<0.25) f.push(par[0]+", "+c[2]+": el número no contrasta con la camiseta (no se lee)");
        if(Math.abs(lum(U.uVivo.value)-lc)<0.08) f.push(par[0]+", "+c[2]+": el vivo del cuello y las mangas es del mismo tono que la camiseta");
        if(U.uNum.value!==10||U.uTela.value!==1) f.push(par[0]+": pintar no deja el dorsal o la tela puestos"); });
      modelo3dPintar(m,{camiseta:"#fff",short:"#000",num:7,tela:false}); if(m.userData.u.uTela.value!==0) f.push(par[0]+": la tela no se puede apagar");
      m.dispose(); });
    /* el dorsal: tinta en las 10 cifras y que no sean todas iguales */
    const t=_m3dTexNumeros(), c=t&&t.image;
    if(!c||!c.getContext) f.push("no existe la textura de los números");
    else { const d=c.getContext("2d").getImageData(0,0,c.width,c.height).data, w=c.width/10, tinta=[];
      for(let k=0;k<10;k++){ let n=0; for(let y=0;y<c.height;y+=2) for(let x=Math.floor(k*w);x<Math.floor((k+1)*w);x+=2) if(d[(y*c.width+x)*4]>128) n++; tinta.push(n); }
      if(tinta.some(function(n){ return n<20; })) f.push("al dorsal le faltan cifras (sin tinta): "+tinta.join(","));
      if(tinta[1]>=tinta[8]) f.push("las cifras del dorsal se ven iguales (el 1 pesa lo mismo que el 8): la fuente no cargó");
      det.push("dorsal: 10 cifras"); }
  }
  /* en el partido 3D que se está viendo */
  if(typeof C3D!=="undefined"&&C3D.est&&C3D.est.m3d&&C3D.est.m3d.length===22){
    const N=C3D.est.m3d.map(function(I){ const u=I.malla.material.userData.u; return u&&u.uNum?u.uNum.value:0; });
    if(N.some(function(n){ return !(n>=1&&n<=99); })) f.push("hay jugadores sin dorsal en la cancha: "+N.join(","));
    [N.slice(0,11),N.slice(11)].forEach(function(e,k){ if(new Set(e).size!==11) f.push("el equipo "+(k?"rival":"propio")+" repite dorsales: "+e.join(",")); });
    det.push("en la cancha: los 22 con dorsal");
  }
  /* estilo consola */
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
