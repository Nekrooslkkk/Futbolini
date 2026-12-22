"use strict";
/* ============================================================
   FUTBOLINI · fondo8.js — 7.9153 · EL FONDO DE LA 8.0 Y LOS COLORES DEL CLUB
   Cintas de luz (las del Aero negro de 2007) sobre el cielo de Frutiger o sobre el negro de Dark Aero. Las cintas llevan
   los colores de TU club: dirigir a Cobreloa se ve naranjo, a la U se ve azul. Son curvas SVG fijas que solo se deslizan
   (transform, lo hace la tarjeta gráfica); en Modo liviano quedan quietas y en Modo papa no existen.
   ============================================================ */
/* un color del club sirve de luz si no es ni negro, ni blanco, ni gris: si no, se usa el verde de Futbolini */
function _f8Hsl(hex){
  let s=String(hex||"").trim().replace("#",""); if(s.length===3) s=s[0]+s[0]+s[1]+s[1]+s[2]+s[2];
  if(!/^[0-9a-f]{6}$/i.test(s)) return null;
  const n=parseInt(s,16), r=((n>>16)&255)/255, g=((n>>8)&255)/255, b=(n&255)/255, mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2, d=mx-mn;
  let h=0; if(d){ h=mx===r?((g-b)/d+6)%6:(mx===g?(b-r)/d+2:(r-g)/d+4); h*=60; }
  return {h:h, s:d?d/(1-Math.abs(2*l-1)):0, l:l};
}
function f8Luz(hex){ const c=_f8Hsl(hex); if(!c||c.s<0.28||c.l<0.06||c.l>0.95) return null;
  return "hsl("+Math.round(c.h)+","+Math.round(Math.min(95,Math.max(70,c.s*100)))+"%,"+Math.round(Math.min(64,Math.max(52,c.l*100)))+"%)"; }
/* el mismo tono, tan oscuro como haga falta para que el texto blanco se lea encima (el amarillo y el celeste a 32% de luz todavía
   eran muy claros: en Coquimbo o San Luis la sección elegida no se leía). Cuenta el brillo de vidrio que va arriba (16% de blanco). */
function _f8Oscuro(h,sat){
  const canal=(n,l)=>{ const s=sat/100, k=(n+h/30)%12, a=s*Math.min(l,1-l); return l-a*Math.max(-1,Math.min(k-3,9-k,1)); };
  let l=32; for(;l>14;l--){ const lum=[0,8,4].map(n=>{ const v=canal(n,l/100)*0.84+0.16; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); }); if(1.05/(0.2126*lum[0]+0.7152*lum[1]+0.0722*lum[2]+0.05)>=4.9) break; }
  return "hsl("+h+","+sat+"%,"+l+"%)";
}
function f8ColoresClub(id){
  const M=(typeof CLUB_META!=="undefined"&&CLUB_META[id])||{}, X=(typeof ESCUDOS_CLUB!=="undefined"&&ESCUDOS_CLUB[id])||{};
  const cand=[].concat(Array.isArray(M.colores)?M.colores:[],[X.c1,X.c2]).map(f8Luz).filter(Boolean);
  const uno=cand[0]||"#38e06c", dos=cand.filter(c=>c!==uno)[0]||(cand[0]?"#e9fff2":"#43c9ff");
  return [uno,dos];
}
function f8Tintar(){
  if(typeof document==="undefined"||!document.body) return;
  const c=(typeof E!=="undefined"&&E&&E.club)?f8ColoresClub(E.club):["#38e06c","#43c9ff"], st=document.body.style;
  if(st.getPropertyValue("--cl1")!==c[0]) st.setProperty("--cl1",c[0]);
  if(st.getPropertyValue("--cl2")!==c[1]){ st.setProperty("--cl2",c[1]); }
  /* los mismos colores, oscuros: para poner texto blanco encima (la sección elegida del menú) */
  const osc=function(x){ const m=/hsl\((\d+),(\d+)%,(\d+)%\)/.exec(x); return m?_f8Oscuro(+m[1],Math.min(80,+m[2])):(x==="#38e06c"?"#0f7a35":(x==="#43c9ff"?"#0b5f86":"#2c4a3a")); };
  st.setProperty("--cl1d",osc(c[0])); st.setProperty("--cl2d",osc(c[1]));
}
/* las cintas: haces de líneas finas que se cruzan, con una línea brillante al medio */
function f8Cintas(col1,col2,id){
  const haz=(y0,y1,y2,y3,n,paso,col,cls,op)=>{ let s='<g class="'+cls+'" fill="none">';
    for(let i=0;i<n;i++){ const k=(i-(n-1)/2)*paso, d="M-60 "+(y0+k)+"C360 "+(y1+k*1.9)+" 760 "+(y2-k*1.6)+" 1500 "+(y3+k*.7), medio=i===(n-1>>1);
      s+=(medio?'<path d="'+d+'" stroke="'+col+'" stroke-width="7" stroke-opacity=".18"/>':'')+'<path d="'+d+'" stroke="'+(medio?"#ffffff":col)+'" stroke-width="'+(medio?1.6:1)+'" stroke-opacity="'+(medio?.85:op)+'"/>'; }
    return s+"</g>"; };
  return '<svg viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">'+haz(150,20,330,90,9,9,col1,"c1",.34)+haz(610,470,820,520,11,10,col2,"c2",.3)+haz(690,820,480,640,7,13,col1,"c1",.24)+'</svg>';
}
function fondo8(){
  if(typeof document==="undefined"||!document.body||document.getElementById("fondo8")) return;
  const d=document.createElement("div"); d.id="fondo8"; d.setAttribute("aria-hidden","true");
  d.innerHTML='<div class="f8-base"></div><div class="f8-tinte"></div><div class="f8-piso"></div><div class="f8-cintas">'+f8Cintas("var(--cl1)","var(--cl2)")+'</div><div class="f8-luces"></div>';
  const f=document.getElementById("fondo"); if(f&&f.parentNode) f.parentNode.insertBefore(d,f); else document.body.insertBefore(d,document.body.firstChild);
  f8Tintar();
}
/* la marca (scripts/marca.py): el nombre con los dos monitos de taca-taca */
const MARCA_NOMBRE="img/marca/futbolini.svg";
function marcaHTML(clase){ return '<img class="'+(clase||"arr-marca")+'" src="'+MARCA_NOMBRE+'" width="1399" height="318" alt="Futbolini" draggable="false">'; }
