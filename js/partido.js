"use strict";
/* ============================================================
   FUTBOLINI 3.0 · partido.js
   Motor de partido. Tres modos: simular, seguir y dirigir.
   No hay dado a la vista: pesa nivel, forma, moral, plan y rival.
   ============================================================ */

const FORMACIONES={
 "4-4-2":{def:4,vol:4,del:2,ef:{orden:2,ataque:0}},
 "4-3-3":{def:4,vol:3,del:3,ef:{orden:-1,ataque:4}},
 "4-5-1":{def:4,vol:5,del:1,ef:{orden:5,ataque:-2}},
 "5-3-2":{def:5,vol:3,del:2,ef:{orden:5,ataque:-3}},
 "5-4-1":{def:5,vol:4,del:1,ef:{orden:8,ataque:-5}},
 "3-5-2":{def:3,vol:5,del:2,ef:{orden:-2,ataque:3}},
 "3-4-3":{def:3,vol:4,del:3,ef:{orden:-3,ataque:6}},
 "4-2-4":{def:4,vol:2,del:4,ef:{orden:-5,ataque:7}}
};
/* 6.7 · MENTALIDAD (estilo Football Manager): sesgo global de riesgo del equipo.
   Más ofensivo = más ataque y desgaste pero menos orden y más exposición atrás. */
const MENTALIDADES={
 "Ultradefensivo":{ataque:-6,orden:8, desgaste:-2,expo:-6,recup:-3},
 "Defensivo":     {ataque:-3,orden:4, desgaste:-1,expo:-3,recup:-1},
 "Equilibrado":   {ataque:0, orden:0, desgaste:0, expo:0, recup:0},
 "Ofensivo":      {ataque:5, orden:-3,desgaste:2, expo:4, recup:3},
 "Ultraofensivo": {ataque:9, orden:-6,desgaste:4, expo:8, recup:5}
};
const ESTILOS={
 "Equilibrado":{ataque:1,orden:1,desgaste:1},
 "Presión alta":{ataque:4,orden:-2,desgaste:4},
 "Contragolpe":{ataque:1,orden:4,desgaste:1},
 "Control y toque":{ataque:2,orden:2,desgaste:2},
 "Pelotazo":{ataque:2,orden:0,desgaste:3}
};
/* recup = cuánto recuperas la pelota arriba (más peligro propio temprano) ·
   expo  = cuánto expones la defensa (más peligro rival, peor con el cansancio) */
const PRESIONES={
 "Baja": {desgaste:-2,orden:3, ataque:-1,recup:-1,expo:-3},
 "Media":{desgaste:0, orden:0, ataque:0, recup:0, expo:0},
 "Alta": {desgaste:5, orden:-2,ataque:4, recup:4, expo:4}
};
/* 7.998 · palancas extra (ROADMAP §3): dónde se para el bloque y a qué ritmo se corre.
   Empujan ataque/orden/desgaste/recup/expo igual que mentalidad y presión. */
const BLOQUES={
 "Alto": {ataque:3, orden:-3,desgaste:2, expo:3, recup:3, d:"Empujas la línea. Ahogas la salida, pero un pelotazo te deja vendido."},
 "Medio":{ataque:0, orden:0, desgaste:0, expo:0, recup:0, d:"Línea a mitad de cancha. El estándar."},
 "Bajo": {ataque:-2,orden:4, desgaste:-1,expo:-4,recup:-2, d:"El bus estacionado. Compactos, esperan el error."}
};
const RITMOS={
 "Pausado":    {ataque:-1,orden:2, desgaste:-3,d:"La calman. Llegan enteros al final, generan menos."},
 "Normal":     {ataque:0, orden:0, desgaste:0, d:"Ni rápido ni lento."},
 "Vertiginoso":{ataque:3, orden:-2,desgaste:4, d:"Corren cada pelota. Media hora de infarto, segundo tiempo con plomo en las piernas."}
};
/* 7.998 · tope de cambios IFAB: 2 hasta 1994, 3 desde 1995, 5 desde 2020 (COVID, permanente 2022). */
function cambiosMaxEra(anio){
  anio=anio||((typeof E!=="undefined"&&E&&E.anio)||2026);
  if(anio>=2020) return 5;
  if(anio>=1995) return 3;
  return 2;
}
function ventanasMaxEra(anio){
  anio=anio||((typeof E!=="undefined"&&E&&E.anio)||2026);
  return anio>=2020?3:99;
}
/* 7.999 · lista de concentrados (nomina): 16 hasta 1994 (11+5), 18 hasta 2019 (11+7), 23 desde 2020 (11+12). */
function listaMaxEra(anio){
  anio=anio||((typeof E!=="undefined"&&E&&E.anio)||2026);
  if(anio>=2020) return 23;
  if(anio>=1995) return 18;
  return 16;
}
function bancaMaxEra(anio){ return Math.max(1, listaMaxEra(anio)-11); }
function dispPlantel(){
  const sanos=(E&&E.plantel||[]).filter(j=>!j.vendido&&!j.cedido&&!(j.lesion>0)), hab=sanos.filter(j=>!estaSuspendido(j));
  return hab.length>=14?hab:sanos;   /* 7.9156 · los suspendidos no juegan (si el plantel no da ni para la lista, el juego no se traba) */
}
/* 7.9156 · TARJETAS CON REGLAMENTO. Antes solo el que tenía el rasgo "cabeza caliente" se iba con dos amarillas (y 1 de cada 4
   veces): un jugador podía acumular tres amarillas y seguir jugando; el rival no veía nunca una tarjeta; el expulsado podía
   volver a entrar desde la banca, y una roja no te dejaba sin él para la fecha siguiente.
   Ahora: segunda amarilla = roja, siempre, para los dos equipos; roja directa (rara); con la roja la cancha queda con diez.
   Suspensiones por torneo: doble amarilla 1 fecha, roja directa 2, y al juntar 5 amarillas (después 8, 11…) otra fecha.
   Cuánto pesa jugar con uno menos: Vecer, Kopriva e Ichiba (2009), "Estimating the effect of the red card in soccer", J. of
   Quantitative Analysis in Sports 5(1): el que queda con diez baja a ~2/3 de su ritmo de gol y el otro sube ~5/4. */
/* cuántas: Observatorio del Fútbol CIES, partidos entre marzo de 2024 y marzo de 2025: el Campeonato Nacional saca 5,90 tarjetas por
   partido (es la liga con más tarjetas por falta de 63) y 0,35 rojas por partido (tercera entre 67). Antes el juego sacaba 0,8 y solo a ti. */
const TARJ={yo:0.112, el:0.112, directa:0.0024, conAmarilla:0.2, limites:[5,8,11,14,17,20]};
const HOMBRE_MENOS={suyo:0.67, otro:1.25};
function compTarjetas(part){ if(!part||part.tipo==="amistoso"||part.amistoso) return ""; return part.tipo==="liga"?"liga":String(part.torneo||part.tipo||"copa"); }
function estaSuspendido(j,part){
  if(!j||!j.susp) return false;
  part=part||(E&&E.calendario&&E.calendario[E.idx]);
  const k=compTarjetas(part); return !!(k&&j.susp[k]>0);
}
/* al terminar el partido: el que estaba suspendido cumple una; los de hoy quedan anotados. Devuelve los que se pierden la próxima */
function cerrarTarjetas(P){
  const k=compTarjetas(P&&P.part), out=[]; if(!k||!E||!E.plantel) return out;
  E.plantel.forEach(j=>{ if(j.susp&&j.susp[k]>0){ j.susp[k]--; if(!(j.susp[k]>0)) delete j.susp[k]; } });
  const exp=P.expulsados||[], poner=(j,n,por)=>{ j.susp=j.susp||{}; j.susp[k]=(j.susp[k]||0)+n; out.push({n:j.n,fechas:n,por:por}); };
  exp.forEach(x=>{ const j=E.plantel.find(p=>p.n===x.n); if(j) poner(j,x.doble?1:2,x.doble?"doble amarilla":"roja directa"); });
  Object.keys(P.amar||{}).forEach(n=>{ if(exp.some(x=>x.n===n)) return; const j=E.plantel.find(p=>p.n===n); if(!j) return;
    j.amarillas=j.amarillas||{}; j.amarillas[k]=(j.amarillas[k]||0)+1;
    if(TARJ.limites.indexOf(j.amarillas[k])>=0) poner(j,1,j.amarillas[k]+" amarillas"); });
  return out;
}
/* se va expulsado: sale del once, no puede volver y su lugar en la cancha queda vacío */
function expulsar(P,j,min,doble){
  if(!P||!j) return false;
  if(P.once.indexOf(j)>=0){
    P._fuera=P._fuera||{yo:[],el:[]};
    if(typeof _cvNombres==="function"){ const l=_cvNombres(P), k=l&&l.completos?l.completos.indexOf(j.n):-1; if(k>=0) P._fuera.yo.push(k); }
    P.once=P.once.filter(x=>x!==j); j.estado="banca";
    P._salieron=P._salieron||[]; P._salieron.push(j);
    j.minutosTemporada=(j.minutosTemporada||0)+(min-(j.minEntrada||0)); j.minEntrada=0;
    P.empuje-=1; P.orden-=1; P.tuvoRoja=true; P.diezYo=(P.diezYo||0)+1;   /* 6.25 · logro roja+gana. El peso de jugar con diez va en peligro() */
    (P.expulsados=P.expulsados||[]).push({n:j.n,doble:!!doble,min:min,pos:j.pos}); return true;
  }
  if(P.rivalPlantel.indexOf(j)>=0){
    P._fuera=P._fuera||{yo:[],el:[]}; P._fuera.el.push(_idxRivalCancha(P,j));
    P.rivalPlantel=P.rivalPlantel.filter(x=>x!==j); P.diezEl=(P.diezEl||0)+1; P.empuje+=0.6;
    (P.expulsadosRiv=P.expulsadosRiv||[]).push({n:j.n,doble:!!doble,min:min,pos:j.pos}); return true;
  }
  return false;
}
/* qué muñeco de la cancha es el rival j (el rival juega 4-4-2: 0 arquero · 1-4 defensas · 5-8 volantes · 9-10 delanteros) */
function _idxRivalCancha(P,j){
  const usados=(P._fuera&&P._fuera.el)||[], r={ARQ:[0],DEF:[1,2,3,4],VOL:[5,6,7,8],DEL:[9,10]}[j&&j.pos]||[5,6,7,8];
  const mismos=(P.rivalPlantel||[]).filter(x=>x.pos===(j&&j.pos)), libres=r.filter(i=>usados.indexOf(i)<0), k=mismos.indexOf(j);
  if(libres.length) return libres[Math.max(0,k)%libres.length];
  const otro=[1,2,3,4,5,6,7,8,9,10].filter(i=>usados.indexOf(i)<0); return otro.length?otro[otro.length-1]:10;
}
/* tarjeta del tramo, para cualquiera de los dos. El que ya tiene amarilla se cuida (y más si se lo pediste) */
function tarjetaTramo(P,min,mia){
  const gente=mia?P.once:P.rivalPlantel, am=mia?(P.amar=P.amar||{}):(P.amarRiv=P.amarRiv||{});
  const caliente=j=>!!(j.rasgos&&j.rasgos.indexOf("cabeza caliente")>=0), club=mia?"":" ("+P.part.rivalNombre+")";
  const cand=gente.filter(j=>j&&!(j.pos==="ARQ"&&am[j.n])); if(!cand.length) return null;
  const ganando=mia&&diffMarcador(P)>0;
  const j=eligePeso(cand,x=>({DEF:1.3,VOL:1.2,DEL:0.8,ARQ:0.25}[x.pos]||1)*(caliente(x)?(min>60?(ganando?1.8:2.6):1.5):1)
    *(am[x.n]?TARJ.conAmarilla*(caliente(x)?1.8:1):1)*(mia&&P.cuidado&&P.cuidado[x.n]?0.25:1)*(!mia&&P.apretado&&P.apretado[x.n]?4:1))||elige(cand);
  am[j.n]=(am[j.n]||0)+1; if(mia){ j.tarjetas=(j.tarjetas||0)+1; P.tarjetas.push(j.n); }
  if(am[j.n]>=2){
    expulsar(P,j,min,true);
    linea(P,min,"¡ROJA para "+j.n+club+"! Segunda amarilla"+(caliente(j)?": se le calentó la cabeza":"")+(mia?" y deja a los suyos con "+(11-P.diezYo)+".":". Ellos quedan con "+(11-P.diezEl)+"."),mia?"grave":"gol");
    return {tipo:mia?"roja":"rojaRival",min:min,quien:j.n,pos:j.pos};
  }
  linea(P,min,mia?(min>75?("Amarilla para "+j.n+". En este tramo duele más."):("Amarilla para "+j.n+(caliente(j)?", que juega siempre al límite.":"."))):"Amarilla para "+j.n+club+".",mia&&min>70?"grave":"");
  return {tipo:mia?"tarjeta":"tarjetaRival",min:min,quien:j.n,aFavor:!mia};
}
function rojaDirecta(P,min,mia){
  const gente=(mia?P.once:P.rivalPlantel).filter(x=>x&&x.pos!=="ARQ"); if(gente.length<8) return null;
  const j=eligePeso(gente,x=>({DEF:1.5,VOL:1.1,DEL:0.7}[x.pos]||1)*(x.rasgos&&x.rasgos.indexOf("cabeza caliente")>=0?2.5:1))||elige(gente);
  expulsar(P,j,min,false);
  linea(P,min,"¡ROJA DIRECTA para "+j.n+(mia?"":" ("+P.part.rivalNombre+")")+"! "+elige(["Llegó tarde y con los tacos arriba.","Era el último hombre.","Manotazo sin pelota; el juez lo vio de frente."])+(mia?" Quedan "+(11-P.diezYo)+".":" Ellos quedan con "+(11-P.diezEl)+"."),mia?"grave":"gol");
  return {tipo:mia?"roja":"rojaRival",min:min,quien:j.n,pos:j.pos,directa:true};
}
/* 7.9156 · EL OTRO TÉCNICO TAMBIÉN DIRIGE. Antes el rival terminaba con los mismos once y el mismo plan pasara lo que pasara.
   Ahora cambia jugadores (los de su plantel de verdad) y mueve el equipo: si va perdiendo, sale; si gana al final, se cierra */
