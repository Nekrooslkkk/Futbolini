"use strict";
/* ============================================================
   FUTBOLINI · estadio3d.js — EL ESTADIO DEL PARTIDO 3D (7.9135)
   Pedido del autor: "corrige bien el tema de los estadios, que se vea más pulido".

   Antes (cancha3d.js _c3dEstadio): el mismo estadio para todos (el Monumental y la cancha de Rengo eran iguales),
   techos negros flotando sin nada que los sostenga, torres con un rectángulo blanco y un público de 0,22 m de ancho
   por persona: de lejos se veía como la estática de la tele.

   Ahora el estadio sale de los DATOS del partido (c3dPlanEstadio: puro, sin three.js, lo revisa el doctor):
   - TAMAÑO REAL: el aforo del club local (data-estadios.js / CLUB_POR_ID) decide cuántas tribunas hay, cuántas filas
     tienen (0,8 m de fondo y 0,42 m de alto cada una, 0,5 m por asiento) y cuáles llevan techo. Un estadio de 3.000
     tiene su tribuna con marquesina, una galería enfrente y taludes con álamos detrás de los arcos; uno de 45.000 es
     una olla cerrada.
   - TU ESTADIO ES EL DE LA MAQUETA: de local, cada obra terminada (estadio-dibujo.js, _edTrib) se ve en el 3D: techo,
     segunda bandeja, galería nueva. Las obras solo agregan.
   - LA GENTE ES LA DE LA TAQUILLA: de local, el público de cada tribuna sale de taquillaPorSector y del total de
     ingresoPartidoLocal (el mismo número del "Fueron X personas" del final). Si subes la galería, la galería se ve
     vacía; si el estadio está venido a menos, se nota; con la tribuna clausurada, se ve cerrada. La visita va en su
     sector, separada por butacas vacías. De visita es una estimación del juego (siempre la misma para el partido).
   - LA HORA DEL PARTIDO (part.hora): 15:00 de día, 18:00 al atardecer, 21:00 o sin hora de noche con las torres
     prendidas. El paisaje: cordillera nevada en el valle central (y Mendoza), llano con luces en Buenos Aires,
     cerros en el resto.
   - Techos con pilares y vigas, torres de reticulado con focos que encandilan, reja y lienzos en la galería,
     marcador que muestra el resultado y el minuto, bancas, carteles, la hinchada que salta con el gol.
   BARATO: todo el concreto y el acero van en UNA malla con color por vértice; el estadio entero son ~12 llamadas de
   dibujo (el de antes, ~36). Si algo de acá falla, cancha3d.js vuelve al estadio de antes (se degrada, no se rompe).
   ============================================================ */

const E3D={ fila:0.8, alza:0.42, muro:1.4, dLat:40, dFon:59.5, esq:6.5, filasTex:16 };
/* lados (los ids de la maqueta de estadio-dibujo.js): pac = lateral del lado de la cámara (la principal) ·
   and = lateral del frente (la que se ve en la transmisión) · oes = detrás del arco z<0 · est = detrás del arco z>0 */
/* 7.9154 · con pista atlética las tribunas quedan más lejos: distancia de la mitad de la cancha a cada tribuna (la fija _e3Armar) */
let E3_LAT=E3D.dLat, E3_FON=E3D.dFon;
const E3D_LADOS=["pac","and","oes","est"];
const E3D_LARGO={ chico:{pac:56,and:76,oes:46,est:46}, mediano:{pac:92,and:92,oes:52,est:52},
  grande:{pac:106,and:106,oes:70,est:70}, olla:{pac:106,and:106,oes:67,est:67} };
const E3D_PESO={pac:1.5,and:1.4,oes:1,est:1};
const E3D_CORDILLERA=/^(Santiago|San Bernardo|Colina|Puente Alto|Rancagua|Rengo|San Fernando|San Vicente|Santa Cruz|Curicó|Talca|Linares|Chillán|Los Andes|San Felipe|Mendoza)$/;
const E3D_LLANO=/^(Buenos Aires|La Plata|Avellaneda|Lanús|Banfield|Florencio Varela|Florida Este|Rosario|Santa Fe|Junín|Mar del Plata|Río Cuarto|Santiago del Estero)$/;
/* cielo: [cénit, media altura, horizonte, bajo el horizonte] · luz del cielo [arriba, suelo, fuerza] · foco/sol [color, fuerza, posición] */
const E3D_AMB={
  noche:{cielo:["#02050d","#0a1630","#22324f","#283247"], niebla:"#22324f", hemi:[0xd7e6ff,0x23301f,0.6], sol:[0xfff6e6,0.85,[30,60,25]], focos:true, estrellas:true},
  tarde:{cielo:["#152a5c","#4a5f92","#e1a072","#7a5a4c"], niebla:"#c9957a", hemi:[0xffe6d2,0x3a3424,0.58], sol:[0xffc896,0.95,[72,30,-52]], focos:true},
  dia:  {cielo:["#2a63b8","#5f97d6","#bcd8ee","#8fa3ad"], niebla:"#bcd8ee", hemi:[0xeaf4ff,0x3d4a2c,0.62], sol:[0xfff1dc,0.92,[45,75,-35]], focos:false}
};
const E3D_COL={ cem:"#4b505a", muro:"#2f343d", tapa:"#575c66", techoArriba:"#2a2f37", techoAbajo:"#a9b1bd", techoLado:"#3a3f48",
  fascia:"#e6eaf0", acero:"#737b88", vidrio:"#1b2738", vom:"#0b0e14", suelo:"#262d27", pista:"#55585e", talud:"#2f5a28",
  alamo:"#22421e", tronco:"#3b2d22", banca:"#273142", bancaTecho:"#b8c2ce", marco:"#15181d" };

/* ---------- el plan (sin three.js) ---------- */
function _e3Tamano(a){ return a>=30000?"olla":(a>=12000?"grande":(a>=4500?"mediano":"chico")); }
function _e3Hora(part){ const m=/^(\d{1,2})(?::(\d{2}))?/.exec(String((part&&part.hora)||"")); return m?(+m[1])+(+(m[2]||0))/60:null; }
function _e3Ambiente(part){ const h=_e3Hora(part); return h==null?"noche":(h<17?"dia":(h<19.5?"tarde":"noche")); }
function _e3Relieve(ciudad){ const c=String(ciudad||""); return E3D_CORDILLERA.test(c)?"cordillera":(E3D_LLANO.test(c)?"llano":"cerros"); }
function _e3ColoresClub(id,resp){
  const m=(typeof CLUB_META!=="undefined"&&id&&CLUB_META[id])||null, c=(m&&m.colores)||[];
  return [c[0]||resp||"#2a3550", c[1]||"#f2f2f2"];
}
/* qué tiene cada lado según el aforo: 0 talud · 1 tribuna o galería · 2 con techo · 3 dos bandejas (los números de la maqueta) */
function _e3Forma(tam,aforo){
  const f={pac:2,and:1,oes:1,est:1};
  if(tam==="chico"){ f.oes=0; f.est=0; if(aforo<2000) f.pac=1; }
  else if(aforo>=20000) f.and=2;
  return f;
}
function c3dPlanEstadio(P){
  const part=(P&&P.part)||{}, hayE=typeof E!=="undefined"&&!!E;
  const mio=(P&&P.clubMio)||(hayE&&E.club)||null, local=part.local!==false;
  const casa=local?mio:(part.rivalId||null), visita=local?(part.rivalId||null):mio;
  const club=(typeof CLUB_POR_ID!=="undefined"&&casa&&CLUB_POR_ID[casa])||{};
  const propio=!!casa&&hayE&&casa===E.club;
  let aforo=propio&&typeof aforoActual==="function"?aforoActual():((typeof aforoDe==="function"&&aforoDe(casa))||club.aforo);
  aforo=Math.round(Math.max(800,Math.min(95000,(+aforo)||6000)));
  const tam=_e3Tamano(aforo), forma=_e3Forma(tam,aforo);
  /* 7.9154 · la ficha del estadio (js/data-estadios3d.js): qué lados tiene y cuáles llevan techo de verdad */
  const R=(typeof E3D_REAL!=="undefined"&&casa&&E3D_REAL[casa])||{}, tc=R.tc||{};
  if(R.f) E3D_LADOS.forEach(id=>{ if(R.f[id]!=null) forma[id]=R.f[id]; });
  let etapa=null;
  if(propio&&typeof etapaEstadio==="function"&&typeof _edTrib==="function"){
    etapa=etapaEstadio();
    /* las obras solo agregan. Con ficha real, el punto de partida es el estadio de verdad: recién se nota lo que TÚ construiste */
    const e0=R.f?Math.min(etapa,etapa-(((typeof E!=="undefined"&&E&&E.obrasHechas)||[]).length)):-1;
    E3D_LADOS.forEach(id=>{ const ed=_edTrib(etapa,id)||0; if(!R.f||ed>(_edTrib(Math.max(0,e0),id)||0)) forma[id]=Math.max(forma[id],ed); }); }
  const olla=tam==="olla", lados={}, con=E3D_LADOS.filter(id=>forma[id]>0);
  const pesoT=con.reduce((s,id)=>s+E3D_PESO[id],0)/(olla?0.9:1);
  E3D_LADOS.forEach(id=>{
    const t=forma[id], largo=E3D_LARGO[tam][id];
    let filas=0;
    if(t>0){ filas=Math.round(aforo*(E3D_PESO[id]/pesoT)/(largo*2)); filas=Math.max(t===3?18:4,Math.min(44,filas)); }
    lados[id]={id:id, tipo:t, largo:largo, filas:filas, techo:t>=2||(t===1&&!!tc[id]), techoLargo:tc[id]||1, doble:t===3||(!olla&&filas>30),
      galeria:id==="oes"||id==="est"||(tam==="chico"&&id==="and"), ocup:0, cerrada:false};
  });
  const ciudad=club.ciudad||((typeof CLUB_META!=="undefined"&&casa&&CLUB_META[casa])||{}).ciudad||((typeof ciudadDeClub==="function"&&casa)?ciudadDeClub(casa):"")||"";
  const plan={casa:casa, visitaId:visita, local:local, propio:propio, aforo:aforo, tamano:tam, olla:olla, etapa:etapa, lados:lados,
    nombre:(typeof estadioNombre==="function"&&estadioNombre(casa))||club.est||"", ciudad:ciudad, relieve:_e3Relieve(ciudad), ficha:R, pista:!!R.pista, paisaje:(typeof e3dPaisajeDe==="function")?e3dPaisajeDe(casa,ciudad):"valle",
    nieve:_e3Nieve(part), ambiente:_e3Ambiente(part), colores:_e3ColoresClub(casa), coloresVisita:_e3ColoresClub(visita,"#c8102e"),
    gente:0, fuente:"", visita:null};
  _e3Ocupacion(plan,P);
  plan.clave=[casa,aforo,plan.ambiente,plan.paisaje,plan.nieve,plan.pista?1:0,E3D_LADOS.map(id=>{ const l=lados[id]; return l.tipo+"/"+l.filas+"/"+Math.round(l.ocup*20)+(l.cerrada?"c":""); }).join(","),
    plan.visita?plan.visita.lado+plan.visita.ancho:"-",plan.colores.join(""),plan.coloresVisita.join("")].join("|");
  return plan;
}
/* 7.9154 · la nieve de la cordillera según el mes del partido: en invierno baja hasta media montaña, en verano quedan las cumbres */
function _e3Nieve(part){ const m=(part&&part.f&&part.f.m)||(typeof proximoPartido==="function"&&typeof E!=="undefined"&&E&&(proximoPartido()||{}).f||{}).m||8; return [0.3,0.25,0.25,0.3,0.55,0.8,1,1,0.9,0.75,0.55,0.4][Math.max(0,Math.min(11,m-1))]; }
function _e3TipoSector(s){ return (s&&s.tipo)||(/galer|popular/i.test((s&&s.n)||"")?"popular":(/pref|vip|palco|premium|marques/i.test((s&&s.n)||"")?"premium":"tribuna")); }
function _e3Ocupacion(plan,P){
  const part=(P&&P.part)||{}, L=plan.lados, hay=id=>L[id].tipo>0;
  if(plan.propio&&plan.local&&typeof taquillaPorSector==="function"&&typeof ingresoPartidoLocal==="function"){
    let sec=[], tot=0;
    try{ sec=taquillaPorSector(part)||[]; tot=(ingresoPartidoLocal(part)||{}).gente||0; }catch(e){ sec=[]; }
    if(sec.length){
      const fuentes=(typeof sectoresActuales==="function")?sectoresActuales():[], cap={}, gen={};
      E3D_LADOS.forEach(id=>{ cap[id]=0; gen[id]=0; });
      const reparte=(ids,c,g)=>{ ids=ids.filter(hay); if(!ids.length) ids=["pac"];
        const t=ids.reduce((s,id)=>s+L[id].largo,0); ids.forEach(id=>{ const k=L[id].largo/t; cap[id]+=c*k; gen[id]+=g*k; }); };
      let sumaG=0;
      sec.forEach(s=>{ const f=fuentes.find(x=>x.id===s.id)||{}, tipo=_e3TipoSector(f.id?f:s), fis=plan.aforo*(f.cuota||0.25);
        sumaG+=s.gente||0;
        if(tipo==="popular") reparte(hay("oes")||hay("est")?["oes","est"]:["and"],fis,s.gente||0);
        else if(tipo==="premium") reparte(["pac"],fis,s.gente||0);
        else reparte(["and","pac"],fis,s.gente||0); });
      const k=sumaG>0?tot/sumaG:1;
      E3D_LADOS.forEach(id=>{ if(hay(id)) L[id].ocup=cap[id]>0?Math.max(0,Math.min(1,gen[id]*k/cap[id])):0; });
      plan.gente=tot; plan.fuente="taquilla";
    }
  }
  if(plan.fuente!=="taquilla"){
    /* de visita (o sin taquilla): estimación del juego según el club local y el partido */
    const club=(typeof CLUB_POR_ID!=="undefined"&&CLUB_POR_ID[plan.casa])||{};
    let o=0.2+(club.fuerza||50)/260;
    if(part.tipo==="copa") o+=0.12;
    try{ if(typeof esClasico==="function"&&part.rivalId&&esClasico(part)) o+=0.2; }catch(e){}
    o=Math.max(0.12,Math.min(0.93,o));
    E3D_LADOS.forEach(id=>{ if(hay(id)) L[id].ocup=Math.min(1,o*(L[id].galeria?1.12:(id==="pac"?0.9:1))); });
    plan.gente=Math.round(plan.aforo*o); plan.fuente="estimada";
  }
  /* tribuna clausurada (deuda o sanción): cerrada y vacía, con el lienzo de clausura */
  if(plan.propio&&plan.local&&typeof tribunaCerrada==="function"&&tribunaCerrada()){
    const id=hay("oes")?"oes":"and"; L[id].cerrada=true; L[id].ocup=0;
  }
  /* la visita: su sector en la galería sur (o en la punta de la lateral), separado por butacas vacías */
  if(plan.visitaId&&plan.aforo>=2500){
    const lado=hay("est")&&!L.est.cerrada?"est":"and";
    const fz=((typeof CLUB_POR_ID!=="undefined"&&CLUB_POR_ID[plan.visitaId])||{}).fuerza||50;
    plan.visita={lado:lado, ancho:Math.round(Math.max(8,Math.min(L[lado].largo*0.35,(plan.tamano==="chico"?6:8)+fz/8))), ocup:0.9};
  }
}

