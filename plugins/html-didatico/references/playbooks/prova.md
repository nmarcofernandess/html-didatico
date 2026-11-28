# Prova · contrato de evidência

Antes de abrir uma tag, descubra se o projeto tem renderer oficial e leia o
contrato vigente. **Pack ainda não gerado não significa que não há renderer.**
Resultado ausente, renderer com erro ou ambiente indisponível não autorizam um
substituto manual; existência do renderer não determinada é lacuna dita, nunca
HTML manual apresentado como prova oficial. Prova de um recorte abre pela origem
e mostra antes o conjunto inteiro com o recorte destacado.

## Com renderer oficial

Packs novos seguem o fluxo canônico do projeto (inputs, ambiente, locks, fila,
retenção). HTML oficial é gerado: nunca o edite à mão nem mude status ou
screenshots. Pedido de apresentação se resolve no template e no CSS do renderer,
regenerando. Mural ou explicação extra cita o pack e se diz complementar.

## Sem renderer, após conferir

Parta do [prova-ouro](../kit/ouro/prova.html)
(`node scripts/montar.mjs --novo prova <destino.html>`), num arquivo só, em duas
fases:

1. **Rev. 0 · Planejamento de verificação:** slots vazios, status `não executado`,
   comandos reais e critérios tirados da fonte.
2. **Rev. 1 em diante:** o mesmo arquivo, preenchido só com resultados e capturas
   obtidos, preservando falhas e limites. Slot vazio não vira sucesso.

Veredito em `w-stat`, metadados em `w-kv`, critérios em `w-crit` (cumprido, falhou
ou não se aplica, com o porquê), evidência em `w-shot` (vazio hachurado quando
falta). Organize por PR ou por jornada com revisão identificada; não invente PR,
comando, SHA nem ticket. Cite packs anteriores antes de propor reexecução.

## Integridade

Ordem de referência (o contrato do renderer prevalece): metadados e revisão →
tese e veredito → gates reais → jornadas → etapas com status, checks e evidência
→ pendências → comando e fontes. Cada print diz o que prova, uma propriedade
visual por print; fato de máquina (contagem, SQL, payload) vai como saída
estruturada. Falha, lacuna obrigatória ou etapa não executada impede `passed`;
`N/A` pede justificativa. Revisão visual não é aceite humano. Antes de entregar,
confira o veredito contra todas as etapas.
