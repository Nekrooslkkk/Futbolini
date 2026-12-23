"use strict";
/* ============================================================
   FUTBOLINI · server/index.js — backend personal (sin dependencias)
   ── Node puro: http + crypto + fs. Nada de npm install. ──

   Qué hace:
   - Login/registro con contraseña hasheada (scrypt) y token de sesión.
   - Guardar/bajar la partida en la nube (una por usuario).
   - Servir datos vivos para actualizar el juego sin redeploy (/api/datos).
   - Servir el juego estático (index.html, js/, css/) en la misma URL.

   Endurecido (7.56): CORS restringido a ALLOWED_ORIGINS, rate limiting por IP
   (login/registro 10/min, API 120/min) y validación de tamaño/forma del guardado
   (SAVE_MAX, por defecto 2 MB). Variables: ALLOWED_ORIGINS (coma-separado), SAVE_MAX.

   Cómo correr:  PORT=8080 DATA_DIR=./datos ADMIN_KEY=loquesea node index.js
   ============================================================ */

const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const util = require("util");
const { servirArchivo } = require("./archivos.js");   /* 7.9158 · solo sale lo que está en su lista */

const PORT = parseInt(process.env.PORT || "8080", 10);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "datos");
const ADMIN_KEY = process.env.ADMIN_KEY || "";
const TOKEN_TTL = 1000 * 60 * 60 * 24 * 30;
const MAX_BODY = 5 * 1024 * 1024;
const SAVE_MAX = parseInt(process.env.SAVE_MAX || String(2 * 1024 * 1024), 10);  /* 2 MB por partida */
/* CORS: orígenes permitidos (coma-separados en ALLOWED_ORIGINS). Por defecto el
   GitHub Pages del juego + localhost. El propio Railway se sirve same-origin. */
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ||
  "https://nekrooslkkk.github.io,http://localhost:8080,http://127.0.0.1:8080")
  .split(",").map(function (s) { return s.trim(); }).filter(Boolean);
/* rate limiting en memoria por IP (sin dependencias). */
const _rl = new Map();
/* 7.9116 · la IP para el límite de intentos: X-Forwarded-For lo escribe el cliente y se podía inventar uno distinto
   en cada intento (fuerza bruta sin límite). Solo se usa si TRUST_PROXY=1 (detrás de un proxy propio), y en ese caso
   el ÚLTIMO valor, que es el que agrega el proxy. */
const TRUST_PROXY = process.env.TRUST_PROXY === "1";
function ipDe(req) {
  const directa = (req.socket && req.socket.remoteAddress) || "?";
  if (!TRUST_PROXY) return directa;
  const partes = String(req.headers["x-forwarded-for"] || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
  return partes.length ? partes[partes.length - 1] : directa;
}
function limitar(clave, max, ventanaMs) {
  const ahora = Date.now();
  let e = _rl.get(clave);
  if (!e || ahora > e.reset) { e = { n: 0, reset: ahora + ventanaMs }; _rl.set(clave, e); }
  e.n++;
  return e.n > max;   /* true = pasó el límite */
}
setInterval(function () { const ahora = Date.now(); _rl.forEach(function (v, k) { if (ahora > v.reset) _rl.delete(k); }); }, 60000);
const PUBLIC = path.join(__dirname, "..");
function versionDelJuego() {
  try {
    const fuente = fs.readFileSync(path.join(PUBLIC, "js", "util.js"), "utf8");
    const match = fuente.match(/const VERSION\s*=\s*["']([^"']+)["']/);
    return match ? match[1] : "desconocida";
  } catch (e) { return "desconocida"; }
}

fs.mkdirSync(path.join(DATA_DIR, "saves"), { recursive: true });

function rutaUsuarios() { return path.join(DATA_DIR, "usuarios.json"); }
function leerJSON(f, def) { try { return JSON.parse(fs.readFileSync(f, "utf8")); } catch (e) { return def; } }
/* 7.9158 · se escribe al lado y se cambia de un golpe: un corte de luz a medio guardar dejaba el archivo cortado. Solo lo lee el dueño (0600) */
function escribirJSON(f, obj) {
  const tmp = f + "." + process.pid + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(obj), { mode: 0o600 });
  fs.renameSync(tmp, f);
}
/* 7.9158 · si usuarios.json existe y está roto NO se hace como que no hay nadie: el próximo registro borraba todas las cuentas */
function cargarUsuarios() {
  let txt;
  try { txt = fs.readFileSync(rutaUsuarios(), "utf8"); } catch (e) { if (e.code === "ENOENT") return Object.create(null); throw e; }
  return Object.assign(Object.create(null), JSON.parse(txt));
}
function guardarUsuarios(u) { escribirJSON(rutaUsuarios(), u); }
/* un cambio a la vez: con la clave calculándose aparte, dos registros juntos se pisaban */
let _fila = Promise.resolve();
function enFila(fn) { const r = _fila.then(fn); _fila = r.catch(function () {}); return r; }

