"use strict";
/* ============================================================
   FUTBOLINI · js/pulso-vista.js (7.9165) — la pestaña «El pulso» de PLOP y el filtro del muro
   La lógica vive en js/pulso.js y los textos en js/data-pulso.js. Acá solo se dibuja.
   ============================================================ */
let PULSO_ABIERTO="", PULSO_RES=null;
const PULSO_QUIEN=[["gente","Hinchada"],["prensa","Prensa"],["rival","Rivales"],["raras","Cuentas raras"]];
function _pulMuro(f){ PULSO_FILTRO=Object.assign({quien:"",animo:"",tema:""},f); REDES_TAB="inicio"; irA("redes"); }
function _pulBoton(cls,html,fn){ const b=el("button",cls,html); b.type="button"; b.onclick=fn; return b; }
/* la barra de quién habla: cada parte se toca y te lleva al muro con ese filtro */
function pulsoBarraQuien(foto){
  const w=el("div","pul-quien"), b=el("div","pul-barra"), l=el("div","pul-ley");
  PULSO_QUIEN.forEach(([k,n])=>{ const v=foto.quien[k], s=el("i","q-"+k); s.style.flexGrow=Math.max(1,v); b.appendChild(s);
    const x=_pulBoton("pul-chip q-"+k,'<i class="q-'+k+'"></i>'+n+" <b>"+v+" %</b>",()=>_pulMuro({quien:k})); x.setAttribute("aria-label",n+", "+v+" por ciento. Ver en el muro"); l.appendChild(x); });
  w.appendChild(b); w.appendChild(l); return w;
}
function pulsoFilaTema(x){
  const t=pulsoTema(x.id), a=pulsoAnimo(x.animo), ab=PULSO_ABIERTO===x.id, w=el("div","pul-tema "+a[1]+(ab?" abierto":""));
  const h=_pulBoton("pul-cab",'<span class="pul-ic">'+t.ic+'</span><span class="pul-n">'+t.n+(x.id==="tecnico"&&E.dt?" <small>"+escHtml(E.dt)+"</small>":(x.id==="jugador"&&pulsoFichas().JUG?" <small>"+escHtml(pulsoFichas().JUG)+"</small>":""))+'</span><span class="pul-pct">'+x.pct+" %"+(Math.abs(x.dif)>=2?' <em>'+(x.dif>0?"▲":"▼")+Math.abs(x.dif)+"</em>":"")+'</span><span class="pul-med"><i style="width:'+Math.max(3,Math.min(100,x.pct*1.6))+'%"></i></span><span class="pul-an">'+a[0]+"</span>",()=>{ PULSO_ABIERTO=ab?"":x.id; _pulRepinta(); });
  h.setAttribute("aria-expanded",ab?"true":"false"); w.appendChild(h);
  if(ab){
    const d=el("div","pul-det"), L=(E.timeline||[]).filter(p=>pulsoTemaDe(p)===x.id&&p.tipo!=="club").slice(0,3);
    L.forEach(p=>{ const q=el("p","pul-cita"); const b=el("b"); b.textContent=p.autor; q.appendChild(b); q.appendChild(document.createTextNode(" "+comoEscribe(p))); d.appendChild(q); });
    if(!L.length) d.appendChild(el("p","mini","Se comenta en la calle. En PLOP todavía nadie lo escribe."));
    const ac=el("div","pul-acc"); if(L.length) ac.appendChild(_pulBoton("btn-aqua chico gris","Leer en el muro",()=>_pulMuro({tema:x.id}))); ac.appendChild(_pulBoton("btn-aqua chico",t.b,()=>irA(t.ir))); d.appendChild(ac); w.appendChild(d);
  }
  return w;
}
function pulsoPanelOla(){
  const S=pulsoDe(), o=S.ola; if(!o){ if(!PULSO_RES) return null; const p0=panel("Lo último","🌊"); p0.cuerpo.appendChild(el("div","resul "+PULSO_RES.tono,PULSO_RES.txt)); return p0; }
  const p=panel(o.t,"🌊","alerta"), c=p.cuerpo; c.classList.add("pul-ola"); c.appendChild(el("p","pul-lead",escHtml(o.d)));
  const cita=el("div","pul-citas"); o.tx.slice(0,3).forEach(t=>{ const q=el("p","pul-cita"); q.textContent="«"+t+"»"; cita.appendChild(q); }); c.appendChild(cita);
  const s=el("div","pul-sen"); PULSO_SENALES.forEach(x=>{ const v=o.sen[x.id], max=x.u?100:160, alto=v>=x.pag[0], medio=!alto&&v>x.real[1];
    s.appendChild(el("div","pul-se "+(alto?"alto":(medio?"medio":"bajo")),"<span>"+x.n+"</span><b>"+v+(x.u?" "+x.u:"")+'</b><span class="pul-med"><i style="width:'+Math.min(100,Math.round(v*100/max))+'%"></i></span>')); }); c.appendChild(s);
  c.appendChild(explica("Mira las cuatro juntas: una sola puede engañar. Las cuentas falsas casi nunca tienen nombre, escriben demasiado y repiten el mismo texto. La gente enojada escribe feo, pero cada uno a su manera."));
  if(o.sabe) c.appendChild(el("div","resul "+(o.pag?"mal":"bien"),o.pag?"La paga "+pulsoQuien(o)+".":"Es gente de verdad."));
  else if(o.pide) c.appendChild(el("div","resul mitad","Lo están averiguando. Vas a saber después del partido."));
  if(PULSO_RES) c.appendChild(el("div","resul "+PULSO_RES.tono,PULSO_RES.txt));
  const ops=el("div","pul-ops"); pulsoOpciones().forEach(([k,n,d],i)=>{ const pre=k==="averiguar"?" · "+plata(pulsoCosto("averiguar")):""; ops.appendChild(_pulBoton("op",'<div class="t">'+n+pre+"</div>"+(d?'<div class="d">'+d+"</div>":""),()=>{ PULSO_RES=pulsoResponder(k); guardar(); _pulRepinta(); })); }); c.appendChild(ops);
  return p;
}
function pulsoPanelMano(){
  const S=pulsoDe(), p=panel("La mano que mueve","🎭"), c=p.cuerpo; p.classList.add("pul-mano");
  if(S.enc){ const x=PULSO_ENCARGOS.find(q=>q.id===S.enc.id); c.appendChild(el("div","resul mitad","<b>"+x.n+".</b> Queda"+(S.enc.quedan===1?" 1 partido":"n "+S.enc.quedan+" partidos")+". Ojalá nadie mire quién la paga.")); }
  else { c.appendChild(el("p","mini","También puedes comprar cuentas tú, por "+plata(pulsoCosto("encargo"))+". No es delito. Si se filtra la factura, te va a doler igual."));
    const g=el("div","pul-ops"); PULSO_ENCARGOS.forEach(x=>{ g.appendChild(_pulBoton("op",'<div class="t">'+x.n+'</div><div class="d">'+x.d+"</div>",()=>{ const r=pulsoEncargar(x.id); if(r) aviso(r.txt); guardar(); render(); })); }); c.appendChild(g); }
  if(S.car.length) c.appendChild(el("p","mini","📁 Tu carpeta: "+S.car.map(x=>escHtml(x.quien)+" ("+x.a+")").join(" · ")+"."));
  return p;
}
function pulsoVista(v){
  const foto=pulsoFoto(), cj=el("div","panel plopt-sec pul-todo"); cj.id="pulsoCaja";   /* «panel» para que PLOP la acomode en la columna grande */
  const ola=pulsoPanelOla(); if(ola) cj.appendChild(ola);
  const p=panel("De qué se habla","📡"); p.cuerpo.appendChild(el("p","pul-lead","<b>"+foto.total.toLocaleString("es-CL")+"</b> mensajes sobre "+escHtml(E.clubNombre)+" esta semana."));
  p.cuerpo.appendChild(pulsoBarraQuien(foto)); foto.temas.slice(0,8).forEach(x=>p.cuerpo.appendChild(pulsoFilaTema(x))); cj.appendChild(p);
  [].forEach.call(cj.children,x=>x.classList.add("plopt-sec")); v.appendChild(cj); v.appendChild(pulsoPanelMano());
}
/* solo se cambia la caja del pulso: la página no salta */
function _pulRepinta(){ const c=document.getElementById("pulsoCaja"); if(!c){ render(); return; } const h=el("div"); pulsoVista(h); const n=h.firstChild, y=window.scrollY; c.replaceWith(n); altosPoner($("#vista")); if(typeof explicaTodo==="function") explicaTodo(n); const f=n.querySelector(".pul-tema.abierto .pul-cab"); if(f) f.focus({preventScroll:true}); if(Math.abs(window.scrollY-y)>1) window.scrollTo(0,y); }
/* ---------- el filtro del muro ---------- */
function pulsoChips(){
  const f=PULSO_FILTRO, w=el("div","pul-filtro"); w.setAttribute("role","group"); w.setAttribute("aria-label","Filtrar el muro");
  const pon=(txt,on,fn)=>{ const b=_pulBoton("pul-chip"+(on?" on":""),txt,()=>{ fn(); irA("redes"); }); b.setAttribute("aria-pressed",on?"true":"false"); w.appendChild(b); };
  pon("Todo",!pulsoFiltrando(),()=>{ PULSO_FILTRO={quien:"",animo:"",tema:""}; });
  if(f.tema) pon("✕ "+pulsoTema(f.tema).n,true,()=>{ f.tema=""; });
  PULSO_QUIEN.forEach(([k,n])=>pon(n,f.quien===k,()=>{ f.quien=f.quien===k?"":k; }));
  pon("A favor",f.animo==="bueno",()=>{ f.animo=f.animo==="bueno"?"":"bueno"; }); pon("En contra",f.animo==="malo",()=>{ f.animo=f.animo==="malo"?"":"malo"; });
  return w;
}
/* la fila de un mensaje en PLOP: el número es el botón. Antes había una línea de números, un enlace «Responder» y cuatro botones cortados */
function plopFilaAcciones(t){
  const n=(t.hilo||[]).length, p=(t.hiloPend||[]).length, w=el("div","plop-fila"), nn=x=>x?(x>=1000?(x/1000).toLocaleString("es-CL",{maximumFractionDigits:1})+" mil":String(x)):"";
  const pon=(cls,ic,num,tt,fn)=>{ const b=_pulBoton(cls,"<span>"+ic+"</span>"+(num?"<b>"+num+"</b>":""),function(ev){ if(ev) ev.stopPropagation(); fn(); }); b.title=tt; b.setAttribute("aria-label",tt+(num?": "+num:"")); w.appendChild(b); };
  pon("plop-conv-link","💬",(n||"")+(p?" ✍️":""),"Responder y ver la conversación",()=>plopAbrirConversacion(t)); pon("pf-rt"+(t._rt?" on":""),"🔁",nn(t.rts),"Repostear",()=>reaccionarPost(t,"rt")); pon("pf-like"+(t._like?" on":""),t._like?"★":"☆",nn(t.likes),"Favorito",()=>reaccionarPost(t,"like")); pon("pf-rep","🚩","","Reportar",()=>reaccionarPost(t,"report"));
  return w;
}
