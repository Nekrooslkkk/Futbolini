"use strict";
/* ============================================================
   FUTBOLINI 3.0 · mercado.js
   Mercado de fichajes:
   · Ofertas entrantes por tus jugadores → llegan como notificación
     accionable y NO vuelven si las rechazas.
   · Objetivos para comprar con negociación de 4 pilares
     (precio · sueldo · rol · interés) usando barras editables.
   · Ventana de fichajes por mes. Inflación por era enganchada con
     la Mejora 3 vía inflacionEra().
   ============================================================ */

function inflacionEra(){
  if(typeof eraDe!=="function" || !E) return 1;
  const er=eraDe(E.eraBase); return (er&&er.inflacion)||1;
}
function mesMercado(){ const p=proximoPartido(); return p&&p.f?p.f.m:12; }
function mercadoAbierto(){ const m=mesMercado(); return m<=2||m===6||m===7; }
function puedeFirmar(){ return mercadoAbierto(); } /* 7.9010 · firmas solo con la ventana; fuera, preacuerdo */
function proximaVentana(){ const m=mesMercado(); return m<6?"junio":(m>7?"enero":"ahora"); }
function clubCompradorDe(rr){
  rr=rr||Math.random;
  let ids=[];
  if(typeof idsClubesCpu==="function") ids=idsClubesCpu().filter(function(id){ return id!==(E&&E.club); });
  if(ids.length){
    const id=ids[Math.floor(rr()*ids.length)];
    return {id:id, n:(typeof _nomClubCpu==="function"?_nomClubCpu(id):id)};
  }
  const n=(typeof CLUBES_COMPRADORES!=="undefined"&&CLUBES_COMPRADORES[Math.floor(rr()*CLUBES_COMPRADORES.length)])||"un club";
  return {id:null, n:n};
}

/* ---------- objetivos: jugadores de otros clubes para comprar ---------- */
function objetivosMercado(){
  const rr=azarFijo(semilla("mercObj"+E.club+E.anio+"-"+E.idx));
  const pool=(typeof poolMercadoReal==="function")?poolMercadoReal():[];
  if(pool.length){
    const bag=pool.slice();
    for(let i=bag.length-1;i>0;i--){ const k=Math.floor(rr()*(i+1)); const t=bag[i]; bag[i]=bag[k]; bag[k]=t; }
    return bag.slice(0,16);
  }
  const out=[];
  const posibles=["ARQ","DEF","DEF","VOL","VOL","DEL","DEL"];
  const n=4+Math.floor(rr()*3);
  for(let i=0;i<n;i++){
    const pos=posibles[Math.floor(rr()*posibles.length)];
    const j=generarJugador(rr, E.ind.plantel+(rr()*22-8), pos, 18+Math.floor(rr()*15));
    const c=clubCompradorDe(rr);
    j.club=c.n; j.clubId=c.id;
    j.precio=Math.round(j.valor*(0.9+rr()*0.6)*10)/10;
    j.pidesueldo=Math.max(j.sueldo, Math.round(j.sueldo*(1+rr()*0.4)*((typeof factorMercado==="function")?factorMercado():1))); /* 7.9029: pide lo que paga TU mercado */
    out.push(j);
  }
  return out;
}
function mercadoSemana(){
  if(!E.mercado || E.mercado.idx!==E.idx){ E.mercado={idx:E.idx, objetivos:objetivosMercado()}; }
  return E.mercado;
}

/* ---------- ofertas entrantes por TUS jugadores (persistentes) ---------- */
/* Se generan al avanzar la semana y quedan en E.ofertasPend hasta que
   respondes o caducan. Si rechazaste, ese jugador queda "enfriado". */
