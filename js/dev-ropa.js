"use strict";
/* ============================================================
   FUTBOLINI · js/dev-ropa.js (7.9167) — el taller del sastre (js/ropa3d.js)
   devRopa(): cuánto pesa cada corte y cuánto demora en coserse · chequeo ropa_jugadores: que la ropa quede puesta de verdad.
   ============================================================ */
/* prueba una prenda ya cosida; devuelve la lista de lo que está mal */
function revisarRopa(D,geo,juntas,corte,fina){
  const mal=[], R=_ropaCoser(D,geo,corte,fina); if(!R) return ["no se pudo tomar medidas"]; const T=R.T, M=R.M, n=T.pos.length/3, H=_ropaHuesos(D,geo,R,juntas);
  if(T.pos.some(v=>!isFinite(v))) mal.push("puntos rotos");
  for(let v=0;v<n;v++){ let s=0; for(let k=0;k<4;k++){ s+=H.w[v*4+k]; if(H.w[v*4+k]>0&&H.i[v*4+k]>=juntas.length){ mal.push("hueso que no existe"); v=n; break; } } if(v<n&&Math.abs(s-1)>0.01){ mal.push("peso "+s.toFixed(2)+" en un punto"); break; } }
  const caja=(tipo,fn)=>{ const c={x:0,z0:9,z1:-9,y0:9,y1:-9,n:0}; for(let v=0;v<n;v++) if(Math.floor(T.ropa[v*3])===tipo&&(!fn||fn(T.pos[v*3],T.pos[v*3+1],T.ropa[v*3]%1))){ c.n++; c.x=Math.max(c.x,Math.abs(T.pos[v*3])); c.y0=Math.min(c.y0,T.pos[v*3+1]); c.y1=Math.max(c.y1,T.pos[v*3+1]); c.z0=Math.min(c.z0,T.pos[v*3+2]); c.z1=Math.max(c.z1,T.pos[v*3+2]); } return c; };
  /* la tela cuelga: la cintura no se mete (lo que hacía ver al jugador como maniquí de gimnasio) */
  const pecho=caja(1,(x,y)=>Math.abs(y-R.Y(1.32))<0.05), cin=caja(1,(x,y)=>Math.abs(y-R.Y(1.12))<0.075), cam=caja(1), sh=caja(3);
  if(cin.x<pecho.x*0.86) mal.push("la camiseta se mete en la cintura ("+(cin.x*200).toFixed(0)+" cm contra "+(pecho.x*200).toFixed(0)+")");
  if(cam.y0>sh.y1-0.05) mal.push("la camiseta no alcanza a tapar el short");
  /* el brazo y el muslo caben por la abertura */
  const P=geo.attributes.position.array, bra=_ropaCaja(_ropaBrazos(P,M),(x,y)=>Math.abs(Math.abs(x)-R.fin+0.02)<0.02&&y>M.hy-0.13), man=caja(2,(x,y,d)=>Math.abs(Math.abs(x)-R.fin)<0.004&&d<0.4), mus=_ropaCaja(P,(x,y)=>x>0.004&&x<0.3&&Math.abs(y-R.short)<0.02), bor=caja(3,(x,y,d)=>Math.abs(y-R.short)<0.012&&d<0.4);
  if(man.n&&bra.n&&(man.y1<bra.y1||man.y0>bra.y0)) mal.push("el brazo se sale de la manga"); if(bor.n&&mus.n&&(bor.x<mus.x1||bor.z1<mus.z1||bor.z0>mus.z0)) mal.push("el muslo se sale del short");
  return mal;
}
async function _ropaModelos(){ const L=[]; if(await modelo3dCargar()) L.push(["maniquí",MODELO3D.datos]); if(typeof modelo3dCargarReal==="function"&&await modelo3dCargarReal()) L.push(["realista",MODELO3D_REAL.datos]); return L; }
async function devRopa(){
  const o=[]; for(const [nom,D] of await _ropaModelos()){ const b=D.desnudo||{geo:D.geo,lod:D.lod&&D.lod.geo};
    Object.keys(ROPA_CORTE).forEach(c=>{ const t=performance.now(), g=_ropaVestirGeo(D,b.geo,D.juntas,c,true), ms=performance.now()-t; o.push({modelo:nom,corte:c,ms:Math.round(ms),antes:g.userData.antes,ahora:g.userData.ahora,cosidos:g.userData.cosidos,mal:revisarRopa(D,b.geo,D.juntas,c,true).join(" · ")}); g.dispose(); }); }
  if(console.table) console.table(o); return o;
}
if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"ropa_jugadores",area:"3D",n:"La ropa de los jugadores 3D: cuelga, tapa y no se sale nada (los dos modelos, las tres épocas)",arreglo:"js/ropa3d.js (_ropaCoser, _ropaHuesos, ROPA_CORTE)",pesado:true,asinc:true,
  fn:async()=>{ if(typeof THREE==="undefined"&&typeof cargarThree==="function"){ try{ await cargarThree(); }catch(e){} } if(typeof THREE==="undefined") return _dok("sin 3D en este equipo");
    const L=await _ropaModelos(); if(!L.length) return _dok("sin modelos que vestir (¿sin internet?)"); const mal=[]; let tri=[];
    for(const [nom,D] of L){ const b=D.desnudo||{geo:D.geo,lod:D.lod&&D.lod.geo}; for(const c of Object.keys(ROPA_CORTE)){ revisarRopa(D,b.geo,D.juntas,c,true).forEach(x=>mal.push(nom+" "+c+": "+x)); if(D.lod) revisarRopa(D,b.lod,D.lod.juntas,c,false).forEach(x=>mal.push(nom+" liviano "+c+": "+x)); }
      const g=_ropaVestirGeo(D,b.geo,D.juntas,"hoy",true), u=g.userData; tri.push(nom+" "+u.antes+"→"+u.ahora); if(u.ahora>u.antes*1.1) mal.push(nom+": vestido pesa "+Math.round((u.ahora/u.antes-1)*100)+" % más que desnudo"); if(u.tapados<400) mal.push(nom+": casi no se sacó cuerpo tapado ("+u.tapados+")"); g.dispose(); }
    for(let i=0;i<40;i++) if(ropaBotin("j"+i,1991)!=="#15161a"){ mal.push("botines de color en 1991"); break; } if(new Set(Array.from({length:60},(_,i)=>ropaBotin("j"+i,2026))).size<5) mal.push("todos con los mismos botines en 2026");
    return mal.length?_dmal(mal.slice(0,6).join(" · ")):_dok("triángulos: "+tri.join(" · ")); }});
