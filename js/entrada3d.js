"use strict";
/* ============================================================
   FUTBOLINI · entrada3d.js — 7.9154 · LA ENTRADA DE LA TELE
   Antes del pitazo, la transmisión muestra DÓNDE se juega: una toma aérea del estadio con su paisaje, otra a ras de cancha con
   los equipos formados y de ahí a la cámara del partido. Seis segundos, una vez por partido, se salta tocando. El reloj del
   partido espera (P._celHasta) y la jugada no parte hasta que termina. Ajustes ▸ Cancha 3D la apaga (E.config.c3dIntro).
   ============================================================ */
const ENTRADA3D={ dur:6.4, corte1:3.3, corte2:5.5 };
function c3dEntradaQuiere(est){
  if(typeof E==="undefined"||!E||(E.config&&E.config.c3dIntro===false)) return false;
  if(est) return !!(est.estadio&&est.estadio.plan&&!est.perfil.plano&&est.P&&!est.P._entrada&&est.P.modo!=="simular"&&!est.P.terminado&&!((est.P.min||0)>0));
  return typeof cancha3dPreferido==="function"&&cancha3dPreferido()&&cancha3dSoportado()&&c3dCalidad()!=="antigua";
}
function c3dEntradaPartir(est){
  if(est.entrada||est.bp||est.rep||!c3dEntradaQuiere(est)) return false;
  est.P._entrada=true; est.entrada={t:0,plano:-1,cam:{pos:new THREE.Vector3(),mira:new THREE.Vector3(),fov:50}};
  const S=est.estadio, plan=S.plan, h=est.entHud||(est.entHud=document.createElement("div")); h.className="c3d-entrada";
  const lin=(c,t)=>{ const d=document.createElement("div"); d.className=c; d.textContent=t; return d; };
  h.textContent=""; const caja=document.createElement("div"); caja.className="c3d-ent-caja"; h.appendChild(caja);
  caja.appendChild(lin("c3d-ent-est",plan.nombre||"Estadio"));
  caja.appendChild(lin("c3d-ent-dat",[plan.ciudad,plan.gente>0?(plan.fuente==="estimada"?"unas ":"")+Math.round(plan.fuente==="estimada"?Math.round(plan.gente/100)*100:plan.gente).toLocaleString("es-CL")+" personas":""].filter(Boolean).join(" · ")));
  const b=document.createElement("button"); b.type="button"; b.className="c3d-rep-saltar"; b.textContent="⏭ Saltar"; b.onclick=function(ev){ ev.stopPropagation(); c3dEntradaFin(est); }; h.appendChild(b);
  if(est.canvas.parentNode) est.canvas.parentNode.appendChild(h);
  c3dEntradaCuadro(est,0);
  return true;
}
function c3dEntradaFin(est){
  const e=est&&est.entrada; if(!e) return; est.entrada=null;
  if(est.P) est.P._celHasta=Date.now()+300;
  const TV=c3dCamTV(est); est.camPos.set(TV.lado,TV.alto,0); est.mira.set(0,CAM3D.mira_alto,0); est.fov=TV.fov; est.camGL.fov=est.fov; est.camGL.updateProjectionMatrix();
  if(est.entHud){ const h=est.entHud; h.classList.add("fuera"); setTimeout(function(){ if(!est.entrada&&h.parentNode) h.parentNode.removeChild(h); },350); }
  if(typeof sonar==="function") sonar("pitazo");
}
/* cada cuadro (dt = 0 en pausa: la toma también se detiene) */
function c3dEntradaCuadro(est,dt){
  const e=est.entrada; if(!e) return; const P=est.P, D=ENTRADA3D, c=e.cam;
  if(!P||P.terminado||(P.min||0)>1||est.bp){ c3dEntradaFin(est); return; }
  e.t+=dt; P._celHasta=Math.max(P._celHasta||0,Date.now()+500);
  if(e.t>=D.dur){ c3dEntradaFin(est); return; }
  const L=est.estadio.plan.lados, V=(L.pac.filas||0)*E3D.fila, Y=E3D.muro+(L.pac.filas||0)*E3D.alza*(L.pac.doble?1.35:1), s=u=>u*u*(3-2*u);
  if(e.t<D.corte1){ const u=s(e.t/D.corte1); c.pos.set(E3_LAT+V+36-u*20,Y+30-u*7,18-u*22); c.mira.set(-24,Y*0.5+u*4,-14+u*10); c.fov=54;   /* entre las torres, no a través de ellas */ }
  else if(e.t<D.corte2){ const u=(e.t-D.corte1)/(D.corte2-D.corte1); c.pos.set(20-u*3,1.75,27-u*6); c.mira.set(-30,7.5,-9-u*4); c.fov=48; }
  else { const u=s((e.t-D.corte2)/(D.dur-D.corte2)), TV=c3dCamTV(est); c.pos.set(TV.lado+7-u*7,TV.alto+7-u*7,0); c.mira.set(-6+u*6,CAM3D.mira_alto+2-u*2,0); c.fov=TV.fov+14-u*14; }
}