/* crea UNA oferta entrante por una figura disponible; devuelve true si lo logró */
function crearOfertaEntrante(rr){
  const cand=E.plantel.filter(j=>!j.vendido && !j.cedido
    && !E.ofertasPend.some(o=>o.jid===j.n)                     // no dos ofertas por el mismo
    && (E.mercadoLog.rechazadas[j.n]==null || E.idx-E.mercadoLog.rechazadas[j.n]>=4)); // enfriamiento tras rechazo
  if(!cand.length) return false;
  /* peso más plano: reciben ofertas más jugadores, no siempre el crack */
  const j=eligePeso(cand, x=>clamp(0.4+x.valor/700+(x.proy>x.nivel+4?0.35:0)+(x.edad<24?0.25:0),0.15,1.6));
  if(!j) return false;
  /* 7.9056 · j.valor ya está en plata de la época; el comprador tiene que poder pagarlo */
  const monto=Math.max(0.5,Math.round(j.valor*(0.8+rr()*0.8)*10)/10);
  const c=(typeof compradorPara==="function")?compradorPara(j,rr,monto):clubCompradorDe(rr);
  const comprador=c.n;
  const claus=(typeof clausulaDe==="function")?clausulaDe(j):0;
  const pagaClau=claus>0 && monto>=claus;
  const of={id:"of"+(E._ofid=(E._ofid||0)+1), jid:j.n, comprador:comprador, compradorId:c.id, monto:monto, creada:E.idx, pagaClausula:pagaClau};
  E.ofertasPend.push(of);
  const sobre=monto-j.valor;
  notificar({
    t:comprador+" ofrece por "+j.n, tipo:"mercado",
    d:comprador+" pone "+plata(monto)+" sobre la mesa por "+j.n+" ("+j.pos+", nivel "+j.nivel+
      ", valor estimado "+plata(j.valor)+
      (claus?", cláusula "+plata(claus)+" hasta "+(j.contrato&&j.contrato.hasta||"—"):"")+"). "+
      (pagaClau?"Pagan la cláusula: el contrato se cae si aceptas.":(sobre>=0?"Pagan por encima del valor: buena venta para la caja.":"Ofrecen por debajo del valor: venderías resignando plata."))+
      (j.rasgos&&(j.rasgos.includes("ídolo")||j.rasgos.includes("capitán"))?" Ojo: es un referente, la hinchada lo va a sentir.":"")+
      " Responde desde Avisos o desde la sección Mercado.",
    acc:{tipo:"ofertaJugador", ofertaId:of.id, resuelta:false}
  });
  return true;
}
/* Lluvia de ofertas: durante la ventana llueven; fuera, alguna esporádica. */
function generarOfertasSemana(){
  if(!E.ofertasPend) E.ofertasPend=[];
  if(!E.mercadoLog) E.mercadoLog={rechazadas:{},vendidos:[]};
  if(!E.preacuerdos) E.preacuerdos=[];
  caducarOfertas();
  const abierto=mercadoAbierto();
  if(abierto && !E._mercadoEstabaAbierto){
    if(typeof resolverPreacuerdosAlAbrir==="function") resolverPreacuerdosAlAbrir();
  }
  E._mercadoEstabaAbierto=abierto;
  const rr=azarFijo(semilla("oferta"+E.club+E.anio+"-"+E.idx));
  let hechas=0;
  if(rr()<(abierto?0.62:0.18) && crearOfertaEntrante(rr)) hechas++;
  if(abierto && rr()<0.38 && crearOfertaEntrante(rr)) hechas++;   // segunda oferta en plena ventana
  return hechas?true:null;
}
/* ---------- venta flash / panic sell ---------- */
function ventaFlash(j){
  if(!j || j.vendido) return;
  if(plantelDisponible()<=PLANTEL_MIN_VENTA){ aviso("Te quedan "+plantelDisponible()+" jugadores: si vendes otro no armas la lista. Ficha primero.",5000); return; }
  const pct=rnd(0.40,0.55);
  const monto=Math.round(j.valor*pct);
  j.vendido=true; cobrarVenta(j,monto,"contado","");
  const ref=j.rasgos&&(j.rasgos.includes("ídolo")||j.rasgos.includes("capitán"));
  E.ind.plantel=clamp(E.ind.plantel-Math.round(j.nivel/14),0,100);
  aplicarGrupos({directorio:-12, hinchada:ref?-12:-4});
  aplicarRep({credibilidad:-4});
  E.ofertasPend=(E.ofertasPend||[]).filter(o=>o.jid!==j.n);
  E.mercadoLog.vendidos.push({n:j.n,monto:monto,anio:E.anio,flash:true});
  const txtFlash=ref
    ?("Remataste a "+j.n+" por "+plata(monto)+" ("+Math.round(pct*100)+"% de su valor). Plata rápida, pero el directorio y la hinchada lo leen como manotazo de ahogado sobre un referente.")
    :("Remataste a "+j.n+" por "+plata(monto)+" ("+Math.round(pct*100)+"% de su valor). Entra plata ya; el directorio frunce el ceño por el precio, no necesariamente por la salida.");
  notificar({t:"Venta de urgencia: "+j.n,tipo:"malo",d:txtFlash});
  if(typeof redesReaccion==="function") redesReaccion("venta",{n:j.n,flash:true,ref:ref,edad:j.edad,nivel:j.nivel});
  guardar();
}
/* ---------- préstamos ---------- */
function puedeCeder(j){ return j && !j.vendido && !j.cedido && j.edad<=23; }
function cederPrestamo(j){
  if(!puedeCeder(j)) return;
  /* 7.9159 · un juvenil se foguea en un club de su país y de su época, de menos cartel que el tuyo */
  const cerca=idsClubesCpu().filter(id=>id!==E.club&&paisDeClub(id)===paisDeClub(E.club)&&(((clubMundo(id)||{}).fuerza||60)<=((clubMundo(E.club)||{}).fuerza||60)));
  const club=cerca.length?_nomClubCpu(elige(cerca)):elige(CLUBES_COMPRADORES);
  j.cedido={desde:E.anio, hasta:E.anio+1, club:club};
  E.ind.plantel=clamp(Math.round(mediaPlantel()),0,100);
  notificar({t:j.n+" se va a préstamo",tipo:"neutro",
    d:j.n+" ("+j.edad+" años, nivel "+j.nivel+") se va cedido a "+club+" por una temporada para foguearse. No lo tienes disponible este año, pero vuelve mejor y el club que lo recibe le paga el sueldo."});
  guardar();
}
function caducarOfertas(){
  if(!E.ofertasPend) return;
  const vivos=[];
  E.ofertasPend.forEach(o=>{
    if(E.idx-o.creada>=3){                                      // caduca a las 3 fechas
      const n=(E.notifs||[]).find(x=>x.acc&&x.acc.ofertaId===o.id&&!x.acc.resuelta);
      if(n){ n.acc.resuelta=true; }
      notificar({t:"Se cayó la oferta por "+o.jid,tipo:"neutro",
        d:o.comprador+" se cansó de esperar y retiró su oferta de "+plata(o.monto)+" por "+o.jid+".",bandeja:false});
    } else vivos.push(o);
  });
  E.ofertasPend=vivos;
}
function ofertaPorId(id){ return (E.ofertasPend||[]).find(o=>o.id===id)||null; }
/* Responder oferta: aceptar | rechazar | contra (pedir más plata).
   modo: true/"aceptar" | false/"rechazar" | "contra" */
