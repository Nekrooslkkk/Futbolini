"use strict";
/* ============================================================
   FUTBOLINI · dev-partido.js — 7.9156 · el doctor revisa el partido: preguntas, tarjetas, órdenes, VAR y córners
   Todo se mide sobre partidos aparte (iniciarPartido con la partida clonada) y se devuelve como estaba.
   ============================================================ */
/* presta un partido de prueba; fn(P) puede romper lo que quiera */
function _docPartidoVivo(fn,modo){
  const molde=(E&&E.calendario||[]).filter(p=>p&&p.tipo==="liga")[0]; if(!molde) return null;
  const snap=clonarPartida(E), pa=P_ACTUAL, cv=_cvSt, viva=cvCanchaViva, bulk=E._bulkSim, mc=_momCache, ce=cvCongelada;
  try{ E._bulkSim=true; const P=iniciarPartido(Object.assign({},molde,{jugado:false}),modo||"dirigir"); P.apoyo=P.apoyo||{hinchada:50,plantel:50,criterio:50,momentos:0}; return fn(P); }
  finally{ restaurarPartida(snap); if(bulk) E._bulkSim=bulk; P_ACTUAL=pa; _cvSt=cv; cvCanchaViva=viva; cvCongelada=ce; _momCache=mc; }
}
/* cada situación, forzada: que arme 4 opciones o más, con nombres de verdad, y que elegirlas no rompa nada */
function devMomentosVivos(){
  const f=[], det=[]; let ops=0, cambios=0, gritos=0; const mal=t=>/undefined|null|NaN|\[object|Infinity|\(\)|  /.test(t)||/\b(vos|tenés|podés|querés|sabés|hacés)\b/i.test(t);
  const prep={
    roja_mia:P=>{ const j=P.once.find(x=>x.pos==="DEF"); expulsar(P,j,P.min,true); P._urg={tipo:"roja",quien:j.n,pos:j.pos}; },
    roja_rival:P=>{ const j=P.rivalPlantel.find(x=>x.pos==="DEF"); expulsar(P,j,P.min,true); P._urg={tipo:"rojaRival",quien:j.n,pos:j.pos}; },
    cambio_rival:P=>{ P.gl=P.part.local?1:0; P.gv=P.part.local?0:1; let ev=null; for(let i=0;i<60&&!(ev&&ev.cambioPlan);i++) ev=rivalMueve(P,70); P._urg=ev; },
    comienzo:P=>{ P.min=12; }, amarilla:P=>{ const j=P.once.find(x=>x.pos==="DEF"); P.amar={}; P.amar[j.n]=1; P.amarRiv={}; P.amarRiv[P.rivalPlantel[3].n]=1; },
    cansado:P=>{ P.once[6].cansancio=20; }, gol_recibido:P=>{ anotaRival(P,P.min-2); }, encerrados:P=>{ P.dom=[1,2,3,4].map(m=>({m:m,v:-0.6})); }, no_entra:P=>{ P.dom=[1,2,3,4].map(m=>({m:m,v:0.6})); P.stats.remMio=12; },
    arquero_rival:P=>{ P.stats.arcMio=7; }, cuidar_uno:P=>{ P.min=82; anotaPropio(P,60); }, ultima_carga:P=>{ P.min=86; anotaRival(P,40); }, goleador:P=>{ anotaPropio(P,40); }, tribuna:P=>{ P.part.local=true; P.apoyo.hinchada=20; },
    cabros:P=>{ P.min=70; anotaPropio(P,20); anotaPropio(P,30); const j=bancaPartido(P).find(x=>x.pos!=="ARQ"); if(j) j.edad=18; }, goleada_en_contra:P=>{ [10,20,30].forEach(m=>anotaRival(P,m)); }, arbitro:P=>{ P.tarjetas=["a","b","c"]; }, clima:P=>{ P.part.clima="lluvia"; }, clasico:P=>{ P.clasico=true; }};
  SITUACIONES.forEach(function(s){
    const climas=s.id==="clima"?["lluvia","viento","calor"]:[null];
    climas.forEach(function(cl){ let n=1; for(let k=0;k<n;k++){ const r=_docPartidoVivo(function(P){
      P.min=60; P.stats.remMio=5; if(prep[s.id]) prep[s.id](P); if(cl) P.part.clima=cl;
      const x=lecturaVivo(P), d=s.cuando(P,x); if(!d) return "nunca aparece (cuando() no da con la situación armada)";
      const m=s.arma(P,d,x), l=(m&&m.op||[]).filter(Boolean); n=l.length;
      if(k===0){ ops+=l.length; if(l.length<4) return "solo "+l.length+" opciones"; const tx=[m.t,m.d].concat(l.map(o=>o.t),l.map(o=>o.d)).join(" | "); if(mal(tx)) return "texto roto: "+tx.slice(0,200);
        if(l.some(o=>!Object.keys(o.ef||{}).length&&!(o.ex||[]).length)) return "hay una opción que no dice qué hace"; }
      const o=l[k], once0=P.once.map(j=>j.n).join(), c0=P.cambios, foto=()=>[P.ataque,P.orden,P.desgaste,P.riesgoPlan,P.empuje].map(v=>(v||0).toFixed(3)).join(), f0=foto();
      aplicarMomento(P,o.ef); if(o.hace) o.hace(P);
      const esCambio=(o.ex||[]).some(e=>e[0]==="🔄"); if(esCambio){ cambios++; if(P.cambios!==c0+1||P.once.map(j=>j.n).join()===once0) return "«"+o.t+"» dice que cambia a un jugador y no lo cambia"; }
      if((o.ex||[]).some(e=>e[0]==="📣"||e[0]==="👤")){ gritos++; if(!Object.keys(P._gritos||{}).length) return "«"+o.t+"» no le llega a la cancha"; }
      if(Object.keys(o.ef||{}).length&&foto()===f0) return "«"+o.t+"» no mueve nada";
      return ""; }); if(r) { f.push(s.id+(cl?" ("+cl+")":"")+": "+r); break; } if(r===null) return; } });
  });
  det.push(SITUACIONES.length+" situaciones, "+ops+" opciones ("+cambios+" con cambio de jugador de verdad, "+gritos+" que se ven en la cancha)");
  /* en partidos de verdad: ¿salen, o se queda en la lista genérica? */
  let mom=0, viv=0, triv=0; const vist={};
  for(let k=0;k<14;k++) _docPartidoVivo(function(P){ let g=0; while(!P.terminado&&P.min<90&&g++<200){ if(P.momentoIdx<P.momentos.length&&P.min>=P.momentos[P.momentoIdx]){ const m=momentoActual(P); mom++; if(m.tipo==="trivia") triv++; else if(m.sit){ viv++; vist[m.sit]=1; } P.momentoIdx++; const o=elige(m.op); if(m.tipo!=="trivia"&&!o.doping){ aplicarMomento(P,o.ef); if(o.hace) o.hace(P); } }
    const ev=tickPartido(P); actualizarStats(P,ev); actualizarApoyo(P); momentoUrgente(P,ev); } });
  if(mom&&viv<(mom-triv)*0.6) f.push("solo "+viv+" de "+(mom-triv)+" preguntas salen de lo que pasa en el partido");
  if(Object.keys(vist).length<7) f.push("en 14 partidos solo aparecieron "+Object.keys(vist).length+" situaciones distintas");
  det.push("14 partidos: "+(mom/14).toFixed(1)+" preguntas por partido, "+viv+" sobre lo que pasa, "+triv+" trivias, "+(mom-viv-triv)+" generales · "+Object.keys(vist).length+" situaciones distintas");
  return {f:f,det:det};
}
devDoctorRegistrar({id:"momentos_vivos", area:"motor", pesado:true, n:"Las preguntas del partido salen de lo que pasa (roja, cansado, cambio del rival, tribuna…) y cada opción hace lo que dice",
  arreglo:"js/momentos.js (SITUACIONES, situacionViva, momentoUrgente) · js/partido.js momentoActual · js/ui-partido.js mostrarMomento (o.hace)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); const r=devMomentosVivos(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(r.det.join(" · ")); }});

/* tarjetas con reglamento, suspensión, diez en la cancha, y el cambio que cambia algo */
devDoctorRegistrar({id:"tarjetas_reglamento", area:"motor", n:"Dos amarillas son roja (para los dos equipos), el expulsado no vuelve, la cancha queda con diez y se pierde la fecha siguiente",
  arreglo:"js/partido.js (tarjetaTramo, expulsar, cerrarTarjetas, estaSuspendido, HOMBRE_MENOS, hacerCambio) · js/cancha.js (_cvExpulsados, _cvNombres)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); const f=[], det=[];
  _docPartidoVivo(function(P){
    P.min=50; const p0=peligro(P); let ev=null, g=0; P.amar={}; while(g++<900&&!(ev&&ev.tipo==="roja")) ev=tarjetaTramo(P,50,true);
    if(!ev||ev.tipo!=="roja"){ f.push("con 900 amarillas nadie vio la segunda"); return; }
    const pasados=Object.keys(P.amar).filter(n=>P.amar[n]>=2&&P.once.some(j=>j.n===n)); if(pasados.length) f.push(pasados[0]+" tiene dos amarillas y sigue jugando");
    if(P.once.length!==10||P.diezYo!==1) f.push("tras la roja hay "+P.once.length+" en cancha"); const ido=E.plantel.find(j=>j.n===ev.quien);
    if(bancaPartido(P).indexOf(ido)>=0) f.push("el expulsado puede volver a entrar desde la banca");
    const p1=peligro(P); if(!(p1.yo<p0.yo*0.85&&p1.el>p0.el*1.1)) f.push("jugar con diez casi no pesa (tus llegadas ×"+(p1.yo/p0.yo).toFixed(2)+", las de ellos ×"+(p1.el/p0.el).toFixed(2)+")");
    const st=_cvNuevoEstado(P); _cvExpulsados(st,P,false); const enC=st.jug.filter(p=>p.mio===true).length, noms=_cvNombres(P); if(enC!==10) f.push("en la cancha siguen "+enC+" tuyos");
    const k=P._fuera.yo[0]; if(noms.length!==11||noms[k]!=="") f.push("los nombres de la cancha se corrieron con la expulsión");
    for(let t=0;t<30;t+=0.05) _cvStep(null,0.05,st); if(!st.jug[k].oculto) f.push("el expulsado no se va de la cancha"); if(st.own===k) f.push("el expulsado sigue con la pelota");
    const part=P.part; P.amar={}; const s=cerrarTarjetas(P); if(!s.some(x=>x.n===ido.n)) f.push("la roja no deja suspendido"); if(!estaSuspendido(ido,part)) f.push("el suspendido puede jugar la próxima"); 
    const sig=(E.calendario||[]).findIndex(c=>c&&c.tipo==="liga"); if(sig>=0){ const i0=E.idx; E.idx=sig; if(onceIdeal().indexOf(ido)>=0) f.push("el suspendido sale en el once"); E.idx=i0; }
    cerrarTarjetas({part:part,amar:{}}); if(estaSuspendido(ido,part)) f.push("cumplió la fecha y sigue suspendido");
    const otro=E.plantel.find(j=>j!==ido&&!j.vendido); otro.amarillas={liga:TARJ.limites[0]-1}; const am={}; am[otro.n]=1; cerrarTarjetas({part:part,amar:am}); if(!estaSuspendido(otro,part)) f.push("con "+TARJ.limites[0]+" amarillas nadie queda suspendido");
    det.push("con diez: tus llegadas ×"+(p1.yo/p0.yo).toFixed(2)+", las de ellos ×"+(p1.el/p0.el).toFixed(2)); });
  _docPartidoVivo(function(P){ P.min=50; P.amarRiv={}; let ev=null,g=0; while(g++<900&&!(ev&&ev.tipo==="rojaRival")) ev=tarjetaTramo(P,50,false); if(P.rivalPlantel.length!==10||!P.diezEl) f.push("al rival no lo expulsan nunca"); 
    const st=_cvNuevoEstado(P); _cvExpulsados(st,P,true); if(st.jug.filter(p=>p.mio===false).length!==10) f.push("el rival expulsado sigue en la cancha"); });
  _docPartidoVivo(function(P){ P.min=60; P.cansancio=8; const d=P.once.filter(j=>j.pos==="DEF")[0], n=bancaPartido(P).filter(j=>j.pos==="DEL")[0]; if(!d||!n) return; const a0=P.ataque,o0=P.orden; hacerCambio(P,d,n); if(!(P.ataque>a0&&P.orden<o0&&P.cansancio<8)) f.push("sacar un defensa y meter un delantero no cambia nada"); });
  return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok("roja, suspensión y diez en cancha para los dos equipos · "+det.join(" · ")); }});

/* los gritos: se devuelven exactos y se ven en la cancha */
devDoctorRegistrar({id:"gritos_banda", area:"motor", n:"Las órdenes desde la banda se ven en la cancha y, al apagarlas, devuelven justo lo que cambiaron",
  arreglo:"js/gritos.js · js/cancha.js (_cvPlanVivo, _cvPesoOrden)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const f=[], det=[];
  _docPartidoVivo(function(P){ const foto=()=>[P.ataque,P.orden,P.riesgoPlan,P.desgaste,P.cierre||0].map(v=>v.toFixed(6)).join(), f0=foto();
    GRITOS.forEach(g=>{ P._nGritos=0; if(!gritoPoner(P,g.id,null,true)){ f.push(g.id+": no se puede pedir"); return; } if(foto()===f0) f.push(g.id+": no mueve nada"); gritoSacar(P,g.id); if(foto()!==f0) f.push(g.id+": al apagarlo no vuelve como estaba"); });
    P._nGritos=0; gritoPoner(P,"izq",null,true); gritoPoner(P,"der",null,true); if(gritoActivo(P,"izq")) f.push("izquierda y derecha a la vez"); ["corto","arriba","marca","calma"].forEach(i=>gritoPoner(P,i,null,true)); if(Object.keys(P._gritos).length>GRITOS_MAX) f.push("quedan "+Object.keys(P._gritos).length+" órdenes prendidas a la vez"); });
  /* en la cancha: 70 s de juego con cada orden contra 70 s sin nada */
  const mide=function(pone){ return _docPartidoVivo(function(P){ E.tactica.bloque="Medio"; E.tactica.mentalidad="Equilibrado"; pone(P); const st=_cvNuevoEstado(P); let y=0,x=0,n=0,cerca=0,nm=0; for(let t=0;t<240;t+=0.05){ st.pl=null; _cvPlanVivo(st,P); const pl=st.pl; _cvStep(null,0.05,st); st.pl=pl; const o=st.own>=0?st.jug[st.own]:null; if(o&&o.mio===true){ y+=o.y; n++; } x+=st.jug.filter(p=>p.mio===true&&p.rol==="def").reduce((a,p)=>a+p.x,0)/4; if(pl.marca&&o&&o.mio!==true){ nm++; const a=st.jug[pl.marca.mi],b=st.jug[pl.marca.ri]; if(Math.hypot((a.x-b.x)*105,(a.y-b.y)*68)<6) cerca++; } } return {y:n?y/n:0.5,x:x/4800,cerca:nm?cerca/nm:1}; }); };
  const I=mide(P=>{ gritoPoner(P,"izq",null,true); }), D=mide(P=>{ gritoPoner(P,"der",null,true); }), U=mide(P=>{ gritoPoner(P,"arriba",null,true); }), A=mide(P=>{ gritoPoner(P,"atras",null,true); }), M=mide(P=>{ gritoPoner(P,"marca",null,true); });
  if(I&&D){ if(D.y-I.y<0.1) f.push("cargar por la izquierda o por la derecha se ve igual en la cancha ("+I.y.toFixed(2)+" y "+D.y.toFixed(2)+")"); if((U.x-A.x)*105<5) f.push("la línea casi no se mueve entre «achiquen» y «todos atrás» ("+((U.x-A.x)*105).toFixed(1)+" m)"); if(M.cerca<0.5) f.push("el que marca encima casi nunca está cerca ("+Math.round(M.cerca*100)+" % del tiempo que la tiene el rival)");
    det.push("la pelota se carga "+Math.round(Math.abs(D.y-I.y)*68)+" m de un lado a otro · la línea sube "+((U.x-A.x)*105).toFixed(0)+" m · marca encima a menos de 6 m el "+Math.round(M.cerca*100)+" % del tiempo que la tiene el rival"); }
  return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det.join(" · ")); }); }});

