"use strict";
/* ============================================================
   FUTBOLINI · cancha.js  (7.9047 · cancha cenital reconstruida)
   Antes: pixel-art de un buffer de 200 px (puntos que tiritaban).
   Ahora: vista cenital tipo transmisión/flash, vectorial y nítida.
   - El césped y las líneas se dibujan UNA vez en un canvas aparte
     (caché por tamaño); cada cuadro solo mueve jugadores y pelota.
   - La pelota tiene dueño y se mueve con pases de verdad; quién la
     tiene sale del dominio del motor (P.dom) y del empuje.
   - Cada gol se muestra como REPETICIÓN: la jugada que termina en la red.
   - 30 cuadros por segundo en modo liviano; se pausa si la pestaña no
     se ve; se detiene sola si el canvas sale del DOM.
   API pública (no cambiar): montarCancha(canvas), detenerCancha(),
   cvRepeticionGol(canvas, gol, lado). Estado en _cvSt.
   ============================================================ */

/* formación base de MI equipo (ataca hacia la derecha, x→1). mob = cuánto
   acompaña la línea de juego (los delanteros más, el arquero casi nada) */
const CANCHA_FORM=[
  {x:0.05,y:0.50,mob:0.05,rol:"gk"},
  {x:0.22,y:0.16,mob:0.40,rol:"def"},{x:0.20,y:0.38,mob:0.35,rol:"def"},
  {x:0.20,y:0.62,mob:0.35,rol:"def"},{x:0.22,y:0.84,mob:0.40,rol:"def"},
  {x:0.42,y:0.28,mob:0.60,rol:"mid"},{x:0.40,y:0.50,mob:0.55,rol:"mid"},{x:0.42,y:0.72,mob:0.60,rol:"mid"},
  {x:0.62,y:0.20,mob:0.80,rol:"fwd"},{x:0.66,y:0.50,mob:0.85,rol:"fwd"},{x:0.62,y:0.80,mob:0.80,rol:"fwd"}
];
let _cvSt=null, _cvRAF=0, _cvCanvas=null, _cvLast=0, _cvFondo=null;

function _cvRnd(a,b){ return a+Math.random()*(b-a); }
function _cvCl(v,a,b){ return v<a?a:(v>b?b:v); }
function _cvMarcador(P){
  if(typeof miMarcador==="function"){ const m=miMarcador(P); return {yo:m[0],otro:m[1]}; }
  return P.part&&P.part.local!==false ? {yo:P.gl,otro:P.gv} : {yo:P.gv,otro:P.gl};
}
/* la formación que elegiste (4-3-3, 5-3-2…) se ve en la cancha */
function _cvFormacion(){
  const f=(typeof E!=="undefined"&&E&&E.tactica&&E.tactica.form)||"4-4-2";
  const n=String(f).split("-").map(x=>parseInt(x,10)).filter(x=>x>0);
  if(n.reduce((a,b)=>a+b,0)!==10) return CANCHA_FORM;
  const xs=n.length===3?[0.21,0.41,0.63]:[0.21,0.36,0.50,0.64];
  const mobs=n.length===3?[0.36,0.58,0.84]:[0.36,0.52,0.66,0.84];
  const rol=i=>i===0?"def":(i===n.length-1?"fwd":"mid");
  const out=[CANCHA_FORM[0]];
  n.forEach((k,i)=>{ for(let j=0;j<k;j++){ const y=k===1?0.5:0.14+0.72*j/(k-1); out.push({x:xs[i]+(Math.abs(y-0.5)>0.3&&i===0?0.02:0),y:y,mob:mobs[i],rol:rol(i)}); } });
  return out;
}
function _cvNuevoEstado(P){
  const form=_cvFormacion(), jug=[];
  form.forEach((f,i)=>jug.push({x:f.x,y:f.y,hx:f.x,hy:f.y,mob:f.mob,rol:f.rol,mio:true,num:i+1}));
  CANCHA_FORM.forEach((f,i)=>jug.push({x:1-f.x,y:1-f.y,hx:f.x,hy:1-f.y,mob:f.mob*0.9,rol:f.rol,mio:false,num:i+1}));
  const mk=P?_cvMarcador(P):{yo:0,otro:0};
  /* 7.9127 · saque del medio de verdad: el 9 parte en el círculo central con la pelota al pie */
  let nueve=-1; jug.forEach((p,i)=>{ if(p.mio&&p.rol==="fwd"&&(nueve<0||Math.abs(p.y-0.5)<Math.abs(jug[nueve].y-0.5))) nueve=i; });
  if(nueve>=0){ jug[nueve].x=0.49; jug[nueve].y=0.5; }
  return { jug:jug, ball:{x:0.5,y:0.5,z:0,vx:0,vy:0,vz:0}, own:(nueve>=0?nueve:9), pase:null, prox:0.8, t:0,
    lastYo:mk.yo, lastOtro:mk.otro, seq:null, redVibra:0, redLado:0, parado:null, corte:null, cartel:null };
}
function _cvSeed(P){ _cvSt=_cvNuevoEstado(P); _cvExpulsados(_cvSt,P,true); _cvNumeros(_cvSt,P); }
/* 7.9160 · en la espalda va el número de tu jugador (js/camisetas.js ▸ dorsalDe), también del que entra; antes eran del 1 al 11 por puesto */
function _cvNumeros(st,P){
  if(!st||!P||!Array.isArray(P.once)||st._numDe===P.once||(P.clubMio&&E&&P.clubMio!==E.club)||typeof dorsalDe!=="function") return false;
  st._numDe=P.once; const l=_cvNombres(P); if(!l) return false;
  const de={}; P.once.forEach(j=>{ if(j) de[j.n]=dorsalDe(j); }); l.completos.forEach((n,i)=>{ const p=st.jug[i]; if(!n||!p) return; if(de[n]) p.num=de[n]; if(p.nom!==n){ p.nom=n; p._look=null; } });
  const rv=(P.part&&P.part.rivalId)||"rival"; for(let i=11;i<22;i++){ const p=st.jug[i]; if(p&&!p.nom){ p.nom=rv+"#"+i; p._look=null; } }
  if(!hayDorsales()) st.jug.forEach(p=>{ p.num=""; });
  if(typeof C3D==="object"&&C3D.est&&C3D.est.st===st) _c3dPintar(C3D.est);
  return true;
}
/* 7.9156 · LA ROJA SE VE: el expulsado camina a la banda y se va; quedan diez en la cancha (antes seguían los once).
   Truco: su lado (p.mio) pasa de true/false a 1/0. Todo lo que pregunta "¿es de los míos?" compara con === y ya no lo cuenta
   (pases, marcas, remates, barrera), pero los que pintan solo miran si es verdadero o falso y le dejan su camiseta. */
function _cvExpulsados(st,P,ya){
  const F=P&&P._fuera; if(!st||!F||((F.yo.length+F.el.length)===(st._nFuera||0))) return;
  st._nFuera=F.yo.length+F.el.length;
  [[F.yo,0,1],[F.el,11,0]].forEach(q=>q[0].forEach(k=>{ const i=q[1]+k, p=st.jug[i]; if(!p||p.fuera) return;
    p.fuera=true; p.mio=q[2]; p._acc=null;
    if(st.own===i) st.own=-1; if(st.pase&&st.pase.to===i) st.pase=null; if(st.orden&&st.orden.gol===i) st.orden.gol=-1; if(st.saque&&st.saque.quien===i) st.saque.quien=_cvMasCercano(st,st.saque.equipo,st.saque.x,st.saque.y,true);
    st.persigue=null; if(ya){ p.oculto=true; p.y=-4; _cvQuieto(p); } }));
}
function _cvSale(p,dt){   /* true = ya no juega; camina a la banda y desaparece por el túnel */
  if(!p.fuera) return false;
  if(!p.oculto){ _cvMover(p,0.5+(p.mio?-0.05:0.05),-0.07,0.06,dt); if(p.y<-0.055){ p.oculto=true; p.y=-4; _cvQuieto(p); } }
  return true;
}
/* 7.9156 · TUS ÓRDENES SE VEN. El bloque, la mentalidad y los gritos desde la banda (js/gritos.js) mueven al equipo en la
   cancha: la línea sube o baja, la pelota busca el lado que pediste, el pase es corto o directo al 9 y uno de los tuyos sigue
   al que mandaste marcar. El rival también: adelanta o se mete atrás según el plan de su técnico (P.rivalPlan). */
function _cvPlanVivo(st,P){
  if(st.pl&&st.t-(st._plT||0)<0.5&&st.t>=(st._plT||0)) return st.pl;
  st._plT=st.t; const T=(typeof E!=="undefined"&&E&&E.tactica)||{}, o=(P&&P.ord)||{}, en3d=typeof C3D!=="undefined"&&C3D.est&&C3D.est.canvas&&C3D.est.canvas.isConnected;
  const dx=({Bajo:-0.05,Alto:0.05}[T.bloque]||0)+({Ultradefensivo:-0.045,Defensivo:-0.02,Ofensivo:0.02,Ultraofensivo:0.045}[T.mentalidad]||0)+(o.linea||0)*0.085;
  const pl=st.pl={mio:{dx:_cvCl(dx,-0.15,0.15), banda:(o.banda||0)*(en3d?-1:1), juego:o.juego||"", aprieta:T.presion==="Alta"||T.presion==="Asfixiante"},
    riv:{dx:({ataca:0.06,cierra:-0.07}[P&&P.rivalPlan]||0), banda:0, juego:"", aprieta:P&&P.rivalPlan==="ataca"}, marca:null};
  if(o.marca&&o.marca.i>=0){ const ri=11+o.marca.i, R=st.jug[ri]; if(R&&!R.fuera){ let mi=-1, bd=9; st.jug.forEach((p,i)=>{ if(p.mio!==true||p.rol==="gk"||p.rol==="fwd") return; const d=Math.hypot(p.hx-R.hx,(p.hy-R.hy)*0.65); if(d<bd){ bd=d; mi=i; } }); if(mi>=0) pl.marca={ri:ri,mi:mi}; } }
  return pl;
}
function _cvPesoOrden(pl,p,dist){
  let k=1; if(!pl) return k;
  if(pl.banda) k*=1+2.2*_cvCl((p.y-0.5)*2*pl.banda,-0.35,1);
  if(pl.juego==="directo") k*=dist>0.24?(p.rol==="fwd"?5:1.6):0.7; else if(pl.juego==="corto") k*=dist<0.2?1.5:0.25;
  return k;
}
/* dominio actual (−1..1) desde el motor: quién tiene más la pelota */
function _cvDominio(P){
  if(!P) return 0;
  const d=(P.dom&&P.dom.length)?P.dom[P.dom.length-1].v:0;
  return _cvCl(d+((typeof P.empuje==="number")?P.empuje*0.02:0),-1,1);
}
/* coordenada "de ataque" de un equipo: 0 = su arco, 1 = el arco rival */
function _cvA(p,x){ return p.mio?x:1-x; }
function _cvX(mio,a){ return mio?a:1-a; }
/* 7.9127 · FÍSICA DE LA PELOTA (pedido del autor: "física, gravedad y toques realistas, calidad tipo PES 2006").
   La pelota tiene velocidad en m/s (vx a lo largo, vy a lo ancho, vz hacia arriba): gravedad 9,81, roce del aire, bote
   que pierde fuerza y roce del pasto cuando rueda. Un pase es una PATADA: raso (rueda y frena) o elevado (vuela, pica,
   rueda) con la fuerza justa para llegar. Nadie "recibe" por decreto: el que llega a la pelota la controla. */
const CV_FIS={g:9.81, aire:0.006, roce:1.5, rebote:0.52, alto:11, L:105, A:68, llega:3.2, acel:4.5, frena:7, acelArq:13};
/* 7.9128 · ACCIONES (para que se VEA el toque: pedido del autor "que si la pelota los toca haya movimiento").
   Cada jugador puede tener p._acc = {tipo, t, dur, ...}: "patada" (pase), "remate", "centro", "control" (pie),
   "muslo", "pecho", "cabeza" (cabezazo/duelo aéreo, con salto), "salto" (perdió el duelo), "dividida", "entrada"
   (quite), "despeje". La simulación las dispara; la cámara 3D (y el cenital) las dibujan. */
function _cvAccion(p,tipo,dur,extra){ if(!p) return; p._acc=Object.assign({tipo:tipo,t:0,dur:dur||0.45},extra||{}); if(tipo!=="lanza") p._lanzaA=null; }
function _cvEquipoDueno(st){ const o=st.own>=0?st.jug[st.own]:null; return o?o.mio:(st.ultToque!=null?st.ultToque:null); }
function _cvPatear(st,vx,vy,vz){ const b=st.ball; b.vx=vx; b.vy=vy; b.vz=vz; }
function _cvPasar(st,to,x1,y1,vel,opc){
  const b=st.ball, dx=(x1-b.x)*CV_FIS.L, dy=(y1-b.y)*CV_FIS.A, D=Math.max(0.5,Math.hypot(dx,dy));
  const quien=_cvEquipoDueno(st); if(quien!=null) st.ultToque=quien;
  const de=st.own>=0?st.jug[st.own]:null;
  if(de){ de._ang=Math.atan2(dy,dx);
    /* si la patada ya venía preparada, sigue (el golpe es ahora); si no, el gesto entra justo en el golpe */
    const tipo=D>32?"centro":"patada", dur=D>32?0.55:0.45;
    if(de._acc&&de._acc.previa){ const u=de._acc.t/de._acc.dur; de._acc.tipo=tipo; de._acc.dur=dur; de._acc.t=u*dur; de._acc.fuerza=_cvCl(D/40,0.3,1); }
    else { _cvAccion(de,tipo,dur,{fuerza:_cvCl(D/40,0.3,1)}); de._acc.t=dur*0.5; } }
  /* largo: a veces por arriba (de lejos casi siempre); corto: por el piso */
  const elevado=(opc&&opc.elevado!=null)?opc.elevado:(D>32?Math.random()<0.7:(D>20&&Math.random()<0.35));
  let T, vh, vz=0, h=0;
  /* 7.9128 · casi la mitad de los balones largos llegan al pecho o a la cabeza (1,1–2,3 m): ahí nacen el pecho y el duelo aéreo */
  if(elevado){ T=(opc&&opc.T)?opc.T:_cvCl(D/18,1.1,2.6); h=(opc&&opc.h!=null)?opc.h:Math.random()<0.5?(Math.random()<0.6?_cvRnd(1.7,2.4):_cvRnd(1.1,1.6)):0; vz=(h+0.5*CV_FIS.g*T*T)/T; vh=D/T; }
  else { vh=Math.sqrt(CV_FIS.llega*CV_FIS.llega+2*CV_FIS.roce*D); T=(vh-CV_FIS.llega)/CV_FIS.roce; vh*=0.98+Math.random()*0.06; }
  _cvPatear(st,dx/D*vh,dy/D*vh,vz);
  /* el balón largo va "medido" (sin roce del aire en el vuelo): si no, caía 3–7 m antes del compañero y nadie cabeceaba */
  st.pase={x0:b.x,y0:b.y,x1:x1,y1:y1,t:0,dur:_cvCl(T,0.22,3),to:to,elevado:elevado,sinAire:elevado,h:h,de:st.own};
  st.own=-1; st.persigue=null;
}
/* 7.9134 · SALIDA DEL ARQUERO CON LA MANO (pedido del autor: "el arquero que se levanta y saca con la mano").
   El compañero más cerca entre 8 y 30 m; el lanzamiento sale de la mano (1,9 m), por arriba y medido. */
function _cvCompaneroLanzar(st,o){
  let best=-1, bd=1e9;
  st.jug.forEach((p,i)=>{ if(p===o||p.mio!==o.mio||p.rol==="gk") return;
    const d=Math.hypot((p.x-o.x)*CV_FIS.L,(p.y-o.y)*CV_FIS.A); if(d>=8&&d<=30&&d<bd){ bd=d; best=i; } });
  return best;
}
function _cvLanzar(st,to){
  const b=st.ball, o=st.own>=0?st.jug[st.own]:null, q=st.jug[to]; if(!o||!q) return false;
  const dx=(q.x-b.x)*CV_FIS.L, dy=(q.y-b.y)*CV_FIS.A, D=Math.max(0.5,Math.hypot(dx,dy));
  o._ang=Math.atan2(dy,dx); st.ultToque=o.mio;
  const T=_cvCl(D/14,0.6,2.0), h=_cvRnd(0.6,1.2), z0=1.9;
  b.z=z0/CV_FIS.alto; _cvPatear(st,dx/T,dy/T,(h-z0+0.5*CV_FIS.g*T*T)/T);
  st.pase={x0:b.x,y0:b.y,x1:q.x,y1:q.y,t:0,dur:T,to:to,elevado:true,sinAire:true,h:h,de:st.own,lanza:true};
  st.own=-1; st.persigue=null; st.atajada=null;
  return true;
}
function _cvMasCercano(st,mio,x,y,sinArq){
  let best=-1, bd=9;
  st.jug.forEach((p,i)=>{ if(p.mio!==mio||(sinArq&&p.rol==="gk")) return; const d=Math.hypot(p.x-x,(p.y-y)*0.65); if(d<bd){ bd=d; best=i; } });
  return best;
}
function _cvSegundo(st,mio,x,y,menos){
  let best=-1, bd=9; st.jug.forEach((p,i)=>{ if(p.mio!==mio||p.rol==="gk"||i===menos) return; const d=Math.hypot(p.x-x,(p.y-y)*0.65); if(d<bd){ bd=d; best=i; } }); return bd<0.16?best:-1;
}
/* 7.9129 · JUGADA INTERNA DEL BALÓN PARADO 3D (bp3d.js): después del remate la jugada sigue con los 22 hasta que la
   sacan. Ahí (y solo ahí: st.bpVivo) un remate de los que atacan PUEDE ser gol, con la chance de un remate de rebote
   (st.bpVivo.pGol). Fuera de esa jugada los goles los sigue decidiendo el motor, nunca la física. */
/* la chance cae con la distancia, como en la realidad: ~30 % a 6 m, ~11 % a 12 m, ~6 % a 16 m, ~2 % a 22 m */
function _cvBpGol(st,o){ const v=st.bpVivo; if(!(v&&o&&o.mio===v.equipo)) return false;
  const d=Math.hypot((_cvX(o.mio,1)-o.x)*CV_FIS.L,(0.5-o.y)*CV_FIS.A);
  return Math.random()<(v.pGol||0)*Math.exp(-Math.max(0,d-6)/6); }
/* el remate que va adentro: al palo contrario de donde está parado el arquero, bajo */
function _cvBpApuntaGol(st,gk){ const gy=gk>=0?st.jug[gk].y:0.5, lado=gy>0.5?-1:1; return 0.5+lado*_cvRnd(0.026,0.047); }
/* el remate, con su física (7.9126/7.9127): res = "gol" (entre los palos, lejos del arquero: entra) · "atajada" (al arco,
   al alcance del arquero) · "afuera" (al lado o por arriba). zFin = altura al llegar (×11 = metros). */
