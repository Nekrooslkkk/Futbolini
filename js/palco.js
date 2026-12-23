"use strict";
/* ============================================================
   FUTBOLINI · js/palco.js (7.9164) — DESDE EL PALCO
   El autor pidió dos formas de ver el partido: una para elegir (Dirigir) y otra donde el equipo juega solo y tú manejas el club
   con botones rápidos. Acá no se decide la táctica: eso lo hace tu ayudante (cambia al cansado, sube o cierra según el marcador).
   Tú tienes cuatro mesas: el chat (o la radio, antes de 2008), el estadio, la seguridad (o los que viajaron) y la caja.
   · Nada pausa. Cada caso espera unos minutos de partido; si no haces nada, también pasa algo.
   · Todo se guarda en P.palco y se cobra UNA vez al pitazo final (palcoCierre), en un solo resumen.
   · La plata se mide en partes de la taquilla de ese partido: a un club chico no le cae la multa de un grande.
   · Lo que haces mueve el ánimo de la gente (P._palAnimo), y el ánimo empuja al equipo como siempre (efectoApoyo).
   Los casos y los mensajes están en js/data-palco.js.
   ============================================================ */
const PALCO_VEL=[["1x",1000],["2x",480],["4x",200]];
const PALCO_ESPERA=14, PALCO_ABIERTOS=2;   /* minutos que espera un caso · casos a la vez */
const PALCO_CHAT_MODO=[["libre","Libre","Escribe cualquiera."],["lento","Lento","Un mensaje por minuto cada uno. Baja lo malo y también lo bueno."],["socios","Solo socios","Chao trolls. Los que no pueden pagar la cuota quedan mirando."]];
const PALCO_PRECIO=[["popular","Popular",0.72,0.14],["normal","Normal",1,0],["caro","Caro",1.32,-0.2]];   /* id, nombre, plata, ánimo por minuto */
const PALCO_PANTALLA=[["marcador","Marcador","Hora y resultado."],["repes","Repeticiones","La gente feliz. El árbitro, menos."],["avisos","Avisos","Entra plata cada minuto. Cansa."],["barra","La barra","Se ven en la pantalla y cantan más."]];
const PALCO_GUARDIAS=[["pocos","Pocos",0,8],["normal","Los de siempre",0.0002,0],["muchos","Muchos",0.0006,-10]];   /* id, nombre, costo por minuto, tensión */
function palcoLocal(P){ return !!(P&&P.part&&P.part.local); }
function palcoRadio(){ return typeof redesDisponibles==="function"&&!redesDisponibles(); }
function palcoMesas(P){
  const l=palcoLocal(P), m=[palcoRadio()?{id:"chat",ic:"📻",n:"Radio"}:{id:"chat",ic:"💬",n:"Chat"}];
  if(l) m.push({id:"estadio",ic:"🏟️",n:"Estadio"}); m.push(l?{id:"seguridad",ic:"🛡️",n:"Seguridad"}:{id:"seguridad",ic:"🚌",n:"Viajeros"}); m.push({id:"caja",ic:"💵",n:"Caja"}); return m;
}
function palcoDe(P){
  if(P.palco) return P.palco;
  let T=1; try{ T=taquilla(palcoLocal(P)?P.part:{tipo:"liga"}).ingreso||1; }catch(e){}
  return (P.palco={T:Math.max(1,T), mesa:"chat", abiertos:[], vistos:{}, log:[], prox:ri(3,6), min:P.min||0, goles:0, n:0,
    ef:{plata:0,hinchada:0,moral:0,riesgo:0,socios:0}, gr:{}, rep:{}, informe:0,
    chat:{modo:"libre",filtro:"todo",clima:62,censura:0,ban:[],fijo:null,mal:0,borrados:0,prox:2}, est:{precio:"normal",pantalla:"marcador",cajas:2,cola:18,vendido:0,avisos:0}, seg:{guardias:"normal",tension:P.clasico?42:26,costo:0}, caja:{casos:0}});
}
function palcoPlata(v){ const a=Math.abs(v), s=v<0?"−":""; if(a<0.05) return "$0"; return s+(a<1?"$"+Math.round(a*1000)+" mil":(a<20?"$"+a.toFixed(1).replace(".",",")+" M":plata(a))); }
function _palTexto(P,t){ const g=(P.golesDetalle||[]).filter(x=>x.propio).pop(); return String(t||"").replace(/\{GOL\}/g,(g&&g.quien)||"tu goleador").replace(/\{RIVAL\}/g,(P.part&&P.part.rivalNombre)||"el rival").replace(/\{CLUB\}/g,E.clubNombre||"tu club"); }
/* ---------- efectos ---------- */
function palcoEfecto(P,ef,mesa){
  if(!ef) return; const L=palcoDe(P);
  for(const k in ef){ const v=ef[k];
    if(k==="plata"){ L.ef.plata+=v*L.T; L.caja.casos+=v*L.T; }
    else if(k==="animo") P._palAnimo=clamp((P._palAnimo||0)+v,-26,26);
    else if(k==="tension") L.seg.tension=clamp(L.seg.tension+v,0,100);
    else if(k==="clima") L.chat.clima=clamp(L.chat.clima+v,0,100);
    else if(k==="censura") L.chat.censura=clamp(L.chat.censura+v,0,100);
    else if(k==="informe") L.informe+=v;
    else if(k==="gr") for(const g in v) L.gr[g]=(L.gr[g]||0)+v[g];
    else if(k==="rep") for(const r in v) L.rep[r]=(L.rep[r]||0)+v[r];
    else if(L.ef[k]!==undefined) L.ef[k]+=v; }
}
function _palDice(P,t,tono,mesa){ const L=palcoDe(P); L.n++; L.log.unshift({m:P.min||0,t:_palTexto(P,t),tono:tono||"",mesa:mesa}); if(L.log.length>40) L.log.length=40; }
/* ---------- los casos ---------- */
function palcoSirve(P,c,ev){
  const L=palcoDe(P), a=E.anio||2026, m=P.min||0;
  if(L.vistos[c.id]||L.abiertos.some(x=>x.c.id===c.id)) return false;
  if(c.local!==undefined&&c.local!==palcoLocal(P)) return false;
  if((c.desde&&a<c.desde)||(c.hasta&&a>c.hasta)) return false;
  if(c.clima&&(!P.part||P.part.clima!==c.clima)) return false;
  if(c.tensa&&L.seg.tension<38) return false;
  if(c.tras&&!(ev&&ev.tipo===c.tras)) return false;
  return m>=c.min[0]&&m<=c.min[1];
}
function palcoAbrir(P,c){ const L=palcoDe(P); if(!c||L.abiertos.length>=PALCO_ABIERTOS) return null; const x={c:c,desde:P.min||0,hasta:(P.min||0)+(c.dura||PALCO_ESPERA)}; L.vistos[c.id]=true; L.abiertos.push(x); return x; }
function _palProb(P,o){ let p=o.p==null?1:o.p; if(o.barra) p+=((((E.grupos||{}).hinchada||{}).aprob||0)/100)*0.3; return clamp(p,0.05,0.97); }
function palcoElegir(P,id,i){
  const L=palcoDe(P), k=L.abiertos.findIndex(x=>x.c.id===id); if(k<0||P.terminado) return null;
  const c=L.abiertos[k].c, o=c.op[i]; if(!o) return null;
  L.abiertos.splice(k,1); let ok=true;
  if(o.p==null) palcoEfecto(P,o.ef,c.panel); else { ok=Math.random()<_palProb(P,o); palcoEfecto(P,ok?o.bien:o.mal,c.panel); }
  _palDice(P,ok?o.si:o.no,ok?"bien":"mal",c.panel); L.tocado=(L.tocado||0)+1; return ok;
}
function _palVencer(P,x){ const L=palcoDe(P); L.abiertos=L.abiertos.filter(y=>y!==x); palcoEfecto(P,x.c.nada&&x.c.nada.ef,x.c.panel); if(x.c.nada) _palDice(P,x.c.nada.t,"nada",x.c.panel); }
/* ---------- el chat ---------- */
function _palMensajeNuevo(P){
  const L=palcoDe(P), a=E.anio||2026, ch=L.chat, usados=(P.ticker||[]).map(t=>t.crudo).filter(Boolean);
  const pool=PALCO_MSJ.filter(x=>(!x.desde||a>=x.desde)&&usados.indexOf(x.t)<0&&!(palcoRadio()&&x.tipo==="spam")&&!(ch.modo==="socios"&&(x.tipo==="spam"||x.tipo==="troll")));
  if(!pool.length) return null;
  /* uno de cada tres es de los que vale la pena leer: un reclamo justo o algo para fijar */
  const quiero=Math.random()<0.36?["critica","tesoro"]:["spam","troll","insulto","racismo","amenaza"], p2=pool.filter(x=>quiero.indexOf(x.tipo)>=0), x=elige(p2.length?p2:pool);
  let h=x.h; for(let n=0;n<6&&(!h||ch.ban.indexOf(h)>=0);n++) h=x.rival?((typeof cuentaRival==="function"&&cuentaRival(P.part))||"@hincha_rival_"+ri(10,99)):(/racismo|amenaza|insulto/.test(x.tipo)?"@sin_nombre_"+ri(100,999):hinchaAlAzar());
  const it={m:P.min||0,autor:h,texto:_palTexto(P,x.t),crudo:x.t,tono:x.tipo==="tesoro"?"bueno":"neutro",rival:!!x.rival,tipo:x.tipo};
  P.ticker=P.ticker||[]; P.ticker.unshift(it); if(P.ticker.length>TICKER_MAX) P.ticker.length=TICKER_MAX; return it;
}
const PALCO_MALOS={spam:3,troll:2,insulto:4,racismo:9,amenaza:9};
/* accion: borrar · ban · fijar. Devuelve la frase de lo que pasó */
function palcoMensaje(P,t,accion){
  const L=palcoDe(P), ch=L.chat; if(!t||t.hecho||!P.ticker||P.ticker.indexOf(t)<0) return "";
  const malo=PALCO_MALOS[t.tipo]||0, radio=palcoRadio(); let d="";
  if(accion==="fijar"){
    if(ch.fijo===t){ ch.fijo=null; return ""; }
    ch.fijo=t;
    if(t.tipo==="tesoro"){ if(!t.fijado) palcoEfecto(P,{clima:7,animo:4,gr:{hinchada:1}}); d="Todo el chat paró un segundo a leerlo."; }
    else if(t.tipo==="critica"){ if(!t.fijado) palcoEfecto(P,{rep:{credibilidad:2},censura:-8,clima:3}); d="Fijaste un reclamo contra ti. No se lo esperaban."; }
    else if(malo){ if(!t.fijado) palcoEfecto(P,{clima:-malo,censura:0}); d=t.tipo==="troll"?"Fijaste una talla de ellos. Se rieron hasta los tuyos.":"Eso quedó arriba, a la vista de todos."; if(malo>=9) palcoEfecto(P,{informe:2}); }
    t.fijado=true; if(d&&radio) d=d.replace("el chat","la transmisión"); return d;
  }
  t.hecho=accion; if(ch.fijo===t) ch.fijo=null; ch.borrados++;
  if(accion==="ban"&&ch.ban.indexOf(t.autor)<0) ch.ban.push(t.autor);
  P.ticker=P.ticker.filter(x=>x!==t&&!(accion==="ban"&&x.autor===t.autor));
  if(malo){ palcoEfecto(P,{clima:accion==="ban"?malo:malo*0.6}); return malo>=9?(accion==="ban"?"Fuera, y la denuncia hecha.":"Borrado. La cuenta sigue ahí."):""; }
  if(t.tipo==="critica"){ palcoEfecto(P,{censura:accion==="ban"?17:9}); return accion==="ban"?"Bloqueaste a alguien por preguntar.":"Borraste una pregunta. Ya le sacaron captura."; }
  if(t.tipo==="tesoro"){ palcoEfecto(P,{censura:14,animo:-2}); return "¿Por qué borraste ese?"; }
  palcoEfecto(P,{censura:accion==="ban"?7:3}); return "";
}
function palcoPorRevisar(P){ return (P.ticker||[]).filter(t=>PALCO_MALOS[t.tipo]); }
/* ---------- un minuto de partido ---------- */
function palcoMinuto(P,ev){
  if(!P||P.modo!=="seguir"||P.terminado) return; const L=palcoDe(P), m=P.min||0, dm=clamp(m-L.min,0,5); L.min=m; if(!dm) return;
  const loc=palcoLocal(P), mm=miMarcador(P), dif=mm[0]-mm[1], ch=L.chat, s=L.seg, e=L.est;
  P._palAnimo=(P._palAnimo||0)*Math.pow(0.985,dm);
  /* la galería se calienta si pierdes, si es clásico y si no hay guardias */
  const g=PALCO_GUARDIAS.find(x=>x[0]===s.guardias), meta=clamp(24+(P.clasico?14:0)+(dif<0?-dif*9:0)+(m>70&&dif<=0?8:0)+(loc?g[3]:0)+(e.pantalla==="repes"?4:0)+(ch.censura>35?6:0),4,90);
  s.tension+=(meta-s.tension)*0.05*dm; if(ev&&/polemica|penalRival|roja$/.test(ev.tipo)) s.tension=clamp(s.tension+7,0,100);
  if(loc){
    s.costo+=g[2]*L.T*dm; const pr=PALCO_PRECIO.find(x=>x[0]===e.precio), ht=(m>=40&&m<=52), pide=(ht?15:4.2)*(e.precio==="popular"?1.25:(e.precio==="caro"?0.78:1)), sirve=Math.min(e.cola+pide*dm,e.cajas*2.4*dm);
    e.cola=clamp(e.cola+pide*dm-sirve,0,100); e.vendido+=sirve*pr[2]*L.T*0.000165; if(pr[3]) P._palAnimo=clamp(P._palAnimo+pr[3]*dm,-26,26);
    if(e.cola>70) P._palAnimo=clamp(P._palAnimo-0.12*dm,-26,26);
    if(e.pantalla==="avisos"){ e.avisos+=L.T*0.0004*dm; P._palAnimo=clamp(P._palAnimo-0.14*dm,-26,26); }
    else if(e.pantalla==="repes") P._palAnimo=clamp(P._palAnimo+0.07*dm,-26,26);
    else if(e.pantalla==="barra"){ P._palAnimo=clamp(P._palAnimo+0.12*dm,-26,26); s.tension=clamp(s.tension+0.12*dm,0,100); }
  }
  /* el chat se ensucia solo: cuánto hay sin revisar y qué modo elegiste */
  (P.ticker||[]).forEach(t=>{ if(PALCO_MALOS[t.tipo]>=9&&!t.vencido&&m-t.m>=16){ t.vencido=true; ch.mal++; palcoEfecto(P,{clima:-9}); _palDice(P,palcoRadio()?"Salió al aire algo que no debía salir. Llamaron de la ANFP.":"Un mensaje de odio lleva un cuarto de hora publicado. Ya lo están compartiendo.","mal","chat"); } });
  const sucio=palcoPorRevisar(P).length; ch.clima=clamp(ch.clima+(sucio?-0.08*Math.min(6,sucio):0.35)*dm+(ch.modo==="socios"?0.2*dm:0),0,100);
  ch.prox-=dm*(ch.modo==="lento"?0.5:1); if(ch.prox<=0){ _palMensajeNuevo(P); ch.prox=ri(3,6); }
  if(ch.ban.length) P.ticker=(P.ticker||[]).filter(t=>ch.ban.indexOf(t.autor)<0);
  /* casos: vencen, y cada tanto llega uno */
  L.abiertos.slice().forEach(x=>{ if(m>=x.hasta) _palVencer(P,x); });
  const mios=(P.golesDetalle||[]).filter(x=>x.propio).length;
  if(mios>L.goles){ L.goles=mios; if(loc&&L.abiertos.length<PALCO_ABIERTOS&&!L.abiertos.some(x=>x.c.id==="camiseta")) L.abiertos.push({c:PALCO_CAMISETA,desde:m,hasta:m+PALCO_CAMISETA.dura}); }
  const tras=PALCO_CASOS.filter(c=>c.tras&&palcoSirve(P,c,ev)); if(tras.length) palcoAbrir(P,elige(tras));
  L.prox-=dm; if(L.prox<=0&&L.abiertos.length<PALCO_ABIERTOS&&m<87){
    const l=PALCO_CASOS.filter(c=>!c.tras&&palcoSirve(P,c,ev)), peso=c=>c.panel==="seguridad"?0.5+s.tension/40:(c.clima?3:1); let tot=0; l.forEach(c=>{ tot+=peso(c); });
    let r=Math.random()*tot; for(const c of l){ r-=peso(c); if(r<=0){ palcoAbrir(P,c); break; } } L.prox=ri(5,9); }
  palcoAyudante(P);
}
/* ---------- tu ayudante dirige ---------- */
function _palPlan(P,ment,txt){ const t=E.tactica; E.tactica=Object.assign({},t,{mentalidad:ment}); try{ reaplicarPlan(P); }finally{ E.tactica=t; } linea(P,P.min,txt,"cambio"); }   /* el plan que elegiste tú queda como estaba */
function palcoAyudante(P){
  const L=palcoDe(P), m=P.min||0, mm=miMarcador(P), dif=mm[0]-mm[1]; if(P.tanda||m>=90) return;
  [58,68,78].forEach(k=>{ if(m<k||m>k+8||L["c"+k]) return; L["c"+k]=true;
    const cans=(P.once||[]).filter(j=>j.pos!=="ARQ").sort((a,b)=>(b.cansancio||0)-(a.cansancio||0)), b=bancaPartido(P).filter(j=>j.pos!=="ARQ"); let hechos=0;
    for(const sale of cans){ if(hechos>=(k===68?1:2)) break; const pos=dif<0&&k>=68&&sale.pos==="VOL"&&b.some(j=>j.pos==="DEL")?"DEL":sale.pos;
      const entra=b.filter(j=>j.pos===pos&&(P._salieron||[]).indexOf(j)<0&&P.once.indexOf(j)<0).sort((x,y)=>(y.nivel||0)-(x.nivel||0))[0];
      if(entra&&(entra.nivel||0)>=(sale.nivel||0)-(9+(sale.cansancio||0)/3)&&hacerCambio(P,sale,entra)) hechos++; }
  });
  if(m>=72&&!L.plan){ if(dif<0){ L.plan="ataca"; _palPlan(P,"Ofensivo","Tu ayudante manda al equipo arriba."); } else if(dif===1&&m>=80){ L.plan="cierra"; _palPlan(P,"Defensivo","Tu ayudante cierra el partido: uno más atrás y a cuidar."); } }
}
/* bajar a la banca: desde ese minuto diriges tú */
function palcoABanca(P){
  if(!P||P.modo!=="seguir"||P.terminado) return false; P.modo="dirigir";
  while(P.momentoIdx<P.momentos.length&&P.momentos[P.momentoIdx]<=(P.min||0)) P.momentoIdx++;
  palcoDe(P).abiertos=[]; if(VEL_PARTIDO>420) VEL_PARTIDO=420;
  linea(P,P.min,"Bajas del palco y te sientas en la banca. Desde acá mandas tú.","cambio"); return true;
}
/* ---------- la cuenta final ---------- */
function palcoTotal(P){ const L=palcoDe(P); return L.ef.plata+L.est.vendido+L.est.avisos-L.seg.costo; }
function palcoCierre(P,res){
  if(!P||!P.palco||P.palco.cerrado) return null; const L=P.palco, loc=palcoLocal(P), ch=L.chat, filas=[], T=L.T; L.cerrado=true;
  /* el que solo quería mirar no se funde: si no tocaste nada, tu gente se las arregló (a medias) */
  if(!L.tocado){ L.informe=Math.floor(L.informe*0.4); ch.mal=0; ["hinchada","moral","riesgo"].forEach(k=>{ L.ef[k]*=0.25; }); [L.gr,L.rep].forEach(o=>{ for(const k in o) o[k]*=0.25; }); L.ef.plata*=0.4; L.caja.casos*=0.4; ch.clima=Math.max(ch.clima,30); }
  /* si te fuiste al resultado, los kioscos siguieron solos */
  if(loc&&L.min<90) L.est.vendido+=T*0.00075*(90-L.min)*0.7;
  const ef={plata:palcoTotal(P),hinchada:L.ef.hinchada,moral:L.ef.moral,riesgo:L.ef.riesgo,socios:L.ef.socios}, gr=L.gr, rep=L.rep; let multa=0;
  if(loc&&L.est.vendido>0.05) filas.push(["Kioscos",palcoPlata(L.est.vendido)]); if(L.est.avisos>0.05) filas.push(["Avisos en la pantalla",palcoPlata(L.est.avisos)]);
  if(L.seg.costo>0.05) filas.push(["Guardias",palcoPlata(-L.seg.costo)]); if(Math.abs(L.caja.casos)>0.05) filas.push(["Lo que decidiste",palcoPlata(L.caja.casos)]);
  L.informe+=ch.mal; if(L.informe>=3){ multa=T*Math.min(0.3,0.022*L.informe); ef.plata-=multa; ef.riesgo+=1; filas.push(["Multa por el informe del árbitro",palcoPlata(-multa)]); }
  const castigo=loc&&L.informe>=7; if(castigo){ E.flags=E.flags||{}; E.flags.galeriaCastigo=1; gr.hinchada=(gr.hinchada||0)-4; filas.push(["Castigo","La galería queda cerrada el próximo partido de local"]); }
  if(ch.censura>=40){ rep.credibilidad=(rep.credibilidad||0)-3; gr.prensa=(gr.prensa||0)-3; ef.hinchada-=1; filas.push([palcoRadio()?"La radio":"El chat","Dicen que censuras. Mañana es titular"]); }
  else if(ch.clima>=78){ ef.hinchada+=1; gr.sponsors=(gr.sponsors||0)+1; if(!palcoRadio()) moverSeguidores(Math.round((E.seguidores||0)*0.004)); filas.push([palcoRadio()?"La radio":"El chat","Dio gusto leerlo"]); }
  else if(ch.clima<25){ ef.hinchada-=1; gr.sponsors=(gr.sponsors||0)-2; filas.push([palcoRadio()?"La radio":"El chat","Un basural. Un auspiciador preguntó si era siempre así"]); }
  ["hinchada","moral"].forEach(k=>{ ef[k]=clamp(ef[k]*0.6,-2,1.5); if(ef[k]>0) ef[k]*=clamp((100-(E.ind[k]||50))/60,0,1); });   /* treinta partidos perfectos no llevan a la gente a 100 */ ef.riesgo=clamp(ef.riesgo,-3,9); ef.socios=clamp(ef.socios,0,2);
  for(const k in gr) gr[k]=clamp(gr[k],-8,8); for(const k in rep) rep[k]=clamp(rep[k],-6,6);
  aplicarEfectos(ef); aplicarGrupos(gr); aplicarRep(rep);
  return {filas:filas,total:ef.plata,log:L.log.slice(),informe:L.informe,multa:multa,castigo:castigo,ef:ef};
}
function palcoResumen(r){
  if(!r||(!r.filas.length&&!r.log.length)) return null; const d=el("div","pal-fin");
  d.appendChild(el("h3","sub","Desde el palco")); r.filas.forEach(f=>d.appendChild(fila(f[0],escHtml(f[1])))); d.appendChild(fila("<b>Te dejó</b>","<b class='"+(r.total<0?"pal-neg":"pal-pos")+"'>"+palcoPlata(r.total)+"</b>"));
  if(r.log.length){ const u=el("div","pal-log"); r.log.slice().reverse().forEach(x=>u.appendChild(el("div","pal-l "+x.tono,"<b>"+x.m+"'</b> <span>"+escHtml(x.t)+"</span>"))); d.appendChild(u); } return d;
}
