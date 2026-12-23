"use strict";
/* Servidor principal de Futbolini.
   Hoy: localhost. Mañana: el mismo archivo en el host del 1.0.
   Uso:  node servidor.js
         node servidor.js 8787
*/
const http=require("http");
const fs=require("fs");
const path=require("path");
const {servirArchivo}=require("./server/archivos.js");   /* 7.9158 · solo sale lo que está en su lista */
const ROOT=__dirname;
const PORT=parseInt(process.argv[2],10)||8787;
function versionDelJuego(){
  try{
    const fuente=fs.readFileSync(path.join(ROOT,"js","util.js"),"utf8");
    const match=fuente.match(/const VERSION\s*=\s*["']([^"']+)["']/);
    return match?match[1]:"desconocida";
  }catch(e){ return "desconocida"; }
}
function versionInfo(){ return {nombre:"Futbolini",build:versionDelJuego(),offline:true,ia:"heuristica-local"}; }

/* quién tiene el juego abierto (latido de ~90s) */
const PRESENCIA=new Map();
const PRESENCIA_TTL=90000;
function presenciaN(id){
  const now=Date.now();
  /* 7.9116 · tope de 5000 presentes: alguien mandando ids inventados no llena la memoria */
  if(id && (PRESENCIA.has(String(id).slice(0,80)) || PRESENCIA.size<5000)) PRESENCIA.set(String(id).slice(0,80), now);
  for(const [k,t] of PRESENCIA) if(now-t>PRESENCIA_TTL) PRESENCIA.delete(k);
  return Math.max(1, PRESENCIA.size);
}

function send(res,code,body,type){
  res.writeHead(code,{"Content-Type":type||"text/plain; charset=utf-8","Cache-Control":"no-cache",
    "X-Content-Type-Options":"nosniff","Referrer-Policy":"same-origin",
    "X-Frame-Options":"SAMEORIGIN","Content-Security-Policy":"frame-ancestors 'self'"});   /* 7.9118 · sin clickjacking */
  res.end(body);
}
/* 7.9116 · el cuerpo de un POST tiene tope (8 KB): antes se acumulaba sin límite y se podía llenar la memoria */
function leerCuerpo(req,res,fn){
  let raw="", corto=false;
  req.on("data",c=>{ if(corto) return; raw+=c; if(raw.length>8192){ corto=true; send(res,413,"demasiado grande"); req.destroy(); } });
  req.on("end",()=>{ if(!corto) fn(raw); });
}
function api(req,res){
  if(req.url==="/api/health"||req.url==="/api/version"){
    send(res,200,JSON.stringify(versionInfo()),"application/json; charset=utf-8");
    return true;
  }
  if((req.url||"").split("?")[0]==="/api/presencia"){
    if(req.method==="GET"){
      send(res,200,JSON.stringify({n:presenciaN()}),"application/json; charset=utf-8");
      return true;
    }
    if(req.method==="POST"){
      leerCuerpo(req,res,raw=>{
        let id="";
        try{ id=String(JSON.parse(raw||"{}").id||""); }catch(e){ id=""; }
        send(res,200,JSON.stringify({n:presenciaN(id||"anon")}),"application/json; charset=utf-8");
      });
      return true;
    }
  }
  if(req.url==="/api/pensar" && req.method==="POST"){
    leerCuerpo(req,res,raw=>{
      let j={};
      try{ j=JSON.parse(raw||"{}"); }catch(e){ j={}; }
      const t=String(j.texto||"").toLowerCase();
      let s=0;
      ["vamos","orgullo","ganar","juntos","garra"].forEach(w=>{ if(t.includes(w)) s+=10; });
      ["renunci","desastre","fracaso","asco"].forEach(w=>{ if(t.includes(w)) s-=12; });
      send(res,200,JSON.stringify({
        ok:true, offline:true, sentimiento:s,
        nota:"Heurística local. No llama a ningún modelo de pago."
      }),"application/json; charset=utf-8");
    });
    return true;
  }
  return false;
}
const server=http.createServer((req,res)=>{
  /* 7.9116 · una URL mal formada (/%E0) tiraba el servidor entero: decodeURIComponent lanza y nadie lo atrapaba */
  try{ decodeURIComponent((req.url||"/").split("?")[0]); }catch(e){ send(res,400,"url inválida"); return; }
  if(api(req,res)) return;
  if((req.method==="GET"||req.method==="HEAD")&&servirArchivo(ROOT,req,res)) return;
  send(res,404,"no encontrado");
});
server.requestTimeout=30000; server.headersTimeout=15000;
server.listen(PORT,()=>{
  console.log("Futbolini "+versionDelJuego()+" → http://localhost:"+PORT+"/");
  console.log("API: /api/health  (mismo servidor para el 1.0)");
});
