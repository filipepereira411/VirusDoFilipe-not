// FILIPE — INSTALADOR legítimo e transparente (opcional)
// Compilado para REAL/instalar-filipe.exe.
// Com dialogo Sim/Nao: copia APENAS filipe.exe para %LOCALAPPDATA%\Filipe
// e cria um atalho no Ambiente de Trabalho, mais um ficheiro DESINSTALAR.bat.
// NAO altera o registo, NAO adiciona ao arranque, NAO inicia o filipe.exe,
// NAO acede a camara/microfone/rede, NAO recolhe dados e NAO se propaga.
//
// Compilar:
//   csc.exe /nologo /target:winexe /reference:System.Windows.Forms.dll /out:instalar-filipe.exe instalador.cs

using System;
using System.IO;
using System.Windows.Forms;

internal static class InstaladorFilipe
{
    [STAThread]
    private static int Main()
    {
        Application.EnableVisualStyles();
        string origem = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "filipe.exe");
        if (!File.Exists(origem))
        {
            MessageBox.Show(
                "filipe.exe nao encontrado ao lado do instalador.\nCopie ambos para a mesma pasta e tente novamente.",
                "FILIPE - Instalador",
                MessageBoxButtons.OK,
                MessageBoxIcon.Error);
            return 1;
        }

        DialogResult resposta = MessageBox.Show(
            "INSTALADOR DO FILIPE (-not, nao e um virus)\n\n" +
            "O que vai fazer (so se carregar em Sim):\n" +
            "  • copiar filipe.exe para %LOCALAPPDATA%\\Filipe\\\n" +
            "  • criar um atalho 'Filipe.lnk' no Ambiente de Trabalho\n" +
            "  • criar DESINSTALAR.bat nessa pasta\n\n" +
            "NAO altera o registo, NAO fica no arranque, NAO abre nada automaticamente,\n" +
            "NAO acede a perifericos nem envia dados.\n\n" +
            "Instalar?",
            "FILIPE - Instalador (permissao)",
            MessageBoxButtons.YesNo,
            MessageBoxIcon.Question);

        if (resposta != DialogResult.Yes) return 0;

        try
        {
            string pasta = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Filipe");
            Directory.CreateDirectory(pasta);

            string destino = Path.Combine(pasta, "filipe.exe");
            File.Copy(origem, destino, true);

            string ambiente = Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory);
            string atalho = Path.Combine(ambiente, "Filipe.lnk");
            Type shellTipo = Type.GetTypeFromProgID("WScript.Shell");
            if (shellTipo != null)
            {
                object shell = Activator.CreateInstance(shellTipo);
                object atalhoObj = shellTipo.InvokeMember("CreateShortcut",
                    System.Reflection.BindingFlags.InvokeMethod, null, shell, new object[] { atalho });
                atalhoObj.GetType().InvokeMember("TargetPath",
                    System.Reflection.BindingFlags.SetProperty, null, atalhoObj, new object[] { destino });
                atalhoObj.GetType().InvokeMember("WorkingDirectory",
                    System.Reflection.BindingFlags.SetProperty, null, atalhoObj, new object[] { pasta });
                atalhoObj.GetType().InvokeMember("Description",
                    System.Reflection.BindingFlags.SetProperty, null, atalhoObj, new object[] { "Filipe (-not) · nao e um virus" });
                atalhoObj.GetType().InvokeMember("Save",
                    System.Reflection.BindingFlags.InvokeMethod, null, atalhoObj, null);
            }

            string desinstalar = Path.Combine(pasta, "DESINSTALAR.bat");
            File.WriteAllText(desinstalar,
                "@echo off\r\n" +
                "echo FILIPE - desinstalacao (apaga apenas o que o instalador criou)\r\n" +
                "del /q \"" + atalho + "\" 2>nul\r\n" +
                "del /q \"" + destino + "\" 2>nul\r\n" +
                "del /q \"%~f0\" 2>nul\r\n" +
                "echo Feito. A pasta %LOCALAPPDATA%\\Filipe pode ser apagada manualmente.\r\n" +
                "pause\r\n",
                System.Text.Encoding.ASCII);

            MessageBox.Show(
                "Instalado em:\n" + pasta + "\n\n" +
                "Atalho: " + atalho + "\n" +
                "Para remover: executar DESINSTALAR.bat nessa pasta.\n\n" +
                "Nada foi iniciado automaticamente.",
                "FILIPE - Instalado",
                MessageBoxButtons.OK,
                MessageBoxIcon.Information);
            return 0;
        }
        catch (Exception ex)
        {
            MessageBox.Show("Nao foi possivel instalar: " + ex.Message,
                "FILIPE - Instalador", MessageBoxButtons.OK, MessageBoxIcon.Error);
            return 1;
        }
    }
}