function _cvRematar(st,o,res){
  const gk=_cvMasCercano(st,!o.mio,_cvX(o.mio,1),0.5,false);
  const gol=res==="gol", afuera=res==="afuera", porArriba=afuera&&Math.random()<0.45;
  const gkY=gk>=0?st.jug[gk].y:0.5;
  const dy=gol?(_cvBpApuntaGol(st,gk)-0.5):(afuera?(porArriba?_cvRnd(-0.05,0.05):_cvRnd(0.065,0.13)*(Math.random()<0.5?-1:1)):_cvCl(gkY-0.5+_cvRnd(-0.032,0.032),-0.048,0.048));   /* 7.9163 · ±2,2 m: hasta donde llega estirado (antes la tocaba a 3,3 m) */
  const de=st.own, b0=st.ball;
  /* 7.9150 · el gol se apunta a un punto 3 m DETRÁS de la línea: desde un costado, la pelota cruzaba la línea por fuera
     del palo (13 de 61 remates "de gol" se iban afuera). Ahora el punto de la línea queda entre los palos y el de atrás
     se calcula siguiendo la misma recta */
  let y1=0.5+dy; const x1=_cvX(o.mio,gol?1.03:(afuera?1.02:0.985));
  if(gol){ const kL=(x1-b0.x)/((_cvX(o.mio,1)-b0.x)||1e-6); y1=b0.y+(0.5+dy-b0.y)*kL; }
  _cvPasar(st,gk,x1,y1,1.3);
  if(st.pase){ const q=st.pase; q.tiro=true; q.afuera=afuera; q.gol=gol;   /* 7.9111 · el arquero se estira a buscarla */
    q.zFin=gol?(Math.random()<0.28?_cvRnd(0.13,0.195):_cvRnd(0.01,0.12)):(afuera?(porArriba?_cvRnd(0.25,0.36):_cvRnd(0.01,0.12)):_cvRnd(0.01,0.19));
    /* 7.9127 · patada de remate: ~24–30 m/s con la vertical justa para llegar a esa altura (tiro parabólico) */
    const dxm=(q.x1-q.x0)*CV_FIS.L, dym=(q.y1-q.y0)*CV_FIS.A, D=Math.hypot(dxm,dym), v=_cvRnd(24,30);
    q.dur=_cvCl(D/v,0.45,1.1); const T=q.dur, h=q.zFin*CV_FIS.alto;
    _cvAccion(o,"remate",0.55,{fuerza:1}); o._acc.t=0.55*0.52;   /* el remate sale en el golpe (la preparación ya se vio) */
    _cvPatear(st,dxm/T,dym/T,(h+0.5*CV_FIS.g*T*T)/T); q.sinAire=true; }
  return de;
}
/* ============================================================
   7.9150 · LA JUGADA DEL MOTOR SE JUEGA EN LA CANCHA, CON LA MISMA FÍSICA
   El autor (16 nov 2026): "la pelota tiene vida propia: en las jugadas solo se mueve la pelota y el jugador jamás está
   dentro de ese mundo; su aleatoriedad no pertenece al motor del partido. No puede ser que sean 3 cosas que viven aparte.
   Cuando sale gol, sale ANTES: debería suceder DENTRO del partido y después poner la pantalla de GOL".
   Era verdad: (1) el motor decidía, (2) la pantalla lo anunciaba al tiro y (3) recién después la cancha lo "actuaba"
   llevando la pelota por una ruta dibujada, sin que nadie la pateara; entre medio la cancha inventaba remates propios.
   Ahora hay UNA sola cosa: el motor dice QUÉ pasa (gol de fulano, remate atajado, remate afuera) y eso es una ORDEN
   (st.orden) para los 22 que ya están jugando. Con la orden, el equipo que ataca recupera la pelota, toca hacia adelante
   y el que tiene que rematar remata: pases, controles, quites y remate son los de siempre (_cvPasar, _cvControlar,
   _cvRematar, la pelota con su gravedad y su roce). Nadie mueve la pelota por decreto. El reloj del partido espera, y
   la pantalla (marcador, relato, ¡GOOOL!) se entera cuando la pelota entra, la ataja el arquero o se va afuera.
   Si en CV_ORDEN.tope segundos no salió (un rebote largo, un lateral), el gol cae al guion de antes (_cvArmarGol).
   ============================================================ */
const CV_ORDEN={tope:9, zona:0.74};
function cvOrdenar(st,tipo,mio,opc){
  if(!st||st.seq||st.bpVivo||st.parado) return false;
  const J=st.jug; let gol=(opc&&opc.gol>=0&&J[opc.gol]&&J[opc.gol].mio===!!mio&&J[opc.gol].rol!=="gk")?opc.gol:-1;
  if(gol<0){ const del=J.map((p,i)=>({p:p,i:i})).filter(c=>c.p.mio===!!mio&&c.p.rol==="fwd"); if(del.length) gol=del[Math.floor(Math.random()*del.length)].i; }
  st.orden=Object.assign({},opc||{},{tipo:tipo,mio:!!mio,t:0,gol:gol,hecho:false,remato:false});
  st.golDentro=false; st.ultimoRemate=null; st.conduce=0;
  if(st.own>=0) st.prox=Math.min(st.prox,0.35);   /* el que la tiene decide ya */
  return true;
}
/* qué hace el que tiene la pelota cuando hay una orden. true = ya decidió */
function _cvOrdenDecide(st,o,od){
  const J=st.jug, yo=st.own, a=_cvA(o,o.x);
  if(o.mio!==od.mio){
    /* el equipo que NO es el de la jugada la pierde: un pase malo al rival más cercano (no un teletransporte) */
    if(o.rol==="gk"&&st.atajada) return false;
    const r=_cvMasCercano(st,od.mio,o.x+(o.mio?0.08:-0.08),o.y,true); if(r<0) return false;
    _cvPasar(st,r,J[r].x,J[r].y,null,{elevado:false}); st.noToca=yo; return true;
  }
  if(o.rol==="gk"){ /* sale jugando al más adelantado que tenga cerca */ }
  const fin=od.gol, reb=od.variante==="rebote", enZona=a>=(od.t>4?CV_ORDEN.zona-0.04:CV_ORDEN.zona)&&Math.abs(o.y-0.5)<0.26;   /* con el reloj corriendo, le pega de más lejos */
  /* remata el que tiene que rematar apenas está en zona. Si la orden trae nombre (gol de fulano) los demás se la dan;
     si no trae (un remate cualquiera), remata el que esté en zona. Con el tiempo encima, remata el que la tenga */
  /* 7.9163 · en un gol con nombre NUNCA la mete otro (el relato decía "gol de Vidal" y en la cancha le pegaba el 10): si no le llega, corte y jugada armada para él */
  const ajeno=od.tipo==="gol"&&fin>=0&&fin!==yo, cualquiera=!od.quien||(od.t>CV_ORDEN.tope-3&&!ajeno);
  if(o.rol!=="gk"&&((enZona&&(fin<0||(reb&&!od.fase2?fin!==yo:fin===yo)||cualquiera))||(od.fase2&&fin===yo&&a>0.6)||(od.t>CV_ORDEN.tope-1.5&&a>0.6&&!ajeno))){
    /* 7.9163 · rebote: primero le pega OTRO y el arquero la da corta; autogol: el centro fuerte lo desvía un defensor */
    if(od.variante==="rebote"&&!od.fase2&&fin!==yo&&fin>=0){ _cvRematar(st,o,"atajada"); _cvAlCuerpo(st,fin); od.tiro1=od.t; return true; }
    if(od.variante==="autogol"&&_cvCentroAlDefensor(st,o,od)) return true;
    od.rematador=_cvRematar(st,o,od.tipo); od.remato=true; od.tRem=od.t; return true; }
  /* el que remata la tiene pero todavía está lejos: encara */
  if(fin===yo&&!(reb&&!od.fase2)&&!(st.conduce>0)){ st.conduce=_cvCl((CV_ORDEN.zona+0.02-a)*CV_FIS.L/7,0.3,1.4); st.prox=st.conduce+0.05; st._zig=Math.random()*6; return true; }
  /* pase hacia adelante: al que va a rematar si ya pasó la mitad; si no, al mejor ubicado adelante */
  let dest=-1;
  if(fin>=0&&fin!==yo&&!(reb&&!od.fase2)&&J[fin]&&(_cvA(J[fin],J[fin].x)>=a-0.04||a>0.5)) dest=fin;
  else { let mejor=-9; J.forEach((p,i)=>{ if(i===yo||p.mio!==o.mio||p.rol==="gk") return;
    const da=_cvA(p,p.x)-a, dist=Math.hypot((p.x-o.x)*CV_FIS.L,(p.y-o.y)*CV_FIS.A); if(da<0.03||dist<5||dist>38) return;
    const v=da-Math.abs(dist-18)*0.004; if(v>mejor){ mejor=v; dest=i; } }); }
  if(dest<0){ st.conduce=0.8; st.prox=0.85; st._zig=Math.random()*6; return true; }
  const q=J[dest], D=Math.hypot((q.x-o.x)*CV_FIS.L,(q.y-o.y)*CV_FIS.A), T=_cvCl(D/16,0.4,2.2);
  let tx=_cvCl(q.x+_cvCl((q.vx||0)*T,-7,7)/CV_FIS.L+(o.mio?0.02:-0.02),0.02,0.98), ty=_cvCl(q.y+_cvCl((q.vy||0)*T,-7,7)/CV_FIS.A,0.03,0.97);
  /* al pie (adonde va a estar): el que remata después encara solo hasta la zona. Largo: por arriba y al pie */
  const Dp=Math.hypot((tx-o.x)*CV_FIS.L,(ty-o.y)*CV_FIS.A);
  /* pase tenso: de más de 12 m va bombeado bajo y al pie a ~20 m/s (el raso de la física tarda 3,5 s en 20 m) */
  _cvPasar(st,dest,tx,ty,null,Dp>12?{elevado:true,h:0,T:_cvCl(Dp/20,0.6,2.2)}:{elevado:false}); st.noToca=yo; od.pases=(od.pases||0)+1;   /* largo: por arriba y al pie (raso tardaría 5 s) */
  return true;
}
/* el remate del gol de rebote va cerca del arquero (lo toca de verdad) y él la da corta para el que la empuja */
function _cvAlCuerpo(st,fin){
  const q=st.pase, b=st.ball, F=CV_FIS, g=q&&q.to>=0?st.jug[q.to]:null; if(!g) return; const T=q.dur, h=_cvRnd(0.3,1.2);
  q.alRebote=fin; q.x1=g.x; q.y1=g.y+_cvRnd(-0.9,0.9)/F.A; q.zFin=h/F.alto; _cvPatear(st,(q.x1-b.x)*F.L/T,(q.y1-b.y)*F.A/T,(h-(b.z||0)*F.alto+0.5*F.g*T*T)/T);
}
/* 7.9163 · el autogol con la física: el que ataca la tira fuerte al área y el defensor más cercano a su arco la desvía adentro */
function _cvCentroAlDefensor(st,o,od){
  const F=CV_FIS, a=_cvA(o,o.x); let m=-1, md=1e9;
  st.jug.forEach((p,i)=>{ if(p.mio===o.mio||p.rol==="gk"||p.fuera) return; const pa=_cvA({mio:o.mio},p.x), d=_cvDistM(p,o); if(pa<Math.max(a+0.02,0.8)||d<3||d>30) return; const v=d+Math.abs(p.y-0.5)*F.A*0.8; if(v<md){ md=v; m=i; } });
  if(m<0) return false;
  const q=st.jug[m], D=_cvDistM(q,o), yo=st.own, T=_cvCl(D/19,0.3,1.4);
  _cvPasar(st,m,q.x,q.y,null,{elevado:true,h:_cvRnd(0.1,0.5),T:T}); if(st.pase) st.pase.desvio={mio:od.mio,def:m};
  st.noToca=yo; od.remato=true; od.tRem=od.t; od.rematador=yo; return true;
}
function _cvDesvio(st){
  const s=st.pase, b=st.ball, F=CV_FIS; if(!s||!s.desvio) return false; const w=s.desvio, p=st.jug[w.def];
  if(!p||_cvDistM(p,b)>0.95||(b.z||0)*F.alto>1.9){ if(s.t>s.dur+0.6){ s.desvio=null; if(st.orden) st.orden.remato=false; } return false; }
  /* le pega mal: la pelota se le va a su propio arco */
  const x1=_cvX(w.mio,1.03), y1=_cvBpApuntaGol(st,_cvMasCercano(st,!w.mio,_cvX(w.mio,1),0.5,false)), dx=(x1-b.x)*F.L, dy=(y1-b.y)*F.A, T=_cvCl(Math.hypot(dx,dy)/_cvRnd(14,19),0.3,1.3), h=_cvRnd(0.1,1.4), z=(b.z||0)*F.alto;
  _cvAccion(p,z>1.2?"cabeza":"despeje",0.5); p._acc.t=0.2; st.ultToque=p.mio;
  _cvPatear(st,dx/T,dy/T,(h-z+0.5*F.g*T*T)/T);
  const kL=(_cvX(w.mio,1)-b.x)/((x1-b.x)||1e-6); if(Math.abs((b.y+(y1-b.y)*kL-0.5)*F.A)>3.4) b.vy=((0.5+(y1>0.5?1:-1)*0.04)-b.y)*F.A/(T*kL);
  st.pase={x0:b.x,y0:b.y,x1:x1,y1:y1,t:0,dur:T,to:_cvMasCercano(st,!w.mio,_cvX(w.mio,1),0.5,false),tiro:true,gol:true,sinAire:true,zFin:h/F.alto,de:w.def,autogol:true};
  return true;
}
/* cada paso: la orden envejece, se cumple (y avisa) o cae al guion */
function _cvOrdenPaso(st,P,dt){
  const od=st.orden; if(!od) return;
  od.t+=dt;
  if(od.aCorner){   /* 7.9156 · primer tiempo del córner: cuando la pelota sale por el fondo (o se acaba el plazo) viene el centro */
    /* 7.9164 · se ve salir la pelota y ahí corta la cámara, siempre: esperar a que caminaran al banderín y llegaran al área eran 6 s más */
    if(st.saque&&st.saque.tipo==="corner"&&st.saque.equipo===od.mio) od.salio=(od.salio||0)+dt;
    if(od.salio>0.7||od.t>(od.remato?CV_ORDEN.tope-1:5)) _cvOrdenCorner2(st,od);
    return;
  }
  /* 7.9164 · si la pelota se fue, el córner terminó: antes cada lateral le daba otros 9 s y uno podía durar 45 */
  if(od.corner&&st.saque&&!od.remato){ od.remato=true; od.tRem=od.tipo==="gol"?od.t-2:od.t; if(od.tipo!=="gol") st.ultimoRemate=st.ultimoRemate||"afuera"; }
  if(od.corner&&od.tipo==="gol"&&!od.remato){ const w=st.own>=0?st.jug[st.own]:null; od.perdida=w&&w.mio===!od.mio?(od.perdida||0)+dt:0; if(od.perdida>0.6){ od.remato=true; od.tRem=od.t-2; } }   /* la agarró el otro: se tira de nuevo */
  if(od.fase2&&od.tiro1!=null&&!od.extra2){ od.extra2=true; od.t=Math.min(od.t,CV_ORDEN.tope-4); }   /* con el rebote servido, hay tiempo de empujarla */
  if(od.corner&&od.tipo!=="gol"&&!od.remato&&st.own>=0&&st.jug[st.own].mio===!od.mio){ od.remato=true; od.tRem=od.t; st.ultimoRemate="despeje"; }
  if(od.tipo==="gol"){
    if(st.golDentro){ _cvOrdenGolListo(st,od); return; }
    if(od.t>CV_ORDEN.tope+(od.variante?3:0)+(od.remato?2.5:0)||(od.remato&&od.t-od.tRem>1.2&&(st.own>=0||st.saque))){   /* no salió: otro córner si era de cabeza; si no, la jugada de emergencia */
      st.orden=null; const c=od.ctx||{};
      if(od.parado&&!(od.intento>0)){ cvParadoArmar(st,{tipo:od.parado,mio:od.mio,res:"gol",gol:od.gol,quien:od.quien,min:od.min,ctx:c,cartel:od.cartel,tanda:od.tanda,intento:1}); return; }
      _cvArmarGol(st,od.mio?1:-1,od.quien,od.min,Object.assign({},c,{guion:true})); if(st.seq){ st.seq.deOrden=true; if(od.cartel) st.seq.cartel=od.cartel; } }
    return;
  }
  const listo=od.remato&&(st.ultimoRemate||st.saque||od.t-od.tRem>2.2);
  if(listo&&od.tanda&&od.t-od.tRem<1.3&&!od.visto){ if(st.own>=0||st.saque||st.ultimoRemate==="palo") od.visto=true; else return; }
  if(listo&&od.tanda) st.quieto=true;
  if(listo&&od.corner&&st.saque&&!st.ultimoRemate) st.ultimoRemate="afuera";
  if(listo||od.t>CV_ORDEN.tope+(od.remato?2.2:0)){ od.hecho=true; od.cumplida=!!listo; st.orden=null; st.ordenVista=st.ultimoRemate||null; st.ordenes=(st.ordenes||0)+1; cvRevelar(P||null,st); }
}
/* la pelota entró: festejo, saque del medio y repetición con la maquinaria del gol de siempre (st.seq ya "en la red") */
function _cvOrdenGolListo(st,od){
  const b=st.ball, a=_cvA({mio:od.mio},b.x), r=od.rematador>=0?od.rematador:od.gol;
  st.golDentro=false; st.orden=null; st.rechazo=null; st.soloDe=null; st.ordenes=(st.ordenes||0)+1; st.pase=null; st.own=-1; st.persigue=null; st.saque=null;
  const K=[{a:a,y:b.y,z:0,d:0,t:0},{a:a,y:b.y,z:0,d:0,t:0}];
  st.seq={tipo:"gol",lado:od.mio?1:-1,t:0,dur:st.golVisto?2.6:(od.mio?1.5:0.9),tGol:0,mio:od.mio,red:true,fisico:true,
    guion:{tipo:"jugada",K:K,R:[],dueno:-1,fin:r,mio:od.mio}, goleador:r, golTipo:od.parado||od.variante||"jugada", A:-1, B:-1, C:r, cartel:od.cartel||""};
  if(od.tanda){ st.seq.sinSaque=true; st.seq.quieto=true; st.seq.dur=1.3; }
}
/* ---------- la pantalla espera a la cancha ----------
   El motor ya sabe lo que pasó en este tramo; la pantalla del partido (marcador, relato, ¡GOOOL!, redes) NO se entera
   hasta que la cancha lo muestra. cvEsperar guarda "lo que falta pintar" y cvRevelar lo suelta. Nunca queda trabado:
   si la cancha no se está viendo o avanzando (otra pestaña, pausa, modo simular) no se espera, y hay un tope de reloj. */
function cvCanchaViva(P,conPausa){
  if(!_cvSt||!P||P.modo==="simular"||P.terminado) return false;
  if(typeof document!=="undefined"&&document.hidden) return false;
  if(!conPausa&&cvCongelada(P)) return false;
  const tres=(typeof C3D!=="undefined"&&C3D.est&&C3D.est.raf&&C3D.est.canvas&&C3D.est.canvas.isConnected&&!C3D.est.bp&&!C3D.est.rep);
  const dos=!!(_cvCanvas&&_cvRAF&&_cvCanvas.isConnected);
  return !!(tres||dos);
}
function cvEsperar(P,cb,topeS){
  const st=_cvSt; if(!st||!cvCanchaViva(P)) return false;
  if(st.espera) cvRevelar(P,st);
  const e=st.espera={cb:cb, P:P, tope:Date.now()+(topeS||14)*1000};
  P._celHasta=Math.max(P._celHasta||0,e.tope);
  /* en pausa la cancha está quieta: la espera no corre (ni se revela nada); sin cancha a la vista, se suelta al tiro */
  const chk=function(){ if(st.espera!==e) return;
    if(cvCanchaViva(P,true)&&cvCongelada(P)){ e.tope+=350; P._celHasta=Math.max(P._celHasta||0,e.tope); setTimeout(chk,350); return; }
    if(Date.now()>=e.tope||!cvCanchaViva(P,true)) cvRevelar(P,st); else setTimeout(chk,350); };
  setTimeout(chk,350);
  return true;
}
/* el partido se cerró: lo que la cancha aún debía mostrar ya no se muestra */
function cvSoltar(P){ const st=_cvSt; if(st&&st.espera&&st.espera.P===P) st.espera=null; if(P) P._celHasta=0; }
function cvOculto(P){ const st=_cvSt, e=st&&st.espera; return !!(e&&e.P===P&&P&&!P.terminado&&P.modo!=="simular"&&Date.now()<e.tope); }
/* la red de seguridad de los que pintan: hay un gol en el marcador del motor que la cancha todavía no jugó (un penal o un
   tiro libre resueltos solos, un córner: no pasan por el aviso del tramo). true = no pintes todavía; repintar corre después */