function bancaRival(P){
  if(P._bancaRiv) return P._bancaRiv;
  let l=[]; try{ const id=idClubDe(P.part.rivalId||P.part.rivalNombre), pl=id&&typeof cpuPlantel==="function"?cpuPlantel(id):null;
    if(pl) l=pl.filter(j=>j&&!j.vendido&&P.rivalPlantel.indexOf(j)<0&&j.pos!=="ARQ").sort((a,b)=>(b.nivel||0)-(a.nivel||0)).slice(0,7); }catch(e){}
  return P._bancaRiv=l;
}
function planRivalQuiere(P,min){
  const d=diffMarcador(P);
  if((P.diezEl||0)>(P.diezYo||0)&&d<=0) return "cierra";
  if(d>0&&min>=58) return "ataca"; if(d<0&&min>=70) return "cierra";
  if(d===0&&min>=78&&(P.rival||0)>(P.ataque||0)+4) return "ataca";
  return "normal";
}
function rivalMueve(P,min){
  if(!P||min<50||P.tanda) return null;
  const quiere=planRivalQuiere(P,min), cambioPlan=quiere!==(P.rivalPlan||"normal")&&min-(P._rivPlanMin||0)>=9;
  const quedan=(P.cambiosMax||3)-(P.rivCambios||0);
  if(!cambioPlan&&!(quedan>0&&min>=55&&Math.random()<0.085)) return null;
  if(cambioPlan){ P.rivalPlan=quiere; P._rivPlanMin=min; }
  const plan=P.rivalPlan||"normal", banca=bancaRival(P), riv=P.part.rivalNombre||"el rival"; let sale=null, entra=null;
  if(quedan>0&&banca.length){
    const entraPos=plan==="ataca"?["DEL","VOL"]:(plan==="cierra"?["DEF","VOL"]:null), salePos=plan==="ataca"?["DEF","VOL"]:(plan==="cierra"?["DEL","VOL"]:null);
    const de=(l,ps)=>{ for(let i=0;ps&&i<ps.length;i++){ const f=l.filter(x=>x.pos===ps[i]); if(f.length) return elige(f.slice(0,2)); } return null; };
    entra=de(banca,entraPos)||elige(banca.slice(0,4));
    sale=(salePos?de(P.rivalPlantel.slice().reverse().filter(x=>x.pos!=="ARQ"),salePos):null)||elige(P.rivalPlantel.filter(x=>x.pos===entra.pos))||elige(P.rivalPlantel.filter(x=>x.pos!=="ARQ"));
    if(sale&&entra){ P.rivalPlantel=P.rivalPlantel.map(x=>x===sale?entra:x); P._bancaRiv=banca.filter(x=>x!==entra); P.rivCambios=(P.rivCambios||0)+1; P.cansRiv=Math.max(0,(P.cansRiv||0)*0.86); }
  }
  if(!cambioPlan&&!(sale&&entra)) return null;
  linea(P,min,(sale&&entra?"Cambio en "+riv+": entra "+entra.n+" por "+sale.n+". ":"")+(cambioPlan?(plan==="ataca"?riv+" adelanta las líneas y sale a buscarlo.":(plan==="cierra"?riv+" se mete atrás a cuidar lo que tiene.":riv+" vuelve a su plan.")):""),"cambio");
  return {tipo:"cambioRival",min:min,sale:sale&&sale.n,entra:entra&&entra.n,pos:entra&&entra.pos,plan:plan,cambioPlan:cambioPlan};
}
function bancaIdeal(once){
  once=once||[];
  const disp=dispPlantel().filter(j=>once.indexOf(j)<0);
  const n=bancaMaxEra();
  const arqs=disp.filter(j=>j.pos==="ARQ").sort((a,b)=>scoreOnce(b)-scoreOnce(a));
  const resto=disp.filter(j=>j.pos!=="ARQ").sort((a,b)=>scoreOnce(b)-scoreOnce(a));
  const out=[];
  if(arqs[0]) out.push(arqs[0]);
  resto.forEach(j=>{ if(out.length<n) out.push(j); });
  arqs.slice(1).forEach(j=>{ if(out.length<n && out.indexOf(j)<0) out.push(j); });
  return out.slice(0,n);
}
function listaIdeal(once){
  once=once||onceIdeal();
  const cupo=bancaMaxEra();
  if(E.tactica && Array.isArray(E.tactica.bancaManual) && E.tactica.bancaManual.length){
    const disp=dispPlantel().filter(j=>once.indexOf(j)<0);
    let banca=E.tactica.bancaManual.map(n=>disp.find(j=>j.n===n)).filter(Boolean);
    if(banca.length<cupo){
      const extra=bancaIdeal(once).filter(j=>banca.indexOf(j)<0);
      banca=banca.concat(extra).slice(0,cupo);
    }
    return once.concat(banca.slice(0,cupo));
  }
  return once.concat(bancaIdeal(once));
}
function estrellasCortadas(once){
  once=once||onceIdeal();
  const lista=listaIdeal(once);
  const names=lista.map(j=>j&&j.n);
  return dispPlantel().filter(j=>names.indexOf(j.n)<0 && ((j.nivel||0)>=74 || (j.rasgos&&(j.rasgos.indexOf("ídolo")>=0||j.rasgos.indexOf("capitán")>=0))));
}
function calcularDescuento(P){
  const goles=(P.gl||0)+(P.gv||0);
  const cambios=P.cambios||0;
  const tarj=(P.tarjetas||[]).length;
  const les=(P.lesionados||[]).length;
  let n=2+Math.min(2,goles)+(cambios>=3?1:0)+(tarj>=3?1:0)+(les?1:0);
  return (typeof clamp==="function")?clamp(n,2,7):Math.max(2,Math.min(7,n));
}
function topePartido(P){
  if(P && P.tanda) return P.min||120;
  if(P && P.prorroga===2) return 120;
  if(P && P.prorroga===1) return 105;
  return 90+(P&&P.descuento2||0);
}
function textoReloj(P,pausado){
  if(!P) return "";
  const p=pausado?"⏸ ":"";
  if(P.terminado) return "Final del partido";
  if(P.tanda){
    const t=P.tanda;
    return p+"Tanda "+(t.yo||0)+"-"+(t.el||0)+(t.done?(t.gano?" · pasamos":" · fuera"):"");
  }
  if(P.prorroga===1) return p+"Prórroga "+P.min+"' · 1E";
  if(P.prorroga===2) return p+"Prórroga "+P.min+"' · 2E";
  if(P.min<45) return p+"Minuto "+P.min+" · 1T";
  if(P.min<90) return p+"Minuto "+P.min+" · 2T";
  const extra=Math.max(1,P.min-90);
  const cupo=P.descuento2||0;
  return p+"90+"+extra+(cupo?" · descuento "+cupo+"'":" · descuento");
}
/* 7.9005 · llave que no puede quedar empatada: copa KO, playoff de 4°s, final única. */
function esLlaveDirecta(part){
  if(!part) return false;
  if(part.fase==="playoff4") return true;
  if(part.tipo!=="copa") return false;
  const r=String(part.ronda||"");
  if(/Grupo|Fase de grupos|Zona\s/i.test(r)) return false;
  return true;
}
function pideProrroga(part){
  if(!part) return false;
  /* Copa Argentina: bases reales, partido único SIN alargue (documentado en el juego). */
  if(/Copa Argentina/i.test(part.torneo||"")) return false;
  return esLlaveDirecta(part);
}
function esPartidoUnicoDesempate(part){
  if(!esLlaveDirecta(part)) return false;
  if(part.fase==="playoff4") return true;
  const r=String(part.ronda||""), t=String(part.torneo||"");
  if(/Copa Argentina/i.test(t)) return true;
  if(/FINAL/i.test(r) && /Copa Chile/i.test(t)) return true;
  if(/Primera fase/i.test(r)) return true;
  if(typeof esEraHardcode==="function" && typeof E!=="undefined" && E && !esEraHardcode(E.eraBase) && part.tipo==="copa") return true;
  const same=((typeof E!=="undefined"&&E&&E.calendario)||[]).filter(function(p){
    return p && p.tipo==="copa" && p.torneo===part.torneo && p.ronda===part.ronda;
  });
  return same.length<=1;
}
function marcadorDefine(P){
  if(!P||!P.part) return {necesita:false, yo:0, otro:0};
  const [yo,otro]=miMarcador(P);
  if(P.diosForzar) return {necesita:false, yo:yo, otro:otro};
  if(!esLlaveDirecta(P.part)) return {necesita:false, yo:yo, otro:otro};
  if(esPartidoUnicoDesempate(P.part)) return {necesita:yo===otro, yo:yo, otro:otro};
  const part=P.part;
  const same=((E&&E.calendario)||[]).filter(function(p){
    return p && p.tipo==="copa" && p.torneo===part.torneo && p.ronda===part.ronda;
  });
  const pending=same.filter(function(p){ return !p.jugado && p!==part; });
  if(pending.length) return {necesita:false, yo:yo, otro:otro};
  const key=/Copa Chile/i.test(part.torneo||"") ? ("CC-"+part.ronda) : part.ronda;
  const acc=(E.flags&&E.flags.copaAcum&&E.flags.copaAcum[key])||{gf:0,gc:0};
  return {necesita:(acc.gf+yo)===(acc.gc+otro), yo:yo, otro:otro, acumYo:acc.gf+yo, acumEl:acc.gc+otro};
}
function ordenTanda(once){
  const c=(once||[]).filter(function(j){ return j && j.pos!=="ARQ"; });
  const punt=function(j){
    return (j.nivel||60)
      +((j.rasgos&&j.rasgos.indexOf("penales")>=0)?25:0)
      +((j.rasgos&&(j.rasgos.indexOf("frio de definicion")>=0||j.rasgos.indexOf("definición")>=0))?12:0);
  };
  return c.slice().sort(function(a,b){ return punt(b)-punt(a); });
}
function tandaPuedeCortar(t){
  if(!t) return false;
  const nYo=t.seq.filter(function(x){ return x.lado==="yo"; }).length;
  const nEl=t.seq.filter(function(x){ return x.lado==="el"; }).length;
  if(nYo<5 || nEl<5){
    const remainYo=5-nYo, remainEl=5-nEl;
    if(t.yo+remainYo < t.el) return true;
    if(t.el+remainEl < t.yo) return true;
    return false;
  }
  if(nYo===nEl && nYo>=5 && t.yo!==t.el) return true;
  return false;
}
function iniciarTanda(P){
  if(!P) return {tipo:"fin",min:0};
  const mios=ordenTanda(P.once);
  const sus=(P.rivalPlantel||[]).filter(function(x){ return x && x.pos!=="ARQ"; });
  P.tanda={yo:0, el:0, seq:[], done:false, gano:false, mios:mios, sus:sus};
  if(typeof linea==="function") linea(P,P.min,"Siguen empate. Se van a la tanda de penales.","grave");
  return {tipo:"tanda", min:P.min};
}
function tandaDecide(P, aFavor){
  const t=P.tanda, n=t.seq.filter(function(x){ return x.lado===(aFavor?"yo":"el"); }).length, l=(aFavor?t.mios:t.sus)||[];
  const j=l[n % Math.max(1,l.length)]||{n:aFavor?"tu pateador":"el rival",nivel:70}, arq=arqueroDe(aFavor?P.rivalPlantel:P.once)||{nivel:70}, x=Math.random();
  return {j:j,res:cobrarPenal(j,arq)?"gol":(x<0.68?"atajada":(x<0.88?"afuera":"palo"))};
}
function cobrarTandaAuto(P, aFavor, pre){   /* 7.9163 · pre = tandaDecide(P,aFavor): la cancha ya lo mostró */
  const t=P.tanda; if(!t) return false;
  const g=pre||tandaDecide(P,aFavor), pat=g.j, gol=g.res==="gol";
  t.seq.push({lado:aFavor?"yo":"el", gol:!!gol, n:pat.n});
  if(gol){ if(aFavor) t.yo++; else t.el++; }
  if(typeof linea==="function"){
    linea(P,P.min,
      (aFavor?(pat.n+" "):( (P.part&&P.part.rivalNombre)||"el rival")+" ("+pat.n+") ")+(gol?"la manda adentro.":"falla.")+" Tanda "+t.yo+"-"+t.el+".",
      gol?"gol":"grave");
  }
  return !!gol;
}
function cerrarTanda(P){
  const t=P.tanda; if(!t) return;
  t.done=true;
  t.gano=t.yo>t.el;
  if(P.part) P.part.penales={yo:t.yo, el:t.el, gano:t.gano};
  if(typeof linea==="function"){
    linea(P,P.min, t.gano
      ? ("¡Pasamos en penales "+t.yo+"-"+t.el+"!")
      : ("Fuera en penales "+t.yo+"-"+t.el+"."), "grave");
  }
}
function simularTanda(P){
  if(!P) return null;
  if(!P.tanda) iniciarTanda(P);
  const t=P.tanda;
  let guard=0;
  while(!t.done && guard++<28){
    const nYo=t.seq.filter(function(x){ return x.lado==="yo"; }).length;
    const nEl=t.seq.filter(function(x){ return x.lado==="el"; }).length;
    const tocaYo=nYo<=nEl;
    cobrarTandaAuto(P, tocaYo);
    if(tandaPuedeCortar(t)) cerrarTanda(P);
  }
  if(!t.done) cerrarTanda(P);
  return t;
}
function intentarDesempate(P){
  if(!P) return {tipo:"fin",min:0};
  if(P.tanda) return {tipo:P.tanda.done?"tandaFin":"tanda", min:P.min};
  const d=marcadorDefine(P);
  if(!d.necesita) return {tipo:"fin", min:P.min};
  if(pideProrroga(P.part) && !P.prorroga){
    P.prorroga=1;
    if(typeof linea==="function") linea(P,P.min,"Empate "+((typeof marcadorTxt==="function")?marcadorTxt(P):"")+". Hay prórroga: treinta minutos más.","grave");
    return {tipo:"prorroga", min:P.min};
  }
  if(P.prorroga===1 && P.min>=105){
    P.prorroga=2;
    if(typeof linea==="function") linea(P,105,"Descanso de la prórroga. Van "+((typeof marcadorTxt==="function")?marcadorTxt(P):"")+".","grave");
    return {tipo:"prorrogaHT", min:105};
  }
  if(P.prorroga===2 && P.min>=120){
    /* 7.9035 · d.necesita ya mira el GLOBAL: en una llave a dos partidos el marcador
       de la vuelta puede no estar empatado y el global sí (antes se cortaba sin tanda) */
    return iniciarTanda(P);
  }
  if(!pideProrroga(P.part)) return iniciarTanda(P);
  return {tipo:"fin", min:P.min};
}

/* ---------- pizarra libre ----------
   La cancha es una grilla de 5 columnas (0=izq … 4=der) × 5 filas
   (0=nuestra defensa … 4=ataque rival). Cada titular ocupa una celda.
   De la distribución se deduce la forma táctica (ataque/orden/ancho),
   permitiendo esquemas asimétricos o bizarros. */
const PIZ_FILAS=5, PIZ_COLS=5;
/* Posiciones por defecto a partir de una formación clásica. */
function pizarraDesdeFormacion(once){
  const f=FORMACIONES[E.tactica.form]||FORMACIONES["4-4-2"];
  const piz=[];
  const arq=once.filter(j=>j.pos==="ARQ").slice(0,1);
  const resto=once.filter(j=>!arq.includes(j));
  const filaDe=(idx)=>{ // reparte por líneas def/vol/del
    if(idx<f.def) return 1;
    if(idx<f.def+f.vol) return 2;
    return 3;
  };
  const porFila={1:[],2:[],3:[]};
  resto.forEach((j,i)=>{ (porFila[filaDe(i)]=porFila[filaDe(i)]||[]).push(j); });
  if(arq[0]) piz.push({n:arq[0].n,pos:"ARQ",r:0,c:2});
  [1,2,3].forEach(r=>{
    const linea=porFila[r]||[];
    linea.forEach((j,i)=>{
      const c=linea.length===1?2:Math.round(i*(PIZ_COLS-1)/(linea.length-1));
      piz.push({n:j.n,pos:j.pos,r:r,c:c});
    });
  });
  return piz;
}
/* Deduce la forma táctica desde las celdas ocupadas. */
function formaLibre(piz){
  if(!piz||!piz.length) return null;
  const out=piz.filter(p=>p.pos!=="ARQ");
  if(!out.length) return null;
  const avgR=out.reduce((s,p)=>s+p.r,0)/out.length;                 // 0..4
  const def=out.filter(p=>p.r<=1).length, atk=out.filter(p=>p.r>=3).length;
  const cols=out.map(p=>p.c), meanC=cols.reduce((a,b)=>a+b,0)/cols.length;
  const spread=Math.sqrt(cols.reduce((s,c)=>s+(c-meanC)*(c-meanC),0)/cols.length);
  const asim=Math.abs(meanC-(PIZ_COLS-1)/2);
  return {
    ataque:(avgR-2)*3 + (atk-2)*2,
    orden:(2-avgR)*2.5 + (def-3)*2 - asim*1.6,
    ancho:(spread-1.3)*2
  };
}
function scoreOnce(j){
  const same=dispPlantel().filter(x=>x.pos===j.pos)
    .sort((a,b)=>b.nivel-a.nivel);
  const i=same.findIndex(x=>x.n===j.n);
  const rolN=i>1?-7:(i===1?-2:0);
  return j.nivel*0.52+(j.forma||70)*0.20+(j.moral||70)*0.18-((j.cansancio||0)*0.35)+rolN;
}
function onceIdeal(){
  const disp=dispPlantel();   /* 7.9156 · sin lesionados ni suspendidos */
  /* 6.8 · XI manual: si el DT armó su once, se respeta (y se completa si alguno se lesionó/vendió) */
  if(E.tactica && Array.isArray(E.tactica.xiManual) && E.tactica.xiManual.length){
    let once=E.tactica.xiManual.map(n=>disp.find(j=>j.n===n)).filter(Boolean);
    if(once.length<11){
      const resto=disp.filter(j=>once.indexOf(j)<0).sort((a,b)=>scoreOnce(b)-scoreOnce(a));
      once=once.concat(resto.slice(0,11-once.length));
    }
    if(once.length>=11) return once.slice(0,11);
  }
  const f=FORMACIONES[E.tactica.form]||FORMACIONES["4-4-2"];
  const pick=(pos,n)=>disp.filter(j=>j.pos===pos).sort((a,b)=>scoreOnce(b)-scoreOnce(a)).slice(0,n);
  let once=pick("ARQ",1).concat(pick("DEF",f.def),pick("VOL",f.vol),pick("DEL",f.del));
  if(once.length<11){
    const resto=disp.filter(j=>!once.includes(j)).sort((a,b)=>scoreOnce(b)-scoreOnce(a));
    once=once.concat(resto.slice(0,11-once.length));
  }
  return once;
}
function esClasico(part){
  const grandes=["CC","UCH","UC"];
  const riv=part&&part.rivalId;
  if(grandes.indexOf(E.club)>=0 && grandes.indexOf(riv)>=0) return true;
  /* 7.00 · rivalidades regionales de los clubes nuevos */
  if(typeof esRivalidadRegional==="function" && esRivalidadRegional(E.club,riv)) return true;
  return false;
}
function fuerzaEquipo(once){
  if(!once.length) return 40;
  /* 7.9029 · escala 1:1 con el nivel (la misma de fuerzaRival). La vieja
     (nivel×0,68 + constantes) aplastaba todo a ~70: con un chico eras grande y
     con un grande eras del montón. Las partidas viejas siguen con la vieja. */
  const v2=(typeof E!=="undefined"&&E&&E._fuerzaV===2);
  const base=v2
    ? once.reduce((s,j)=>s+j.nivel+((j.forma||70)-70)*0.16+((j.moral||70)-70)*0.10-(j.cansancio||0)*0.22,0)/once.length
    : once.reduce((s,j)=>s+j.nivel*0.68+j.forma*0.16+j.moral*0.10-(j.cansancio||0)*0.22,0)/once.length;
  const f=FORMACIONES[E.tactica.form]||FORMACIONES["4-4-2"];
  const es=ESTILOS[E.tactica.estilo]||ESTILOS["Equilibrado"];
  const pr=PRESIONES[E.tactica.presion]||PRESIONES["Media"];
  const me=MENTALIDADES[E.tactica.mentalidad]||MENTALIDADES["Equilibrado"];
  const bl=(typeof BLOQUES!=="undefined"&&BLOQUES[E.tactica.bloque])||{ataque:0,orden:0,desgaste:0};
  const rt=(typeof RITMOS!=="undefined"&&RITMOS[E.tactica.ritmo])||{ataque:0,orden:0,desgaste:0};
  const libre=(E.tactica.pizarra&&E.tactica.pizarra.length)?formaLibre(E.tactica.pizarra):null;
  const shape=libre||f.ef;
  /* 6.13 · roles/duties por jugador (estilo FM): la suma de duties inclina al equipo */
  let rolA=0, rolO=0;
  if(E.tactica.roles){
    once.forEach(j=>{ const d=E.tactica.roles[j.n];
      if(d==="ofe"){ rolA+=1.3; rolO-=1.0; } else if(d==="def"){ rolA-=1.0; rolO+=1.3; } });
  }
  return {
    base:base,
    ataque:base+((shape.ataque||0)+es.ataque+pr.ataque+me.ataque+(bl.ataque||0)+(rt.ataque||0))*1.2+(E.ind.moral-55)*0.08+(shape.ancho||0)*0.6+rolA*1.1,
    orden:base+((shape.orden||0)+es.orden+pr.orden+me.orden+(bl.orden||0)+(rt.orden||0))*1.2+(E.ind.plantel-55)*0.05+rolO*1.1,
    desgaste:es.desgaste+pr.desgaste+me.desgaste+(bl.desgaste||0)+(rt.desgaste||0)
  };
}
/* 7.99952 · snapshot del plan táctico (mentalidad/estilo/presión/bloque/ritmo).
   Sirve para reaplicar en vivo sin resetear goles, empuje ni momentos. */
function snapshotPlan(once){
  once=once||[];
  const fz=fuerzaEquipo(once);
  if(!fz||typeof fz!=="object") return {ataque:40,orden:40,desgaste:0,recup:0,expo:0};
  const pr=(typeof PRESIONES!=="undefined"&&PRESIONES[E.tactica.presion])||{recup:0,expo:0};
  const me=(typeof MENTALIDADES!=="undefined"&&MENTALIDADES[E.tactica.mentalidad])||{recup:0,expo:0};
  const bl=(typeof BLOQUES!=="undefined"&&BLOQUES[E.tactica.bloque])||{recup:0,expo:0};
  return {
    ataque:fz.ataque, orden:fz.orden, desgaste:fz.desgaste,
    recup:(pr.recup||0)+(me.recup||0)+(bl.recup||0),
    expo:(pr.expo||0)+(me.expo||0)+(bl.expo||0)
  };
}
function reaplicarPlan(P){
  if(!P||!E||!E.tactica) return null;
  const prev=P._planSnap||snapshotPlan(P.once||[]);
  const now=snapshotPlan(P.once||[]);
  P.ataque+=(now.ataque-prev.ataque);
  P.orden+=(now.orden-prev.orden);
  P.desgaste+=(now.desgaste-prev.desgaste);
  P.recup=(P.recup||0)+(now.recup-prev.recup);
  P.expo=(P.expo||0)+(now.expo-prev.expo);
  P._planSnap=now;
  P._ajustes=(P._ajustes||0)+1;
  if(P._ajustes>=3){ P.orden-=1.1; } /* demasiado retoque: el equipo se mareá */
  return now;
}
/* 6.7 · detecta la formación desde la pizarra (incl. bizarras tipo 2-4-4) */
function formacionDetectada(piz){
  if(!piz||!piz.length) return null;
  const out=piz.filter(p=>p.pos!=="ARQ");
  if(out.length<9) return null;
  const def=out.filter(p=>p.r<=1).length;
  const del=out.filter(p=>p.r>=3).length;
  const vol=out.length-def-del;
  return def+"-"+vol+"-"+del;
}
/* ============================================================
   6.30 · QUÍMICA DEL EQUIPO
   Los que se llevan bien rinden más. La química de un par es
   determinística (edad, rasgos compartidos, de la casa, partidos
   juntos, y un "click/roce" fijo por par) → estable, no azar por
   partido. Se dibuja en la pizarra y suma/resta nivel real.
   ============================================================ */
