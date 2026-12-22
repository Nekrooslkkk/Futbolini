"use strict";
/* ============================================================
   FUTBOLINI · explica.js — 7.9153 · LAS EXPLICACIONES, SOLO SI LAS PIDES
   Pedido del autor (22 dic 2026): "quitarle el texto innecesario que tiene la gran mayoría de las ventanas, porque como que
   explica algo obvio, es como un tutorial infinito". Los textos que ENSEÑAN (qué hace esta ventana, cómo se usa) ya no
   ocupan la pantalla: explica("…") los deja guardados y la cabecera del panel muestra un «?» que los abre. Los datos, los
   avisos y los "todavía no hay nada" siguen a la vista: eso va con el("p","mini",…) como siempre.
   ¿Los quieres siempre? Ajustes ▸ Pantalla ▸ Explicaciones (body.ayudas-on).
   ============================================================ */
function ayudasOn(){ return !!(document.body&&document.body.classList.contains("ayudas-on")); }
function ayudasPoner(on){ document.body.classList.toggle("ayudas-on",!!on); try{ Store.set("futbolini8_ayudas",!!on); }catch(e){} }
function explica(html,clase){
  const p=el("p","mini explica"+(clase?" "+clase:""),html);
  /* el «?» va en la cabecera del panel donde termine colgado: recién se sabe cuando ya está puesto */
  if(typeof Promise!=="undefined") Promise.resolve().then(function(){ explicaBoton(p); });
  return p;
}
function explicaBoton(p){
  const caja=p.closest&&p.closest(".panel,.ventana-so,.vd-win,.modal"); if(!caja) return;
  /* un panel dentro de una ventana: manda el panel si tiene cabecera a la vista; si no, la barra de la ventana */
  let cab=caja.querySelector(":scope > .cab")||caja.querySelector(":scope > .so-barra"), dueno=caja;
  if(cab&&typeof getComputedStyle==="function"&&p.isConnected&&getComputedStyle(cab).display==="none") cab=null;
  if(!cab){ dueno=caja.parentElement&&caja.parentElement.closest(".panel,.ventana-so,.vd-win,.modal"); cab=dueno&&(dueno.querySelector(":scope > .cab")||dueno.querySelector(":scope > .so-barra")); }
  if(!cab){ p.classList.add("fija"); return; }   /* sin cabecera donde poner el «?»: se queda a la vista */
  if(cab.querySelector(".cab-ayuda")) return;
  const b=el("button","cab-ayuda","?"); b.type="button"; b.title="¿Qué es esto?"; b.setAttribute("aria-label","Mostrar la explicación"); b.setAttribute("aria-expanded","false");
  b.onclick=function(ev){ ev.stopPropagation(); const on=dueno.classList.toggle("ver-ayuda"); b.setAttribute("aria-expanded",on?"true":"false"); };
  const ctr=cab.querySelector(".so-ctrl,.pleg"); if(ctr) cab.insertBefore(b,ctr); else cab.appendChild(b);
}
/* al terminar de pintar una sección: el «?» queda puesto en el mismo cuadro (sin esperar) */
function explicaTodo(raiz){ [].forEach.call((raiz||document).querySelectorAll(".explica:not(.fija)"),explicaBoton); }
