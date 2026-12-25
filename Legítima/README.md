# Legítima — pré-visualização local de câmara e microfone

App **legítima**, separada do teatro `-not`. Usa `getUserMedia` com permissão explícita do browser para mostrar a câmara e o nível do microfone **apenas no separador**.

## Privacidade

- **Sem gravação** de vídeo ou áudio (`MediaRecorder` não é usado).
- **Sem upload**: nenhum `fetch`, `XMLHttpRequest`, WebSocket ou beacon.
- **Sem armazenamento**: sem `localStorage`, `sessionStorage`, cookies ou IndexedDB.
- **Sem persistência**: os `MediaStreamTrack` são encerrados ao carregar em *Parar* ou ao fechar a página.
- Requer **HTTPS ou `localhost`** (exigência do browser para `getUserMedia`).

## Arrancar

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\VirusDoFilipe-not\Legítima"
node server.js
```

Abrir <http://localhost:3001> · outra porta: `$env:PORT=8081; node server.js`.
Também disponível em HTTPS no Vercel: https://legitima-camara.vercel.app

## Ficheiros

```text
Legítima/
├── index.html
├── css/estilo.css
├── js/app.js
├── server.js
├── vercel.json
└── README.md
```