/* 7.9052 · partidos jugados juntos por cada par del once */
function registrarJuntos(once){
  if(!E||!once) return;
  E.juntos=E.juntos||{};
  for(let i=0;i<once.length;i++) for(let j=i+1;j<once.length;j++){
    const a=once[i].n, b=once[j].n, k=a<b?a+"|"+b:b+"|"+a;
    E.juntos[k]=(E.juntos[k]||0)+1;
  }
  /* poda: solo pares de jugadores que siguen en el plantel (la partida no crece sin fin) */
  const ks=Object.keys(E.juntos);
  if(ks.length>1500){
    const vivos={}; (E.plantel||[]).forEach(x=>{ if(!x.vendido) vivos[x.n]=1; });
    ks.forEach(k=>{ const pr=k.split("|"); if(!vivos[pr[0]]||!vivos[pr[1]]) delete E.juntos[k]; });
  }
}
function hashStr(s){ let h=0; for(let i=0;i<(s||"").length;i++){ h=(h*31+s.charCodeAt(i))|0; } return h; }
function quimicaPar(a,b){
  if(!a||!b||a===b) return 50;
  const key=a.n<b.n?a.n+"|"+b.n:b.n+"|"+a.n;
  let q=52;
  const de=Math.abs((a.edad||25)-(b.edad||25));
  q+= de<=3?12:(de<=6?4:(de>=10?-10:0));
  const rs=(a.rasgos||[]).filter(r=>(b.rasgos||[]).indexOf(r)>=0).length;
  q+= rs*6;
  if((a.rasgos||[]).indexOf("de la casa")>=0 && (b.rasgos||[]).indexOf("de la casa")>=0) q+=10;
  /* 7.9052 · la química crece con partidos JUNTOS en el once (continuidad), no con partidos sueltos */
  if(E&&E.juntos) q+= Math.min(14,(E.juntos[a.n<b.n?a.n+"|"+b.n:b.n+"|"+a.n]||0)*0.7);
  else q+= Math.min(10,(Math.min(a.partidos||0,b.partidos||0))/8);
  q+= (Math.abs(hashStr(key))%25)-12;   /* click (+) o roce (−) fijo del par */
  return clamp(Math.round(q),5,99);
}
/* pares "conectados": vecinos en la pizarra (dist<=2) o, si no hay, misma línea */
function paresConectados(once){
  const piz=E.tactica&&E.tactica.pizarra;
  const posDe={};
  if(piz){ piz.forEach(p=>{ posDe[p.n]={r:p.r,c:p.c}; }); }
  const pares=[];
  for(let i=0;i<once.length;i++) for(let j=i+1;j<once.length;j++){
    const a=once[i],b=once[j]; let conecta=false;
    if(piz && posDe[a.n] && posDe[b.n]){
      const d=Math.abs(posDe[a.n].r-posDe[b.n].r)+Math.abs(posDe[a.n].c-posDe[b.n].c);
      conecta=d<=2;
    } else { conecta=(a.pos===b.pos); }
    if(conecta) pares.push([a,b]);
  }
  return pares;
}
function quimicaEquipo(once){
  const pares=paresConectados(once);
  const lazos=pares.map(([a,b])=>{ const q=quimicaPar(a,b); return {a:a.n,b:b.n,q:q,bueno:q>=64,malo:q<=42}; });
  if(!lazos.length) return {prom:55,bono:0,lazos:[],buenos:0,malos:0,total:0};
  const total=lazos.length;
  const buenos=lazos.filter(l=>l.bueno).length;
  const malos=lazos.filter(l=>l.malo).length;
  const media=lazos.reduce((s,l)=>s+l.q,0)/total;
  /* 3.a · antes se promediaba a secas y se aplastaba cerca de 52 (nunca pasaba de ~56).
     Ahora la media se AMPLIFICA con el balance bueno/malo de los lazos conectados, así
     juntar a los que congenian se nota de verdad y se puede llegar alto (o bajo). */
  let prom=Math.round(media + (buenos-malos)/total*40);
  prom=clamp(prom,15,100);   /* 7.9089 · con duplas trabajadas se llega a 100 (pizarra-auto.js) */
  /* 7.9079 · la química heredada se EXPRESA con partidos juntos: al llegar el DT pesa el 40 % y llega
     al 100 % cuando el once suma ~12 partidos juntos. Antes una partida nueva arrancaba con −4 a +5,3
     según un sorteo por pareja (medido en 47 clubes) y eso movía ±0,3 pts/partido (doctor motor_vs_ia). */
  let jm=0; if(E&&E.juntos){ pares.forEach(([a,b])=>{ jm+=E.juntos[a.n<b.n?a.n+"|"+b.n:b.n+"|"+a.n]||0; }); jm/=pares.length; }
  const expresa=clamp(0.4+jm/20,0.4,1);
  const bono=clamp((prom-55)/6,-4,6)*expresa;
  return {prom:prom,bono:bono,lazos:lazos,buenos:buenos,malos:malos,total:total,expresa:expresa};
}
/* 7.10 · árbitro con nombre (ficticio) y sesgo visible. Determinista por fixture
   para que la previa y el partido muestren el mismo. NUNCA usa nombres de árbitros reales. */
const ARB_ESTILOS=[
  {k:"parejo",      d:"la lleva pareja, cobra lo justo",   cartas:1.0,  casero:0},
  {k:"casero",      d:"fama de cobrar para el local",       cartas:1.0,  casero:1},
  {k:"tarjetero",   d:"saca tarjeta por cualquier cosa",    cartas:1.5,  casero:0},
  {k:"estricto",    d:"riguroso, no deja pasar una",        cartas:1.25, casero:0},
  {k:"deja jugar",  d:"guarda las tarjetas, deja jugar",    cartas:0.7,  casero:0}
];
function arbitroDe(part){
  const key="arb"+((part&&part.fecha)||"x")+((part&&(part.rivalId||part.rivalNombre))||"")+((typeof E!=="undefined"&&E&&E.anio)||"");
  const rr=azarFijo(semilla(key));
  const pila=NOMBRES_PILA[Math.floor(rr()*NOMBRES_PILA.length)];
  const ape=APELLIDOS[Math.floor(rr()*APELLIDOS.length)];
  const est=ARB_ESTILOS[Math.floor(rr()*ARB_ESTILOS.length)];
  return {n:pila+" "+ape, estilo:est.k, desc:est.d, cartas:est.cartas, casero:est.casero};
}
function tieneRasgo(j,r){ return !!(j&&j.rasgos&&j.rasgos.indexOf(r)>=0); }
function contarRasgo(once,r){ return (once||[]).filter(j=>tieneRasgo(j,r)).length; }
function aplicarBonoRasgos(P){
  const once=P.once||[];
  const vel=contarRasgo(once,"velocidad");
  const aer=contarRasgo(once,"juego aéreo");
  const gol=contarRasgo(once,"goleador");
  const con=contarRasgo(once,"contención");
  if(vel){ P.ataque+=Math.min(3.2,vel*0.9); P.empuje+=Math.min(1.8,vel*0.45); }
  if(gol){ P.ataque+=Math.min(2.8,gol*1.05); }
  if(con){ P.orden+=Math.min(3.4,con*1.05); P.rival=Math.max(0,(P.rival||0)-Math.min(1.8,con*0.5)); }
  if(aer){ P.ataque+=Math.min(1.6,aer*0.4); P.orden+=Math.min(1.4,aer*0.35); }
  P.rasgoBono={vel:vel,aereo:aer,gol:gol,cont:con};
}
var MOTOR_AJUSTE={c:5,s:0.5}; /* medido con devCalibrarMotor: brecha ≈ 0 en CC, UCH, AUD, LIM */
/* 7.9158 · cada partida guardada tiene su número: un partido a medias solo vale en la partida donde empezó */
function partidaId(){ if(!E) return null; if(!E._pid) E._pid=Date.now().toString(36)+Math.floor(Math.random()*1e9).toString(36); return E._pid; }
function iniciarPartido(part,modo){
  const once=onceIdeal();
  const lista=listaIdeal(once);
  const fz=fuerzaEquipo(once);
  const qui=quimicaEquipo(once);   /* 6.30 · la química suma nivel real */
  let bonoLocal=part.local?4.5+modSuma("local"):-2;
  let bonoTorneo=part.tipo==="copa"?modSuma("copa"):modSuma("liga");
  const arb=modSuma("arbitraje");
  let rivalBase=part.fuerzaRival+(part.local?0:3);
  /* 7.9029 · el motor en vivo amplificaba la diferencia de fuerza respecto del
     modelo con que la IA juega entre sí (medido con devCalibrarMotor): el club
     del jugador sacaba hasta +0,7 pts por partido de más. Se corrige en la
     entrada, no en la lógica del partido. Solo partidas nuevas (escala v2). */
  if(typeof E!=="undefined"&&E&&E._fuerzaV===2&&typeof MOTOR_AJUSTE!=="undefined"&&MOTOR_AJUSTE){
    const mioEff=(fz.ataque+fz.orden)/2;
    rivalBase+=MOTOR_AJUSTE.c+(mioEff-rivalBase)*MOTOR_AJUSTE.s;
  }
  const cl=(typeof CLIMAS!=="undefined"&&CLIMAS[part.clima])||{desgaste:0,precision:1};
  const pr=PRESIONES[E.tactica.presion]||PRESIONES["Media"];
  const me=MENTALIDADES[E.tactica.mentalidad]||MENTALIDADES["Equilibrado"];
  const bl=(typeof BLOQUES!=="undefined"&&BLOQUES[E.tactica.bloque])||{recup:0,expo:0};
  const P={
    part:part, modo:modo||"simular", min:0, gl:0, gv:0, once:once, lista:lista, rivalPlantel:plantelRival(part.rivalId||part.rivalNombre,part.fuerzaRival),
    ataque:fz.ataque+bonoLocal+bonoTorneo+arb, orden:fz.orden+bonoLocal*0.6+bonoTorneo+arb,
    desgaste:fz.desgaste+(cl.desgaste||0), cansancio:0, rival:rivalBase, empuje:0, riesgoPlan:0,
    recup:(pr.recup||0)+(me.recup||0)+(bl.recup||0), expo:(pr.expo||0)+(me.expo||0)+(bl.expo||0),
    precClima:cl.precision||1, arb:arb,
    lineas:[], goleadores:[], tarjetas:[], lesionados:[], ticker:[], terminado:false,
    _pid:partidaId(),   /* 7.9158 · de qué partida es (ver partidoEnCurso) */
    momentos:momentosPartido(part), momentoIdx:0, fase:"equilibrio",
    clasico:esClasico(part), var:((E&&E.anio)||0)>=2016,
    iner:{cor:0,ataj:0,falta:0}, _varHold:false, _skipVar:false,
    prorroga:0, tanda:null,
    cambios:0, cambiosMax:cambiosMaxEra((E&&E.anio)||2026),
    ventanas:0, ventanasMax:ventanasMaxEra((E&&E.anio)||2026),
    descuento2:0, _descDicho:false, _htDicho:false, _salieron:[]
  };
  P.once.forEach(j=>{ j.estado="once"; });
  lista.forEach(j=>{ if(P.once.indexOf(j)<0) j.estado="banca"; });
  const namesLista=lista.map(j=>j&&j.n);
  P.cortados=dispPlantel().filter(j=>namesLista.indexOf(j.n)<0);
  P.cortados.forEach(j=>{
    if((j.nivel||0)>=74 || (j.rasgos&&(j.rasgos.indexOf("ídolo")>=0||j.rasgos.indexOf("capitán")>=0))){
      j.moral=clamp((j.moral||70)-3,0,100);
    }
    j.estado="corte";
  });
  P.stats={pos:0.5, remMio:0, remRiv:0, arcMio:0, arcRiv:0, corMio:0, corRiv:0};   /* 7.10 · stats de transmisión */
  P.arbitro=arbitroDe(part);   /* 7.10 · árbitro con sesgo visible */
  P._planSnap=snapshotPlan(P.once);
  P._ajustes=0;
  if(P.arbitro.casero){ if(part.local){ P.ataque+=2.5; P.orden+=1.5; } else { P.rival+=2.5; } }
  P.quimica=qui; P.empuje+=qui.bono; P.orden+=qui.bono*0.5;   /* 6.30 · química al ruedo */
  if(typeof aplicarBonoRasgos==="function") aplicarBonoRasgos(P);
  /* 6.33 · el clima de prensa (lo que dejaste en la conferencia) empuja o pesa */
  if(E.grupos && E.grupos.prensa){ P.empuje+=clamp(E.grupos.prensa.aprob/90,-0.7,0.7); }
  if(P.clasico){ P.empuje+=1.4; P.desgaste+=1.2; P.rival+=1.5;
    const casa=P.once.filter(j=>j.rasgos&&j.rasgos.indexOf("de la casa")>=0).length;   /* 6.20 · los de la casa se agrandan en el clásico */
    if(casa) P.empuje+=Math.min(4,casa*2);
    /* 6.21 · barra contenta (3 pactos) = caldera de local, pero más riesgo de incidente */
    if(part.local && typeof barraContenta==="function" && barraContenta()){ P.empuje+=2; aplicarEfectos({riesgo:4}); }
  }
  /* 6.21 · pacto roto: la barra silba y el equipo lo siente los primeros minutos */
  if(part.local && E.barra && E.barra.roto){ P.empuje-=1.5; P.barraSilba=true; }
  if(part.tipo==="copa"){ P.empuje+=0.8; P.desgaste+=0.6; }
  /* 7 · Modo Dios: forzar ganar el próximo (se consume; se garantiza en terminarPartido) */
  if(E.flags && E.flags.diosGana){ P.ataque+=40; P.empuje+=20; P.orden+=20; P.rival=Math.max(0,P.rival-30); P.diosForzar=true; E.flags.diosGana=false; }
  /* 7.9121 · Modo Dios / dev: "ganar todo" o "perder todo" hasta que se apague (para probar títulos, copas y descensos) */
  if(E.flags && E.flags.diosTodo==="ganar"){ P.ataque+=40; P.empuje+=20; P.orden+=20; P.rival=Math.max(0,P.rival-30); P.diosForzar=true; }
  else if(E.flags && E.flags.diosTodo==="perder"){ P.ataque=Math.max(0,P.ataque-40); P.rival+=30; P.diosPerder=true; }
  return P;
}
/* 6.18 / 7.999 · banca = concentrados que no están en el once. El que sale no reingresa (IFAB). */
function bancaPartido(P){
  const used=P._salieron||[];
  const disp=E.plantel.filter(j=>!j.vendido&&!j.cedido&&!(j.lesion>0)&&P.once.indexOf(j)<0&&used.indexOf(j)<0&&!estaSuspendido(j,P.part));
  if(P.lista&&P.lista.length){
    const names=P.lista.map(x=>x&&x.n);
    return disp.filter(j=>P.lista.indexOf(j)>=0 || names.indexOf(j.n)>=0);
  }
  return disp;
}
/* 6.18 · cambio manual con nombre: sale X, entra Y. El relato deja de citar a X (sale del once) */
const PESO_PUESTO={DEL:{ataque:2,orden:-0.6},VOL:{ataque:0.6,orden:0.7},DEF:{ataque:-0.6,orden:2},ARQ:{ataque:-1,orden:0}};
/* qué le hace al equipo ese cambio, dicho en corto (para la ventana de cambios) */
function efectoCambio(sale,entra){
  const a=PESO_PUESTO[entra.pos]||PESO_PUESTO.VOL, b=PESO_PUESTO[sale.pos]||PESO_PUESTO.VOL, da=a.ataque-b.ataque, dor=a.orden-b.orden, out=[];
  if(da>=1) out.push("más gol"); else if(da<=-1) out.push("menos gol"); if(dor>=1) out.push("más orden"); else if(dor<=-1) out.push("menos orden");
  const pn=(entra.nivel||0)-(sale.nivel||0), pc=(sale.cansancio||0)-(entra.cansancio||0); if(!out.length) out.push(pn>=3?"mejor jugador":(pn<=-3?"baja el nivel":"parecido"));
  if(pc>=6) out.push("piernas frescas"); return out.join(", ");
}
function hacerCambio(P,sale,entra){
  if(!sale||!entra) return false;
  if((P.cambios||0)>=(P.cambiosMax||3)) return false;
  if(P.once.indexOf(sale)<0 || P.once.indexOf(entra)>=0) return false;
  const banca=bancaPartido(P);
  if(banca.indexOf(entra)<0) return false;
  const maxV=P.ventanasMax||99;
  const enHT=P.min>=45&&P.min<=47;
  if(maxV<99 && !enHT && !P._ventanaAbierta && (P.ventanas||0)>=maxV) return false;
  /* 7.9156 · EL CAMBIO CAMBIA ALGO. Antes entrara quien entrara el equipo seguía igual (ni el nivel ni el puesto ni las piernas
     nuevas llegaban al partido hasta que tocabas el plan). Ahora pesan los tres */
  const antes=snapshotPlan(P.once);
  P.once=P.once.map(x=>x===sale?entra:x);
  const luego=snapshotPlan(P.once), pp=PESO_PUESTO[entra.pos]||PESO_PUESTO.VOL, ps=PESO_PUESTO[sale.pos]||PESO_PUESTO.VOL;
  P.ataque+=luego.ataque-antes.ataque+pp.ataque-ps.ataque; P.orden+=luego.orden-antes.orden+pp.orden-ps.orden; P._planSnap=luego;
  P.cansancio=Math.max(0,(P.cansancio||0)*0.93);
  entra.estado="once"; sale.estado="banca";
  P._salieron=P._salieron||[]; P._salieron.push(sale);
  sale.minutosTemporada=(sale.minutosTemporada||0)+(P.min-(sale.minEntrada||0));
  entra.minEntrada=P.min;
  entra.cansancio=Math.max(0,(entra.cansancio||0)-3);
  P.cambios=(P.cambios||0)+1;
  if(maxV<99 && !enHT && !P._ventanaAbierta){ P.ventanas=(P.ventanas||0)+1; P._ventanaAbierta=true; }
  linea(P,P.min,entra.n+" entra por "+sale.n+".","cambio");
  return true;
}
function recambioPorLesion(P,sale){
  const banca=bancaPartido(P).slice();
  const entra=banca.filter(j=>j.pos===sale.pos)[0]||banca.sort((a,b)=>(b.nivel||0)-(a.nivel||0))[0];
  if(!entra) return null;
  P.once=P.once.map(x=>x===sale?entra:x);
  entra.forma=clamp((entra.forma||70)-8,20,99);
  entra.cansancio=Math.max(entra.cansancio||0,5);
  sale.moral=clamp((sale.moral||70)-4,0,100);
  sale.estado="banca"; entra.estado="once";
  P._salieron=P._salieron||[]; P._salieron.push(sale);
  if((P.cambios||0)<(P.cambiosMax||3)) P.cambios=(P.cambios||0)+1;
  linea(P,P.min,entra.n+" entra frío por "+sale.n+". El cambio cuesta.","grave");
  return entra;
}
function actualizarFase(P){
  const [yo,el]=typeof miMarcador==="function"?miMarcador(P):[P.gl,P.gv];
  const pl=peligro(P);
  const prev=P.fase||"equilibrio";
  let fase="equilibrio";
  if(pl.yo>pl.el*1.18 && yo>=el) fase="dominio";
  else if(pl.el>pl.yo*1.18 || yo<el) fase="ahogo";
  P.fase=fase;
  if(fase!==prev && P.min>8){
    if(fase==="dominio") linea(P,P.min,E.clubNombre+" se come el partido. El rival no sale.");
    else if(fase==="ahogo") linea(P,P.min,"El partido se va para el otro lado. Hay que aguantar.","grave");
    else linea(P,P.min,"Se equilibra. Nadie tiene el control.");
  }
}
/* ---------- penales y polémica arbitral ---------- */
function arqueroDe(lista){ return (lista&&(lista.find(j=>j.pos==="ARQ")||lista[0]))||null; }
function pateadorDe(once){
  const c=once.filter(j=>j.pos!=="ARQ");
  const puntaje=j=>(j.nivel||60)+((j.rasgos&&j.rasgos.includes("penales"))?30:0)+((j.rasgos&&j.rasgos.includes("definición"))?12:0);
  return c.slice().sort((a,b)=>puntaje(b)-puntaje(a))[0]||once[0];
}
/* ~78% base, corregido por nivel del pateador vs temple (nivel) del arquero */
function cobrarPenal(pateador,arquero){
  let p=0.78;
  if(pateador) p+=((pateador.nivel||70)-70)*0.006+((pateador.rasgos&&pateador.rasgos.includes("penales"))?0.06:0)
    +((pateador.rasgos&&pateador.rasgos.indexOf("frio de definicion")>=0)?0.15:0);   /* 6.20 · frío en jugada, letal de penal */
  if(arquero)  p-=((arquero.nivel||70)-70)*0.005;
  return Math.random()<clamp(p,0.55,0.94);
}
/* el rival también tiene a su pateador: el mejor de los de arriba (antes lo tiraba cualquiera, hasta un central) */
function penalRivalPatea(P){ return pateadorDe(P.rivalPlantel||[])||P.rivalPlantel[0]; }
/* 7.9163 · primero se sabe cómo termina, después se VE en la cancha y recién ahí se cuenta: {j, res:"gol"|"atajada"|"afuera"|"palo"} */
function penalDecide(P,aFavor){
  const j=aFavor?pateadorDe(P.once):penalRivalPatea(P), arq=arqueroDe(aFavor?P.rivalPlantel:P.once);
  if(cobrarPenal(j,arq)) return {j:j,res:"gol"}; const x=Math.random(); return {j:j,res:x<0.68?"atajada":(x<0.88?"afuera":"palo")};
}
/* forzado: si viene definido, salta el RNG (lo decide el minijuego).
   true = gol · false = atajado · "afuera" = tiro desviado */