/* ---------- constructor de mallas: cuadriláteros con color por vértice (el concreto entero es UNA llamada de dibujo) ---------- */
function _e3Malla(){ return {p:[],n:[],c:[],t:[]}; }
function _e3Col(hex){ const c=(typeof c3dCol==="function")?c3dCol(hex):new THREE.Color(hex); return [c.r,c.g,c.b]; }
function _e3Resta(a,b){ return [a[0]-b[0],a[1]-b[1],a[2]-b[2]]; }
function _e3Cruz(a,b){ return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]; }
/* A,B,C,D en orden alrededor; Nd = hacia dónde debe mirar la cara (se da vuelta sola si venía al revés) */
function _e3Quad(m,A,B,C,D,col,Nd,uv){
  let N=_e3Cruz(_e3Resta(B,A),_e3Resta(D,A));
  if(Nd&&N[0]*Nd[0]+N[1]*Nd[1]+N[2]*Nd[2]<0){ const t=B; B=D; D=t; N=[-N[0],-N[1],-N[2]]; if(uv) uv=[uv[0],uv[3],uv[2],uv[1]]; }
  const l=Math.hypot(N[0],N[1],N[2])||1, V=[A,B,C,A,C,D], U=uv?[uv[0],uv[1],uv[2],uv[0],uv[2],uv[3]]:null;
  for(let k=0;k<6;k++){ const q=V[k]; m.p.push(q[0],q[1],q[2]); m.n.push(N[0]/l,N[1]/l,N[2]/l); m.c.push(col[0],col[1],col[2]); if(U) m.t.push(U[k][0],U[k][1]); }
}
/* caja de sx·sy·sz centrada en el origen local; f lleva un punto local al mundo (rígido) */
function _e3Caja(m,f,sx,sy,sz,col,arriba,abajo){
  const hx=sx/2, hy=sy/2, hz=sz/2, o=f(0,0,0);
  const cara=(c,d1,d2,k)=>{ const P=(a,b)=>f(c[0]+d1[0]*a+d2[0]*b,c[1]+d1[1]*a+d2[1]*b,c[2]+d1[2]*a+d2[2]*b), fc=f(c[0],c[1],c[2]);
    _e3Quad(m,P(-1,-1),P(1,-1),P(1,1),P(-1,1),k,_e3Resta(fc,o)); };
  cara([hx,0,0],[0,hy,0],[0,0,hz],col); cara([-hx,0,0],[0,hy,0],[0,0,hz],col);
  cara([0,hy,0],[hx,0,0],[0,0,hz],arriba||col); cara([0,-hy,0],[hx,0,0],[0,0,hz],abajo||col);
  cara([0,0,hz],[hx,0,0],[0,hy,0],col); cara([0,0,-hz],[hx,0,0],[0,hy,0],col);
}
/* caja derecha en el mundo */
function _e3CajaM(m,x,y,z,sx,sy,sz,col,arriba){ _e3Caja(m,(a,b,c)=>[x+a,y+b,z+c],sx,sy,sz,col,arriba); }
/* barra de grosor g entre dos puntos (tensores, pasamanos) */
function _e3Barra(m,A,B,g,col){
  const d=_e3Resta(B,A), l=Math.hypot(d[0],d[1],d[2])||1, f=[d[0]/l,d[1]/l,d[2]/l];
  let r=_e3Cruz(f,[0,1,0]); const lr=Math.hypot(r[0],r[1],r[2]); r=lr<1e-3?[1,0,0]:[r[0]/lr,r[1]/lr,r[2]/lr];
  const u=_e3Cruz(r,f), c=[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2];
  _e3Caja(m,(x,y,z)=>[c[0]+r[0]*x+u[0]*y+f[0]*z,c[1]+r[1]*x+u[1]*y+f[1]*z,c[2]+r[2]*x+u[2]*y+f[2]*z],g,g,l,col);
}
/* cartel vertical de w·h centrado en c que mira hacia n (horizontal): la u crece hacia la derecha de quien lo mira
   (así los textos no salen al revés en ningún lado) */
function _e3Vertical(m,c,n,w,h,col,uv){
  const r=[n[2],0,-n[0]], P=(a,b)=>[c[0]+r[0]*a,c[1]+b,c[2]+r[2]*a];
  _e3Quad(m,P(-w/2,-h/2),P(w/2,-h/2),P(w/2,h/2),P(-w/2,h/2),col,n,uv||[[0,0],[1,0],[1,1],[0,1]]);
}
function _e3Geo(m){
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(m.p,3)); g.setAttribute("normal",new THREE.Float32BufferAttribute(m.n,3));
  g.setAttribute("color",new THREE.Float32BufferAttribute(m.c,3)); if(m.t.length) g.setAttribute("uv",new THREE.Float32BufferAttribute(m.t,2));
  g.computeBoundingSphere(); return g;
}
/* marco de un lado: (u a lo largo, y arriba, v hacia afuera desde el frente de la tribuna) → mundo */
function _e3Marco(id,d0){
  const lat=id==="pac"||id==="and", s=(id==="pac"||id==="est")?1:-1;
  return lat?(u,y,v)=>[s*(d0+v),y,u]:(u,y,v)=>[u,y,s*(d0+v)];
}
function _e3Dist(id){ return (id==="pac"||id==="and")?E3_LAT:E3_FON; }
function _e3Dir(F,a,b,c){ return _e3Resta(F(a,b,c),F(0,0,0)); }

