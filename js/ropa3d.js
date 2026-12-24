"use strict";
/* ============================================================
   FUTBOLINI · js/ropa3d.js (7.9167) — EL SASTRE: camiseta y short de verdad para los jugadores 3D
   El autor: «quiero unos modelos que se vean realistas como los juegos de PS2, o tipo Mundial 2014». El uniforme estaba PINTADO
   sobre un cuerpo de superhéroe (pecho de 40 cm, cintura de 27): se marcaban los pectorales y el short quedaba pegado.
   Eso es un maniquí. Acá se cose la ropa como piezas propias, abiertas abajo: un tubo para el cuerpo, dos mangas y dos piernas de short.
   · Cada anillo toma la medida del cuerpo a esa altura y le suma holgura; nunca se mete en la cintura: la tela cuelga del pecho.
   · Cada punto copia los huesos del pedazo de cuerpo que tiene más cerca, así que se dobla con él.
   · El cuerpo que queda tapado se saca de la malla: nada se asoma y se dibujan menos triángulos que antes.
   · El corte cambia con la época: en 1991 el short iba corto y la camiseta ancha; en 2006, largo y bolsudo; hoy, más entallado.
   Sirve para los dos modelos (realista y maniquí) y para la malla liviana. Se arma una vez por partido, al vuelo: sin archivos nuevos.
   Atributo «ropa» (x,y,z): x = 0 cuerpo · 1 torso · 2 manga · 3 short, y 0.5 más si es la vuelta de adentro; y = lado (1 afuera, 0 adentro); z = 0 abajo, 1 arriba.
   ============================================================ */
