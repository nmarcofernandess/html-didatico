# Design

A página é uma aula impressa em papel quadriculado: título e numerais em serifa
(Instrument Serif, embutida no kit), corpo na grotesca do sistema (Helvetica Neue),
rótulos em mono e caixa-alta. Cada quadro tem o numeral, a pergunta, a resposta
em uma linha com o trecho que decide em negrito, a figura em largura total e,
quando há, a regra que fica. **Tinta preta desenha o produto; magenta é a caneta
de quem explica** e não tem outro uso. O conceito é desenhado com o grupo Esquema
do kit; dentro da figura, tudo é wireframe e blueprint.

Há um design system só: tokens em `:root` no [kit.css](../kit/kit.css), `d-*` para
o documento, `w-*` para a figura ([referência](../kit/componentes.md),
[folha de peças](../kit/pecas.html)). O kit já toma quase todas as decisões; este
arquivo diz o porquê, para a escolha nova seguir a mesma lógica. Não há looks.

## Princípios

- **Foco.** Uma ideia por tela; em cada figura um objeto lidera e leva a marca
  mais pesada; o apoio fica em cinza. Com o olho semicerrado ainda se veem o
  primário, o secundário e os grupos.
- **Espaço pela relação.** Os tokens nomeiam a relação (`--gap-tied` 4 entre
  título e subtítulo, `--gap-inside` 8, `--gap-pieces` 12, `--gap-text` 16,
  `--gap-block` 32, `--gap-figure` 48, `--gap-part` 64, `--gap-break` 96;
  `--inset-piece` 12, `--inset-surface` 16, `--inset-scene` 24). Apertado dentro
  do grupo, generoso entre grupos; mais ar acima do título que abaixo. Bordas
  alinham exato ou se afastam 8px ou mais. Valor novo é token da escala.
- **Tipo.** Corpo de 16px, linhas de 45 a 75 caracteres; nada abaixo de 12px
  (13 nos nomes da cena, 12 no metadado). Caixa de frase em rótulo, legenda e
  botão. Mono só para código, comando, identificador e número medido. Números
  que se comparam em algarismos tabulares.
- **Cor.** Toda cor passa por token (que tem os dois temas). Tinta é o produto:
  botão principal, opção escolhida, foco. Magenta só no dado de que a parte fala
  (`mark`, `pin`, `w-callout mark`, `<mark>`) e no carimbo, menos de 5% da tela.
  Status (`ok`, `warn`, `err`) sempre com rótulo ou ícone. Contraste 4,5:1 no
  texto, 3:1 em texto grande, ícone e borda.
