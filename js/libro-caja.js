"use strict";
/* ============================================================
   FUTBOLINI · js/libro-caja.js (7.9165) — DE DÓNDE SALIÓ LA PLATA
   Pedido del autor: «ordenar las finanzas del juego». Finanzas te decía cuánto entra por semana, pero no por qué el club terminó
   con seis mil millones o sin uno. Este libro anota cada movimiento con su motivo y lo junta por año.
   Cómo: se envuelven las funciones que mueven la caja (LIBRO_DE) y se mide cuánto cambió E.plata mientras corrían. Si una llama a
   otra (el partido llama a la copa), la plata queda en la de adentro. Lo que nadie reclama sale como «Lo demás»: el libro SIEMPRE
   cuadra con la caja. Una función nueva que mueva plata se agrega en LIBRO_DE.
   ============================================================ */
const LIBRO_CAT={ partidos:["🎟️","Entradas y partidos"], fijo:["📺","TV, sponsors y socios"], sueldos:["👥","Sueldos y operación"], ventas:["💼","Ventas de jugadores"], fichajes:["🧳","Fichajes"], premios:["🏆","Copas y premios"],
  decisiones:["🗂️","Tus decisiones"], deuda:["🏦","Cuotas de la deuda"], obras:["🏗️","Obras e inversiones"], redes:["📱","Redes"], eventos:["🎲","Imprevistos"], otros:["📎","Lo demás"] };
const LIBRO_DE={ terminarPartido:"partidos", palcoCierre:"partidos", tickSemana:"semana", tickCuotaDeuda:"deuda", cobrarVenta:"ventas", cerrarFichaje:"fichajes", ficharLibre:"fichajes", pedirPrestamo:"fichajes", pagarCuotas:"cuotas", resolverDecision:"decisiones", tirarEvento:"eventos",
  resolverCopa:"premios", resolverCopaChile32:"premios", resolverCopaArgentina:"premios", resolverCopaContinental33:"premios", resolverCopaLiga:"premios", resolverCopaDomestica:"premios", finDeTemporada:"premios", iniciarObra:"obras", pulsoResponder:"redes", pulsoEncargar:"redes" };