/* VAR y córner: primero se ve en la cancha, después lo dice la pantalla, y el gol no se arma dos veces */
devDoctorRegistrar({id:"var_y_corner", area:"motor", pesado:true, n:"El gol se ve antes del VAR (anulado no se festeja ni saca del medio) y el córner del motor se tira en la cancha",
  arreglo:"js/cancha.js (cvEventoMotor, cvGolAntes, cvGolAnulado, cvOrdenarCorner, _cvOrdenCorner2) · js/ui-partido.js (mostrarVar, pasoEnVivo)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const f=[], det=[]; let tCor=[], tVar=[], cum={}, tot={}, arrN=0;
  const corre=function(P,seg,hasta){ const st=_cvSt; let t=0; for(;t<seg&&!hasta();t+=0.05){ if(st.espera) st.espera.tope=Date.now()+60000; P._celHasta=0; _cvStep(P,0.05); } return t; };
  for(let k=0;k<8;k++) _docPartidoVivo(function(P){ cvCanchaViva=function(){ return true; }; P_ACTUAL=P; P.min=30; const mio=k%2===0, anula=k%4>=2; _cvSeed(P); _cvSt._P=P; for(let t=0;t<4+k;t+=0.05) _cvStep(P,0.05);
    let visto=0; const ev={tipo:"varCheck",kind:mio?"gol":"golRival",min:30,pre:mio?prepararGol(P):prepararGolRival(P)}, st=_cvSt; st.seq=null; st.saque=null;
    if(!cvEventoMotor(P,ev,function(){ visto++; })){ f.push("el gol en revisión no pasa por la cancha"); return; }
    tVar.push(corre(P,40,()=>visto>0)); if(!visto){ f.push("VAR: la pantalla nunca se entera ("+ev.pre.tipo+")"); return; }
    if(!(st.seq&&st.seq.red)) f.push("VAR: se revisa un gol que todavía no entró"); if(P.gl+P.gv) f.push("VAR: el marcador cambió antes de la revisión");
    if(anula){ cvGolAnulado(P); let medio=false; corre(P,3,()=>{ if(st.ball.x===0.5&&st.ball.y===0.5) medio=true; return false; }); if(medio) f.push("VAR: gol anulado y sacan del medio"); if(st.golVisto) f.push("VAR: el gol anulado sigue pendiente"); }
    else { const s=st.seq; if(mio) anotaPropio(P,30,ev.pre); else anotaRival(P,30,ev.pre); _cvStep(P,0.05); if(st.orden||(st.seq&&st.seq!==s)) f.push("VAR: el gol validado se juega de nuevo"); if((P.golesDetalle||[]).length&&P.golesDetalle[0].quien!==ev.pre.j.n) f.push("VAR: lo anota otro"); if(st.golVisto) f.push("VAR: gol validado que sigue pendiente"); } });
  for(let k=0;k<24;k++) _docPartidoVivo(function(P){ cvCanchaViva=function(){ return true; }; P_ACTUAL=P; P.min=30; const mio=k%3!==2, res=["gol","atajada","afuera","despeje"][k%4]; _cvSeed(P); _cvSt._P=P; for(let t=0;t<3+k%7;t+=0.05) _cvStep(P,0.05); const st=_cvSt; st.seq=null;
    const pre=cornerDecide(P,mio); pre.res=res; let visto=0; if(!cvEventoMotor(P,{tipo:"corner",min:30,aFavor:mio,pre:pre},function(){ visto++; })){ f.push("el córner no llega a la cancha"); return; }
    let saco=false; const t=corre(P,45,()=>{ if((st.saque&&st.saque.tipo==="corner")||(st.parado&&st.parado.tipo==="corner")) saco=true; return visto>0; }); tCor.push(t); tot[res]=(tot[res]||0)+1;
    if(!visto){ f.push("córner ("+res+"): la pantalla nunca se entera"); return; } if(!saco) f.push("córner ("+res+"): nadie fue al banderín");
    if(res==="gol"){ if(!(st.seq&&st.seq.red)) f.push("córner de gol sin la pelota en la red"); if(st.seq&&st.seq.fisico) cum.gol=(cum.gol||0)+1; else arrN++; centroCorner(P,pre,mio); const s=st.seq; _cvStep(P,0.05); if(st.orden||(st.seq&&st.seq!==s)) f.push("córner de gol que se juega dos veces"); }
    else if(st.ultimoRemate) cum[res]=(cum[res]||0)+1; });
  const med=l=>l.slice().sort((a,b)=>a-b)[l.length>>1]||0; const hechos=Object.keys(cum).reduce((s,k)=>s+cum[k],0), todos=Object.keys(tot).reduce((s,k)=>s+tot[k],0);
  if(hechos<todos*0.55) f.push("solo "+hechos+" de "+todos+" córners terminan jugados en la cancha"); if(med(tCor)>14) f.push("un córner tarda "+med(tCor).toFixed(0)+" s: el partido se hace eterno"); if(Math.max.apply(null,tCor)>24) f.push("hubo un córner de "+Math.max.apply(null,tCor).toFixed(0)+" s");
  det.push("VAR: el gol se ve a los "+med(tVar).toFixed(1)+" s y recién ahí se revisa"); det.push("córners: "+hechos+" de "+todos+" jugados hasta el final (mediana "+med(tCor).toFixed(1)+" s; "+JSON.stringify(cum)+")");
  const u=f.filter((x,i)=>f.indexOf(x)===i); return u.length?_dmal(u.length+" problema(s)",u.concat(det)):_dok(det.join(" · ")); }); }});