function cvGolSinVer(P,repintar){
  const st=_cvSt; if(!st||!P) return false;
  if(cvOculto(P)) return true;
  if(st.golVisto) return false;   /* 7.9156 · la cancha ya lo mostró (VAR o córner): se pinta al tiro */
  const mk=_cvMarcador(P);
  if((mk.yo>st.lastYo||mk.otro>st.lastOtro)&&(!st.seq||st.seq.red)&&!st.espera&&!st.bpVivo&&cvCanchaViva(P)&&cvEsperar(P,repintar,20)){ st._espGol=true; return true; }
  return false;
}
function cvRevelar(P,st){
  st=st||_cvSt; const e=st&&st.espera; if(!e) return false;
  st.espera=null; P=e.P;
  /* el reloj sigue esperando lo que queda del festejo (lo alarga la pantalla de gol y la repetición) */
  if(P) P._celHasta=Date.now()+(st.seq?Math.max(0.3,Math.min(9,st.seq.dur-st.seq.t)):0.25)*1000;
  try{ e.cb(); }catch(err){ if(typeof console!=="undefined") console.error("cvRevelar",err); }
  return true;
}
/* el motor avisa lo que pasó en el tramo. Devuelve true si la pantalla tiene que ESPERAR a la cancha (cb pinta después) */
function cvEventoMotor(P,ev,cb){
  const st=_cvSt; if(!st||!ev||!cvCanchaViva(P)||st.seq||st.orden||st.bpVivo||st.espera||st.parado) return false;
  let tipo=null, mio=true;
  if(ev.tipo==="gol"||ev.tipo==="golRival"){ if(!cvEsperar(P,cb,20)) return false; st._espGol=true; return true; }   /* la arma _cvStep al ver el marcador */
  /* 7.9156 · EL GOL SE VE ANTES DEL VAR: primero entra la pelota, la gente lo grita y recién ahí el juez va al monitor (antes el
     cartel "revisando gol" salía sin que nadie hubiera visto nada, y si valía, la jugada venía DESPUÉS de la revisión) */
  if(ev.tipo==="varCheck"&&(ev.kind==="gol"||ev.kind==="golRival")&&ev.pre&&ev.pre.j){
    if(!cvEsperar(P,cb,24)) return false;
    ev._visto=true; cvGolAntes(st,P,ev.kind==="gol",ev.pre,ev.min,"En revisión…"); return true;
  }
  /* los remates se muestran a 1x y 2x; a 4x el partido va de resumen y solo se ven los goles */
  if(typeof VEL_PARTIDO!=="undefined"&&VEL_PARTIDO<200) return false;
  if(ev.tipo==="chance"){ if(ev._alArco==null) ev._alArco=Math.random()<0.5; tipo=ev._alArco?"atajada":"afuera"; mio=true; }
  else if(ev.tipo==="atajada"){ tipo="atajada"; mio=!!ev.aFavor; }
  /* 7.9156 · el córner del motor se tira en la cancha: el arquero la saca al córner, van al área, centro y lo que salga */
  if(ev.tipo==="corner"&&ev.pre){
    /* 7.9163 · el relato cuenta lo que se VIO: si la sacó con los puños o la despejó otro, eso dice */
    const cuenta=function(){ if(ev.pre.res!=="gol"&&st.ordenVista!==undefined) ev.pre.res={atajada:"atajada",rechazo:"rechazo",despeje:"despeje"}[st.ordenVista]||"afuera"; cb(); };
    st.ordenVista=undefined; if(!cvEsperar(P,cuenta,34)) return false;
    ev._visto=true; if(!cvOrdenarCorner(st,P,ev.aFavor!==false,ev.pre,ev.min)) cvRevelar(P,st); return true;
  }
  /* 7.9163 · el penal (los dos) y el tiro libre que se resuelven solos se patean en la cancha antes de contarse */
  if((ev.tipo==="penal"||ev.tipo==="penalRival"||ev.tipo==="tiroLibre")&&ev.pre){
    if(!cvEsperar(P,cb,22)) return false;
    ev._visto=true; if(!cvParadoDelMotor(st,P,ev)) cvRevelar(P,st); return true;
  }
  if(!tipo) return false;
  if(!cvEsperar(P,cb,CV_ORDEN.tope+3)) return false;
  if(!cvOrdenar(st,tipo,mio,{})){ cvRevelar(P,st); return true; }
  return true;
}
/* un gol que la cancha juega ANTES de que suba el marcador (VAR, córner): st.golVisto evita que se arme dos veces */
function cvGolAntes(st,P,mio,pre,min,cartel){
  const noms=_cvNombres(P), q=pre.j&&pre.j.n, ctx={tipo:pre.tipo,noms:noms};
  st._espGol=true; st.golVisto={mio:!!mio};
  if(!cvGolEnCancha(st,mio,q,min,ctx,cartel||"")) _cvArmarGol(st,mio?1:-1,q,min,Object.assign({},ctx,{guion:true}));
  if(st.seq) st.seq.cartel=cartel||"";
}
/* el VAR lo anuló: se apaga el festejo y saca el arquero (nada de saque del medio) */
function cvGolAnulado(P){
  const st=_cvSt; if(!st||!st.golVisto) return false; const mio=st.golVisto.mio; st.golVisto=null;
  if(st.seq){ st.seq.anulado=true; st.seq.sinSaque=true; st.seq.cartel="Gol anulado"; st.seq.dur=st.seq.t+0.9; } else _cvSacaArquero(st,!mio);
  return true;
}
function _cvSacaArquero(st,equipo){
  const k=_cvMasCercano(st,equipo,_cvX(equipo,0.03),0.5,false); st.pase=null; st.own=-1; st.persigue=null; st.ball.vx=st.ball.vy=st.ball.vz=0;
  st.saque={tipo:"arco",equipo:equipo,x:_cvX(equipo,0.055),y:0.46,quien:k,gk:k,t:1};
}
/* 7.9156 · córner pedido por el motor, en dos tiempos: (1) la jugada que lo provoca, (2) el centro, con el resultado que ya
   decidió el motor (pre.res: gol · atajada · afuera · despeje) */
function cvOrdenarCorner(st,P,mio,pre,min){
  const noms=_cvNombres(P), q=pre.j&&pre.j.n;
  return cvOrdenar(st,"atajada",mio,{aCorner:true,tope:CV_ORDEN.tope,luego:{tipo:pre.res,quien:q,min:min,corner:true,tope:9,
    gol:mio?_cvIdxGoleador(st.jug,q,noms):-1,ctx:{tipo:"cabeza",noms:noms},cartel:pre.res==="gol"?_cvCartel(mio,{tipo:"cabeza"},min)+(q||"")+" "+min+"'":""}});
}
function _cvOrdenCorner2(st,od){
  const L=od.luego; if(L.tipo==="gol"){ st._espGol=true; st.golVisto={mio:od.mio}; }
  cvParadoArmar(st,{tipo:"corner",mio:od.mio,res:L.tipo,gol:L.gol,quien:L.quien,min:L.min,ctx:L.ctx,cartel:L.cartel});   /* corte y ya están todos en el área */
}
/* dónde se para cada uno mientras se tira el córner (metros desde el arco que se ataca) */
const CV_AREA=[[7,-3.5],[9.5,0],[6,3],[11,-6],[10.5,5],[4.8,0.8],[13.5,-1.5],[17,6],[20,-7],[26,2]];
function _cvPuestoCorner(st,p,i){
  const q=st.saque, ata=p.mio===q.equipo, l=st.jug.map((x,k)=>({x:x,k:k})).filter(c=>c.x.mio===p.mio&&c.x.rol!=="gk"&&c.k!==q.quien).sort((a,b)=>b.x.hx*(b.x.mio===true?1:-1)-a.x.hx*(a.x.mio===true?1:-1));
  let n=l.findIndex(c=>c.k===i); if(n<0) return null;
  if(!ata) n=l.length-1-n;   /* atacan primero los de adelante; defienden primero los de atrás */
  const s=CV_AREA[n]; if(!s||(ata&&n>=8)) return null;
  return {x:_cvX(q.equipo,1-(s[0]-(ata?0:0.9))/CV_FIS.L), y:0.5+(s[1]+(ata?0:0.5))/CV_FIS.A};
}
/* el dueño decide: pase (con chance de intercepción) o remate si está cerca del arco */
function _cvDecidir(st,P){
  const o=st.jug[st.own]; if(!o) return;
  /* 7.9134 · el arquero ya preparó el lanzamiento: sale con la mano */
  if(o.rol==="gk"&&o._acc&&o._acc.tipo==="lanza"&&o._lanzaA!=null){ const c=o._lanzaA; o._lanzaA=null; if(_cvLanzar(st,c)) return; }
  if(st.orden&&!st.orden.hecho&&!st.bpVivo&&_cvOrdenDecide(st,o,st.orden)) return;   /* 7.9150 · la jugada que dijo el motor */
  const dom=_cvDominio(P)*(o.mio?1:-1);
  const a=_cvA(o,o.x);
  /* 7.9129 · en la jugada viva del balón parado (st.bpVivo) el que la agarra en el área le pega al tiro, y el que defiende
     en su área la revienta: un rebote se define en 2–4 s, no queda dando vueltas */
  const bpv=st.bpVivo, ataBp=bpv&&o.mio===bpv.equipo;
  if(bpv&&!ataBp&&a<0.3&&o.rol!=="gk"){
    const lej=st.jug.map((p,i)=>({p:p,i:i})).filter(c=>c.p.mio===o.mio&&c.i!==st.own&&c.p.rol!=="gk").sort((c1,c2)=>_cvA(c2.p,c2.p.x)-_cvA(c1.p,c1.p.x))[0];
    if(lej){ _cvPasar(st,lej.i,lej.p.x,lej.p.y); _cvAccion(o,"despeje",0.55,{fuerza:1}); return; }
  }
  /* 7.9150 · FUERA del balón parado nadie remata por su cuenta: los remates del partido son los que cuenta el motor
     (cvOrdenar). Antes la cancha inventaba ~1 remate cada 40 s que no existía en las estadísticas ni en el relato */
  if(bpv && a>0.8 && Math.random()<(ataBp?(a>0.845?0.65:0.3):0.16)){
    _cvRematar(st,o,_cvBpGol(st,o)?"gol":(Math.random()<0.4?"afuera":"atajada"));
    return;
  }
  /* 7.9111 · a veces encara: conduce hacia adelante un rato en vez de soltarla al tiro */
  if(a<0.74 && !(st.conduce>0) && Math.random()<0.3){ st.conduce=_cvRnd(0.7,1.5); st.prox=st.conduce+0.05; st._zig=Math.random()*6;
    if(o._acc&&o._acc.previa) o._acc.dur=Math.min(o._acc.dur,o._acc.t+0.12);   /* amagó y siguió: la pierna vuelve suave */
    return; }
  const comp=st.jug.map((p,i)=>({p:p,i:i})).filter(c=>c.p.mio===o.mio&&c.i!==st.own&&c.p.rol!=="gk");
  const plO=st.pl&&!bpv?(o.mio===true?st.pl.mio:st.pl.riv):null;   /* 7.9156 · lo que pidió el técnico */
  const peso=c=>{ const da=_cvA(c.p,c.p.x)-a, dist=Math.hypot(c.p.x-o.x,(c.p.y-o.y)*0.65);
    return Math.exp(da*3.2)*(dist<0.06?0.2:1)*(dist>0.3?(plO&&plO.juego==="directo"?1:0.35):1)*(dist>0.42?0.4:1)*_cvPesoOrden(plO,c.p,dist); };   /* 7.9128 · menos pelotazo: el pase corto manda */
  let tot=0; comp.forEach(c=>{ c.w=peso(c); tot+=c.w; });
  let r=Math.random()*tot, elegido=comp[0];
  for(const c of comp){ r-=c.w; if(r<=0){ elegido=c; break; } }
  if(!elegido) return;
  const pInt=_cvCl(0.17-dom*0.1,0.05,0.32), banda=Math.abs(elegido.p.y-0.5)>0.27;
  /* 7.9163 · a veces el pase a la banda se va largo y hay lateral, que se hace con las manos (en 6 minutos de juego no salía ni una pelota) */
  if(!bpv&&!st.orden&&banda&&o.rol!=="gk"&&st.t-(st._ultLat==null?-20:st._ultLat)>28&&Math.random()<0.14){ st._ultLat=st.t;
    const s=elegido.p.y<0.5?-1:1, y1=s<0?-4/CV_FIS.A:1+4/CV_FIS.A, x1=_cvCl(elegido.p.x+(o.mio?0.05:-0.05),0.04,0.96), D=Math.hypot((x1-o.x)*CV_FIS.L,(y1-o.y)*CV_FIS.A);
    _cvPasar(st,elegido.i,x1,y1,null,{elevado:D>24}); return;
  }
  if(Math.random()<pInt){
    const mx=(o.x+elegido.p.x)/2, my=(o.y+elegido.p.y)/2;
    _cvPasar(st,_cvMasCercano(st,!o.mio,mx,my,true),mx,my);
  } else {
    /* 7.9130 · el pase va adonde el compañero VA A ESTAR (al espacio): con la inercia, apuntarle a donde estaba lo hacía
       llegar tarde a todo (y casi no había cabezazos) */
    const q=elegido.p, D=Math.hypot((q.x-o.x)*CV_FIS.L,(q.y-o.y)*CV_FIS.A), T=_cvCl(D/16,0.4,2.2);
    const lx=_cvCl((q.vx||0)*T,-7,7)/CV_FIS.L, ly=_cvCl((q.vy||0)*T,-7,7)/CV_FIS.A;
    _cvPasar(st,elegido.i,_cvCl(q.x+lx+(o.mio?0.02:-0.02),0.02,0.98),_cvCl(q.y+ly,0.03,0.97));
  }
}
/* velocidad tope: nadie se teletransporta ni tirita. 7.9127 · en METROS por segundo (antes en fracción de cancha: a lo
   largo corrían a 13–35 m/s). vmax viejo ×42 → trote ~5,5 m/s, presión ~7, pique tope 9 (un velocista de fútbol). */
/* velocidad tope: nadie se teletransporta ni tirita. 7.9127 · en METROS por segundo.
   7.9129 · INERCIA (el autor: "todavía hay robotismo"): antes el jugador iba a la velocidad pedida al instante y cambiaba
   de dirección en seco. Ahora tiene velocidad propia (p.vx/p.vy, m/s): quiere ir al objetivo frenando al llegar
   (v = √(2·frenada·distancia)) y la velocidad real se le acerca con aceleración humana: arrancar ~4,5 m/s², frenar o
   cambiar de rumbo ~7 m/s² (el arquero que se tira, 13). Los giros salen en curva y el pique tiene arranque. */
function _cvMover(p,tx,ty,vmax,dt,acel){
  const x0=p.x, y0=p.y, F=CV_FIS;
  const dx=(tx-p.x)*F.L, dy=(ty-p.y)*F.A, d=Math.hypot(dx,dy), vm=Math.min(9,vmax*42);
  let vx=p.vx||0, vy=p.vy||0;
  const v=Math.hypot(vx,vy);
  if(d<0.04&&v<0.4){ p.x=tx; p.y=ty; p.vx=p.vy=0; _cvAnimar(p,x0,y0,dt); return; }
  const frena=acel||(p.rol==="gk"&&(p._dive||0)>0.05?F.acelArq:F.frena), arranca=acel||(p.rol==="gk"&&(p._dive||0)>0.05?F.acelArq:F.acel);
  const vd=Math.min(vm,Math.sqrt(2*frena*Math.max(0,d-0.03))), vdx=d>1e-6?dx/d*vd:0, vdy=d>1e-6?dy/d*vd:0;
  let ax=vdx-vx, ay=vdy-vy; const da=Math.hypot(ax,ay), lim=(vd>v?arranca:frena)*dt;
  if(da>lim){ ax*=lim/da; ay*=lim/da; }
  vx+=ax; vy+=ay; p.vx=vx; p.vy=vy;
  p.x+=vx*dt/F.L; p.y+=vy*dt/F.A; const bx=PARADO.orilla/F.L, by=PARADO.orilla/F.A;   /* 7.9163 · la valla de publicidad también para a la gente */
  if(p.fuera){ _cvAnimar(p,x0,y0,dt); return; }   /* el expulsado sí pasa: se va por el túnel */
  if(p.x<-bx||p.x>1+bx){ p.x=_cvCl(p.x,-bx,1+bx); p.vx=0; } if(p.y<-by||p.y>1+by){ p.y=_cvCl(p.y,-by,1+by); p.vy=0; }
  _cvAnimar(p,x0,y0,dt);
}
/* alguien aparece en otro lado (saque del medio, jugada armada, balón parado): llega quieto, sin la inercia de antes */
function _cvQuieto(p){ p.vx=p.vy=0; }
/* 7.9111 · para el dibujo cenital: hacia dónde mira, qué tan rápido va y en qué parte de la zancada está */
function _cvAnimar(p,x0,y0,dt){
  if(!(dt>0)) return;
  const mx=(p.x-x0)*105, my=(p.y-y0)*68, m=Math.hypot(mx,my), v=m/dt;   /* metros y m/s */
  p._vel=(p._vel||0)*0.8+Math.min(9,v)*0.2*0.14;
  p._paso=((p._paso||0)+m*2.4)%(Math.PI*2);
  if(m>0.004){ const a=Math.atan2(my,mx), da=Math.atan2(Math.sin(a-(p._ang||0)),Math.cos(a-(p._ang||0))); p._ang=(p._ang||0)+da*Math.min(1,dt*9); }
}
/* la pelota libre: vuela (gravedad + aire), pica (pierde fuerza) y rueda (roce del pasto) */
function _cvFisicaPelota(st,dt){
  const b=st.ball, F=CV_FIS; let z=(b.z||0)*F.alto;
  b.vx=b.vx||0; b.vy=b.vy||0; b.vz=b.vz||0;
  if(z>0.002||b.vz>0){
    b.vz-=F.g*dt;
    if(st.pase&&st.pase.rosca) b.vy+=st.pase.rosca*dt;   /* 7.9163 · la comba del tiro libre y del centro: dobla en el aire */
    if(!(st.pase&&st.pase.sinAire)){ const v=Math.hypot(b.vx,b.vy,b.vz), k=Math.max(0,1-F.aire*v*dt); b.vx*=k; b.vy*=k; b.vz*=k; }
    z+=b.vz*dt;
    if(z<=0){ z=0; if(b.vz<-1.6){ b.vz=-b.vz*F.rebote; b.vx*=0.8; b.vy*=0.8; st.botes=(st.botes||0)+1; } else b.vz=0; }
  } else {
    const v=Math.hypot(b.vx,b.vy), nv=Math.max(0,v-F.roce*dt*(v<2?1.6:1));
    if(v>0){ b.vx*=nv/v; b.vy*=nv/v; } b.vz=0; z=0;
  }
  b.x+=b.vx*dt/F.L; b.y+=b.vy*dt/F.A; b.z=z/F.alto;
}
/* 7.9154 · LA PELOTA ADENTRO DEL ARCO: sigue viva hasta la red (antes se frenaba en seco apenas cruzaba la línea y nunca la
   tocaba). La red la frena, la devuelve apenas y la pelota cae y queda botando adentro. Mismas medidas que la red 3D. */
const CV_RED={techo:1.2,fondo:1.85,alto:2.38,ancho:3.66,cede:0.28};
function cvPelotaEnRed(st){
  const b=st.ball, F=CV_FIS, R=CV_RED, lado=b.x>0.5?1:-1, h=(b.z||0)*F.alto, m=(b.y-0.5)*F.A;
  let prof=(lado>0?b.x-1:-b.x)*F.L; const tope=R.fondo-(R.fondo-R.techo)*Math.min(1,h/R.alto)-0.11+R.cede;
  if(prof>tope){ prof=tope; if(!st.redToco){ st.redToco=true; st.redVibra=1; st.redLado=lado; } b.vx=-Math.sign(b.vx||lado)*Math.min(1.5,Math.abs(b.vx)*0.07); b.vy*=0.35; b.vz=Math.min(0.4,(b.vz||0)*0.4); }
  else if(prof<0.2&&b.vx*lado<0){ prof=Math.max(prof,0.12); b.vx=0; }
  b.x=lado>0?1+prof/F.L:-prof/F.L;
  if(Math.abs(m)>R.ancho-0.14){ b.y=0.5+Math.sign(m)*(R.ancho-0.14)/F.A; b.vy*=-0.2; b.vx*=0.6; }
  if(h>R.alto-0.12){ b.z=(R.alto-0.12)/F.alto; b.vz=-Math.abs(b.vz||0)*0.15; b.vx*=0.7; }
}
function _cvDistM(p,b){ return Math.hypot((p.x-b.x)*CV_FIS.L,(p.y-b.y)*CV_FIS.A); }
/* el que llega la controla: primer toque que la duerme (si viene alta, con el pecho o de cabeza baja) */
function _cvControlar(st,i){
  const b=st.ball, zM=(b.z||0)*CV_FIS.alto, p=st.jug[i], vel=Math.hypot(b.vx||0,b.vy||0);
  st.own=i; st.pase=null; st.persigue=null; b.vx=b.vy=b.vz=0; st.noToca=null;
  st.ultToque=p.mio; st.prox=st.bpVivo?_cvRnd(0.25,0.7):_cvRnd(0.9,2.1); st.toque=0;
  if(st.orden&&!st.orden.hecho&&!st.bpVivo) st.prox=p.mio===st.orden.mio?_cvRnd(0.4,0.65):_cvRnd(0.3,0.5);   /* 7.9150 · la jugada del motor no se demora */   /* 7.9128 · ~1,5 s con la pelota antes de soltarla (antes 0,9: ritmo de futbolito); en un rebote, al tiro */
  /* 7.9128 · el primer toque depende de cómo viene: al pie, con el muslo, con el pecho (la baja y cae) o de cabeza */
  if(st.atajada&&st.atajada.gk===i) return;
  const tipo=p.rol==="gk"&&zM>0.6?"atrapa":(zM<0.35?"control":(zM<0.95?"muslo":(zM<1.65?"pecho":"cabeza")));
  _cvAccion(p,tipo,tipo==="control"?0.3+Math.min(0.2,vel*0.015):0.55,{alto:zM});
  if(zM>0.35&&tipo!=="atrapa"){ b.z=Math.min(zM,1.5)/CV_FIS.alto; st.prox=Math.max(st.prox,0.75); }   /* la pelota baja al pie */
  else b.z=0;
}
/* 7.9128 · duelo aéreo: la pelota viene alta (1,5–2,9 m) y hay alguien abajo. Saltan; gana el de mejor salto
   (defensas y delanteros cabecean mejor) y la cabecea: al arco si está cerca, despeje si defiende, si no, a un compañero */
