"use strict";
/* FUTBOLINI · scripts/_limpio.js — 7.9155 · le saca los comentarios al paquete js/juego.js (los js/ de siempre no se tocan).
   El código del repo se explica solo con sus comentarios, pero el celular los bajaba todos: eran 200 de los 1.500 KB que bajaba.
   Recorre el texto letra por letra sabiendo si está en un texto, una plantilla `…${}…`, una expresión regular o un comentario.
   Conserva los saltos de línea: "js/juego.js:1234" en un error sigue apuntando a la misma línea.
   `iguales(a,b)` compara el árbol del código antes y después (con el analizador que trae Node): si difiere en algo, no se usa. */
const ANTES_REGEX=new Set(["return","typeof","case","in","of","delete","void","throw","new","else","do","instanceof","yield","await"]);
function limpiar(s){
  const o=[]; let i=0, prev="", palabra=""; const n=s.length, pila=[];   /* pila: llaves abiertas dentro de ${} */
  const pon=t=>{ if(t) o.push(t); }, cop=k=>{ pon(s.slice(i,k)); i=k; };
  const letra=()=>{ const u=o.length?o[o.length-1]:""; return /[\w$]/.test(u[u.length-1]||""); };
  while(i<n){ const c=s[i], d=s[i+1];
    if(c==="/"&&d==="*"){ const f=s.indexOf("*/",i+2), t=s.slice(i,f+2), nl=(t.match(/\n/g)||[]).length; i=f+2;
      if(/^\/\* ==== /.test(t)) pon(t); else pon(nl?"\n".repeat(nl):((letra()&&/[\w$]/.test(s[i]||""))?" ":"")); continue; }
    if(c==="/"&&d==="/"){ let f=s.indexOf("\n",i); if(f<0) f=n; i=f; continue; }
    if(c==='"'||c==="'"){ let k=i+1; while(k<n&&s[k]!==c) k+=s[k]==="\\"?2:1; cop(k+1); prev='"'; palabra=""; continue; }
    if(c==="`"||(c==="}"&&pila.length&&pila[pila.length-1]===0)){ if(c==="}") pila.pop(); let k=i+1;
      while(k<n&&s[k]!=="`"){ if(s[k]==="\\"){ k+=2; continue; } if(s[k]==="$"&&s[k+1]==="{") break; k++; }
      if(s[k]==="`"){ cop(k+1); prev='"'; } else { cop(k+2); pila.push(0); prev="{"; } palabra=""; continue; }
    if(c==="/"){ const re=!prev||(/[\w$]/.test(prev)?ANTES_REGEX.has(palabra):!/["\)\]\}]/.test(prev));
      if(re){ let k=i+1, cl=false; while(k<n){ const e=s[k]; if(e==="\\"){ k+=2; continue; } if(e==="[") cl=true; else if(e==="]") cl=false; else if(e==="/"&&!cl) break; k++; }
        k++; while(/[a-z]/i.test(s[k]||"")) k++; cop(k); prev='"'; palabra=""; continue; } }
    if(pila.length){ if(c==="{") pila[pila.length-1]++; else if(c==="}") pila[pila.length-1]--; }
    if(/[\w$\u00a1-\uffff]/.test(c)){ let k=i+1; while(k<n&&/[\w$\u00a1-\uffff]/.test(s[k])) k++; palabra=s.slice(i,k); cop(k); prev="a"; continue; }
    if(c===" "||c==="\t"){ let k=i+1; while(s[k]===" "||s[k]==="\t") k++; if(s[k]==="\n"||k>=n) i=k; else cop(k); continue; }   /* espacios al final de la línea: afuera */
    if(c!=="\n"&&c!=="\r"){ prev=c; palabra=""; }
    pon(c); i++;
  }
  return o.join("");
}
/* necesita node --expose-internals (lo usa scripts/juntar.js --arbol, que corre test/correr.sh) */
function iguales(a,b){
  const ac=require("internal/deps/acorn/acorn/dist/acorn"), op={ecmaVersion:"latest",sourceType:"script",allowReturnOutsideFunction:true};
  const A=ac.parse(a,op), B=ac.parse(b,op), sinPos=(k,v)=>(k==="start"||k==="end")?undefined:(v instanceof RegExp?String(v):(typeof v==="bigint"?String(v):v));
  if(A.body.length!==B.body.length) return "distinta cantidad de instrucciones";
  for(let i=0;i<A.body.length;i++) if(JSON.stringify(A.body[i],sinPos)!==JSON.stringify(B.body[i],sinPos)) return "la instrucción "+(i+1)+" cambió: "+a.slice(A.body[i].start,A.body[i].start+120);
  return "";
}
module.exports={limpiar:limpiar,iguales:iguales};