function penalEnPartido(P,aFavor,motivo,patElegido,forzado){
  const min=P.min;
  if(aFavor){
    const pat=patElegido||pateadorDe(P.once), arq=arqueroDe(P.rivalPlantel);
    linea(P,min,(motivo||"Penal para "+E.clubNombre+".")+" Toma la pelota "+pat.n+"…");
    const gol=(forzado===undefined)?cobrarPenal(pat,arq):(forzado===true);
    if(forzado==="afuera"){
      linea(P,min,"¡"+pat.n+" la manda a las nubes! El penal se fue afuera.","grave"); P.empuje-=0.4;
      P.penalErrado=true; vozPenalErrado(P,min);   /* 7.00 · tuit de voz + flag para logro */
    } else if(forzado==="palo"){
      linea(P,min,"¡"+pat.n+" la manda al palo! El penal se estrella en la madera.","grave"); P.empuje-=0.4;
      P.penalErrado=true; vozPenalErrado(P,min);
    } else if(gol){
      pat.goles++; P.goleadores.push(pat.n); regGol(P,min,pat.n,true,"penal"); if(P.part.local)P.gl++; else P.gv++;
      linea(P,min,"¡Gol de penal de "+pat.n+"! "+marcadorTxt(P),"gol");
      if(pat.pos==="ARQ" && typeof desbloquear==="function") desbloquear("arquero_penal");   /* 6.25 · logro */
    } else { linea(P,min,"¡Atajadón! "+(arq?arq.n:"el arquero")+" le contiene el penal a "+pat.n+".","grave"); P.empuje-=0.4;
      P.penalErrado=true; vozPenalErrado(P,min); }
  } else {
    const pat=patElegido||penalRivalPatea(P), arq=arqueroDe(P.once);
    linea(P,min,(motivo||"Penal para "+P.part.rivalNombre+".")+" Va a patear "+pat.n+"…");
    if(forzado==="afuera"||forzado==="palo"){ linea(P,min,pat.n+(forzado==="palo"?" la estrella en el palo. ¡Se salvaron!":" la manda afuera. ¡Se salvaron!"),"gol"); P.empuje+=0.4; }
    else if(forzado===undefined?cobrarPenal(pat,arq):forzado===true){
      if(P.part.local)P.gv++; else P.gl++; regGol(P,min,pat.n,false,"penal");
      linea(P,min,"Gol de penal de "+P.part.rivalNombre+": "+pat.n+". "+marcadorTxt(P),"gol");
    } else { linea(P,min,"¡"+(arq?arq.n:"el arquero")+" le ataja el penal! El estadio explota.","gol"); P.empuje+=0.5; }
  }
}
/* 7.00 · emite un tuit de "penal errado" al ticker si la voz (data-voz.js) está cargada */
function vozPenalErrado(P,min){
  if(typeof tuitDeCtx!=="function"||typeof empujarTicker!=="function") return;
  const t=tuitDeCtx("penal_errado"); if(t) empujarTicker(P,t.quien,t.txt,"malo",min);
}
/* polémica en minutos calientes: penal dudoso o gol anulado, con sesgo según
   el modificador de arbitraje (pactos oscuros inclinan la balanza a tu favor). */
function polemicaArbitral(P){
  const sesgo=clamp(0.5+(P.arb||0)*0.04,0.15,0.85);
  const aFavor=Math.random()<sesgo;
  if(Math.random()<0.5){
    penalEnPartido(P,aFavor,aFavor?("Penal muy dudoso para "+E.clubNombre+". El rival protesta."):("Penal dudosísimo para "+P.part.rivalNombre+". La banca salta furiosa."));
    aplicarEfectos({moral:aFavor?1:-2});
  } else if(aFavor){
    linea(P,P.min,"Le anulan un gol al rival por un offside milimétrico. Se salva "+E.clubNombre+".","gol");
    aplicarEfectos({moral:1}); P.empuje+=0.3;
  } else {
    linea(P,P.min,"¡Gol anulado a "+E.clubNombre+"! El línea levantó la bandera y nadie entendió por qué.","grave");
    aplicarEfectos({moral:-2}); P.empuje-=0.3;
  }
}
function momentosPartido(part){
  /* 12 y 32 el primer tiempo. El 45 es el descanso (no un momento).
     Segundo tiempo a partir del 52: el 46 robaba la charla si el reloj saltaba. */
  const base=[12,32,52,64,76,84];
  if(part.ronda==="FINAL"||part.tipo==="copa") base.push(88);
  return base;
}
function recordarFrase(P,txt){
  if(!P) return;
  P._frasesRecientes=P._frasesRecientes||[];
  P._frasesRecientes.push(txt);
  if(P._frasesRecientes.length>14) P._frasesRecientes.shift();
}
function eligeNuevo(P,arr){
  if(!arr||!arr.length) return "";
  const rec=(P&&P._frasesRecientes)||[];
  const fresh=arr.filter(x=>x&&rec.indexOf(x)<0);
  const pick=elige(fresh.length?fresh:arr);
  recordarFrase(P,pick);
  return pick;
}
function linea(P,min,txt,clase){
  if(!P||!txt) return;
  P.lineas=P.lineas||[];
  const last=P.lineas.length?P.lineas[P.lineas.length-1].t:"";
  if(last===txt) return;
  P.lineas.push({m:min,t:txt,c:clase||""});
  recordarFrase(P,txt);
}
/* registra un gol con minuto y autor, para la caja de resumen (efemérides) */
function regGol(P,min,quien,propio,tipo,asist){ P.golesDetalle=P.golesDetalle||[]; P.golesDetalle.push({min:min,quien:quien,propio:!!propio,tipo:tipo||"jugada",asist:asist||null}); }
function anotaPropio(P,min,pre){
  const g=pre&&pre.j?pre:prepararGol(P), j=g.j, asist=g.asist, tipo=g.tipo, deCabeza=tipo==="cabeza";
  j.goles++; P.goleadores.push(j.n); regGol(P,min,j.n,true,tipo,asist);
  if(deCabeza && j.pos==="DEF" && typeof desbloquear==="function") desbloquear("gol_defensa");
  if(deCabeza && typeof desbloquear==="function") desbloquear("cabeza_de_area");
  if(P.part.local) P.gl++; else P.gv++;
  linea(P,min,"¡Gol"+(deCabeza?" de cabeza":"")+" de "+j.n+"!"+(tipo==="rebote"?" La empujó de rebote.":"")+(asist?" (asistencia de "+asist+")":"")+" "+marcadorTxt(P),"gol");
}
/* quién, cómo y con pase de quién (sin tocar el marcador) */
function prepararGol(P){
  const cand=P.once.filter(j=>j.pos==="DEL").concat(P.once.filter(j=>j.pos==="VOL"))
    .concat(P.once.filter(j=>j.pos==="DEF"&&tieneRasgo(j,"juego aéreo")));
  const j=eligePeso(cand,x=>(x.pos==="DEL"?3:(x.pos==="DEF"?0.7:1))*(x.nivel/50)
    *(tieneRasgo(x,"llegador")?1.8:1)
    *(tieneRasgo(x,"frio de definicion")?0.75:1)
    *(tieneRasgo(x,"goleador")?1.7:1)
    *(tieneRasgo(x,"velocidad")?1.25:1)
    *(tieneRasgo(x,"juego aéreo")?1.35:1)
  )||elige(P.once);
  let asist=null;
  if(Math.random()<0.6){ const otros=P.once.filter(x=>x!==j&&x.pos!=="ARQ"); const a=eligePeso(otros,x=>(x.pos==="VOL"?2:1)*(tieneRasgo(x,"llegador")?1.7:1)*(tieneRasgo(x,"velocidad")?1.2:1))||elige(otros); asist=a?a.n:null; }
  const deCabeza=tieneRasgo(j,"juego aéreo")?(Math.random()<0.42):(j.pos==="DEF"?Math.random()<0.55:Math.random()<0.08);
  const tipo=deCabeza?"cabeza":(Math.random()<0.07?"rebote":"jugada");
  return {j:j, asist:tipo==="rebote"?null:asist, tipo:tipo};
}
/* 7.9156 · el rival también tiene goleadores (antes lo metía cualquiera, un lateral igual que el 9) y también mete de cabeza,
   de tiro libre y de rebote: la cancha muestra cada uno como fue */
function prepararGolRival(P){
  const l=P.rivalPlantel.filter(x=>x.pos!=="ARQ"), j=eligePeso(l,x=>(x.pos==="DEL"?5:(x.pos==="VOL"?2:0.7))*((x.nivel||60)/60))||elige(l);
  const r=Math.random(), tipo=r<(j.pos==="DEF"?0.6:0.14)?"cabeza":(j.pos!=="DEF"&&r<0.2?"tiro libre":(r<0.27?"rebote":"jugada"));
  return {j:j, tipo:tipo};
}
function anotaRival(P,min,pre){
  const g=pre&&pre.j?pre:prepararGolRival(P), j=g.j;
  if(P.part.local) P.gv++; else P.gl++;
  regGol(P,min,j.n,false,g.tipo,null); P._rivMarco=j.n;
  linea(P,min,"Gol de "+P.part.rivalNombre+": "+j.n+({cabeza:", de cabeza","tiro libre":", de tiro libre",rebote:", de rebote"}[g.tipo]||"")+". "+marcadorTxt(P),"gol");
  const m=miMarcador(P); if(m[1]-m[0]>=2) P.abajo2=true;   /* 6.25 · para el logro de remontada */
}
/* 7.9108 · como en la tele y en el marcador de arriba: el LOCAL primero (antes tu club iba primero aunque jugaras de
   visita, y el relato decía "Colo-Colo 0 - 2 Limache" con el marcador en "Limache 2 - 0 Colo-Colo") */
function marcadorTxt(P){
  const loc=P.part.local?E.clubNombre:P.part.rivalNombre, vis=P.part.local?P.part.rivalNombre:E.clubNombre;
  return "("+loc+" "+(P.gl|0)+" - "+(P.gv|0)+" "+vis+")";
}
function miMarcador(P){ return P.part.local?[P.gl,P.gv]:[P.gv,P.gl]; }
function diffMarcador(P){ const m=miMarcador(P); return (m[0]||0)-(m[1]||0); }
/* 7.99954 · el plan pesa MÁS cuando vas perdiendo: atacar abre, defender se cierra. */
function planCuandoVasPerdiendo(P){
  const ment=(E&&E.tactica&&E.tactica.mentalidad)||"";
  if(/Ultraofensivo/.test(ment)) return {yo:1.18, el:1.12, empuje:1.1};
  if(/Ofensivo/.test(ment)) return {yo:1.10, el:1.05, empuje:0.5};
  if(/Ultradefensivo/.test(ment)) return {yo:0.86, el:0.84, empuje:-0.2};
  if(/Defensivo/.test(ment)) return {yo:0.92, el:0.90, empuje:0};
  return {yo:1, el:1, empuje:0};
}
/* 5.0 · barras de apoyo en vivo: Ánimo Hinchada / Confianza Plantel / Criterio DT.
   Se recalculan cada minuto persiguiendo un objetivo según marcador, físico y decisiones. */
function actualizarApoyo(P){
  if(!P.apoyo){
    P.apoyo={
      hinchada:clamp(E.ind.hinchada||60,8,95),
      plantel: clamp(E.ind.moral||60,8,95),
      criterio:clamp(48+(((E.staff&&E.staff.deportivo)||60)-60)/2,20,82),
      momentos:0
    };
  }
  const a=P.apoyo, [yo,otro]=miMarcador(P), diff=yo-otro;
  const fatiga=clamp((P.cansancio||0)*6,0,60);
  const tarde=(P.min>75);
  const tHin=clamp((E.ind.hinchada||60) + (P._palAnimo||0) + diff*13 + (tarde&&diff<0?-8:0) + (tarde&&diff>0?5:0), 3,99);
  const tPla=clamp((E.ind.moral||60) + diff*11 - fatiga*0.4, 3,99);
  const tCri=clamp(48 + diff*7 + a.momentos*5 + (((E.staff&&E.staff.deportivo)||60)-60)/3, 3,99);
  a.hinchada+=(tHin-a.hinchada)*0.25;
  a.plantel +=(tPla-a.plantel )*0.25;
  a.criterio+=(tCri-a.criterio)*0.20;
}

/* 7.9042 · las tres barras ahora HACEN algo (antes eran adorno y nadie las entendía).
   Efecto chico y a la vista: cada barra dice en palabras qué está provocando. */
function efectoApoyo(P){
  const a=P&&P.apoyo, out={yo:1,el:1,txt:{}};
  if(!a) return out;
  const loc=!!(P.part&&P.part.local);
  if(a.hinchada>=70){ const k=loc?1.05:1.03; out.yo*=k; out.txt.hinchada="empuja: +"+Math.round((k-1)*100)+" % de llegadas"; }
  else if(a.hinchada<35){ out.yo*=0.97; out.txt.hinchada="impaciente: el equipo se apura (−3 % de llegadas)"; }
  else out.txt.hinchada="acompaña, sin mover la aguja";
  if(a.plantel>=70){ out.el*=0.96; out.txt.plantel="te creen: aguantan mejor atrás (−4 % de llegadas del rival)"; }
  else if(a.plantel<35){ out.el*=1.05; out.txt.plantel="dudan: se desarman atrás (+5 % de llegadas del rival)"; }
  else out.txt.plantel="neutral: ni suma ni resta";
  if(a.criterio>=65) out.txt.criterio="tus correcciones pegan más fuerte (+"+Math.round((pesoCriterio(P)-1)*100)+" %)";
  else if(a.criterio<35) out.txt.criterio="el equipo no entiende tus cambios (−"+Math.round((1-pesoCriterio(P))*100)+" % de efecto)";
  else out.txt.criterio="tus correcciones pesan lo normal";
  return out;
}
/* el criterio escala cuánto pesan las decisiones en vivo: 0,85× a 1,2× */
function pesoCriterio(P){
  const c=P&&P.apoyo?P.apoyo.criterio:50;
  return clamp(0.85+(c-35)*(0.35/40),0.85,1.2);
}
/* 7.9042 · botón de la barra: una vez por partido, canta más fuerte. */
function arengarBarra(P){
  if(!P||P._arengo||P.terminado) return false;
  P._arengo=true;
  if(typeof actualizarApoyo==="function" && !P.apoyo) actualizarApoyo(P);
  if(P.apoyo) P.apoyo.hinchada=clamp(P.apoyo.hinchada+18,0,99);
  P.empuje+=(P.part&&P.part.local)?0.8:0.4;
  if(typeof aplicarEfectos==="function") aplicarEfectos({hinchada:1});
  linea(P,P.min,(P.part&&P.part.local)
    ?"El DT se da vuelta y levanta los brazos: la barra revienta el estadio. Se canta más fuerte que nunca."
    :"El DT mira a los que viajaron y les pide más. El rincón visitante se hace escuchar.","gol");
  return true;
}
/* avanza el reloj hasta 'hasta' generando eventos.
   Modelo: se calcula cuánto peligro genera cada lado por partido
   (algo parecido a goles esperados) y se reparte minuto a minuto. */
/* 7.9042 · perillas del motor de goles. Objetivo (liga chilena real): ~2,6 goles por partido,
   25–28 % de empates, goleadas por 4+ raras (~3 %) pero posibles si el plan es malo y no se corrige.
   El doctor 'motor_goles' mide contra estos rangos. */
const MOTOR_GOL={ N:42, dom:36, aho:38, pend:0.38, corner:{base:0.035,iner:0.015,aereo:0.03,min:0.02,max:0.11} };
function peligro(P){
  const mio=P.ataque+P.empuje-P.cansancio*1.6;
  /* 7.9042 · el riesgo ya no resta del mismo lado que el ataque (se anulaban y "tirarse
     encima" no hacía nada): ahora ABRE el partido, más llegadas tuyas y bastantes más del rival. */
  /* 7.9156 · el rival también se cansa (antes corría noventa minutos como si nada) y sus cambios lo refrescan */
  const suyo=P.rival-(P.cansRiv||0)*0.75+P.riesgoPlan*0.5-(P.orden-P.rival)*0.16;
  const d=clamp((mio-suyo)/11,-2.1,2.1);
  /* la presión se aplica FUERA del clamp para que pese aun contra rivales
     saturados: recuperar arriba (se apaga con el cansancio) sube tu peligro;
     exponer la defensa (peor cansado) sube el del rival. */
  const recup=(P.recup||0)*Math.max(0,1-P.cansancio*0.09);
  const expo=(P.expo||0)*(0.3+P.cansancio*0.06);
  let yo=Math.max(0.20,1.30+d*MOTOR_GOL.pend+recup*0.06);
  let el=Math.max(0.20,1.30-d*MOTOR_GOL.pend+expo*0.06);
  /* 7.9042 · el orden pedido en vivo cierra de verdad: menos llegadas del rival (antes no bajaba nada). */
  const ci=P.cierre||0;
  if(ci){ el*=clamp(1-ci*0.05,0.55,1.25); }
  const ap=efectoApoyo(P); yo*=ap.yo; el*=ap.el;
  const rp=P.riesgoPlan||0;
  if(rp){ yo*=clamp(1+rp*0.02,0.9,1.2); el*=clamp(1+rp*0.07,0.85,1.6); }
  /* 7.99954 · si vas perdiendo, la pizarra se siente: atacar abre el partido. */
  if(diffMarcador(P)<0){
    const k=planCuandoVasPerdiendo(P);
    yo*=k.yo; el*=k.el;
  }
  /* 7.9042 · con 3 de ventaja el que gana afloja (se cuida, cambia, administra).
     Tu equipo solo sigue a fondo si el plan es ofensivo; el rival sigue haciéndote
     daño si dejaste el equipo expuesto (riesgo/exposición altos): la goleada existe,
     pero la fabrica un mal plan que no se corrigió. */
  const dm=diffMarcador(P);
  if(dm>=3){
    const ment=(E&&E.tactica&&E.tactica.mentalidad)||"";
    yo*=/Ofensivo/.test(ment)?0.9:0.68;
  } else if(dm<=-3){
    el*=clamp(0.62+Math.max(0,P.riesgoPlan||0)*0.05+Math.max(0,P.expo||0)*0.03,0.62,1);
  }
  /* 7.9003 · inercia: córners / atajadas / faltas seguidas empujan el próximo tiro. */
  const iner=inerciaTiro(P);
  yo*=iner.yo; el*=iner.el;
  if(P.prorroga){ yo*=0.88; el*=0.88; }
  /* 7.9156 · jugar con uno menos pesa lo que pesa de verdad (HOMBRE_MENOS), y el plan del otro técnico también */
  if(P.diezYo){ yo*=Math.pow(HOMBRE_MENOS.suyo,P.diezYo); el*=Math.pow(HOMBRE_MENOS.otro,P.diezYo); }
  if(P.diezEl){ el*=Math.pow(HOMBRE_MENOS.suyo,P.diezEl); yo*=Math.pow(HOMBRE_MENOS.otro,P.diezEl); }
  if(P.rivalPlan==="ataca"){ el*=1.12; yo*=1.10; } else if(P.rivalPlan==="cierra"){ el*=0.82; yo*=0.88; }
  return { yo:yo, el:el };
}
/* 7.9003 · VAR en vivo: zócalo + pausa dramática. No en simular, no antes de 2018,
   no cuando se salta al resultado (_skipVar). P.var (2016+) sigue sirviendo para polémica. */