/* los gestos sacados de un video (js/data-movimientos.js): completos, sin quebrar a nadie y puestos en la cancha */
if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"movimientos",area:"3D",n:"Los gestos sacados de un video calzan con el cuerpo y quedan puestos",arreglo:"js/data-movimientos.js · python scripts/video_a_movimiento.py video.mp4 --accion remate",
  fn:()=>{ const mal=[], K=Object.keys(MOVIMIENTOS); K.forEach(k=>{ const e=movimientoMalo(MOVIMIENTOS[k]); if(!C3D_ACCIONES[k]) mal.push(k+": el juego no tiene ese gesto"); else if(e) mal.push(k+": "+e); else if(C3D_ACCIONES[k].length!==MOVIMIENTOS[k].claves.length) mal.push(k+": no quedó puesto"); });
    if(!movimientoMalo({claves:[[0,{L0:{k:9}}],[1,{}]]})||!movimientoMalo({claves:[[0,{}]]})||!movimientoMalo(null)) mal.push("la revisión deja pasar un gesto imposible"); if(C3D_ACCIONES.centro!==C3D_ACCIONES.remate) mal.push("el centro y el remate dejaron de ser el mismo gesto");
    Object.keys(C3D_ACCIONES).forEach(k=>{ const C=C3D_ACCIONES[k]; if(C[0][0]!==0||C[C.length-1][0]!==1) mal.push(k+" no parte en 0 y termina en 1"); });
    return mal.length?_dmal(mal.join(" · ")):_dok(K.length?K.length+" de video ("+K.join(", ")+")":"ninguno de video todavía: "+Object.keys(C3D_ACCIONES).length+" dibujados a mano"); }});
/* una cara por jugador (js/cara3d.js): distintas dentro del plantel, siempre las mismas para el mismo nombre y con el pelo de la época */
if(typeof devDoctorRegistrar==="function") devDoctorRegistrar({id:"caras",area:"3D",n:"Cada jugador 3D tiene su propia cara y el pelo de su época",arreglo:"js/cara3d.js (caraDe, peloDeEpoca, caraPoner) · js/cancha3d.js _c3dPintar",
  fn:()=>{ const mal=[], N=(E.plantel||[]).map(j=>j.n), C=N.map(caraDe), d=(a,b)=>Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])*(v-b[i]),0)); let min=9, par="";
    if(C.some(c=>c.length!==CARA_N||c.some(v=>!(v>=-1&&v<=1)))) mal.push("rasgos fuera de rango"); N.forEach((n,i)=>{ for(let k=i+1;k<N.length;k++){ if(N[k]===n) continue; const x=d(C[i],C[k]); if(x<min){ min=x; par=n+" y "+N[k]; } } }); if(N.length>3&&min<0.12) mal.push("casi gemelos: "+par);
    if(N[0]&&String(caraDe(N[0]))!==String(C[0])) mal.push("la cara cambia entre un partido y otro"); const L=(y)=>{ let n=0; for(let i=0;i<300;i++) if(peloDeEpoca("j"+i,y)[0]>0) n++; return n/3; }; const a=L(1991), b=L(2026); if(!(a>25&&b<20&&a>b)) mal.push("melenas: "+a.toFixed(0)+" % en 1991 y "+b.toFixed(0)+" % hoy");
    if(typeof _c3dPintar==="function"&&String(_c3dPintar).indexOf("caraDe(")<0) mal.push("la cancha no le pone la cara a nadie");
    return mal.length?_dmal(mal.join(" · ")):_dok("la pareja más parecida se separa "+min.toFixed(2)+" · melenas: "+a.toFixed(0)+" % en 1991, "+b.toFixed(0)+" % hoy"); }});
