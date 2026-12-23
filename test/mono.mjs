/* FUTBOLINI · test/mono.mjs (7.9158) — el mono: toca botones al azar en el juego de verdad y anota lo que se rompe.
   Uso: bash test/mono.sh            (6 partidas, 40 s cada una, en paralelo)
        SEG=120 SEMILLA=7 bash test/mono.sh CC,2026 QUU,2027
   Mira en cada toque: errores de JS, "undefined"/"NaN"/"[object Object]"/{TOKENS} a la vista, pantalla vacía, algo que se sale del ancho
   y quedarse sin nada que tocar. Cada hallazgo trae los últimos toques para repetirlo. */
import { spawn } from "child_process";
import path from "path";
const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const pw = await import(process.env.PLAYWRIGHT || "/opt/node22/lib/node_modules/playwright/index.mjs");
const SEG = Number(process.env.SEG || 40), SEM = Number(process.env.SEMILLA || Math.floor(Date.now() / 864e5) % 1e5);
const LISTA = process.argv.slice(2).length ? process.argv.slice(2) : ["CC,2026,cel", "UCH,2026,pc", "CBL,2027,cel", "SW,2026,pc", "QUU,2027,cel", "RIV,2026,pc", "inicio,0,cel"]   /* inicio = desde la portada, sin partida */;
const port = 20000 + Math.floor(Math.random() * 20000), srv = spawn("python3", ["-m", "http.server", String(port), "--bind", "127.0.0.1"], { cwd: RAIZ, stdio: "ignore" });
await new Promise(r => setTimeout(r, 800));
const b = await pw.chromium.launch({ args: ["--no-sandbox"] });
const hall = new Map(); let toques = 0; const resumen = [];
/* FOTOS=carpeta guarda una foto de cada hallazgo */
function anota(que, ctx, hist, p) { const k = que.replace(/\d+/g, "#").slice(0, 160); if (!hall.has(k)) { hall.set(k, { que, ctx, hist: hist.slice(-8), n: 0 }); if (p && process.env.FOTOS) p.screenshot({ path: path.join(process.env.FOTOS, "mono_" + hall.size + ".png") }).catch(() => {}); } hall.get(k).n++; }
await Promise.all(LISTA.map(async (arg, idx) => {
  const [club, anio, disp] = arg.split(","), cel = (disp || (idx % 2 ? "pc" : "cel")) === "cel", ctx = club + " " + anio + (cel ? " celular" : " PC"), hist = [];
  const c = await b.newContext({ serviceWorkers: "block", viewport: cel ? { width: 390, height: 844 } : { width: 1366, height: 768 }, isMobile: cel, hasTouch: cel });
  const p = await c.newPage(); p.setDefaultTimeout(8000);
  await p.addInitScript(() => { const o = EventTarget.prototype.addEventListener; EventTarget.prototype.addEventListener = function (t) { if (this.nodeType === 1 && /click|pointer|mousedown|touch/.test(t)) this.__oye = 1; return o.apply(this, arguments); }; });
  p.on("pageerror", e => anota("ERROR JS: " + e.message + " · " + String(e.stack || "").split("\n").slice(1, 3).map(x => x.trim().replace(/http:\/\/[^/]+\//, "")).join(" ← "), ctx, hist));
  p.on("console", m => { if (m.type() === "error" && !/Failed to load resource|net::ERR|501/.test(m.text())) anota("CONSOLA: " + m.text().slice(0, 200), ctx, hist); });
  p.on("dialog", d => { (Math.random() < 0.5 ? d.accept("7") : d.dismiss()).catch(() => {}); });
  await p.route(u => !/127\.0\.0\.1/.test(u.hostname), r => r.abort());
  await p.goto("http://127.0.0.1:" + port + "/index.html?sin_dev=1", { waitUntil: "load" }   /* 7.9163 · como un jugador: sin el paquete del taller */);
  await p.waitForFunction(() => typeof nuevaPartida === "function");
  await p.evaluate(({ club, anio, sem }) => {
    const e = document.querySelector("#arranque"); if (e) e.remove();
    let s = sem >>> 0; window.__azar = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    window.open = () => null; HTMLAnchorElement.prototype.click = function () {};
    if (club === "inicio") { E = null; SEC = "escritorio"; render(); return; } nuevaPartida(club, Number(anio), "historico"); SEC = "escritorio"; render();
  }, { club, anio, sem: SEM + idx * 101 });
  const fin = Date.now() + SEG * 1000; let n = 0, secas = 0; const tap = {};
  while (Date.now() < fin) {
    let r;
    try {
      r = await p.evaluate(() => {
        const az = window.__azar, vis = x => { const q = x.getBoundingClientRect(); return q.width > 3 && q.height > 3 && q.bottom > -400 && x.offsetParent !== null && !x.disabled && (!x.checkVisibility || x.checkVisibility()); };
        const fuera = /borrar|eliminar|reiniciar el juego|importar|exportar|bajar|descargar|recargar|cerrar sesi|actualizar el juego|modo papa|abrir en una pesta/i;
        const capa = [].filter.call(document.querySelectorAll(".modal,[role=dialog],.capa-partido" + (innerWidth < 761 ? ",.vd-win:not(.vd-sale)" : "")), x => x.offsetParent !== null || getComputedStyle(x).position === "fixed").pop();
        const raiz = capa && capa.getBoundingClientRect().width > 50 ? capa : document;
        let L = [].filter.call(raiz.querySelectorAll("button,[role=button],summary,select,input[type=checkbox],input[type=range],.sec,.fila-click"), x => vis(x) && !fuera.test(x.textContent + " " + (x.title || "") + " " + (x.getAttribute("aria-label") || "")));
        if (!L.length) return { vacio: true, txt: (raiz === document ? document.body : raiz).innerText.slice(0, 160) };
        const av = L.filter(x => /^\W*(jugar|avanzar|seguir|continuar|siguiente|ir al partido|simular|empezar|aceptar|listo|cerrar|entendido)/i.test(x.textContent.trim()));
        const x = (av.length && az() < 0.3) ? av[Math.floor(az() * av.length)] : L[Math.floor(az() * L.length)];
        window.__x = x; x.scrollIntoView({ block: "center", inline: "center", behavior: "instant" }); return { va: true };
      });
      /* los paneles que estaban fuera de pantalla recién toman su alto al llegar: se baja, se espera un cuadro y se vuelve a centrar */
      if (r.va) { await p.waitForTimeout(40); r = await p.evaluate(() => {
        const az = window.__azar, x = window.__x; if (!x || !x.isConnected) return { nom: "(se repintó)" };
        x.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
        const q = x.getBoundingClientRect(), cx = Math.min(innerWidth - 2, Math.max(1, q.left + q.width / 2)), cy = Math.min(innerHeight - 2, Math.max(1, q.top + q.height / 2)), enc = document.elementFromPoint(cx, cy);
        const nom = (x.textContent.trim() || x.getAttribute("aria-label") || x.title || x.className || x.tagName).replace(/\s+/g, " ").slice(0, 44);
        /* solo se toca lo que un dedo podría tocar. Tapado por una ventana, un aviso o el telón del gol es normal; por otra cosa es un botón que nadie puede usar */
        if (enc && enc !== x && !x.contains(enc) && !enc.contains(x) && !(enc.closest("label") && enc.closest("label").contains(x))) return { tapado: nom + " ← " + enc.tagName.toLowerCase() + "." + String(enc.className.baseVal != null ? enc.className.baseVal : enc.className).slice(0, 40), normal: !!enc.closest("#capa-modal,.modal-fondo,.aviso,#simOverlay,.gol-telon,[class*=momento],[class*=overlay],#capa-gol,#arranque") };
        if (x.tagName === "SELECT") { x.selectedIndex = Math.floor(az() * x.options.length); x.dispatchEvent(new Event("change", { bubbles: true })); }
        else if (x.type === "range") { x.value = az() * (Number(x.max) || 100); x.dispatchEvent(new Event("input", { bubbles: true })); x.dispatchEvent(new Event("change", { bubbles: true })); }
        else { ["pointerdown", "mousedown", "pointerup", "mouseup"].forEach(t => x.dispatchEvent(new (t[0] === "p" ? PointerEvent : MouseEvent)(t, { bubbles: true, cancelable: true, clientX: x.getBoundingClientRect().left + 3, clientY: x.getBoundingClientRect().top + 3 }))); HTMLElement.prototype.click.call(x); }
        return { nom };
      }); }
    } catch (e) { if (/closed|crash/i.test(e.message)) { anota("SE CAYÓ LA PÁGINA: " + e.message.slice(0, 120), ctx, hist); break; } await p.waitForTimeout(150); continue; }
    if (r.tapado) { const kt = r.tapado.replace(/\d+/g, "#"); if (!r.normal) { tap[kt] = (tap[kt] || 0) + 1; if (tap[kt] === 4) anota("BOTÓN TAPADO (4 veces): " + r.tapado, ctx, hist, p); } await p.waitForTimeout(30); continue; }
    if (r.vacio) { if (++secas === 40) anota("SIN NADA QUE TOCAR: «" + r.txt.replace(/\s+/g, " ") + "»", ctx, hist); await p.waitForTimeout(120); continue; }
    secas = 0; n++; hist.push(r.nom); await p.waitForTimeout(25);
    if (n % 3 === 0) {
      const mira = () => p.evaluate(() => {
        const f = [], t = document.body.innerText, q = /(^|[^\wáéíóúñ])(undefined|NaN|\[object Object\]|-?Infinity(?= ?(?:M|%|pts|años)))(?![\wáéíóúñ])|\{[A-Z_]{3,}\}|\bnull\b/.exec(t);
        if (q) f.push("TEXTO ROTO: «" + t.slice(Math.max(0, q.index - 50), q.index + 50).replace(/\s+/g, " ") + "» en " + (typeof SEC !== "undefined" ? SEC : "?"));
        if (innerWidth < 500) { const ch = [].filter.call(document.querySelectorAll("button,select,[role=button],summary"), x => { if (x.offsetParent === null || (x.checkVisibility && !x.checkVisibility())) return false; const r = x.getBoundingClientRect(), g = getComputedStyle(x, "::after"), ex = g.content !== "none" && g.position === "absolute" ? Math.max(0, parseFloat(g.width) - r.width) : 0; /* un ::after que agranda la zona cuenta */ return r.width > 2 && r.height > 2 && (r.height + ex < 24 || r.width + ex < 24); });
          ch.slice(0, 3).forEach(x => { const r = x.getBoundingClientRect(); f.push("BOTÓN CHICO para un dedo: " + (x.id ? "#" + x.id : x.tagName.toLowerCase() + "." + String(x.className).trim().split(/\s+/).join(".")) + " «" + (x.textContent.trim() || x.title || "").slice(0, 20) + "» " + Math.round(r.width) + "×" + Math.round(r.height)); }); }
        /* un botón que nadie escucha (ni él ni los que lo contienen) es un botón de más */
        [...document.querySelectorAll("button,[role=button]")].filter(x => x.offsetParent && !x.disabled && x.type !== "submit" && !x.closest("summary")).forEach(x => { let q = x; while (q && !(q.onclick || q.__oye || q.onpointerdown)) q = q.parentElement; if (!q) f.push("BOTÓN QUE NO HACE NADA: " + (x.id ? "#" + x.id : x.className) + " «" + x.textContent.trim().slice(0, 24) + "»"); });
        const d = document.documentElement.scrollWidth - innerWidth; if (d > 3) { let peor = null; document.querySelectorAll("body *").forEach(x => { const r = x.getBoundingClientRect(); if (r.right > innerWidth + 3 && r.width < innerWidth * 1.6 && (!peor || r.right > peor.r) && getComputedStyle(x).position !== "fixed") peor = { r: r.right, c: x.tagName + "." + String(x.className).slice(0, 40) }; }); f.push("SE SALE DEL ANCHO " + d + " px en " + SEC + " (" + (peor && peor.c) + ")"); }
        const v = document.getElementById("vista"); if (v && v.offsetParent && v.textContent.trim().length < 15 && !document.querySelector(".modal")) f.push("PANTALLA VACÍA en " + SEC + " · " + v.innerHTML.replace(/\s+/g, " ").slice(0, 200));
        return f;
      }).catch(() => []);
      let m = await mira();
      if (m.some(x => /^PANTALLA|^SE SALE|^BOTÓN CHICO/.test(x))) { await p.waitForTimeout(1000); const m2 = await mira(); m = m.filter(x => !/^PANTALLA|^SE SALE|^BOTÓN CHICO/.test(x) || m2.some(y => y.slice(0, 24) === x.slice(0, 24) && !/CHICO/.test(x) || y === x)); }   /* la animación de entrada no cuenta */
      m.forEach(x => anota(x, ctx, hist, p));
    }
  }
  toques += n; const est = await p.evaluate(() => { try { return E ? E.anio + ", fecha " + E.idx + " de " + E.calendario.length + ", " + (E.temporada && E.temporada.pj) + " PJ" : "sin partida"; } catch (e) { return "?"; } }).catch(() => "?");
  resumen.push(ctx + ": " + n + " toques, llegó a " + est); await c.close();
}));
await b.close(); srv.kill();
resumen.forEach(x => console.log("  " + x));
const H = [...hall.values()].sort((a, c) => c.n - a.n);
H.forEach(h => console.log("❌ " + h.que + "\n     " + h.n + "×, " + h.ctx + " · toques: " + h.hist.join(" → ")));
console.log(H.length ? "❌ MONO: " + H.length + " cosa(s) rotas en " + toques + " toques (SEMILLA=" + SEM + ")" : "✅ MONO: " + toques + " toques al azar en " + LISTA.length + " partidas y nada se rompió (SEMILLA=" + SEM + ")");
process.exit(H.length ? 1 : 0);