function hayVarEnVivo(P){
  if(!P || !P.var || P._skipVar) return false;
  if(P.modo==="simular") return false;
  const anio=((typeof E!=="undefined"&&E&&E.anio)||0);
  return anio>=2018;
}
/* 7.9044 · quién mandó en cada tramo: (peligro propio − rival) / total, de −1 a 1.
   Se guarda uno por tick (~30 por partido) para el gráfico del final. */
function registrarDominio(P,pl){
  if(!P||!pl) return;
  P.dom=P.dom||[];
  const t=pl.yo+pl.el;
  P.dom.push({m:P.min, v:t>0?Math.round((pl.yo-pl.el)/t*100)/100:0, c:Math.round((P.cansancio||0)*10)/10});
}
/* lo que pasó en el tick mueve la aguja: un remate atajado o un córner es un tramo tuyo */
const DOM_EVENTO={gol:0.55,golRival:-0.55,chance:0.18,corner:0.2,penal:0.4,penalRival:-0.4,tiroLibre:0.15};
function marcarDominioEvento(P,ev){
  if(!P||!ev||!P.dom||!P.dom.length) return;
  const u=P.dom[P.dom.length-1]; if(u.m!==(ev.min!=null?ev.min:P.min)) return;
  let k=DOM_EVENTO[ev.tipo]||0;
  if(ev.tipo==="atajada") k=ev.aFavor?0.3:-0.3;
  if(ev.tipo==="corner" && ev.aFavor===false) k=-0.2;
  if(k) u.v=Math.round(clamp(u.v+k,-1,1)*100)/100;
}
function _promDom(arr){ return arr.length?arr.reduce((a,x)=>a+x.v,0)/arr.length:0; }
/* lectura del partido para el cierre: qué mejorar (no qué hiciste mal). Máximo 3. */
function consejosPartido(P){
  const d=(P&&P.dom)||[]; if(d.length<6) return [];
  const [yo,otro]=miMarcador(P);
  const ini=_promDom(d.filter(x=>x.m<=20)), medio=_promDom(d.filter(x=>x.m>45&&x.m<=70)), fin=_promDom(d.filter(x=>x.m>70));
  const total=_promDom(d), cans=(d[d.length-1]||{}).c||0;
  const out=[];
  if(ini<-0.15) out.push({ic:"🧱",t:"Para arrancar mejor",d:"Los primeros 20' fueron del rival. Prueba salir con más orden (bloque medio o «Empezar de menos a más») y suelta al equipo después del 15'."});
  if(fin<medio-0.18 && cans>=4) out.push({ic:"🔋",t:"Para cerrar mejor",d:"Del 70' en adelante el equipo se apagó (se nota el cansancio). Si metes los cambios antes del 65' o bajas el ritmo, el final se sostiene."});
  if(total>0.15 && yo<=otro) out.push({ic:"🎯",t:"Para convertir lo que generas",d:"Mandaste más de lo que dice el marcador. Más gente en el área (centros, doble nueve) o trabajar definición en la semana transforma ese dominio en goles."});
  if(total<-0.25) out.push({ic:"🛡",t:"Para competir este tipo de partido",d:"El rival generó más peligro que tú casi todo el partido. Contra equipos así rinde más un bloque bajo y salir de contra que ir de igual a igual."});
  if(Math.abs(total)<=0.12 && yo===otro) out.push({ic:"⚖",t:"Para desnivelar un partido parejo",d:"Fue muy parejo. En estos partidos la decisión del segundo tiempo pesa: un cambio ofensivo a tiempo o una pelota parada ensayada lo rompen."});
  if(P.modo==="dirigir" && !(P.apoyo&&P.apoyo.momentos)) out.push({ic:"🧠",t:"Para usar tu criterio",d:"No tomaste decisiones en vivo. Cada decisión sube tu Criterio DT y hace que tus correcciones pesen más."});
  if(!out.length) out.push({ic:"✅",t:"Para mantener",d:yo>otro?"El partido salió como se planeó: la idea funciona, conviene sostenerla.":"Hiciste un partido correcto; el detalle estuvo en las áreas."});
  return out.slice(0,3);
}
/* 7.9042 · el VAR NO revisa cada gol: solo las jugadas dudosas. El resto se grita en paz.
   Cuando revisa, la duda es real: anula más seguido (≈ 5 % de los goles en total). */
const VAR_REVISION={ gol:0.14, penal:0.35, anulaGol:0.38, anulaPenal:0.30 };
function varRevisa(P,kind){
  if(!hayVarEnVivo(P)) return false;
  const esPenal=kind==="penal"||kind==="penalRival";
  return Math.random()<(esPenal?VAR_REVISION.penal:VAR_REVISION.gol);
}
/* 7.9003 · racha de córners / atajadas / faltas. Tope 3. Reset al gol. */
function inerciaTiro(P){
  const i=(P&&P.iner)||{};
  const cor=Math.min(3,i.cor||0), ataj=Math.min(3,i.ataj||0), falta=Math.min(3,i.falta||0);
  return { yo:1+cor*0.08+ataj*0.05, el:1+(falta>=2?0.03:0), remate:1+cor*0.12+ataj*0.08 };
}
function resetInercia(P){
  if(!P) return;
  P.iner={cor:0,ataj:0,falta:0};
}
function actualizarInercia(P,ev){
  if(!P||!ev) return;
  marcarDominioEvento(P,ev);   /* 7.9044 */
  P.iner=P.iner||{cor:0,ataj:0,falta:0};
  const i=P.iner;
  const min=ev.min||P.min||0;
  switch(ev.tipo){
    case "gol":
    case "golRival":
      resetInercia(P);
      break;
    case "corner":
      if(ev.aFavor!==false){
        i.cor=Math.min(3,(i.cor||0)+1);
        if(ev.deAtajada) i.ataj=Math.min(3,(i.ataj||0)+1);
        if((i.cor===2||i.cor===3) && typeof linea==="function"){
          linea(P,min,"Asedio: van "+i.cor+" córners seguidos. El área rival no respira.","grave");
        }
      } else {
        i.cor=0;
      }
      break;
    case "atajada":
      if(ev.aFavor){
        i.ataj=Math.min(3,(i.ataj||0)+1);
        if((i.ataj===2||i.ataj===3) && typeof linea==="function"){
          linea(P,min,"El arquero rival vuela de nuevo. "+i.ataj+" atajadas seguidas: algo tiene que caer.","grave");
        }
      } else {
        i.ataj=0;
      }
      break;
    case "tarjeta":
    case "roja":
      i.falta=Math.min(3,(i.falta||0)+1);
      if((i.falta===2||i.falta===3) && typeof linea==="function"){
        linea(P,min,"Faltas seguidas. El árbitro ya no perdona y el rival huele sangre.","");
      }
      break;
    default: break;
  }
}
/* Un tick avanza el reloj un poco y devuelve UN evento. Los eventos simples
   (gol, chance, tarjeta, color) se aplican acá; los de acción (penal, tiro
   libre, lesión) se devuelven SIN resolver para que el modo dirigir pueda
   auto-pausar y pedir una decisión. En simular se resuelven en automático. */
function tickPartido(P){
  if(P.terminado) return {tipo:"fin",min:P.min};
  if(P.tanda) return {tipo:P.tanda.done?"tandaFin":"tanda",min:P.min};
  const tope=topePartido(P);
  if(P._descDicho && P.min>=tope){
    return (typeof intentarDesempate==="function")?intentarDesempate(P):{tipo:"fin",min:P.min};
  }
  const paso=P.min>=90?ri(1,2):ri(2,4);
  const next=P.min+paso;
  /* 7.99955 · descanso clavado al 45' (igual que el 90' de descuento).
     El salto de 2–4 min se comía la ventana min>=45 && min<48 (44+4=48). */
  if(!P._htDicho && !P._descDicho && next>=45 && P.min<45){
    P.min=45;
    P._htDicho=true;
    linea(P,45,"Descanso. Van "+marcadorTxt(P)+". Quince minutos para hablar.","grave");
    return {tipo:"entretiempo",min:45};
  }
  if(!P._descDicho && next>=90){
    P.min=90;
    P.descuento2=calcularDescuento(P);
    P._descDicho=true;
    linea(P,90,"El cuarto árbitro marca "+P.descuento2+" minuto"+(P.descuento2===1?"":"s")+".","grave");
    return {tipo:"nada",min:90};
  }
  P.min=P._descDicho?Math.min(tope,next):Math.min(90,next);
  P.cansancio+=P.desgaste*0.011*paso; P.cansRiv=(P.cansRiv||0)+paso*0.042;
  (P.once||[]).forEach(j=>{ j.cansancio=clamp((j.cansancio||0)+P.desgaste*0.009*paso,0,30); });
  const min=P.min;
  /* 7.99954 · vas perdiendo: la tribuna y el capitán hablan. El plan ofensivo empuja. */
  if(diffMarcador(P)<0 && min>=55 && !P._tensionDicha){
    P._tensionDicha=true;
    const cap=(P.once||[]).find(function(j){ return tieneRasgo(j,"capitán"); })||(P.once||[])[0];
    const ment=(E&&E.tactica&&E.tactica.mentalidad)||"";
    const k=planCuandoVasPerdiendo(P);
    P.empuje+=(k.empuje||0);
    if(/Ultraofensivo|Ofensivo/.test(ment)){
      linea(P,min,(cap&&cap.n?cap.n+" arrastra a los de adelante. ":"")+"Van perdiendo "+marcadorTxt(P)+". Pediste ir a buscarlo: se abre el partido.","grave");
    } else if(/Defensivo|Ultradefensivo/.test(ment)){
      linea(P,min,"Vas perdiendo "+marcadorTxt(P)+". El plan es no abrir: la tribuna no entiende, el banco espera un cambio.","grave");
    } else {
      linea(P,min,(cap&&cap.n?cap.n+" junta al círculo. ":"")+"Vas perdiendo "+marcadorTxt(P)+". Hay que decidir: ir a buscarlo o aguantar.","grave");
    }
    return {tipo:"tension",min:min};
  }
  /* 6.21 · silbidos de la barra por un pacto roto */
  if(P.barraSilba && min>=15 && !P.silbidoDicho){ P.silbidoDicho=true;
    linea(P,min,"Silbidos desde la tribuna: la barra no le perdona el pacto roto a la dirigencia.","grave");
    return {tipo:"nada",min:min}; }
  const pl=peligro(P);
  if(P.precClima&&P.precClima!==1){ pl.yo*=P.precClima; pl.el*=P.precClima; }
  actualizarFase(P);
  /* 7.9042 · divisores recalibrados (antes 28/23/25 → ~4 goles por partido). */
  let N=MOTOR_GOL.N;
  if(P.fase==="dominio"){ N=MOTOR_GOL.dom; pl.yo*=1.08; }
  if(P.fase==="ahogo"){ N=MOTOR_GOL.aho; pl.el*=1.08; }
  registrarDominio(P,pl);
  const r=Math.random();
  if(r<pl.yo/N){
    if(varRevisa(P,"gol")) return {tipo:"varCheck",kind:"gol",min:min,pre:prepararGol(P)};   /* 7.9156 · ya se sabe quién la metió: la cancha lo muestra y después se revisa */
    anotaPropio(P,min); return {tipo:"gol",min:min};
  }
  if(r<(pl.yo+pl.el)/N){
    if(varRevisa(P,"golRival")) return {tipo:"varCheck",kind:"golRival",min:min,pre:prepararGolRival(P)};
    anotaRival(P,min); return {tipo:"golRival",min:min};
  }
  /* acción: penal */
  if(Math.random()<0.006){ const aFavor=Math.random()<clamp(0.5+(P.ataque-P.rival)*0.004,0.2,0.8);
    if(varRevisa(P,aFavor?"penal":"penalRival")) return {tipo:"varCheck",kind:aFavor?"penal":"penalRival",min:min,aFavor:aFavor};
    return {tipo:aFavor?"penal":"penalRival",min:min,aFavor:aFavor}; }
  /* acción: lesión */
  if(min>20&&Math.random()<(P.sinLesiones?0.0006:0.006*(P.lesionClima||1))){   /* 7.9065 · frío/calor: más lesiones musculares */ return {tipo:"lesion",min:min}; }   /* 7.9061 · pretemporada: casi sin lesiones */
  /* acción: tiro libre peligroso propio */
  if(Math.random()<0.010){ return {tipo:"tiroLibre",min:min}; }
  /* autogol (raro), en cualquiera de los dos arcos */
  if(Math.random()<0.004){
    if(Math.random()<0.5){ /* el rival se la mete solo → gol propio */
      const rd=elige(P.rivalPlantel.filter(x=>x.pos!=="ARQ"))||{n:"un defensor rival"};
      if(P.part.local)P.gl++; else P.gv++; regGol(P,min,rd.n,true,"autogol",null);
      linea(P,min,"¡AUTOGOL de "+rd.n+" ("+P.part.rivalNombre+")! Regalo insólito. "+marcadorTxt(P),"gol");
      return {tipo:"gol",min:min};
    } else { /* uno tuyo la manda a tu propia red → gol rival */
      const md=elige(P.once.filter(x=>x.pos==="DEF"))||elige(P.once)||{n:"un defensor"};
      if(P.part.local)P.gv++; else P.gl++; regGol(P,min,md.n,false,"autogol",null);
      linea(P,min,"Autogol de "+md.n+"… se la mandó a su propio arco. "+marcadorTxt(P),"grave");
      return {tipo:"golRival",min:min};
    }
  }
  /* polémica en el tramo caliente */
  const pPol=(P.clasico||P.var)?0.018:0.012;
  if(min>60&&Math.random()<pPol){ polemicaArbitral(P); return {tipo:"polemica",min:min}; }
  /* 7.9156 · tarjetas para los dos, con la regla de verdad (tarjetaTramo, rojaDirecta) */
  const cartas=(P.arbitro&&P.arbitro.cartas)||1;
  if(Math.random()<TARJ.yo*cartas*(P.bronca?1.7:1)){ const t=tarjetaTramo(P,min,true); if(t) return t; }
  if(Math.random()<TARJ.el*cartas){ const t=tarjetaTramo(P,min,false); if(t) return t; }
  if(Math.random()<TARJ.directa*2*cartas){ const t=rojaDirecta(P,min,Math.random()<0.5); if(t) return t; }
  { const m=rivalMueve(P,min); if(m) return m; }
  /* 7.77 · MÁS PATEOS: remates al arco y atajadas. 7.9003 · la inercia sube la chance. */
  const iner=inerciaTiro(P);
  if(Math.random()<0.099*iner.remate){   /* 7.9156 · sube de 0,075: el tramo que se llevan las tarjetas no le resta remates al partido */
    const j=elige(P.once.filter(x=>x.pos!=="ARQ"))||{n:"tu delantero"};
    const remates=[
      "¡"+j.n+" saca el zurdazo y el arquero de "+P.part.rivalNombre+" manotea al córner! Estuvo cerquísima.",
      "Remató "+j.n+" de primera y tapó el golero. ¡Qué atajada!",
      "Cabezazo de "+j.n+" y el arquero rival vuela a sacarla del ángulo. ¡Uf!",
      j.n+" probó de lejos y obligó a la palomita. Sigue el asedio."
    ];
    const frase=elige(remates);
    if(Math.random()<0.45){
      linea(P,min,frase+" Córner.");
      return {tipo:"corner",min:min,aFavor:true,deAtajada:true};
    }
    linea(P,min,frase);
    return {tipo:"atajada",min:min,aFavor:true};
  }
  if(Math.random()<0.072){
    linea(P,min,"Remate peligroso de "+P.part.rivalNombre+"… ¡y tu arquero la saca de un manotazo! La tribuna lo ovaciona.");
    return {tipo:"atajada",min:min,aFavor:false};
  }
  /* 7.9003 · córner de asedio (sin atajada previa). */
  if(Math.random()<0.053*iner.remate){
    linea(P,min,"Córner para "+((typeof E!=="undefined"&&E&&E.clubNombre)||"nosotros")+".");
    return {tipo:"corner",min:min,aFavor:true};
  }
  if(Math.random()<0.042) return {tipo:"corner",min:min,aFavor:false};   /* 7.9156 · el rival también tira córners */
  /* chance perdida — con contexto de marcador y minuto (más seguido: más pateos) */
  if(Math.random()<0.255){
    linea(P,min,fraseChance(P,min));
    return {tipo:"chance",min:min};
  }
  /* color / relato — más denso, menos “nada” */
  if(Math.random()<0.20){
    linea(P,min,fraseRelato(P,min));
    return {tipo:"relato",min:min};
  }
  return {tipo:"nada",min:min};
}
/* 7.10 · estadísticas en vivo (posesión, remates, al arco, córners).
   Se llama después de cada tick con el evento devuelto. */
