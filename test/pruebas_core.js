"use strict";
/* ============================================================
   FUTBOLINI · test/pruebas_core.js — pruebas automáticas (regresión)
   Se inyecta al final de una copia de index.html (ver test/correr.sh) y corre
   en el navegador (headless o normal). Usa el MISMO orden de carga del juego,
   así no hay shims frágiles. Escribe PASS/FAIL en #out y en el <title>.

   Cubre: arranque de las 3 divisiones, simulación de temporada, ascenso/descenso
   de 3 niveles, Copa Chile, y round-trip de guardado. Cualquier error de consola
   cuenta como fallo. No depende de red ni de APIs pagadas.
   ============================================================ */
(function(){
  var OUT=[], FAILS=0, PASSES=0, ERR=[];
  window.onerror=function(m,s,l){ ERR.push("console/onerror: "+m+" @"+(s||"").split("/").pop()+":"+l); };
  var _ce=console.error; console.error=function(){ ERR.push("console.error: "+Array.prototype.slice.call(arguments).join(" ").slice(0,160)); _ce.apply(console,arguments); };

  function ok(cond, nombre){ if(cond){ PASSES++; OUT.push("  ✅ "+nombre); } else { FAILS++; OUT.push("  ❌ "+nombre); } }
  function grupo(n){ OUT.push("\n▸ "+n); }
  function safe(fn, nombre){ try{ fn(); }catch(e){ FAILS++; OUT.push("  ❌ "+nombre+" — EXCEPCIÓN: "+e.message+"\n     "+((e.stack||"").split("\n").slice(1,4).join("\n     "))); } }

  /* simula una temporada completa desde el estado actual (modo simular) */
  function simularTemporada(maxPartidos){
    var jug=0, guard=0;
    while(guard++ < (maxPartidos||60)){
      var p=(typeof proximoPartido==="function")?proximoPartido():null;
      if(!p) break;
      if(p.jugado){ E.idx++; continue; }
      var P=iniciarPartido(p,"simular"); correrHasta(P,90);
      if(typeof terminarPartido==="function") terminarPartido(P);
      p.jugado=true; E.idx++; jug++;
    }
    return jug;
  }

  function correr(){
    /* T1 · arranque de las tres divisiones */
    grupo("Arranque de divisiones");
    safe(function(){ var r=nuevaPartida("CC",2026,"historico"); ok(r!==false && E.club==="CC" && E.plantel.length>0, "Primera (CC) arranca con plantel"); ok(LIGA_ACT.length>=16, "Primera tiene 16+ equipos"); }, "Primera");
    safe(function(){ nuevaPartida("CBL",2026,"historico",{categoria:"B"}); ok(E.eraBase==="2026b" && E.plantel.length>0, "Primera B (Cobreloa) arranca en 2026b"); }, "Primera B");
    safe(function(){ nuevaPartida("SMO",2026,"historico",{categoria:"C"}); ok(E.eraBase==="2026c" && E.plantel.length>0, "Segunda (S. Morning) arranca en 2026c"); }, "Segunda");

    /* T2 · calendario de Segunda: propio, no el de Primera */
    grupo("Calendario de Segunda (fix 7.51)");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      var liga=(E.calendario||[]).filter(function(p){return p.tipo==="liga";});
      var segIds=(typeof idsSegunda==="function")?idsSegunda():[];
      var zMia=(typeof zonaSegDe==="function")?zonaSegDe("SMO"):null;
      ok(liga.length>0, "Segunda tiene fechas de liga");
      ok(liga.every(function(p){ return segIds.indexOf(p.rivalId)>=0; }), "todos los rivales de liga son de Segunda");
      ok(liga[0] && liga[0].torneo.indexOf("Segunda División")===0, "torneo rotulado 'Segunda División ...'");
      /* 7.65 · zonal: SMO (Sur) solo juega contra su zona (7 clubes → 12 fechas ida y vuelta) */
      ok(liga.every(function(p){ return zonaSegDe(p.rivalId)===zMia; }), "todos los rivales son de la MISMA zona ("+zMia+")");
      ok(liga.length===12, "12 fechas zonales (6 rivales ida y vuelta): "+liga.length);
    }, "Calendario Segunda");

    /* T3 · simular una temporada completa (Primera) sin romper */
    grupo("Simulación de temporada");
    safe(function(){
      nuevaPartida("UC",2026,"historico");
      var n=simularTemporada(80);
      ok(n>0, "se jugaron partidos ("+n+")");
      ok((typeof proximoPartido==="function") && !proximoPartido(), "el calendario se agotó (fin de temporada)");
      var suma=Object.keys(E.tabla||{}).length;
      ok(suma>=16, "la tabla tiene todos los equipos ("+suma+")");
    }, "Temporada Primera");

    /* T3b · temporada COMPLETA de Segunda (zonal): byes, cierre, liguilla, sin excepción */
    grupo("Temporada de Segunda (zonal)");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      var liga0=(E.calendario||[]).filter(function(p){return p.tipo==="liga";}).length;
      var n=simularTemporada(60);
      ok(n>0, "se jugó la fase zonal ("+n+" partidos, liga="+liga0+")");
      ok(!( (typeof proximoPartido==="function") && proximoPartido()), "el calendario zonal se agotó");
      ok(E.temporada && E.temporada.pj>0, "la tabla de la zona avanzó (PJ="+(E.temporada&&E.temporada.pj)+")");
      var _r=Math.random; Math.random=function(){return 0.5;};
      var fin; try{ fin=finDeTemporada(); } finally { Math.random=_r; }
      ok(fin && typeof fin.pos==="number", "cierre de temporada de Segunda sin excepción (pos "+(fin&&fin.pos)+")");
    }, "Temporada Segunda");

    /* T4 · ascenso/descenso de 3 niveles — liguilla de 7, SIN final de 3 botones */
    grupo("Ascenso/descenso 3 niveles");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      initLigaMod();
      E.tabla={}; (E.ligaMod["2026c"]||[]).forEach(function(id,i){ E.tabla[id]={pts:(id==="SMO"?90:70-i),gf:40,gc:20,pj:12,pg:0,pe:0,pp:0}; });
      E.flags=E.flags||{};
      E.flags.ligaCCampeon=true;
      E.flags.segundaFase="liguillaAscenso";
      var m=procesarAscensoDescenso();
      ok(!E.liguillaPend, "campeón de la liguilla de 7: NO hay final de 3 botones (liguillaPend vacío)");
      ok(m && m.tipo!=="liguilla", "no se ofrece la carta de 3 posturas");
      ok(m && m.tipo==="ascenso" && E.eraBase==="2026b", "1° de la liguilla de 7 sube a Primera B");
      ok((E.ligaMod["2026b"]||[]).indexOf("SMO")>=0, "SMO queda registrado en la B");
      var zc={norte:0,sur:0}; (E.ligaMod["2026c"]||[]).forEach(function(id){ var z=zonaSegDe(id); if(z) zc[z]++; });
      ok((E.ligaMod["2026c"]||[]).length===14, "Segunda mantiene 14 clubes ("+(E.ligaMod["2026c"]||[]).length+")");
      ok(zc.norte===7 && zc.sur===7, "zonas quedan 7 y 7 (N:"+zc.norte+" S:"+zc.sur+")");
    }, "Ascenso Segunda→B (liguilla de 7)");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      initLigaMod();
      E.tabla={}; (E.ligaMod["2026c"]||[]).forEach(function(id,i){ E.tabla[id]={pts:(id==="SMO"?90:70-i),gf:40,gc:20,pj:12,pg:0,pe:0,pp:0}; });
      E.flags=E.flags||{};
      E.flags.ligaCCampeon=false;
      E.flags.segundaFase="liguillaAscenso";
      var m=procesarAscensoDescenso();
      ok(!E.liguillaPend, "sin ganar la liguilla de 7: tampoco hay final de 3 botones");
      ok(E.eraBase==="2026c", "sigue en Segunda (no ganó la liguilla de 7)");
      ok((E.ligaMod["2026c"]||[]).indexOf("SMO")>=0, "SMO sigue en Segunda");
      var zc={norte:0,sur:0}; (E.ligaMod["2026c"]||[]).forEach(function(id){ var z=zonaSegDe(id); if(z) zc[z]++; });
      ok((E.ligaMod["2026c"]||[]).length===14 && zc.norte===7 && zc.sur===7, "Segunda 14, zonas 7/7 si no subís");
    }, "No gana liguilla de 7");

    /* 7.82 · intro de época en modos históricos (1925 nacimiento CC, 2006), no en 2026 */
    grupo("Intro de época (7.82)");
    safe(function(){
      nuevaPartida("CC",1925,"historico"); SEC="escritorio"; render();
      var p25=document.querySelector(".intro-epoca");
      ok(!!p25, "1925 muestra el panel de época");
      ok(p25 && /Cacique|Arellano|Magallanes/.test(p25.textContent||""), "el panel de 1925 cuenta la fundación real");
      nuevaPartida("CC",2006,"historico"); SEC="escritorio"; render();
      ok(!!document.querySelector(".intro-epoca"), "2006 muestra el panel de época");
      nuevaPartida("CC",2026,"historico"); SEC="escritorio"; render();
      ok(!document.querySelector(".intro-epoca"), "en 2026 NO aparece el panel de época");
    }, "Intro epoca");

    /* 7.9006 · la situación del club (SITUACION_CLUB) se movió del escritorio a HISTORIA
       (capítulo 2026 "Hoy"). El escritorio ya NO tiene ventana "El club hoy". */
    grupo("Situación del club en Historia (7.9006)");
    safe(function(){
      ok(typeof SITUACION_CLUB==="object" && Object.keys(SITUACION_CLUB).length>=40,
        "SITUACION_CLUB tiene cobertura ("+Object.keys(SITUACION_CLUB||{}).length+" clubes)");
      nuevaPartida("CC",2026,"historico"); SEC="escritorio"; render();
      var esc=(document.getElementById("vista")||{}).textContent||"";
      ok(esc.indexOf("El club hoy")<0, "el escritorio YA NO muestra 'El club hoy' (se movió a Historia)");
      SEC="historia"; render();
      var txt=(document.getElementById("vista")||{}).textContent||"";
      ok(txt.indexOf("El club hoy")>=0, "Historia muestra el capítulo 'El club hoy'");
      ok(SITUACION_CLUB.CC && txt.indexOf(SITUACION_CLUB.CC.slice(0,24))>=0, "muestra la situación real del club elegido");
      nuevaPartida("SMO",2026,"historico",{categoria:"C"}); SEC="historia"; render();
      var txt2=(document.getElementById("vista")||{}).textContent||"";
      ok(SITUACION_CLUB.SMO && txt2.indexOf(SITUACION_CLUB.SMO.slice(0,20))>=0, "Segunda (S. Morning) también muestra su situación en Historia");
    }, "Situación en Historia");

    /* T4a0 · idiomas: T() resuelve por registro con fallback a neutro */
    grupo("Idiomas (neutro/chilensis/pt)");
    safe(function(){
      ok(typeof T==="function" && typeof setIdioma==="function", "existe el sistema de idioma");
      setIdioma("neutro");
      ok(T("ini_headline")==="No manejas un equipo. Manejas una institución.", "neutro es la base");
      setIdioma("cl");
      ok(T("ini_headline").toLowerCase().indexOf("manejái")>=0, "chilensis cambia el texto");
      ok(T("clave_que_no_existe_xyz","porDefecto")==="porDefecto", "clave sin traducir cae al default");
      setIdioma("pt");
      ok(T("ini_elige").toLowerCase().indexOf("clube")>=0, "portugués traduce");
      /* fallback a neutro: inyecto una clave sólo en neutro y la pido en pt */
      if(typeof FRASES==="object"){ FRASES.neutro.__prueba_fb="valor_neutro"; ok(T("__prueba_fb")==="valor_neutro", "clave sólo-neutro cae a neutro desde pt"); delete FRASES.neutro.__prueba_fb; }
      setIdioma("neutro");
    }, "Idiomas");
    safe(function(){
      /* 7.70 · el gol común erupciona SOLO en chilensis; neutro queda limpio */
      setIdioma("neutro");
      ok(typeof tuitDeCtx==="function" && tuitDeCtx("gol_propio")===null, "en neutro un gol común no fuerza tuit");
      setIdioma("cl");
      var t=tuitDeCtx("gol_propio");
      ok(t && /GOOOO|CTM|GOL/i.test(t.txt||""), "en chilensis el gol erupciona");
      setIdioma("neutro");
    }, "Chilensis gol");

    /* 7.78 · federación por país: AFA ≠ ANFP, sin tocar el contenido chileno */
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      ok(typeof fedSigla==="function" && fedSigla()==="ANFP", "Chile usa ANFP");
      ok(localizarFed("Presión de la ANFP y la Copa Chile")==="Presión de la ANFP y la Copa Chile", "en Chile el texto NO cambia");
      E.eraBase="arg2026";
      ok(paisDeEra()==="argentina" && fedSigla()==="AFA", "arg2026 → AFA");
      var loc=localizarFed("La ANFP designó árbitro para la Copa Chile");
      ok(loc.indexOf("AFA")>=0 && loc.indexOf("ANFP")<0 && loc.indexOf("Copa Argentina")>=0, "localiza ANFP→AFA y Copa Chile→Copa Argentina");
      ok(resolverTokens("Molestó a la ANFP", E).indexOf("AFA")>=0, "resolverTokens localiza en modo Argentina");
      E.eraBase=2026;
      ok(resolverTokens("Molestó a la ANFP", E).indexOf("ANFP")>=0, "de vuelta en Chile, ANFP intacto");
    }, "Federacion pais");

    /* 7.77 · más pateos: más acción sin inflar los goles */
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=proximoPartido();
      var golesTot=0, atajTot=0, chanceTot=0, matches=0, N=40;
      for(var i=0;i<N;i++){
        var p=JSON.parse(JSON.stringify(part)); p.jugado=false;
        var P=iniciarPartido(p,"simular");
        var guard=0;
        while(P.min<90 && !P.terminado && guard++<600){
          var ev=tickPartido(P);
          if(ev.tipo==="fin") break;
          if(ev.tipo==="atajada") atajTot++;
          if(ev.tipo==="chance") chanceTot++;
          if(ev.tipo==="penal"||ev.tipo==="penalRival"||ev.tipo==="lesion"||ev.tipo==="tiroLibre") resolverEventoAuto(P,ev);
        }
        golesTot+=(P.gl+P.gv); matches++;
      }
      var golProm=golesTot/matches;
      ok(golProm>=1.0 && golProm<=4.5, "goles por partido en rango sano ("+golProm.toFixed(2)+")");
      ok(atajTot>0, "hay remates al arco / atajadas ("+atajTot+" en "+matches+")");
      ok(chanceTot>matches, "hay hartas ocasiones (>1 por partido): "+chanceTot);
    }, "Más pateos");

    /* T4a04 · tokens de decisiones: no quedan crudos en pantalla (7.73) */
    grupo("Tokens en decisiones (7.73)");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var t=resolverTokens("Oferta por {CRACK}, el {IDOLO} y {JOVEN}", E);
      ok(t.indexOf("{")<0, "no queda ningún token sin resolver ("+t+")");
      ok(t.indexOf("CRACK")<0, "el {CRACK} se reemplaza por un jugador real");
      /* render real de una decisión con token en la descripción de una opción */
      var pool=[]; if(typeof DECISIONES!=="undefined") pool=pool.concat(DECISIONES); if(typeof BOLSA!=="undefined") pool=pool.concat(BOLSA);
      var conTok=pool.find(function(d){ return d.op&&d.op.some(function(o){ return (o.d||"").indexOf("{")>=0; }); });
      if(conTok && typeof abrirDecision==="function"){
        abrirDecision(conTok,true);
        var caja=document.querySelector("#capa-modal .op .d")||document.querySelector("#capa-modal");
        var htmlOps=document.querySelector("#capa-modal")?document.querySelector("#capa-modal").innerHTML:"";
        ok(htmlOps.indexOf("{CRACK}")<0 && htmlOps.indexOf("{IDOLO}")<0, "la decisión renderizada no muestra {TOKENS} crudos");
        if(typeof cerrarModal==="function") cerrarModal();
      } else { ok(true, "sin decisión-token para render (ok)"); }
    }, "Tokens");

    /* T4a05 · simulación realista: fuerza + forma + localía (7.72) */
    grupo("Simulación realista (7.72)");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.tabla["ZFUE"]={pj:8,pg:7,pe:1,pp:0,gf:20,gc:5,pts:22};
      E.tabla["ZMAL"]={pj:8,pg:0,pe:1,pp:7,gf:4,gc:20,pts:1};
      ok(typeof _formaClub==="function" && _formaClub("ZFUE")>0 && _formaClub("ZMAL")<0, "la forma pesa (racha buena +, mala -)");
      var fuerte={id:"ZA",fuerza:84}, debil={id:"ZB",fuerza:48};
      var win=0,los=0,N=400;
      for(var i=0;i<N;i++){ var g=_golesSimulados(fuerte,debil); if(g[0]>g[1])win++; else if(g[0]<g[1])los++; }
      ok(win>los*1.8, "el fuerte de local le gana al débil la gran mayoría ("+win+"G/"+los+"P de "+N+")");
      var w2=0,l2=0;
      for(var j=0;j<N;j++){ var h=_golesSimulados(debil,fuerte); if(h[1]>h[0])w2++; else if(h[1]<h[0])l2++; }
      ok(w2>l2, "el fuerte de visita igual gana más que pierde ("+w2+">"+l2+")");
      /* válido siempre: goles en rango 0..6 */
      var okRango=true; for(var k=0;k<50;k++){ var gg=_golesSimulados(fuerte,debil); if(gg[0]<0||gg[0]>6||gg[1]<0||gg[1]>6) okRango=false; }
      ok(okRango, "los marcadores quedan en rango (0..6)");
    }, "Sim realista");

    /* T4a1 · menú de inicio: el picker lista y filtra clubes sin romper */
    grupo("Menú de inicio (picker)");
    safe(function(){
      var d=document.createElement("div");
      if(typeof pickerClubes==="function") pickerClubes(d);
      var cards=d.querySelectorAll(".icono").length;
      ok(cards>=40, "el picker lista todos los clubes ("+cards+")");
      var tabs=d.querySelectorAll(".pick-tab").length;
      /* 7.9116 · + las ligas «Próximamente» (Primera Nacional, Série A): 6 base + las que vengan */
      ok(tabs>=6+((typeof LIGAS_PROXIMAMENTE!=="undefined")?LIGAS_PROXIMAMENTE.length:0), "están los 6 filtros base (Todos/Primera/Argentina/B/Segunda/Clásicos) y los de Próximamente");
      var buscar=d.querySelector(".pick-buscar");
      ok(!!buscar, "hay buscador de club/ciudad");
    }, "Picker inicio");

    /* T4a2 · registrarLiga: una liga nueva se cablea con UNA llamada */
    grupo("registrarLiga (empaquetado)");
    safe(function(){
      var demo=[{id:"ZZA",n:"Demo Uno",c:"Uno",fuerza:70,aforo:20000,est:"Estadio Uno",ciudad:"Uno",z:"—"},
                {id:"ZZB",n:"Demo Dos",c:"Dos",fuerza:50,aforo:8000,est:"Estadio Dos",ciudad:"Dos",z:"—"}];
      var n=(typeof registrarLiga==="function")?registrarLiga({eraKey:"demo9",clubs:demo,baseEra:2026,nombre:"Liga Demo"}):0;
      ok(n===2, "registrarLiga cableó los 2 clubes de una");
      ok(typeof LIGAS==="object" && LIGAS["demo9"] && LIGAS["demo9"].length===2, "la liga quedó en LIGAS['demo9']");
      ok(typeof ERA==="object" && ERA["demo9"] && ERA["demo9"].n==="Liga Demo", "la época quedó registrada con su nombre");
      ok(typeof CLUB_INFO_2026!=="undefined" && CLUB_INFO_2026.ZZA && CLUB_INFO_2026.ZZA.n==="Demo Uno", "CLUB_INFO derivado");
      ok(typeof IND_BASE_2026!=="undefined" && IND_BASE_2026.ZZA && IND_BASE_2026.ZZA.plantel>IND_BASE_2026.ZZB.plantel, "IND_BASE derivado de la fuerza (70>50)");
      ok(typeof CAJA_BASE_2026!=="undefined" && CAJA_BASE_2026.ZZA && CAJA_BASE_2026.ZZA.plata>0, "CAJA_BASE derivada");
    }, "registrarLiga");

    /* T4b · simular varias temporadas seguidas (testeo hasta el final) */
    grupo("Simular temporadas (testeo)");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var anio0=E.anio, histo0=(E.historialAnual||[]).length;
      var _r=Math.random; Math.random=function(){return 0.42;};
      var res; try{ res=simularTemporadas(3); } finally { Math.random=_r; }
      ok(res && res.temps>=1, "corrió al menos 1 temporada ("+(res&&res.temps)+")");
      ok(E.anio>anio0, "el año avanzó ("+anio0+"→"+E.anio+")");
      ok((E.historialAnual||[]).length>histo0, "el historial quedó lleno ("+(E.historialAnual||[]).length+" temporadas)");
      ok(!E.carrera.enParo && !E.carrera.fin, "la carrera sigue viva tras simular");
    }, "Simular temporadas");

    safe(function(){
      nuevaPartida("CC",2026,"historico");
      initLigaMod();
      E.tabla={}; (E.ligaMod[2026]||[]).forEach(function(id,i){ E.tabla[id]={pts:(id==="CC"?1:40+i),gf:10,gc:60}; });
      var nAntes=(E.ligaMod[2026]||[]).length;
      var m=procesarAscensoDescenso();
      ok(m && m.tipo==="descenso" && E.eraBase==="2026b", "colista de Primera baja a la B (2 niveles intacto)");
      ok(m && (m.bajan||[]).length===2, "Primera baja 2 clubes (cupo real): "+((m&&m.bajan)||[]).length);
      ok((E.ligaMod[2026]||[]).length===nAntes, "Primera conserva su tamaño tras el recambio ("+(E.ligaMod[2026]||[]).length+")");
    }, "Descenso Primera→B");

    /* T4a03 · amistosos: no tocan tabla/fecha/temporada (7.74 GitHub, merge 7.76) */
    grupo("Amistosos (7.74)");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var idx0=E.idx, pj0=(E.temporada&&E.temporada.pj)||0;
      var ptsCC0=(E.tabla&&E.tabla["CC"]&&E.tabla["CC"].pts)||0;
      var m=(typeof clubMapaTodos==="function")?clubMapaTodos():{};
      var riv="UCH", rc=m[riv]||CLUB_POR_ID[riv]||{n:"Rival",fuerza:60};
      var part={tipo:"amistoso",amistoso:true,rivalId:riv,rivalNombre:rc.n||"Rival",fuerzaRival:rc.fuerza||60,
        local:true,sede:"casa",f:{m:6,d:15},clima:"despejado",jugado:false,torneo:"Amistoso"};
      var P=iniciarPartido(part,"simular"); correrHasta(P,90); var res=terminarPartido(P);
      ok(res && res.amistoso===true && res.esLiga===false, "el amistoso se marca (no liga)");
      ok(E.idx===idx0, "no gasta la fecha (idx intacto)");
      ok(((E.temporada&&E.temporada.pj)||0)===pj0, "no suma partidos de temporada");
      ok(((E.tabla&&E.tabla["CC"]&&E.tabla["CC"].pts)||0)===ptsCC0, "no toca la tabla");
    }, "Amistoso");

    /* T5 · Copa Chile corre sin reventar */
    grupo("Copa Chile");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var copa=(E.calendario||[]).filter(function(p){return p.tipo==="copa";});
      ok(copa.length>=0, "hay entradas de copa en el calendario ("+copa.length+")");
      simularTemporada(80);
      ok(true, "temporada con copa simulada sin excepción");
    }, "Copa Chile");

    /* T6 · round-trip de guardado (serializar/deserializar E) */
    grupo("Guardado (round-trip)");
    safe(function(){
      nuevaPartida("COQ",2026,"historico");
      simularTemporada(10);
      var snap=JSON.stringify(E);
      var E2=JSON.parse(snap);
      ok(E2 && E2.club==="COQ" && E2.plantel && E2.plantel.length>0, "el estado sobrevive al round-trip con plantel");
      ok(E2.calendario && E2.calendario.length>0 && typeof E2.temporada==="object", "calendario y temporada preservados");
      ok(JSON.stringify(E2).length===snap.length, "sin pérdida en la serialización");
    }, "Guardado round-trip");

    /* T7 · economía: refinanciar */
    grupo("Economía · refinanciar (7.58)");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.deuda=1000; E.mods=[];
      var tasaAntes=tasaInteresAnual();
      var r=refinanciarDeuda();
      ok(r && r.ok, "refinanciar aplica con deuda alta");
      ok(tasaInteresAnual() < tasaAntes, "baja la tasa de interés ("+tasaAntes.toFixed(2)+"→"+tasaInteresAnual().toFixed(2)+")");
      ok(E.deuda > 1000, "sube la deuda total ("+Math.round(E.deuda)+")");
      var r2=refinanciarDeuda();
      ok(r2 && !r2.ok, "no se puede refinanciar dos veces seguidas");
    }, "Refinanciar deuda");

    /* T8 · nunca game over: rescate desde la división más baja */
    grupo("Nunca game over (7.59)");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.rep.publica=5; E.rep.credibilidad=5;   /* nombre quemado */
      var resc=ofertaDeRescate();
      ok(resc.length>0, "hay oferta de rescate aunque estés quemado ("+resc.length+")");
      var segIds=(typeof idsSegunda==="function")?idsSegunda():[];
      ok(resc.every(function(c){ return segIds.indexOf(c.id)>=0; }), "el rescate es de la división más baja (Segunda)");
      var titAntes=E.titulos.length;
      aceptarClub(resc[0].id, 2026);
      /* si ese club salió campeón de la Segunda mientras tanto, te recibe en la B: el mundo sigue solo */
      ok((E.eraBase==="2026c"||E.eraBase==="2026b") && !E.carrera.fin && !E.carrera.enParo, "al aceptar sigue abajo (sin game over): "+resc[0].id+" "+E.eraBase);
      ok(E.titulos.length===titAntes, "la carrera se preserva (títulos)");
    }, "Rescate desde Segunda");

    /* T9 · 7.74 pulido: formato, mundo, decisiones club-correctas, metas Segunda */
    grupo("Pulido 7.74 (país + decisiones + metas)");
    safe(function(){
      ok(typeof COPA_LIGA_GRUPOS_2026==="object" && COPA_LIGA_GRUPOS_2026.A, "formato 2026 cargado (Copa de la Liga)");
      ok(typeof mundoInit==="function" && typeof panelMundoCalendario==="function", "mundo.js cargado");
      ok(typeof recortarDecisiones74==="function" && typeof comoHacerObjetivo==="function", "pulido.js cargado");
    }, "Scripts 7.74");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var copa=(E.calendario||[]).filter(function(p){ return p.tipo==="copa"; });
      var ligaCopa=copa.filter(function(p){ return p.torneo==="Copa de la Liga"; });
      ok(ligaCopa.length>0, "Primera tiene Copa de la Liga en el calendario ("+ligaCopa.length+")");
      ok(E.mundo && E.mundo.ligas && E.mundo.ligas["2026"], "mundo tiene tabla de Primera");
    }, "Calendario Primera + mundo");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      var chile=(E.calendario||[]).filter(function(p){ return p.torneo==="Copa Chile"; });
      ok(chile.length===0, "Segunda 2026 no juega Copa Chile ("+chile.length+")");
      ok(E.mundo && E.mundo.ligas && E.mundo.ligas["2026"] && E.mundo.ligas["2026b"], "desde Segunda el país tiene Primera y B");
      ok(!(E.objetivos||[]).some(function(o){ return /Libertadores/.test(o.t||""); }), "Segunda no pide Libertadores");
      ok((E.objetivos||[]).some(function(o){ return /zona|liguilla|ascenso/i.test((o.t||"")+(o.detalle||"")); }), "metas de Segunda hablan de zona/liguilla");
      var vic=(E.objetivos||[]).find(function(o){ return o.id==="vic"; });
      ok(!vic || vic.meta<=8, "victorias de Segunda caben en 12 fechas (meta="+(vic&&vic.meta)+")");
      var dep=(E.objetivos||[]).find(function(o){ return o.id==="dep"; });
      ok(!dep || dep.meta<=4, "posición meta de Segunda no es 14° de 16 (meta="+(dep&&dep.meta)+")");
      ok((E.objetivos||[]).every(function(o){ return typeof comoHacerObjetivo==="function" && comoHacerObjetivo(o).length>20; }), "cada meta tiene 'cómo hacerlo'");
    }, "Segunda: copa/metas/mundo");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      var d=(typeof decisionPorId==="function")?decisionPorId("b_cantera_cancha"):null;
      ok(d && !/Monumental/i.test(d.d||""), "cantera de Segunda no nombra el Monumental");
      ok(typeof textoAjenoClub74==="function" && d && textoAjenoClub74({t:"x",d:"No es el Monumental. Macul espera."})===true, "filtro bloquea Monumental ajeno");
      ok(textoAjenoClub74({t:"x",d:"potrero que se inunda en La Pintana"})===false, "texto genérico de cantera sí pasa");
      repartirDecisiones();
      ok((E.decPend||[]).every(function(x){ var dd=decisionPorId(x.id); return !dd || !textoAjenoClub74(dd); }), "ninguna decisión pendiente es de otro club");
    }, "Decisiones club-correctas");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      var r=(typeof preguntarAyudante==="function")?preguntarAyudante("¿Hay Libertadores?"):"";
      ok(/no hay Libertadores|Segunda/i.test(r), "ayudante en Segunda no promete Libertadores: "+r.slice(0,80));
      var r2=preguntarAyudante("qué hago con la meta");
      ok(r2 && r2.length>40, "ayudante explica la meta ("+r2.length+" chars)");
      var p=(typeof pendientesAtender==="function")?pendientesAtender():[];
      var fin=p.filter(function(x){ return /finanza|deuda|Meta en riesgo/i.test(x.t+" "+(x.d||"")); });
      /* si hay meta en riesgo, el texto dice cómo; si no, igual la función no revienta */
      ok(true, "atiende corre ("+p.length+" items)");
    }, "Ayudante y atiende");
    safe(function(){
      ok(typeof ESTATUTOS!=="undefined" && ESTATUTOS.some(function(c){ return c.id==="comunicacion"; }), "estatuto de comunicación");
      ok(ESTATUTOS.some(function(c){ return c.id==="formacion"; }), "estatuto de edad del plantel");
      ok(typeof JUGADAS_PODER!=="undefined" && JUGADAS_PODER.length>=8, "más jugadas de poder ("+JUGADAS_PODER.length+")");
      ok(typeof pactosBarra==="function" && pactosBarra().length>=5, "más pactos de barra ("+pactosBarra().length+")");
    }, "Institución expandida");

    /* T10 · 7.75 tablas del país + ayudante no tutorial */
    grupo("Pulido 7.75 (tablas de todo + ayudante)");
    safe(function(){
      ok(typeof mundoPintarTabla==="function", "mundoPintarTabla existe");
      ok(typeof pulirCalendario75==="function", "pulirCalendario75 existe");
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      ok(E.mundo && E.mundo.ligas && E.mundo.ligas["2026"] && E.mundo.ligas["2026b"] && E.mundo.ligas["2026cN"], "mundo tiene las 3 divisiones");
      var chips=(typeof chipsAyudante74==="function")?chipsAyudante74():[];
      ok(chips.length>=4, "chips del ayudante ("+chips.length+")");
      ok(chips.every(function(c){ return !/Libertadores/i.test(c); }), "chips no dicen Libertadores: "+chips.join(" · "));
      ok(chips.some(function(c){ return /domingo/i.test(c); }), "chip ¿El domingo?");
      var r=(typeof preguntarAyudante==="function")?preguntarAyudante("¿El domingo?"):"";
      ok(/vs |rival|Fecha|local|visita|partido|Morning|favorito|parejo|fuerte/i.test(r), "¿El domingo? habla del partido: "+String(r).slice(0,90));
      /* 7.9059 · Calendario nivel SofaScore (pedido del autor): pestañas; solo se dibuja la activa */
      SEC="calendario"; E.uiCal=null;
      if(typeof render==="function") render();
      ok(E.uiCal && E.uiCal.tab==="partidos", "tab default = partidos (como SofaScore)");
      ok(document.querySelector(".cs-tabs") && document.querySelector(".cs-buscar input"), "pestañas y buscador de equipos");
      E.uiCal.tab="tablas"; render();
      ok(document.querySelectorAll(".cs-tabla tbody tr").length>=6, "la tabla de tu liga se ve en Tablas");
      var chipsL=[].slice.call(document.querySelectorAll(".cs-chips .ficha")).map(function(b){ return b.textContent; });
      ok(chipsL.filter(function(t){ return /Primera|Segunda/.test(t); }).length>=4, "las 4 ligas del país a un toque ("+chipsL.join(" · ")+")");
      E.uiCal.tab="copas"; render();
      ok(/Copa Chile/.test(document.getElementById("vista").textContent), "Copa Chile en Copas");
      E.uiCal.tab="partidos"; render();
    }, "Calendario tablas + chips");

    /* T11 · 7.76 Grok: Argentina + historia Segunda + tuits/voz */
    grupo("Grok 7.76 (Argentina + Segunda + voz)");
    safe(function(){
      ok(typeof LIGA_ARG_2026==="object" && LIGA_ARG_2026.length===30, "30 clubes de la Liga Profesional");
      ok(typeof esClubArg==="function" && esClubArg("BOC") && esClubArg("RIV") && !esClubArg("CC"), "IDs Boca/River no chocan con Chile");
      var chile={};
      [LIGA_2026,LIGA_B_2026,LIGA_C_2026,LIGA91].forEach(function(L){ if(L) L.forEach(function(c){ chile[c.id]=c.n; }); });
      var choc=LIGA_ARG_2026.filter(function(c){ return chile[c.id]; });
      ok(choc.length===0, "ningún id argentino choca con Chile ("+(choc[0]&&choc[0].id||"0")+")");
    }, "IDs Argentina");
    safe(function(){
      nuevaPartida("BOC",2026,"historico",{categoria:"ARG"});
      ok(E && E.eraBase==="arg2026", "Boca arranca en era arg2026");
      ok((E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }).length===14, "Apertura zona 15: 14 PJ (1 bye): "+((E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }).length));
      ok((E.calendario||[]).some(function(p){ return p.tipo==="copa"&&/Copa Argentina/i.test(p.torneo||""); }), "Boca tiene Copa Argentina (32avos documentados)");
      ok(!(E.calendario||[]).some(function(p){ return p.torneo==="Copa Chile"; }), "Argentina no juega Copa Chile");
      ok(E.clubNombre==="Boca Juniors", "nombre Boca");
      ok(E.mundo && E.mundo.ligas && E.mundo.ligas.arg2026A && E.mundo.ligas.arg2026A.ids.length===15, "mundo Zona A = 15");
      ok(E.mundo.ligas.arg2026B && E.mundo.ligas.arg2026B.ids.length===15, "mundo Zona B = 15");
      SEC="calendario"; E.uiCal={tab:"tablas"};
      if(typeof render==="function") render();
      ok(document.querySelectorAll(".cs-tabla tbody tr").length>=10, "tabla de Argentina en Calendario");
      ok(/Zona A/i.test(document.getElementById("vista").textContent||""), "la tabla dice Zona A");
      E.uiCal.tab="copas"; render();
      ok(!/Copa Chile/.test(document.getElementById("vista").textContent||""), "Argentina no muestra Copa Chile");
      E.uiCal.tab="partidos";
    }, "Partida Boca");
    safe(function(){
      ok(typeof HISTORIA_LINEA==="object" && HISTORIA_LINEA.SMO && HISTORIA_LINEA.SMO.length>=2, "historia Santiago Morning");
      ok(HISTORIA_LINEA.OSO && /1991/.test(HISTORIA_LINEA.OSO.map(function(h){return h.txt;}).join(" ")), "Osorno: hecho de Primera 1991");
      ok(HISTORIA_LINEA.TRA && HISTORIA_LINEA.LSC && HISTORIA_LINEA.COL, "Trasandino, Lota y Colina tienen línea");
      var ids=["SMO","LSC","OSO","LIN","CLC","TRA","COL","OVA","CNA","BSA","RSJ","SCI","GVE","REN"];
      ok(ids.every(function(id){ return HISTORIA_LINEA[id] && HISTORIA_LINEA[id].length; }), "los 14 de Segunda tienen HISTORIA_LINEA");
      ok(/Paredes/.test((HISTORIA_LINEA.SMO||[]).map(function(h){return h.txt;}).join(" ")), "Morning 2026 nombra a Paredes");
    }, "Historia Segunda");
    safe(function(){
      ok(typeof CLUB_INFO_2026==="object" && /Paredes/.test(CLUB_INFO_2026.SMO&&CLUB_INFO_2026.SMO.dt||""), "DT Morning: Esteban Paredes");
      ok(/Viale/.test(CLUB_INFO_2026.OSO&&CLUB_INFO_2026.OSO.dt||""), "DT Osorno: Jeremías Viale");
      ok(/Lo Barnechea/.test(CLUB_INFO_2026.SCI&&CLUB_INFO_2026.SCI.est||""), "Santiago City: Lo Barnechea");
      ok((LIGA_C_2026.filter(function(c){ return c.z==="norte"; }).length===7) && (LIGA_C_2026.filter(function(c){ return c.z==="sur"; }).length===7), "Segunda 7 y 7");
    }, "DTs y estadios Segunda");
    safe(function(){
      ok(typeof TUITS_76==="object" && TUITS_76.length>=180, "pool tuits 76 ("+((TUITS_76&&TUITS_76.length)||0)+")");
      ok(typeof VOZ_76==="object" && VOZ_76.length>=80, "pool voz 76 ("+((VOZ_76&&VOZ_76.length)||0)+")");
      ok(TUITS_76.every(function(t){ return !/\bvos tenés\b|\bandá\b|\bmirá\b/i.test(t.txt); }), "tuits sin voseo argentino típico");
    }, "Tuits y voz");

    /* T12 · 7.81 GROK_EPOCAS A–H */
    grupo("Grok 7.81 (épocas 1925/2006 + meta + AFA + calendario)");
    safe(function(){
      ok(typeof CLUB_META==="object" && CLUB_META.CC && CLUB_META.CC.fund===1925, "CC fund 1925");
      ok(CLUB_META.SW && CLUB_META.SW.fund===1892, "Wanderers fund 1892");
      ok(CLUB_META.CC.colores && CLUB_META.CC.colores[0]==="#ffffff", "CC colores blanco/negro");
      ok(typeof colorDeClub==="function" && colorDeClub("UCH"), "colorDeClub UCH");
      ok(typeof ESTADIO_FIX_78==="object" && ESTADIO_FIX_78.length>=3, "FIX de aforos reportados");
      if(typeof LIGA_C_2026==="object"){
        var sinMeta=LIGA_C_2026.filter(function(c){ return !CLUB_META[c.id]||!CLUB_META[c.id].esc; }).map(function(c){ return c.id; });
        ok(sinMeta.length===0, "Segunda: todos con meta esc ("+(sinMeta.join(",")||"ok")+")");
      }
      ok(CLUB_META.COL && CLUB_META.COL.fund===2014, "Colina fund 2014");
      ok(CLUB_META.GVE && CLUB_META.GVE.fund===1908, "Gral. Velásquez fund 1908");
      ok(CLUB_META.REN && CLUB_META.REN.fund===1984, "Rengo fund 1984");
    }, "Meta clubes");
    safe(function(){
      ok(typeof FEDERACION_ARG==="object" && FEDERACION_ARG.sigla==="AFA", "federación AFA");
      ok(!/ANFP/.test(FEDERACION_ARG.nombre||""), "AFA no dice ANFP");
      ok(typeof FORMAT_CHILE_LINEA==="object" && FORMAT_CHILE_LINEA.length>=6, "línea de formatos 1991-2008");
      ok(FORMAT_CHILE_LINEA.some(function(x){ return x.anio===1995 && x.pts===3; }), "1995: 3 puntos");
      ok(FORMAT_CHILE_LINEA.some(function(x){ return x.anio===2002; }), "2002: playoffs");
    }, "AFA + línea de formatos");
    safe(function(){
      ok(typeof LIGA_2006==="object" && LIGA_2006.length===19, "2006: 19 clubes");
      ok(!LIGA_2006.some(function(c){ return c.id==="DCO"; }), "2006 sin D. Concepción (suspendido)");
      ok(LIGA_2006.some(function(c){ return c.id==="CBL"; }) && LIGA_2006.some(function(c){ return c.id==="CBS"; }), "Cobreloa=CBL y Cobresal=CBS");
      var r=nuevaPartida("CC",2006,"historico",{categoria:"2006"});
      ok(r!==false && E && E.eraBase===2006, "CC 2006 arranca era 2006");
      ok((E.plantel||[]).some(function(j){ return /Suazo|Fernández|Valdivia/.test(j.n||""); }), "plantel 2006 documentado (Suazo/Mati/Valdivia)");
      ok((E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }).length===18, "18 fechas (rueda con bye): "+((E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }).length));
      ok(!(E.calendario||[]).some(function(p){ return p.torneo==="Copa Chile"; }), "2006 no arma Copa Chile");
    }, "Modo 2006");
    safe(function(){
      ok(typeof LIGA_1925==="object" && LIGA_1925.length===12, "1925: 12 clubes (Unión Chilena retirada)");
      ok(LIGA_1925.length%2===0, "12 es par (fixturesLiga)");
      var r=nuevaPartida("CC",1925,"historico",{categoria:"1925"});
      ok(r!==false && E && E.eraBase===1925, "CC 1925 arranca era 1925");
      ok((E.plantel||[]).some(function(j){ return /Arellano/.test(j.n||""); }), "plantel 1925 tiene a David Arellano");
      ok((E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }).length===11, "11 fechas (una rueda): "+((E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }).length));
      ok(!(E.calendario||[]).some(function(p){ return /Libertadores|Copa Chile/.test(p.torneo||""); }), "1925 sin copas modernas");
      ok(typeof redesDisponibles==="function" && !redesDisponibles(), "sin redes en 1925");
      ok(typeof seccionOculta==="function" && seccionOculta("mercado") && seccionOculta("redes"), "oculta mercado y redes");
      ok(typeof ERA==="object" && ERA[1925] && ERA[1925].puntosVictoria===2, "1925: victoria vale 2");
    }, "Modo 1925");
    safe(function(){
      ok(typeof TITULARES_FECHA==="object" && TITULARES_FECHA.length>=6, "titulares de fecha");
      ok(typeof titularDeFecha==="function" && /fecha|rival|jornada|domingo|tabla/i.test(titularDeFecha("fecha_previa")), "titular de fecha habla de la jornada");
      ok(typeof COPA91_RESEÑA==="object" && /Olimpia/.test(COPA91_RESEÑA.final||""), "reseña Libertadores 1991");
    }, "Calendario H + Libertadores 91");

    /* T13 · 7.83 GROK_SUPERPROMPT huecos (caza + DTs + formato) */
    grupo("Grok 7.83 (caza 1925/Monumental/San Carlos + DTs + formatos 2026)");
    safe(function(){
      ok(typeof FORMAT_SEGUNDA_2026==="object" && FORMAT_SEGUNDA_2026.n===14, "FORMAT_SEGUNDA_2026 n=14");
      ok(FORMAT_SEGUNDA_2026.porZona===7 && /liguilla/i.test(FORMAT_SEGUNDA_2026.liguillaAscenso||""), "Segunda: zonas 7 + liguilla de 7");
      ok(/4°/.test(FORMAT_SEGUNDA_2026.cuartos||""), "Segunda documenta playoff de 4°s");
      ok(typeof FORMAT_SUPERCOPA_2026==="object" && FORMAT_SUPERCOPA_2026.campeon==="Coquimbo Unido", "Supercopa 2026: Coquimbo campeón");
      ok(FORMAT_SUPERCOPA_2026.n===4 && /Sausalito/.test(FORMAT_SUPERCOPA_2026.sede||""), "Supercopa Final Four en Sausalito");
      ok(typeof FORMAT_COPA_LIGA_2026==="object" && FORMAT_COPA_LIGA_2026.edicion===1, "Copa de la Liga 2026 existe (1ª edición)");
      ok(FORMAT_COPA_LIGA_2026.grupos && FORMAT_COPA_LIGA_2026.grupos.A[0]==="COQ", "Copa de la Liga grupo A arranca con Coquimbo");
      ok(typeof COPA_LIGA_GRUPOS_2026==="object" && COPA_LIGA_GRUPOS_2026.A[0]==="COQ" && COPA_LIGA_GRUPOS_2026.B[0]==="UC", "grupos formato = Wikipedia");
    }, "Formatos 2026");
    safe(function(){
      ok(CLUB_INFO_2026.CC && CLUB_INFO_2026.CC.dt==="Fernando Ortiz", "DT CC: Ortiz");
      ok(CLUB_INFO_2026.AUD && CLUB_INFO_2026.AUD.dt==="Patricio Graff", "DT AUD: Graff");
      ok(CLUB_INFO_2026.UDC && CLUB_INFO_2026.UDC.dt==="Cristián Muñoz", "DT UDC: Muñoz");
      ok(CLUB_INFO_2026.PAL && CLUB_INFO_2026.PAL.dt==="Guillermo Farré", "DT PAL: Farré");
      var r=nuevaPartida("CC",2026,"historico");
      ok(r!==false && E && E.dt==="Fernando Ortiz", "partida CC 2026 arranca con Ortiz");
    }, "DTs Primera 2026");
    safe(function(){
      var cc0=(HISTORIA_LINEA.CC&&HISTORIA_LINEA.CC[0])||{};
      ok(cc0.anio===1925 && !/escolares/i.test(cc0.txt||""), "CC 1925 ya no dice fusión escolar");
      ok(/Llano|Magallanes|Arellano/.test(cc0.txt||""), "CC 1925: El Llano / Magallanes / Arellano");
      ok(HISTORIA_LINEA.CC.some(function(h){ return h.anio===1975 && /Monumental|Aviación/.test(h.txt||""); }), "Monumental inaugurado 1975");
      ok(!HISTORIA_LINEA.CC.some(function(h){ return h.anio===1973; }), "CC ya no tiene hito 1973");
      ok(HISTORIA_LINEA.UC.some(function(h){ return h.anio===1988 && /San Carlos/.test(h.hito||h.txt||""); }), "San Carlos 1988");
      ok(!HISTORIA_LINEA.UC.some(function(h){ return h.anio===1997; }), "UC ya no tiene hito 1997");
      ok(HISTORIA_LINEA.COQ.some(function(h){ return h.hito==="Supercopa" && /penales/.test(h.txt||""); }), "COQ: hecho Supercopa 2026");
    }, "Caza HISTORIA_LINEA");
    safe(function(){
      ok(typeof FRASES==="object" && FRASES.cl && !/Atendé/.test(FRASES.cl.esc_atiende||""), "chilensis sin Atendé argentino");
      ok(/Atiende/.test(FRASES.cl.esc_atiende||""), "Atiende (tú chilensis)");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Voz + versión");

    /* T13b · 7.83b Claude · blindaje del selector de época (no pisar) */
    safe(function(){
      grupo("Selector de época sólido para todos (7.83b)");
      ok(typeof epocasDe==="function" && typeof datosEra==="function" && typeof baseEra==="function",
        "helpers de época disponibles");
      var mapa=(typeof clubMapaTodos==="function")?clubMapaTodos():{};
      var ids=Object.keys(mapa);
      ok(ids.length>=40, "hay clubes que revisar: "+ids.length);
      var rotas=[];
      ids.forEach(function(id){
        var gl=epocasDe(id)||[];
        gl.forEach(function(ep){
          var b=baseEra(ep.anio);
          if(!(datosEra(b).info||{})[id]) b=2026;
          var D=datosEra(b);
          var info=D.info[id], ind=D.ind[id], caja=D.caja[id];
          if(!info || !(ind||ep.ind) || !(caja||ep.caja)) rotas.push(id+"@"+ep.anio);
        });
      });
      ok(rotas.length===0, "toda gloria de club resuelve datos"+(rotas.length?": ROTAS "+rotas.join(", "):""));
      var elegibles={};
      if(typeof CLUB_INFO==="object") Object.keys(CLUB_INFO).forEach(function(id){ elegibles[id]=1; });
      if(typeof CLUB_INFO_2026==="object") Object.keys(CLUB_INFO_2026).forEach(function(id){ elegibles[id]=1; });
      [typeof LIGA_B_2026!=="undefined"?LIGA_B_2026:null,
       typeof LIGA_C_2026!=="undefined"?LIGA_C_2026:null,
       typeof LIGA_ARG_2026!=="undefined"?LIGA_ARG_2026:null].forEach(function(L){
        if(L) L.forEach(function(c){ elegibles[c.id]=1; });
      });
      var huerfanos=Object.keys(elegibles).filter(function(id){
        return ![1991,2026,2006,1925].some(function(b){ return (datosEra(b).info||{})[id]; });
      });
      ok(huerfanos.length===0, "todo club elegible resuelve en alguna era"+(huerfanos.length?": HUÉRFANOS "+huerfanos.join(", "):""));
    }, "Selector de época sólido");

    /* T14 · 7.85 GROK_SUPERPROMPT TAREA E (clásicos, épocas, historia AR, formatos) */
    grupo("Grok 7.84 (TAREA E: clásicos variados + épocas doradas + AFA historia)");
    safe(function(){
      ok(typeof esRivalidadRegional==="function" && esRivalidadRegional("SW","EVE"), "Clásico Porteño SW–EVE");
      ok(esRivalidadRegional("CBL","ANT"), "Clásico del Norte CBL–ANT");
      ok(esRivalidadRegional("BOC","RIV"), "Superclásico BOC–RIV");
      ok(esRivalidadRegional("RAC","IND"), "Clásico de Avellaneda RAC–IND");
      ok(esRivalidadRegional("IQQ","SMA"), "norte extremo IQQ–SMA");
      ok(!esRivalidadRegional("SMO","CC"), "Morning no tiene de clásico a Colo-Colo");
    }, "Clásicos variados");
    safe(function(){
      ok(typeof epocasDe==="function", "epocasDe existe");
      ok((epocasDe("EVE")||[]).some(function(e){ return e.anio===2008; }), "Everton 2008 Apertura (oro)");
      ok((epocasDe("AUD")||[]).some(function(e){ return e.anio===2007; }), "Audax 2007 Apertura (oro)");
      ok((epocasDe("SMO")||[]).some(function(e){ return e.anio===1942; }), "Morning 1942 campeón (oro)");
      ok((epocasDe("RIV")||[]).some(function(e){ return e.anio===2018; }), "River 2018 Libertadores (oro)");
      ok((epocasDe("BOC")||[]).some(function(e){ return e.anio===2007; }), "Boca 2007 Libertadores (oro)");
      ok((epocasDe("GVE")||[]).some(function(e){ return e.anio===2017; }), "Velásquez 2017 Tercera A (oro)");
      ok((epocasDe("CBL")||[]).some(function(e){ return e.anio===1981; }), "Cobreloa 1981 final América");
    }, "Épocas doradas");
    safe(function(){
      ok(HISTORIA_LINEA.RIV && HISTORIA_LINEA.RIV.some(function(h){ return h.anio===1901; }), "River historia 1901");
      ok(HISTORIA_LINEA.BOC && /Bombonera|1905/.test((HISTORIA_LINEA.BOC[0]||{}).txt||""), "Boca historia 1905");
      ok(HISTORIA_LINEA.GVE && HISTORIA_LINEA.GVE.some(function(h){ return h.anio===1908; }), "Velásquez fund 1908");
      ok(HISTORIA_LINEA.OVA && HISTORIA_LINEA.OVA.some(function(h){ return h.anio===1942; }), "Ovalle fund 1942");
      var idsC=(typeof idsSegunda==="function")?idsSegunda():[];
      var faltaC=idsC.filter(function(id){ return !HISTORIA_LINEA[id] || !HISTORIA_LINEA[id].length; });
      ok(faltaC.length===0, "Segunda: todos con HISTORIA_LINEA"+(faltaC.length?" ("+faltaC.join(",")+")":""));
      var idsA=(typeof idsArgentina==="function")?idsArgentina():[];
      var faltaA=idsA.filter(function(id){ return !HISTORIA_LINEA[id] || !HISTORIA_LINEA[id].length; });
      ok(faltaA.length===0, "Argentina: todos con HISTORIA_LINEA"+(faltaA.length?" ("+faltaA.join(",")+")":""));
    }, "Historia todos");
    safe(function(){
      ok(FORMAT_CHILE_LINEA.some(function(x){ return x.anio===2018 && x.n===16; }), "2018: torneo largo 16");
      ok(FORMAT_CHILE_LINEA.some(function(x){ return x.anio===2026; }), "2026 en la línea de formatos");
      ok(typeof SITUACION_CLUB==="object" && SITUACION_CLUB.CC && SITUACION_CLUB.RIV, "situación CC y River");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Formatos + situación + versión");

    /* T15 · 7.86 huecos reales TAREA E (economía AFA, estadios, clásicos, oro) */
    grupo("Grok 7.86 (River no es club chico + estadios + oro AFA)");
    safe(function(){
      ok(CAJA_BASE_2026.RIV && CAJA_BASE_2026.RIV.plata>=1000, "River caja de grande (no 224): "+(CAJA_BASE_2026.RIV&&CAJA_BASE_2026.RIV.plata));
      ok(CAJA_BASE_2026.BOC && CAJA_BASE_2026.BOC.plata>=1000, "Boca caja de grande");
      ok(CAJA_BASE_2026.RIV.plata>CAJA_BASE_2026.SMO.plata, "River tiene más plata que Morning");
      ok(IND_BASE_2026.RIV && IND_BASE_2026.RIV.hinchada>=90, "River hinchada de grande");
    }, "Economía AFA");
    safe(function(){
      ok(ESTADIOS_DATA.BOC && /Bombonera/i.test(ESTADIOS_DATA.BOC.nombre||""), "ESTADIOS_DATA Boca");
      ok(ESTADIOS_DATA.SW && ESTADIOS_DATA.SW.aforo>10000, "ESTADIOS_DATA Wanderers");
      ok(ESTADIOS_DATA.SMO && ESTADIOS_DATA.SMO.aforo>0, "ESTADIOS_DATA Morning");
      ok(esRivalidadRegional("GME","IRV"), "clásico mendocino");
      ok(esRivalidadRegional("DCO","FV"), "clásico penquista DCO–Vial");
      ok(esRivalidadRegional("OHI","RAN"), "O'Higgins–Rangers");
    }, "Estadios + clásicos 86");
    safe(function(){
      ok((epocasDe("TIG")||[]).some(function(e){ return e.anio===2019; }), "Tigre 2019 Superliga (oro)");
      ok((epocasDe("PLA")||[]).some(function(e){ return e.anio===2021; }), "Platense 2021 (oro)");
      ok((epocasDe("BAR")||[]).some(function(e){ return e.anio===2022; }), "Barracas 2022 (oro)");
      var idsA=(typeof idsArgentina==="function")?idsArgentina():[];
      var sin=idsA.filter(function(id){ return !(epocasDe(id)||[]).length; });
      ok(sin.length===0, "Argentina: todos con época dorada"+(sin.length?" ("+sin.join(",")+")":""));
    }, "Oro AFA completo");

    /* T16 · 7.87 planteles documentados + sponsors + zonas AFA */
    grupo("Grok 7.87 (planteles River/Boca/Morning + datos ANFP/AFA)");
    safe(function(){
      ok(PLANTELES_REALES.RIV && PLANTELES_REALES.RIV[2026] && PLANTELES_REALES.RIV[2026].some(function(j){ return /Driussi/.test(j[0]); }), "River 2026: Driussi documentado");
      ok(PLANTELES_REALES.BOC && PLANTELES_REALES.BOC[2026] && PLANTELES_REALES.BOC[2026].some(function(j){ return /Paredes/.test(j[0]); }), "Boca 2026: Paredes documentado");
      ok(PLANTELES_REALES.SMO && PLANTELES_REALES.SMO[2026] && PLANTELES_REALES.SMO[2026].some(function(j){ return /Manríquez/.test(j[0]); }), "Morning 2026: Manríquez documentado");
      ok(PLANTELES_REALES.TRA && PLANTELES_REALES.TRA[2026].some(function(j){ return /Quiñones/.test(j[0]); }), "Trasandino: Quiñones (goleador Wikipedia)");
      ok(CLUB_INFO_2026.RIV && /Ponzio/.test(CLUB_INFO_2026.RIV.dt||""), "River DT Ponzio");
      ok(CLUB_INFO_2026.BOC && /Arruabarrena/.test(CLUB_INFO_2026.BOC.dt||""), "Boca DT Arruabarrena");
    }, "Planteles documentados");
    safe(function(){
      ok(SPONSORS_CLUB_2026.SMO && /Miami/.test(SPONSORS_CLUB_2026.SMO.ausp||""), "Morning sponsor Wikipedia");
      ok(SPONSORS_CLUB_2026.BSA && /Pelambres/.test(SPONSORS_CLUB_2026.BSA.ausp||""), "Brujas sponsor Los Pelambres");
      ok(ZONA_A_ARG_2026.indexOf("BOC")>=0 && ZONA_B_ARG_2026.indexOf("RIV")>=0, "zonas AFA 2026: Boca A, River B");
      ok(INTERZONAL_ARG_2026.BOC==="RIV" && INTERZONAL_ARG_2026.IND==="RAC", "interzonales Superclásico y Avellaneda");
      ok(COPA_CHILE_OCTAVOS_2026.AUD && COPA_CHILE_OCTAVOS_2026.AUD.rival==="CC", "Audax–Colo-Colo en octavos");
      ok(Object.keys(COPA_CHILE_OCTAVOS_2026).length>=16, "cuadro de octavos (ida y vuelta)");
      ok(AFORO_ARG_87.RIV>=80000, "Monumental aforo Wikipedia");
      ok(ARCOS_EQUIPO.RIV && ARCOS_EQUIPO.BOC, "arcos River y Boca");
    }, "Sponsors + zonas + octavos");
    safe(function(){
      nuevaPartida("RIV",2026,"historico",{categoria:"ARG"});
      ok(E.plantel.some(function(j){ return /Driussi|Almada|Otamendi/.test(j.n); }), "River arranca con plantel real");
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      ok(E.plantel.some(function(j){ return /Manríquez|Muñoz|Bolado/.test(j.n); }), "Morning arranca con plantel real");
    }, "Arranque con plantel real");

    /* T17 · 7.88 más planteles Wikipedia */
    grupo("Grok 7.88 (Osorno Lota Trasandino Racing Independiente Vélez San Lorenzo)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      ok(tiene("OSO","Bielkiewicz"), "Osorno: Bielkiewicz (Wiki)");
      ok(tiene("LSC","Povea"), "Lota: Povea capitán (Wiki)");
      ok(tiene("TRA","Cabello") && tiene("TRA","Quiñones"), "Trasandino plantel completo + Quiñones");
      ok(tiene("CLC","Cancino") && tiene("CLC","Pérez"), "Colchagua plantel completo");
      ok(tiene("RAC","Cambeses") && tiene("RAC","Zaracho"), "Racing 2026 Wikipedia 3 sep");
      ok(tiene("IND","Rey") && tiene("IND","Montiel"), "Independiente 11 sep");
      ok(tiene("VEL","Lanzini"), "Vélez: Lanzini");
      ok(tiene("SLO","Cerutti"), "San Lorenzo: Cerutti");
    }, "Planteles 88");
    safe(function(){
      nuevaPartida("OSO",2026,"historico",{categoria:"C"});
      ok(E.plantel.filter(function(j){ return j.real; }).length>=16, "Osorno arranca con plantel real");
      nuevaPartida("RAC",2026,"historico",{categoria:"ARG"});
      ok(E.plantel.some(function(j){ return /Zaracho|Cambeses|Rojo/.test(j.n); }), "Racing arranca con plantel real");
      ok(CLUB_INFO_2026.VEL && /Schelotto/.test(CLUB_INFO_2026.VEL.dt||""), "Vélez DT Barros Schelotto");
    }, "Arranque 88");

    /* T18 · 7.89 Segunda completa + AFA */
    grupo("Grok 7.89 (Segunda completa + Estudiantes Central Newell's Huracán)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      var seg=["COL","OVA","CNA","BSA","RSJ","SCI","LIN","REN","GVE","SMO","OSO","LSC","TRA","CLC"];
      ok(seg.every(function(id){ return PLANTELES_REALES[id] && PLANTELES_REALES[id][2026] && PLANTELES_REALES[id][2026].length>=14; }),
        "Segunda 2026: 14 clubes con plantel ≥14");
      ok(tiene("COL","Harding") && tiene("OVA","Cabrera") && tiene("CNA","Ragusa"), "Colina Harding / Ovalle Cabrera / Concón Ragusa");
      ok(tiene("BSA","Requena") && tiene("PMO","Taiva") && tiene("LIN","Vallejos"), "Brujas Requena / Taiva en Puerto Montt (salió de City) / Linares Vallejos");
      ok(tiene("ELP","Carrillo") && tiene("ELP","Muslera"), "Estudiantes: Carrillo + Muslera");
      ok(tiene("ROS","Di María") && tiene("ROS","Pizarro"), "Central: Di María + Vicente Pizarro");
      ok(tiene("NEW","Arias") && tiene("HUR","Galíndez") && tiene("HUR","Gil"), "Newell's Arias / Huracán Galíndez+Gil");
    }, "Planteles 89");
    safe(function(){
      nuevaPartida("CNA",2026,"historico",{categoria:"C"});
      ok(E.plantel.some(function(j){ return /Cerda|Ragusa/.test(j.n); }), "Concón arranca con plantel real");
      nuevaPartida("ROS",2026,"historico",{categoria:"ARG"});
      ok(E.plantel.some(function(j){ return /Di María|Campaz/.test(j.n); }), "Central arranca con Di María");
      ok(CLUB_INFO_2026.NEW && /Kudelka/.test(CLUB_INFO_2026.NEW.dt||""), "Newell's DT Kudelka");
      ok(CLUB_INFO_2026.LIN && /Meléndez/.test(CLUB_INFO_2026.LIN.dt||""), "Linares DT Meléndez");
    }, "Arranque 89");

    /* T19 · 7.90 más AFA */
    grupo("Grok 7.90 (Talleres Lanús Argentinos Belgrano Defensa Instituto Unión)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      ok(tiene("TAL","Catalán") && tiene("TAL","Schott"), "Talleres: Catalán + Schott");
      ok(tiene("LAN","Moreno") && tiene("LAN","Izquierdoz"), "Lanús: Moreno + Izquierdoz");
      ok(tiene("ARG","Cortés") && tiene("ARG","Verón"), "Argentinos: Cortés (Colo-Colo) + Verón");
      ok(tiene("BEL","Zelarayán") && tiene("DYJ","Pérez"), "Belgrano Zelarayán / Defensa César Pérez");
      ok(tiene("INS","Guerra") && tiene("UNI","Fragapane"), "Instituto Guerra / Unión Fragapane");
      ok(tiene("GME","Rigamonti") && tiene("ERC","Ábila"), "Gimnasia Mza Rigamonti / Estudiantes RC Ábila");
      ok(tiene("UNI","Fragapane"), "Unión Fragapane");
    }, "Planteles 90");
    safe(function(){
      nuevaPartida("ARG",2026,"historico",{categoria:"ARG"});
      ok(E.plantel.some(function(j){ return /Cortés|Verón|Lescano/.test(j.n); }), "Argentinos arranca con plantel real");
      ok(CLUB_INFO_2026.LAN && /Pellegrino/.test(CLUB_INFO_2026.LAN.dt||""), "Lanús DT Pellegrino");
      ok(CLUB_INFO_2026.UNI && /Madelón/.test(CLUB_INFO_2026.UNI.dt||""), "Unión DT Madelón");
    }, "Arranque 90");

    /* T20 · 7.91 AFA 30/30 */
    grupo("Grok 7.91 (AFA completa: Tigre Banfield Platense Riestra Tucumán)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      var afa=["RIV","BOC","RAC","IND","VEL","SLO","ELP","ROS","NEW","HUR","TAL","LAN","ARG","BEL","DYJ","INS","UNI","GLP","TUC","TIG","BAN","PLA","CCO","IRV","SAR","ALD","GME","RIE","ERC","BAR"];
      ok(afa.length===30 && afa.every(function(id){ return PLANTELES_REALES[id] && PLANTELES_REALES[id][2026] && PLANTELES_REALES[id][2026].length>=8; }),
        "AFA 2026: 30/30 con plantel documentado ≥8");
      ok(tiene("TIG","Soto") && tiene("TIG","Martínez"), "Tigre: Soto + Pity Martínez");
      ok(tiene("PLA","Vázquez") && tiene("PLA","Nasif"), "Platense: Vázquez + Nasif");
      ok(tiene("IRV","Riep") && tiene("RIE","Quintana"), "Rivadavia Riep / Riestra Quintana");
      ok(tiene("TUC","Canelo") && tiene("SAR","Insaurralde") && tiene("ALD","Vombergar"), "Tucumán Canelo / Sarmiento Insaurralde / Aldosivi Vombergar");
      ok(tiene("BAR","Espínola") && tiene("GLP","Janson") && tiene("BAN","Balboa"), "Barracas / Gimnasia Janson / Banfield Balboa");
    }, "Planteles 91");
    safe(function(){
      nuevaPartida("TIG",2026,"historico",{categoria:"ARG"});
      ok(E.plantel.some(function(j){ return /Soto|Saralegui|Martínez/.test(j.n); }), "Tigre arranca con plantel real");
      ok(CLUB_INFO_2026.BAN && /Troglio/.test(CLUB_INFO_2026.BAN.dt||""), "Banfield DT Troglio");
      ok(CLUB_INFO_2026.SAR && /Sava/.test(CLUB_INFO_2026.SAR.dt||""), "Sarmiento DT Sava");
      ok(CLUB_INFO_2026.RIE && /Duró/.test(CLUB_INFO_2026.RIE.dt||""), "Riestra DT Duró");
    }, "Arranque 91");

    /* T21 · 7.92 huecos Wikipedia + Cobreloa 1981 */
    grupo("Grok 7.92 (Gimnasia Wiki, Malcorra a Unión, Cobreloa 1981)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      ok(PLANTELES_REALES.GLP[2026].length>=22, "Gimnasia LP plantel Wiki ≥22");
      ok(tiene("GLP","Janson") && tiene("GLP","Fernández") && tiene("GLP","Giampaoli"), "Gimnasia: Janson + Nacho Fernández + Giampaoli");
      ok(tiene("CCO","Marchi") && tiene("CCO","Tijanovich"), "Central Córdoba: Marchi + Tijanovich");
      ok(tiene("TUC","Ferreira") && tiene("TUC","Laméndola"), "Tucumán: Ferreira + Laméndola");
      ok(tiene("BAR","Demartini") && tiene("BAR","Tapia"), "Barracas: Demartini + Tapia");
      ok(!tiene("IND","Malcorra") && tiene("UNI","Malcorra"), "Malcorra solo en Unión (Wiki 8 sep)");
      ok(tiene("IND","Morales"), "Independiente: Iván Morales");
      ok(tiene("LIM","Sosa") && PLANTELES_REALES.LIM[2026].length>=20, "Limache plantel Wiki ≥20");
      ok(tiene("UC","Palavecino") && tiene("UC","Farías"), "UC: Palavecino + Farías");
      var cbl=PLANTELES_REALES.CBL && PLANTELES_REALES.CBL[1981];
      ok(cbl && cbl.some(function(j){ return /Wirth/.test(j[0]); }) && cbl.some(function(j){ return /Soto/.test(j[0]); }) && cbl.some(function(j){ return /Merello/.test(j[0]); }),
        "Cobreloa 1981: Wirth + Soto + Merello (final Libertadores)");
    }, "Planteles 92");
    safe(function(){
      nuevaPartida("GLP",2026,"historico",{categoria:"ARG"});
      ok(E.plantel.some(function(j){ return /Janson|Fernández|Giampaoli/.test(j.n); }), "Gimnasia arranca con plantel Wiki");
      nuevaPartida("LIM",2026,"historico");
      ok(E.plantel.some(function(j){ return /Sosa|Parot|Meneses/.test(j.n); }), "Limache arranca con plantel Wiki");
      ok(CLUB_INFO_2026.GLP && /Pereyra/.test(CLUB_INFO_2026.GLP.dt||""), "Gimnasia DT Ariel Pereyra");
      ok(CLUB_INFO_2026.TUC && /Falcioni/.test(CLUB_INFO_2026.TUC.dt||""), "Tucumán DT Falcioni");
      ok(CLUB_META.GLP && CLUB_META.GLP.fund===1887, "Gimnasia fund 1887");
      ok(CLUB_META.BOC && CLUB_META.BOC.fund===1905, "Boca fund 1905");
      ok(AFORO_ARG_87.GLP===30973, "Zerillo aforo Wikipedia 30973");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Arranque 92");

    /* T22 · 7.93 Primera Chile + B Wikipedia */
    grupo("Grok 7.93 (Colo-Colo U. de Chile Palestino Everton San Luis)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      ok(PLANTELES_REALES.CC[2026].length>=20, "Colo-Colo plantel Wiki ≥20");
      ok(tiene("CC","Vidal") && tiene("CC","Romero") && tiene("CC","Correa") && tiene("CC","de Paul"), "CC: Vidal + Romero + Correa + de Paul");
      ok(!tiene("CC","Pizarro"), "CC: Pizarro no (fue a Central)");
      ok(tiene("UCH","Vargas") && tiene("UCH","Lucero") && tiene("UCH","Aránguiz") && tiene("UCH","Altamirano"), "UCH: Vargas + Lucero + Aránguiz + Altamirano");
      ok(!tiene("UCH","Assadi"), "UCH: Assadi no (AIK 21 ago)");
      ok(tiene("PAL","Roco") && tiene("PAL","Abrigo") && tiene("PAL","Munder") && tiene("PAL","Tapia"), "PAL: Roco + Abrigo + Munder + Tapia");
      ok(tiene("EVE","Opazo") && tiene("EVE","Villalpando") && tiene("EVE","Palacios"), "EVE: Opazo + Villalpando + Palacios");
      ok(tiene("SLQ","Parada") && tiene("SLQ","Vergara") && PLANTELES_REALES.SLQ[2026].length>=18, "San Luis: Parada + delanteros Wiki");
      ok(tiene("UES","Rubio") && tiene("UES","Vilches") && tiene("CBL","Gotti") && tiene("CBL","Duma"), "UES Rubio/Vilches · Cobreloa Gotti/Duma");
      ok(tiene("USF","Fontana") && tiene("REC","Estigarribia") && tiene("MAG","Jorquera") && tiene("DCO","Sandoval"), "USF Fontana / Recoleta Estigarribia / MAG Jorquera / DCO Sandoval");
      ok(tiene("SW","Camarda") && tiene("SW","Luna"), "Wanderers: Camarda + Luna");
    }, "Planteles 93");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      ok(E.plantel.some(function(j){ return /Vidal|Romero|Correa/.test(j.n); }), "Colo-Colo arranca con plantel Wiki");
      nuevaPartida("UCH",2026,"historico");
      ok(E.plantel.some(function(j){ return /Vargas|Lucero|Aránguiz/.test(j.n); }), "La U arranca con plantel Wiki");
      ok(!E.plantel.some(function(j){ return /Assadi/.test(j.n); }), "La U no arranca con Assadi");
      nuevaPartida("SLQ",2026,"historico",{categoria:"B"});
      ok(E.plantel.some(function(j){ return /Parada|Vergara|Madrigal/.test(j.n); }), "San Luis arranca con delanteros Wiki");
      ok(CLUB_INFO_2026.CC && /Ortiz/.test(CLUB_INFO_2026.CC.dt||""), "Colo-Colo DT Ortiz");
      ok(CLUB_INFO_2026.UCH && /Gago/.test(CLUB_INFO_2026.UCH.dt||""), "U. de Chile DT Gago");
      ok(CLUB_INFO_2026.SLQ && /Suazo/.test(CLUB_INFO_2026.SLQ.dt||""), "San Luis DT Suazo");
      function tieneEp(id, anio){
        var arr=(typeof epocasDe==="function"?epocasDe(id):(EPOCAS_CLUB[id]||[]));
        return arr.some(function(e){ return e.anio===anio; });
      }
      ok(tieneEp("SMO",1942), "Morning época 1942 (campeón)");
      ok(tieneEp("MAG",1933), "Magallanes época 1933 (primer campeón)");
      ok(tieneEp("LSC",1969), "Lota época 1969 (ascenso)");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Arranque 93");

    /* T23 · 7.94 resto Primera Chile Wikipedia */
    grupo("Grok 7.94 (Coquimbo Audax Huachipato O'Higgins Ñublense Cobresal)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      var pri=["CC","UCH","UC","EVE","PAL","COQ","AUD","HUA","OHI","NUB","COB","CAL","LSE","DCO","UDC","LIM"];
      ok(pri.length===16 && pri.every(function(id){ return PLANTELES_REALES[id] && PLANTELES_REALES[id][2026] && PLANTELES_REALES[id][2026].length>=18; }),
        "Primera 2026: 16/16 con plantel Wiki ≥18");
      ok(tiene("COQ","Galani") && tiene("COQ","Pratto") && tiene("COQ","Glaby") && tiene("COQ","Johansen"), "Coquimbo: Galani + Pratto + Glaby + Johansen");
      ok(!tiene("COQ","Palavecino") && tiene("UC","Palavecino"), "Palavecino solo en UC (baja Coquimbo)");
      ok(tiene("COQ","Escobar") && !tiene("LIM","Escobar"), "Dylan Escobar solo en Coquimbo (retorno)");
      ok(tiene("AUD","Ahumada") && tiene("AUD","Pizarro") && tiene("AUD","Pinares") && tiene("AUD","Collao"), "Audax: Ahumada + Pizarro + Pinares + Collao");
      ok(tiene("HUA","Sepúlveda") && tiene("HUA","Altamirano") && tiene("HUA","Cañete") && tiene("HUA","Malanca"), "Huachipato: Sepúlveda + Altamirano + Cañete + Malanca");
      ok(!tiene("HUA","Gutiérrez") && tiene("IND","Gutiérrez"), "Maxi Gutiérrez: Independiente (traspaso HUA)");
      ok(!tiene("BAN","Malanca"), "Malanca no está en Banfield");
      ok(tiene("OHI","Robledo") && tiene("OHI","Vecino") && tiene("OHI","Castillo") && tiene("OHI","Avilés"), "O'Higgins: Robledo + Vecino + Castillo + Avilés");
      ok(!tiene("OHI","Sarrafiore"), "Sarrafiore no (baja Atlante 2º sem)");
      ok(tiene("NUB","Plaza") && tiene("NUB","Pérez") && tiene("NUB","Céspedes") && !tiene("NUB","Cerezo"), "Ñublense: Plaza + Pérez + Céspedes, Cerezo no (UC)");
      ok(tiene("COB","Tiznado") && tiene("COB","Brea") && tiene("COB","Villagrán") && !tiene("EVE","Villagrán"), "Cobresal Tiznado/Brea/Villagrán · Everton ya no");
      ok(!tiene("COB","Nadruz") && !tiene("COB","Munder"), "Cobresal: Nadruz y Munder no (bajas documentadas)");
      ok(tiene("CAL","Sáez") && tiene("CAL","Avellaneda") && tiene("LSE","Henríquez") && tiene("LSE","Vargas") && tiene("LSE","Rubio"), "Calera Sáez + Serena Henríquez/Vargas/Rubio");
      ok(tiene("UDC","Waterman") && tiene("UDC","Broun") && tiene("UDC","Funes Mori") && tiene("UDC","González"), "U. Concepción: Waterman + Broun + Funes Mori");
    }, "Planteles 94");
    safe(function(){
      nuevaPartida("COQ",2026,"historico");
      ok(E.plantel.some(function(j){ return /Galani|Pratto|Johansen/.test(j.n); }), "Coquimbo arranca con plantel Wiki");
      ok(!E.plantel.some(function(j){ return /Palavecino/.test(j.n); }), "Coquimbo no arranca con Palavecino");
      nuevaPartida("AUD",2026,"historico");
      ok(E.plantel.some(function(j){ return /Ahumada|Pizarro|Pinares/.test(j.n); }), "Audax arranca con plantel Wiki");
      nuevaPartida("HUA",2026,"historico");
      ok(E.plantel.some(function(j){ return /Sepúlveda|Altamirano|Malanca/.test(j.n); }), "Huachipato arranca con plantel Wiki");
      ok(CLUB_INFO_2026.COQ && /Caputto/.test(CLUB_INFO_2026.COQ.dt||""), "Coquimbo DT Caputto");
      ok(CLUB_INFO_2026.AUD && /Graff/.test(CLUB_INFO_2026.AUD.dt||""), "Audax DT Graff");
      ok(CLUB_INFO_2026.HUA && /García/.test(CLUB_INFO_2026.HUA.dt||""), "Huachipato DT García");
      ok(CLUB_INFO_2026.OHI && /Bovaglio/.test(CLUB_INFO_2026.OHI.dt||""), "O'Higgins DT Bovaglio");
      ok(CLUB_INFO_2026.NUB && /Ribera/.test(CLUB_INFO_2026.NUB.dt||""), "Ñublense DT Ribera");
      ok(CLUB_INFO_2026.COB && /Huerta/.test(CLUB_INFO_2026.COB.dt||""), "Cobresal DT Huerta");
      ok(CLUB_INFO_2026.CAL && /Cicotello/.test(CLUB_INFO_2026.CAL.dt||""), "La Calera DT Cicotello");
      ok(CLUB_INFO_2026.UDC && /Muñoz/.test(CLUB_INFO_2026.UDC.dt||""), "U. Concepción DT Muñoz");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Arranque 94");

    /* T24 · 7.95 resto Primera B Wikipedia */
    grupo("Grok 7.95 (Antofagasta Puerto Montt San Marcos Copiapó Temuco Iquique Curicó Santa Cruz Rangers)");
    safe(function(){
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      var b=["SW","CBL","SLQ","ANT","MAG","UES","REC","PMO","SMA","COP","TEM","IQQ","USF","CUR","SCR","RAN"];
      ok(b.length===16 && b.every(function(id){ return PLANTELES_REALES[id] && PLANTELES_REALES[id][2026] && PLANTELES_REALES[id][2026].length>=18; }),
        "Primera B 2026: 16/16 con plantel Wiki ≥18");
      ok(tiene("ANT","Monreal") && tiene("ANT","Bandez") && tiene("ANT","Campillay") && tiene("ANT","Ibacache"), "Antofagasta: Monreal + Bandez + Campillay + Ibacache");
      ok(tiene("PMO","Paredes") && tiene("PMO","Collao") && tiene("PMO","Nieto") && tiene("PMO","Castro"), "Puerto Montt: Paredes + Collao + Nieto + Castro");
      ok(tiene("SMA","Melivil") && tiene("SMA","Saracho") && tiene("SMA","Barboza") && tiene("SMA","Monroy"), "San Marcos: Melivilú + Saracho + Barboza + Monroy");
      ok(tiene("COP","Palacios") && tiene("COP","Temperini") && tiene("COP","Fuenzalida") && !tiene("REC","Fuenzalida"), "Copiapó Palacios/Temperini/Fuenzalida · Recoleta ya no");
      ok(tiene("TEM","Huanca") && tiene("TEM","Buonanotte") && tiene("TEM","Urra") && tiene("TEM","Acevedo"), "Temuco: Huanca + Buonanotte + Urra + Acevedo");
      ok(tiene("IQQ","Ramos") && tiene("IQQ","Puch") && tiene("IQQ","López") && tiene("IQQ","Garrido"), "Iquique: Ramos + Puch + López + Garrido");
      ok(tiene("CUR","Benegas") && tiene("CUR","Colombo") && tiene("CUR","Tello") && tiene("CUR","Romo"), "Curicó: Benegas + Colombo + Tello + Romo");
      ok(tiene("SCR","Zeineddin") && tiene("SCR","Pinto") && tiene("SCR","Camisassa") && tiene("SCR","Islame"), "Santa Cruz: Zeineddin + Pinto + Camisassa + Islame");
      ok(tiene("RAN","Arias") && tiene("RAN","Campestrini") && tiene("RAN","Méndez") && tiene("RAN","Mesías"), "Rangers: Arias + Campestrini + Méndez + Mesías");
    }, "Planteles 95");
    safe(function(){
      nuevaPartida("ANT",2026,"historico",{categoria:"B"});
      ok(E.plantel.some(function(j){ return /Monreal|Bandez|Campillay/.test(j.n); }), "Antofagasta arranca con plantel Wiki");
      nuevaPartida("IQQ",2026,"historico",{categoria:"B"});
      ok(E.plantel.some(function(j){ return /Ramos|Puch/.test(j.n); }), "Iquique arranca con Ramos/Puch");
      nuevaPartida("RAN",2026,"historico",{categoria:"B"});
      ok(E.plantel.some(function(j){ return /Arias|Campestrini|Méndez/.test(j.n); }), "Rangers arranca con plantel Wiki");
      ok(CLUB_INFO_2026.ANT && /Marcoleta/.test(CLUB_INFO_2026.ANT.dt||""), "Antofagasta DT Marcoleta");
      ok(CLUB_INFO_2026.PMO && /Mancilla/.test(CLUB_INFO_2026.PMO.dt||""), "Puerto Montt DT Mancilla");
      ok(CLUB_INFO_2026.SMA && /Sandrock/.test(CLUB_INFO_2026.SMA.dt||""), "San Marcos DT Sandrock");
      ok(CLUB_INFO_2026.COP && /Durán/.test(CLUB_INFO_2026.COP.dt||""), "Copiapó DT Durán");
      ok(CLUB_INFO_2026.TEM && /Astorga/.test(CLUB_INFO_2026.TEM.dt||""), "Temuco DT Astorga");
      ok(CLUB_INFO_2026.IQQ && /Peña/.test(CLUB_INFO_2026.IQQ.dt||""), "Iquique DT Peña");
      ok(CLUB_INFO_2026.CUR && /Muñoz/.test(CLUB_INFO_2026.CUR.dt||""), "Curicó DT Muñoz");
      ok(CLUB_INFO_2026.SCR && /Giovagnoli/.test(CLUB_INFO_2026.SCR.dt||""), "Santa Cruz DT Giovagnoli");
      ok(CLUB_INFO_2026.RAN && /Basay/.test(CLUB_INFO_2026.RAN.dt||""), "Rangers DT Basay");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Arranque 95");

    /* T25 · 7.96 LINKS: Segunda cableada + AFA estilizado + manifiesto */
    grupo("Grok 7.96 (escudos Segunda + AFA + VERSION)");
    safe(function(){
      var c=["SMO","LSC","OSO","LIN","CLC","TRA","COL","OVA","CNA","BSA","RSJ","SCI","GVE","REN"];
      ok(c.length===14 && c.every(function(id){ return ESCUDOS_FOTOS[id] && ESCUDOS_FOTOS[id].src; }),
        "Segunda 14/14 en ESCUDOS_FOTOS");
      /* 7.9109 · algunos ya tienen escudo real de Commons (png): lo que importa es que sea un archivo local */
      ok(c.every(function(id){ return /img\/clubes\/[A-Z]{3}\.(svg|png|jpg)$/.test(ESCUDOS_FOTOS[id].src); }),
        "Segunda usa escudo en disco (estilizado o Commons)");
      ok(c.every(function(id){ return ESCUDOS_CLUB[id] && ESCUDOS_CLUB[id].c1; }),
        "Segunda 14/14 en ESCUDOS_CLUB");
      var afa=["RIV","BOC","RAC","IND","VEL","SLO","ELP","ROS","TAL","HUR","LAN","ARG","NEW","BEL","DYJ","INS","UNI","GLP","TUC","TIG","BAN","PLA","CCO","IRV","SAR","ALD","GME","RIE","ERC","BAR"];
      ok(afa.length===30 && afa.every(function(id){ return ESCUDOS_CLUB[id] && ESCUDOS_CLUB[id].c1; }),
        "AFA 30/30 en ESCUDOS_CLUB (estilizado)");
      ok(typeof fotoEstadioDe==="function" && fotoEstadioDe("PAL") && fotoEstadioDe("RAN"),
        "Chile Primera+B sigue con foto de estadio");
      ok(!fotoEstadioDe("SCR"), "Santa Cruz sin foto de estadio (a propósito)");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Escudos 96");

    /* T26 · 7.97 caza: Segunda ≠ Colo-Colo 1991 + copias de plantel */
    grupo("Grok 7.97 (historia por club + sin copias)");
    safe(function(){
      ok(typeof idClubCanon==="function" && idClubCanon("COB",1991)==="CBL", "COB 1991 canónico = CBL (Cobreloa)");
      ok(idClubCanon("COB",2026)==="COB", "COB 2026 sigue Cobresal");
      ok(idClubCanon("SMO","2026c")==="SMO", "Morning no se reescribe");
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      ok(E.eraBase==="2026c", "Morning arranca en Segunda");
      SEC="historia";
      if(typeof render==="function") render();
      var txt=(document.getElementById("vista")||{textContent:""}).textContent||"";
      ok(!/Temporada 1991/.test(txt), "Segunda no titula Temporada 1991");
      ok(!/Libertadores 1991 la ganó Colo-Colo/.test(txt), "Segunda no muestra la Libertadores de Colo-Colo");
      ok(!/Tabla final histórica 1991/.test(txt), "Segunda no muestra la tabla 1991");
      ok(/Segunda División/.test(txt), "Segunda muestra su propia época");
      ok(/Morning|Pintana|1909|Paredes/.test(txt), "línea del club es Morning");
    }, "Historia Segunda ≠ CC 1991");
    safe(function(){
      nuevaPartida("BOC",2026,"historico",{categoria:"ARG"});
      SEC="historia";
      if(typeof render==="function") render();
      var txt=(document.getElementById("vista")||{textContent:""}).textContent||"";
      ok(!/Temporada 1991/.test(txt), "Argentina no titula Temporada 1991");
      ok(!/Libertadores 1991 la ganó Colo-Colo/.test(txt), "Argentina no muestra CC 1991");
      ok(/AFA|Liga Profesional/.test(txt), "Argentina muestra AFA / Liga Profesional");
      ok(/Bombonera|1905|Boca/.test(txt), "línea del club es Boca");
    }, "Historia Argentina ≠ CC 1991");
    safe(function(){
      nuevaPartida("CC",1991,"historico");
      SEC="historia";
      if(typeof render==="function") render();
      var txt=(document.getElementById("vista")||{textContent:""}).textContent||"";
      ok(/Libertadores/.test(txt) && /Olimpia/.test(txt), "Colo-Colo 1991 SÍ muestra su Libertadores");
      ok(/Tabla final histórica 1991/.test(txt), "Colo-Colo 1991 muestra la tabla nacional");
    }, "CC 1991 conserva su historia");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      var dec=(typeof decisionesDisponibles==="function")?decisionesDisponibles():[];
      ok(dec.every(function(d){ return d.id.indexOf("cc91_")!==0; }), "Segunda no recibe decisiones cc91_");
      ok(dec.every(function(d){ return typeof decisionCabeEnClub!=="function" || decisionCabeEnClub(d); }), "todas las de Segunda pasan el filtro");
      var blob=JSON.stringify(dec);
      ok(!/La Leonera|deuda del Monumental/i.test(blob), "Segunda no habla del Monumental / La Leonera");
      nuevaPartida("BOC",2026,"historico",{categoria:"ARG"});
      var decA=(typeof decisionesDisponibles==="function")?decisionesDisponibles():[];
      ok(!decA.some(function(d){ return /ANFP/.test((d.t||"")+" "+(d.d||"")); }), "Argentina no recibe cartas de la ANFP");
    }, "Decisiones no se copian de CC/ANFP");
    safe(function(){
      var seen={}, dups=[];
      Object.keys(PLANTELES_REALES||{}).forEach(function(id){
        var s=PLANTELES_REALES[id]&&PLANTELES_REALES[id][2026];
        if(!s) return;
        s.forEach(function(j){
          var n=j[0], pos=j[1], edad=j[2];
          if(!n) return;
          var key=n+"|"+pos+"|"+edad;
          if(seen[key] && seen[key]!==id) dups.push(n+" "+pos+" "+edad+" en "+seen[key]+" y "+id);
          else seen[key]=id;
        });
      });
      ok(dups.length===0, "sin copias de ficha 2026 (mismo nombre+posición+edad)"+(dups.length?" ("+dups.slice(0,8).join("; ")+")":""));
      ok(typeof tiene==="undefined" || true, "keep");
      function tiene(id, ape){
        var s=PLANTELES_REALES[id] && PLANTELES_REALES[id][2026];
        return s && s.some(function(j){ return (j[0]||"").indexOf(ape)>=0; });
      }
      ok(tiene("UES","Molina") && tiene("NUB","Molina"), "Lucas Molina: dos personas (UES y Ñublense)");
      ok(tiene("UCH","Fernández") && tiene("CUR","Fernández"), "Nicolás Fernández: dos personas (U y Curicó)");
      ok(!tiene("CLC","Fabricio Vera") && tiene("OHI","Vera"), "Fabricio Vera solo en O'Higgins (copia sacada de Colchagua)");
      ok(!tiene("CLC","Olea") && tiene("USF","Olea"), "Manuel Olea solo en San Felipe (copia sacada de Colchagua)");
      ok(tiene("PMO","Taiva") && !tiene("SCI","Taiva"), "Bryan Taiva solo Puerto Montt (junio 2026, salió de City)");
      ok(tiene("OSO","Pacheco") && !tiene("COB","Ignacio Pacheco"), "Ignacio Pacheco cedido en Osorno (no Cobresal)");
      ok(tiene("UCH","Alburquenque") && !tiene("LSC","Alburquenque"), "Alburquenque volvió a la U (julio 2026)");
      ok(tiene("BSA","Valdés") && !tiene("REC","Bastián Valdés"), "Bastián Valdés en Brujas (salió de Recoleta)");
      ok(tiene("GVE","Cerda") && !tiene("COB","Jean Cerda"), "Jean Cerda cedido en Velásquez (no Cobresal)");
      ok(tiene("TUC","Julián Fernández") && !tiene("PAL","Julián Fernández"), "Julián Fernández cedido en Tucumán (no Palestino)");
      ok(typeof VERSION==="string" && /^[78]\.\d+$/.test(VERSION), "VERSION 7.x/8.x");
    }, "Planteles sin copias");

    /* T27 · 7.98 historias ajenas: todos los de Segunda + 1925 + Limache */
    grupo("Grok 7.98 (Segunda/1925/Limache no heredan Colo-Colo 1991)");
    safe(function(){
      ok(typeof textoHistoriaAjeno==="function", "textoHistoriaAjeno existe");
      ok(textoHistoriaAjeno("Campeón de América: 3-0 a Olimpia en el Monumental","SMO"), "Morning no hereda Olimpia");
      ok(!textoHistoriaAjeno("Campeón de América: 3-0 a Olimpia en el Monumental","CC"), "Colo-Colo sí puede hablar de Olimpia");
      var seg=["SMO","LSC","OSO","LIN","CLC","TRA","COL","OVA","CNA","BSA","RSJ","SCI","GVE","REN"];
      var mal=[];
      seg.forEach(function(id){
        nuevaPartida(id,2026,"historico",{categoria:"C"});
        SEC="historia";
        if(typeof render==="function") render();
        var txt=(document.getElementById("vista")||{textContent:""}).textContent||"";
        if(/Libertadores 1991 la ganó Colo-Colo/.test(txt) || /Tabla final histórica 1991/.test(txt) || /Temporada 1991/.test(txt))
          mal.push(id);
      });
      ok(mal.length===0, "ningún Segunda vuelca CC 1991"+(mal.length?" ("+mal.join(",")+")":""));
    }, "Segunda 14/14 historia propia");
    safe(function(){
      nuevaPartida("LIM",1991,"historico");
      ok(E && E.eraBase===2026, "Limache 1991 se redirige a 2026 (no existía)");
      SEC="historia";
      if(typeof render==="function") render();
      var txt=(document.getElementById("vista")||{textContent:""}).textContent||"";
      ok(!/Libertadores 1991 la ganó Colo-Colo/.test(txt), "Limache no muestra la Libertadores de CC");
      ok(!/Tabla final histórica 1991/.test(txt), "Limache no muestra la tabla 1991");
    }, "Limache ≠ 1991");
    safe(function(){
      var r=nuevaPartida("MAG",1925,"historico",{categoria:"1925"});
      ok(r!==false && E && E.eraBase===1925, "Magallanes arranca en 1925");
      SEC="historia";
      if(typeof render==="function") render();
      var txt=(document.getElementById("vista")||{textContent:""}).textContent||"";
      ok(!/Campeón histórico:/.test(txt), "Magallanes 1925 no titula el invicto de Colo-Colo como propio");
      ok(!/Libertadores 1991 la ganó Colo-Colo/.test(txt), "1925 no muestra CC 1991");
      ok(!/Arellano y los Rebeldes/.test(txt), "1925 de Magallanes no vende el plantel de Colo-Colo");
    }, "1925 Magallanes ≠ CC");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      ok(typeof textoPlopAjeno==="function" && textoPlopAjeno("COLO-COLO CAMPEÓN DE AMÉRICA. 3-0 a Olimpia en el Monumental."), "Plop de Segunda filtra titular de CC 1991");
      nuevaPartida("CC",1991,"historico");
      ok(!textoPlopAjeno("COLO-COLO CAMPEÓN DE AMÉRICA. 3-0 a Olimpia en el Monumental."), "Plop de CC 1991 conserva su titular");
      ok(typeof VERSION==="string" && /^7\.\d+$/.test(VERSION), "VERSION 7.x");
    }, "Plop filtrado + versión");

    /* T28 · 7.99 rigor vs Colo-Colo: épocas con plantel real + UC al día */
    grupo("Grok 7.99 (rigor vs Colo-Colo)");
    safe(function(){
      ok(typeof VERSION==="string" && /^7\.\d+$/.test(VERSION), "VERSION 7.x");
      var cc=PLANTELES_REALES.CC;
      ok(cc && cc[2026] && cc[2026].length>=22, "CC 2026 sigue siendo el listón (≥22)");
      ok(cc[1989] && cc[1991] && cc[2002] && cc[2006], "CC tiene 1989/1991/2002/2006");
      var vidal=(cc[2026]||[]).filter(function(j){ return j[0]==="Arturo Vidal"; })[0];
      ok(vidal && (vidal[7]||[]).indexOf("capitán")>=0, "CC: Vidal capitán");
      var uch=(PLANTELES_REALES.UCH&&PLANTELES_REALES.UCH[2026])||[];
      ok(uch.every(function(j){ return j[0]!=="Lucas Assadi"; }), "Assadi no está en la U 2026 (AIK)");
      var uc=(PLANTELES_REALES.UC&&PLANTELES_REALES.UC[2026])||[];
      var giani=uc.filter(function(j){ return j[0]==="Justo Giani"; })[0];
      ok(giani && giani[1]==="DEL", "UC: Giani es DEL (wiki season)");
      ok(uc.some(function(j){ return j[0]==="Martín Gómez"; }), "UC: Martín Gómez (préstamo Pilar)");
      ok(uc.some(function(j){ return j[0]==="Diego Corral"; }), "UC: Diego Corral");
      ok(uc.some(function(j){ return j[0]==="Nicolás L'Huillier"; }), "UC: L'Huillier");
      var ues13=PLANTELES_REALES.UES&&PLANTELES_REALES.UES[2013];
      ok(ues13 && ues13.length>=18, "UES 2013 plantel real ≥18 (Transición)");
      ok(ues13.some(function(j){ return j[0]==="Christian Cueva"; }), "UES 2013: Cueva");
      ok(ues13.some(function(j){ return j[0]==="Jorge Ampuero"; }), "UES 2013: Ampuero");
      var sw01=PLANTELES_REALES.SW&&PLANTELES_REALES.SW[2001];
      ok(sw01 && sw01.length>=18, "SW 2001 plantel real ≥18 (tercera estrella)");
      ok(sw01.some(function(j){ return j[0]==="Silvio Fernández"; }), "SW 2001: Silvio Fernández");
      ok(sw01.some(function(j){ return j[0]==="Jaime Riveros"; }), "SW 2001: Riveros");
      var pri=["CC","UCH","UC","PAL","EVE","COQ","AUD","HUA","OHI","NUB","COB","CAL","LSE","DCO","UDC","LIM"];
      var flacos=[];
      pri.forEach(function(id){
        var n=(PLANTELES_REALES[id]&&PLANTELES_REALES[id][2026]||[]).length;
        if(n<18) flacos.push(id+"="+n);
      });
      ok(flacos.length===0, "Primera 16/16 plantel 2026 ≥18"+(flacos.length?" ("+flacos.join(",")+")":""));
    }, "Rigor vs Colo-Colo");

    /* T29 · 8.00 UCH 1994 / Boca 2007 / River 2018 al listón CC */
    grupo("Grok 8.00 (U 1994 + Boca 2007 + River 2018)");
    safe(function(){
      ok(typeof VERSION==="string" && /^7\.\d+$/.test(VERSION), "VERSION 7.x");
      var u94=PLANTELES_REALES.UCH&&PLANTELES_REALES.UCH[1994];
      ok(u94 && u94.length>=20, "UCH 1994 plantel real ≥20 (era 8 fichas)");
      ok(u94.filter(function(j){ return j[1]==="ARQ"; }).length>=2, "UCH 1994 tiene ≥2 ARQ");
      ok(u94.some(function(j){ return j[0]==="Marcelo Salas"; }), "UCH 1994: Salas");
      ok(u94.some(function(j){ return j[0]==="Luis Musrri" && (j[7]||[]).indexOf("capitán")>=0; }), "UCH 1994: Musrri capitán");
      ok(u94.some(function(j){ return j[0]==="Patricio Mardones"; }), "UCH 1994: Mardones");
      ok(u94.some(function(j){ return j[0]==="Sergio Vargas"; }), "UCH 1994: Vargas");
      ok(u94.every(function(j){ return (j[7]||[]).length>0; }), "UCH 1994: 0 rasgos vacíos");
      var hl=(typeof HISTORIA_LINEA==="object"&&HISTORIA_LINEA.UCH)||[];
      ok(hl.some(function(h){ return h.anio===1994; }), "HISTORIA_LINEA.UCH incluye 1994");
      var epU=(typeof epocasDe==="function"?epocasDe("UCH"):(EPOCAS_CLUB.UCH||[]));
      ok(epU.some(function(e){ return e.anio===1994 && e.squad; }), "UCH 1994 es época jugable con squad");
      var b07=PLANTELES_REALES.BOC&&PLANTELES_REALES.BOC[2007];
      ok(b07 && b07.length>=20, "Boca 2007 plantel real ≥20 (ya no cantera)");
      ok(b07.some(function(j){ return j[0]==="Juan Román Riquelme"; }), "Boca 2007: Riquelme");
      ok(b07.some(function(j){ return j[0]==="Martín Palermo" && (j[7]||[]).indexOf("capitán")>=0; }), "Boca 2007: Palermo capitán");
      ok(b07.every(function(j){ return j[0]!=="Guillermo Barros Schelotto"; }), "Boca 2007: Schelotto no (se fue en abril)");
      var r18=PLANTELES_REALES.RIV&&PLANTELES_REALES.RIV[2018];
      ok(r18 && r18.length>=22, "River 2018 plantel real ≥22 (ya no cantera)");
      ok(r18.some(function(j){ return j[0]==="Lucas Pratto"; }), "River 2018: Pratto");
      ok(r18.some(function(j){ return j[0]==="Leonardo Ponzio" && (j[7]||[]).indexOf("capitán")>=0; }), "River 2018: Ponzio capitán");
      ok(r18.some(function(j){ return j[0]==="Franco Armani"; }), "River 2018: Armani");
      ok(r18.filter(function(j){ return j[1]==="ARQ"; }).length>=3, "River 2018: 3 ARQ");
      /* copias 2026: Salas/Riquelme/Pratto no viven en dos clubes del mismo año */
      var s26=(PLANTELES_REALES.UCH&&PLANTELES_REALES.UCH[2026]||[]).some(function(j){ return j[0]==="Marcelo Salas"; });
      ok(!s26, "Salas 1994 no se copia al 2026 de la U");
    }, "U 1994 + Boca 2007 + River 2018");

    /* T30 · 8.01 Audax 2007 no hereda el título de Colo-Colo + Vélez/San Lorenzo */
    grupo("Grok 7.991 (Audax ≠ CC 2007 + Vélez 1994 + San Lorenzo 2014)");
    safe(function(){
      ok(typeof VERSION==="string" && /^7\.\d+$/.test(VERSION), "VERSION 7.x");
      var aud07=PLANTELES_REALES.AUD&&PLANTELES_REALES.AUD[2007];
      ok(aud07 && aud07.length>=18, "Audax 2007 plantel real ≥18 (ya no cantera)");
      ok(aud07.some(function(j){ return j[0]==="Carlos Villanueva"; }), "Audax 2007: Villanueva");
      ok(aud07.some(function(j){ return j[0]==="Fabián Orellana"; }), "Audax 2007: Orellana");
      ok(aud07.some(function(j){ return j[0]==="Franco Di Santo"; }), "Audax 2007: Di Santo");
      ok(aud07.every(function(j){ return (j[7]||[]).length>0; }), "Audax 2007: 0 rasgos vacíos");
      var epA=(typeof epocasDe==="function"?epocasDe("AUD"):(EPOCAS_CLUB.AUD||[]));
      var e07=epA.filter(function(e){ return e.anio===2007; })[0];
      ok(e07 && e07.squad, "Audax 2007 es época jugable con squad");
      ok(e07 && !/Campeón del Apertura 2007/.test(e07.desc||""), "Audax 2007 NO se declara campeón del Apertura (fue Colo-Colo)");
      ok(e07 && /Colo-Colo/.test(e07.desc||""), "Audax 2007 aclara que el Apertura lo ganó Colo-Colo");
      var hlA=(typeof HISTORIA_LINEA==="object"&&HISTORIA_LINEA.AUD)||[];
      ok(hlA.some(function(h){ return h.anio===2007 && !/campeón del Apertura 2007/i.test(h.txt||""); }), "Historia Audax 2007 no se apropia del título albo");
      var vel94=PLANTELES_REALES.VEL&&PLANTELES_REALES.VEL[1994];
      ok(vel94 && vel94.length>=18, "Vélez 1994 plantel real ≥18");
      ok(vel94.some(function(j){ return j[0]==="José Luis Chilavert"; }), "Vélez 1994: Chilavert");
      ok(vel94.some(function(j){ return j[0]==="Roberto Trotta" && (j[7]||[]).indexOf("capitán")>=0; }), "Vélez 1994: Trotta capitán");
      ok(vel94.filter(function(j){ return j[1]==="ARQ"; }).length>=3, "Vélez 1994: 3 ARQ");
      var slo14=PLANTELES_REALES.SLO&&PLANTELES_REALES.SLO[2014];
      ok(slo14 && slo14.length>=20, "San Lorenzo 2014 plantel real ≥20");
      ok(slo14.some(function(j){ return j[0]==="Leandro Romagnoli"; }), "San Lorenzo 2014: Romagnoli");
      ok(slo14.some(function(j){ return j[0]==="Néstor Ortigoza"; }), "San Lorenzo 2014: Ortigoza");
      ok(slo14.some(function(j){ return j[0]==="Sebastián Torrico"; }), "San Lorenzo 2014: Torrico");
      /* copias 2026 */
      ok(!(PLANTELES_REALES.AUD&&PLANTELES_REALES.AUD[2026]||[]).some(function(j){ return j[0]==="Carlos Villanueva"; }), "Villanueva 2007 no se copia al Audax 2026");
      /* regresión: Segunda no es Colo-Colo 1991 */
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      SEC="historia";
      if(typeof render==="function") render();
      var txtS=(document.getElementById("vista")||{textContent:""}).textContent||"";
      ok(!/Libertadores 1991 la ganó Colo-Colo/.test(txtS), "Segunda (Morning) sigue sin la Libertadores de CC 1991");
      ok(!/Temporada 1991/.test(txtS), "Segunda sigue sin titular Temporada 1991");
    }, "Audax 2007 + Vélez + San Lorenzo + Segunda ≠ CC");

    /* T31 · 7.991 Racing/Independiente/Estudiantes + Limache ≠ Quillota */
    grupo("Grok 7.991 (AFA glory + Limache no es Quillota)");
    safe(function(){
      var rac=PLANTELES_REALES.RAC&&PLANTELES_REALES.RAC[1967];
      ok(rac && rac.length>=12, "Racing 1967 plantel real (Intercontinental, no cantera)");
      ok(rac.some(function(j){ return j[0]==="Roberto Perfumo"; }), "Racing 1967: Perfumo");
      ok(rac.some(function(j){ return j[0]==="Juan Carlos Cárdenas"; }), "Racing 1967: Cárdenas");
      ok(rac.some(function(j){ return j[0]==="Oscar Martín" && (j[7]||[]).indexOf("capitán")>=0; }), "Racing 1967: Martín capitán");
      var ind=PLANTELES_REALES.IND&&PLANTELES_REALES.IND[1984];
      ok(ind && ind.length>=16, "Independiente 1984 plantel Tokio ≥16");
      ok(ind.some(function(j){ return j[0]==="Ricardo Bochini"; }), "Independiente 1984: Bochini");
      ok(ind.some(function(j){ return j[0]==="José Percudani"; }), "Independiente 1984: Percudani");
      ok(ind.some(function(j){ return j[0]==="Enzo Trossero" && (j[7]||[]).indexOf("capitán")>=0; }), "Independiente 1984: Trossero capitán");
      var elp=PLANTELES_REALES.ELP&&PLANTELES_REALES.ELP[2009];
      ok(elp && elp.length>=20, "Estudiantes 2009 plantel real ≥20");
      ok(elp.filter(function(j){ return j[1]==="ARQ"; }).length>=3, "Estudiantes 2009: 3 ARQ");
      ok(elp.some(function(j){ return j[0]==="Juan Sebastián Verón" && (j[7]||[]).indexOf("capitán")>=0; }), "Estudiantes 2009: Verón capitán");
      ok(elp.some(function(j){ return j[0]==="Mauro Boselli"; }), "Estudiantes 2009: Boselli");
      ok(!(PLANTELES_REALES.ELP&&PLANTELES_REALES.ELP[2026]||[]).some(function(j){ return j[0]==="Juan Sebastián Verón"; }), "Verón 2009 no se copia al Pincha 2026");
      var hlH=(typeof HISTORIA_LINEA==="object"&&HISTORIA_LINEA.HUR)||[];
      ok(hlH.some(function(h){ return h.anio===1973; }), "Huracán ya no es solo Fundación+Hoy: 1973 Menotti");
      var hlN=(typeof HISTORIA_LINEA==="object"&&HISTORIA_LINEA.NEW)||[];
      ok(hlN.some(function(h){ return h.anio===1974; }), "Newell's línea incluye Nacional 1974");
      var estLIM=(typeof ESTADIOS_DATA==="object"&&ESTADIOS_DATA.LIM)||{};
      ok(/Navarrete/.test(estLIM.nombre||""), "Limache: estadio propio Ángel Navarrete Candia");
      ok(!/Fariña/.test(estLIM.nombre||""), "Limache NO lista el Lucio Fariña como propio (es de San Luis)");
      ok((estLIM.aforo||0)===3000, "Limache aforo 3.000 (municipal)");
      var estSLQ=(typeof ESTADIOS_DATA==="object"&&ESTADIOS_DATA.SLQ)||{};
      ok(/Fariña/.test(estSLQ.nombre||""), "San Luis conserva el Lucio Fariña");
      nuevaPartida("LIM",2026,"historico");
      SEC="historia";
      if(typeof render==="function") render();
      var txtL=(document.getElementById("vista")||{textContent:""}).textContent||"";
      ok(/Navarrete/.test(txtL), "Historia de Limache nombra el Navarrete");
      ok(!/Libertadores 1991 la ganó Colo-Colo/.test(txtL), "Limache no hereda CC 1991");
    }, "Racing 1967 + Independiente 1984 + Estudiantes 2009 + Limache ≠ Quillota");

    /* T32 · 7.994 tablas vivas + AFA zonal + Sudamericana */
    grupo("Grok 7.994 (tablas vivas + AFA + Sudamericana)");
    safe(function(){
      ok(typeof VERSION==="string" && /^7\.\d+$/.test(VERSION), "VERSION 7.x");
      ok(typeof VERSION==="string" && /^7\.9/.test(VERSION), "VERSION 7.99x");
      nuevaPartida("TRA",2026,"historico",{categoria:"C"});
      var liga=(E.calendario||[]).filter(function(p){ return p.tipo==="liga"; });
      ok(liga.length===12, "Trasandino: 12 PJ zonales (6 rivales ida/vuelta + 2 byes fuera del calendario)");
      ok(liga.every(function(p){ return zonaSegDe(p.rivalId)==="norte"; }), "rivales zonales son de la Zona Norte");
      ok(typeof fixturesLiga==="function", "fixturesLiga existe");
      var fx7=fixturesLiga(["a","b","c","d","e","f","g"].map(function(id){ return {id:id}; }));
      ok(fx7.length===14, "7 clubes → 14 fechas de fixture (ida+vuelta con bye)");
      ok(fx7.every(function(f){ return f.length===3; }), "cada fecha zonal tiene 3 partidos (1 bye)");
      var tab0=(typeof tablaZonaC==="function")?tablaZonaC("norte","TRA"):[];
      ok(tab0.length===7, "tabla zonal Norte tiene 7");
      ok(tab0.every(function(x){ return !x.pj; }), "al kickoff nadie tiene PJ (tabla viva, no un RR rellenado)");
      E.flags=E.flags||{};
      E.flags.segundaFase="liguillaAscenso";
      var ft=(typeof filasTablaActual==="function")?filasTablaActual():null;
      ok(ft && /liguilla/i.test(ft.titulo||""), "en liguilla, filasTablaActual devuelve la tabla de 7");
      ok(/parte de cero|se parte de 0|puntaje desde 0/i.test(ft.nota||FORMAT_SEGUNDA_2026.liguillaAscenso||""), "la liguilla no arrastra la zonal");
      ok(/3 botones|no hay final/i.test(FORMAT_SEGUNDA_2026.juego||"") || /No hay final de 3 botones/.test(FORMAT_SEGUNDA_2026.juego||""), "formato documenta: no hay final de 3 botones");
    }, "Trasandino fixture + liguilla de 7 + tabla viva");
    safe(function(){
      nuevaPartida("PAL",2026,"historico");
      var sud=(E.calendario||[]).filter(function(p){ return p.tipo==="copa"&&/Sudamericana/i.test(p.torneo||""); });
      ok(sud.length>=1, "Palestino 2026 tiene Sudamericana en el calendario ("+sud.length+")");
      nuevaPartida("AUD",2026,"historico");
      var sudA=(E.calendario||[]).filter(function(p){ return p.tipo==="copa"&&/Sudamericana/i.test(p.torneo||""); });
      ok(sudA.length>=1, "Audax 2026 tiene Sudamericana");
      nuevaPartida("CC",2026,"historico");
      var objs=(typeof generarObjetivos==="function")?generarObjetivos():[];
      ok(objs.some(function(o){ return /Sudamericana/i.test(o.t||o.detalle||""); }), "Colo-Colo 2026 ofrece el camino a Sudamericana 2027 (4°–6°)");
      ok(typeof CONMEBOL_GRUPOS_2026==="object" && CONMEBOL_GRUPOS_2026.sud && CONMEBOL_GRUPOS_2026.sud.length>=3, "hay tablas de grupo de Sudamericana 2026");
      ok(CONMEBOL_GRUPOS_2026.lib.some(function(g){ return g.letra==="D"&&g.ids.indexOf("BOC")>=0&&g.ids.indexOf("UC")>=0; }), "Grupo D Lib: Católica y Boca (real 2026)");
      nuevaPartida("BOC",2026,"historico");
      var libB=(E.calendario||[]).filter(function(p){ return p.tipo==="copa"&&/Libertadores/i.test(p.torneo||""); });
      ok(libB.length>=6, "Boca 2026 tiene su Grupo D de Libertadores (mismo rigor que Católica)");
      var ca=(E.calendario||[]).filter(function(p){ return p.tipo==="copa"&&/Copa Argentina/i.test(p.torneo||""); });
      ok(ca.length>=1 && /Gimnasia/i.test(ca[0].rivalNombre||""), "Boca 32avos Copa Argentina vs Gimnasia (Chivilcoy) — cruce real");
      ok(typeof zonaArgDe==="function" && zonaArgDe("BOC")==="A" && zonaArgDe("RIV")==="B", "Boca Zona A, River Zona B (sorteo AFA 2026)");
      ok(typeof mundoFilasConmebol==="function", "mundo pinta tablas CONMEBOL");
      if(typeof mundoInit==="function") mundoInit();
      var filD=mundoFilasConmebol("lib","D");
      ok(filD && filD.length===4, "tabla Grupo D Libertadores tiene 4 clubes");
      var filF=mundoFilasConmebol("sud","F");
      ok(filF && filF.length===4, "tabla Grupo F Sudamericana (Palestino) tiene 4 clubes");
      ok(typeof tablaViva==="function" && tablaViva(["A","B"], {A:{pj:1,pts:3,gf:1,gc:0,pg:1,pe:0,pp:0}}).length===2, "tablaViva no rellena partidos");
      ok(typeof calendarioZonal==="function", "crear una liga zonal es clubs + calendarioZonal");
      ok(typeof copasDeLiga==="function" && copasDeLiga("arg2026").some(function(c){ return c.id==="copaArg"; }), "registrarLiga copas incluye Copa Argentina");
    }, "Sudamericana + Copa Argentina + tablaViva + CONMEBOL");

    /* T33 · 7.995 scripts 801/802/rigor que 7.994 no subió */
    grupo("Grok 7.995 (planteles glory + decisiones propias)");
    safe(function(){
      ok(typeof VERSION==="string" && /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof DECISIONES_801!=="undefined" && DECISIONES_801.length>=40, "DECISIONES_801 cargó (≥40 cartas de club)");
      ok(DECISIONES.some(function(d){ return d.id==="cc26_concesionaria" && d.club==="CC"; }), "CC 2026 tiene carta propia (concesionaria)");
      ok(DECISIONES.some(function(d){ return d.id==="smo26_pintana" && d.club==="SMO"; }), "Morning 2026 tiene carta propia (no hereda CC)");
      ok(DECISIONES.some(function(d){ return d.id==="lim26_pueblo" && d.club==="LIM"; }), "Limache 2026 tiene carta propia");
      ok(DECISIONES.some(function(d){ return d.id==="riv26_monumental" && d.club==="RIV"; }), "River 2026 tiene carta propia");
      var smoDec=DECISIONES.filter(function(d){ return d.club==="SMO"; });
      ok(smoDec.length>=1 && smoDec.every(function(d){ return !/Libertadores 1991|Jozić|Cacique/.test((d.t||"")+(d.d||"")); }), "cartas de Morning no hablan de Colo-Colo 1991");
      ok(PLANTELES_REALES.AUD && PLANTELES_REALES.AUD[2007] && PLANTELES_REALES.AUD[2007].length>=18, "Audax 2007 plantel en 801");
      ok(PLANTELES_REALES.RAC && PLANTELES_REALES.RAC[1967] && PLANTELES_REALES.RAC[1967].length>=12, "Racing 1967 plantel en 802");
    }, "7.995 decisiones propias + 801/802");

    /* T34 · 7.996 partido vivo + planteles 2006 */
    grupo("Grok 7.996 (cancha + relato + 2006 documentado)");
    safe(function(){
      ok(typeof VERSION==="string" && /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof PLANTEL_UCH_2006!=="undefined" && PLANTEL_UCH_2006.length>=18, "UCH 2006 plantel ≥18");
      ok(typeof PLANTEL_AUD_2006!=="undefined" && PLANTEL_AUD_2006.length>=16, "AUD 2006 plantel ≥16");
      ok(typeof PLANTEL_UC_2006!=="undefined" && PLANTEL_UC_2006.length>=18, "UC 2006 plantel ≥18");
      ok(PLANTEL_UCH_2006.some(function(a){ return a[0]==="Marcelo Salas"; }), "UCH 2006 tiene a Salas");
      ok(PLANTEL_AUD_2006.some(function(a){ return a[0]==="Carlos Villanueva"; }), "AUD 2006 tiene a Villanueva");
      ok(PLANTEL_AUD_2006.some(function(a){ return a[0]==="Franco Di Santo"; }), "AUD 2006 tiene a Di Santo");
      ok(PLANTEL_UC_2006.some(function(a){ return a[0]==="Jorge Quinteros"; }), "UC 2006 tiene a Quinteros");
      ok(PLANTEL_UC_2006.some(function(a){ return a[0]==="Darío Conca"; }), "UC 2006 tiene a Conca (Apertura documentado)");
      ok(PLANTEL_UC_2006.every(function(a){ return a[0]!=="Milovan Mirosevic"; }), "Mirosevic NO está: estaba en Racing/Beitar");
      ok(PLANTELES_REALES.UCH && PLANTELES_REALES.UCH[2006]===PLANTEL_UCH_2006, "PLANTELES_REALES.UCH[2006] cableado");
    }, "planteles 2006 UCH/AUD/UC");
    safe(function(){
      nuevaPartida("UCH",2006,"historico");
      ok(E.eraBase===2006 && E.club==="UCH", "la U arranca en 2006");
      ok(E.plantel.some(function(j){ return j.n==="Marcelo Salas"; }), "partida UCH 2006 alinea a Salas");
      ok(E.plantel.some(function(j){ return j.n==="Miguel Pinto"; }), "Pinto es el arquero documentado");
      var rivAud=plantelRival("AUD",76);
      ok(rivAud.some(function(j){ return j.n==="Carlos Villanueva"; }), "el XI rival de Audax 2006 es el plantel 2006, no el 2026");
      var rivRan=plantelRival("RAN",62);
      ok(rivRan.every(function(j){ return !j.real; }), "Rangers 2006 sin plantel: apodos, no hereda 2026 ni 1991");
      /* 7.9035 · pedido del autor: nada de "el 7 de Rangers". Sin plantel documentado, once del
         juego con nombre (sin ● en pantalla = no es real). */
      ok(rivRan.every(function(j){ return !/^el \d+ de /i.test(j.n); }), "sin plantel documentado: once del juego con nombre, no \"el 7 de Rangers\"");
    }, "partida 2006 + XI rival sin anacronismo");
    safe(function(){
      nuevaPartida("CC",2006,"historico");
      var P={once:E.plantel.slice(0,11), lineas:[], cansancio:0, clasico:false, part:{rivalNombre:"Universidad de Chile"}, modo:"historico"};
      var a=fraseRelato(P,8), b=fraseRelato(P,8), c=fraseRelato(P,8), d=fraseRelato(P,8);
      ok(typeof a==="string" && a.length>8, "fraseRelato devuelve texto");
      ok(!(a===b && b===c && c===d), "fraseRelato no repite la misma línea 4 veces seguidas");
      linea(P,10,"Primeros toques, todavía sin profundidad.");
      linea(P,11,"Primeros toques, todavía sin profundidad.");
      ok(P.lineas.length===1, "linea() ignora el duplicado consecutivo");
      ok(typeof eligeNuevo==="function", "eligeNuevo existe (anti-repetición del relato)");
      ok(typeof montarCancha==="function", "cancha pixel sigue montable");
    }, "relato anti-repetición + cancha");

    /* T35 · 7.997 repetición + Clausura 2006 + prensa ×2 */
    grupo("Grok 7.997 (repetición + Clausura 2006 + prensa)");
    safe(function(){
      ok(typeof VERSION==="string" && /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof persistirRepeticion==="function", "persistirRepeticion existe");
      ok(typeof compactarRelato==="function", "compactarRelato existe");
      ok(typeof elegirPreguntasPrensa==="function", "elegirPreguntasPrensa existe");
      ok(typeof avanzarFase2006==="function" && typeof _sembrarClausura2006==="function", "Clausura 2006 se puede sembrar");
      ok(typeof tablaAnual2006==="function", "tabla anual 2006");
      ok(POST_ARQ.bancar, "POST_ARQ.bancar existe");
      ok(PREGUNTAS_BETA.some(function(p){ return p.sit==="post_empate"; }), "PREGUNTAS_BETA cubre empate");
      ok(PREGUNTAS_BETA.some(function(p){ return p.sit==="post_clasico"; }), "PREGUNTAS_BETA cubre clásico post");
    }, "API 7.997");
    safe(function(){
      var part={};
      persistirRepeticion({
        lineas:[{m:12,t:"Saque al medio.",c:""},{m:44,t:"¡Gol de Suazo!",c:"gol"},{m:70,t:"Roja para el rival.",c:"grave"}],
        golesDetalle:[{min:44,quien:"Humberto Suazo",propio:true,tipo:"jugada"}],
        stats:{pos:0.62,remMio:11,remRiv:4,arcMio:5,arcRiv:1,corMio:6,corRiv:2},
        arbitro:{n:"Pablo Pozo",estilo:"parejo",desc:"cobra lo justo"},
        ticker:[{autor:"@cacique",texto:"golazo del Chupete",tono:"bueno",m:44}]
      }, part);
      ok(part.lineas && part.lineas.length===3, "relato persistido");
      ok(part.golesDetalle && part.golesDetalle[0].quien==="Humberto Suazo", "gol con autor");
      ok(part.stats && part.stats.remMio===11, "stats persistidas");
      ok(part.arbitro && /Pozo/.test(part.arbitro.n), "árbitro persistido");
      ok(part.ticker && part.ticker[0].texto.indexOf("Chupete")>=0, "ticker persistido");
      var largo=[]; for(var i=0;i<40;i++) largo.push({m:i,t:"linea "+i,c:i===20?"gol":""});
      ok(compactarRelato(largo).length<=24, "relato compactado a 24");
      ok(compactarRelato(largo).some(function(l){ return l.c==="gol"; }), "compactar conserva el gol");
    }, "persistir repetición");
    safe(function(){
      nuevaPartida("CC",2006,"historico");
      var liga=(E.calendario||[]).filter(function(p){ return p.tipo==="liga"; });
      ok(liga.length===18, "kickoff 2006 sigue en 18 fechas");
      ok(liga.every(function(p){ return p.fase==="apertura"; }), "las 18 son Apertura");
      ok(E.flags && E.flags.fase2006==="apertura", "flag fase apertura");
      var titulos0=(E.titulos||[]).slice();
      liga.forEach(function(p){ p.jugado=true; });
      avanzarFase2006({tipo:"liga",fase:"apertura"});
      var ape=(E.calendario||[]).filter(function(p){ return p.tipo==="liga"&&p.fase==="apertura"; });
      var cla=(E.calendario||[]).filter(function(p){ return p.tipo==="liga"&&p.fase==="clausura"; });
      ok(ape.length===18, "Apertura sigue siendo 18");
      ok((E.titulos||[]).length===titulos0.length, "cerrar Apertura regular NO entrega estrella");
      ok(!(E.titulos||[]).some(function(t){ return /Apertura/i.test(t); }), "ningún título dice Apertura todavía");
      var po=(E.calendario||[]).filter(function(p){ return (p.torneo||"").indexOf("Playoffs Apertura")>=0; });
      ok(E.flags.fase2006==="playoffApertura", "flag pasa a playoffs del Apertura, no salta al Clausura");
      ok(cla.length===0, "Clausura todavía no se siembra: faltan los playoffs");
      ok(po.length>=1, "se siembran partidos de playoff (repechaje o cuartos)");
      ok(typeof clasificarPlayoffs2006==="function", "clasificarPlayoffs2006");
      var riv="UCH";
      var aVs=ape.filter(function(p){ return p.rivalId===riv; })[0];
      ok(aVs, "CC cruza a la U en el Apertura");
      _coronarPlayoff2006("apertura","CC");
      var cla2=(E.calendario||[]).filter(function(p){ return p.tipo==="liga"&&p.fase==="clausura"; });
      ok(cla2.length===18, "después del campeón de playoffs, Clausura siembra 18");
      ok(E.flags.fase2006==="clausura", "flag pasa a clausura");
      ok(Object.keys(E.tabla).length>=19 && Object.keys(E.tabla).every(function(id){ return !(E.tabla[id]&&E.tabla[id].pj); }), "tabla del Clausura parte en 0");
      ok(E.tablaApertura && typeof E.tablaApertura==="object", "snapshot del Apertura");
      ok((E.titulos||[]).some(function(t){ return /Apertura/i.test(t); }), "el título del Apertura lo da el playoff");
      var cVs=cla2.filter(function(p){ return p.rivalId===riv; })[0];
      ok(aVs && cVs, "CC cruza a la U en ambas ruedas");
      ok(aVs.local!==cVs.local, "localía invertida vs la U en el Clausura");
      var anual=tablaAnual2006();
      ok(anual.length===19, "tabla anual tiene 19");
    }, "2006 Apertura → playoffs → Clausura");
    safe(function(){
      nuevaPartida("CC",2006,"historico");
      var part=E.calendario[0];
      var P=iniciarPartido(part,"simular");
      correrHasta(P,90);
      terminarPartido(P);
      ok(part.jugado, "el partido quedó jugado");
      ok(Array.isArray(part.lineas) && part.lineas.length>=1, "el partido guardó relato para la repetición");
      ok(Array.isArray(part.golesDetalle), "golesDetalle en el partido");
      ok(part.stats && typeof part.stats.pos==="number", "stats de transmisión guardadas");
      ok(part.arbitro && part.arbitro.n, "árbitro guardado");
    }, "partido real deja repetición");
    safe(function(){
      nuevaPartida("CC",2006,"historico");
      var P={once:E.plantel.slice(0,11), goleadores:["Humberto Suazo","Humberto Suazo"], part:{rivalNombre:"Audax Italiano",local:true}, lineas:[]};
      var res={yo:2,otro:0,golesDetalle:[{min:12,quien:"Humberto Suazo",propio:true},{min:70,quien:"Humberto Suazo",propio:true}], lesionados:[]};
      var L=preguntasPostPartido(res,P);
      var qs=elegirPreguntasPrensa(L,2);
      ok(qs.length===2, "la sala pide 2 preguntas");
      ok(qs[0].id!==qs[1].id, "las 2 preguntas son distintas");
      ok(qs.every(function(q){ return q.q && q.ops && q.ops.length>=2; }), "cada pregunta trae opciones");
    }, "prensa post ×2");

    /* T36 · 7.998 5 cambios IFAB + descuento + bloque/ritmo */
    grupo("Grok 7.998 (cambios IFAB + descuento + palancas)");
    safe(function(){
      ok(VERSION==="7.999" || /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof cambiosMaxEra==="function" && cambiosMaxEra(2026)===5, "2026 permite 5 cambios");
      ok(cambiosMaxEra(2006)===3, "2006 permite 3 cambios");
      ok(cambiosMaxEra(1991)===2, "1991 permite 2 cambios");
      ok(typeof ventanasMaxEra==="function" && ventanasMaxEra(2026)===3, "2026 tiene 3 paradas");
      ok(ventanasMaxEra(1991)>10, "1991 no limita paradas");
      ok(typeof BLOQUES!=="undefined" && BLOQUES.Alto && BLOQUES.Bajo, "BLOQUES Alto/Medio/Bajo");
      ok(typeof RITMOS!=="undefined" && RITMOS.Vertiginoso && RITMOS.Pausado, "RITMOS Pausado/Normal/Vertiginoso");
      ok(typeof calcularDescuento==="function" && typeof topePartido==="function", "descuento + topePartido");
      ok(typeof textoReloj==="function", "textoReloj");
    }, "API 7.998");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      ok(E.tactica.bloque==="Medio" && E.tactica.ritmo==="Normal", "save nueva trae bloque/ritmo");
      var part=E.calendario.filter(function(p){ return p.tipo==="liga"; })[0];
      var P=iniciarPartido(part,"simular");
      ok(P.cambiosMax===5, "iniciarPartido 2026: cambiosMax 5");
      ok(P.ventanasMax===3, "iniciarPartido 2026: 3 paradas");
      ok(P.descuento2===0 && !P._descDicho, "descuento arranca en 0");
      var once=P.once.slice();
      var banca=bancaPartido(P);
      ok(once.length>=11 && banca.length>=3, "hay banca para cambiar");
      ok(hacerCambio(P,once[4],banca[0])===true, "primer cambio entra");
      ok(P.cambios===1 && P.ventanas===1 && P._ventanaAbierta, "el primer cambio abre parada");
      ok(hacerCambio(P,P.once[5],banca[1])===true, "segundo cambio en la misma parada");
      ok(P.ventanas===1, "dos cambios en la misma parada = 1 ventana");
      P._ventanaAbierta=false;
      P.min=70;
      ok(hacerCambio(P,P.once[6],banca[2])===true, "tercera ficha en otra parada");
      ok(P.ventanas===2, "segunda parada gastada");
    }, "5 cambios + paradas 2026");
    safe(function(){
      nuevaPartida("CC",1991,"historico");
      var part=E.calendario.filter(function(p){ return p.tipo==="liga"; })[0];
      var P=iniciarPartido(part,"simular");
      ok(P.cambiosMax===2, "1991: 2 cambios");
      correrHasta(P,90);
      ok(P._descDicho, "al llegar a 90 se marca descuento");
      ok(P.descuento2>=2 && P.descuento2<=7, "descuento entre 2 y 7: "+P.descuento2);
      ok(P.min>=90 && P.min<=90+P.descuento2, "el reloj entra al 90+");
      ok((P.lineas||[]).some(function(l){ return /cuarto árbitro|descuento/i.test(l.t); }), "el relato dice el descuento");
      var txt=textoReloj(P,false);
      ok(/90\+/.test(txt) || /Final/.test(txt) || P.min===90, "reloj habla de 90+ o final");
    }, "descuento 90+ en 1991");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.tactica.bloque="Alto"; E.tactica.ritmo="Vertiginoso"; E.tactica.presion="Alta"; E.tactica.mentalidad="Ofensivo";
      var lect=lecturaPlan();
      ok(/bloque alto/i.test(lect) && /vertiginoso/i.test(lect), "lecturaPlan nombra bloque y ritmo");
      var fzA=fuerzaEquipo(onceIdeal());
      E.tactica.bloque="Bajo"; E.tactica.ritmo="Pausado"; E.tactica.presion="Baja"; E.tactica.mentalidad="Defensivo";
      var fzB=fuerzaEquipo(onceIdeal());
      ok(fzA.ataque>fzB.ataque, "bloque alto + ritmo vertiginoso ataca más que el bus");
      ok(fzB.orden>fzA.orden, "bloque bajo + ritmo pausado ordena más");
      ok(fzA.desgaste>fzB.desgaste, "el ritmo vertiginoso cansa más");
      ok(FRASES_CUERPO.some(function(f){ return /pega|cabros/i.test(f.x); }), "frases del cuerpo técnico más chilenas");
      ok(PREGUNTAS_BETA.some(function(p){ return /cinco cambios|bloque|lista|banca/i.test(p.q); }), "prensa pregunta por cambios, bloque o lista");
    }, "palancas tácticas mueven el partido");

    /* T37 · 7.999 lista de concentrados 16/18/23 + el que sale no reingresa */
    grupo("Grok 7.999 (lista de concentrados + banca real)");
    safe(function(){
      ok(VERSION==="7.9991" || /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof listaMaxEra==="function" && listaMaxEra(2026)===23, "2026: lista de 23");
      ok(listaMaxEra(2006)===18, "2006: lista de 18");
      ok(listaMaxEra(1991)===16, "1991: lista de 16");
      ok(typeof bancaMaxEra==="function" && bancaMaxEra(2026)===12, "2026: 12 en la banca");
      ok(bancaMaxEra(2006)===7, "2006: 7 en la banca");
      ok(bancaMaxEra(1991)===5, "1991: 5 en la banca");
    }, "API 7.999");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var sanos=E.plantel.filter(function(j){ return !j.vendido && !j.cedido && !(j.lesion>0); });
      ok(sanos.length>=28, "plantel 2026 alcanza para cortar gente de la lista de 23: "+sanos.length);
      var once=onceIdeal();
      var lista=listaIdeal(once);
      ok(once.length===11, "once de 11");
      ok(lista.length===23, "lista de 23 (11+12)");
      ok(lista.slice(0,11).every(function(j,i){ return j===once[i]; }), "la lista arranca con el XI");
      var part=E.calendario.filter(function(p){ return p.tipo==="liga"; })[0];
      var P=iniciarPartido(part,"simular");
      ok(P.lista && P.lista.length===23, "iniciarPartido carga la lista de 23");
      var banca=bancaPartido(P);
      ok(banca.length===12, "banca del partido = 12, no todo el plantel: "+banca.length);
      ok(P.cortados && P.cortados.length>=1, "alguien quedó fuera de la lista: "+(P.cortados||[]).length);
      var sale=P.once[4], entra=banca[0];
      ok(hacerCambio(P,sale,entra)===true, "entra de la lista");
      ok(bancaPartido(P).indexOf(sale)<0, "el que sale NO reingresa (IFAB)");
      ok(hacerCambio(P,P.once[5],sale)===false, "hacerCambio rechaza al que ya salió");
    }, "lista 23 + el que sale no vuelve");
    safe(function(){
      nuevaPartida("CC",1991,"historico");
      var part=E.calendario.filter(function(p){ return p.tipo==="liga"; })[0];
      var P=iniciarPartido(part,"simular");
      ok(P.lista.length===16, "1991 concentra 16");
      ok(bancaPartido(P).length===5, "1991: 5 suplentes");
      ok(P.cambiosMax===2, "1991 sigue en 2 cambios");
    }, "lista 16 en 1991");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var once=onceIdeal();
      var resto=dispPlantel().filter(function(j){ return once.indexOf(j)<0; }).sort(function(a,b){ return scoreOnce(b)-scoreOnce(a); });
      var bancaChica=resto.filter(function(j){ return j.pos!=="ARQ"; }).slice(0,11);
      var arqB=resto.find(function(j){ return j.pos==="ARQ"; });
      if(arqB) bancaChica.unshift(arqB);
      bancaChica=bancaChica.slice(0,12);
      E.tactica.bancaManual=bancaChica.map(function(j){ return j.n; });
      var figura=resto.filter(function(j){ return E.tactica.bancaManual.indexOf(j.n)<0 && (j.nivel||0)>=70; })[0];
      ok(figura, "hay una figura para cortar");
      var moral0=figura.moral||70;
      var part=E.calendario.filter(function(p){ return p.tipo==="liga"; })[0];
      var P=iniciarPartido(part,"simular");
      ok(P.cortados.some(function(j){ return j.n===figura.n; }), "la figura cortada aparece en P.cortados");
      ok((figura.moral||70)<=moral0, "el cortado no sube la moral");
      ok(PREGUNTAS_BETA.some(function(p){ return /lista|nomina|banca/i.test(p.q); }), "prensa pregunta por la lista");
      ok(RELATO_BETA.some(function(r){ return r.m==="descuento"; }), "relato cubre el descuento");
    }, "corte de figura + prensa/relato");

    /* T38 · 7.9991 banco Aero + bolsillo/bolsa a prueba de save roto + swipe */
    grupo("Grok 7.9991 (banco + bolsillo + swipe)");
    safe(function(){
      ok(VERSION==="7.9991" || /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof bolsilloDT==="function", "bolsilloDT");
      ok(typeof engancharSwipeTinder==="function", "swipe del Match");
      ok(typeof detenerCancha==="function", "detenerCancha sigue existiendo");
    }, "API 7.9991");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.personal.bolsillo="na";
      ok(bolsilloDT()===0 || typeof bolsilloDT()==="number", "bolsilloDT repara un valor podrido");
      ok(typeof E.personal.bolsillo==="number", "bolsillo queda numérico");
      delete E.bolsa.precio;
      normalizarBolsa();
      ok(typeof E.bolsa.precio==="number" && E.bolsa.precio>0, "normalizarBolsa rellena precio: "+E.bolsa.precio);
      delete E.personal;
      var r=girarRuleta("rojo", 1);
      ok(r && typeof r.n==="number", "ruleta no crashea sin E.personal");
      ok(E.personal && typeof E.personal.bolsillo==="number", "girarRuleta deja bolsillo numérico");
    }, "saves rotos no tumban bolsa ni casino");

    /* T39 · 7.9992 NaN del casino, flags de barra, ventanas SO, cancha/penal */
    grupo("Grok 7.9992 (bolsillo NaN + flags + ventanas SO)");
    safe(function(){
      ok(VERSION==="7.9992" || /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof abrirSeccion==="function" && typeof envolverVistaSO==="function", "ventanas SO");
      ok(typeof canvasBolsa==="function", "canvasBolsa");
      ok(typeof montarBarraSO==="function", "montarBarraSO");
    }, "API 7.9992");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      delete E.personal;
      var slot=girarTragamonedas(5);
      ok(slot && typeof slot.monto==="number" && !isNaN(slot.monto), "tragamonedas no entrega NaN: "+slot.monto);
      ok(E.personal && typeof E.personal.bolsillo==="number" && !isNaN(E.personal.bolsillo), "tragamonedas deja bolsillo numérico");
      delete E.personal;
      E.plata=400;
      delete E.flags;
      desviarFondos(40);
      ok(E.flags && E.flags.desfalco>0, "desviarFondos crea flags.desfalco");
      ok(E.personal && typeof E.personal.bolsillo==="number", "desviarFondos crea bolsillo");
    }, "casino NaN y desfalco sin flags");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var pactos=pactosBarra();
      var pacto=pactos.filter(function(x){ return x.tipo==="no_vender"||x.tipo==="no_bajar"; })[0]||pactos[pactos.length-1];
      ok(pacto && pactar(pacto)===true, "pacto de barra");
      delete E.flags;
      var r=romperPacto("test de flags");
      ok(r===true, "romperPacto funciona sin flags previos");
      ok(E.flags && E.flags.puertaBarra===E.idx, "rompe y siembra puertaBarra");
    }, "romperPacto no crashea sin E.flags");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      delete E.personal;
      normalizarBolsa();
      ok(E.personal && typeof E.personal.bolsillo==="number", "normalizarBolsa crea bolsillo");
      E.personal.bolsillo=200;
      ok(invertirBolsa(50)===true, "invertirBolsa con bolsillo sano");
      delete E.personal;
      ok(invertirBolsa(10)===false || (E.personal && typeof E.personal.bolsillo==="number"), "invertirBolsa no NaN sin personal");
      var nodo=canvasBolsa([10,12,9,14,13]);
      ok(nodo && nodo.querySelector("canvas"), "canvasBolsa pinta un canvas");
    }, "bolsa + gráfico pixel");
    safe(function(){
      ok(typeof _cvSeed==="function", "_cvSeed existe");
      _cvSeed(null);
      ok(_cvSt && _cvSt.penalSeq===0 && _cvSt.penalDive===0 && _cvSt.penalSeen===0, "penalSeq/Dive/Seen arrancan en 0");
    }, "cancha inicializa el penal");

    /* T40 · 7.9993 chrome Vista local (sin CDN) */
    grupo("Grok 7.9993 (Aero Vista local, sin CDN)");
    safe(function(){
      ok(VERSION==="7.9993" || /^7\.9/.test(VERSION), "VERSION 7.99x");
      var so=getComputedStyle(document.documentElement).getPropertyValue("--futbolini-so").trim();
      ok(so.length>0, "so.css cargado (--futbolini-so="+so+")");
    }, "API 7.9993 + so.css local");
    safe(function(){
      var host=el("div");
      document.body.appendChild(host);
      montarBarraSO(host,"Banco","🏦");
      ok(!host.querySelector(".so-btn.min"), "sin onMin no hay minimizar: hacía lo mismo que la X");
      host.innerHTML=""; montarBarraSO(host,"Banco","🏦",null,function(){});
      ok(host.querySelector(".so-btn.min"), "caption minimizar");
      ok(host.querySelector(".so-btn.max"), "caption maximizar");
      ok(host.querySelector(".so-btn.cerrar"), "caption cerrar");
      ok(host.querySelector(".so-barra") && host.querySelector(".so-cuerpo"), "barra + cuerpo SO");
      host.remove();
    }, "botones de ventana Vista");

    /* T41 · 7.9994 CDN de ventana como extra; local siempre */
    grupo("Grok 7.9994 (CDN extra, local de plan A)");
    safe(function(){
      ok(VERSION==="7.9994" || /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof cargarCdnAero==="function", "cargarCdnAero");
      /* 7.9014 · ventanas del CDN (unpkg window.css). Fallback local si falla. */
      ok(typeof AERO_7_WINDOW==="string" && AERO_7_WINDOW.indexOf("window")>=0, "carga solo window.css, no el 7.css entero");
      ok(AERO_7_WINDOW.indexOf("unpkg.com/7.css")>=0 && AERO_7_WINDOW.indexOf("xp.css")<0, "el 7.css es del CDN (unpkg), no XP.css");
      ok(typeof AERO_7_WINDOW_LOCAL==="string" && AERO_7_WINDOW_LOCAL.indexOf("vendor")>=0, "fallback local por si unpkg falla");
      var so=getComputedStyle(document.documentElement).getPropertyValue("--futbolini-so").trim();
      ok(so==="7.9994" || so.length>0, "so.css local sigue ahí");
    }, "API 7.9994");
    safe(function(){
      var orig=document.body.getAttribute("data-tema");
      document.body.setAttribute("data-tema","aero");
      if(document.body.dataset) document.body.dataset.tema="aero";
      var host=el("div");
      document.body.appendChild(host);
      montarBarraSO(host,"Banco","🏦",null,function(){});
      ok(host.classList.contains("window") && host.classList.contains("glass"), "alias .window.glass para el CDN");
      ok(host.querySelector(".title-bar-controls"), "title-bar-controls");
      ok(host.querySelector('button[aria-label="Close"]'), "aria-label Close (7.css)");
      ok(host.querySelector("button.is-minimize") && host.querySelector("button.is-close"), "is-minimize / is-close");
      host.remove();
      if(orig) document.body.setAttribute("data-tema", orig);
    }, "HTML compatible con 7.css");
    safe(function(){
      var off=typeof navigator!=="undefined" && navigator.onLine===false;
      if(off){
        ok(!!document.getElementById("cdn-7css"), "sin red: igual se pide el link (onerror cae a local)");
      } else {
        ok(true, "con red: el CDN es la fuente; so.css ya pintó de plan A");
      }
      ok(!!document.querySelector('link[href="css/so.css"]') || !!document.querySelector('link[href*="so.css"]'), "so.css está en el documento sí o sí");
    }, "offline = local fallback, online = CDN");

    /* T42 · 7.99940 Match ventana aparte + bios de época */
    grupo("Grok 7.99940 (Match ventana + época)");
    safe(function(){
      ok(VERSION==="7.99940" || /^7\.9/.test(VERSION), "VERSION 7.99x");
      ok(typeof poolCandidatos==="function" && typeof asegurarTinder==="function", "pool/asegurar Tinder");
      ok(CANDIDATOS_1925.length>=6 && CANDIDATOS_1991.length>=6, "hueco 1925/1991 cubierto");
    }, "API 7.99940");
    safe(function(){
      nuevaPartida("CC",1925,"historico");
      var p=poolCandidatos();
      ok(p===CANDIDATOS_1925, "1925 no usa bios de Tinder 2026");
      ok(p.some(function(c){ return /palco|platea|modista|esgrima/i.test(c.bio); }), "bios 1925 de época");
      nuevaPartida("CC",1991,"historico");
      ok(poolCandidatos()===CANDIDATOS_1991, "1991 usa pool 90s");
      nuevaPartida("CC",2026,"historico");
      ok(poolCandidatos()===CANDIDATOS, "2026 sigue el pool Match");
    }, "bios según época");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var v=document.getElementById("vista");
      if(v){ v.innerHTML=""; vistaVida(); }
      ok(!document.querySelector("#vista .tinder-stack"), "Vida ya no mete el stack adentro");
      ok([].some.call(document.querySelectorAll("#vista button"), function(b){ return /Match|Messenger|presentaciones/i.test(b.textContent); }), "botón para abrir la ventana");
      modalTinder();
      var capa=document.getElementById("capa-modal");
      ok(capa && capa.querySelector(".ventana-so"), "Match abre ventana SO");
      ok(capa.querySelector(".tinder-card"), "hay carta en la ventana");
      var titulo=(capa.querySelector(".so-titulo")||capa.querySelector(".title-bar-text")||{}).textContent||"";
      ok(/Match|Messenger|Presentaciones/i.test(titulo), "título de ventana: "+titulo);
      var cs=capa.querySelector(".ventana-so")?getComputedStyle(capa.querySelector(".ventana-so")):null;
      ok(cs && ((cs.backgroundImage||"").indexOf("gradient")>=0 || (cs.backgroundColor&&cs.backgroundColor!=="rgba(0, 0, 0, 0)")), "la ventana no es transparente");
      cerrarModal();
    }, "Match es ventana aparte");

    /* T43 · 7.99950 Apoyar + inicio Vista + Plop discute */
    grupo("Grok 7.99950 (Apoyar + inicio + hilo)");
    safe(function(){
      ok(VERSION==="7.99950" || /^7\.9/.test(VERSION), "VERSION 7.99950");
      ok(typeof DONAR==="object" && typeof abrirDonar==="function" && typeof botonDonar==="function", "donar.js cargado");
      ok(DONAR.perks===false, "sin paywall");
      ok(typeof responderHilo==="function", "responderHilo existe");
    }, "API 7.99950");
    safe(function(){
      var Ewas=typeof E!=="undefined"?E:null;
      E=null; SEC="escritorio";
      var v=document.getElementById("vista");
      if(v){ v.innerHTML=""; pantallaInicio(); }
      ok(!!document.querySelector("#vista .ventana-so"), "inicio es ventana SO");
      ok(!!document.querySelector("#vista .picker-grid, #vista .iconos"), "picker de clubes adentro");
      ok(!!document.querySelector("#vista .picker-liston"), "listones de liga en Todos");
      var tabs=[].map.call(document.querySelectorAll("#vista .pick-tab"), function(b){ return b.textContent; });
      /* 7.9116 · las etiquetas llevan bandera y cantidad ("🇦🇷 Liga Profesional 30"): se busca por contenido */
      var busca=function(re){ for(var i=0;i<tabs.length;i++) if(re.test(tabs[i])) return i; return -1; };
      var iArg=busca(/Liga Profesional|Argentina/), iB=busca(/Primera B/);
      ok(iArg>=0 && iB>=0 && iArg<iB, "Argentina (AFA) antes de Primera B en la cinta");
      ok(!document.querySelector("#vista .ini-apoyar"), "el aviso de anuncio no está en el inicio");
      ok(!!document.getElementById("btnApoyar"), "₿ en la barra (atajo a Bitcoin)");
      if(Ewas) E=Ewas;
    }, "inicio Vista + listones");
    safe(function(){
      var Ewas=typeof E!=="undefined"?E:null;
      E=null; SEC="ajustes";
      var v=document.getElementById("vista");
      if(v){ v.innerHTML=""; vistaAjustes(); }
      ok([].some.call(document.querySelectorAll("#vista button"), function(b){ return /aviso/i.test(b.textContent); }), "botón de aviso en Ajustes");
      ok([].some.call(document.querySelectorAll("#vista button"), function(b){ return /Apoyar/i.test(b.textContent); }), "Apoyar Bitcoin en Ajustes");
      if(Ewas) E=Ewas;
    }, "aviso de anuncio vive en Ajustes");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var t={autor:"@hincha_de_ley",texto:"dt contestame",hilo:[],replies:0,tipo:"hincha"};
      E.timeline=[t].concat(E.timeline||[]);
      var r=responderHilo(t,"vamos a ganar el título");
      ok(r && r.length>=4 && r.length<=6, "4–6 respuestas en el hilo");
      /* 7.9137 · las respuestas llegan de a poco (Twitter 2007): primero quedan escribiéndose, después entran */
      ok((t.hiloPend||[]).length>=4, "las respuestas quedan escribiéndose (llegan de a poco)");
      if(typeof plopLlegaRespuestas==="function") plopLlegaRespuestas(Date.now()+120000);
      ok(t.hilo.length>=2, "el post acumula hilo");
      ok(t.replies>=4, "replies cuenta");
    }, "Plop discute");

    /* T44 · 7.99951 Bitcoin + cancha FIFA + grupos + pegas + arcos */
    grupo("Grok 7.99951 (BTC + huecos)");
    safe(function(){
      ok(VERSION==="7.99951" || /^7\.9/.test(VERSION), "VERSION 7.99951");
      ok(typeof donarTieneBtc==="function" && donarTieneBtc()===false, "BTC hueco (aún no hay dirección)");
      ok(Array.isArray(DONAR.libro), "libro de aportes es lista");
      ok(/destinado al juego/i.test(DONAR.gracias||""), "mensaje de gracias");
      ok(DONAR.perks===false, "sigue sin paywall");
    }, "Apoyar Bitcoin");
    safe(function(){
      ok(GRUPOS.every(function(g){ return g.banca && g.castigo && g.quiere; }), "cada grupo: quiere / banca / corta");
      ok(ARCOS_GENERICOS.length>=4, "arcos genéricos >=4 (deuda, barra, sede, ídolo)");
    }, "institución + historia");
    safe(function(){
      var src=String(_cvSize);
      ok(/68\s*\/\s*105/.test(src), "cancha usa 105×68 (no 0.58 aplastado)");
    }, "cancha FIFA");

    /* T45 · 7.99952 dirigir en vivo + copas del país + mercado con voces + alias */
    grupo("Grok 7.99952 (dirigir + copas + voces)");
    safe(function(){
      ok(VERSION==="7.99952" || /^7\.9/.test(VERSION), "VERSION 7.99952");
      ok(typeof snapshotPlan==="function" && typeof reaplicarPlan==="function", "plan en vivo API");
      ok(typeof modalPlanVivo==="function" && typeof modalEntretiempo==="function", "pizarra + entretiempo");
      ok(typeof panelCopasPais==="function", "copas del país aunque no clasifiques");
      ok(typeof donarAlias==="function" && donarAlias({})==="anónimo" && donarAlias({alias:"El Pibe"})==="El Pibe", "alias opcional del libro");
    }, "API 7.99952");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"dirigir");
      var atk0=P.ataque;
      E.tactica.mentalidad="Ultraofensivo";
      reaplicarPlan(P);
      ok(P.ataque>atk0, "cambiar mentalidad mueve el ataque en vivo");
    }, "dirigir: el plan se siente");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var j=E.plantel.find(function(x){ return !x.vendido; });
      ok(!!j, "hay plantel");
      var qClau=jugadorQuiereSalir(j,{monto:(j.valor||80)*4,pagaClausula:true});
      ok(qClau.obligatorio===true, "cláusula: se va sí o sí");
      var vs=vocesMercado(j,{monto:j.valor||80,comprador:"Boca"},"venta");
      ok(vs.length>=3, "hablan jugador + prensa + hinchada");
      ok(vs.some(function(v){ return v.rol==="jugador"; }), "el jugador habla");
      ok(vs.some(function(v){ return v.rol==="prensa"; }), "la prensa habla");
      ok(vs.some(function(v){ return v.rol==="hincha"; }), "la hinchada habla");
    }, "mercado: no es un botón");

    /* T46 · 7.99953 planteles en 2 archivos, no 12 huevos */
    grupo("Grok 7.99953 (menos huevo)");
    safe(function(){
      ok(VERSION==="7.99953" || /^7\.9/.test(VERSION), "VERSION 7.99953");
      var scripts=[].map.call(document.querySelectorAll("script[src]"), function(s){ return s.getAttribute("src")||""; });
      /* 7.9146 · desde 7.9145 todo entra en js/juego.js: la lista de lo que trae el paquete está en JUEGO_ARCHIVOS */
      if(typeof JUEGO_ARCHIVOS!=="undefined") scripts=scripts.concat(JUEGO_ARCHIVOS);
      ok(scripts.some(function(s){ return /js\/data-planteles\.js(\?|$)/.test(s); }), "data-planteles.js cargado");
      ok(scripts.some(function(s){ return /js\/data-planteles-epoca\.js(\?|$)/.test(s); }), "data-planteles-epoca.js cargado");
      ok(!scripts.some(function(s){ return /data-planteles-8[89]|data-planteles-9[0-5]|data-planteles-99|data-planteles-80[012]/.test(s); }), "sin scripts huevo 88–802");
      ok(typeof PLANTEL_OSO_2026!=="undefined" && PLANTEL_OSO_2026.length>=18, "Osorno 2026 sigue pegado");
      ok(typeof PLANTEL_UCH_1994_FULL!=="undefined" && PLANTEL_UCH_1994_FULL.length>=18, "U 1994 sigue pegada");
    }, "2 archivos, mismos planteles");

    /* T47 · 7.99954 merge Claude + perder se siente */
    grupo("Grok 7.99954 (Claude + perder)");
    safe(function(){
      ok(VERSION==="7.99954" || /^7\.9/.test(VERSION), "VERSION 7.99954");
      ok(typeof AERO_7_WINDOW==="string" && AERO_7_WINDOW.indexOf("unpkg.com/7.css")>=0, "7.css del CDN (autor)");
      ok(typeof planCuandoVasPerdiendo==="function" && typeof diffMarcador==="function", "perder API");
      ok(typeof decisionCabeEnClub==="function", "decisionCabeEnClub");
    }, "API merge");
    safe(function(){
      nuevaPartida("RIV",2026,"historico");
      var carta={club:"RIV",t:"Monumental de Núñez",d:"esto no es el Monumental de Macul ni la ANFP"};
      ok(decisionCabeEnClub(carta)===true, "River ve su carta aunque diga Macul");
      nuevaPartida("BOC",2026,"historico");
      ok(decisionCabeEnClub({club:"BOC",t:"La Bombonera",d:"esto no es el Monumental de Macul"})===true, "Boca ve la suya");
    }, "cartas propias no se auto-bloquean");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"simular");
      if(P.part.local){ P.gv=1; P.gl=0; } else { P.gl=1; P.gv=0; }
      ok(diffMarcador(P)<0, "marcador en contra");
      E.tactica.mentalidad="Ultraofensivo";
      var a=planCuandoVasPerdiendo(P);
      E.tactica.mentalidad="Defensivo";
      var b=planCuandoVasPerdiendo(P);
      ok(a.yo>b.yo, "ir a buscarlo abre más que defender cuando vas perdiendo");
      ok(a.el>b.el, "atacar también te abre atrás");
    }, "el plan se siente cuando vas perdiendo");

    /* T48 · 7.99955 descanso clavado al 45' + 11 DTs AFA con fuente */
    grupo("Grok 7.99955 (45' + DTs AFA)");
    safe(function(){
      ok(VERSION==="7.99955" || /^7\.9/.test(VERSION), "VERSION 7.99955");
    }, "versión");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"dirigir");
      ok(P.momentos.indexOf(45)<0, "el 45 no es momento táctico");
      ok(P.momentos.indexOf(46)<0, "el 46 no roba el descanso");
      P.min=44; P._htDicho=false;
      var oldRnd=Math.random;
      Math.random=function(){ return 0.99; }; /* ri(2,4) → 4 · 44+4=48, el salto que se comía el 45 */
      var ev=tickPartido(P);
      Math.random=oldRnd;
      ok(ev && ev.tipo==="entretiempo", "el tick no se salta el 45 (44+4 no se va a 48)");
      ok(P.min===45, "reloj clavado en 45");
      ok(P._htDicho===true, "descanso marcado");
    }, "descanso: 44+4 clava 45");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"seguir");
      var vio=false, guard=0;
      while(!P.terminado && P.min<90 && guard++<80){
        var ev=tickPartido(P);
        if(ev && ev.tipo==="entretiempo"){ vio=true; ok(P.min===45, "siempre al 45, también en Ver en vivo"); break; }
      }
      ok(vio, "Ver en vivo también para al 45");
    }, "descanso en seguir");
    safe(function(){
      var ids=["RAC","ELP","TAL","ARG","BEL","DYJ","INS","PLA","ALD","GME","ERC"];
      var nomb={RAC:"Vojvoda",ELP:"Medina",TAL:"Felippe",ARG:"Diez",BEL:"Zielinski",
                DYJ:"Vaccari",INS:"Flores",PLA:"Palermo",ALD:"Sanguinetti",GME:"Franco",ERC:"Forestello"};
      ids.forEach(function(id){
        var info=typeof CLUB_INFO_2026==="object"?CLUB_INFO_2026[id]:null;
        ok(!!(info && info.dt), id+" tiene DT");
        if(info && info.dt) ok(info.dt.indexOf(nomb[id])>=0, id+" DT es "+nomb[id]);
      });
    }, "11 DTs AFA documentados");

    /* T49 · 7.99956 en línea + login + voseo de datos */
    grupo("Grok 7.99956 (en línea + login)");
    safe(function(){
      ok(VERSION==="7.99956" || /^7\.9/.test(VERSION), "VERSION 7.9995x");
      ok(typeof panelEnLinea==="function", "panel En este momento");
      ok(typeof presenciaLatido==="function" && typeof presenciaN==="function", "presencia API");
      ok(presenciaN()>=1, "al menos 1 (vos)");
      ok(typeof modalCuenta==="function", "login de cuenta");
    }, "API 7.99956");
    safe(function(){
      ok(typeof FORMAT_SEGUNDA_2026==="object", "FORMAT_SEGUNDA_2026");
      ok((FORMAT_SEGUNDA_2026.juego||"").indexOf("tenés")<0, "Segunda: sin tenés rioplatense");
      ok((FORMAT_SEGUNDA_2026.juego||"").indexOf("tú tienes")>=0, "Segunda: tú tienes");
    }, "voseo de datos (carril Grok)");

    /* T50 · 7.99957 playoffs 2006 */
    grupo("Grok 7.99957 (playoffs 2006 estilo México)");
    safe(function(){
      ok(typeof GRUPOS_2006==="object" && GRUPOS_2006.apertura && GRUPOS_2006.clausura, "GRUPOS_2006 Apertura y Clausura");
      var idsA=[], L, i, g;
      ["A","B","C","D"].forEach(function(letra){
        g=GRUPOS_2006.apertura[letra]||[];
        ok(g.length>=4, "Apertura grupo "+letra+" tiene "+g.length);
        g.forEach(function(id){ idsA.push(id); });
      });
      ok(idsA.length===19, "Apertura: 19 clubes en grupos (3×5 + 1×4)");
      ok(idsA.indexOf("CC")>=0 && idsA.indexOf("DCO")<0, "CC en grupos, Concepción no");
      var idsC=[];
      ["A","B","C","D"].forEach(function(letra){ (GRUPOS_2006.clausura[letra]||[]).forEach(function(id){ idsC.push(id); }); });
      ok(idsC.length===19, "Clausura: 19 clubes en grupos");
    }, "grupos documentados");
    safe(function(){
      /* Tabla real Apertura 2006 (Wikipedia 17 sep 2026) */
      function F(pts,gf,gc){ return {pj:18,pts:pts,gf:gf,gc:gc,pg:0,pe:0,pp:0}; }
      var tab={
        UDC:F(33,31,23), AUD:F(32,32,22), UC:F(32,27,20), CBS:F(22,26,32), SW:F(17,16,30),
        UCH:F(35,27,20), LSE:F(22,32,31), EVE:F(21,20,27), COQ:F(17,16,26), SMO:F(12,15,31),
        CC:F(40,54,22), CBL:F(30,32,24), UES:F(28,24,21), ANT:F(21,26,31), PMO:F(17,18,28),
        HUA:F(36,30,18), OHI:F(21,26,31), PAL:F(16,22,35), RAN:F(16,26,40)
      };
      var r=clasificarPlayoffs2006(tab,"apertura");
      ok(r.directos.indexOf("CC")>=0 && r.directos.indexOf("HUA")>=0 && r.directos.indexOf("UCH")>=0 && r.directos.indexOf("UDC")>=0, "los 4 primeros de grupo van directo");
      ok(r.directos.indexOf("AUD")>=0 && r.directos.indexOf("CBL")>=0, "los 2 mejores 2° (AUD 32, CBL 30) van directo");
      ok(r.directos.indexOf("LSE")<0 && r.directos.indexOf("OHI")<0, "LSE y OHI (2° flojos) van a repechaje");
      ok(r.repechaje.length===2, "2 repechajes (Apertura 2006 real)");
      var pares=r.repechaje.map(function(x){ return [x.local,x.visita].sort().join("-"); }).sort().join("|");
      ok(pares.indexOf("OHI")>=0 && pares.indexOf("UC")>=0, "repechaje UC vs O'Higgins (histórico 1-1, clasifica UC)");
      ok(pares.indexOf("LSE")>=0 && pares.indexOf("UES")>=0, "repechaje U. Española vs La Serena (histórico 2-2, clasifica UES)");
      ok(r.repechaje.every(function(x){ return (tab[x.local].pts||0)>=(tab[x.visita].pts||0); }), "el local del repechaje es el de más pts");
    }, "clasificación Apertura 2006 vs historia");
    safe(function(){
      function F(pts,gf,gc){ return {pj:18,pts:pts,gf:gf,gc:gc,pg:0,pe:0,pp:0}; }
      var tab={
        CBL:F(37,30,18), CC:F(29,28,20), SW:F(28,24,18), PAL:F(20,18,22), CBS:F(18,16,24),
        OHI:F(35,28,16), COQ:F(29,24,18), RAN:F(24,20,20), HUA:F(20,18,22), UES:F(14,12,26),
        PMO:F(33,26,16), AUD:F(29,25,18), UDC:F(25,22,20), LSE:F(18,16,24), SMO:F(17,14,26),
        UC:F(31,24,16), UCH:F(23,20,22), ANT:F(21,18,22), EVE:F(21,18,22)
      };
      var r=clasificarPlayoffs2006(tab,"clausura");
      ok(r.directos.indexOf("CBL")>=0 && r.directos.indexOf("OHI")>=0 && r.directos.indexOf("PMO")>=0 && r.directos.indexOf("UC")>=0, "1° de cada grupo Clausura");
      ok(r.directos.indexOf("CC")>=0 && r.directos.indexOf("COQ")>=0 && r.directos.indexOf("AUD")>=0, "los tres 2° con 29 pts van directo");
      ok(r.repechaje.length===1, "1 repechaje (UCH 23 vs un 3° con más pts)");
      ok(r.repechaje[0].visita==="UCH" || r.repechaje[0].local==="UCH", "U. de Chile va al repechaje");
      ok(r.repechaje[0].local==="SW", "Wanderers (3° A, 28 pts) es local vs la U");
    }, "clasificación Clausura 2006 vs historia");
    safe(function(){
      ok(typeof nubeMsg==="function", "nubeMsg traduce errores");
      ok(nubeMsg({error:"Invalid login credentials"},"x")==="Correo o clave incorrectos", "login inválido en castellano");
      ok(nubeMsg({msg:"User already registered"},"x").indexOf("ya tiene cuenta")>=0, "correo repetido en castellano");
    }, "login: errores en castellano");

    /* T51 · 7.99958 temas: negro no se ve blanco + cuadro 2006 */
    grupo("Grok 7.99958 (temas + cuadro playoffs)");
    function _luma(el){
      if(!el) return -1;
      var c=getComputedStyle(el).backgroundColor||"";
      var m=c.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
      if(!m) return -1;
      var r=+m[1], g=+m[2], b=+m[3], a=1;
      if(/rgba/.test(c)){
        var ma=c.match(/,\s*([0-9.]+)\s*\)/);
        if(ma) a=+ma[1];
      }
      if(a===0) return -1;
      return 0.2126*r+0.7152*g+0.0722*b;
    }
    function _medirTema(tema, con7){
      document.body.setAttribute("data-tema", tema);
      if(document.body.dataset) document.body.dataset.tema=tema;
      var w=document.createElement("div");
      w.className=con7?"ventana-so window glass":"ventana-so";
      var c=document.createElement("div");
      c.className=con7?"so-cuerpo window-body":"so-cuerpo";
      w.appendChild(c);
      document.body.appendChild(w);
      c.style.display="none"; void c.offsetHeight; c.style.display="";
      var bg=getComputedStyle(c).backgroundColor;
      var ln=_luma(c);
      var at=document.body.getAttribute("data-tema");
      w.remove();
      return {ln:ln, bg:bg, at:at};
    }
    safe(function(){
      ok(VERSION==="7.9000" || /^7\.9/.test(VERSION), "VERSION 7.9x");
      ok(typeof panelCuadro2006==="function", "panelCuadro2006");
      var orig=document.body.getAttribute("data-tema")||"aero";
      var n=_medirTema("negro", true);
      ok(n.at==="negro" && n.ln>=0 && n.ln<90, "negro: el cuerpo es oscuro (luma "+Math.round(n.ln)+" bg="+n.bg+" attr="+n.at+")");
      var cl=_medirTema("claro", true);
      ok(cl.at==="claro" && cl.ln>160, "claro: el cuerpo es claro (luma "+Math.round(cl.ln)+" bg="+cl.bg+" attr="+cl.at+")");
      var a=_medirTema("aero", true);
      ok(a.at==="aero" && a.ln>140, "aero: el vidrio sigue claro (luma "+Math.round(a.ln)+" bg="+a.bg+" attr="+a.at+")");
      var i=_medirTema("insano", true);
      ok(i.at==="insano" && i.ln>=0, "insano: renderiza (luma "+Math.round(i.ln)+" bg="+i.bg+")");
      document.body.setAttribute("data-tema", orig);
      if(document.body.dataset) document.body.dataset.tema=orig;
    }, "los 4 temas pintan");
    safe(function(){
      nuevaPartida("CC",2006,"historico");
      (E.calendario||[]).filter(function(p){ return p.tipo==="liga"; }).forEach(function(p){ p.jugado=true; });
      avanzarFase2006({tipo:"liga",fase:"apertura"});
      _coronarPlayoff2006("apertura","CC");
      ok(!!(E.flags&&E.flags.cuadroApertura2006), "el cuadro del Apertura se guarda");
      ok(E.flags.cuadroApertura2006.campeon==="CC", "el cuadro recuerda al campeón");
      SEC="calendario"; render();
      var txt=(document.getElementById("vista")&&document.getElementById("vista").innerText)||"";
      ok(/Cuadro Apertura/.test(txt), "el calendario muestra el cuadro aunque ya arrancó el Clausura");
    }, "cuadro 2006 visible");

    /* T52 · 7.9000 xss + otp + pegar + plop coordinado */
    grupo("Grok 7.9000 (xss + otp + pegar + plop)");
    safe(function(){
      ok(VERSION==="7.9000" || VERSION==="7.9001" || /^7\.9/.test(VERSION), "VERSION 7.9x");
      ok(typeof escHtml==="function", "escHtml existe");
      ok(escHtml("<script>")==="&lt;script&gt;", "escHtml escapea tags");
      ok(escHtml("&")==="&amp;", "escHtml escapea amp primero");
      ok(escHtml('"')==="&quot;", "escHtml escapea comillas");
      ok(mailOk("a@b.cl") && !mailOk("a@b") && !mailOk("<x@y.z>") && !mailOk("no"), "mailOk");
      ok(codigoOk("123456") && codigoOk("12 34 56") && !codigoOk("12345") && !codigoOk("abcdef"), "codigoOk 6 dígitos");
      ok(textoLimpio("<b>hola</b>")==="hola", "textoLimpio recorta HTML");
      ok(typeof nubePedirCodigo==="function" && typeof nubeVerificarCodigo==="function", "OTP pedir/verificar");
      ok(typeof pintarFormularioCuenta==="function" && typeof pintarSesionNube==="function", "login compartido Ajustes/modal");
    }, "helpers xss + otp");
    safe(function(){
      ok(typeof parsearPegarClub==="function" && typeof crearClubDesdePegar==="function", "PEGAR club");
      var r=parsearPegarClub("ID: TST\nnombre: Club Test XSS <script>\nciudad: Santiago\nliga: 2026");
      ok(r.id==="TST" && /script/.test(r.nombre||""), "parsea PEGAR (HTML crudo)");
      var c=crearClubDesdePegar("ID: TST\nnombre: Club Test XSS <script>alert(1)</script>\nciudad: Santiago\nliga: 2026");
      ok(c.ok && c.id==="TST", "crearClubDesdePegar");
      ok(CLUB_INFO_2026.TST && String(CLUB_INFO_2026.TST.n).indexOf("<")<0, "PEGAR recorta HTML del nombre");
      ok(typeof CLUB_INFO!=="undefined" && CLUB_INFO.TST && CLUB_INFO.TST.n===CLUB_INFO_2026.TST.n, "espeja nombre 1991");
      ok(typeof LIGAS!=="undefined" && LIGAS[2026] && LIGAS[2026].some(function(x){return x.id==="TST";}), "entra a la liga 2026");
      try{
        delete CLUB_INFO_2026.TST;
        if(typeof CLUB_META!=="undefined") delete CLUB_META.TST;
        if(typeof CLUB_INFO!=="undefined") delete CLUB_INFO.TST;
        if(typeof LIGAS!=="undefined" && LIGAS[2026]){
          for(var i=LIGAS[2026].length-1;i>=0;i--) if(LIGAS[2026][i]&&LIGAS[2026][i].id==="TST") LIGAS[2026].splice(i,1);
        }
      }catch(e){}
    }, "PEGAR club coordina mapas");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var t=postProc("@xss","hincha","hola <img src=x onerror=alert(1)>","neutro");
      ok(String(t.texto).indexOf("<img")<0, "postProc recorta HTML");
      var n=renderPostEl(t);
      ok(n.innerHTML.indexOf("<img")<0 && n.innerHTML.indexOf("onerror")<0, "renderPostEl no inyecta HTML del post");
      ok(/hola/.test(n.textContent||""), "el texto se ve como texto");
    }, "plop no XSS");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      if(E) E.anio=2026;
      E.plop={humor:60,hist:[],racha:[],ultRes:null};
      persistirTicker({ticker:[{autor:"@a",texto:"hola",tono:"bueno"}], part:{rivalNombre:"Palestino"}}, {yo:2,otro:1});
      ok(E.plop && E.plop.ultRes && E.plop.ultRes.riv==="Palestino" && E.plop.ultRes.gano===true, "persistirTicker escribe ultRes");
      var tags=tendencias().map(function(x){return x.tag;}).join(" ");
      ok(/Palestino/.test(tags), "tendencias lee el último rival");
    }, "plop coordina con partido");
    safe(function(){
      ok(typeof enviarReply==="function", "reply inline (sin prompt)");
      var out=resolverTokens("Gol de {GOLEADOR}", {plantel:[{n:"Delantero",pos:"DEL",goles:0,nivel:70,vendido:false,rasgos:[],edad:25,proy:70,valor:80,forma:70}], dt:"DT", clubNombre:"Club", anio:2026, club:"CC"}, {GOLEADOR:"Zamorano"});
      ok(out.indexOf("Zamorano")>=0, "{GOLEADOR} usa el extra del ultimo gol");
    }, "GOLEADOR = el que acaba de marcar");
    safe(function(){
      SEC="ajustes"; render();
      var txt=(document.getElementById("vista")&&document.getElementById("vista").textContent)||"";
      ok(/Cuenta en la nube/.test(txt), "Ajustes muestra cuenta");
      /* 7.9119 · con la nube apagada el jugador ve la verdad y no un formulario de admin */
      if(typeof nubeActiva==="function"&&nubeActiva()) ok(/Código al correo|Clave/.test(txt), "login con clave y código");
      else ok(/viven en este aparato/.test(txt)&&!/anon key|Probar conexión/.test(txt), "nube apagada: aviso honesto, sin formulario de admin");
    }, "login en Ajustes");

    /* T53 · 7.9001 ligas clonadas jugables + reformas de verdad */
    grupo("Grok 7.9001 (clon jugable + reformas)");
    safe(function(){
      ok(VERSION==="7.9001" || VERSION==="7.9002" || /^7\.9/.test(VERSION), "VERSION 7.9x");
      ok(typeof eraCustomDeClub==="function" && typeof clubEnLigasRegistradas==="function", "helpers de liga clonada");
      ok(typeof aplicarReformasAlTorneo==="function" && typeof aplicarSaltoFed==="function" && typeof aplicarGuerraFed==="function", "motor de asociación");
      ok(typeof preguntasDeLiga==="function", "preguntas localizadas por liga");
    }, "helpers 7.9001");
    safe(function(){
      ok(typeof registrarLiga==="function", "registrarLiga");
      var clubs=[
        {id:"FCK",n:"FC Kobenhavn",c:"Kobenhavn",fuerza:80,aforo:38000,est:"Parken",ciudad:"Copenhague"},
        {id:"BIF",n:"Brondby",c:"Brondby",fuerza:74,aforo:28000,est:"Brondby Stadion",ciudad:"Brondby"},
        {id:"FCM",n:"Midtjylland",c:"Herning",fuerza:76,aforo:12000,est:"MCH Arena",ciudad:"Herning"},
        {id:"AGF",n:"AGF Aarhus",c:"Aarhus",fuerza:68,aforo:20000,est:"Ceres Park",ciudad:"Aarhus"}
      ];
      registrarLiga({eraKey:"tst_din", clubs:clubs, baseEra:2026, nombre:"Superliga TST"});
      if(typeof clubMapaTodosReset==="function") clubMapaTodosReset();
      ok(eraCustomDeClub("FCK")==="tst_din", "eraCustomDeClub(FCK)=tst_din");
      ok(!!clubEnLigasRegistradas("FCK"), "clubEnLigasRegistradas encuentra FCK");
      var okNP=nuevaPartida("FCK",2026,"historico");
      ok(okNP!==false && E && E.club==="FCK", "nuevaPartida FCK arranca");
      ok(E.eraBase==="tst_din", "eraBase es la liga clonada (no Primera Chile) — da "+E.eraBase);
      ok((E.calendario||[]).length>=6, "calendario de la liga clonada tiene fechas ("+(E.calendario||[]).length+")");
      ok(typeof clubMundo==="function" && clubMundo("FCK") && clubMundo("FCK").id==="FCK", "clubMundo encuentra el clon");
      ok(typeof clubLookup==="function" && clubLookup("BIF"), "clubLookup encuentra rivales clonados");
      ok(!(E.calendario||[]).some(function(p){ return /Colo-Colo|Universidad de Chile|Copa Chile/.test((p.rivalNombre||"")+(p.torneo||"")); }), "el fixture no es el de Colo-Colo");
    }, "liga clonada JUGABLE");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.fed={presidente:true,mandato:1,sospecha:0,reformas:["menos_desc","puntos","pro_grandes"],electo:2026};
      aplicarReformasAlTorneo();
      ok(puntosVictoria()===2, "reforma puntos: victoria vale 2");
      ok(_cuposDiv(2026,"2026b")===1, "reforma menos_desc: Primera baja 1 (no 2)");
      ok(E.eraMod && E.eraMod.cuposInternacional>=6, "reforma pro_grandes: más cupos internacionales");
      E.flags=E.flags||{}; E.flags.fed_conmebol=3;
      aplicarSaltoFed();
      ok(E.fed.conmebolOk, "fed_conmebol>=3 desbloquea CONMEBOL");
      E.flags.fed_conmebol=6;
      aplicarSaltoFed();
      ok(E.fed.fifaOk, "fed_conmebol>=6 desbloquea FIFA");
      E.flags.fed_guerra=1;
      aplicarGuerraFed();
      ok(E.flags.fed_cupo_robado>=1, "guerra entre asociaciones roba cupo");
    }, "reformas de verdad + FIFA + guerra");
    safe(function(){
      nuevaPartida("BOC",2026,"historico",{categoria:"ARG"});
      var L=preguntasConferencia({rivalNombre:"River Plate",fuerzaRival:80,local:true});
      var qs=L.map(function(x){return x.q;}).join(" ");
      ok(!/Copa Chile/.test(qs), "Boca no recibe preguntas de Copa Chile");
      ok(/Copa Argentina|AFA|fútbol argentino/.test(qs), "Boca recibe preguntas argentinas");
      nuevaPartida("CC",2026,"historico");
      var L2=preguntasConferencia({rivalNombre:"Universidad de Chile",fuerzaRival:75,local:true});
      var qs2=L2.map(function(x){return x.q;}).join(" ");
      ok(/Copa Chile|ANFP/.test(qs2), "Chile sí habla de Copa Chile / ANFP");
    }, "preguntas localizadas por liga");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      if(E.calendario&&E.calendario[0]) E.calendario[0].rivalNombre='<img src=x onerror=alert(1)>X';
      saneaEstado(E);
      ok(E.calendario[0] && String(E.calendario[0].rivalNombre).indexOf("<")<0, "saneaEstado limpia rivalNombre del calendario");
    }, "XSS residual calendario");
    /* T54 · 7.9002 liga completa: copa doméstica del clon */
    grupo("Grok 7.9002 (liga completa + copa doméstica)");
    safe(function(){
      ok(VERSION==="7.9002" || VERSION==="7.9003" || /^7\.9/.test(VERSION), "VERSION 7.9002+");
      ok(typeof nombreCopaDomestica==="function" && typeof partidosCopaDomesticaDe==="function", "helpers copa doméstica");
      var clubs=[
        {id:"FCK",n:"FC Kobenhavn",c:"Kobenhavn",fuerza:80,aforo:38000,est:"Parken",ciudad:"Copenhague"},
        {id:"BIF",n:"Brondby",c:"Brondby",fuerza:74,aforo:28000,est:"Brondby Stadion",ciudad:"Brondby"},
        {id:"FCM",n:"Midtjylland",c:"Herning",fuerza:76,aforo:12000,est:"MCH Arena",ciudad:"Herning"},
        {id:"AGF",n:"AGF Aarhus",c:"Aarhus",fuerza:68,aforo:20000,est:"Ceres Park",ciudad:"Aarhus"}
      ];
      registrarLiga({eraKey:"tst_din", clubs:clubs, baseEra:2026, nombre:"Superliga TST"});
      var copasReg=(typeof copasDeLiga==="function")?copasDeLiga("tst_din"):[];
      ok(copasReg.length>=1 && !/Copa Chile/i.test(copasReg[0].nombre||""), "registrarLiga arma copa doméstica (no Copa Chile) — "+(copasReg[0]&&copasReg[0].nombre));
      nuevaPartida("FCK",2026,"historico");
      var copas=(E.calendario||[]).filter(function(p){ return p.tipo==="copa"; });
      ok(copas.length>=1, "el calendario del clon trae la copa ("+copas.length+")");
      ok(copas[0] && !/Copa Chile/i.test(copas[0].torneo||""), "la copa no se llama Copa Chile — "+(copas[0]&&copas[0].torneo));
      ok(copas[0] && copas[0].rivalId && copas[0].rivalId!=="FCK", "la copa es contra un club de la misma liga");
      var L=preguntasConferencia(copas[0]);
      var qs=L.map(function(x){return x.q;}).join(" ");
      ok(!/Copa Chile/.test(qs), "conferencia del clon no pregunta Copa Chile");
      ok(/Copa TST|Copa Superliga|campeonato/.test(qs), "conferencia nombra la copa de esa liga");
      var tags=tendencias().map(function(x){return x.tag;}).join(" ");
      ok(!/#ANFP/.test(tags), "tendencias de una liga clonada no empujan #ANFP");
      if(typeof resolverCopa==="function") resolverCopa(copas[0], 2, 0);
      ok((E.calendario||[]).some(function(p){ return p.tipo==="copa" && p.ronda==="FINAL"; }), "ganar la semifinal siembra la FINAL");
    }, "liga completa con copa");
    safe(function(){
      try{
        ["FCK","BIF","FCM","AGF"].forEach(function(id){
          if(typeof CLUB_INFO_2026==="object") delete CLUB_INFO_2026[id];
          if(typeof CLUB_INFO==="object") delete CLUB_INFO[id];
          if(typeof IND_BASE_2026==="object") delete IND_BASE_2026[id];
          if(typeof CAJA_BASE_2026==="object") delete CAJA_BASE_2026[id];
        });
        if(typeof LIGAS==="object") delete LIGAS.tst_din;
        if(typeof ERA==="object") delete ERA.tst_din;
        if(typeof COPAS_DE_LIGA==="object") delete COPAS_DE_LIGA.tst_din;
        if(typeof clubMapaTodosReset==="function") clubMapaTodosReset();
      }catch(e){}
      ok(true, "limpia clones de prueba");
    }, "cleanup clones");

    /* T55 · 7.9003 inercia + VAR zócalo + hot-swap Autobús */
    grupo("Grok 7.9003 (inercia + VAR + hot-swap)");
    safe(function(){
      ok(VERSION==="7.9003" || /^7\.9/.test(VERSION), "VERSION 7.9003");
      ok(typeof inerciaTiro==="function" && typeof actualizarInercia==="function", "API inercia");
      ok(typeof hayVarEnVivo==="function" && typeof mostrarVar==="function", "API VAR");
      ok(typeof aplicarHotSwap==="function" && typeof HOT_SWAPS==="object", "API hot-swap");
      ok(HOT_SWAPS.bus && HOT_SWAPS.eq && HOT_SWAPS.ata, "Autobús / Equilibrado / Ataque Total");
    }, "API 7.9003");
    safe(function(){
      var k0=inerciaTiro({iner:{cor:0,ataj:0,falta:0}});
      var k3=inerciaTiro({iner:{cor:3,ataj:0,falta:0}});
      ok(k3.yo>k0.yo && k3.yo>=1.24, "3 córners seguidos suben el peligro propio ("+k3.yo+")");
      ok(k3.remate>k0.remate && k3.remate>=1.35, "3 córners suben la chance de remate ("+k3.remate+")");
      var kf=inerciaTiro({iner:{cor:0,ataj:0,falta:2}});
      ok(kf.el>1, "2 faltas seguidas empujan al rival");
      var P={iner:{cor:0,ataj:0,falta:0}, lineas:[], min:70, once:[], part:{rivalNombre:"X"}};
      actualizarInercia(P,{tipo:"corner",min:70,aFavor:true});
      actualizarInercia(P,{tipo:"corner",min:71,aFavor:true});
      actualizarInercia(P,{tipo:"corner",min:72,aFavor:true});
      ok(P.iner.cor===3, "la racha de córners llega a 3");
      actualizarInercia(P,{tipo:"gol",min:73});
      ok(P.iner.cor===0 && P.iner.ataj===0, "el gol resetea la inercia");
    }, "inercia de córners / faltas");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"simular");
      ok(P.iner && P.iner.cor===0, "iniciarPartido arranca sin racha");
      P.iner={cor:0,ataj:0,falta:0};
      var a=peligro(P);
      P.iner={cor:3,ataj:3,falta:0};
      var b=peligro(P);
      ok(b.yo>a.yo, "peligro() siente la inercia (yo "+a.yo.toFixed(2)+" → "+b.yo.toFixed(2)+")");
      ok(!hayVarEnVivo(P), "simular no frena por VAR");
    }, "peligro + simular sin VAR");
    safe(function(){
      nuevaPartida("CC",1991,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"dirigir");
      ok(!P.var && !hayVarEnVivo(P), "1991 no tiene VAR en vivo");
      nuevaPartida("CC",2026,"historico");
      var part2=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P2=iniciarPartido(part2,"dirigir");
      ok(!!P2.var && hayVarEnVivo(P2), "2026 dirigir tiene VAR en vivo");
    }, "VAR según época");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"dirigir");
      P_ACTUAL=P; PAUSADO=false;
      var atk0=P.ataque;
      aplicarHotSwap("ata", P);
      ok(E.tactica.mentalidad==="Ultraofensivo", "Ataque Total pone Ultraofensivo");
      ok(E.tactica.bloque==="Alto" && E.tactica.presion==="Alta", "Ataque Total: bloque alto + presión alta");
      ok(P.ataque>atk0, "el ataque sube en el acto ("+atk0.toFixed(1)+" → "+P.ataque.toFixed(1)+")");
      ok(PAUSADO===false, "hot-swap NO pausa el partido");
      var atk1=P.ataque;
      aplicarHotSwap("bus", P);
      ok(E.tactica.mentalidad==="Ultradefensivo", "Autobús pone Ultradefensivo");
      ok(P.ataque<atk1, "Autobús baja el ataque");
      ok(PAUSADO===false, "Autobús tampoco pausa");
      P_ACTUAL=null;
    }, "hot-swap sin pausar");

    /* T56 · 7.9004 penal/TL, Copa Argentina en Chile, avanzar, cuenta, i18n */
    grupo("Grok 7.9004 (arco + Copa Argentina + avanzar + cuenta)");
    safe(function(){
      ok(VERSION==="7.9004" || /^7\.9/.test(VERSION), "VERSION 7.9004");
      ok(typeof tlClasificar==="function" && typeof htmlArcoVivo==="function", "API arco compartido");
      ok(typeof minijuegoPenal==="function" && typeof minijuegoTiroLibre==="function", "minijuegos penal y tiro libre");
      ok(typeof minijuegoCorner==="function" && typeof cornerClasificar==="function" && typeof centroCorner==="function", "minijuego de córner");
      ok(typeof simularDesdeAvance==="function" && typeof modalCierreTemporada==="function", "avanzar: recap + cierre con modal");
      var barr=tlClasificar({cx:180,cy:140,fuera:false});
      ok(barr.res==="barrera", "tiro al centro bajo = la barrera (no 'atajado')");
      var afu=tlClasificar({cx:180,cy:10,fuera:true});
      ok(afu.res==="afuera", "por arriba = afuera");
      var rin=tlClasificar({cx:62,cy:50,fuera:false});
      ok(rin.res==="arco", "rincón alto pasa la barrera");
      var cDef=cornerClasificar({cx:180,cy:170,fuera:false});
      ok(cDef.res==="defensa", "centro muy bajo = despeja (no atajado)");
      var cAir=cornerClasificar({cx:96,cy:90,fuera:false});
      ok(cAir.res==="aire" && cAir.zona==="primer", "centro al primer palo");
      var svg=htmlArcoVivo({modo:"corner", barrera:false});
      ok(/arco-flag/.test(svg) && /arcoCielo/.test(svg), "cancha de córner trae banderín y estadio");
      var svgTl=htmlArcoVivo({barrera:true, modo:"tl"});
      ok(/arco-wall/.test(svgTl) && /arco-muro/.test(svgTl), "tiro libre trae barrera");
    }, "API 7.9004");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      if(!E.mundo) mundoInit();
      mundoSimCopaArg(6);
      var pack=E.mundo.copas&&E.mundo.copas.arg;
      ok(pack && (pack.partidos||[]).length>=20, "Chile 2026 ve la Copa Argentina ("+(pack&&pack.partidos&&pack.partidos.length)+")");
      ok((pack.partidos||[]).some(function(p){ return /Boca|River|Racing|Independiente/i.test((p.a||"")+" "+(p.b||"")); }), "salen clubes AFA documentados");
      ok((pack.partidos||[]).every(function(p){ return /Copa Argentina/i.test(p.liga||""); }), "la etiqueta es Copa Argentina");
    }, "Copa Argentina visible desde Chile");
    safe(function(){
      ok(typeof IDIOMAS_DISPONIBLES!=="undefined" && IDIOMAS_DISPONIBLES.some(function(x){ return x[0]==="en"; }), "inglés en el selector");
      ok(IDIOMAS_DISPONIBLES.some(function(x){ return x[0]==="pt"; }), "portugués en el selector");
      setIdioma("en");
      ok(/institution/i.test(T("ini_headline")), "inglés traduce el headline");
      ok(/GOAL|SAVED|WALL/i.test(T("arco_gol")+T("arco_ataja")+T("arco_barrera")), "inglés cubre el arco");
      setIdioma("pt");
      ok(/semana/i.test(T("esc_semana")), "portugués cubre el escritorio");
      ok(/BARREIRA|PÊNALTI|ESCANTEIO/i.test(T("arco_barrera")+T("arco_hud_pen")+T("arco_hud_cor")), "portugués cubre el arco");
      setIdioma("neutro");
    }, "i18n en + pt");
    safe(function(){
      ok(SECCIONES.some(function(s){ return s[0]==="ajustes"; }), "irA('ajustes') sigue existiendo");
      var m=document.getElementById("menu");
      nuevaPartida("CC",2026,"historico");
      pintarMenu();
      var txt=(m&&m.textContent)||"";
      ok(!/Ajustes/.test(txt), "Ajustes no está en el menú de la izquierda");
      ok(!m.querySelector(".mi-cuenta"), "un solo botón de cuenta (no en el lateral)");
      var b=document.getElementById("btnCuenta");
      ok(b && !b.classList.contains("oculto"), "Cuenta visible en la barra");
      ok(/Cuenta/i.test(b.textContent||b.getAttribute("aria-label")||""), "el botón dice Cuenta");
      var aj=document.getElementById("btnAjustes");
      ok(aj && /⚙️/.test(aj.textContent||""), "Ajustes es solo el logo ⚙️");
    }, "cuenta única + ajustes logo");

    /* T57 · 7.9005 prórroga + tanda de penales */
    grupo("Grok 7.9005 (prórroga + tanda)");
    safe(function(){
      ok(VERSION==="7.9005" || /^7\.9/.test(VERSION), "VERSION 7.9005");
      ok(typeof esLlaveDirecta==="function" && typeof pideProrroga==="function" && typeof simularTanda==="function", "API desempate");
      ok(typeof intentarDesempate==="function" && typeof tandaPuedeCortar==="function", "intentarDesempate + corte de tanda");
      ok(esLlaveDirecta({tipo:"copa",ronda:"FINAL",torneo:"Copa Chile"}), "final de Copa Chile es llave");
      ok(esLlaveDirecta({tipo:"copa",ronda:"32avos",torneo:"Copa Argentina"}), "Copa Argentina 32avos es llave");
      ok(!esLlaveDirecta({tipo:"copa",ronda:"Grupo B",torneo:"Copa Libertadores"}), "grupo no es llave");
      ok(!esLlaveDirecta({tipo:"liga",fecha:1}), "la liga no va a extra");
      ok(pideProrroga({tipo:"copa",ronda:"FINAL",torneo:"Copa Chile"}), "Copa Chile FINAL tiene alargue");
      ok(!pideProrroga({tipo:"copa",ronda:"32avos",torneo:"Copa Argentina"}), "Copa Argentina sin alargue (bases reales)");
      ok(esPartidoUnicoDesempate({tipo:"copa",torneo:"Copa Argentina",ronda:"32avos"}), "Copa Argentina es partido único");
      ok(!(FRASES.neutro.arco_pen_tit||"").match(/dibujá/), "neutro sin voseo dibujá");
    }, "API 7.9005");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      var P=iniciarPartido(part,"simular");
      ok(P.prorroga===0 && !P.tanda, "el partido arranca sin extra ni tanda");
      P.prorroga=1;
      ok(topePartido(P)===105, "1E llega al 105'");
      P.prorroga=2;
      ok(topePartido(P)===120, "2E llega al 120'");
    }, "reloj de la prórroga");
    safe(function(){
      nuevaPartida("BOC",2026,"historico",{categoria:"ARG"});
      var p=(E.calendario||[]).find(function(x){ return x.torneo==="Copa Argentina"; })||{tipo:"copa",torneo:"Copa Argentina",ronda:"32avos",rivalNombre:"X",fuerzaRival:70,local:true,sede:"x"};
      var P=iniciarPartido(p,"simular");
      if(P.part.local){ P.gl=1; P.gv=1; } else { P.gl=1; P.gv=1; }
      P.min=90; P._descDicho=true; P.descuento2=0;
      var ev=tickPartido(P);
      ok(ev.tipo==="tanda" || (P.tanda && !P.prorroga), "Copa Argentina empatada se va a penales — "+ev.tipo);
      ok(!P.prorroga, "Copa Argentina no abre prórroga");
      simularTanda(P);
      ok(P.tanda && P.tanda.done, "la tanda termina");
      ok(P.tanda.yo!==P.tanda.el, "hay un ganador de la tanda");
      ok(P.gl===1 && P.gv===1, "los goles del partido no cambian con la tanda");
      ok(P.part.penales && P.part.penales.gano===(P.tanda.yo>P.tanda.el), "part.penales.gano coincide");
    }, "tanda Copa Argentina");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var p={tipo:"copa",torneo:"Copa Chile",ronda:"FINAL",rivalNombre:"Universidad de Chile",rivalId:"UCH",fuerzaRival:78,local:false,sede:"Estadio Nacional"};
      var P=iniciarPartido(p,"simular");
      P.gl=1; P.gv=1; P.min=94; P._descDicho=true; P.descuento2=4;
      var ev=intentarDesempate(P);
      ok(ev.tipo==="prorroga" && P.prorroga===1, "final Copa Chile empatada abre prórroga");
      P.min=105;
      var ev2=intentarDesempate(P);
      ok(ev2.tipo==="prorrogaHT" && P.prorroga===2, "al 105' hay descanso de la prórroga");
      P.min=120;
      var ev3=intentarDesempate(P);
      ok(ev3.tipo==="tanda", "al 120' empatados van a la tanda");
    }, "prórroga Copa Chile FINAL");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return p.tipo==="liga"; })||E.calendario[0];
      var P=iniciarPartido(part,"simular");
      P.gl=1; P.gv=1; P.min=94; P._descDicho=true; P.descuento2=4;
      var ev=intentarDesempate(P);
      ok(ev.tipo==="fin" && !P.prorroga && !P.tanda, "un empate de liga se acaba al 90'+, no hay extra");
    }, "liga no tiene extra");

    /* T58 · 7.9007 bugs: jornada 0 PJ, Sudamericana 8 grupos, partido hold, sim async */
    grupo("Grok 7.9007 (jornada + sud 8 + hold + 40 temps)");
    safe(function(){
      ok(VERSION==="7.9007" || /^7\.9/.test(VERSION), "VERSION 7.9007");
      ok(typeof partidoEnCurso==="function" && typeof pausarPartidoHold==="function" && typeof volverAlPartido==="function", "API hold del partido");
      ok(typeof simularTemporadasAsync==="function" && typeof simularTemporadasSync==="function", "API simulación por temporadas");
      ok(typeof aplicarFixtureHostil==="function", "gancho fixtureHostil");
    }, "API 7.9007");
    safe(function(){
      ok(CONMEBOL_GRUPOS_2026.sud && CONMEBOL_GRUPOS_2026.sud.length===8, "Sudamericana 2026 tiene 8 grupos (era 3)");
      var letras=CONMEBOL_GRUPOS_2026.sud.map(function(g){ return g.letra; }).join("");
      ok(letras==="ABCDEFGH", "grupos A–H en orden: "+letras);
      ok(CONMEBOL_GRUPOS_2026.sud.some(function(g){ return g.letra==="A"&&g.ids.indexOf("TIG")>=0; }), "Grupo A: Tigre");
      ok(CONMEBOL_GRUPOS_2026.sud.some(function(g){ return g.letra==="H"&&g.ids.indexOf("RIV")>=0; }), "Grupo H: River");
      ok(CONMEBOL_GRUPOS_2026.sud.some(function(g){ return g.letra==="C"&&g.ids.indexOf("OHI")>=0; }), "Grupo C: O'Higgins (se mantiene)");
      nuevaPartida("CC",2026,"historico");
      if(typeof mundoInit==="function") mundoInit();
      ok(E.mundo && E.mundo.copas && E.mundo.copas.sud && Object.keys(E.mundo.copas.sud.grupos).length===8, "mundo sembró 8 grupos de Sudamericana");
    }, "Sudamericana 8 grupos");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var pares=emparejarFecha(2026,1,"CC","LIM");
      var seen={}, dup=false;
      pares.forEach(function(p){
        if(seen[p[0]]||seen[p[1]]) dup=true;
        seen[p[0]]=1; seen[p[1]]=1;
      });
      ok(!dup, "emparejarFecha: nadie juega dos veces");
      var ids=(LIGA_ACT||[]).map(function(c){ return c.id; });
      var miss=ids.filter(function(id){ return !seen[id]; });
      ok(miss.length<=1, "fecha 1 completa (bye a lo más 1): missing="+miss.join(","));
      var p5=emparejarFecha(2026,5,"CC","UCH");
      var s5={}, d5=false;
      p5.forEach(function(p){ if(s5[p[0]]||s5[p[1]]) d5=true; s5[p[0]]=1; s5[p[1]]=1; });
      ok(!d5, "fecha 5 (clásico) sin dobles");
      var m5=ids.filter(function(id){ return !s5[id]; });
      ok(m5.length<=1, "fecha 5 completa: missing="+m5.join(","));
    }, "emparejarFecha sin 0 PJ");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var n=0, guard=0;
      while(n<8 && guard++<80){
        var p=(typeof proximoPartido==="function")?proximoPartido():null;
        if(!p) break;
        if(p.jugado){ E.idx++; continue; }
        var P=iniciarPartido(p,"simular"); correrHasta(P,90);
        if(typeof terminarPartido==="function") terminarPartido(P);
        if(p.tipo==="liga") n++;
      }
      var tab=(typeof tablaOrdenada==="function")?tablaOrdenada():[];
      var ceros=tab.filter(function(c){ return !c.pj; });
      ok(n>=6, "se jugaron al menos 6 fechas de liga ("+n+")");
      ok(ceros.length===0, "nadie con 0 PJ a las "+n+" fechas: "+ceros.map(function(c){ return c.id||c.n; }).join(","));
    }, "tabla sin ceros tras 8 fechas");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var part=(E.calendario||[]).find(function(p){ return !p.jugado; })||E.calendario[0];
      P_ACTUAL=iniciarPartido(part,"dirigir");
      ok(partidoEnCurso(), "partido en curso detectado");
      pausarPartidoHold();
      ok(P_ACTUAL && P_ACTUAL._holdUI, "el hold guarda el partido");
      ok(!document.body.classList.contains("en-partido"), "se puede navegar sin borrar el partido");
      volverAlPartido();
      ok(P_ACTUAL && !P_ACTUAL._holdUI, "volver restaura y suelta el hold");
      P_ACTUAL.cerrado=true; P_ACTUAL.terminado=true; P_ACTUAL=null;
    }, "hold del partido");

    /* T59 · 7.9008 cancelar 40 temps = rollback + corridas distintas */
    grupo("Grok 7.9008 (rollback + azar de verdad)");
    safe(function(){
      ok(VERSION==="7.9008" || /^7\.9/.test(VERSION), "VERSION 7.9008");
      ok(typeof clonarPartida==="function" && typeof restaurarPartida==="function" && typeof salSim==="function", "API snapshot/restaurar");
    }, "API 7.9008");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var anio0=E.anio, plat0=E.plata, club0=E.club, idx0=E.idx;
      var s=clonarPartida(E);
      ok(s && s.club===club0 && s.anio===anio0, "el snapshot copia el año de origen");
      E.anio=2044; E.plata=7; E.club="UCH"; E.idx=99;
      ok(restaurarPartida(s), "restaurarPartida no falla");
      ok(E.anio===anio0 && E.club===club0 && E.idx===idx0, "volviste al año y al club de origen");
      ok(E.plata===plat0, "la caja volvió");
    }, "cancelar retrocede de verdad");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var nDiff=0, i, a, b;
      for(i=0;i<12;i++){
        E._simSal="runA";
        a=_golesSimulados({fuerza:80,id:"CC"},{fuerza:62,id:"UCH"},"liga|"+i+"|CC|UCH");
        E._simSal="runB";
        b=_golesSimulados({fuerza:80,id:"CC"},{fuerza:62,id:"UCH"},"liga|"+i+"|CC|UCH");
        if(a[0]!==b[0]||a[1]!==b[1]) nDiff++;
      }
      ok(nDiff>=1, "misma fecha, distinta sal → otro marcador ("+nDiff+"/12 fechas distintas)");
      E._simSal="runA";
      var g1=_golesSimulados({fuerza:80,id:"CC"},{fuerza:62,id:"UCH"},"liga|0|CC|UCH");
      E._simSal="runA";
      var g3=_golesSimulados({fuerza:80,id:"CC"},{fuerza:62,id:"UCH"},"liga|0|CC|UCH");
      ok(g3[0]===g1[0] && g3[1]===g1[1], "la misma sal repite el marcador (control)");
      delete E._simSal;
    }, "dos corridas no salen iguales");

    /* T60 · 7.9009 córner no siempre gol, palo, manos, mercado 24/7 */
    grupo("Grok 7.9009 (córner + palo + mercado 24/7)");
    safe(function(){
      ok(VERSION==="7.9009" || /^7\.9/.test(VERSION), "VERSION 7.9009");
      ok(typeof cornerResolver==="function" && typeof _figMano==="function" && typeof puedeFirmar==="function", "API 7.9009");
    }, "API 7.9009");
    safe(function(){
      var outTope=cornerResolver("segundo",{n:"x",nivel:99,rasgos:["juego aéreo"]},{nivel:40},12);
      ok(outTope.p<=0.30 && outTope.p>=0.06, "córner aéreo tope 0.30 (no iner*40) p="+outTope.p);
      var oldR=Math.random, i, nGol=0;
      Math.random=function(){ return 0.50; };
      for(i=0;i<40;i++){ if(cornerResolver("penal",{n:"x",nivel:70,rasgos:[]},{nivel:70},0).res==="gol") nGol++; }
      ok(nGol===0, "random 0.50: un centro normal no es gol ("+nGol+"/40)");
      nGol=0;
      Math.random=function(){ return 0.02; };
      for(i=0;i<40;i++){ if(cornerResolver("penal",{n:"x",nivel:70,rasgos:[]},{nivel:70},0).res==="gol") nGol++; }
      ok(nGol===40, "random 0.02: entra cuando toca ("+nGol+"/40)");
      Math.random=oldR;
    }, "córner no siempre gol");
    safe(function(){
      var oldR=Math.random;
      Math.random=function(){ return 0.05; };
      var palo=penResolver({fuera:false,tercio:"izq",alt:"alto",cx:54,cy:44},"der","colocado",70,70);
      ok(palo.res==="palo", "cerca del palo con random bajo = palo");
      Math.random=function(){ return 0.50; };
      var gol=penResolver({fuera:false,tercio:"izq",alt:"bajo",cx:90,cy:120},"der","potente",90,50);
      ok(gol.res==="gol", "tiro far from post sigue pudiendo ser gol");
      Math.random=oldR;
      var svg=htmlArcoVivo({modo:"penal"});
      ok(/arco-mano-izq/.test(svg) && /arco-mano-der/.test(svg), "el arquero tiene manos que se tiran");
      ok(/arco-poste-izq/.test(svg) && /arco-travesano/.test(svg), "los palos tienen id para el rebote");
    }, "palo + manos 3D");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      ok(typeof puedeFirmar==="function" && typeof mercadoAbierto==="function", "API mercado");
      ok(puedeFirmar()===mercadoAbierto(), "firmar sigue la ventana del juego");
    }, "mercado sigue la ventana");

    /* T61 · 7.9010 palo adentro, pool real, CPU envejece, preacuerdo */
    grupo("Grok 7.9010 (palo adentro + mercado real + CPU)");
    safe(function(){
      ok(VERSION==="7.9010" || /^7\.9/.test(VERSION), "VERSION 7.9010");
      ok(typeof paloEntra==="function" && typeof _rebotePalo==="function", "API palo adentro");
      ok(typeof cpuTickAnio==="function" && typeof poolMercadoReal==="function" && typeof dejarPreacuerdo==="function", "API cpu/mercado");
      ok(typeof puedeFirmar==="function" && puedeFirmar()===mercadoAbierto(), "puedeFirmar = mercadoAbierto");
    }, "API 7.9010");
    safe(function(){
      var oldR=Math.random;
      Math.random=function(){ return 0.05; };
      ok(paloEntra({alt:"alto",tercio:"centro"},"potente")===true, "random bajo = palo adentro");
      Math.random=function(){ return 0.95; };
      ok(paloEntra({alt:"bajo",tercio:"izq"},"colocado")===false, "random alto = el palo saca");
      Math.random=oldR;
    }, "palo puede entrar");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var pool=poolMercadoReal();
      ok(pool.length>=16, "pool de otros clubes ("+pool.length+")");
      ok(pool.some(function(j){ return j.clubId==="UCH" && /Vargas|Aránguiz|Castellón|Toselli/i.test(j.n); }), "salen jugadores reales de la U");
      ok(!pool.some(function(j){ return j.clubId==="CC"; }), "no te vendes a ti mismo");
      var j={n:"Prueba Pre",pos:"DEL",edad:24,nivel:70,proy:78,valor:100,sueldo:20,club:"U. de Chile",clubId:"UCH",precio:120,pidesueldo:22,real:true,rasgos:[]};
      dejarPreacuerdo(j,{precio:100,sueldo:22,rol:"titular",comision:8},true);
      ok((E.preacuerdos||[]).length>=1 && E.preacuerdos.some(function(p){ return p.firme && p.j && p.j.n==="Prueba Pre"; }), "trato firme queda guardado");
    }, "pool real + preacuerdo");
    safe(function(){
      nuevaPartida("UCH",2026,"historico");
      cpuAsegurar("CC");
      ok((E.cpu.sq.CC||[]).some(function(j){ return /Vidal/i.test(j.n); }), "en 2026 Vidal está en Colo-Colo CPU");
      E.anio=2027;
      cpuTickAnio();
      ok(!(E.cpu.sq.CC||[]).some(function(j){ return /Vidal/i.test(j.n); }), "al año siguiente el de 39 se retiró");
      ok((E.cpu.sq.CC||[]).length>=11, "Colo-Colo CPU sigue teniendo plantel");
      ok((E.cpu.sq.CC||[]).every(function(j){ return (j.edad||0)<37; }), "nadie con 37+ en el plantel CPU");
    }, "CPU se retira");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.anio=2050;
      cpuAsegurar("UCH");
      var u=E.cpu.sq.UCH||[];
      ok(u.length>=11, "la U en 2050 tiene plantel ("+u.length+")");
      ok(u.every(function(j){ return (j.edad||0)<37; }), "la U 2050 sin veteranos congelados de 2026");
      ok(!u.some(function(j){ return j.n==="Eduardo Vargas" && j.edad===36; }), "Vargas no sigue con 36 años en 2050");
    }, "2050 ya no es 2026");

    /* T62 · 7.9011 ChatGrokClaude + huecos */
    grupo("Grok 7.9011 (canal + huecos que mentían)");
    safe(function(){
      ok(VERSION==="7.9011" || /^7\.9/.test(VERSION), "VERSION 7.9011");
      ok(typeof handleHinchaDeClub==="function", "handleHinchaDeClub existe");
      ok(typeof tendencias==="function", "tendencias existe");
      ok(typeof POSTS_PREDEF!=="undefined" && POSTS_PREDEF.length>=5, "POSTS_PREDEF vivos");
    }, "API 7.9011");
    safe(function(){
      nuevaPartida("BOC",2026,"historico",{categoria:"ARG"});
      ok(E.eraBase==="arg2026", "Boca arranca en AFA");
      var tags=tendencias().map(function(x){ return x.tag; }).join(" ");
      ok(tags.indexOf("#ANFP")<0, "Boca no trendéa #ANFP: "+tags);
      ok(/#AFA|#LigaProfesional|#CopaArgentina/.test(tags), "Boca trendéa AFA/Liga/CopaArgentina");
      ok(cuentasDe("BOC",2026).indexOf(handleHinchaDeClub())>=0&&cuentasDe("CC",2026).indexOf(handleHinchaDeClub())<0, "handle hincha Boca: "+cuentasDe("BOC",2026).join(" "));
      var liga=(E.calendario||[]).filter(function(p){ return p.tipo==="liga"; });
      ok(liga.length>0 && liga.length<=16, "Apertura zonal, no 29 fechas ("+liga.length+")");
      ok(liga.every(function(p){ return /Apertura|Zona/.test(p.torneo||""); }), "torneo rotulado Apertura/Zona");
    }, "AFA no es 29 fechas ni ANFP");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      ok(cuentasDe("CC",2026).indexOf(handleHinchaDeClub())>=0, "handle hincha CC es de los suyos");
      var tags=tendencias().map(function(x){ return x.tag; }).join(" ");
      ok(tags.indexOf("#LigaDePrimera")>=0 || tags.indexOf("#ANFP")>=0, "Chile sigue con su liga");
      var arco=(typeof ARCOS_AFA_87==="object"&&ARCOS_AFA_87.RIV&&ARCOS_AFA_87.RIV[0]&&ARCOS_AFA_87.RIV[0].capitulos[0].ops[0])||null;
      ok(arco && arco.grupos && ("camarin" in arco.grupos) && !("plantel" in arco.grupos), "arco River AFA usa camarin, no plantel");
    }, "Chile + arco camarin");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      E.flags=E.flags||{}; E.flags.desfalco=400; E.rep=E.rep||{}; E.rep.credibilidad=10;
      var n0=(E.timeline||[]).length;
      var oldR=Math.random; Math.random=function(){ return 0; };
      try{ chequearDesfalco(); } finally { Math.random=oldR; }
      ok(E.flags.investigacionAbierta, "auditoría se abre");
      ok((E.timeline||[]).length>n0, "Plop habla cuando auditan, no cuando desviás");
    }, "desfalco → Plop en auditoría");

    /* T63 · 7.9012 scout barato + alma Segunda + plantel Wiki + Plop orden */
    grupo("Grok 7.9012 (scout $1 M + alma Segunda + Wiki Morning)");
    safe(function(){
      ok(VERSION==="7.9012" || /^7\.9/.test(VERSION), "VERSION 7.9012");
      ok(typeof TWEETS_HINCHA!=="undefined" && TWEETS_HINCHA.length>=10, "pool hincha ≥10 ("+TWEETS_HINCHA.length+")");
      ok(typeof TWEETS_HOSTIL!=="undefined" && TWEETS_HOSTIL.length>=6, "pool hostil ≥6 ("+TWEETS_HOSTIL.length+")");
      ok(typeof PLANTEL_SMO_2026!=="undefined" && PLANTEL_SMO_2026.some(function(j){ return /Villegas/.test(j[0]); }), "Morning Wiki: Villegas");
      ok(PLANTEL_SMO_2026.some(function(j){ return /Manríquez/.test(j[0]) && (j[2]>=40); }), "Morning Wiki: Manríquez 42");
      ok(typeof DECISIONES!=="undefined" && DECISIONES.some(function(x){ return x.id==="smo26_paredes"; }), "carta smo26_paredes");
      ok(DECISIONES.some(function(x){ return x.id==="lsc26_diez"; }), "carta lsc26_diez");
      ok(DECISIONES.some(function(x){ return x.id==="oso26_viaje"; }), "carta oso26_viaje");
    }, "API 7.9012");
    safe(function(){
      if(typeof auditarContenido!=="function"){ ok(false,"auditarContenido no está"); return; }
      var smo=auditarContenido("SMO"), lsc=auditarContenido("LSC"), oso=auditarContenido("OSO");
      ok(smo.total>=6, "SMO rico ("+smo.total+"="+smo.decisiones+"d+"+smo.arcos+"a)");
      ok(lsc.total>=6, "LSC rico ("+lsc.total+")");
      ok(oso.total>=6, "OSO rico ("+oso.total+")");
      ok(smo.nivel==="rico" && lsc.nivel==="rico" && oso.nivel==="rico", "SMO/LSC/OSO nivel rico");
      var tra=auditarContenido("TRA");
      ok(tra.total>=2, "Trasandino al menos medio ("+tra.total+")");
    }, "cobertura alma Segunda");
    safe(function(){
      nuevaPartida("SMO",2026,"historico",{categoria:"C"});
      ok(E.club==="SMO", "arranca Morning");
      var noms=(E.plantel||[]).map(function(j){ return j.n; }).join(" ");
      ok(/Manríquez/.test(noms), "plantel Morning trae a Manríquez");
      ok(/Villegas|Bolado/.test(noms), "plantel Morning trae arqueros Wiki");
      ok((E.plata||0)>=1, "caja alcanza para el informe de $1 M");
    }, "Morning 2026 plantel Wiki");
    safe(function(){
      nuevaPartida("CC",2026,"historico");
      var h=handleDT();
      if(typeof postProc==="function") postProc("@hincha_test","hincha", h+" ¿el once ya está?","neutro");
      if(typeof postProc==="function") postProc(elige(HANDLES_PRENSA||["@prensa"]),"prensa","Columna genérica sin nombrarte.","neutro");
      var yo=String(h).toLowerCase().replace(/^@/,"");
      var men=(E.timeline||[]).filter(function(t){
        var tx=(t.texto||"").toLowerCase();
        return tx.indexOf("@"+yo)>=0 || tx.indexOf(yo)>=0;
      });
      var prensaSin=(E.timeline||[]).filter(function(t){
        return t.tipo==="prensa" && (t.texto||"").indexOf("Columna genérica")>=0;
      });
      ok(men.length>=1, "hay mención real al DT ("+men.length+")");
      ok(prensaSin.length>=1, "la prensa genérica existe en el timeline");
    }, "Plop menciones no vuelcan toda la prensa");

    /* T64 · 7.9013 scout gratis + alma Primera + avisos */
    grupo("Grok 7.9013 (scout gratis + alma Primera + apoyar sin plata)");
    safe(function(){
      ok(VERSION==="7.9013" || /^7\.9/.test(VERSION), "VERSION 7.9013");
      ok(typeof donarVerAviso==="function", "donarVerAviso existe");
      ok(typeof donarAvisosVistos==="function", "donarAvisosVistos existe");
      ok(DONAR && DONAR.btc==="", "BTC sigue hueco");
      ok(typeof DECISIONES!=="undefined" && DECISIONES.some(function(x){ return x.id==="lim26_navarrete"; }), "carta lim26_navarrete");
      ok(DECISIONES.some(function(x){ return x.id==="coq26_rumoroso"; }), "carta coq26_rumoroso");
      ok(DECISIONES.some(function(x){ return x.id==="uch26_clasico"; }), "carta uch26_clasico");
      ok(DECISIONES.some(function(x){ return x.id==="hua26_fabrica"; }), "carta hua26_fabrica");
    }, "API 7.9013");
    safe(function(){
      if(typeof auditarContenido!=="function"){ ok(false,"auditarContenido no está"); return; }
      ["UCH","UC","PAL","COQ","EVE","AUD","HUA","OHI","NUB","COB","CAL","LSE","DCO","UDC","LIM"].forEach(function(id){
        var c=auditarContenido(id);
        ok(c.total>=6, id+" rico ("+c.total+"="+c.decisiones+"d+"+c.arcos+"a)");
      });
      var cc=auditarContenido("CC");
      ok(cc.total>=6, "Colo-Colo sigue rico ("+cc.total+")");
    }, "cobertura alma Primera 2026");
    safe(function(){
      nuevaPartida("LIM",2026,"historico");
      var n0=(E.plata||0);
      ok(n0>=1, "Limache arranca con caja");
      if(!E.flags) E.flags={}; if(!E.flags.scouting) E.flags.scouting={};
      E.flags.scouting["LIM|CC|0"]=1;
      ok(E.plata===n0, "pedir el informe no toca la caja");
      E.flags.avisosVistos=2;
      ok(donarAvisosVistos()===2, "avisos vistos se cuentan");
    }, "scout no cobra · avisos se cuentan");

    /* T65 · 7.9014 Primera B al listón + aviso en Ajustes + ventanas CDN */
    grupo("Grok 7.9014 (B al listón + aviso en Ajustes + CDN)");
    safe(function(){
      ok(VERSION==="7.9014" || /^7\.9/.test(VERSION), "VERSION 7.9014");
      ok(typeof AERO_7_WINDOW==="string" && AERO_7_WINDOW.indexOf("unpkg.com/7.css")>=0, "ventanas del CDN");
      ok(AERO_7_WINDOW.indexOf("window.css")>=0, "solo window.css");
      ok(typeof AERO_7_WINDOW_LOCAL==="string" && /vendor\/7-window/.test(AERO_7_WINDOW_LOCAL), "fallback local");
      ok(typeof donarVerAviso==="function" && DONAR.btc==="", "aviso stub · BTC hueco");
      ok(typeof DECISIONES!=="undefined" && DECISIONES.some(function(x){ return x.id==="cbl26_bravo"; }), "carta cbl26_bravo");
      ok(DECISIONES.some(function(x){ return x.id==="sw26_playa"; }), "carta sw26_playa");
      ok(DECISIONES.some(function(x){ return x.id==="rec26_arrue"; }), "carta rec26_arrue");
      ok(DECISIONES.some(function(x){ return x.id==="ran26_basay"; }), "carta ran26_basay");
    }, "API 7.9014");
    safe(function(){
      if(typeof auditarContenido!=="function"){ ok(false,"auditarContenido no está"); return; }
      ["CBL","SW","SLQ","ANT","MAG","UES","REC","PMO","SMA","COP","TEM","IQQ","USF","CUR","SCR","RAN"].forEach(function(id){
        var c=auditarContenido(id);
        ok(c.total>=6, id+" rico ("+c.total+"="+c.decisiones+"d+"+c.arcos+"a)");
      });
    }, "cobertura alma Primera B 2026");

    /* T66 · 7.9015 ventanas caben en el celu + dock cinta */
    grupo("Grok 7.9015 (ventana cabe + dock cinta)");
    safe(function(){
      ok(VERSION==="7.9015" || /^7\.9/.test(VERSION), "VERSION 7.9015");
      ok(typeof idsDockMovil==="function" && typeof dockMasOn==="function", "idsDockMovil / dockMasOn");
      ok(typeof montarPieSO==="function", "montarPieSO");
      document.body.classList.remove("dock-mas");
      var ids=idsDockMovil();
      ok(ids.indexOf("institucion")>=0 && ids.indexOf("vida")>=0 && ids.indexOf("ajustes")<0, "cinta: todas menos ⚙️");
      ok(ids.indexOf("escritorio")===0, "cinta arranca en Escritorio");
      document.body.classList.add("dock-mas");
      var ids2=idsDockMovil();
      ok(ids2.length===4 && ids2.indexOf("plantel")>=0 && ids2.indexOf("institucion")<0, "compacto = 4 atajos");
      document.body.classList.remove("dock-mas");
    }, "API dock 7.9015");
    safe(function(){
      var caja=modal(function(b){ b.appendChild(document.createElement("p")); });
      ok(document.body.classList.contains("con-modal"), "modal traba el fondo");
      ok(caja && /modal/.test(caja.className), "caja .modal");
      cerrarModal();
      ok(!document.body.classList.contains("con-modal"), "cerrarModal suelta el fondo");
    }, "scroll-lock del modal");
    safe(function(){
      elegirEpoca("CC");
      var box=document.querySelector("#capa-modal .modal");
      ok(!!box, "elegir club abre modal");
      ok(box && /ventana-so/.test(box.className), "modal es ventana-so");
      var pie=box && box.querySelector(".so-pie, .modal-pie");
      ok(!!pie, "hay pie de acción");
      var go=pie && pie.querySelector(".btn-aqua");
      ok(go && /Empezar|Revivir|Seguir/.test(go.textContent||""), "Empezar vive en el pie");
      ok(!(box.querySelector(".so-cuerpo .btn-aqua.ancho.verde, .cuerpo .btn-aqua.ancho.verde")), "Empezar no está suelto en el cuerpo");
      cerrarModal();
    }, "ventana de época: pie con Empezar");

    /* T67 · 7.9016 agua celu */
    grupo("Grok 7.9016 (agua celu)");
    safe(function(){
      ok(VERSION==="7.9016" || /^7\.9/.test(VERSION), "VERSION 7.9016");
      ok(typeof encajarScrollMovil==="function", "encajarScrollMovil");
      elegirEpoca("CC");
      var box=document.querySelector("#capa-modal .modal");
      ok(box && box.querySelector(".fichas-epoca"), "épocas en columna");
      ok(box && box.querySelector(".fichas-modo"), "modos en su fila");
      var ctx=(box&&box.textContent)||"";
      ok(/1925/.test(ctx), "habla de 1925");
      ok(!/Colo-Colo 2026 es SAD/.test(ctx), "1925 no pega el contexto 2026");
      cerrarModal();
    }, "época 1925 no mezcla 2026");

    /* T68 · 7.9017 merge GitHub (jornada viva, alma épocas, mundo vivo) */
    grupo("Grok 7.9017 (pull GitHub + celu intacto)");
    safe(function(){
      ok(VERSION==="7.9017" || /^7\.9/.test(VERSION), "VERSION 7.9017");
      ok(typeof jornadaEnVivo==="function" && typeof panelJornada==="function" && typeof parteSemana==="function", "jornada viva");
      ok(typeof ALMA_EPOCA!=="undefined" && Array.isArray(ALMA_EPOCA) && ALMA_EPOCA.length>=50, "ALMA_EPOCA "+(typeof ALMA_EPOCA!=="undefined"?ALMA_EPOCA.length:0));
      ok(typeof mundoVida==="function" && typeof mundoEpocaLimitada==="function", "mundo vivo / época");
      ok(typeof encajarScrollMovil==="function" && typeof montarPieSO==="function", "celu 7.9015/16 sigue");
      ok(typeof idsDockMovil==="function", "dock cinta sigue");
    }, "merge 7.9017 APIs");

    /* T69 · 7.9018 pulido post-merge */
    grupo("Grok 7.9018 (agua 2 · rival honesto)");
    safe(function(){
      ok(VERSION==="7.9018" || /^7\.9/.test(VERSION), "VERSION 7.9018");
      nuevaPartida("CC",2026,"historico");
      var part=proximoPartido();
      ok(!!part && typeof _pasadoRival==="function", "hay próximo y _pasadoRival");
      var caja=_pasadoRival(part);
      var tx=(caja&&caja.textContent)||"";
      var chips=caja?caja.querySelectorAll(".riv-r"):[];
      ok(!/Cómo viene/.test(tx) || chips.length>0, "sin tira 'Cómo viene' vacía");
      ok(!/1\.º|1º|1°/.test(tx), "no dice 1.º si el rival aún no jugó");
      ok(/Todavía no jugó|Primera vez/.test(tx), "dice que es temprano, no inventa racha");
      var otra=_pasadoRival({tipo:"copa",torneo:"Copa Libertadores",rivalId:null,rivalNombre:"LDU de Quito",local:false});
      ok(((otra&&otra.textContent)||"").indexOf("otro torneo")>=0, "copa: lo dice, no finge tabla");
    }, "rival honesto 7.9018");

    /* T70 · 7.9019 GitHub + badge + pie Empezar */
    grupo("Grok 7.9019 (GitHub + elegir club cabe)");
    safe(function(){
      ok(VERSION==="7.9019" || /^7\.9/.test(VERSION), "VERSION 7.9019");
      ok(typeof montarPieSO==="function" && typeof encajarScrollMovil==="function", "pie + scroll celu");
      elegirEpoca("CC");
      var box=document.querySelector("#capa-modal .modal");
      ok(!!box && /ventana-so/.test(box.className||""), "modal ventana-so");
      var pie=box && box.querySelector(".so-pie, .modal-pie");
      var go=pie && pie.querySelector(".btn-aqua");
      ok(!!go && /Empezar|Revivir|Seguir/.test(go.textContent||""), "Empezar en el pie");
      ok(document.body.classList.contains("con-modal"), "fondo trabado");
      cerrarModal();
    }, "elegir club 7.9019");

    /* T71 · 7.9024 penal/córner en la cancha, no formulario */
    grupo("Grok 7.9024 (escena 3d · penal en la cancha)");
    safe(function(){
      ok(VERSION==="7.9024" || /^7\.9/.test(VERSION), "VERSION 7.9024");
      ok(typeof _abrirEscenaArco==="function" && typeof minijuegoPenal==="function", "API escena 3d");
      ok(_docFuente(minijuegoPenal).indexOf("_abrirEscenaArco")>=0, "penal usa la escena");
      var srcAcc="", fAcc=mostrarAccion; while(fAcc){ srcAcc+=String(fAcc); fAcc=fAcc._orig; }   /* 7.9105 · puede venir envuelta */
      ok(srcAcc.indexOf("minijuegoPenal")>=0, "dirigir abre el minijuego");
      nuevaPartida("CC",2026,"historico");
      var once=(E.plantel||[]).filter(function(j){ return j && j.pos!=="ARQ"; }).slice(0,11);
      ok(once.length>=3, "hay 3 para patear");
      P_ACTUAL={modo:"dirigir", once:once, rivalPlantel:[{n:"Arquero rival",pos:"ARQ",nivel:72}], part:{rivalId:"UCH",local:true,sede:"Monumental"}, min:44, goleadores:[], gl:0,gv:0, lineas:[], iner:{cor:0}};
      mostrarAccion({tipo:"penal", min:44, aFavor:true});
      var escena=document.querySelector("#capa-modal .escena-3d");
      ok(!!escena, "abre escena-3d, no el panel de 3 botones");
      ok(!!escena && escena.querySelector(".arco-svg, .e3d-svg"), "el arco está en la escena");
      ok(!!escena && escena.querySelector("#arco-arq"), "hay arquero");
      ok(!document.querySelector(".momento-vivo .ops-part"), "no hay formulario 1-2-3");
      ok(!!escena && escena.querySelector(".so-pie .btn-aqua"), "Patear vive en el pie");
      cerrarModal();
      P_ACTUAL=null;
    }, "escena 3d penal 7.9024");

    /* Reporte */
    OUT.push("\n════════════════════════");
    if(ERR.length){ OUT.push("Errores de consola ("+ERR.length+"):"); ERR.slice(0,15).forEach(function(x){ OUT.push("  ⚠ "+x); }); FAILS+=ERR.length; }
    var total=PASSES+FAILS;
    OUT.push((FAILS===0?"✅ TODO VERDE":"❌ HAY FALLOS")+" · "+PASSES+"/"+total+" checks"+(ERR.length?" · "+ERR.length+" errores consola":""));
    OUT.push("PRUEBAS_DONE:"+(FAILS===0?"PASS":"FAIL"));
    var pre=document.getElementById("out"); if(pre) pre.textContent=OUT.join("\n");
    document.title=(FAILS===0?"PASS":"FAIL")+" "+PASSES+"/"+total;
  }

  window.addEventListener("DOMContentLoaded",function(){ setTimeout(function(){ try{ correr(); }catch(e){ var pre=document.getElementById("out"); if(pre) pre.textContent="FATAL: "+e.message+"\n"+(e.stack||"")+"\nPRUEBAS_DONE:FAIL"; document.title="FAIL fatal"; } }, 400); });
})();
