"use strict";
/* ============================================================
   7.9163 · LA PELOTA SOLO SE MUEVE SI ALGUIEN LA TOCA
   El autor (23 dic 2026): "sigue la pelota moviéndose y el jugador está a varios metros detrás (salió un penal del juego, no de
   los pateables): la pelota se movió por mover, eso me preocupa bastante".
   Tenía razón. El penal del motor llevaba la pelota al punto y al arco SOLA (y antes de saber cómo terminaba), y los goles de
   penal, tiro libre y córner eran una ruta dibujada: el pateador llegaba cuando podía. Medido cuadro por cuadro, 141 cambios de
   rumbo de la pelota sin nadie a menos de 1,9 m. Acá vive la pelota parada DE VERDAD, con la misma física del juego abierto:
     1) CORTE de cámara (cvCorte), como en la tele: mientras tapa la pantalla, los 22 y la pelota se acomodan.
     2) El pateador espera, toma carrera y LE PEGA: la pelota sale del pie (_cvRematar, _cvPatear), con su barrera, su palo y
        su arquero. El resultado lo decidió el motor antes (P.pre), y la pantalla lo cuenta después de verlo.
     3) Pelota afuera: sigue rodando, el que saca llega con otra en las manos, la pone (o la tira con las manos en el lateral) y
        recién ahí sale. Nadie "es dueño" de una pelota que está a treinta metros.
   ============================================================ */
const PARADO={ tapa:0.30, cubre:0.12, abre:0.34, espera:{penal:0.9,libre:0.75,corner:0.6}, trote:0.145,
  carrera:{penal:[3.0,1.3],libre:[3.4,1.6],corner:[2.4,1.0],arco:[2.8,0.9]}, golpe:0.95, afuera:0.85, vallas:3.2, orilla:2.5 };   /* orilla: hasta dónde puede salir un jugador (m afuera de la raya) */
const PARADO_TITULO={penal:"Penal",libre:"Tiro libre",corner:"Córner"};

/* ---------- el corte de cámara ---------- */
function cvCorte(st,txt,fn){ if(!st) return false; st.corte={t:0,txt:txt||"",fn:fn||null,hecho:false}; return true; }
/* termina el corte al tiro (la repetición o el balón parado 3D toman la pantalla) */
function cvCorteYa(st){ const c=st&&st.corte; if(!c) return false; st.corte=null; if(!c.hecho&&c.fn) c.fn(); st.cortes=(st.cortes||0)+1; return true; }
/* cuánto tapa: {u:0..1 cubierto, sale:true si ya se está abriendo} */
function cvCorteTapa(st){ const c=st&&st.corte, Q=PARADO; if(!c) return null;
  if(c.t<Q.tapa) return {u:c.t/Q.tapa,sale:false,txt:c.txt}; if(c.t<Q.tapa+Q.cubre) return {u:1,sale:false,txt:c.txt};
  return {u:Math.max(0,1-(c.t-Q.tapa-Q.cubre)/Q.abre),sale:true,txt:c.txt}; }
/* true = todavía no se cambió la escena: los jugadores frenan y la pelota sigue con lo suyo */
function _cvCortePaso(st,dt){
  const c=st.corte, Q=PARADO; c.t+=dt;
  if(!c.hecho&&c.t>=Q.tapa){ c.hecho=true; st.cortes=(st.cortes||0)+1; if(c.fn) c.fn(); }
  if(c.t>=Q.tapa+Q.cubre+Q.abre){ if(st.corte===c) st.corte=null; return false; }
  return !c.hecho;
}
/* nadie juega: la pelota libre sigue su física y los 22 frenan */
function _cvCalma(st,dt){
  if(st.own<0){ _cvFisicaPelota(st,dt); if(st.redToco||st.ball.x>1||st.ball.x<0) _cvVallas(st); }
  st.jug.forEach(p=>{ if(p._acc){ p._acc.t+=dt; if(p._acc.t>=p._acc.dur) p._acc=null; } if(_cvSale(p,dt)) return;
    if(p.rol==="gk") cvEstiradaPaso(p,dt); _cvMover(p,p.x+(p.vx||0)*0.12/CV_FIS.L,p.y+(p.vy||0)*0.12/CV_FIS.A,0.1,dt); });
}
/* la pelota que salió no se va del estadio: la paran las vallas de publicidad */
function _cvVallas(st){
  const b=st.ball, vx=PARADO.vallas/CV_FIS.L, vy=PARADO.vallas/CV_FIS.A;
  const enArco=(b.x>1||b.x<0)&&Math.abs((b.y-0.5)*CV_FIS.A)<3.66&&(b.z||0)*CV_FIS.alto<2.44;
  if(enArco) return;
  if(b.x>1+vx){ b.x=1+vx; b.vx=-Math.abs(b.vx)*0.25; b.vy*=0.6; } else if(b.x<-vx){ b.x=-vx; b.vx=Math.abs(b.vx)*0.25; b.vy*=0.6; }
  if(b.y>1+vy){ b.y=1+vy; b.vy=-Math.abs(b.vy)*0.25; b.vx*=0.6; } else if(b.y<-vy){ b.y=-vy; b.vy=Math.abs(b.vy)*0.25; b.vx*=0.6; }
}

