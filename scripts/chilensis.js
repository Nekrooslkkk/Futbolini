#!/usr/bin/env node
"use strict";
/* FUTBOLINI · scripts/chilensis.js (7.9166) — qué falta por escribir en Chilensis y qué está mal escrito. Sin instalar nada.
     node scripts/chilensis.js              → resumen: cuánto falta, por época y por momento, y los errores
     node scripts/chilensis.js --faltan 30  → los próximos 30 textos del modo Chilensis, listos para pegar en js/idiomas.js
     node scripts/chilensis.js --iguales 30 → los que están copiados del neutro (hay que mirarlos: algunos están bien así)
     node scripts/chilensis.js --revisar    → solo errores (lo corre test/correr.sh) */
const fs=require("fs"), path=require("path"), vm=require("vm"), R=path.join(__dirname,".."), A=process.argv.slice(2);
const cx=vm.createContext({console:console,window:{},document:undefined,localStorage:{getItem:()=>null,setItem(){}}}); cx.window=cx;
const lee=f=>fs.readFileSync(path.join(R,"js",f),"utf8").replace(/^"use strict";/,"");
const vos=(lee("dev-doctor.js").match(/^var VOSEO_RX=.*$/m)||[""])[0];
vm.runInContext([vos,lee("idiomas.js"),lee("data-chilensis.js"),lee("dev-pulso.js"),"globalThis._r=revisarChilensis(); globalThis._n=FRASES.neutro;"].join("\n;\n"),cx,{filename:"chilensis"});
const r=cx._r, n=cx._n, num=(o)=>{ const i=A.indexOf(o); return i<0?0:(+A[i+1]||30); };
const pega=L=>L.forEach(k=>console.log("FRASES.cl."+k+"="+JSON.stringify(n[k])+";"));
if(num("--faltan")||num("--iguales")){ const L=(num("--faltan")?r.faltan:r.iguales), c=num("--faltan")||num("--iguales"); pega(L.slice(0,c)); console.log("/* "+Math.min(c,L.length)+" de "+L.length+": cambia lo que va entre comillas y pégalo al final de los FRASES.cl de js/idiomas.js */"); process.exit(0); }
if(A.indexOf("--revisar")<0){
  const todos=Object.keys(n).length, hechos=todos-r.faltan.length-r.iguales.length;
  console.log("Modo Chilensis: "+hechos+" de "+todos+" textos escritos · faltan "+r.faltan.length+" · iguales al neutro "+r.iguales.length);
  console.log("Frases de hinchas: "+r.total+" (sin contar garabatos, meta 12 por casilla)"); const C=["gana","pierde","empata","semana","semana+","semana-","cancha","cancha+","cancha-"];
  console.log("  época   "+C.map(c=>c.padStart(8)).join("")); Object.keys(r.tabla).sort((a,b)=>["flog","2014","hoy"].indexOf(a)-["flog","2014","hoy"].indexOf(b)).forEach(e=>console.log("  "+e.padEnd(8)+C.map(c=>String(r.tabla[e][c]||0).padStart(8)).join("")));
}
if(r.error.length){ r.error.slice(0,40).forEach(x=>console.log("  ❌ "+x)); console.log("❌ CHILENSIS: "+r.error.length+" cosa(s) por arreglar"); process.exit(1); }
console.log("✅ CHILENSIS bien escrito");
