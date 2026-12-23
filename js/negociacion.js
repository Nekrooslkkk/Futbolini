"use strict";
/* ============================================================
   FUTBOLINI · negociacion.js — 7.9159
   La mesa: comprar y vender jugadores conversando de verdad.
   Antes eran dos deslizadores contra un número escondido (siempre el 90 % de lo pedido). Ahora hay un club que tiene un piso según su
   situación, un jugador que quiere cosas y un representante que cobra; la paciencia se acaba y lo que firmas se paga después.

   Motor (sin pantalla, lo prueba el doctor):
   · mesaCompra(j) / mesaVenta(of,j) → la mesa. Se guarda en la partida: cerrar y volver a abrir NO la reinicia.
   · mesaOfertar(m,j,of) → una ronda de compra · mesaPedir(m,j,of,ped) → una ronda de venta.
   · mesaJugador(j,of) → si firma, y si no, por qué y con cuánto sueldo firmaría.
   · Lo firmado: E.cuotasPend (lo que debes y te deben), j.futura (el % que se lleva el club de origen), E.futurasMias (tu %), j.promesaRol.
   Los textos están en MESA_VOZ: {P} precio, {S} sueldo, {C} comisión, {O} otro club.
   ============================================================ */
const MESA_PAGO={
  contado:{n:"Al contado",     d:"Todo hoy."},
  cuotas: {n:"2 cuotas",       d:"La mitad hoy, la otra mitad en 20 semanas."},
  futura: {n:"+20 % futuro",   d:"Todo hoy, y el club de origen se lleva el 20 % cuando se venda de nuevo."}
};
const MESA_ROL={titular:"Titular", promesa:"Promesa", suplente:"Rotación"};
const MESA_CUOTA_SEM=20, MESA_FUTURA=0.2, MESA_FRIO=8, MESA_VIVE=5;
const MESA_VOZ={
  abre_figura:["Es de los que nos sostienen. Por menos de {P} no levanto el teléfono.","Si lo vendo barato, a mí me echan. {P}."],
  abre_titular:["Juega todos los domingos. {P} y conversamos.","No está en venta, pero todo tiene precio: {P}."],
  abre_suplente:["Acá está jugando poco. {P} y se lo llevan.","Le haría bien cambiar de aire. {P}."],
  abre_rival:["A ustedes les cuesta más, y saben por qué. {P}.","Mi gente no me perdona vendérselo a ustedes. {P}."],
  baja:["Bajo a {P}. No me hagas sudar.","{P}. Mañana puede subir.","Ya, {P}. Más abajo tengo que explicarlo arriba.","{P} y me estoy portando bien."],
  poco:["Te acercaste. {P}.","Ahí sí nos vamos entendiendo. {P}."],
  igual:["Esa ya me la dijiste.","Repetir el número no es negociar.","Si vienes con lo mismo, cuelgo."],
  insulto:["¿Con eso? Me estás haciendo perder el día.","Con esa plata no compras ni los botines.","Me ofendes a mí y al jugador."],
  acepta:["Hecho. Manden los papeles.","Trato. Cuídenlo.","Cerrado. Y no lo comenten hasta mañana."],
  rota:["Se acabó. No llames más por él.","Hasta aquí llegamos. Suerte."],
  otro:["Me llamó {O} por él. Ahora son {P}.","{O} también lo quiere. {P}, y apúrate."],
  contado:["Si es al contado, conversamos otra cosa.","Las cuotas no me sirven. Plata hoy."],
  jug_si:["Por mí, firmo.","Me gusta la idea. Vamos.","Listo. ¿Cuándo entreno?"],
  jug_sueldo:["Por {S} al año me cambio. Por menos, me quedo.","Tengo familia. {S}.","Ese sueldo ya lo gano. {S}."],
  jug_rol:["No me voy a ir a mirar partidos.","Quiero jugar. Si es para la banca, no."],
  jug_baja:["Bajar de categoría pesa. {S} y titular, o no.","No está en mis planes bajar. Convénceme: {S}."],
  jug_rival:["Cruzarme de vereda es serio. Me van a gritar en la calle. {S}."],
  jug_corto:["A mi edad un año no es nada. Quiero dos firmados."],
  jug_largo:["Tantos años no. Quiero poder irme si me va bien."],
  jug_no:["No es la plata. Hoy no me muevo de acá.","Gracias, pero no."],
  rep:["Lo mío son {C}. Eso no se conversa.","{C} y el cabro firma hoy."],
  rep_rebaja:["Ya, {C}. Pero me debes una."],
  rep_no:["No. {C}, como siempre."],
  comp_abre:["Ponemos {P}. Es una buena oferta.","{P}. Lo venimos mirando hace meses."],
  comp_sube:["Subo a {P}. No me pidas la luna.","{P}. Un poco más y me retan a mí.","Te mejoro: {P}."],
  comp_tope:["{P} es todo lo que hay.","Hasta {P} llego. Tú sabrás."],
  comp_insulto:["¿Cuánto? Con eso compro a dos.","No, amigo. Así no."],
  comp_igual:["Sigues en lo mismo. Yo también: {P}."],
  comp_acepta:["Hecho. Lo inscribimos esta semana.","Trato. Que venga con los botines."],
  comp_rota:["Quédatelo. Buscamos a otro."]
};
function _mv(clave,m,datos){
  const L=MESA_VOZ[clave]||[""]; m._v=(m._v||0)+1;
  let t=L[(semilla(clave+(m.n||""))+m._v)%L.length]; const d=datos||{};
  Object.keys(d).forEach(k=>{ t=t.split("{"+k+"}").join(d[k]); });
  return t;
}
/* plata redonda para conversar: nadie ofrece 1.237,4 */
function _mRed(x){ x=Math.max(0,x); const p=x>=1000?10:(x>=200?5:(x>=40?1:(x>=5?0.5:0.1))); return Math.round(Math.round(x/p)*p*10)/10; }