const ROPA_CORTE={
  /* hol = holgura del cuerpo · man = largo de la manga (m desde el hombro) · sho = alto del borde del short · bol = vuelo del short · lar = borde de la camiseta */
  "80":{hasta:1996,hol:0.028,man:0.165,sho:0.715,bol:0.030,lar:0.872}, "00":{hasta:2009,hol:0.036,man:0.200,sho:0.575,bol:0.044,lar:0.838}, hoy:{hasta:9999,hol:0.020,man:0.158,sho:0.625,bol:0.028,lar:0.868}
};
function ropaCorte(anio){ const a=anio||2026; return a<=ROPA_CORTE["80"].hasta?"80":(a<=ROPA_CORTE["00"].hasta?"00":"hoy"); }
/* las medidas del cuerpo salen de sus huesos en reposo, así sirve para cualquier modelo parado con los brazos en cruz */
function _ropaMedidas(D){
  const R=D.reposo, K=(typeof _m3dCortes==="function"&&_m3dCortes(D))||{}; if(!R||!R.neck_01||!R.pelvis||!R.upperarm_l||!R.thigh_l||!R.calf_l||!R.hand_l) return null;
  return {k:(R.neck_01.y-R.pelvis.y)/0.571, py:R.pelvis.y, ny:R.neck_01.y, nz:K.cuelloZ!=null?K.cuelloZ:R.neck_01.z, hx:Math.abs(R.upperarm_l.x), hy:R.upperarm_l.y, hz:R.upperarm_l.z, mx:Math.abs(R.hand_l.x), tx:Math.abs(R.thigh_l.x), ky:R.calf_l.y, tz:R.thigh_l.z};
}
/* alto pensado para el realista (pelvis 0.949, cuello 1.520) llevado a este cuerpo */
function _ropaY(M,y){ return y>=0.949?M.py+(y-0.949)*M.k:M.ky+(y-0.542)*(M.py-M.ky)/(0.949-0.542); }
function _ropaCaja(P,fn){ const c={x0:9,x1:-9,y0:9,y1:-9,z0:9,z1:-9,n:0}; for(let i=0;i<P.length;i+=3) if(fn(P[i],P[i+1],P[i+2])){ c.n++; if(P[i]<c.x0) c.x0=P[i]; if(P[i]>c.x1) c.x1=P[i]; if(P[i+1]<c.y0) c.y0=P[i+1]; if(P[i+1]>c.y1) c.y1=P[i+1]; if(P[i+2]<c.z0) c.z0=P[i+2]; if(P[i+2]>c.z1) c.z1=P[i+2]; } return c; }
/* un tubo: anillos de n puntos (el primero es el borde de abajo). La vuelta hacia adentro le da grosor al borde: se ve abierto de verdad */
function _ropaTubo(T,tipo,anillos,n,pto,invertir){
  const base=T.pos.length/3, m=anillos.length;
  anillos.forEach((a,r)=>{ for(let s=0;s<n;s++){ const p=pto(a,s/n*Math.PI*2); T.pos.push(p[0],p[1],p[2]); T.ropa.push(tipo+(a.dentro?0.5:0),0.5+0.5*Math.cos(s/n*Math.PI*2),a.v); T.zona.push(tipo<3?1:2); T.lado.push(a.lado||0); } });
  for(let r=0;r<m-1;r++) for(let s=0;s<n;s++){ const a=base+r*n+s, b=base+r*n+(s+1)%n, c=a+n, d=b+n; if(invertir) T.idx.push(a,c,b,b,c,d); else T.idx.push(a,b,c,b,d,c); }
}
function _ropaCoser(D,geo,corte,fina){
  const M=_ropaMedidas(D); if(!M) return null; const C=ROPA_CORTE[corte]||ROPA_CORTE.hoy, P=geo.attributes.position.array, Y=y=>_ropaY(M,y), T={pos:[],ropa:[],zona:[],lado:[],idx:[]}, k=M.k;
  const sup=(t,rx,zf,zb,zc,e)=>{ const c=Math.cos(t), s=Math.sin(t), q=2/e; return [Math.sign(c)*Math.pow(Math.abs(c),q)*rx, zc+Math.sign(s)*Math.pow(Math.abs(s),q)*(s>0?zf:zb)]; };
  /* ---------- el cuerpo de la camiseta ---------- */
  const banda=y=>_ropaCaja(P,(x,yy)=>Math.abs(yy-y)<0.024*k&&Math.abs(x)<M.hx*0.99), pecho=_ropaCaja(P,(x,yy)=>yy>Y(1.27)&&yy<Y(1.36)&&Math.abs(x)<M.hx*0.93), px=Math.min(pecho.x1,M.hx*0.93), zc=(pecho.z0+pecho.z1)/2;
  const alt=fina?[C.lar,0.90,0.95,1.01,1.08,1.16,1.24,1.32,1.39,1.445]:[C.lar,0.94,1.05,1.18,1.31,1.43], A=[];
  alt.forEach((y0,i)=>{ const y=Y(y0), b=banda(y), u=i/(alt.length-1), h=C.hol*(1.15-0.45*u), caida=0.93+0.05*u;   /* más suelta abajo */
    A.push({y:y,v:u*0.8,rx:Math.max(Math.min(b.x1,M.hx*0.93)+h*0.7,px*caida+h*0.45),zf:Math.max(b.z1-zc,(pecho.z1-zc)*0.9)+h*0.75,zb:Math.max(zc-b.z0,(zc-pecho.z0)*0.86)+h*0.8,e:2.5}); });
  /* los hombros: se cierran hacia el cuello siguiendo el trapecio */
  const cu=_ropaCaja(P,(x,yy)=>yy>M.ny+0.028*k&&yy<M.ny+0.062*k&&Math.abs(x)<0.11), rc=Math.max(0.058,Math.min(0.074,cu.n?cu.x1:0.066))+0.011, cz=cu.n?(cu.z0+cu.z1)/2:M.nz;
  const tope=x=>{ const c=_ropaCaja(P,(xx,yy)=>Math.abs(Math.abs(xx)-x)<0.022&&yy>M.hy-0.1&&yy<M.ny+0.05*k); return c.n?c.y1:M.hy+0.07; };
  [[0.90,2.5,0.86],[0.70,2.4,0.905],[0.50,2.3,0.94]].forEach(q=>{ const x=px*q[0]; A.push({y:Math.max(tope(x)+0.009,A[A.length-1].y+0.012),v:q[2],rx:x+0.006,zf:(pecho.z1-zc)*(0.45+0.42*q[0])+0.01,zb:(zc-pecho.z0)*(0.42+0.45*q[0])+0.012,e:q[1],lado:1}); });
  const ul=A[A.length-1]; A.push({y:ul.y+0.012,v:0.97,rx:rc+0.010,zf:rc+0.016+cz-zc,zb:rc+0.012-(cz-zc),e:2.1},{y:ul.y+0.030,v:1,rx:rc,zf:rc+0.004+cz-zc,zb:rc+0.004-(cz-zc),e:2},{y:ul.y-0.012,v:0.96,dentro:true,rx:rc-0.008,zf:rc-0.010+cz-zc,zb:rc-0.004-(cz-zc),e:2},{y:ul.y-0.026,v:0.96,dentro:true,rx:0.036,zf:0.036+cz-zc,zb:0.036-(cz-zc),e:2});   /* las dos últimas son el revés del cuello: sin ella se veía el estadio por el hueco */
  const vuelta=(a,sube)=>Object.assign({},a,{dentro:true,y:a.y+sube,rx:a.rx-0.012,zf:a.zf-0.012,zb:a.zb-0.012,v:0});
  A[0].rx+=0.008; A[0].zf+=0.014; A[0].zb+=0.010; A.unshift(vuelta(A[0],0.055)); const nt=fina?22:14;
  _ropaTubo(T,1,A,nt,(a,t)=>{ const q=sup(t,a.rx,a.zf,a.zb,zc,a.e), fr=Math.max(0,Math.sin(t)); return [q[0],a.y-(a.v>0.95?0.022*fr:0)+(a.v===0?0.010*Math.abs(Math.cos(t)):0),q[1]]; },true);   /* cuello un poco más bajo adelante; el borde sube en los costados */
  /* ---------- mangas ---------- */
  const brazo=x=>_ropaCaja(P,(xx,yy)=>Math.abs(xx-x)<0.02&&yy>M.hy-0.13*k), fin=M.hx+C.man*k, xs=fina?[fin,fin-0.035,fin-0.075,M.hx+0.055,M.hx+0.012,M.hx-0.035,M.hx-0.075]:[fin,fin-0.055,M.hx+0.035,M.hx-0.02,M.hx-0.07];
  /* adentro del torso la manga se cierra: si no, asomaba una punta al bajar el brazo. Afuera cae del hombro y se abre hacia el puño; el hombro va angosto (con la medida del cuerpo quedaban hombreras de fútbol americano) */
  const S=xs.map((x,i)=>{ const b=brazo(x), u=1-i/(xs.length-1), h=0.003+C.hol*0.62*u*u, r=Math.min(0.060*k,(b.y1-b.y0)/2*0.86)*(1-0.06*Math.sin(u*Math.PI))*(x<M.hx?1-0.55*Math.min(1,(M.hx-x)/0.075):1); return {x:x,v:1-u,cy:(b.y0+b.y1)/2-0.006*(1-u),cz:(b.z0+b.z1)/2,ry:r+h,rz:Math.min(0.068*k,(b.z1-b.z0)/2*0.90)+h,cae:C.hol*0.5*u}; });
  S.unshift(Object.assign({},S[0],{dentro:true,x:S[0].x-0.035,ry:S[0].ry-0.011,rz:S[0].rz-0.011}));
  [1,-1].forEach(l=>_ropaTubo(T,2,S,fina?12:8,(a,t)=>{ const s=Math.sin(t); return [l*a.x,a.cy+s*a.ry-(s<0?a.cae:0),a.cz+Math.cos(t)*a.rz]; },l<0));
  /* ---------- short: dos piernas anchas que se cruzan en la entrepierna y suben hasta debajo de la camiseta ---------- */
  const muslo=y=>_ropaCaja(P,(x,yy)=>x>0.004&&x<0.3&&Math.abs(yy-y)<0.024*k), ys=(fina?[0,0.18,0.38,0.58,0.78,1]:[0,0.3,0.62,1]).map(u=>C.sho+(1.01-C.sho)*u);
  const L=ys.map((y0,i)=>{ const y=Y(y0), b=muslo(y), u=1-i/(ys.length-1), h=0.010+C.bol*(0.35+0.65*u), ar=y0>0.9; const ent=Math.max(0,Math.min(1,(y0-0.74)/0.12)), x0=0.013*(1-ent)-0.045*ent, x1=Math.max(b.x1,muslo(Y(0.80)).x1*(0.955+0.02*u))+h*0.8; const bajo=y>Y(C.lar)+0.02?0.80:1; return {y:y,v:1-u,cx:(x0+x1)/2*(bajo<1?0.9:1),rx:(x1-x0)/2*bajo,cz:(b.z0+b.z1)/2,rz:((b.z1-b.z0)/2+h*0.85+0.012*u)*bajo}; });   /* debajo de la camiseta va ceñido: no se asoma */
  L.unshift(Object.assign({},L[0],{dentro:true,y:L[0].y+0.04,rx:L[0].rx-0.013,rz:L[0].rz-0.013}));
  [1,-1].forEach(l=>_ropaTubo(T,3,L,fina?14:9,(a,t)=>{ const q=sup(t,a.rx,a.rz,a.rz,a.cz,2.25); return [l*(a.cx+q[0]),a.y+(a.v===0?0.008*Math.cos(t):0),q[1]]; },l>0));
  return {T:T,M:M,Y:Y,C:C,fin:fin,yCuello:ul.y,borde:Y(C.lar),short:Y(C.sho)};
}
/* huesos de cada punto de la tela: los del cuerpo cercano (los 6 más próximos). El borde de la camiseta sigue más a la cadera que a los muslos */
function _ropaHuesos(D,geo,R,juntas){
  const P=geo.attributes.position.array, SI=geo.attributes.skinIndex.array, SW=geo.attributes.skinWeight.array, T=R.T, n=T.pos.length/3, oi=new Uint16Array(n*4), ow=new Float32Array(n*4), esc=SW instanceof Uint8Array?1/255:(SW instanceof Uint16Array?1/65535:1);
  const nom=juntas.map(q=>D.j.nodes[q].name), pel=nom.indexOf("pelvis"), brazo=nom.map(x=>/lowerarm|hand|index|middle|ring|pinky|thumb/.test(x)), pierna=nom.map(x=>/calf|foot|ball/.test(x));
  const cand=[]; for(let i=0;i<P.length/3;i++){ const y=P[i*3+1]; if(y>R.short-0.06&&y<R.M.ny+0.06&&Math.abs(P[i*3])<R.fin+0.06) cand.push(i); }
  for(let v=0;v<n;v++){ const x=T.pos[v*3], y=T.pos[v*3+1], z=T.pos[v*3+2], tipo=Math.floor(T.ropa[v*3]), lado=tipo===1?0:Math.sign(x)||1, mej=[];
    for(let c=0;c<cand.length;c++){ const i=cand[c], px=P[i*3]; if(tipo===3&&px*(T.pos[v*3]>0?1:-1)<-0.002&&R.Y(0.86)>y) continue; if(tipo===2&&px*lado<0) continue;
      const d=(px-x)*(px-x)+(P[i*3+1]-y)*(P[i*3+1]-y)*1.6+(P[i*3+2]-z)*(P[i*3+2]-z); if(mej.length<6){ mej.push([d,i]); mej.sort((a,b)=>a[0]-b[0]); } else if(d<mej[5][0]){ mej[5]=[d,i]; mej.sort((a,b)=>a[0]-b[0]); } }
    const W={}; let s=0; mej.forEach(q=>{ const w=1/(q[0]+0.0004); for(let k=0;k<4;k++){ const h=SI[q[1]*4+k], p=SW[q[1]*4+k]*esc*w; if(p>0&&!(tipo===1&&(brazo[h]||pierna[h]))&&!(tipo===3&&pierna[h])){ W[h]=(W[h]||0)+p; s+=p; } } });
    if(pel>=0&&s>0){ const f=tipo===1?Math.max(0,Math.min(0.34,(R.Y(1.04)-y)/0.3)):(tipo===3?Math.max(y>R.borde+0.02?0.75:0,0.9*Math.max(0,1-Math.abs(x)/0.075)*Math.max(0,Math.min(1,(y-R.Y(0.74))/0.07))):0); if(f>0){ Object.keys(W).forEach(h=>W[h]*=1-f); W[pel]=(W[pel]||0)+s*f; } }
    const top=Object.keys(W).map(h=>[+h,W[h]]).sort((a,b)=>b[1]-a[1]).slice(0,4), tot=top.reduce((a,b)=>a+b[1],0)||1; if(!top.length) top.push([pel<0?0:pel,1]); top.forEach((q,k)=>{ oi[v*4+k]=q[0]; ow[v*4+k]=top.length===1&&tot===1?1:q[1]/tot; }); }
  return {i:oi,w:ow};
}
/* el cuerpo de un futbolista, no de un superhéroe: brazos un 14 % más delgados (la mano no cambia) */
function _ropaBrazos(P,M){
  const caja=_ropaCaja(P,(x,y)=>x>M.hx+0.05&&x<M.mx-0.05&&y>M.hy-0.13), cy=(caja.y0+caja.y1)/2, cz=(caja.z0+caja.z1)/2, out=new Float32Array(P);
  for(let i=0;i<P.length;i+=3){ const ax=Math.abs(P[i]); if(ax<M.hx+0.02||P[i+1]<M.hy-0.16) continue; const f=1-0.14*Math.max(0,Math.min(1,(ax-M.hx-0.02)/0.06))*Math.max(0,Math.min(1,(M.mx-0.015-ax)/0.07)); out[i+1]=cy+(P[i+1]-cy)*f; out[i+2]=cz+(P[i+2]-cz)*f; }
  return out;
}
/* los botines: el modelo traía el pie descalzo pintado (con dedos). Se alisa la punta y se le da el grosor del cuero */
function _ropaBotines(P,N,geo){
  const KB=geo.attributes.kitB.array, I=geo.index.array, id={}, de=new Int32Array(P.length/3).fill(-1), C=[]; let n=0;
  for(let i=0;i<P.length/3;i++) if(KB[i*4]>0.5){ const k=Math.round(P[i*3]*2e4)+","+Math.round(P[i*3+1]*2e4)+","+Math.round(P[i*3+2]*2e4); if(id[k]==null){ id[k]=n++; C.push([P[i*3],P[i*3+1],P[i*3+2],N[i*3],N[i*3+1],N[i*3+2]]); } de[i]=id[k]; }
  if(!n) return 0; const V=C.map(()=>new Set()); for(let t=0;t<I.length;t+=3) for(let a=0;a<3;a++){ const p=de[I[t+a]], q=de[I[t+(a+1)%3]]; if(p>=0&&q>=0&&p!==q){ V[p].add(q); V[q].add(p); } }
  let z0=9, z1=-9; C.forEach(c=>{ if(c[2]<z0) z0=c[2]; if(c[2]>z1) z1=c[2]; });
  for(let v=0;v<7;v++){ const S=C.map((c,i)=>{ const L=V[i]; if(L.size<3) return null; let x=0,y=0,z=0; L.forEach(q=>{ x+=C[q][0]; y+=C[q][1]; z+=C[q][2]; }); return [x/L.size,y/L.size,z/L.size]; });
    C.forEach((c,i)=>{ if(!S[i]) return; const u=Math.max(0,Math.min(1,((c[2]-z0)/(z1-z0)-0.45)/0.25))*0.6; for(let k=0;k<3;k++) c[k]+=(S[i][k]-c[k])*u; }); }
  for(let i=0;i<de.length;i++) if(de[i]>=0){ const c=C[de[i]], u=Math.max(0,Math.min(1,((c[2]-z0)/(z1-z0)-0.45)/0.25)), g=0.004+0.006*u; P[i*3]=c[0]+c[3]*g; P[i*3+1]=Math.max(0.001,c[1]+c[4]*g); P[i*3+2]=c[2]+c[5]*g; }
  return n;
}
/* las cejas del modelo eran dos brochazos: más finas, y con eso la cara deja de verse enojada */
function _ropaCejas(P,geo){
  const KB=geo.attributes.kitB.array, H=geo.attributes.peinado&&geo.attributes.peinado.array; if(!H) return 0; const L=[]; let c=0;
  for(let i=0;i<P.length/3;i++) if(KB[i*4+1]>0.5&&H[i]<0.5){ L.push(i); c+=P[i*3+1]; }
  if(!L.length) return 0; c/=L.length; L.forEach(i=>{ P[i*3+1]=c+(P[i*3+1]-c)*0.58; }); return L.length;
}
function _ropaVestirGeo(D,geo,juntas,corte,fina){
  const R=_ropaCoser(D,geo,corte,fina); if(!R) return null; const T=R.T, nb=geo.attributes.position.count, n=T.pos.length/3, H=_ropaHuesos(D,geo,R,juntas), g=new THREE.BufferGeometry(), M=R.M;
  const junta=(nombre,tam,extra,Tipo)=>{ const a=geo.attributes[nombre]; if(!a) return; const o=new (Tipo||a.array.constructor)((nb+n)*tam); o.set(a.array,0); if(extra) o.set(extra,nb*tam); g.setAttribute(nombre,new THREE.BufferAttribute(o,tam,a.normalized)); };
  const pos=new Float32Array((nb+n)*3); pos.set(_ropaBrazos(geo.attributes.position.array,M),0); _ropaBotines(pos,geo.attributes.normal.array,geo); _ropaCejas(pos,geo); pos.set(T.pos,nb*3); g.setAttribute("position",new THREE.BufferAttribute(pos,3));
  /* la normal de la tela sale de sus propios triángulos */
  const tela=new THREE.BufferGeometry(); tela.setAttribute("position",new THREE.BufferAttribute(new Float32Array(T.pos),3)); tela.setIndex(T.idx); tela.computeVertexNormals(); junta("normal",3,tela.attributes.normal.array,Float32Array);
  const W=geo.attributes.skinWeight.array, u=W instanceof Uint8Array?255:(W instanceof Uint16Array?65535:1); junta("skinIndex",4,H.i); junta("skinWeight",4,u===1?H.w:Array.from(H.w,x=>Math.round(x*u)));
  const kA=new Float32Array(n*4); T.zona.forEach((z,i)=>{ kA[i*4+z]=1; }); junta("kitA",4,kA); junta("kitB",4); junta("uvR",2); junta("peinado",1);
  const ro=new Float32Array((nb+n)*3); ro.set(T.ropa,nb*3); g.setAttribute("ropa",new THREE.BufferAttribute(ro,3));
  /* se saca el cuerpo tapado */
  const I=geo.index.array, P=geo.attributes.position.array, KA=geo.attributes.kitA.array, KB=geo.attributes.kitB.array, idx=[], yh=R.borde+0.06, ys=R.short+0.07, tapa=i=>{ const x=Math.abs(P[i*3]), y=P[i*3+1], z=P[i*3+2]; if(KB[i*4]>0||KB[i*4+1]>0||KB[i*4+2]>0||KB[i*4+3]>0||KA[i*4+3]>0) return false;
    if(x>M.hx-0.01&&y>M.hy-0.16) return x<R.fin-0.055; if(y>ys&&y<R.yCuello-0.035) return true; return y>=R.yCuello-0.035&&y<R.yCuello+0.02&&Math.hypot(x,z-M.nz)>0.088; };
  let fuera=0; for(let t=0;t<I.length;t+=3){ if(tapa(I[t])&&tapa(I[t+1])&&tapa(I[t+2])){ fuera++; continue; } idx.push(I[t],I[t+1],I[t+2]); } T.idx.forEach(i=>idx.push(i+nb));
  g.setIndex(new THREE.BufferAttribute((nb+n)>65535?new Uint32Array(idx):new Uint16Array(idx),1)); g.computeBoundingSphere(); g.userData={ropa:corte,fin:R.fin,short:R.short,cosidos:T.idx.length/3,tapados:fuera,antes:I.length/3,ahora:idx.length/3}; return g;
}
/* viste un modelo ya cargado con el corte de la época. Devuelve si quedó vestido. El cuerpo desnudo queda guardado en D.desnudo por si cambia la época */
function modelo3dVestir(D,anio){
  if(!D||!D.geo||typeof THREE==="undefined") return false; const c=ropaCorte(anio); if(D.ropa===c) return true;
  try{ if(!D.desnudo) D.desnudo={geo:D.geo,lod:D.lod&&D.lod.geo}; const g=_ropaVestirGeo(D,D.desnudo.geo,D.juntas,c,true), l=D.lod?_ropaVestirGeo(D,D.desnudo.lod,D.lod.juntas,c,false):null; if(!g||(D.lod&&!l)) return false; D.geo=g; if(D.lod) D.lod.geo=l; D.ropa=c; D.ropaMed=[g.userData.fin,g.userData.short]; return true; }
  catch(e){ if(window.console) console.error("ropa:",e); if(D.desnudo){ D.geo=D.desnudo.geo; if(D.lod) D.lod.geo=D.desnudo.lod; } D.ropa=null; return false; }
}
/* los botines también son de época: negros en los 90, blancos y rojos en los 2000, de cualquier color hoy. Cada jugador usa siempre los suyos */
const ROPA_BOTINES={ "80":["#15161a"], "00":["#15161a","#15161a","#15161a","#f1f1ee","#c9ccd2","#b3202a"], hoy:["#15161a","#15161a","#f4f4f0","#f4f4f0","#ff5a1f","#e7f531","#19c3e6","#f23d8a","#d21f2b","#2b50d8"] };
function ropaBotin(quien,anio){ const L=ROPA_BOTINES[ropaCorte(anio)], s=String(quien); let h=7; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return L[(h>>>3)%L.length]; }
/* ---------- el sombreador de la tela (lo usan los dos materiales de js/modelo3d.js) ---------- */
function _ropaU(D){ const m=(D&&D.ropa&&D.ropaMed)||[0,0]; return {uVestido:{value:m[0]?1:0}, uAire:{value:new THREE.Vector3()}, uRopa:{value:new THREE.Vector2(m[0],m[1])}}; }
const ROPA_GLSL_V="attribute vec3 ropa;\nvarying vec3 vRopa;\nuniform float uVestido;\nuniform vec3 uAire;\n";
/* al correr, el aire tira la tela hacia atrás y el borde flamea (uAire = velocidad 0..1, tiempo, desfase de cada jugador) */
const ROPA_GLSL_VUELO="vRopa=ropa; if(ropa.x>0.5){ float rs=1.0-ropa.z, rk=rs*rs*uAire.x, ro=0.5+0.5*sin(uAire.y*13.0+ropa.y*5.0+position.x*9.0+uAire.z);\n"+
  "  transformed.z-=rk*(ropa.x<2.9?0.030:0.016)*(0.5+0.5*ro); transformed+=normal*rk*0.014*ro; }\n";