/* 7.9158 · scrypt fuera del hilo principal: cada intento de entrar congelaba el servidor para todos */
const scrypt = util.promisify(crypto.scrypt);
async function hashPass(pass, salt) {
  salt = salt || crypto.randomBytes(16).toString("hex");
  return salt + ":" + (await scrypt(pass, salt, 64)).toString("hex");
}
const NADIE = "0".repeat(32) + ":" + "0".repeat(128);   /* clave de mentira: un correo que no existe tarda lo mismo que uno que sí */
async function verificarPass(pass, guardado) {
  const [salt, h] = String(guardado).split(":");
  if (!salt || !h) return false;
  const nuevo = await scrypt(pass, salt, 64), viejo = Buffer.from(h, "hex");
  return viejo.length === nuevo.length && crypto.timingSafeEqual(viejo, nuevo);
}
function nuevoToken() { return crypto.randomBytes(24).toString("hex"); }
/* 7.9116 · el token de sesión se guarda como hash: si alguien lee usuarios.json no puede entrar como otro */
function hashToken(t) { return crypto.createHash("sha256").update(String(t)).digest("hex"); }
function igualSeguro(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

function cors(res, origin) {
  /* solo se refleja el origen si está en la lista blanca; si no, se responde con
     el primero permitido (el navegador bloqueará el cruce no autorizado). */
  const permitido = (origin && ALLOWED_ORIGINS.indexOf(origin) >= 0) ? origin : (ALLOWED_ORIGINS[0] || "null");
  res.setHeader("Access-Control-Allow-Origin", permitido);
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-admin-key");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Vary", "Origin");
}
function responder(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "X-Content-Type-Options": "nosniff", "Cache-Control": "no-store" });
  res.end(body);
}
function leerCuerpo(req) {
  return new Promise((resolve, reject) => {
    let data = "", size = 0;
    req.on("data", c => { size += c.length; if (size > MAX_BODY) { reject(new Error("too big")); req.destroy(); } else data += c; });
    req.on("end", () => { try { resolve(data ? JSON.parse(data) : {}); } catch (e) { reject(e); } });
    req.on("error", reject);
  });
}
function usuarioDeToken(req) {
  const auth = req.headers["authorization"] || "";
  const tok = auth.replace(/^Bearer\s+/i, "").trim();
  if (!tok || tok.length > 200) return null;
  const h = hashToken(tok), us = cargarUsuarios();
  for (const email in us) {
    const u = us[email];
    if (sesionesDe(u).some(function (s) { return igualSeguro(s.h, h) && s.exp > Date.now(); })) return { email, u, h };
  }
  return null;
}
/* 7.9158 · hasta 5 aparatos a la vez: entrar desde el celular te botaba del PC. Lee también la sesión única de antes */
const MAX_SESIONES = 5;
function sesionesDe(u) {
  if (Array.isArray(u.sesiones)) return u.sesiones;
  if (u.tokenHash) return [{ h: u.tokenHash, exp: u.tokenExp }];
  return u.token ? [{ h: hashToken(u.token), exp: u.tokenExp }] : [];
}
function abrirSesion(u) {
  const token = nuevoToken(), ahora = Date.now();
  u.sesiones = sesionesDe(u).filter(function (s) { return s.exp > ahora; }).slice(-(MAX_SESIONES - 1)).concat([{ h: hashToken(token), exp: ahora + TOKEN_TTL }]);
  delete u.token; delete u.tokenHash; delete u.tokenExp;
  return token;
}
function claveValida(p) { return p.length >= 8 && p.length <= 200; }
function emailValido(e) { return typeof e === "string" && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e) && e.length <= 120; }