function _cvCabezazo(st,P){
  const b=st.ball, zM=(b.z||0)*CV_FIS.alto;
  if(zM<1.6||zM>2.9||(st.cabezaT||0)>0||(b.vz||0)>2.5) return false;
  const cerca=st.jug.map((p,i)=>({p:p,i:i,d:_cvDistM(p,b)})).filter(c=>c.d<1.5&&c.p.rol!=="gk"&&!c.p.fuera&&c.i!==st.noToca).sort((a,c)=>a.d-c.d);
  if(!cerca.length) return false;
  /* a qué altura le va a llegar: si al jugador le llega al pecho, la para con el pecho (no se cabecea desde un metro antes) */
  const vh=Math.max(1,Math.hypot(b.vx||0,b.vy||0)), tt=cerca[0].d/vh, zp=zM+(b.vz||0)*tt-0.5*CV_FIS.g*tt*tt;
  if(zp<1.65) return false;
  const rival=cerca.find(c=>c.p.mio!==cerca[0].p.mio);
  const salto=c=>(c.p.rol==="def"||c.p.rol==="fwd"?1.15:1)*(1.3-c.d*0.4)*_cvRnd(0.7,1.3);
  let gana=rival&&salto(rival)>salto(cerca[0])?rival:cerca[0];
  /* 7.9156 · en el córner del motor gana el que tiene que ganar: el que cabecea, o el que despeja */
  const odK=st.orden&&st.orden.corner&&!st.orden.remato?st.orden:null;
  if(odK){ const lado=odK.tipo==="despeje"?!odK.mio:odK.mio, c=cerca.find(x=>odK.tipo!=="despeje"&&x.i===odK.gol)||cerca.find(x=>x.p.mio===lado); if(c) gana=c; }
  /* 7.9163 · con el remate pedido, la pelota pasa por encima de los demás hasta el que la va a buscar (antes la peinaba el del primer palo) */
  if(odK&&odK.tipo!=="despeje"&&st.pase&&st.pase.to===odK.gol&&!cerca.some(x=>x.i===odK.gol)) return false;
  const pierde=gana===cerca[0]?rival:cerca[0];
  const g=gana.p; st.cabezaT=0.35; st.ultToque=g.mio; st.persigue=null; st.noToca=null;
  _cvAccion(g,"cabeza",0.65,{salto:Math.min(0.55,Math.max(0.1,zM-1.75)),alto:zM});
  if(pierde) _cvAccion(pierde.p,"salto",0.6,{salto:Math.min(0.45,Math.max(0.05,zM-1.85))});
  const a=_cvA(g,g.x), dom=_cvEquipoDueno(st);
  /* 7.9150 · de cabeza al arco solo en el balón parado vivo o cuando es el remate que pidió el motor (con su resultado) */
  const odC=(st.orden&&!st.orden.hecho&&!st.orden.remato&&!st.bpVivo&&st.orden.mio===g.mio)?st.orden:null;
  if(a>0.84&&Math.abs(g.y-0.5)<0.2&&(st.bpVivo||odC)){
    if(odC){ odC.remato=true; odC.tRem=odC.t; odC.rematador=gana.i; }
    /* cabezazo al arco: como un remate flojo (12–17 m/s) que va al arquero; el gol lo decide el motor */
    const gk=_cvMasCercano(st,!g.mio,_cvX(g.mio,1),0.5,false), gol=odC?odC.tipo==="gol":_cvBpGol(st,g), afuera=odC?odC.tipo==="afuera":(!gol&&Math.random()<0.5);
    const y1=gol?_cvBpApuntaGol(st,gk):0.5+(afuera?_cvRnd(0.06,0.11)*(Math.random()<0.5?-1:1):_cvRnd(-0.04,0.04));
    const x1=_cvX(g.mio,gol?1.03:(afuera?1.02:0.985)), dx=(x1-b.x)*CV_FIS.L, dy=(y1-b.y)*CV_FIS.A, D=Math.max(1,Math.hypot(dx,dy)), T=_cvCl(D/_cvRnd(12,17),0.35,1.2);
    const zFin=gol?_cvRnd(0.01,0.15):(afuera?_cvRnd(0.02,0.3):_cvRnd(0.0,0.17));
    _cvPatear(st,dx/T,dy/T,(zFin*CV_FIS.alto-zM+0.5*CV_FIS.g*T*T)/T);
    st.pase={x0:b.x,y0:b.y,x1:x1,y1:y1,t:0,dur:T,to:gk,tiro:true,afuera:afuera,gol:gol,zFin:zFin,sinAire:true,cabeza:true,de:gana.i};
    return true;
  }
  if(a<0.35){
    /* despeje de cabeza: lejos y alto, hacia afuera del área */
    const dir=_cvX(g.mio,1)>0.5?1:-1, vx=dir*_cvRnd(8,11), vy=_cvRnd(-4,4);
    _cvPatear(st,vx,vy,_cvRnd(5,7.5)); st.pase=null; _cvAccion(g,"cabeza",0.65,{salto:0.3,despeje:true});
    if(odK&&odK.tipo!=="gol"&&g.mio!==odK.mio){ odK.remato=true; odK.tRem=odK.t; st.ultimoRemate="despeje"; }
    return true;
  }
  /* peinada a un compañero cercano */
  const comp=st.jug.map((p,i)=>({p:p,i:i})).filter(c=>c.p.mio===g.mio&&c.p!==g&&c.p.rol!=="gk").sort((c1,c2)=>Math.hypot(c1.p.x-g.x,c1.p.y-g.y)-Math.hypot(c2.p.x-g.x,c2.p.y-g.y))[0];
  /* la cabeza no es un pie: sale a ~12 m/s como mucho (antes una peinada a un compañero lejano iba a 36 m/s) */
  if(comp){ const dx=(comp.p.x-b.x)*CV_FIS.L, dy=(comp.p.y-b.y)*CV_FIS.A, D=Math.max(1,Math.hypot(dx,dy));
    const vh=Math.min(10.5,D/0.8), vz=_cvCl(D*0.35,1.5,6), T=(vz+Math.sqrt(vz*vz+2*CV_FIS.g*zM))/CV_FIS.g, lleg=Math.min(D,vh*T);
    _cvPatear(st,dx/D*vh,dy/D*vh,vz);
    st.pase={x0:b.x,y0:b.y,x1:b.x+dx/D*lleg/CV_FIS.L,y1:b.y+dy/D*lleg/CV_FIS.A,t:0,dur:T,to:comp.i,elevado:true}; }
  return true;
}
/* 7.9128 · pelota dividida: llegan los dos a la vez. A veces uno la gana limpio; si no, chocan y la pelota salta */
function _cvDividida(st){
  const b=st.ball; if(!st.persigue||st.persigue.length<2||(st.divT||0)>0||(b.z||0)*CV_FIS.alto>1) return false;
  const a=st.jug[st.persigue[0]], c=st.jug[st.persigue[1]]; if(!a||!c) return false;
  const da=_cvDistM(a,b), dc=_cvDistM(c,b);
  if(da>1.3||dc>1.3||Math.abs(da-dc)>0.35) return false;
  st.divT=0.7;
  if(Math.random()<0.75){ _cvControlar(st,da<dc?st.persigue[0]:st.persigue[1]); return true; }
  _cvAccion(a,"dividida",0.55); _cvAccion(c,"dividida",0.55);
  const ang=Math.random()*Math.PI*2, v=_cvRnd(3,7);
  _cvPatear(st,Math.cos(ang)*v,Math.sin(ang)*v,_cvRnd(0.8,3)); st.pase=null; st.ultToque=Math.random()<0.5;
  return true;
}
/* 7.9128 · quite: el que presiona llega al que conduce y mete la pierna. Si la toca, queda dividida */
function _cvQuite(st,dt,pres){
  if(st.own<0||pres<0||st.atajada||(st.divT||0)>0) return false;
  const o=st.jug[st.own], q=st.jug[pres]; if(!o||!q||o.rol==="gk") return false;
  const d=Math.hypot((o.x-q.x)*CV_FIS.L,(o.y-q.y)*CV_FIS.A); if(d>1.1) return false;
  const od=st.orden&&!st.orden.hecho&&!st.bpVivo?st.orden:null;
  if(od&&o.mio===od.mio) return false;                 /* 7.9150 · la jugada del motor: al que ataca no se la quitan */
  if(Math.random()>dt*(od?2.2:0.08)) return false;   /* ~1 quite cada 12 s de presión encima (7.9129: con inercia el que marca se queda más rato pegado) */
  st.divT=0.6; const b=st.ball;
  /* 7.9134 · 4 de cada 10 son barridas de verdad (se tira al pasto, desliza y se para: 1,4 s; el maniquí usa la animación
     Slide de la UAL2); el resto, entrada de pie */
  const barr=Math.random()<0.4;
  _cvAccion(q,"entrada",barr?1.4:0.6,barr?{barrida:true}:null); _cvAccion(o,"dividida",0.45);
  const ang=Math.atan2((b.y-q.y)*CV_FIS.A,(b.x-q.x)*CV_FIS.L)+_cvRnd(-0.9,0.9), v=_cvRnd(3,8);
  st.own=-1; st.pase=null; st.ultToque=q.mio; _cvPatear(st,Math.cos(ang)*v,Math.sin(ang)*v,_cvRnd(0,1.5));
  st.persigue=[_cvMasCercano(st,true,b.x,b.y,true),_cvMasCercano(st,false,b.x,b.y,true)];
  return true;
}
/* 7.9127 · pelota afuera: lateral, córner o saque de arco (según quién la tocó último) */
function _cvSalida(st){
  const b=st.ball; if(b.x>=0&&b.x<=1&&b.y>=0&&b.y<=1) return false;
  /* 7.9129 · el remate que el motor de la jugada interna decidió gol cruza la línea entre los palos: queda en la red */
  if(st.golDentro) return true;
  if(st.pase&&st.pase.gol&&(b.x>1||b.x<0)&&Math.abs((b.y-0.5)*CV_FIS.A)<3.66&&(b.z||0)*CV_FIS.alto<2.44){
    st.golDentro=true; st.golDe=st.pase.de; st.pase=null; st.own=-1; st.persigue=null;
    st.redToco=false; cvPelotaEnRed(st);   /* 7.9154 · sigue con su velocidad hasta la red */
    return true;
  }
  const ult=st.ultToque!=null?st.ultToque:true, q={t:1.0};
  if(b.y<0||b.y>1){
    q.tipo="lateral"; q.x=_cvCl(b.x,0.02,0.98); q.y=b.y<0?0:1; q.equipo=!ult;
  } else {
    const fondoRival=b.x>1;   /* el fondo del arco de los rivales (mi equipo ataca hacia x=1) */
    const defiende=!fondoRival;   /* true = defiende "mio" */
    if(ult===defiende){ q.tipo="corner"; q.equipo=!defiende; q.x=fondoRival?1:0; q.y=b.y<0.5?0:1; q.t=2.2; }   /* 7.9156 · da tiempo a que lleguen al área */
    else { q.tipo="arco"; q.equipo=defiende; q.x=_cvX(defiende,0.055); q.y=0.5+(Math.random()-0.5)*0.12; }
  }
  q.quien=q.tipo==="arco"?_cvMasCercano(st,q.equipo,_cvX(q.equipo,0.03),0.5,false):_cvMasCercano(st,q.equipo,q.x,q.y,true);
  if(q.tipo==="arco") q.gk=q.quien;
  st.saque=q; st.pase=null; st.own=-1; st.persigue=null; st.ultimaSalida=q.tipo;   /* 7.9163 · la pelota no se frena en la línea: sigue hasta la valla (pelota-parada.js) */
  return true;
}
function _cvJuego(st,P,dt){
  const b=st.ball;
  if(st.saque){
    _cvSaquePaso(st,P,dt);   /* 7.9163 · js/pelota-parada.js: el que saca trae la pelota, la pone (o la tira con las manos) y recién ahí sale */
  } else if(st.own>=0){
    /* con dueño: conduce a toques (la pelota se adelanta y la vuelve a tocar), no pegada al pie */
    const o=st.jug[st.own], ang=o._ang||0, va=Math.min(1,(o._vel||0)/0.5);
    st.toque=(st.toque||0)+dt*(2.6+va*1.8);
    const delante=0.35+va*(0.45+0.55*Math.abs(Math.sin(st.toque*Math.PI)));
    const tx=o.x+Math.cos(ang)*delante/CV_FIS.L, ty=o.y+Math.sin(ang)*delante/CV_FIS.A;
    const atajada=st.atajada&&st.atajada.gk===st.own;
    /* se acerca al pie/las manos sin teletransporte: como mucho 12 m/s (el arquero que la agarra a 2 m la trae, no la chupa) */
    let kx=(tx-b.x)*Math.min(1,dt*(atajada?20:9)), ky=(ty-b.y)*Math.min(1,dt*(atajada?20:9));
    const paso=Math.hypot(kx*CV_FIS.L,ky*CV_FIS.A), tope=12*dt; if(paso>tope){ kx*=tope/paso; ky*=tope/paso; }
    b.x+=kx; b.y+=ky; b.vx=b.vy=0;
    if(atajada){ b.z=0.1; b.vz=0; }
    else if((b.z||0)>0){ b.vz=(b.vz||0)-CV_FIS.g*dt; b.z=Math.max(0,b.z+b.vz*dt/CV_FIS.alto); if(!b.z) b.vz=0; }   /* cae del pecho al pie */
    else b.vz=0;
    st.prox-=dt;
    /* 7.9129 · la patada se prepara: el gesto arranca 0,22 s antes y la pelota sale justo en el golpe (antes la pelota
       salía y recién ahí la pierna iba para atrás: se veía robótico) */
    if(st.prox<=0.22&&st.prox>0&&!o._acc&&!atajada&&o.rol!=="gk") _cvAccion(o,"patada",0.45,{previa:true});
    /* 7.9134 · el arquero que la atajó, ya de pie, sale CON LA MANO si tiene un compañero cerca: el lanzamiento se prepara
       0,55 s antes (brazo atrás) y la pelota sale en el latigazo */
    if(atajada&&o.rol==="gk"&&st.prox<=0.55&&st.prox>0&&!o._acc&&!cvEstiradaFase(o)){
      const c=_cvCompaneroLanzar(st,o); if(c>=0){ o._lanzaA=c; _cvAccion(o,"lanza",1.2,{previa:true}); } }
    if(st.prox<=0) _cvDecidir(st,P);
  } else {
    _cvFisicaPelota(st,dt);
    const s=st.pase;
    if(s) s.t+=dt;
    if(s&&(_cvPalo(st)||_cvPegaBarrera(st)||_cvDesvio(st))){ /* 7.9163 · dio en el palo, en la barrera o en el defensor */ }
    else if(!_cvSalida(st)){
      const zM=(b.z||0)*CV_FIS.alto, vel=Math.hypot(b.vx||0,b.vy||0);
      /* remate al arco: el arquero llega (ataja o da rebote); nunca entra por la física: los goles los decide el motor */
      if(s&&s.tiro&&!s.afuera&&!s.gol&&!s.palo&&s.to>=0){
        const g=st.jug[s.to], k=(b.x-s.x0)/((s.x1-s.x0)||1e-6);
        /* 7.9163 · el arquero se estira a tiempo: si le falta para llegar, el vuelo lo acerca (hasta 9 m/s, lo que da un salto de costado) */
        if(g&&k>0.4&&k<1){ const dx=(s.x1-g.x)*CV_FIS.L, dy=(s.y1-g.y)*CV_FIS.A, D=Math.hypot(dx,dy), falta=D-1.7, q=Math.max(0.04,(s.dur||0.6)*(1-k)); if(falta>0){ const m=Math.min(9,falta/q)*dt/D; g.x+=dx*m/CV_FIS.L; g.y+=dy*m/CV_FIS.A; } }
        if((k>=0.94&&!(s.alRebote>=0&&k<1&&g&&_cvDistM(g,b)>1.9))||(g&&_cvDistM(g,b)<1.9&&zM<2.7)){
          const lejos=!g||_cvDistM(g,b)>2.6;   /* no llega a agarrarla: la toca con la punta de los dedos */
          const alCorner=st.orden&&st.orden.aCorner&&!st.orden.hecho;
          if(s.alRebote>=0&&st.jug[s.alRebote]){   /* 7.9163 · gol de rebote: el arquero la da corta y le queda al que la empuja */
            const R=st.jug[s.alRebote], dx=(R.x-b.x)*CV_FIS.L, dy=(R.y-b.y)*CV_FIS.A, D=Math.max(1,Math.hypot(dx,dy)), v=_cvCl(D*0.9,4,9);
            st.ultToque=g?g.mio:st.ultToque; b.x=_cvX(st.jug[s.de]?st.jug[s.de].mio:true,Math.min(_cvA({mio:st.jug[s.de]?st.jug[s.de].mio:true},b.x),0.988));
            _cvPatear(st,dx/D*v,dy/D*v,_cvRnd(0.8,1.8)); st.pase=null; st.persigue=null; st.rechazo={t:3,gk:s.to}; st.soloDe={i:s.alRebote,t:3}; st.persigue=[s.alRebote,-1]; st.ultimoRemate="rechazo";
            if(st.orden) st.orden.fase2=true;
          }
          else if(alCorner){   /* 7.9156 · la saca al córner con la punta de los dedos: cruza el fondo por afuera del palo */
            const lado=b.y<0.5?-1:1; st.ultToque=g?g.mio:!st.orden.mio; st.pase=null; st.persigue=null; b.x=_cvX(st.orden.mio,Math.min(_cvA({mio:st.orden.mio},b.x),0.984));
            _cvPatear(st,_cvX(st.orden.mio,1)>0.5?3:-3,lado*_cvRnd(12,14),_cvRnd(1.5,3.2)); st.rechazo={t:1.6,gk:s.to}; st.divT=0.9; st.ultimoRemate="rechazo";
          }
          else if(!lejos&&Math.random()<0.7){ _cvControlar(st,s.to); st.atajada={gk:s.to,t:1.4,z:s.zFin||0}; st.prox=Math.max(st.prox,1.2); st.ultimoRemate="atajada"; }
          else {   /* rebote: la saca con la mano hacia un costado */
            const lado=b.y<0.5?-1:1; st.ultToque=g?g.mio:st.ultToque; st.pase=null;
            _cvPatear(st,-b.vx*0.18+_cvRnd(-2,2),lado*_cvRnd(5,10),_cvRnd(1.5,4)); st.rechazo={t:1.2,gk:s.to}; st.ultimoRemate="rechazo";
          }
        }
      } else {
        /* cualquiera que llegue a la pelota baja la controla (el destinatario tiene más alcance: la va a buscar) */
        let mejor=-1, md=9;
        if(!(s&&s.tiro)&&(_cvCabezazo(st,P)||_cvDividida(st))){ /* cabezazo o dividida: ya se resolvió el toque */ }
        else if((st.divT||0)>0){ /* la pelota rebota tras el choque: un instante sin dueño */ }
        else if(s&&s.elevado&&!(s.h>0)&&(b.vz||0)<-4&&zM>0.04&&zM<1.6){ /* 7.9128 · el balón largo que cae a plomo se deja picar y después se baja */ }
        else if(zM<1.65&&!(s&&(s.tiro||s.desvio))){   /* 7.9128 · más arriba del pecho se cabecea */ st.jug.forEach((p,i)=>{ if(p.fuera||(st.rechazo&&st.rechazo.gk===i)) return;
          if(st.soloDe&&st.soloDe.i!==i) return;   /* 7.9163 · el rebote del gol de rebote es del que la empuja */
          if(st.noToca===i) return;   /* 7.9129 · doble toque: el que pateó el penal no puede ser el primero en tocar el rebote del palo */
          const alc=(s&&i===s.to)?1.4:(vel>14?0.55:0.95), d=_cvDistM(p,b); if(d<alc&&d<md){ md=d; mejor=i; } }); }
        if(mejor>=0) _cvControlar(st,mejor);
        else if(!s||vel<1.2||s.t>s.dur+1.2){
          /* pelota suelta: van a buscarla el más cercano de cada equipo */
          if(s&&(vel<1.2||s.t>s.dur+1.2)) st.pase=null;
          st.persigue=[_cvMasCercano(st,true,b.x,b.y,true),_cvMasCercano(st,false,b.x,b.y,true)];
        }
      }
    }
    if(st.rechazo){ st.rechazo.t-=dt; if(st.rechazo.t<=0) st.rechazo=null; }
    if(st.soloDe){ st.soloDe.t-=dt; if(st.soloDe.t<=0||st.own>=0) st.soloDe=null; }
  }
  const dueno=st.own>=0?st.jug[st.own]:null;
  const ataca=dueno?dueno.mio:(st.pase?(st.jug[st.pase.to]||{}).mio:(st.ultToque!=null?st.ultToque:true));
  const presT=!ataca, pres=_cvMasCercano(st,presT,b.x,b.y,true);
  if(st.cabezaT>0) st.cabezaT-=dt; if(st.divT>0) st.divT-=dt;
  if(!st.saque) _cvQuite(st,dt,pres);
  const PL=st.pl, pres2=PL&&!st.saque&&st.own>=0&&(presT?PL.mio:PL.riv).aprieta?_cvSegundo(st,presT,b.x,b.y,pres):-1;
  st.jug.forEach((p,i)=>{
    if(p._acc){ p._acc.t+=dt; if(p._acc.t>=p._acc.dur) p._acc=null; }
    if(_cvSale(p,dt)) return;
    const bA=_cvA(p,b.x), suyo=(p.mio===ataca);
    let a=p.hx*0.86+(bA-0.5)*0.55*p.mob+(suyo?0.07:-0.03);
    let y=p.hy+(b.y-0.5)*0.32;
    if(PL&&p.rol!=="gk"){ const q=p.mio?PL.mio:PL.riv; a+=q.dx*(p.rol==="fwd"?0.6:1); if(q.banda&&suyo) y+=q.banda*0.05; }   /* 7.9156 · la línea y el lado que pidió el técnico */
    const odM=st.orden&&!st.orden.hecho&&!st.bpVivo?st.orden:null;
    if(odM&&p.rol!=="gk"&&p.mio===odM.mio) a+=0.06;   /* 7.9150 · el equipo de la jugada empuja */
    if(p.rol==="gk"){ a=_cvCl(0.03+(bA<0.3?0.03:0),0.02,0.08); y=0.5+(b.y-0.5)*0.35; }
    let tx=_cvX(p.mio,_cvCl(a,0.02,0.95)), ty=_cvCl(y,0.05,0.95), v=0.13;
    /* el que va a rematar pica a la zona de remate (si la pelota ya es de los suyos y no viene un pase para él) */
    if(odM&&i===odM.gol&&i!==st.own&&!(st.pase&&st.pase.to===i)&&ataca===odM.mio&&!odM.remato){
      tx=_cvX(p.mio,_cvCl(Math.max(_cvA(p,p.x),bA+0.1,CV_ORDEN.zona+0.04),0.3,0.86)); ty=_cvCl(p.y+(0.5-p.y)*0.5,0.3,0.7); v=0.19; }
    const pc=st.saque&&st.saque.tipo==="corner"&&p.rol!=="gk"&&i!==st.saque.quien?_cvPuestoCorner(st,p,i):null;
    if(st.saque&&i===st.saque.quien){ const d=_cvSaqueDestino(st); tx=d.x; ty=d.y; v=d.v; }
    else if(pc){ tx=pc.x; ty=pc.y; v=0.17; }   /* 7.9156 · en el córner suben al área y cada uno toma al suyo */
    else if(i===st.own && p.rol==="gk"){ tx=p.x; ty=p.y; v=0; if(st.prox>0.7&&!(st.atajada&&st.atajada.t>0)) st.prox=0.7; }
    else if(i===st.own && st.conduce>0 && odM && p.mio===odM.mio){ tx=_cvX(p.mio,_cvCl(_cvA(p,p.x)+0.16,0,0.88)); ty=_cvCl(p.y+(0.5-p.y)*0.35,0.2,0.8); v=0.2; }
    else if(i===st.own && st.conduce>0){ tx=_cvX(p.mio,_cvCl(_cvA(p,p.x)+0.16,0,0.9)); ty=_cvCl(p.y+Math.sin(st.t*3+(st._zig||0))*0.05+(0.5-p.y)*0.1,0.06,0.94); v=0.15; }
    else if(i===st.own){ tx=_cvX(p.mio,_cvCl(_cvA(p,p.x)+0.08,0,0.86)); ty=p.y+(0.5-p.y)*0.15; v=0.08; }
    else if(st.pase && st.pase.tiro && i===st.pase.to && p.rol==="gk"){
      /* 7.9132 · se tira A TIEMPO (llega estirado cuando llega la pelota) y su cadera va a quedar ~0,9 m antes de la
         pelota: las manos la alcanzan. Si viene al cuerpo no se tira: la para de frente. Antes de tirarse, se acomoda corto */
      const q=st.pase, dl=(q.y1-p.y)*CV_FIS.A, lado=Math.sign(dl)||1;
      const laMira=q.afuera&&(Math.abs(dl)>3.2||(q.zFin||0)>0.23);   /* clarito afuera o por arriba: la mira pasar */
      tx=p.x; ty=_cvCl(q.gol?p.y+(q.y1-p.y)*(q.gkMal?-0.5:0.55):(laMira?p.y:q.y1-lado*0.9/CV_FIS.A),0.42,0.58);
      if(p._diveT==null&&!q._gkTirado&&!laMira&&Math.abs(dl)>0.8&&q.t>=cvEstiradaInicio(q.dur,q.gkMal?0.05:0.16)){ q._gkTirado=true; cvEstiradaIniciar(p,q.gkMal?-lado:lado,(q.zFin||0.05)*CV_FIS.alto); }
      if(p._diveT==null&&Math.abs(dl)<=0.8&&!p._acc&&q.dur-q.t<0.35) _cvAccion(p,"atrapa",0.6);
      v=p._diveT!=null?0.34:0.09; }
    else if(st.persigue && st.persigue.indexOf(i)>=0){ tx=b.x; ty=b.y; v=0.2; }
    else if(i===pres && st.own>=0){ tx=b.x; ty=b.y; v=0.17; }
    else if(i===pres2){ tx=b.x-(b.x-p.x)*0.25; ty=b.y-(b.y-p.y)*0.25; v=0.16; }   /* 7.9156 · presión alta: aprietan de a dos */
    else if(PL&&PL.marca&&i===PL.marca.mi&&!suyo){ const R=st.jug[PL.marca.ri]; if(R&&!R.fuera){ tx=R.x-(p.mio?1:-1)*1.4/CV_FIS.L; ty=R.y; v=0.17; } }   /* marca encima del que mandaste */
    else if(st.pase && i===st.pase.to){ tx=st.pase.x1; ty=st.pase.y1; v=0.2; }
    if(p.rol==="gk"){ cvEstiradaPaso(p,dt);
      /* tirado en el pasto o levantándose: no corre (y si tiene la pelota, no la suelta hasta estar de pie) */
      const Fe=cvEstiradaFase(p);
      if(Fe&&(Fe.f==="suelo"||Fe.f==="levanta")){ tx=p.x; ty=p.y; v=0; if(i===st.own) st.prox=Math.max(st.prox,cvEstiradaResta(p)+0.2); } }
    else if(p._dive>0) p._dive=Math.max(0,p._dive-dt*2);
    _cvMover(p,tx,ty,v,dt);
  });
  if(st.atajada){ st.atajada.t-=dt; if(st.atajada.t<=0||st.own!==st.atajada.gk) st.atajada=null; }
  if(st.conduce>0) st.conduce-=dt;
  if(st.own<0||st.pase) st.conduce=0;
  _cvSeparar(st.jug,dt);
}
/* nadie se para encima de otro: empuje suave entre jugadores muy juntos
   7.9127 · era 3,4 m de "burbuja" (la marca en el área no existía) y el empujón sumaba hasta +1,8 m/s a un jugador que
   ya corría a 9: ahora 1,5 m (hombro con hombro) y el roce empuja como mucho 0,7 m/s (k×105 ≈ metros en x e y) */
