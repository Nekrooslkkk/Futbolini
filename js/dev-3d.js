"use strict";
/* ============================================================
   FUTBOLINI · dev-3d.js — 7.9154 · EL DOCTOR DEL 3D
   Vigila lo que se arregló en 7.9154: que cada club chileno tenga SU estadio y su paisaje, que la pelota del gol llegue a la red
   y la mueva, que el vuelo del tiro libre (roce y rosca) sea el mismo que se ve, que ningún techo tape la cámara de la tele y
   que la entrada de la tele no deje el reloj trabado.
   ============================================================ */
function devEstadiosChile(){
  const f=[], det=[]; if(typeof E3D_REAL==="undefined"||typeof e3dPaisajeDe!=="function") return {f:["falta js/data-estadios3d.js"],det:det};
  const hex=/^#[0-9a-f]{6}$/i, lista=[].concat(typeof LIGA_2026!=="undefined"?LIGA_2026:[],typeof LIGA_B_2026!=="undefined"?LIGA_B_2026:[]).map(c=>c.id);
  const sin=lista.filter(id=>!E3D_REAL[id]); if(sin.length) f.push(sin.length+" club(es) sin estadio propio (salen genéricos): "+sin.join(", "));
  const usados={}; Object.keys(E3D_REAL).forEach(id=>{ const R=E3D_REAL[id];
    if(!CLUB_META[id]) f.push(id+": no existe en CLUB_META (¿sigla mal escrita?)");
    if(!R.s||!R.s.length||R.s.some(c=>!hex.test(c))) f.push(id+": butacas sin color válido");
    if(R.r&&!E3D_PAISAJE[R.r]) f.push(id+": el paisaje «"+R.r+"» no existe"); usados[R.r||"?"]=(usados[R.r||"?"]||0)+1;
    ["f","tc","pal"].forEach(k=>{ if(R[k]) Object.keys(R[k]).forEach(l=>{ if(["pac","and","oes","est"].indexOf(l)<0) f.push(id+": lado «"+l+"» no existe en "+k); }); }); });
  const CC=E3D_REAL.CC; if(!CC||CC.r!=="macul"||!CC.pal) f.push("el Monumental perdió sus palcos o la vista a la cordillera desde Macul");
  det.push(lista.length+" clubes de Primera y B · "+Object.keys(E3D_REAL).length+" estadios con ficha · "+Object.keys(usados).length+" paisajes en uso");
  return {f:f,det:det};
}
/* el gol: la pelota cruza la línea a varias alturas y velocidades. Tiene que tocar la red, no atravesarla y no volver a la cancha */
async function devPelotaEnRed(){
  if(typeof THREE==="undefined"&&typeof cargarThree==="function"){ try{ await Promise.race([cargarThree(),new Promise(ok=>setTimeout(ok,8000))]); }catch(e){} }
  const f=[], det=[]; if(typeof cvPelotaEnRed!=="function"||typeof _cvFisicaPelota!=="function") return {f:["falta cvPelotaEnRed (js/cancha.js)"],det:det};
  let tocaron=0, n=0, hondo=0; const F=CV_FIS;
  [1,-1].forEach(lado=>[8,18,30].forEach(v=>[0.1,1.1,2.2].forEach(h=>[0,-3.3,3.3].forEach(x=>{ n++;
    const st={jug:[],ball:{x:lado>0?1.0005:-0.0005,y:0.5+x/F.A,z:h/F.alto,vx:v*lado,vy:x*0.8,vz:0},redToco:false,own:-1}, b=st.ball;
    for(let i=0;i<120;i++){ _cvFisicaPelota(st,1/60); cvPelotaEnRed(st); const p=(lado>0?b.x-1:-b.x)*F.L; hondo=Math.max(hondo,p);
      if(p>CV_RED.fondo+0.25){ f.push("a "+v+" m/s y "+h+" m la pelota atraviesa la red ("+p.toFixed(2)+" m)"); break; }
      if(p<0){ f.push("a "+v+" m/s y "+h+" m la pelota del gol vuelve a la cancha"); break; }
      if(Math.abs(b.y-0.5)*F.A>CV_RED.ancho||(b.z||0)*F.alto>CV_RED.alto+0.05){ f.push("a "+v+" m/s la pelota sale por el costado o el techo del arco"); break; } }
    if(st.redToco) tocaron++; }))));
  if(tocaron<n*0.66) f.push("solo "+tocaron+" de "+n+" goles tocan la red: se frena antes de llegar");
  det.push(tocaron+" de "+n+" goles tocan la red · fondo máximo "+hondo.toFixed(2)+" m");
  if(typeof red3dCrear==="function"&&typeof THREE!=="undefined"){
    try{ const g=new THREE.Group(), N=red3dCrear(g,1), est={redes:[N],bola:{position:new THREE.Vector3(1,1,52.9)}}; let max=0;
      for(let i=0;i<60;i++){ const b=est.bola.position; b.z=Math.min(54.2,b.z+18/60); red3dCuadro(est,1/60); max=Math.max(max,N.max); }
      if(!N.golpes||max<0.12) f.push("el gol no infla la red 3D (se movió "+max.toFixed(2)+" m)"); if(max>1.4) f.push("la red se estira "+max.toFixed(2)+" m: explotó el resorte");
      for(let i=0;i<300;i++) red3dCuadro(est,1/60); est.bola.position.set(0,0.1,0); for(let i=0;i<300;i++) red3dCuadro(est,1/60);
      if(N.max>0.02||N.viva>0) f.push("la red no se queda quieta después del gol (gasta cálculo todo el partido)");
      det.push("la red 3D se infla "+max.toFixed(2)+" m y se calma"); N.geo.dispose();
    }catch(e){ f.push("la red 3D explotó: "+e.message); } }
  return {f:f,det:det};
}
/* el tiro libre: la línea de puntos, la barrera y lo que se ve usan el mismo camino */
function devVueloBalonParado(){
  const f=[], det=[]; if(typeof _bpCamino!=="function") return {f:["falta _bpCamino (js/bp3d.js)"],det:det};
  const Z=BP3D.ARCO.z, b={x:2,z:Z-22,lado:1}, d={x:-2.8,y:2,z:Z}, V=_bpVuelo(Math.hypot(d.x-b.x,d.z-b.z),d.y,21);
  [0,1.8,-1.8].forEach(r=>{ const a=_bpCamino(b,d,V,r,0), z=_bpCamino(b,d,V,r,1); if(Math.hypot(a.x-b.x,a.z-b.z)>0.02) f.push("con rosca "+r+" la pelota no parte de donde está"); if(Math.hypot(z.x-d.x,z.z-d.z,z.y-d.y)>0.05) f.push("con rosca "+r+" la pelota no llega a la mira"); });
  const u=_bpFracInv(9.15/Math.hypot(d.x-b.x,d.z-b.z)), recta=_bpCamino(b,d,V,0,u), der=_bpCamino(b,d,V,1.8,u), abre=recta.x-der.x;
  if(abre<1) f.push("la rosca a la derecha se abre "+abre.toFixed(2)+" m en la barrera (menos de 1 m no la esquiva)");
  const v0=_bpCamino(b,d,V,0,0.05).z-b.z, v1=d.z-_bpCamino(b,d,V,0,0.95).z; if(!(v1<v0*0.92)) f.push("la pelota no pierde velocidad en el aire");
  const malo=_bpRosca({rosca:1,pat:{nivel:55,rasgos:[]}}), crack=_bpRosca({rosca:1,pat:{nivel:55,rasgos:["tiro libre"]}}); if(!(crack>malo*1.5)) f.push("al que sabe pegarle la pelota le dobla lo mismo que al que no");
  det.push("rosca: "+abre.toFixed(2)+" m en la barrera · llega al "+Math.round(v1/v0*100)+"% de la velocidad de salida · mal pateador "+malo.toFixed(1)+" m, especialista "+crack.toFixed(1)+" m");
  return {f:f,det:det};
}
/* la entrada de la tele y los techos que tapaban la cámara */
function devTomasTele(){
  const f=[], det=[]; if(typeof c3dEntradaQuiere!=="function") return {f:["falta js/entrada3d.js"],det:det};
  const c=E.config||(E.config={}), g=c.c3dIntro, P={min:0}, est={P:P,perfil:{},estadio:{plan:{}}};
  try{ delete c.c3dIntro; if(!c3dEntradaQuiere(est)) f.push("la entrada de la tele no parte al empezar el partido");
    P._entrada=true; if(c3dEntradaQuiere(est)) f.push("la entrada de la tele se repite en el mismo partido"); P._entrada=false; P.min=20; if(c3dEntradaQuiere(est)) f.push("la entrada de la tele parte con el partido andando");
    P.min=0; c.c3dIntro=false; if(c3dEntradaQuiere(est)) f.push("Ajustes apaga la entrada y sale igual");
  } finally { if(g===undefined) delete c.c3dIntro; else c.c3dIntro=g; }
  if(ENTRADA3D.dur>8) f.push("la entrada dura "+ENTRADA3D.dur+" s: más de 8 aburre"); det.push("entrada "+ENTRADA3D.dur+" s, una vez por partido y se puede apagar");
  const e=typeof C3D!=="undefined"&&C3D.est; if(e&&e.estadio&&e.estadio.techoPac&&!e.entrada&&!e.rep&&!e.bp){ const p=e.camGL.position; if(p.x>E3_LAT&&e.estadio.techoPac.visible) f.push("el techo de la tribuna principal tapa la cancha a la cámara de la tele"); else det.push("el techo de la tribuna principal no tapa la cámara"); }
  return {f:f,det:det};
}
if(typeof devDoctorRegistrar==="function"){
  const _d3=(id,n,arreglo,mide)=>devDoctorRegistrar({id:id,area:"interfaz",n:n,arreglo:arreglo,asinc:mide===devPelotaEnRed,fn:function(){ const di=r=>r.f.length?_dmal(r.f.length+" problema(s)",r.f.slice(0,12).concat(r.det)):_dok(r.det.join(" · ")), r=mide(); return r&&r.then?r.then(di):di(r); }});
  _d3("estadios_chile","Cada club de Primera y Primera B tiene su estadio 3D (butacas, techos, palcos) y el paisaje de su ciudad","js/data-estadios3d.js: una línea por club en E3D_REAL",devEstadiosChile);
  _d3("gol_en_la_red","En el gol la pelota llega a la red, la infla y queda adentro del arco","js/cancha.js cvPelotaEnRed/CV_RED · js/red3d.js · js/bp3d.js (A.red)",devPelotaEnRed);
  _d3("vuelo_balon_parado","Tiro libre y penal: el aire frena la pelota, la rosca se abre y vuelve, y la barrera usa el mismo camino que se ve","js/bp3d.js _bpCamino/_bpFrac/_bpRosca",devVueloBalonParado);
  _d3("tomas_tele","La entrada de la tele sale una vez, se puede apagar y ningún techo tapa la cámara","js/entrada3d.js · js/estadio3d.js (S.techoPac)",devTomasTele);
}
