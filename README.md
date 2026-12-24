# VirusDoFilipe-not

> **O "vírus" que não é vírus.** O sufixo `-not` é a garantia: parece um alerta de infecção "a sério", mas é apenas teatro em HTML + CSS + JavaScript.

Projeto de brincadeira / simulação visual, em português de Portugal, sem dependências.

## O que faz (encenação)

- `index.html` — ecrã principal do "VIRUS DO FILIPE": barra de progresso, terminal de mensagens, contador inventado e um alerta dispensável. **É esta a página do "vírus"**; `virus.html` existe apenas como atalho que redirecciona para `index.html`, para a página aparecer sempre como `index.html`.
- `camara.html` — visor falso com efeito de varredura, "REC", relógio e "capturas" inventadas.
- `galeria.html` — grelha de 12 miniaturas geradas por CSS e pré-visualização fictícia.
- `acesso_dispositivo.html` — painel de interruptores de "permissões" que só mudam de texto no ecrã, mais informação pública do browser (idioma, resolução, fuso horário).

## O que NÃO faz (o `-not`)

- Não pede nem obtém permissões de câmara, microfone ou localização.
- Não lê ficheiros, fotos, contactos nem qualquer dado do dispositivo.
- Não envia dados para a rede, não guarda nada em disco e não usa cookies.
- Não modifica o sistema, não se propaga e não bloqueia o navegador.
- Pode sair a qualquer momento com a tecla **ESC** ou com o botão **Desinfetar**.
- O `server.js` reforça isto com `Permissions-Policy: camera=(), microphone=(), geolocation=()` e uma CSP estrita.

## Estrutura

```text
VirusDoFilipe-not/
├── index.html                 # página do "vírus" (aparece como index.html)
├── virus.html                 # atalho -> index.html
├── camara.html                # câmara simulada
├── galeria.html               # galeria simulada
├── acesso_dispositivo.html    # permissões simuladas
├── css/
│   └── estilo.css             # estilo partilhado
├── js/
│   ├── comum.js               # estado, logs, desinfetar, ESC, relógio
│   ├── virus.js               # sequência da página inicial
│   ├── camara.js              # visor e capturas fictícias
│   ├── galeria.js             # miniaturas fictícias
│   └── dispositivo.js         # interruptores fictícios
├── server.js                  # servidor Node sem dependências
└── README.md
```

## Como arrancar

Requer Node >= 18 (sem `npm install`):

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\VirusDoFilipe-not"
node server.js
```

Abrir <http://localhost:3000>. Para usar outra porta: `$env:PORT=8080; node server.js`.

Também funciona como site estático (abrir `index.html` directamente, ou publicar em Vercel/GitHub Pages) — o `server.js` é opcional.

## API

| Rota | Descrição |
| --- | --- |
| `GET /api/estado` | Devolve `{ nome, simulacao: true, perigoso: false, acessoReal: false, paginas, nota }` |

## Segurança do servidor

- APENAS `GET`/`HEAD`.
- Whitelist de ficheiros: páginas conhecidas + `css/*.css` + `js/*.js`.
- Bloqueia `server.js`, `README.md`, `package*`, `.gitignore` e anything que comece por `.` (inclui `.git`, `.env`).
- Cabeçalhos: `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.

---

Feito para dar um susto sem causar qualquer dano. **-not**.
