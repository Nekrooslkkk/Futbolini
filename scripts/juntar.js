#!/usr/bin/env node
"use strict";
/* ============================================================
   FUTBOLINI · scripts/juntar.js — 7.9146 · arma js/juego.js (el juego en UN archivo)

   Desde 7.9145 index.html carga un solo archivo (js/juego.js) para que cualquier PC abra al tiro y sin pantalla
   blanca. Ese archivo se ARMA, no se edita: se editan los js/ de siempre y se corre
       node scripts/juntar.js
   Lee la lista en orden de js/orden.txt y junta con el MISMO código que el Modo papa (js/papa-armar.js, papaUnir):
   const/let de primer nivel pasan a var, cada archivo con su marca "/* ==== js/... ==== *\/". También copia la VERSION
   de js/util.js a index.html (título, splash, ?v=) y a js/boot-pintar.js: al subir de versión basta con cambiar util.js.
       node scripts/juntar.js --revisar
   no escribe nada: sale con error si js/juego.js quedó viejo o si hay un js/ que no está en la lista (test/correr.sh lo
   corre primero: un parche con el paquete desactualizado no pasa las pruebas).
   Sin dependencias: Node puro. Se mantiene solo.
   ============================================================ */
const fs=require("fs"), path=require("path"), vm=require("vm");
const {limpiar,iguales}=require("./_limpio.js");
const RAIZ=path.join(__dirname,"..");
const leer=f=>fs.readFileSync(path.join(RAIZ,f),"utf8");
const AFUERA=new Set(["js/juego.js","js/juego-dev.js","js/boot-pintar.js"]);   /* el paquete mismo y el primer archivo chico del index */

vm.runInThisContext(leer("js/papa-armar.js"));
const lista=leer("js/orden.txt").split("\n").map(s=>s.trim()).filter(s=>s&&s[0]!=="#");
const ver=(/VERSION="([^"]+)"/.exec(leer("js/util.js"))||[])[1]||"?";

/* 7.9163 · los js/dev-*.js van en su propio paquete (js/taller.js cuenta por qué) */
const esTaller=u=>/^js\/dev-/.test(u);
function armar(taller){
  const cual=lista.filter(u=>esTaller(u)===!!taller), partes=cual.map(u=>({u:u, src:leer(u)}));
  let js=papaUnir(partes);
  /* la cabecera dice la versión y que no se edita a mano; al final, la lista (la usan el doctor y las pruebas) */
  js=js.replace(/^[^\n]*\n[^\n]*\n/,'"use strict";\n/* Futbolini · '+ver+' · '+partes.length+' archivos en uno, armado por scripts/juntar.js '+
    '(mismo código que js/papa-armar.js). NO SE EDITA A MANO: se editan los archivos de js/orden.txt y se corre node scripts/juntar.js */\n');
  js=js.slice(0,js.indexOf("\n",14)+1)+limpiar(js.slice(js.indexOf("\n",14)+1));   /* 7.9155 · sin comentarios (la cabecera se queda) */
  return js+"self."+(taller?"TALLER_ARCHIVOS":"JUEGO_ARCHIVOS")+"="+JSON.stringify(cual)+";\n";
}

const faltan=lista.filter(u=>!fs.existsSync(path.join(RAIZ,u)));
const sueltos=fs.readdirSync(path.join(RAIZ,"js")).filter(f=>/\.js$/.test(f)&&f[0]!=="_").map(f=>"js/"+f)   /* js/_algo.js = temporal de una prueba (test/papa.sh) */

  .filter(u=>!AFUERA.has(u)&&lista.indexOf(u)<0);
const repetidos=lista.filter((u,i)=>lista.indexOf(u)!==i);
const problemas=[];
if(faltan.length) problemas.push("js/orden.txt nombra archivos que no existen: "+faltan.join(", "));
if(sueltos.length) problemas.push("hay js/ que no están en js/orden.txt (no entrarían al juego): "+sueltos.join(", "));
if(repetidos.length) problemas.push("js/orden.txt repite: "+repetidos.join(", "));
if(problemas.length){ problemas.forEach(p=>console.log("❌ "+p)); process.exit(1); }

