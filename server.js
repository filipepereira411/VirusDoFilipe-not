"use strict";

/* ==========================================================================
   VirusDoFilipe-not — servidor HTTP sem dependências
   - Serve index.html (a página do "vírus"), virus.html (redirecciona para
     index.html), camara.html, galeria.html, acesso_dispositivo.html, css/, js/
   - API mínima: GET /api/estado (apenas metadados da simulação)
   - Cabeçalhos de segurança + bloqueio de ficheiros internos
   - Nenhum dado é recolhido, persistido ou enviado para fora
   ========================================================================== */

const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

const PAGINAS = new Set([
  "/index.html",
  "/virus.html",
  "/paginas/camara.html",
  "/paginas/galeria.html",
  "/paginas/acesso_dispositivo.html",
]);

// Compatibilidade com os caminhos antigos (raiz -> paginas/)
const ALIASES = {
  "/camara.html": "/paginas/camara.html",
  "/galeria.html": "/paginas/galeria.html",
  "/acesso_dispositivo.html": "/paginas/acesso_dispositivo.html",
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
  if (req.method !== "GET") {
    return enviarTexto(res, 405, "Método não permitido.");
  }
  if (pathname === "/api/estado") {
    return enviarJson(res, 200, {
      nome: "VirusDoFilipe-not",
      simulacao: true,
      perigoso: false,
      acessoReal: false,
      paginas: ["/index.html", "/virus.html", "/paginas/camara.html", "/paginas/galeria.html", "/paginas/acesso_dispositivo.html"],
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
    rel === "/server.js" ||
    rel.startsWith("/package") ||
    rel === "/README.md" ||
    rel === "/.gitignore";
  if (bloqueado) return enviarTexto(res, 404, "Não encontrado.");

  // Só são servidas as páginas conhecidas e os ficheiros de css/ e js/.
  const permitido =
    PAGINAS.has(rel) ||
    /^\/(css|js)\/[A-Za-z0-9._-]+\.(css|js)$/.test(rel);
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

server.listen(PORT, () => {
  console.log(`VirusDoFilipe-not (simulação) em http://localhost:${PORT}`);
});