function responderOferta(notif, modo){
  const of=ofertaPorId(notif.acc&&notif.acc.ofertaId);
  if(!of){ if(notif.acc) notif.acc.resuelta=true; guardar(); return; }
  const j=E.plantel.find(x=>x.n===of.jid && !x.vendido);
  const aceptar=modo===true||modo==="aceptar";
  const contra=modo==="contra";

  /* 7.9159 · pedir más ya no es un dado: se conversa en la mesa */
  if(contra){ if(j) modalVender(of,j); return; }

  /* --- aceptar / rechazar (cierra la oferta) --- */
  if(notif.acc) notif.acc.resuelta=true;
  E.ofertasPend=E.ofertasPend.filter(o=>o.id!==of.id);
  if(aceptar && j && !of._forzado && plantelDisponible()<=PLANTEL_MIN_VENTA){
    E.ofertasPend.push(of); if(notif.acc) notif.acc.resuelta=false;
    aviso("Te quedan "+plantelDisponible()+" jugadores: si vendes otro no armas la lista. Ficha primero.",5000); return;
  }
  if(aceptar && j){
    const q=(typeof jugadorQuiereSalir==="function")?jugadorQuiereSalir(j,of):{quiere:true,obligatorio:true};
    if(!q.obligatorio && !q.quiere && !of._forzado){
      /* el jugador se niega: la oferta sigue viva, hay que hablar */
      of._jugadorDijoNo=true;
      E.ofertasPend.push(of);
      if(notif.acc) notif.acc.resuelta=false;
      j.moral=clamp((j.moral||70)+4,0,100);
      notificar({t:j.n+" no se quiere ir",tipo:"neutro",bandeja:false,
        d:j.n+" escuchó a "+of.comprador+" ("+plata(of.monto)+") y dijo que no. "+(q.razon||"")+" Moral +4: se sintió escuchado. Para moverlo hay que convencerlo o pagar la cláusula."});
      if(typeof redesReaccion==="function") redesReaccion("venta",{n:j.n,ref:esReferente(j),edad:j.edad,nivel:j.nivel,rechazoJugador:true});
      guardar();
      return;
    }
    j.vendido=true; const entro=cobrarVenta(j,of.monto,of.pago||"contado",of.comprador);
    const ref=j.rasgos&&(j.rasgos.includes("ídolo")||j.rasgos.includes("capitán"));
    E.ind.plantel=clamp(E.ind.plantel-Math.round(j.nivel/14),0,100);
    aplicarGrupos({hinchada:ref?-12:-2, directorio:8});
    E.mercadoLog.vendidos.push({n:j.n,monto:of.monto,anio:E.anio});
    if(of.compradorId && typeof cpuSumar==="function") cpuSumar(of.compradorId, j);
    const clau=(typeof clausulaDe==="function")?clausulaDe(j):0;
    const pagoClau=of.pagaClausula||(clau>0&&of.monto>=clau);
    let txt;
    if(pagoClau){
      txt="Pagan la cláusula de "+j.n+" ("+plata(of.monto)+", contrato hasta "+(j.contrato&&j.contrato.hasta||"—")+"). El vínculo se corta: no hay más negociación.";
    } else if(ref){
      txt="Se cerró la salida de "+j.n+" a "+of.comprador+" por "+plata(of.monto)+
        ". Entra plata seria, pero vender a un referente siempre deja herida abierta en la hinchada. El directorio, en cambio, celebra el ingreso.";
    } else if(j.edad>=32){
      txt="Se cerró la salida de "+j.n+" ("+j.edad+" años) a "+of.comprador+" por "+plata(of.monto)+
        ". Operación de ciclo: se libera sueldo y entra caja. Pocos discuten la lógica.";
    } else {
      txt="Se cerró la salida de "+j.n+" a "+of.comprador+" por "+plata(of.monto)+
        ". Entra la plata a la caja y el plantel baja un poco de nivel. Decisión fría de conducción.";
    }
    if(entro<of.monto-0.05) txt+=" Hoy entraron "+plata(entro)+(of.pago==="cuotas"?"; la otra mitad, en "+MESA_CUOTA_SEM+" semanas.":".");
    if(of.pago==="futura") txt+=" Te guardaste el "+Math.round(MESA_FUTURA*100)+" % de su próxima venta.";
    notificar({t:"Vendiste a "+j.n,tipo:"bueno",d:txt});
    if(typeof redesReaccion==="function") redesReaccion("venta",{n:j.n,ref:ref,edad:j.edad,nivel:j.nivel});
  } else {
    E.mercadoLog.rechazadas[of.jid]=E.idx;
    const clauJ=j&&(typeof clausulaDe==="function")?clausulaDe(j):0;
    const queriaIr=j && (of.pagaClausula||(clauJ>0&&of.monto>=clauJ));
    if(queriaIr){
      j.moral=clamp((j.moral||70)-10,0,100);
      notificar({t:"Rechazaste la cláusula de "+of.jid,tipo:"malo",
        d:of.comprador+" ponía la cláusula y dijiste que no. "+of.jid+" se queda, pero el camarín lo siente: quería irse. Moral −10."});
    } else {
      notificar({t:"Rechazaste la oferta por "+of.jid,tipo:"neutro",
        d:"Le dijiste que no a "+of.comprador+". "+of.jid+" sigue en el plantel. Ese club no va a volver a preguntar por un tiempo."});
    }
  }
  guardar();
}
/* Salir a buscar comprador por un jugador que VOS quieres vender. */
function buscarComprador(j){
  if(!E.ofertasPend) E.ofertasPend=[];
  if(E.ofertasPend.some(o=>o.jid===j.n)){ aviso("Ya hay una oferta abierta por "+j.n); return; }
  const rr=azarFijo(semilla("busca"+j.n+E.idx));
  /* cuanto más valioso y joven, más fácil que aparezca interesado */
  const prob=clamp(0.35+j.valor/500+(j.edad<26?0.15:0),0.2,0.9);
  if(rr()>prob){
    notificar({t:"Nadie preguntó por "+j.n,tipo:"neutro",
      d:"Moviste el teléfono para colocar a "+j.n+", pero por ahora no apareció ningún club interesado."});
    render(); return;
  }
  const monto=Math.max(0.5,Math.round(j.valor*(0.7+rr()*0.7)*10)/10);  // ofrecen algo menos si eres vos el que ofrece
  const c=(typeof compradorPara==="function")?compradorPara(j,rr,monto):clubCompradorDe(rr);
  const comprador=c.n;
  const of={id:"of"+(E._ofid=(E._ofid||0)+1), jid:j.n, comprador:comprador, compradorId:c.id, monto:monto, creada:E.idx};
  E.ofertasPend.push(of);
  notificar({t:comprador+" se interesa por "+j.n,tipo:"mercado",
    d:"Tras ofrecerlo, "+comprador+" responde con "+plata(monto)+" por "+j.n+" (valor "+plata(j.valor)+"). Aceptas o rechazas desde acá.",
    acc:{tipo:"ofertaJugador", ofertaId:of.id, resuelta:false}});
  render();
}

/* ---------- negociación de compra (4 pilares) ---------- */
/* 7.9053 · división de un club (1 Primera, 2 Ascenso, 3 Segunda) según la liga vigente */
function divisionDeClub(id){
  const en=(L)=>Array.isArray(L)&&L.some(c=>(c.id||c)===id);
  const lm=E&&E.ligaMod;
  if(lm){ if(en(lm[2026])||en(lm["2026"])) return 1; if(en(lm["2026b"])) return 2; if(en(lm["2026c"])) return 3; }
  if(typeof LIGA_2026!=="undefined"&&en(LIGA_2026)) return 1;
  if(typeof LIGA_B_2026!=="undefined"&&en(LIGA_B_2026)) return 2;
  if(typeof LIGA_C_2026!=="undefined"&&en(LIGA_C_2026)) return 3;
  return 1;
}
function miDivision(){ return E.eraBase==="2026b"?2:(E.eraBase==="2026c"?3:1); }
function bajaDeDivision(j){ return !!(j&&j.clubId&&(E.anio||0)>=2026&&divisionDeClub(j.clubId)<miDivision()); }
function interesJugador(j,oferta){
  let v=0;
  v += (E.ind.prestigio-50)*0.6;
  /* bajar de categoría pesa (menos al veterano que busca minutos); ir al clásico rival, también */
  if(bajaDeDivision(j)) v -= (j.edad>=32?10:24)*(divisionDeClub(j.clubId)-miDivision()<-1?1.4:1);
  if(j.clubId&&esClasico({rivalId:j.clubId})) v-=15;
  v += clamp((oferta.sueldo-j.pidesueldo)/Math.max(1,j.pidesueldo)*45,-30,30);
  v += ({titular:12, promesa:(j.edad<=22?14:0), suplente:-10}[oferta.rol]||0);
  v += (E.plata>300?4:0);
  return Math.round(v);
}
function posturaVendedor(j,oferta){ return Math.round((oferta.precio-j.precio)/Math.max(1,j.precio)*100); }
function jugadorAcepta(j,oferta){ return interesJugador(j,oferta)>=0; }
function clubAcepta(j,oferta){ return oferta.precio>=Math.round(j.precio*0.9); }