/* ---------- la situación del club que vende ---------- */
/* 0 = tranquilo de caja, 1 = apretado (deuda contra plata, de los datos aproximados del juego) */
function mesaApuro(clubId){
  let c=null; try{ c=(datosEra(E.eraBase).caja||{})[clubId]; }catch(e){}
  if(!c) return 0.45;
  return clamp(0.5+(c.deuda-c.plata)/Math.max(60,c.deuda+c.plata)*0.5,0,1);
}
/* qué tan importante es allá: figura, titular o suplente */
function mesaPeso(j){
  const sq=((E.cpu&&E.cpu.sq&&E.cpu.sq[j.clubId])||[]).filter(x=>x&&!x.vendido).slice().sort((a,b)=>b.nivel-a.nivel);
  const i=sq.findIndex(x=>x.n===j.n); if(i<0) return "titular";
  return i<3?"figura":(i<13?"titular":"suplente");
}
function _mesaViva(m){ return !!m && m.anio===E.anio && (m.rota!=null?(E.idx-m.rota)<MESA_FRIO:(E.idx-m.idx)<MESA_VIVE); }
function mesaCompra(j){
  if(!E.mesas||typeof E.mesas!=="object"||Array.isArray(E.mesas)) E.mesas={};
  Object.keys(E.mesas).forEach(k=>{ if(!_mesaViva(E.mesas[k])) delete E.mesas[k]; });
  if(E.mesas[j.n]) return E.mesas[j.n];
  const rr=azarFijo(semilla("mesa|"+j.n+"|"+E.club+"|"+E.anio+"|"+E.idx));
  const peso=mesaPeso(j), apuro=mesaApuro(j.clubId), rival=!!(j.clubId&&esClasico({rivalId:j.clubId}));
  const f=clamp(0.86+({figura:0.12,titular:0.02,suplente:-0.1}[peso])-(apuro-0.5)*0.16+(rival?0.16:0)+(rr()-0.5)*0.08,0.68,1.25);
  const piso=j.precio*f, pide=_mRed(Math.max(j.precio,piso*1.06));
  const m={n:j.n, club:j.club, anio:E.anio, idx:E.idx, base:j.precio, piso:piso, pide:pide, abre:pide, ronda:0, paciencia:rival?3:4, tope:rival?3:4, peso:peso, apuro:apuro, rival:rival, valor:0, hist:[], sem:Math.floor(rr()*1e6)};
  m.vozClub=_mv(rival?"abre_rival":"abre_"+peso,m,{P:plata(pide)});
  E.mesas[j.n]=m; return m;
}
/* cuánto vale tu oferta PARA ELLOS según cómo pagas */
function mesaFactorPago(m,j,pago){
  if(pago==="cuotas") return 0.96-0.18*m.apuro;
  if(pago==="futura") return 1+clamp((j.edad<=23?0.05:0.01)+Math.max(0,(j.proy||j.nivel)-j.nivel)*0.007,0.01,0.18);
  return 1;
}
function mesaAnios(j,n){
  if((j.edad||25)>=31) return n>=2?6:-12;
  if((j.edad||25)<=23&&(j.proy||0)>=(j.nivel||0)+6) return n>=4?-10:(n<=2?4:0);
  return n>=3?3:0;
}
/* el jugador: firma o dice qué le falta. sueldo = con cuánto firmaría manteniendo lo demás (null: ni con plata) */
function mesaJugador(j,of){
  const extra=mesaAnios(j,of.anios||2), v=interesJugador(j,of)+extra;
  if(v>=0) return {ok:true,v:v,por:"si",sueldo:of.sueldo};
  const sin=interesJugador(j,Object.assign({},of,{sueldo:j.pidesueldo}))+extra;   /* sin el tira y afloja del sueldo */
  /* lo que dice que firma, lo firma: se prueba el número antes de decirlo (al redondear podía quedar corto) */
  let sueldo=null;
  if(sin>=-30) for(let k=0,s=j.pidesueldo*(1+Math.max(0,-sin)/45);k<8&&sueldo==null;k++,s=s*1.03+0.05){ const q=_mRed(s); if(interesJugador(j,Object.assign({},of,{sueldo:q}))+extra>=0) sueldo=q; }
  let por="sueldo";
  if(extra<0) por=(j.edad||25)>=31?"corto":"largo";
  else if(of.rol==="suplente"&&sin+22>=0) por="rol";
  else if(bajaDeDivision(j)) por=sueldo==null?"no":"baja";
  else if(j.clubId&&esClasico({rivalId:j.clubId})) por=sueldo==null?"no":"rival";
  else if(sueldo==null) por="no";
  return {ok:false,v:v,por:por,sueldo:sueldo};
}
/* una ronda. of:{precio,pago,sueldo,anios,rol}. Devuelve {club,jug,cierra,rota,otro} y deja la mesa al día */
function mesaOfertar(m,j,of){
  if(m.rota!=null) return {rota:true};
  m.ronda++; m.idx=E.idx;
  const rr=azarFijo(semilla("ronda|"+m.sem+"|"+m.ronda)), valor=of.precio*mesaFactorPago(m,j,of.pago), antes=m.valor, r={club:false,jug:false,cierra:false,rota:false,otro:null};
  const P=()=>({P:plata(m.pide)});
  if(m.okClub&&valor>=m.okClub*0.995){ r.club=true; }
  else if(valor>=m.pide*0.995||(valor>=m.piso&&m.pide-valor<=m.pide*0.03)){ r.club=true; m.okClub=valor; m.vozClub=_mv("acepta",m); }
  else if(valor<m.piso*0.6){ m.paciencia-=2; m.pide=_mRed(m.pide*1.03); m.vozClub=_mv("insulto",m); }
  else {
    m.okClub=0; const mejora=antes?(valor-antes)/m.base:clamp(valor/m.pide-0.6,0,0.4)*0.4;
    if(antes&&mejora<0.01){ m.paciencia--; m.vozClub=_mv("igual",m); }
    else {
      const meta=Math.max(m.piso,valor); m.pide=_mRed(Math.max(m.piso,m.pide-(m.pide-meta)*clamp(0.24+mejora*4,0.24,0.62)));
      if(m.ronda>=5) m.paciencia--;
      m.vozClub=_mv(m.pide-valor<m.pide*0.12?"poco":"baja",m,P());
    }
    if(of.pago==="cuotas"&&m.apuro>0.6&&!m._dijo){ m._dijo=1; m.vozClub=_mv("contado",m); }
    /* otro club mete la mano: pasa una vez, y más con los buenos */
    if(!m.otro&&m.ronda>=2&&m.paciencia>0&&rr()<0.1+Math.max(0,(j.nivel||60)-70)*0.008){
      const c=clubCompradorDe(rr); if(c&&c.n!==j.club&&c.n!==E.clubNombre){ m.otro=c.n; m.piso=Math.max(m.piso*1.06,valor*1.02); m.pide=_mRed(Math.max(m.pide*1.05,m.piso*1.03)); m.vozClub=_mv("otro",m,{O:c.n,P:plata(m.pide)}); r.otro=c.n; }
    }
  }
  m.valor=Math.max(antes,valor);
  const jg=mesaJugador(j,of); r.jug=jg.ok; m.pideSueldo=jg.sueldo; m.vozJug=_mv("jug_"+jg.por,m,{S:plata(jg.sueldo||j.pidesueldo)}); m.porJug=jg.por;
  if(!jg.ok&&r.club&&m.ronda>=4) m.paciencia--;
  m.hist.push({p:of.precio,pago:of.pago,s:of.sueldo,pide:r.club?null:m.pide}); if(m.hist.length>6) m.hist.shift();
  if(!r.club&&m.paciencia<=0){ m.rota=E.idx; m.vozClub=_mv("rota",m); r.rota=true; }
  r.cierra=r.club&&r.jug;
  return r;
}
/* lo que sale de la caja HOY con esa oferta */
function mesaHoy(of,comision){ return Math.round(((of.pago==="cuotas"?of.precio/2:of.precio)+(comision||0))*10)/10; }

