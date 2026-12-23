"use strict";
/* ============================================================
   FUTBOLINI · js/palco-vista.js (7.9164) — las cuatro mesas del palco, con botones rápidos.
   Se arma una vez (palcoPanel) y cada minuto solo se mueven números y barras (palcoActualizar): un botón nunca se cambia
   debajo del dedo. Los mensajes nuevos esperan mientras estás tocando la lista.
   ============================================================ */
function _palBoton(txt,cls,fn,tit){ const b=el("button","btn-aqua chico"+(cls?" "+cls:""),txt); b.type="button"; if(tit) b.title=tit; b.onclick=fn; return b; }
function _palGrupo(nombre,ops,act,fn){   /* una fila de opciones donde siempre hay una prendida */
  const d=el("div","pal-ops"), f=el("div","pal-seg"); d.appendChild(el("span","pal-ops-n",nombre)); f.setAttribute("role","group"); f.setAttribute("aria-label",nombre);
  ops.forEach(o=>{ const b=el("button","pal-op"+(o[0]===act?" on":""),o[1]); b.type="button"; b.setAttribute("aria-pressed",o[0]===act?"true":"false"); if(typeof o[2]==="string") b.title=o[2]; b.onclick=()=>fn(o[0]); f.appendChild(b); }); d.appendChild(f);
  const x=ops.find(o=>o[0]===act); if(x&&typeof x[2]==="string") d.appendChild(el("span","pal-ops-d",x[2])); return d; }
function _palMedidor(id,n,v,tip){ const d=el("div","pal-med"); d.dataset.med=id; d.title=tip; d.innerHTML="<span>"+n+"</span><div class='pal-bar'><i></i></div><b></b>"; _palPonMed(d,id,v); return d; }
function _palPonMed(d,id,v){ const plata=id==="caja", i=d.querySelector("i"), b=d.querySelector("b"); if(plata){ b.textContent=(v>0.05?"+":"")+palcoPlata(v); d.classList.toggle("mal",v<-0.05); return; }
  const mal=id==="galeria"?v>=60:v<32, ojo=id==="galeria"?v>=40:v<52; i.style.width=Math.round(v)+"%"; b.textContent=id==="galeria"?(v>=60?"Caliente":(v>=40?"Tensa":"Tranquila")):(v>=70?"Arriba":(v>=45?"Bien":(v>=30?"Bajón":"Mal"))); d.classList.toggle("mal",mal); d.classList.toggle("ojo",!mal&&ojo); }
function _palMeds(P){ const L=palcoDe(P); if(!P.apoyo) actualizarApoyo(P);
  return [["animo","La gente",P.apoyo.hinchada,"Arriba de 70 empuja al equipo."],[palcoLocal(P)?"galeria":null,"La galería",L.seg.tension,"Caliente, prende más bengalas y más peleas."],["chat",palcoRadio()?"La radio":"El chat",L.chat.clima,"Un chat sucio espanta gente y auspiciadores."],["caja","La caja",palcoTotal(P),"Lo que llevas ganado o gastado sin contar las entradas."]].filter(x=>x[0]); }
