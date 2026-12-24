"use strict";
/* FUTBOLINI · boot-pintar.js — 7.9145
   Primer archivo, chico a propósito. El splash ya está pintado con el CSS del
   propio index (si no, la pantalla queda blanca mientras bajan los equipos).
   Acá se piden las hojas de estilo sin trabar ese primer cuadro, y si el
   service worker guardó una versión vieja, se recarga una sola vez. */
(function(){
  var V="7.9168";
  try{ document.title="Futbolini "+V+" — Conducción de clubes chilenos"; }catch(e){}
  var hojas=["base","aero","so","temas","lateral","inicio","gol","pulido","aero7","dev","movil","temas7","interfaz-club","palco","pulso","estilo8"];
  var head=document.head||document.documentElement;
  hojas.forEach(function(n){
    var href="css/"+n+".css?v="+V;
    if(document.querySelector('link[rel="stylesheet"][href="'+href+'"]')) return;
    var l=document.createElement("link");
    l.rel="stylesheet"; l.href=href;
    head.appendChild(l);
  });
  /* Inter no puede ir en el <head>: es de afuera y, si se demora, deja la página en blanco. */
  var fu=document.createElement("link");
  fu.rel="stylesheet";
  fu.href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap";
  head.appendChild(fu);
  /* 7.9153 · la barra de carga avanza de verdad y nunca vuelve atrás: cada hoja de estilo que llega suma, y mientras baja
     el juego (un solo archivo grande) avanza cada vez más lento hacia el 94 %. El 100 % lo pone el juego al abrir. */
  var frases=["Abriendo el estadio…","Pintando las rayas…","Inflando la pelota…","Armando la lista de concentrados…","Contando la caja…","Colgando los lienzos…","Afinando la pizarra…","Prendiendo los focos…","Revisando los carnets…","Mojando la esponja…"];
  var ini=Date.now(), listas=0, visto=0, i=document.getElementById("arrAvance"), tx=document.getElementById("arrTxt"), n=0;
  function avanzar(){
    if(!i||!i.isConnected) return true;
    var s=(Date.now()-ini)/1000, k=.06+.22*(listas/hojas.length)+.66*(1-Math.exp(-s/4.5)); k=Math.min(.94,k); if(k>visto) visto=k;
    i.style.transform="scaleX("+visto.toFixed(3)+")"; if(i.parentNode) i.parentNode.setAttribute("aria-valuenow",Math.round(visto*100));
    if(tx&&s>1.4*(n+1)&&n<frases.length-1) tx.textContent=frases[++n];
    return false;
  }
  [].forEach.call(document.querySelectorAll('link[rel="stylesheet"][href^="css/"]'),function(l){ l.addEventListener("load",function(){ listas++; avanzar(); }); });
  var iv=setInterval(function(){ if(avanzar()) clearInterval(iv); },140); avanzar();
  function alDia(ver){
    if(!ver||ver===V) return;
    try{ if(sessionStorage.getItem("fb_reload")==="1") return; sessionStorage.setItem("fb_reload","1"); }catch(e){ return; }
    location.reload();
  }
  if(navigator.serviceWorker&&navigator.serviceWorker.addEventListener){
    navigator.serviceWorker.addEventListener("message",function(ev){
      var d=ev.data; if(d&&d.tipo==="version-nueva") alDia(d.version);
    });
  }
  try{ if(sessionStorage.getItem("fb_reload")==="1") sessionStorage.removeItem("fb_reload"); }catch(e){}
})();