/* ---------- vender ---------- */
function mesaVenta(of,j){
  if(of.mesa) return of.mesa;
  const rr=azarFijo(semilla("vende|"+of.id+"|"+of.jid+"|"+E.anio));
  const fig=esReferente(j)?0.08:0, joven=(j.edad||25)<=23?0.08:0;
  const m={n:j.n, ofrece:of.monto, abre:of.monto, tope:of.pagaClausula?of.monto:of.monto*(1.06+rr()*0.34+fig+joven), ronda:0, paciencia:3, max:3, sem:Math.floor(rr()*1e6), antes:0};
  m.voz=_mv("comp_abre",m,{P:plata(of.monto)}); of.mesa=m; return m;
}
function mesaFactorCobro(pago){ return pago==="cuotas"?1.1:(pago==="futura"?0.94:1); }   /* a plazo pueden estirarse; si te guardas un 20 %, pagan menos */
function mesaPedir(m,j,of,ped){
  if(m.rota) return {rota:true};
  m.ronda++; const f=mesaFactorCobro(ped.pago), tope=m.tope*f, r={cierra:false,rota:false};
  if(ped.precio<=m.ofrece*f*1.02||(ped.precio<=tope&&ped.precio-m.ofrece*f<=m.ofrece*0.05)){ r.cierra=true; m.voz=_mv("comp_acepta",m); m.final=ped.precio; m.pago=ped.pago; return r; }
  if(ped.precio>tope*1.5){ m.paciencia-=2; m.voz=_mv("comp_insulto",m); }
  else {
    const baja=m.antes?m.antes-ped.precio:m.ofrece*0.05, k=clamp(0.3+Math.max(0,baja)/Math.max(1,m.ofrece)*3,0.2,0.65), nuevo=_mRed(Math.min(m.tope,m.ofrece+(Math.min(m.tope,ped.precio/f)-m.ofrece)*k));
    if(m.antes&&baja<=0){ m.paciencia--; m.voz=_mv("comp_igual",m,{P:plata(_mRed(m.ofrece*f))}); }
    else { m.ofrece=Math.max(m.ofrece,nuevo); if(m.ronda>=4) m.paciencia--; m.voz=_mv(m.tope-m.ofrece<m.tope*0.03?"comp_tope":"comp_sube",m,{P:plata(_mRed(m.ofrece*f))}); }
  }
  m.antes=ped.precio;
  if(m.paciencia<=0){ m.rota=1; m.voz=_mv("comp_rota",m); r.rota=true; }
  return r;
}