function _cvSeparar(J,dt){
  const min=0.0145, tope=0.7*dt/105;
  for(let i=0;i<J.length;i++) for(let j=i+1;j<J.length;j++){
    const a=J[i], b=J[j], dx=b.x-a.x, dy=(b.y-a.y)*0.65, d=Math.hypot(dx,dy);
    if(d>=min) continue;
    const k=Math.min(tope,(min-(d||0.001))*Math.min(1,dt*6)*0.5), ux=d?dx/d:1, uy=d?dy/d:0;
    a.x-=ux*k; a.y-=uy*k/0.65; b.x+=ux*k; b.y+=uy*k/0.65;
  }
}
/* ---------- REPETICIÓN del gol: la jugada que termina en la red ---------- */
/* 7.9111 · lo que va antes del nombre en el cartel: [si lo hago yo, si lo hace el rival] · máximo 22 caracteres */
const CV_CARTELES={
  golazo:["⚽ Golazo · ","Golazo rival · "],
  contra:["Regalo del rival · ","Gol en contra · "],
  descuento:["⚽ Sobre la hora · ","Gol rival al final · "],
  empate:["⚽ El empate · ","Empata el rival · "]
};
function _cvCartel(mio,ctx,min){
  ctx=ctx||{};
  let k=null;
  if(ctx.tipo==="autogol") k="contra";
  else if(ctx.yo!=null&&ctx.yo===ctx.otro) k="empate";
  else if((min||0)>=90) k="descuento";
  else if(ctx.tipo==="tiro libre") k="golazo";
  return k?CV_CARTELES[k][mio?0:1]:(mio?"⚽ ":"Gol rival · ");
}
/* 7.9138 · EL GOL DEL MOTOR, CON GUION (pedido del autor: "si marcas gol, que el juego lo defina y haga que metan el gol, que
   tenga que ver lo que pasa dentro del 3D"). Antes, cuando el motor anotaba, la pelota se teletransportaba al medio y siempre
   era la misma jugada (pase, centro, remate) de un delantero cualquiera. Ahora:
   - LO HACE EL QUE LO HIZO: el que remata es el jugador del gol (por su nombre en tu once; el rival, uno de sus delanteros).
   - ARRANCA DONDE ESTÁ LA PELOTA: sin teletransporte; si el goleador está lejos, la jugada se estira lo que tarda en llegar.
   - CADA GOL SE VE COMO FUE (P.golesDetalle[].tipo): jugada (pase, centro, remate) · cabeza (córner y cabezazo a 2 m) · tiro
     libre (falta en la puerta del área, barrera y por arriba al ángulo) · penal (al punto, el arquero se tira al otro lado) ·
     autogol (el centro lo desvía un defensor del que lo recibe) · rebote (el arquero da rebote y el goleador la empuja).
   Es un guion de puntos con tiempo (_cvGuionGol); el 3D y la repetición lo leen igual que antes (st.seq). */
function _cvGolTipo(t){ t=String(t||"").toLowerCase();
  if(/penal/.test(t)) return "penal"; if(/libre/.test(t)) return "libre"; if(/cabeza/.test(t)) return "cabeza";
  if(/auto|contra|defensor/.test(t)) return "autogol"; if(/rebote/.test(t)) return "rebote"; return "jugada"; }
/* el índice en la cancha del jugador del gol (tu once: _cvNombres va en el mismo orden que st.jug) */
function _cvIdxGoleador(J,quien,noms){
  if(!quien||!noms) return -1;
  /* 7.9154 · primero el nombre completo, después el apellido justo y recién al final "contiene". Con dos del mismo apellido (o el
     arquero con el apellido del goleador) se quedaba con el primero de la lista: el gol lo remataba otro */
  const lim=x=>String(x||"").toLowerCase().trim(), q=lim(quien), tod=noms.completos||noms, sirve=i=>J[i]&&J[i].mio&&J[i].rol!=="gk";
  const busca=(l,f)=>l.findIndex((n,i)=>{ const nn=lim(n); return sirve(i)&&nn.length>1&&f(nn); });
  let k=busca(tod,n=>n===q); if(k<0) k=busca(noms,n=>n===q);
  if(k<0) k=busca(noms,n=>(" "+q+" ").indexOf(" "+n+" ")>=0); if(k<0) k=busca(tod,n=>(" "+n+" ").indexOf(" "+q+" ")>=0);
  return k<0?busca(noms,n=>q.indexOf(n)>=0||n.indexOf(q)>=0):k;
}
function _cvGuionGol(st,lado,quien,ctx){
  const mio=lado>0, J=st.jug, tipo="jugada", b=st.ball, F=CV_FIS;
  const P=(a,y)=>({x:_cvX(mio,a),y:y}), A0={a:_cvCl(_cvA({mio:mio},b.x),0.02,0.97),y:_cvCl(b.y,0.03,0.97)};
  const suyos=J.map((p,i)=>({p:p,i:i})).filter(c=>c.p.mio===mio&&c.p.rol!=="gk"&&!c.p.fuera);
  const cerca=(a,y,menos)=>{ let best=-1, bd=9e9; suyos.forEach(c=>{ if(menos.indexOf(c.i)>=0) return; const q=P(a,y), d=Math.hypot((c.p.x-q.x)*F.L,(c.p.y-q.y)*F.A); if(d<bd){ bd=d; best=c.i; } }); return best; };
  let fin=ctx&&ctx.fin>=0?ctx.fin:(mio?_cvIdxGoleador(J,quien,ctx&&ctx.noms):-1);
  if(fin<0){ const del=suyos.filter(c=>c.p.rol==="fwd"); fin=(del[Math.floor(Math.random()*del.length)]||suyos[suyos.length-1]).i; }
  const lad=Math.random()<0.5?-1:1, palo=0.5+lad*(0.02+Math.random()*0.03);
  const dueno=st.own>=0&&J[st.own]&&J[st.own].mio===mio&&st.own!==fin?st.own:cerca(A0.a,A0.y,[fin]);
  const K=[{a:A0.a,y:A0.y,z:b.z||0,t:0}], R=[{i:dueno,k:0,a:A0.a,y:A0.y,toma:true}];
  /* 7.9163 · la jugada de emergencia (la física no llegó a tiempo): el que la toma, uno por la banda si queda lejos, y el gol.
     Cada tramo dura lo que tarda una pelota de verdad y NO sale de un punto hasta que llegó el que la patea (_cvPasoGol) */
  if(A0.a<0.66){ const ala=lad<0?0.2:0.8, a1=_cvCl(A0.a+0.2,0.55,0.78), ext=cerca(a1,ala,[fin,dueno]); K.push({a:a1,y:ala,z:0,arco:0.18}); R.push({i:ext,k:1,a:a1,y:ala}); }
  const pf=J[fin], af=_cvCl(Math.max(_cvA(pf,pf.x)+0.03,0.82),0.82,0.88), yf=_cvCl(pf.y+(0.5-pf.y)*0.6,0.38,0.62);
  K.push({a:af,y:yf,z:0,arco:0.16}); R.push({i:fin,k:K.length-1,a:af,y:yf});
  K.push({a:1.012,y:palo,z:0.05,arco:0,remate:true});
  let t=0; K.forEach((k,j)=>{ if(j){ const q=K[j-1], D=Math.hypot((k.a-q.a)*F.L,(k.y-q.y)*F.A); t+=k.remate?Math.max(0.3,D/26):Math.max(0.45,D/17); } k.t=t; });
  return {tipo:tipo, fin:fin, dueno:dueno, K:K, R:R, mio:mio};
}
/* 7.9163 · penal, tiro libre y córner se JUEGAN (cvParadoArmar); esto queda para el gol de jugada que no salió a tiempo */
function _cvArmarGol(st,lado,quien,min,ctx){
  const mio=lado>0, cartel=_cvCartel(mio,ctx,min)+(quien||"")+(min?" "+min+"'":""), t=_cvGolTipo(ctx&&ctx.tipo);
  if((t==="penal"||t==="libre"||t==="cabeza")&&!(ctx&&ctx.guion)){ if(st.espera) st._espGol=true; return cvGolEnCancha(st,mio,quien,min,ctx,cartel); }
  const g=_cvGuionGol(st,lado,quien,ctx||{}), tGol=g.K[g.K.length-1].t;
  st.seq={tipo:"gol",lado:lado,t:0,dur:tGol+(mio?1.4:0.8),tGol:tGol,mio:mio,guion:g,goleador:g.fin,golTipo:t,
    A:g.dueno,B:(g.R[0]||{}).i,C:g.fin,cartel:cartel};
  /* 7.9163 · la jugada no salió jugando: corte de cámara y el ataque ya está armado (antes la pelota viajaba sola desde donde estuviera) */
  const sq=st.seq; st.corte=null; cvCorte(st,"",function(){ if(st.seq===sq) _cvPonerAtaque(st,sq); });
  st.pase=null; st.own=-1; st.saque=null; st.parado=null; st.atajada=null; st.persigue=null;
  /* 7.9150 · si había una orden de remate a medias, el gol manda: la orden se va y lo que la pantalla esperaba se suelta
     cuando este gol entre (si no, la orden quedaba viva debajo del gol y el reloj no se soltaba nunca) */
  if(st.orden){ st.orden=null; if(st.espera) st._espGol=true; }
  return true;
}
/* el ataque armado: uno la tiene al pie en tres cuartos de cancha, el goleador picando y los 22 en su lugar */
function _cvPonerAtaque(st,s){
  const mio=s.mio, J=st.jug, F=CV_FIS, y=0.5+(Math.random()<0.5?-1:1)*_cvRnd(0.1,0.28), a=_cvRnd(0.6,0.7), fin=s.goleador;
  J.forEach(p=>{ if(p.fuera||p.oculto) return; const suyo=p.mio===mio, bA=suyo?a:1-a; p._acc=null; p._dive=0; p._diveT=null; p._barrera=false; _cvQuieto(p);
    if(p.rol==="gk"){ p.x=_cvX(p.mio,suyo?0.1:0.035); p.y=0.5; } else { p.x=_cvX(p.mio,_cvCl(p.hx*0.86+(bA-0.5)*0.55*p.mob+(suyo?0.07:-0.03),0.05,0.9)); p.y=_cvCl(p.hy+(y-0.5)*0.3,0.06,0.94); } });
  const c=J.map((p,i)=>({p:p,i:i})).filter(q=>q.p.mio===mio&&q.i!==fin&&q.p.rol!=="gk"&&!q.p.fuera).sort((q,w)=>(q.p.rol==="mid"?0:1)-(w.p.rol==="mid"?0:1)||Math.abs(q.p.y-y)-Math.abs(w.p.y-y))[0];
  const b=st.ball, d=c?c.p:J[fin], g=J[fin]; d.x=_cvX(mio,a); d.y=y; g.x=_cvX(mio,a+0.1); g.y=0.5+(y>0.5?-1:1)*_cvRnd(0,0.1);
  b.x=_cvX(mio,a+0.5/F.L); b.y=y; b.z=0; b.vx=b.vy=b.vz=0; st.own=c?c.i:fin; st.rechazo=null; st.soloDe=null; st.noToca=null; st.divT=0;
  J.forEach(p=>{ p._ang=Math.atan2((b.y-p.y)*F.A,(b.x-p.x)*F.L); }); d._ang=g._ang=mio?0:Math.PI;
  const n=_cvGuionGol(st,s.lado,null,{fin:fin}); st.own=-1; s.guion=n; s.t=0; s.quieta=0; s.tGol=n.K[n.K.length-1].t; s.dur=s.tGol+(mio?1.4:0.8);
}
function _cvPasoGol(st,dt){
  const s=st.seq, J=st.jug, b=st.ball, mio=s.mio, g=s.guion, F=CV_FIS;
  const base=(p,i)=>{ const bA=_cvA(p,b.x); _cvMover(p,_cvX(p.mio,_cvCl(p.hx*0.85+(bA-0.5)*0.5*p.mob+(p.mio===mio?0.08:-0.06),0.03,0.93)),_cvCl(p.hy+(b.y-0.5)*0.3,0.05,0.95),0.14,dt); };
  const K=g.K, P=(a,y)=>({x:_cvX(mio,a),y:y});
  /* 7.9163 · LA PELOTA ESPERA A SU JUGADOR: no sale de un punto si el que le pega no está encima, ni si el que la recibe no alcanza
     a llegar. Antes salía a la hora justa, hubiera alguien o no ("la pelota se movió por mover") */
  const enPie=r=>r&&J[r.i]?Math.hypot((J[r.i].x-P(r.a,r.y).x)*F.L,(J[r.i].y-P(r.a,r.y).y)*F.A):0;
  let j=1; while(j<K.length-1&&s.t>=K[j].t) j++;
  if(!s.fisico&&!s.red&&s.t<=K[j-1].t+1e-6&&(s.quieta||0)<9){
    const r0=g.R.find(r=>r.k===j-1), r1=g.R.find(r=>r.k===j), tramo=K[j].t-K[j-1].t;
    if(enPie(r0)>0.9||enPie(r1)/7.5>tramo+0.1){ s.quieta=(s.quieta||0)+dt; K.forEach((k,n)=>{ if(n>=j) k.t+=dt; }); K[j-1].t+=dt; s.tGol+=dt; s.dur+=dt; }
  }
  s.t+=dt; if(j<K.length-1&&s.t>K[j].t&&!s.red) s.t=K[j].t;   /* ningún tramo se salta el instante del toque: ahí se ve si están los dos */
  const k0=K[j-1], k1=K[j], u=Math.max(0,Math.min(1,(s.t-k0.t)/Math.max(0.001,k1.t-k0.t)));
  const p0=P(k0.a,k0.y), p1=P(k1.a,k1.y);
  if(s.fisico||s.red){ _cvFisicaPelota(st,dt); cvPelotaEnRed(st); }   /* 7.9154 · ya entró: la pelota sigue con su física adentro del arco */
  else if(s.t<s.tGol){ const z=(k0.z||0)+((k1.z||0)-(k0.z||0))*u+(k1.arco||0)*Math.sin(u*Math.PI); b.x=p0.x+(p1.x-p0.x)*u; b.y=p0.y+(p1.y-p0.y)*u; b.z=j===1&&s.t<=k0.t?Math.max(0,(b.z||0)-dt*0.3):z; }
  else { const n=K.length, q=P(K[n-1].a,K[n-1].y), a=P(K[n-2].a,K[n-2].y), T=Math.max(0.12,K[n-1].t-K[n-2].t); b.x=q.x; b.y=q.y; b.z=K[n-1].z||0; s.red=true; st.redToco=false;
    b.vx=(q.x-a.x)*F.L/T; b.vy=(q.y-a.y)*F.A/T; b.vz=((K[n-1].z||0)-(K[n-2].z||0))*F.alto/T-1; cvPelotaEnRed(st); }
  J.forEach(p=>{ if(p._acc){ p._acc.t+=dt; if(p._acc.t>=p._acc.dur) p._acc=null; } });
  g.R.forEach(r=>{ if(r.i<0||!J[r.i]) return; const q=P(r.a,r.y), tk=K[r.k].t, sig=K[r.k+1];
    if(s.t<tk+0.3) _cvMover(J[r.i],q.x,q.y,0.36,dt,10);
    /* 7.9150 · EL TOQUE SE VE: el gesto (pase o remate) sale con el golpe */
    if(!r._toco&&!s.fisico&&s.t>=tk&&s.t<s.tGol&&sig&&enPie(r)<1.4){ r._toco=true; const tipo=sig.remate?"remate":"patada", dur=tipo==="remate"?0.55:0.45;
      _cvAccion(J[r.i],tipo,dur,{fuerza:sig.remate?1:0.6}); J[r.i]._acc.t=dur*0.5;
      J[r.i]._ang=Math.atan2((P(sig.a,sig.y).y-q.y)*F.A,(P(sig.a,sig.y).x-q.x)*F.L); } });
  /* el arquero: sigue la pelota y se tira tarde */
  const gk=_cvMasCercano(st,!mio,_cvX(!mio,0.03),0.5,false);
  if(gk>=0){ const gp=J[gk], ult=K[K.length-1], tRem=K[K.length-2].t;
    if(gp._diveT==null&&!s.fisico&&s.t>tRem&&s.t<s.tGol) cvEstiradaIniciar(gp,ult.y>0.5?1:-1,0.4);
    cvEstiradaPaso(gp,dt);
    if(gp._diveT==null){ const ty=_cvCl(0.5+(b.y-0.5)*0.4,0.5-0.05,0.5+0.05); _cvMover(gp,_cvX(!mio,0.035),ty,0.15,dt); } }   /* entre los palos, no a la línea del córner */
  /* el festejo: el goleador corre al banderín y los suyos detrás */
  const yo=J[s.goleador];
  J.forEach((p,i)=>{ if(_cvSale(p,dt)) return; const involucrado=g.R.some(r=>r.i===i)||i===gk; if(involucrado&&s.t<s.tGol) return;
    if(i===gk&&p._diveT!=null) return;
    if(s.t>=s.tGol&&yo&&!s.anulado&&p.mio===mio&&p.rol!=="gk"){ const q=i===s.goleador?P(0.97,b.y>0.5?0.96:0.04):{x:yo.x,y:yo.y}; _cvMover(p,q.x,q.y,i===s.goleador?0.3:0.24,dt); return; }
    base(p,i); });
  /* 7.9156 · con el gol en revisión la jugada no se cierra (los goles del rival duraban menos y sacaban del medio antes de que el VAR hablara) */
  if(s.t>=s.dur&&!(st.golVisto&&s.red&&s.t<s.tGol+15)){ st.seq=null; st.barrera=null; J.forEach(p=>{ p._barrera=false; });
    if(s.anulado) _cvSacaArquero(st,!mio); else if(s.quieto) st.quieto=true; else if(!s.sinSaque) cvSaqueDelMedio(st,!mio); }
}
/* 7.9163 · del festejo al saque del medio hay un corte, como en la tele (antes los 22 aparecían de golpe en su lugar). Con la repetición
   3D por delante no hace falta: el corte es la repetición */
