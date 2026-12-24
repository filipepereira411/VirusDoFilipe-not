# CAMADA IRREAL (teatro / simulação)

Tudo aqui é **imaginário**: HTML + CSS + JS desenhados para parecer um susto, sem efeitos reais.

- `paginas/camara.html` + `js/camara.js` — visor CCTV em `<canvas>`, sem `getUserMedia`.
- `paginas/galeria.html` + `js/galeria.js` — galeria **IRREAL** de miniaturas em `<canvas>` + galeria **REAL** opcional: o próprio utilizador escolhe fotos com `<input type="file">`, vistas localmente via `URL.createObjectURL`, sem upload nem persistência.
- `paginas/acesso_dispositivo.html` + `js/dispositivo.js` — interruptores e barra de "transferência" fictícios.
- `paginas/antivirus.html` + `js/antivirus.js` — "análise" e "ameaças" inventadas, sem inspecção de processos nem acesso ao PC/periféricos.
- `css/estilo.css` — tema visual partilhado.
- `js/comum.js` — estado em `sessionStorage`, logs, alertas, **ESC** e **Desinfetar**.

As páginas têm uma porta **Sim/Não** antes de iniciar qualquer efeito. **Não** encerra a simulação sem fazer nada.

Nenhum ficheiro é lido ou escrito, nenhum periférico é acedido, nenhum pedido de rede é feito.
