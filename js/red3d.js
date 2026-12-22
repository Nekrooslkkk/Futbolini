"use strict";
/* ============================================================
   FUTBOLINI · red3d.js — 7.9154 · LA RED DEL ARCO SE MUEVE
   Pedido del autor (22 dic 2026): "que cuando tiren al arco de verdad llegue al arco, que se mueva el arco".
   La red es una tela de verdad: cada nudo tiene su resorte y tira de sus vecinos. Donde pega la pelota se infla, la onda corre
   hasta los palos y se apaga sola. Sirve para el partido, la repetición y los balones parados (mira la pelota, no la jugada).
   Una lámina entera (techo + fondo) y dos costados; se dibuja con una textura de malla en UNA llamada por arco. Quieta no
   cuesta nada: solo calcula cuando algo la tocó.
   ============================================================ */
const RED3D={ techo:1.2, fondo:1.85, altoAtras:2.38, W:3.66, H:2.44, nx:30, nt:5, nf:9, k0:70, kv:4200, roce:1.9, malla:0.125 };
function _r3Textura(){
  if(RED3D.tex) return RED3D.tex;
  const c=document.createElement("canvas"); c.width=c.height=64; const x=c.getContext("2d");
  x.strokeStyle="rgba(255,255,255,.95)"; x.lineWidth=7; x.beginPath(); x.moveTo(0,0); x.lineTo(64,0); x.moveTo(0,0); x.lineTo(0,64); x.moveTo(0,64); x.lineTo(64,64); x.moveTo(64,0); x.lineTo(64,64); x.stroke();
  const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=4; t.encoding=THREE.sRGBEncoding; return RED3D.tex=t;
}
/* arma la red de un arco. Devuelve {sg, n, q (reposo), p, v, lig (vecinos), fijo, geo, t} */
function red3dCrear(g,sg){
  const R=RED3D, z0=52.5*sg, q=[], uv=[], fijo=[], cols=R.nx+1, filas=R.nt+R.nf+1, idx=[], vec=[];
  /* lámina principal: fila 0 en el travesaño, nt en la esquina de arriba-atrás, última en el suelo */
  let largo=0, ant=null;
  for(let f=0;f<filas;f++){ const enTecho=f<=R.nt, k=enTecho?f/R.nt:(f-R.nt)/R.nf;
    const d=enTecho?R.techo*k:R.techo+(R.fondo-R.techo)*k, y=enTecho?R.H+(R.altoAtras-R.H)*k-0.09*Math.sin(k*Math.PI):R.altoAtras*(1-k);
    if(ant) largo+=Math.hypot(d-ant[0],y-ant[1]); ant=[d,y];
    for(let c=0;c<cols;c++){ const x=-R.W+2*R.W*c/R.nx, panza=0.06*Math.sin(c/R.nx*Math.PI)*(enTecho?0:Math.sin(k*Math.PI));
      q.push(x,y,z0+(d+panza)*sg); uv.push(x/R.malla,largo/R.malla); fijo.push(f===0||f===filas-1?1:(c===0||c===cols-1||f===R.nt?0.65:0)); } }
  const cuadro=(a,b,c,d)=>{ idx.push(a,b,c, a,c,d); };
  for(let f=0;f<filas-1;f++) for(let c=0;c<cols-1;c++) cuadro(f*cols+c,f*cols+c+1,(f+1)*cols+c+1,(f+1)*cols+c);
  for(let f=0;f<filas;f++) for(let c=0;c<cols;c++) vec.push([f>0?(f-1)*cols+c:-1,f<filas-1?(f+1)*cols+c:-1,c>0?f*cols+c-1:-1,c<cols-1?f*cols+c+1:-1]);
  /* costados: del palo hasta el fondo (5 columnas), a las mismas alturas del fondo */
  const nc=5; [-1,1].forEach(s=>{ const b=q.length/3;
    for(let f=0;f<=R.nf;f++){ const k=f/R.nf, y=R.altoAtras*(1-k), d=R.techo+(R.fondo-R.techo)*k;
      for(let c=0;c<=nc;c++){ q.push(s*R.W,y+(R.H-R.altoAtras)*(1-c/nc)*(1-k),z0+d*c/nc*sg); uv.push(d*c/nc/R.malla,y/R.malla); fijo.push(c===0||f===R.nf||f===0?1:(c===nc?0.65:0)); } }
    const w=nc+1; for(let f=0;f<R.nf;f++) for(let c=0;c<nc;c++) cuadro(b+f*w+c,b+f*w+c+1,b+(f+1)*w+c+1,b+(f+1)*w+c);
    for(let f=0;f<=R.nf;f++) for(let c=0;c<w;c++) vec.push([f>0?b+(f-1)*w+c:-1,f<R.nf?b+(f+1)*w+c:-1,c>0?b+f*w+c-1:-1,c<nc?b+f*w+c+1:-1]); });
  const n=q.length/3, geo=new THREE.BufferGeometry(), pos=new Float32Array(q);
  geo.setAttribute("position",new THREE.BufferAttribute(pos,3)); geo.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2)); geo.setIndex(idx); geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1.2,z0+sg),6);
  const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:_r3Textura(),transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:0.8})); m.renderOrder=3; g.add(m);
  const lig=new Int32Array(n*4); vec.forEach((w,i)=>w.forEach((j,e)=>{ lig[i*4+e]=j; }));
  return {sg:sg, n:n, q:new Float32Array(q), p:pos, d:new Float32Array(n*3), v:new Float32Array(n*3), fijo:new Float32Array(fijo), lig:lig, geo:geo, viva:0, dentro:false, max:0, golpes:0};
}
/* el golpe: velocidad (m/s) hacia afuera, repartida alrededor de donde pegó */
function red3dGolpe(N,x,y,z,vx,vy,vz){
  for(let i=0;i<N.n;i++){ const dx=N.q[i*3]-x, dy=N.q[i*3+1]-y, dz=N.q[i*3+2]-z, e=Math.exp(-(dx*dx+dy*dy+dz*dz*0.5)/0.32)*(1-N.fijo[i]);
    if(e>0.01){ N.v[i*3]+=vx*e*0.4; N.v[i*3+1]+=vy*e*0.4; N.v[i*3+2]+=vz*e; } }
  N.viva=3.2; N.golpes++;
}
function _r3Paso(N,h,b){
  const R=RED3D, d=N.d, v=N.v, L=N.lig, n=N.n;
  for(let i=0;i<n;i++){ const f=N.fijo[i]; if(f>=1) continue;
    for(let e=0;e<3;e++){ let s=0, c=0; for(let k=0;k<4;k++){ const j=L[i*4+k]; if(j>=0){ s+=d[j*3+e]; c++; } }
      const q=i*3+e; v[q]+=h*(R.kv*0.25*(s-c*d[q])-(R.k0+f*2600)*d[q]-R.roce*v[q]); } }
  for(let q=0;q<n*3;q++) d[q]+=h*v[q];
  /* la pelota no atraviesa la tela: los nudos de alrededor quedan por fuera de ella */
  if(b) for(let i=0;i<n;i++){ if(N.fijo[i]>=1) continue; const dx=N.q[i*3]-b.x, dy=N.q[i*3+1]+d[i*3+1]-b.y, r2=dx*dx+dy*dy; if(r2>0.16||Math.abs(N.q[i*3])>R.W-0.01) continue;
    const falta=(b.z*N.sg+0.13*(1-r2/0.16))-(N.q[i*3+2]+d[i*3+2])*N.sg; if(falta>0&&falta<1.1&&(N.q[i*3+2]*N.sg-52.5)>0.9){ d[i*3+2]+=falta*N.sg*0.6*(1-r2/0.16); if(v[i*3+2]*N.sg<0) v[i*3+2]=0; } }
}
/* cada cuadro: mira la pelota. Entró al arco → golpe con su velocidad; adentro → la red se apoya en ella */
function red3dCuadro(est,dt){
  const redes=est.redes; if(!redes||!redes.length||!est.bola) return;
  const b=est.bola.position, u=est.r3Ult||(est.r3Ult=b.clone()), t=Math.max(dt,1e-3), salto=b.distanceTo(u)>6;
  const vx=(b.x-u.x)/t, vy=(b.y-u.y)/t, vz=(b.z-u.z)/t; u.copy(b); if(!(dt>0)) return;
  redes.forEach(N=>{ const prof=b.z*N.sg-52.5, adentro=prof>0.1&&prof<2.6&&Math.abs(b.x)<RED3D.W&&b.y<RED3D.H+0.1;
    const toca=adentro&&prof>RED3D.fondo-0.45-(RED3D.fondo-RED3D.techo)*b.y/RED3D.altoAtras;
    if(toca&&!N.dentro&&!salto){ const w=Math.min(1,16/Math.max(1,Math.hypot(vx,vy,vz))); red3dGolpe(N,b.x,b.y,b.z+0.2*N.sg,vx*w,Math.max(-3,vy*w),Math.max(5,Math.abs(vz)*w)*N.sg); }
    N.dentro=toca; if(toca) N.viva=Math.max(N.viva,0.5);
    if(N.viva<=0) return;
    N.viva-=dt; let r=Math.min(dt,0.05); while(r>0){ const h=Math.min(r,1/90); _r3Paso(N,h,adentro?b:null); r-=h; }
    let m=0; const fin=N.viva<=0; for(let q=0;q<N.n*3;q++){ if(fin){ N.d[q]=0; N.v[q]=0; } const a=Math.abs(N.d[q]); if(a>m) m=a; N.p[q]=N.q[q]+N.d[q]; }
    N.max=m; N.geo.attributes.position.needsUpdate=true; });
}
