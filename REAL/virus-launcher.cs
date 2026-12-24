// VirusDoFilipe-not — CAMADA REAL: launcher com permissao Sim/Nao
// Compilado para REAL/virus.exe com csc.exe.
// Pergunta antes de abrir virus.html (a camada IRREAL, uma simulacao).
// NAO instala nada, NAO altera o registo, NAO acede a rede, NAO recolhe dados,
// NAO pede permissoes de camara/microfone/localizacao e NAO se propaga.
//
// Compilar:
//   csc.exe /nologo /target:winexe /out:virus.exe virus-launcher.cs

using System;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;

internal static class VirusLauncher
{
    private const int MB_YESNO = 0x00000004;
    private const int MB_ICONWARNING = 0x00000030;
    private const int IDYES = 6;

    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    private static extern int MessageBox(IntPtr hWnd, string texto, string titulo, uint tipo);

    private static int Main()
    {
        int resposta = MessageBox(
            IntPtr.Zero,
            "CAMADA REAL - virus.exe\n\n" +
            "Isto e um lancador real. Abrir a camada IRREAL (simulacao do 'VIRUS DO FILIPE') no browser?\n\n" +
            "A simulacao NAO e mau, NAO afecta nada, NAO pede permissoes reais e NAO envia dados.\n\n" +
            "Permitir acesso?",
            "VIRUS DO FILIPE - Permissao (REAL)",
            MB_YESNO | MB_ICONWARNING);

        if (resposta != IDYES)
        {
            return 0; // Nao: nao abre nada.
        }

        string pastaExe = AppDomain.CurrentDomain.BaseDirectory; // .../REAL/
        string pastaProjeto = Directory.GetParent(pastaExe).FullName;
        string alvo = Path.Combine(pastaProjeto, "virus.html");

        if (!File.Exists(alvo))
        {
            alvo = Path.Combine(pastaProjeto, "index.html");
        }

        if (!File.Exists(alvo))
        {
            MessageBox(IntPtr.Zero, "virus.html nao encontrado.", "VIRUS DO FILIPE", 0x00000030);
            return 1;
        }

        Process.Start(new ProcessStartInfo(alvo) { UseShellExecute = true });
        return 0;
    }
}