const ROPA_GLSL_F="varying vec3 vRopa;\nuniform float uVestido;\nuniform vec2 uRopa;\n"+
  /* el relieve de los pliegues: caen en diagonal desde el pecho a la cadera, y a lo largo en el short */
  "float ropaPliegue(vec3 p){ float suelto=1.0-vRopa.z; vec2 q=vRopa.x<1.9?vec2(p.x*15.0+p.y*9.0+p.z*6.0,p.y*6.5-p.x*3.0):(vRopa.x<2.9?vec2(abs(p.x)*30.0+p.y*8.0,p.y*11.0+p.z*10.0):vec2(p.x*26.0+p.z*17.0,p.y*5.5));\n"+
  "  float a=m3dN(q), b=m3dN(q*2.3+7.0); return (abs(a-0.5)*1.5+b*0.4)*(vRopa.x<1.9?0.011+0.013*suelto:0.013+0.011*suelto); }\n";
/* qué es cada punto: la tela manda; debajo de ella el cuerpo es piel (y en el arquero, manga larga) */
function ropaGlslZona(cortes,real){ return "bool puno="+(real?"uGuante<0.5":"true")+";\nif(vRopa.x>0.5) kz=vRopa.x<2.9?1.0:2.0;\nelse {\n"+cortes+"  if(uVestido>0.5&&kz>0.5&&kz<2.5) kz=0.0;\n"+(real?"  if(uVestido>0.5&&uGuante>0.5&&kz<0.5&&abs(vReposo.x)>uCorteA.x&&vReposo.y>uCorteB.x+0.2) kz=1.0;\n":"")+"}\n"; }
/* la sombra de la tela sobre la piel, el vivo del costado y el número del short */
const ROPA_GLSL_LUZ="if(uVestido>0.5){ vec3 rq=vReposo; float rx=abs(rq.x);\n"+
  /* botín: suela oscura, la línea que la separa, cordones y una franja al costado */
  "  if(kz>3.5&&kz<4.5){ float cl=dot(uKit[4],vec3(0.30,0.59,0.11)), dx=rx-0.128; vec3 dt=cl>0.25?vec3(0.03):vec3(0.75);\n"+
  "    if(rq.y<0.016) kc=vec3(0.025); else if(rq.y<0.021) kc=mix(kc,dt,0.7); else if(abs(dx)<0.017&&rq.y>0.050&&rq.z>0.0&&rq.z<0.085) kc=mix(kc,dt,step(0.45,fract(rq.z*85.0))*0.75);\n"+
  "    else if(rq.z>-0.035&&rq.z<0.03&&rq.y<0.068){ float ds=abs(rq.z+0.004-(rq.y-0.045)*0.8); if(ds<0.0065) kc=mix(kc,dt,0.85); } }\n"+
  "  if(vRopa.x<0.5&&kz<1.5){ if(rq.y>uCorteB.x+0.2&&rx>uCorteA.x) kc*=mix(0.45,1.0,smoothstep(uRopa.x-0.02,uRopa.x+0.045,rx)); else if(rq.y<uCorteB.x&&kz<0.5) kc*=mix(0.42,1.0,smoothstep(-0.01,0.075,uRopa.y-rq.y)); else if(rx<0.11&&rq.y<uCorteA.z+0.13&&rq.y>uCorteA.z-0.05) kc*=mix(0.62,1.0,smoothstep(uCorteA.z+0.02,uCorteA.z+0.11,rq.y)); }\n"+
  "  if(vRopa.x>2.9&&uTela>0.5){ if(vRopa.y>0.985) kc=mix(kc,uVivo,0.9); else if(rq.x>0.0&&rq.z>-0.01) kc=mix(kc,uKit[1],m3dNumero(vec2((rq.x-0.065)/0.085,(rq.y-uRopa.y-0.045)/0.085))); }\n"+
  "  if(fract(vRopa.x+0.02)>0.3) kc*=0.3; }\n";
