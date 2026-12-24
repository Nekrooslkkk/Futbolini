"use strict";
/* ============================================================
   FUTBOLINI · scripts/paquete.js (7.9167) — el juego en un solo .zip, listo para llevar
   node scripts/paquete.js [carpeta]   → Futbolini-<versión>.zip
   Sirve para dos cosas: subirlo a itch.io («HTML», marcar «se juega en el navegador») o pasarlo en un pendrive: se descomprime, se abre
   index.html con doble clic y se juega sin internet. Lleva solo lo que el juego usa: nada de pruebas, guías ni código suelto.
   Sin dependencias (el .zip se escribe acá mismo). Los límites que revisa son los de itch.io: 1.000 archivos, 200 MB por archivo, 500 MB en total.
   ============================================================ */
const fs=require("fs"), path=require("path"), zlib=require("zlib"), cp=require("child_process"), R=path.join(__dirname,"..");
const LIM={archivos:1000,uno:200e6,total:500e6};
/* qué va: por carpeta. Los js sueltos ya van dentro de juego.js; se quedan afuera salvo los que el navegador pide por su nombre */
function lista(){
  let todos=[]; try{ todos=cp.execSync("git ls-files",{cwd:R,maxBuffer:1e8,stdio:["ignore","pipe","ignore"]}).toString().split("\n").filter(Boolean); }catch(e){}
  if(!todos.includes("index.html")){ todos=fs.readdirSync(R).filter(f=>fs.statSync(path.join(R,f)).isFile()); const baja=d=>fs.readdirSync(path.join(R,d)).forEach(f=>{ const q=d+"/"+f; if(fs.statSync(path.join(R,q)).isDirectory()) baja(q); else todos.push(q); }); ["css","fonts","js","img"].forEach(baja); }   /* sin git: se mira la carpeta */
  const js=new Set(["js/juego.js","js/juego-dev.js","js/boot-pintar.js","js/papa-armar.js"]), raiz=new Set(["index.html","manifest.webmanifest","sw.js","FOTOS.json"]);
  return todos.filter(f=>raiz.has(f)||js.has(f)||/^(css|fonts|js\/vendor|img)\//.test(f)&&!/\/(LEEME|FOTOS)\.txt$/.test(f)).filter(f=>fs.existsSync(path.join(R,f))).sort();
}
let CRC=null; function crc(b){ if(!CRC){ CRC=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; CRC[n]=c>>>0; } } let c=0xFFFFFFFF; for(let i=0;i<b.length;i++) c=CRC[(c^b[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0; }
/* fecha fija: el mismo código da siempre el mismo .zip */
function zip(L){
  const out=[], dir=[]; let pos=0; const FECHA=(46<<9)|(1<<5)|1;
  L.forEach(([n,b])=>{ const nb=Buffer.from(n,"utf8"), z=zlib.deflateRawSync(b,{level:9}), usa=z.length<b.length?z:b, m=usa===z?8:0, c=crc(b), h=Buffer.alloc(30);
    h.writeUInt32LE(0x04034b50,0); h.writeUInt16LE(20,4); h.writeUInt16LE(0x800,6); h.writeUInt16LE(m,8); h.writeUInt16LE(0,10); h.writeUInt16LE(FECHA,12); h.writeUInt32LE(c,14); h.writeUInt32LE(usa.length,18); h.writeUInt32LE(b.length,22); h.writeUInt16LE(nb.length,26); h.writeUInt16LE(0,28);
    const d=Buffer.alloc(46); d.writeUInt32LE(0x02014b50,0); d.writeUInt16LE(20,4); h.copy(d,6,4,30); d.writeUInt32LE(0,34); d.writeUInt32LE(0,38); d.writeUInt32LE(pos,42); out.push(h,nb,usa); dir.push(d,nb); pos+=30+nb.length+usa.length; });
  const D=Buffer.concat(dir), f=Buffer.alloc(22); f.writeUInt32LE(0x06054b50,0); f.writeUInt16LE(L.length,8); f.writeUInt16LE(L.length,10); f.writeUInt32LE(D.length,12); f.writeUInt32LE(pos,16); return Buffer.concat(out.concat(D,f));
}
const LEEME="FUTBOLINI — futbol chileno: dirige el club, el camarin y tu vida.\r\n\r\nPara jugar: descomprime todo en una carpeta y abre index.html con doble clic (Chrome, Edge o Firefox).\r\nFunciona sin internet. Tu partida queda guardada en ese navegador; para llevarla a otro equipo: Ajustes, Partidas, descargar respaldo.\r\n\r\nEs gratis y para todos. Creditos y licencias de las imagenes: img/FUENTES.md\r\n";
function armar(dest){
  const V=/const VERSION\s*=\s*"([^"]+)"/.exec(fs.readFileSync(path.join(R,"js/util.js"),"utf8"))[1], F=lista(), L=F.map(f=>[f,fs.readFileSync(path.join(R,f))]); L.push(["LEEME.txt",Buffer.from(LEEME)]);
  const mal=[]; if(L.length>LIM.archivos) mal.push(L.length+" archivos (tope "+LIM.archivos+")"); L.forEach(([n,b])=>{ if(b.length>LIM.uno) mal.push(n+" pesa demasiado"); }); if(!F.includes("index.html")) mal.push("falta index.html");
  const z=zip(L); if(z.length>LIM.total) mal.push("pesa más de 500 MB"); if(mal.length){ console.error("❌ "+mal.join(" · ")); process.exit(1); }
  const a=path.join(dest,"Futbolini-"+V+".zip"); fs.mkdirSync(dest,{recursive:true}); fs.writeFileSync(a,z); console.log("✅ "+a+" · "+L.length+" archivos · "+(z.length/1e6).toFixed(1)+" MB"); return a;
}
if(require.main===module) armar(path.resolve(process.argv[2]||"."));
module.exports={armar,lista};
