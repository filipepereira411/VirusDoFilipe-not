"use strict";

/* ==========================================================================
   FILIPE — filipe.html (ÚNICO ficheiro com dados reais)
   Envio e recebimento EXPLÍCITOS de mensagens de texto via /api/mensagens,
   no mesmo servidor local. Sem leitura de ficheiros, câmara ou microfone,
   sem pedidos a domínios externos, sem armazenamento no browser.
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-mensagem");
    const campo = document.getElementById("campo-mensagem");
    const botaoEnviar = document.getElementById("botao-enviar");
    const botaoLimpar = document.getElementById("botao-limpar");
    const lista = document.getElementById("mensagens");
    const estado = document.getElementById("estado");
    const erro = document.getElementById("erro");

    let temporizador = null;
    let activo = true;

    function mostrarErro(texto) {
      erro.textContent = texto;
      erro.classList.remove("escondido");
    }
    function limparErro() {
      erro.classList.add("escondido");
      erro.textContent = "";
    }

    function renderizar(mensagens) {
      lista.innerHTML = "";
      if (!mensagens.length) {
        const vazio = document.createElement("div");
        vazio.textContent = "Sem mensagens. Escreve uma acima e carrega em «Enviar dados».";
        vazio.style.color = "var(--suave)";
        lista.appendChild(vazio);
        return;
      }
      mensagens.forEach((m) => {
        const linha = document.createElement("div");
        const hora = new Date(m.hora).toLocaleTimeString("pt-PT");
        linha.textContent = `[${hora}] ${m.texto}`;
        lista.appendChild(linha);
      });
      lista.scrollTop = lista.scrollHeight;
    }

    async function receber() {
      if (!activo) return;
      try {
        const resp = await fetch("/api/mensagens", { cache: "no-store" });
        if (!resp.ok) throw new Error("API indisponível");
        const dados = await resp.json();
        renderizar(dados.mensagens || []);
        estado.textContent = `Ligado ao servidor local · ${(dados.mensagens || []).length} mensagem(ns) em memória.`;
        limparErro();
      } catch {
        estado.textContent = "Sem servidor de mensagens activo.";
        mostrarErro(
          "O servidor de mensagens não está disponível nesta origem (por exemplo, no Vercel estático). " +
          "Para enviar e receber dados, arranca o servidor local: node server.js  →  http://localhost:3000/filipe.html"
        );
        pararActualizacao();
      }
    }

    function pararActualizacao() {
      activo = false;
      if (temporizador) window.clearInterval(temporizador);
      temporizador = null;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const texto = campo.value.trim();
      if (!texto) return;
      limparErro();
      botaoEnviar.disabled = true;
      try {
        const resp = await fetch("/api/mensagens", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ texto }),
        });
        if (!resp.ok) throw new Error("Envio falhou");
        campo.value = "";
        await receber();
      } catch {
        mostrarErro("Não foi possível enviar. Arranca o servidor local (node server.js) e abre http://localhost:3000/filipe.html");
      } finally {
        botaoEnviar.disabled = false;
      }
    });

    botaoLimpar.addEventListener("click", async () => {
      try {
        await fetch("/api/mensagens", { method: "DELETE" });
        await receber();
      } catch {
        mostrarErro("Não foi possível limpar: servidor de mensagens indisponível.");
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        pararActualizacao();
        estado.textContent = "Actualização parada (ESC). Nenhum dado foi enviado.";
      }
    });
    window.addEventListener("pagehide", pararActualizacao);

    receber();
    temporizador = window.setInterval(receber, 2000);
  });
})();