function actualizarStats(P,ev){
  if(!P.stats) P.stats={pos:0.5,remMio:0,remRiv:0,arcMio:0,arcRiv:0,corMio:0,corRiv:0};
  if(typeof actualizarInercia==="function") actualizarInercia(P,ev);
  const s=P.stats;
  const posT=clamp(0.5+((P.ataque||0)-(P.rival||0))*0.006+(P.fase==="dominio"?0.12:(P.fase==="ahogo"?-0.12:0))+(P.empuje||0)*0.008,0.22,0.78);
  s.pos+=(posT-s.pos)*0.08;
  if(ev) switch(ev.tipo){
    case "gol": s.remMio++; s.arcMio++; break;
    case "golRival": s.remRiv++; s.arcRiv++; break;
    case "penal": case "tiroLibre": s.remMio++; s.arcMio++; break;
    case "penalRival": s.remRiv++; s.arcRiv++; break;
    case "chance": s.remMio++; if(ev._alArco!=null?ev._alArco:Math.random()<0.5) s.arcMio++; if(Math.random()<0.35) s.corMio++; break;   /* 7.9150 · _alArco: lo que se VIO en la cancha (cvEventoMotor) */
    case "atajada": if(ev.aFavor){ s.remMio++; s.arcMio++; if(Math.random()<0.4) s.corMio++; } else { s.remRiv++; s.arcRiv++; } break;   /* 7.77 */
    case "corner": if(ev.aFavor!==false){ s.corMio++; if(ev.deAtajada){ s.remMio++; s.arcMio++; } } else s.corRiv++; break;
    case "polemica": if(Math.random()<0.5) s.remMio++; break;
  }
  if(Math.random()<0.014) s.corRiv++;
  if(Math.random()<0.010) s.remRiv++;
}
/* frases de chance según marcador y tramo */
function fraseChance(P,min){
  const [yo,otro]=miMarcador(P);
  const dif=yo-otro;
  const riv=P.part.rivalNombre||"el rival";
  if(dif<0&&min>60) return elige([
    "Ocasión clara y se va afuera. El empate estaba ahí.",
    "El arquero rival saca un milagro. La tribuna se agarra la cabeza.",
    "Se pierde una mano a mano. El partido se está yendo.",
    riv+" se salva en la línea. Parecía el  gol del empate."
  ]);
  if(dif>0&&min>70) return elige([
    "Casi el segundo que lo liquida. Se fue rozando el palo.",
    "Contraataque limpio y el delantero la manda afuera. Sigue vivo el rival.",
    "El arquero rival vuela otra vez. Todavía no está cerrado."
  ]);
  return elige([
    "Tiro de media distancia que se va apenas afuera.",
    "El arquero rival manda al córner una que iba adentro.",
    "Se pierde una clarísima en el área chica.",
    riv+" avisa con un cabezazo que pasa cerca.",
    "Se salva en la línea. El estadio se agarra la cabeza.",
    "Centro peligroso y nadie llega al remate. Se pierde la chance."
  ]);
}
/* color del partido según cansancio, minuto y clima */
/* color del partido según cansancio, minuto, clima, rasgos y época */
function fraseRelato(P,min){
  const cans=P.cansancio||0;
  const riv=P.part.rivalNombre||"el rival";
  const once=P.once||[];
  const j=elige(once.filter(x=>x&&x.n))||elige(once)||{};
  const nom=j.n;
  const ras=(j.rasgos&&j.rasgos[0])||"";
  const modo=(E&&E.modo)||"historico";
  const era=E&&E.eraBase;
  const pool=[];
  const dif=diffMarcador(P);
  if(dif<0){
    pool.push("Vas perdiendo. Cada pelota atrás se discute en la tribuna.");
    pool.push("El marcador duele. El banco mira el reloj y el plan.");
    if(min>60) pool.push("La hinchada pide cambios. El partido se está yendo.");
    if(/Ultraofensivo|Ofensivo/.test((E.tactica&&E.tactica.mentalidad)||""))
      pool.push("Pediste ir a buscarlo: hay espacios atrás y espacios adelante.");
  }
  if(P.clasico){
    pool.push("Clásico. La platea no perdona un error.");
    pool.push("Cada falta se discute como si fuera la final.");
    pool.push("Esto no es un partido. Es un ajuste de cuentas de barrio.");
    if(nom) pool.push(nom+" se crece. En el clásico los mediocres no existen.");
  }
  if(era===1925) pool.push("No hay cámaras. El grito de la tribuna de madera es todo el relato.");
  if(era===1991 && min<25) pool.push("Sin VAR. El juez manda y punto. La tribuna discute igual.");
  if(era===2006 && min<20) pool.push("Televisión nacional, 3 puntos, y el año se juega en dos torneos.");
  if(modo==="caos") pool.push("Pasa algo raro en la banda. Nadie entiende.","El partido se desordena de un saque.");
  if(nom&&min>12){
    pool.push(nom+" pide la pelota y no se la dan.");
    pool.push(nom+" recupera y la juega simple.");
    if(cans>5) pool.push(nom+" se queda corto. El físico ya pesa.");
    pool.push("La tribuna canta el nombre de "+nom+".");
    if(ras==="capitán") pool.push(nom+" para el partido con un grito. El 5 manda.");
    if(ras==="ídolo") pool.push("Cuando toca "+nom+" la gente se para. Lo saben de memoria.");
    if(ras==="goleador"||ras==="definición") pool.push(nom+" se asoma al área. Huele a gol.");
    if(ras==="joven") pool.push(nom+" se manda. La inexperiencia y las ganas, las dos.");
  }
  if(min>=90){
    pool.push("El cuarto árbitro mira el reloj. Cada pelota es la última.");
    pool.push("Descuento. Las piernas pesan y la platea no se sienta.");
    pool.push("90 y tantos. Acá ya no se juega, se pelea el aire.");
    if(nom) pool.push(nom+" pide un último esfuerzo. La voz se le quiebra.");
  }
  if(P.cambios){
    pool.push("El recambio se nota: piernas nuevas contra piernas pesadas.");
    pool.push("El que acaba de entrar pide la pelota. Quiere justificar la ficha.");
  }
  if((P.cortados||[]).length && min<20){
    pool.push("En la tribuna se discute la lista. Hay un nombre que no salió.");
  }
  if(min<15){
    pool.push("El partido recién arranca. Los dos se estudian.");
    pool.push("Saque al medio y la pelota se queda en el círculo. Nadie quiere el error temprano.");
    pool.push("La tribuna empuja desde el primer minuto.");
    pool.push("Primer pelotazo largo de prueba. Nadie gana la dividida todavía.");
  }
  if(cans>7){
    pool.push("Se nota el desgaste. Las piernas ya no responden igual.");
    pool.push("El ritmo bajó. El físico empieza a mandar.");
    pool.push("Hay más errores por cansancio que por falta de ideas.");
  }
  if(min>75){
    pool.push("Último tramo. Cada pelota parece la definitiva.");
    pool.push("El árbitro mira el reloj. La tensión sube en la platea.");
    pool.push("Se juega con el corazón más que con la cabeza.");
  }
  if(P.precClima&&P.precClima<0.95){
    pool.push("El clima complica. La pelota no corre limpia.");
    pool.push("Cancha pesada. Cuesta encontrar espacios.");
    pool.push("El viento desvía un centro. El partido se pone trabado.");
  }
  pool.push(
    "Juego trabado en la mitad de la cancha.",
    "El árbitro cobra falta y la tribuna reclama.",
    "Cambio de ritmo: el partido se abrió.",
    "Se juega con el balón parado como única arma.",
    "Momento de estudio: nadie quiere equivocarse.",
    riv+" recupera y tira un pelotazo largo. Se diluye la jugada.",
    "Buen intercambio de pases, pero sin llegada clara."
  );
  return eligeNuevo(P, pool);
}
function lesionEnPartido(P){
  const j=elige(P.once.filter(x=>x.pos!=="ARQ"));
  if(j){
    j.lesion=ri(2,5); P.lesionados.push(j.n);
    linea(P,P.min,j.n+" se resiente y no puede seguir.","grave");
    recambioPorLesion(P,j);
  }
  return j;
}
/* 7.9163 · igual que el penal: qué sale se decide antes, la cancha lo patea y después se cuenta */
function tiroLibreDecide(P){
  const j=pateadorDe(P.once), prob=clamp(0.11+((j.nivel||70)-70)*0.004+((j.rasgos&&j.rasgos.includes("tiro libre"))?0.10:0),0.05,0.32);
  return {j:j,res:Math.random()<prob?"gol":elige(["barrera","palo","atajada","afuera"])};
}
function tiroLibreAuto(P,pre){
  const g=pre||tiroLibreDecide(P), j=g.j;
  linea(P,P.min,"Tiro libre peligroso para "+E.clubNombre+", lo toma "+j.n+"…");
  if(g.res==="gol"){ j.goles++; P.goleadores.push(j.n); regGol(P,P.min,j.n,true,"tiro libre"); if(P.part.local)P.gl++; else P.gv++;
    linea(P,P.min,"¡GOLAZO de tiro libre de "+j.n+"! "+marcadorTxt(P),"gol"); return true; }
  linea(P,P.min,{barrera:"La barrera la desvía al córner.",palo:"¡Al palo! Por un pelo.",atajada:"El arquero vuela y la saca.",afuera:"Se fue rozando el travesaño."}[g.res]||"No pasó nada."); return false;
}
/* 7.9156 · el córner en dos partes: cornerDecide dice qué sale (sin tocar nada) y centroCorner lo cuenta y lo anota. Así la
   cancha puede tirarlo de verdad antes de que la pantalla lo diga. El rival también tira córners (antes no existían) */
function cornerDecide(P,mio){
  const c=MOTOR_GOL.corner;
  if(mio===false){
    const l=P.rivalPlantel.filter(x=>x.pos!=="ARQ"), j=eligePeso(l,x=>({DEL:2,DEF:1.6,VOL:1}[x.pos]||1)*((x.nivel||60)/60))||l[0];
    return {j:j,res:Math.random()<c.base?"gol":elige(["despeje","despeje","atajada","afuera"])};
  }
  const des=(E.tactica&&E.tactica.corner&&P.once&&P.once.find(function(j){ return j.n===E.tactica.corner; }));
  const aereo=des||(P.once||[]).filter(function(j){ return j.rasgos&&j.rasgos.indexOf("juego aéreo")>=0; })[0]
    || (P.once||[]).filter(function(j){ return j.pos==="DEL"||j.pos==="DEF"; })[0] || (P.once&&P.once[0]);
  const iner=((P.iner&&P.iner.cor)||0);
  const aereoOk=aereo&&aereo.rasgos&&aereo.rasgos.indexOf("juego aéreo")>=0;
  /* 7.9042 · antes 10–30 % de los centros era gol (y solo a favor): real ronda 3–5 %. */
  const prob=clamp(c.base+(iner*c.iner)+(aereoOk?c.aereo:0)+(((aereo&&aereo.nivel)||70)-70)*0.0015,c.min,c.max);
  return {j:aereo, res:Math.random()<prob?"gol":elige(["despeje","atajada","afuera"])};
}
function centroCorner(P,pre,mio){
  mio=mio!==false; const g=pre||cornerDecide(P,mio), j=g.j, riv=P.part.rivalNombre;
  if(!mio){
    if(g.res==="gol"&&j){ if(P.part.local) P.gv++; else P.gl++; regGol(P,P.min,j.n,false,"cabeza",null); P._rivMarco=j.n;
      linea(P,P.min,"Gol de "+riv+": "+j.n+" ganó arriba en el córner. "+marcadorTxt(P),"gol"); const m=miMarcador(P); if(m[1]-m[0]>=2) P.abajo2=true; return true; }
    linea(P,P.min,"Córner para "+riv+". "+({despeje:"La revienta tu defensa.",atajada:"Tu arquero sale y se queda con ella.",rechazo:"Tu arquero la saca con los puños.",afuera:"Cabezazo desviado."}[g.res]||"No pasó nada.")); return false;
  }
  linea(P,P.min,"Córner. Centro al área, sube "+((j&&j.n)||"el área")+".");
  if(g.res==="gol"){
    if(j){ j.goles=(j.goles||0)+1; P.goleadores.push(j.n); regGol(P,P.min,j.n,true,"cabeza"); }
    if(P.part.local) P.gl++; else P.gv++;
    linea(P,P.min,"¡Gol de cabeza"+(j?" de "+j.n:"")+" de córner! "+marcadorTxt(P),"gol");
    return true;
  }
  linea(P,P.min,{despeje:"Despeja el primero.",atajada:"El arquero se queda con el centro.",rechazo:"El arquero la saca con los puños.",afuera:"Cabezazo desviado."}[g.res]||"No pasó nada.");
  return false;
}
function resolverEventoAuto(P,ev){
  const g=ev.pre, fz=g?{gol:true,atajada:false,afuera:"afuera",palo:"palo"}[g.res]:undefined;
  if(ev.tipo==="penal") penalEnPartido(P,true,null,g&&g.j,fz);
  else if(ev.tipo==="penalRival") penalEnPartido(P,false,null,g&&g.j,fz);
  else if(ev.tipo==="lesion") lesionEnPartido(P);
  else if(ev.tipo==="tiroLibre") tiroLibreAuto(P,g||null);
  else if(ev.tipo==="corner") centroCorner(P,ev.pre||null,ev.aFavor!==false);
}
/* Corrida en bloque (simular y para completar tramos). */
function correrHasta(P,hasta){
  const prevSkip=P._skipVar; P._skipVar=true;
  let guard=0;
  while(!P.terminado&&guard++<1000){
    const techo=(hasta>=90)?topePartido(P):hasta;
    if(P.min>=techo && (hasta<90 || P._descDicho)){
      if(hasta>=90 && !P.tanda && typeof intentarDesempate==="function"){
        const de=intentarDesempate(P);
        if(de.tipo==="tanda"||de.tipo==="tandaFin"){
          if(typeof simularTanda==="function") simularTanda(P);
          break;
        }
        if(de.tipo==="prorroga"||de.tipo==="prorrogaHT") continue;
      }
      break;
    }
    const ev=tickPartido(P);
    if(typeof actualizarInercia==="function") actualizarInercia(P,ev);
    if(ev.tipo==="tanda"||ev.tipo==="tandaFin"){
      if(typeof simularTanda==="function") simularTanda(P);
      break;
    }
    if(ev.tipo==="fin") break;
    if(ev.tipo==="prorroga"||ev.tipo==="prorrogaHT") continue;
    if(ev.tipo==="penal"||ev.tipo==="penalRival"||ev.tipo==="lesion"||ev.tipo==="tiroLibre") resolverEventoAuto(P,ev);
    if(ev.tipo==="corner") centroCorner(P,null,ev.aFavor!==false);
  }
  P._skipVar=prevSkip;
}
/* momentos de decisión del modo dirigir */
/* Pools tácticos grandes por situación. momentoActual elige 4 al azar
   cada vez → variedad real, no siempre las mismas opciones. */
const TACTICAS_INICIO=[
 {t:"Salir a comerse el partido",ef:{ataque:3,riesgoPlan:2}},
 {t:"Empezar de menos a más",ef:{orden:3,ataque:-1}},
 {t:"Recordarles lo que está en juego",ef:{ataque:1.5,orden:1.5,desgaste:1}},
 {t:"Presión alta desde el pitazo",ef:{ataque:2,riesgoPlan:2,desgaste:3}},
 {t:"Orden atrás y salir de contra",ef:{orden:3,ataque:1,desgaste:-1}},
 {t:"Pelota al piso y paciencia",ef:{orden:2,ataque:1,desgaste:1}},
 {t:"Meterle huevo y aguante físico",ef:{ataque:1,orden:1,desgaste:2}},
 {t:"Confiar en el plan y no tocar nada",ef:{orden:1}}
];
const TACTICAS_ABAJO=[
 {t:"Meter otro delantero y tirarse encima",ef:{ataque:5,riesgoPlan:3,desgaste:2}},
 {t:"Sostener el orden y esperar el error",ef:{orden:3,ataque:1}},
 {t:"Cambiar el sistema completo",ef:{ataque:3,orden:-1,riesgoPlan:1.5}},
 {t:"Volcar el juego por las bandas",ef:{ataque:3,desgaste:1}},
 {t:"Buscarlo por arriba, centros al área",ef:{ataque:2,orden:-1,riesgoPlan:1}},
 {t:"Meter un gambeteador para romper",ef:{ataque:4,riesgoPlan:2,desgaste:1}},
 {t:"Presión asfixiante, todo o nada",ef:{ataque:3,riesgoPlan:4,desgaste:4,orden:-2}},
 {t:"No alterar el plan: aguantar la idea",ef:{orden:1.5}}
];
const TACTICAS_ARRIBA=[
 {t:"Cerrarse atrás y aguantar",ef:{orden:4,ataque:-3,riesgoPlan:-1}},
 {t:"Ir por otro para liquidarlo",ef:{ataque:4,riesgoPlan:2}},
 {t:"Manejar el partido con la pelota",ef:{orden:2,ataque:1,desgaste:-1}},
 {t:"Congelar el ritmo y quemar tiempo",ef:{orden:3,ataque:-2,desgaste:-1}},
 {t:"Refrescar piernas atrás",ef:{orden:2,desgaste:-2}},
 {t:"Bajar un volante de contención",ef:{orden:3,ataque:-1}},
 {t:"Salir de contra con los rápidos",ef:{ataque:3,orden:1,riesgoPlan:1}},
 {t:"Confiar en lo que viene funcionando",ef:{orden:1,desgaste:-0.5}}
];
const TACTICAS_EMPATE=[
 {t:"Meter un cambio ofensivo",ef:{ataque:4,riesgoPlan:2}},
 {t:"Refrescar el mediocampo",ef:{orden:2,ataque:1,desgaste:-2}},
 {t:"Arriesgar con doble nueve",ef:{ataque:5,orden:-2,riesgoPlan:2}},
 {t:"Jugar por las bandas y tirar centros",ef:{ataque:3,desgaste:1}},
 {t:"Pedir intensidad y presión",ef:{ataque:2,riesgoPlan:2,desgaste:2}},
 {t:"Ordenarse y esperar el momento",ef:{orden:3,ataque:-1}},
 {t:"Dejarlo como está",ef:{}},
 {t:"Una consigna corta y seguir",ef:{orden:1,ataque:0.5}}
];
/* 6.28 · trivia de pizarra: preguntas REALES de fútbol y de matemática simple.
   Si respondes bien, el equipo se agranda (más chance) y hasta puede caer un gol;
   si erras, se ponen nerviosos. Es absurdo y a propósito. */
