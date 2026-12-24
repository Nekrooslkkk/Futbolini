"use strict";
/* ============================================================
   FUTBOLINI · js/cara3d.js (7.9168) — cada jugador con su cara
   El modelo realista trae UNA cabeza: los 22 eran hermanos gemelos con otro pelo. Acá se mueven mandíbula, mentón, nariz, pómulos, cejas y
   largo de la cara dentro del sombreador: no agrega triángulos, archivos ni memoria. La cara sale del nombre, así que cada uno tiene siempre
   la misma, y es INVENTADA: no imita la de la persona real (usar la cara de alguien sin permiso no corresponde).
   El pelo también es de época: melena atrás en los 80 y 90 (la «chocopanda»), rulos, y cabeza casi rapada hoy.
   Medidas del modelo (m, en reposo): mentón 1.58 · boca 1.625 · punta de la nariz 1.655 · ojos 1.70 · cejas 1.71 · coronilla 1.81.
   ============================================================ */
/* de -1 a 1: ancho de mandíbula, largo del mentón, nariz salida, nariz ancha | pómulos, alto de cejas, inclinación de cejas, largo de la cara */
const CARA_N=8;
const CARA_GLSL_U="uniform vec4 uCara;\nuniform vec4 uCara2;\nuniform vec2 uMelena;\n";
const CARA_GLSL="if(ropa.x<0.5&&position.y>1.55&&abs(position.x)<0.14){ vec3 h=position; float ax=abs(h.x), fr=smoothstep(-0.03,0.04,h.z);\n"+
  "  float ja=smoothstep(1.668,1.605,h.y)*smoothstep(1.553,1.578,h.y)*fr;\n"+
  "  transformed.x+=h.x*ja*uCara.x*0.17; transformed.y-=smoothstep(1.655,1.585,h.y)*fr*smoothstep(1.553,1.575,h.y)*uCara.y*0.0085;\n"+
  "  float nz=(1.0-smoothstep(0.012,0.026,ax))*smoothstep(1.632,1.648,h.y)*(1.0-smoothstep(1.672,1.700,h.y))*smoothstep(0.082,0.100,h.z);\n"+
  "  transformed.z+=nz*uCara.z*0.0075; transformed.y-=nz*max(0.0,uCara.z)*0.003; transformed.x+=h.x*nz*uCara.w*0.34;\n"+
  "  float po=exp(-pow((h.y-1.664)/0.019,2.0))*smoothstep(0.024,0.050,ax)*(1.0-smoothstep(0.074,0.086,ax))*fr; transformed.x+=sign(h.x)*po*uCara2.x*0.0055; transformed.z+=po*uCara2.x*0.003;\n"+
  "  bool pelo=kitB.y>0.5; if(pelo&&peinado<0.5) transformed.y+=uCara2.y*0.0028+(ax-0.036)*uCara2.z*0.16;\n"+
  "  transformed.y+=max(0.0,h.y-1.60)*uCara2.w*0.045;\n"+
  /* el pelo: melena que cae por la nuca y volumen (rulos) */
  "  if(pelo&&peinado>0.5&&peinado<2.5){ float nu=smoothstep(1.715,1.650,h.y)*smoothstep(-0.02,-0.075,h.z); transformed.y-=nu*uMelena.x*0.085; transformed.z-=nu*uMelena.x*0.022; transformed.x*=1.0+nu*uMelena.x*0.10;\n"+
  "    float ru=0.5+0.5*sin(h.x*150.0+h.y*70.0)*sin(h.y*160.0-h.z*60.0); transformed+=normalize(h-vec3(0.0,1.70,-0.015))*uMelena.y*(0.010+0.016*ru)*smoothstep(1.64,1.72,h.y); } }\n";
function _caraU(){ return {uCara:{value:new THREE.Vector4()}, uCara2:{value:new THREE.Vector4()}, uMelena:{value:new THREE.Vector2()}}; }
/* la cara de alguien: ocho rasgos sacados de su nombre. Los del medio son más comunes que los extremos (como en la calle) */
function caraDe(quien){
  let h=2166136261; const s=String(quien||"jugador"); for(let i=0;i<s.length;i++) h=Math.imul(h^s.charCodeAt(i),16777619);
  const r=()=>{ h=Math.imul(h^(h>>>15),2246822519); h=Math.imul(h^(h>>>13),3266489917); h^=h>>>16; return (h>>>0)/4294967296; };
  const o=[]; for(let k=0;k<CARA_N;k++) o.push(Math.round((r()+r()-1)*140)/100); return o.map(v=>Math.max(-1,Math.min(1,v)));
}
/* melena (0 a 1) y rulos (0 o más) según el año: [melena, volumen] */
function peloDeEpoca(quien,anio){
  const c=caraDe("pelo de "+quien), a=(c[0]+1)/2, b=(c[1]+1)/2, y=anio||2026;
  const mel=y<=1996?(a>0.52?0.55+b*0.45:0):(y<=2009?(a>0.74?0.35+b*0.4:0):(a>0.88?0.45:0)), rul=b>0.66?0.55+(b-0.66)*1.3:0;
  return [mel,y>2009&&rul?rul*0.8:rul];
}
function caraPoner(U,c){ if(!U||!U.uCara) return; const k=c.cara||[], v=i=>k[i]||0; U.uCara.value.set(v(0),v(1),v(2),v(3)); U.uCara2.value.set(v(4),v(5),v(6),v(7)); const m=c.melena||[0,0]; U.uMelena.value.set(m[0]||0,m[1]||0); }
