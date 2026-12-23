"use strict";
/* ============================================================
   FUTBOLINI · dev-firme.js — 7.9158
   Que el juego aguante: chequeos del doctor nacidos de las fallas que encontró el mono (test/mono.sh) y de abrir miles de
   partidas dañadas a propósito.
   · probarPartidasRotas({hondo}) → rompe cada pieza de TU partida (sobre una copia) y prueba que abra y se dibuje.
   ============================================================ */
/* cada forma de romper: [dónde, cómo, función]. Primer nivel: las seis formas; segundo: borrar, null y texto; listas: un hueco */
function _firmeCasos(base,hondo){
  const L=[], malos=[["borrado",e=>undefined],["null",()=>null],["texto",()=>"x"],["número",()=>-1],["lista",()=>[]],["objeto",()=>({})]];
  Object.keys(base).forEach(k=>{ if(/^(club|anio)$/.test(k)) return;
    malos.forEach(m=>L.push([k,m[0],e=>{ const v=m[1](); if(v===undefined) delete e[k]; else e[k]=v; }]));
    const x=base[k]; if(!hondo||!x||typeof x!=="object") return;
    if(Array.isArray(x)) [null,"x"].concat([{}]).forEach(v=>L.push([k,"lista con "+JSON.stringify(v),e=>{ e[k].unshift(v&&typeof v==="object"?{}:v); }]));
    else Object.keys(x).forEach(q=>{ L.push([k+"."+q,"borrado",e=>{ delete e[k][q]; }]); L.push([k+"."+q,"null",e=>{ e[k][q]=null; }]); L.push([k+"."+q,"texto",e=>{ e[k][q]="x"; }]); });
  });
  return L;
}
function probarPartidasRotas(o){
  o=o||{}; const sE=E, sSec=SEC, g0=guardar, c0=console.warn, e0=console.error, av=aviso, base=JSON.stringify(E), casos=_firmeCasos(JSON.parse(base),!!o.hondo), malas={}; let n=0;
  const salto=o.salto||1, t0=Date.now(), tope=o.tope||60000;
  guardar=function(){ return Promise.resolve(true); }; aviso=function(){}; console.warn=function(){}; console.error=function(){};
  try{
    for(let i=(o.desde||0)%salto;i<casos.length;i+=salto){ if(Date.now()-t0>tope) break;
      const c=casos[i]; let mal=""; E=JSON.parse(base); try{ c[2](E); normalizarEstado(); }catch(e){ mal="no abre: "+e.message; }
      if(!mal&&o.pintar) for(const s of o.pintar){ try{ SEC=s; render(); }catch(e){ mal=s+": "+e.message; break; } }
      if(!mal&&(!E.plantel||!E.plantel.length||!E.calendario||!E.calendario.length||!E.tabla||!E.tabla[E.club]||typeof E.plata!=="number")) mal="abre, pero sin plantel, fixture, tabla o caja";
      n++; if(mal){ const k=c[0].replace(/\d+/g,"#")+" · "+mal.slice(0,90); (malas[k]=malas[k]||[]).push(c[1]); } }
  } finally{ guardar=g0; aviso=av; console.warn=c0; console.error=e0; E=sE; SEC=sSec; if(E&&typeof activarLiga==="function") activarLiga(E.eraBase); if(o.pintar) try{ render(); }catch(e){} }
  return {casos:casos.length, probados:n, ms:Date.now()-t0, malas:Object.keys(malas).map(k=>k+" ← "+malas[k].join(", "))};
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"partida_danada", area:"guardado", n:"Una partida dañada igual abre: la pieza rota se rearma y lo demás queda como estaba",
    arreglo:"js/motor.js sacarLoRoto() (saca lo que no tiene la forma que toca) y rearmarLoQueFalta(). Campo nuevo de la partida: agrégalo a FORMA_OBJETOS o FORMA_LISTAS.",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const r=probarPartidasRotas({salto:7,desde:(E.idx||0)%7,tope:6000}); let f=r.malas.slice(0,8);
      const sE=E, g0=guardar, av=aviso, w=console.warn; guardar=function(){ return Promise.resolve(true); }; let dicho=""; aviso=function(t){ dicho=String(t); }; console.warn=function(){};
      try{ E=JSON.parse(JSON.stringify(sE)); const plata0=E.plata, n0=E.plantel.length; delete E.calendario; normalizarEstado(); if(!E.calendario||!E.calendario.length) f.push("sin fixture no se arma otro"); if(E.plata!==plata0||E.plantel.length!==n0) f.push("al reparar el fixture cambió la caja o el plantel"); if(!/dañada/.test(dicho)) f.push("se rearmó el fixture y no se le avisa al jugador"); }
      finally{ guardar=g0; aviso=av; console.warn=w; E=sE; activarLiga(E.eraBase); }
      return f.length?_dmal(f.length+" forma(s) de dañar la partida la dejan sin abrir",f):_dok(r.probados+" daños distintos probados: todas abren con plantel, fixture, tabla y caja");
    }});
  devDoctorRegistrar({id:"abrir_no_cambia", area:"guardado", n:"Cerrar y volver a abrir la partida la deja igual: ni jugadores, ni plata, ni recuerdos de regalo o perdidos",
    arreglo:"js/motor.js normalizarEstado(): completa lo que falta, no agrega. Si algo recién vale al reabrir, le falta a nuevaPartida().",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const sE=E, f=[], av=aviso, w=console.warn; aviso=function(){}; console.warn=function(){};
      const foto=e=>({ "la caja":e.plata, "la deuda":e.deuda, "los jugadores":(e.plantel||[]).map(j=>j.n).join("|"), "los recuerdos":(e.memoria||[]).length, "el correo":(e.bandeja||[]).length, "las decisiones":(e.decPend||[]).length, "los efectos activos":(e.mods||[]).map(m=>m.id).sort().join("|"), "la tabla":JSON.stringify(e.tabla), "el fixture":(e.calendario||[]).length+"/"+e.idx, "los objetivos":(e.objetivos||[]).length });
      try{ const s=JSON.stringify(sE), r=sacarLoRoto(JSON.parse(s)); if(r.length) f.push("a una partida sana se le saca: "+r.join(", "));
        E=JSON.parse(s); const a=foto(E); normalizarEstado(); aplicarEstatutosMod(); const b=foto(E); Object.keys(a).forEach(k=>{ if(a[k]!==b[k]) f.push("al reabrir cambia(n) "+k); }); }
      finally{ E=sE; aviso=av; console.warn=w; activarLiga(E.eraBase); }
      return f.length?_dmal(f[0],f):_dok("caja, plantel, recuerdos, correo, tabla y efectos quedan iguales");
    }});
  devDoctorRegistrar({id:"partida_no_se_cruza", area:"guardado", n:"Al cambiar de partida se suelta lo de la anterior: el partido a medias, la simulación y las ventanas",
    arreglo:"js/ui-partido.js soltarLoAbierto() y partidoEsDeAca(). Quien ponga E=null o cambie E desde un botón, llama antes a soltarLoAbierto().",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const f=[], P0=P_ACTUAL, pid=E._pid;
      try{ E._pid="esta"; P_ACTUAL={_pid:"otra",part:{},gl:0,gv:0}; if(partidoEnCurso()) f.push("un partido de OTRA partida cuenta como en curso: su resultado se le anotaría a este club");
        P_ACTUAL={_pid:"esta",part:{},gl:0,gv:0}; if(!partidoEnCurso()) f.push("el partido de esta misma partida no se reconoce"); }
      finally{ P_ACTUAL=P0; if(pid===undefined) delete E._pid; else E._pid=pid; }
      const sE=JSON.stringify(E); try{ const p=proximoPartido()||E.calendario[0]; if(p&&iniciarPartido(p,"simular")._pid!==E._pid) f.push("iniciarPartido no marca de qué partida es"); }finally{ E=JSON.parse(sE); activarLiga(E.eraBase); }
      [["cambiarDeClub",cambiarDeClub],["continuarPartida",continuarPartida],["borrarPartidaUI",borrarPartidaUI],["cargarPartidaArchivo",cargarPartidaArchivo]].forEach(x=>{ if(!/soltarLoAbierto\(\)/.test(_docFuente(x[1]))) f.push(x[0]+" cambia de partida sin soltar lo abierto"); });
      if(!/_simTk/.test(_docFuente(simularTemporadasAsync))) f.push("la simulación larga no tiene sello: seguiría corriendo sobre otra partida");
      return f.length?_dmal(f[0],f):_dok("un partido o una simulación solo valen en la partida donde empezaron");
    }});
  devDoctorRegistrar({id:"partido_en_espera", area:"interfaz", n:"Con el partido en espera nada lo vuelve a dibujar encima del escritorio, y al volver no se repite lo que ya se jugó",
    arreglo:"js/ui-partido.js partidoEnEspera(): la llaman pintarPartido, correrEnVivo, mostrarMomento, mostrarAccion, mostrarVar, pasoTandaVivo y modalEntretiempo.",
    fn:function(){
      if(!E||!E.club||partidoEnCurso()) return _dok(partidoEnCurso()?"hay un partido abierto: se mira en otra corrida":"sin partida");
      const f=[], P0=P_ACTUAL, T0=TIMER, ops=MOMENTO_OPS, pa=PAUSADO, v=document.getElementById("vista"), antes=v?v.innerHTML.length:0;
      try{ const P=P_ACTUAL={_pid:E._pid,part:{local:true,rivalNombre:"x"},gl:0,gv:0,min:30,lineas:[],momentos:[],modo:"dirigir",_holdUI:{kind:"vivo"}}; MOMENTO_OPS=[];
        const cae=(n,fn)=>{ try{ fn(); }catch(e){ f.push(n+" sigue andando con el partido en espera"); } };
        cae("pintarPartido",()=>pintarPartido()); TIMER=null; cae("correrEnVivo",()=>correrEnVivo()); if(TIMER){ clearInterval(TIMER); f.push("el reloj del partido vuelve a andar estando en espera"); }
        cae("mostrarMomento",()=>mostrarMomento()); if(P._holdUI.kind!=="momento") f.push("la pregunta que iba a salir se pierde");
        cae("mostrarAccion",()=>mostrarAccion({tipo:"penal"})); if(P._holdUI.kind!=="accion"||!P._holdUI.ev) f.push("el penal que iba a salir se pierde");
        if(v&&v.innerHTML.length!==antes) f.push("el partido se dibujó encima de la pantalla");
        P._holdUI=null; P._holdKind="ht"; correrEnVivo(); clearInterval(TIMER); if(P._holdKind) f.push("al volver se abre otra vez la charla del entretiempo"); }
      finally{ P_ACTUAL=P0; TIMER=T0; MOMENTO_OPS=ops; PAUSADO=pa; }
      return f.length?_dmal(f[0],f):_dok("en espera nadie lo pinta ni lo mueve; lo pendiente aparece al volver");
    }});
  devDoctorRegistrar({id:"titulos_sin_token", area:"contenido", n:"Ningún aviso ni evento muestra una marca sin llenar ({IDOLO}, {CLUB})",
    arreglo:"js/motor.js tirarEvento() y notificar() pasan título y texto por resolverTokens(). Marca nueva: agrégala en js/data-plantel.js resolverTokens().",
    fn:function(){
      if(!E||!E.club||typeof EVENTOS==="undefined") return _dok("sin partida");
      const f=[]; let n=0; EVENTOS.forEach(ev=>{ if(ev.op) return; ["t","d"].forEach(k=>{ const s=resolverTokens(String(ev[k]||""),E).replace("{JUGADOR}","x"), m=s.match(/\{[A-ZÁÉÍÓÚÑ_]{2,}\}/); n++; if(m) f.push(m[0]+" queda a la vista en «"+String(ev[k]).slice(0,50)+"»"); }); });
      if(typeof _amPartido==="function"){ const p=_amPartido((LIGA_ACT.find(x=>x.id!==E.club)||{}).id,{local:true,sede:undefined}); if(!p.sede) f.push("un amistoso de local sale sin estadio («De local en undefined»)"); }
      if(!/resolverTokens\(ev\.t/.test(_docFuente(tirarEvento))) f.push("tirarEvento no llena las marcas del título");
      return f.length?_dmal(f.length+" texto(s) con la marca a la vista",f):_dok(n+" títulos y textos de eventos, todos llenos");
    }});
  devDoctorRegistrar({id:"avisos_en_fila", area:"interfaz", n:"En el celular los avisos salen de a uno y no se repiten (tres apilados tapaban los botones)",
    arreglo:"js/util.js aviso(): _avisoCola y _avisoAngosto().",
    fn:function(){
      const c=document.getElementById("avisos"); if(!c) return _dok("sin caja de avisos");
      const ang=_avisoAngosto, cola=_avisoCola.slice(), habia=[].slice.call(c.children), f=[]; habia.forEach(x=>x.remove()); _avisoCola.length=0;
      try{ _avisoAngosto=function(){ return true; }; aviso("doctor uno"); aviso("doctor uno"); aviso("doctor dos"); aviso("doctor tres"); if(c.children.length!==1) f.push("en pantalla angosta quedan "+c.children.length+" avisos a la vez"); if(_avisoCola.length!==2) f.push("la fila de avisos tiene "+_avisoCola.length+" y debían ser 2");
        [].slice.call(c.children).forEach(x=>{ clearTimeout(x._avisoT); x.remove(); }); _avisoCola.length=0; _avisoAngosto=function(){ return false; }; aviso("doctor uno"); aviso("doctor dos"); aviso("doctor dos"); if(c.children.length!==2) f.push("en PC quedan "+c.children.length+" y debían ser 2 (el repetido no cuenta)"); }
      finally{ _avisoAngosto=ang; [].slice.call(c.children).forEach(x=>{ clearTimeout(x._avisoT); x.remove(); }); _avisoCola.length=0; cola.forEach(x=>_avisoCola.push(x)); habia.forEach(x=>c.appendChild(x)); }
      return f.length?_dmal(f[0],f):_dok("uno a la vez en el celular, hasta tres en PC, sin repetidos");
    }});
  devDoctorRegistrar({id:"nada_tapa_partido", area:"interfaz", n:"Durante el partido no queda ninguna ventana del escritorio encima",
    arreglo:"css/interfaz-club.css: body.en-partido y body.en-previa esconden .vd-win y #vd-tareas.",
    fn:function(){
      const f=[], b=document.body, tenia={p:b.classList.contains("en-partido"),v:b.classList.contains("en-previa")}, w=document.createElement("div"); w.className="vd-win ventana-so window"; w.style.visibility="hidden"; b.appendChild(w);
      try{ ["en-partido","en-previa"].forEach(c=>{ b.classList.remove("en-partido","en-previa"); b.classList.add(c); if(getComputedStyle(w).display!=="none") f.push("con «"+c+"» una ventana del escritorio sigue encima (en el celular tapa el partido entero)"); }); }
      finally{ w.remove(); b.classList.toggle("en-partido",tenia.p); b.classList.toggle("en-previa",tenia.v); }
      return f.length?_dmal(f[0],f):_dok("previa y partido quedan libres");
    }});
}
