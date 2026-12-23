"use strict";
/* ============================================================
   FUTBOLINI · caja-anual.js  (7.9161)
   LA PLATA A LA ESCALA DEL CLUB Y EL REPARTO DE FIN DE AÑO.
   1) Los montos escritos en decisiones, eventos y premios (260 M, 420 M…) están pensados para Colo-Colo de 1991. En
      1925 (planilla de 88 M) un premio de 420 M dejaba 44 años de sueldos en la caja; en Segunda, una multa de 120 M
      era media planilla. montoEra() los pasa a la época y aEscala() además al tamaño de tu club.
   2) La plata que sobra no se queda quieta. En enero el directorio pide su parte: si el club es una sociedad anónima
      abierta, la ley obliga a repartir al menos el 30 % de la utilidad (art. 79, Ley 18.046); si es de los socios,
      piden sede y otras ramas. Y con la caja llena, los representantes piden más sueldo.
   ============================================================ */
const CAJA_COLCHON=1.5;    /* planillas anuales que se pueden guardar sin que nadie las pida */
const REPARTO_LEY=0.3;     /* mínimo legal sobre la utilidad del año */
function _montoR(x){ const a=Math.abs(x); return a>=10?Math.round(x):(a>=1?Math.round(x*10)/10:Math.round(x*100)/100); }
function pesoEra(){ return Math.min(1,_infl()); }
function montoEra(x){ return _montoR(x*pesoEra()); }
function escalaMontos(){ if(!E||!E.plantel) return 1; const e=pesoEra(); return e*Math.max(0.35,Math.min(1,planillaAnual()/(1000*e))); }
/* copia del efecto con la plata a escala. real=true: el monto ya viene calculado para tu club */
function aEscala(ef,real){
  if(!ef||real||(!ef.plata&&!ef.deuda)) return ef;
  const k=escalaMontos(); if(k>0.97) return ef;
  const c=Object.assign({},ef); if(c.plata) c.plata=_montoR(c.plata*k); if(c.deuda) c.deuda=_montoR(c.deuda*k); return c;
}
function premioLiga(pos){ const d=(typeof miDivision==="function")?miDivision():1; return montoEra(([0,420,260,180,120][Math.min(4,pos)]||70)*(d===1?1:(d===2?0.5:0.25))); }
/* ---------- el reparto ---------- */
function esSociedadAbierta(){
  if(!E||!E.estatutos) return false; const p=E.estatutos.propiedad;
  if(p==="sa_deportiva") return true;
  /* las tres que transan en la bolsa; si cambiaste el estatuto, manda lo que decidiste tú */
  return (E.anio||0)>=2009&&["CC","UCH","UC"].indexOf(E.club)>=0&&typeof ESTATUTO_INICIAL!=="undefined"&&ESTATUTO_INICIAL[E.club]&&ESTATUTO_INICIAL[E.club].propiedad===p;
}
function utilidadDelAnio(){ const i=E.flags?E.flags.cajaInicio:null; return typeof i==="number"?Math.max(0,E.plata-i):0; }
function cajaQueSobra(){ return Math.max(0,(E.plata||0)-planillaAnual()*CAJA_COLCHON); }
function repartoQuePiden(util){ const pl=planillaAnual()||1, m=Math.max(util*REPARTO_LEY,cajaQueSobra()*0.5); return m<pl*0.12?0:_montoR(m); }
function decisionReparto(util){
  const M=repartoQuePiden(util); if(!M||!E.decPend) return null;
  const sa=esSociedadAbierta(), ley=_montoR(Math.min(M,Math.max(util*REPARTO_LEY,M*0.6))), id="reparto_"+E.anio, club=E.clubNombre||"el club";
  const ya=(txt,ef,gr)=>({txt:txt,ef:ef||{},grupos:gr||{}});
  const op=sa?[
    {t:"Que repartan "+plata(M),d:"Los accionistas contentos. La galería, no.",dif:15,real:true,ayu:1,ef:{plata:-M},grupos:{directorio:8,socios:-6,hinchada:-4},
      bien:ya("Se pagó el dividendo. En la junta te aplaudieron de pie; en la galería apareció un lienzo."),mitad:ya("Se pagó el dividendo. Nadie en la junta preguntó por el plantel."),mal:ya("Se pagó el dividendo y la prensa sacó la cuenta de cuántos juveniles se financiaban con eso.",{hinchada:-2})},
    {t:"Solo lo que manda la ley: "+plata(ley),d:"El mínimo y ni un peso más.",dif:35,real:true,ayu:3,ef:{plata:-ley},grupos:{directorio:-5,hinchada:3},
      bien:ya("Se repartió el mínimo. El resto se queda en el fútbol."),mitad:ya("Se repartió el mínimo, con caras largas en la mesa."),mal:ya("Se repartió el mínimo. Un director dejó dicho que se va a acordar.",{},{directorio:-4})},
    {t:"Que se gaste adentro: cantera y estadio",d:"La misma plata, pero se queda en el club.",dif:55,real:true,ayu:1,ef:{plata:-M,cantera:3,estadio:3},grupos:{directorio:-9,hinchada:5,socios:4},
      bien:ya("Convenciste a la junta. Camarines nuevos para los cadetes y techo donde llovía."),mitad:ya("Lo aprobaron por un voto. Hay obras, y hay gente contando los días."),mal:ya("Lo aprobaron y al mes cuestionaron cada boleta.",{},{directorio:-5})}
  ]:[
    {t:"Para la sede y las otras ramas: "+plata(M),d:"El club es más que el primer equipo.",dif:15,real:true,ayu:1,ef:{plata:-M},grupos:{socios:9,comunidad:6,directorio:4,camarin:-3},
      bien:ya("El básquet femenino tiene gimnasio y la sede dejó de lloverse."),mitad:ya("Se arregló la sede. Lo demás quedó en actas."),mal:ya("Se gastó y no se nota mucho en qué.",{},{socios:-4})},
    {t:"Cantera y estadio",d:"Queda en el fútbol, pero no en tu mercado.",dif:30,real:true,ayu:3,ef:{plata:-M,cantera:4,estadio:4},grupos:{hinchada:4,socios:2},
      bien:ya("Canchas nuevas para los cadetes y butacas donde había tablones."),mitad:ya("Se avanzó la mitad de lo prometido."),mal:ya("La obra salió más cara y quedó a medias.")},
    {t:"Guardarla para el plantel",d:"La plata no se mueve. Los que esperaban algo, sí.",dif:45,real:true,ayu:1,ef:{},grupos:{socios:-9,directorio:-7,camarin:3},
      bien:ya("La caja quedó llena. Ahora hay que demostrar para qué."),mitad:ya("La caja quedó llena y la asamblea duró hasta la una de la mañana."),mal:ya("La caja quedó llena. A la semana había tres representantes en la puerta.",{},{directorio:-3})}
  ];
  E.decProc=E.decProc||{};
  E.decProc[id]={id:id,buzon:"finanzas",peso:"alto",posturas:{},reparto:M,t:sa?"Los accionistas quieren su parte":"La asamblea mira la caja",
    d:sa?(club+" cerró el año con "+plata(E.plata)+" en caja. La sociedad quiere retirar "+plata(M)+". La ley la obliga a repartir al menos el 30 % de la utilidad.")
        :(club+" cerró el año con "+plata(E.plata)+" en caja. Los socios preguntan para qué se junta tanta plata y piden usar "+plata(M)+"."),op:op};
  if(!E.decPend.some(x=>x.id===id)) E.decPend.unshift({id:id,clave:id+"_"+E.anio,peso:"alto"});
  return E.decProc[id];
}
/* con la caja llena, la planilla sube sola: hasta 15 % al año */
function reajustePorCaja(){
  const pl=planillaAnual(); if(!(pl>0)) return 0;
  const s=Math.max(0,Math.min(0.15,(E.plata/pl-CAJA_COLCHON)*0.06)); if(s<0.02) return 0;
  E.plantel.forEach(j=>{ if(!j.vendido&&!j.cedido&&!j.prestamo) j.sueldo=Math.round((j.sueldo||1)*(1+s)*10)/10; });
  notificar({t:"La planilla sube "+Math.round(s*100)+" %",tipo:"malo",bandeja:false,d:"Los representantes leyeron el balance: con "+plata(E.plata)+" en caja, nadie firma por lo mismo. Ahora son "+plata(planillaAnual())+" al año."});
  return s;
}
/* a dos tercios del año te lo avisan, para que alcances a decidir tú */
function avisarCajaLlena(){
  if(!E||E._bulkSim||!E.flags||E.flags.avisoCaja===E.anio||(E.idx||0)<Math.floor((E.calendario||[]).length*0.65)) return false;
  E.flags.avisoCaja=E.anio; const m=repartoQuePiden(utilidadDelAnio()); if(!m) return false;
  notificar({t:"En enero van a pedir "+plata(m),tipo:"neutro",d:"Hay "+plata(E.plata)+" en caja. "+(esSociedadAbierta()?"Los accionistas ya sacaron la cuenta.":"La asamblea ya sacó la cuenta.")+" Si la quieres para el plantel, úsala antes."});
  return true;
}
(function(){
  const envolver=(nom,fn)=>{ const o=window[nom]; if(typeof o!=="function"||o._caja) return; const w=fn(o); Object.keys(o).forEach(k=>w[k]=o[k]); w._caja=true; w._orig=o; window[nom]=w; };
  envolver("nuevaPartida",o=>function(){ const r=o.apply(this,arguments); if(E&&E.flags){ E.flags.cajaInicio=E.plata; E.nacio=VERSION; } return r; });
  envolver("nuevoAnio",o=>function(){
    const util=(E&&E.flags)?utilidadDelAnio():0, r=o.apply(this,arguments);
    try{ const d=decisionReparto(util); reajustePorCaja(); E.flags.cajaInicio=E.plata-(d?d.reparto:0); }catch(e){ console.error("caja:",e); }
    return r; });
  envolver("tickSemana",o=>function(){ const r=o.apply(this,arguments); try{ avisarCajaLlena(); }catch(e){} return r; });
})();
