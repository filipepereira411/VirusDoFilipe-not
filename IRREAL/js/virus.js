"use strict";

/* ==========================================================================
   VirusDoFilipe-not v2 — cena principal ("infecção" fictícia)
   Progresso, ficheiros inventados, alertas e contadores apenas no ecrã.
   ========================================================================== */

(function () {
  const PASSOS = [
    ["inicializando teatro de susto...", "ok"],
    ["gerador de nomes fictícios pronto", "ok"],
    ["câmara: SIMULADA (0 pedidos reais)", "aviso"],
    ["galeria: SIMULADA (0 ficheiros lidos)", "aviso"],
    ["dispositivo: SIMULADO (0 permissões reais)", "aviso"],
    ["a gerar alertas dramáticos...", "erro"],
    ["AVISO: isto é uma brincadeira inofensiva (-not)", "aviso"],
    ["prima ESC ou 'Desinfetar' quando quiser", "ok"],
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;

    // Porta de autorização (IRREAL): nada começa sem "Sim".
    const porta = document.getElementById("modal-autorizacao");
    const botaoSim = document.getElementById("autorizar-sim");
    const botaoNao = document.getElementById("autorizar-nao");
    if (porta) {
      if (botaoSim) {
        botaoSim.addEventListener("click", () => {
          porta.classList.add("escondido");
          iniciarCena();
        });
      }
      if (botaoNao) {
        botaoNao.addEventListener("click", () => {
          porta.classList.add("escondido");
          V.desinfetar();
          V.notificar("ACESSO RECUSADO", "Nada foi iniciado. Nenhum acesso ao PC ou periféricos.", true);
        });
      }
      return;
    }
    iniciarCena();

    function iniciarCena() {
    V.iniciar();
    V.logar("VIRUS DO FILIPE v2 (-not) · SIMULAÇÃO SEM DANOS.", "aviso");

    const barra = document.getElementById("barra-progresso");
    const percentagem = document.getElementById("percentagem");
    const tabela = document.getElementById("corpo-ficheiros");
    const modal = document.getElementById("modal-susto");
    const fecharModal = document.getElementById("fechar-modal");
    const desinfetarModal = document.getElementById("desinfetar-modal");
    const botaoAlerta = document.getElementById("botao-alerta");
    const botaoReiniciar = document.getElementById("botao-reiniciar-cena");

    let progresso = 0;
    let passo = 0;
    let alertas = 0;
    let parado = false;

    const MENSAGENS_ALERTA = [
      ["[FICTÍCIO] CÂMARA", "Nenhuma câmara foi acedida — é só texto no ecrã."],
      ["[FICTÍCIO] GALERIA", "Nenhuma foto foi lida — são blocos desenhados."],
      ["[FICTÍCIO] SISTEMA", "Nenhum ficheiro foi tocado. O '-not' vale sempre."],
    ];

    function adicionarFicheiro() {
      if (!tabela || parado) return;
      while (tabela.children.length >= 7) tabela.removeChild(tabela.firstChild);
      const linha = document.createElement("tr");
      const nome = document.createElement("td");
      nome.textContent = V.nomeFicticio();
      const estado = document.createElement("td");
      estado.className = "estado-ficheiro";
      estado.textContent = "A cifrar (encenação)";
      const acao = document.createElement("td");
      acao.textContent = "0 bytes reais";
      linha.append(nome, estado, acao);
      tabela.appendChild(linha);
      window.setTimeout(() => {
        estado.classList.add("concluido");
        estado.textContent = "Cifrado (fictício)";
      }, 1100);
    }

    const temporizador = window.setInterval(() => {
      if (parado) return;
      progresso = Math.min(100, progresso + 2);
      V.aumentarNivel(2);
      V.incrementar("ficheiros", Math.floor(Math.random() * 4) + 1);

      if (barra) barra.style.width = `${progresso}%`;
      if (percentagem) percentagem.textContent = `${progresso}%`;

      if (passo < PASSOS.length && progresso >= ((passo + 1) * 100) / PASSOS.length) {
        V.logar(PASSOS[passo][0], PASSOS[passo][1]);
        passo += 1;
      }
      if (progresso % 12 === 0) adicionarFicheiro();
      if (progresso >= 100) window.clearInterval(temporizador);
    }, 260);

    V.aoDesinfetar(() => {
      parado = true;
      window.clearInterval(temporizador);
      if (barra) barra.classList.add("verde");
      if (tabela) tabela.innerHTML = "";
    });

    // Alerta dramático dispensável (nunca bloqueia o navegador).
    if (modal) {
      window.setTimeout(() => {
        if (V.estado.ativo) modal.classList.remove("escondido");
      }, 6500);
    }

    if (fecharModal) fecharModal.addEventListener("click", () => modal.classList.add("escondido"));
    if (desinfetarModal) {
      desinfetarModal.addEventListener("click", () => {
        modal.classList.add("escondido");
        V.desinfetar();
      });
    }
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && modal) modal.classList.add("escondido");
    });

    if (botaoAlerta) {
      botaoAlerta.addEventListener("click", () => {
        if (!V.estado.ativo) {
          V.notificar("SISTEMA LIMPO", "Reinicie a simulação para gerar novos alertas.", true);
          return;
        }
        const [titulo, texto] = MENSAGENS_ALERTA[alertas % MENSAGENS_ALERTA.length];
        alertas += 1;
        V.notificar(titulo, texto);
        V.logar(`${titulo} — ${texto}`, "erro");
      });
    }

    if (botaoReiniciar) {
      botaoReiniciar.addEventListener("click", () => window.location.reload());
    }
    }
  });
})();
