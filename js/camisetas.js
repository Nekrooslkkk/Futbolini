"use strict";
/* ============================================================
   FUTBOLINI · camisetas.js — 7.9160
   La camiseta de cada club, dibujada con su kit de verdad (js/data-kits.js, con fuente por club). SVG propio: pesa nada y se ve bien a
   cualquier tamaño. Sin marca ni auspicio: no están en la fuente y no se inventan.
   · camisetaSVG({club, visita, num, nombre, px, espalda}) → el dibujo.
   · dibujarOnce(once,{cans}) → el once parado en la cancha: se usa en Plantel y en la previa.
   · dorsalDe(j) → el número de cada jugador (E.plantel[i].dorsal), el mismo en la ficha, en la pizarra y en la espalda del 3D.
     En 2026 es el real (js/data-dorsales.js, con fuente). Al resto le toca uno libre según su puesto. Se puede cambiar en la ficha.
   ============================================================ */
let _camN=0;
const CAM_SILUETA="M34 9 C40 15 60 15 66 9 L82 15 C88 18 92 24 94 32 L99 50 L83 56 L78 43 L79 96 C60 101 40 101 21 96 L22 43 L17 56 L1 50 L6 32 C8 24 12 18 18 15 Z";
function _camLuz(hex){ const n=parseInt(String(hex||"#888888").slice(1),16); return (0.299*(n>>16&255)+0.587*(n>>8&255)+0.114*(n&255))/255; }
/* el kit con fuente; si el club todavía no tiene (los recién sumados), sus dos colores */
function kitDeClub(club,visita){
  const k=piezaKit(club,!!visita); if(k) return k;
  const c=typeof _kitDe==="function"?_kitDe(club,["#dfe6ea","#41525e"]):["#dfe6ea","#41525e"];
  return visita?{camiseta:c[1],short:c[0],medias:c[1],franja:null,franjaColor:null}:{camiseta:c[0],short:c[1],medias:c[0],franja:null,franjaColor:null};
}
/* el luto de Colo-Colo: desde la muerte de David Arellano (Valladolid, 3 de mayo de 1927) la blanca lleva un crespón negro sobre el escudo.
   Fuente: https://es.wikipedia.org/wiki/David_Arellano */
