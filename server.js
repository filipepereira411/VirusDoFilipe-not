"use strict";

/* ==========================================================================
   VirusDoFilipe-not — servidor HTTP sem dependências (CAMADA REAL)
   - Raiz: index.html e virus.html (cópia exacta), porta de autorização Sim/Não
   - IRREAL/: todo o teatro (paginas/, css/, js/)
   - REAL/: exclusivo do Windows (virus.exe, antivirus.exe, fontes .cs) — NÃO servido
   - Nenhum dado é recolhido, persistido ou enviado para fora
   ========================================================================== */

const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
// Por omissão só localhost. Para servir na rede local (ex.: 192.168.1.88):
//   $env:HOST="0.0.0.0"; node server.js
const HOST = process.env.HOST || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const PAGINAS = new Set([
  "/index.html",
  "/virus.html",
  "/IRREAL/paginas/camara.html",
  "/IRREAL/paginas/galeria.html",
  "/IRREAL/paginas/acesso_dispositivo.html",
  "/IRREAL/paginas/antivirus.html",
]);

// Compatibilidade com os caminhos antigos
const ALIASES = {
  "/camara.html": "/IRREAL/paginas/camara.html",
  "/galeria.html": "/IRREAL/paginas/galeria.html",
  "/acesso_dispositivo.html": "/IRREAL/paginas/acesso_dispositivo.html",
  "/antivirus.html": "/IRREAL/paginas/antivirus.html",
};

function enviarTexto(res, codigo, texto) {
  res.writeHead(codigo, { "Content-Type": "text/plain; charset=utf-8" });
  res.end(texto);
}

function enviarJson(res, codigo, objeto) {
  const corpo = JSON.stringify(objeto);
  res.writeHead(codigo, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(corpo),
  });
  res.end(corpo);
}

function cabecalhosSeguranca(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "same-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; " +
      "script-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  );
}

function handleApi(req, res, pathname) {
  if (req.method !== "GET") return enviarTexto(res, 405, "Método não permitido.");
  if (pathname === "/api/estado") {
    return enviarJson(res, 200, {
      nome: "VirusDoFilipe-not",
      camadaReal: "Windows: REAL/virus.exe e REAL/antivirus.exe (lançadores com Sim/Não)",
      camadaIrreal: "Browser: simulação teatral, sem acessos",
      simulacao: true,
      perigoso: false,
      acessoReal: false,
      mexerNoPC: false,
      perifericos: "nenhum",
      paginas: Array.from(PAGINAS),
      nota: "O sufixo '-not' significa: parece um vírus, não é um vírus.",
    });
  }
  return enviarJson(res, 404, { erro: "Rota não encontrada." });
}

async function servirEstatico(req, res, pathname) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return enviarTexto(res, 405, "Método não permitido.");
  }

  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    return enviarTexto(res, 400, "Pedido inválido.");
  }

  if (rel === "/") rel = "/index.html";

  if (ALIASES[rel]) {
    res.writeHead(302, { Location: ALIASES[rel] });
    return res.end();
  }

  const bloqueado =
    rel.startsWith("/.") ||
    rel.startsWith("/REAL") ||
    rel === "/server.js" ||
    rel.startsWith("/package") ||
    rel === "/README.md" ||
    rel === "/.gitignore" ||
    rel.endsWith(".exe") ||
    rel.endsWith(".cs");
  if (bloqueado) return enviarTexto(res, 404, "Não encontrado.");

  const permitido =
    PAGINAS.has(rel) ||
    /^\/IRREAL\/(css|js)\/[A-Za-z0-9._-]+\.(css|js)$/.test(rel);
  if (!permitido) return enviarTexto(res, 404, "Não encontrado.");

  const filePath = path.resolve(ROOT, rel.replace(/^\/+/, ""));
  if (!filePath.startsWith(ROOT + path.sep)) {
    return enviarTexto(res, 403, "Acesso negado.");
  }

  let stat;
  try {
    stat = await fsp.stat(filePath);
  } catch {
    return enviarTexto(res, 404, "Página não encontrada.");
  }
  if (!stat.isFile()) return enviarTexto(res, 404, "Página não encontrada.");

  const ext = path.extname(filePath).toLowerCase();
  res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
  res.setHeader("Content-Length", stat.size);
  res.setHeader("Cache-Control", ext === ".html" ? "no-cache" : "public, max-age=3600");

  if (req.method === "HEAD") {
    res.writeHead(200);
    return res.end();
  }

  res.writeHead(200);
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  cabecalhosSeguranca(res);

  let url;
  try {
    url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  } catch {
    return enviarTexto(res, 400, "Pedido inválido.");
  }

  if (url.pathname.startsWith("/api/")) {
    return handleApi(req, res, url.pathname);
  }

  servirEstatico(req, res, url.pathname).catch((err) => {
    console.error("[static]", err);
    if (!res.headersSent) enviarTexto(res, 500, "Erro interno do servidor.");
    else res.end();
  });
});

function ipsLocais() {
  const resultado = [];
  for (const entradas of Object.values(os.networkInterfaces())) {
    for (const info of entradas || []) {
      if (info.family === "IPv4" && !info.internal) resultado.push(info.address);
    }
  }
  return resultado;
}

server.listen(PORT, HOST, () => {
  console.log(`VirusDoFilipe-not (simulação) em http://${HOST}:${PORT}`);
  if (HOST === "0.0.0.0" || HOST === "::") {
    for (const ip of ipsLocais()) {
      console.log(`  rede local: http://${ip}:${PORT}`);
    }
  }
});
