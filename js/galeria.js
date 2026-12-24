"use strict";

/* ==========================================================================
   VirusDoFilipe-not — galeria encenada
   Nenhuma API de ficheiros, nenhum <input type="file">, nenhum dado lido.
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;
    const grelha = document.getElementById("grelha-fotos");
    const preview = document.getElementById("preview");
    const total = document.getElementById("total-fotos");
    const QUANTIDADE = 12;

    total.textContent = String(QUANTIDADE);
    V.logar("Módulo de galeria SIMULADO carregado.", "aviso");
    V.logar(`${QUANTIDADE} miniaturas inventadas. Nenhum ficheiro real foi lido.`, "ok");

    for (let i = 1; i <= QUANTIDADE; i += 1) {
      const codigo = `FOTO #${String(i).padStart(3, "0")} · SIMULADA`;
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "foto";
      botao.textContent = codigo;
      botao.addEventListener("click", () => {
        preview.textContent = `${codigo} — bloco de cor apenas, sem imagem real.`;
        V.logar(`"Abertura" fictícia de ${codigo}.`);
      });
      grelha.appendChild(botao);
    }
  });
})();
