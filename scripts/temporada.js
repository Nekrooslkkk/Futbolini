"use strict";
/* FUTBOLINI · scripts/temporada.js — 7.9157 · revisa las temporadas escritas y crea la del año siguiente.
     node scripts/temporada.js              → revisa todas (también lo hace test/correr.sh)
     node scripts/temporada.js 2027         → una, con su resumen
     node scripts/temporada.js nueva 2028   → crea js/temporada-2028.js con el molde y la agrega a js/orden.txt
   Lee los mismos js/ del juego, sin navegador. Sale con 1 si hay un error. */
const fs=require("fs"), path=require("path"), vm=require("vm"), RAIZ=path.join(__dirname,"..");
const leer=f=>fs.readFileSync(path.join(RAIZ,f),"utf8");
const orden=()=>leer("js/orden.txt").split("\n").map(x=>x.trim()).filter(x=>x&&x[0]!=="#");
function abrir(){
  const nada=function(){ return nada; }, dom=new Proxy(nada,{get:(t,k)=>k===Symbol.toPrimitive?()=>"":(k==="length"?0:dom),set:()=>true,has:()=>true});
  const c={console:{log(){},warn(){},error(){}}, document:dom, localStorage:{getItem:()=>null,setItem(){},removeItem(){},length:0,key:()=>null}, navigator:{userAgent:"node"}, location:{hash:"",search:"",href:""},
    setTimeout:()=>0, clearTimeout(){}, setInterval:()=>0, clearInterval(){}, addEventListener(){}, matchMedia:()=>({matches:false,addEventListener(){}}), requestAnimationFrame:()=>0};
  c.window=c; c.self=c; vm.createContext(c);
  /* solo los datos (js/data-*.js, donde están los planteles) y las temporadas; lo que necesite pantalla se salta */
  orden().filter(f=>/^js\/(util|data[\w-]*|temporadas|temporada-\d{4})\.js$/.test(f)).forEach(f=>{ try{ vm.runInContext(leer(f),c,{filename:f}); }catch(e){ if(/temporada/.test(f)) throw e; } });
  return x=>vm.runInContext(x,c);
}
function revisar(js,anio){
  const T=js("(function(){ const T=temporadaDe("+anio+"); plantelesTemporada(T); return JSON.stringify({e:T.errores,a:T.avisos,r:resumenTemporada(T),n:T.lineas,f:T.fuentes.length}); })()"), t=JSON.parse(T);
  const arch="js/temporada-"+anio+".js", ini=leer(arch).split("\n").findIndex(l=>/temporada\(\d{4},\s*`/.test(l));
  const linea=n=>n?(arch+":"+(ini+n)):arch;
  console.log((t.e.length?"❌":"✅")+" Temporada "+anio+": "+t.n+" líneas"+(t.e.length?", "+t.e.length+" error(es)":", sin errores")+(t.f?"":" · ⚠ sin [FUENTES]"));
  t.e.forEach(x=>console.log("   ❌ "+linea(x.linea)+"  "+x.t));
  t.a.forEach(x=>console.log("   ⚠ "+(x.linea?linea(x.linea)+"  ":"")+x.t));
  return {mal:t.e.length, r:t.r};
}
const arg=process.argv[2];
if(arg==="nueva"){
  const a=+process.argv[3], arch="js/temporada-"+a+".js";
  if(!(a>2026&&a<2100)){ console.log("Se usa así: node scripts/temporada.js nueva 2028"); process.exit(1); }
  if(fs.existsSync(path.join(RAIZ,arch))){ console.log("❌ "+arch+" ya existe: edítalo directamente."); process.exit(1); }
  const L=leer("js/orden.txt"), ant="js/temporada-"+(a-1)+".js\n";
  if(L.indexOf(ant)<0){ console.log("❌ falta la temporada "+(a-1)+": cada una se escribe sobre la anterior."); process.exit(1); }
  const js=abrir(), molde=js("temporadaMolde("+a+")");
  fs.writeFileSync(path.join(RAIZ,arch),js("temporadaArchivo("+a+","+JSON.stringify(molde)+")"));
  fs.writeFileSync(path.join(RAIZ,"js/orden.txt"),L.replace(ant,ant+arch+"\n"));
  console.log("✅ Creado "+arch+" y agregado a js/orden.txt.\n   1. Ábrelo y escribe lo que cambió, una línea por cosa.\n   2. node scripts/temporada.js "+a+"\n   3. node scripts/juntar.js");
} else {
  const js=abrir(), todas=JSON.parse(js("JSON.stringify(temporadasDisponibles())")), L=arg?[+arg]:todas; let mal=0;
  L.forEach(a=>{ if(todas.indexOf(a)<0){ console.log("❌ no hay temporada "+arg+". Están: "+todas.join(", ")); mal++; return; } const r=revisar(js,a); mal+=r.mal; if(arg) r.r.forEach(x=>console.log("   · "+x)); });
  process.exit(mal?1:0);
}