/* 7.99952 · el jugador DECIDE. No es un botón. Moral, ídolo, cláusula, edad. */
function esReferente(j){
  return !!(j&&j.rasgos&&(j.rasgos.indexOf("ídolo")>=0||j.rasgos.indexOf("capitán")>=0||j.rasgos.indexOf("de la casa")>=0));
}
function tieneManager(j){
  if(!j) return false;
  if(j.rasgos&&j.rasgos.indexOf("mercenario")>=0) return true;
  if((j.nivel||0)>=70) return true;
  if((j.valor||0)>=180) return true;
  if((j.edad||25)<=23 && (j.proy||0)>=(j.nivel||50)+6) return true;
  return false;
}
function jugadorQuiereSalir(j,of){
  if(!j) return {quiere:false,peso:0,razon:"nadie",obligatorio:false};
  const ofe=of||{};
  const monto=ofe.monto||ofe.precio||0;
  const valor=Math.max(1,j.valor||80);
  const ratio=monto/valor;
  const moral=j.moral||70;
  const ref=esReferente(j);
  const claus=(typeof clausulaDe==="function")?clausulaDe(j):0;
  const pagaClau=!!(ofe.pagaClausula||(claus>0&&monto>=claus));
  if(pagaClau) return {quiere:true,peso:100,razon:"Pagan la cláusula: el contrato se cae.",obligatorio:true};
  let peso=0;
  if(moral<42) peso+=38;
  else if(moral<55) peso+=16;
  else if(moral>82) peso-=22;
  if(ref) peso-=28;
  if(j.rasgos&&j.rasgos.indexOf("de la casa")>=0) peso-=12;
  if(j.rasgos&&j.rasgos.indexOf("mercenario")>=0) peso+=24;
  if((j.edad||25)<=23) peso+=10;
  if((j.edad||25)>=33) peso-=10;
  if(ratio>=1.35) peso+=20;
  else if(ratio<0.75) peso-=14;
  if((E.ind.prestigio||50)<38) peso+=12;
  if((E.ind.hinchada||50)<32 && ref) peso+=8;
  let razon;
  if(peso>=18) razon=moral<50?"Está descontento y se quiere ir.":"La oferta lo tienta.";
  else if(ref) razon="Es referente: no se va porque el DT aprete un botón.";
  else if(moral>80) razon="Está bien acá. Hay que convencerlo.";
  else razon="No está decidido. Habla, mira la plata, mira al DT.";
  return {quiere:peso>=18,peso:peso,razon:razon,obligatorio:false};
}
function convencerSalida(j,of){
  const q=jugadorQuiereSalir(j,of);
  if(q.obligatorio) return true;
  const moral=j.moral||70;
  const ratio=(of.monto||0)/Math.max(1,j.valor||80);
  let p=0.22+(70-moral)*0.007+(ratio-1)*0.18;
  if(tieneManager(j)) p+=0.14;
  if(esReferente(j)) p-=0.22;
  p=clamp(p,0.08,0.72);
  return Math.random()<p;
}
function _periodistaMercado(){
  if(typeof bucketPeriodistas==="function"){
    const b=bucketPeriodistas((E&&E.anio)||2026)||[];
    if(b.length) return b[Math.floor(Math.random()*b.length)];
  }
  return {n:"la prensa",m:"radio local",r:"periodista"};
}
function vocesMercado(j,of,ctx){
  const voces=[];
  if(!j) return voces;
  const q=jugadorQuiereSalir(j,of);
  const moral=j.moral||70;
  const ref=esReferente(j);
  const monto=of&&(of.monto||of.precio)||0;
  const club=(of&&of.comprador)||(j.club)||"el otro club";
  /* jugador */
  let yo;
  if(q.obligatorio) yo="Si pagan la cláusula, me voy. El contrato es el contrato.";
  else if(q.quiere&&moral<50) yo="Quiero irme. Acá ya no estoy cómodo.";
  else if(q.quiere) yo="La oferta es seria. Quiero escucharlo.";
  else if(ref) yo="Yo me puse esta camiseta. No me voy porque llegue un sobre.";
  else if(moral>80) yo="Estoy bien. Si el club necesita la plata, hablamos. Si no, me quedo.";
  else yo="Depende. Que me expliquen el proyecto y el sueldo.";
  voces.push({quien:j.n,rol:"jugador",txt:yo});
  /* representante */
  if(tieneManager(j)){
    let mgr;
    if(q.obligatorio) mgr="Cláusula pagada. Firmamos y cobramos. No hay novela.";
    else if(q.quiere) mgr="Mi representado está abierto. Suban un poco y cerramos.";
    else mgr="Hoy no está para irse. Si insisten, la comisión también sube.";
    voces.push({quien:"el representante de "+j.n,rol:"manager",txt:mgr});
  }
  /* prensa — nombres reales, lo que dicen es ficción del juego */
  const per=_periodistaMercado();
  let pr;
  if(ctx==="compra") pr=j.n+" al "+(E.clubNombre||"club")+". "+(q.quiere?"El entorno no lo descarta.":"El entorno frena.");
  else if(ref) pr="Vender a "+j.n+" no es una operación: es una declaración. La hinchada ya está hablando.";
  else pr=club+" pone "+(typeof plata==="function"?plata(monto):monto)+" por "+j.n+". El DT tiene que decidir con el camarín, no con el Excel.";
  voces.push({quien:per.n,rol:"prensa",medio:per.m,txt:pr});
  /* hinchada */
  const hin=E.ind&&E.ind.hinchada||50;
  let ht;
  if(ref&&hin>=55) ht="Si se va, que se vaya el DT también. A "+j.n+" no se lo toca.";
  else if(ref) ht="Duele. Pero si entra plata para armar equipo, se aguanta. A regañadientes.";
  else if(q.quiere) ht="Si el tipo se quiere ir, que se vaya. Acá se queda el que pelea.";
  else ht="Que no malvendan. Y que avisen, no nos enteremos por un filtrado.";
  voces.push({quien:"la hinchada",rol:"hincha",txt:ht});
  return voces;
}
function pintarVoces(donde,voces){
  if(!donde||!voces||!voces.length) return;
  const box=el("div","voces-merc");
  voces.forEach(function(v){
    const d=el("div","voz "+(v.rol||""));
    d.innerHTML="<b>"+v.quien+(v.medio?" <span class='mini'>· "+v.medio+"</span>":"")+"</b><span class='mini'>«"+v.txt+"»</span>";
    box.appendChild(d);
  });
  donde.appendChild(box);
}