/* ---------- texturas dibujadas acá (sin internet, sin archivos) ---------- */
function _e3Rnd(sem){ let s=(sem>>>0)||7; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
function _e3Semilla(txt){ let s=7; String(txt||"").split("").forEach(c=>{ s=(s*31+c.charCodeAt(0))>>>0; }); return s; }
function _e3Tex(c,rep){ const t=new THREE.CanvasTexture(c); t.encoding=THREE.sRGBEncoding; if(rep){ t.wrapS=t.wrapT=THREE.RepeatWrapping; } return t; }
/* público · 7.9154: antes una muestra de 16 filas se repetía (la misma persona cada 8 metros y butacas a bloques). Ahora cada
   tribuna tiene SU textura entera: cada butaca con el color real del estadio (ficha E3D_REAL), letras hechas con butacas,
   escaleras pintadas y una persona distinta por asiento. La gente sale de 48 dibujitos ya hechos (sello), así pintar 30.000
   asientos cuesta una fracción de segundo. o = {tipo, ocup, cols, asientos, dibujo, escalera, letras, espejo, nA, filas, aw, semilla,
   fase, vacioIzq, vacioDer, bajoTecho} */
function _e3Gente(o,rnd){
  const aw=o.aw, fh=Math.round(aw*1.9), N=48, cw=Math.ceil(aw*2), ch=Math.ceil(fh*1.5), gal=o.tipo==="galeria", C=o.cols;
  const c=document.createElement("canvas"); c.width=cw*N; c.height=ch; const x=c.getContext("2d");
  /* 7.9148 · una hinchada de verdad es una masa con los colores del club y ropa de calle apagada */
  const camis=[C[0],C[0],C[0],C[0],C[0],C[1],C[1],C[1],"#dfe1e3","#1d1f24","#2a2d34","#3b4350","#59606b","#5a3a2c","#2b4a7a","#7d838d"];
  const pieles=["#e8b98f","#c99067","#a87250","#7a4a32","#f1cfae"], pelos=["#1b1410","#2c2018","#4a3524","#7a5a3a","#111"];
  for(let i=0;i<N;i++){ const cx=i*cw+cw/2+(rnd()-0.5)*aw*0.16, y0=ch-fh, w=aw*(0.7+rnd()*0.2), top=y0+fh*(gal?-0.04:0.08), piel=pieles[(rnd()*5)|0], col=camis[(rnd()*camis.length)|0];
    x.fillStyle=col; x.beginPath(); x.moveTo(cx-w/2,ch); x.lineTo(cx-w/2,top+fh*0.44); x.quadraticCurveTo(cx-w/2,top+fh*0.3,cx,top+fh*0.3); x.quadraticCurveTo(cx+w/2,top+fh*0.3,cx+w/2,top+fh*0.44); x.lineTo(cx+w/2,ch); x.fill();
    x.fillStyle="rgba(0,0,0,.2)"; x.fillRect(cx-w/2,y0+fh*0.68,w,fh*0.32); x.fillStyle="rgba(255,255,255,.14)"; x.fillRect(cx-w/2,top+fh*0.34,w*0.4,fh*0.3);
    x.fillStyle=piel; x.beginPath(); x.arc(cx,top+fh*0.18,aw*0.24,0,Math.PI*2); x.fill();
    if(rnd()<0.84){ x.fillStyle=rnd()<0.14?C[0]:pelos[(rnd()*5)|0]; x.beginPath(); x.arc(cx,top+fh*0.15,aw*0.255,Math.PI,0); x.fill(); }
    if(rnd()<(gal?0.34:0.1)){ x.strokeStyle=rnd()<0.5?piel:col; x.lineWidth=Math.max(1,aw*0.14); x.beginPath(); x.moveTo(cx-w*0.42,top+fh*0.4); x.lineTo(cx-w*0.62,top-fh*0.12); x.moveTo(cx+w*0.42,top+fh*0.4); x.lineTo(cx+w*0.62,top-fh*0.12); x.stroke(); } }
  return {c:c, cw:cw, ch:ch, N:N};
}
/* las letras hechas con butacas: el texto dibujado a un pixel por asiento */
function _e3Letras(txt,nA,filas,espejo){
  const c=document.createElement("canvas"); c.width=nA; c.height=filas; const x=c.getContext("2d");
  x.fillStyle="#000"; x.fillRect(0,0,nA,filas); x.fillStyle="#fff"; x.textAlign="center"; x.textBaseline="middle";
  x.save(); if(espejo){ x.translate(nA,0); x.scale(-1,1); }
  x.translate(nA/2,filas*0.54); x.scale(1.5,1); x.font="900 "+Math.round(filas*0.86)+"px Arial, sans-serif"; x.fillText(txt,0,0); x.restore();
  const d=x.getImageData(0,0,nA,filas).data; return (a,f)=>d[((filas-1-f)*nA+a)*4]>120;
}
function _e3TexPublico(o){
  const nF=o.filas||E3D.filasTex, nA=o.nA, aw=o.aw, fh=Math.round(aw*1.9), W=nA*aw, H=nF*fh;
  const c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d"), rnd=_e3Rnd(o.semilla), gal=o.tipo==="galeria";
  const S=(o.asientos&&o.asientos.length?o.asientos:[o.cols[0],o.cols[1]]), dib=o.dibujo||"bloques", esc=o.escalera||(gal?"#80848c":"#8a9099"), G=_e3Gente(o,rnd), hayButaca=!gal||!!o.asientos;
  const letra=o.letras?_e3Letras(o.letras[0],nA,nF,o.espejo):null;
  x.fillStyle=gal?"#44484f":"#30353e"; x.fillRect(0,0,W,H);
  for(let f=0;f<nF;f++){ const y0=(nF-1-f)*fh, k=nF>1?f/(nF-1):0;   /* fila 0 = la de abajo */
    x.fillStyle=gal?"#585c64":"#454b55"; x.fillRect(0,y0+fh*0.76,W,fh*0.24);
    for(let a=0;a<nA;a++){ const x0=a*aw;
      if(a%16===8){ x.fillStyle=esc; x.fillRect(x0,y0,aw,fh); x.fillStyle="rgba(0,0,0,.34)"; x.fillRect(x0,y0+fh*0.42,aw,Math.max(1,fh*0.1)); x.fillRect(x0,y0+fh*0.88,aw,Math.max(1,fh*0.12)); continue; }
      const libre=o.vacioIzq!=null&&(a<o.vacioIzq||a>=nA-o.vacioDer);
      if(hayButaca){ let i=0;
        if(letra) i=-1; else if(dib==="salpicado") i=rnd()<0.74-0.66*k?1:(S[2]&&rnd()<0.22?2:0); else if(dib==="filas") i=((f/5)|0)%S.length; else if(dib==="liso") i=rnd()<0.08?1:0; else i=((a+8)>>4)%S.length;
        x.fillStyle=i<0?(letra(a,f)?o.letras[1]:o.letras[2]):(S[i]||S[0]); x.fillRect(x0+aw*0.1,y0+fh*0.14,aw*0.8,fh*0.4); x.fillStyle="rgba(0,0,0,.22)"; x.fillRect(x0+aw*0.1,y0+fh*0.46,aw*0.8,fh*0.1);
        x.fillStyle=i<0?(letra(a,f)?o.letras[1]:o.letras[2]):(S[i]||S[0]); x.fillRect(x0+aw*0.08,y0+fh*0.56,aw*0.84,fh*0.18); }
      if(libre) continue;
      const p=o.ocup*(1+0.5*Math.sin(a*0.23+f*0.31+o.fase)*Math.sin(a*0.047+o.fase*0.5));   /* la gente se junta: manchas llenas y vacías */
      if(rnd()<p) x.drawImage(G.c,((rnd()*G.N)|0)*G.cw,0,G.cw,G.ch,x0+aw/2-G.cw/2,y0+fh-G.ch,G.cw,G.ch);
    }
    x.fillStyle="rgba(0,0,0,.3)"; x.fillRect(0,y0+fh-Math.max(1,fh*0.07),W,Math.max(1,fh*0.07)); }
  if(gal&&o.ocup>0.25&&aw>=6){ /* banderas de la barra */
    for(let i=0;i<nA/9;i++){ const bx=rnd()*W, by=H*(0.15+rnd()*0.7), bw=aw*(2.4+rnd()*3), bh=bw*0.6, inc=(rnd()-0.5)*0.5; x.save(); x.translate(bx,by); x.rotate(inc);
      x.fillStyle="#cfc8b8"; x.fillRect(-1,-bh*0.2,Math.max(1,aw*0.12),bh*1.9); x.fillStyle=o.cols[0]; x.fillRect(0,-bh*0.2,bw,bh); x.fillStyle=o.cols[1]; x.fillRect(0,bh*0.14,bw,bh*0.32); x.fillStyle="rgba(0,0,0,.16)"; x.fillRect(bw*0.32,-bh*0.2,bw*0.2,bh); x.fillRect(bw*0.76,-bh*0.2,bw*0.16,bh); x.restore(); } }
  return c;
}
function _e3TexReja(){
  const c=document.createElement("canvas"); c.width=c.height=64; const x=c.getContext("2d");
  x.strokeStyle="rgba(205,212,222,1)"; x.lineWidth=3;
  x.beginPath(); x.moveTo(0,32); x.lineTo(32,0); x.lineTo(64,32); x.lineTo(32,64); x.closePath(); x.stroke();
  x.beginPath(); x.moveTo(0,0); x.lineTo(0,64); x.moveTo(64,0); x.lineTo(64,64); x.stroke();
  return c;
}
function _e3TexReticula(){
  const c=document.createElement("canvas"); c.width=32; c.height=64; const x=c.getContext("2d");
  x.strokeStyle="#fff"; x.lineWidth=3; x.beginPath(); x.moveTo(2,0); x.lineTo(2,64); x.moveTo(30,0); x.lineTo(30,64);
  x.moveTo(2,0); x.lineTo(30,64); x.moveTo(30,0); x.lineTo(2,64); x.moveTo(0,1); x.lineTo(32,1); x.stroke();
  return c;
}
function _e3TexFocos(nx,ny){
  const c=document.createElement("canvas"); c.width=nx*32; c.height=ny*32; const x=c.getContext("2d");
  x.fillStyle="#24272d"; x.fillRect(0,0,c.width,c.height);
  for(let i=0;i<nx;i++) for(let j=0;j<ny;j++){ const cx=i*32+16, cy=j*32+16, r=x.createRadialGradient(cx,cy,1,cx,cy,14);
    r.addColorStop(0,"#ffffff"); r.addColorStop(0.45,"#fff3cf"); r.addColorStop(0.8,"#c9b98a"); r.addColorStop(1,"#3a3a36");
    x.fillStyle=r; x.beginPath(); x.arc(cx,cy,13,0,Math.PI*2); x.fill(); }
  return c;
}
function _e3TexBrillo(){
  const c=document.createElement("canvas"); c.width=c.height=64; const x=c.getContext("2d"), r=x.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,"rgba(255,250,235,1)"); r.addColorStop(0.18,"rgba(255,240,205,.8)"); r.addColorStop(0.5,"rgba(255,225,170,.18)"); r.addColorStop(1,"rgba(255,220,160,0)");
  x.fillStyle=r; x.fillRect(0,0,64,64); return c;
}
/* lienzos de la barra: 4 diseños con los colores del club (sin nombres reales de barras) */
function _e3TexLienzos(C){
  const c=document.createElement("canvas"); c.width=256; c.height=256; const x=c.getContext("2d");
  x.fillStyle=C[0]; x.fillRect(0,0,256,64); x.fillStyle=C[1]; x.fillRect(0,21,256,22);
  for(let i=0;i<8;i++){ x.fillStyle=i%2?C[1]:C[0]; x.fillRect(i*32,64,32,64); }
  x.fillStyle=C[0]; x.fillRect(0,128,256,64); x.fillStyle=C[1]; x.beginPath();
  for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, r=k%2?11:26; x.lineTo(128+Math.cos(a)*r,160+Math.sin(a)*r); } x.fill();
  x.fillStyle=C[1]; x.fillRect(0,192,256,64); x.fillStyle=C[0]; x.beginPath(); x.moveTo(0,256); x.lineTo(60,192); x.lineTo(110,192); x.lineTo(50,256); x.fill();
  x.beginPath(); x.moveTo(150,256); x.lineTo(210,192); x.lineTo(256,192); x.lineTo(200,256); x.fill();
  x.strokeStyle="rgba(0,0,0,.35)"; x.lineWidth=3; [0,64,128,192].forEach(y=>x.strokeRect(1.5,y+1.5,253,61));
  return c;
}
/* ruido suave que calza en los bordes (el anillo de 360° no puede tener costura) */
function _e3Ruido(sem){
  const T=new Float32Array(4096), r=_e3Rnd(sem); for(let i=0;i<4096;i++) T[i]=r();
  const h=(x,y)=>T[((x*374761+y*668265)>>>0)&4095];
  const n2=(x,y,per)=>{ const xi=Math.floor(x), yi=Math.floor(y), fx=x-xi, fy=y-yi, u=fx*fx*(3-2*fx), v=fy*fy*(3-2*fy), a=((xi%per)+per)%per, b=(a+1)%per;
    return (h(a,yi)*(1-u)+h(b,yi)*u)*(1-v)+(h(a,yi+1)*(1-u)+h(b,yi+1)*u)*v; };
  return {n2:n2, cresta:(u,f0,oct,y)=>{ let s=0,a=0.5,f=f0,t=0; for(let o=0;o<oct;o++){ const v=1-Math.abs(2*n2(u*f,(y||0)+o*17.3,f)-1); s+=v*a; t+=a; a*=0.5; f*=2; } return s/t; },
    suave:(u,f0,oct,y)=>{ let s=0,a=0.5,f=f0,t=0; for(let o=0;o<oct;o++){ s+=n2(u*f,(y||0)+o*9.1,f)*a; t+=a; a*=0.5; f*=2; } return s/t; }};
}
/* el horizonte · 7.9154: el paisaje de verdad de cada ciudad (E3D_PAISAJE). La cordillera va donde está: al ORIENTE, detrás de la
   tribuna del frente (u = 0,75), y al poniente la costa. Los cerros son GEOMETRÍA (filos, quebradas, luz y nieve por vértice):
   nítidos a cualquier resolución y más baratos que la textura borrosa de antes. Los edificios, casas, árboles y el mar van en
   una textura delante; las nubes, en otra atrás. */
