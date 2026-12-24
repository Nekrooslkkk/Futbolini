"use strict";
/* ============================================================
   FUTBOLINI · js/dev-pulso.js (7.9165) — el taller de la conversación: revisa «El pulso» (js/pulso.js) y lo que pide la galería (js/galeria.js)
   ============================================================ */
const _dpPal=t=>String(t).toLowerCase().normalize("NFD").replace(/[^a-z{} ]/g,"").split(/\s+/).filter(x=>x.length>2);
/* cuánto se parecen dos frases: 1 = las mismas palabras */
function _dpIgual(a,b){ const A=_dpPal(a), B=_dpPal(b); if(!A.length||!B.length) return 0; return A.filter(x=>B.indexOf(x)>=0).length/Math.max(A.length,B.length); }
function devPulsoTextos(){
  const f=[], sec=SECCIONES.map(s=>s.id||s[0]), fich=Object.keys(pulsoFichas()), usa=(q,t)=>{ (String(t).match(/\{([A-Z]+)\}/g)||[]).forEach(x=>{ if(fich.indexOf(x.slice(1,-1))<0) f.push(q+": la ficha "+x+" no existe"); }); if(/[áéíóú]s (que|a)\b.*\bvos\b|\btenés\b|\bpodés\b|\bmirá\b/i.test(t)) f.push(q+": voseo en «"+t+"»"); };
  PULSO_TEMAS.forEach(t=>{ if(!t.n||!t.ic||!t.b) f.push(t.id+": le falta nombre, dibujo o botón"); if(sec.indexOf(t.ir)<0) f.push(t.id+": lleva a la sección «"+t.ir+"», que no existe"); ["bien","mal","prensa"].forEach(k=>{ if(!t[k]||!t[k].length) f.push(t.id+": sin frases «"+k+"»"); (t[k]||[]).forEach(x=>usa(t.id,x)); }); });
  PULSO_OLAS.forEach(o=>{ const q="ola «"+o.id+"»"; if(!PULSO_TEMAS.some(t=>t.id===o.tema)) f.push(q+": tema «"+o.tema+"»"); if(!PULSO_SI[o.si]) f.push(q+": condición «"+o.si+"»"); if(!o.t||!o.d||!o.quien) f.push(q+": le falta texto"); if(o.gente.length<4||o.pagada.length<3) f.push(q+": pocas frases");
    o.gente.concat(o.pagada,[o.t,o.d]).forEach(x=>usa(q,x)); if(/[A-ZÁÉÍÓÚÑ]/.test(o.quien||"")) f.push(q+": quien la paga va por cargo, sin nombres («"+o.quien+"»)");
    /* la pista tiene que estar en el texto: lo pagado es calcado y la gente de verdad no se repite */
    for(let i=1;i<o.pagada.length;i++) if(_dpIgual(o.pagada[0],o.pagada[i])<0.7) f.push(q+": las pagadas tienen que ser casi calcadas («"+o.pagada[i]+"»)");
    for(let i=0;i<o.gente.length;i++) for(let j=i+1;j<o.gente.length;j++) if(_dpIgual(o.gente[i],o.gente[j])>0.5) f.push(q+": dos personas dicen lo mismo («"+o.gente[j]+"»)"); });
  return f;
}
/* se puede acertar leyendo, pero una señal puede engañar */
function devPulsoSenales(n){
  let bien=0, una=0; for(let i=0;i<n;i++){ const pag=i%2===0, s=_pulSenales(pag), k=PULSO_SENALES.filter(x=>s[x.id]>=x.pag[0]).length, d=PULSO_SENALES.filter(x=>s[x.id]>x.real[1]).length; if(pag?k>=3:d<=1) bien++; if(PULSO_SENALES.some(x=>s[x.id]>x.real[1]&&s[x.id]<x.pag[0])) una++; }
  return {bien:bien/n,una:una/n};
}
function devPulsoJuega(){
  const f=[], base=clonarPartida(E), lee=()=>[(E.ind.hinchada||0),(E.rep.credibilidad||0),(E.rep.publica||0)], F0=PULSO_FILTRO;
  try{
    [true,false].forEach(pag=>["frente","acusar","averiguar","pasar"].forEach(op=>{ restaurarPartida(base); E.pulso=null; E.plata=Math.max(E.plata,500); E.ind.hinchada=60; E.rep.credibilidad=50; E.rep.publica=50; const o=pulsoNuevaOla("renuncia",pag); if(!o){ f.push("la ola no nace"); return; }
      const a=lee(), r=pulsoResponder(op), b=lee(), q=(pag?"pagada":"real")+" · "+op; if(!r||!r.txt) f.push(q+": no contesta nada");
      if(op==="averiguar"){ if(!pulsoDe().ola||!(pulsoDe().ola.sabe||pulsoDe().ola.pide)) f.push(q+": no averigua"); pulsoSemana(); const x=pulsoDe().ola; if(x&&!x.sabe) f.push(q+": pasó el partido y no llegó la respuesta"); if(x&&pag){ const c=E.rep.credibilidad; if(!pulsoResponder("pruebas")||!(E.rep.credibilidad>c)) f.push("mostrar las pruebas no sirve de nada"); } }
      else if(pulsoDe().ola&&!(pag&&op==="frente")) f.push(q+": la ola sigue abierta");
      if(!pag&&op==="acusar"&&!(b[0]<a[0]&&b[1]<a[1])) f.push("tratar de bot a gente de verdad sale gratis"); if(!pag&&op==="frente"&&!(b[1]>a[1])) f.push("dar la cara con gente de verdad no se nota"); }));
    /* encargar cuentas y que se filtre */
    restaurarPartida(base); E.pulso=null; E.plata=500; const c0=E.plata; pulsoEncargar("imagen"); if(!pulsoDe().enc||!(E.plata<c0)) f.push("encargar cuentas no cobra o no queda andando"); const cr=E.rep.credibilidad; pulsoFiltran(); if(pulsoDe().enc||!(E.rep.credibilidad<cr)) f.push("que se filtre la factura no cuesta nada");
    /* la foto cuadra y el filtro filtra */
    const x=pulsoFoto(), q=x.quien; if(q.gente+q.prensa+q.rival+q.raras!==100||Object.keys(q).some(k=>q[k]<0)) f.push("los que hablan no suman 100"); if(x.temas.length<4) f.push("solo "+x.temas.length+" temas en la conversación"); if(x.temas.some(t=>isNaN(t.pct)||isNaN(t.animo))) f.push("un tema con número roto");
    for(let i=0;i<4;i++) pulsoPublicar(3); [["quien","prensa",t=>t.tipo==="prensa"],["quien","raras",t=>/\d{5}$/.test(t.autor)],["tema",x.temas[0].id,t=>pulsoTemaDe(t)===x.temas[0].id]].forEach(c=>{ PULSO_FILTRO=Object.assign({quien:"",animo:"",tema:""},{[c[0]]:c[1]}); if((E.timeline||[]).filter(pulsoPasa).some(t=>!c[2](t))) f.push("el filtro «"+c[1]+"» deja pasar otras cosas"); });
    PULSO_FILTRO={quien:"",animo:"",tema:""}; const g={}; (E.timeline||[]).slice(0,30).filter(t=>t.tema&&!t.ola&&!t.rara).forEach(t=>{ const k=t.tipo+firmaPost(t.texto); if(g[k]) f.push("se repite en el muro: «"+t.texto+"»"); g[k]=1; });
    /* antes de 2008 no hay PLOP */
    restaurarPartida(base); E.pulso=null; E.anio=1998; const n=(E.timeline||[]).length; pulsoSemana(); if((E.timeline||[]).length!==n||pulsoDe().ola) f.push("hay olas en PLOP en 1998");
  } finally { PULSO_FILTRO=F0; restaurarPartida(base); }
  return f.filter((x,i)=>f.indexOf(x)===i);
}
/* la galería pide cosas con sentido, el chat no se repite, y hacerle caso se nota */
function devGaleria(){
  const f=[], c={}; let con=0, n=0, rep=0, tot=0, caso=0;
  _docPartidoVivo(function(P0){
    const base=clonarPartida(E), L=E.calendario.filter(p=>p&&!p.jugado&&p.tipo==="liga");
    for(let k=0;k<5;k++){ restaurarPartida(base); const P=iniciarPartido(L[k%Math.max(1,L.length)]||P0.part,"dirigir"); P_ACTUAL=P; let g=0, miro=false;
      while(!P.terminado&&P.min<90&&g++<300){ const ev=tickPartido(P); if(/^(penal|penalRival|lesion|tiroLibre)$/.test(ev.tipo)) resolverEventoAuto(P,ev); actualizarApoyo(P); tickerPost(P,ev); tickerAnalisis(P); if(ev.tipo==="nada"&&Math.random()<0.5) tickerCharla(P); if(ev.tipo==="nada"&&Math.random()<0.2) tickerAmbiente(P); galeriaMinuto(P);
        P._pide.forEach(q=>{ c[q.id]=1; if(q.j&&q.id!=="cabro"&&!P.once.some(j=>j.n===q.j)) f.push("piden que salga alguien que no está en la cancha"); if(/\{|undefined|NaN/.test(q.txt+q.pct)) f.push("pedido roto: «"+q.txt+"»"); }); if(P._pide.reduce((s,q)=>s+q.pct,0)>100) f.push("los pedidos suman más de 100 %");
        if(P.min>=62&&!miro){ miro=true; n++; if(P._pide.length) con++; const q=P._pide.find(x=>/sale|amarilla/.test(x.id)), j=q&&P.once.find(x=>x.n===q.j), b=bancaPartido(P).find(x=>x.pos!=="ARQ"); if(q&&j&&b&&q.pct>=12){ const a=P._palAnimo||0; hacerCambio(P,j,b); if(!galeriaCaso(P,{sale:j.n,entra:b.n})||!((P._palAnimo||0)>a)) f.push("hacerle caso a la galería no se nota"); else caso++; } } }
      const v={}; P.ticker.forEach(t=>{ tot++; if(v[t.texto]&&t.tipo!=="gol") rep++; v[t.texto]=1; if(/\b(en el|del|al)[.…!,]/.test(t.texto)) f.push("frase cortada: «"+t.texto+"»"); });
      const caja=galeriaCaja(P); if(!caja.querySelector(".gal-f")) f.push("la caja de la galería sale vacía"); }
    const Q=iniciarPartido(P0.part,"dirigir"); Q.ticker=[]; Q.min=30; empujarTicker(Q,"@a","así no se puede, "+Q.min+"'","malo"); Q.min=44; empujarTicker(Q,"@b","así no se puede, "+Q.min+"'","malo"); if(Q.ticker.length!==1) f.push("el mismo mensaje entra dos veces al chat");
    if(_sinMinuto("VAR en el 64'. El juez va al monitor.",64)!=="VAR en el 64'. El juez va al monitor."||_sinMinuto("Se nos va el partido, 88' 😔",88)!=="Se nos va el partido 😔") f.push("el minuto se borra donde no toca");
  });
  if(rep) f.push(rep+" mensajes repetidos en el mismo partido"); if(con<n*0.6) f.push("en "+(n-con)+" de "+n+" partidos la galería no pide nada a los 62'");
  return {f:f.filter((x,i)=>f.indexOf(x)===i),txt:tot+" mensajes sin repetir en 5 partidos · piden "+Object.keys(c).length+" cosas distintas · le hicimos caso "+caso+" veces"};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"pulso", area:"contenido", n:"El pulso: temas y olas completos, las cuentas falsas se reconocen leyendo, y cada respuesta tiene consecuencias", arreglo:"js/data-pulso.js (textos) · js/pulso.js (pulsoPesos, pulsoResponder, pulsoSemana).",
    fn:function(){ if(!E||!E.club) return _dok("sin partida"); const f=devPulsoTextos(), s=devPulsoSenales(400); if(s.bien<0.99) f.push("leyendo las señales solo se acierta el "+Math.round(s.bien*100)+" %"); if(s.una<0.3) f.push("ninguna señal engaña: es demasiado fácil"); if(redesDisponibles()) devPulsoJuega().forEach(x=>f.push(x));
      return f.length?_dmal(f.length+" problema(s)",f):_dok(PULSO_TEMAS.length+" temas y "+PULSO_OLAS.length+" olas · una señal engaña en el "+Math.round(s.una*100)+" % · cada respuesta se nota"); }});
  devDoctorRegistrar({id:"galeria", area:"partido", pesado:true, n:"La galería pide cosas que salen de la cancha y el chat del partido no se repite", arreglo:"js/galeria.js (galeriaPedidos, tickerPon) · js/redes.js (tickerCharla, tickerAmbiente).",
    fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const r=devGaleria(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.txt)):_dok(r.txt); }); }});
}
/* 7.9165 · repintar no corre la página. En Modo liviano los paneles nuevos nacían «midiendo» 320 px y cada botón movía la pantalla hasta 1.400 px */
async function devRepintarNoSalta(secs){
  const b=document.body, tenia=b.classList.contains("perf"), prev=SEC, y0=window.scrollY, f=[], cuadro=()=>new Promise(r=>{ let ya=false; const z=()=>{ if(!ya){ ya=true; r(); } }; requestAnimationFrame(()=>setTimeout(z,40)); setTimeout(z,160); }); let n=0;
  const mide=()=>[].map.call(document.querySelectorAll("#vista .panel"),p=>Math.round(p.getBoundingClientRect().height));
  try{ b.classList.add("perf"); for(const s of secs){ irA(s); await cuadro(); await cuadro(); const L=[].slice.call(document.querySelectorAll("#vista .panel")); if(L.length<3) continue; for(let y=0,g=0;y<document.documentElement.scrollHeight&&g++<14;y+=window.innerHeight*0.9){ window.scrollTo(0,y); await cuadro(); } await cuadro(); const a=mide(); render(); const z=mide(); n++;
      const mal=a.map((h,i)=>Math.abs(h-(z[i]||0))).reduce((x,d)=>x+(d>12?d:0),0); if(a.length!==z.length) continue; if(mal>40) f.push("«"+nomSeccion(s,s)+"»: al repintar los paneles cambian de alto en "+mal+" px y la página salta"); await cuadro(); } }
  finally{ b.classList.toggle("perf",tenia); irA(prev); window.scrollTo(0,y0); }
  return {f:f,n:n};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"repintar_no_salta", area:"interfaz", asinc:true, n:"Repintar una sección no corre la página (Modo liviano)", arreglo:"js/ui.js altosPoner(): los paneles nuevos nacen con el alto de los anteriores.",
    fn:async function(){ if(!E||!E.club||typeof document==="undefined"||!document.body||!window.innerWidth) return _dok("sin pantalla"); if(document.body.classList.contains("en-partido")) return _dok("hay un partido en juego: no se toca la pantalla"); const pinta=await new Promise(z=>{ requestAnimationFrame(()=>z(true)); setTimeout(()=>z(false),400); }); if(!pinta) return _dok("la pantalla no está dibujando cuadros"); const r=await devRepintarNoSalta(["institucion","mercado","estadio"]); return r.f.length?_dmal(r.f.length+" sección(es) saltan",r.f):_dok(r.n+" secciones repintadas sin moverse"); }});
}
/* 7.9168 · si bajas justo después de un repintado, la página no te devuelve; y si nadie tocó nada, sigue volviendo a su lugar */
async function devScrollMano(){
  const f=[], prev=SEC, y0=window.scrollY||0, lim=()=>document.documentElement.scrollHeight-window.innerHeight; let n=0, sin=0;
  /* con plazo: si la ventana no se ve, el navegador deja de dibujar cuadros y esto se quedaba esperando para siempre */
  const cuadro=()=>new Promise(z=>{ const t=setTimeout(()=>{ sin++; z(); },1500); requestAnimationFrame(()=>requestAnimationFrame(()=>{ clearTimeout(t); z(); })); });
  try{ irA("institucion"); await cuadro(); if(lim()<260) return {f:f,n:0};
    render(); window.dispatchEvent(new WheelEvent("wheel",{deltaY:200})); window.scrollTo({top:200,behavior:"instant"}); await cuadro(); await cuadro(); n++; if(Math.abs(window.scrollY-200)>4) f.push("bajaste a 200 px y la página te dejó en "+Math.round(window.scrollY));
    window.scrollTo({top:120,behavior:"instant"}); await cuadro(); render(); window.scrollTo({top:0,behavior:"instant"}); await cuadro(); await cuadro(); n++; if(Math.abs(window.scrollY-120)>4) f.push("sin que nadie se moviera, el repintado dejó la página en "+Math.round(window.scrollY)+" y estaba en 120"); }
  finally{ irA(prev); window.scrollTo({top:y0,behavior:"instant"}); }
  return sin?{f:[],n:0,sin:true}:{f:f,n:n};
}
if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"scroll_de_la_mano", area:"interfaz", asinc:true, n:"Repintar no te quita el scroll de las manos", arreglo:"js/ui.js render(): _manoScroll cuenta rueda, dedo y teclado; el «volver a donde estabas» solo corre si no te moviste.",
  fn:async function(){ if(!E||!E.club||typeof document==="undefined"||!document.body||!window.innerWidth) return _dok("sin pantalla"); if(document.body.classList.contains("en-partido")||document.body.classList.contains("con-modal")) return _dok("hay un partido o una ventana abierta: no se toca la pantalla"); const pinta=await new Promise(z=>{ requestAnimationFrame(()=>z(true)); setTimeout(()=>z(false),400); }); if(!pinta) return _dok("la pantalla no está dibujando cuadros");
    const r=await devScrollMano(); return r.f.length?_dmal(r.f.join(" · "),r.f):_dok(r.sin?"la pantalla dejó de dibujar cuadros: no se pudo mirar":r.n?"te deja donde quedaste":"la sección es corta: no hay scroll"); }});
