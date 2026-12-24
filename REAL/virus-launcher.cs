// VirusDoFilipe-not — CAMADA REAL: amigo virtual estilo BonziBuddy, mas INOFENSIVO
// Compilado para REAL/virus.exe (e copiado para Downloads/virus.exe a pedido).
// Pergunta Sim/Nao antes de abrir; janela pequena com "Fechar (ESC)".
// NAO instala nada, NAO fica no arranque, NAO altera o registo, NAO acede a camara,
// microfone, teclado, rato ou ficheiros, NAO envia dados e NAO se propaga.
//
// Compilar:
//   csc.exe /nologo /target:winexe /reference:System.Windows.Forms.dll /reference:System.Drawing.dll
//           /out:virus.exe virus-launcher.cs

using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Windows.Forms;

internal static class VirusLauncher
{
    private static readonly string[] Frases =
    {
        "Ola! Sou o VirusDoFilipe-not :)",
        "Nao sou mau: NAO toco no PC nem nos perifericos.",
        "Prima ESC ou 'Fechar' para me ir embora.",
        "Parece virus, mas e so teatro (-not).",
        "Sem camara, sem microfone, sem ficheiros, sem rede.",
        "Tipo BonziBuddy... so que inofensivo!"
    };

    [STAThread]
    private static int Main()
    {
        DialogResult resposta = MessageBox.Show(
            "CAMADA REAL - virus.exe\n\n" +
            "Abrir o amigo virtual (SIMULACAO estilo BonziBuddy, mas inofensiva)?\n\n" +
            "Nao mexe no PC, nao acede a perifericos e nao fica instalado.\n\n" +
            "Permitir acesso?",
            "VIRUS DO FILIPE - Permissao (REAL)",
            MessageBoxButtons.YesNo,
            MessageBoxIcon.Warning);

        if (resposta != DialogResult.Yes) return 0;

        Application.EnableVisualStyles();
        using (var form = new Form())
        {
            form.Text = "Amigo do Filipe (SIMULACAO -not)";
            form.Size = new Size(370, 235);
            form.StartPosition = FormStartPosition.CenterScreen;
            form.FormBorderStyle = FormBorderStyle.FixedDialog;
            form.MaximizeBox = false;
            form.MinimizeBox = false;
            form.BackColor = Color.FromArgb(14, 14, 22);
            form.KeyPreview = true;

            var retrato = new Label
            {
                Text = "(*_*)",
                Font = new Font("Consolas", 26, FontStyle.Bold),
                ForeColor = Color.FromArgb(255, 46, 77),
                AutoSize = true,
                Location = new Point(18, 14)
            };
            var mensagem = new Label
            {
                Text = Frases[0],
                ForeColor = Color.White,
                Font = new Font("Consolas", 11),
                Location = new Point(18, 74),
                Size = new Size(320, 68)
            };
            var fechar = new Button
            {
                Text = "Fechar (ESC)",
                DialogResult = DialogResult.OK,
                Location = new Point(18, 158),
                Size = new Size(155, 32),
                BackColor = Color.FromArgb(47, 224, 138),
                FlatStyle = FlatStyle.Flat
            };
            var abrirSite = new Button
            {
                Text = "Abrir simulacao",
                Location = new Point(184, 158),
                Size = new Size(155, 32),
                FlatStyle = FlatStyle.Flat
            };
            abrirSite.FlatAppearance.BorderColor = Color.FromArgb(255, 46, 77);

            form.Controls.Add(retrato);
            form.Controls.Add(mensagem);
            form.Controls.Add(fechar);
            form.Controls.Add(abrirSite);

            form.KeyDown += (s, e) => { if (e.KeyCode == Keys.Escape) form.Close(); };

            int indice = 0;
            var timer = new Timer { Interval = 5500 };
            timer.Tick += (s, e) => { indice = (indice + 1) % Frases.Length; mensagem.Text = Frases[indice]; };
            timer.Start();
            form.FormClosed += (s, e) => timer.Stop();

            abrirSite.Click += (s, e) =>
            {
                string pasta = AppDomain.CurrentDomain.BaseDirectory;
                string alvo = Path.Combine(Directory.GetParent(pasta).FullName, "virus.html");
                if (File.Exists(alvo))
                {
                    Process.Start(new ProcessStartInfo(alvo) { UseShellExecute = true });
                }
                else
                {
                    MessageBox.Show(
                        "Pagina local nao encontrada.\nA simulacao esta publicada em:\nhttps://virusdofilipe-not.vercel.app",
                        "Amigo do Filipe (-not)",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Information);
                }
            };

            Application.Run(form);
        }
        return 0;
    }
}
