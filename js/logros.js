"use strict";
/* ============================================================
   FUTBOLINI · logros.js   (Section: Logros / achievements)
   Logros bizarros pero reales y logrables. Se desbloquean desde
   hooks en el partido/temporada. E.logros = {id: {anio}}.
   ============================================================ */
const LOGROS=[
 {id:"arquero_penal", n:"Bomba de hidrógeno vs bomba de hidrógeno", d:"Haz patear un penal a tu arquero y que lo meta. Si lo marca, te llevas el oro."},
 {id:"clasico_casa",  n:"El pueblo unido",          d:"Gana un clásico con 3 o más jugadores de la casa en el once."},
 {id:"remontada",     n:"Nunca bajar los brazos",   d:"Gana un partido después de ir perdiendo por dos goles."},
 {id:"gol_defensa",   n:"El defensor que soñó con ser 9", d:"Que un defensor te haga un gol de cabeza."},
 {id:"roja_gana",     n:"Con uno menos y con el alma", d:"Gana un partido después de quedar con diez por una roja."},
 {id:"pacto_cumplido",n:"Palabra de dirigente",     d:"Ten 3 pactos en pie con la barra al mismo tiempo."},
 {id:"traidor",       n:"A la barra no se le miente",d:"Rompe un pacto que le juraste a la barra. No es un orgullo, pero cuenta."},
 {id:"campeon_chico", n:"David le ganó a Goliat",   d:"Salí campeón con un club de poco prestigio."},
 {id:"influencer",    n:"El DT que rompió PLOP",     d:"Supera el millón de seguidores en PLOP."},
 {id:"reconquista",   n:"El que sabe, sabe",         d:"Reconquista a 3 jugadores descontentos con plata."},
 {id:"goleada_clasico",n:"Baile en el patio grande", d:"Gánale un clásico por 4 goles o más de diferencia."},
 {id:"caja_sana",     n:"Manos limpias",             d:"Termina una temporada con la caja en azul y sin desfalco."},
 {id:"quimico",       n:"El químico",                 d:"Recurrí a un «preparado especial»… y que te estalle el escándalo encima. No estás orgulloso."},
 {id:"arquitecto",    n:"El que construyó la casa",   d:"Saca adelante el estadio propio en la historia de la U."},
 {id:"de_la_comunidad",n:"Esto es más que fútbol",    d:"Cierra una historia poniendo la identidad de tu club por delante de la caja."},
 {id:"novelero",      n:"Culebrón de primera",        d:"Completa 3 historias de equipo (arcos propios de tu club)."},
 {id:"juego_maestro", n:"Juego maestro",              d:"Gánalo todo en una temporada (la liga y cada copa) con las 8 estrellas."}
];
const LOGRO_POR_ID={}; LOGROS.forEach(l=>LOGRO_POR_ID[l.id]=l);
function normalizarLogros(){ if(E && (!E.logros||typeof E.logros!=="object")) E.logros={}; }
function tieneLogro(id){ return !!(E&&E.logros&&E.logros[id]); }
/* 7.9162 · los logros se juntan y salen UNA vez, y nunca encima del partido ni de una ventana (tapaban «¡Cobrar!» en el celular).
   La campana los guarda igual, con su explicación. */
const _LOGROS_COLA=[]; let _logroT=null;
function _logroEstorba(){ const m=document.getElementById("capa-modal"), c=document.body&&document.body.classList;
  return !!((c&&(c.contains("en-partido")||c.contains("en-previa")))||(m&&m.children.length)||document.querySelector(".bp3d-capa")); }
function avisoLogro(n){
  if(_LOGROS_COLA.indexOf(n)<0) _LOGROS_COLA.push(n);
  if(_logroT) return;
  _logroT=setTimeout(function sale(){
    if(_logroEstorba()){ _logroT=setTimeout(sale,1500); return; }
    _logroT=null; const q=_LOGROS_COLA.splice(0); if(!q.length||typeof aviso!=="function") return;
    aviso(q.length===1?"🏆 Logro: "+q[0]:"🏆 "+q.length+" logros nuevos: "+q.slice(0,3).join(", ")+(q.length>3?"…":""));
  },700);
}
function desbloquear(id){
  if(!E) return false;
  normalizarLogros();
  /* 7 · usar Modo Dios priva de logros en esta partida (no vale hacer trampa) */
  if(E.flags && E.flags.modoDiosUsado) return false;
  if(E.logros[id]) return false;
  const l=LOGRO_POR_ID[id]; if(!l) return false;
  E.logros[id]={anio:E.anio};
  if(typeof notificar==="function") notificar({t:"🏆 Logro desbloqueado: "+l.n,tipo:"bueno",bandeja:true,d:l.d});
  avisoLogro(l.n);
  if(typeof recordar==="function") recordar("logro","desbloqueaste el logro «"+l.n+"»",{peso:"medio",tono:"bueno"});
  if(typeof guardar==="function") guardar();
  return true;
}
