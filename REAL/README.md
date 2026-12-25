# CAMADA REAL

Aqui está o que é **real** no projecto — ficheiros Windows autênticos, com código-fonte aberto e uma única acção: perguntar **Sim/Não** e abrir páginas locais/separadores do browser. **Não é um vírus.**

| Ficheiro | O que faz |
| --- | --- |
| `filipe.exe` | Painel único que **agrega todas as apps**: Início, Câmara, Galeria, Dispositivo, Antivírus, App Legítima e `filipe.html`, cada uma num separador, mais o botão **"ABRIR TUDO"**. Diálogo **Sim/Não**, frases estilo BonziBuddy, `Fechar (ESC)`. Também copiado para `Downloads\filipe.exe` |
| `filipe-launcher.cs` | Código-fonte de `filipe.exe` |
| `antivirus.exe` | Atalho independente: diálogo **Sim/Não** → abre `../IRREAL/paginas/antivirus.html` |
| `antivirus-launcher.cs` | Código-fonte de `antivirus.exe` |

## O que NÃO fazem

- Não mexem no PC, não alteram registo, não instalam nada, não criam persistência, não apagam ficheiros.
- Não acedem a câmara, microfone, teclado, rato, disco ou qualquer periférico.
- Não enviam dados para a rede, não terminam processos, não se propagam.
- Se escolher **Não**, fecham sem abrir nada.

Apenas `MessageBox` + `Process.Start` com `UseShellExecute` para abrir páginas no browser, e **nunca** são servidos pelo `server.js` nem pelo Vercel.

Compilar:

```powershell
cd "C:\Users\JCPereira\Desktop\Filipe Pereira\VirusDoFilipe-not\REAL"
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /reference:System.Windows.Forms.dll /reference:System.Drawing.dll /out:filipe.exe filipe-launcher.cs
C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe /nologo /target:winexe /out:antivirus.exe antivirus-launcher.cs
```

> Por não estarem assinados, o Windows SmartScreen pode avisar ao abrir. O código-fonte está aqui para verificação.