/* 7.9165 · el libro cuadra con la caja, y casi todo tiene motivo */
function devLibro(){
  const f=[], det=[]; const base=clonarPartida(E), bulk=E._bulkSim;
  try{ E.libro=null; libroDe(); const ini=E.plata; let n=0, taq=0; for(let k=0;k<6;k++){ const pt=proximoPartido(); if(!pt) break; const P=iniciarPartido(pt,"simular"); E._bulkSim=true; correrHasta(P,90); terminarPartido(P); taq+=pt.caja||0; tickSemana(); n++; }
    cobrarVenta({n:"Prueba Doctor"},120,"contado","X"); aplicarEfectos({plata:-7}); const F=libroFilas(), s=F.reduce((x,q)=>x+q.v,0), q=k=>(F.find(x=>x.k===k)||{v:0}).v; if(Math.abs(s-(E.plata-ini))>1) f.push("el libro suma "+Math.round(s)+" y la caja cambió "+Math.round(E.plata-ini));
    if(Math.abs(q("ventas")-120)>0.2) f.push("una venta de 120 quedó anotada como "+q("ventas")); if(n&&!(q("sueldos")<0)) f.push("los sueldos no aparecen"); if(n&&!(q("fijo")>0)) f.push("la TV y los sponsors no aparecen"); if(taq>1&&!(q("partidos")>0)) f.push("la taquilla no aparece");
    const mov=F.reduce((x,z)=>x+Math.abs(z.v),0); if(Math.abs(q("otros"))>mov*0.12+8) f.push("«Lo demás» es "+Math.round(q("otros"))+" M: hay una función que mueve plata y no está en LIBRO_DE");
    if(!libroPanel().querySelectorAll(".lib-f").length) f.push("el panel sale vacío"); if(_libPila.length) f.push("quedó una medición abierta"); det.push(n+" semanas · "+F.length+" motivos · lo demás "+Math.round(q("otros")*10)/10+" M"); }
  finally{ restaurarPartida(base); if(bulk) E._bulkSim=bulk; }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"libro_caja", area:"motor", n:"«El año en plata» cuadra con la caja y cada movimiento tiene su motivo", arreglo:"js/libro-caja.js LIBRO_DE: ahí se anota qué función mueve la plata y por qué.",
    fn:function(){ if(!E||!E.club||!proximoPartido()) return _dok("sin partida por jugar"); const r=devLibro();
      /* un libro dañado o traído de afuera no bota Finanzas ni cuela texto */
      const bL=clonarPartida(E); try{ [{a:E.anio,club:E.club,ini:5,c:null},{a:E.anio,club:E.club,ini:5,c:{fijo:"x",nada:3,constructor:1}},{a:E.anio,club:E.club,ini:5,c:{},hist:[null,{a:"<img src=x>",ini:1,fin:2,c:{}},{a:2020,ini:1,fin:2,c:[]}]},"hola",7].forEach(m=>{ E.libro=m; try{ if(/<img/.test(libroPanel().innerHTML)) r.f.push("un libro ajeno cuela código"); libroFilas(); libroVentas(); }catch(e){ r.f.push("un libro dañado bota Finanzas: "+e.message); } }); } finally{ restaurarPartida(bL); }
      return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}
/* 7.9165 · el «resultado de la semana» de Finanzas se parece a lo que de verdad le pasa a la caja (faltaban las entradas y la cuota de la deuda) */
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"ritmo_caja", area:"motor", pesado:true, n:"El ritmo semanal que muestra Finanzas es el que pasa de verdad, y estirar el plazo de la deuda lo alivia", arreglo:"js/ui.js estadoPlata() · js/motor.js taquillaSemanal(), cuotaDeuda(), cambiarPlazoDeuda().",
    fn:function(){ if(!E||!E.club||!proximoPartido()) return _dok("sin partida por jugar"); return _dazar(function(){ const f=[], base=clonarPartida(E); let dice=0, real=0, n=0, esc=1;
      try{ for(let k=0;k<3;k++){ restaurarPartida(base); E.plata=Math.max(E.plata,planillaAnual()); E.libro=null; libroDe(); for(let i=0;i<10;i++){ const pt=proximoPartido(); if(!pt) break; dice+=estadoPlata().neto; esc=costoSemanal()+cuotaDeuda(); const P=iniciarPartido(pt,"simular"); E._bulkSim=true; correrHasta(P,90); terminarPartido(P); tickSemana(); n++; } const L=libroDe().c; real+=(L.fijo||0)+(L.sueldos||0)+(L.partidos||0)+(L.deuda||0); }
        dice/=n||1; real/=n||1; if(Math.abs(dice-real)>Math.max(12,esc*0.55)) f.push("Finanzas dice "+Math.round(dice)+" M por semana y pasan "+Math.round(real));
        restaurarPartida(base); E.deuda=1600; E.plazoDeuda=16; recotarDeuda(); const a=cuotaDeuda(), i0=interesTotal(16); cambiarPlazoDeuda(48); if(!(cuotaDeuda()<a*0.5)) f.push("estirar el plazo no baja la cuota"); if(!(interesTotal(48)>i0*2)) f.push("estirar el plazo sale gratis"); }
      finally{ restaurarPartida(base); } return f.length?_dmal(f[0],f):_dok("dice "+Math.round(dice)+" M por semana, pasan "+Math.round(real)); }); }});
}
/* 7.9166 · revisa lo que se escribe en Chilensis: lo usan el doctor y node scripts/chilensis.js. {error:[…], faltan:[claves], iguales:[claves], tabla:{época:{momento:n}}} */
const CHIL_GARABATO=/(^|[^\p{L}])(kl|ql|qlo|kla|qla|culia[od]?[ao]?|ctm|csm|conchetumare|maraco|wea|weá|pico|hueá)(?=$|[^\p{L}])/iu;
const CHIL_CUANDO=["gana","pierde","empata","semana","semana+","semana-","cancha","cancha+","cancha-"], CHIL_FICHAS=["CLUB","RIVAL","MARC","GOL","POS","J"], CHIL_NOMBRES=/\{(J|GOL|DT|JUG|VENDIDO|FICHADO|JOVEN|GOLEADOR)\}/;
function revisarChilensis(){
  const e=[], vistas={}, tabla={flog:{},"2014":{},hoy:{}}; CHILENSIS_FRASES.forEach((x,i)=>{ const q="frase "+(i+1)+" «"+String(x&&x.t).slice(0,44)+"»"; if(!x||!x.t){ e.push(q+": sin texto"); return; }
    if(CHIL_CUANDO.indexOf(x.c)<0) e.push(q+": c no existe: "+x.c); const ep=x.e?x.e.split(" "):["flog","2014","hoy"]; ep.forEach(k=>{ if(!tabla[k]) e.push(q+": época que no existe: "+k); else if(!x.f) tabla[k][x.c]=(tabla[k][x.c]||0)+1; });
    (x.t.match(/\{(\w+)\}/g)||[]).forEach(k=>{ if(CHIL_FICHAS.indexOf(k.slice(1,-1))<0) e.push(q+": ficha que no existe: "+k); }); if(CHIL_GARABATO.test(x.t)){ if(!x.f) e.push(q+": lleva garabato y le falta f:true"); if(CHIL_NOMBRES.test(x.t)) e.push(q+": garabato junto a una persona real"); } else if(x.f) e.push(q+": dice f:true y no lleva garabato");
    if(x.t.length>200) e.push(q+": muy larga"); if(/;/.test(x.t)) e.push(q+": nadie escribe con punto y coma"); if(/\b(presidente|presidenta|el presi|la presi)\b/i.test(x.t)) e.push(q+": quien juega puede ser cualquiera: «presi», sin el ni la");
    if(typeof VOSEO_RX!=="undefined"&&VOSEO_RX.test(x.t)) e.push(q+": voseo argentino"); const k=x.t.toLowerCase().replace(/[^\p{L}]/gu,""); if(vistas[k]) e.push(q+": repetida"); vistas[k]=1; });
  const n=FRASES.neutro, c=FRASES.cl, faltan=Object.keys(n).filter(k=>c[k]==null), iguales=Object.keys(n).filter(k=>c[k]===n[k]);
  Object.keys(c).forEach(k=>{ if(n[k]==null){ return; } const f=s=>(String(s).match(/\{\w+\}|<\/?\w+/g)||[]).sort().join(); if(f(n[k])!==f(c[k])) e.push("FRASES.cl."+k+": no tiene las mismas {fichas} o etiquetas que el neutro"); });
  return {error:e,faltan:faltan,iguales:iguales,tabla:tabla,total:CHILENSIS_FRASES.length};
}
/* 7.9166 · cada cuenta escribe a su manera, siempre igual, y nadie pierde una @cuenta, un enlace ni gana un insulto (js/chilensis.js) */
function devChilensis(){
  const f=[], C=(typeof HANDLES_HINCHA!=="undefined"?HANDLES_HINCHA:[]).concat((typeof _plopHinchas==="function"?_plopHinchas():[]).map(x=>typeof x==="string"?x:(x&&x.h)||"")).filter(Boolean), T="¿También estás, hermano? Porque quiero ver a @el_diez y #VamosTodos en https://a.cl/Que ahora."; let det=[];
  [2008,2014,2026].forEach(a=>{ const e={}, salidas={}; C.forEach(c=>{ const x=chilensis(c,T,a,"bueno"), k=comoEscribeCuenta(c,a)||"normal"; e[k]=(e[k]||0)+1; salidas[x]=1; if(x!==chilensis(c,T,a,"bueno")) f.push(c+" no escribe siempre igual");
      if(x.indexOf("@el_diez")<0||x.indexOf("#VamosTodos")<0||x.indexOf("https://a.cl/Que")<0) f.push(a+": se rompió una @cuenta, #etiqueta o enlace"); if(/\b(ql|kl|culiao|wn)\b/i.test(x)) f.push(a+": le agregó un insulto a una frase limpia"); });
    if(C.length>=8&&Object.keys(e).length<3) f.push(a+": todas las cuentas escriben parecido ("+Object.keys(e).join(", ")+")"); if(a>2011&&e.fotolog) f.push(a+": alguien sigue escribiendo como en el fotolog"); det.push(a+": "+Object.keys(e).map(k=>k+" "+e[k]).join(", ")); });
  if(comoEscribe({autor:"@DeporteTotal",tipo:"prensa",texto:T,anio:2008})!==T) f.push("la prensa escribe como hincha"); if(comoEscribe({autor:"@x",tipo:"hincha",rara:true,texto:T,anio:2026})!==T) f.push("una cuenta pagada se disfrazó: se pierde la pista"); if(comoEscribe({autor:"@x",texto:T,anio:1991})!==T) f.push("en 1991 no hay redes y alguien abrevia");
  const R=revisarChilensis(); R.error.slice(0,8).forEach(x=>f.push(x)); det.push(R.total+" frases · en el modo Chilensis faltan "+R.faltan.length+" textos y "+R.iguales.length+" siguen en neutro");
  return {f:f.filter((x,i)=>f.indexOf(x)===i),det:det};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"chilensis", area:"redes", n:"Cada cuenta escribe a su manera (fotolog 2008, 2014, hoy) sin romper @cuentas ni agregar insultos", arreglo:"js/chilensis.js: CH_CORTO, CH_FOTOLOG, comoEscribeCuenta().", fn:function(){ const r=devChilensis(); return r.f.length?_dmal(r.f[0],r.f.concat(r.det)):_dok(r.det.join(" · ")); }});
}