function cerrarFichaje(j,oferta){
  const comision=oferta.comision||0;
  const pago=oferta.pago||"contado", anios=oferta.anios||(oferta.rol==="promesa"?5:3);
  E.plata-=mesaHoy({precio:oferta.precio,pago:pago},comision);
  if(pago==="cuotas") anotarCuota(j.club,j.n,oferta.precio/2);
  const nuevo=Object.assign({}, j, {
    sueldo:oferta.sueldo, rol:oferta.rol, real:!!j.real, forma:66, moral:70,
    contrato:{hasta:E.anio+anios-1, clausula:Math.max(30, Math.round((j.valor||80)*1.7))}, lesion:0, goles:0, partidos:0, tarjetas:0
  });
  delete nuevo.precio; delete nuevo.pidesueldo; delete nuevo.club; delete nuevo.futura; delete nuevo.promesaRol; delete nuevo._porque; delete nuevo._por;
  if(pago==="futura") nuevo.futura={pct:MESA_FUTURA,club:j.club||"su club anterior"};
  if(oferta.rol==="titular") nuevo.promesaRol={anio:E.anio,idx:E.idx,min:0};
  if(j.clubId && typeof cpuQuitar==="function") cpuQuitar(j.clubId, j.n);
  delete nuevo.clubId;
  E.plantel.push(nuevo);
  E.ind.plantel=clamp(Math.round(mediaPlantel()),0,100);
  const m=mercadoSemana(); if(m&&m.objetivos) m.objetivos=m.objetivos.filter(x=>x!==j && !(x.n===j.n && x.clubId===j.clubId));
  notificar({t:"Fichaste a "+nuevo.n,tipo:"bueno",
    d:"Se incorpora "+nuevo.n+" ("+nuevo.pos+", nivel "+nuevo.nivel+") como "+(MESA_ROL[oferta.rol]||oferta.rol).toLowerCase()+", con contrato hasta "+nuevo.contrato.hasta+". Costó "+plata(oferta.precio)+(pago==="cuotas"?" en 2 cuotas (la otra mitad, en "+MESA_CUOTA_SEM+" semanas)":(pago==="futura"?" y el "+Math.round(MESA_FUTURA*100)+" % de una venta futura":""))+
      (comision?" + "+plata(comision)+" de comisión al representante":"")+
      " y gana "+plata(oferta.sueldo)+" al año. El nivel del plantel se recalcula."});
  if(typeof redesReaccion==="function") redesReaccion("ficha",{n:nuevo.n});
  guardar();
  return nuevo;
}
function dejarPreacuerdo(j, oferta, firme){
  if(!E.preacuerdos) E.preacuerdos=[];
  const pa={
    id:"pa"+(E._paid=(E._paid||0)+1),
    j:{n:j.n,pos:j.pos,edad:j.edad,nivel:j.nivel,proy:j.proy,valor:j.valor,sueldo:j.sueldo,real:!!j.real,rasgos:j.rasgos||[],club:j.club,clubId:j.clubId},
    precio:oferta.precio, sueldo:oferta.sueldo, rol:oferta.rol||"titular", pago:oferta.pago||"contado", anios:oferta.anios,
    comision:oferta.comision||(typeof comisionRep==="function"?comisionRep(oferta.precio,j):0),
    firme:!!firme, anio:E.anio, idx:E.idx, precioMercado:j.precio||j.valor
  };
  E.preacuerdos.push(pa);
  const m=mercadoSemana(); if(m&&m.objetivos) m.objetivos=m.objetivos.filter(x=>!(x.n===j.n && x.clubId===j.clubId));
  notificar({
    t:(firme?"Trato firme":"Palabra de fichaje")+" · "+j.n,
    tipo:"mercado",
    d:(firme
      ?("Cerraste por "+plata(pa.precio)+" a "+j.n+". Cuando abra la ventana (próxima: "+proximaVentana()+") entra solo a ese precio — si sube, te conviene; si baja, es el trato.")
      :("Dejaste la negociación de "+j.n+" en "+plata(pa.precio)+". Cuando abra la ventana (próxima: "+proximaVentana()+") confirmas o lo dejas caer. El mercado puede haber cambiado."))
  });
  guardar();
  return pa;
}
function cotizarPreacuerdo(pa){
  const rr=azarFijo(semilla("preCot"+(pa.id||"")+(E.anio||0)+(E.idx||0)));
  const drift=(rr()-0.40)*0.36;
  return Math.max(1, Math.round((pa.precioMercado||pa.precio)*(1+drift)));
}
function ejecutarPreacuerdo(pa){
  if(!pa||!pa.j) return false;
  const costo=mesaHoy({precio:pa.precio||0,pago:pa.pago},pa.comision);
  if((E.plata||0)<costo){
    notificar({t:"No te alcanza el trato de "+pa.j.n, tipo:"malo",
      d:"El preacuerdo de "+pa.j.n+" pide "+plata(costo)+" y no está en la caja. Sigue vivo: junta plata o suéltalo."});
    return false;
  }
  const j=Object.assign({}, pa.j, {precio:pa.precio, pidesueldo:pa.sueldo});
  const oferta={precio:pa.precio, sueldo:pa.sueldo, rol:pa.rol, comision:pa.comision, pago:pa.pago, anios:pa.anios};
  cerrarFichaje(j, oferta);
  E.preacuerdos=(E.preacuerdos||[]).filter(function(x){ return x.id!==pa.id; });
  guardar();
  return true;
}
function resolverPreacuerdosAlAbrir(){
  if(!mercadoAbierto()) return 0;
  let n=0;
  (E.preacuerdos||[]).slice().forEach(function(pa){
    if(!pa || pa._listo) return;
    const actual=cotizarPreacuerdo(pa);
    pa.precioActual=actual;
    if(pa.firme){
      if(ejecutarPreacuerdo(pa)) n++;
    } else {
      pa._listo=true;
      n++;
      notificar({
        t:"Ventana abierta: "+pa.j.n,
        tipo:"mercado",
        d:"Acordaron "+plata(pa.precio)+" por "+pa.j.n+". El mercado ahora pide "+plata(actual)+". Firma al precio del trato o déjalo caer — desde Mercado.",
        acc:{tipo:"preacuerdo", id:pa.id, resuelta:false}
      });
    }
  });
  return n;
}