function cvSaqueDelMedio(st,mioSaca){
  const rep=st===_cvSt&&typeof bp3dRepeticionEnCurso==="function"&&bp3dRepeticionEnCurso();
  if(rep||st.sinCorte){ _cvSaqueDelMedio(st,mioSaca); return; }
  st.quieto=true; cvCorte(st,"",function(){ st.quieto=false; _cvSaqueDelMedio(st,mioSaca); });
}
function _cvSaqueDelMedio(st,mioSaca){
  st.jug.forEach(p=>{ if(p.fuera) return; p.x=_cvX(p.mio,Math.min(p.hx,0.46)); p.y=p.hy; _cvQuieto(p); });
  const del=st.jug.findIndex(p=>p.mio===mioSaca&&p.rol==="fwd");
  st.ball.x=0.5; st.ball.y=0.5; st.ball.z=0; st.ball.vx=st.ball.vy=st.ball.vz=0; st.pase=null; st.saque=null; st.atajada=null; st.persigue=null;
  if(del>=0){ st.jug[del].x=_cvX(mioSaca,0.49); st.jug[del].y=0.5; st.own=del; }
  st.prox=0.9;
}
/* 7.9132 · LA ESTIRADA DEL ARQUERO con tiempos de verdad. El autor: "el arquero que se tira antes y queda flotando, no
   sirve". Antes _dive llegaba a 1 a los 0,2 s del remate (la pelota tarda 0,45–1,1 s en llegar) y el cuerpo giraba con la
   cadera a la altura de estar parado: quedaba acostado en el aire. Ahora la estirada es una línea de tiempo: se agacha
   (carga), vuela en arco y CAE al pasto justo después de que llega la pelota, queda tirado y se levanta con las piernas
   (cancha3d.js _c3dEstirada dibuja cada fase). _dive (0..1) sigue diciendo cuánto está estirado (dibujo 2D y física). */
const CV_ESTIRADA={carga:0.12, vuelo:0.5, suelo:0.7, levanta:1.3};   /* 7.9134 · levantarse 1,3 s (la animación LayToIdle dura 1,53 s) */
function cvEstiradaIniciar(p,lado,alto){ p._diveT=0; p._diveLado=lado||1; p._diveAlto=(alto==null?0.6:alto); p._dive=0; }
function cvEstiradaFase(p){
  const t=p&&p._diveT; if(t==null) return null;
  const E=CV_ESTIRADA, a=E.carga, b=a+E.vuelo, c=b+E.suelo;
  if(t<a) return {f:"carga",u:t/a};
  if(t<b) return {f:"vuelo",u:(t-a)/E.vuelo};
  if(t<c) return {f:"suelo",u:(t-b)/E.suelo};
  return {f:"levanta",u:Math.min(1,(t-c)/E.levanta)};
}
function cvEstiradaPaso(p,dt){
  if(p._diveT==null){ if(p._dive>0) p._dive=Math.max(0,p._dive-dt*2); return; }
  p._diveT+=dt; const F=cvEstiradaFase(p);
  if(F.f==="levanta"&&F.u>=1){ p._diveT=null; p._dive=0; return; }
  p._dive=F.f==="carga"?0.08*F.u:(F.f==="vuelo"?0.08+0.92*F.u:(F.f==="suelo"?1:1-F.u));
}
/* cuánto le falta para estar de pie otra vez (para no soltar la pelota tirado en el suelo) */
function cvEstiradaResta(p){ const E=CV_ESTIRADA; return p._diveT==null?0:Math.max(0,E.carga+E.vuelo+E.suelo+E.levanta-p._diveT); }
/* cuándo se tira: la pelota llega cuando ya voló el 85 % (la toca en el aire y cae), nunca antes de reaccionar */
function cvEstiradaInicio(durTiro,reaccion){ return Math.max(reaccion==null?0.16:reaccion, durTiro-(CV_ESTIRADA.carga+CV_ESTIRADA.vuelo*0.85)); }
/* 7.9132 · "cuando pausas, que obvio la cancha también esté pausada, porque siguen jugando xd" y "si no eliges, que no
   pase nada". La cancha (2D y 3D) se congela mientras el reloj espera al jugador: pausa (también entretiempo y ventanas
   que ponen PAUSADO), una pregunta con opciones (momento táctico; penal, tiro libre o lesión por decidir) y la revisión
   del VAR. El festejo y la repetición del gol SÍ se ven (no esperan al jugador) y el balón parado 3D lo mueve su jugada. */
function cvCongelada(P){
  if(typeof PAUSADO!=="undefined"&&PAUSADO) return true;
  if(typeof MOMENTO_OPS!=="undefined"&&MOMENTO_OPS&&MOMENTO_OPS.length) return true;
  P=P||(typeof P_ACTUAL!=="undefined"?P_ACTUAL:null);
  return !!(P&&P._varHold);
}
/* un paso de la cancha visible: el ÚNICO lugar por donde la 2D y la 3D mueven la simulación del partido */
function cvPasoVisible(P,dt){ if(cvCongelada(P)) return false; _cvStep(P,dt); return true; }
function _cvStep(P,dt,stOpc){
  const st=stOpc||_cvSt; if(!st) return;
  st.t+=dt; st._dtCam=dt;
  if(st._avisoCam>0) st._avisoCam-=dt;
  const bx0=st.ball.x, by0=st.ball.y;
  if(st.redVibra>0) st.redVibra=Math.max(0,st.redVibra-dt*1.1);
  if(P && !stOpc){
    _cvExpulsados(st,P,false); _cvPlanVivo(st,P); _cvNumeros(st,P);
    const mk=_cvMarcador(P);
    const ult=(P.golesDetalle||[]).slice(-1)[0]||{};
    const cx={tipo:ult.tipo,yo:mk.yo,otro:mk.otro,noms:_cvNombres(P)};
    /* 7.9150 · el gol de jugada se JUEGA (orden a los 22, misma física); penal, tiro libre, córner, autogol y rebote
       siguen con su guion armado (son jugadas de pizarrón), ahora con sus toques a la vista */
    if(mk.yo>st.lastYo||mk.otro>st.lastOtro){
      const lado=mk.yo>st.lastYo?1:-1, mioG=lado>0;
      if(st.golVisto&&st.golVisto.mio===mioG){   /* 7.9156 · ese gol ya se jugó en la cancha: solo falta gritarlo */
        st.golVisto=null; if(st.seq){ st.seq.cartel=_cvCartel(mioG,cx,ult.min)+(ult.quien||"")+(ult.min?" "+ult.min+"'":""); st.seq.dur=Math.max(st.seq.dur,st.seq.t+(mioG?1.7:1)); }
      } else {
      if(st.orden){ st.orden=null; }   /* venía un remate en camino: el gol manda */
      st.parado=null; st.quieto=false;
      const fisico=!st.seq&&!st.bpVivo&&st.espera&&cvGolEnCancha(st,mioG,ult.quien,ult.min,cx,_cvCartel(mioG,cx,ult.min)+(ult.quien||"")+(ult.min?" "+ult.min+"'":""));
      if(!fisico) _cvArmarGol(st,lado,ult.quien,ult.min,cx);
      }
    }
    /* 7.9138 · el reloj espera mientras la cancha cuenta el gol (si no, el partido seguía mientras se armaba el córner) */
    if((mk.yo>st.lastYo||mk.otro>st.lastOtro)&&st.seq) P._celHasta=Math.max(P._celHasta||0,Date.now()+Math.min(9,st.seq.dur)*1000);
    if(st.orden||st.parado) P._celHasta=Math.max(P._celHasta||0,Date.now()+900);   /* mientras la jugada del motor se juega, el reloj espera */
    st.lastYo=mk.yo; st.lastOtro=mk.otro;
  }
  if(st.corte&&_cvCortePaso(st,dt)) _cvCalma(st,dt);   /* 7.9163 · mientras el corte tapa, nadie juega */
  else if(st.seq) _cvPasoGol(st,dt);
  else if(st.parado) _cvParadoPaso(st,P,dt);           /* 7.9163 · penal, tiro libre y córner: carrera y golpe (pelota-parada.js) */
  else if(st.quieto&&!st.orden) _cvCalma(st,dt);
  else { _cvJuego(st,P,dt); if(st.orden) _cvOrdenPaso(st,P,dt); }
  /* 7.9150 · la pelota entró (o la jugada del gol se acabó): recién ahora la pantalla se entera */
  if(st.espera&&st._espGol&&!st.orden&&!st.parado&&(!st.seq||(st.seq.red&&(!st.golVisto||st.seq.t>st.seq.tGol+1)))){   /* 7.9156 · con revisión: primero se grita un segundo */ st._espGol=false; cvRevelar(P,st); }
  /* los quietos miran la pelota (no quedan de espaldas a la jugada) */
  st.jug.forEach(p=>{ if((p._vel||0)<0.05){ const a=Math.atan2((st.ball.y-p.y)*68,(st.ball.x-p.x)*105), da=Math.atan2(Math.sin(a-(p._ang||0)),Math.cos(a-(p._ang||0))); p._ang=(p._ang||0)+da*Math.min(1,dt*4); } });
  st._rodado=((st._rodado||0)+Math.hypot((st.ball.x-bx0)*105,(st.ball.y-by0)*68)*1.6)%(Math.PI*2);
}
/* ---------- colores de camiseta ----------
   7.9160 · como en la cancha: el local va siempre con la titular y el que cambia es el que visita, y solo si se confunden. Antes,
   de visita ibas SIEMPRE con la alternativa (Colo-Colo de negro aunque enfrente estuviera la U de azul) y solo se miraba el color
   de fondo: con las camisetas de verdad, La Calera (roja y blanca) contra Ñublense (roja) no "chocaban". */
function _cvHex(c){ let s=String(c||"").replace("#",""); if(s.length===3) s=s[0]+s[0]+s[1]+s[1]+s[2]+s[2]; const n=parseInt(s,16); return isNaN(n)?[200,200,200]:[(n>>16)&255,(n>>8)&255,n&255]; }
function _cvLejos(a,b){ const x=_cvHex(a), y=_cvHex(b); return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]); }
/* los colores de una camiseta y cuánto ocupa cada uno */
function kitManchas(k){ const f=k.franja, w=f?({vertical:0.5,aros:0.5,cuartos:0.5,mitad:0.5,cruz:0.3,centro:0.3}[f]||0.18):0, w2=f==="centro"&&k.franjaColor2?0.35:0;
  const m=[[k.camiseta,1-w-w2]]; if(w&&k.franjaColor) m.push([k.franjaColor,w]); if(w2) m.push([k.franjaColor2,w2]); return m; }
/* se confunden si los colores promedio se parecen, o si comparten uno que ocupa casi la mitad de las dos */
function kitsChocan(a,b){
  const A=kitManchas(a), B=kitManchas(b), pro=M=>M.reduce((r,x)=>{ const c=_cvHex(x[0]); return [r[0]+c[0]*x[1],r[1]+c[1]*x[1],r[2]+c[2]*x[1]]; },[0,0,0]), x=pro(A), y=pro(B);
  return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])<110||A.some(p=>p[1]>=0.45&&B.some(q=>q[1]>=0.45&&_cvLejos(p[0],q[0])<95));
}
/* qué se pone cada uno: idLocal recibe, idVisita viaja. Devuelve los dos kits (piezaKit) */
function kitsDeCruce(idLocal,idVisita){
  const kit=(id,v,c)=>(id&&typeof kitDeClub==="function"&&kitDeClub(id,v))||{camiseta:c,short:"#20242c",medias:c,franja:null,franjaColor:null};
  const L=kit(idLocal,false,"#eef3ff"), V=kit(idVisita,false,"#e5484d");
  if(!kitsChocan(L,V)) return {local:L,visita:V};
  const alt=kit(idVisita,true,"#1d2a44"); if(!kitsChocan(L,alt)) return {local:L,visita:alt};
  /* ni la alternativa sirve: camiseta de emergencia lisa, la que más se distinga */
  const c=["#f4f4f4","#1d2a44","#ffd23c"].sort((p,q)=>Math.min(...kitManchas(L).map(m=>_cvLejos(m[0],q)))-Math.min(...kitManchas(L).map(m=>_cvLejos(m[0],p))))[0];
  return {local:L,visita:{camiseta:c,short:c,medias:c,franja:null,franjaColor:null}};
}
/* los dos arqueros: un color que no sea de ninguno de los dos equipos ni del otro arquero (2D, 3D y pizarra usan este) */
const ARQ_COLORES=["#1f9d55","#f5c518","#7a3fd1","#ff7a1a","#18a0c8","#a8e03a","#f06aa8","#d9dde2","#222428"];
function coloresArquero(mio,riv,fm,fr){
  const usa=[mio,riv,fm,fr].filter(Boolean), min=(c,L)=>Math.min(...L.map(u=>_cvLejos(c,u))),
    de=otro=>{ const L=usa.concat(otro||[]); return ARQ_COLORES.find(c=>min(c,L)>120)||ARQ_COLORES.slice().sort((p,q)=>min(q,L)-min(p,L))[0]; }, a=de();
  return {mio:a,riv:de([a])};
}
let _CV_CRUCE={k:"",r:null};
function _cvColores(P){
  const E0=(typeof E!=="undefined"&&E)||null, id=(P&&P.clubMio)||(E0&&E0.club), rid=P&&P.part&&P.part.rivalId, fuera=!!(P&&P.part&&P.part.local===false);   /* 7.9116 · el duelo trae su propio club */
  const k=id+"|"+rid+"|"+fuera+"|"+(E0&&E0.anio); if(_CV_CRUCE.k===k) return _CV_CRUCE.r;
  const c=fuera?kitsDeCruce(rid,id):kitsDeCruce(id,rid), m=fuera?c.visita:c.local, r=fuera?c.local:c.visita;
  const ar=coloresArquero(m.camiseta,r.camiseta,m.franjaColor,r.franjaColor);
  _CV_CRUCE={k:k, r:{arqMio:ar.mio, arqRiv:ar.riv, mio:m.camiseta, riv:r.camiseta, shortMio:m.short, shortRiv:r.short, mediasMio:m.medias, mediasRiv:r.medias, franjaMio:m.franja, franjaRiv:r.franja,
    franjaColorMio:m.franjaColor, franjaColorRiv:r.franjaColor, franjaColor2Mio:m.franjaColor2||null, franjaColor2Riv:r.franjaColor2||null}};
  return _CV_CRUCE.r;
}
/* 7.9107 · memorizados: se pedían para cada jugador en cada cuadro (22 × 60 por segundo, parseando el color) */
const _CV_MEMO={};
function _cvSombra(hex,f){
  const key="s"+hex+"|"+f; if(_CV_MEMO[key]!==undefined) return _CV_MEMO[key];
  const c=_cvHex(hex), k=x=>Math.min(255,Math.max(0,Math.round(x*(1-f))));   /* f<0 aclara */
  return (_CV_MEMO[key]="rgb("+k(c[0])+","+k(c[1])+","+k(c[2])+")");
}
function _cvClaro(hex){ const key="c"+hex; if(_CV_MEMO[key]!==undefined) return _CV_MEMO[key]; const c=_cvHex(hex); return (_CV_MEMO[key]=(c[0]*0.3+c[1]*0.59+c[2]*0.11)>150); }
/* ============================================================
   7.9111 · CÁMARA CENITAL TIPO GTA 1/2, DIBUJO TIPO PES (pedido del autor)
   La cámara mira desde arriba y sigue la pelota con suavidad (como el auto en GTA); tocando la cancha se alterna
   con la vista completa. El mundo está en METROS (105×68 + tribuna); la simulación no cambió: solo el dibujo.
   - La textura del estadio (pasto cortado a franjas, líneas, carteles, tribuna con gente) se pinta UNA vez por
     resolución en un canvas aparte; cada cuadro recorta el pedazo que ve la cámara.
   - Jugadores vistos desde arriba: sombras de los focos, piernas y brazos que se mueven al correr, hombros con la
     camiseta, número en la espalda y la cabeza con pelo. Miran hacia donde corren (o hacia la pelota).
   - Pelota con gajos que giran, altura con sombra corrida; arcos con red que se infla con el gol, travesaño por
     encima de los jugadores. Radar abajo a la derecha y el nombre del que lleva la pelota.
   ============================================================ */