function _e3LuzPaisaje(amb){
  return {dia:{roca:"#6d7383",roca2:"#8b8078",nieve:"#fbfdff",bruma:"#a9c6de",k:1,tinte:[1,1,1],sol:[0.45,0.62,-0.5]}, tarde:{roca:"#6b5061",roca2:"#a5735c",nieve:"#ffd9bd",bruma:"#d09a80",k:0.86,tinte:[1.12,0.84,0.7],sol:[0.85,0.35,-0.3]},
    noche:{roca:"#151d2e",roca2:"#1f283b",nieve:"#5a6c8c",bruma:"#1a2740",k:0.24,tinte:[0.8,0.95,1.35],sol:[0.3,0.8,0.4]}}[amb]||null;
}
function _e3Zona(plan){ return (typeof E3D_PAISAJE!=="undefined"&&E3D_PAISAJE[plan.paisaje])||{andes:0.6,nieve:1,cerros:0.2,suelo:"seco",ciudad:0.4,arboles:0.5}; }
const _e3Dif=(u,c)=>Math.abs(((u-c+1.5)%1)-0.5);
/* cuánto mar se ve en cada dirección (0 a 1): solo al poniente */
function _e3Mar(Z,u){ const d=_e3Dif(u,0.25); return Z.mar&&d<0.17?Math.min(1,(0.17-d)/0.04):0; }
/* un cordón de cerros de 360°: nC columnas × nF filas, de la falda (cerca) a la cumbre (lejos) */
function _e3Cordon(plan,amb,tipo,nC,nF){
  const Z=_e3Zona(plan), L=_e3LuzPaisaje(amb), R=_e3Ruido(_e3Semilla(plan.ciudad||plan.casa)+(tipo==="andes"?0:77)), and=tipo==="andes";
  const r0=and?300:236, r1=and?345:292, P=new Float32Array((nC+1)*(nF+1)*3), sale=and?26:12;
  for(let c=0;c<=nC;c++){ const u=(c%nC)/nC; let h;
    if(and){ const d=_e3Dif(u,0.75), w=d<0.3?Math.pow(Math.cos(d/0.3*Math.PI/2),1.1):0, pico=Math.max(0,Math.min(1,(R.cresta(u,13,6,3)-0.3)/0.5)); h=84*Z.andes*Math.max(w*(0.34+0.72*Math.pow(pico,1.25)),0.17+0.16*Math.pow(pico,1.4));
      if(Z.volcan){ const v=60-Math.pow(_e3Dif(u,0.71)*2073*0.62,0.94); h=Math.max(h,v+R.suave(u,80,3,8)*2.2); } }
    else h=(4+44*Z.cerros*Math.pow(0.25+0.75*R.suave(u,Z.suelo==="arena"?8:12,5,71),1.25))*(1-_e3Mar(Z,u))-2*_e3Mar(Z,u);
    for(let f=0;f<=nF;f++){ const t=f/nF, a=u*Math.PI*2;
      /* los filos bajan de la cumbre a la falda, torciéndose: por eso el ruido se corre con la altura */
      const e=(R.cresta(u+0.011*t*Math.sin(u*Math.PI*34)+0.006*(R.suave(u,40,2,5+t*3)-0.5),and?74:46,4,2+t*1.9)-0.5)*Math.sin(Math.PI*Math.min(1,t*0.92+0.08)), r=r0+(r1-r0)*t-e*sale;
      const y=h*(and?Math.pow(t,1.12):Math.sin(t*Math.PI/2))+(f>0&&f<nF?e*h*0.2:0)-1.5, q=(c*(nF+1)+f)*3; P[q]=Math.sin(a)*r; P[q+1]=y; P[q+2]=Math.cos(a)*r;   /* igual que un cilindro de three: u = 0,75 es −x, detrás de la tribuna del frente */ } }
  const col=new Float32Array(P.length), idx=[], C=new THREE.Color(), lin=h=>{ C.set(h).convertSRGBToLinear(); return [C.r,C.g,C.b]; }, ks=k=>Math.pow(k,2.2);
  const roca=lin(L.roca), roca2=lin(L.roca2), nieve=lin(L.nieve), bruma=lin(L.bruma), tie={verde:["#4c6a3b","#2d4a26"],seco:["#a08d62","#6f6e42"],arena:["#c29b69","#93704a"]}[Z.suelo].map(h=>lin(h).map((v,i)=>v*ks(L.k)*ks(L.tinte[i])));
  const ls=Math.hypot(L.sol[0],L.sol[1],L.sol[2]), at=(c,f)=>{ c=((c%nC)+nC)%nC; f=Math.max(0,Math.min(nF,f)); const q=(c*(nF+1)+f)*3; return [P[q],P[q+1],P[q+2]]; };
  for(let c=0;c<=nC;c++) for(let f=0;f<=nF;f++){ const q=(c*(nF+1)+f)*3, u=(c%nC)/nC, t=f/nF, n=_e3Cruz(_e3Resta(at(c+1,f),at(c-1,f)),_e3Resta(at(c,f+1),at(c,f-1))), ln=Math.hypot(n[0],n[1],n[2])||1, sg=n[1]<0?-1:1;
    const luz=Math.max(0,(n[0]*L.sol[0]+n[1]*L.sol[1]+n[2]*L.sol[2])*sg/ln/ls), empina=Math.abs(n[1])/ln, g=R.n2(u*nC*0.35,t*9,Math.round(nC*0.35)), k=0.34+1.05*luz; let v;
    if(and){ const nv=Z.nieve?Math.max(0,Math.min(1,(P[q+1]/78/Math.max(0.3,Z.andes)-(0.94-0.62*Z.nieve*plan.nieve)+(g-0.5)*0.2+(empina-0.5)*0.5)*7)):0; v=[0,1,2].map(e=>((roca[e]*(1-g*0.6)+roca2[e]*g*0.6)*k)*(1-nv)+nieve[e]*(0.5+0.62*luz)*nv); }
    else { const m=R.n2(u*nC*0.8,t*22,Math.round(nC*0.8)), p=Z.suelo==="verde"?(m>0.4?1:0.4):(m>0.62?0.9:0.1); v=[0,1,2].map(e=>(tie[0][e]*(1-p)+tie[1][e]*p)*k*1.15); }
    const br=and?0.12+0.6*Math.pow(1-t,1.7):0.16+0.2*(1-t); for(let e=0;e<3;e++) col[q+e]=v[e]+(bruma[e]-v[e])*br; }
  for(let c=0;c<nC;c++) for(let f=0;f<nF;f++){ const a=c*(nF+1)+f, b=(c+1)*(nF+1)+f; idx.push(a,b,b+1,a,b+1,a+1); }
  const geo=new THREE.BufferGeometry(); geo.setAttribute("position",new THREE.BufferAttribute(P,3)); geo.setAttribute("color",new THREE.BufferAttribute(col,3)); geo.setIndex(idx);
  return new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,fog:false}));
}
function _e3TexNubes(plan,amb){
  const W=2048, H=256, c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d"), rnd=_e3Rnd(_e3Semilla(plan.casa+"n")), kk=amb==="tarde"?"255,206,176":"255,255,255";
  for(let k=0;k<22;k++){ const cx=rnd()*W, cy=H*(0.12+rnd()*0.7), rx=40+rnd()*110, ry=3+rnd()*9; for(let q=0;q<7;q++) [-W,0,W].forEach(dx=>{ const g=x.createRadialGradient(0,0,0,0,0,1); g.addColorStop(0,"rgba("+kk+",.26)"); g.addColorStop(1,"rgba("+kk+",0)"); x.save(); x.translate(cx+dx+(q-3)*rx*0.24,cy+Math.sin(q*2+k)*ry*0.6); x.scale(rx*(0.35+((q*37)%10)/16),ry*(0.6+((q*53)%10)/10)); x.fillStyle=g; x.fillRect(-1,-1,2,2); x.restore(); }); }
  return c;
}
/* lo que está al pie de los cerros: mar, casas en las lomas, edificios y árboles */
function _e3TexHorizonte(plan,amb,px){
  const W=px, H=Math.round(px/16), c=document.createElement("canvas"); c.width=W; c.height=H; const x=c.getContext("2d"), rnd=_e3Rnd(_e3Semilla(plan.ciudad||plan.casa)+5), Z=_e3Zona(plan), L=_e3LuzPaisaje(amb), noche=amb==="noche", S=W/4096*1.25;
  const rgb=h=>{ const n=parseInt(h.slice(1),16); return [(n>>16)&255,(n>>8)&255,n&255]; }, osc=(h,f)=>"rgb("+rgb(h).map((k,i)=>Math.min(255,Math.round(k*(f||1)*L.k*L.tinte[i]))).join(",")+")";
  if(Z.mar){ const yM=H*0.9, g=x.createLinearGradient(0,yM,0,H); g.addColorStop(0,osc("#8fbdd6")); g.addColorStop(1,osc("#2b6a92")); x.fillStyle=g;
    for(let i=0;i<W;i++){ const m=_e3Mar(Z,i/W); if(m>0){ x.globalAlpha=m; x.fillRect(i,yM,1,H-yM); } } x.globalAlpha=1; x.fillStyle="rgba(255,255,255,"+(noche?0.1:0.4)+")"; for(let k=0;k<W/12;k++){ const u=0.09+rnd()*0.32; if(_e3Mar(Z,u)>0.6) x.fillRect(u*W,yM+rnd()*(H-yM),2+rnd()*7,1); } }
  const casas=["#d9694a","#e8c15a","#5fa3c4","#e9e4d6","#7fb27a","#c9807a","#d8d2c0"];
  if(Z.casas) for(let k=0;k<W*0.42;k++){ const u=rnd(); if(_e3Mar(Z,u)>0.2) continue; const i=u*W, y=H*(0.97-Math.pow(rnd(),1.4)*0.62*Z.cerros*1.7), w=(4+rnd()*5)*S, h=(4+rnd()*4)*S; x.fillStyle=osc(casas[(rnd()*7)|0],0.95); x.fillRect(i,y,w,h); x.fillStyle=osc("#7a3f30",0.8); x.fillRect(i-0.5,y-1.3*S,w+1,1.6*S); if(noche&&rnd()<0.5){ x.fillStyle="#ffd98a"; x.fillRect(i+w*0.4,y+h*0.4,1.6*S,1.6*S); } }
  const grupos=[]; for(let k=0;k<9;k++) grupos.push(rnd());
  for(let k=0,nE=Math.round(W/8*Z.ciudad);k<nE;k++){ const u=rnd()<0.6?(grupos[(rnd()*9)|0]+(rnd()-0.5)*0.05+1)%1:rnd(); if(_e3Mar(Z,u)>0.3) continue; const i=u*W, alto=(rnd()<0.26?34+rnd()*48:8+rnd()*16)*S*(0.55+0.6*Z.ciudad), w=(7+rnd()*11)*S, y=H-alto-2*S;
    x.fillStyle=osc(["#c9c4ba","#b7bcc2","#d8d3c8","#a9a59c","#c4a98e"][(rnd()*5)|0],noche?1.5:0.98); x.fillRect(i,y,w,alto+3*S); x.fillStyle="rgba(0,0,0,.22)"; x.fillRect(i+w*0.68,y,w*0.32,alto+3*S);
    for(let q=0;q<alto/(3.4*S)-1;q++) for(let v=0;v<w/(3*S)-1;v++){ const luz=noche?rnd()<0.42:(amb==="tarde"&&rnd()<0.2); if(!luz&&S<0.7) continue; x.fillStyle=luz?(rnd()<0.8?"#ffdc92":"#e6f0ff"):"rgba(30,44,60,.45)"; x.fillRect(i+(1+v*3)*S,y+(1.4+q*3.4)*S,1.6*S,1.7*S); } }
  const nT=Math.round(W/3.2*Z.arboles), alamo=/valle|aconcagua|andes/.test(plan.paisaje)?0.3:0.06;
  for(let k=0;k<nT;k++){ const u=rnd(); if(_e3Mar(Z,u)>0.4) continue; const al=rnd()<alamo, h=(al?18+rnd()*15:6+rnd()*11)*S, w=(al?2.4:4.4+rnd()*4)*S; x.fillStyle=osc(Z.suelo==="verde"?"#2f4f28":"#46552f",0.75+rnd()*0.5); x.beginPath(); x.ellipse(u*W,H-h*0.55,w,h*0.6,0,0,Math.PI*2); x.fill(); x.fillStyle="rgba(255,255,220,.07)"; x.beginPath(); x.ellipse(u*W-w*0.25,H-h*0.75,w*0.5,h*0.3,0,0,Math.PI*2); x.fill(); }
  if(noche) for(let k=0;k<W*0.35*Z.ciudad;k++){ x.fillStyle=rnd()<0.8?"rgba(255,206,140,.9)":"rgba(220,235,255,.85)"; x.fillRect(rnd()*W,H-(1+rnd()*12)*S,1.3,1.3); }
  return c;
}
function _e3TexMarcador(){ const c=document.createElement("canvas"); c.width=512; c.height=160; return c; }
function _e3PintarMarcador(S,a,b,ga,gb,min,nombre){
  const x=S.ctx, c=S.canvas; x.fillStyle="#06080b"; x.fillRect(0,0,c.width,c.height);
  x.strokeStyle="#3b4250"; x.lineWidth=6; x.strokeRect(3,3,c.width-6,c.height-6);
  /* 7.9154 · arriba, el nombre del estadio (como el marcador del Monumental) */
  x.fillStyle="#1a1f27"; x.fillRect(6,6,c.width-12,30); x.textBaseline="middle"; x.textAlign="center"; x.fillStyle="#e9edf1"; x.font="bold 19px Arial, sans-serif"; x.fillText(String(nombre||"").toUpperCase().slice(0,44),c.width/2,22,c.width-30);
  x.font="bold 30px monospace"; x.fillStyle="#f4f6f8";
  x.textAlign="left"; x.fillText(a,18,58); x.textAlign="right"; x.fillText(b,c.width-18,58);
  x.textAlign="center"; x.font="bold 68px monospace"; x.fillStyle="#ffb21a"; x.fillText(ga+" - "+gb,c.width/2,104);
  x.font="bold 24px monospace"; x.fillStyle="#7fe08a"; x.fillText(min,c.width/2,146);
}

