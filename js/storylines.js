"use strict";
/* ============================================================
   FUTBOLINI · storylines.js   (motor de arcos de equipo)
   Sistema PARALELO al motor de decisiones: no toca el token motor.
   Un arco se siembra solo cada tanto, aparece en el escritorio, y
   lo resuelves capítulo a capítulo. Lo que eliges queda en la memoria.
   E.storyline = {activo, cap, hechos:{id:{anio}}, cd, lastKey}
   ============================================================ */
function normalizarStorylines(){
  if(!E) return;
  if(!E.storyline || typeof E.storyline!=="object") E.storyline={activo:null,cap:0,hechos:{},cd:0,lastKey:null};
  if(!E.storyline.hechos) E.storyline.hechos={};
}
function arcosDe(club){
  const id=(typeof idClubCanon==="function")?idClubCanon(club):club;
  const propios=(typeof ARCOS_EQUIPO!=="undefined"&&ARCOS_EQUIPO[id])?ARCOS_EQUIPO[id]:[];
  const gen=(typeof ARCOS_GENERICOS!=="undefined")?ARCOS_GENERICOS:[];
  /* FIX (Claude): los arcos PROPIOS (ARCOS_EQUIPO[id]) ya son de este club; NO se
     re-filtran por marcas (el arco de O'Higgins decía "el cobre" —la minería— y lo
     bloqueaba la marca del estadio El Cobre de Cobresal). El filtro anti-fuga es
     solo para los GENÉRICOS, que sí pueden mencionar un estadio ajeno. */
  const genOk=gen.filter(function(a){
    return typeof arcoCabeEnClub!=="function" || arcoCabeEnClub(a, id);
  });
  return propios.concat(genOk);
}
function arcoPorId(id){ return arcosDe(E.club).find(a=>a.id===id)||null; }
/* ¿hay un arco elegible para arrancar? (respeta era y condición) */
function arcoElegible(){
  const S=E.storyline; if(S.activo) return null;
  const era=(E.modo==="historico")?"historico":"actual";
  return arcosDe(E.club).find(a=>
    !S.hechos[a.id] &&
    (!(E.anio>(a.anio||2026)) || _arcoVigente(a)) &&   /* 7.9157 · un arco escrito para 2026 no se abre en 2027 si ya quedó viejo */
    (!a.era || a.era===era) &&
    (!a.cond || (function(){ try{ return a.cond(E); }catch(_){ return false; } })())
  )||null;
}
function _arcoVigente(a){
  const propio=typeof ARCOS_EQUIPO!=="undefined"&&(ARCOS_EQUIPO[(typeof idClubCanon==="function")?idClubCanon(E.club):E.club]||[]).indexOf(a)>=0;
  if(!propio||typeof textoVigente!=="function") return true;
  return textoVigente([a.t,a.desc].concat((a.capitulos||[]).map(c=>[c.t,c.ctx].concat((c.ops||[]).map(o=>o.t+" "+o.d+" "+o.mem)).join(" "))).join(" "),E.club);
}
/* se llama al pintar el escritorio: intenta sembrar una vez por semana */
function sembrarStoryline(){
  normalizarStorylines();
  const S=E.storyline, key=E.anio+"-"+E.idx;
  if(S.lastKey===key) return;      /* ya intentó esta semana */
  S.lastKey=key;
  if(S.activo){ guardar(); return; }
  if((S.cd||0)>0){ S.cd--; guardar(); return; }
  const a=arcoElegible(); if(!a){ guardar(); return; }
  S.activo=a.id; S.cap=0;
  if(typeof notificar==="function") notificar({t:"Historia del club: "+a.t,tipo:"neutro",bandeja:true,
    d:a.desc+" Tienes un capítulo abierto para resolver en el escritorio."});
  if(typeof recordar==="function") recordar("storyline","se abrió una historia en el club: "+a.t,{peso:"bajo"});
  guardar();
}
function arcoActivo(){ normalizarStorylines(); const S=E.storyline; return S.activo?arcoPorId(S.activo):null; }
function capituloActivo(){
  const a=arcoActivo(); if(!a) return null;
  const cap=a.capitulos[E.storyline.cap||0];
  return cap?{arco:a,cap:cap}:null;
}
function resolverStoryline(op){
  const ctx=capituloActivo(); if(!ctx||!op) return;
  if(op.ef && typeof aplicarEfectos==="function") aplicarEfectos(aEscala(op.ef));
  if(op.grupos && typeof aplicarGrupos==="function") aplicarGrupos(op.grupos);
  if(op.rep && typeof aplicarRep==="function") aplicarRep(op.rep);
  /* 7.9006 · un capítulo resuelto CAMBIA el presente: puede dejar una bandera viva
     (E.flags.obligacion_X) o un modificador (permanente o por años) que otra
     decisión, meta o la UI lee después. Sin esto, la historia no pesaba. */
  if(!E.flags) E.flags={};
  if(typeof op.flag==="string") E.flags[op.flag]=true;
  if(op.flags) for(var _k in op.flags) E.flags[_k]=op.flags[_k];
  if(op.mod && Array.isArray(E.mods)){
    E.mods.push({ id:op.mod.id, n:op.mod.n,
      hasta:(op.mod.perm||op.mod.anios===Infinity)?99999:((E.anio||0)+(op.mod.anios||1)),
      ef:op.mod.ef||{} });
  }
  if(op.mem && typeof recordar==="function") recordar("storyline",op.mem,{peso:"alto"});
  if(op.logro && typeof desbloquear==="function") desbloquear(op.logro);   /* 7.0 · logro por elección de arco */
  const S=E.storyline, a=ctx.arco;
  const cerrar=()=>{ S.hechos[a.id]={anio:E.anio}; S.activo=null; S.cap=0; S.cd=6;
    if(Object.keys(S.hechos).length>=3 && typeof desbloquear==="function") desbloquear("novelero");
    if(typeof notificar==="function") notificar({t:"Se cerró un capítulo del club",tipo:"neutro",bandeja:false,
      d:"«"+a.t+"» quedó saldado. Lo que decidiste ya es parte de la historia del club."}); };
  if(op.cierra){ cerrar(); }
  else if(op.va){ const idx=a.capitulos.findIndex(c=>c.id===op.va); S.cap=(idx>=0)?idx:((S.cap||0)+1);
    if(S.cap>=a.capitulos.length) cerrar(); }
  else { S.cap=(S.cap||0)+1; if(S.cap>=a.capitulos.length) cerrar(); }
  guardar();
}
/* ---------- UI ---------- */
function modalStoryline(){
  const ctx=capituloActivo(); if(!ctx){ if(typeof aviso==="function") aviso("No hay historia abierta"); return; }
  const a=ctx.arco, cap=ctx.cap;
  modal(box=>{
    box.appendChild(el("div","cab",'<span class="ic">📖</span><span>'+a.t+'</span>'));
    const c=el("div","cuerpo"); box.appendChild(c);
    c.appendChild(el("div","story-cap","<b>"+cap.t+"</b>"));
    c.appendChild(el("p","ctx",cap.ctx));
    const ops=el("div","ops");
    cap.ops.forEach(o=>{
      const b=el("button","op");
      b.innerHTML='<div class="t">'+o.t+'</div>'+(o.d?'<div class="d">'+o.d+'</div>':"");
      b.onclick=()=>{ resolverStoryline(o); cerrarModal();
        if(typeof aviso==="function") aviso("Decidiste: "+o.t);
        if(typeof render==="function") render(); };
      ops.appendChild(b);
    });
    c.appendChild(ops);
    const x=el("button","btn-aqua ancho gris","Lo veo después"); x.style.marginTop="6px";
    x.onclick=cerrarModal;
    c.appendChild(x);
  });
}
/* panel de "saga del club": lo que fuiste decidiendo en los arcos (payoff) */
function panelSagaClub(){
  if(typeof panel!=="function") return null;
  const mems=((E&&E.memoria)||[]).filter(m=>m.tipo==="storyline" && m.txt.indexOf("se abrió")<0);
  const ctx=capituloActivo();
  if(!mems.length && !ctx) return null;
  const p=panel("La saga de "+E.clubNombre,"📖","alerta");
  p.cuerpo.appendChild(explica("Los capítulos propios de tu club y lo que decidiste en cada uno. Esto queda en la historia."));
  if(ctx){
    const d=el("div","story-card");
    d.innerHTML="⏳ <b>Abierto:</b> "+ctx.arco.t+" · <span class='mini'>"+ctx.cap.t+"</span>";
    p.cuerpo.appendChild(d);
  }
  mems.slice().reverse().forEach(m=>{
    const q=(m.anio!==E.anio)?(m.anio+" · "):"";
    p.cuerpo.appendChild(el("div","saga-linea","<span class='saga-punto'>◆</span> "+q+m.txt.charAt(0).toUpperCase()+m.txt.slice(1)+"."));
  });
  return p;
}
/* tarjeta para el escritorio (la pinta ui.js si hay capítulo abierto) */
function panelStoryline(){
  const ctx=capituloActivo(); if(!ctx) return null;
  const a=ctx.arco, cap=ctx.cap;
  const p=panel("Historia del club","📖","alerta");
  p.cuerpo.appendChild(explica("Un arco propio de "+E.clubNombre+" que sigue el tiempo: lo que elijas queda."));
  const d=el("div","story-card");
  d.innerHTML="<b>"+a.t+"</b> · <span class='mini'>"+cap.t+"</span><div class='mini' style='margin-top:4px'>"+cap.ctx.slice(0,140)+"…</div>";
  p.cuerpo.appendChild(d);
  const b=el("button","btn-aqua ancho verde","📖 Abrir el capítulo");
  b.onclick=modalStoryline;
  p.cuerpo.appendChild(b);
  return p;
}
