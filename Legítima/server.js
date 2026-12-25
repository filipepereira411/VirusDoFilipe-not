"use strict";

/* Servidor local sem dependências para a app legítima.
   getUserMedia exige localhost ou HTTPS. */

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3001;
const HOST = process.env.HOST || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

const PERMITIDOS = new Set(["/index.html", "/css/estilo.css", "/js/app.js"]);

http.createServer((req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; media-src 'self' blob:; img-src 'self' data: blob:; " +
      "style-src 'self'; script-src 'self'; base-uri 'self'; form-action 'self'"
  );

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Método não permitido.");
  }

  let rel;
  try { rel = decodeURIComponent(new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname); }
  catch { res.writeHead(400); return res.end(); }
  if (rel === "/") rel = "/index.html";
  if (!PERMITIDOS.has(rel)) { res.writeHead(404); return res.end("Não encontrado."); }

  const file = path.resolve(ROOT, rel.replace(/^\/+/, ""));
  if (!file.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }

  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404); return res.end("Não encontrado."); }
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file)] || "application/octet-stream",
      "Content-Length": stat.size,
    });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}).listen(PORT, HOST, () => {
  console.log(`App legítima em http://${HOST}:${PORT}`);
});
