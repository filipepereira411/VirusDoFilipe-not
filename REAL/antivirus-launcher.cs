// VirusDoFilipe-not — CAMADA REAL: launcher de antivirus SIMULADO com permissao Sim/Nao
// Compilado para REAL/antivirus.exe com csc.exe.
// Pergunta antes de abrir IRREAL/paginas/antivirus.html.
// NAO inspeciona processos, NAO le ficheiros, NAO mexe em perifericos, NAO altera o PC,
// NAO instala nada, NAO acede a rede e NAO se propaga.
//
// Compilar:
//   csc.exe /nologo /target:winexe /out:antivirus.exe antivirus-launcher.cs

using System;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;

internal static class AntivirusLauncher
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
            "CAMADA REAL - antivirus.exe\n\n" +
            "Isto e um lancador real. Abrir a pagina de ANTIVIRUS SIMULADO (IRREAL) no browser?\n\n" +
            "NAO faz analise real: nao verifica processos, nao le ficheiros, nao mexe no PC nem nos perifericos.\n\n" +
            "Permitir acesso?",
            "ANTIVIRUS DO FILIPE - Permissao (REAL)",
            MB_YESNO | MB_ICONWARNING);

        if (resposta != IDYES)
        {
            return 0;
        }

        string pastaExe = AppDomain.CurrentDomain.BaseDirectory; // .../REAL/
        string pastaProjeto = Directory.GetParent(pastaExe).FullName;
        string alvo = Path.Combine(pastaProjeto, "IRREAL", "paginas", "antivirus.html");

        if (!File.Exists(alvo))
        {
            MessageBox(IntPtr.Zero, "antivirus.html nao encontrado.", "ANTIVIRUS DO FILIPE", 0x00000030);
            return 1;
        }

        Process.Start(new ProcessStartInfo(alvo) { UseShellExecute = true });
        return 0;
    }
}
