"use strict";

/* ==========================================================================
   VirusDoFilipe-not v2 — câmara CCTV encenada em <canvas>
   Desenha ruído e silhuetas geradas por código. NUNCA chama getUserMedia.
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const V = window.VirusNot;
    V.iniciar();

    const canvas = document.getElementById("feed");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const visor = document.getElementById("visor");
    const texto = document.getElementById("texto-visor");
    const rec = document.getElementById("indicador-rec");
    const detecao = document.getElementById("caixa-detecao");
    const alternar = document.getElementById("botao-alternar");
    const capturar = document.getElementById("botao-capturar");
    const gravar = document.getElementById("botao-gravar");
    const miniaturas = document.getElementById("miniaturas");
    const relogioVisor = document.getElementById("relogio-visor");

    let ligado = true;
    let aGravar = false;
    let fotograma = 0;
    let tempoGravacao = 0;

    V.relogio(relogioVisor);
    V.logar("CÂMARA 01 — feed CCTV SIMULADO em canvas (sem câmara real).", "aviso");
    V.logar("Nenhum pedido de permissão foi efectuado.", "ok");

    function desenhar() {
      if (!ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      fotograma += 1;

      // Fundo escuro com degradê
      const fundo = ctx.createLinearGradient(0, 0, w, h);
      fundo.addColorStop(0, "#0e0e16");
      fundo.addColorStop(1, "#1a1018");
      ctx.fillStyle = fundo;
      ctx.fillRect(0, 0, w, h);

      // Ruído aleatório (gerado localmente)
      for (let i = 0; i < 700; i += 1) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.12})`;
        ctx.fillRect(x, y, 2, 2);
      }

      // "Silhueta" geométrica que se move devagar
      const cx = w / 2 + Math.sin(fotograma / 48) * 70;
      const cy = h * 0.56 + Math.cos(fotograma / 60) * 12;
      ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 70, 58, 85, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy - 28, 32, 0, Math.PI * 2);
      ctx.fill();

      // Grelha e cruz de mira
      ctx.strokeStyle = "rgba(255, 46, 77, 0.18)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 48) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.beginPath();
      ctx.moveTo(w / 2 - 10, h / 2); ctx.lineTo(w / 2 + 10, h / 2);
      ctx.moveTo(w / 2, h / 2 - 10); ctx.lineTo(w / 2, h / 2 + 10);
      ctx.stroke();

      // Carimbo de tempo fictício
      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      ctx.font = "14px Consolas, monospace";
      ctx.fillText(`CAM-01 · ${V.hora()} · SIMULAÇÃO`, 14, h - 14);

      if (aGravar) {
        ctx.fillStyle = "#ff2e4d";
        ctx.fillText(`REC ${tempoGravacao}s (FICTÍCIO)`, w - 175, h - 14);
      }
    }

    const ciclo = window.setInterval(() => {
      if (!ligado) return;
      desenhar();
      if (aGravar) tempoGravacao += 0.25;
    }, 250);
    desenhar();

    V.aoDesinfetar(() => window.clearInterval(ciclo));

    alternar.addEventListener("click", () => {
      ligado = !ligado;
      visor.classList.toggle("desligado", !ligado);
      rec.classList.toggle("escondido", !ligado);
      detecao.classList.toggle("escondido", !ligado);
      texto.textContent = ligado ? "SEM SINAL REAL · CANVAS" : "VISOR DESLIGADO";
      alternar.textContent = ligado ? "Desligar visor" : "Ligar visor";
      V.logar(ligado ? "Feed fictício ligado." : "Feed fictício desligado.");
    });

    capturar.addEventListener("click", () => {
      if (!ligado) {
        V.logar("Ligue o visor fictício primeiro.", "aviso");
        return;
      }
      const copia = document.createElement("canvas");
      copia.width = 320;
      copia.height = 240;
      const ctxCopia = copia.getContext("2d");
      ctxCopia.drawImage(canvas, 0, 0, copia.width, copia.height);
      const dados = copia.toDataURL("image/png");

      V.incrementar("capturas");
      const cartao = document.createElement("div");
      cartao.className = "miniatura";
      const img = document.createElement("img");
      img.src = dados;
      img.alt = "Captura fictícia gerada em canvas";
      const legenda = document.createElement("span");
      legenda.textContent = `FOTO #${String(V.estado.capturas).padStart(3, "0")} · FICTÍCIA`;
      cartao.append(img, legenda);
      miniaturas.appendChild(cartao);
      V.logar(`"Captura" #${V.estado.capturas} gerada em canvas (nenhuma imagem real).`, "aviso");
    });

    gravar.addEventListener("click", () => {
      if (!ligado) return;
      aGravar = !aGravar;
      tempoGravacao = 0;
      gravar.textContent = aGravar ? "Parar gravação fictícia" : "Gravar 5s (fictício)";
      V.logar(aGravar ? "Gravação ENCENADA iniciada (0 bytes gravados)." : "Gravação encenada parada.", "aviso");
      if (aGravar) {
        window.setTimeout(() => {
          if (aGravar) gravar.click();
        }, 5000);
      }
    });

    if (fotograma === 0) V.aumentarNivel(10);
  });
})();
