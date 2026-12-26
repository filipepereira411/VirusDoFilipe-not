"use strict";

/* ==========================================================================
   FILIPE — Talking John Dog (SIMULADO / -not)
   Mascote em canvas: fala frases, "repete" texto digitado localmente, anima.
   NAO usa microfone, NAO usa camara, NAO le ficheiros, NAO envia rede,
   NAO instala nada e NAO mexe no PC.
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("dog-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;
    const fala = document.getElementById("fala");
    const botaoFalar = document.getElementById("botao-falar");
    const botaoMimar = document.getElementById("botao-mimar");
    const toquesEl = document.getElementById("toques");
    const frasesEl = document.getElementById("frases");
    if (!canvas || !ctx) return;

    const frases = [
      "Olá! Eu sou o John Dog. (-not)",
      "Au au! Isto é só teatro, nada de vírus.",
      "Não mexo no teu PC. Promessa de cão!",
      "Sem câmara, sem microfone, sem ficheiros.",
      "Queres ouvir outra? Carrega em Falar!",
      "Sou inofensivo. O máximo que faço é ladrar em texto.",
      "FILIPE mandou-me dizer: tudo seguro aqui."
    ];

    let toques = 0;
    let totalFrases = 0;
    let boca = 0;
    let piscar = 0;
    let anim = null;

    function desenhar(feliz) {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      // fundo
      ctx.fillStyle = "#0a0f18";
      ctx.fillRect(0, 0, w, h);
      // orelhas
      ctx.fillStyle = "#8a5a2b";
      ctx.beginPath(); ctx.ellipse(95, 110, 38, 60, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(225, 110, 38, 60, 0.2, 0, Math.PI * 2); ctx.fill();
      // cabeça
      ctx.fillStyle = "#c98a52";
      ctx.beginPath(); ctx.ellipse(160, 150, 95, 90, 0, 0, Math.PI * 2); ctx.fill();
      // focinho
      ctx.fillStyle = "#f0d7b8";
      ctx.beginPath(); ctx.ellipse(160, 185, 55, 42, 0, 0, Math.PI * 2); ctx.fill();
      // nariz
      ctx.fillStyle = "#2b1a12";
      ctx.beginPath(); ctx.ellipse(160, 168, 16, 12, 0, 0, Math.PI * 2); ctx.fill();
      // olhos
      const olhoFechado = piscar > 0;
      ctx.fillStyle = "#1a120d";
      if (olhoFechado) {
        ctx.lineWidth = 3; ctx.strokeStyle = "#1a120d";
        ctx.beginPath(); ctx.moveTo(122, 132); ctx.lineTo(142, 132); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(178, 132); ctx.lineTo(198, 132); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(132, 132, feliz ? 7 : 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(188, 132, feliz ? 7 : 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath(); ctx.arc(134, 130, 2, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(190, 130, 2, 0, Math.PI * 2); ctx.fill();
      }
      // boca
      ctx.strokeStyle = "#2b1a12";
      ctx.lineWidth = 3;
      ctx.beginPath();
      const abertura = 6 + boca * 14;
      ctx.ellipse(160, 198, 18, abertura, 0, 0, Math.PI);
      ctx.stroke();
      if (boca > 0.3) {
        ctx.fillStyle = "#d45a72";
        ctx.beginPath(); ctx.ellipse(160, 202, 10, abertura * 0.55, 0, 0, Math.PI); ctx.fill();
      }
      // nome
      ctx.fillStyle = "#ff6a88";
      ctx.font = "bold 16px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("JOHN DOG (-not)", 160, 285);
      ctx.fillStyle = "#7fdca5";
      ctx.font = "12px Consolas, monospace";
      ctx.fillText("inofensivo · sem acesso real", 160, 305);
    }

    function dizer(texto) {
      fala.textContent = texto;
      totalFrases += 1;
      frasesEl.textContent = String(totalFrases);
      V.som("aviso");
      V.logar(`John Dog disse: "${texto}"`, "ok");
      // anima boca
      let frames = 14;
      clearInterval(anim);
      anim = setInterval(() => {
        boca = frames % 2 === 0 ? 0.8 : 0.1;
        frames -= 1;
        if (frames <= 0) { clearInterval(anim); boca = 0; }
        desenhar(true);
      }, 90);
    }

    function falarAleatorio() {
      const texto = frases[Math.floor(Math.random() * frases.length)];
      dizer(texto);
    }

    botaoFalar.addEventListener("click", falarAleatorio);
    botaoMimar.addEventListener("click", () => {
      toques += 1;
      toquesEl.textContent = String(toques);
      piscar = 3;
      desenhar(true);
      dizer("Au! Obrigado pelo mimo. Continuo inofensivo :)");
      setTimeout(() => { piscar = 0; desenhar(false); }, 350);
    });

    canvas.addEventListener("click", () => { botaoMimar.click(); });

    // piscar ocasional
    setInterval(() => {
      if (piscar > 0) return;
      piscar = 1;
      desenhar(false);
      setTimeout(() => { piscar = 0; desenhar(false); }, 140);
    }, 3200);

    V.aoDesinfetar(() => {
      clearInterval(anim);
      boca = 0; piscar = 0; toques = 0; totalFrases = 0;
      toquesEl.textContent = "0";
      frasesEl.textContent = "0";
      fala.textContent = "John Dog foi desinfetado. (nada foi afectado no PC)";
      desenhar(false);
    });

    desenhar(false);
    V.logar("Talking John Dog carregado. Simulação inofensiva (-not).", "aviso");
  });
})();
