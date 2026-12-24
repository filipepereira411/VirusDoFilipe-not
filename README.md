# VirusDoFilipe-not

> **No real é tudo real; no imaginário é simulado.**
> O projecto, os ficheiros, o `virus.exe`, o repositório no GitHub e o deploy no Vercel são **reais**.
> O "vírus" dentro deles é **imaginário** — o sufixo `-not` é a garantia: parece um alerta "a sério", mas não é mau e não afecta nada.

Simulação visual de susto, em português de Portugal, sem dependências.

## O que faz (imaginário / encenação)

- `index.html` e `virus.html` — **cópia exacta** da página principal do "VIRUS DO FILIPE": título com glitch, nível de "infecção", contadores inventados, tabela de "ficheiros em cifragem" com nomes fictícios, terminal de eventos e alertas flutuantes dispensáveis.
- `paginas/camara.html` — visor CCTV desenhado em `<canvas>` (ruído, silhueta, caixa de "detecção", REC), "capturas" e "gravação" fictícias. **Nunca chama `getUserMedia`.**
- `paginas/galeria.html` — 16 miniaturas geradas em `<canvas>`, pré-visualização e "eliminação" encenada. **Nenhum ficheiro é lido.**
- `paginas/acesso_dispositivo.html` — consola de permissões com interruptores, "conceder tudo" e barra de "transferência" que **não envia 0 bytes**. Só mostra dados públicos do browser (idioma, resolução, fuso horário).

## O que NÃO faz (`-not`)

- Não pede nem obtém permissões de câmara, microfone ou localização.
- Não lê ficheiros, fotos, contactos nem qualquer dado do dispositivo.
- Não envia dados para a rede, não guarda nada em disco/cookies e não altera o registo.
- Não modifica o sistema, não se propaga e não bloqueia o navegador.
- Sai a qualquer momento com **ESC** ou com o botão **Desinfetar**.
- `server.js` reforça isto com `Permissions-Policy: camera=(), microphone=(), geolocation=()` e CSP estrita.

## `virus.exe` (real, inofensivo)

`virus.exe` é um executável Windows real (PE, ~4 KB), compilado com `csc.exe` a partir de `virus-launcher.cs` incluído neste repo. Faz **uma única coisa**: abrir `virus.html` no browser predefinido. Sem instalador, sem persistência, sem registo, sem rede.

Recompilar (se quiser):

```powershell
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /out:virus.exe virus-launcher.cs
```

> Nota: por não ser assinado, o Windows SmartScreen pode mostrar um aviso ao abrir um `.exe` local. Pode inspecionar o código-fonte em `virus-launcher.cs` ou simplesmente abrir `virus.html` / `index.html` directamente.

## Estrutura (organizada em pastas)

```text
VirusDoFilipe-not/
├── index.html                 # entrada principal (idêntica a virus.html)
├── virus.html                 # cópia exacta de index.html
├── virus.exe                  # launcher real que abre virus.html
├── virus-launcher.cs          # código-fonte do launcher
├── server.js                  # servidor Node sem dependências
├── vercel.json                # deploy estático + aliases
├── README.md
├── .gitignore
├── css/
│   └── estilo.css
├── js/
│   ├── comum.js               # estado, logs, toasts, desinfetar, ESC
│   ├── virus.js               # cena principal
│   ├── camara.js              # feed CCTV em canvas
│   ├── galeria.js             # miniaturas em canvas
│   └── dispositivo.js         # permissões encenadas
└── paginas/
    ├── camara.html
    ├── galeria.html
    └── acesso_dispositivo.html
```

Todos os caminhos são **relativos**, pelo que funciona por `file://` (abrir `virus.exe` ou `index.html`), por `node server.js` e no Vercel.

## Como arrancar

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\VirusDoFilipe-not"
node server.js
```

Abrir <http://localhost:3000>. Outra porta: `$env:PORT=8080; node server.js`.
Ou fazer duplo clique em `virus.exe` / `virus.html`.

## API

| Rota | Descrição |
| --- | --- |
| `GET /api/estado` | Devolve `{ nome, simulacao: true, perigoso: false, acessoReal: false, paginas, nota }` |

## Segurança do servidor

- Apenas `GET`/`HEAD`; whitelist de ficheiros (`index.html`, `virus.html`, `paginas/*.html`, `css/*.css`, `js/*.js`).
- Bloqueia `server.js`, `virus.exe`, `virus-launcher.cs`, `vercel.json`, `README.md`, `package*`, `.gitignore` e tudo o que comece por `.`.
- Aliases `/camara.html`, `/galeria.html`, `/acesso_dispositivo.html` redireccionam (302) para `/paginas/...`.
- Cabeçalhos: `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`.

---

Real nos artefactos, simulado no conteúdo. **-not**.