/* la versión vive en js/util.js (VERSION); el HTML (título, splash, ?v=) y boot-pintar.js la repiten: se copian de ahí */
const V="(\\d+\\.\\d+[0-9a-z]*)";
function conVersion(f,reglas){
  const viejo=leer(f); let nuevoTxt=viejo;
  reglas.forEach(r=>{ nuevoTxt=nuevoTxt.replace(new RegExp(r[0].replace("@V@",V),"g"),(m,...g)=>m.replace(g[r[1]],ver)); });
  return {f:f, viejo:viejo, nuevo:nuevoTxt};
}
const versiones=[
  conVersion("index.html",[["<title>Futbolini @V@ ",0],['name="futbolini-version" content="@V@"',0],["Versión @V@<",0],['\\?v=@V@"',0]]),
  conVersion("js/boot-pintar.js",[['var V="@V@"',0]])
];
/* 7.9155 · node --expose-internals scripts/juntar.js --arbol → compara el árbol del código con y sin comentarios (test/correr.sh) */
if(process.argv.indexOf("--arbol")>=0){
  const malos=lista.map(u=>{ const t=leer(u), d=iguales(t,limpiar(t)); return d?u+": "+d:""; }).filter(Boolean);
  if(malos.length){ console.log("❌ al sacar los comentarios cambió el código (scripts/_limpio.js):\n   "+malos.join("\n   ")); process.exit(1); }
  console.log("  sacar los comentarios no cambia el código ("+lista.length+" archivos)"); process.exit(0);
}
const nuevo=armar(false), taller=armar(true), tardios=lista.findIndex(esTaller);
if(lista.slice(tardios).some(u=>!esTaller(u))){ console.log("❌ js/orden.txt: los js/dev-*.js van todos al final (se cargan después del juego)"); process.exit(1); }
/* el juego no puede depender del taller: un jugador no lo tiene */
{ const nom=new Set(); lista.filter(esTaller).forEach(u=>{ for(const m of leer(u).matchAll(/^(?:async )?function (\w+)|^(?:const|let|var) (\w+)/gm)) nom.add(m[1]||m[2]); });
  const malos=[]; lista.filter(u=>!esTaller(u)).forEach(u=>{ limpiar(leer(u)).split("\n").forEach((l,i)=>{ if(/typeof /.test(l)) return; for(const m of l.matchAll(/(?<![.\w"'])(\w+)\(/g)) if(nom.has(m[1])) malos.push(u+":"+(i+1)+" llama a "+m[1]+"()"); }); });
  if(malos.length){ console.log("❌ el juego llama a funciones del taller sin preguntar si están (typeof):\n   "+malos.slice(0,8).join("\n   ")); process.exit(1); } }
if(process.argv.indexOf("--revisar")>=0){
  const actual=fs.existsSync(path.join(RAIZ,"js/juego.js"))?leer("js/juego.js"):"";
  const actualDev=fs.existsSync(path.join(RAIZ,"js/juego-dev.js"))?leer("js/juego-dev.js"):"";
  if(actual!==nuevo||actualDev!==taller){
    console.log("❌ js/juego.js está desactualizado: alguien editó un js/ y no rearmó el paquete. Corre: node scripts/juntar.js");
    process.exit(1);
  }
  const malas=versiones.filter(x=>x.viejo!==x.nuevo).map(x=>x.f);
  if(malas.length){ console.log("❌ la versión de "+malas.join(" y ")+" no es la de js/util.js ("+ver+"). Corre: node scripts/juntar.js"); process.exit(1); }
  /* 7.9155 · presupuesto de peso: lo que baja un celular la primera vez. Si te pasas, revisa qué entró antes de subir el tope */
  const PESO_MAX=1300, kb=Math.round(require("zlib").gzipSync(nuevo).length/1024);
  if(kb>PESO_MAX){ console.log("❌ js/juego.js pesa "+kb+" KB comprimido y el tope es "+PESO_MAX+" KB (scripts/juntar.js ▸ PESO_MAX)"); process.exit(1); }
  console.log("  js/juego.js pesa "+kb+" KB comprimido (tope "+PESO_MAX+")");
  console.log("  js/juego.js al día ("+lista.length+" archivos, "+ver+")");
} else {
  versiones.forEach(x=>{ if(x.viejo!==x.nuevo){ fs.writeFileSync(path.join(RAIZ,x.f),x.nuevo); console.log("  versión "+ver+" puesta en "+x.f); } });
  fs.writeFileSync(path.join(RAIZ,"js/juego.js"),nuevo); fs.writeFileSync(path.join(RAIZ,"js/juego-dev.js"),taller);
  console.log("js/juego.js armado: "+lista.filter(u=>!esTaller(u)).length+" archivos → "+Math.round(nuevo.length/1024)+" KB · js/juego-dev.js: "+Math.round(taller.length/1024)+" KB ("+ver+")");
}