/* ---------- lo que se firma, se paga ---------- */
function _enSemanas(n){ const L=Math.max(20,(E.calendario||[]).length), i=(E.idx||0)+n; return i<L?{anio:E.anio,idx:i}:{anio:E.anio+1,idx:Math.min(L-1,i-L)}; }
function _yaToca(x){ return E.anio>x.anio||(E.anio===x.anio&&(E.idx||0)>=x.idx); }
/* una venta entra por acá: descuenta el % del club de origen y separa las cuotas. Devuelve lo que entró hoy */
function cobrarVenta(j,monto,pago,comprador){
  let entra=monto;
  if(j.futura&&j.futura.pct){ const c=Math.round(monto*j.futura.pct*10)/10; entra-=c;
    notificar({t:j.futura.club+" cobra su parte",tipo:"neutro",bandeja:false,d:"Cuando compraste a "+j.n+" firmaste el "+Math.round(j.futura.pct*100)+" % de la próxima venta: "+plata(c)+" se van a "+j.futura.club+"."}); }
  if(pago==="cuotas"){ const mitad=Math.round(entra/2*10)/10; E.cuotasPend=(E.cuotasPend||[]).concat([Object.assign({mio:true,club:comprador||"el comprador",n:j.n,monto:mitad},_enSemanas(MESA_CUOTA_SEM))]); entra-=mitad; }
  if(pago==="futura") E.futurasMias=(E.futurasMias||[]).concat([{n:j.n,club:comprador||"el comprador",pct:MESA_FUTURA,valor:j.valor,edad:j.edad,proy:j.proy||j.nivel,nivel:j.nivel,anio:E.anio}]);
  entra=Math.round(entra*10)/10; E.plata+=entra; return entra;
}
function anotarCuota(club,n,monto){ E.cuotasPend=(E.cuotasPend||[]).concat([Object.assign({mio:false,club:club||"el club vendedor",n:n,monto:Math.round(monto*10)/10},_enSemanas(MESA_CUOTA_SEM))]); }
function pagarCuotas(){
  if(!E||!Array.isArray(E.cuotasPend)||!E.cuotasPend.length) return 0;
  const toca=E.cuotasPend.filter(_yaToca); if(!toca.length) return 0;
  E.cuotasPend=E.cuotasPend.filter(x=>toca.indexOf(x)<0);
  toca.forEach(x=>{
    if(x.mio){ E.plata+=x.monto; notificar({t:"Entró la cuota de "+x.n,tipo:"bueno",bandeja:false,d:x.club+" pagó la segunda mitad: "+plata(x.monto)+"."}); return; }
    if((E.plata||0)>=x.monto){ E.plata-=x.monto; notificar({t:"Pagaste la cuota de "+x.n,tipo:"neutro",bandeja:false,d:"La segunda mitad a "+x.club+": "+plata(x.monto)+"."}); return; }
    /* no alcanza: se paga lo que hay y el resto se vuelve deuda, y se sabe */
    const hay=Math.max(0,E.plata||0), resto=x.monto-hay; E.plata=(E.plata||0)-hay; E.deuda=(E.deuda||0)+Math.round(resto*1.1*10)/10;
    if(typeof aplicarRep==="function") aplicarRep({credibilidad:-5}); aplicarGrupos({directorio:-5});
    notificar({t:"No alcanzó para la cuota de "+x.n,tipo:"malo",d:"Debías "+plata(x.monto)+" a "+x.club+" y en la caja había "+plata(hay)+". El resto pasó a deuda con un 10 % de recargo, y en el medio se corrió la voz."});
  });
  return toca.length;
}
/* tu 20 % de los que vendiste: algunos se vuelven a vender, la mayoría no */
function cobrarFuturasMias(){
  if(!E||!Array.isArray(E.futurasMias)) return 0;
  let n=0; E.futurasMias=E.futurasMias.filter(x=>{
    if(E.anio-x.anio<1) return true;
    if(E.anio-x.anio>=4||(x.edad||25)+(E.anio-x.anio)>32) return false;
    const rr=azarFijo(semilla("reventa|"+x.n+"|"+E.anio)); if(rr()>0.2+Math.max(0,(x.proy||60)-(x.nivel||60))*0.012) return true;
    const venta=(x.valor||50)*(0.8+rr()*0.9+Math.max(0,(x.proy||0)-(x.nivel||0))*0.02), mio=Math.round(venta*x.pct*10)/10; E.plata+=mio; n++;
    notificar({t:"Se vendió "+x.n+" y te toca",tipo:"bueno",d:x.club+" lo vendió en "+plata(venta)+". Te guardaste el "+Math.round(x.pct*100)+" %: entran "+plata(mio)+"."}); return false; });
  return n;
}
/* 7.9159 · los contratos VENCEN. La ficha decía «se vence este año» y después no pasaba nada: daba lo mismo firmar por uno o por cuatro.
   A mitad de año se avisa; en enero el que quiere quedarse renueva solo por un año (con aumento) y el que está cortado o es muy bueno para el club se va libre. */
