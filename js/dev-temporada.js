"use strict";
/* ============================================================
   FUTBOLINI · dev-temporada.js — 7.9157
   Modo desarrollador ▸ 📅 Temporada: editar un campeonato desde el celular, sin tocar archivos.
   Arriba, tres formularios cortos (fichaje, técnico, ascenso) que escriben la línea por ti; abajo, el texto entero.
   «Usar» lo guarda en este aparato y se puede jugar al tiro; «Bajar .js» entrega el archivo para el repo.
   Y los chequeos del doctor: temporadas que se leen, fixture completo, fechas sin choques, 2026 intacto.
   ============================================================ */
let _dtAnio=0, _dtTexto=null, _dtForma="fichaje";
function _dtBorrador(anio){ return "futbolini_borrador_temporada_"+anio; }
/* mete una línea al final de su [SECCIÓN] (la crea si no está). Lo usan los formularios y las pruebas. */
function temporadaAgregarLinea(texto,seccion,linea){
  const L=String(texto||"").split("\n"), es=x=>{ const m=x.match(/^\s*\[(.+?)\]/); return m?_tempNorm(m[1]):null; }, k=_tempNorm(seccion);
  let i=L.findIndex(x=>es(x)===k);
  if(i<0) return L.join("\n").replace(/\s*$/,"")+"\n\n["+seccion+"]\n"+linea+"\n";
  let fin=i+1, j=i+1; for(;j<L.length&&!es(L[j]);j++) if(L[j].trim()) fin=j+1;
  L.splice(fin,0,linea); return L.join("\n");
}
function devPintarTemporada(cont){
  const TT=temporadasDisponibles(); if(!_dtAnio||TT.indexOf(_dtAnio)<0) _dtAnio=TT[TT.length-1]||0;
  const pinta=()=>{ cont.innerHTML=""; devPintarTemporada(cont); };
  const fila=el("div","fichas dev-tabs");
  TT.forEach(a=>{ const b=el("button","ficha",String(a)); b.setAttribute("aria-pressed",a===_dtAnio?"true":"false"); b.onclick=()=>{ _dtAnio=a; _dtTexto=null; pinta(); }; fila.appendChild(b); });
  const sig=(TT[TT.length-1]||2026)+1, nb=el("button","ficha","➕ "+sig);
  nb.onclick=()=>{ if(temporadaGuardar(sig,temporadaMolde(sig))){ _dtAnio=sig; _dtTexto=null; pinta(); } else aviso("Este navegador no deja guardar"); };
  fila.appendChild(nb); cont.appendChild(fila);
  if(!_dtAnio) return;
  const anio=_dtAnio;
  if(_dtTexto==null){ try{ _dtTexto=localStorage.getItem(_dtBorrador(anio)); }catch(e){} if(_dtTexto==null) _dtTexto=temporadaTexto(anio); }
  const ta=el("textarea","dev-ta dt-texto"); ta.value=_dtTexto; ta.spellcheck=false; ta.rows=16; ta.setAttribute("aria-label","Texto de la temporada "+anio);
  const res=el("div","dt-res"), leer=()=>leerTemporada(anio,ta.value);
  const irA=n=>{ const L=ta.value.split("\n"); let p=0; for(let i=0;i<n-1;i++) p+=L[i].length+1; ta.focus(); ta.setSelectionRange(p,p+(L[n-1]||"").length); ta.scrollTop=Math.max(0,(n-4)*(ta.scrollHeight/Math.max(1,L.length))); };
  let T=null, bUsar=null;
  const revisar=()=>{
    _dtTexto=ta.value; try{ if(_dtTexto!==temporadaTexto(anio)) localStorage.setItem(_dtBorrador(anio),_dtTexto); else localStorage.removeItem(_dtBorrador(anio)); }catch(e){}
    T=leer(); plantelesTemporada(T); res.innerHTML="";
    const v=el("p","mini"); v.textContent=T.errores.length?("❌ "+T.errores.length+" cosa(s) por corregir"):("✅ Se lee bien: "+T.lineas+" líneas"); v.className="dt-veredicto "+(T.errores.length?"mal":"bien"); res.appendChild(v);
    T.errores.concat(T.avisos).slice(0,30).forEach((x,i)=>{ const b=el("button","dt-linea"+(i<T.errores.length?" mal":"")); b.type="button"; b.textContent=(x.linea?"Línea "+x.linea+": ":"")+x.t; if(x.linea) b.onclick=()=>irA(x.linea); res.appendChild(b); });
    if(!T.errores.length) resumenTemporada(T).forEach(x=>{ const p=el("p","mini"); p.textContent=x; res.appendChild(p); });
    if(bUsar) bUsar.disabled=!!T.errores.length||_dtTexto===temporadaTexto(anio);
  };
  /* formularios: escriben la línea por ti */
  const fr=el("div","dt-forma"), tipos=[["fichaje","Fichaje"],["tecnico","Técnico"],["ascenso","Sube o baja"]], fb=el("div","fichas");
  tipos.forEach(t=>{ const b=el("button","ficha",t[1]); b.setAttribute("aria-pressed",_dtForma===t[0]?"true":"false"); b.onclick=()=>{ _dtForma=t[0]; _dtTexto=ta.value; pinta(); }; fb.appendChild(b); });
  fr.appendChild(fb);
  const base=temporadaDe(anio)||leer(), clubes=[]; TEMP_DIVS.forEach(d=>base.div[d].forEach(id=>clubes.push([nombreDeClubTemp(id),nombreDeClubTemp(id)])));
  clubes.sort((a,b)=>a[0].localeCompare(b[0],"es"));
  const campo=(ph,num)=>{ const i=el("input","dev-in"); i.placeholder=ph; i.setAttribute("aria-label",ph); if(num){ i.type="number"; i.inputMode="numeric"; } fr.appendChild(i); return i; };
  const lista=(ph,ops)=>{ const s=el("select","dev-select"); s.setAttribute("aria-label",ph); const o0=el("option"); o0.value=""; o0.textContent=ph; s.appendChild(o0); ops.forEach(o=>{ const x=el("option"); x.value=o[0]; x.textContent=o[1]; s.appendChild(x); }); fr.appendChild(s); return s; };
  const mete=(sec,l)=>{ ta.value=temporadaAgregarLinea(ta.value,sec,l); revisar(); aviso("Agregado: "+l); };
  const boton=fn=>{ const b=el("button","btn-aqua ancho","➕ Agregar"); b.type="button"; b.onclick=fn; fr.appendChild(b); };
  if(_dtForma==="fichaje"){
    const n=campo("Nombre del jugador"), de=lista("¿De dónde viene?",[["afuera","De otro país o libre"]].concat(clubes)), a=lista("¿A dónde va?",[["afuera","Se va del fútbol chileno"],["retiro","Se retira"]].concat(clubes));
    const po=lista("Puesto (si viene de afuera)",[["ARQ","Arquero"],["DEF","Defensa"],["VOL","Volante"],["DEL","Delantero"]]), ed=campo("Edad (si viene de afuera)",true), nv=campo("Nivel de 40 a 95 (si lo sabes)",true);
    boton(()=>{ if(!n.value.trim()||!de.value||!a.value) return aviso("Falta el nombre, de dónde viene o a dónde va"); if(de.value==="afuera"&&!po.value) return aviso("Si viene de afuera, elige el puesto");
      mete("FICHAJES",n.value.trim()+": "+de.value+" -> "+a.value+(de.value==="afuera"?" | "+po.value:"")+(ed.value?" | "+ed.value+" años":"")+(nv.value?" | nivel "+nv.value:"")); n.value=""; });
  } else if(_dtForma==="tecnico"){
    const c=lista("Club",clubes), n=campo("Nombre del técnico"); boton(()=>{ if(!c.value||!n.value.trim()) return aviso("Falta el club o el nombre"); mete("TECNICOS",c.value+": "+n.value.trim()); n.value=""; });
  } else {
    const c=lista("Club",clubes), D=[["Primera","Primera"],["B","Primera B"],["Segunda norte","Segunda, zona norte"],["Segunda sur","Segunda, zona sur"],["afuera","Fuera del fútbol profesional"]], a=lista("¿Dónde juega ahora?",D);
    boton(()=>{ if(!c.value||!a.value) return aviso("Falta el club o la división"); const T1=leer(), r=tempClub(c.value,T1.nuevos), d=r.id&&TEMP_DIVS.find(x=>T1.div[x].indexOf(r.id)>=0); if(d==null) return aviso("Ese club ya está afuera");
      mete("ASCENSOS",c.value+": "+({2026:"Primera","2026b":"B","2026c":"Segunda"})[d]+" -> "+a.value); });
  }
  cont.appendChild(fr); cont.appendChild(ta); cont.appendChild(res);
  const bar=el("div","dt-botones"), bt=(t,cls,fn)=>{ const b=el("button","btn-aqua"+(cls?" "+cls:""),t); b.type="button"; b.onclick=fn; bar.appendChild(b); return b; };
  bUsar=bt("Usar en mi juego","verde",()=>{ revisar(); if(T.errores.length) return; if(temporadaGuardar(anio,ta.value)){ try{ localStorage.removeItem(_dtBorrador(anio)); }catch(e){} aviso("Listo: ya puedes partir una carrera en "+anio); pinta(); } else aviso("Este navegador no deja guardar"); });
  bt("Copiar","",()=>{ if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(()=>aviso("Copiado"),()=>{ ta.select(); aviso("Selecciónalo y cópialo a mano"); }); else { ta.select(); aviso("Selecciónalo y cópialo a mano"); } });
  bt("Bajar .js","",()=>{ const u=URL.createObjectURL(new Blob([temporadaArchivo(anio,ta.value)],{type:"text/javascript"})), x=el("a"); x.href=u; x.download="temporada-"+anio+".js"; x.click(); setTimeout(()=>URL.revokeObjectURL(u),2000); });
  if(temporadaPropia(anio)||_dtTexto!==temporadaTexto(anio)) bt(_tempTextos[anio]?"Volver a la original":"Borrar esta temporada","gris",()=>{ if(!confirm("¿Borrar tus cambios de "+anio+"? No se puede deshacer.")) return; try{ localStorage.removeItem(_dtBorrador(anio)); }catch(e){} temporadaGuardar(anio,null); _dtTexto=null; pinta(); });
  cont.appendChild(bar);
  let t=0; ta.oninput=()=>{ clearTimeout(t); t=setTimeout(revisar,400); }; revisar();
}

