"use strict";
/* ============================================================
   FUTBOLINI · dev-orden.js — 7.9155 · el doctor revisa que las ventanas sigan ordenadas (celu y PC)
   Cada chequeo usa la ventana de verdad (abre, toca, mira) y deja la partida como estaba.
   ============================================================ */
/* corre fn como si esto fuera un celular: solo cambia lo que responde esMovil(); la memoria de paneles queda igual */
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

/* 7.9160 · la barra de arriba con jerarquía, cada tarjeta lleva a su sección, y el brillo de los botones va detrás de la letra */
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
