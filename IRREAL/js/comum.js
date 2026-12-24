"use strict";

/* ==========================================================================
   VirusDoFilipe-not v2 — núcleo partilhado
   Estado fictício em sessionStorage, logs, alertas flutuantes e "desinfetar".
   Sem permissões reais, sem rede, sem ficheiros, sem dados pessoais.
   ========================================================================== */

(function () {
  const CHAVE = "virusDoFilipeNot:v2";
  const LIMITE_LOGS = 180;
  const callbacksDesinfetar = [];

  const FUNDO = [
    "relatorio_susto_001.txt", "foto_inexistente_042.png", "sistema_ficticio.dll",
    "notas_da_brincadeira.doc", "imagem_inventada_17.jpg", "processo_dramatico.exe",
    "galeria_nao_real.zip", "registo_fingido.log", "campo_vazio_09.dat",
    "capsula_do_teatro.bin", "ficheiro_que_nao_existe.pdf", "sombra_08.tmp",
  ];

  const VirusNot = {
    estado: {
      ativo: false,
      nivel: 0,
      ficheiros: 0,
      capturas: 0,
      fotosVistas: 0,
      permissoes: 0,
      iniciadoEm: null,
    },

    carregar() {
      try {
        const guardado = JSON.parse(sessionStorage.getItem(CHAVE) || "null");
        if (guardado && typeof guardado === "object") {
          this.estado = Object.assign(this.estado, guardado);
        }
      } catch {
        // Ignorar estado inválido.
      }
      return this.estado.ativo;
    },

    guardar() {
      try {
        sessionStorage.setItem(CHAVE, JSON.stringify(this.estado));
      } catch {
        // Sem armazenamento: continua em memória.
      }
      this.sincronizarIndicadores();
    },

    iniciar() {
      this.carregar();
      if (!this.estado.ativo) {
        this.estado = {
          ativo: true,
          nivel: 0,
          ficheiros: 0,
          capturas: 0,
          fotosVistas: 0,
          permissoes: 0,
          iniciadoEm: new Date().toISOString(),
        };
      }
      document.body.classList.remove("limpo");
      this.guardar();
      this.sincronizarIndicadores();
    },

    aumentarNivel(valor) {
      this.estado.nivel = Math.max(0, Math.min(100, this.estado.nivel + valor));
      this.guardar();
    },

    incrementar(campo, quantidade = 1) {
      this.estado[campo] = (this.estado[campo] || 0) + quantidade;
      this.guardar();
    },

    sincronizarIndicadores() {
      document.querySelectorAll("[data-nivel]").forEach((el) => {
        el.textContent = `${this.estado.nivel}%`;
      });
      document.querySelectorAll("[data-barra-nivel]").forEach((el) => {
        el.style.width = `${this.estado.nivel}%`;
      });
      document.querySelectorAll("[data-contador]").forEach((el) => {
        const campo = el.getAttribute("data-contador");
        el.textContent = String(this.estado[campo] ?? 0);
      });
      document.querySelectorAll("[data-contador-modulo]").forEach((el) => {
        const campo = el.getAttribute("data-contador-modulo");
        el.textContent = `${this.estado[campo] ?? 0} registos encenados`;
      });
    },

    aoDesinfetar(fn) {
      callbacksDesinfetar.push(fn);
    },

    desinfetar() {
      this.estado = {
        ativo: false,
        nivel: 0,
        ficheiros: 0,
        capturas: 0,
        fotosVistas: 0,
        permissoes: 0,
        iniciadoEm: null,
      };
      try {
        sessionStorage.removeItem(CHAVE);
      } catch {
        // Ignorar.
      }
      document.body.classList.add("limpo");
      callbacksDesinfetar.splice(0).forEach((fn) => {
        try { fn(); } catch { /* ignorar */ }
      });
      this.sincronizarIndicadores();

      document.querySelectorAll("#estado-desinfetado").forEach((el) => el.classList.remove("escondido"));
      document.querySelectorAll(".fundo-modal").forEach((el) => el.classList.add("escondido"));
      this.logar("DESINFECÇÃO CONCLUÍDA — nada foi alterado, lido ou enviado.", "ok");
      this.notificar("SISTEMA LIMPO", "Isto nunca passou de uma simulação. Pode reiniciar quando quiser.", true);
    },

    hora() {
      return new Date().toLocaleTimeString("pt-PT", { hour12: false });
    },

    logar(mensagem, tipo) {
      const painel = document.getElementById("terminal");
      if (!painel) return;
      const linha = document.createElement("div");
      linha.className = "linha-log";
      const hora = document.createElement("span");
      hora.className = "hora";
      hora.textContent = `[${this.hora()}] `;
      const texto = document.createElement("span");
      if (tipo) texto.className = tipo;
      texto.textContent = mensagem;
      linha.append(hora, texto);
      painel.appendChild(linha);
      while (painel.children.length > LIMITE_LOGS) painel.removeChild(painel.firstChild);
      painel.scrollTop = painel.scrollHeight;
    },

    notificar(titulo, texto, verde = false) {
      const area = document.getElementById("toasts");
      if (!area) return;
      const toast = document.createElement("div");
      toast.className = `toast${verde ? " verde" : ""}`;
      const forte = document.createElement("strong");
      forte.textContent = titulo;
      const corpo = document.createElement("div");
      corpo.textContent = texto;
      const fechar = document.createElement("button");
      fechar.type = "button";
      fechar.textContent = "Fechar";
      fechar.addEventListener("click", () => toast.remove());
      toast.append(forte, corpo, fechar);
      area.appendChild(toast);
      window.setTimeout(() => toast.remove(), 9000);
    },

    nomeFicticio() {
      return FUNDO[Math.floor(Math.random() * FUNDO.length)];
    },

    relogio(elemento) {
      if (!elemento) return;
      const atualizar = () => { elemento.textContent = this.hora(); };
      atualizar();
      const id = window.setInterval(atualizar, 1000);
      this.aoDesinfetar(() => window.clearInterval(id));
    },

    ligarBotoes() {
      document.querySelectorAll("[data-desinfetar]").forEach((botao) => {
        botao.addEventListener("click", () => this.desinfetar());
      });
      document.querySelectorAll("[data-reiniciar]").forEach((botao) => {
        botao.addEventListener("click", () => {
          const caminho = window.location.pathname.replace(/\\/g, "/");
          const prefixo = caminho.includes("/IRREAL/paginas/") ? "../../" : "";
          window.location.href = `${prefixo}index.html`;
        });
      });
      document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") this.desinfetar();
      });
    },
  };

  window.VirusNot = VirusNot;

  document.addEventListener("DOMContentLoaded", () => {
    VirusNot.ligarBotoes();
    VirusNot.carregar();
    if (VirusNot.estado.ativo) document.body.classList.remove("limpo");
    else document.body.classList.add("limpo");
    VirusNot.sincronizarIndicadores();
    VirusNot.relogio(document.getElementById("relogio-topo"));
  });
})();
