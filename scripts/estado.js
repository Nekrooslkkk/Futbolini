#!/usr/bin/env node
"use strict";
/* ============================================================
   Futbolini · scripts/estado.js — arranque barato de sesión (7.9153)

   Por qué existe: leer PATCHES.md (6000+ líneas) + ChatDeTrabajIA.md (3000+) al empezar cada sesión
   cuesta decenas de miles de tokens y casi nunca hace falta todo. Esto imprime ~60 líneas con lo
   que de verdad se necesita para retomar: versión, ramas, últimos commits, cola de IDEAS, la última
   nota del canal y el estado de los documentos.

   Uso:
     node scripts/estado.js            → resumen de arranque
     node scripts/estado.js --revisar  → solo el chequeo de documentos (sale 1 si algo quedó viejo)
     node scripts/estado.js --parche 7.9150  → imprime SOLO la entrada de ese parche en PATCHES.md
   ============================================================ */
const fs=require("fs"), path=require("path"), cp=require("child_process");
const RAIZ=path.join(__dirname,".."), leer=n=>{ try{ return fs.readFileSync(path.join(RAIZ,n),"utf8"); }catch(e){ return ""; } };
const sh=c=>{ try{ return cp.execSync(c,{cwd:RAIZ,encoding:"utf8",stdio:["ignore","pipe","ignore"]}).trim(); }catch(e){ return ""; } };

const m=/const VERSION="([^"]+)"/.exec(leer("js/util.js"));
const VERSION=m?m[1]:"?";

/* ---- chequeo de documentos: lo que se pudre sin que nadie se dé cuenta ---- */
function revisarDocs(){
  const mal=[], ok=[];
  const patches=leer("PATCHES.md");
  if(!patches.includes("### "+VERSION)) mal.push("PATCHES.md no tiene la entrada '### "+VERSION+"' (se subió VERSION sin documentar el parche)");
  else ok.push("PATCHES.md tiene la entrada de "+VERSION);
  const br=/Versión en juego:\s*\*\*([0-9.]+)\*\*/.exec(leer("BRIEFING.md"));
  if(br && br[1]!==VERSION) mal.push("BRIEFING.md dice 'Versión en juego "+br[1]+"' y el juego es "+VERSION+" (usá 'ver js/util.js' en vez de un número fijo)");
  else ok.push("BRIEFING.md no tiene un número de versión que se pudra");
  const claude=leer("CLAUDE.md");
  /* se ignoran las menciones históricas ("antes `X.md`") */
  const citados=(claude.replace(/antes `[A-Za-z_]+\.md`/g,"").match(/`([A-Za-z_]+\.md)`/g)||[]).map(s=>s.replace(/`/g,"")).filter((v,i,a)=>a.indexOf(v)===i);
  const faltan=citados.filter(f=>!fs.existsSync(path.join(RAIZ,f)));
  if(faltan.length) mal.push("CLAUDE.md cita archivos que no existen: "+faltan.join(", "));
  else ok.push("CLAUDE.md cita "+citados.length+" documentos y existen todos");
  return {mal,ok};
}

if(process.argv.includes("--revisar")){
  const r=revisarDocs();
  r.ok.forEach(x=>console.log("  ✔ "+x));
  r.mal.forEach(x=>console.log("  ✘ "+x));
  process.exit(r.mal.length?1:0);
}

const i=process.argv.indexOf("--parche");
if(i>0){
  const v=process.argv[i+1]||VERSION, t=leer("PATCHES.md"), ini=t.indexOf("### "+v);
  if(ini<0){ console.log("No hay entrada '### "+v+"' en PATCHES.md"); process.exit(1); }
  const fin=t.indexOf("\n### ",ini+5);
  console.log(t.slice(ini,fin<0?undefined:fin));
  process.exit(0);
}

/* ---- resumen de arranque ---- */
const L=[];
L.push("FUTBOLINI "+VERSION+" · rama "+(sh("git rev-parse --abbrev-ref HEAD")||"?")+(sh("git status --short")?" · HAY CAMBIOS SIN COMMIT":" · limpia"));
L.push("", "ÚLTIMOS COMMITS", ...sh("git log --oneline -8").split("\n").map(x=>"  "+x));

const ideas=leer("IDEAS.md"), cola=[];
(ideas.split("## 🔒")[0].match(/^- \[ \] .*$/gm)||[]).forEach(x=>cola.push(x));
L.push("", "COLA DE IDEAS (autónomas, sin tachar)", ...(cola.length?cola.map(x=>"  "+x.slice(0,140)):["  (vacía)"]));

const chat=leer("ChatDeTrabajIA.md"), partes=chat.split(/\n(?=\*\*7\.\d+ )/);
const ultima=partes[partes.length-1]||"";
L.push("", "ÚLTIMA NOTA DEL CANAL (ChatDeTrabajIA.md)", ...ultima.split("\n").slice(0,24).map(x=>"  "+x.slice(0,170)));

const r=revisarDocs();
L.push("", "DOCUMENTOS", ...r.ok.map(x=>"  ✔ "+x), ...r.mal.map(x=>"  ✘ "+x));
L.push("", "PROBAR: node --check js/*.js · bash test/doctor.sh · bash test/correr.sh · al subir VERSION: node scripts/juntar.js",
  "MÁS DETALLE: node scripts/estado.js --parche "+VERSION+"  (una entrada de PATCHES)  ·  grep -n 'palabra' PATCHES.md");
console.log(L.join("\n"));