function palcoTocando(P){ const L=palcoDe(P); return !!L.apreta||(L.toco&&Date.now()-L.toco<700); }
/* ---------- los casos abiertos ---------- */
function _palAhora(P,caja){
  const L=palcoDe(P); caja.innerHTML=""; caja._k=L.abiertos.map(x=>x.c.id).join()+"|"+L.n;
  L.abiertos.forEach(x=>{ const c=x.c, d=el("div","pal-caso m-"+c.panel), mesa=palcoMesas(P).find(m=>m.id===c.panel)||{ic:"📌"}; d.dataset.caso=c.id;
    d.innerHTML="<div class='pal-c-t'><span class='pal-ic'>"+mesa.ic+"</span><b>"+escHtml(_palTexto(P,c.t))+"</b></div><p>"+escHtml(_palTexto(P,c.d))+"</p><div class='pal-reloj'><i></i></div>";
    const f=el("div","pal-c-op"); c.op.forEach((o,i)=>f.appendChild(_palBoton(escHtml(o.t)+(o.ef&&o.ef.plata&&Math.abs(o.ef.plata)*L.T>=0.05?" <small>"+(o.ef.plata>0?"+":"")+palcoPlata(o.ef.plata*L.T)+"</small>":""),i?"gris":"",()=>{ palcoElegir(P,c.id,i); palcoRepinta(P); }))); d.appendChild(f); caja.appendChild(d); });
  const u=L.log[0]; if(!L.abiertos.length||u&&(P.min||0)-u.m<=6){ const q=el("div","pal-ultimo "+(u?u.tono:""),u?"<b>"+u.m+"'</b> "+escHtml(u.t):"Todo tranquilo por ahora."); caja.appendChild(q); }
  _palRelojes(P,caja);
}
function _palRelojes(P,caja){ const L=palcoDe(P); L.abiertos.forEach(x=>{ const d=caja.querySelector('[data-caso="'+x.c.id+'"] .pal-reloj i'); if(d) d.style.width=clamp(100*(x.hasta-(P.min||0))/Math.max(1,x.hasta-x.desde),0,100)+"%"; }); }
/* ---------- las mesas ---------- */
function _palBurbuja(P,t){
  const d=burbujaChat(t), L=palcoDe(P), radio=palcoRadio(), a=el("div","pal-acc"), hacer=x=>()=>{ const r=palcoMensaje(P,t,x); if(r) _palDice(P,r,/^(Bloq|Borraste|¿Por|Eso)/.test(r)?"mal":"bien","chat"); L.tocado=(L.tocado||0)+1; palcoRepinta(P); };
  const v=[["fijar",L.chat.fijo===t?"Soltar":(radio?"Repetir":"Fijar"),"gris"],["borrar",radio?"Cortar":"Borrar","gris"],["ban",radio?"No contestarle más":"Banear","rojo"]];
  v.forEach(x=>a.appendChild(_palBoton(x[1],x[2],hacer(x[0])))); d.querySelector(".chat-c").appendChild(a);
  if(t.tipo&&t.tipo!=="tesoro") d.classList.add("rev"); if(L.chat.fijo===t) d.classList.add("fijo"); if(!t.tipo) d.addEventListener("click",e=>{ if(!e.target.closest("button")) d.classList.toggle("ver"); }); return d;
}
function palcoReportados(P){ return (P.ticker||[]).filter(t=>t.tipo&&t.tipo!=="tesoro"&&!t.fijado); }   /* también reportan los reclamos justos: borrar o no, es cosa tuya */
function _palLista(P){ const L=palcoDe(P), f=L.chat.filtro; return f==="rev"?palcoReportados(P):(P.ticker||[]); }
function _palMesaChat(P,c){
  const L=palcoDe(P), ch=L.chat, n=palcoReportados(P).length;
  c.appendChild(_palGrupo(palcoRadio()?"Quién sale al aire":"Quién escribe",palcoRadio()?[["libre","Todos","El que marque primero."],["lento","De a uno","Baja lo malo y también lo bueno."],["socios","Con número de socio","Menos pesados. Menos gente."]]:PALCO_CHAT_MODO,ch.modo,id=>{ if(ch.modo===id) return; ch.modo=id; if(id==="socios") palcoEfecto(P,{gr:{hinchada:-2}}); palcoRepinta(P); }));
  const f=el("div","pal-filtro"); [["todo","Todo"],["rev","Reportados"]].forEach(x=>{ const b=el("button","pal-op"+(ch.filtro===x[0]?" on":""),x[1]+(x[0]==="rev"?" <em data-num='rev'>"+n+"</em>":"")); b.type="button"; b.setAttribute("aria-pressed",ch.filtro===x[0]?"true":"false"); b.onclick=()=>{ ch.filtro=x[0]; palcoRepinta(P); }; f.appendChild(b); });
  if(ch.ban.length){ const b=el("button","pal-op","Perdonar a "+escHtml(ch.ban[ch.ban.length-1])); b.type="button"; b.onclick=()=>{ ch.ban.pop(); palcoEfecto(P,{censura:-5}); palcoRepinta(P); }; f.appendChild(b); }
  c.appendChild(f); if(ch.fijo){ const q=el("div","pal-fijo"); q.appendChild(_palBurbuja(P,ch.fijo)); c.appendChild(q); }
  const l=el("div","ticker chat-lista pal-lista"); l._vistos=new Set(); _palLista(P).filter(t=>t!==ch.fijo).slice(0,60).forEach(t=>{ l.appendChild(_palBurbuja(P,t)); l._vistos.add(t); });
  if(!l.children.length) l.appendChild(el("p","mini",ch.filtro==="rev"?"Nada reportado.":"Todavía no escribe nadie."));
  l.addEventListener("pointerdown",()=>{ L.toco=Date.now(); },{passive:true}); l.addEventListener("scroll",()=>{ L.toco=Date.now(); },{passive:true}); c.appendChild(l);
}
function _palFila(k,id,v){ const f=fila(k,v); f.querySelector("b").dataset.num=id; return f; }
function _palNumeros(P){ const L=palcoDe(P), e=L.est; return {rev:String(palcoReportados(P).length), cola:e.cola>70?"Se están yendo":(e.cola>35?"Larga":(e.cola>12?"Avanza":"Corta")), vend:palcoPlata(e.vendido), avi:palcoPlata(e.avisos), gua:palcoPlata(-L.seg.costo), cas:palcoPlata(L.caja.casos), tot:palcoPlata(palcoTotal(P)), inf:L.informe?(L.informe>=7?"Grave":(L.informe>=3?"Con multa":"Unas notas")):"Limpio"}; }
function _palMesaEstadio(P,c){
  const L=palcoDe(P), e=L.est, n=_palNumeros(P), cu=L.T*0.012; c.appendChild(_palFila("Fila en los kioscos","cola",n.cola)); c.appendChild(_palFila("Vendido","vend",n.vend));
  const b=_palBoton(e.cajas>=5?"Todas las cajas abiertas":"Abrir otra caja <small>"+palcoPlata(-cu)+"</small>","",()=>{ if(e.cajas>=5) return; e.cajas++; L.caja.casos-=cu; L.ef.plata-=cu; _palDice(P,"Otra caja abierta. Van "+e.cajas+".","bien","estadio"); palcoRepinta(P); }); b.disabled=e.cajas>=5; c.appendChild(b);
  c.appendChild(_palGrupo("Precio del completo",PALCO_PRECIO.map(x=>[x[0],x[1],{popular:"Vendes más, ganas menos por cada uno.",normal:"El de siempre.",caro:"Pagan igual. Lo comentan todo el partido."}[x[0]]]),e.precio,id=>{ e.precio=id; palcoRepinta(P); }));
  if((E.anio||2026)>=1998) c.appendChild(_palGrupo("La pantalla",PALCO_PANTALLA,e.pantalla,id=>{ e.pantalla=id; palcoRepinta(P); }));
  c.appendChild(_palParlante(P));
}
function _palParlante(P){ const L=palcoDe(P), m=P.min||0, listo=!L.canto||m-L.canto>=25, b=_palBoton(listo?"🔊 Poner la canción del club":"🔊 Ya la cantaron","verde",()=>{ L.canto=Math.max(1,P.min||0); palcoEfecto(P,{animo:8,tension:2}); _palDice(P,"Sonó la canción. La cantó hasta la tribuna.","bien","estadio"); palcoRepinta(P); }); b.disabled=!listo; b.dataset.canto="1"; return b; }
function _palMesaSeguridad(P,c){
  const L=palcoDe(P), n=_palNumeros(P);
  if(!palcoLocal(P)){ const via=el("p","mini","Hoy no es tu estadio. Los que viajaron dependen de lo que les ofrezca "+escHtml((P.part&&P.part.rivalNombre)||"el rival")+"."); c.appendChild(via);
    const cu=L.T*0.008, b=_palBoton(L.colacion?"Ya comieron":"Mandarles colación <small>"+palcoPlata(-cu)+"</small>","verde",()=>{ if(L.colacion) return; L.colacion=true; L.caja.casos-=cu; L.ef.plata-=cu; palcoEfecto(P,{animo:6,gr:{hinchada:3}}); _palDice(P,"Pan con mortadela y jugo para todos los que viajaron. Cantan con la boca llena.","bien","seguridad"); palcoRepinta(P); }); b.disabled=!!L.colacion; c.appendChild(b); return; }
  c.appendChild(_palFila("Informe del árbitro","inf",n.inf));
  c.appendChild(_palGrupo("Guardias",PALCO_GUARDIAS.map(x=>[x[0],x[1],{pocos:"Ahorras. Si pasa algo, llegan tarde.",normal:"Los que hay siempre.",muchos:"Calma la galería. Se pagan por minuto."}[x[0]]]),L.seg.guardias,id=>{ L.seg.guardias=id; palcoRepinta(P); }));
}
function _palMesaCaja(P,c){
  const L=palcoDe(P), n=_palNumeros(P); if(palcoLocal(P)){ c.appendChild(fila("Entradas","<span>"+plata(L.T)+"</span>")); c.appendChild(_palFila("Kioscos","vend",n.vend)); c.appendChild(_palFila("Avisos en la pantalla","avi",n.avi)); c.appendChild(_palFila("Guardias","gua",n.gua)); }
  c.appendChild(_palFila("Lo que decidiste","cas",n.cas)); c.appendChild(_palFila(palcoLocal(P)?"Suma a la taquilla":"Total","tot",n.tot));
  if(L.log.length){ const u=el("div","pal-log"); L.log.slice(0,8).forEach(x=>u.appendChild(el("div","pal-l "+x.tono,"<b>"+x.m+"'</b> <span>"+escHtml(x.t)+"</span>"))); c.appendChild(u); }
}
const PAL_MESAS={chat:_palMesaChat,estadio:_palMesaEstadio,seguridad:_palMesaSeguridad,caja:_palMesaCaja};
function _palAlertas(P){ const L=palcoDe(P), o={}; L.abiertos.forEach(x=>{ o[x.c.panel]=(o[x.c.panel]||0)+1; }); const g=palcoPorRevisar(P).length; if(g) o.chat=(o.chat||0)+g; return o; }
function _palPestanas(P,t){ const L=palcoDe(P), al=_palAlertas(P); t.innerHTML=""; t._k=JSON.stringify(al)+L.mesa;
  palcoMesas(P).forEach(m=>{ const b=el("button","pal-tab"+(m.id===L.mesa?" on":""),"<span class='pal-ic'>"+m.ic+"</span><span>"+m.n+"</span>"+(al[m.id]?"<em>"+al[m.id]+"</em>":"")); b.type="button"; b.setAttribute("role","tab"); b.setAttribute("aria-selected",m.id===L.mesa?"true":"false"); b.onclick=()=>{ L.mesa=m.id; palcoRepinta(P); }; t.appendChild(b); }); }
