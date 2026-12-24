"use strict";

/* ==========================================================================
   VirusDoFilipe-not — painel de permissões encenado
   Nenhuma chamada a navigator.mediaDevices, Geolocation, File System Access
   ou qualquer API sensível. Apenas informação pública e não identificável.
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
    const lista = document.getElementById("lista-permissoes");
    const dados = document.getElementById("dados-browser");
    const botaoTudo = document.getElementById("botao-tudo");
    const botaoRevogar = document.getElementById("botao-revogar");

    const estados = new Map();
    const etiquetas = new Map();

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

      const selector = document.createElement("div");
      selector.className = "botoes";

      const alternar = document.createElement("button");
      alternar.type = "button";
      alternar.className = "botao";
      alternar.textContent = "Simular acesso";

      const etiqueta = document.createElement("span");
      etiqueta.className = "estado-permissao";
      etiqueta.textContent = "NÃO AUTORIZADO (REAL)";
      etiquetas.set(nome, etiqueta);

      alternar.addEventListener("click", () => {
        const novo = !estados.get(nome);
        estados.set(nome, novo);
        actualizar(nome);
      });

      selector.append(alternar, etiqueta);
      linha.append(info, selector);
      lista.appendChild(linha);
    });

    function actualizar(nome) {
      const concedido = estados.get(nome);
      const etiqueta = etiquetas.get(nome);
      etiqueta.textContent = concedido
        ? "CONCEDIDO (APENAS NO ECRÃ)"
        : "NÃO AUTORIZADO (REAL)";
      etiqueta.classList.toggle("concedido", concedido);
      V.logar(`${nome}: ${concedido ? '"acesso" encenado' : "encenado desligado"}.`, concedido ? "aviso" : "ok");
    }

    botaoTudo.addEventListener("click", () => {
      MODULOS.forEach(([nome]) => {
        estados.set(nome, true);
        actualizar(nome);
      });
      V.logar('"Acesso total" fictício activado. Nada foi concedido ao browser.', "aviso");
    });

    botaoRevogar.addEventListener("click", () => {
      MODULOS.forEach(([nome]) => {
        estados.set(nome, false);
        actualizar(nome);
      });
      V.logar("Todos os interruptores fictícios repostos.", "ok");
    });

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

    V.logar("Módulo de dispositivo SIMULADO carregado.", "aviso");
    V.logar("Nenhuma permissão real foi solicitada.", "ok");
  });
})();