/* las derivadas se piden afuera del «if» (adentro algunas tarjetas dan cualquier cosa) y el relieve se mira en tres puntos vecinos */
const ROPA_GLSL_RELIEVE="{ vec3 rx=dFdx(vReposo), ry=dFdy(vReposo), vx=dFdx(-vViewPosition), vy=dFdy(-vViewPosition); float rf=vRopa.x>0.5?1.0-smoothstep(0.004,0.016,length(abs(rx)+abs(ry))):0.0;\n"+
  "  if(rf>0.01){ float h=ropaPliegue(vReposo); vec3 r1=cross(vy,normal), r2=cross(normal,vx); float de=dot(vx,r1); vec3 gr=sign(de)*((ropaPliegue(vReposo+rx)-h)*r1+(ropaPliegue(vReposo+ry)-h)*r2)*rf; normal=normalize(abs(de)*normal-gr); } }\n";
/* el borde iluminado de los estadios de noche y de la tele: separa al jugador del pasto */
const ROPA_GLSL_BORDE="{ float rb=1.0-max(0.0,dot(normalize(normal),normalize(vViewPosition))); totalEmissiveRadiance+=diffuseColor.rgb*vec3(0.80,0.90,1.0)*rb*rb*rb*(vRopa.x>0.5?0.30:0.14); }\n";
function ropaFragmento(f){ return f.replace("#include <normal_fragment_maps>","#include <normal_fragment_maps>\n"+ROPA_GLSL_RELIEVE).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\n"+ROPA_GLSL_BORDE); }
