"use strict";

/* ==========================================================================
   VirusDoFilipe-not — "infecção" fictícia da página inicial
   Efeitos visuais e temporizadores apenas. Nenhuma acção real no sistema.
   ========================================================================== */

(function () {
  const PASSOS = [
    ["carregando módulo de susto...", "ok"],
    ["câmara: SIMULADA (nenhum pedido de permissão)", "ok"],
    ["galeria: SIMULADA (nenhum ficheiro lido)", "ok"],
    ["dispositivo: SIMULADO (nenhum dado recolhido)", "ok"],
    ["a preparar mensagens dramáticas...", "aviso"],
    ["aviso: isto é apenas uma brincadeira inofensiva", "aviso"],
    ["sequência concluída — prima ESC ou 'Desinfetar' para sair", "ok"],
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;
    V.iniciar();
    V.logar("VIRUS DO FILIPE (versão -not) iniciado: SIMULAÇÃO, não é um vírus.", "aviso");

    const barra = document.getElementById("barra-progresso");
    const percentagem = document.getElementById("percentagem");
    const contador = document.getElementById("contador-ficheiros");
    const modal = document.getElementById("modal-susto");
    const fecharModal = document.getElementById("fechar-modal");
    const desinfetarModal = document.getElementById("desinfetar-modal");

    let progresso = 0;
    let ficheiros = 0;
    let passo = 0;

    const temporizador = window.setInterval(() => {
      progresso = Math.min(100, progresso + 4);
      ficheiros += Math.floor(Math.random() * 7) + 3;

      if (barra) barra.style.width = `${progresso}%`;
      if (percentagem) percentagem.textContent = `${progresso}%`;
      if (contador) contador.textContent = String(ficheiros);

      if (passo < PASSOS.length && progresso >= ((passo + 1) * 100) / PASSOS.length) {
        V.logar(PASSOS[passo][0], PASSOS[passo][1]);
        passo += 1;
      }

      if (progresso >= 100) {
        window.clearInterval(temporizador);
      }
    }, 320);

    // Alerta dramático, mas sempre dispensável e sem bloquear o browser.
    if (modal) {
      window.setTimeout(() => {
        if (V.ativo) modal.classList.remove("escondido");
      }, 5500);
    }

    if (fecharModal) {
      fecharModal.addEventListener("click", () => modal.classList.add("escondido"));
    }
    if (desinfetarModal) {
      desinfetarModal.addEventListener("click", () => {
        modal.classList.add("escondido");
        V.desinfetar();
      });
    }
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && modal) modal.classList.add("escondido");
    });
  });
})();
