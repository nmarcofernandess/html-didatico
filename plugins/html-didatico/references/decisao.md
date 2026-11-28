# Decisão · uma gramática, a saída conforme o host

Uma decisão é uma pergunta de quem pede, com duas ou três saídas, cuja resposta
muda comportamento, dado, regra ou tela. Ela se decide olhando o caso. A tab
Dúvidas da [Aula](playbooks/aula.md#dúvidas), os [boards](decisoes/boards.md), o
HTML com uma aba por decisão e a [maquete](playbooks/maquete.md) mudam a moldura;
a gramática é esta.

## A gramática

| Parte | Mostra |
|---|---|
| A pergunta | O caso e as saídas: "Triglicerídeos sem jejum: desejável abaixo de 150 ou de 175 mg/dL?" |
| O que acontece | A situação concreta que faz a pergunta existir |
| Comparando | As saídas no mesmo caso, uma figura cada; o estado atual é uma delas, conferido na fonte |
| Sua resposta | Um `<d-answer>`: A, B (C), uma frase cada, a recomendada marcada, "Responda no chat: 2A ou 2B" ([Padrões](padroes.md#resposta-copiável-leva-a-origem)) |

- A opção se chama pelo que faz ("A · Sem teto"). Nenhum código de nota (C-03,
  "quadro 18"): mostre o fato ou leve a ele por link.
- **Tudo no design system real do produto.** A tela atual é o print (`w-shot`) ou
  a tela remontada com os componentes do produto (`w-ds`); cada opção, a
  recomendada primeiro, com os mesmos componentes, itens e textos, porque quem
  decide escolhe a tela que o produto terá. Wireframe só quando o produto não tem
  design system que se ache, e o chat diz isso ([Design](visual/design.md#o-produto-de-quem-pede)).
- Tela de celular (`w-ds w="390"`) em `<d-cols>`, uma por opção; tela de desktop
  uma por linha (`d-part desk`). Cada tela com `state`; a recomendada com
  `w-fig mark`.
- Regra que vale para muitas situações se decide na matriz inteira, gerada da
  fonte. Transição ou conta entra mexível (`w-states`, `w-sim`).
- A recomendação escolhe uma opção; se a fonte ainda não deixa escolher, a
  decisão não está pronta e vira pendência no chat. Se a recomendação é manter o
  que existe, o estado atual vem primeiro.
- Nada é aplicado antes da resposta.

## O tamanho

Quem decide olha, não lê. Por decisão: até quatro figuras (hoje e uma por opção;
variação de estado é legenda); até 120 palavras de prosa fora das figuras e da
resposta; nenhum nome de código no texto ("o botão do cabeçalho", nunca
`Button isIconOnly`); uma pergunta por aba. Fila acima de cinco: as que não
mudam o sistema vão para o chat. Achado de revisão não é decisão.

## Levantar e apurar

1. Levante as decisões na spec, no canvas, nos cartões e na conversa; cartão com
   várias perguntas vira várias decisões.
2. Classifique: **já respondida** (vai para Leis, com data e origem);
   **técnica ou de produto** (a gramática inteira); **científica**, com resposta
   na evidência (um estudo: o que a evidência diz, a fonte num `d-src`, a
   conclusão, em `<d-answer study>` com "Aceito a conclusão" e "Contesto", sem
   recomendada).
3. Apure o estado atual na fonte, só leitura (`git show <branch>:<arquivo>`), e
   nos prints de quem pede. Fato não confirmado fica fora e vira lacuna no chat.
4. Ache o design system do produto antes da primeira figura.
5. Ordene: as que mudam o sistema, as que ficam como estão, arrumação.

## A saída

| Situação | Saída |
|---|---|
| Canvas de Design do Claude | Mapa e um board por decisão: [Boards](decisoes/boards.md) |
| Sem canvas (Codex, Cursor, terminal) | HTML com uma aba por decisão, abaixo |
| Dentro de uma aula | A [tab Dúvidas](playbooks/aula.md#dúvidas) |
| Pergunta de layout | [Maquete](playbooks/maquete.md) |

## HTML com uma aba por decisão

`node scripts/montar.mjs --novo decidir <destino.html>`, a partir da raiz do
plugin, e troque o conteúdo do [decidir-ouro](kit/ouro/decidir.body.html):

- Um `d-tab` por decisão, numeradas, painel com `id="duvida-n"`. Uma decisão só
  e nenhuma lei: sem barra de abas.
- Na aba: a pergunta como título da primeira `d-part`, com a tela atual e o que
  acontece; "As saídas, no mesmo caso", uma `w-fig` com `w-ds` e `state` por
  opção; "Sua resposta", o `<d-answer>`.
- Depois das abas, `<d-answers>`; fechando a barra, a aba Leis (Data | Lei |
  Origem) quando algo já foi decidido.
- O design system entra uma vez, num `<template data-ds="nome">` com o CSS da
  fonte (o build do repositório, o `bundle.css` do design system no Claude); cada
  `<w-ds ds="nome">` mostra a tela isolada do kit. Componente que só existe em
  JavaScript monta no evento `hd:ds` (`detail.root`, `detail.id`), com o bundle
  num `<script>`.
- Print real em `w-shot`, inteiro e legível, com a data.

## O ciclo e a resposta do chat

Respondida, a decisão sai da mesa, vira lei com data e origem e entra na aula do
assunto; depois do sim, vai para a spec ou o plano pelo fluxo daquele trabalho.
Na resposta do chat: o arquivo ou link, como responder, a recomendação de cada
decisão, o que mudou desde a versão anterior, o visto e o lido e a objeção.
