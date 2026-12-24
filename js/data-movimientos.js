"use strict";
/* ============================================================
   FUTBOLINI · js/data-movimientos.js (7.9167) — gestos sacados de un video real
   Lo escribe scripts/video_a_movimiento.py: SOLO ángulos de las articulaciones (nada del video ni de quien sale en él).
   Cada gesto reemplaza al dibujado a mano en js/cancha3d.js C3D_ACCIONES. Vacío = se usan los de siempre.
   ============================================================ */
const MOVIMIENTOS={};
/* FIN */
/* lo que puede doblar un cuerpo (radianes). Un gesto con algo fuera de esto se ignora: mejor el de siempre que un jugador quebrado */
const MOV_LIMITES={pitch:[-0.7,0.9],twist:[-0.9,0.9],nod:[-0.6,0.6],lift:[-0.3,0.7],roll:[-0.6,0.6],L:{t:[-2.1,1.3],k:[-0.45,2.5],a:[-1.3,1.3],p:[-0.6,0.8]},A:{s:[-3.1,1.3],a:[-2.4,2.4],e:[-2.6,0.8]}};
/* lo que está mal en un gesto ("" si está bien) */
function movimientoMalo(m){
  const C=m&&m.claves; if(!Array.isArray(C)||C.length<2) return "sin poses"; if(C[0][0]!==0||C[C.length-1][0]!==1) return "no parte en 0 y termina en 1";
  const fuera=(o,L,q)=>{ for(const k in o){ if(typeof o[k]==="object") continue; if(!L[k]) return q+k+" no existe"; if(!isFinite(o[k])||o[k]<L[k][0]-0.011||o[k]>L[k][1]+0.011) return q+k+"="+o[k]; } return ""; };
  for(let i=0;i<C.length;i++){ if(i&&!(C[i][0]>C[i-1][0])) return "poses en desorden"; const p=C[i][1]; let e=fuera(p,MOV_LIMITES,""); ["L0","L1"].forEach(k=>{ e=e||fuera(p[k]||{},MOV_LIMITES.L,k+"."); }); ["A0","A1"].forEach(k=>{ e=e||fuera(p[k]||{},MOV_LIMITES.A,k+"."); }); if(e) return "pose "+(i+1)+": "+e; }
  return "";
}
/* los pone en la cancha 3D. Devuelve cuántos quedaron puestos */
function movimientosPoner(M){
  if(typeof C3D_ACCIONES==="undefined"||typeof _c3dG!=="function") return 0; let n=0;
  Object.keys(M||MOVIMIENTOS).forEach(k=>{ const m=(M||MOVIMIENTOS)[k]; if(!C3D_ACCIONES[k]||movimientoMalo(m)) return; const era=C3D_ACCIONES[k], va=m.claves.map(c=>[c[0],_c3dG(c[1])]); Object.keys(C3D_ACCIONES).forEach(q=>{ if(C3D_ACCIONES[q]===era) C3D_ACCIONES[q]=va; }); n++; });
  return n;
}
movimientosPoner();
