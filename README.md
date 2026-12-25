# FILIPE (-not)

> **No real é tudo real; no imaginário é simulado.**
> O nome é **Filipe** — não "Virus". O projecto, os `.exe`, o `filipe.html`, o GitHub e o Vercel são **reais**. As cenas de susto são **teatro** — o `-not` garante que não é mau, não mexe no PC nem nos periféricos e não afecta nada.

## Camadas

| Camada | Onde | O que é |
| --- | --- | --- |
| **REAL · apps** | `REAL/` | `filipe.exe` (painel único que agrega **todas** as apps em separadores + "ABRIR TUDO"), `instalar-filipe.exe` (instalador opcional com Sim/Não + `DESINSTALAR.bat`), `antivirus.exe`, fontes `.cs`, `REAL/README.md` — todos com diálogo **Sim/Não** e `ESC` |
| **Download na app** | `Transferencias/` | Cópia de `filipe.exe` e `instalar-filipe.exe` para descarregar em `filipe.html` / Vercel (`REAL/` nunca é servido) |
| **REAL · dados** | `filipe.html` | **O único ficheiro que envia e recebe dados**: mensagens de texto explícitas via `/api/mensagens`, só em memória no servidor local. Sem câmara, microfone, ficheiros ou envios escondidos. **Não é um vírus** |
| **REAL · app legítima** | `Legítima/` | Pré-visualização local de câmara e microfone com permissão explícita do browser; sem gravação, upload ou armazenamento |
| **IRREAL · teatro** | `IRREAL/` | Cenas simuladas: `paginas/*.html`, `css/estilo.css`, `js/*.js`, `IRREAL/README.md` |
| Entrada | `index.html` = `virus.html` | Cópia exacta; porta **Sim/Não** antes de iniciar a simulação |
| Servidor / deploy | `server.js`, `vercel.json` | Servem as páginas + API de mensagens e **sincronizam `/REAL`** (download dos `.exe`/`.cs`/`README.md`, nunca execução no servidor) |

## Fluxo com consentimento (Sim/Não)

1. **REAL**: duplo clique em `REAL/filipe.exe` (agrega todas as apps) ou `REAL/antivirus.exe` → Windows pergunta **Sim/Não**; `Não` fecha sem abrir nada; `Sim` abre a janela/separadores.
2. **IRREAL**: a página abre com um portão **Sim/Não** próprio; `Não` desinfeta sem iniciar efeitos; `Sim` inicia a encenação.
3. A qualquer momento: tecla **ESC** ou botão **Desinfetar**.

## Páginas

- `index.html` / `virus.html` — cena principal encenada: glitch, progresso, ficheiros inventados, terminal, alertas flutuantes.
- `filipe.html` — **dados reais e visíveis**: enviar/receber mensagens de texto no servidor local (`node server.js`); sem envios escondidos.
- `IRREAL/paginas/camara.html` — CCTV em `<canvas>`; nunca chama `getUserMedia`.
- `IRREAL/paginas/galeria.html` — galeria **IRREAL** (miniaturas em `<canvas>`) + galeria **REAL** opcional: só se o próprio utilizador clicar em "Escolher fotos reais...", vistas localmente no browser, sem upload, sem guardar e sem alterar ficheiros.
- `IRREAL/paginas/acesso_dispositivo.html` — permissões e "transferência" encenadas.
- `IRREAL/paginas/antivirus.html` — "análise" e "ameaças" inventadas; não inspecciona processos nem periféricos.
- `Legítima/index.html` — app **legítima** de câmara/microfone locais; também em https://legitima-camara.vercel.app

## Garantia

Nas cenas IRREAL: não pede permissões reais · não lê ficheiros · não mexe no PC, no registo nem nos periféricos · não envia dados · não propaga · não bloqueia o browser. `Permissions-Policy: camera=(), microphone=(), geolocation=()` e CSP estrita (excepto em `Legítima/`, onde `camera=(self), microphone=(self)`).

O único envio/recebimento de dados é o que **tu escreves** em `filipe.html`, para o servidor local, em memória.

## Arranque

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\VirusDoFilipe-not"
node server.js
```

<http://localhost:3000> · ou duplo clique em `REAL/filipe.exe` / `REAL/antivirus.exe`.
Outra porta: `$env:PORT=8080; node server.js`.
Servir na rede local (ex.: `192.168.1.88:3000`): `$env:HOST="0.0.0.0"; node server.js`.
App legítima isolada: `cd Legítima; node server.js` → <http://localhost:3001>.

## API

- `GET /api/estado` → metadados (`simulacao: true`, `perigoso: false`, `acessoReal: false`, `mexerNoPC: false`, `perifericos: "nenhum"`).
- `GET /api/mensagens` → lista de mensagens em memória (usada por `filipe.html`).
- `POST /api/mensagens` `{ "texto": "..." }` → adiciona mensagem.
- `DELETE /api/mensagens` → limpa mensagens.

---

Real nos artefactos e nos dados explícitos, simulado no conteúdo. **FILIPE · -not**.
