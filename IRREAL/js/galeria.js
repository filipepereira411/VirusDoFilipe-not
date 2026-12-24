"use strict";

/* ==========================================================================
   VirusDoFilipe-not v2 — galeria encenada
   Gera miniaturas em <canvas> com formas e cores. Nenhum ficheiro é lido.
   ========================================================================== */

(function () {
  const CORES = [
    ["#311627", "#0d0d16", "#ff5c7a"],
    ["#12252e", "#0b0d14", "#45d9ff"],
    ["#2a2412", "#0e0d14", "#ffcc4d"],
    ["#1b1530", "#0c0c14", "#a78bfa"],
  ];
  const QUANTIDADE = 16;

  function desenharMiniatura(canvas, indice) {
    const ctx = canvas.getContext("2d");
    const [a, b, c] = CORES[indice % CORES.length];
    const w = canvas.width;
    const h = canvas.height;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, a);
    grad.addColorStop(1, b);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Formas geométricas inventadas
    ctx.fillStyle = c;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc((indice * 37) % w, (indice * 53) % h, 26 + (indice % 4) * 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.22;
    ctx.fillRect((indice * 29) % (w - 45), (indice * 41) % (h - 35), 48, 28);
    ctx.globalAlpha = 1;

    ctx.fillStyle = "rgba(255,255,255,0.7)";
    ctx.font = "11px Consolas, monospace";
    ctx.fillText(`#${String(indice + 1).padStart(3, "0")}`, 8, 18);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;
    V.iniciar();

    const grelha = document.getElementById("grelha-fotos");
    const preview = document.getElementById("preview");
    const previewCanvas = document.getElementById("preview-canvas");
    const previewLegenda = document.getElementById("preview-legenda");
    const total = document.getElementById("total-fotos");
    const apagadas = document.getElementById("fotos-apagadas");
    const botaoRestaurar = document.getElementById("botao-restaurar");
    const botaoApagar = document.getElementById("botao-apagar");
    const botoes = [];
    let selecionada = -1;
    let apagadasContador = 0;

    total.textContent = String(QUANTIDADE);
    V.logar("GALERIA SIMULADA: 16 miniaturas desenhadas em canvas.", "aviso");
    V.logar("Fotos reais lidas: 0. Nenhum ficheiro foi tocado.", "ok");

    for (let i = 0; i < QUANTIDADE; i += 1) {
      const codigo = `IMG_${String(i + 1).padStart(3, "0")}_FICTICIA.jpg`;
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "foto";
      const canvas = document.createElement("canvas");
      canvas.width = 150;
      canvas.height = 150;
      desenharMiniatura(canvas, i);
      const legenda = document.createElement("em");
      legenda.textContent = codigo;
      botao.append(canvas, legenda);

      botao.addEventListener("click", () => {
        selecionada = i;
        botoes.forEach((b, j) => b.classList.toggle("selecionada", j === i));
        if (previewCanvas) {
          const ctx = previewCanvas.getContext("2d");
          ctx.clearRect(0, 0, previewCanvas.width, previewCanvas.height);
          ctx.drawImage(canvas, 0, 0, previewCanvas.width, previewCanvas.height);
        }
        preview.classList.add("escondido");
        const caixaReal = document.getElementById("preview-real");
        if (caixaReal) caixaReal.classList.add("escondido");
        if (previewCanvas) previewCanvas.classList.remove("escondido");
        previewLegenda.textContent = `${codigo} · gerada agora · 0 bytes de disco`;
        V.incrementar("fotosVistas");
        V.logar(`"Abertura" fictícia de ${codigo}.`);
      });

      botoes.push(botao);
      grelha.appendChild(botao);
    }

    if (botaoApagar) {
      botaoApagar.addEventListener("click", () => {
        if (selecionada < 0) {
          V.notificar("NENHUMA SELECCÃO", "Escolha uma miniatura inventada primeiro.");
          return;
        }
        const botao = botoes[selecionada];
        if (!botao.classList.contains("apagada")) {
          botao.classList.add("apagada");
          apagadasContador += 1;
          apagadas.textContent = String(apagadasContador);
          V.logar(`"Eliminação" encenada de IMG_${String(selecionada + 1).padStart(3, "0")} (nada foi apagado).`, "aviso");
        }
      });
    }

    if (botaoRestaurar) {
      botaoRestaurar.addEventListener("click", () => {
        botoes.forEach((b) => b.classList.remove("apagada", "selecionada"));
        apagadasContador = 0;
        apagadas.textContent = "0";
        selecionada = -1;
        if (previewCanvas) previewCanvas.classList.add("escondido");
        const caixaReal = document.getElementById("preview-real");
        if (caixaReal) caixaReal.classList.add("escondido");
        preview.classList.remove("escondido");
        previewLegenda.textContent = "Seleccione uma miniatura para ver o 'conteúdo' inventado";
        V.logar("Galeria fictícia reposta.", "ok");
      });
    }

    // ---- Galeria REAL: apenas ficheiros que o próprio utilizador escolher ----
    // Sem upload, sem persistência, sem File System Access API.
    const inputReal = document.getElementById("ficheiros-reais");
    const botaoEscolher = document.getElementById("botao-escolher");
    const botaoLimparReais = document.getElementById("botao-limpar-reais");
    const grelhaReal = document.getElementById("grelha-real");
    const urlsReais = [];

    function limparReais() {
      urlsReais.splice(0).forEach((u) => URL.revokeObjectURL(u));
      if (grelhaReal) grelhaReal.innerHTML = "";
      if (inputReal) inputReal.value = "";
    }

    if (botaoEscolher && inputReal) {
      botaoEscolher.addEventListener("click", () => inputReal.click());
      inputReal.addEventListener("change", () => {
        const ficheiros = Array.from(inputReal.files || []);
        if (ficheiros.length === 0) return;
        limparReais();
        ficheiros.forEach((ficheiro) => {
          if (!ficheiro.type.startsWith("image/")) return;
          const url = URL.createObjectURL(ficheiro);
          urlsReais.push(url);
          const botao = document.createElement("button");
          botao.type = "button";
          botao.className = "foto real";
          const img = document.createElement("img");
          img.src = url;
          img.alt = ficheiro.name;
          const legenda = document.createElement("em");
          legenda.textContent = `${ficheiro.name} · ${(ficheiro.size / 1024).toFixed(0)} KB`;
          botao.append(img, legenda);
          botao.addEventListener("click", () => {
            if (previewCanvas) previewCanvas.classList.add("escondido");
            if (preview) preview.classList.add("escondido");
            const imagem = document.createElement("img");
            imagem.src = url;
            imagem.alt = ficheiro.name;
            imagem.style.width = "100%";
            imagem.style.height = "100%";
            imagem.style.objectFit = "contain";
            const caixa = document.getElementById("preview-real");
            if (caixa) {
              caixa.innerHTML = "";
              caixa.classList.remove("escondido");
              caixa.appendChild(imagem);
            }
            previewLegenda.textContent = `${ficheiro.name} · vista local, nada foi enviado`;
            V.logar(`Foto REAL aberta localmente: ${ficheiro.name} (0 bytes enviados).`, "ok");
          });
          grelhaReal.appendChild(botao);
        });
        V.logar(`${urlsReais.length} foto(s) REAL(is) carregada(s) só neste separador.`, "ok");
      });
    }

    if (botaoLimparReais) botaoLimparReais.addEventListener("click", limparReais);

    V.aoDesinfetar(() => {
      limparReais();
      const caixa = document.getElementById("preview-real");
      if (caixa) { caixa.innerHTML = ""; caixa.classList.add("escondido"); }
      if (botaoRestaurar) botaoRestaurar.click();
    });
  });
})();
