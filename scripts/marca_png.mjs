/* FUTBOLINI · scripts/marca_png.mjs (7.9153) — los PNG del ícono (Android no instala con SVG): img/marca/icono-192.png, -512.png y
   el "maskable" (con aire alrededor: Android recorta en círculo). Uso: node scripts/marca_png.mjs (después de scripts/marca.py) */
import fs from "fs"; import path from "path"; import { fileURLToPath } from "url";
let pw; try{ pw=await import("playwright"); }catch(e){ pw=await import("/opt/node22/lib/node_modules/playwright/index.mjs"); }
const R=path.join(path.dirname(fileURLToPath(import.meta.url)),".."), u="data:image/svg+xml;base64,"+fs.readFileSync(path.join(R,"img/icono.svg")).toString("base64");
const b=await pw.chromium.launch({args:["--no-sandbox"]});
for(const [n,t,k] of [["icono-192",192,1],["icono-512",512,1],["icono-maskable-512",512,.74]]){
  const p=await (await b.newContext({viewport:{width:t,height:t}})).newPage();
  await p.setContent('<body style="margin:0;display:grid;place-items:center;width:'+t+'px;height:'+t+'px;background:'+(k<1?"radial-gradient(circle at 50% 50%,#0f6b3a,#021208)":"transparent")+'"><img src="'+u+'" style="width:'+Math.round(t*k)+'px;height:'+Math.round(t*k)+'px"></body>');
  await p.waitForTimeout(200); await p.screenshot({path:path.join(R,"img/marca/"+n+".png"),omitBackground:true}); console.log(n);
}
await b.close();
