# Aula · um assunto consolidado, com as tabs que o pedido pede

Um HTML em que o assunto fica de pé: como funciona, como fica na tela, o que
falta decidir e o que já foi decidido. Parta da [aula-ouro](../kit/ouro/aula.html)
(`node scripts/montar.mjs --novo aula <destino.html>`) e troque o conteúdo tab
por tab; copie a forma, nunca os fatos. A aula abre pela origem, na altura da
pergunta, e a tab Aula percorre a lista da distância, um quadro por tema.

Antes de escrever: as leis da aula anterior, se existe, são a fonte do que já foi
decidido (mudar uma lei pede nova decisão); a ficha ganha duas linhas, o decidido
(vai para Leis) e o aberto com as opções (vai para Dúvidas).

## As tabs

| Tab | Entra quando |
|---|---|
| Aula | Sempre |
| Na tela | O pedido pede teste, protótipo ou "como fica" |
| Dúvidas | Há mais de uma opção para algo que muda o resultado |
| Leis | Quem pediu já decidiu algo sobre o assunto |
| Roadmap | Pedido, ou uma lei muda o que já existe no produto |

Ordem fixa. Com uma tab só, sem barra: a página é a aula. Tab sem material sai.

## Aula

Cada parte é um quadro, `d-part` com `title` (a pergunta que o leitor faria, com o
caso: "Essa quantidade é de uma dose ou do dia?"), `answer` (a resposta em uma
linha, com `**o trecho que decide**`) e `rule` (a regra que se leva, depois da
figura). A figura prova a frase, em largura total, e é um desenho próprio do
conceito com o grupo Esquema; dois quadros seguidos com a mesma peça: o segundo
ainda não achou o seu desenho. A fonte de pesquisa entra destilada, numa linha,
no `src` da figura. As cores de papel (`role`) valem as mesmas do primeiro ao
último quadro.

- A pergunta seguinte nasce da resposta anterior; o modelo não chega pronto.
- O caso difícil tem quadro próprio ("E se trocar a forma?").
- Com quatro quadros ou mais, o trilho (`rail`).
- Fecho, quando há material: "Qual é a regra, afinal?" (a regra numa tabela),
  "Funciona com os casos difíceis?" e a ficha do modelo de dados.
- A Aula mostra só o decidido; onde há dúvida aberta, o estado atual e o link
  (`#duvida-2`).

## Aula de verificação

Assunto de testar, provar ou integrar: cada pergunta com a sua figura.

| A pergunta | A figura |
|---|---|
| O que a entrega protege? | `w-flow` do gesto ao registro |
| Que verificações existem, e quais ela toca? | `w-box` por família; recorte em `mark`, não lido em `kind="slot"` |
| Dá para testar com a feature em andamento? | `w-layers` como régua de alcance, estado na `tag` |
| A suíte completa cobre tudo? | Duas `w-box`: o que ela contém e o que roda fora |
| Até onde foi a última execução? | `w-flow`; a que parou em `mark`, as que não rodaram em `off` |
| Um teste falhou: quem está errado? | `w-flow` da triagem e `w-matrix` causa × onde se corrige |
| As provas acompanham a arquitetura? | `w-matrix` prova × critério, uma palavra por célula |

Cada nome de suíte, etapa e prova ganha um `li term` na origem. O que a fonte não
dá entra como lacuna visível (`kind="slot"` ou `d-note` Lacuna).

## Na tela

Um protótipo que funciona, só com as peças para mexer e só o estado decidido.
Transição em `w-states`, conta em `w-sim`; o que eles não cobrem vai num
`<script>` curto depois do kit, e um controle muda só a própria peça. Cada tela
inteira, uma por linha, com `state`. Protótipo não comprova o produto: isso é
[Prova](prova.md).

## Dúvidas

Cada dúvida na gramática de [Decisão](../decisao.md), com a marcação do
[HTML com uma aba por decisão](../decisao.md#html-com-uma-aba-por-decisão): uma
subtab por dúvida (`tabs tabs--sub`), `id="duvida-n"`, um `<d-answer>` em cada e
um `<d-answers>` fechando a tab. Para outro quadro, link, nunca o número dele.

## Leis

**Data | Lei | Origem.** Só decisão de quem pediu ("2A em 17/11/2026" ou ordem
explícita); recomendação sem resposta não é lei. A lei é uma frase afirmativa que
se confere. Antes de mudar aula, protótipo ou código do assunto, confira as leis.
Lei superada ganha "Superada em dd/mm/aaaa"; a nova entra com a própria data.

## Roadmap

**No produto | Muda para | Lei de origem.** A coluna da esquerda só tem o que foi
conferido na fonte.

## O ciclo

Respondida uma dúvida: ela sai de Dúvidas, entra em Leis com data e origem, Aula
e Na tela passam a mostrá-la e, se o produto precisa mudar, o Roadmap ganha a
linha. Atualize o mesmo documento. Bancada, boards e scripts de geração não
ficam ao lado da aula: o que importa deles entra destilado.

Na entrega: as tabs abertas e por quê, cada dúvida com a recomendação, as leis
novas, o que a fonte não deu e o que não foi conferido no produto.
