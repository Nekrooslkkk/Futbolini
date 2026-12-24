"use strict";
/* ============================================================
   FUTBOLINI · dev-carrera.js  (7.9161)
   Chequeos de la carrera larga: que la plata y el nivel del plantel no se disparen solos y que cambiar de club no
   reinicie el mundo. economiaProblemas() lo usa el banco al cierre de cada temporada:
     TEMPS=10 bash test/banco.sh CC,UCH,UC PAL,COQ,LIM SW,UES,MAG   → la medición a 10 años
   ============================================================ */
const ECO_SOBRE=14, ECO_CAJA=5, ECO_VENTA=7000;   /* puntos sobre la fuerza del club · planillas anuales en la caja · la venta más cara (M) */
function economiaProblemas(){
  if(!E.nacio) return [];   /* partida anterior a 7.9161: la caja y los cracks que ya tenías se respetan */
  const f=[], F=fuerzaTablaPropia(), m=mediaPlantel(), pl=planillaAnual()||1;
  if(F!=null&&m-F>ECO_SOBRE&&!(E.flags&&E.flags.dios)) f.push("el plantel promedia "+Math.round(m)+" y el club es de "+F+" (subió solo)");
  const sinVentas=E.plata-(typeof libroVentas==="function"?libroVentas():0);   /* 7.9165 · vender a tres cracks llena la caja de verdad (Colo-Colo 2006): lo raro es llenarla sin vender a nadie */
  if(sinVentas>pl*ECO_CAJA&&sinVentas>montoEra(3000)) f.push("la caja tiene "+Math.round(E.plata)+" M, "+Math.round(E.plata/pl)+" planillas anuales");
  const crio=E.plantel.filter(j=>!j.real&&j.edad<=19&&j.nivel>84)[0]; if(crio) f.push(crio.n+" tiene "+crio.edad+" años y nivel "+crio.nivel);
  const caro=E.plantel.filter(j=>!j.vendido&&(j.valor||0)>ECO_VENTA*(j.real?1.4:1)*_infl()/INFL_2026)[0]; if(caro) f.push(caro.n+" vale "+Math.round(caro.valor)+" M (tope creíble "+ECO_VENTA+")");
  return f;
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"economia_club", area:"motor", n:"La caja, el plantel y los precios de tu partida son creíbles",
    arreglo:"js/dev-carrera.js economiaProblemas(); el nivel sale de js/motor.js nivelJuvenil(), nivelDeReferencia() y nuevoAnio().",
    fn:function(){ if(!E||!E.plantel) return _dok("sin partida"); const f=economiaProblemas();
      return f.length?_dmal(f.length+" cosa(s) fuera de rango",f):_dok("plantel "+Math.round(mediaPlantel())+" para un club de "+fuerzaTablaPropia()+" · caja "+plata(E.plata)); }});
  devDoctorRegistrar({id:"gente_propia", area:"contenido", n:"En PLOP cada club chileno habla con su gente: cuentas propias, frases que no comparte con nadie y nada de un año que no ha llegado",
    arreglo:"js/data-gente.js (frases por club) y js/gente.js (BARRIO, GENTE_ARMADA, fraseGente).",
    fn:function(){
      if(typeof GENTE_CLUB==="undefined") return _dmal("falta js/data-gente.js"); const f=[], T=temporadaHoy(), ids={}, min={gana:2,pierde:2,semana:4,pique:3};
      { const b0=_tempBase(2027).div; TEMP_DIVS.forEach(k=>(b0[k]||[]).forEach(i=>ids[i]=1)); } if(T) TEMP_DIVS.forEach(k=>T.div[k].forEach(i=>ids[i]=1));
      const L=Object.keys(ids); L.forEach(i=>{ if(!cuentasDe(i,2026)) f.push(i+": sin cuentas propias"); if(!BARRIO[idGente(i,2026)]) f.push(i+": falta en BARRIO (qué se come, dónde se juntan, el vecino, el grito)"); });
      const de={}; let n=0; Object.keys(GENTE_CLUB).forEach(k=>Object.keys(min).forEach(l=>{ const x=GENTE_CLUB[k][l]||[]; if(x.length<min[l]) f.push(k+"."+l+": "+x.length+" frase(s), mínimo "+min[l]);
        x.forEach(t=>{ const q=leerFrase(t); n++; if(q.txt.length>140) f.push(k+": frase de "+q.txt.length+" letras"); if(de[q.txt]&&de[q.txt]!==k) f.push("«"+q.txt.slice(0,40)+"» la dicen "+de[q.txt]+" y "+k); de[q.txt]=k; }); }));
      if(E) _enCopia(()=>{ E.anio=2012; Object.keys(GENTE_CLUB).forEach(k=>["gana","pierde","semana","pique"].forEach(l=>{ for(let i=0;i<4;i++){ const q=fraseGente(l,k,{yo:1,otro:0,rival:"X",local:true}); const a=q&&(q.txt.match(/\b20[1-3]\d\b/g)||[]).filter(y=>+y>2012); if(a&&a.length) f.push(k+" en 2012 habla de "+a[0]+": «"+q.txt.slice(0,50)+"»"); } }));
        E.anio=2026; const dichas={}; let rep=0; E.plopDichas=[]; E.club="UDC"; for(let i=0;i<24;i++){ const q=fraseGente("semana","UDC",{}); if(q){ if(dichas[q.txt]&&i<10) rep++; dichas[q.txt]=1; if(/ (de|a) el [a-z]/.test(q.txt)) f.push("«"+q.txt+"»: falta la contracción"); } } if(rep) f.push(rep+" repetidas en diez posts seguidos"); });
      return f.length?_dmal(f.length+" problema(s)",f.slice(0,20)):_dok(L.length+" clubes con voz · "+n+" frases propias, ninguna compartida, más "+Object.keys(GENTE_ARMADA).reduce((s,k)=>s+GENTE_ARMADA[k].length,0)+" plantillas de barrio");
    }});
  devDoctorRegistrar({id:"momento_clubes", area:"datos", n:"El que bajó se ve en rojo, en la división donde está hoy y con su porqué",
    arreglo:"js/temporada-2027.js ▸ [MOMENTO] y [ASCENSOS]; lo pinta pickerClubes()/elegirEpoca() en js/ui.js.",
    fn:function(){
      const T=temporadaHoy(); if(!T) return _dok("sin temporadas escritas"); const f=[], b=_tempBase(T.anio).div, nom=nombreDeClubTemp; let n=0; const pos=(D,i)=>TEMP_DIVS.findIndex(d=>D[d].indexOf(i)>=0);
      TEMP_DIVS.forEach((d,x)=>(b[d]||[]).forEach(i=>{ const y=pos(T.div,i), m=T.momento[i]; if(y===x) return; const bajo=y<0||y>x; n++; if(!m) f.push(nom(i)+(bajo?" bajó":" subió")+" y no tiene [MOMENTO]"); else if(m.malo!==bajo) f.push(nom(i)+": el momento dice lo contrario de lo que pasó"); }));
      Object.keys(T.momento).forEach(i=>{ const d=T.momento[i].d; if(d.length<90) f.push(nom(i)+": explicación muy corta"); if(/;/.test(d)) f.push(nom(i)+": el autor pidió escribirlo sin punto y coma"); if((d.match(/,/g)||[]).length>2) f.push(nom(i)+": demasiadas comas para sonar a conversación"); });
      return f.length?_dmal(f.length+" problema(s)",f):_dok(n+" clubes cambiaron de división en "+(T.anio-1)+", todos con su explicación");
    }});
  devDoctorRegistrar({id:"montos_a_escala", area:"motor", n:"Premios y decisiones pagan a la escala del club y de la época",
    arreglo:"js/caja-anual.js montoEra()/aEscala()/premioLiga(); los usan resolverDecision, requisitoCumplido, tirarEvento e ingresosAnuales (js/motor.js).",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      return _enCopia(()=>{ const f=[], pago=t=>{ const k=t/planillaAnual(); E.plantel.forEach(j=>{ j.sueldo=j.sueldo*k; }); };
        const cobra=()=>{ E.plata=1e6; const p0=E.plata; resolverDecision({id:"doc_esc",buzon:"finanzas",posturas:{},op:[{t:"x",ef:{plata:-200},bien:{txt:"",ef:{}},mitad:{txt:"",ef:{}},mal:{txt:"",ef:{}}}]},0); return p0-E.plata; };
        E.eraBase=1925; E.anio=1925; pago(90); if(ingresosAnuales().tv) f.push("en 1925 entran derechos de TV"); if(premioLiga(1)>70) f.push("el campeón de 1925 cobra "+premioLiga(1)+" M con una planilla de 90"); let c=cobra(); if(c>40) f.push("en 1925 una decisión de 200 cuesta "+c+" M");
        E.plata=30; if(!requisitoCumplido({req:{plata:200}}).ok) f.push("en 1925 una opción de 200 pide más de lo que cobra");
        E.eraBase="2026c"; E.anio=2026; pago(400); c=cobra(); if(c<60||c>100) f.push("a un club con planilla de 400 M una decisión de 200 le cuesta "+c+" M (debería ser cerca de 80)");
        E.eraBase=2026; pago(3000); c=cobra(); if(c!==200) f.push("a un grande una decisión de 200 le cuesta "+c+" M");
        return f.length?_dmal(f.length+" problema(s)",f):_dok("1925, Segunda y un grande pagan distinto por la misma decisión"); });
    }});
  devDoctorRegistrar({id:"reparto_anual", area:"motor", n:"La plata que sobra no se acumula para siempre: en enero alguien la pide",
    arreglo:"js/caja-anual.js decisionReparto(), reajustePorCaja() y el enganche de nuevoAnio.",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      const f=[]; let t="";
      ["sa_deportiva","club_social"].forEach(prop=>[0,1,2].forEach(i=>_enCopia(()=>{
        E.estatutos.propiedad=prop; const pl=planillaAnual(); E.plata=pl*6; E.capital=60; const d=decisionReparto(pl*2); if(!d){ f.push(prop+": con 6 planillas en caja nadie pide nada"); return; }
        if(d.reparto<pl*2*REPARTO_LEY-1) f.push(prop+": piden "+d.reparto+", menos que el 30 % de la utilidad"); if(!E.decPend.some(x=>x.id===d.id)) f.push(prop+": la decisión no quedó pendiente");
        const debe=-(d.op[i].ef.plata||0), a=E.plata, r=resolverDecision(d,i); if(!r) f.push(prop+": la opción «"+d.op[i].t+"» no se puede elegir"); else if(Math.abs((a-E.plata)-debe)>1) f.push(prop+": «"+d.op[i].t+"» cobró "+Math.round(a-E.plata)+" y decía "+Math.round(debe)); t=plata(d.reparto);
      })));
      _enCopia(()=>{ const pl=planillaAnual(); E.plata=pl*0.4; if(decisionReparto(0)) f.push("con la caja corta igual piden repartir"); const s0=reajustePorCaja(); if(s0) f.push("con la caja corta la planilla sube igual"); E.plata=pl*9; const s=reajustePorCaja(); if(!(s>0.1&&s<=0.15)) f.push("con 9 planillas en caja los sueldos subieron "+Math.round(s*100)+" %"); });
      if(!(window.nuevoAnio&&nuevoAnio._caja)) f.push("nuevoAnio no llama al reparto");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("dos modelos de club, tres salidas cada uno · con 6 planillas piden "+t);
    }});
  devDoctorRegistrar({id:"juveniles_creibles", area:"motor", n:"Los juveniles suben con un nivel de juvenil, aunque la cantera esté al máximo",
    arreglo:"js/motor.js nivelJuvenil() y JUV_NIVEL (medianas de los planteles escritos a mano).",
    fn:function(){
      const f=[], rr=azarFijo(semilla("juv|doctor")), q=(a,k)=>a.sort((x,y)=>x-y)[Math.floor((a.length-1)*k)]; let joyas=0;
      [[17,34,50],[18,42,58],[19,47,63],[20,52,68]].forEach(e=>{ const n=[]; for(let i=0;i<400;i++) n.push(nivelJuvenil(rr,e[0],100,68).nivel); const md=q(n,0.5), mx=q(n,1);
        if(md<e[1]||md>e[2]) f.push("a los "+e[0]+" años la mediana es "+md+" (debería ir de "+e[1]+" a "+e[2]+")"); if(mx>76) f.push("a los "+e[0]+" años apareció uno de nivel "+mx); });
      for(let i=0;i<1000;i++) if(nivelJuvenil(rr,18,100,68).proy>=83) joyas++;
      if(joyas<20||joyas>200) f.push(joyas+" de cada 1.000 son joyas con la cantera llena (deberían ser entre 20 y 200)");
      const alto=[]; for(let i=0;i<300;i++) alto.push(nivelJuvenil(rr,18,100,86).nivel); if(q(alto,0.5)<=52) f.push("un club grande no saca mejores juveniles que uno chico");
      return f.length?_dmal(f.length+" problema(s)",f):_dok("mediana por edad en rango · "+joyas+" joyas cada 1.000 con la cantera llena");
    }});
  devDoctorRegistrar({id:"relleno_sin_espiral", area:"motor", n:"Completar el plantel a fin de año no te regala figuras",
    arreglo:"js/motor.js rellenarPlantelLista(), nivelDeReferencia() y mejoraCedido(): se mira la fuerza del club, no E.ind.plantel (que las decisiones suben hasta 100).",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      return _enCopia(()=>{ const f=[], F=fuerzaTablaPropia()||60; E.ind.plantel=100; E.plantel=E.plantel.slice(0,8); const antes=E.plantel.slice(); rellenarPlantelLista();
        const nuevos=E.plantel.filter(j=>antes.indexOf(j)<0), mx=Math.max.apply(null,nuevos.map(j=>j.nivel)); if(!nuevos.length) f.push("no completó el plantel"); if(mx>Math.max(76,F+4)) f.push("con el índice de plantel en 100 llegó un relleno de nivel "+mx+" a un club de "+F);
        if(Math.abs(nivelDeReferencia()-F)>8) f.push("nivelDeReferencia() se aleja más de 8 de la fuerza del club");
        const j={nivel:70,proy:72,edad:20}; let mj=0; for(let i=0;i<60;i++) mj=Math.max(mj,mejoraCedido(j)); if(mj>4) f.push("un préstamo sube +"+mj+" a alguien que está a 2 de su techo");
        return f.length?_dmal(f.length+" problema(s)",f):_dok(nuevos.length+" juveniles, el mejor de nivel "+mx+" (club de "+F+")"); });
    }});
  devDoctorRegistrar({id:"mundo_sigue", area:"motor", n:"Al cambiar de club el mundo sigue: mismo año, mismas divisiones y el plantel que ese club tiene hoy", pesado:true,
    arreglo:"js/cambio-club.js aceptarClub() (DEL_MUNDO, _plantelRecibido) y `extra.sigue` en js/motor.js nuevaPartida().",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      const f=[]; let t="";
      [false,true].forEach(medio=>_enCopia(()=>{
        const como=medio?"a mitad de año: ":"al cierre: "; if(E.carrera.enParo||E.carrera.fin) return;
        E._bulkSim=true; E.flags.diosNoEchar=true; if(E.dinastia) E.dinastia.sucesionPendiente=false; if(temporadaCerrada()) nuevoAnio();
        if(medio) for(let k=0;k<5&&proximoPartido();k++) avanzarRapido(false);
        else { for(let k=0;k<12&&proximoPartido();k++){ if(E.dinastia) E.dinastia.sucesionPendiente=false; delegarCrisis(); avanzarRapido(true); } finDeTemporada(); if(E.liguillaPend) liguillaResolverAscenso(false); }
        delete E.flags.diosNoEchar;
        const anio=E.anio, viejo=E.club, bolsillo=E.personal.bolsillo; E.titulos.push("de prueba"); destituir("prueba del doctor");
        const o=ofertasDeTrabajo().concat(ofertaDeRescate())[0]; if(!o){ f.push(como+"nadie te llama"); return; }
        const divs=()=>JSON.stringify(E.ligaMod?Object.keys(E.ligaMod).map(k=>E.ligaMod[k].slice().sort()):0), d0=divs(), eran=cpuPlantel(o.id).map(j=>j.n), mios=E.plantel.filter(j=>!j.vendido).map(j=>j.n);
        if(!aceptarClub(o.id)){ f.push(como+"aceptarClub() no dejó asumir en "+o.id); return; }
        if(E.anio!==anio+1) f.push(como+"el año pasó de "+anio+" a "+E.anio); if(E.club!==o.id) f.push(como+"quedaste en "+E.club);
        if(!medio&&divs()!==d0) f.push(como+"las divisiones cambiaron con el cambio de club");
        if(E.ligaMod&&E.ligaMod[E.eraBase]&&E.ligaMod[E.eraBase].indexOf(E.club)<0) f.push(como+E.club+" no juega en la división "+E.eraBase);
        const siguen=E.plantel.filter(j=>eran.indexOf(j.n)>=0).length; if(eran.length>=16&&siguen<eran.length*0.5) f.push(como+"solo "+siguen+" de los "+eran.length+" jugadores que tenía el club");
        const alla=((E.cpu&&E.cpu.sq[viejo])||[]).map(j=>j.n); if(mios.filter(n=>alla.indexOf(n)>=0).length<mios.length*0.4) f.push(como+"tu club anterior perdió el plantel que le dejaste");
        if(E.cpu&&E.cpu.sq[E.club]) f.push(como+"tu plantel nuevo está duplicado en el mundo"); if(E.titulos.indexOf("de prueba")<0) f.push(como+"perdiste tus títulos");
        if(medio&&Math.abs(E.personal.bolsillo-bolsillo)>Math.max(60,bolsillo)) f.push(como+"tu bolsillo pasó de "+bolsillo+" a "+E.personal.bolsillo+" sin trabajar");
        const T=((E.archivo&&E.archivo.temps)||[]).filter(x=>x.anio===anio); if(T.length!==1) f.push(como+"el archivo tiene "+T.length+" veces la temporada "+anio); else if(T[0].descuadres) f.push(como+"la temporada archivada no cuadra ("+T[0].descuadres+")");
        if(!proximoPartido()) f.push(como+"el club nuevo no tiene partidos"); t+=(t?" · ":"")+viejo+" → "+E.club+" "+E.anio;
      }));
      return f.length?_dmal(f.length+" problema(s)",f):_dok(t||"sin club que cambiar");
    }});
  devDoctorRegistrar({id:"sin_club_no_juega", area:"interfaz", n:"Sin club no aparece «Jugar» ni la simulación rápida",
    arreglo:"js/ui.js pintarDock() y render(): miran E.carrera.enParo y E.carrera.fin.",
    fn:function(){
      if(!E||!E.carrera||typeof pintarDock!=="function") return _dok("sin partida");
      const f=[], mv=window.esMovil, enParo=E.carrera.enParo; window.esMovil=()=>true;
      try{ E.carrera.enParo=true; pintarDock(); const d=document.getElementById("dock"); if(d&&!d.classList.contains("oculto")&&d.querySelector(".dock-avanza")) f.push("la barra de abajo ofrece «"+d.querySelector(".dock-avanza").textContent.trim()+"» estando sin club"); }
      finally{ window.esMovil=mv; E.carrera.enParo=enParo; pintarDock(); }
      return f.length?_dmal(f.length+" problema(s)",f):_dok("la barra se esconde hasta que asumes en otro club");
    }});
  devDoctorRegistrar({id:"ofertas_creibles", area:"motor", n:"Te llaman clubes a la altura de tu nombre, y son los mismos si recargas",
    arreglo:"js/cambio-club.js ofertasDeTrabajo(), exigenciaDe() y clubTeVeta().",
    fn:function(){
      if(!E||!E.plantel) return _dok("sin partida");
      return _enCopia(()=>{ const f=[], ids=l=>l.map(x=>x.id).join(); E.flags.cisma=false; E.titulos=[]; E.rep=repDeInicio();
        const a=ofertasDeTrabajo(), r=ofertaDeRescate(); if(ids(a)!==ids(ofertasDeTrabajo())||ids(r)!==ids(ofertaDeRescate())) f.push("las ofertas cambian cada vez que se dibuja la pantalla");
        if(a.length+r.length<2) f.push("solo "+(a.length+r.length)+" club(es) para elegir"); if(a.length>3) f.push(a.length+" ofertas: es una lista, no un llamado");
        if(a.concat(r).some(o=>o.id===E.club)) f.push("te ofrecen el club que te acaba de echar"); if(a.some(o=>esClasico({rivalId:o.id}))) f.push("te llama el clásico rival");
        const mia=_fuerzaClubId(E.club); a.filter(o=>_fuerzaClubId(o.id)-mia>16).forEach(o=>f.push("te echan de un club de "+mia+" y te llama "+o.n+", de "+_fuerzaClubId(o.id)));
        const L=ligasDelMundo(), todos=L.reduce((x,l)=>x.concat(l.ids),[]); a.concat(r).forEach(o=>{ if(todos.indexOf(o.id)<0) f.push(o.id+" no existe en este mundo"); });
        E.rep={publica:15,credibilidad:15,prensa:20,dureza:40}; const b=ofertasDeTrabajo(); if(b.length&&b[0].exigencia>16) f.push("con el nombre por el suelo igual te llama "+b[0].n);
        E.carrera.clubes=(E.carrera.clubes||[]).concat((r.length?[r[0]]:[]).map(o=>({club:o.id,desde:E.anio-2,hasta:E.anio-1,titulos:[]}))); if(r.length&&ofertaDeRescate().some(o=>o.id===r[0].id)) f.push("vuelve a llamarte el club que te echó hace un año");
        return f.length?_dmal(f.length+" problema(s)",f):_dok(a.length+" llamados y "+r.length+" desde abajo: "+a.concat(r).map(o=>o.id).join(", ")); });
    }});
}