/* ---------- armar la jugada ----------
   d = {tipo:"penal"|"libre"|"corner", mio, res:"gol"|"atajada"|"afuera"|"palo"|"barrera"|"despeje", gol:índice del que remata,
        quien, min, ctx, cartel, tanda} */
function cvParadoArmar(st,d){
  if(!st||!d||!PARADO_TITULO[d.tipo]) return false;
  st.orden=null; st.seq=null; st.barrera=null; st.quieto=false; st.golDentro=false; st.ultimoRemate=null;
  const pd=st.parado=Object.assign({},d,{fase:"corte",t:0,mio:!!d.mio});
  cvCorte(st,PARADO_TITULO[d.tipo],function(){ if(st.parado===pd) _cvParadoPoner(st,pd); });
  return true;
}
/* de dónde parte el que le pega: atrás de la pelota y un paso al lado (diestro) */
function _cvCarreraDesde(x,y,tx,ty,tipo){
  const F=CV_FIS, dx=(tx-x)*F.L, dy=(ty-y)*F.A, D=Math.hypot(dx,dy)||1, ux=dx/D, uy=dy/D, q=PARADO.carrera[tipo]||PARADO.carrera.libre;
  return {x:x+(-ux*q[0]-uy*q[1])/F.L, y:y+(-uy*q[0]+ux*q[1])/F.A, ux:ux, uy:uy};
}
function _cvParadoPoner(st,pd){
  const J=st.jug, F=CV_FIS, mio=pd.mio, b=st.ball, X=a=>_cvX(mio,a), aM=m=>1-m/F.L;   /* aM = a cuántos metros del arco que se ataca */
  const lado=Math.random()<0.5?-1:1;
  st.own=-1; st.pase=null; st.saque=null; st.atajada=null; st.persigue=null; st.rechazo=null; st.noToca=null; st.conduce=0; st.divT=0; st.cabezaT=0; st.redToco=false;
  b.vx=b.vy=b.vz=0; b.z=0; pd.lado=lado; pd.fase="lista"; pd.t=0;
  const vivos=J.map((p,i)=>({p:p,i:i})).filter(c=>!c.p.fuera), ata=vivos.filter(c=>c.p.mio===mio&&c.p.rol!=="gk"), def=vivos.filter(c=>c.p.mio!==mio&&c.p.rol!=="gk");
  const arq=vivos.find(c=>c.p.mio!==mio&&c.p.rol==="gk"), otro=vivos.find(c=>c.p.mio===mio&&c.p.rol==="gk");
  /* quién patea: el del motor; en el córner, cualquiera que no sea el que va a cabecear */
  let gol=pd.gol>=0&&J[pd.gol]&&J[pd.gol].mio===mio&&J[pd.gol].rol!=="gk"&&!J[pd.gol].fuera?pd.gol:-1;
  if(gol<0){ const del=ata.filter(c=>c.p.rol==="fwd"), l=del.length?del:ata; gol=l.length?l[Math.floor(Math.random()*l.length)].i:-1; }
  pd.gol=gol; pd.pat=gol;
  if(pd.tipo==="corner"){ const l=ata.filter(c=>c.i!==gol).sort((c1,c2)=>(c1.p.rol==="mid"?0:1)-(c2.p.rol==="mid"?0:1)); pd.pat=l.length?l[Math.floor(Math.random()*Math.min(3,l.length))].i:gol; }
  /* el punto de la pelota */
  let pa, py;
  if(pd.tipo==="penal"){ pa=aM(11); py=0.5; }
  else if(pd.tipo==="libre"){ pa=aM(_cvRnd(19,25)); py=0.5+lado*_cvRnd(0.02,0.16); }
  else { pa=aM(0.35); py=lado<0?0.35/F.A:1-0.35/F.A; }
  b.x=X(pa); b.y=py; pd.bx=b.x; pd.by=b.y;
  const pon=(i,a,y)=>{ const p=J[i]; if(!p) return; p.x=X(_cvCl(a,0.01,0.995)); p.y=_cvCl(y,0.02,0.98); p._acc=null; p._dive=0; p._diveT=null; p._vel=0; p._barrera=false; _cvQuieto(p); };
  const metro=(i,dist,dy)=>pon(i,aM(dist),0.5+dy/F.A);
  if(arq) metro(arq.i,0.5,pd.tipo==="libre"?-lado*0.9:0); if(otro) pon(otro.i,0.1,0.5);
  const resto=ata.filter(c=>c.i!==pd.pat&&c.i!==gol), dDist=(1-pa)*F.L;
  if(pd.tipo==="penal"){
    /* todos fuera del área y de la medialuna; dos de los que atacan se quedan atrás por si acaso */
    resto.slice().sort((c1,c2)=>c1.p.hx*(mio?1:-1)-c2.p.hx*(mio?1:-1)).forEach((c,k)=>{ if(k<2) pon(c.i,0.56+k*0.03,0.36+k*0.28); else { const s=k%2?1:-1; metro(c.i,17.6+((k*1.7)%4),s*(8.5+((k*3.7)%10))); } });
    def.forEach((c,k)=>{ const s=k%2?-1:1; metro(c.i,17.2+((k*1.3)%5),s*(7+((k*4.3)%12))); });
  } else if(pd.tipo==="libre"){
    /* la barrera: cuatro a 9,15 m en la línea pelota → palo más cercano */
    const cx=0-dDist, ty=lado*1.6, by=(py-0.5)*F.A, dx=dDist, dy=ty-by, D=Math.hypot(dx,dy), ux=dx/D, uy=dy/D;
    const wx=cx+ux*9.15, wy=by+uy*9.15, orden=def.slice().sort((c1,c2)=>Math.hypot((c1.p.x-X(1))*F.L,(c1.p.y-0.5)*F.A)-Math.hypot((c2.p.x-X(1))*F.L,(c2.p.y-0.5)*F.A));
    orden.forEach((c,k)=>{ if(k<4){ const o=(k-1.5)*0.62; metro(c.i,-(wx-uy*o),wy+ux*o); J[c.i]._barrera=true; } else { const s=k%2?1:-1; metro(c.i,Math.min(dDist-3,9+((k*2.3)%7)),s*(3+((k*3.1)%9))); } });
    pd.muro={x:X(1+wx/F.L),y:0.5+wy/F.A,d:9.15/D};
    resto.forEach((c,k)=>{ if(k<2) pon(c.i,0.56+k*0.04,0.34+k*0.3); else { const s=k%2?-1:1; metro(c.i,Math.min(dDist-2,10+((k*1.9)%7)),s*(4+((k*3.3)%9))); } });
  } else {
    /* el córner: el que cabecea entra desde el punto penal; cada uno con su marca encima */
    pd.cita={a:aM(_cvRnd(6.5,9)),y:0.5+lado*_cvRnd(-1,2.5)/F.A};
    if(gol>=0) metro(gol,12.5,(pd.cita.y-0.5)*F.A+_cvRnd(-2.5,2.5));
    resto.forEach((c,k)=>{ const s=CV_AREA[k]; if(!s||k>5) pon(c.i,0.55+((k*0.04)%0.12),0.35+((k*0.17)%0.3)); else metro(c.i,s[0]+0.6,s[1]*1.1); });
    def.forEach((c,k)=>{ const s=CV_AREA[k]; if(k===0&&gol>=0) metro(c.i,11.4,(J[gol].y-0.5)*F.A+0.9); else if(s) metro(c.i,s[0]-0.5,s[1]*1.1+0.7); });
  }
  /* el que patea, listo para la carrera */
  const hx=pd.tipo==="corner"?X(pd.cita.a):X(1), hy=pd.tipo==="corner"?pd.cita.y:0.5, c=_cvCarreraDesde(b.x,b.y,hx,hy,pd.tipo);
  const pt=J[pd.pat]; if(pt){ pt.x=c.x; pt.y=pd.tipo==="corner"?_cvCl(c.y,-0.04,1.04):c.y; pt._acc=null; pt._vel=0; _cvQuieto(pt); }
  pd.ux=c.ux; pd.uy=c.uy;
  J.forEach(p=>{ p._ang=Math.atan2((b.y-p.y)*F.A,(b.x-p.x)*F.L); });
  if(arq) J[arq.i]._ang=Math.atan2((b.y-J[arq.i].y)*F.A,(b.x-J[arq.i].x)*F.L);
}
/* cada paso: esperar, tomar carrera y pegarle */
function _cvParadoPaso(st,P,dt){
  const pd=st.parado, J=st.jug, b=st.ball, F=CV_FIS, p=J[pd.pat]; pd.t+=dt;
  J.forEach((q,i)=>{ if(q._acc){ q._acc.t+=dt; if(q._acc.t>=q._acc.dur) q._acc=null; } if(_cvSale(q,dt)||i===pd.pat) return;
    /* el arquero baila en la línea; los del córner se mueven buscando su metro cuadrado */
    const gk=q.rol==="gk"&&q.mio!==pd.mio, y0=q._py==null?(q._py=q.y):q._py, x0=q._px==null?(q._px=q.x):q._px;
    if(gk) _cvMover(q,x0,y0+Math.sin(st.t*3.1)*0.35/F.A,0.05,dt);
    else if(pd.tipo==="corner"&&i===pd.gol&&pd.fase==="carrera"){ _cvMover(q,_cvX(pd.mio,pd.cita.a-0.02),pd.cita.y,0.09,dt); }
    else _cvMover(q,x0+(q._barrera?0:Math.sin(st.t*1.3+i)*0.3/F.L),y0+(q._barrera?0:Math.cos(st.t*1.1+i*2)*0.3/F.A),0.04,dt); });
  if(!p){ _cvParadoFin(st); return; }
  if(pd.fase==="lista"){ _cvMover(p,p.x,p.y,0.05,dt); if(pd.t>=(PARADO.espera[pd.tipo]||0.7)){ pd.fase="carrera"; pd.t=0; } return; }
  _cvMover(p,b.x-pd.ux*0.25/F.L,b.y-pd.uy*0.25/F.A,PARADO.trote*(pd.tipo==="penal"?0.95:1.05),dt);
  const d=_cvDistM(p,b);
  if(d<2.1&&!p._acc) _cvAccion(p,pd.tipo==="corner"?"centro":"remate",0.55,{previa:true,fuerza:1});
  if(d<=PARADO.golpe||pd.t>3){ _cvParadoPegar(st,P); }
}
function _cvParadoFin(st){ st.parado=null; st.jug.forEach(p=>{ p._px=p._py=null; }); }
/* el golpe: la pelota sale del pie con el resultado que ya decidió el motor */
function _cvParadoPegar(st,P){
  const pd=st.parado, p=st.jug[pd.pat]; _cvParadoFin(st);
  st.own=pd.pat; st.ultToque=pd.mio; st.ultimoRemate=null; st.golDentro=false;
  st.orden={tipo:pd.res==="gol"?"gol":(pd.res==="afuera"?"afuera":pd.res==="despeje"?"despeje":"atajada"),mio:pd.mio,t:0,tRem:0,gol:pd.gol,quien:pd.quien,min:pd.min,ctx:pd.ctx,cartel:pd.cartel,
    hecho:false,remato:pd.tipo!=="corner",rematador:pd.pat,corner:pd.tipo==="corner",parado:pd.tipo,tanda:!!pd.tanda,intento:pd.intento||0};
  if(pd.tipo==="corner"){ if(pd.res==="gol") st._espGol=!!st.espera; _cvCentroCorner(st,pd.pat,pd.gol,pd.cita); st.noToca=pd.pat; return; }
  if(pd.tipo==="penal"){
    _cvRematar(st,p,pd.res==="palo"?"gol":pd.res);
    const q=st.pase; if(q&&pd.res==="gol"&&Math.random()<0.6) q.gkMal=true;   /* se tiró al otro lado */
    if(pd.res==="palo") _cvAlPalo(st,pd.mio);
  } else _cvTiroLibre(st,p,pd);
  st.noToca=pd.pat;
}
/* el remate pasa a dar en el palo: mismo golpe, otro destino */
function _cvAlPalo(st,mio){
  const q=st.pase, b=st.ball, F=CV_FIS; if(!q) return; const T=q.dur, trav=Math.random()<0.35, s=(q.y1-0.5)<0?-1:1;
  const y=0.5+(trav?s*_cvRnd(0.4,2.6):s*3.72)/F.A, h=trav?2.46:_cvRnd(0.3,1.6);
  q.gol=false; q.palo=true; q.x1=_cvX(mio,1); q.y1=y; q.zFin=h/F.alto;
  _cvPatear(st,(q.x1-b.x)*F.L/T,(y-b.y)*F.A/T,(h-(b.z||0)*F.alto+0.5*F.g*T*T)/T);
}
function _cvPalo(st){
  const q=st.pase, b=st.ball; if(!q||!q.palo) return false; const de=q.de>=0?st.jug[q.de]:null, mio=de?de.mio:true;
  if(_cvA({mio:mio},b.x)<0.9985) return false;
  b.x=_cvX(mio,0.998); b.vx=-b.vx*_cvRnd(0.25,0.4); b.vy=b.vy*0.4+(b.y>0.5?1:-1)*_cvRnd(0,4)*(Math.random()<0.5?1:-1); b.vz=_cvRnd(0.4,3);
  st.pase=null; st.persigue=null; st.ultimoRemate="palo"; st.divT=0.15; st.alPalo=(st.alPalo||0)+1; return true;
}
/* tiro libre: por arriba de la barrera y con rosca (la pelota dobla en el aire); a la barrera, bajo y fuerte */
function _cvTiroLibre(st,p,pd){
  const F=CV_FIS, res=pd.res, mio=pd.mio, b=st.ball, s=pd.lado;
  _cvRematar(st,p,res==="palo"||res==="gol"?"gol":(res==="afuera"?"afuera":"atajada"));
  const q=st.pase; if(!q) return; const gk=st.jug[q.to], xL=_cvX(mio,1), D=Math.hypot((xL-b.x)*F.L,(0.5-b.y)*F.A), r=pd.muro?pd.muro.d:0.42;
  if(res==="barrera"&&pd.muro){
    const dx=(pd.muro.x-b.x)*F.L, dy=(pd.muro.y-b.y)*F.A, d=Math.hypot(dx,dy), T=d/22, h=_cvRnd(0.9,1.6);
    q.barrera=true; q.tiro=true; q.afuera=true; q.x1=pd.muro.x; q.y1=pd.muro.y; q.dur=T; q.zFin=h/F.alto; _cvPatear(st,dx/T,dy/T,(h+0.5*F.g*T*T)/T); return;
  }
  const palo=-s, y=res==="gol"?0.5+palo*_cvRnd(2.4,3.15)/F.A:(res==="palo"?0.5+palo*3.72/F.A:(res==="afuera"?0.5+palo*_cvRnd(1,6)/F.A:0.5+_cvCl((gk?(gk.y-0.5)*F.A:0)+_cvRnd(-1.9,1.9),-3.2,3.2)/F.A));
  const h=res==="gol"?_cvRnd(1.2,2.05):(res==="palo"?_cvRnd(0.8,2.2):(res==="afuera"?_cvRnd(3,4.6):_cvRnd(0.6,1.8)));
  /* el tiempo justo para que pase a 2,35 m por encima de la barrera */
  const T=_cvCl(Math.sqrt(Math.max(0.1,(2.35-r*h)/(0.5*F.g*r*(1-r)))),0.85,1.4), a=palo*_cvRnd(2.5,5.5);
  q.x1=xL; q.y1=y; q.dur=T; q.zFin=h/F.alto; q.rosca=a; if(res==="palo"){ q.gol=false; q.palo=true; }
  if(res==="gol"&&Math.random()<0.35) q.gkMal=true;
  _cvPatear(st,(xL-b.x)*F.L/T,((y-b.y)*F.A-0.5*a*T*T)/T,(h+0.5*F.g*T*T)/T);
}
/* la barrera la desvía: sale al costado, hacia la línea de fondo */
function _cvPegaBarrera(st){
  const q=st.pase, b=st.ball, F=CV_FIS; if(!q||!q.barrera) return false; const de=st.jug[q.de], z=(b.z||0)*F.alto;
  const m=st.jug.find(p=>p._barrera&&_cvDistM(p,b)<0.85&&z<2.2); if(!m){ if(q.t>q.dur+0.25) q.barrera=false; return false; }
  const s=b.y<0.5?-1:1, dir=de&&de.mio?1:-1; st.ultToque=m.mio; st.pase=null; st.persigue=null; st.divT=1.1; st.ultimoRemate="barrera";
  _cvAccion(m,"salto",0.5,{salto:0.2}); _cvPatear(st,dir*_cvRnd(8,11),s*_cvRnd(5,8),_cvRnd(3,5)); return true;
}
/* el centro del córner: al que va a cabecear, a la altura de la cabeza */
function _cvCentroCorner(st,quien,obj,cita){
  const p=st.jug[quien], F=CV_FIS; if(!p) return;
  const o=obj>=0&&obj!==quien?obj:_cvMasCercano(st,p.mio,_cvX(p.mio,0.93),0.5,true), c=cita?{x:_cvX(p.mio,cita.a),y:cita.y}:{x:_cvX(p.mio,_cvRnd(0.9,0.95)),y:0.5+_cvRnd(-0.08,0.08)};
  _cvPasar(st,o,c.x,c.y,null,{elevado:true}); const s=st.pase; if(!s) return;
  const dx=(s.x1-s.x0)*F.L, dy=(s.y1-s.y0)*F.A, D=Math.hypot(dx,dy), T=_cvCl(D/18,1.1,1.8), h=_cvRnd(1.8,2.2), a=(st.ball.y<0.5?-1:1)*_cvRnd(0,2.5);
  s.elevado=true; s.h=h; s.dur=T; s.rosca=a; _cvPatear(st,dx/T,(dy-0.5*a*T*T)/T,(h+0.5*F.g*T*T)/T);
}