const CV_MUNDO={x0:-9, y0:-9, x1:114, y1:77};      /* metros: cancha 0..105 × 0..68 y su alrededor */
const CV_VISTA_SEGUIR=34;                           /* metros de largo que ve la cámara que sigue (GTA: cerca) */
function _cvCamModo(){ return (typeof E!=="undefined"&&E&&E.config&&E.config.camCancha==="completa")?"completa":"seguir"; }
/* textura del estadio en metros → píxeles (pxm px por metro), cacheada por resolución */
function _cvRuido(){
  if(_cvRuido.c) return _cvRuido.c;
  const c=document.createElement("canvas"); c.width=c.height=64; const g=c.getContext("2d");
  let sem=11; const rnd=()=>{ sem=(sem*1664525+1013904223)>>>0; return sem/4294967296; };
  for(let i=0;i<900;i++){ const v=rnd(); g.fillStyle=v<0.5?"rgba(0,0,0,"+(0.05+rnd()*0.07)+")":"rgba(255,255,240,"+(0.03+rnd()*0.06)+")"; g.fillRect(rnd()*64,rnd()*64,1+rnd()*1.5,1+rnd()*2.5); }
  return (_cvRuido.c=c);
}
function _cvTextura(pxm){
  if(_cvFondo && _cvFondo.pxm===pxm && _cvFondo.v===4) return _cvFondo;
  const M=CV_MUNDO, W=Math.round((M.x1-M.x0)*pxm), H=Math.round((M.y1-M.y0)*pxm);
  const c=document.createElement("canvas"); c.width=W; c.height=H;
  const g=c.getContext("2d");
  const X=m=>(m-M.x0)*pxm, Y=m=>(m-M.y0)*pxm;
  let sem=7; const rnd=()=>{ sem=(sem*1664525+1013904223)>>>0; return sem/4294967296; };
  /* tribuna: cemento con gente vista desde arriba (cabezas de colores, más densa cerca de la cancha) */
  g.fillStyle="#2b2f37"; g.fillRect(0,0,W,H);
  const cols=["#c8102e","#f4efe6","#1d4fa0","#e0a92a","#f4efe6","#20242c","#8a8f99","#d9d2c3"];
  /* 7.9113 · la gente se junta por color y se pinta en UN trazo por color (antes 17 mil fill() sueltos: ~1,5 s en un
     celu barato al entrar al partido); cuadraditos en vez de círculos, a esa escala no se nota */
  const nGente=Math.round(W*H/(pxm*pxm)*1.6), rg=Math.max(1,pxm*0.2), lotes=cols.map(()=>new Path2D());
  for(let i=0;i<nGente;i++){
    const x=rnd()*W, y=rnd()*H, mx=x/pxm+M.x0, my=y/pxm+M.y0, k=Math.floor(rnd()*cols.length);
    if(mx>-6.2&&mx<111.2&&my>-6.2&&my<74.2) continue;
    lotes[k].rect(x-rg,y-rg,rg*2,rg*2);
  }
  lotes.forEach((l,k)=>{ g.fillStyle=cols[k]; g.globalAlpha=0.7+(k%3)*0.1; g.fill(l); });
  g.globalAlpha=1;
  /* escalones de la tribuna (líneas de sombra paralelas a la cancha) */
  g.strokeStyle="rgba(0,0,0,.35)"; g.lineWidth=Math.max(1,pxm*0.12);
  for(let k=1;k<4;k++){ const d=6.2+k*0.9; g.strokeRect(X(-d),Y(-d),(105+2*d)*pxm,(68+2*d)*pxm); }
  /* pista alrededor del pasto (el "run-off" más oscuro) */
  g.fillStyle="#2a6b33"; g.fillRect(X(-6),Y(-6),117*pxm,80*pxm);
  /* carteles LED a 4,5 m: franjas de colores con "letras" */
  const colsC=["#0a5ad6","#f0b429","#1fae52","#e0262b","#101820","#f4f4f4"];
  const cartel=(x,y,w,h,vert)=>{ const n=Math.max(1,Math.round((vert?h:w)/(9*pxm)));
    for(let k=0;k<n;k++){ const col=colsC[k%colsC.length]; g.fillStyle=col;
      if(vert) g.fillRect(x,y+k*h/n,w,h/n-1); else g.fillRect(x+k*w/n,y,w/n-1,h);
      g.fillStyle=col==="#f4f4f4"?"rgba(20,20,20,.8)":"rgba(255,255,255,.85)";
      if(vert) g.fillRect(x+w*0.3,y+k*h/n+h/n*0.2,w*0.4,h/n*0.6); else g.fillRect(x+k*w/n+w/n*0.2,y+h*0.3,w/n*0.6,h*0.4); } };
  const tc=0.8*pxm;
  cartel(X(0),Y(-5.3),105*pxm,tc,false); cartel(X(0),Y(72.5),105*pxm,tc,false);
  cartel(X(-5.3),Y(8),tc,17*pxm,true); cartel(X(-5.3),Y(43),tc,17*pxm,true);
  cartel(X(109.5),Y(8),tc,17*pxm,true); cartel(X(109.5),Y(43),tc,17*pxm,true);
  /* sombra que tiran los carteles sobre el pasto */
  g.fillStyle="rgba(0,0,0,.18)"; g.fillRect(X(0),Y(-4.5),105*pxm,0.5*pxm);
  /* el pasto: cortado a franjas (a lo ancho) + damero suave a lo largo, como las canchas de TV */
  const fr=18, fw=105/fr;
  for(let i=0;i<fr;i++){ g.fillStyle=i%2?"#43a551":"#327f3c"; g.fillRect(X(i*fw),Y(-3),fw*pxm+1,74*pxm); }
  g.fillStyle="rgba(255,255,255,.035)";
  for(let j=0;j<8;j++) if(j%2) g.fillRect(X(-3),Y(j*8.5),111*pxm,8.5*pxm);
  g.fillStyle=g.createPattern(_cvRuido(),"repeat"); g.fillRect(X(-6),Y(-6),117*pxm,80*pxm);
  /* luz de los 4 focos: más claro al centro de cada cuarto, más oscuro en los bordes */
  [[25,17],[80,17],[25,51],[80,51]].forEach(q=>{ const r=g.createRadialGradient(X(q[0]),Y(q[1]),0,X(q[0]),Y(q[1]),42*pxm);
    r.addColorStop(0,"rgba(255,255,220,.07)"); r.addColorStop(1,"rgba(255,255,220,0)"); g.fillStyle=r; g.fillRect(0,0,W,H); });
  const vig=g.createRadialGradient(X(52.5),Y(34),30*pxm,X(52.5),Y(34),72*pxm);
  vig.addColorStop(0,"rgba(0,0,0,0)"); vig.addColorStop(1,"rgba(0,0,0,.28)"); g.fillStyle=vig; g.fillRect(0,0,W,H);
  /* desgaste: el área chica y el punto penal pelados */
  [[5.5,34],[99.5,34],[11,34],[94,34]].forEach(q=>{ const r=g.createRadialGradient(X(q[0]),Y(q[1]),0,X(q[0]),Y(q[1]),4*pxm);
    r.addColorStop(0,"rgba(120,100,60,.22)"); r.addColorStop(1,"rgba(120,100,60,0)"); g.fillStyle=r; g.fillRect(X(q[0]-4),Y(q[1]-4),8*pxm,8*pxm); });
  /* líneas FIFA (12 cm, un poco más gruesas para que se lean) */
  g.strokeStyle="rgba(255,255,255,.92)"; g.lineWidth=Math.max(1.2,pxm*0.16); g.lineJoin="round";
  const rect=(x,y,w,h)=>g.strokeRect(X(x),Y(y),w*pxm,h*pxm);
  const arco=(cx,cy,r,a0,a1)=>{ g.beginPath(); g.arc(X(cx),Y(cy),r*pxm,a0,a1); g.stroke(); };
  rect(0,0,105,68);
  g.beginPath(); g.moveTo(X(52.5),Y(0)); g.lineTo(X(52.5),Y(68)); g.stroke();
  arco(52.5,34,9.15,0,Math.PI*2);
  const punto=(x,y,r)=>{ g.fillStyle="rgba(255,255,255,.92)"; g.beginPath(); g.arc(X(x),Y(y),r*pxm,0,Math.PI*2); g.fill(); };
  punto(52.5,34,0.3);
  const ang=Math.acos(5.5/9.15);
  [0,1].forEach(l=>{
    const bx=l?105:0, sg=l?-1:1;
    rect(l?105-16.5:0,13.84,16.5,40.32); rect(l?105-5.5:0,24.84,5.5,18.32);
    punto(bx+sg*11,34,0.24);
    arco(bx+sg*11,34,9.15,l?Math.PI-ang:-ang,l?Math.PI+ang:ang);
    [0,68].forEach(cy=>{ arco(bx,cy,1,0,Math.PI*2); });
  });
  /* banderines del córner */
  [[0,0],[105,0],[0,68],[105,68]].forEach(q=>{ g.fillStyle="rgba(0,0,0,.3)"; g.beginPath(); g.ellipse(X(q[0])+pxm*0.5,Y(q[1])+pxm*0.3,pxm*0.5,pxm*0.2,0,0,Math.PI*2); g.fill();
    g.fillStyle="#f2d21b"; g.fillRect(X(q[0])-pxm*0.08,Y(q[1])-pxm*0.5,pxm*0.55,pxm*0.35); g.fillStyle="#fff"; g.beginPath(); g.arc(X(q[0]),Y(q[1]),pxm*0.12,0,Math.PI*2); g.fill(); });
  _cvFondo={pxm:pxm,c:c,v:4};
  return _cvFondo;
}
/* cámara: sigue la pelota con retardo (o muestra todo); nunca sale del estadio */
function _cvCamara(st,w,h){
  const modo=_cvCamModo(), b=st.ball;
  const cam=st.cam||(st.cam={x:b.x*105,y:b.y*68,modo:modo});
  let vista=modo==="completa"?111:CV_VISTA_SEGUIR;
  if(modo!=="completa"&&st.seq) vista=CV_VISTA_SEGUIR*0.85;              /* la repetición, más cerca */
  if(modo!=="completa"&&st.parado) vista=CV_VISTA_SEGUIR*(st.parado.tipo==="penal"?0.85:1);
  let S=w/vista; if(modo==="completa") S=Math.min(w/111,h/74);
  let tx=b.x*105+(st.pase?(st.pase.x1-st.pase.x0)*105*0.25:0), ty=b.y*68;
  if(modo==="completa"){ tx=52.5; ty=34; }
  /* 7.9163 · pelota parada: la vista va entre la pelota y el arco. Tras un corte la cámara YA está ahí (viajaba desde la mitad de la cancha y el penal se veía vacío) */
  else if(st.parado&&st.parado.fase!=="corte"){ const gx=st.parado.mio?105:0; tx=b.x*105+(gx-b.x*105)*(st.parado.tipo==="corner"?0.12:0.4); ty=b.y*68+(34-b.y*68)*(st.parado.tipo==="corner"?0.45:0.2); }
  const k=cam.modo!==modo||cam.cortes!==(st.cortes||0)?1:Math.min(1,(st._dtCam||0.016)*3.2);
  cam.modo=modo; cam.cortes=st.cortes||0; cam.x+=(tx-cam.x)*k; cam.y+=(ty-cam.y)*k;
  const mw=w/S/2, mh=h/S/2, M=CV_MUNDO;
  if(mw*2<M.x1-M.x0) cam.x=_cvCl(cam.x,M.x0+mw,M.x1-mw); else cam.x=52.5;
  if(mh*2<M.y1-M.y0) cam.y=_cvCl(cam.y,M.y0+mh,M.y1-mh); else cam.y=34;
  return {S:S, sx:m=>(m-cam.x)*S+w/2, sy:m=>(m-cam.y)*S+h/2, cam:cam, modo:modo};
}
/* arco visto desde arriba: red (se infla con el gol), postes y travesaño por encima de todo */
function _cvArcoTop(ctx,C,lado,vib,t){
  const S=C.S, gx=lado?105:0, sg=lado?1:-1, y0=34-3.66, y1=34+3.66, prof=2.1;
  const bolsa=vib?(0.5+Math.sin(t*28)*0.25)*vib*1.4:0;
  const xa=C.sx(gx), xb=C.sx(gx+sg*(prof+bolsa)), ya=C.sy(y0), yb=C.sy(y1);
  ctx.fillStyle="rgba(0,0,0,.25)"; ctx.fillRect(Math.min(xa,xb)+S*0.6,ya+S*0.4,Math.abs(xb-xa),yb-ya);
  ctx.fillStyle="rgba(235,240,245,.10)"; ctx.fillRect(Math.min(xa,xb),ya,Math.abs(xb-xa),yb-ya);
  ctx.strokeStyle="rgba(235,240,245,.55)"; ctx.lineWidth=Math.max(0.6,S*0.05);
  ctx.beginPath();
  const paso=0.45;
  for(let y=y0;y<=y1+0.01;y+=paso){ const yy=C.sy(y), curva=bolsa*Math.sin((y-y0)/(y1-y0)*Math.PI);
    ctx.moveTo(xa,yy); ctx.lineTo(C.sx(gx+sg*(prof+curva)),yy); }
  for(let d=0;d<=prof+0.01;d+=paso){ const xx=C.sx(gx+sg*d); ctx.moveTo(xx,ya); ctx.lineTo(xx+(bolsa?sg*S*bolsa*0.5:0),C.sy(34)); ctx.lineTo(xx,yb); }
  ctx.stroke();
  ctx.strokeStyle="rgba(250,250,250,.9)"; ctx.lineWidth=Math.max(1,S*0.12);
  ctx.beginPath(); ctx.moveTo(xa,ya); ctx.lineTo(xb,ya); ctx.lineTo(xb,yb); ctx.lineTo(xa,yb); ctx.stroke();
  /* travesaño (2,44 m arriba): se corre hacia la luz y tapa lo que pasa abajo */
  ctx.fillStyle="rgba(0,0,0,.3)"; ctx.fillRect(xa+S*0.5-S*0.09,ya+S*0.35,S*0.18,yb-ya);
  ctx.fillStyle="#fbfbfb"; ctx.fillRect(xa-S*0.1,ya-S*0.1,S*0.2,yb-ya+S*0.2);
  ctx.beginPath(); ctx.arc(xa,ya,S*0.16,0,Math.PI*2); ctx.arc(xa,yb,S*0.16,0,Math.PI*2); ctx.fill();
}
/* piel y pelo: fijos por jugador (no cambian de un cuadro a otro). Es una apariencia inventada, no la de la persona real.
   7.9160 · la cuenta usaba >> con un número sin signo: en la mitad de los jugadores daba negativo y les tocaba pelo gris y hasta
   12 % menos de estatura. Ahora sale del nombre: tu jugador se ve igual en todos los partidos */
const CV_PIEL=["#eabb92","#e0ac7e","#e0ac7e","#e0ac7e","#d29a6b","#d29a6b","#c68b5c","#c68b5c","#a86e42","#8a5634","#5e3a22"], CV_PELO=["#1b1410","#1b1410","#101010","#101010","#2e2016","#2e2016","#3a2a20","#4a3020","#6b4a2a","#c9a15a"];
/* 7.9139 · también el peinado (1 rapado, 2 partido) y la barba, que usa el jugador realista del 3D */
function _cvLook(p,i){ if(p._look) return p._look;
  let h=2166136261; const t=String(p.nom||"jugador"+i*7919); for(let k=0;k<t.length;k++) h=Math.imul(h^t.charCodeAt(k),16777619);
  const r=n=>{ h=Math.imul(h^(h>>>15),2246822519); h=Math.imul(h^(h>>>13),3266489917); h^=h>>>16; return (h>>>0)%n; };
  return (p._look={piel:CV_PIEL[r(CV_PIEL.length)],pelo:CV_PELO[r(CV_PELO.length)],pelado:r(12)===0,peinado:1+r(2),barba:r(4)===0,
    /* 7.9140 · estatura (1,72 a 1,94 m en el realista), cabeza, piernas y ojos (7 de cada 10 café) */
    talla:0.94+r(13)*0.01,cabeza:0.96+r(9)*0.01,grosor:0.94+r(15)*0.01,ojos:[0,0,0,0,0,0,0,1,1,2][r(10)]}); }
