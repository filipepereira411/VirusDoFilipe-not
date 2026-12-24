"use strict";

/* ==========================================================================
   VirusDoFilipe-not v2 — antivirus encenado
   Nenhuma verificação real de processos, ficheiros ou periféricos.
   ========================================================================== */

(function () {
  const AMEACAS = [
    "Falso.Alerta.Susto.001",
    "Imaginario.Canvas.Galeria",
    "Teatro.PopUp.Dramatico",
    "Fita.CCTV.Ficticia",
    "Simulacao.Permissao.NaoReal",
    "Nada.Existe.Mesmo.007",
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;
    const porta = document.getElementById("modal-autorizacao");
    const botaoSim = document.getElementById("autorizar-sim");
    const botaoNao = document.getElementById("autorizar-nao");
    if (porta) {
      if (botaoSim) {
        botaoSim.addEventListener("click", () => {
          porta.classList.add("escondido");
          iniciar();
        });
      }
      if (botaoNao) {
        botaoNao.addEventListener("click", () => {
          porta.classList.add("escondido");
          V.desinfetar();
          V.notificar("ACESSO RECUSADO", "Nenhuma análise foi iniciada. Nada no PC foi tocado.", true);
        });
      }
      return;
    }
    iniciar();

    function iniciar() {
      V.iniciar();
      V.relogio(document.getElementById("relogio-topo"));
      V.logar("ANTIVIRUS SIMULADO (-not) · 0 processos reais verificados.", "aviso");
      V.logar("Nenhum ficheiro, periférico ou definição do PC é acedido.", "ok");

      const barra = document.getElementById("barra-analise");
      const percentagem = document.getElementById("percentagem-analise");
      const corpo = document.getElementById("corpo-ameacas");
      const total = document.getElementById("total-ameacas");
      const analisar = document.getElementById("botao-analisar");
      const limpar = document.getElementById("botao-limpar");

      let progresso = 0;
      let encontradas = 0;
      let timer = null;

      function adicionarAmeaca() {
        if (encontradas >= AMEACAS.length) return;
        const nome = AMEACAS[encontradas];
        encontradas += 1;
        total.textContent = String(encontradas);
        const tr = document.createElement("tr");
        const cNome = document.createElement("td");
        cNome.textContent = nome;
        const cEstado = document.createElement("td");
        cEstado.className = "estado-ficheiro";
        cEstado.textContent = "Detectada (inventada)";
        const cImpacto = document.createElement("td");
        cImpacto.textContent = "0 bytes reais";
        tr.append(cNome, cEstado, cImpacto);
        corpo.appendChild(tr);
        V.logar(`"Ameaça" fictícia: ${nome} — não existe no seu PC.`, "erro");
      }

      function parar() {
        if (timer) window.clearInterval(timer);
        timer = null;
      }

      function comecar() {
        parar();
        progresso = 0;
        encontradas = 0;
        total.textContent = "0";
        corpo.innerHTML = "";
        V.logar('Nova "análise" encenada iniciada.', "aviso");
        timer = window.setInterval(() => {
          progresso = Math.min(100, progresso + 5);
          if (barra) barra.style.width = `${progresso}%`;
          if (percentagem) percentagem.textContent = `${progresso}%`;
          if (progresso % 15 === 0) adicionarAmeaca();
          if (progresso >= 100) {
            parar();
            V.logar("Análise encenada concluída: 0 alterações reais.", "ok");
          }
        }, 220);
      }

      V.aoDesinfetar(() => {
        parar();
        if (barra) barra.classList.add("verde");
      });

      if (analisar) analisar.addEventListener("click", comecar);
      if (limpar) {
        limpar.addEventListener("click", () => {
          if (encontradas === 0) {
            V.notificar("NADA A LIMPAR", "Ainda não foram inventadas 'ameaças'.", true);
            return;
          }
          corpo.querySelectorAll("td.estado-ficheiro").forEach((td) => {
            td.classList.add("concluido");
            td.textContent = "Removida (fictício)";
          });
          V.logar("Todas as 'ameaças' inventadas foram 'removidas'. Nada no PC mudou.", "ok");
          V.notificar("SISTEMA LIMPO (SIMULADO)", "0 ficheiros alterados · 0 processos encerrados.", true);
        });
      }

      comecar();
    }
  });
})();
