"use strict";
/* ============================================================
   FUTBOLINI · dev-camisetas.js — 7.9160
   Chequeos del doctor para las camisetas, los números, quién es titular y las cartas propias de Colo-Colo.
   ============================================================ */
function _contraste8(a,b){ const L=h=>{ const n=parseInt(String(h).slice(1),16), f=v=>{ v/=255; return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4); }; return 0.2126*f(n>>16&255)+0.7152*f(n>>8&255)+0.0722*f(n&255); }, x=L(a), y=L(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
if(typeof devDoctorRegistrar==="function"){
devDoctorRegistrar({id:"camisetas_club", area:"contenido", n:"Cada club tiene su camiseta dibujada: local y visita se distinguen y el número se lee",
  arreglo:"js/data-kits.js (colores y franja con fuente) · js/camisetas.js ▸ camisetaSVG", fn:function(){
  const ids=clubesElegibles().lista.map(c=>c.id), sin=[], f=[];
  ids.forEach(id=>{
    if(!piezaKit(id,false)) sin.push(id);
    const a=kitDeClub(id,false), b=kitDeClub(id,true);
    if(_cvLejos(a.camiseta,b.camiseta)<90&&JSON.stringify([a.franja,a.short])===JSON.stringify([b.franja,b.short])) f.push(id+": local y visita casi iguales ("+a.camiseta+" / "+b.camiseta+")");
    [a,b].forEach((k,i)=>{ const h=camisetaSVG({club:id,visita:!!i,num:8,espalda:true}), m=h.match(/<text[^>]*fill='(#[0-9a-f]{6})'/i);
      if(!m) f.push(id+": sin número"); else if(_contraste8(m[1],k.camiseta)<3) f.push(id+(i?" visita":" local")+": el número no se lee ("+m[1]+" sobre "+k.camiseta+")");
      if(/undefined|NaN|null/.test(h)) f.push(id+": el dibujo trae un dato vacío"); });
  });
  return f.length?_dmal(f.length+" problema(s)",f.slice(0,12)):_dok(ids.length+" clubes con su camiseta"+(sin.length?" · solo con los dos colores: "+sin.join(", "):""));
}});
devDoctorRegistrar({id:"dorsales", area:"plantel", n:"Cada jugador tiene su número, sin repetir, y es el mismo que lleva en la cancha (también el que entra)",
  arreglo:"js/camisetas.js ▸ repartirDorsales, dorsalDe · js/cancha.js ▸ _cvNumeros", fn:function(){
  if(!E) return _dok("sin partida");
  if(!hayDorsales()){ const st=_cvNuevoEstado({once:onceIdeal(),part:{local:true}}); _cvNumeros(st,{once:onceIdeal(),part:{local:true}}); return st.jug.some(p=>p.num!=="")||E.plantel.some(j=>dorsalDe(j))?_dmal("en "+E.anio+" las camisetas no llevaban número",["js/camisetas.js ▸ hayDorsales"]):_dok("en "+E.anio+" todavía no se usaban números: camisetas lisas"); }
  const f=_enCopia(()=>{
    const m=[], viv=E.plantel.filter(j=>!j.vendido&&!j.cedido); viv.forEach(dorsalDe);
    const D=viv.map(j=>j.dorsal); if(D.some(d=>!(d>=1&&d<=99))) m.push("hay jugadores sin número"); if(new Set(D).size!==D.length) m.push("números repetidos: "+D.filter((d,i)=>D.indexOf(d)!==i).join(","));
    /* el que se va deja libre el suyo y el que llega no pisa a nadie */
    const v=viv[2], libre=v.dorsal, nu=Object.assign({},viv[3],{n:"_sonda_dorsal",dorsal:viv[4].dorsal}); v.vendido=true; E.plantel.push(nu); repartirDorsales();
    if(v.dorsal) m.push("el vendido se quedó con el "+libre); if(nu.dorsal===viv[4].dorsal||!nu.dorsal) m.push("el que llegó pisa el "+viv[4].dorsal);
    if(ponerDorsal(nu,viv[4].dorsal)) m.push("dejó elegir un número ocupado");
    /* en la cancha */
    const once=onceIdeal(), P={once:once,part:{local:true}}, st=_cvNuevoEstado(P); _cvNumeros(st,P);
    const ve=()=>st.jug.slice(0,11).map(p=>p.num).sort((a,b)=>a-b).join(), debe=L=>L.map(dorsalDe).sort((a,b)=>a-b).join();
    if(once.length===11&&ve()!==debe(once)) m.push("en la cancha salen "+ve()+" y el once lleva "+debe(once));
    const banca=E.plantel.find(j=>!j.vendido&&!j.cedido&&once.indexOf(j)<0&&j.pos!=="ARQ"), sale=once.find(j=>banca&&j.pos===banca.pos);
    if(banca&&sale){ P.once=once.map(x=>x===sale?banca:x); _cvNumeros(st,P); if(ve()!==debe(P.once)) m.push("el que entra no lleva su número"); }
    return m; });
  return f.length?_dmal("números mal repartidos",f):_dok(E.plantel.filter(j=>!j.vendido).length+" con número propio, el mismo en la ficha y en la cancha");
}});
devDoctorRegistrar({id:"dorsales_reales", area:"contenido", n:"Los números reales de 2026 son de jugadores que están en el plantel y no se repiten",
  arreglo:"js/data-dorsales.js (un nombre cambió en js/data-2026*.js, o hay dos con el mismo número)", fn:function(){
  const f=[]; let n=0;
  Object.keys(DORSALES_2026).forEach(id=>{ const d=DORSALES_2026[id], v=Object.keys(d).map(k=>d[k]); n+=v.length; if(new Set(v).size!==v.length) f.push(id+": números repetidos"); if(v.some(x=>!(x>=1&&x<=99))) f.push(id+": número fuera de 1–99"); if(!clubLookup(id)) f.push(id+": ese club no existe"); });
  if(E&&E.anio===2026&&DORSALES_2026[E.club]&&(E.idx||0)<2){ const g=E.plantel.filter(j=>j.real).map(j=>j.n), no=Object.keys(DORSALES_2026[E.club]).filter(k=>g.indexOf(k)<0); if(no.length>4) f.push(E.club+": no están en el plantel "+no.slice(0,6).join(", ")); }
  return f.length?_dmal("números reales con problemas",f):_dok(n+" números reales en "+Object.keys(DORSALES_2026).length+" clubes");
}});
devDoctorRegistrar({id:"rol_titular", area:"plantel", n:"La ficha dice «titular» a once jugadores, no a uno por puesto", arreglo:"js/ui.js ▸ rolProbable · js/camisetas.js ▸ cuposDePuesto", fn:function(){
  if(!E) return _dok("sin partida");
  const t={}; E.plantel.filter(j=>!j.vendido&&!j.cedido).forEach(j=>{ const r=rolProbable(j); if(r==="titular") t[j.pos]=(t[j.pos]||0)+1; });
  const mal=["ARQ","DEF","VOL","DEL"].filter(p=>{ const hay=E.plantel.filter(j=>!j.vendido&&!j.cedido&&j.pos===p&&!(j.lesion>0)&&!estaSuspendido(j)).length; return (t[p]||0)>cuposDePuesto(p)||((t[p]||0)<cuposDePuesto(p)-2&&hay>=cuposDePuesto(p)+2); });
  return mal.length?_dmal("titulares mal contados",mal.map(p=>p+": "+(t[p]||0)+" y juegan "+cuposDePuesto(p))):_dok("titulares por puesto: "+["ARQ","DEF","VOL","DEL"].map(p=>p+" "+(t[p]||0)).join(" · "));
}});
devDoctorRegistrar({id:"cartas_cacique", area:"contenido", n:"Las cartas propias de Colo-Colo sirven también después de 2026 y cada una trae su hecho con fuente", arreglo:"js/data-cacique.js: sin años en el texto; el hecho y la fuente van en `historia`", fn:function(){
  const f=[], ids=new Set(DECISIONES.map(d=>d.id));
  DECISIONES_CACIQUE.forEach(d=>{ if(!ids.has(d.id)) f.push(d.id+" no llega al juego"); if(/\b(19|20)\d\d\b/.test(textoDecision(d))) f.push(d.id+" lleva un año en el texto"); if(!/Fuente: /.test(d.historia||"")) f.push(d.id+" sin fuente"); if(!d.op||d.op.length<3) f.push(d.id+" con menos de tres salidas"); });
  if(E&&E.club==="CC"&&E.eraBase===2026){ const v=DECISIONES.filter(d=>d.club==="CC"&&d.anio===2026).filter(d=>textoVigente(textoDecision(d),"CC")).length; if(v<6) f.push("para 2027 quedan solo "+v+" cartas propias"); }
  return f.length?_dmal(f.length+" problema(s)",f):_dok(DECISIONES_CACIQUE.length+" cartas de Colo-Colo con fuente y sin fecha de vencimiento");
}});
}
/* 7.9160 · en la cancha nadie se confunde: todos los cruces de cada división, ida y vuelta, y el local siempre con su titular */
devDoctorRegistrar({id:"choque_camisetas", area:"contenido", n:"En ningún cruce los dos equipos salen parecidos, y el local va con la titular",
  arreglo:"js/cancha.js ▸ kitsDeCruce, kitsChocan · js/data-kits.js", fn:function(){
  if(typeof kitsDeCruce!=="function") return _dmal("falta kitsDeCruce()");
  const f=[], grupos={}; let n=0, cambios=0;
  clubesElegibles().lista.forEach(c=>{ const g=String(c.div||c.liga||c.pais||"todos"); (grupos[g]=grupos[g]||[]).push(c.id); });
  Object.keys(grupos).forEach(g=>grupos[g].forEach(a=>grupos[g].forEach(b=>{ if(a===b) return; n++; const r=kitsDeCruce(a,b);
    const ar=coloresArquero(r.local.camiseta,r.visita.camiseta,r.local.franjaColor,r.visita.franjaColor);
    if([r.local.camiseta,r.visita.camiseta].some(c=>_cvLejos(c,ar.mio)<90||_cvLejos(c,ar.riv)<90)||_cvLejos(ar.mio,ar.riv)<90) f.push(a+"–"+b+": un arquero se confunde ("+ar.mio+", "+ar.riv+")");
    if(kitsChocan(r.local,r.visita)) f.push(a+"–"+b+": "+r.local.camiseta+" contra "+r.visita.camiseta);
    if(r.local.camiseta!==kitDeClub(a,false).camiseta) f.push(a+" de local no usa la titular");
    if(r.visita.camiseta!==kitDeClub(b,false).camiseta) cambios++; })));
  /* las reglas, probadas con casos conocidos */
  const caso=(x,y,ch)=>{ if(kitsChocan(kitDeClub(x,false),kitDeClub(y,false))!==ch) f.push("«"+x+" y "+y+(ch?" se confunden» y no lo ve":" se distinguen» y las cambia")); };
  if(KITS.CAL){ caso("CAL","NUB",true); caso("CC","UC",true); caso("CC","UCH",false); caso("COQ","CC",false); }
  return f.length?_dmal(f.length+" problema(s)",f.slice(0,12)):_dok(n+" cruces revisados; en "+cambios+" el que visita usa la alternativa");
}});
/* 7.9160 · la mitad de los jugadores salía con el pelo gris y más bajos: un índice negativo devolvía undefined */
devDoctorRegistrar({id:"apariencia_jugadores", area:"contenido", n:"Cada jugador de la cancha tiene piel, pelo y estatura válidos, y se ve igual de un partido a otro",
  arreglo:"js/cancha.js ▸ _cvLook (ojo con >> sobre números sin signo) y _cvNumeros (p.nom)", fn:function(){
  const f=[], pelo={}, piel={}; let n=0;
  const mira=(L,q)=>{ n++; pelo[L.pelo]=(pelo[L.pelo]||0)+1; piel[L.piel]=(piel[L.piel]||0)+1;
    if(CV_PELO.indexOf(L.pelo)<0) f.push(q+": pelo "+L.pelo); if(CV_PIEL.indexOf(L.piel)<0) f.push(q+": piel "+L.piel);
    if(!(L.talla>=0.94&&L.talla<=1.07)) f.push(q+": estatura ×"+L.talla); if([0,1,2].indexOf(L.ojos)<0) f.push(q+": ojos "+L.ojos); if(!(L.cabeza>=0.96&&L.cabeza<=1.05&&L.grosor>=0.94&&L.grosor<=1.09)) f.push(q+": cuerpo fuera de rango"); };
  for(let i=0;i<22;i++) mira(_cvLook({},i),"lugar "+i);
  const nom=((E&&E.plantel)||[]).map(j=>j.n).concat(Array.from({length:200},(x,i)=>"Prueba "+i)); nom.forEach(x=>{ const a=_cvLook({nom:x},3), b=_cvLook({nom:x},17); mira(a,x); if(JSON.stringify(a)!==JSON.stringify(b)) f.push(x+" cambia de cara según el puesto"); });
  if(Object.keys(pelo).length<5||Object.keys(piel).length<5) f.push("todos se parecen: "+Object.keys(pelo).length+" pelos y "+Object.keys(piel).length+" pieles");
  return f.length?_dmal(f.length+" problema(s)",f.slice(0,12)):_dok(n+" apariencias revisadas, "+Object.keys(piel).length+" tonos de piel y "+Object.keys(pelo).length+" de pelo");
}});
