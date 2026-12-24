"use strict";
/* ============================================================
   FUTBOLINI · js/pulso.js (7.9165) — EL PULSO: de qué se habla, quién lo empuja y si es gente de verdad
   Pedido del autor: poder ver la conversación «como si fuera un análisis de propaganda», filtrarla, y que sirva para algo.
   - Los TEMAS salen de tu partida (puesto, deuda, precio de las entradas, a quién vendiste…), no del azar.
   - Las OLAS son un tema que explota. Algunas son gente enojada de verdad y otras las paga alguien. Se ven igual: hay que leer
     las señales. Son las del DFRLab (dfrlab.org/2017/08/28/botspot-twelve-ways-to-spot-a-bot): cuentas sin nombre, demasiados
     mensajes al día y el mismo texto repetido. Y como dicen ahí, ninguna alcanza sola: por eso una puede engañar.
   Los textos viven en js/data-pulso.js y la pantalla en js/pulso-vista.js. Solo desde 2008, igual que PLOP.
   ============================================================ */
const PULSO_DURA=3, PULSO_CADA=3;
function pulsoDe(){ if(!E.pulso) E.pulso={hist:[],ola:null,ult:-9,vistas:[],enc:null,car:[]}; return E.pulso; }
function pulsoHay(){ return typeof redesDisponibles==="function"&&redesDisponibles(); }
/* un hincha tuyo cualquiera, sin los trolls ni los rivales */
function _pulHincha(){ return elige(_plopHinchas()); }
function pulsoTema(id){ return PULSO_TEMAS.find(t=>t.id===id)||PULSO_TEMAS[0]; }
/* lo que pasó hace poco y la gente todavía comenta (lo llama redesReaccion) */
function pulsoHecho(tipo,d){ if(!E||(tipo!=="ficha"&&tipo!=="venta")||!d||!d.n) return; pulsoDe()[tipo]={n:d.n,i:E.idx||0,a:E.anio}; }
function _pulReciente(k,sem){ const h=pulsoDe()[k]; return h&&h.a===E.anio&&(E.idx||0)-h.i<=sem?h:null; }
function _pulUltimos(n){ const c=E.calendario||[], r=[]; for(let i=Math.min((E.idx||0),c.length)-1;i>=0&&r.length<n;i--){ const p=c[i]; if(p&&p.jugado&&!p.amistoso&&p.gf!=null) r.push(p); } return r; }
/* las fichas de los textos. Un dato que no existe deja fuera la frase */
function pulsoFichas(){
  const pl=(E.plantel||[]).filter(j=>j&&!j.vendido&&!j.cedido), px=proximoPartido();
  const jug=pl.slice().sort((a,b)=>(b.goles||0)*6+(b.nivel||0)-((a.goles||0)*6+(a.nivel||0)))[0], cab=pl.filter(j=>(j.edad||30)<=20).sort((a,b)=>(b.partidos||0)*3+(b.nivel||0)-((a.partidos||0)*3+(a.nivel||0)))[0];
  const v=_pulReciente("venta",5), f=_pulReciente("ficha",6);
  return {CLUB:E.clubNombre,RIVAL:px?px.rivalNombre:null,POS:(E.temporada&&E.temporada.pj>2)?posicionEnTabla():null,JUG:jug?jug.n:null,JOVEN:cab?cab.n:null,VENDIDO:v?v.n:null,FICHADO:f?f.n:null,DT:E.dt||null,DEUDA:E.deuda>0?plata(E.deuda):null};
}
function pulsoTexto(t,F){ F=F||pulsoFichas(); let ok=true; const s=String(t).replace(/\{([A-Z]+)\}/g,(m,k)=>{ if(F[k]==null) ok=false; return F[k]; }).replace(/\b([Dd])e el /g,"$1el ").replace(/\ba el /g,"al "); return ok?s:null; }
/* cuánto pesa y con qué ánimo se habla de cada tema: vol (0 o más) y animo (-100 a 100). Todo sale de la partida */
function pulsoPesos(){
  const u=_pulUltimos(5), pts=u.reduce((s,p)=>s+(p.gf>p.gc?3:(p.gf===p.gc?1:0)),0), forma=u.length?(pts/(3*u.length)-0.45)*160:0, ult=u[0], px=proximoPartido(), g=k=>(E.grupos[k]&&E.grupos[k].aprob)||0;
  const F=pulsoFichas(), jug=(E.plantel||[]).find(j=>j.n===F.JUG)||{}, cab=(E.plantel||[]).find(j=>j.n===F.JOVEN), sin=(E.temporada&&E.temporada.sinGanar)||0, planilla=(typeof planillaAnual==="function"&&planillaAnual())||Math.max(1,E.deuda||1);
  const ratio=(typeof precioPromedioRatio==="function")?precioPromedioRatio():1, venta=_pulReciente("venta",5), ficha=_pulReciente("ficha",6), aprieta=clamp((E.deuda||0)/planilla,0,3), cl=p=>!!(p&&typeof esClasico==="function"&&esClasico(p));
  const T={
    equipo:[30+Math.abs(forma)*0.12,forma], tecnico:[7+sin*6+(forma>50?6:0),forma*0.9-sin*9],
    jugador:[8+(jug.goles||0)*1.6,(jug.goles||0)>2?55:((jug.forma||68)-62)*2.2], fichajes:[4+(venta?16:0)+(ficha?11:0),(ficha?35:0)-(venta?55:0)],
    entradas:[3+Math.abs(ratio-1)*45,(1-ratio)*170], plata:[3+aprieta*6+(E.plata<0?14:0)+(E.flags.sueldosAtrasados?14:0),(E.plata<0?-60:0)+30-aprieta*34],
    arbitro:[3+(ult&&ult.rojas?9:0)+(ult&&ult.gf<ult.gc&&ult.gc-ult.gf===1?6:0),-35], cantera:[cab?4+Math.min(8,(cab.partidos||0)):2,cab&&cab.partidos>2?48:-22],
    estadio:[2+(E.flags.galeriaCastigo>0?18:0)+(E.barra&&E.barra.roto?9:0),E.flags.galeriaCastigo>0?-70:-10], clasico:[cl(px)?26:(cl(ult)?16:0),cl(px)?40:(ult&&ult.gf>ult.gc?85:-80)],
    dirigencia:[4+Math.max(0,-g("socios"))*0.18+Math.max(0,-g("hinchada"))*0.14,(g("socios")+g("hinchada"))*0.6], tuvida:[1+Math.max(0,40-((E.rep&&E.rep.publica)||50))*0.5+(E.flags.desfalco?8:0),((E.rep&&E.rep.publica)||50)*2-100]
  };
  const S=pulsoDe(), o=S.ola; if(o){ T[o.tema][0]+=o.fuerza; T[o.tema][1]=clamp((T[o.tema][1]+(o.mala?-90:40))/2,-100,100); }
  if(S.enc&&T[S.enc.tema]) { T[S.enc.tema][1]+=32; T[S.enc.tema][0]+=5; }
  return T;
}
/* la foto de la semana: {total, temas:[{id,pct,animo,dif}], quien:{gente,prensa,rival,raras}} */
function pulsoFoto(){
  const T=pulsoPesos(), S=pulsoDe(), sum=Object.keys(T).reduce((s,k)=>s+Math.max(0,T[k][0]),0)||1, antes=S.hist.length?S.hist[S.hist.length-1].t:null;
  const temas=Object.keys(T).map(k=>{ const pct=Math.round(Math.max(0,T[k][0])*100/sum); return {id:k,pct:pct,animo:Math.round(clamp(T[k][1],-100,100)),dif:antes?pct-(antes[k]||0):0}; }).filter(x=>x.pct>=2).sort((a,b)=>b.pct-a.pct);
  const o=S.ola, raras=Math.round((o?(o.sen.nuevas+o.sen.anon+o.sen.igual)/3*o.fuerza/sum:0)+3+(S.enc?6:0)), prensa=clamp(12+Math.round((E.ind.prestigio||50)/12),8,24), rival=temas.some(t=>t.id==="clasico")?14:7;
  return {total:Math.round((E.seguidores||1000)*(0.05+sum/1400)),temas:temas,quien:{gente:100-prensa-rival-raras,prensa:prensa,rival:rival,raras:raras}};
}
function pulsoAnimo(a){ return a>=20?["A favor","bien"]:(a<=-20?["En contra","mal"]:["Dividido","mitad"]); }
/* ---------- cada semana ---------- */
const PULSO_SI={ siempre:()=>true, mal:()=>{ const u=_pulUltimos(5); return u.length>=3&&u.filter(p=>p.gf>p.gc).length<=1; }, deuda:()=>E.deuda>0&&(E.plata<0||E.deuda>(typeof planillaAnual==="function"?planillaAnual()*0.4:0)),
  caro:()=>precioPromedioRatio()>1.12, venta:()=>!!_pulReciente("venta",5), local:()=>{ const u=_pulUltimos(1)[0]; return !!(u&&u.local); }, joven:()=>!!pulsoFichas().JOVEN, imagen:()=>((E.rep&&E.rep.publica)||50)<48 };
