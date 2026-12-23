/* FUTBOLINI · test/palco.mjs (7.9164) — el modo «Desde el palco» usado de verdad: clics en PC y toques en celular, con el reloj del partido corriendo. */
import { spawn } from "child_process";
let pw; try{ pw=await import("playwright"); }catch(e){ pw=await import("/opt/node22/lib/node_modules/playwright/index.mjs"); }
const port=20000+Math.floor(Math.random()*12000);
const srv=spawn("python3",["-m","http.server",String(port),"--bind","127.0.0.1"],{stdio:"ignore"}); process.on("exit",()=>srv.kill());
let malos=0; const ok=(c,t)=>{ console.log((c?"  ✅ ":"  ❌ ")+t); if(!c) malos++; }; const esperar=ms=>new Promise(r=>setTimeout(r,ms));
let b;
async function corre(nombre,op,toca){
  console.log("· "+nombre); const p=await (await b.newContext(Object.assign({serviceWorkers:"block"},op))).newPage(), errs=[]; p.on("pageerror",e=>errs.push(e.message));
  const pulsa=s=>toca?p.locator(s).first().tap({timeout:6000}):p.locator(s).first().click({timeout:6000});
  await p.goto("http://127.0.0.1:"+port+"/index.html",{waitUntil:"load"}); await p.waitForFunction(()=>typeof nuevaPartida==="function"&&document.getElementById("arranque"),null,{timeout:60000});
  await p.evaluate(()=>{ document.getElementById("arranque").remove(); window.guardar=function(){}; nuevaPartida("CC",2026,"historico"); E.config=Object.assign(E.config||{},{cancha3d:false}); const pt=E.calendario.find(x=>x.local&&x.tipo==="liga"); render(); SEC="calendario"; pantallaPrevia(pt); });
  const cta=await p.locator(".cta-jugar").allTextContents(); ok(cta.length===2&&/Dirigir/.test(cta[0])&&/palco/i.test(cta[1]),"la previa ofrece dos formas: dirigir o el palco");
  await pulsa(".cta-jugar:nth-of-type(2)"); await p.waitForSelector(".palco",{timeout:8000});
  ok(await p.evaluate(()=>P_ACTUAL.modo==="seguir"&&VEL_PARTIDO===1000&&!document.querySelector(".hot-swap,.gritos,.chat-vivo,.apoyo-live")),"no hay órdenes tácticas ni un segundo chat");
  await p.evaluate(()=>{ palcoAbrir(P_ACTUAL,PALCO_CASOS.find(c=>c.id==="nino")); const t=_palMensajeNuevo(P_ACTUAL); t.tipo="spam"; t.texto="prueba de spam"; palcoRepinta(P_ACTUAL); });
  await pulsa('[data-caso="nino"] .btn-aqua'); ok(await p.evaluate(()=>!palcoDe(P_ACTUAL).abiertos.some(x=>x.c.id==="nino")&&/papá/.test(document.querySelector(".pal-ultimo").textContent)),"un caso se resuelve con un toque y dice qué pasó");
  const n0=await p.evaluate(()=>P_ACTUAL.ticker.length); await pulsa(".pal-lista .rev .btn-aqua.rojo"); ok(await p.evaluate(()=>palcoDe(P_ACTUAL).chat.ban.length)===1,"se banea una cuenta desde el chat ("+n0+" mensajes)");
  for(const [i,q] of [[2,"Kiosco|kioscos"],[3,"Informe"],[4,"Entradas"]]){ await pulsa(".pal-tab:nth-child("+i+")"); ok(new RegExp(q).test(await p.locator(".pal-mesa").innerText()),"mesa "+i+" se abre"); }
  await pulsa(".pal-tab:nth-child(2)"); await pulsa('.pal-seg .pal-op:has-text("Caro")'); ok(await p.evaluate(()=>palcoDe(P_ACTUAL).est.precio)==="caro","el precio cambia con un toque");
  const m0=await p.evaluate(()=>P_ACTUAL.min); await p.waitForFunction(m=>P_ACTUAL.min>m+1,m0,{timeout:45000}); ok(true,"el partido sigue corriendo solo");
  const med=await p.evaluate(()=>{ const r=[...document.querySelectorAll(".palco button")].map(x=>x.getBoundingClientRect()).filter(x=>x.width); return {min:Math.min(...r.map(x=>x.height)),sobra:document.documentElement.scrollWidth-innerWidth,corta:[...document.querySelectorAll(".palco .btn-aqua,.palco .pal-op,.palco .pal-tab,.en-palco .btn-aqua")].filter(x=>x.offsetWidth&&x.scrollWidth>x.clientWidth+1).map(x=>x.textContent.trim())}; });
  ok(med.min>=(toca?38:30),"los botones se pueden tocar (el más bajo mide "+Math.round(med.min)+" px)"); ok(med.sobra<=0&&!med.corta.length,"nada se sale ni se corta"+(med.corta.length?": "+med.corta.join(", "):""));
  if(!toca){ const q=await p.locator(".pal-tabs").boundingBox(); await p.evaluate(()=>{ VEL_PARTIDO=60; correrEnVivo(); }); await p.mouse.move(q.x+4,q.y+4); await p.mouse.down(); const m1=await p.evaluate(()=>P_ACTUAL.min); await esperar(500); const m2=await p.evaluate(()=>P_ACTUAL.min); await p.mouse.up(); ok(m1===m2,"con el botón apretado la pantalla espera (no se te va lo que tocas)"); await p.evaluate(()=>{ VEL_PARTIDO=1000; correrEnVivo(); }); }
  if(toca){ await p.evaluate(()=>{ cvEsperar(P_ACTUAL,function(){ pintarPartido(); },3); }); await pulsa('.en-palco .btn-aqua:has-text("4x")'); ok(await p.evaluate(()=>!document.querySelector('.ctrl-sec .btn-aqua:nth-child(3)').classList.contains("gris")),"con un gol a medio mostrar, el control tocado responde al tiro");
    await pulsa('.en-palco .btn-aqua:has-text("banca")'); ok(await p.evaluate(()=>!document.querySelector(".palco,.en-palco")&&/Plan/.test(document.querySelector(".ctrlPartido").textContent)),"y bajar a la banca también"); await p.waitForFunction(()=>!!document.querySelector(".hot-swap"),null,{timeout:20000}).catch(()=>{}); const z=await p.evaluate(()=>({modo:P_ACTUAL.modo,palco:!!document.querySelector(".palco"),ordenes:!!document.querySelector(".hot-swap"),min:P_ACTUAL.min,pausa:PAUSADO,momento:!!MOMENTO_OPS.length,modal:document.body.className,cerrado:!!P_ACTUAL.cerrado})); ok(z.modo==="dirigir"&&!z.palco&&z.ordenes,"«Bajar a la banca»: desde ahí diriges tú"+(z.modo==="dirigir"&&!z.palco&&z.ordenes?"":" "+JSON.stringify(z))); }
  const c0=await p.evaluate(()=>{ cvEsperar(P_ACTUAL,function(){ pintarPartido(); },2); return E.plata; }); await pulsa(".ctrlPartido .btn-aqua.verde"); await p.waitForFunction(()=>P_ACTUAL===null||P_ACTUAL.cerrado,null,{timeout:15000}); await esperar(2700);   /* con una jugada a medio mostrar: antes borraba el resumen final */
  ok(await p.evaluate(()=>!!document.querySelector(".pal-fin")&&!document.querySelector("#vista .ctrlPartido,#vista .palco")),"al final sale el resumen del palco y se van los controles"); ok(await p.evaluate(()=>E.plata)>c0,"la taquilla llegó a la caja");
  ok(!errs.length,"sin errores"+(errs.length?": "+errs.slice(0,3).join(" | "):"")); await p.context().close();
}
try{ await esperar(900); const o={args:["--no-sandbox"]}; if(process.env.CHROME) o.executablePath=process.env.CHROME; try{ b=await pw.chromium.launch(o); }catch(e){ o.executablePath="/opt/pw-browsers/chromium"; b=await pw.chromium.launch(o); }
  await Promise.all([corre("PC, con el mouse",{viewport:{width:1366,height:860}},false),corre("celular, con el dedo",{viewport:{width:390,height:844},isMobile:true,hasTouch:true},true)]);
}catch(e){ ok(false,"error: "+e.message.slice(0,1500)); }
finally{ if(b) await b.close(); srv.kill(); }
console.log(malos?"❌ PALCO con fallas":"✅ PALCO: se juega solo, los botones responden y la cuenta sale al final"); process.exit(malos?1:0);