/* ---------- las piezas ---------- */
/* una tribuna (una o dos bandejas) con su muro, sus tapas, la gente, el muro de atrás y los vomitorios */
function _e3Grada(M,plan,id,info){
  const L=plan.lados[id], F=_e3Marco(id,_e3Dist(id)), h0=E3D.muro, a=L.largo/2, K=M.col;
  const caja=(cu,cy,cv,sx,sy,sz,col,ar,ab)=>_e3Caja(M.cem,(x,y,z)=>F(cu+x,cy+y,cv+z),sx,sy,sz,col,ar,ab);
  const tr=[];
  if(L.doble){ const r1=Math.ceil(L.filas*0.55), y1=h0+r1*E3D.alza, v1=r1*E3D.fila;
    tr.push({v0:0,y0:h0,filas:r1,alza:E3D.alza,f0:0}); tr.push({v0:v1-2.5,y0:y1+3.6,filas:L.filas-r1,alza:0.5,banda:y1+0.3,f0:r1}); }
  else tr.push({v0:0,y0:h0,filas:L.filas,alza:E3D.alza,f0:0});
  tr.forEach(t=>{ t.v1=t.v0+t.filas*E3D.fila; t.y1=t.y0+t.filas*t.alza; });
  const fin=tr[tr.length-1], V=fin.v1, Y=fin.y1, pub=M.pubDe[id];
  caja(0,h0/2,-0.15,L.largo,h0,0.3,K.muro);
  tr.forEach(t=>{
    const w0=t.f0/L.filas, w1=(t.f0+t.filas)/L.filas;   /* 7.9154 · la textura es la tribuna entera: cada bandeja toma sus filas */
    _e3Quad(pub.m,F(-a,t.y0+0.3,t.v0+0.1),F(a,t.y0+0.3,t.v0+0.1),F(a,t.y1+0.3,t.v1-0.1),F(-a,t.y1+0.3,t.v1-0.1),[1,1,1],_e3Dir(F,0,1,-0.5),[[0,w0],[1,w0],[1,w1],[0,w1]]);
    [-1,1].forEach(sg=>{ const Q=(y,v)=>F(sg*a,y,v);
      _e3Quad(M.cem,Q(0,t.v0-0.3),Q(t.y0+0.3,t.v0-0.3),Q(t.y1+1.2,t.v1+0.4),Q(0,t.v1+0.4),K.tapa,_e3Dir(F,sg,0,0)); });
    if(t.banda!=null){
      caja(0,(t.banda+t.y0)/2,t.v0-0.2,L.largo,t.y0-t.banda,0.4,K.vidrio);
      _e3Quad(M.cem,F(-a,t.banda,t.v0),F(a,t.banda,t.v0),F(a,t.y1-0.5,t.v1),F(-a,t.y1-0.5,t.v1),K.cem,_e3Dir(F,0,-1,0));   /* el cielo bajo la bandeja */
    }
    /* vomitorios: el túnel por donde entra la gente, cada 16 m a media altura */
    if(t.filas>=12) for(let u=-a+8;u<a-4;u+=16){ const f0=Math.floor(t.filas*0.45), va=t.v0+f0*E3D.fila, vb=va+2.4, ya=t.y0+f0*t.alza+0.36, yb=ya+3*t.alza;
      _e3Quad(M.cem,F(u-1.1,ya,va),F(u+1.1,ya,va),F(u+1.1,yb,vb),F(u-1.1,yb,vb),K.vom,_e3Dir(F,0,1,-0.5));
      [-1.25,1.25].forEach(du=>caja(u+du,ya+0.3,va+1.1,0.25,0.75,2.4,K.tapa)); }
  });
  caja(0,(Y+1.2)/2,V+0.2,L.largo,Y+1.2,0.4,K.cem);
  for(let u=-a+4;u<=a-4;u+=8) caja(u,(Y+1.2)/2,V+0.65,0.8,Y+1.2,0.5,K.muro);   /* pilares por fuera */
  /* 7.9154 · la baranda de adelante y la de arriba (tubo claro), y los letreros sobre la tribuna del frente (como en el Monumental) */
  _e3Caja(M.cem,(x,y,z)=>F(x,h0+0.62+y,-0.12+z),L.largo,0.07,0.07,K.baranda); for(let u=-a;u<=a+0.01;u+=4) caja(u,h0+0.3,-0.12,0.06,0.62,0.06,K.baranda);
  _e3Caja(M.cem,(x,y,z)=>F(x,Y+1.95+y,V+0.2+z),L.largo,0.08,0.08,K.baranda); for(let u=-a;u<=a+0.01;u+=4) caja(u,Y+1.55,V+0.2,0.07,0.8,0.07,K.baranda);
  /* los palcos: la franja blanca y baja arriba de la tribuna, con su ventanal (en la foto del Monumental se ve entera) */
  const pal=plan.ficha.pal&&plan.ficha.pal[id]; if(pal){ const w=L.largo*pal; caja(0,Y+2.5,V+1.6,w,2.6,3.2,K.palco,K.techoArriba); caja(0,Y+2.6,V-0.02,w-0.6,1.1,0.08,K.vidrio); caja(0,Y+4,V+1.2,w+1.2,0.24,4.4,K.palco,K.palco); }
  if(plan.ficha.aro&&id==="and") for(let u=-a+9;u<a*0.2;u+=19){ const n=_e3Dir(F,0,0,-1), ln=Math.hypot(n[0],n[2]), w=14; _e3Vertical(M.cartel.m,F(u,Y+2.5,V+0.05),[n[0]/ln,0,n[2]/ln],w,1.7,[1,1,1],[[0,0],[w/16,0],[w/16,1],[0,1]]); caja(u,Y+2.4,V+0.3,w+0.3,2,0.18,K.marco); }
  info.gradas++;
  return {F:F,V:V,Y:Y,a:a,tr:tr};
}
/* techo en voladizo: plancha, frontis blanco, vigas y pilares que bajan al suelo (antes flotaba) */
function _e3Techo(M,plan,id,g,info){
  const kL=plan.lados[id].techoLargo||1, L={largo:plan.lados[id].largo*kL}, F=g.F, a=g.a*kL, V=g.V, Y=g.Y, K=M.col, chico=plan.tamano==="chico";   /* 7.9154 · techo corto: cubre solo el centro */
  const vF=chico?Math.max(1,V*0.05):Math.max(1.5,V*0.12), yF=Y+(chico?3.4:6.2), vB=V+0.6, yB=Y+(chico?2.9:4.4);
  const ang=Math.atan2(yB-yF,vB-vF), co=Math.cos(ang), si=Math.sin(ang), vm=(vF+vB)/2, ym=(yF+yB)/2, lt=Math.hypot(vB-vF,yB-yF);
  const inc=(cu,cv,cy,sx,sy,sz,col,ar,ab)=>_e3Caja(M.cem,(x,y,z)=>F(cu+x,cy+z*si+y*co,cv+z*co-y*si),sx,sy,sz,col,ar,ab);
  const caja=(cu,cy,cv,sx,sy,sz,col)=>_e3Caja(M.cem,(x,y,z)=>F(cu+x,cy+y,cv+z),sx,sy,sz,col);
  inc(0,vm,ym,L.largo+1,0.35,lt+0.6,K.techoLado,K.techoArriba,K.techoAbajo);
  inc(0,vF-0.15,yF-0.55,L.largo+1.2,1.5,0.3,K.fascia);
  const n=Math.max(2,Math.round(L.largo/(chico?7:10))), paso=L.largo/n;
  for(let k=0;k<=n;k++){ const u=-a+k*paso;
    inc(u,vm,ym-0.72,0.35,1.1,lt,K.acero);
    caja(u,yB/2,vB+0.25,0.7,yB,0.7,K.acero); info.pilares++;
    if(chico&&k>0&&k<n){ const vp=V*0.38, ys=E3D.muro+vp/E3D.fila*E3D.alza, yr=yF+(yB-yF)*((vp-vF)/(vB-vF));
      caja(u,(ys+yr)/2,vp,0.3,yr-ys,0.3,K.acero); info.pilares++; }   /* la marquesina antigua: pilares en la tribuna */
    if(!chico){ /* el mástil sobre el pilar y el tensor que sostiene la punta del voladizo */
      caja(u,yB+2.2,vB+0.25,0.4,4.4,0.4,K.acero);
      _e3Barra(M.cem,F(u,yB+4.2,vB+0.25),F(u,yF+0.1,vF+(vB-vF)*0.3),0.16,K.acero); }
  }
  /* luces bajo el frontis (estadios grandes). La de la principal no: la cámara de la tele está justo ahí y salían flotando */
  if(id!=="pac") if(plan.tamano==="grande"||plan.tamano==="olla") for(let u=-a+3;u<=a-3;u+=6){
    const c0=F(u,yF-1.4,vF+0.2), dirP=_e3Dir(F,0,-0.9,-1);
    M.focosTecho.push([c0,dirP]); }
  info.techos++;
  return yF;
}
/* esquinas de la olla: cuartos de anillo que cierran el estadio (sin esto, cuatro tribunas sueltas) */
function _e3Esquinas(M,plan,info){
  const La=plan.lados.and, Lo=plan.lados.oes; if(!La.tipo||!Lo.tipo) return;
  const filas=Math.min(La.filas,Lo.filas), V=filas*E3D.fila, Y=E3D.muro+filas*E3D.alza, r0=E3D.esq, cx=E3_LAT-r0, cz=E3_FON-r0, K=M.col, pub=M.pubDe.esq||M.pubDe.and;
  const seg=8, an=8;
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>{ const sx=s[0], sz=s[1];
    const P=(th,r,y)=>[sx*(cx+Math.cos(th)*r),y,sz*(cz+Math.sin(th)*r)];
    for(let i=0;i<seg;i++){ const t0=i/seg*Math.PI/2, t1=(i+1)/seg*Math.PI/2, tm=(t0+t1)/2, adentro=[-sx*Math.cos(tm),0,-sz*Math.sin(tm)];
      for(let k=0;k<an;k++){ const v0=k/an*V, v1=(k+1)/an*V, ra=r0+v0, rb=r0+v1, ya=E3D.muro+0.3+v0/E3D.fila*E3D.alza, yb=E3D.muro+0.3+v1/E3D.fila*E3D.alza;
        const rm=(ra+rb)/2, u0=t0*rm/(pub.nA*0.5), u1=t1*rm/(pub.nA*0.5), w0=v0/E3D.fila/pub.filas, w1=v1/E3D.fila/pub.filas;
        _e3Quad(pub.m,P(t0,ra,ya),P(t1,ra,ya),P(t1,rb,yb),P(t0,rb,yb),[1,1,1],[adentro[0],2,adentro[2]],[[u0,w0],[u1,w0],[u1,w1],[u0,w1]]); }
      _e3Quad(M.cem,P(t0,r0-0.3,0),P(t1,r0-0.3,0),P(t1,r0-0.3,E3D.muro+0.3),P(t0,r0-0.3,E3D.muro+0.3),K.muro,adentro);
      _e3Quad(M.cem,P(t0,r0+V+0.1,Y+0.3),P(t1,r0+V+0.1,Y+0.3),P(t1,r0+V+0.1,Y+1.2),P(t0,r0+V+0.1,Y+1.2),K.cem,adentro);
      _e3Quad(M.cem,P(t0,r0+V+0.5,0),P(t1,r0+V+0.5,0),P(t1,r0+V+0.5,Y+1.2),P(t0,r0+V+0.5,Y+1.2),K.cem,[-adentro[0],0,-adentro[2]]);
      _e3Quad(M.cem,P(t0,r0+V+0.1,Y+1.2),P(t1,r0+V+0.1,Y+1.2),P(t1,r0+V+0.5,Y+1.2),P(t0,r0+V+0.5,Y+1.2),K.tapa,[0,1,0]);
    }
  });
  info.esquinas=4;
}
/* el talud de los estadios chicos: pasto en pendiente, la pandereta y los álamos */
function _e3Talud(M,plan,id){
  const F=_e3Marco(id,_e3Dist(id)), a=E3D_LARGO[plan.tamano][id]/2+10, K=M.col;
  _e3Quad(M.cem,F(-a,0,0.4),F(a,0,0.4),F(a,2.6,9),F(-a,2.6,9),K.talud,_e3Dir(F,0,1,-0.3));
  _e3Quad(M.cem,F(-a,2.6,9),F(a,2.6,9),F(a,2.6,14),F(-a,2.6,14),K.talud,[0,1,0]);
  [-1,1].forEach(sg=>_e3Quad(M.cem,F(sg*a,0,0.4),F(sg*a,2.6,9),F(sg*a,2.6,14),F(sg*a,0,14),K.talud,_e3Dir(F,sg,0,0)));
  _e3Caja(M.cem,(x,y,z)=>F(x,1.6+y,14.3+z),2*a,3.2,0.4,_e3Col("#6b675f"));
  for(let u=-a+3;u<a;u+=6.5){ const cx=u+((u*13)%3), h=13+Math.abs((u*7)%5), base=F(cx,0,17.5);
    _e3CajaM(M.cem,base[0],base[1]+1.5,base[2],0.5,3,0.5,K.tronco);
    const ap=[base[0],base[1]+h,base[2]], r=1.5;
    for(let k=0;k<6;k++){ const a0=k/6*Math.PI*2, a1=(k+1)/6*Math.PI*2, y0=base[1]+2.4;
      const A=[base[0]+Math.cos(a0)*r,y0,base[2]+Math.sin(a0)*r], B=[base[0]+Math.cos(a1)*r,y0,base[2]+Math.sin(a1)*r];
      _e3Quad(M.cem,A,B,ap,ap,K.alamo,[Math.cos((a0+a1)/2),0.3,Math.sin((a0+a1)/2)]); } }
  _e3Reja(M,F,-a+10,a-10,-0.3,0,2.6);
}
/* la reja: malla de alambre + postes + pasamanos */
function _e3Reja(M,F,u0,u1,v,y0,alto){
  const L=u1-u0, K=M.col;
  _e3Quad(M.reja.m,F(u0,y0,v),F(u1,y0,v),F(u1,y0+alto,v),F(u0,y0+alto,v),[1,1,1],_e3Dir(F,0,0,-1),[[0,0],[L/1.2,0],[L/1.2,alto/1.2],[0,alto/1.2]]);
  for(let u=u0;u<=u1+0.01;u+=3) _e3Caja(M.cem,(x,y,z)=>F(u+x,y0+alto/2+y,v+z),0.09,alto,0.09,K.acero);
  _e3Caja(M.cem,(x,y,z)=>F((u0+u1)/2+x,y0+alto+y,v+z),L,0.08,0.08,K.acero);
}
/* torres de reticulado (o postes en los chicos) con sus focos y su brillo */
function _e3Luces(M,plan,G,info){
  const t=plan.tamano, K=M.col, maxY=Math.max(8,...Object.keys(G).map(id=>G[id].Y+(G[id].techo||0)));
  const pos=[];
  if(t==="chico"){
    [-1,1].forEach(s=>{ const id=s>0?"pac":"and", g=G[id], x=s*(E3_LAT+(g?g.V+3:2.5));
      [-30,0,30].forEach(z=>pos.push({x:x,z:z,h:Math.max(20,maxY+12),w:3.4,hh:2.2,nx:3,ny:2,base:0.45})); });
  } else if(plan.olla){
    const Vm=G.and?G.and.V:20, d=E3D.esq+Vm+8;
    /* 7.9154 · en el Monumental las torres van detrás de las tribunas largas, dos por lado (se ven sobre la del frente) */
    if(plan.ficha.aro&&plan.casa==="CC") [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>pos.push({x:s[0]*(E3_LAT+Vm+7),z:s[1]*31,h:Math.max(44,maxY+22),w:7.4,hh:5.4,nx:6,ny:4,base:1.5}));
    else
    [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>pos.push({x:s[0]*(E3_LAT-E3D.esq+d*0.7071),z:s[1]*(E3_FON-E3D.esq+d*0.7071),h:Math.max(44,maxY+20),w:8,hh:5.2,nx:6,ny:4,base:1.7}));
  } else {
    [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(s=>pos.push({x:s[0]*(E3_LAT+4.5),z:s[1]*(E3_FON+4.5),h:Math.max(t==="grande"?40:32,maxY+16),w:t==="grande"?7.5:6,hh:t==="grande"?5:4,nx:t==="grande"?6:5,ny:4,base:t==="grande"?1.6:1.3}));
  }
  pos.forEach(q=>{
    /* el cuerpo: tronco de pirámide con reticulado (4 caras) */
    const b=q.base, tp=b*0.55, H=q.h;
    for(let k=0;k<4;k++){ const a0=k*Math.PI/2+Math.PI/4, a1=a0+Math.PI/2, c0=[Math.cos(a0),Math.sin(a0)], c1=[Math.cos(a1),Math.sin(a1)];
      const A=[q.x+c0[0]*b,0,q.z+c0[1]*b], B=[q.x+c1[0]*b,0,q.z+c1[1]*b], C=[q.x+c1[0]*tp,H,q.z+c1[1]*tp], D=[q.x+c0[0]*tp,H,q.z+c0[1]*tp];
      _e3Quad(M.reti.m,A,B,C,D,[1,1,1],[Math.cos((a0+a1)/2),0,Math.sin((a0+a1)/2)],[[0,0],[1,0],[1,H/3],[0,H/3]]); }
    /* la cabeza: mira al pasto, marco de acero y la grilla de focos */
    const cab=[q.x,H+q.hh/2,q.z], obj=[q.x*0.2,0,q.z*0.3], d=_e3Resta(obj,cab), ld=Math.hypot(d[0],d[1],d[2]), f=[d[0]/ld,d[1]/ld,d[2]/ld];
    const r0=_e3Cruz(f,[0,1,0]), lr=Math.hypot(r0[0],r0[1],r0[2]), r=[r0[0]/lr,r0[1]/lr,r0[2]/lr], u=_e3Cruz(r,f);
    const pt=(a,b2,c)=>[cab[0]+r[0]*a+u[0]*b2+f[0]*c,cab[1]+r[1]*a+u[1]*b2+f[1]*c,cab[2]+r[2]*a+u[2]*b2+f[2]*c];
    _e3Caja(M.cem,pt,q.w+0.5,q.hh+0.5,0.6,K.acero);
    _e3Quad(M.foco.m,pt(-q.w/2,-q.hh/2,0.32),pt(q.w/2,-q.hh/2,0.32),pt(q.w/2,q.hh/2,0.32),pt(-q.w/2,q.hh/2,0.32),[1,1,1],f,
      [[0,0],[q.nx/6,0],[q.nx/6,q.ny/4],[0,q.ny/4]]);
    const pb=pt(0,0,1.2); M.brillos.push(pb[0],pb[1],pb[2]);
    info.torres++; info.focos+=q.nx*q.ny;
  });
  /* focos bajo los techos de los estadios grandes */
  M.focosTecho.forEach(fq=>{ const c=fq[0], d=fq[1], ld=Math.hypot(d[0],d[1],d[2]), f=[d[0]/ld,d[1]/ld,d[2]/ld];
    const r0=_e3Cruz(f,[0,1,0]), lr=Math.hypot(r0[0],r0[1],r0[2])||1, r=[r0[0]/lr,r0[1]/lr,r0[2]/lr], u=_e3Cruz(r,f);
    const pt=(a,b)=>[c[0]+r[0]*a+u[0]*b,c[1]+r[1]*a+u[1]*b,c[2]+r[2]*a+u[2]*b];
    _e3Quad(M.foco.m,pt(-0.9,-0.35),pt(0.9,-0.35),pt(0.9,0.35),pt(-0.9,0.35),[1,1,1],f,[[0,0],[2/6,0],[2/6,1/4],[0,1/4]]);
    M.brillosChicos.push(c[0]+f[0]*0.5,c[1]+f[1]*0.5,c[2]+f[2]*0.5); info.focos+=2; });
}
/* carteles alrededor de la cancha (la misma textura LED del balón parado) con su soporte */
function _e3Carteles(M){
  [[0,-56.5,112,"z"],[0,56.5,112,"z"],[-37.5,0,104,"x"],[37.5,0,104,"x"]].forEach(c=>{
    const n=c[3]==="z"?[0,0,-Math.sign(c[1])]:[-Math.sign(c[0]),0,0], uM=c[2]/14;
    _e3Vertical(M.cartel.m,[c[0],0.47,c[1]],n,c[2],0.9,[1,1,1],[[0,0],[uM,0],[uM,1],[0,1]]);
    const atras=c[3]==="z"?[0,0,0.12*Math.sign(c[1])]:[0.12*Math.sign(c[0]),0,0];
    _e3CajaM(M.cem,c[0]+atras[0],0.47,c[1]+atras[2],c[3]==="z"?c[2]:0.2,0.94,c[3]==="z"?0.2:c[2],M.col.marco);
  });
}
/* las bancas de suplentes, del lado de la tribuna principal: techo curvo de acrílico, fierros, butacas y los suplentes sentados */
function _e3Bancas(M,plan){
  const K=M.col, club=[_e3Col(plan.colores[0]),_e3Col(plan.coloresVisita[0])], acr=_e3Col("#a9c3d2"), piel=_e3Col("#b98260");
  [-9,9].forEach((z0,b)=>{ const L=8.4, col=club[b];
    _e3CajaM(M.cem,37.25,0.42,z0,0.1,0.84,L,col);
    [[37.2,0.84,37.02,1.55],[37.02,1.55,36.55,2.0],[36.55,2.0,35.75,2.14]].forEach(q=>{ _e3Quad(M.cem,[q[0],q[1],z0-L/2],[q[0],q[1],z0+L/2],[q[2],q[3],z0+L/2],[q[2],q[3],z0-L/2],acr,[1,0.6,0]); _e3Quad(M.cem,[q[0]-0.03,q[1]-0.03,z0-L/2],[q[0]-0.03,q[1]-0.03,z0+L/2],[q[2]-0.03,q[3]-0.03,z0+L/2],[q[2]-0.03,q[3]-0.03,z0-L/2],K.vidrio,[-1,-0.6,0]); });
    for(let k=0;k<=4;k++){ const z=z0-L/2+k*L/4; _e3Barra(M.cem,[37.22,0,z],[37.05,1.56,z],0.07,K.baranda); _e3Barra(M.cem,[37.05,1.56,z],[36.55,2.02,z],0.07,K.baranda); _e3Barra(M.cem,[36.55,2.02,z],[35.75,2.16,z],0.07,K.baranda); }
    for(let k=0;k<9;k++){ const z=z0-L/2+0.55+k*(L-1.1)/8; _e3CajaM(M.cem,36.75,0.45,z,0.5,0.1,0.55,K.acero); _e3CajaM(M.cem,37,0.75,z,0.1,0.6,0.55,K.acero);
      if(k===4||(k===7&&b)) continue; _e3CajaM(M.cem,36.8,0.82,z,0.26,0.62,0.42,col); _e3CajaM(M.cem,36.8,1.25,z,0.2,0.24,0.2,piel); _e3CajaM(M.cem,36.52,0.56,z,0.5,0.16,0.34,K.vom); } });
}
/* el suelo de afuera, el pasillo de cemento y, donde la hay, la pista atlética con sus carriles */
function _e3Suelo(M,plan){
  const K=M.col, y=-0.012, ix=37.9, iz=56.9, ox=E3_LAT+0.4, oz=E3_FON+0.4, Z=(typeof E3D_PAISAJE!=="undefined"&&E3D_PAISAJE[plan.paisaje])||{};
  const afuera=_e3Col({verde:"#33442b",seco:"#514c38",arena:"#8c7350"}[Z.suelo]||"#262d27"), piso=plan.pista?_e3Col("#8d3b2d"):(plan.ficha.borde?_e3Col(plan.ficha.borde):K.pista);
  _e3Quad(M.cem,[-450,-0.06,-450],[450,-0.06,-450],[450,-0.06,450],[-450,-0.06,450],afuera,[0,1,0]);
  _e3Quad(M.cem,[ix,y,-oz],[ox,y,-oz],[ox,y,oz],[ix,y,oz],piso,[0,1,0]);
  _e3Quad(M.cem,[-ox,y,-oz],[-ix,y,-oz],[-ix,y,oz],[-ox,y,oz],piso,[0,1,0]);
  _e3Quad(M.cem,[-ix,y,iz],[ix,y,iz],[ix,y,oz],[-ix,y,oz],piso,[0,1,0]);
  _e3Quad(M.cem,[-ix,y,-oz],[ix,y,-oz],[ix,y,-iz],[-ix,y,-iz],piso,[0,1,0]);
  if(plan.pista) [-1,1].forEach(s=>{ for(let k=0;k<7;k++){ const x=s*(38.6+k*1.22); _e3Quad(M.cem,[x-0.04,0.004,-iz],[x+0.04,0.004,-iz],[x+0.04,0.004,iz],[x-0.04,0.004,iz],[0.85,0.85,0.85],[0,1,0]); } });
}
/* 7.9154 · EL BARRIO: casas, edificios y árboles alrededor (se ven en la toma de entrada, en las repeticiones y por las
   esquinas abiertas de los estadios chicos). Siempre el mismo para el mismo estadio. */
function _e3Barrio(M,plan,G){
  const Z=(typeof E3D_PAISAJE!=="undefined"&&E3D_PAISAJE[plan.paisaje])||{ciudad:0.4,arboles:0.5}, rnd=_e3Rnd(_e3Semilla("barrio"+plan.casa)), K=M.col;
  const Vx=Math.max(8,G.and?G.and.V:0,G.pac?G.pac.V:0)+E3_LAT+16, Vz=Math.max(8,G.oes?G.oes.V:0,G.est?G.est.V:0)+E3_FON+16;
  const lugar=()=>{ for(let k=0;k<12;k++){ const a=rnd()*Math.PI*2, d=1+Math.pow(rnd(),0.8)*1.5, x=Math.cos(a)*Vx*1.15*d, z=Math.sin(a)*Vz*1.05*d; if(Math.abs(x)>Vx||Math.abs(z)>Vz) return [x,z]; } return null; };
  const luzV=_e3Col("#ffd88a"), muros=["#c9c1b2","#b9b3a8","#d6cfc0","#a88f78","#9fa7ad"].map(_e3Col), techos=["#7c4334","#5a5f66","#6d4a3c"].map(_e3Col);
  for(let i=0;i<Math.round(18+Z.ciudad*46);i++){ const p=lugar(); if(!p) continue; const alto=rnd()<Z.ciudad*0.22, h=alto?16+rnd()*26:3+rnd()*3.4, w=alto?10+rnd()*8:8+rnd()*9, l=alto?10+rnd()*8:8+rnd()*12;
    _e3CajaM(M.cem,p[0],h/2,p[1],w,h,l,muros[(rnd()*5)|0],alto?K.techoArriba:techos[(rnd()*3)|0]);
    /* un piso, una franja de ventanas (con las luces prendidas de noche) */
    for(let y=alto?2:1.4;y<h-1;y+=2.9){ const ven=plan.ambiente!=="dia"&&rnd()<0.6?luzV:K.vidrio; [[0,1],[0,-1],[1,0],[-1,0]].forEach(d=>{ const la=(d[0]?l:w)*0.42, cx=p[0]+d[0]*(w/2+0.04), cz=p[1]+d[1]*(l/2+0.04), ax=d[0]?0:la, az=d[0]?la:0;
      _e3Quad(M.cem,[cx-ax,y,cz-az],[cx+ax,y,cz+az],[cx+ax,y+1.1,cz+az],[cx-ax,y+1.1,cz-az],ven,[d[0],0,d[1]]); }); } }
  const hoja=[Z.suelo==="verde"?"#2f5126":"#49582f",Z.suelo==="verde"?"#3b6230":"#5a6638"].map(_e3Col);
  for(let i=0;i<Math.round(Z.arboles*70);i++){ const p=lugar(); if(!p) continue; const h=5+rnd()*7, r=1.8+rnd()*1.8, c=hoja[(rnd()*2)|0];
    _e3CajaM(M.cem,p[0],h*0.18,p[1],0.5,h*0.36,0.5,K.tronco);
    for(let k=0;k<5;k++){ const a0=k/5*Math.PI*2, a1=(k+1)/5*Math.PI*2, A=[p[0]+Math.cos(a0)*r,h*0.55,p[1]+Math.sin(a0)*r], B=[p[0]+Math.cos(a1)*r,h*0.55,p[1]+Math.sin(a1)*r], n=[Math.cos((a0+a1)/2),0.4,Math.sin((a0+a1)/2)];
      _e3Quad(M.cem,A,B,[p[0],h,p[1]],[p[0],h,p[1]],c,n); _e3Quad(M.cem,A,B,[p[0],h*0.26,p[1]],[p[0],h*0.26,p[1]],c,[n[0],-0.3,n[2]]); } }
}
/* el marcador: arriba de la tribuna del frente (la que se ve en la transmisión), hacia el arco sur, en sus patas */
function _e3Marcador(M,plan,G){
  const t=plan.tamano, w=t==="olla"||t==="grande"?15:(t==="mediano"?11:7), h=w*0.31, K=M.col, g=G.and;
  const F=g?g.F:_e3Marco("and",E3_LAT), uc=g?g.a*0.55:22, v=g?g.V+(plan.ficha.pal?4.2:0.9):3, yb=g?g.Y+(g.techo?g.techo+0.8:(plan.ficha.pal?5:1.6)):3.2;
  const n=_e3Dir(F,0,0,-1), ln=Math.hypot(n[0],n[1],n[2]), nn=[n[0]/ln,0,n[2]/ln];
  _e3Caja(M.cem,(x,y,z)=>F(uc+x,yb+h/2+y,v+0.35+z),w+0.8,h+0.8,0.5,K.marco);
  [-w/2+1,w/2-1].forEach(du=>_e3Caja(M.cem,(x,y,z)=>F(uc+du+x,yb/2+y,v+0.8+z),0.5,yb,0.5,K.acero));
  _e3Vertical(M.marc.m,F(uc,yb+h/2,v),nn,w,h,[1,1,1]);
}
/* la visita en su sector: un parche de su gente con butacas vacías a los lados */
function _e3Visita(M,plan,G){
  const v=plan.visita, g=v&&G[v.lado]; if(!g) return;
  const F=g.F, t=g.tr[0], w=v.ancho+4, u1=g.a-1, u0=u1-w, off=0.06;
  const vM=1;
  _e3Quad(M.visita.m,F(u0,t.y0+0.3+off,t.v0+0.1),F(u1,t.y0+0.3+off,t.v0+0.1),F(u1,t.y1+0.3+off,t.v1-0.1),F(u0,t.y1+0.3+off,t.v1-0.1),[1,1,1],_e3Dir(F,0,1,-0.5),[[0,0],[1,0],[1,vM],[0,vM]]);
  /* las rejas que la separan del resto */
  [u0,u1].forEach(u=>_e3Quad(M.reja.m,F(u,t.y0,t.v0),F(u,t.y0,t.v1),F(u,t.y1+2.6,t.v1),F(u,t.y0+2.6,t.v0),[1,1,1],_e3Dir(F,1,0,0),[[0,0],[t.v1/1.2,0],[t.v1/1.2,3],[0,3]]));
}
/* lienzos colgando de la reja de la galería de la barra */
function _e3Lienzos(M,plan,G,id){
  const g=G[id]; if(!g) return;
  const F=g.F, anchos=[9,6,11,7], y1=E3D.muro+2.5, y0=y1-1.6;
  let u=-g.a+6;
  anchos.forEach((w,k)=>{ if(u+w>g.a-6) return; const v0=k/4, v1=(k+1)/4;
    _e3Quad(M.lienzo.m,F(u,y0,-0.42),F(u+w,y0,-0.42),F(u+w,y1,-0.42),F(u,y1,-0.42),[1,1,1],_e3Dir(F,0,0,-1),[[0,1-v1],[1,1-v1],[1,1-v0],[0,1-v0]]);
    u+=w+3+((k*5)%4); });
}

/* ---------- armar el estadio entero ---------- */
function _e3Armar(est,plan){
  const perf=est.perfil, plano=!!perf.plano, alta=perf.tex>=2048, amb=E3D_AMB[plan.ambiente]||E3D_AMB.noche;
  E3_LAT=plan.pista?47:E3D.dLat; E3_FON=plan.pista?67:E3D.dFon;
  const R=plan.ficha||{}, M={cem:_e3Malla(), techoPac:_e3Malla(), aw:alta?9:(plano?3:6), pubDe:{}, pubs:{}, focosTecho:[], brillos:[], brillosChicos:[], col:{}};
  ["reti","foco","reja","lienzo","cartel","marc","visita"].forEach(k=>M[k]={m:_e3Malla()});
  Object.keys(E3D_COL).forEach(k=>M.col[k]=_e3Col(E3D_COL[k]));
  const info={gradas:0, techos:0, pilares:0, torres:0, focos:0, esquinas:0, llamadas:0, plan:plan};
  /* 7.9154 · la gente: una textura por tribuna, del largo y las filas de esa tribuna, con las butacas de ese estadio */
  M.col.baranda=_e3Col("#c4ccd4"); M.col.palco=_e3Col("#dfe4e8");
  const pubDe=(k,L,semi,extra)=>{ const nA=Math.max(16,Math.round(L.largo/0.5)); return {m:_e3Malla(), techo:L.techo&&(L.techoLargo||1)>=1, nA:nA, filas:L.filas, canvas:_e3TexPublico(Object.assign({tipo:L.galeria?"galeria":"tribuna", ocup:L.ocup, cols:plan.colores,
      asientos:R.s||(L.galeria?null:plan.colores), dibujo:R.p, escalera:R.e, nA:nA, filas:L.filas, aw:M.aw, semilla:_e3Semilla(plan.casa+semi), fase:(_e3Semilla(semi)%628)/100},extra||{}))}; };
  E3D_LADOS.forEach(id=>{ const L=plan.lados[id]; if(!L.tipo) return; M.pubDe[id]=M.pubs[id]=pubDe(id,L,id,R.l&&R.l[id]?{letras:R.l[id], espejo:id==="and"||id==="est"}:null); });
  if(plan.olla&&plan.lados.and.tipo&&plan.lados.oes.tipo){ const A=plan.lados.and, O=plan.lados.oes; M.pubDe.esq=M.pubs.esq=pubDe("esq",{largo:64,filas:Math.min(A.filas,O.filas),techo:false,galeria:false,ocup:(A.ocup+O.ocup)/2},"esq"); }
  const G={};
  E3D_LADOS.forEach(id=>{ const L=plan.lados[id];
    if(L.tipo){ G[id]=_e3Grada(M,plan,id,info); if(L.techo){ const cem0=M.cem; if(id==="pac") M.cem=M.techoPac; G[id].techo=_e3Techo(M,plan,id,G[id],info)-G[id].Y; M.cem=cem0; } }
    else _e3Talud(M,plan,id); });
  if(plan.olla) _e3Esquinas(M,plan,info);
  _e3Luces(M,plan,G,info);
  _e3Carteles(M); _e3Bancas(M,plan); _e3Suelo(M,plan); _e3Marcador(M,plan,G); if(!plano) _e3Barrio(M,plan,G);
  if(plan.visita) _e3Visita(M,plan,G);
  E3D_LADOS.forEach(id=>{ const L=plan.lados[id];
    if(L.tipo&&L.galeria&&!plano){ _e3Reja(M,G[id].F,-G[id].a,G[id].a,-0.3,E3D.muro,2.6); }
    if(L.cerrada&&G[id]) L._cerrada=true; });
  const barra=plan.lados.oes.tipo&&!plan.lados.oes.cerrada?"oes":(plan.lados.and.galeria&&!plan.lados.and.cerrada?"and":null);
  if(barra&&!plano) _e3Lienzos(M,plan,G,barra);
  /* a three.js */
  const grupo=new THREE.Group(); grupo.name="estadio3d";
  const malla=(m,mat,orden)=>{ if(!m.p.length){ mat.dispose(); return null; } const o=new THREE.Mesh(_e3Geo(m),mat); o.matrixAutoUpdate=false; o.updateMatrix(); if(orden!=null) o.renderOrder=orden; grupo.add(o); info.llamadas++; return o; };
  malla(M.cem,new THREE.MeshLambertMaterial({vertexColors:true}));
  const S={plan:plan, info:info, grupo:grupo, pubs:[], amb:plan.ambiente};
  S.techoPac=M.techoPac.p.length?malla(M.techoPac,new THREE.MeshLambertMaterial({vertexColors:true})):null;
  Object.keys(M.pubs).forEach(k=>{ const p=M.pubs[k], t=_e3Tex(p.canvas,k==="esq"); t.anisotropy=alta?8:2;
    const mat=new THREE.MeshLambertMaterial({map:t,color:p.techo?0xc4c4c4:0xffffff}); malla(p.m,mat); S.pubs.push(t); });
  if(plan.visita&&M.visita.m.p.length){ const gv=G[plan.visita.lado], c=_e3TexPublico({tipo:"galeria", ocup:plan.visita.ocup, cols:plan.coloresVisita, asientos:R.s, dibujo:R.p, escalera:R.e, nA:Math.round((plan.visita.ancho+4)/0.5), filas:gv?gv.tr[0].filas:16, aw:M.aw, semilla:_e3Semilla("v"+plan.visitaId), fase:1.3, vacioIzq:4, vacioDer:4});
    const t=_e3Tex(c,false); S.texVisita=t; malla(M.visita.m,new THREE.MeshLambertMaterial({map:t})); }
  const ret=_e3Tex(_e3TexReticula(),true); malla(M.reti.m,new THREE.MeshLambertMaterial({map:ret,alphaTest:0.5,side:THREE.DoubleSide,color:new THREE.Color(R.t||"#9aa2ae").convertSRGBToLinear()}));
  const focos=_e3Tex(_e3TexFocos(6,4),false); S.matFocos=new THREE.MeshBasicMaterial({map:focos,color:amb.focos?0xffffff:0x6a6a6a,fog:false}); malla(M.foco.m,S.matFocos);
  if(M.reja.m.p.length) malla(M.reja.m,new THREE.MeshLambertMaterial({map:_e3Tex(_e3TexReja(),true),alphaTest:0.45,side:THREE.DoubleSide,color:0xb8c0cc}));
  if(M.lienzo.m.p.length) malla(M.lienzo.m,new THREE.MeshLambertMaterial({map:_e3Tex(_e3TexLienzos(plan.colores),false),side:THREE.DoubleSide}));
  const ptex=(typeof _texPublicidad==="function")?_texPublicidad():null;
  if(ptex){ ptex.wrapS=THREE.RepeatWrapping; ptex.repeat.set(1,1); }
  malla(M.cartel.m,ptex?new THREE.MeshBasicMaterial({map:ptex}):new THREE.MeshBasicMaterial({color:0x123a7a}));
  const mc=_e3TexMarcador(); S.marcador={canvas:mc, ctx:mc.getContext("2d"), tex:_e3Tex(mc,false), txt:""};
  malla(M.marc.m,new THREE.MeshBasicMaterial({map:S.marcador.tex,fog:false}));
  /* el brillo de los focos: puntos que se suman a la luz (de noche y al atardecer) */
  if(!plano&&amb.focos){ const tb=_e3Tex(_e3TexBrillo(),false);
    [[M.brillos,plan.tamano==="chico"?13:30],[M.brillosChicos,7]].forEach(b=>{ if(!b[0].length) return;
      const geo=new THREE.BufferGeometry(); geo.setAttribute("position",new THREE.Float32BufferAttribute(b[0],3));
      const pts=new THREE.Points(geo,new THREE.PointsMaterial({map:tb,size:b[1]*(plan.ambiente==="tarde"?0.7:1),sizeAttenuation:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
      pts.renderOrder=5; grupo.add(pts); info.llamadas++; }); }
  /* el cielo (cúpula con degradé) y el horizonte de la ciudad: siguen a la cámara */
  if(!plano){
    const geo=new THREE.SphereGeometry(370,32,16), P=geo.attributes.position, col=new Float32Array(P.count*3), cs=amb.cielo.map(h=>new THREE.Color(h).convertSRGBToLinear()), C=new THREE.Color();
    for(let i=0;i<P.count;i++){ const e=Math.asin(Math.max(-1,Math.min(1,P.getY(i)/370)));
      if(e>0.5) C.copy(cs[1]).lerp(cs[0],Math.min(1,(e-0.5)/1.07)); else if(e>=0) C.copy(cs[2]).lerp(cs[1],e/0.5); else C.copy(cs[2]).lerp(cs[3],Math.min(1,-e/0.15));
      col[i*3]=C.r; col[i*3+1]=C.g; col[i*3+2]=C.b; }
    geo.setAttribute("color",new THREE.BufferAttribute(col,3));
    S.cielo=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false}));
    S.cielo.renderOrder=-10; grupo.add(S.cielo); info.llamadas++;
    if(amb.estrellas){ const n=420, sp=new Float32Array(n*3), rnd=_e3Rnd(_e3Semilla(plan.casa+"*"));
      for(let i=0;i<n;i++){ const az=rnd()*Math.PI*2, el=0.12+Math.pow(rnd(),0.7)*1.4; sp[i*3]=Math.cos(az)*Math.cos(el)*360; sp[i*3+1]=Math.sin(el)*360; sp[i*3+2]=Math.sin(az)*Math.cos(el)*360; }
      const g2=new THREE.BufferGeometry(); g2.setAttribute("position",new THREE.Float32BufferAttribute(sp,3));
      const st=new THREE.Points(g2,new THREE.PointsMaterial({color:0xdfe8ff,size:1.6,sizeAttenuation:false,transparent:true,opacity:0.75,fog:false,depthWrite:false}));
      st.renderOrder=-9; S.cielo.add(st); info.llamadas++; }
    /* 7.9154 · de atrás hacia adelante: nubes, cordillera, cerros cercanos y la ciudad con sus árboles */
    S.cerros=new THREE.Group(); grupo.add(S.cerros); const Zp=_e3Zona(plan);
    const anillo=(r,h,y,canvas,ord,rep)=>{ const t=_e3Tex(canvas,false); t.wrapS=THREE.RepeatWrapping; if(rep) t.repeat.x=rep; const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,64,1,true),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,side:THREE.BackSide})); m.position.y=y; m.renderOrder=ord; S.cerros.add(m); info.llamadas++; };
    if(!amb.estrellas) anillo(352,120,96,_e3TexNubes(plan,plan.ambiente),-9);
    if(Zp.andes||Zp.volcan){ const m=_e3Cordon(plan,plan.ambiente,"andes",alta?900:420,alta?16:9); m.renderOrder=-8; S.cerros.add(m); info.llamadas++; }
    { const m=_e3Cordon(plan,plan.ambiente,"cerros",alta?600:300,alta?9:6); m.renderOrder=-7; S.cerros.add(m); info.llamadas++; }
    anillo(230,230*Math.PI*2/16,230*Math.PI/16-2,_e3TexHorizonte(plan,plan.ambiente,alta?4096:2048),-6);
  }
  S.colorNiebla=new THREE.Color(amb.niebla).convertSRGBToLinear();
  return S;
}
function _e3Quitar(est){
  const S=est.estadio; if(!S) return; est.estadio=null;
  try{ est.scene.remove(S.grupo); S.grupo.traverse(o=>{ if(o.geometry) o.geometry.dispose(); const m=o.material; if(m){ if(m.map) m.map.dispose(); m.dispose(); } }); }catch(e){}
}
/* luz, niebla y cielo según la hora del partido */
function _e3Ambientar(est,S){
  const amb=E3D_AMB[S.amb]||E3D_AMB.noche, sc=est.scene;
  if(est.hemi){ est.hemi.color.setHex(amb.hemi[0]); est.hemi.groundColor.setHex(amb.hemi[1]); est.hemi.intensity=amb.hemi[2]; }
  if(est.sol){ est.sol.color.setHex(amb.sol[0]); est.sol.intensity=amb.sol[1]; est.sol.position.set(amb.sol[2][0],amb.sol[2][1],amb.sol[2][2]); }
  if(sc.fog){ sc.fog.color.copy(S.colorNiebla); sc.fog.near=160; sc.fog.far=420; }
  if(!est.perfil.plano) sc.background=S.colorNiebla.clone();
}
/* entrada: arma (o reusa) el estadio del partido. Devuelve false si no pudo (cancha3d.js usa el de antes) */
function c3dEstadioMontar(est,P){
  if(typeof THREE==="undefined"||!est||!est.scene) return false;
  const plan=c3dPlanEstadio(P), clave=plan.clave+"|"+est.calidad;
  if(est.estadio&&est.estadio.clave===clave){ est.estadio.plan=plan; return true; }
  const S=_e3Armar(est,plan); S.clave=clave;
  _e3Quitar(est);
  if(est.fondoPasto) est.fondoPasto.scale.set(75.7/170,113.7/140,1);   /* 7.9154 · el verde termina donde empieza la tribuna (salía un pasto flúor por fuera del estadio) */
  if(est.estadioViejo){ try{ est.scene.remove(est.estadioViejo); }catch(e){} est.estadioViejo=null; }
  est.scene.add(S.grupo); est.estadio=S;
  _e3Ambientar(est,S);
  S.ult=null; S.salto={casa:0,visita:0}; S.t=0;
  c3dEstadioCuadro(est,0);
  return true;
}
/* cada cuadro: el cielo sigue a la cámara, el marcador muestra lo que pasa y la hinchada salta con el gol (quieto en pausa) */
function c3dEstadioCuadro(est,dt){
  const S=est&&est.estadio; if(!S) return;
  const cam=est.camGL.position;
  if(S.cielo) S.cielo.position.copy(cam);
  /* 7.9154 · la cámara de la tele va arriba de la tribuna principal: en los estadios chicos su propio techo tapaba media cancha */
  if(S.techoPac) S.techoPac.visible=!!est.entrada||cam.x<E3_LAT-2;
  if(S.cerros) S.cerros.position.set(cam.x,Math.min(9,cam.y*0.35),cam.z);
  const P=est.P, gl=(P&&P.gl)||0, gv=(P&&P.gv)||0;
  if(S.ult&&dt>0){ if(gl>S.ult[0]) S.salto.casa=4.5; if(gv>S.ult[1]) S.salto.visita=4.5; }
  if(!S.ult||dt>0||!S.marcador.txt) S.ult=[gl,gv];
  S.t+=dt;
  const salta=(tex,k)=>{ if(!tex) return; const s=S.salto[k]; tex.offset.y=s>0?Math.abs(Math.sin(S.t*11))*0.012*Math.min(1,s):0; };
  if(dt>0){ S.salto.casa=Math.max(0,S.salto.casa-dt); S.salto.visita=Math.max(0,S.salto.visita-dt); }
  S.pubs.forEach(t=>salta(t,"casa")); salta(S.texVisita,"visita");
  _e3ActualizarMarcador(est,S);
}
function _e3Corto(id,resp){ const c=(typeof CLUB_POR_ID!=="undefined"&&id&&CLUB_POR_ID[id])||null; return String((c&&(c.c||c.n))||resp||"").toUpperCase().slice(0,12); }
function _e3ActualizarMarcador(est,S){
  const P=est.P, plan=S.plan, m=S.marcador; if(!m) return;
  const a=_e3Corto(plan.casa,plan.local?"LOCAL":(P&&P.part&&P.part.rivalNombre)), b=_e3Corto(plan.visitaId,plan.local?(P&&P.part&&P.part.rivalNombre):"VISITA");
  const ga=(P&&P.gl)||0, gb=(P&&P.gv)||0, min=P&&P.min!=null?Math.min(90,Math.floor(P.min))+"'":"";
  const txt=a+" "+ga+" - "+gb+" "+b+" "+min;
  if(txt===m.txt) return;
  m.txt=txt; m.ga=ga; m.gb=gb; m.a=a; m.b=b; _e3PintarMarcador(m,a,b,ga,gb,min,plan.nombre); m.tex.needsUpdate=true;
}
/* para el doctor y el laboratorio: qué se armó */
function c3dEstadioInforme(est){
  const S=est&&est.estadio; if(!S) return null;
  let tris=0; S.grupo.traverse(o=>{ if(o.isMesh&&o.geometry&&o.geometry.attributes.position) tris+=o.geometry.attributes.position.count/3; });
  return Object.assign({clave:S.clave, triangulos:Math.round(tris), marcador:S.marcador&&S.marcador.txt}, S.info);
}
