// FILIPE — CAMADA REAL: painel único que agrega TODAS as apps/cenas do projecto.
// Estilo BonziBuddy inofensivo: pergunta Sim/Nao e abre cada cena num separador
// do browser (ou todas de uma vez com "Abrir tudo").
//
// GARANTIA: NAO instala nada, NAO fica no arranque, NAO altera o registo nem
// ficheiros, NAO acede a camara/microfone/teclado/rato/disco, NAO envia dados,
// NAO termina processos e NAO se propaga. So abre URLs/paginas locais.
//
// Compilar:
//   csc.exe /nologo /target:winexe /reference:System.Windows.Forms.dll
//           /reference:System.Drawing.dll /out:filipe.exe filipe-launcher.cs

using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Windows.Forms;

internal static class FilipeLauncher
{
    private static readonly string[] Frases =
    {
        "Ola! Sou o Filipe. Escolhe uma app para abrir num separador.",
        "Aqui estao agregadas todas as cenas e a app legitima.",
        "Nao toco no PC, em ficheiros nem em perifericos.",
        "Nada e instalado, nada e apagado, nada e alterado.",
        "Prima ESC ou 'Fechar' para sair.",
        "Parece um susto, mas e so teatro (-not)."
    };

    [STAThread]
    private static int Main()
    {
        DialogResult resposta = MessageBox.Show(
            "CAMADA REAL - filipe.exe\n\n" +
            "Abrir o painel do FILIPE que agrega todas as apps em separadores do browser?\n\n" +
            "So abre paginas: nao apaga nada, nao altera o PC, nao acede a perifericos e nao fica instalado.\n\n" +
            "Permitir acesso?",
            "FILIPE - Permissao (REAL)",
            MessageBoxButtons.YesNo,
            MessageBoxIcon.Warning);

        if (resposta != DialogResult.Yes) return 0;

        Application.EnableVisualStyles();
        using (var form = new Form())
        {
            form.Text = "Filipe · Painel de Apps (SIMULACAO -not)";
            form.Size = new Size(440, 550);
            form.StartPosition = FormStartPosition.CenterScreen;
            form.FormBorderStyle = FormBorderStyle.FixedDialog;
            form.MaximizeBox = false;
            form.MinimizeBox = false;
            form.BackColor = Color.FromArgb(14, 14, 22);
            form.KeyPreview = true;

            var titulo = new Label
            {
                Text = "(*_*)  FILIPE · TODAS AS APPS",
                Font = new Font("Consolas", 14, FontStyle.Bold),
                ForeColor = Color.FromArgb(255, 46, 77),
                AutoSize = true,
                Location = new Point(16, 14)
            };
            var mensagem = new Label
            {
                Text = Frases[0],
                ForeColor = Color.FromArgb(220, 224, 240),
                Font = new Font("Consolas", 9.5f),
                Location = new Point(16, 48),
                Size = new Size(395, 42)
            };
            form.Controls.Add(titulo);
            form.Controls.Add(mensagem);

            string pastaProjeto = Directory.GetParent(AppDomain.CurrentDomain.BaseDirectory).FullName;
            const string baseUrl = "https://virusdofilipe-not.vercel.app";
            const string urlLegitima = "https://legitima-camara.vercel.app";

            // (rotulo, caminho local relativo ao projecto, URL publicada)
            var apps = new[]
            {
                new { Nome = "1  Inicio / cena principal", Local = "virus.html", Url = baseUrl + "/" },
                new { Nome = "2  Camara (simulada)",       Local = Path.Combine("IRREAL", "paginas", "camara.html"), Url = baseUrl + "/IRREAL/paginas/camara.html" },
                new { Nome = "3  Galeria (real + simulada)", Local = Path.Combine("IRREAL", "paginas", "galeria.html"), Url = baseUrl + "/IRREAL/paginas/galeria.html" },
                new { Nome = "4  Acesso ao dispositivo",   Local = Path.Combine("IRREAL", "paginas", "acesso_dispositivo.html"), Url = baseUrl + "/IRREAL/paginas/acesso_dispositivo.html" },
                new { Nome = "5  Antivirus (simulado)",    Local = Path.Combine("IRREAL", "paginas", "antivirus.html"), Url = baseUrl + "/IRREAL/paginas/antivirus.html" },
                new { Nome = "6  Talking John Dog (-not)", Local = Path.Combine("IRREAL", "paginas", "talking_john_dog.html"), Url = baseUrl + "/IRREAL/paginas/talking_john_dog.html" },
                new { Nome = "7  App LEGITIMA (camara/microfone)", Local = "", Url = urlLegitima },
                new { Nome = "8  FILIPE.HTML (enviar/receber dados)", Local = "filipe.html", Url = baseUrl + "/filipe.html" }
            };

            for (int i = 0; i < apps.Length; i++)
            {
                var app = apps[i];
                var botao = new Button
                {
                    Text = app.Nome,
                    Location = new Point(16, 98 + i * 38),
                    Size = new Size(396, 32),
                    FlatStyle = FlatStyle.Flat
                };
                botao.FlatAppearance.BorderColor = (i == 6 || i == 7)
                    ? Color.FromArgb(47, 224, 138)
                    : Color.FromArgb(255, 46, 77);
                string alvo = string.IsNullOrEmpty(app.Local) ? "" : Path.Combine(pastaProjeto, app.Local);
                string url = app.Url;
                botao.Click += (s, e) =>
                {
                    Abrir(alvo, url);
                    mensagem.Text = "Separador aberto: " + app.Nome;
                };
                form.Controls.Add(botao);
            }

            var abrirTudo = new Button
            {
                Text = "ABRIR TUDO (todos os separadores)",
                Location = new Point(16, 408),
                Size = new Size(396, 32),
                FlatStyle = FlatStyle.Flat,
                BackColor = Color.FromArgb(58, 22, 36)
            };
            abrirTudo.FlatAppearance.BorderColor = Color.FromArgb(255, 46, 77);
            abrirTudo.Click += (s, e) =>
            {
                foreach (var app in apps)
                {
                    string alvo = string.IsNullOrEmpty(app.Local) ? "" : Path.Combine(pastaProjeto, app.Local);
                    Abrir(alvo, app.Url);
                }
                mensagem.Text = "Todas as apps abertas em separadores. Nada foi alterado no PC.";
            };
            form.Controls.Add(abrirTudo);

            var fechar = new Button
            {
                Text = "Fechar (ESC)",
                DialogResult = DialogResult.OK,
                Location = new Point(16, 418),
                Size = new Size(396, 32),
                BackColor = Color.FromArgb(47, 224, 138),
                FlatStyle = FlatStyle.Flat
            };
            form.Controls.Add(fechar);

            form.KeyDown += (s, e) => { if (e.KeyCode == Keys.Escape) form.Close(); };

            int indice = 0;
            var timer = new Timer { Interval = 6000 };
            timer.Tick += (s, e) => { indice = (indice + 1) % Frases.Length; mensagem.Text = Frases[indice]; };
            timer.Start();
            form.FormClosed += (s, e) => timer.Stop();

            Application.Run(form);
        }
        return 0;
    }

    private static void Abrir(string caminhoLocal, string url)
    {
        // A app legitima exige HTTPS ou localhost para getUserMedia; usa sempre a URL.
        string destino = (!string.IsNullOrEmpty(caminhoLocal) && File.Exists(caminhoLocal))
            ? caminhoLocal
            : url;
        Process.Start(new ProcessStartInfo(destino) { UseShellExecute = true });
    }
}