const TRIVIA_FUTBOL=[
 {q:"Rápido, ¿cuántos jugadores tiene un equipo en la cancha?",op:["10","11","12"],sol:1},
 {q:"¿Cuántos minutos dura cada tiempo reglamentario?",op:["40","45","50"],sol:1},
 {q:"Hoy en el fútbol, ganar un partido, ¿cuántos puntos da?",op:["2","3","4"],sol:1},
 {q:"¿Con cuántas tarjetas amarillas te expulsan?",op:["Dos","Tres","Cuatro"],sol:0},
 {q:"La Copa Libertadores, ¿de qué continente es?",op:["Europa","Sudamérica","Asia"],sol:1},
 {q:"¿Cuántos jueces de línea hay habitualmente por partido?",op:["Uno","Dos","Cuatro"],sol:1},
 {q:"Un hat-trick, ¿cuántos goles son?",op:["Dos","Tres","Cinco"],sol:1},
 {q:"¿Desde qué distancia se patea un penal, aprox.?",op:["9 metros","11 metros","16 metros"],sol:1},
 {q:"¿De qué color es la tarjeta de expulsión?",op:["Amarilla","Roja","Azul"],sol:1},
 {q:"¿Cuántos cambios suele permitir hoy el reglamento?",op:["Tres","Cinco","Siete"],sol:1},
 {q:"¿Cómo se reanuda el juego si la pelota sale por la línea lateral?",op:["Córner","Saque de banda","Tiro libre"],sol:1},
 {q:"El único título de Copa Libertadores del fútbol chileno, ¿de qué club es?",op:["U. de Chile","Colo-Colo","U. Católica"],sol:1},
 {q:"¿De qué ciudad es Cobreloa?",op:["Antofagasta","Calama","Iquique"],sol:1},
 {q:"¿Cuántos puntos suma un empate?",op:["Cero","Uno","Dos"],sol:1},
 {q:"Si el defensa manda la pelota afuera por su línea de fondo, ¿qué se cobra?",op:["Saque de meta","Córner","Penal"],sol:1},
 {q:"¿Cuántos tiempos tiene un partido reglamentario (sin alargue)?",op:["Uno","Dos","Tres"],sol:1},
 {q:"La posición adelantada se llama…",op:["Offside","Handball","Falta"],sol:0},
 {q:"¿Con qué parte del cuerpo NO puede tocar la pelota el arquero fuera del área?",op:["El pie","La cabeza","La mano"],sol:2},
 {q:"El clásico universitario chileno lo juegan la U y…",op:["Colo-Colo","U. Católica","Everton"],sol:1},
 {q:"¿Cada cuántos años se juega el Mundial de fútbol?",op:["Dos","Cuatro","Seis"],sol:1},
 {q:"El campeonato de Primera en Chile, ¿en qué división es?",op:["Segunda","Primera","Tercera"],sol:1},
 {q:"¿Cuántos jugadores como mínimo debe tener un equipo para seguir jugando?",op:["Seis","Siete","Ocho"],sol:1},
 {q:"El palo horizontal del arco se llama…",op:["Travesaño","Poste","Red"],sol:0},
 {q:"¿Qué gana el equipo que mete más goles?",op:["El partido","Un córner","Una amarilla"],sol:0},
 {q:"El árbitro que corre por la banda con la bandera es el…",op:["Juez de línea","Cuarto árbitro","VAR"],sol:0},
 {q:"¿De qué región es el clásico penquista (Concepción)?",op:["Biobío","Valparaíso","Coquimbo"],sol:0},
 {q:"Un tiro desde la esquina se llama…",op:["Penal","Córner","Saque de meta"],sol:1}
];
/* opciones numéricas alrededor del valor correcto (distintas, sin negativos) */
function _opsNum(correcto, spread){
  const set=new Set([correcto]); let g=0;
  while(set.size<3 && g++<40){ const d=correcto+ri(-spread,spread); if(d>=0) set.add(d); }
  let k=1; while(set.size<3){ set.add(correcto+k); k++; }
  const arr=[...set].sort(()=>Math.random()-0.5);
  return {op:arr.map(String), sol:arr.indexOf(correcto)};
}
/* opciones de texto: la correcta + 2 distractores */
function _opsTxt(correcto, pool){
  /* 7.9147 · sin repetidos: dos clubes comparten estadio (el mismo nombre salía dos veces en la lista) y la pregunta
     "¿Cómo se llama tu estadio de local?" quedaba con dos opciones iguales; lo cazó el doctor trivia_sana, 1 de cada ~10 */
  const otros=[...new Set((pool||[]).filter(x=>x&&x!==correcto))];
  const arr=[correcto].concat(mezcla(otros).slice(0,2));
  const relleno=["—","Ninguna de las anteriores","No se sabe"];
  while(arr.length<3) arr.push(relleno.filter(x=>arr.indexOf(x)<0)[0]);
  const mez=arr.sort(()=>Math.random()-0.5);
  return {op:mez, sol:mez.indexOf(correcto)};
}
/* trivia PROCEDURAL: preguntas del partido que estás jugando, con respuesta real */
function _triviaPartido(P){
  if(P&&P.part) return P.part;
  if(typeof proximoPartido==="function") return proximoPartido();
  return null;
}
function _triviaComp(part){
  var torneo=String((part&&part.torneo)||"");
  var copa=!!(part&&(part.tipo==="copa"||/copa chile|libertadores|sudamericana/i.test(torneo)));
  var liga=!!(part&&part.tipo==="liga"&&!copa);
  return {copa:copa, liga:liga, nombre:torneo||(liga?"el campeonato":"el partido")};
}
function _triviaJugados(part, mismo){
  var out=[];
  ((typeof E!=="undefined"&&E&&E.calendario)||[]).forEach(function(p){
    if(!p||!p.jugado||p.tipo==="amistoso"||p===part) return;
    if(mismo&&part){
      if(part.tipo==="liga"){ if(p.tipo!=="liga") return; }
      else if(part.tipo==="copa"){ if(p.tipo!=="copa"||String(p.torneo||"")!==String(part.torneo||"")) return; }
      else return;
    }
    out.push(p);
  });
  return out;
}
function _triviaDts(){
  var out=[], ids=[];
  if(typeof LIGA_ACT!=="undefined") LIGA_ACT.forEach(function(c){ if(c&&c.id) ids.push(c.id); });
  ids.forEach(function(id){
    var c=(typeof infoClub==="function")?infoClub(id):null;
    var dt=c&&c.dt;
    if(dt&&!/cuerpo técnico/i.test(dt)&&out.indexOf(dt)<0) out.push(dt);
  });
  return out;
}
function _triviaMarca(p){
  var gf=+p.gf||0, gc=+p.gc||0;
  if(gf>gc) return "Ganamos "+gf+"-"+gc;
  if(gf<gc) return "Perdimos "+gf+"-"+gc;
  return "Empatamos "+gf+"-"+gc;
}
function triviaCandidatos(P){
  var cand=[];
  if(typeof E==="undefined"||!E) return cand;
  var part=_triviaPartido(P);
  var comp=_triviaComp(part);
  var deEsta=_triviaJugados(part, true);
  var todos=_triviaJugados(part, false);
  var primeroEsta=!deEsta.length;
  var primero=!todos.length;
  var plant=(E.plantel||[]).filter(function(j){ return j&&!j.vendido&&!j.cedido; });
  var gol=plant.filter(function(j){ return (j.goles||0)>0; }).sort(function(a,b){ return b.goles-a.goles; })[0];
  if(gol){
    var nombres=plant.map(function(j){ return j.n; }).filter(function(n){ return n&&n!==gol.n; });
    var og=_opsTxt(gol.n, nombres.length?nombres:["un suplente","un juvenil"]);
    cand.push({q:"¿Quién lleva más goles en el plantel?",op:og.op,sol:og.sol});
  }
  if(part&&part.rivalNombre){
    var rivales=(typeof LIGA_ACT!=="undefined"?LIGA_ACT.map(function(c){ return c.n; }):[]).filter(function(n){ return n!==E.clubNombre&&n!==part.rivalNombre; });
    var or=_opsTxt(part.rivalNombre, rivales.length?rivales:["el rival de turno","un equipo grande"]);
    cand.push({q:"Rápido: ¿contra quién juegan hoy?",op:or.op,sol:or.sol});
  }
  var est=(typeof estadioNombre==="function")&&estadioNombre(E.club);
  if(est&&typeof ESTADIOS_DATA!=="undefined"){
    var otrosE=Object.keys(ESTADIOS_DATA).map(function(k){ return ESTADIOS_DATA[k].nombre; }).filter(function(n){ return n!==est; });
    var oe=_opsTxt(est, otrosE);
    cand.push({q:"¿Cómo se llama tu estadio de local?",op:oe.op,sol:oe.sol});
  }
  var dts=_triviaDts();
  var dtRiv=null;
  if(part&&part.rivalId){
    var ic=(typeof infoClub==="function")?infoClub(part.rivalId):null;
    dtRiv=ic&&ic.dt&&!/cuerpo técnico/i.test(ic.dt)?ic.dt:null;
  }
  if(dtRiv&&dts.indexOf(dtRiv)>=0){
    var od=_opsTxt(dtRiv, dts.filter(function(n){ return n!==dtRiv; }));
    if(od.op.length===3) cand.push({q:"El técnico de "+part.rivalNombre+", ¿cómo se llama?",op:od.op,sol:od.sol});
  }
  var ult=deEsta.length?deEsta[deEsta.length-1]:(todos.length?todos[todos.length-1]:null);
  if(ult&&ult.rivalNombre&&ult.gf!=null&&ult.gc!=null){
    var bien=_triviaMarca(ult);
    var malos=["Ganamos 2-0","Empatamos 1-1","Perdimos 0-1","Ganamos 1-0","Perdimos 1-2","Empatamos 0-0"].filter(function(x){ return x!==bien; });
    var om=_opsTxt(bien, malos);
    var donde=deEsta.length?(comp.copa?("de "+(part.torneo||"la copa")):"del campeonato"):"de la temporada";
    cand.push({q:"El último partido "+donde+" contra "+ult.rivalNombre+", ¿cómo terminó?",op:om.op,sol:om.sol});
  }
  if(E.calendario&&typeof E.idx==="number"){
    var sig=E.calendario[(E.idx||0)+1];
    if(sig&&sig.rivalNombre&&(!part||sig.rivalNombre!==part.rivalNombre)){
      var poolS=(typeof LIGA_ACT!=="undefined"?LIGA_ACT.map(function(c){ return c.n; }):[]).filter(function(n){ return n&&n!==sig.rivalNombre; });
      var os=_opsTxt(sig.rivalNombre, poolS.length?poolS:["otro equipo","un clásico"]);
      cand.push({q:"Después de este partido, ¿contra quién juegan?",op:os.op,sol:os.sol});
    }
  }
  if(comp.copa&&part&&part.ronda){
    var rondas=["Fase de grupos","Octavos de final","Cuartos de final","Semifinal","Final","Primera fase"].filter(function(r){ return r!==part.ronda; });
    var oro=_opsTxt(part.ronda, rondas);
    cand.push({q:"¿En qué ronda de "+(part.torneo||"la copa")+" juegan hoy?",op:oro.op,sol:oro.sol});
  }
  /* puntos y puesto: solo el campeonato, y no en el primer partido de ese torneo.
     En Copa Chile o Libertadores no se preguntan: no es la tabla que estás jugando. */
  if(comp.liga&&!primeroEsta&&E.temporada&&E.temporada.pts!=null){
    var op=_opsNum(E.temporada.pts,4);
    cand.push({q:"¿Cuántos puntos llevas en el campeonato?",op:op.op,sol:op.sol});
    if(typeof posicionEnTabla==="function"){
      try{
        var pos=posicionEnTabla();
        if(pos>=1){ var opp=_opsNum(pos,3); cand.push({q:"¿En qué puesto va "+(E.clubNombre||"tu club")+" en el campeonato?",op:opp.op,sol:opp.sol}); }
      }catch(e){}
    }
  }
  if(!primero){
    var pj=todos.length;
    var pg=todos.filter(function(x){ return (+x.gf||0)>(+x.gc||0); }).length;
    var oPj=_opsNum(pj,3);
    var oPg=_opsNum(pg,3);
    cand.push({q:"¿Cuántos partidos llevas jugados, contando campeonato y copas?",op:oPj.op,sol:oPj.sol});
    cand.push({q:"¿Cuántos ganaste, contando campeonato y copas?",op:oPg.op,sol:oPg.sol});
  }
  return cand;
}
function triviaProc(P){
  var cand=triviaCandidatos(P);
  return cand.length?elige(cand):null;
}
/* elige una trivia evitando las ya vistas en la carrera (no se repite semana a semana ni entre temporadas) */
/* ¿hay un momento crítico donde tiene sentido ofrecer el 'preparado especial'? */
function momentoCritico(P){
  const [yo,otro]=miMarcador(P);
  return P.min>=62 && Math.abs(yo-otro)<=1 && !P.doping;
}
function opcionDoping(P){
  const costo=Math.max(60, Math.round((E.plata||0)*0.18));
  return {t:"💉 Repartir un «preparado especial»", doping:true, costo:costo,
    d:"Muy caro ("+plata(costo)+") y muy turbio: los agranda un montón por lo que queda, pero si estalla, estalla feo."};
}
const MOMENTO_OPCIONES=6;
function momentoConDoping(P,m){ if(momentoCritico(P)&&(E.plata||0)>=60&&!m.op.some(o=>o.doping)) m.op.push(opcionDoping(P)); return m; }
function momentoActual(P){
  const [yo,otro]=miMarcador(P);
  const dif=yo-otro;
  /* 7.9156 · primero lo que está pasando en la cancha (js/momentos.js): una roja o un cambio del rival no esperan a nadie */
  const viva=P.min>=5&&typeof situacionViva==="function";
  if(viva){ const u=situacionViva(P,true); if(u) return momentoConDoping(P,u); }
  /* de vez en cuando, en vez de la charla, cae una trivia (nunca en la previa) */
  if(P.min>=5 && !P._triviaReciente && Math.random()<0.1){ P._triviaReciente=true; return momentoTrivia(P); }
  P._triviaReciente=false;
  if(viva&&Math.random()<0.88){ const s=situacionViva(P,false); if(s) return momentoConDoping(P,s); }
  let t,d,pool;
  if(P.min<5){ t="Antes de salir a la cancha"; d="Última charla en el camarín. El plan está armado, falta el mensaje."; pool=TACTICAS_INICIO; }
  else if(dif<0){ t="Vas abajo en el marcador"; d="Minuto "+P.min+". El partido se está yendo y en la tribuna ya hay murmullo."; pool=TACTICAS_ABAJO; }
  else if(dif>0){ t="Vas arriba"; d="Minuto "+P.min+". Hay ventaja, pero el rival empujó los últimos minutos."; pool=TACTICAS_ARRIBA; }
  else { t="Está empatado"; d="Minuto "+P.min+". El partido está para cualquiera."; pool=TACTICAS_EMPATE; }
  const op=mezcla(pool).slice(0,MOMENTO_OPCIONES);   /* 7.9042 · 6 alternativas, no 4 */
  if(momentoCritico(P) && (E.plata||0)>=60){ op[op.length-1]=opcionDoping(P); }   /* última opción: dopar en momento clave */
  return {t:t, d:d, op:op};
}
/* aplica el doping: efecto fuerte por lo que queda, cobra caro, siembra el riesgo */
function doparEquipo(P,costo){
  aplicarEfectos({plata:-costo});
  P.doping=true; P.ataque+=5; P.orden+=2; P.empuje+=1.6; P.desgaste=Math.max(0,(P.desgaste||0)-3);
  linea(P,P.min,"Algo cambió: el equipo salió recargado, con los ojos como platos. Corren como si recién empezara.","gol");
  if(typeof recordar==="function") recordar("doping","recurriste a un «preparado especial» para ganar un partido",{peso:"alto",tono:"malo"});
}
/* 7.10 · FutbolGram como PISTA en las decisiones tácticas:
   clasifica cada opción por su intención y la gente opina apuntando a una dirección. */
