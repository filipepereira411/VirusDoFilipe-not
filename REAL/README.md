# CAMADA REAL

Aqui está o que é **real** no projecto — ficheiros Windows autênticos, com código-fonte aberto e uma única acção: perguntar **Sim/Não** e abrir uma página local no browser.

| Ficheiro | O que faz |
| --- | --- |
| `virus.exe` | Diálogo **Sim/Não** → amigo virtual estilo BonziBuddy (janela pequena com frases, `Fechar (ESC)`, botão "Abrir simulação"). Também copiado para `Downloads\virus.exe` a pedido |
| `virus-launcher.cs` | Código-fonte de `virus.exe` |
| `antivirus.exe` | Diálogo **Sim/Não** → abre `../IRREAL/paginas/antivirus.html` |
| `antivirus-launcher.cs` | Código-fonte de `antivirus.exe` |

## O que NÃO fazem

- Não mexem no PC, não alteram registo, não instalam nada, não criam persistência.
- Não acedem a câmara, microfone, teclado, rato, disco ou qualquer periférico.
- Não enviam dados para a rede, não terminam processos, não se propagam.
- Se escolher **Não**, fecham sem abrir nada.

Ambos usam apenas `MessageBox` (Win32 `user32.dll`) + `Process.Start` com `UseShellExecute`, e são servidos **nunca** pelo `server.js` nem pelo Vercel.

Compilar:

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\VirusDoFilipe-not\REAL"
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /out:virus.exe virus-launcher.cs
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /out:antivirus.exe antivirus-launcher.cs
```

> Por não estarem assinados, o Windows SmartScreen pode avisar ao abrir. O código-fonte está aqui para verificação.