/* cuántas tarjetas saca el juego en un torneo chileno: Observatorio del Fútbol CIES (marzo 2024 – marzo 2025) 5,90 por partido y 0,35 rojas */
devDoctorRegistrar({id:"tarjetas_chile", area:"motor", n:"Las tarjetas y las rojas por partido se parecen a las del fútbol chileno (5,9 y 0,35), a los dos equipos por igual",
  arreglo:"js/partido.js TARJ (yo, el, directa, conAmarilla)",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){
    const r={n:0,mias:0,suyas:0,rojas:0}, N=260; _docPartidoVivo(function(){ const molde=E.calendario.filter(p=>p&&p.tipo==="liga"), limpia=clonarPartida(E);
      for(let k=0;k<N;k++){ E._bulkSim=true; const P=iniciarPartido(Object.assign({},molde[k%molde.length],{jugado:false}),"simular"); let g=0; while(!P.terminado&&P.min<90&&g++<200){ const ev=tickPartido(P); if(ev&&/^(tarjeta|roja)Rival$/.test(ev.tipo)) r.suyas++; else if(ev&&/^(tarjeta|roja)$/.test(ev.tipo)) r.mias++; }
        r.n++; r.rojas+=(P.expulsados||[]).length+(P.expulsadosRiv||[]).length; if(k%30===29) restaurarPartida(limpia); } });
    const f=[]; if(!r.n) return _dok("sin fechas de liga"); const t=(r.mias+r.suyas)/r.n, ro=r.rojas/r.n, txt=t.toFixed(1)+" tarjetas por partido ("+(r.mias/r.n).toFixed(1)+" tuyas, "+(r.suyas/r.n).toFixed(1)+" de ellos) y "+ro.toFixed(2)+" rojas";
    if(t<4.2||t>8) f.push(txt+": en Chile son 5,9"); if(ro<0.15||ro>0.62) f.push(txt+": en Chile son 0,35 rojas"); if(r.mias>r.suyas*1.6||r.suyas>r.mias*1.6) f.push(txt+": las tarjetas caen siempre para el mismo lado");
    return f.length?_dmal(f.length+" problema(s)",f):_dok(txt); }); }});

