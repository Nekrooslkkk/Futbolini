"use strict";
/* ============================================================
   FUTBOLINI · dev-mesa.js — 7.9159
   Chequeos del doctor para la mesa (js/negociacion.js), los contratos que vencen y los clubes de cada época.
   · probarMesas({n}) → negocia n fichajes con cuatro formas de ser (paga, regatea, insulta, repite) y cuenta cómo le va a cada una.
   ============================================================ */
/* corre fn sobre una copia de la partida: nada de lo que pase queda guardado ni avisa */
function _enCopia(fn){
  const sE=E, g0=guardar, av=aviso, nt=notificar, pn=window.pushNotif; let r;
  guardar=function(){ return Promise.resolve(true); }; aviso=function(){}; notificar=function(){}; if(pn) window.pushNotif=function(){};
  try{ E=JSON.parse(JSON.stringify(sE)); activarLiga(E.eraBase); r=fn(); } finally{ guardar=g0; aviso=av; notificar=nt; if(pn) window.pushNotif=pn; E=sE; if(E) activarLiga(E.eraBase); }
  return r;
}
function probarMesas(o){
  o=o||{};
  return _enCopia(()=>{
    const pool=poolMercadoReal(), paso=Math.max(1,Math.floor(pool.length/(o.n||60))), r={n:0,paga:0,regatea:0,rebaja:[],insulta:0,repite:0,miente:[],bajo:[],terco:0,rondas:[]};
    for(let i=0;i<pool.length;i+=paso){
      const j=pool[i], of=(p,x)=>Object.assign({precio:p,pago:"contado",sueldo:j.pidesueldo,anios:2,rol:"titular"},x); r.n++;
      const nueva=()=>{ delete E.mesas[j.n]; return mesaCompra(j); };
      if(!E.mesas) E.mesas={};
      /* 1 · lo que dice el jugador que quiere, lo firma */
      ["titular","suplente"].forEach(rol=>{ const u=mesaJugador(j,of(1,{rol:rol,anios:1})); if(!u.ok&&u.sueldo&&!mesaJugador(j,of(1,{rol:rol,anios:1,sueldo:u.sueldo})).ok) r.miente.push(j.n); });
      const q=mesaJugador(j,of(1));
      if(!q.ok&&q.sueldo==null) r.terco++;
      const s=q.ok?j.pidesueldo:(q.sueldo||j.pidesueldo*1.9);
      /* 2 · pagar lo que piden cierra al tiro */
      let m=nueva(), x=mesaOfertar(m,j,of(m.pide,{sueldo:s})); if(x.club) r.paga++;
      /* 3 · regatear bien rebaja, pero no regala */
      m=nueva(); let p=m.pide*0.8, k=0; const ini=m.pide; x={}; while(k++<12){ x=mesaOfertar(m,j,of(p,{sueldo:s})); if(x.club||x.rota) break; p=Math.min(m.pide,p+(m.pide-p)*0.45); }
      if(x.club){ r.regatea++; r.rebaja.push(1-p/ini); r.rondas.push(k); if(p<m.piso*0.965) r.bajo.push(j.n); }
      /* 4 · la mitad es un insulto: se paran · 5 · repetir lo mismo, también */
      m=nueva(); for(k=0;k<8;k++){ x=mesaOfertar(m,j,of(m.base*0.35,{sueldo:s})); if(x.club||x.rota) break; } if(x.rota&&k<=3) r.insulta++;
      m=nueva(); for(k=0;k<8;k++){ x=mesaOfertar(m,j,of(m.pide*0.72,{sueldo:s})); if(x.club||x.rota) break; m._f=m._f||m.pide*0.72; } if(x.rota||x.club) r.repite++;
      delete E.mesas[j.n];
    }
    return r;
  });
}
if(typeof devDoctorRegistrar==="function"){
  devDoctorRegistrar({id:"mesa_compra", area:"motor", n:"La mesa de fichajes: pagar cierra, regatear rebaja, insultar rompe y nadie miente con lo que pide",
    arreglo:"js/negociacion.js ▸ mesaCompra (piso y precio), mesaOfertar (rondas y paciencia), mesaJugador (sueldo que dice = sueldo con que firma).",
    fn:function(){
      if(!E||!E.club||!E.plantel) return _dok("sin partida");
      const r=probarMesas({n:60}), f=[], prom=L=>L.reduce((a,b)=>a+b,0)/Math.max(1,L.length), reb=prom(r.rebaja); if(!r.n) return _dmal("el mercado no tiene a nadie",["poolMercadoReal() vacío"]);
      if(r.paga<r.n) f.push("pagar lo que piden no cierra con el club en "+(r.n-r.paga)+" de "+r.n);
      if(r.miente.length) f.push("dicen un sueldo y después no firman con ese: "+r.miente.slice(0,4).join(", "));
      if(r.regatea<r.n*0.8) f.push("regatear con criterio solo cierra "+r.regatea+" de "+r.n); if(reb<0.02||reb>0.22) f.push("regatear rebaja "+Math.round(reb*100)+" % en promedio (se espera entre 2 y 22)");
      if(r.bajo.length) f.push("se vende por debajo del piso del club: "+r.bajo.slice(0,3).join(", ")); if(r.insulta<r.n) f.push("ofrecer una miseria no los hace pararse en "+(r.n-r.insulta)+" de "+r.n); if(r.repite<r.n) f.push("repetir la misma oferta no cansa a nadie en "+(r.n-r.repite));
      _enCopia(()=>{ const j=poolMercadoReal()[0], m=mesaCompra(j), of={precio:m.pide*0.8,pago:"contado",sueldo:j.pidesueldo,anios:2,rol:"titular"}; mesaOfertar(m,j,of); const pide=m.pide; if(mesaCompra(j).pide!==pide||mesaCompra(j).ronda!==1) f.push("cerrar y abrir la mesa la reinicia: se puede probar gratis hasta que salga");
        for(let k=0;k<9;k++) mesaOfertar(m,j,Object.assign({},of,{precio:1e-3})); if(mesaCompra(j).rota==null) f.push("la mesa rota se abre como nueva"); E.idx+=MESA_FRIO+1; if(mesaCompra(j).rota!=null) f.push("el club no vuelve a contestar nunca"); });
      return f.length?_dmal(f[0],f):_dok(r.n+" fichajes negociados: regatear rebaja "+Math.round(reb*100)+" % en "+prom(r.rondas).toFixed(1)+" rondas · "+r.terco+" no vienen ni con plata");
    }});
  devDoctorRegistrar({id:"mesa_paga", area:"motor", n:"Lo que firmas en la mesa se paga: cuotas, 20 % futuro y tope al vender",
    arreglo:"js/negociacion.js ▸ cobrarVenta, anotarCuota, pagarCuotas; js/mercado.js ▸ cerrarFichaje y responderOferta.",
    fn:function(){
      if(!E||!E.club||!E.plantel) return _dok("sin partida");
      const f=[], cerca=(a,b)=>Math.abs(a-b)<0.3;
      _enCopia(()=>{
        const j=poolMercadoReal().find(x=>typeof cupoPermite!=="function"||cupoPermite(x).ok); if(!j) return; E.plata=1e6; E.cuotasPend=[]; const c0=E.plata;
        const nu=cerrarFichaje(j,{precio:100,sueldo:j.pidesueldo,rol:"titular",anios:2,pago:"cuotas",comision:5}); if(!cerca(c0-E.plata,55)) f.push("en 2 cuotas hoy salen "+(c0-E.plata)+" y debían ser 55");
        if(nu.contrato.hasta!==E.anio+1) f.push("firmó 2 años y el contrato dice "+nu.contrato.hasta); if(!E.cuotasPend.length) f.push("la segunda cuota no quedó anotada");
        const c1=E.plata; pagarCuotas(); if(E.plata!==c1) f.push("la cuota se cobra antes de tiempo"); const q=E.cuotasPend[0]; if(q){ E.anio=q.anio; E.idx=q.idx; pagarCuotas(); pagarCuotas(); if(!cerca(c1-E.plata,50)) f.push("la segunda cuota cobra "+(c1-E.plata)+" y debían ser 50"); }
        E.cuotasPend=[{mio:false,club:"X",n:"Y",monto:80,anio:E.anio,idx:0}]; E.plata=30; const d0=E.deuda||0; pagarCuotas(); if(!cerca(E.plata,0)||!cerca(E.deuda-d0,55)) f.push("sin plata para la cuota no queda como deuda");
        nu.futura={pct:0.2,club:"X"}; E.plata=0; cobrarVenta(nu,100,"contado","Z"); if(!cerca(E.plata,80)) f.push("con 20 % futuro entran "+E.plata+" de 100 y debían ser 80");
        E.cuotasPend=[]; E.plata=0; delete nu.futura; cobrarVenta(nu,100,"cuotas","Z"); if(!cerca(E.plata,50)||!E.cuotasPend.some(x=>x.mio&&cerca(x.monto,50))) f.push("al vender en cuotas no quedan mitad y mitad");
        /* vender: nunca más que el tope del comprador, y pidiendo bien se saca algo más */
        let suma=0, n=0; E.plantel.filter(x=>!x.vendido).slice(0,20).forEach((x,i)=>{ const of={id:"dm"+i,jid:x.n,comprador:"Z",monto:100}, m=mesaVenta(of,x); let p=150, r={}; for(let k=0;k<9&&!r.cierra&&!r.rota;k++){ r=mesaPedir(m,x,of,{precio:p,pago:"contado"}); p=Math.max(m.ofrece,p-(p-m.ofrece)*0.4); } const v=r.cierra?m.final:m.ofrece; if(v>m.tope*1.06) f.push("pagan "+v+" con un tope de "+m.tope); suma+=v; n++; });
        if(n&&suma/n<104) f.push("pedir más casi no sirve: suben "+(suma/n-100).toFixed(1)+" %");
      });
      return f.length?_dmal(f[0],f):_dok("cuotas, deuda si no alcanza, porcentaje futuro, contrato y ventas calzan");
    }});
  devDoctorRegistrar({id:"contratos_vencen", area:"motor", n:"Los contratos vencen de verdad: unos renuevan, otros se van libres, y nunca te dejan sin equipo",
    arreglo:"js/negociacion.js ▸ vencerContratos() (lo llama nuevoAnio) y avisarContratos() a mitad de año.",
    fn:function(){
      if(!E||!E.club||!E.plantel) return _dok("sin partida");
      const f=[]; let det="";
      _enCopia(()=>{ const vivos=E.plantel.filter(j=>!j.vendido&&!j.cedido&&!j.prestamo); vivos.forEach(j=>{ j.contrato=j.contrato||{}; j.contrato.hasta=E.anio; j.moral=30; }); const n0=plantelDisponible(); E.anio++; const se=vencerContratos();
        if(n0>PLANTEL_MIN_VENTA+1&&!se.length) f.push("con todos los contratos vencidos y el camarín por el suelo no se va nadie"); if(se.length>4||plantelDisponible()<Math.min(n0,PLANTEL_MIN_VENTA)) f.push("se van "+se.length+" y quedas con "+plantelDisponible());
        if(E.plantel.some(j=>!j.vendido&&!j.cedido&&!j.prestamo&&j.contrato&&j.contrato.hasta<E.anio)) f.push("quedan jugadores con el contrato vencido"); if(E.plantel.filter(j=>j.pos==="ARQ"&&!j.vendido).length<Math.min(2,vivos.filter(j=>j.pos==="ARQ").length)) f.push("te deja sin arqueros"); det=se.length+" se van con el peor camarín posible"; });
      const v=contratosPorVencer(); return f.length?_dmal(f[0],f):_dok(det+" · este año se vencen "+v.length);
    }});
  devDoctorRegistrar({id:"mercado_epoca", area:"contenido", n:"Cada época con su gente: ni Otamendi en 1991 ni clubes amateurs de 1925 en 2026",
    arreglo:"js/data-plantel.js ▸ idsClubesCpu(), anioPlantelReal() y limpiarCpuEpoca() (partidas viejas).",
    fn:function(){
      if(!E||!E.club) return _dok("sin partida");
      const f=[], pool=poolMercadoReal(), vieja=eraVieja(), hoy={}, viejo={};
      Object.keys(PLANTELES_REALES).forEach(id=>Object.keys(PLANTELES_REALES[id]).forEach(y=>PLANTELES_REALES[id][y].forEach(a=>{ (+y>=2026?hoy:viejo)[a[0]]=1; })));
      if(vieja){ const x=pool.filter(j=>j.real&&hoy[j.n]&&!viejo[j.n]); if(x.length) f.push("en "+E.anio+" se vende gente de 2026: "+x.slice(0,4).map(j=>j.n+" ("+j.club+")").join(", ")); }
      else { const am=((typeof LIGAS==="object"&&LIGAS[1925])||[]).map(c=>c.id).filter(id=>!((LIGA_2026||[]).concat(LIGA_B_2026||[],LIGA_C_2026||[]).some(c=>c.id===id))), x=pool.filter(j=>am.indexOf(j.clubId)>=0); if(x.length) f.push(x.length+" jugadores de clubes que ya no existen: "+x.slice(0,3).map(j=>j.n+" ("+j.club+")").join(", ")); }
      const nom={}; idsClubesCpu().forEach(id=>{ const n=_nomClubCpu(id); if(nom[n]) f.push(n+" está dos veces ("+nom[n]+" y "+id+")"); nom[n]=id; });
      const rec=recomendadosMercado(); if(rec.some(j=>typeof cupoPermite==="function"&&!cupoPermite(j).ok&&!/cupo/.test(j._porque||""))) f.push("el ayudante recomienda extranjeros sin cupo y sin decirlo"); if(!rec.length) f.push("el ayudante no recomienda a nadie");
      return f.length?_dmal(f[0],f):_dok(Object.keys(nom).length+" clubes y "+pool.length+" jugadores, todos de "+E.anio+" · "+rec.length+" recomendados");
    }});
}
