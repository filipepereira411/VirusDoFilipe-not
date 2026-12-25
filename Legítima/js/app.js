"use strict";

/* ==========================================================================
   App legítima — pré-visualização LOCAL de câmara e microfone
   - Permissão explícita via getUserMedia
   - Sem gravação, sem upload, sem armazenamento, sem pedidos de rede
   - Tracks encerrados ao carregar em Parar ou ao fechar a página
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("video");
    const placeholder = document.getElementById("placeholder");
    const botaoIniciar = document.getElementById("botao-iniciar");
    const botaoParar = document.getElementById("botao-parar");
    const botaoEspelhar = document.getElementById("botao-espelhar");
    const selector = document.getElementById("selector-camara");
    const medidor = document.getElementById("medidor-barra");
    const estado = document.getElementById("estado");
    const erro = document.getElementById("erro");

    let fluxo = null;
    let audioCtx = null;
    let analisador = null;
    let animacao = null;
    let espelhado = true;

    function mostrarErro(mensagem) {
      erro.textContent = mensagem;
      erro.classList.remove("escondido");
      estado.textContent = "Sem fluxo activo.";
    }

    function limparErro() {
      erro.classList.add("escondido");
      erro.textContent = "";
    }

    function parar() {
      if (animacao) window.cancelAnimationFrame(animacao);
      animacao = null;
      if (fluxo) fluxo.getTracks().forEach((t) => t.stop());
      fluxo = null;
      video.srcObject = null;
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
        analisador = null;
      }
      medidor.style.width = "0%";
      placeholder.classList.remove("escondido");
      botaoIniciar.disabled = false;
      botaoParar.disabled = true;
      selector.disabled = true;
      estado.textContent = "Câmara e microfone desligados.";
    }

    async function listarCamaras() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
      try {
        const dispositivos = await navigator.mediaDevices.enumerateDevices();
        const camaras = dispositivos.filter((d) => d.kind === "videoinput");
        selector.innerHTML = "";
        if (camaras.length <= 1) {
          const op = document.createElement("option");
          op.value = "";
          op.textContent = camaras[0] ? camaras[0].label || "Câmara predefinida" : "Sem câmara detectada";
          selector.appendChild(op);
          selector.disabled = true;
          return;
        }
        camaras.forEach((cam, i) => {
          const op = document.createElement("option");
          op.value = cam.deviceId;
          op.textContent = cam.label || `Câmara ${i + 1}`;
          selector.appendChild(op);
        });
        selector.disabled = false;
      } catch {
        selector.disabled = true;
      }
    }

    function medirAudio() {
      if (!analisador) return;
      const dados = new Uint8Array(analisador.frequencyBinCount);
      analisador.getByteTimeDomainData(dados);
      let soma = 0;
      for (const v of dados) soma += (v - 128) ** 2;
      const rms = Math.sqrt(soma / dados.length);
      medidor.style.width = `${Math.min(100, Math.round(rms * 3.2))}%`;
      animacao = window.requestAnimationFrame(medirAudio);
    }

    async function iniciar(deviceId) {
      limparErro();
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        mostrarErro("Este browser não suporta getUserMedia. Use HTTPS ou localhost.");
        return;
      }
      parar();
      estado.textContent = "A pedir permissão ao browser...";
      try {
        const restricoes = {
          video: deviceId ? { deviceId: { exact: deviceId } } : true,
          audio: true,
        };
        fluxo = await navigator.mediaDevices.getUserMedia(restricoes);
        video.srcObject = fluxo;
        placeholder.classList.add("escondido");
        botaoIniciar.disabled = true;
        botaoParar.disabled = false;
        estado.textContent = "Activo · apenas neste separador · sem gravação nem envio.";

        await listarCamaras();
        if (deviceId) selector.value = deviceId;

        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx && fluxo.getAudioTracks().length) {
          audioCtx = new AudioCtx();
          const fonte = audioCtx.createMediaStreamSource(fluxo);
          analisador = audioCtx.createAnalyser();
          analisador.fftSize = 512;
          fonte.connect(analisador);
          medirAudio();
        }
      } catch (err) {
        parar();
        const nome = err && err.name ? err.name : "";
        if (nome === "NotAllowedError" || nome === "PermissionDeniedError") {
          mostrarErro("Permissão recusada. Autorize câmara e microfone nas definições do browser e tente de novo.");
        } else if (nome === "NotFoundError" || nome === "DevicesNotFoundError") {
          mostrarErro("Não foi encontrada câmara ou microfone neste dispositivo.");
        } else {
          mostrarErro(`Não foi possível abrir os dispositivos (${nome || "erro desconhecido"}). Use HTTPS ou localhost.`);
        }
      }
    }

    botaoIniciar.addEventListener("click", () => iniciar());
    botaoParar.addEventListener("click", parar);
    botaoEspelhar.addEventListener("click", () => {
      espelhado = !espelhado;
      video.classList.toggle("espelhado", espelhado);
      botaoEspelhar.textContent = `Espelhar: ${espelhado ? "ON" : "OFF"}`;
    });
    selector.addEventListener("change", () => {
      if (fluxo && selector.value) iniciar(selector.value);
    });
    window.addEventListener("pagehide", parar);
    window.addEventListener("beforeunload", parar);
  });
})();
