"use strict";

/* ==========================================================================
   VirusDoFilipe-not — utilitários partilhados
   Tudo é simulado: sem permissões reais, sem rede, sem ficheiros locais.
   ========================================================================== */

(function () {
  const CHAVE_ESTADO = "virusDoFilipeNot:simulacao";

  const VirusNot = {
    ativo: false,

    iniciar() {
      this.ativo = true;
      try {
        sessionStorage.setItem(CHAVE_ESTADO, "ativo");
      } catch {
        // Armazenamento indisponível: a simulação continua na memória.
      }
    },

    desinfetar() {
      this.ativo = false;
      try {
        sessionStorage.removeItem(CHAVE_ESTADO);
      } catch {
        // Ignorar.
      }
      const aviso = document.getElementById("estado-desinfetado");
      if (aviso) aviso.classList.remove("escondido");
      this.logar("SISTEMA LIMPO — simulação terminada. Nada foi alterado.", "ok");
    },

    restaurar() {
      try {
        this.ativo = sessionStorage.getItem(CHAVE_ESTADO) === "ativo";
      } catch {
        this.ativo = false;
      }
      if (this.ativo) this.logar("Sessão de simulação retomada (apenas neste separador).", "aviso");
      return this.ativo;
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
      painel.scrollTop = painel.scrollHeight;
    },

    ligarBotoes() {
      document.querySelectorAll("[data-desinfetar]").forEach((botao) => {
        botao.addEventListener("click", () => this.desinfetar());
      });
      document.querySelectorAll("[data-reiniciar]").forEach((botao) => {
        botao.addEventListener("click", () => {
          window.location.href = "index.html";
        });
      });
      // Tecla Esc encerra sempre a simulação, em qualquer página.
      document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") this.desinfetar();
      });
    },

    relogio(elemento) {
      if (!elemento) return;
      const atualizar = () => {
        elemento.textContent = this.hora();
      };
      atualizar();
      window.setInterval(atualizar, 1000);
    },
  };

  window.VirusNot = VirusNot;

  document.addEventListener("DOMContentLoaded", () => {
    VirusNot.ligarBotoes();
    VirusNot.restarar();
    VirusNot.relogio(document.getElementById("relogio-topo"));
  });
})();