/* 7.9163 · LA PELOTA NO SE MUEVE SOLA. El autor lo vio en un penal del motor: la pelota salió con el jugador a varios metros. Esto mira
   cuadro por cuadro: cada vez que la pelota cambia de golpe su movimiento tiene que haber alguien encima (o el palo, la valla, la red), nadie
   es "dueño" de una pelota lejana, y si alguien aparece en otro lado es con el corte de cámara tapando la pantalla */
function devPelotaSola(){
  const F=CV_FIS, dt=1/30, M={n:0,dueno:0,lejos:0,mal:{},corte:0}, usado={};
  const mide=function(st,seg,etq,hasta){ let px=st.ball.x, py=st.ball.y, vx=0, vy=0, ini=true, cor=st.cortes||0, otra=st.otraPelota||0, palo=st.alPalo||0;
    const pos=st.jug.map(p=>({x:p.x,y:p.y}));
    for(let i=0;i<seg/dt;i++){ if(hasta&&hasta(st)) break; _cvStep(null,dt,st); M.n++; const b=st.ball, nx=(b.x-px)*F.L/dt, ny=(b.y-py)*F.A/dt, dv=Math.hypot(nx-vx,ny-vy);
      const corto=cor!==(st.cortes||0), salto=st.jug.some((p,k)=>!p.fuera&&!p.oculto&&Math.hypot((p.x-pos[k].x)*F.L,(p.y-pos[k].y)*F.A)/dt>14); st.jug.forEach((p,k)=>{ pos[k].x=p.x; pos[k].y=p.y; });
      if(corto){ cor=st.cortes||0; const t=cvCorteTapa(st); if(!t||t.u<0.97) M.corte++; px=b.x; py=b.y; ini=true; continue; }
      if(salto) M.mal[etq+": un jugador aparece en otro lado"]=(M.mal[etq+": un jugador aparece en otro lado"]||0)+1;
      const cambio=otra!==(st.otraPelota||0)||palo!==(st.alPalo||0); otra=st.otraPelota||0; palo=st.alPalo||0;
      if(st.own>=0){ M.dueno++; if(_cvDistM(st.jug[st.own],b)>(st.jug[st.own].rol==="gk"?2.8:1.8)) M.lejos++; }
      if(!ini&&!cambio&&dv>4&&(b.z||0)*F.alto<3&&b.x>0.004&&b.x<0.996&&b.y>-0.03&&b.y<1.03){ let d=99; st.jug.forEach(p=>{ if(!p.fuera&&!p.oculto) d=Math.min(d,_cvDistM(p,b),Math.hypot((p.x-px)*F.L,(p.y-py)*F.A)); }); if(d>2.7) M.mal[etq]=(M.mal[etq]||0)+1; }
      px=b.x; py=b.y; vx=nx; vy=ny; ini=false; } };
  const calienta=function(k){ const st=_cvNuevoEstado(null); for(let i=0;i<50+k*37;i++) _cvStep(null,dt,st); return st; };
  { const st=calienta(1); mide(st,150,"juego abierto"); usado.laterales=st.laterales||0; usado.salidas=st.otraPelota||0;
    if(!usado.laterales){ mide(st,60,"juego abierto"); const F0=st.ball; st.saque=null; st.own=-1; st.pase=null; F0.x=0.4; F0.y=0.99; F0.z=0; F0.vx=1; F0.vy=8; st.ultToque=true; mide(st,14,"lateral"); usado.laterales=st.laterales||0; if(!usado.laterales) M.mal["pelota afuera por el costado: nadie hizo el lateral"]=1; } }
  ["penal","tiro libre","cabeza","autogol","rebote","jugada"].forEach(function(t){ for(let k=0;k<4;k++){ const st=calienta(k); cvGolEnCancha(st,k%2===0,"x",30,{tipo:t,noms:[]},""); let red=false; mide(st,34,"gol de "+t,s=>{ if(s.seq&&s.seq.red) red=true; return red; }); if(!red) M.mal["gol de "+t+": no entró"]=1; } });
  { const st=calienta(2); _cvArmarGol(st,1,"x",30,{tipo:"jugada",guion:true,noms:[]}); mide(st,30,"gol de emergencia",s=>!!(s.seq&&s.seq.red)); }
  [["penal","atajada"],["penal","afuera"],["penal","palo"],["libre","barrera"],["libre","palo"],["libre","atajada"],["corner","despeje"],["corner","afuera"]].forEach(function(q){ for(let k=0;k<2;k++){ const st=calienta(k+1); cvParadoArmar(st,{tipo:q[0],mio:!k,res:q[1],gol:-1}); mide(st,20,q[0]+" "+q[1],s=>!s.parado&&!s.orden&&!s.corte); if(st.golDentro||(st.seq&&st.seq.red)) M.mal[q[0]+" "+q[1]+": terminó en gol"]=1; } });
  return {M:M,usado:usado};
}
devDoctorRegistrar({id:"pelota_sola", area:"motor", pesado:true, n:"La pelota solo cambia de rumbo si alguien la toca, el dueño la tiene al pie y nadie aparece en otro lado sin un corte de cámara",
  arreglo:"js/pelota-parada.js (cvParadoArmar, _cvParadoPaso, _cvSaquePaso, cvCorte) · js/cancha.js (_cvPasoGol, _cvJuego, _cvControlar)",
  fn:function(){ return _dazar(function(){ const r=devPelotaSola(), M=r.M, f=Object.keys(M.mal).map(k=>k+" · "+M.mal[k]+" vez/veces"+(/: /.test(k)?"":" la pelota se movió sin nadie a 2,7 m"));
    if(M.lejos) f.push("en "+M.lejos+" de "+M.dueno+" cuadros la pelota está a más de 1,8 m de su dueño"); if(M.corte) f.push(M.corte+" cambio(s) de escena sin que el corte tape la pantalla");
    const det=M.n+" cuadros · "+r.usado.salidas+" pelotas afuera y "+r.usado.laterales+" laterales en 150 s"; return f.length?_dmal(f.length+" problema(s)",f.concat(det)):_dok(det); }); }});

