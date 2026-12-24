"use strict";

/* ==========================================================================
   VirusDoFilipe-not v2 — consola de permissões encenada
   Nenhuma API sensível é chamada. Apenas informação pública do browser.
   ========================================================================== */

(function () {
  const MODULOS = [
    ["Câmara", "Nenhum fluxo de vídeo é pedido"],
    ["Microfone", "Nenhuma gravação é pedida"],
    ["Localização", "Nenhuma coordenada é pedida"],
    ["Ficheiros", "Nenhum ficheiro é lido"],
    ["Contactos", "Nenhuma lista é acedida"],
  ];

  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;
    V.iniciar();

    const lista = document.getElementById("lista-permissoes");
    const dados = document.getElementById("dados-browser");
    const botaoTudo = document.getElementById("botao-tudo");
    const botaoRevogar = document.getElementById("botao-revogar");
    const barraTransferencia = document.getElementById("barra-transferencia");
    const textoTransferencia = document.getElementById("texto-transferencia");

    const estados = new Map();
    const etiquetas = new Map();
    let transferencia = 0;

    MODULOS.forEach(([nome, descricao]) => {
      estados.set(nome, false);
      const linha = document.createElement("div");
      linha.className = "linha-permissao";

      const info = document.createElement("div");
      const titulo = document.createElement("strong");
      titulo.textContent = nome;
      const nota = document.createElement("small");
      nota.textContent = descricao;
      info.append(titulo, nota);

      const controles = document.createElement("div");
      controles.className = "controles-linha";
      const alternar = document.createElement("button");
      alternar.type = "button";
      alternar.className = "botao";
      alternar.textContent = "Simular acesso";
      const etiqueta = document.createElement("span");
      etiqueta.className = "estado-permissao";
      etiqueta.textContent = "NEGADO (REAL)";
      etiquetas.set(nome, etiqueta);

      alternar.addEventListener("click", () => {
        definir(nome, !estados.get(nome));
      });

      controles.append(alternar, etiqueta);
      linha.append(info, controles);
      lista.appendChild(linha);
    });

    function definir(nome, concedido) {
      estados.set(nome, concedido);
      const etiqueta = etiquetas.get(nome);
      etiqueta.textContent = concedido ? "CONCEDIDO (SÓ NO ECRÃ)" : "NEGADO (REAL)";
      etiqueta.classList.toggle("concedido", concedido);
      etiqueta.classList.toggle("revogado", !concedido);
      V.logar(`${nome}: ${concedido ? '"acesso" encenado' : "interruptor reposto"}.`, concedido ? "aviso" : "ok");
      V.guardar();
    }

    botaoTudo.addEventListener("click", () => {
      MODULOS.forEach(([nome], i) => {
        window.setTimeout(() => definir(nome, true), i * 220);
      });
      V.notificar("ACESSO TOTAL (FICTÍCIO)", "Todos os interruptores mudaram no ecrã. Nada foi concedido.");
      V.logar('"Acesso total" encenado — 0 permissões reais.', "erro");
      V.aumentarNivel(15);
      iniciarTransferencia();
    });

    botaoRevogar.addEventListener("click", () => {
      MODULOS.forEach(([nome]) => definir(nome, false));
      transferencia = 0;
      if (barraTransferencia) barraTransferencia.style.width = "0%";
      if (textoTransferencia) textoTransferencia.textContent = "0 bytes enviados · 0 pedidos de rede";
      V.notificar("PERMISSÕES REPOSTAS", "Nenhum dado saiu do browser em nenhum momento.", true);
    });

    function iniciarTransferencia() {
      transferencia = 0;
      const id = window.setInterval(() => {
        transferencia = Math.min(100, transferencia + 5);
        if (barraTransferencia) barraTransferencia.style.width = `${transferencia}%`;
        if (textoTransferencia) {
          textoTransferencia.textContent = `Transferência encenada: ${transferencia}% · 0 bytes enviados`;
        }
        if (transferencia >= 100) window.clearInterval(id);
      }, 120);
      V.aoDesinfetar(() => window.clearInterval(id));
    }

    const publicos = [
      ["Idioma do browser", navigator.language || "desconhecido"],
      ["Resolução do ecrã", `${window.screen.width} x ${window.screen.height}`],
      ["Fuso horário", Intl.DateTimeFormat().resolvedOptions().timeZone || "desconhecido"],
      ["Página actual", window.location.pathname],
    ];
    publicos.forEach(([rotulo, valor]) => {
      const caixa = document.createElement("div");
      caixa.className = "dado";
      const titulo = document.createElement("span");
      titulo.textContent = rotulo;
      const texto = document.createElement("strong");
      texto.textContent = valor;
      caixa.append(titulo, texto);
      dados.appendChild(caixa);
    });

    V.logar("CONSOLA DE DISPOSITIVO SIMULADA carregada.", "aviso");
    V.logar("Nenhuma permissão real foi solicitada.", "ok");
  });
})();
