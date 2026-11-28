# Cartão · uma dúvida da conversa em uma página

Uma pergunta, o caso em uma linha e as telas do produto em que a resposta se vê.
Curto porque o entendimento está pronto: antes vêm [entender](../nucleo.md#entender)
e [o nó](../nucleo.md#o-nó). Mais de três telas ou dois casos pede Aula; uma
escolha aberta, [Decisão](../decisao.md).

## A jornada

1. **Conte a explicação em poucas frases,** para você. No cartão-ouro foram seis:
   o contexto clínico dá a data do registro; a idade vem do nascimento; idade na
   data diferente da de hoje põe cadeado; data diferente de hoje, o calendário
   avisa; o import mostra a data da fonte; o receptor mantém a sua.
2. **Marque as telas que essas frases citam** (ali: o editor do Cálculo, o modal
   de import, o dado trazido). Explicação que não cita tela nenhuma ainda não foi
   entendida no produto.
3. **Desenhe as telas no mesmo caso,** com os nomes e os números do produto.
4. **Tire do texto o que a tela mostra;** o resto vira legenda ou `w-callout`.

## Base e anatomia

`node scripts/montar.mjs --novo cartao <destino.html>` (sem Node, `cp` do
[cartão-ouro](../kit/ouro/cartao.html)); só o corpo muda.

| Peça | Marcação |
|---|---|
| A pergunta, até oito palavras | o filho de `<d-cover kind="Cartão">` em `<d-doc card>` |
| O caso: quem, o quê, quando, com os números das telas | `sub` da `d-cover` |
| De uma a três telas, na ordem em que acontecem | `<d-cols n="3">`, uma `w-fig` cada |
| O que a tela não diz sozinha | `w-callout`; com `mark` e `pin`, a caneta |
| A legenda, até doze palavras | `cap` da `w-fig` |
| O estado: visto rodando, lido, o que falta, a data | `d-src` |

Até 90 palavras fora das figuras (o ouro tem 63). Sem trilho, abas, carimbo ou
partes com título: isso é de documento.

## Revisão e entrega

Sem a conversa: título, caso e primeira tela dizem de que situação se trata? Só
pela figura: cada frase do passo 1 aparece numa tela, anotação ou legenda. Na
entrega, em duas ou três linhas: as telas, a objeção mais forte e o que não foi
conferido; o visto e o lido já estão no estado.
