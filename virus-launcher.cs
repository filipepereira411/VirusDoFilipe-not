// VirusDoFilipe-not — launcher inofensivo (codigo-fonte de virus.exe)
// Abre virus.html (copia exacta de index.html) no browser predefinido.
// NAO instala nada, NAO altera o registo, NAO acede a rede, NAO recolhe dados,
// NAO pede permissoes de camara/microfone/localizacao e NAO se propaga.
// Compilar: csc.exe /nologo /target:winexe /out:virus.exe virus-launcher.cs

using System;
using System.Diagnostics;
using System.IO;

internal static class VirusLauncher
{
    private static int Main()
    {
        string pasta = AppDomain.CurrentDomain.BaseDirectory;
        string alvo = Path.Combine(pasta, "virus.html");

        if (!File.Exists(alvo))
        {
            alvo = Path.Combine(pasta, "index.html");
        }

        if (!File.Exists(alvo))
        {
            Console.Error.WriteLine("virus.html nao encontrado junto de virus.exe.");
            return 1;
        }

        Process.Start(new ProcessStartInfo(alvo) { UseShellExecute = true });
        return 0;
    }
}