- **Conteúdo real.** Toda palavra da cena vem da [ficha](../conteudo.md#1-ficha-de-fatos).
  De 3 a 7 palavras reais por cena (título, a coisa, o que se digita, o
  resultado); o resto é `bar`, nas bordas. Um número grande por cena. Ícones só
  do sprite. Só desenhe a tela que a fonte confirma; sem ela, a figura é esquema.
- **Detalhe.** Fio e espaço, nunca sombra; uma camada de contenção; raios
  concêntricos; texto sempre na mesma coluna; legenda embaixo, dizendo a
  conclusão. Tabela com fios horizontais; no celular, linha vira bloco (`data-th`).
- **Movimento.** O documento é parado. Se o pedido pede movimento: um momento,
  `transform` e `opacity`, 200 a 400ms, com `prefers-reduced-motion`.

## A figura

Uma figura mostra uma relação e é sempre feita de componentes: marcação à mão
(diorama) custa mais, diverge entre documentos e o check a aponta. Falta um
componente: ele entra no [kit.js](../kit/kit.js) com exemplo, nunca no documento.

- **Peça que se mexe:** `w-states` (transição), `w-sim` (conta).
- **Cena:** `w-win`, `w-field`, `w-list`/`w-item`, `w-kv`, `w-btn`, `w-seg`,
  `w-msg`, `w-menu`, `w-shot`, `w-ds` e o cursor (`click`).
- **Esquema:** `w-flow`, `w-bars`, `w-matrix`, `w-tree`, `w-files`, `w-code`,
  `w-layers`, `w-timeline`, `w-stat`, `w-box` e as peças de conceito.
- **Caneta:** `mark` e `pin` em qualquer componente; `w-callout` liga um nome ao
  que ele diz.

### O produto de quem pede

O plugin não traz o design system de nenhum produto. A tela entra, nesta ordem:

1. **A tela real:** print do produto ou do documento que ele gera, em `w-shot`,
   recortado no trecho da parte. Print que quem pede mandou entra sempre, com a data.
2. **No design system do produto,** em `w-ds`: o CSS dele num `<template data-ds>`
   e a tela montada com os componentes dele e os dados do caso. É o padrão de toda
   proposta. Procure antes de desistir: componentes e tokens no repositório, o
   design system no canvas de Design ou publicado no Claude (`Artifact list` com
   `type: "Design System"`).
3. **Wireframe do kit,** só sem design system que se ache, ou quando a parte fala
   de estrutura e não de aparência. O `state` diz "wireframe" e o chat diz por quê.

Nas três: o componente inteiro, uma tela por linha (`d-part desk`) e o estado em
`w-fig state`.

### Método da cena

1. Decida o recorte (o painel, o formulário, a linha) em tamanho de leitura.
2. Liste as palavras reais e marque o assunto.
3. Copie a cena mais próxima do exemplo-ouro e troque o conteúdo.
4. Contexto em cinza; tinta forte no assunto; caneta no dado; `click` no alvo.
5. Tela que continua sai da moldura (`w-fig bleed`), mas só o enchimento passa.
6. Figura estreita: recorte mais perto, empilhe; o tipo mantém o tamanho.

Falhas: **demais** (texto em toda linha: barras no resto), **de menos** (peças
soltas no vazio: a tela em volta, em cinza), **encaixotada** (janela inteira
encolhida: recorte), **chapada** (tudo com o mesmo peso: tinta no assunto),
**sem cara** (de qualquer produto: o nome da tela, o menu real, o dado do caso).

### Leitura pela figura

A figura prova a frase quando a resposta se vê nela. Para cada pergunta central,
cubra a prosa e anote o que a figura e a legenda mostram sozinhas (o check
recorta cada figura e lista as palavras dela):

| Percebe-se | Veredito | Conserto |
|---|---|---|
| A resposta, com o dado do caso | Passa | Nenhum |
| Os fatos, sem a relação | Serve a outra pergunta | Troque a representação |
| O assunto, sem a resposta | Só ilustra | Redesenhe com o caso, ou tire a parte |

A legenda diz a conclusão com o dado ("Dois aniversários caem entre a data
clínica e o dia em que o Cálculo foi aberto"), nunca o nome da peça. Pergunta
sem figura e figura sem pergunta são o mesmo defeito.

### Esquema

- Uma linha explica uma relação: contínua para ida, tracejada para ligação ou
  volta. O número fica escrito; a barra reforça.
- `w-files`: só os caminhos que a explicação usa. `w-code`: o trecho literal,
  encurtado com reticências, `mark` nas linhas que importam.
- `w-timeline`: datas absolutas dd/mm/aaaa; marque as pontas de que a parte fala.
- `w-box`: fio contínuo existe, tracejado (`kind="slot"`) é slot ou condição,
  magenta (`kind="new"`) é proposta. `off` marca o que existe e não roda.

## Reflexos a evitar

Rotulozinho em maiúsculas acima do título; seções numeradas 01, 02; três cards
iguais de ícone, título e texto; card dentro de card; faixa colorida na lateral
do aviso; sombra; gradiente e vidro; magenta como enfeite; emoji como ícone;
logo inventado; janela de navegador desenhada; texto alternando de lado;
animação de entrada em toda seção; encolher a cena para caber.