/* ---------- ojeo / informe de scout (revela lo que no dicen los números) ---------- */
/* 7.9053 · un informe de ojeador vale ~0,5–1 M (como el "informe completo"), no 15 M */
function costoOjeo(j){ const infl=(typeof inflacionEra==="function")?inflacionEra():1; return Math.round(Math.max(0.5,Math.min(1.5,(j.valor||100)*0.002))*infl*10)/10; }
function informeOjeo(j){
  if(!E.ojeados) E.ojeados={};
  if(E.ojeados[j.n]) return E.ojeados[j.n];
  const rr=azarFijo(semilla("ojeo"+j.n+(E.club||"")));
  const pick=a=>a[Math.floor(rr()*a.length)];
  const caracter=pick(["líder de camarín","profesional callado","temperamental, cuesta manejarlo",
    "inseguro bajo presión","algo mercenario","corazón, deja todo en la cancha","frío pero cumplidor"]);
  const fisico=(rr()<0.22)?"frágil: se lesiona seguido":(rr()<0.55?"físico normal":"de fierro, casi no para");
  const techo=(j.proy>=j.nivel+8)?"techo alto: puede pegar el salto":((j.proy>j.nivel+3)?"tiene margen para crecer":"ya es lo que va a ser");
  const humor=pick(["motivado, quiere el desafío","cómodo donde está, hay que convencerlo","con un pie afuera de su club","dolido con su hinchada actual"]);
  const info={caracter:caracter, fisico:fisico, techo:techo, humor:humor};
  E.ojeados[j.n]=info; return info;
}
function ojear(j){
  if(E.ojeados&&E.ojeados[j.n]) return;
  const costo=costoOjeo(j);
  if(E.plata<costo){ if(typeof aviso==="function") aviso("No te alcanza para el informe ("+plata(costo)+")"); return; }
  aplicarEfectos({plata:-costo});
  informeOjeo(j);
  guardar(); render();
  if(typeof aviso==="function") aviso("Informe de ojeador listo: "+j.n);
}
/* comisión del representante (fija por jugador, 5-13% del precio) */
function comisionRep(precio,j){ const pct=5+(semilla((j&&j.n)||"rep")%9); return Math.round((precio||0)*pct/100); }

/* ============================================================
   UI del mercado
   ============================================================ */
