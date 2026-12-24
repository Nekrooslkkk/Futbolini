/* FUTBOLINI · test/rotas.mjs (7.9158) — partidas dañadas a propósito: cada campo borrado, en null, texto, número, lista u objeto, y cada
   subcampo. Todas tienen que abrir, con plantel, fixture, tabla y caja. Usa probarPartidasRotas() (js/dev-firme.js), la misma del doctor.
     bash test/rotas.sh                 → Colo-Colo y Riquelme, 1 de cada 2 casos (menos de un minuto)
     SALTO=1 bash test/rotas.sh QUU,2027 → todos los casos de ese club */
import { spawn } from "child_process";
let pw; try { pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.mjs"); } catch (e) { try { pw = await import("playwright"); } catch (e2) { console.log("⚠ Sin Playwright: no se prueban las partidas rotas."); process.exit(0); } }
const casos = process.argv.slice(2).length ? process.argv.slice(2) : ["CC,2026", "RIV,2026"], salto = +(process.env.SALTO || 2);
const port = 24000 + Math.floor(Math.random() * 8000), srv = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1"], { stdio: "ignore" });
await new Promise(r => setTimeout(r, 700));
const b = await pw.chromium.launch({ args: ["--no-sandbox"] }); let mal = 0;
await Promise.all(casos.map(async c => {
  const [club, anio] = c.split(","), x = await b.newContext({ serviceWorkers: "block" }), p = await x.newPage();
  await p.goto("http://127.0.0.1:" + port + "/index.html"); await p.waitForFunction(() => typeof nuevaPartida === "function");
  const r = await p.evaluate(([club, anio, salto]) => { nuevaPartida(club, +anio, "historico"); avanzarRapido(true, { delegarCrisis: true }); cerrarModal();
    return probarPartidasRotas({ hondo: true, salto: salto, tope: 240000, pintar: ["escritorio", "plantel", "finanzas", "carrera", "vida", "institucion", "redes"] }); }, [club, anio, salto]);
  if (r.malas.length || r.probados < 300) mal++;
  console.log((r.malas.length ? "❌ " : "✅ ") + c + ": " + r.probados + " de " + r.casos + " daños en " + Math.round(r.ms / 1000) + " s, " + r.malas.length + " no abren"); r.malas.slice(0, 20).forEach(m => console.log("   ❌ " + m));
}));
await b.close(); srv.kill();
console.log(mal ? "❌ PARTIDAS ROTAS con fallas" : "✅ PARTIDAS ROTAS: todas abren"); process.exit(mal ? 1 : 0);