function llevaCrespon(club,visita,kit){ return club==="CC"&&(kit?_camLuz(kit.camiseta)>0.9:!visita)&&!(typeof E!=="undefined"&&E&&E.anio<1927); }
function camisetaSVG(o){
  o=o||{}; const k=o.kit||kitDeClub(o.club,!!o.visita), id="cam"+(++_camN), c=k.camiseta, det=k.franja?k.franjaColor:(Math.abs(_camLuz(k.short)-_camLuz(c))>0.18?k.short:(_camLuz(c)>0.5?"#22303a":"#ffffff"));
  let raya="";
  if(k.franja==="vertical") raya=[10,27,44,61,78].map(x=>"<rect x='"+x+"' y='0' width='9' height='104'/>").join("");
  if(k.franja==="horizontal") raya="<rect x='0' y='42' width='100' height='15'/>";
  if(k.franja==="banda") raya="<path d='M12 10 L30 6 L90 88 L78 104 Z'/>";
  if(k.franja==="centro") raya="<rect x='39' y='0' width='22' height='104'/>"+(k.franjaColor2?"<g fill='"+k.franjaColor2+"'><rect x='0' y='0' width='29' height='104'/><rect x='71' y='0' width='29' height='104'/></g>":"");
  if(k.franja==="cuartos") raya="<path d='M50 0 H100 V44 L50 55 Z M50 55 V104 H0 V66 Z'/>";
  if(k.franja==="aros") raya=[24,46,68,90].map(y=>"<rect x='0' y='"+y+"' width='100' height='10'/>").join("");
  if(k.franja==="ve") raya="<path d='M22 6 L50 50 L78 6 L92 14 L50 76 L8 14 Z'/>";
  if(k.franja==="mitad") raya="<rect x='50' y='0' width='50' height='104'/>";
  if(k.franja==="cruz") raya="<path d='M43 0 H57 V104 H43 Z M0 40 H100 V53 H0 Z'/>";
  const tinta=_camLuz(k.franja==="horizontal"&&!o.espalda?k.franjaColor:c)>0.49?"#14202a":"#ffffff", borde=tinta==="#ffffff"?"rgba(0,0,0,.35)":"rgba(255,255,255,.55)";
  const num=o.num!=null&&o.num!==""?"<text x='50' y='"+(o.nombre?72:68)+"' text-anchor='middle' font-family='FredokaF,Trebuchet MS,Arial,sans-serif' font-weight='700' font-size='"+(o.nombre?40:36)+"' fill='"+tinta+"' stroke='"+borde+"' stroke-width='1.6' paint-order='stroke'>"+escHtml(String(o.num))+"</text>":"";
  const nom=o.nombre?"<text x='50' y='33' text-anchor='middle' font-family='Trebuchet MS,Arial,sans-serif' font-weight='700' font-size='"+(o.nombre.length>10?7.2:9)+"' letter-spacing='.6' fill='"+tinta+"' stroke='"+borde+"' stroke-width='.8' paint-order='stroke'>"+escHtml(o.nombre.toUpperCase().slice(0,14))+"</text>":"";
  const px=o.px||64, fEsc=!o.espalda&&o.club&&px>=60&&typeof ESCUDOS_FOTOS!=="undefined"&&ESCUDOS_FOTOS[o.club];
  const pecho=(o.espalda?"":(fEsc&&fEsc.src?"<image href='"+escHtml(fEsc.src)+"' x='57' y='31' width='13' height='13' preserveAspectRatio='xMidYMid meet'/>":"")+(llevaCrespon(o.club,o.visita,k)?"<rect x='56.5' y='26.4' width='14' height='2.6' fill='#0c0c0e'/>":""));
  return "<svg class='camiseta' viewBox='0 0 100 104' width='"+px+"' height='"+Math.round(px*1.04)+"' role='img' aria-label='"+escHtml(o.titulo||"Camiseta")+"'>"+
    "<defs><clipPath id='"+id+"c'><path d='"+CAM_SILUETA+"'/></clipPath><linearGradient id='"+id+"l' x1='0' y1='0' x2='1' y2='.25'><stop offset='0' stop-color='#fff' stop-opacity='.38'/><stop offset='.38' stop-color='#fff' stop-opacity='.05'/><stop offset='.72' stop-color='#000' stop-opacity='.04'/><stop offset='1' stop-color='#000' stop-opacity='.3'/></linearGradient></defs>"+
    "<g clip-path='url(#"+id+"c)'><rect width='100' height='104' fill='"+c+"'/>"+(raya?"<g fill='"+k.franjaColor+"'"+">"+raya+"</g>"+(o.espalda&&num?"<rect x='27' y='22' width='46' height='58' rx='3' fill='"+c+"'/>":""):"")+
      /* puños, costura de la manga y pliegues */
      "<path d='M-1 46 L18 53 L16 59 L-3 53 Z M101 46 L82 53 L84 59 L103 53 Z' fill='"+det+"'/><path d='M22 43 C23 30 21 22 18 15 M78 43 C77 30 79 22 82 15' fill='none' stroke='#000' stroke-opacity='.22' stroke-width='1.1'/>"+
      "<path d='M27 92 C33 78 31 66 26 54 M74 93 C68 80 70 66 74 55' fill='none' stroke='#000' stroke-opacity='.13' stroke-width='2.2' stroke-linecap='round'/><rect width='100' height='104' fill='url(#"+id+"l)'/></g>"+
    (o.espalda?"<path d='M34 9 C40 13 60 13 66 9' fill='none' stroke='"+det+"' stroke-width='4' stroke-linecap='round'/>":"<path d='M34 9 C38 24 62 24 66 9 C60 14 40 14 34 9 Z' fill='#000' fill-opacity='.42'/><path d='M34 9 C38 24 62 24 66 9' fill='none' stroke='"+det+"' stroke-width='3.4' stroke-linecap='round'/>")+
    "<path d='"+CAM_SILUETA+"' fill='none' stroke='#0b141a' stroke-opacity='.55' stroke-width='1.3' stroke-linejoin='round'/>"+pecho+nom+num+"</svg>";
}
/* ---------- el número de cada uno ---------- */
const DORSALES={ARQ:[1,12,25,30,40],DEF:[4,3,2,5,13,15,6,22,24,27,28,33],VOL:[8,10,6,5,16,14,18,20,21,23,26,29],DEL:[9,7,11,17,19,21,31,32,34]};
function repartirDorsales(){
  if(!E||!Array.isArray(E.plantel)) return 0;
  const usado={}, faltan=[]; let n=0;
  E.plantel.forEach(j=>{ if(!j||j.vendido||j.cedido){ if(j) delete j.dorsal; return; } if(Number.isInteger(j.dorsal)&&j.dorsal>0&&j.dorsal<100&&!usado[j.dorsal]) usado[j.dorsal]=1; else { delete j.dorsal; faltan.push(j); } });
  const real=(E.anio>=2026&&typeof DORSALES_2026==="object"&&DORSALES_2026[E.club])||{};
  for(let i=faltan.length-1;i>=0;i--){ const j=faltan[i], d=real[j.n]; if(d&&!usado[d]){ j.dorsal=d; usado[d]=1; n++; faltan.splice(i,1); } }
  faltan.sort((a,b)=>(b.nivel||0)-(a.nivel||0)).forEach(j=>{ let d=(DORSALES[j.pos]||[]).find(x=>!usado[x]); for(let i=12;!d&&i<100;i++) if(!usado[i]) d=i; j.dorsal=d||99; usado[j.dorsal]=1; n++; });
  return n;
}
/* rigor de época: en 1925 las camisetas no llevaban número (en Inglaterra e Italia se volvieron obligatorios en 1939), y el
   número fijo con apellido recién se instala en los noventa (Inglaterra, 1993). Para Chile no hay fecha con fuente: se usan esas. Fuente: en.wikipedia.org/wiki/Squad_number_(association_football) */