const LIBRO_ANIOS=6;
let _libPila=[];
function libroNuevo(ini){ return {a:E.anio,club:E.club,ini:ini==null?E.plata:ini,c:{},parcial:false}; }
/* una partida dañada o traída de afuera no puede botar Finanzas ni colar texto: solo pasan números y motivos que existan */
function _libSano(L){
  if(!L||typeof L!=="object"||!isFinite(L.a)||typeof L.a!=="number"||typeof L.ini!=="number"||!isFinite(L.ini)) return null;
  if(!L.c||typeof L.c!=="object"||Array.isArray(L.c)) L.c={}; Object.keys(L.c).forEach(k=>{ if(!Object.prototype.hasOwnProperty.call(LIBRO_CAT,k)||typeof L.c[k]!=="number"||!isFinite(L.c[k])) delete L.c[k]; });
  if(L.fin!=null&&(typeof L.fin!=="number"||!isFinite(L.fin))) return null; if(L.hist!=null) L.hist=Array.isArray(L.hist)?L.hist.filter(h=>h&&typeof h==="object"&&h.fin!=null&&_libSano(h)).slice(0,LIBRO_ANIOS):[]; return L;
}
let _libVisto=null;
function libroDe(){ let L=E.libro; if(L&&L!==_libVisto){ L=_libSano(L); if(!L) E.libro=null; } _libVisto=L; if(!L||!L.c||L.a!==E.anio||L.club!==E.club){ E.libro=Object.assign(libroNuevo(),{hist:(L&&L.club===E.club&&L.hist)||[],parcial:(E.idx||0)>0}); _libVisto=E.libro; } return E.libro; }
function _libSuma(k,d){ if(!d||!isFinite(d)) return; const c=libroDe().c; c[k]=(c[k]||0)+d; }
function _libMide(cat,fn){
  if(!E||typeof E.plata!=="number") return fn(); const yo=E, a=E.anio, club=E.club, p0=E.plata, fijo=cat==="semana"?ingresoSemanal():0; libroDe(); _libPila.push(0); let r;
  try{ r=fn(); }
  finally{ const hijos=_libPila.pop();
    if(E===yo&&E.anio===a&&E.club===club){ const d=E.plata-p0, propio=d-hijos;
      if(cat==="semana"){ _libSuma("fijo",fijo); _libSuma("sueldos",propio-fijo); } else if(cat==="cuotas") _libSuma(propio>0?"ventas":"fichajes",propio); else _libSuma(cat,propio);
      if(_libPila.length) _libPila[_libPila.length-1]+=d; } }
  return r;
}
/* las filas para mostrar: [{k,ic,n,v}] de mayor a menor. Suman exactamente lo que cambió la caja */
function libroFilas(L){
  L=L||libroDe(); const fin=L.fin==null?E.plata:L.fin, f=Object.keys(L.c).map(k=>({k:k,v:L.c[k]})), s=f.reduce((x,q)=>x+q.v,0), otros=(fin-L.ini)-s; if(Math.abs(otros)>=0.05) f.push({k:"otros",v:otros});
  return f.filter(q=>Math.abs(q.v)>=0.05).map(q=>({k:q.k,ic:LIBRO_CAT[q.k][0],n:LIBRO_CAT[q.k][1],v:Math.round(q.v*10)/10})).sort((a,b)=>Math.abs(b.v)-Math.abs(a.v));
}
function libroVentas(){ const L=libroDe(); return [L].concat(L.hist||[]).slice(0,3).reduce((s,x)=>s+Math.max(0,x.c.ventas||0),0); }
/* ---------- pantalla: «El año en plata» ---------- */
let LIBRO_VER=0;
function libroPanel(){
  const L=libroDe(), H=[L].concat(L.hist||[]), i=Math.min(LIBRO_VER,H.length-1), x=H[i], fin=x.fin==null?E.plata:x.fin, F=libroFilas(x), tope=Math.max(1,...F.map(q=>Math.abs(q.v))), dif=fin-x.ini, p=panel("El año en plata","📒","agua"), c=p.cuerpo; p.classList.add("lib-panel");
  if(H.length>1){ const g=el("div","lib-anios"); H.forEach((q,k)=>{ const b=el("button","ficha",String(q.a)); b.type="button"; b.setAttribute("aria-pressed",k===i?"true":"false"); b.onclick=()=>{ LIBRO_VER=k; p.replaceWith(libroPanel()); }; g.appendChild(b); }); c.appendChild(g); }
  c.appendChild(el("p","lib-lead",(x.parcial?"Desde que se lleva este libro partiste":"Partiste "+x.a)+" con <b>"+plata(x.ini)+"</b> y "+(x.fin==null?"vas en":"cerraste en")+" <b>"+plata(fin)+"</b>."));
  if(!F.length){ c.appendChild(el("p","mini","Todavía no se mueve un peso.")); return p; }
  const t=el("div","lib-filas"); F.forEach(q=>{ t.appendChild(el("div","lib-f "+(q.v<0?"menos":"mas"),'<span class="lib-n">'+q.ic+" "+q.n+'</span><strong>'+(q.v<0?"−":"+")+plata(Math.abs(q.v))+'</strong><i><b style="width:'+Math.max(1.5,Math.abs(q.v)/tope*100).toFixed(1)+'%"></b></i>')); }); c.appendChild(t);
  c.appendChild(el("div","fin-neto "+(dif<0?"menos":"mas"),"<span>"+(dif<0?"Perdiste":"Ganaste")+" en el año</span><strong>"+(dif<0?"−":"+")+plata(Math.abs(dif))+"</strong>"));
  const v=x.c.ventas||0; if(v>0&&dif>0&&v>dif) c.appendChild(el("p","mini","Sin vender jugadores habrías perdido "+plata(v-dif)+"."));
  return p;
}
(function(){
  Object.keys(LIBRO_DE).forEach(nom=>{ const o=window[nom]; if(typeof o!=="function"||o._libro) return; const cat=LIBRO_DE[nom], w=function(){ const yo=this, ar=arguments; return _libMide(cat,()=>o.apply(yo,ar)); };
    Object.keys(o).forEach(k=>{ try{ w[k]=o[k]; }catch(e){} }); w._libro=true; w._orig=o; window[nom]=w; });
  /* enero: se cierra el libro y se abre otro. Con otro club se parte de cero */
  const o=window.nuevoAnio; if(typeof o==="function"&&!o._libro){ const w=function(){ const L=(E&&E.plantel)?libroDe():null, fin=E?E.plata:0, club=E&&E.club, r=o.apply(this,arguments);
      if(L&&E&&E.club===club&&E.anio!==L.a){ const cerrado={a:L.a,ini:L.ini,fin:fin,c:L.c,parcial:L.parcial}, hist=[cerrado].concat(L.hist||[]).slice(0,LIBRO_ANIOS); E.libro=Object.assign(libroNuevo(fin),{hist:hist}); }
      return r; }; Object.keys(o).forEach(k=>{ try{ w[k]=o[k]; }catch(e){} }); w._libro=true; w._orig=o; window.nuevoAnio=w; }
})();