/* ---------- doctor ---------- */
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"temporadas_escritas", area:"contenido", n:"Cada temporada escrita (js/temporada-AAAA.js) se lee sin errores y arma sus tres divisiones",
    arreglo:"node scripts/temporada.js dice la línea. Formato: arriba de js/temporadas.js.",
    fn:function(){
      const f=[], L=temporadasDisponibles(); if(!L.length) return _dmal("no hay ninguna temporada escrita después de 2026");
      L.forEach(a=>{ const T=temporadaDe(a); if(!T) return f.push(a+": vacía"); plantelesTemporada(T);
        T.errores.forEach(x=>f.push(a+(x.linea?" línea "+x.linea:"")+": "+x.t)); T.avisos.filter(x=>/no está en el plantel/.test(x.t)).forEach(x=>f.push(a+" línea "+x.linea+": "+x.t)); if(!T.fuentes.length&&!temporadaPropia(a)) f.push(a+": sin [FUENTES]");
        T.div[2026].concat(T.div["2026b"],T.div["2026c"]).forEach(id=>{ if(!CLUB_INFO_2026[id]||!CLUB_INFO_2026[id].n) f.push(a+": "+id+" no tiene ficha"); });
        [2026,"2026b"].forEach(d=>{ const F=fixtureTemporada(T,d), v={}, n=T.div[d].length; F.forEach((r,i)=>{ if(new Set([].concat.apply([],r)).size!==n) f.push(a+" "+TEMP_NOMBRE_DIV[d]+": en la fecha "+(i+1)+" alguien no juega o juega dos veces"); r.forEach(p=>{ v[p.join("-")]=(v[p.join("-")]||0)+1; }); });
          if(F.length!==2*(n-1)||Object.keys(v).length!==n*(n-1)) f.push(a+" "+TEMP_NOMBRE_DIV[d]+": el fixture tiene "+F.length+" fechas y "+Object.keys(v).length+" cruces distintos (van "+(2*(n-1))+" y "+(n*(n-1))+")");
          const u=T.partidos[d]&&T.partidos[d][1]; (u||[]).forEach(p=>{ if(!F[0].some(x=>x[0]===p[0]&&x[1]===p[1])) f.push(a+": la fecha 1 no respeta "+p.join("-")); }); }); });
      return f.length?_dmal(f.length+" problema(s) en las temporadas escritas",f):_dok(L.map(a=>a+": "+temporadaDe(a).lineas+" líneas").join(" · ")+", sin errores");
    }});
  devDoctorRegistrar({id:"temporada_se_devuelve", area:"motor", n:"Jugar una temporada escrita no deja los datos de 2026 cambiados",
    arreglo:"js/temporadas.js temporadaPoner(): todo lo que cambia se anota en _tempAntes y se devuelve; js/data-liga.js activarLiga() la llama.",
    fn:function(){
      const a=temporadasDisponibles()[0], T=a&&temporadaDe(a); if(!T) return _dok("sin temporadas escritas");
      const antes=TEMP_ACT, foto=()=>JSON.stringify([Object.keys(CLUB_INFO_2026).map(k=>k+CLUB_INFO_2026[k].dt),_tempClubes().map(c=>c.id+c.fuerza),Object.keys(PLANTELES_REALES).filter(k=>PLANTELES_REALES[k][a]).length]), f=[];
      try{ temporadaPoner(null); const f0=foto(); temporadaPoner(T); const f1=foto(), dt=Object.keys(T.dt).filter(id=>CLUB_INFO_2026[id].dt!==T.dt[id]); temporadaPoner(null);
        if(f1===f0) f.push("poner "+a+" no cambia nada"); if(dt.length) f.push("no quedó el técnico escrito de "+dt.join(", ")); if(foto()!==f0) f.push("al salir de "+a+" quedaron técnicos, fuerzas o planteles cambiados en 2026"); }
      finally{ temporadaPoner(antes); }
      return f.length?_dmal(f[0],f):_dok(a+" se pone y se saca limpio");
    }});
  devDoctorRegistrar({id:"calendario_sin_choques", area:"motor", n:"Nadie juega dos partidos el mismo día ni al día siguiente, y la liga no parte en abril",
    arreglo:"js/calendario-real.js acomodarCalendario() y js/temporadas.js fechasLiga().",
    fn:function(){
      const f=[], sE=E, act=TEMP_ACT;
      const CASOS=[["CC",2026,2026],["UC",2026,2026],["SW",2026,"2026b"],["CC",2028,2026],["SW",2028,"2026b"]]; temporadasDisponibles().forEach(a=>{ const T=temporadaDe(a); if(T) CASOS.push([T.div[2026][0],a,2026,T],[T.div["2026b"][0],a,"2026b",T]); });
      try{ CASOS.forEach(k=>{ const T=k[3]||null;
          E={club:k[0],anio:k[1],eraBase:k[2],flags:{},copas:null,tempBase:T?T.anio:null,ligaMod:T?_tempCopia(T.div):null,zonaSeg:T?Object.assign({},T.zonas):null};
          activarLiga(k[2]); const cal=construirCalendario(k[0],k[1],true), L=cal.filter(p=>p.tipo==="liga"), nom=k[0]+" "+k[1];
          const ch=choquesCalendario(cal,k[1],2); if(ch.length) f.push(nom+": "+ch.length+" partido(s) pegados, por ejemplo "+ch[0].map(p=>(p.torneo||"liga")+" "+p.f.d+"/"+p.f.m).join(" y "));
          if(L.length!==30) f.push(nom+": "+L.length+" fechas de liga (son 30)"); else if(L[0].f.m>3) f.push(nom+": la liga parte el "+L[0].f.d+"/"+L[0].f.m+" (en Chile parte entre enero y marzo)"); }); }
      catch(e){ f.push("se cayó: "+e.message); }
      finally{ E=sE; if(E) activarLiga(E.eraBase); else temporadaPoner(act); }
      if(sE&&sE.calendario&&(sE.anio||0)>=2010){ const ch=choquesCalendario(sE.calendario.slice(sE.idx||0),sE.anio,1); if(ch.length) f.push("tu partida: "+ch.length+" día(s) con dos partidos"); }
      return f.length?_dmal(f.length+" problema(s) de fechas",f):_dok(CASOS.length+" calendarios armados: ningún partido pegado a otro y la liga parte cuando corresponde");
    }});
  devDoctorRegistrar({id:"fixture_b_2026", area:"contenido", n:"La Primera B 2026 usa sus 240 cruces reales",
    arreglo:"js/temporadas.js FIXTURE_B_2026 (ficha del torneo).",
    fn:function(){
      const v={}, ids=LIGA_B_2026.map(c=>c.id), f=[]; FIXTURE_B_2026.forEach((r,i)=>{ if(new Set([].concat.apply([],r)).size!==16) f.push("fecha "+(i+1)+" incompleta"); r.forEach(p=>{ v[p.join("-")]=1; p.forEach(x=>{ if(ids.indexOf(x)<0) f.push("fecha "+(i+1)+": "+x+" no es de la B"); }); }); });
      if(FIXTURE_B_2026.length!==30||Object.keys(v).length!==240) f.push(FIXTURE_B_2026.length+" fechas y "+Object.keys(v).length+" cruces");
      const act=TEMP_ACT, F=(function(){ try{ TEMP_ACT=null; return fixtureDeLiga(LIGA_B_2026,"2026b",2026); } finally{ TEMP_ACT=act; } })(); if(JSON.stringify(F[0])!==JSON.stringify(FIXTURE_B_2026[0])) f.push("el juego no lo está usando");
      return f.length?_dmal(f[0],f):_dok("30 fechas, 240 cruces, y el juego los usa");
    }});
  devDoctorRegistrar({id:"dia_cero", area:"interfaz", n:"El primer día no te retan por una tabla que todavía no existe",
    arreglo:"js/carrera.js progresoObjetivo() (posición) · js/historia-carrera.js panelEraEnClub() (mejor campaña) · js/ui.js bloqueRivalPasado (rival de copa).",
    fn:function(){
      if(!E||!E.temporada) return _dok("sin partida");
      const f=[], tmp=E.temporada, m={tipo:"pos",meta:1,t:"Salir campeón"};
      try{ E.temporada=Object.assign({},tmp,{pj:0}); const p=progresoObjetivo(m); if(p.estado!=="encamino"||/Vas /.test(p.txt)) f.push("con 0 partidos la meta de posición sale «"+p.estado+"» ("+p.txt+")");
        const g=progresoObjetivo({tipo:"grupo",grupo:"sponsors",meta:999,t:"x"}); if(g.estado==="riesgo") f.push("con 0 partidos la meta de un grupo ya sale en riesgo ("+g.txt+")");
        if(typeof panelEraEnClub==="function"&&/Mejor campaña/.test(panelEraEnClub().textContent)&&!(E.archivo&&(E.archivo.temps||[]).some(t=>t.club===E.club))) f.push("con 0 partidos ya hay «Mejor campaña»");
        E.temporada=Object.assign({},tmp,{pj:12}); const u=E.tabla&&progresoObjetivo({tipo:"pos",meta:-3,t:"imposible"}); if(u&&u.estado!=="riesgo") f.push("con 12 partidos una meta imposible no avisa"); }
      finally{ E.temporada=tmp; }
      return f.length?_dmal(f[0],f):_dok("sin partidos no hay «meta en riesgo» ni «mejor campaña»; desde la quinta fecha sí avisa");
    }});
  devDoctorRegistrar({id:"propias_siguen", area:"contenido", n:"Desde el segundo año cada club sigue teniendo decisiones suyas, y ninguna habla de algo que ya pasó",
    arreglo:"js/motor.js decisionVigente() y textoVigente(). A un club sin nada propio se le escribe (molde: js/data-nuevos-2027.js).",
    fn:function(){
      const sE=E, act=TEMP_ACT, f=[], a=temporadasDisponibles()[0], T=a&&temporadaDe(a); if(!T) return _dok("sin temporadas escritas"); let n=0, tot=0;
      try{ [2026,"2026b","2026c"].forEach(d=>{ T.div[d].forEach(id=>{ E={club:id,anio:a,eraBase:d,flags:{},decHechas:{},decPend:[],tempBase:a,ligaMod:_tempCopia(T.div),zonaSeg:Object.assign({},T.zonas)}; activarLiga(d); E.dt=(CLUB_INFO_2026[id]||{}).dt||"";
          const L=DECISIONES.filter(x=>x.club===id&&decisionVigente(x,a)); n++; tot+=L.length; if(L.length<2) f.push((CLUB_INFO_2026[id]||{}).n+" ("+id+"): "+L.length+" decisión(es) suyas en "+a);
          L.filter(x=>x.anio<a&&/\b20[0-2]\d\b/.test(textoDecision(x))).forEach(x=>f.push(x.id+" habla de un año que ya pasó")); }); }); }
      catch(e){ f.push("se cayó: "+e.message); }
      finally{ E=sE; if(E) activarLiga(E.eraBase); else temporadaPoner(act); }
      return f.length?_dmal(f.length+" club(es) o texto(s) por ver",f):_dok(n+" clubes en "+a+", "+(tot/n).toFixed(1)+" decisiones propias cada uno");
    }});
  devDoctorRegistrar({id:"temporada_editor", area:"interfaz", n:"El editor de temporadas escribe la línea en su sección y avisa el error con su línea",
    arreglo:"js/dev-temporada.js temporadaAgregarLinea() y devPintarTemporada().",
    fn:function(){
      const f=[], a=temporadasDisponibles()[0]; if(!a) return _dok("sin temporadas escritas");
      let t=temporadaAgregarLinea(temporadaTexto(a),"TECNICOS","Coquimbo Unido: Prueba Doctor"); let T=leerTemporada(a,t); if(T.dt.COQ!=="Prueba Doctor"||T.errores.length) f.push("la línea del técnico no quedó en su sección");
      t=temporadaAgregarLinea("[ASCENSOS]\n","FUERZA","Cobreloa: 66"); if(!/\[FUERZA\]\nCobreloa: 66/.test(t)) f.push("no creó la sección que faltaba");
      T=leerTemporada(a,temporadaTexto(a)+"\n[TECNICOS]\nColo Colito: Nadie"); const n=(temporadaTexto(a)+"\n[TECNICOS]\nColo Colito: Nadie").split("\n").length; if(!T.errores.some(x=>x.linea===n&&/Colo Colito/.test(x.t))) f.push("un club mal escrito no se avisa con su línea");
      const m=temporadaMolde(a+1), M=leerTemporada(a+1,m); if(M.errores.length) f.push("el molde de un año nuevo trae errores: "+M.errores[0].t);
      return f.length?_dmal(f[0],f):_dok("formularios, errores con línea y molde del año siguiente");
    }});
}
