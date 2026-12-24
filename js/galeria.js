"use strict";
/* ============================================================
   FUTBOLINI · js/galeria.js (7.9165) — LO QUE PIDE LA GALERÍA
   Pedido del autor: «que salgan los mensajes todo el rato no se siente que sirva». El chat del partido repetía el mismo mensaje
   hasta tres veces y no servía para decidir. Ahora la gente pide cosas concretas que salen de la cancha: que salga el que está
   fundido, que ataquen, que cierren. Cada pedido lleva cuánta gente lo pide y se marca en el control que ya existe (no hay un botón
   repetido). Hacerle caso levanta al estadio. Y la galería también se equivoca: a veces pide que salga el mejor porque erró una.
   El chat completo sigue ahí, a un toque («Ver todo»).
   ============================================================ */
/* todo mensaje del partido entra por acá: el mismo no se dice dos veces, y sin el minuto pegado al final (ya sale al lado del nombre) */
function _sinMinuto(t,m){ t=String(t); const c=t.replace(", "+m+"'",""); if(c!==t) return c.trim(); return t.replace(new RegExp("( (?:del|el|al))? "+m+"'(?=[^\\p{L}\\d]*$)","u"),(x,k)=>k?x:"").trim(); }   /* «VAR en el 64'. El juez…» se queda con su minuto */
function tickerPon(P,it){
  if(!P||!it||!it.texto) return null; P.ticker=P.ticker||[];
  it.texto=_sinMinuto(it.texto,it.m||0); const f=firmaPost(it.texto);
  if(!it.tipo&&P.ticker.some(x=>x&&(x.texto===it.texto||firmaPost(x.texto)===f))) return null;
  P.ticker.unshift(it); if(P.ticker.length>TICKER_MAX) P.ticker.length=TICKER_MAX; return it;
}
const GAL_FRASE={ sale:["que salga {J}","{J} ya no da más","descansen a {J}"], amarilla:["saquen a {J} antes de que lo echen","{J} está a una falta de la ducha"], ata:["todos arriba","métanle otro delantero","así no llegamos nunca"], bus:["cierren el partido","que nadie pase la mitad"], eq:["paren la pelota un rato","ni tan atrás ni tan arriba"], cabro:["que entre {J}","denle minutos a {J}, que es cabro"] };
const GAL_GRACIAS={ sale:"por fin salió {J}. lo pedíamos hace {N} minutos", amarilla:"bien ahí, {J} se iba expulsado solo", ata:"eso, carajo. arriba", bus:"así se cierra un partido", eq:"ahora sí se puede respirar", cabro:"entró {J} y el estadio se paró" };
function galeriaPedidos(P){
  const [yo,ot]=miMarcador(P), dif=yo-ot, m=P.min||0, L=[], ment=(E.tactica&&E.tactica.mentalidad)||"", campo=(P.once||[]).filter(j=>j&&j.pos!=="ARQ"), hay=(P.cambios||0)<(P.cambiosMax||3), TA=P.amar||{};
  if(P._galFalla===undefined) P._galFalla=Math.random()<0.3;
  if(hay&&m>=35){
    const c=campo.slice().sort((a,b)=>(b.cansancio||0)-(a.cansancio||0))[0], crack=campo.slice().sort((a,b)=>(b.nivel||0)-(a.nivel||0))[0], j=(P._galFalla&&dif<=0&&m>=50)?crack:c;
    if(j&&(j===crack||(j.cansancio||0)>=9)) L.push({id:"sale",j:j.n,v:14+Math.max(0,(j.cansancio||0)-9)*1.3+(m-35)*0.2});
    const am=campo.filter(x=>TA[x.n]&&x!==j).sort((a,b)=>(b.cansancio||0)-(a.cansancio||0))[0]; if(am&&m>=30) L.push({id:"amarilla",j:am.n,v:13+(m>60?6:0)});
    const cab=(typeof bancaPartido==="function"?bancaPartido(P):[]).filter(x=>(x.edad||30)<=20).sort((a,b)=>b.nivel-a.nivel)[0]; if(cab&&m>=60&&dif>=1) L.push({id:"cabro",j:cab.n,v:12+dif*5});
  }
  if(!/ofensivo/i.test(ment)||/defensivo/i.test(ment)){ if(dif<0&&m>=20) L.push({id:"ata",v:18+(m-20)*0.6-dif*5}); else if(dif===0&&m>=60&&P.part.local) L.push({id:"ata",v:22+(m-60)*0.5}); }
  if(!/defensivo/i.test(ment)&&dif===1&&m>=72) L.push({id:"bus",v:20+(m-72)*1.2});
  if(/ofensivo/i.test(ment)&&!/defensivo/i.test(ment)&&dif>=1&&m>=55) L.push({id:"eq",v:16});
  const s=L.sort((a,b)=>b.v-a.v).slice(0,3), t=s.reduce((x,q)=>x+q.v,0)+24;   /* 24: los que solo miran */
  return s.map(q=>Object.assign(q,{pct:Math.round(q.v*100/t)})).filter(q=>q.pct>=8);
}
function galeriaMinuto(P){
  if(!P||P.modo==="simular") return; const v=P._pide||[], n=galeriaPedidos(P); P._pideT=P._pideT||{};
  n.forEach(q=>{ const k=q.id+(q.j||""); if(P._pideT[k]==null) P._pideT[k]=P.min; q.desde=P._pideT[k]; const a=v.find(x=>x.id===q.id&&x.j===q.j); q.txt=a?a.txt:elige(GAL_FRASE[q.id]).replace("{J}",_galAp(q.j)); if(a) q.pct=Math.round(a.pct*0.6+q.pct*0.4); });
  P._pide=n;
}
function _galAp(n){ return n?String(n).split(" ").slice(-1)[0]:""; }
/* hiciste lo que pedían (o no): el estadio lo siente. sale / entra = jugadores, id = orden táctica */
function galeriaCaso(P,d){
  if(!P||!P._pide||P.modo==="simular") return null; const q=P._pide.find(x=>d.id?x.id===d.id:((x.j===d.sale&&/sale|amarilla/.test(x.id))||(x.j===d.entra&&x.id==="cabro"))); if(!q||q.pct<12) return null;
  P._palAnimo=clamp((P._palAnimo||0)+Math.round(q.pct/9),-30,30); P._pide=P._pide.filter(x=>x!==q); P._galCaso=(P._galCaso||0)+1;
  tickerPon(P,{m:P.min||0,autor:_pulHincha(),texto:GAL_GRACIAS[q.id].replace("{J}",_galAp(q.j)).replace("hace {N} minutos",(P.min-q.desde)>2?"hace "+(P.min-q.desde)+" minutos":"recién"),tono:"bueno",pista:true}); return q;
}
/* ---------- pantalla ---------- */
function galeriaCaja(P){
  const w=el("div","gal-pide"); w.appendChild(el("div","gal-t","📣 La galería pide")); (P._pide||[]).forEach(q=>{ const r=el("div","gal-f"); r.innerHTML="<span>"+escHtml(q.txt)+"</span><b>"+q.pct+' %</b><i style="width:'+q.pct+'%"></i>'; w.appendChild(r); });
  if(!(P._pide||[]).length) w.appendChild(el("div","gal-f nada","<span>Nada por ahora. Están mirando.</span>")); return w;
}
/* la marca en el control: «Ataque Total · 46 %». El botón es el de siempre */
function galeriaMarcas(P){
  document.querySelectorAll("#vista .gal-marca").forEach(x=>x.remove()); if(!P||P.terminado) return; const pon=(b,p)=>{ if(b){ const s=el("span","gal-marca","📣 "+p+" %"); s.setAttribute("aria-label","lo pide el "+p+" por ciento"); b.appendChild(s); } };
  const hs=document.querySelectorAll("#vista .hot-swap .hot-b"), ks=Object.keys(HOT_SWAPS); let cam=0; (P._pide||[]).forEach(q=>{ const i=ks.indexOf(q.id); if(i>=0) pon(hs[i],q.pct); else cam=Math.max(cam,q.pct); });
  if(cam) pon(document.querySelector("#vista .ctrl-cambio"),cam);
}
function galeriaActualizar(P){ const c=document.querySelector("#vista .gal-pide"); if(c) c.replaceWith(galeriaCaja(P)); galeriaMarcas(P); }
function galeriaPideDe(P,n){ const q=(P&&P._pide||[]).find(x=>x.j===n); return q?' <span class="gal-marca">📣 '+(q.id==="cabro"?"lo quieren adentro":"piden que salga")+"</span>":""; }
/* el chat: corto (lo que pide la gente y los dos últimos) o entero */
function chatLargo(){ return !!(E&&E.config&&E.config.chatLargo); }
function chatCabecera(P,box){
  const c=el("div","chat-cab",'<span class="chat-punto"></span>'+(redesDisponibles()?"<b>Plop!</b>":"<b>La radio</b>")+' <span class="mini">'+P.ticker.length+' mensajes</span>'), b=el("button","chat-mas",chatLargo()?"Ver menos":"Ver todo"); b.type="button"; b.setAttribute("aria-expanded",chatLargo()?"true":"false");
  b.onclick=function(){ E.config=E.config||{}; E.config.chatLargo=!chatLargo(); box.classList.toggle("corto",!chatLargo()); b.textContent=chatLargo()?"Ver menos":"Ver todo"; b.setAttribute("aria-expanded",chatLargo()?"true":"false"); }; c.appendChild(b); return c;
}
