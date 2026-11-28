# Reconstruir significado

Para quando o problema não é prosa feia, e sim entendimento que falta: um TL;DR de
PRD, uma spec certa e opaca, uma explicação técnica para quem não é da área, um
HTML com bom layout e história errada. Revisão só de gramática e ritmo não passa
por aqui.

> Não simplifique as palavras que existem. Reconstrua o assunto e explique de novo
> com as suas.

Modos, o menor que serve: **explicar** (responde em prosa, sem editar arquivo),
**reescrever** (troca a explicação no artefato indicado, preservando o resto) ou
**TL;DR** (a explicação mais curta que mantém a cadeia de causa).

## Procedimento

1. **Leia o alvo inteiro** e a fonte que ele cita, até estabelecer o significado,
   sem auditoria ilimitada. Classifique cada afirmação: confirmada, decisão, em
   curso, inferência ou desconhecida. Nunca transforme as três últimas em fato.
2. **Monte o modelo de objetos e casos.** O que a pessoa acha que está mexendo;
   que casos existem e por que diferem; quem é dono de cada conceito; o que é
   decisão reutilizável da pessoa e o que só vale na tela de origem; o que se
   preserva, descarta, recria ou recalcula. "Igual" e "diferente" dizem em que
   eixo (identidade, nome, conteúdo, ciclo de vida, lugar na tela).
3. **Monte a cadeia de causa:** situação conhecida → mecanismo atual → onde ele
   não serve e por quê → consequência visível → comportamento alvo → limite.
   Um exemplo concreto antes da regra geral.
4. **Pague a dívida de inferência.** "O nome fica duplicado" pede onde moram os
   dois valores e por que são um conceito só. "Leva resto de contexto" pede
   quais valores viajam e por que não deviam. Identificador, flag e snapshot não
   explicam sozinhos: diga o que fazem.
5. **Reescreva a partir do modelo,** com a fonte fechada. Trocar termo técnico
   por termo mais macio, frase a frase, mantém a ambiguidade com outra roupa.

## Portões

- **Objeção razoável:** por quê? onde? o que muda? não é intencional? isso já
  existe ou só foi decidido? Objeção previsível com resposta real ganha a
  resposta no texto.
- **Paráfrase de livro fechado:** depois de uma leitura, alguém de fora reconta o
  que a pessoa faz, que casos importam, o que o sistema faz hoje e por quê, o que
  dá errado num exemplo, o que muda e o que não muda.
- **Verdade:** reabra as fontes. Candidata não virou decisão, mudança em curso
  não virou estado atual, exemplo não virou regra.

O texto final é fiel à fonte, ensina o modelo antes dos nomes internos, tem os
elos de causa, valores concretos e consequências visíveis, e não usa mais
estrutura do que o leitor precisa.
