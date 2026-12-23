"use strict";
/* ============================================================
   FUTBOLINI · dev-diseno.js — 7.9153 · la auditoría del diseño, adentro del juego
   Lo que se revisó a mano al hacer el diseño de la 8.0 queda automático: contraste real de cada texto contra lo que tiene
   detrás (mezclando vidrios y degradados), esquinas que quedaron redondas, íconos, la marca, el botón Jugar y la barra del
   celular. devAuditaDiseno() mira la pantalla que está abierta; el doctor `diseno8` la usa.
   ============================================================ */
function _dgLum(c){ const f=v=>{ v/=255; return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4); }; return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2]); }
function _dgCol(s){ const m=/rgba?\(([^)]+)\)/.exec(s||""); if(!m) return null; const v=m[1].split(/[ ,\/]+/).map(Number); return [v[0],v[1],v[2],v[3]==null||isNaN(v[3])?1:v[3]]; }
function _dgMezcla(a,b){ return [0,1,2].map(i=>a[i]*a[3]+b[i]*(1-a[3])).concat(1); }
/* lo que hay detrás de un elemento: sube por los padres mezclando colores (de un degradado se toma su franja más parecida al
   color del texto: el peor caso) */
function _dgFondo(e,txt){
  const pila=[]; let n=e; const lt=_dgLum(txt);
  while(n&&n!==document.documentElement){ const cs=getComputedStyle(n);
    if(cs.backgroundImage&&cs.backgroundImage!=="none"){ const L=(cs.backgroundImage.match(/rgba?\([^)]+\)/g)||[]).map(_dgCol).filter(x=>x&&x[3]>.55);
      if(L.length>1){ L.sort((a,b)=>Math.abs(_dgLum(a)-lt)-Math.abs(_dgLum(b)-lt)); const m=L[Math.floor(L.length/2)]; pila.push([m[0],m[1],m[2],1]); break; } }
    const k=_dgCol(cs.backgroundColor); if(k&&k[3]>0){ pila.push(k); if(k[3]>=.98) break; } n=n.parentElement; }
  let r=document.body.dataset.tema==="negro"?[6,12,10,1]:[196,232,240,1];
  for(let i=pila.length-1;i>=0;i--) r=_dgMezcla(pila[i],r);
  return r;
}
function devAuditaDiseno(raiz){
  const out={contraste:[],redondos:[]}, visto={}, rd={};
  (raiz||document).querySelectorAll("#vista *,#menu *,#dock *,#barra *,#capa-modal *,.avance-grande *").forEach(e=>{
    const r=e.getBoundingClientRect(); if(r.width<2||r.height<2||e.closest(".plop-ie,.c3d-hud,svg,.arr-inner")) return;
    const cs=getComputedStyle(e); if(cs.visibility!=="visible"||+cs.opacity<.3) return;
    const br=parseFloat(cs.borderTopLeftRadius)||0, nom=(typeof e.className==="string"&&e.className)?e.className.split(" ").slice(0,2).join("."):e.tagName.toLowerCase();
    if(br>6&&r.width>60&&r.height>26&&Math.abs(r.width-r.height)>8&&((_dgCol(cs.backgroundColor)||[0,0,0,0])[3]>.05||cs.backgroundImage!=="none"||parseFloat(cs.borderTopWidth)>0)&&!rd[nom]){ rd[nom]=1; out.redondos.push(nom+" ("+Math.round(br)+" px)"); }
    const t=[].filter.call(e.childNodes,n=>n.nodeType===3&&n.textContent.trim().length>1).map(n=>n.textContent.trim()).join(" ");
    if(!t||!/[a-z0-9áéíóúñ]/i.test(t)||visto[nom]) return;
    const cc=_dgCol(cs.color); if(!cc) return;
    const bg=_dgFondo(e,cc), a=_dgLum(_dgMezcla(cc,bg)), d=_dgLum(bg), k=(Math.max(a,d)+.05)/(Math.min(a,d)+.05);
    if(k<2.6){ visto[nom]=1; out.contraste.push(nom+" «"+t.slice(0,28)+"» "+k.toFixed(1)+":1"); }
  });
  return out;
}
function devDiseno8(){
  const f=[], det=[], tema=document.body.dataset.tema;
  if(typeof ico8!=="function"||typeof ICO8==="undefined") return {f:["faltan los íconos propios (js/iconos8.js)"],det:det};
  /* íconos: secciones y ventanas con el suyo, y ningún degradado perdido */
  const faltan=SECCIONES.map(s=>s[0]).concat(typeof VD_ICONOS!=="undefined"?VD_ICONOS.map(d=>d.id):[]).filter(id=>!ICO8[id]);
  if(faltan.length) f.push("sin ícono propio: "+faltan.join(", "));
  const defs=new Set((ICO8_DEF.match(/id="([^"]+)"/g)||[]).map(x=>x.slice(4,-1))), rotos=[];
  Object.keys(ICO8).forEach(k=>(ICO8[k].match(/url\(#([^)]+)\)/g)||[]).forEach(u=>{ const id=u.slice(5,-1); if(!defs.has(id)) rotos.push(k+"→"+id); }));
  if(rotos.length) f.push("íconos que apuntan a un degradado que no existe: "+rotos.slice(0,4).join(", "));
  Object.keys(ICO8_EMOJI).forEach(e=>{ if(!ICO8[ICO8_EMOJI[e]]) f.push("el emoji "+e+" apunta a un ícono que no existe"); });
  det.push(Object.keys(ICO8).length+" íconos propios");
  /* la hoja del diseño es la última palabra */
  const hojas=[].map.call(document.querySelectorAll('link[rel="stylesheet"]'),l=>l.getAttribute("href")||""), propias=hojas.filter(h=>/^css\//.test(h)&&!/vendor/.test(h));
  if(!propias.some(h=>/estilo8\.css/.test(h))) f.push("no se cargó css/estilo8.css (el diseño de la 8.0)");
  else if(!/estilo8\.css/.test(propias[propias.length-1])) f.push("css/estilo8.css no quedó al final: otra hoja lo pisa ("+propias[propias.length-1]+")");
  if(!document.body.classList.contains("e8")) f.push("el <body> perdió la clase e8: el diseño nuevo no se aplica");
  /* la marca */
  const mk=document.querySelector("#barra .marca-letras"); if(!mk) f.push("la barra no lleva la marca (img/marca/futbolini.svg)"); else if(mk.complete&&!mk.naturalWidth) f.push("la marca no cargó (img/marca/futbolini.svg)");
  /* «?» sin explicación o explicación sin «?» */
  [].forEach.call(document.querySelectorAll("#vista .explica,#capa-modal .explica"),p=>{ const c=p.closest(".panel,.ventana-so,.vd-win,.modal"); if(!p.classList.contains("fija")&&c&&!c.querySelector(".cab-ayuda")&&!(c.parentElement&&c.parentElement.closest(".panel,.ventana-so,.vd-win,.modal")||{querySelector:()=>null}).querySelector(".cab-ayuda")) f.push("una explicación quedó escondida sin su «?»: «"+p.textContent.slice(0,40)+"»"); });
  if(tema==="aero"||tema==="negro"){
    /* Jugar no tapa nada: con menú lateral vive dentro de la franja del menú */
    const j=document.getElementById("avanceGrande"), v=document.getElementById("vista");
    if(j&&v&&document.body.classList.contains("nav-lateral")&&!j.classList.contains("oculto")){ const a=j.getBoundingClientRect(), b=v.getBoundingClientRect(); if(a.width&&a.right>b.left+2&&a.left<b.right) f.push("el botón Jugar tapa el contenido (llega a "+Math.round(a.right)+" px y la sección parte en "+Math.round(b.left)+")"); }
    /* celular: la barra de arriba entera a la vista, con Ajustes adentro */
    if(window.innerWidth<=720&&!document.body.classList.contains("en-partido")){ const aj=document.getElementById("btnAjustes"); if(aj&&aj.offsetParent){ const r=aj.getBoundingClientRect(); if(r.right>window.innerWidth+1) f.push("en el celular el botón Ajustes queda fuera de la pantalla ("+Math.round(r.right)+" de "+window.innerWidth+" px)"); } }
    const A=devAuditaDiseno(document);
    if(A.contraste.length) f.push("textos que casi no se leen: "+A.contraste.slice(0,6).join(" · "));
    if(A.redondos.length) f.push("esquinas redondas (el diseño es cuadrado): "+A.redondos.slice(0,6).join(", "));
    det.push("sección «"+(typeof SEC!=="undefined"?SEC:"?")+"»: contraste y esquinas revisados");
  }
  return {f:f,det:det};
}
/* 7.9162 · botones que cumplen la misma función en la pantalla abierta. Dos botones visibles con el mismo nombre son repetidos,
   salvo que sean filas de una lista (el «Negociar» de cada jugador: mismo padre, misma clase). Y dentro del partido no puede
   quedar ningún «Jugar»/«Avanzar»: ya lo apretaste. */
function _btnNombre(b){ let t=b.innerText||""; b.querySelectorAll(".pip,.vd-glob").forEach(g=>{ t=t.replace(g.innerText,""); });
  return (t||b.getAttribute("aria-label")||b.title||"").replace(/[^a-záéíóúñü0-9 ]/gi," ").replace(/\s+/g," ").trim().toLowerCase(); }
function _btnSeVe(b){ const r=b.getBoundingClientRect(), cs=getComputedStyle(b); return r.width>3&&r.height>3&&cs.visibility!=="hidden"&&cs.display!=="none"&&!b.closest(".oculto"); }
function devBotonesRepetidos(){
  const f=[], por={}, capa=document.getElementById("capa-modal"), raiz=(capa&&capa.children.length)?capa:document.body;
  const B=[].slice.call(raiz.querySelectorAll("button,a[href],[role=button]")).filter(b=>_btnSeVe(b)&&!b.closest(".barra-datos"));   /* los datos de la barra (caja, deuda…) son datos, no botones */
  B.forEach(b=>{ const k=_btnNombre(b); if(k.length>2&&!/^[\d mk]+$/.test(k)) (por[k]=por[k]||[]).push(b); });
  Object.keys(por).forEach(k=>{ const L=por[k]; if(L.length<2) return;
    const firma=b=>(((b.parentElement&&b.parentElement.className)||"")+"|"+b.className).replace(/\b(on|sel|activo|gris|verde|rojo|azul|bien|mal|mitad|alerta)\b/g,"").replace(/\s+/g," ").trim();
    const tipos=[...new Set(L.map(firma))]; if(tipos.length>1) f.push("«"+k.slice(0,30)+"» está "+L.length+" veces ("+tipos.slice(0,3).map(t=>t.replace(/\s+/g,".").slice(0,34)).join(" / ")+")"); });
  if(document.body.matches(".en-previa,.en-partido")) ["btnAvanzar","btnRapido","avanceGrande"].map(i=>document.getElementById(i)).concat([].slice.call(document.querySelectorAll(".dock-avanza"))).filter(b=>b&&_btnSeVe(b)).forEach(b=>f.push("adentro del partido sigue el botón «"+_btnNombre(b).slice(0,24)+"»"));
  return {f:f,n:B.length};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"diseno8", area:"interfaz", asinc:true,
    n:"Diseño de la 8.0: íconos y marca propios, vidrio cuadrado, textos que se leen, explicaciones detrás de «?», Jugar sin tapar nada y la barra del celular entera",
    arreglo:"css/estilo8.css · js/iconos8.js · js/fondo8.js · js/explica.js · scripts/marca.py · js/dev-diseno.js (devAuditaDiseno)",
    fn:async function(){ await new Promise(function(ok){ setTimeout(ok,0); });   /* el «?» se cuelga apenas termina la pintada (microtarea) */
      const r=devDiseno8(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
  devDoctorRegistrar({id:"botones_repetidos", area:"interfaz",
    n:"Ningún botón repetido en la pantalla abierta, y «Jugar» se va cuando ya estás adentro del partido",
    arreglo:"js/dev-diseno.js devBotonesRepetidos() · js/interfaz-aero.js pintarAvanceGrande() · js/ui.js pintarDock() · css/estilo8.css (.en-previa / .en-partido). Todas las pantallas: bash test/escritorio.sh",
    fn:function(){ const r=devBotonesRepetidos(); return r.f.length?_dmal(r.f.length+" repetido(s)",r.f):_dok(r.n+" botones a la vista, ninguno repetido"); }});
}