/* ---------- PELOTA AFUERA: lateral, córner y saque de arco ----------
   sale (rueda hasta la valla) → lleva (el que saca va con otra pelota en los brazos) → lanza (lateral) | pone → carrera → golpe */
function _cvSaquePunto(q){ const F=CV_FIS;
  if(q.tipo==="lateral") return {x:q.x,y:q.y<0.5?-0.35/F.A:1+0.35/F.A};
  return {x:q.x,y:q.y}; }
function _cvSaqueHacia(q){ return q.tipo==="corner"?{x:_cvX(q.equipo,0.93),y:0.5}:{x:_cvX(q.equipo,0.5),y:0.5}; }
/* adónde va el que saca en este momento, y a qué paso */
function _cvSaqueDestino(st){
  const q=st.saque, F=CV_FIS, pt=_cvSaquePunto(q);
  if(q.fase==="pone"){ const h=_cvSaqueHacia(q), c=_cvCarreraDesde(q.bx,q.by,h.x,h.y,q.tipo); q.ux=c.ux; q.uy=c.uy; return {x:c.x,y:c.y,v:0.09}; }
  if(q.fase==="carrera") return {x:q.bx-q.ux*0.2/F.L,y:q.by-q.uy*0.2/F.A,v:0.14};
  return {x:pt.x,y:pt.y,v:q.fase==="lanza"?0.02:(q.tipo==="arco"?0.13:0.19)};
}
function _cvSaquePaso(st,P,dt){
  const q=st.saque, b=st.ball, F=CV_FIS, p=st.jug[q.quien]; q.t-=dt; q.tf=(q.tf||0)+dt; q.fase=q.fase||"sale";
  if(!p||p.fuera){ q.quien=_cvMasCercano(st,q.equipo,q.x,q.y,q.tipo!=="arco"); if(q.quien<0){ st.saque=null; b.x=_cvCl(q.x,0,1); b.y=_cvCl(q.y,0,1); b.vx=b.vy=b.vz=0; } return; }
  const a=n=>{ q.fase=n; q.tf=0; };
  if(q.fase==="sale"){ _cvFisicaPelota(st,dt); _cvVallas(st); if(q.tf>=PARADO.afuera){ a("lleva"); b.vx=b.vy=b.vz=0; q.enMano=q.quien; st.otraPelota=(st.otraPelota||0)+1; } else return; }
  if(q.fase==="lleva"){
    const an=p._ang||0; b.x=p.x+Math.cos(an)*0.28/F.L; b.y=p.y+Math.sin(an)*0.28/F.A; b.z=1.1/F.alto;
    const pt=_cvSaquePunto(q); if(_cvDistM(p,pt)<0.6&&q.t<=0){ if(q.tipo==="lateral"){ a("lanza"); const m=_cvSaqueA(st,p); q.dest=m; const r=st.jug[m]; if(r) p._ang=Math.atan2((r.y-p.y)*F.A,(r.x-p.x)*F.L); _cvAccion(p,"lateral",0.7); }
      else { a("pone"); q.enMano=null; q.bx=_cvCl(q.x,0.0035,0.9965); q.by=_cvCl(q.y,0.005,0.995); } }
    return;
  }
  if(q.fase==="lanza"){
    b.x=p.x; b.y=p.y; b.z=2.15/F.alto; if(q.tf>=0.42) _cvLateral(st,q);
    return;
  }
  /* la baja al pasto con las manos (0,25 s), da los pasos atrás y vuelve */
  b.vx=b.vy=b.vz=0; const k=Math.min(1,dt*9); b.x+=(q.bx-b.x)*k; b.y+=(q.by-b.y)*k; b.z=Math.max(0,(b.z||0)-dt*0.5);
  const d=_cvDistM(p,b);
  if(q.fase==="pone"){ const c=_cvSaqueDestino(st); if((_cvDistM(p,c)<0.45&&q.tf>0.35)||q.tf>2.2) a("carrera"); return; }
  if(d<2&&!p._acc) _cvAccion(p,q.tipo==="corner"?"centro":"patada",0.55,{previa:true});
  if(d<=PARADO.golpe||q.tf>2.5){ b.x=q.bx; b.y=q.by; b.z=0; _cvSaqueGolpe(st,P,q); }
}
/* a quién se la da el que saca del costado: cerca, adelante y sin marca encima (o el que manda la jugada del motor) */
function _cvSaqueA(st,p){
  const J=st.jug, od=st.orden&&!st.orden.hecho&&st.orden.mio===p.mio?st.orden:null;
  if(od&&od.gol>=0&&J[od.gol]&&J[od.gol]!==p&&_cvDistM(J[od.gol],p)<22) return od.gol;
  let best=-1, mv=-1e9; J.forEach((c,i)=>{ if(c===p||c.mio!==p.mio||c.fuera||c.rol==="gk") return; const d=_cvDistM(c,p); if(d<4||d>26) return;
    let m=9; J.forEach(r=>{ if(r.mio!==p.mio&&!r.fuera) m=Math.min(m,_cvDistM(r,c)); });
    const v=(_cvA(c,c.x)-_cvA(p,p.x))*12+Math.min(m,5)-Math.abs(d-11)*0.25+Math.random()*1.5; if(v>mv){ mv=v; best=i; } });
  return best>=0?best:_cvSegundo(st,p.mio,p.x,p.y,J.indexOf(p))>=0?_cvSegundo(st,p.mio,p.x,p.y,J.indexOf(p)):_cvMasCercano(st,p.mio,_cvX(p.mio,_cvA(p,p.x)+0.08),0.5,true);
}
function _cvLateral(st,q){
  const b=st.ball, F=CV_FIS, p=st.jug[q.quien], r=st.jug[q.dest]; st.saque=null; st.ultToque=p.mio; b.x=_cvCl(b.x,0.003,0.997); b.y=_cvCl(b.y,0.004,0.996);   /* 7.9167 · el que saca está parado AFUERA: la pelota partía al otro lado de la raya y al instante era lateral para el rival, y así hasta 80 segundos */
  if(!r||r===p){ st.own=q.quien; b.z=0; st.prox=0.4; return; }
  const T0=_cvCl(_cvDistM(r,b)/12,0.55,1.7), x1=_cvCl(r.x+_cvCl((r.vx||0)*T0,-4,4)/F.L,0.01,0.99), y1=_cvCl(r.y+_cvCl((r.vy||0)*T0,-4,4)/F.A,0.02,0.98);
  const dx=(x1-b.x)*F.L, dy=(y1-b.y)*F.A, T=_cvCl(Math.hypot(dx,dy)/12,0.55,1.7), h=_cvRnd(0.2,1.2), z0=2.15;
  _cvPatear(st,dx/T,dy/T,(h-z0+0.5*F.g*T*T)/T); st.pase={x0:b.x,y0:b.y,x1:x1,y1:y1,t:0,dur:T,to:q.dest,elevado:true,sinAire:true,h:h,de:q.quien,lateral:true};
  st.own=-1; st.persigue=null; st.noToca=q.quien; st.laterales=(st.laterales||0)+1;
}
function _cvSaqueGolpe(st,P,q){
  const p=st.jug[q.quien], J=st.jug; st.saque=null; st.own=q.quien; st.ultToque=p.mio; st.prox=0.5; st.conduce=0;
  if(q.tipo==="corner"){ const od=st.orden&&st.orden.corner?st.orden:null; _cvCentroCorner(st,q.quien,od&&od.gol>=0?od.gol:-1,null); st.noToca=q.quien; return; }
  /* saque de arco: corto a un central o largo a los de arriba */
  if(st.orden&&!st.orden.hecho&&!st.bpVivo&&_cvOrdenDecide(st,p,st.orden)){ st.noToca=q.quien; return; }
  const cand=J.map((c,i)=>({c:c,i:i,d:_cvDistM(c,p)})).filter(k=>k.c!==p&&k.c.mio===p.mio&&!k.c.fuera&&k.d>9), corto=Math.random()<0.5;
  const l=cand.filter(k=>corto?(k.c.rol==="def"&&k.d<34):(k.c.rol!=="def"&&k.d>30&&k.d<65)), e=(l.length?l:cand)[Math.floor(Math.random()*(l.length||cand.length))];
  if(e) _cvPasar(st,e.i,e.c.x,e.c.y,null,corto?{elevado:e.d>24}:{elevado:true}); st.noToca=q.quien;
}