/* 7.9164 · DESDE EL PALCO: los textos completos, cada caso con consecuencias, el partido se juega solo, el ayudante hace los cambios sin tocar tu plan,
   no se cobra dos veces, y ni el que mira ni el que atiende todo rompe la economía */
function devPalco(){
  const f=[], det=[], MESAS=["chat","estadio","seguridad","caja"], TIPOS=["spam","troll","insulto","racismo","amenaza","critica","tesoro"], EF=["plata","animo","tension","clima","censura","informe","hinchada","moral","riesgo","socios","gr","rep"], ids={};
  const ef=(q,e)=>{ if(!e) return; Object.keys(e).forEach(k=>{ if(EF.indexOf(k)<0) f.push(q+": efecto «"+k+"» no existe"); }); if(e.gr) Object.keys(e.gr).forEach(k=>{ if(!E.grupos[k]) f.push(q+": grupo «"+k+"» no existe"); }); if(e.rep) Object.keys(e.rep).forEach(k=>{ if(E.rep[k]===undefined) f.push(q+": reputación «"+k+"» no existe"); }); if(Math.abs(e.plata||0)>0.1) f.push(q+": mueve "+Math.round(e.plata*100)+" % de la taquilla de una vez"); };
  PALCO_CASOS.concat([PALCO_CAMISETA]).forEach(c=>{ if(ids[c.id]) f.push(c.id+": está dos veces"); ids[c.id]=true; if(MESAS.indexOf(c.panel)<0) f.push(c.id+": mesa «"+c.panel+"»"); if(!c.t||!c.d||!c.nada||!c.nada.t) f.push(c.id+": le falta texto"); if(!c.op||c.op.length<2||c.op.length>3) f.push(c.id+": necesita 2 o 3 opciones");
    (c.op||[]).forEach(o=>{ if(!o.t||!o.si||(o.p!=null&&(!o.no||!o.bien||!o.mal))) f.push(c.id+" · "+o.t+": falta lo que pasa"); if((o.t||"").length>44) f.push(c.id+": botón largo «"+o.t+"»"); ef(c.id,o.ef); ef(c.id,o.bien); ef(c.id,o.mal); }); ef(c.id,c.nada&&c.nada.ef); if(c.desde&&c.hasta&&c.desde>c.hasta) f.push(c.id+": años al revés"); });
  PALCO_MSJ.forEach(m=>{ if(TIPOS.indexOf(m.tipo)<0||!m.t) f.push("mensaje roto: "+(m.t||m.tipo)); });
  [[2026,true],[2026,false],[2000,true],[2000,false]].forEach(x=>{ const l=PALCO_CASOS.filter(c=>!(c.desde>x[0])&&!(c.hasta<x[0])&&(c.local===undefined||c.local===x[1])); if(l.length<(x[1]?12:5)) f.push("solo "+l.length+" casos en "+x[0]+(x[1]?" de local":" de visita")); });
  _docPartidoVivo(function(P0){ const base=clonarPartida(E), part0=P0.part; const sale={};
    ["nada","todo"].forEach(est=>{ let plata=0, hin=0, n=0; for(let k=0;k<6;k++){ restaurarPartida(base); const l=E.calendario.filter(p=>p&&!p.jugado&&p.tipo==="liga"), pt=l[k%Math.max(1,l.length)]||part0, P=iniciarPartido(pt,"seguir"); P_ACTUAL=P; const L=palcoDe(P), plan=JSON.stringify(E.tactica); let g=0;
        while(!P.terminado&&P.min<90&&g++<300){ const ev=tickPartido(P); if(/^(penal|penalRival|lesion|tiroLibre)$/.test(ev.tipo)) resolverEventoAuto(P,ev); actualizarApoyo(P); tickerPost(P,ev); palcoMinuto(P,ev); if(L.abiertos.length>PALCO_ABIERTOS) f.push("hay "+L.abiertos.length+" casos abiertos a la vez");
          if(est==="todo"){ if(L.abiertos[0]) palcoElegir(P,L.abiertos[0].c.id,0); palcoPorRevisar(P).forEach(t=>palcoMensaje(P,t,"ban")); } }
        if(JSON.stringify(E.tactica)!==plan) f.push("tu ayudante te cambió el plan guardado"); if(!P.cambios) f.push("el ayudante no hizo ningún cambio"); if((P.cambios||0)>(P.cambiosMax||3)) f.push("más cambios de los permitidos"); if(Object.keys(L.vistos).length<4) f.push("solo "+Object.keys(L.vistos).length+" casos en todo el partido");
        const c1=E.plata, r=palcoCierre(P,{}), c2=E.plata; if(!r) f.push("no hay resumen al final"); else { if(r.total<0?c2>c1:c2<c1) f.push("la plata del palco no llegó a la caja"); plata+=r.total/L.T; hin+=r.ef.hinchada; } if(palcoCierre(P,{})||E.plata!==c2) f.push("el palco se cobra dos veces"); n++; }
      sale[est]=[plata/n,hin/n]; det.push((est==="nada"?"sin tocar nada":"atendiendo todo")+": "+(sale[est][0]*100).toFixed(1)+" % de la taquilla, hinchada "+(hin/n).toFixed(1)); });
    if(sale.nada[0]<-0.06||sale.nada[1]<-1.2) f.push("mirar sin tocar castiga mucho"); if(sale.todo[0]>0.2) f.push("atender todo deja demasiada plata"); if(sale.todo[0]<sale.nada[0]) f.push("atender bien rinde menos que no hacer nada");
    /* se puede bajar a la banca, y la mesa del chat sabe distinguir un reclamo de un insulto */
    const P=iniciarPartido(part0,"seguir"); P_ACTUAL=P; P.min=40; const L=palcoDe(P), h=L.chat.censura, t={m:40,autor:"@prueba_doctor",texto:"x",tipo:"critica"}; P.ticker=[t]; palcoMensaje(P,t,"ban"); if(!(L.chat.censura>h)) f.push("banear un reclamo justo no se nota"); if(P.ticker.length) f.push("el mensaje baneado sigue ahí");
    const caja=palcoPanel(P); if(caja.querySelectorAll(".pal-tab").length!==palcoMesas(P).length) f.push("faltan mesas en el panel"); if(!palcoABanca(P)||P.modo!=="dirigir") f.push("no se puede bajar a la banca"); if(P.momentos[P.momentoIdx]<=40) f.push("al bajar a la banca te preguntan por minutos que ya pasaron"); });
  return {f:f.filter((x,i)=>f.indexOf(x)===i),det:det};
}
devDoctorRegistrar({id:"palco", area:"partido", pesado:true, n:"Desde el palco: casos completos, el partido se juega solo, se cobra una vez y no rompe la economía", arreglo:"js/data-palco.js (textos) · js/palco.js (palcoMinuto, palcoAyudante, palcoCierre) · js/palco-vista.js",
  fn:function(){ if(!E||!E.club) return _dok("sin partida"); return _dazar(function(){ const r=devPalco(); return r.f.length?_dmal(r.f.length+" problema(s)",r.f.concat(r.det)):_dok(PALCO_CASOS.length+" casos y "+PALCO_MSJ.length+" mensajes · "+r.det.join(" · ")); }); }});