function contratosPorVencer(){ return (E.plantel||[]).filter(j=>j&&!j.vendido&&!j.cedido&&!j.prestamo&&j.contrato&&(j.contrato.hasta||0)<=E.anio).sort((a,b)=>b.nivel-a.nivel); }
function avisarContratos(){
  if(!E||!E.flags||E._bulkSim||E.flags.avisoContratos===E.anio||(E.idx||0)<Math.floor((E.calendario||[]).length*0.55)) return 0;
  E.flags.avisoContratos=E.anio; const L=contratosPorVencer(); if(!L.length) return 0;
  notificar({t:L.length===1?"Se vence el contrato de "+L[0].n:"Se vencen "+L.length+" contratos",tipo:"neutro",
    d:L.slice(0,6).map(j=>j.n+" ("+j.nivel+")").join(", ")+(L.length>6?" y "+(L.length-6)+" más":"")+". Renueva en Plantel a los que te importan: en enero, el que no esté contento se va gratis."});
  return L.length;
}
function vencerContratos(){
  if(!E||!Array.isArray(E.plantel)) return [];
  const venc=E.plantel.filter(j=>j&&!j.vendido&&!j.cedido&&!j.prestamo&&j.contrato&&(j.contrato.hasta||0)<E.anio), media=mediaPlantel(), se=[], quedan=[];
  venc.sort((a,b)=>(a.moral||70)-(b.moral||70)).forEach(j=>{
    const rr=azarFijo(semilla("vence|"+j.n+"|"+E.anio)), ref=esReferente(j), arq=E.plantel.filter(x=>x.pos==="ARQ"&&!x.vendido&&!x.cedido&&se.indexOf(x)<0).length;
    const p=ref?((j.moral||70)<40?0.5:0):((j.moral||70)<50?0.75:(tieneManager(j)&&j.nivel>media+5?0.45:(j.edad>=34?0.4:0.06)));
    if(se.length<4&&plantelDisponible()-se.length>PLANTEL_MIN_VENTA&&!(j.pos==="ARQ"&&arq<=2)&&rr()<p) se.push(j);
    else { j.contrato.hasta=E.anio+(j.edad<=30?1:0); j.sueldo=Math.round((j.sueldo||1)*1.08*10)/10; quedan.push(j); }
  });
  if(se.length){
    E.plantel=E.plantel.filter(j=>se.indexOf(j)<0);
    const txt=se.map(j=>{ j.contrato={hasta:E.anio+2}; delete j.promesaRol; delete j.futura; const c=clubCompradorDe(azarFijo(semilla("libre|"+j.n+E.anio))); if(c&&c.id&&typeof cpuSumar==="function") cpuSumar(c.id,j); return j.n+(c&&c.n?" (a "+c.n+")":""); }).join(", ");
    notificar({t:se.length===1?se[0].n+" se fue libre":"Se fueron "+se.length+" jugadores libres",tipo:"malo",d:"Se les venció el contrato y nadie se sentó a renovar: "+txt+". No entra un peso por ellos."});
  }
  return se;
}
/* le prometiste ser titular: a las 8 semanas se nota si era cierto */
function revisarPromesasRol(){
  if(!E||E._bulkSim||!Array.isArray(E.plantel)) return 0;
  let n=0; E.plantel.forEach(j=>{
    const p=j&&j.promesaRol; if(!p||j.vendido||j.cedido) return;
    if(p.anio!==E.anio){ p.anio=E.anio; p.idx=E.idx; p.min=j.minutosTemporada||0; return; }
    if(E.idx-p.idx<8) return;
    const jugo=(j.minutosTemporada||0)-(p.min||0), pj=(E.calendario||[]).slice(p.idx,E.idx).filter(x=>x.jugado&&!x.amistoso).length;
    p.idx=E.idx; p.min=j.minutosTemporada||0;
    if(pj<4||(j.lesion||0)>0||jugo>=pj*90*0.4) return;
    j.moral=clamp((j.moral||70)-12,0,100); n++; aplicarGrupos({camarin:-2});
    notificar({t:j.n+": «Me trajeron para jugar»",tipo:"malo",d:"Le prometiste ser titular y en las últimas "+pj+" fechas jugó "+Math.round(jugo)+" minutos. Moral −12, y en el camarín toman nota de lo que vale tu palabra."});
  });
  return n;
}

/* ============================================================
   PANTALLA
   ============================================================ */