/* 7.9163 · estaba en js/data-fixture2026.js: el juego ya no carga el doctor */
devDoctorRegistrar({
  id:"fixture_primera_2026",
  area:"contenido",
  n:"Liga de Primera 2026: los 16 clubes tienen las 30 fechas (T13)",
  arreglo:"js/data-fixture2026.js, js/data-liga.js y js/data-grok.js. real es local-visita. El 2/10 UDC-Huachipato queda null.",
  fn:function(){
    var ids=["CC","UCH","UC","EVE","PAL","COQ","AUD","HUA","OHI","NUB","COB","CAL","LSE","DCO","UDC","LIM"];
    var mal=[];
    if(typeof FIXTURES_OFICIALES!=="object") return _dmal("no hay FIXTURES_OFICIALES");
    ids.forEach(function(id){
      var fx=(FIXTURES_OFICIALES[id]||{})[2026];
      if(!fx||fx.length!==30) mal.push(id+" no tiene 30 fechas");
    });
    var ohi=((FIXTURES_OFICIALES.OHI||{})[2026]||[]).filter(function(p){ return p.fecha===1; })[0];
    if(!ohi||ohi.rival!=="DCO"||ohi.local!==true||ohi.real!=="2-1") mal.push("la fecha 1 no es O'Higgins 2-1 D. Concepción");
    var cc20=((FIXTURES_OFICIALES.CC||{})[2026]||[]).filter(function(p){ return p.fecha===20; })[0];
    if(!cc20||cc20.real!=="1-2"||cc20.local!==false) mal.push("Colo-Colo fecha 20 (en la U) no es 1-2");
    var udc=((FIXTURES_OFICIALES.UDC||{})[2026]||[]).filter(function(p){ return p.fecha===23; })[0];
    if(!udc||udc.rival!=="HUA"||udc.real!==null) mal.push("U. de Concepción vs Huachipato del 2/10 no tiene que traer marcador");
    if(typeof CORTE_2026!=="object"||CORTE_2026.m!==10||CORTE_2026.d!==1) mal.push("el corte no está en el 1/10");
    if(!TABLA_2026_CORTE||!TABLA_2026_CORTE.CC||TABLA_2026_CORTE.CC.pts!==54||TABLA_2026_CORTE.CC.pj!==23) mal.push("la tabla del corte no tiene a Colo-Colo con 54 puntos");
    if(!TABLA_2026_CORTE.UDC||TABLA_2026_CORTE.UDC.pj!==22||!TABLA_2026_CORTE.HUA||TABLA_2026_CORTE.HUA.pj!==22) mal.push("UDC o Huachipato no están en 22 PJ");
    for(var n=1;n<=30;n++){
      var visto={}, pares=0, roto=false;
      ids.forEach(function(id){
        var fx=(FIXTURES_OFICIALES[id]||{})[2026]||[];
        var m=null;
        for(var i=0;i<fx.length;i++) if(fx[i].fecha===n) m=fx[i];
        if(!m){ roto=true; return; }
        var casa=m.local?id:m.rival, vis=m.local?m.rival:id;
        var k=casa<vis?casa+"-"+vis:vis+"-"+casa;
        if(visto[k]) return;
        if(visto[casa]||visto[vis]) roto=true;
        visto[k]=1; visto[casa]=visto[vis]=1; pares++;
        var otro=((FIXTURES_OFICIALES[m.rival]||{})[2026]||[]).filter(function(p){ return p.fecha===n; })[0];
        if(!otro||otro.rival!==id||otro.local===m.local||otro.real!==m.real){ mal.push("fecha "+n+" "+id+" no calza con "+m.rival); }
      });
      if(roto||pares!==8) mal.push("fecha "+n+" no cierra en 8 partidos");
    }
    return mal.length?_dmal(mal[0], mal.slice(0,8)):_dok("16 clubes × 30 fechas, corte al 1/10, Colo-Colo 54 pts");
  }
});

