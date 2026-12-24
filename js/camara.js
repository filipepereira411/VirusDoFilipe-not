"use strict";

/* ==========================================================================
   VirusDoFilipe-not — câmara encenada
   Nunca chama getUserMedia nem acede a qualquer dispositivo.
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;
    const visor = document.getElementById("visor");
    const texto = document.getElementById("texto-visor");
    const rec = document.getElementById("indicador-rec");
    const alternar = document.getElementById("botao-alternar");
    const capturar = document.getElementById("botao-capturar");
    const miniaturas = document.getElementById("miniaturas");
    const relogioVisor = document.getElementById("relogio-visor");

    let ligado = true;
    let total = 0;

    V.relogio(relogioVisor);
    V.logar("Módulo de câmara SIMULADO carregado.", "aviso");
    V.logar("Nenhum pedido de permissão foi efectuado.", "ok");

    alternar.addEventListener("click", () => {
      ligado = !ligado;
      visor.classList.toggle("desligado", !ligado);
      rec.classList.toggle("escondido", !ligado);
      texto.textContent = ligado ? "SEM SINAL REAL" : "VISOR DESLIGADO";
      alternar.textContent = ligado ? "Desligar visor" : "Ligar visor";
      V.logar(ligado ? "Visor fictício ligado." : "Visor fictício desligado.");
    });

    capturar.addEventListener("click", () => {
      if (!ligado) {
        V.logar("Ligue o visor fictício primeiro.", "aviso");
        return;
      }
      total += 1;
      const cartao = document.createElement("div");
      cartao.className = "miniatura";
      cartao.textContent = `FOTO #${String(total).padStart(3, "0")} · FICTÍCIA`;
      miniaturas.appendChild(cartao);
      V.logar(`"Captura" #${total} inventada (nenhuma imagem real).`, "aviso");
    });
  });
})();