function _mPuntos(m,max){ let s=""; for(let i=0;i<max;i++) s+="<i class='"+(i<m.paciencia?"on":"")+"'></i>"; return "<span class='mesa-pac' title='Paciencia' aria-label='Paciencia: "+Math.max(0,m.paciencia)+" de "+max+"'>"+s+"</span>"; }
function _mSilla(ic,quien,txt,estado,der){ return "<div class='mesa-silla "+(estado||"")+"'><span class='mesa-ic'>"+ic+"</span><div><b>"+escHtml(quien.charAt(0).toUpperCase()+quien.slice(1))+"</b>"+(der||"")+"<p>«"+escHtml(txt)+"»</p></div></div>"; }
/* una palanca: nombre, valor grande, − deslizador + */
function _mPalanca(c,o){
  const f=el("div","mesa-pal"), cab=el("div","mesa-pal-cab","<span>"+o.n+"</span><b></b><small></small>"), val=cab.querySelector("b"), pis=cab.querySelector("small");
  const r=el("input","rango"); r.type="range"; r.min=0; r.max=100; r.step=1; r.setAttribute("aria-label",o.n);
  const a=t=>o.min+(o.max-o.min)*t/100, de=v=>Math.round((v-o.min)/Math.max(0.0001,o.max-o.min)*100);
  const pinta=()=>{ val.textContent=plata(o.lee()); r.value=de(o.lee()); pis.textContent=o.pista?o.pista():""; };
  const pon=v=>{ o.pone(_mRed(clamp(v,o.min,o.max))); pinta(); if(o.cambia) o.cambia(); };
  const bt=(t,s)=>{ const b=el("button","btn-aqua chico",t); b.type="button"; b.setAttribute("aria-label",(s<0?"Bajar ":"Subir ")+o.n.toLowerCase()); b.onclick=()=>pon(o.lee()+s*Math.max(0.1,o.ref*0.02)); return b; };
  r.oninput=()=>pon(a(+r.value));
  const l=el("div","mesa-pal-ctl"); l.appendChild(bt("−",-1)); l.appendChild(r); l.appendChild(bt("+",1));
  f.appendChild(cab); f.appendChild(l); c.appendChild(f); pinta(); return pinta;
}
function _mFichas(c,nombre,ops,lee,pone){
  const w=el("div","mesa-op"); w.appendChild(el("span","mesa-op-n",nombre)); const f=el("div","fichas");
  ops.forEach(([k,n,d])=>{ const b=el("button","ficha",n); b.type="button"; if(d) b.title=d; b.setAttribute("aria-pressed",lee()===k?"true":"false"); b.onclick=()=>{ pone(k); }; f.appendChild(b); });
  w.appendChild(f); c.appendChild(w); return w;
}
function _mBarra(box,tit,ic){ return (typeof montarBarraSO==="function")?montarBarraSO(box,tit,ic,function(){ cerrarModal(); }):(function(){ const c=el("div","cuerpo"); box.appendChild(c); return c; })(); }
function _mFicha(j,club){
  return "<div class='mesa-quien'>"+((typeof escudoHTML==="function"&&j.clubId)?escudoHTML(j.clubId,40,""):"")+"<div><b>"+escHtml(j.n)+"</b><small>"+escHtml([j.pos,j.edad+" años","nivel "+j.nivel].concat((j.edad||30)<=26&&j.proy>j.nivel+4?["techo "+j.proy]:[]).concat([club]).join(" · "))+"</small></div></div>";
}
/* cerrar sin firmar no borra nada: se puede volver esta semana y la mesa sigue donde quedó */
function modalComprar(j,abierto){
  abierto=puedeFirmar(); const m=mesaCompra(j);
  const of=m.of||(m.of={precio:_mRed(m.pide*0.88),pago:"contado",sueldo:_mRed(j.pidesueldo),anios:(j.edad||25)>=31?2:3,rol:(j.edad||25)<=20?"promesa":"titular",rebaja:false});
  const com=()=>Math.round(comisionRep(of.precio,j)*(of.rebaja?0.5:1)*10)/10, hoy=()=>mesaHoy(of,com());
  modal(box=>{
    let cierre=false;
    const firmar=()=>{
      const o={precio:of.precio,sueldo:of.sueldo,rol:of.rol,anios:of.anios,pago:of.pago,comision:com()};
      delete E.mesas[j.n];
      if(!abierto){ E.mesas[j.n]=m; cierre=true; pintar(); return; }
      const nuevo=cerrarFichaje(j,o); cerrarModal(); render(); if(!nuevo._sinCupo) aviso("Fichaste a "+nuevo.n+". "+MESA_ROL[o.rol]+" hasta "+nuevo.contrato.hasta+".");
    };
    const ofrecer=()=>{ const r=mesaOfertar(m,j,of); guardar(); if(r.cierra){ firmar(); return; } pintar(); const s=box.querySelector(".mesa-sillas"); if(s) try{ s.scrollIntoView({block:"nearest"}); }catch(e){} };
    const pintar=()=>{
      box.innerHTML=""; const c=_mBarra(box,"Negociar · "+j.n,"🤝"); c.classList.add("mesa");
      c.appendChild(el("div",null,_mFicha(j,j.club)));
      if(cierre){ c.appendChild(el("div","resul bien","<b>Hay trato.</b> La ventana abre en "+proximaVentana()+": "+plata(of.precio)+", "+MESA_PAGO[of.pago].n.toLowerCase()+", "+plata(of.sueldo)+" al año."));
        const dj=firme=>{ dejarPreacuerdo(j,{precio:of.precio,sueldo:of.sueldo,rol:of.rol,anios:of.anios,pago:of.pago,comision:com()},firme); delete E.mesas[j.n]; cerrarModal(); render(); aviso(firme?"Trato firme con "+j.n:"Dejaste la palabra con "+j.n); };
        const b1=el("button","btn-aqua ancho verde","Trato firme: entra solo a este precio"), b2=el("button","btn-aqua ancho","Dejar la palabra: confirmo cuando abra"); b1.onclick=()=>dj(true); b2.onclick=()=>dj(false); c.appendChild(b1); c.appendChild(b2); return; }
      const jg=mesaJugador(j,of), rota=m.rota!=null, okc=!!m.okClub&&!rota;
      const s=el("div","mesa-sillas"); s.innerHTML=
        _mSilla("🏟️",j.club||"El club",m.vozClub,rota?"mal":(okc?"bien":""),_mPuntos(m,m.tope))+
        _mSilla("👟",j.n,m.vozJug||(jg.ok?_mvFijo("jug_si",m):_mvFijo("jug_"+jg.por,m).split("{S}").join(plata(jg.sueldo||j.pidesueldo))),jg.ok?"bien":(jg.por==="no"?"mal":""))+
        _mSilla("💼","Su representante",m.vozRep||_mvFijo("rep",m).split("{C}").join(plata(com())),""); c.appendChild(s);
      if(rota){ c.appendChild(el("p","mini","Se levantaron de la mesa. En unas "+Math.max(1,MESA_FRIO-(E.idx-m.rota))+" semanas quizás contestan.")); const x=el("button","btn-aqua ancho gris","Cerrar"); x.onclick=cerrarModal; c.appendChild(x); return; }
      const pie=el("div","mesa-pie"), tot=el("div","mesa-tot"), bo=el("button","btn-aqua ancho verde");
      const suma=()=>{ const h=hoy(), da=h<=(E.plata||0); tot.innerHTML="<span>Hoy salen de la caja</span><b class='"+(da?"":"rojo")+"'>"+plata(h)+"</b><small>"+(da?"te quedan "+plata((E.plata||0)-h):"tienes "+plata(E.plata||0)+(of.pago==="cuotas"?"":": prueba en 2 cuotas"))+(of.pago==="cuotas"?" · en "+MESA_CUOTA_SEM+" semanas, otros "+plata(of.precio/2):"")+"</small>";
        bo.textContent=m.ronda?"Ofrecer de nuevo":"Ofrecer"; bo.disabled=abierto&&!da; };
      const vuelve=()=>{ m.vozJug=null; guardar(); pintar(); };
      _mPalanca(c,{n:"Precio",min:Math.max(0.1,m.base*0.4),max:Math.max(m.base*1.6,m.pide*1.1),ref:m.base,lee:()=>of.precio,pone:v=>{ of.precio=v; },pista:()=>okc?"aceptado":"piden "+plata(m.pide),cambia:suma});
      _mFichas(c,"Pago",Object.keys(MESA_PAGO).map(k=>[k,MESA_PAGO[k].n,MESA_PAGO[k].d]),()=>of.pago,k=>{ of.pago=k; vuelve(); });
      if(of.pago!=="contado") c.appendChild(el("p","mini mesa-nota",MESA_PAGO[of.pago].d));
      _mPalanca(c,{n:"Sueldo al año",min:Math.max(0.1,j.pidesueldo*0.6),max:j.pidesueldo*1.9,ref:j.pidesueldo,lee:()=>of.sueldo,pone:v=>{ of.sueldo=v; },pista:()=>{ const q=mesaJugador(j,of); return q.ok?"le sirve":(q.sueldo?"quiere "+plata(q.sueldo):"no es la plata"); },cambia:()=>{ m.vozJug=null; suma(); }});
      const dos=el("div","mesa-dos"); c.appendChild(dos);
      _mFichas(dos,"Contrato",[1,2,3,4].map(n=>[n,n+(n===1?" año":" años")]),()=>of.anios,k=>{ of.anios=k; vuelve(); });
      _mFichas(dos,"Rol",Object.keys(MESA_ROL).map(k=>[k,MESA_ROL[k]]),()=>of.rol,k=>{ of.rol=k; vuelve(); });
      if(!of.rebajaVista){ const br=el("button","btn-aqua chico","Regatear los "+plata(com())+" del representante"); br.onclick=()=>{ of.rebajaVista=true; of.rebaja=azarFijo(semilla("rep|"+m.sem))()<0.5; m.vozRep=_mv(of.rebaja?"rep_rebaja":"rep_no",m,{C:plata(com())}); guardar(); pintar(); }; c.appendChild(br); }
      pie.appendChild(tot); bo.onclick=ofrecer; pie.appendChild(bo);
      const lado=el("div","mesa-dos");
      if(!okc||!jg.ok){ const ba=el("button","btn-aqua",(okc?"Darle ":"Pagar ")+(okc?plata(jg.sueldo||of.sueldo)+" al jugador":"lo que piden")); ba.disabled=!jg.ok&&jg.sueldo==null;
        ba.onclick=()=>{ if(!okc) of.precio=_mRed(m.pide/Math.min(1,mesaFactorPago(m,j,of.pago))*1.002); const q=mesaJugador(j,of); if(!q.ok&&q.sueldo) of.sueldo=q.sueldo; if(abierto&&hoy()>(E.plata||0)){ m.vozJug=null; pintar(); aviso("No te alcanza: hoy saldrían "+plata(hoy())); return; } ofrecer(); }; lado.appendChild(ba); }
      const x=el("button","btn-aqua gris","Pensarlo"); x.title="La mesa sigue donde quedó"; x.onclick=cerrarModal; lado.appendChild(x);
      pie.appendChild(lado); c.appendChild(pie); suma();
    };
    pintar();
  },{clase:"ventana-so mesa-ventana"});
}
/* una frase estable mientras no pase nada (repintar no la cambia) */
function _mvFijo(clave,m){ const L=MESA_VOZ[clave]||[""]; return L[(semilla(clave+(m.n||""))+m.ronda)%L.length]; }
/* responder una oferta aunque su aviso ya se haya borrado de la campana (antes el botón no hacía nada) */
function responderOf(of,modo){ const n=(E.notifs||[]).find(x=>x.acc&&x.acc.ofertaId===of.id&&!x.acc.resuelta)||{acc:{ofertaId:of.id}}; return responderOferta(n,modo); }
function retirarOferta(of){
  E.ofertasPend=(E.ofertasPend||[]).filter(o=>o.id!==of.id); (E.notifs||[]).forEach(n=>{ if(n.acc&&n.acc.ofertaId===of.id) n.acc.resuelta=true; });
  if(E.mercadoLog) E.mercadoLog.rechazadas[of.jid]=E.idx;
  notificar({t:of.comprador+" se retiró",tipo:"malo",bandeja:false,d:"Pediste demasiado por "+of.jid+" y se cansaron. No van a volver a llamar en un tiempo."});
}
function modalVender(of,j){
  const m=mesaVenta(of,j), ped=m.ped||(m.ped={precio:_mRed(of.monto*1.2),pago:"contado"});
  modal(box=>{
    const cierra=()=>{ of.monto=m.final; of.pago=m.pago; const antes=j.vendido; responderOf(of,"aceptar"); if(j.vendido&&!antes){ cerrarModal(); render(); } else pintar(); };
    const pintar=()=>{
      box.innerHTML=""; const c=_mBarra(box,"Oferta por "+j.n,"📥"); c.classList.add("mesa");
      const q=jugadorQuiereSalir(j,of), f=mesaFactorCobro(ped.pago), pone=_mRed(m.ofrece*f);
      c.appendChild(el("div",null,_mFicha(Object.assign({},j,{clubId:E.club}),"vale "+plata(j.valor))));
      const s=el("div","mesa-sillas"); s.innerHTML=_mSilla("🏟️",of.comprador,m.voz,m.rota?"mal":(m.final?"bien":""),of.pagaClausula?"":_mPuntos(m,m.max))+
        vocesMercado(j,of,"venta").filter(v=>v.rol!=="prensa").map(v=>_mSilla({jugador:"👟",manager:"💼",hincha:"📣"}[v.rol]||"💬",v.quien,v.txt,v.rol==="jugador"?(q.quiere?"bien":"mal"):"")).join(""); c.appendChild(s);
      const no=el("button","btn-aqua gris",m.rota?"Cerrar":"Rechazar"); no.onclick=()=>{ if(m.rota) retirarOferta(of); else responderOf(of,"rechazar"); cerrarModal(); render(); };
      if(m.rota){ c.appendChild(no); no.classList.add("ancho"); return; }
      if(j.futura) c.appendChild(el("p","mini",escHtml(j.futura.club)+" se lleva el "+Math.round(j.futura.pct*100)+" % de esta venta: lo firmaste al comprarlo."));
      const pie=el("div","mesa-pie"), lado=el("div","mesa-dos");
      if(m.final||of.pagaClausula){
        /* con el club está; falta el jugador */
        if(!q.quiere&&!q.obligatorio&&!of._forzado){
          c.appendChild(el("div","resul mitad","<b>Con "+escHtml(of.comprador)+" está cerrado en "+plata(of.monto)+".</b> Falta "+escHtml(j.n)+": "+escHtml(q.razon)));
          const cv=el("button","btn-aqua ancho verde","Convencerlo"); cv.onclick=()=>{ if(convencerSalida(j,of)){ of._forzado=true; aviso(j.n+" aceptó irse, a regañadientes"); cierra(); return; }
            j.moral=clamp((j.moral||70)-6,0,100); aplicarGrupos({camarin:-4,hinchada:esReferente(j)?-6:-2}); notificar({t:j.n+" se plantó",tipo:"malo",bandeja:false,d:"Lo apretaste y dijo que no. Moral −6, y el camarín lo leyó. "+of.comprador+" sigue esperando."}); aviso(j.n+" se plantó"); cerrarModal(); render(); }; pie.appendChild(cv);
        } else { const b=el("button","btn-aqua ancho verde",(q.obligatorio?"Aceptar la cláusula · ":"Vender · ")+plata(of.monto)); b.onclick=()=>{ m.final=m.final||of.monto; cierra(); }; pie.appendChild(b); }
      } else {
        const vuelve=()=>{ guardar(); pintar(); };
        _mPalanca(c,{n:"Pides",min:of.monto,max:Math.max(of.monto*2,j.valor*1.8),ref:of.monto,lee:()=>ped.precio,pone:v=>{ ped.precio=v; },pista:()=>"ponen "+plata(pone)});
        _mFichas(c,"Cobras",[["contado","Al contado"],["cuotas","2 cuotas"],["futura","Me guardo 20 %"]],()=>ped.pago,k=>{ ped.pago=k; vuelve(); });
        if(ped.pago!=="contado") c.appendChild(el("p","mini mesa-nota",{cuotas:"La mitad hoy y la otra en "+MESA_CUOTA_SEM+" semanas. A plazo se estiran más.",futura:"Hoy pagan un poco menos. Si lo vuelven a vender, el 20 % es tuyo."}[ped.pago]));
        const bp=el("button","btn-aqua ancho verde","Pedir "+plata(ped.precio)); const r=c.querySelectorAll(".mesa-pal input,.mesa-pal button"); const al=()=>{ bp.textContent="Pedir "+plata(ped.precio); };
        [].forEach.call(r,x=>x.addEventListener(x.tagName==="INPUT"?"input":"click",al));
        bp.onclick=()=>{ const x=mesaPedir(m,j,of,ped); guardar(); if(x.cierra){ of.monto=m.final; of.pago=m.pago; if(q.quiere||of._forzado){ cierra(); return; } } pintar(); }; pie.appendChild(bp);
        const ac=el("button","btn-aqua","Aceptar "+plata(pone)); ac.onclick=()=>{ m.final=pone; m.pago=ped.pago; of.monto=pone; of.pago=ped.pago; if(jugadorQuiereSalir(j,of).quiere||of._forzado) cierra(); else { guardar(); pintar(); } }; lado.appendChild(ac);
      }
      lado.appendChild(no); pie.appendChild(lado); c.appendChild(pie);
    };
    pintar();
  },{clase:"ventana-so mesa-ventana"});
}