const rutas = {
  "GET /api/salud": async (req, res) => responder(res, 200, { ok: true, servicio: "futbolini", version: versionDelJuego(), hora: new Date().toISOString() }),

  "POST /api/registro": async (req, res) => {
    const b = await leerCuerpo(req);
    const email = String(b.email || "").toLowerCase().trim();
    const pass = String(b.pass || "");
    if (!emailValido(email)) return responder(res, 400, { ok: false, msg: "Correo inválido." });
    if (!claveValida(pass)) return responder(res, 400, { ok: false, msg: "La clave debe tener entre 8 y 200 caracteres." });
    const clave = await hashPass(pass);
    await enFila(function () {
      const us = cargarUsuarios();
      if (us[email]) return responder(res, 409, { ok: false, msg: "Ese correo ya está registrado. Entra en vez de crear." });
      us[email] = { pass: clave, creado: Date.now() };
      const token = abrirSesion(us[email]);
      guardarUsuarios(us);
      responder(res, 200, { ok: true, token, email });
    });
  },

  "POST /api/entrar": async (req, res) => {
    const b = await leerCuerpo(req);
    const email = String(b.email || "").toLowerCase().trim();
    const pass = String(b.pass || "");
    if (!emailValido(email) || !pass || pass.length > 200) return responder(res, 401, { ok: false, msg: "Correo o clave incorrectos." });
    /* 7.9158 · y por cuenta: con muchas direcciones distintas se podían probar claves sin tope */
    if (limitar("cuenta:" + email, 20, 600000)) return responder(res, 429, { ok: false, msg: "Demasiados intentos con ese correo. Espera unos minutos." });
    const antes = cargarUsuarios()[email], bien = await verificarPass(pass, antes ? antes.pass : NADIE);
    if (!antes || !bien) return responder(res, 401, { ok: false, msg: "Correo o clave incorrectos." });
    await enFila(function () {
      const us = cargarUsuarios(), u = us[email];
      if (!u) return responder(res, 401, { ok: false, msg: "Correo o clave incorrectos." });
      const token = abrirSesion(u);
      guardarUsuarios(us);
      responder(res, 200, { ok: true, token, email });
    });
  },

  /* 7.9158 · salir apagaba la sesión solo en el navegador: el token seguía sirviendo 30 días */
  "POST /api/salir": async (req, res) => {
    const sesion = usuarioDeToken(req);
    if (sesion) await enFila(function () {
      const us = cargarUsuarios(), u = us[sesion.email]; if (!u) return;
      u.sesiones = sesionesDe(u).filter(function (s) { return !igualSeguro(s.h, sesion.h); }); delete u.token; delete u.tokenHash; delete u.tokenExp;
      guardarUsuarios(us);
    });
    responder(res, 200, { ok: true });
  },

  "POST /api/subir": async (req, res) => {
    const sesion = usuarioDeToken(req);
    if (!sesion) return responder(res, 401, { ok: false, msg: "Entra a tu cuenta primero." });
    const b = await leerCuerpo(req);
    if (!b || !b.estado || typeof b.estado !== "object" || Array.isArray(b.estado)) return responder(res, 400, { ok: false, msg: "Falta el estado de la partida." });
    const serial = JSON.stringify(b.estado);
    if (serial.length > SAVE_MAX) return responder(res, 413, { ok: false, msg: "La partida es demasiado grande para guardar en la nube." });
    const id = crypto.createHash("sha1").update(sesion.email).digest("hex");
    escribirJSON(path.join(DATA_DIR, "saves", id + ".json"), { estado: b.estado, updated: Date.now() });
    responder(res, 200, { ok: true });
  },

  "GET /api/bajar": async (req, res) => {
    const sesion = usuarioDeToken(req);
    if (!sesion) return responder(res, 401, { ok: false, msg: "Entra a tu cuenta primero." });
    const id = crypto.createHash("sha1").update(sesion.email).digest("hex");
    const save = leerJSON(path.join(DATA_DIR, "saves", id + ".json"), null);
    if (!save) return responder(res, 200, { ok: false, vacio: true, msg: "No hay ninguna partida guardada en la nube todavía." });
    responder(res, 200, { ok: true, estado: save.estado, cuando: save.updated });
  },

  "GET /api/datos": async (req, res) => {
    const datos = leerJSON(path.join(DATA_DIR, "datos.json"), { version: 0, nota: "sin datos remotos" });
    responder(res, 200, { ok: true, datos });
  },

  "POST /api/datos": async (req, res) => {
    if (!ADMIN_KEY || !igualSeguro(req.headers["x-admin-key"] || "", ADMIN_KEY)) return responder(res, 403, { ok: false, msg: "No autorizado." });
    const b = await leerCuerpo(req);
    if (!b || !b.datos || typeof b.datos !== "object" || Array.isArray(b.datos)) return responder(res, 400, { ok: false, msg: "Falta 'datos'." });
    b.datos.version = (b.datos.version || 0);
    escribirJSON(path.join(DATA_DIR, "datos.json"), b.datos);
    responder(res, 200, { ok: true, version: b.datos.version });
  }
};

const server = http.createServer(async (req, res) => {
  cors(res, req.headers.origin);
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }
  const url = (req.url || "/").split("?")[0].replace(/\/{1,64}$/, "") || "/";
  const clave = req.method + " " + url;
  /* rate limiting solo en la API (los estáticos van libres). Login/registro más
     estricto para frenar fuerza bruta. */
  if (url.indexOf("/api/") === 0) {
    const ip = ipDe(req);
    if ((url === "/api/registro" || url === "/api/entrar") && limitar("auth:" + ip, 10, 60000))
      return responder(res, 429, { ok: false, msg: "Demasiados intentos. Espera un minuto." });
    if (limitar("api:" + ip, 120, 60000))
      return responder(res, 429, { ok: false, msg: "Demasiadas peticiones. Espera un momento." });
  }
  const handler = Object.prototype.hasOwnProperty.call(rutas, clave) ? rutas[clave] : null;
  if (handler) {
    try { await handler(req, res); }
    catch (e) { if (!res.headersSent && !res.destroyed) responder(res, e && e.message === "too big" ? 413 : 400, { ok: false, msg: "Error procesando la petición." }); }
    return;
  }
  if ((req.method === "GET" || req.method === "HEAD") && url.indexOf("/api/") !== 0 && servirArchivo(PUBLIC, req, res)) return;
  responder(res, 404, { ok: false, msg: "Ruta no encontrada." });
});
server.requestTimeout = 30000; server.headersTimeout = 15000;   /* 7.9158 · conexiones que mandan de a una letra para ocuparlo todo */
server.listen(PORT, () => console.log("Futbolini server escuchando en :" + PORT + " (datos en " + DATA_DIR + ")"));