function direccionOpcion(ef){
  if(!ef) return "equilibrio";
  if((ef.riesgoPlan||0)>=3.5) return "riesgo";
  if((ef.ataque||0)>=4) return "ataque";
  if((ef.ataque||0)>=2 && (ef.riesgoPlan||0)>=1.5) return "ataque";   /* 7.9042 · presión con riesgo no es "paciencia" */
  if((ef.orden||0)>0 && (ef.ataque||0)<=1.5) return "aguantar";
  return "equilibrio";
}
function direccionRecomendada(P){
  const [yo,ot]=miMarcador(P); const dif=yo-ot;
  if(dif<0) return "ataque";
  if(dif>0) return P.min>=70?"aguantar":"equilibrio";
  return "equilibrio";
}
const OPINIONES_TACTICA={
  ataque:["echen toda la carne al asador","métanle otro delantero, hay que ir a buscarlo","no se puede especular perdiendo, ¡arriba!","que se vengan encima, no hay nada que cuidar","paren de tocar al costado y vayan al arco"],
  aguantar:["ordenados atrás y a cuidar esto","no regalen nada, aguanten la ventaja","a meterlo en el bolsillo y defender","paren la pelota, tranquilos, sin volverse locos","cierren el partido, no lo abran"],
  equilibrio:["con paciencia, sin desesperarse","jueguen como saben, sin locuras","pie firme, que el gol llega solo","ni tan tan ni muy muy, tranquilos"],
  riesgo:["a todo o nada, ¡qué más da!","tírense con todo aunque quedemos expuestos","es esto o nada, jueguensela"]
};
/* devuelve 3 opiniones: mayoría del consenso + 1 disidente (el jugador lee la general) */
function opinionesTactica(dir){
  const base=OPINIONES_TACTICA[dir]||OPINIONES_TACTICA.equilibrio;
  const otras=Object.keys(OPINIONES_TACTICA).filter(k=>k!==dir);
  const disPool=OPINIONES_TACTICA[elige(otras)]||[];
  const consenso=mezcla(base.slice()).slice(0,2).map(t=>({t:t,consenso:true}));
  const dis={t:elige(disPool),consenso:false};
  return mezcla(consenso.concat(dis));
}
/* 7.9042 · las correcciones pesan más: el autor pedía que apretar las alternativas se note. */
const MOMENTO_PESO=1.6;
function aplicarMomento(P,ef){
  if(!ef) return;
  const k=MOMENTO_PESO*pesoCriterio(P);
  P.ataque+=(ef.ataque||0)*k; P.orden+=(ef.orden||0)*k; P.cierre=(P.cierre||0)+(ef.orden||0)*k;
  P.riesgoPlan+=(ef.riesgoPlan||0)*k; P.desgaste+=ef.desgaste||0;
  P.empuje+=(ef.ataque||0)*0.3*k;
}
/* 7.9042 · qué hace cada opción, dicho en cristiano (el jugador no entendía qué apretaba). */
function efectoLegible(ef){
  ef=ef||{}; const out=[];
  const a=ef.ataque||0, o=ef.orden||0, r=ef.riesgoPlan||0, d=ef.desgaste||0;
  if(a>=4) out.push({ic:"⚔",t:"muchas más llegadas",tono:"bueno"});
  else if(a>=2) out.push({ic:"⚔",t:"más llegadas",tono:"bueno"});
  else if(a<=-2) out.push({ic:"⚔",t:"atacas menos",tono:"malo"});
  if(o>=3) out.push({ic:"🛡",t:"el rival llega mucho menos",tono:"bueno"});
  else if(o>=1.5) out.push({ic:"🛡",t:"más orden atrás",tono:"bueno"});
  else if(o<=-1.5) out.push({ic:"🛡",t:"te desordenas",tono:"malo"});
  if(r>=3) out.push({ic:"⚠",t:"partido muy abierto: te pueden golear",tono:"malo"});
  else if(r>=1.5) out.push({ic:"⚠",t:"quedas expuesto de contra",tono:"malo"});
  else if(r<0) out.push({ic:"🔒",t:"cierra el partido",tono:"bueno"});
  if(d>=2) out.push({ic:"🔋",t:"cansa mucho",tono:"malo"});
  else if(d<=-1) out.push({ic:"🔋",t:"ahorra piernas",tono:"bueno"});
  if(!out.length) out.push({ic:"＝",t:"no cambia casi nada",tono:""});
  return out;
}
function compactarRelato(lineas){
  const L=(lineas||[]).slice();
  if(L.length<=24) return L;
  const clave=L.filter(l=>l&&(l.c==="gol"||l.c==="grave"||l.c==="cambio"));
  const resto=L.filter(l=>clave.indexOf(l)<0);
  const cupo=Math.max(0,24-clave.length);
  const out=clave.concat(resto.slice(-cupo));
  out.sort((a,b)=>(a.m||0)-(b.m||0));
  return out.slice(0,24);
}
function persistirRepeticion(P,part){
  if(!P||!part) return;
  part.lineas=compactarRelato(P.lineas||[]);
  part.golesDetalle=(P.golesDetalle||[]).slice();
  if(P.dom&&P.dom.length) part.dom=P.dom.map(x=>[x.m,x.v]);   /* 7.9044 · para volver a ver el gráfico */
  part.tarjetas=(P.tarjetas||[]).slice();
  part.lesionados=(P.lesionados||[]).slice();
  if(P.stats) part.stats={pos:P.stats.pos,remMio:P.stats.remMio,remRiv:P.stats.remRiv,arcMio:P.stats.arcMio,arcRiv:P.stats.arcRiv,corMio:P.stats.corMio,corRiv:P.stats.corRiv};
  if(P.arbitro) part.arbitro={n:P.arbitro.n,estilo:P.arbitro.estilo,desc:P.arbitro.desc};
  part.ticker=(P.ticker||[]).filter(t=>t&&t.texto).slice(0,5).map(t=>({autor:t.autor,texto:t.texto,tono:t.tono,m:t.m}));
  if(part.penales||(P.tanda&&P.tanda.done)){
    const t=P.tanda||{};
    part.penales=part.penales||{yo:t.yo||0, el:t.el||0, gano:!!t.gano};
  }
}
/* cierre del partido: tabla, moral, taquilla, historia */
function terminarPartido(P){
  P.terminado=true;
  const part=P.part;
  /* 7 · Modo Dios "ganar el próximo": garantiza el triunfo si quedó parejo/perdiendo */
  if(P.diosForzar){ if(P.part.local){ if(P.gl<=P.gv) P.gl=P.gv+1; } else { if(P.gv<=P.gl) P.gv=P.gl+1; } }
  if(P.diosPerder){ if(P.part.local){ if(P.gv<=P.gl) P.gv=P.gl+1; } else { if(P.gl<=P.gv) P.gl=P.gv+1; } }
  const [yo,otro]=miMarcador(P);
  const posAntes=(part.tipo==="liga")?posicionEnTabla():null;
  part.jugado=true; part.gf=yo; part.gc=otro; if(P.expulsados&&P.expulsados.length) part.rojas=P.expulsados.length;
  part.goleadores=(P.goleadores||[]).slice();   /* 6.19 · para que los tuits citen al goleador real */
  persistirRepeticion(P,part);
  registrarJuntos(P.once);
  P.once.forEach(j=>{
    j.partidos++;
    j.minutosTemporada=(j.minutosTemporada||0)+(90-(j.minEntrada||0));   /* 6.24 · minutos jugados en la temporada */
    j.minEntrada=0;
    j.forma=clamp(j.forma+(yo>otro?4:(yo<otro?-4:0))+ri(-3,3),30,99);
    j.cansancio=clamp((j.cansancio||0)+4,0,30);
  });
  (P._salieron||[]).forEach(j=>{ j.partidos=(j.partidos||0)+1; });   /* 7.9156 · el que salió (o vio la roja) también jugó: no se contaba */
  E.plantel.forEach(j=>{
    if(P.once.indexOf(j)<0) j.cansancio=clamp((j.cansancio||0)-3,0,30);
  });
  /* 7.9156 · tarjetas: quién se pierde la próxima */
  const susp=cerrarTarjetas(P); P.suspendidos=susp;
  if(susp.length&&typeof notificar==="function") notificar({t:susp.length===1?susp[0].n+" queda suspendido":susp.length+" jugadores quedan suspendidos",tipo:"malo",
    d:susp.map(x=>x.n+": "+x.fechas+(x.fechas===1?" partido":" partidos")+" por "+x.por).join(". ")+". "+(part.tipo==="liga"?"Vale para el campeonato.":"Vale para "+(part.torneo||"esta copa")+".")});

  let caja=0,gente=0;
  if(part.local){ const t=ingresoPartidoLocal(part); caja=t.ingreso; gente=t.gente; aplicarEfectos({plata:caja});
    if(E.flags&&E.flags.galeriaCastigo>0) E.flags.galeriaCastigo--; }   /* 7.9164 · ya se cumplió la fecha sin galería */
  part.publico=gente; part.caja=caja;

  if(part.tipo==="liga"){
    const pv=puntosVictoria();
    const t=E.temporada; t.pj++; t.gf+=yo; t.gc+=otro;
    if(yo>otro){ t.pg++; t.pts+=pv; } else if(yo===otro){ t.pe++; t.pts+=1; } else t.pp++;
    const mi=E.tabla[E.club];
    if(mi){ mi.pj++; mi.gf+=yo; mi.gc+=otro; if(yo>otro){ mi.pg++; mi.pts+=pv; } else if(yo===otro){ mi.pe++; mi.pts++; } else mi.pp++; }
    const riv=part.rivalId&&E.tabla[part.rivalId];
    if(riv){ riv.pj++; riv.gf+=otro; riv.gc+=yo; if(otro>yo){ riv.pg++; riv.pts+=pv; } else if(otro===yo){ riv.pe++; riv.pts++; } else riv.pp++; }
    simularResto(part);
  } else if(part.tipo==="amistoso"){
    /* 7.74 · amistoso: NO toca tabla, ni copa, ni el resto de la fecha. Solo forma/plata. */
  } else {
    resolverCopa(part,yo,otro);
  }
  /* 7.74 · amistoso: efecto liviano (roda minutos, sube forma un poco), sin drama de grupos
     ni rachas ni promesas ni notificación de resultado de liga. */
  if(part.tipo==="amistoso"){
    aplicarEfectos({moral: yo>otro?1:(yo<otro?-1:0)});
    part.jugado=true;
    if(typeof guardar==="function") guardar();
    return {yo:yo,otro:otro,gente:gente,caja:caja,posAntes:null,posDespues:null,
      golesDetalle:(P.golesDetalle||[]),tarjetas:(P.tarjetas||[]),lesionados:(P.lesionados||[]),
      esLiga:false, amistoso:true};
  }
  /* efectos anímicos */
  const ganoPens=part.penales && part.penales.gano;
  const perdioPens=part.penales && !part.penales.gano;
  if(yo>otro || ganoPens){ aplicarEfectos({moral:3,hinchada:2}); aplicarGrupos({hinchada:4,camarin:3,directorio:2,tecnico:2}); }
  else if(yo<otro || perdioPens){ aplicarEfectos({moral:-3,hinchada:-2}); aplicarGrupos({hinchada:-4,camarin:-2,directorio:-2,prensa:-2}); }   /* 7.9110 · −2 como el +2 de ganar: un equipo de media tabla no se hunde solo por ser de media tabla */
  else { aplicarGrupos({hinchada:-1}); }
  /* racha para el efecto mariposa: ganar corta la cuenta y rehabilita el aviso */
  if(E.temporada.sinGanar===undefined) E.temporada.sinGanar=0;
  if(yo>otro || ganoPens){ E.temporada.sinGanar=0; E.flags.rachaLiquida=false; }
  else E.temporada.sinGanar++;
  /* invicto: se corta al perder, suma al ganar o empatar (para la voz de las redes) */
  if(E.temporada.sinPerder===undefined) E.temporada.sinPerder=0;
  if(yo<otro || perdioPens) E.temporada.sinPerder=0; else E.temporada.sinPerder++;
  if(typeof chequearPromesas==="function") chequearPromesas(yo,otro);
  const tituPens=part.penales
    ? ((ganoPens?"Victoria":"Derrota")+" en penales "+yo+"-"+otro+" ("+part.penales.yo+"-"+part.penales.el+") ante "+part.rivalNombre)
    : ((yo>otro?"Victoria ":(yo<otro?"Derrota ":"Empate "))+yo+"-"+otro+" ante "+part.rivalNombre);
  notificar({
    t:tituPens,
    tipo:(ganoPens||yo>otro?"bueno":(perdioPens||yo<otro?"malo":"neutro")),
    d:(typeof etqCompromiso==="function"?etqCompromiso(part):(part.tipo==="copa"?(part.torneo||"Copa")+" · "+part.ronda:"fecha "+part.fecha))+", "+
      (part.local?"de local":"de visita")+" en "+part.sede+". "+
      (P.goleadores.length?("Goles: "+P.goleadores.join(", ")+". "):"")+
      (part.local?("Fueron "+(part.publico||0).toLocaleString("es-CL")+" personas; taquilla "+plata(part.caja||0)+". "):"")+
      (yo>otro?"Suben moral e hinchada.":(yo<otro?"Bajan moral e hinchada; el vestuario queda sensible.":"Reparto de puntos.")),
    bandeja:false});
  const posDespues=(part.tipo==="liga")?posicionEnTabla():null;
  if(typeof redesReaccion==="function") redesReaccion("partido",{yo:yo,otro:otro,rival:part.rivalNombre,local:!!part.local,gol:P.goleadores.length?elige(P.goleadores):null});
  if(typeof golpeBolsa==="function") golpeBolsa(yo>otro?1:(yo<otro?-1:0));
  /* 6.25 · logros de partido */
  if(typeof desbloquear==="function"){
    if(yo>otro && P.abajo2) desbloquear("remontada");
    if(yo>otro && P.tuvoRoja) desbloquear("roja_gana");
    if(yo>otro && esClasico(part)){
      const casa=P.once.filter(j=>j.rasgos&&j.rasgos.indexOf("de la casa")>=0).length;
      if(casa>=3) desbloquear("clasico_casa");
      if(yo-otro>=4) desbloquear("goleada_clasico");
    }
    /* 7.00 · hooks de los logros que dejó Grok (LOGROS_VOZ) */
    if(typeof LOGRO_POR_ID!=="undefined"){
      const clasico=esClasico(part);
      /* hat-trick de un mismo delantero propio */
      const cnt={}; (P.goleadores||[]).forEach(n=>{ cnt[n]=(cnt[n]||0)+1; });
      const hatTrick=Object.keys(cnt).some(n=>cnt[n]>=3);
      /* minuto del último gol propio (para el agónico de visita) */
      const golesProp=(P.golesDetalle||[]).filter(g=>g.propio);
      const ultMin=golesProp.length?Math.max.apply(null,golesProp.map(g=>g.min||0)):0;
      if(LOGRO_POR_ID.no_se_jode && clasico && yo>otro) desbloquear("no_se_jode");
      if(LOGRO_POR_ID.tres_del_9 && hatTrick) desbloquear("tres_del_9");
      if(LOGRO_POR_ID.diez_visita && !part.local && P.tuvoRoja && yo>=otro) desbloquear("diez_visita");
      if(LOGRO_POR_ID.micro_cantando && !part.local && yo>otro && ultMin>=80) desbloquear("micro_cantando");
      if(LOGRO_POR_ID.luna_penal && P.penalErrado && yo>=otro) desbloquear("luna_penal");
      if(LOGRO_POR_ID.el_1_es_el_dt && !part.local && yo===0 && otro===0) desbloquear("el_1_es_el_dt");
      if(LOGRO_POR_ID.silencio_local && part.local && yo<otro && yo===0) desbloquear("silencio_local");
      if(LOGRO_POR_ID.pueblo_lleno && part.local && yo>otro && ["LIM","CAL","COB","NUB"].indexOf(E.club)>=0) desbloquear("pueblo_lleno");
    }
  }
  if(typeof esClasico==="function" && esClasico(part)){
    if(yo>otro){
      const primera=!E.flags.clasicoGanado; E.flags.clasicoGanado=true;
      if(typeof recordar==="function") recordar("clasico","le ganaste el clásico a "+part.rivalNombre+" "+yo+"-"+otro,{peso:"alto",tono:"bueno"});
      if(primera && E.objetivos && E.objetivos.some(o=>o.tipo==="clasico"))
        notificar({t:"¡Meta cumplida!",tipo:"bueno",d:"Ganaste el clásico: cumpliste tu objetivo institucional del año.",bandeja:false});
    } else if(yo<otro && typeof recordar==="function"){
      recordar("clasico","perdiste el clásico con "+part.rivalNombre+" "+otro+"-"+yo,{peso:"alto",tono:"malo"});
    }
  }
  /* goleadas memorables (para bien y para mal) */
  if(typeof recordar==="function"){
    if(yo-otro>=3) recordar("goleada","goleaste "+yo+"-"+otro+" a "+part.rivalNombre,{peso:"medio",tono:"bueno"});
    else if(otro-yo>=3) recordar("paliza","te golearon "+otro+"-"+yo+" de visita ante "+part.rivalNombre,{peso:"medio",tono:"malo"});
  }
  /* 6.28 · consecuencias del doping: puede estallar el escándalo o caerse un titular */
  if(P.doping){
    const r=Math.random();
    if(r<0.35){
      aplicarGrupos({prensa:-18,hinchada:-10,anfp:-16,comunidad:-8,directorio:-10});
      aplicarRep({credibilidad:-16,publica:-10});
      const multa=montoEra(80); aplicarEfectos({plata:-multa,prestigio:-6});
      if(E.flags) E.flags.dopingEscandalos=(E.flags.dopingEscandalos||0)+1;
      notificar({t:"ESCÁNDOLO DE DOPAJE",tipo:"malo",
        d:"Un control dio positivo. Estalla el escándalo: multa de "+plata(multa)+", cae tu credibilidad y la prensa te destroza. Esto queda en tu prontuario."});
      if(typeof recordar==="function") recordar("doping","te estalló un caso de dopaje encima",{peso:"alto",tono:"malo"});
      if(typeof desbloquear==="function") desbloquear("quimico");
    } else if(r<0.55){
      const victima=elige(P.once.filter(j=>j.pos!=="ARQ"))||P.once[0];
      if(victima){ victima.lesion=Math.max(victima.lesion||0,3); victima.estado="lesion";
        notificar({t:"Se descompensó "+victima.n,tipo:"malo",
          d:"Después del partido, "+victima.n+" terminó descompensado y con una lesión. El «preparado» pasó la cuenta: afuera unas fechas."}); }
    } else {
      notificar({t:"Zafaste… esta vez",tipo:"neutro",bandeja:false,
        d:"Nadie controló nada. El «preparado especial» hizo su trabajo y nadie se enteró. Pero la próxima puede no salir tan barata."});
    }
    P.doping=false;
  }
  /* loop de aprendizaje: avisar si el resultado te acerca o aleja de tu meta deportiva */
  if(typeof avisoObjetivoPartido==="function") avisoObjetivoPartido(posAntes,posDespues);
  /* post-partido: siempre asegura al menos una decisión DEPORTIVA sobre la mesa */
  if(typeof sembrarDecisionProcDeCategoria==="function" && typeof pilarDeBuzon==="function"){
    const hayDep=(E.decPend||[]).some(x=>{ const d=(E.decProc&&E.decProc[x.id])||(typeof decisionPorId==="function"&&decisionPorId(x.id)); return d&&pilarDeBuzon(d.buzon).id==="DEPORTIVO"; });
    if(!hayDep) sembrarDecisionProcDeCategoria("DEPORTIVO");
  }
  E.idx++;
  guardar();
  return {yo:yo,otro:otro,caja:caja,gente:gente,posAntes:posAntes,posDespues:posDespues,
    golesDetalle:(P.golesDetalle||[]),tarjetas:(P.tarjetas||[]),lesionados:(P.lesionados||[]),
    esLiga:part.tipo==="liga", penales:part.penales||null};
}
/* los otros 7 partidos de la fecha (se guardan para mostrarlos en el resumen)
   7.9007 · stub si falta el club + completa la jornada si alguien quedó afuera (0 PJ). */
function simularResto(part){
  E.ultimaFecha=[];
  if(!part.jornada||!part.jornada.length){
    if(part.fase==="liguillaAscenso"||part.fase==="liguillaDescenso"||part.fase==="apertura"||part.fase==="clausura"||part.fase==="zonal"){
      /* no rearmar con emparejarFecha (mezclaba toda la liga y rompía la tabla) */
    } else if(typeof emparejarFecha==="function"){
      part.jornada=emparejarFecha(E.anio,part.fecha,E.club,part.rivalId);
    }
  }
  if(!part.jornada) return;
  const stub=function(id){
    if(!id||id==="__BYE__") return null;
    const c=(typeof CLUB_POR_ID!=="undefined"&&CLUB_POR_ID[id])||(typeof clubLookup==="function"&&clubLookup(id));
    if(c&&c.id) return c;
    return {id:id,n:id,c:id,fuerza:60};
  };
  const aplicar=function(idA,idB){
    if(!idA||!idB||idA==="__BYE__"||idB==="__BYE__"||idA===idB) return;
    if(idA===E.club||idB===E.club) return;
    const a=stub(idA), b=stub(idB);
    if(!a||!b||!a.id||!b.id) return;
    const clave=(part.torneo||"liga")+"|"+(part.fecha||part.fxRonda||0)+"|"+a.id+"|"+b.id;
    const [ga,gb]=_golesSimulados(a,b,clave);
    if(!E.tabla[a.id]) E.tabla[a.id]={pj:0,pg:0,pe:0,pp:0,gf:0,gc:0,pts:0};
    if(!E.tabla[b.id]) E.tabla[b.id]={pj:0,pg:0,pe:0,pp:0,gf:0,gc:0,pts:0};
    const ta=E.tabla[a.id], tb=E.tabla[b.id];
    const pv=puntosVictoria();
    ta.pj++;tb.pj++;ta.gf+=ga;ta.gc+=gb;tb.gf+=gb;tb.gc+=ga;
    if(ga>gb){ta.pg++;ta.pts+=pv;tb.pp++;} else if(ga<gb){tb.pg++;tb.pts+=pv;ta.pp++;}
    else {ta.pe++;tb.pe++;ta.pts++;tb.pts++;}
    E.ultimaFecha.push({a:a.c||a.n, b:b.c||b.n, ga:ga, gb:gb});
  };
  const played={};
  if(E.club) played[E.club]=1;
  part.jornada.forEach(par=>{
    if(!par) return;
    played[par[0]]=1; played[par[1]]=1;
    aplicar(par[0], par[1]);
  });
  if(part.tipo==="liga"){
    const pool=(typeof clubesLigaActual==="function"?clubesLigaActual():(typeof LIGA_ACT!=="undefined"?LIGA_ACT:[]));
    const miss=pool.map(c=>c.id).filter(id=>id&&!played[id]);
    for(let i=0;i+1<miss.length;i+=2){
      aplicar(miss[i], miss[i+1]);
      if(part.jornada) part.jornada.push([miss[i], miss[i+1]]);
    }
  }
}
/* 7.72 · FORMA del club a partir de su tabla: en racha suma, en mala racha resta.
   Dampeado al inicio (con pocos partidos la forma pesa menos). Rango ~[-7,+7]. */
function _formaClub(id){
  const t=E&&E.tabla&&E.tabla[id];
  if(!t||!t.pj) return 0;
  const ppg=t.pts/t.pj;                 /* puntos por partido, 0..3 */
  const conf=Math.min(1, t.pj/6);       /* confianza según cuántos jugó */
  return clamp((ppg-1.35)*4*conf, -7, 7);
}
/* 7.72 · goles Poisson: da la varianza natural del fútbol (el favorito rinde, pero
   igual hay sorpresas), en vez de redondear una media (que salía determinista). */
function _poissonGoles(lam, rndFn){
  lam=Math.max(0.05, lam);
  rndFn=rndFn||Math.random;
  let L=Math.exp(-lam), k=0, p=1;
  do{ k++; p*=rndFn(); }while(p>L);
  return Math.min(k-1, 5);
}
/* Goles de un partido simulado (a=local, b=visita). Manda fuerza + forma + localía,
   traducidas a la media de goles de cada lado (lambda) y muestreadas Poisson.
   Calibrado: equipos parejos ≈ 46% local / 27% empate / 27% visita. Techo 5-5 (no 6-6). */
function _golesSimulados(a,b,clave){
  if(!a) a={fuerza:55,id:"x"};
  if(!b) b={fuerza:55,id:"y"};
  const HOME=3.2;
  const fa=(a.fuerza||55)+HOME+_formaClub(a.id);
  const fb=(b.fuerza||55)+_formaClub(b.id);
  const d=(fa-fb)/24;
  const lamH=clamp(1.38+d*0.72, 0.35, 2.9);
  const lamA=clamp(1.08-d*0.72, 0.35, 2.9);
  let rndFn=Math.random;
  if(clave && typeof azarFijo==="function" && typeof semilla==="function"){
    const sal=(typeof salSim==="function"?salSim():((typeof E!=="undefined"&&E&&E._simSal)?String(E._simSal):""));
    rndFn=azarFijo(semilla(String(clave)+"|"+((typeof E!=="undefined"&&E&&E.anio)||0)+"|"+sal));
  }
  return [_poissonGoles(lamH, rndFn), _poissonGoles(lamA, rndFn)];
}
/* copa: al terminar una llave se decide si sigue o se acaba */
function resolverCopa(part,yo,otro){
  E.flags.copaAcum=E.flags.copaAcum||{};
  const k=part.ronda;
  const acc=E.flags.copaAcum[k]||{gf:0,gc:0,j:0};
  acc.gf+=yo; acc.gc+=otro; acc.j++;
  E.flags.copaAcum[k]=acc;
  const idxRonda=E.calendario.filter(p=>p.tipo==="copa"&&p.ronda===k);
  const jugados=idxRonda.filter(p=>p.jugado).length;
  if(jugados<idxRonda.length) return;
  let pasa;
  if(k==="Grupo 2"){ pasa=(acc.gf-acc.gc)>=-1; }
  else { pasa=acc.gf>acc.gc||(acc.gf===acc.gc&& (part.penales?!!part.penales.gano:Math.random()<0.5)); }
  /* 7.71 · el torneo real (Copa Chile / Libertadores / Sudamericana), no hardcodeado */
  const torneo=part.torneo||"la Copa";
  const esAmerica=/Libertadores|Sudamericana/i.test(torneo);
  if(!pasa){
    E.calendario=E.calendario.filter(p=>!(p.tipo==="copa"&&!p.jugado));
    notificar({t:"Eliminado de "+torneo,d:"El club queda fuera en "+k+" ("+acc.gf+"-"+acc.gc+" en la llave). Se resiente la moral y baja algo de prestigio.",tipo:"malo"});
    aplicarEfectos({moral:-5,prestigio:-2});
  } else if(k==="FINAL"){
    E.flags.copaCampeon=true;
    E.flags.copaCampeonTorneo=torneo;   /* 7.71 · qué copa se ganó, para títulos/balance/panel */
    notificar({t:"🏆 CAMPEÓN — "+torneo,d:"El club gana "+torneo+" "+E.anio+". Estalla la hinchada, se dispara el prestigio y entran premios grandes.",tipo:"bueno"});
    aplicarGrupos({hinchada:22,socios:14,camarin:18,directorio:20,prensa:14,comunidad:10,anfp:6,sponsors:16,tecnico:15});
    aplicarRep({publica:25,credibilidad:15});
  } else {
    aplicarEfectos({plata:montoEra(130)});
    notificar({t:"Avanza en "+torneo,d:"El club supera "+k+" ("+acc.gf+"-"+acc.gc+"). Entran "+plata(montoEra(130))+" por premios y sube la moral.",tipo:"bueno"});
    aplicarEfectos({moral:5,prestigio:3});
  }
}