/* 7.9159 · una tarjeta por jugador, igual en todo el mercado: nivel, nombre y a la derecha lo que se puede hacer */
function tarjetaJug(j,dato,botones,extra){
  const d=el("div","mj"), niv=j.nivel||0, ch=(typeof escudoChip==="function"&&j.clubId)?escudoChip(j.clubId,16)+" ":"";
  d.appendChild(el("div","mj-n","<span class='mj-niv "+(niv>=75?"a":(niv>=60?"b":""))+"' title='Nivel'>"+niv+"</span>"+escHtml(j.n)+(typeof esExtranjero==="function"&&esExtranjero(j)?" <span title='Extranjero: ocupa cupo'>🌎</span>":"")));
  d.appendChild(el("div","mj-d",ch+dato));
  const bs=el("div","mj-b"); (botones||[]).forEach(x=>{ const b=el("button","btn-aqua chico "+(x[2]||""),x[0]); b.type="button"; b.onclick=x[1]; if(x[3]) b.disabled=true; bs.appendChild(b); }); d.appendChild(bs);
  if(extra) d.appendChild(el("div","mj-x",extra));
  return d;
}
function _mjDatos(j){ return [j.club&&escHtml(j.club),j.pos,(j.edad||"?")+" años"].concat((j.edad||30)<=26&&(j.proy||0)>(j.nivel||0)+4?["techo "+j.proy]:[]).filter(Boolean).join(" · "); }
function vistaMercado(){
  const v=$("#vista"), firma=puedeFirmar();
  const cab=panel("Mercado de fichajes","🧳","agua");
  cab.cuerpo.appendChild(el("div","merc-tira","<span><i class='merc-luz"+(firma?" on":"")+"'></i>"+(firma?T("merc_lluvia","Ventana abierta"):T("merc_cerrada","Ventana cerrada · próxima: ")+proximaVentana())+"</span><span>Caja <b>"+plata(E.plata)+"</b></span>"));
  const debo=(E.cuotasPend||[]).filter(x=>!x.mio), cobro=(E.cuotasPend||[]).filter(x=>x.mio), suma=L=>L.reduce((t,x)=>t+x.monto,0);
  if(debo.length) cab.cuerpo.appendChild(fila("Debes en cuotas <span class='mini'>"+debo.map(x=>escHtml(x.n)).join(", ")+"</span>",plata(suma(debo))));
  if(cobro.length) cab.cuerpo.appendChild(fila("Te deben en cuotas <span class='mini'>"+cobro.map(x=>escHtml(x.n)).join(", ")+"</span>",plata(suma(cobro))));
  if((E.futurasMias||[]).length) cab.cuerpo.appendChild(fila("Tienes el 20 % de","<span class='mini'>"+E.futurasMias.map(x=>escHtml(x.n)).join(", ")+"</span>"));
  cab.cuerpo.appendChild(explica(T("merc_ventana","La ventana abre en enero-febrero y junio-julio. Fuera de eso negocias y dejas el trato hecho; firmas cuando el mercado lo permite.")+(inflacionEra()!==1?" Los precios van con la época (×"+inflacionEra().toFixed(2)+").":"")));
  v.appendChild(cab);

  const pres=(E.preacuerdos||[]).filter(pa=>pa&&pa.j);
  if(pres.length){
    const pp=panel(T("merc_pre","Preacuerdos"),"📝","alerta");
    pres.forEach(pa=>{ const suelta=["Soltar",()=>{ E.preacuerdos=E.preacuerdos.filter(x=>x.id!==pa.id); guardar(); render(); },"gris"];
      pp.cuerpo.appendChild(tarjetaJug(pa.j,(pa.firme?"Trato firme":"Palabra")+" por <b>"+plata(pa.precio)+"</b> · hoy piden "+plata(cotizarPreacuerdo(pa)),
        firma?[["Firmar",()=>{ ejecutarPreacuerdo(pa); render(); },"verde"],suelta]:[suelta],firma?"":"Se firma en "+proximaVentana()+".")); });
    v.appendChild(pp);
  }

  /* --- ofertas entrantes (persistentes) --- */
  const vivas=(E.ofertasPend||[]).map(of=>[of,E.plantel.find(x=>x.n===of.jid&&!x.vendido)]).filter(x=>x[1]);
  const pe=panel("Ofertas por tus jugadores","📥","alerta");
  vivas.forEach(([of,j])=>{ const f=of.monto/Math.max(0.1,j.valor);
    pe.cuerpo.appendChild(tarjetaJug(j,escHtml(of.comprador)+" ofrece <b>"+plata(of.monto)+"</b> · vale "+plata(j.valor)+(of.pagaClausula?" · pagan la cláusula":(f>=1.1?" · buena oferta":(f<0.9?" · oferta baja":""))),
      [["Negociar",()=>modalVender(of,j),"verde"],["Rechazar",()=>{ responderOf(of,"rechazar"); render(); },"gris"]])); });
  if(vivas.length) v.appendChild(pe); else cab.cuerpo.appendChild(el("p","mini","Nadie ha preguntado por los tuyos. Cuando llamen, te avisamos."));

  /* --- objetivos para comprar (con filtros) --- */
  const po=panel("Objetivos en el mercado","📤");
  po.cuerpo.appendChild(explica(firma?T("merc_obj_abierta","Ventana abierta: cierra ahora si te convence. Son jugadores de los otros clubes, no inventados."):T("merc_obj_cerrada","Ventana cerrada: puedes negociar y dejar el trato hecho.")));
  const inp=el("input","pick-buscar"); inp.type="search"; inp.placeholder="Busca un jugador o un club…"; inp.value=MERC_FILTRO.q||""; inp.style.margin="0 0 6px";
  po.cuerpo.appendChild(inp);
  const resBox=el("div","merc-res"), fp=el("div","fichas"), pinta=()=>pintarResultadosMercado(resBox,firma);
  [["pos","","Todas"],["pos","ARQ","ARQ"],["pos","DEF","DEF"],["pos","VOL","VOL"],["pos","DEL","DEL"],["joven",1,"Hasta 23"],["barato",1,"Me alcanza"]].forEach(([c,k,n])=>{
    const b=el("button","ficha",n), on=()=>c==="pos"?MERC_FILTRO.pos===k:!!MERC_FILTRO[c]; b.type="button"; b._on=on;
    /* se filtra acá mismo: antes cada toque repintaba el mercado entero y la página saltaba arriba */
    b.onclick=()=>{ if(c==="pos") MERC_FILTRO.pos=k; else MERC_FILTRO[c]=!MERC_FILTRO[c]; [].forEach.call(fp.children,x=>x.setAttribute("aria-pressed",x._on()?"true":"false")); pinta(); };
    b.setAttribute("aria-pressed",on()?"true":"false"); fp.appendChild(b);
  });
  po.cuerpo.appendChild(fp); po.cuerpo.appendChild(resBox);
  /* 7.9053 · búsqueda en vivo (sin Enter) y tolerante: "colo colo" encuentra "Colo-Colo", sin tildes */
  let tmr=null;
  inp.oninput=function(){ MERC_FILTRO.q=inp.value||""; clearTimeout(tmr); tmr=setTimeout(pinta,180); };
  pinta(); v.appendChild(po);

  /* --- vender jugadores (buscar comprador / rematar) --- */
  const pv=panel("Vender jugadores","💸");
  pv.cuerpo.appendChild(explica("«Buscar comprador» ofrece al jugador y espera interés. «Rematar» lo vende YA por el 40-55 % del valor: plata urgente, pero el directorio lo castiga."));
  E.plantel.filter(j=>!j.vendido&&!j.cedido&&!j.prestamo).sort((a,b)=>b.valor-a.valor).slice(0,12).forEach(j=>{
    const tiene=(E.ofertasPend||[]).some(o=>o.jid===j.n);
    pv.cuerpo.appendChild(tarjetaJug(j,j.pos+" · "+j.edad+" años · vale <b>"+plata(j.valor)+"</b>"+(j.contrato&&j.contrato.hasta<=E.anio?" · contrato vence este año":""),
      [[tiene?"Con oferta":"Buscar comprador",()=>buscarComprador(j),tiene?"gris":"",tiene],
       ["Rematar",()=>{ if(confirm("¿Rematar a "+j.n+" por ~"+plata(Math.round(j.valor*0.47))+"? El directorio no lo va a perdonar.")){ ventaFlash(j); render(); } },"rojo"]]));
  });
  v.appendChild(pv);

  /* --- cesiones a préstamo --- */
  const pc=panel("Cesiones a préstamo","🔄");
  pc.cuerpo.appendChild(explica("Un juvenil (hasta 23) se va una temporada a jugar a otro club, que le paga el sueldo. Vuelve con más nivel; mientras tanto no lo tienes. Sirve si acá no entra en el once."));
  const cedidos=E.plantel.filter(j=>!j.vendido&&j.cedido);
  cedidos.forEach(j=>pc.cuerpo.appendChild(tarjetaJug(j,j.pos+" · en "+escHtml(j.cedido.club)+" · vuelve en "+j.cedido.hasta)));
  const cedibles=E.plantel.filter(puedeCeder).sort((a,b)=>b.proy-a.proy).slice(0,10);
  cedibles.forEach(j=>pc.cuerpo.appendChild(tarjetaJug(j,_mjDatos(j),[["Ceder",()=>{ cederPrestamo(j); render(); }]])));
  if(!cedibles.length&&!cedidos.length) pc.cuerpo.appendChild(el("p","mini","No tienes juveniles para ceder ahora mismo."));
  v.appendChild(pc);
}
function _normBusq(t){ return String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim(); }
/* 7.9053 · recomendados del ayudante: lo que te FALTA, con el porqué */
function recomendadosMercado(){
  /* 7.9159 · no recomienda a quien no puedes inscribir (cupo de extranjeros lleno) */
  const pool=poolMercadoReal().filter(j=>typeof cupoPermite!=="function"||cupoPermite(j).ok);
  const mios=(E.plantel||[]).filter(j=>!j.vendido&&!j.cedido);
  const f=(typeof FORMACIONES!=="undefined"&&FORMACIONES[(E.tactica&&E.tactica.form)||"4-4-2"])||{def:4,vol:4,del:2};
  const cupo={ARQ:1,DEF:f.def,VOL:f.vol,DEL:f.del}, peor={};
  Object.keys(cupo).forEach(pos=>{ const t=mios.filter(j=>j.pos===pos).sort((a,b)=>b.nivel-a.nivel).slice(0,cupo[pos]);
    peor[pos]=t.length<cupo[pos]?0:t[t.length-1].nivel; });
  const caja=Math.max(1,E.plata||0);
  const cand=pool.filter(j=>j.nivel>=peor[j.pos]+3 && j.precio<=caja*1.4).map(j=>{
    const gana=j.nivel-peor[j.pos];
    return Object.assign({},j,{_por:gana/Math.max(1,j.precio)*100+gana*0.3,
      _porque:(peor[j.pos]?"Mejora tu "+j.pos+" más flojo del once ("+peor[j.pos]+" → "+j.nivel+")":"Te falta un "+j.pos+" titular")+(j.precio<=caja?" · te alcanza":" · se estira la caja")});
  }).sort((a,b)=>b._por-a._por);
  const out=[], porPos={}, porClub={};
  const cabe=j=>(porPos[j.pos]||0)<3 && (porClub[j.clubId]||0)<2;   /* variedad: máx 3 por puesto y 2 por club */
  const meter=j=>{ out.push(j); porPos[j.pos]=(porPos[j.pos]||0)+1; porClub[j.clubId]=(porClub[j.clubId]||0)+1; };
  cand.forEach(j=>{ if(out.length<10 && cabe(j)) meter(j); });
  /* si la caja no alcanza para nada, las mejoras más baratas con lo que te falta (vender o endeudarse) */
  if(out.length<4){
    const baratos=pool.filter(j=>j.nivel>=peor[j.pos]+3 && out.every(x=>x.n!==j.n)).sort((a,b)=>a.precio-b.precio);
    for(const j of baratos){
      if(out.length>=6) break;
      if(!cabe(j)) continue;
      meter(Object.assign({},j,{_porque:"Mejora tu "+j.pos+" ("+peor[j.pos]+" → "+j.nivel+"), pero te faltan "+plata(Math.max(0,j.precio-caja))+": habría que vender o endeudarse"}));
    }
  }
  /* 7.9159 · si ya tienes lo mejor del país, dilo con nombres: quién sirve para rotar y a quién traer si liberas un cupo */
  if(out.length<4){
    const ya=j=>out.some(x=>x.n===j.n);
    ["ARQ","DEF","VOL","DEL"].forEach(pos=>{ const j=pool.filter(x=>x.pos===pos&&x.precio<=caja&&!ya(x)).sort((a,b)=>b.nivel-a.nivel)[0]; if(j) out.push(Object.assign({},j,{_porque:"El mejor "+pos+" que te alcanza sin ocupar cupo: para pelear el puesto"})); });
    if(typeof cupoPermite==="function") poolMercadoReal().filter(j=>!cupoPermite(j).ok&&j.nivel>=peor[j.pos]+3&&j.precio<=caja).sort((a,b)=>b.nivel-a.nivel).slice(0,3).forEach(j=>out.push(Object.assign({},j,{_porque:"Mejora tu "+j.pos+" ("+peor[j.pos]+" → "+j.nivel+"), pero no te queda cupo de extranjero: libera uno antes"})));
  }
  pool.filter(j=>j.edad<=21 && (j.proy||0)>=j.nivel+8 && j.precio<=caja && out.indexOf(j)<0).sort((a,b)=>(b.proy-b.nivel)-(a.proy-a.nivel)).slice(0,3)
    .forEach(j=>out.push(Object.assign({},j,{_porque:"Apuesta a futuro: "+j.edad+" años, techo "+j.proy})));
  return out;
}
function pintarResultadosMercado(box,firma){
  box.innerHTML="";
  const q=_normBusq(MERC_FILTRO.q);
  const pool=q?((typeof poolMercadoReal==="function")?poolMercadoReal():[]):recomendadosMercado();
  if(!q) box.appendChild(el("h3","sub","Los que recomienda el ayudante"));
  const lista=pool.filter(j=>
    (!MERC_FILTRO.pos||j.pos===MERC_FILTRO.pos) &&
    (!MERC_FILTRO.joven||j.edad<=23) &&
    (!MERC_FILTRO.barato||j.precio<=E.plata) &&
    (!q || _normBusq(j.n).indexOf(q)>=0 || _normBusq(j.club).indexOf(q)>=0)
  ).sort((a,b)=>q?(b.nivel-a.nivel):0).slice(0, q?60:16);
  if(q) box.appendChild(el("p","mini",lista.length+" resultado(s) en todos los clubes"+(lista.length>=60?" (se muestran los 60 de más nivel)":"")+"."));
  if(!lista.length) box.appendChild(el("p","mini",q?"Nadie con esa búsqueda.":"El ayudante no encuentra nada que te mejore dentro de tu caja."));
  lista.forEach(j=>{
    const oj=E.ojeados&&E.ojeados[j.n], m=E.mesas&&E.mesas[j.n], viva=m&&_mesaViva(m);
    box.appendChild(tarjetaJug(j,_mjDatos(j)+"<br>Piden <b>"+plata(viva&&m.rota==null?m.pide:j.precio)+"</b> · sueldo "+plata(j.pidesueldo),
      [[viva&&m.rota!=null?"No contestan":(viva?"Seguir":"Negociar"),()=>modalComprar(j,firma),"verde"]].concat(oj?[]:[["Ojear "+plata(costoOjeo(j)),()=>ojear(j)]]),
      [j._porque&&"🧭 "+escHtml(j._porque),oj&&"🔍 "+escHtml([oj.caracter,oj.fisico,oj.techo,oj.humor].join(" · "))].filter(Boolean).join("<br>")));
  });
}
var MERC_FILTRO={pos:"",joven:false,barato:false,q:""};

/* 7.9159 · la mesa de comprar y vender vive en js/negociacion.js */