function palcoPanel(P){
  const L=palcoDe(P), d=el("div","palco"), md=el("div","pal-meds"), ah=el("div","pal-ahora"), t=el("div","pal-tabs"), c=el("div","pal-mesa");
  if(!palcoMesas(P).some(m=>m.id===L.mesa)) L.mesa="chat"; ah.setAttribute("aria-live","polite"); t.setAttribute("role","tablist");
  _palMeds(P).forEach(x=>md.appendChild(_palMedidor(x[0],x[1],x[2],x[3]))); _palAhora(P,ah); _palPestanas(P,t); (PAL_MESAS[L.mesa]||_palMesaChat)(P,c); c.dataset.mesa=L.mesa;
  [md,ah,t,c].forEach(x=>d.appendChild(x)); d.addEventListener("pointerdown",()=>{ L.apreta=true; },{passive:true}); ["pointerup","pointercancel","pointerleave"].forEach(k=>d.addEventListener(k,()=>{ setTimeout(()=>{ L.apreta=false; },60); },{passive:true})); return d;
}
/* después de un toque tuyo: se rehace el panel en su lugar, sin tocar la cancha */
function palcoRepinta(P){ const v=document.querySelector(".palco"); if(!v){ if(P_ACTUAL===P) pintarPartido(); return; } const l=v.querySelector(".pal-lista"), st=l?l.scrollTop:0; palcoDe(P).apreta=false; const n=palcoPanel(P); v.replaceWith(n); const l2=n.querySelector(".pal-lista"); if(l2) l2.scrollTop=st; }
/* cada minuto: números, barras y lo nuevo */
function palcoActualizar(P){
  const v=document.querySelector(".palco"); if(!v||!P||P.modo!=="seguir") return; const L=palcoDe(P), toca=palcoTocando(P);
  _palMeds(P).forEach(x=>{ const d=v.querySelector('[data-med="'+x[0]+'"]'); if(d) _palPonMed(d,x[0],x[2]); });
  const n=_palNumeros(P); v.querySelectorAll("[data-num]").forEach(b=>{ const t=n[b.dataset.num]; if(t!=null&&b.textContent!==t) b.textContent=t; });
  const ah=v.querySelector(".pal-ahora"), t=v.querySelector(".pal-tabs"), k=L.abiertos.map(x=>x.c.id).join()+"|"+L.n; _palRelojes(P,ah); if(toca) return;
  if(ah._k!==k) _palAhora(P,ah); if(t._k!==JSON.stringify(_palAlertas(P))+L.mesa) _palPestanas(P,t);
  const ca=v.querySelector("[data-canto]"); if(ca&&ca.disabled&&(!L.canto||(P.min||0)-L.canto>=25)) ca.replaceWith(_palParlante(P));
  const l=v.querySelector(".pal-lista"); if(!l) return; const m=_palLista(P).filter(x=>x!==L.chat.fijo), nv=m.filter(x=>!l._vistos.has(x)); if(!nv.length) return;
  if(!l._vistos.size) l.innerHTML=""; const st=l.scrollTop, fr=document.createDocumentFragment(); nv.forEach(x=>{ fr.appendChild(_palBurbuja(P,x)); l._vistos.add(x); }); const h0=l.scrollHeight; l.insertBefore(fr,l.firstChild); if(st>0) l.scrollTop=st+(l.scrollHeight-h0); while(l.children.length>70) l.removeChild(l.lastChild);
}