/* ---------- los goles que no son de jugada, con la misma física ----------
   true = la cancha ya lo está jugando (orden o pelota parada). Antes solo el gol "de jugada" se jugaba; el resto iba con ruta dibujada */
function cvGolEnCancha(st,mio,quien,min,ctx,cartel){
  const t=_cvGolTipo(ctx&&ctx.tipo), gol=mio?_cvIdxGoleador(st.jug,quien,ctx&&ctx.noms):-1, d={mio:!!mio,gol:gol,quien:quien,min:min,ctx:ctx||{},cartel:cartel||""};
  if(t==="penal"||t==="libre"||t==="cabeza") return cvParadoArmar(st,Object.assign({tipo:t==="cabeza"?"corner":t,res:"gol"},d));
  return cvOrdenar(st,"gol",mio,Object.assign({variante:t==="jugada"?null:t},d));
}
/* penal, tiro libre y tanda del motor: ev.pre ya trae cómo termina (partido.js penalDecide / tiroLibreDecide) */
function cvParadoDelMotor(st,P,ev){
  const g=ev.pre, mio=ev.tipo!=="penalRival"&&ev.aFavor!==false, noms=_cvNombres(P), q=g.j&&g.j.n, tipo=ev.tipo==="tiroLibre"?"libre":"penal", ctx={tipo:tipo==="libre"?"tiro libre":"penal",noms:noms};
  const ok=cvParadoArmar(st,{tipo:tipo,mio:mio,res:g.res,gol:mio?_cvIdxGoleador(st.jug,q,noms):-1,quien:q,min:ev.min,ctx:ctx,tanda:!!ev.tanda,
    cartel:g.res==="gol"&&!ev.tanda?_cvCartel(mio,ctx,ev.min)+(q||"")+" "+ev.min+"'":""});
  if(ok&&g.res==="gol"){ st._espGol=true; if(!ev.tanda) st.golVisto={mio:mio}; }
  return ok;
}
/* el balón parado que ya se vio en la ventana (sin 3D) no se vuelve a jugar en la cancha: corte y se reanuda */
function cvYaVisto(P,gol){
  const st=_cvSt; if(!st||!P||st._P&&st._P!==P) return false; const mk=_cvMarcador(P); st.lastYo=mk.yo; st.lastOtro=mk.otro; st.golVisto=null; st.parado=null; st.orden=null; st.seq=null;
  cvCorte(st,"",function(){ if(gol) _cvSaqueDelMedio(st,false); else _cvSacaArquero(st,false); }); return true;
}
/* el corte dibujado: tres bandas con los colores del club que cruzan la pantalla (en 3D va encima del canvas, c3d.js) */
const CORTE_BANDAS=[[0,0.62],[0.14,0.78],[0.3,1]];
function cvCorteBandas(st,w,h){   /* para dibujarlo en 2D o en 3D: [{x,ancho,i}] en píxeles, inclinadas */
  const t=cvCorteTapa(st); if(!t) return null; const inc=h*0.35, W=w+inc*2, out=[];
  CORTE_BANDAS.forEach((B,i)=>{ const u=_cvCl((t.u-B[0]*0.5)/(1-B[0]*0.5),0,1), e=u*u*(3-2*u); if(e<=0) return; out.push(t.sale?{x:-inc+W*(1-e),ancho:W*e,i:i}:{x:-inc,ancho:W*e,i:i}); });
  return {b:out,inc:inc,u:t.u,txt:t.txt,sale:t.sale};
}
function cvCorteDibujar(ctx,w,h,st,col){
  const q=cvCorteBandas(st,w,h); if(!q) return; const c=["#0b1220",(col&&col.mio)||"#123a7a","#0b1220"];
  q.b.forEach(B=>{ ctx.fillStyle=c[B.i]; ctx.beginPath(); ctx.moveTo(B.x,0); ctx.lineTo(B.x+B.ancho,0); ctx.lineTo(B.x+B.ancho-q.inc,h); ctx.lineTo(B.x-q.inc,h); ctx.closePath(); ctx.fill(); });
  if(q.txt&&q.u>0.8){ const f=Math.max(16,Math.round(h*0.13)); ctx.globalAlpha=Math.min(1,(q.u-0.8)*6); ctx.font="900 "+f+"px system-ui,sans-serif"; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillStyle="#fff"; ctx.fillText(q.txt.toUpperCase(),w/2,h/2); ctx.globalAlpha=1; }
}