function _pulSenales(pagada){
  const s={}, id=PULSO_SENALES.map(x=>x.id), engana=Math.random()<0.65?elige(id):null;   /* una puede engañar: las otras tres mandan */
  PULSO_SENALES.forEach(x=>{ const r=x.id===engana?x.duda:(pagada?x.pag:x.real); s[x.id]=ri(r[0],r[1]); }); return s;
}
function pulsoNuevaOla(id,pagada){
  const S=pulsoDe(), F=pulsoFichas(), L=PULSO_OLAS.filter(o=>id?o.id===id:(S.vistas.indexOf(o.id)<0&&PULSO_SI[o.si]()&&pulsoTexto(o.t,F)&&pulsoTexto(o.d,F)&&pulsoTexto(o.gente[0],F))); if(!L.length){ if(!id) S.vistas=[]; return null; }
  const o=elige(L), pag=pagada==null?Math.random()<0.48:!!pagada, tx=(pag?o.pagada:o.gente).map(t=>pulsoTexto(t,F)).filter(Boolean);
  S.vistas.push(o.id); if(S.vistas.length>6) S.vistas.shift(); S.ult=E.idx||0;
  S.ola={id:o.id,tema:o.tema,mala:!!o.mala,t:pulsoTexto(o.t,F)||o.t,d:pulsoTexto(o.d,F)||o.d,pag:pag,fuerza:ri(16,30),sem:0,sen:_pulSenales(pag),tx:tx,sabe:false,i:E.idx||0,a:E.anio};
  _pulPublicaOla(pag?3:2); notificar({t:"Se armó: "+S.ola.t,tipo:"neutro",d:S.ola.d+" Está en PLOP, en El pulso.",bandeja:false}); return S.ola;
}
function _pulPublicaOla(n){
  const o=pulsoDe().ola; if(!o) return; const L=o.tx.slice(); let c=0;
  while(L.length&&c<n){ const t=L.splice((Math.random()*L.length)|0,1)[0], h=o.pag?elige(["@juan","@sofi","@hincha","@real","@carlos","@vale"])+ri(10294,98765):_pulHincha(); postProc(h,"hincha",t,o.mala?"malo":"neutro",{tema:o.tema,ola:o.id,rara:o.pag,likes:o.pag?ri(300,2600):ri(8,500)}); c++; }
}
/* dos o tres mensajes sobre lo que de verdad pasa (los resultados ya tienen los suyos) */
function pulsoPublicar(n){
  const F=pulsoFichas(), S=pulsoDe(); S.dichas=S.dichas||[]; let L=pulsoFoto().temas.filter(t=>t.id!=="equipo"||Math.random()<0.4); let c=0, g=0;
  while(L.length&&c<n&&g++<20){
    let r=Math.random()*L.reduce((s,t)=>s+t.pct,0), x=L[0]; for(const t of L){ r-=t.pct; if(r<=0){ x=t; break; } } L=L.filter(t=>t!==x);
    const T=pulsoTema(x.id), pren=Math.random()<0.22, bien=Math.random()*200-100<x.animo, tx=(pren?T.prensa:(bien?T.bien:T.mal)).filter(t=>S.dichas.indexOf(t)<0).map(t=>[t,pulsoTexto(t,F)]).filter(t=>t[1]); if(!tx.length) continue;
    const t=elige(tx); S.dichas.push(t[0]); if(S.dichas.length>40) S.dichas.shift();
    postProc(pren?cuentaPrensa().h:_pulHincha(),pren?"prensa":"hincha",t[1],pren?"neutro":(bien?"bueno":"malo"),{tema:x.id}); c++;
  }
  return c;
}
function pulsoSemana(){
  if(!E||!pulsoHay()) return; const S=pulsoDe(), foto=pulsoFoto(), t={}; foto.temas.forEach(x=>{ t[x.id]=x.pct; }); S.hist.push({i:E.idx||0,t:t}); if(S.hist.length>8) S.hist.shift();
  if(!E._bulkSim) pulsoPublicar(3);
  const o=S.ola;
  if(o){ o.sem++; if(o.pide){ o.pide=false; o.sabe=true; notificar({t:"Llegó lo que averiguaste",tipo:"neutro",d:o.pag?"«"+o.t+"» la paga "+pulsoQuien(o)+".":"«"+o.t+"» es gente de verdad. Con nombre, apellido y carnet de socio.",bandeja:false}); }
    if(o.mala){ if(!o.pag) aplicarEfectos({hinchada:-1}); else aplicarRep({publica:-1}); }
    o.fuerza*=o.pag?0.85:0.72; if(o.sem>=PULSO_DURA+(o.sabe?1:0)) pulsoCierraOla(o.mala?(o.pag?"Se apagó cuando dejaron de pagarla.":"Se apagó sola. Los que la escribieron no se olvidaron."):"Ya nadie habla de eso."); else if(!E._bulkSim) _pulPublicaOla(1); }
  else if((E.idx||0)-S.ult>=PULSO_CADA&&Math.random()<0.4) pulsoNuevaOla();
  if(S.ult>(E.idx||0)) S.ult=-9;   /* temporada nueva: el calendario vuelve a cero */
  if(S.enc){ S.enc.quedan--; if(Math.random()<0.13) pulsoFiltran(); else if(S.enc.quedan<=0) S.enc=null; }
}
function pulsoQuien(o){ const x=PULSO_OLAS.find(q=>q.id===o.id); return x?x.quien:"alguien"; }
function pulsoCierraOla(txt){ const S=pulsoDe(), o=S.ola; if(!o) return; S.ola=null; S.fin={t:o.t,txt:txt,pag:o.pag,i:E.idx||0}; }
/* ---------- lo que puedes hacer con una ola ---------- */
function pulsoCosto(k){ const inf=(typeof inflacionEra==="function")?inflacionEra():1; return Math.max(0.1,Math.round((k==="averiguar"?0.9:4.5)*inf*10)/10); }
function pulsoOpciones(){
  const o=pulsoDe().ola; if(!o) return [];
  if(o.sabe&&o.pag) return [["pruebas","Mostrar las pruebas","Sales con los datos en la mano."],["guardar","Guardar la carpeta","El que la pagó te va a deber una. Así se maneja esto."],["pasar","Dejarla pasar",""]];
  const L=[["frente","Dar la cara","Contestas tú, sin libreto."],["acusar","Decir que es pagada",o.sabe?"Ya sabes que no lo es.":"Si te equivocas, es gente tuya a la que trataste de máquina."]];
  if(!o.sabe&&!o.pide) L.push(["averiguar","Averiguar primero",E.staff&&E.staff.cm?"Tu Community Manager lo revisa ahora.":"Se demora hasta el próximo partido."]);
  L.push(["pasar","Dejarla pasar",""]); return L;
}
function pulsoResponder(op){
  const S=pulsoDe(), o=S.ola; if(!o||!pulsoOpciones().some(x=>x[0]===op)) return null; let txt="", tono="mitad"; const club=handleClub();
  if(op==="averiguar"){
    const c=pulsoCosto("averiguar"); if(E.plata<c) return {txt:"No te alcanza la caja.",tono:"mal"}; aplicarEfectos({plata:-c});
    if(E.staff&&E.staff.cm){ o.sabe=true; return {txt:o.pag?"La paga "+pulsoQuien(o)+". Hay facturas.":"Es gente de verdad. Con nombre, apellido y carnet de socio.",tono:o.pag?"mal":"bien"}; }
    o.pide=true; return {txt:"Alguien está revisando cuenta por cuenta. Vas a saber después del partido.",tono:"mitad"};
  }
  if(op==="frente"){
    if(o.pag){ aplicarRep({publica:-2}); o.fuerza*=1.35; o.sem=Math.max(0,o.sem-1); txt="Les contestaste a cuarenta cuentas que no existen. Ahora sí es tema."; tono="mal"; postProc(club,"club","Escuchamos a la gente y vamos a responder cada duda.","neutro",{tema:o.tema}); if(o.freno){ pulsoCierraOla("Contestaste dos veces lo mismo y se cansaron todos."); } o.freno=true; return {txt:txt,tono:tono}; }
    aplicarEfectos({hinchada:o.mala?3:1}); aplicarRep({credibilidad:3}); aplicarGrupos({socios:3,hinchada:3}); txt="No arreglaste el problema. Pero contestaste, y eso no lo hace nadie."; tono="bien"; postProc(_pulHincha(),"hincha","no me convenció, pero al menos salió a hablar","bueno",{tema:o.tema});
  } else if(op==="acusar"){
    if(o.pag){ const cree=Math.random()<0.6; aplicarRep({credibilidad:cree?2:-1}); txt=cree?"Le achuntaste, y te creyeron. Al otro día las cuentas ya no estaban.":"Tenías razón, pero sin pruebas sonó a excusa."; tono=cree?"bien":"mitad"; }
    else { aplicarEfectos({hinchada:-4}); aplicarRep({credibilidad:-6}); aplicarGrupos({hinchada:-6,socios:-5}); txt="Era gente de verdad. Trataste de máquina al que paga la cuota."; tono="mal"; const L=PULSO_BOT_TU_ABUELA.slice(); for(let i=0;i<2;i++) postProc(_pulHincha(),"hincha",L.splice((Math.random()*L.length)|0,1)[0],"malo",{tema:o.tema,likes:ri(1800,9000)}); }
  } else if(op==="pruebas"){ aplicarRep({credibilidad:6,publica:3}); aplicarGrupos({prensa:5}); txt="Mostraste las cuentas, las horas y la factura. La pagaba "+pulsoQuien(o)+"."; tono="bien"; postProc(cuentaPrensa().h,"prensa","Los mensajes contra "+E.clubNombre+" salían de la misma oficina. El club mostró los datos.","bueno",{tema:o.tema}); }
  else if(op==="guardar"){ aplicarEfectos({capital:5,riesgo:4}); aplicarRep({credibilidad:-1}); S.car.push({t:o.t,quien:pulsoQuien(o),a:E.anio}); if(S.car.length>6) S.car.shift(); txt="Llamaste a "+pulsoQuien(o)+". Hablaron del clima. Los dos entendieron."; }
  else if(op==="pasar"){ if(!o.pag&&o.mala){ aplicarEfectos({hinchada:-1}); aplicarGrupos({socios:-2}); } txt=o.pag?"Sin nadie que contestara, se apagó en dos días.":(o.mala?"La gente anotó que no dijiste nada.":"La dejaste correr."); tono=o.pag?"bien":"mitad"; }
  pulsoCierraOla(txt); return {txt:txt,tono:tono};
}
/* ---------- encargar una tú ---------- */
function pulsoEncargar(id){
  const S=pulsoDe(), x=PULSO_ENCARGOS.find(q=>q.id===id), c=pulsoCosto("encargo"); if(!x||S.enc) return null; if(E.plata<c) return {txt:"No te alcanza la caja.",tono:"mal"};
  aplicarEfectos(Object.assign({plata:-c,riesgo:3},x.ef)); aplicarRep(x.rep); S.enc={id:id,tema:x.tema,quedan:3}; for(let i=0;i<2;i++) postProc(elige(["@andrea","@pedro","@familia","@hinchareal"])+ri(20311,98431),"hincha",x.post+(i?" 👏":""),"bueno",{tema:x.tema,rara:true,likes:ri(400,2100)});
  return {txt:"Cuarenta cuentas nuevas, todas de acuerdo contigo. Dura tres partidos, si nadie la encuentra.",tono:"mitad"};
}
function pulsoFiltran(){
  const S=pulsoDe(); if(!S.enc) return; S.enc=null; aplicarRep({credibilidad:-9,publica:-6}); aplicarGrupos({prensa:-7,hinchada:-5,socios:-6}); aplicarEfectos({hinchada:-3,riesgo:6});
  postProc(cuentaPrensa().h,"prensa","La factura dice «servicios digitales». Eran cuentas falsas pagadas por "+E.clubNombre+".","malo",{tema:"dirigencia"});
  notificar({t:"Se filtró la factura",tipo:"malo",d:"Alguien fotografió la cuenta de las cuentas falsas. En Chile no es delito. Igual se paga."});
}
/* ---------- el filtro del muro ---------- */
let PULSO_FILTRO={quien:"",animo:"",tema:""};
function pulsoTemaDe(t){ if(t.tema) return t.tema; const q=(typeof plopTema==="function")?plopTema(t.texto):null; return ({arbitro:"arbitro",refuerzo:"fichajes",despedida:"fichajes",clasico:"clasico",entradas:"entradas",directiva:"dirigencia",cantera:"cantera",violencia:"estadio",triunfo:"equipo",derrota:"equipo"})[q]||(t.postPartido?"equipo":""); }
function pulsoPasa(t){
  const f=PULSO_FILTRO; if(f.quien==="raras"&&!pulsoSospechosa(t)) return false; if(f.quien==="gente"&&t.tipo!=="hincha") return false; if(f.quien==="prensa"&&t.tipo!=="prensa") return false; if(f.quien==="rival"&&t.tipo!=="rival") return false;
  if(f.animo&&t.tono!==f.animo) return false; return !f.tema||pulsoTemaDe(t)===f.tema;
}
/* una cuenta que huele raro: un nombre cualquiera con cinco números. Es una pista, no una prueba */
function pulsoSospechosa(t){ return /\d{5}$/.test(String(t.autor||"")); }
function pulsoFiltrando(){ return !!(PULSO_FILTRO.quien||PULSO_FILTRO.animo||PULSO_FILTRO.tema); }
