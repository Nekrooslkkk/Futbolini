"use strict";
/* ============================================================
   FUTBOLINI · js/taller.js (7.9163) — EL TALLER SE BAJA APARTE
   El doctor, los bancos de prueba y el editor (js/dev-*.js) pesaban ~200 KB comprimidos y los bajaba todo el mundo, aunque solo los
   usa quien abre el modo desarrollador. Desde 7.9163 van en js/juego-dev.js (lo arma scripts/juntar.js con los js/dev-*.js de
   js/orden.txt) y se piden recién al entrar al modo dev. La primera vez necesita internet; después queda guardado (sw.js).
   Las pruebas automáticas (navigator.webdriver) lo cargan siempre, salvo con ?sin_dev=1, que juega como un jugador cualquiera.
   ============================================================ */
const TALLER={archivo:"js/juego-dev.js",pidiendo:null};
function tallerListo(){ return typeof devDoctor==="function"; }
function cargarTaller(fn){
  if(tallerListo()){ if(fn) fn(true); return true; }
  if(TALLER.pidiendo){ if(fn) TALLER.pidiendo.push(fn); return false; }
  TALLER.pidiendo=fn?[fn]:[]; const s=document.createElement("script"), fin=function(ok){ const l=TALLER.pidiendo||[]; TALLER.pidiendo=null; l.forEach(function(f){ f(ok); }); };
  s.src=TALLER.archivo+"?v="+VERSION; s.onload=function(){ fin(tallerListo()); };
  s.onerror=function(){ s.remove(); fin(false); };
  document.head.appendChild(s); return false;
}
/* en Ajustes, con el modo dev prendido y el taller sin cargar: lo pide y repinta cuando llega */
function tallerEnAjustes(cont){
  if(tallerListo()) return true;
  cont.appendChild(el("p","mini",TALLER.fallo?"Las herramientas no bajaron. La primera vez necesitan internet; después quedan guardadas.":"Abriendo las herramientas…"));
  if(TALLER.fallo){ const b=el("button","btn-aqua chico","Probar de nuevo"); b.onclick=function(){ TALLER.fallo=false; if(ajustesAbiertos()) _ajRepintar(); else render(); }; cont.appendChild(b); return false; }
  cargarTaller(function(ok){ TALLER.fallo=!ok; if(cont.isConnected){ if(ajustesAbiertos()) _ajRepintar(); else render(); } }); return false;
}
/* se carga con el juego solo si hace falta: pruebas automáticas, o lo que editaste en el Editor de contenido (vive en tu navegador y lo aplica el taller) */
function tallerAlPartir(){
  if(document.documentElement.getAttribute("data-taller")) return true;   /* las páginas de prueba de test/ */
  try{ if(localStorage.getItem("futbolini_dev_parche")) return true; }catch(e){}
  return !!navigator.webdriver&&!/[?&]sin_dev=1/.test(location.search);
}
if(typeof document!=="undefined"&&typeof navigator!=="undefined"&&document.readyState==="loading"&&tallerAlPartir()&&document.currentScript&&/juego\.js|_papa\.js/.test(document.currentScript.src)) document.write('<script src="'+TALLER.archivo+"?v="+VERSION+'"><\/script>');
