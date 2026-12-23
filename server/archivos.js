"use strict";
/* ============================================================
   FUTBOLINI · server/archivos.js (7.9158) — qué archivos del juego se entregan por la web, y nada más.
   Lo usan servidor.js (el de tu casa) y server/index.js (el de cuentas).

   Antes se prohibía ("todo menos /server") comparando el texto de la dirección. Con "//server/datos/usuarios.json" o
   "/Server/…" en Windows se saltaba y cualquiera bajaba los correos y las claves cifradas. Ahora es al revés: solo sale
   lo que está en la lista. Una carpeta nueva del juego se agrega en CARPETAS.
   ============================================================ */
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const CARPETAS = ["js", "css", "img", "fonts", "data"];
const SUELTOS = ["index.html", "sw.js", "manifest.webmanifest", "favicon.ico", "robots.txt", "FOTOS.json", "LEEME.txt"];
const MIME = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf",
  ".glb": "model/gltf-binary", ".mp3": "audio/mpeg", ".ogg": "audio/ogg", ".wav": "audio/wav",
  ".txt": "text/plain; charset=utf-8", ".md": "text/plain; charset=utf-8"
};
const SE_COMPRIME = /\.(html|js|css|json|webmanifest|svg|txt|md)$/;

/* de la dirección pedida al archivo real, o null si no es del juego. Se decide sobre la ruta YA resuelta. */
function archivoPublico(raiz, url) {
  let u;
  try { u = decodeURIComponent(String(url || "/").split("?")[0]); } catch (e) { return null; }
  if (u.indexOf("\0") >= 0) return null;
  u = u.replace(/\\/g, "/");
  if (u === "/") u = "/index.html";
  const base = path.resolve(raiz), full = path.resolve(base, "." + path.posix.normalize("/" + u));
  if (!full.startsWith(base + path.sep)) return null;
  const partes = path.relative(base, full).split(path.sep);
  if (partes.some(x => x.startsWith("."))) return null;
  if (partes.length === 1 ? SUELTOS.indexOf(partes[0]) < 0 : CARPETAS.indexOf(partes[0]) < 0) return null;
  try {
    if (!fs.statSync(full).isFile()) return null;
    /* un enlace simbólico dentro de js/ no puede apuntar para afuera */
    const real = fs.realpathSync(full), rb = fs.realpathSync(base);
    if (!real.startsWith(rb + path.sep) || CARPETAS.concat(SUELTOS).indexOf(path.relative(rb, real).split(path.sep)[0]) < 0) return null;
  } catch (e) { return null; }
  return full;
}

/* el juego pesa 4,4 MB en texto y 1,3 MB comprimido: en un celular se nota. Se comprime una vez por versión del archivo. */
const _gz = new Map();
function _comprimido(full, st) {
  const v = st.mtimeMs + ":" + st.size, g = _gz.get(full);
  if (g && g.v === v) return g.buf;
  const buf = zlib.gzipSync(fs.readFileSync(full));
  if (_gz.size > 400) _gz.clear();
  _gz.set(full, { v: v, buf: buf });
  return buf;
}
/* true si respondió */
function servirArchivo(raiz, req, res) {
  const full = archivoPublico(raiz, req.url);
  if (!full) return false;
  const st = fs.statSync(full), ext = path.extname(full).toLowerCase(), etag = '"' + Math.round(st.mtimeMs).toString(36) + "-" + st.size.toString(36) + '"';
  const h = { "Content-Type": MIME[ext] || "application/octet-stream", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "SAMEORIGIN",
    "Content-Security-Policy": "frame-ancestors 'self'", "Referrer-Policy": "strict-origin-when-cross-origin", "Cache-Control": "no-cache", "ETag": etag, "Vary": "Origin, Accept-Encoding" };
  if (req.headers["if-none-match"] === etag) { res.writeHead(304, h); res.end(); return true; }
  let cuerpo;
  if (SE_COMPRIME.test(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) { cuerpo = _comprimido(full, st); h["Content-Encoding"] = "gzip"; }
  else cuerpo = fs.readFileSync(full);
  h["Content-Length"] = cuerpo.length;
  res.writeHead(200, h);
  res.end(req.method === "HEAD" ? undefined : cuerpo);
  return true;
}
module.exports = { archivoPublico, servirArchivo, CARPETAS, SUELTOS };
