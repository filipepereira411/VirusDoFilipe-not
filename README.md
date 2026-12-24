# VirusDoFilipe-not

> **No real é tudo real; no imaginário é simulado.**
> O projecto, os `.exe`, o GitHub e o Vercel são **reais**. O "vírus" é **teatro** — o `-not` garante que não é mau, não mexe no PC nem nos periféricos e não afecta nada.

## Separar REAL do IRREAL

| Camada | Onde | O que é |
| --- | --- | --- |
| **REAL** | `REAL/` | `virus.exe` e `antivirus.exe` (lançadores Windows reais, com diálogo **Sim/Não**), códigos-fonte `.cs` e `REAL/README.md` |
| **IRREAL** | `IRREAL/` | Todo o teatro: `paginas/*.html`, `css/estilo.css`, `js/*.js`, `IRREAL/README.md` |
| Entrada | `index.html` = `virus.html` | Cópia exacta; porta **Sim/Não** antes de iniciar a simulação |
| Servidor / deploy | `server.js`, `vercel.json` | Servem apenas a camada IRREAL; bloqueiam `REAL/` e `.exe` |

## Fluxo com consentimento (Sim/Não)

1. **REAL**: duplo clique em `REAL/virus.exe` ou `REAL/antivirus.exe` → Windows pergunta **Sim/Não**; `Não` fecha sem abrir nada; `Sim` abre a página local.
2. **IRREAL**: a página abre com um portão **Sim/Não** próprio; `Não` desinfeta sem iniciar efeitos; `Sim` inicia a encenação.
3. A qualquer momento: tecla **ESC** ou botão **Desinfetar**.

## Cenas (IRREAL)

- `index.html` / `virus.html` — "infecção" fictícia: glitch, progresso, ficheiros inventados, terminal, alertas flutuantes.
- `IRREAL/paginas/camara.html` — CCTV em `<canvas>`; nunca chama `getUserMedia`.
- `IRREAL/paginas/galeria.html` — galeria **IRREAL** (miniaturas em `<canvas>`) + galeria **REAL** opcional: só se o próprio utilizador clicar em "Escolher fotos reais...", vistas localmente no browser, sem upload, sem guardar e sem alterar ficheiros.
- `IRREAL/paginas/acesso_dispositivo.html` — permissões e "transferência" encenadas.
- `IRREAL/paginas/antivirus.html` — "análise" e "ameaças" inventadas; não inspecciona processos nem periféricos.

## Garantia `-not`

Não pede permissões reais · não lê ficheiros · não mexe no PC, no registo nem nos periféricos (câmara, microfone, teclado, rato, disco) · não envia dados · não propaga · não bloqueia o browser. O `server.js` aplica `Permissions-Policy: camera=(), microphone=(), geolocation=()` e CSP estrita.

## Arranque

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\VirusDoFilipe-not"
node server.js
```

<http://localhost:3000> · ou duplo clique em `REAL/virus.exe` / `REAL/antivirus.exe` / `virus.html`.
Outra porta: `$env:PORT=8080; node server.js`.

## API

`GET /api/estado` → metadados da simulação (`simulacao: true`, `perigoso: false`, `acessoReal: false`, `mexerNoPC: false`, `perifericos: "nenhum"`).

---

Real nos artefactos, simulado no conteúdo. **-not**.