/* jugador visto desde arriba: sombras de focos, piernas, brazos, hombros con camiseta, número, cabeza */
function _cvJugadorTop(ctx,C,p,i,camiseta,short,medias,conNum,dueno,franja,franjaColor){
  const S=Math.max(C.S*2.1,C.modo==="completa"?13:7);                     /* GTA: los monos más grandes que la escala real, para leerlos (y visibles en la vista completa) */
  const x=C.sx(p.x*105), y=C.sy(p.y*68);
  const look=_cvLook(p,i);
  /* dos sombras de focos cruzados, suaves */
  ctx.fillStyle="rgba(0,0,0,.22)";
  ctx.beginPath(); ctx.ellipse(x+S*0.28,y+S*0.22,S*0.36,S*0.24,0.6,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="rgba(0,0,0,.12)";
  ctx.beginPath(); ctx.ellipse(x-S*0.24,y+S*0.2,S*0.32,S*0.2,-0.6,0,Math.PI*2); ctx.fill();
  const ang=p._ang||0, vel=p._vel||0;
  const zanc=Math.sin(p._paso||0)*Math.min(1,vel*1.6);
  ctx.save(); ctx.translate(x,y); ctx.rotate(ang);
  /* piernas (medias y botines) que se cruzan al correr */
  const lg=S*0.34;
  ctx.fillStyle=medias;
  ctx.beginPath(); ctx.ellipse(zanc*lg,-S*0.11,S*0.13,S*0.075,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-zanc*lg,S*0.11,S*0.13,S*0.075,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle="#141414";
  ctx.beginPath(); ctx.arc(zanc*lg+S*0.12,-S*0.11,S*0.06,0,Math.PI*2); ctx.arc(-zanc*lg+S*0.12,S*0.11,S*0.06,0,Math.PI*2); ctx.fill();
  /* short */
  ctx.fillStyle=short; ctx.beginPath(); ctx.ellipse(-S*0.02,0,S*0.14,S*0.2,0,0,Math.PI*2); ctx.fill();
  /* brazos: van al revés que las piernas (el arquero que se estira los lleva adelante, con guantes) */
  ctx.fillStyle=look.piel;
  if(p._dive>0.15){ const e=p._dive;
    ctx.fillStyle=camiseta;
    ctx.beginPath(); ctx.ellipse(S*0.22*e,-S*0.2,S*0.2*e+S*0.08,S*0.065,-0.25,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(S*0.22*e,S*0.2,S*0.2*e+S*0.08,S*0.065,0.25,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#f4f4f4"; ctx.beginPath(); ctx.arc(S*0.45*e+S*0.05,-S*0.25,S*0.07,0,Math.PI*2); ctx.arc(S*0.45*e+S*0.05,S*0.25,S*0.07,0,Math.PI*2); ctx.fill();
  } else {
  ctx.beginPath(); ctx.ellipse(-zanc*S*0.18,-S*0.31,S*0.12,S*0.065,0,0,Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(zanc*S*0.18,S*0.31,S*0.12,S*0.065,0,0,Math.PI*2); ctx.fill();
  }
  /* hombros con la camiseta: degradé de luz y costura */
  const gr=ctx.createLinearGradient(-S*0.2,-S*0.3,S*0.2,S*0.3);
  gr.addColorStop(0,_cvSombra(camiseta,-0.25)); gr.addColorStop(0.55,camiseta); gr.addColorStop(1,_cvSombra(camiseta,0.35));
  ctx.fillStyle=gr; ctx.beginPath(); ctx.ellipse(0,0,S*0.17,S*0.31,0,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle=_cvSombra(camiseta,0.5); ctx.lineWidth=Math.max(0.6,S*0.025); ctx.stroke();
  /* franja recortada a la elipse: una faja, tres rayas o la banda. Sin degradé (el doctor pide < 4 ms). */
  if(franja&&franjaColor){
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0,0,S*0.17,S*0.31,0,0,Math.PI*2); ctx.clip();
    ctx.fillStyle=franjaColor;
    if(franja==="horizontal"||franja==="cruz") ctx.fillRect(-S*0.045,-S*0.34,S*0.09,S*0.68);
    else if(franja==="banda"){ ctx.rotate(-0.85); ctx.fillRect(-S*0.05,-S*0.5,S*0.1,S); }
    else if(franja==="centro") ctx.fillRect(-S*0.2,-S*0.07,S*0.4,S*0.14);
    else if(franja==="mitad"||franja==="cuartos") ctx.fillRect(-S*0.2,0,S*0.4,S*0.34);
    else { const w=S*0.04; ctx.fillRect(-S*0.2,-w*2.15,S*0.4,w); ctx.fillRect(-S*0.2,-w*0.5,S*0.4,w); ctx.fillRect(-S*0.2,w*1.15,S*0.4,w); }
    ctx.restore();
  }
  /* número en la espalda (se lee de costado: se endereza) */
  if(conNum){ ctx.save(); ctx.rotate(-ang); ctx.fillStyle=_cvClaro(camiseta)?"#1b2230":"#fff";
    ctx.font="800 "+Math.round(S*0.26)+"px system-ui,sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle";
    ctx.fillText(String(p.num),-S*0.02,S*0.02); ctx.restore(); }
  /* cabeza con pelo (o pelada) */
  ctx.fillStyle=look.piel; ctx.beginPath(); ctx.arc(S*0.02,0,S*0.115,0,Math.PI*2); ctx.fill();
  if(!look.pelado){ ctx.fillStyle=look.pelo; ctx.beginPath(); ctx.arc(-S*0.01,0,S*0.1,Math.PI*0.35,Math.PI*1.65); ctx.fill(); }
  ctx.restore();
  if(dueno){ ctx.strokeStyle="rgba(255,255,255,.85)"; ctx.lineWidth=Math.max(1,S*0.04);
    ctx.beginPath(); ctx.ellipse(x,y,S*0.46,S*0.46,0,0,Math.PI*2); ctx.stroke(); }
}
/* nombres del XI en el orden de la formación (ARQ, DEF, VOL, DEL) para rotular al que lleva la pelota */
function _cvNombres(P){
  if(!P||!Array.isArray(P.once)) return null;
  if(P._cvNom&&P._cvNom.n===P.once) return P._cvNom.l;
  const ord={ARQ:0,DEF:1,VOL:2,DEL:3};
  const fila=P.once.slice().sort((a,b)=>(ord[a&&a.pos]??2)-(ord[b&&b.pos]??2)), l=fila.map(j=>{ const n=String((j&&j.n)||""); const pz=n.split(" "); return pz.length>1?pz.slice(1).join(" "):n; });
  l.completos=fila.map(j=>(j&&j.n)||"");
  /* 7.9156 · con uno menos, el lugar del expulsado queda vacío (si no, todos los nombres se corrían un puesto) */
  if(P._fuera) P._fuera.yo.slice().sort((a,b)=>a-b).forEach(k=>{ l.splice(k,0,""); l.completos.splice(k,0,""); });
  P._cvNom={n:P.once,l:l}; return l;
}
function _cvPelota(ctx,C,st){
  const b=st.ball, S=C.S, z=(b.z||0)*7;                 /* altura en metros */
  const x=C.sx(b.x*105), y=C.sy(b.y*68), r=Math.max(2,S*0.3*(1+z*0.09));
  ctx.fillStyle="rgba(0,0,0,"+(0.38-Math.min(0.2,z*0.03))+")";
  ctx.beginPath(); ctx.ellipse(x+z*S*0.45+S*0.12,y+z*S*0.35+S*0.1,S*0.28,S*0.2,0,0,Math.PI*2); ctx.fill();
  const gr=ctx.createRadialGradient(x-r*0.35,y-r*0.35,r*0.1,x,y,r);
  gr.addColorStop(0,"#ffffff"); gr.addColorStop(1,"#c9ced6");
  ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  /* gajos que giran con lo que rueda */
  const rot=st._rodado||0;
  ctx.fillStyle="#1d1f24";
  for(let k=0;k<3;k++){ const a=rot+k*2.094; ctx.beginPath(); ctx.arc(x+Math.cos(a)*r*0.5,y+Math.sin(a)*r*0.5,r*0.26,0,Math.PI*2); ctx.fill(); }
  ctx.lineWidth=Math.max(0.5,r*0.12); ctx.strokeStyle="rgba(20,20,20,.55)"; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.stroke();
}
function _cvRadar(ctx,w,h,st,col){
  const rw=Math.round(w*0.24), rh=Math.round(rw*68/105), m=Math.round(w*0.02), x0=w-rw-m, y0=h-rh-m;
  ctx.fillStyle="rgba(10,30,14,.62)"; ctx.fillRect(x0,y0,rw,rh);
  ctx.strokeStyle="rgba(255,255,255,.6)"; ctx.lineWidth=1; ctx.strokeRect(x0+0.5,y0+0.5,rw-1,rh-1);
  ctx.beginPath(); ctx.moveTo(x0+rw/2,y0); ctx.lineTo(x0+rw/2,y0+rh); ctx.stroke();
  const d=Math.max(1.5,rw/55);
  st.jug.forEach(p=>{ ctx.fillStyle=p.mio?col.mio:col.riv; ctx.beginPath(); ctx.arc(x0+p.x*rw,y0+p.y*rh,d,0,Math.PI*2); ctx.fill(); });
  ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(x0+st.ball.x*rw,y0+st.ball.y*rh,d*1.1,0,Math.PI*2); ctx.fill();
  if(st.cam){ const vw=CV_VISTA_SEGUIR/105*rw, vh=vw*h/w; ctx.strokeStyle="rgba(255,255,255,.8)"; ctx.strokeRect(x0+st.cam.x/105*rw-vw/2,y0+st.cam.y/68*rh-vh/2,vw,vh); }
}
/* 7.9113 · la fuente y el ancho del texto se memorizan: medir y cambiar la fuente en cada cuadro pesaba en el celu */
const _CV_ROT={};
function _cvRotulo(ctx,x,y,txt,fs,fondo){
  const f="700 "+fs+"px system-ui,sans-serif";
  if(ctx.font!==f) ctx.font=f;
  ctx.textAlign="center"; ctx.textBaseline="middle";
  const k=f+"|"+txt; let tw=_CV_ROT[k];
  if(tw===undefined){ if(Object.keys(_CV_ROT).length>300) for(const q in _CV_ROT) delete _CV_ROT[q]; tw=_CV_ROT[k]=ctx.measureText(txt).width+fs*0.9; }
  ctx.fillStyle=fondo; if(ctx.roundRect){ ctx.beginPath(); ctx.roundRect(x-tw/2,y-fs*0.75,tw,fs*1.5,fs*0.4); ctx.fill(); } else ctx.fillRect(x-tw/2,y-fs*0.75,tw,fs*1.5);
  ctx.fillStyle="#fff"; ctx.fillText(txt,x,y);
}
function _cvDraw(ctx,w,h,stOpc,P){
  const st=stOpc||_cvSt; if(!st) return;
  const C=_cvCamara(st,w,h);
  /* textura a la resolución que pide esta cámara (tope 18 px/m: una cancha de 2,2 MP) */
  /* en equipos flacos, textura a 8 px/m como tope (la mitad de memoria y de tiempo al armarla) */
  const pxm=_cvCl(Math.ceil(Math.max(w/CV_VISTA_SEGUIR,C.S)),4,_cvLiviano()?8:18);
  const T=_cvTextura(pxm), M=CV_MUNDO;
  const vx0=C.cam.x-w/2/C.S, vy0=C.cam.y-h/2/C.S;
  ctx.fillStyle="#2b2f37"; ctx.fillRect(0,0,w,h);
  ctx.imageSmoothingEnabled=true;
  ctx.drawImage(T.c,(vx0-M.x0)*pxm,(vy0-M.y0)*pxm,w/C.S*pxm,h/C.S*pxm,0,0,w,h);
  const col=_cvColores(P||(typeof P_ACTUAL!=="undefined"?P_ACTUAL:null));
  const conNum=Math.max(C.S*2.1,C.modo==="completa"?13:7)*0.26>=6.5;
  /* orden: primero lo que está más arriba (los de abajo se ven "encima", como en GTA) */
  const vibIzq=(st.redVibra>0&&st.redLado<0)?st.redVibra:0, vibDer=(st.redVibra>0&&st.redLado>0)?st.redVibra:0;
  st.jug.forEach((p,i)=>{
    const qx=C.sx(p.x*105), qy=C.sy(p.y*68); if(qx<-40||qx>w+40||qy<-40||qy>h+40) return;
    const gk=p.rol==="gk";
    const camiseta=gk?(p.mio?col.arqMio:col.arqRiv):(p.mio?col.mio:col.riv);
    const short=gk?_cvSombra(camiseta,0.55):(p.mio?(col.shortMio||_cvSombra(camiseta,0.65)):(col.shortRiv||_cvSombra(camiseta,0.65)));
    const medias=gk?_cvSombra(camiseta,0.2):(p.mio?(col.mediasMio||_cvSombra(camiseta,0.2)):(col.mediasRiv||_cvSombra(camiseta,0.2)));
    _cvJugadorTop(ctx,C,p,i,camiseta,short,medias,conNum,i===st.own,gk?null:(p.mio?col.franjaMio:col.franjaRiv),gk?null:(p.mio?col.franjaColorMio:col.franjaColorRiv));
  });
  _cvPelota(ctx,C,st);
  _cvArcoTop(ctx,C,0,vibIzq,st.t); _cvArcoTop(ctx,C,1,vibDer,st.t);
  /* quién lleva la pelota */
  const due=st.own>=0?st.jug[st.own]:null, fs=Math.max(9,Math.round(h*0.045));
  if(due&&C.modo==="seguir"&&!st.seq&&!st.quieto){
    const noms=due.mio?_cvNombres(P||(typeof P_ACTUAL!=="undefined"?P_ACTUAL:null)):null;
    const idx=st.jug.indexOf(due)%11, nom=(noms&&noms[idx])||("#"+due.num);
    _cvRotulo(ctx,C.sx(due.x*105),C.sy(due.y*68)-C.S*1.6,nom,fs,due.mio?"rgba(12,70,32,.82)":"rgba(90,20,20,.82)");
  }
  if(C.modo==="seguir") _cvRadar(ctx,w,h,st,col);
  /* cartel de repetición */
  if(st.parado||(st.seq&&st.seq.tipo==="gol"&&(st.seq.red||st.repeticion))){   /* 7.9163 · en vivo, el cartel del gol sale cuando entró; «REPETICIÓN» solo cuando lo es */
    const q=st.parado||st.seq, pad=Math.round(h*0.03), f2=Math.max(10,Math.round(h*0.055));
    ctx.font="800 "+f2+"px system-ui,sans-serif"; ctx.textAlign="left"; ctx.textBaseline="alphabetic";
    const txt=st.parado?PARADO_TITULO[q.tipo]+(q.mio&&q.quien?"  ·  "+q.quien:""):((st.repeticion?"REPETICIÓN"+(q.cartel?"  ·  ":""):"")+(q.cartel||(st.repeticion?"":"Gol")));
    const tw=ctx.measureText(txt).width;
    ctx.fillStyle=q.mio?"rgba(12,80,36,.88)":"rgba(110,24,24,.88)";
    ctx.fillRect(pad,pad,tw+pad*1.6,f2*1.6);
    ctx.fillStyle="#fff"; ctx.fillText(txt,pad*1.8,pad+f2*1.1);
  }
  cvCorteDibujar(ctx,w,h,st,col);
  if(st._avisoCam>0){ _cvRotulo(ctx,w/2,h-fs*1.4,C.modo==="seguir"?"Cámara que sigue · toca para ver toda la cancha":"Cancha completa · toca para seguir la pelota",Math.max(9,Math.round(fs*0.85)),"rgba(0,0,0,.6)"); }
}
/* 7.9107 · el ancho del contenedor se guarda con un ResizeObserver: leer clientWidth en CADA cuadro obligaba al navegador
   a recalcular la página 60 veces por segundo mientras el partido cambiaba el relato y el chat (tirones de 1,6 s en un
   celu barato). Ahora se mide una vez al montar y solo se vuelve a medir si el contenedor cambia de tamaño. */
function _cvAncho(canvas){
  const par=canvas.parentNode;
  /* 7.9111 · el canvas se reutiliza entre repintados: si cambió de contenedor, se vuelve a medir y a observar */
  if(canvas._roAncho===undefined||canvas._roPar!==par){
    if(canvas._ro){ try{ canvas._ro.disconnect(); }catch(e){} canvas._ro=null; }
    canvas._roPar=par;
    canvas._roAncho=(par&&par.clientWidth)||canvas.clientWidth||320;
    if(par&&typeof ResizeObserver==="function"){ try{ const ro=new ResizeObserver(function(es){ if(!canvas.isConnected){ ro.disconnect(); return; } const r=es[es.length-1]; const w=Math.round(r.contentRect.width); if(w>0) canvas._roAncho=w; }); ro.observe(par); canvas._ro=ro; }catch(e){} }
    else canvas._roFijo=true;
  }
  if(canvas._roFijo) canvas._roAncho=(par&&par.clientWidth)||canvas._roAncho;
  return canvas._roAncho;
}
function _cvSize(canvas){
  const disp=_cvAncho(canvas);
  /* 105×68 real. En PC se limita el alto y el ancho acompaña (no se estira ni se aplasta). */
  if(_cvSize._alto===undefined){ _cvSize._alto=window.innerHeight||800; window.addEventListener("resize",function(){ _cvSize._alto=window.innerHeight||800; }); }
  let tope=Math.min(360,Math.round(_cvSize._alto*0.42));   /* 7.9107 · innerHeight también forzaba layout en cada cuadro */
  /* 7.9111 · con pregunta abierta en el celu la cancha baja de alto AQUÍ (manteniendo 105×68), no con un max-height de CSS
     que la aplastaba y la estiraba de vuelta en cada pregunta (eso era parte del parpadeo) */
  try{ if(document.body.classList.contains("hay-momento")&&(window.innerWidth||1200)<1100) tope=Math.min(tope,_cvSize._alto<=720?140:190); }catch(e){}
  let cssW=disp, cssH=Math.round(cssW*68/105);
  if(cssH>tope){ cssH=tope; cssW=Math.round(cssH*105/68); }
  /* modo liviano o equipo de ≤2 GB: densidad 1 (un cuarto de los píxeles; en pantalla chica casi no se nota) */
  const flaco=_cvLiviano()||(typeof navigator!=="undefined"&&navigator.deviceMemory&&navigator.deviceMemory<=2);
  const dpr=flaco?1:Math.min(2,window.devicePixelRatio||1);
  if(canvas._w!==cssW || canvas._h!==cssH || canvas._dpr!==dpr){ canvas._dpr=dpr;
    canvas.style.width=cssW+"px"; canvas.style.height=cssH+"px";
    canvas.width=Math.round(cssW*dpr);
    canvas.height=Math.round(cssH*dpr);
    canvas._w=cssW; canvas._h=cssH;
  }
  return {w:canvas.width, h:canvas.height};
}
function _cvLiviano(){
  try{ return document.body.classList.contains("perf")||document.documentElement.classList.contains("papa"); }catch(e){ return false; }
}
function _cvFrame(ts){
  const canvas=_cvCanvas;
  if(!canvas || canvas!==_cvCanvas) return;
  if(!canvas.isConnected || !P_ACTUAL){
    if(_cvRAF) cancelAnimationFrame(_cvRAF);
    _cvRAF=0; _cvCanvas=null;
    return;
  }
  /* pestaña oculta o modo liviano a 30 cps: no se gasta batería en lo que no se ve */
  const minDt=_cvLiviano()?1/31:0;
  const dtCrudo=(ts-_cvLast)/1000||0.016;
  if(document.hidden || dtCrudo<minDt){ _cvRAF=requestAnimationFrame(_cvFrame); return; }
  const dt=Math.min(0.05,dtCrudo); _cvLast=ts;
  const P=P_ACTUAL;
  cvPasoVisible(P,dt);   /* 7.9132 · en pausa o con una pregunta abierta, la cancha queda quieta (se sigue dibujando) */
  const s=_cvSize(canvas);
  _cvDraw(canvas.getContext("2d"), s.w, s.h, null, P);
  if(!P.terminado || (_cvSt&&_cvSt.seq)) _cvRAF=requestAnimationFrame(_cvFrame);
  else { if(_cvRAF) cancelAnimationFrame(_cvRAF); _cvRAF=0; }
}
/* API: montar el canvas en el partido actual (llamado desde pintarPartido) */
function montarCancha(canvas){
  if(!canvas || typeof P_ACTUAL==="undefined") return;
  if(!_cvSt || _cvSt._P!==P_ACTUAL){ _cvSeed(P_ACTUAL); if(_cvSt) _cvSt._P=P_ACTUAL; }
  _cvCanvas=canvas;
  if(_cvRAF) cancelAnimationFrame(_cvRAF);
  if(!canvas._cvToque){ canvas._cvToque=true;
    canvas.addEventListener("click",function(){ if(typeof E==="undefined"||!E) return; E.config=E.config||{};
      E.config.camCancha=_cvCamModo()==="seguir"?"completa":"seguir"; if(_cvSt) _cvSt._avisoCam=2.2;
      if(!_cvRAF&&_cvSt&&_cvCanvas){ const s2=_cvSize(_cvCanvas); _cvDraw(_cvCanvas.getContext("2d"),s2.w,s2.h,null,P_ACTUAL); } }); }
  if(_cvSt&&_cvSt._avisoCam===undefined) _cvSt._avisoCam=3;
  /* 7.9111 · se dibuja YA: un canvas recién puesto nunca se muestra vacío (el parpadeo verde del celu) */
  const s=_cvSize(canvas);
  _cvDraw(canvas.getContext("2d"),s.w,s.h,null,P_ACTUAL);
  const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  if(reduce){ _cvRAF=0; return; }
  _cvLast=performance.now()-34; _cvRAF=requestAnimationFrame(_cvFrame);
}
/* 7.9113 · la textura del estadio se arma en un momento muerto (en el escritorio, antes del partido) y no en el
   primer cuadro del partido: en un celu barato eran ~220 ms de trabón justo al entrar. Misma cuenta de px/m que
   _cvDraw, con el ancho que va a tener la cancha estimado desde la ventana. */
function precalentarCancha(){
  if(typeof document==="undefined"||_cvFondo) return false;
  const cssW=Math.min(Math.max(240,(window.innerWidth||360)-40), Math.round(Math.min(360,(window.innerHeight||800)*0.42)*105/68));
  const flaco=_cvLiviano()||(typeof navigator!=="undefined"&&navigator.deviceMemory&&navigator.deviceMemory<=2);
  const w=Math.round(cssW*(flaco?1:Math.min(2,window.devicePixelRatio||1)));
  _cvTextura(_cvCl(Math.ceil(w/CV_VISTA_SEGUIR),4,_cvLiviano()?8:18));
  return true;
}
(function(){
  if(typeof window==="undefined") return;
  const pedir=function(){ const ric=window.requestIdleCallback||function(f){ return setTimeout(f,1200); };
    ric(function(){ try{ precalentarCancha(); }catch(e){} },{timeout:6000}); };
  window.addEventListener("load",function(){ setTimeout(pedir,2500); });
})();
/* 7.9111 · el canvas de la cancha se reutiliza entre repintados del partido (mismo dibujo, mismo tamaño, sin blanco) */
function canchaReusable(){
  const c=_cvCanvas;
  return (c&&_cvSt&&typeof P_ACTUAL!=="undefined"&&_cvSt._P===P_ACTUAL)?c:null;
}
function detenerCancha(){ if(_cvRAF) cancelAnimationFrame(_cvRAF); _cvRAF=0; _cvCanvas=null; _cvSt=null; }

/* ---------- repetición de un gol ya jugado (Calendario → ver repetición) ---------- */
let _cvRepRAF=0;
function cvRepeticionGol(canvas, gol, info){
  if(!canvas) return;
  if(_cvRepRAF) cancelAnimationFrame(_cvRepRAF);
  const st=_cvNuevoEstado(null), lado=gol&&gol.propio?1:-1;
  st.repeticion=true; _cvArmarGol(st,lado,gol&&gol.quien,gol&&gol.min,{tipo:gol&&gol.tipo}); cvCorteYa(st); let fin=false;
  const Pfalso={part:{rivalId:info&&info.rivalId}};
  let last=performance.now();
  const frame=function(ts){
    if(!canvas.isConnected){ _cvRepRAF=0; return; }
    const dt=Math.min(0.05,(ts-last)/1000||0.016); last=ts;
    if(st.seq&&st.seq.red){ st.seq.sinSaque=true; st.seq.quieto=true; fin=true; }   /* 7.9163 · termina con la pelota en la red */
    if(!fin||st.seq||st.redVibra>0) _cvStep(null,dt,st);
    const s=_cvSize(canvas);
    _cvDraw(canvas.getContext("2d"),s.w,s.h,st,Pfalso);
    if(!fin || st.seq || st.redVibra>0) _cvRepRAF=requestAnimationFrame(frame); else _cvRepRAF=0;
  };
  _cvRepRAF=requestAnimationFrame(frame);
}

/* ---------- 7.9116 · la cancha del DUELO: la misma de los partidos, con su propio estado ----------
   P es un partido de mentira: {clubMio, part:{rivalId, local}, once:null}. El que la usa marca el dominio (−1..1)
   y los goles; la cancha juega sola entre medio. Devuelve {gol(lado,quien,min), dominio(v), parar()}. */
function cvDueloMontar(canvas, P){
  if(!canvas) return null;
  const st=_cvNuevoEstado(null); let dom=0, raf=0, last=performance.now(), vivo=true;
  const Pd={clubMio:P&&P.clubMio, part:(P&&P.part)||{}, dom:[{v:0}], empuje:0};
  const frame=function(ts){
    if(!vivo) return;
    if(!canvas.isConnected){ vivo=false; return; }
    const dt=Math.min(0.05,(ts-last)/1000||0.016); last=ts;
    Pd.dom[0].v=dom;
    _cvStep(Pd,dt,st);
    const s=_cvSize(canvas);
    _cvDraw(canvas.getContext("2d"),s.w,s.h,st,Pd);
    raf=requestAnimationFrame(frame);
  };
  const s0=_cvSize(canvas); _cvDraw(canvas.getContext("2d"),s0.w,s0.h,st,Pd);   /* nunca vacía */
  raf=requestAnimationFrame(frame);
  return {
    gol:function(lado,quien,min){ _cvArmarGol(st,lado>0?1:-1,quien,min); },
    dominio:function(v){ dom=_cvCl(+v||0,-1,1); },
    parar:function(){ vivo=false; if(raf) cancelAnimationFrame(raf); raf=0; }
  };
}