function hayDorsales(){ return !E||E.anio>=1939; }
function _enLaEspalda(j){ return {num:hayDorsales()?dorsalDe(j):"", nombre:!E||E.anio>=1993?nombreEspalda(j.n):""}; }
function dorsalDe(j){ if(!j||!hayDorsales()) return ""; if(!j.dorsal&&E&&E.plantel&&E.plantel.indexOf(j)>=0) repartirDorsales(); return j.dorsal||""; }
/* el apellido como va en la espalda: "Lucas Martínez Quarta" → "Martínez Quarta"; "Cristián Cifuentes" → "Cifuentes" */
const SEGUNDO_NOMBRE=/^(Mart[ií]n|Jos[eé]|Luis|Carlos|Ignacio|Pablo|Manuel|Antonio|Andr[eé]s|Alberto|Alejandro|Esteban|Eduardo|Enrique|Felipe|Fernando|Francisco|Gabriel|Javier|Jes[uú]s|Mat[ií]as|Miguel|Nicol[aá]s|Patricio|Ram[oó]n|Ricardo|Roberto|Sebasti[aá]n|Tom[aá]s|David|Daniel|Cruz|Agust[ií]n|Emiliano|[ÁA]ngel|Mar[ií]a)$/;
function nombreEspalda(n){ let p=String(n||"").trim().split(/\s+/); if(p.length>2&&SEGUNDO_NOMBRE.test(p[1])) p=[p[0]].concat(p.slice(2)); return p.length<2?p[0]||"":p.slice(1).join(" ").length<=14?p.slice(1).join(" "):p[1]; }
/* cuántos juegan en cada puesto con tu formación (para decir quién es titular de verdad) */
function cuposDePuesto(pos){ const f=(typeof FORMACIONES==="object"&&FORMACIONES[(E&&E.tactica&&E.tactica.form)||"4-4-2"])||{def:4,vol:4,del:2}; return pos==="ARQ"?1:(pos==="DEF"?f.def:(pos==="VOL"?f.vol:f.del)); }
/* dónde se para cada uno en el dibujo: por línea, de izquierda a derecha, con los de las puntas un poco más arriba */
function onceEnCancha(once){
  const out=[], pone=(L,y)=>L.forEach((j,i)=>{ const n=L.length, x=n===1?50:(n===2?34+32*i:12.5+75*i/(n-1)), m=(n-1)/2, sube=n>2?Math.abs(i-m)/m*4:0; out.push({j:j,x:x,y:y-sube}); });
  [["ARQ",87],["DEF",67],["VOL",42],["DEL",16]].forEach(([pos,y])=>pone((once||[]).filter(j=>j&&j.pos===pos),y));
  return out;
}
function dibujarOnce(once,o){
  o=o||{}; const c=el("div","once-cancha"); c.setAttribute("role","group"); c.setAttribute("aria-label","Tu once en la cancha");
  c.innerHTML="<svg class='once-pasto' viewBox='0 0 100 100' preserveAspectRatio='none' aria-hidden='true'><g fill='none' stroke='#fff' stroke-opacity='.5' stroke-width='.45' vector-effect='non-scaling-stroke'><rect x='3' y='2.5' width='94' height='95'/><path d='M3 50 H97 M24 97.5 V83 H76 V97.5 M37 97.5 V92 H63 V97.5 M24 2.5 V17 H76 V2.5 M37 2.5 V8 H63 V2.5'/><ellipse cx='50' cy='50' rx='13' ry='9'/></g></svg>";
  const suya=o.kit||kitDeClub(E.club,o.visita), camArq=o.arq||coloresArquero(suya.camiseta,null,suya.franjaColor).mio;
  const rep={}; (once||[]).forEach(j=>{ const a=nombreEspalda(j.n); rep[a]=(rep[a]||0)+1; });
  onceEnCancha(once).forEach(p=>{
    const j=p.j, ap=nombreEspalda(j.n), nom=rep[ap]>1?j.n.charAt(0)+". "+ap:ap, b=el("button","once-j"), can=Math.round(j.cansancio||0), arq=j.pos==="ARQ";
    b.style.left=p.x+"%"; b.style.top=p.y+"%"; b.title=j.n+" · nivel "+j.nivel;
    b.setAttribute("aria-label",j.n+", "+j.pos+", nivel "+j.nivel+(can>=18?", cansado":""));
    b.innerHTML=camisetaSVG({club:E.club,visita:o.visita,num:dorsalDe(j),espalda:true,px:44,titulo:"",kit:arq?{camiseta:camArq,short:"#14202a",franja:null}:suya})+
      "<span class='once-n'>"+escHtml(nom)+(j.lesion>0?" 🩹":"")+(typeof estaSuspendido==="function"&&estaSuspendido(j)?" 🟥":"")+"</span><span class='once-v'><b>"+j.nivel+"</b><i style='--c:"+(can>=18?"#e5484d":(can>=10?"#f0b429":"#4cc06a"))+";--w:"+Math.max(8,100-can*3)+"%'></i></span>";
    b.onclick=()=>fichaJugador(j); c.appendChild(b);
  });
  return c;
}
/* ---------- quién va con qué: lo mismo que se ve en el partido (js/cancha.js ▸ _cvColores) ---------- */
function kitsPartido(part){
  const c=_cvColores({part:part}), f=(x,n)=>({camiseta:x,short:c["short"+n]||"#20242c",medias:c["medias"+n]||x,franja:c["franja"+n]||null,franjaColor:c["franjaColor"+n]||null,franjaColor2:c["franjaColor2"+n]||null});
  return {mio:f(c.mio,"Mio"), riv:f(c.riv,"Riv"), arq:c.arqMio};
}
function carasDelPartido(part){
  const k=kitsPartido(part), d=el("div","duelo8"), lado=(id,n,kit,vis)=>"<div class='duelo8-l'>"+camisetaSVG({club:id,visita:vis,kit:kit,px:92,titulo:"Camiseta de "+n})+"<b>"+escHtml(n)+"</b></div>";
  const yo=lado(E.club,E.clubNombre,k.mio,!part.local), el2=lado(part.rivalId,part.rivalNombre,k.riv,!!part.local);
  d.innerHTML=(part.local?yo:el2)+"<span class='duelo8-v'>vs</span>"+(part.local?el2:yo); return d;
}
/* ---------- cambiar el número y presentar al que llega ---------- */
function numerosLibres(){ const u={}; (E.plantel||[]).forEach(x=>{ if(x&&!x.vendido&&!x.cedido&&x.dorsal) u[x.dorsal]=1; }); const l=[]; for(let i=1;i<=99;i++) if(!u[i]) l.push(i); return l; }
function ponerDorsal(j,n){ n=Math.round(Number(n)); if(!j||!(n>=1&&n<=99)||(numerosLibres().indexOf(n)<0&&j.dorsal!==n)) return false; j.dorsal=n; guardar(); return true; }
function _numerosPara(j){ const L=numerosLibres(), q=(DORSALES[j.pos]||[]).filter(n=>L.indexOf(n)>=0); return q.concat(L.filter(n=>q.indexOf(n)<0)).slice(0,24).sort((a,b)=>a-b); }
function _filaNumeros(j,alCambiar){
  const f=el("div","fichas nums8"); _numerosPara(j).concat([dorsalDe(j)]).sort((a,b)=>a-b).forEach(n=>{ const b=el("button","ficha",String(n)); b.setAttribute("aria-pressed",n===j.dorsal?"true":"false"); b.onclick=()=>{ if(ponerDorsal(j,n)) alCambiar(); }; f.appendChild(b); }); return f;
}
function modalDorsal(j){
  modal(box=>{ box.appendChild(el("div","cab","<span>El número de "+escHtml(j.n)+"</span>")); const c=el("div","cuerpo"); box.appendChild(c); const pinta=()=>{ c.innerHTML=""; c.appendChild(el("div","cam-grande",camisetaSVG(Object.assign({club:E.club,espalda:true,px:150},_enLaEspalda(j))))); c.appendChild(_filaNumeros(j,pinta)); const b=el("button","btn-aqua ancho verde","Listo"); b.onclick=()=>{ cerrarModal(); if(SEC==="plantel") render(); fichaJugador(j); }; c.appendChild(b); }; pinta(); });
}
function presentarFichaje(j,desde){
  modal(box=>{ box.classList.add("presenta8"); box.appendChild(el("div","cab","<span>Presentación</span>")); const c=el("div","cuerpo"); box.appendChild(c); let ya=false;
    const pinta=()=>{ c.innerHTML=""; c.appendChild(el("div","cam-grande"+(ya?"":" entra"),camisetaSVG(Object.assign({club:E.club,espalda:true,px:180},_enLaEspalda(j))))); ya=true;
      c.appendChild(el("h2","tit",escHtml(j.n))); c.appendChild(el("p","mini cen",(desde?"Llega desde "+escHtml(desde)+". ":"")+"Contrato hasta "+j.contrato.hasta+"."+(hayDorsales()?" Elige su número.":""))); if(hayDorsales()) c.appendChild(_filaNumeros(j,pinta));
      const b=el("button","btn-aqua ancho verde","A entrenar"); b.onclick=()=>{ cerrarModal(); render(); }; c.appendChild(b); }; pinta(); });
}