/* 7.9167 · ¿el partido se queda pegado? Tramos de dos minutos sin orden del motor: cuánto pasa entre un pase y otro y si los saques se
   encadenan sin que nadie juegue (así se pillaron los laterales infinitos: 1 de cada 4 tramos se pegaba, hasta 82 segundos) */
function devPartidoPegado(nT){
  const o=_cvPasar, r={n:nT||40,hueco:0,cadena:0,pegados:0,pases:0,ej:""}; let t=0, ult=0, n=0;
  _cvPasar=function(){ ult=t; n++; return o.apply(this,arguments); };
  try{ for(let q=0;q<r.n;q++){ const st=_cvNuevoEstado(null), dt=1/30; let era=null, cad=0, peg=false; t=ult=0; let ant=null, quieto=0;
      for(let i=0;i<3600;i++){ t=i*dt; const u0=ult; _cvStep(null,dt,st); if(ult!==u0||st.own>=0) cad=0; if(st.saque&&st.saque!==era){ cad++; if(cad>r.cadena){ r.cadena=cad; r.ej=st.saque.tipo; } } era=st.saque||null; if(t-ult>r.hueco) r.hueco=t-ult; if(t-ult>25) peg=true; }
      if(peg) r.pegados++; } } finally { _cvPasar=o; }
  r.pases=n/r.n; return r;
}
devDoctorRegistrar({id:"partido_pegado", area:"motor", pesado:true, n:"El partido no se queda pegado: los saques no se encadenan sin que nadie juegue y no pasan 25 s sin un pase", arreglo:"js/pelota-parada.js _cvLateral (la pelota parte dentro de la cancha) · js/cancha.js _cvSalida · devPartidoPegado()",
  fn:()=>{ if(typeof _cvLateral!=="function") return _dmal("falta el balón parado"); const r=devPartidoPegado(40), f=[]; if(r.cadena>=4) f.push(r.cadena+" saques seguidos sin que nadie la juegue ("+r.ej+")"); if(r.pegados>1) f.push(r.pegados+" de "+r.n+" tramos con más de 25 s sin un pase (el peor, "+r.hueco.toFixed(0)+" s)"); if(r.pases<28) f.push("solo "+r.pases.toFixed(0)+" pases en dos minutos");
    return f.length?_dmal(f.join(" · ")):_dok(r.pases.toFixed(0)+" pases cada 2 min · lo más largo sin pase: "+r.hueco.toFixed(0)+" s · saques seguidos: "+r.cadena); }});
