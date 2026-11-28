# Núcleo · entender, achar o nó, entregar

Toda entrada passa por aqui antes de escolher forma, figura ou frase. A forma sai
do [roteamento](roteamento.md); as regras que valem em todas as formas estão em
[Padrões](padroes.md).

## Fontes

- Antes de escrever, saiba quem lê, a pergunta, o objeto e o resultado desejado.
- **Resumo, memória e documento anterior são pistas.** O fato que entra é relido
  na fonte: a intenção na spec e na decisão; o comportamento atual no código
  vigente, na tela ou na saída do motor. Refazer um documento com os fatos de
  outro repete o defeito dele.
- Separe fato confirmado, decisão, trabalho em curso, inferência e desconhecido.
  Código comprova existência, não intenção. Proposta e exemplo hipotético levam
  rótulo onde aparecem. Número, mensagem e nome são os reais.
- Significado opaco ou contestado: [Reconstruir significado](clareza.md) antes
  de desenhar.
- Em documento existente, preserve o que ainda representa o modelo certo.
  Documentar não autoriza implementar, rodar campanha de testes nem publicar
  em outro destino.

## Entender

1. **O que já foi decidido.** Leis de uma aula anterior, spec aceita, ordem dada
   na conversa em curso, com a frase de quem pediu e a data. A entrega segue cada
   decisão; numa aula ou decisão ela entra em Leis. O que diverge vira pergunta.
2. **O sistema.** Dono, dados, quem escreve e quem lê, ciclo de vida, a regra
   que não pode quebrar. Com `architecture-research` disponível, use-a.
3. **O material de quem pediu** é a fonte principal: a ordem do raciocínio, os
   nomes e os exemplos são dele; cada exemplo vira uma figura.

## O nó

O pedido apresenta o que existe (o nó é a regra que gera os casos e a palavra
que a carrega) ou põe um problema na mesa (o nó é o que prende: a dor com o
número real, por que as tentativas falharam, a regra menor que resolve). Dor e
virada só entram quando a fonte as tem.

Ache a pergunta em pauta com o caso real ("Por que um Cálculo de 05/11/2025
mostra a Ana com 46 anos?"), a régua em que todos os casos cabem e uma palavra
para o modelo, a mesma do começo ao fim. Por forma: no cartão, a regra do caso;
na aula, a regra que gera os casos; em Decidir, a pergunta com as saídas; na
Montagem, a fronteira entre peça e consumidor; na Prova, a afirmação e o
resultado que a derrubaria; em Explicar, a cadeia de causa.

Pergunte, nesta ordem, até uma frase explicar todos os casos:

1. Onde mais isso aparece? (os irmãos do caso)
2. Que regra gera todos? Teste prevendo um caso que ninguém mostrou.
3. Quem já resolveu? (mercado, biblioteca, caso irmão, decisão anterior)
4. Onde o erro nasce, e que nomes somem quando a regra sobe para lá?
5. Que duas verdades valem ao mesmo tempo?
6. O que a pessoa faz, e o que acontece na segunda visita?

Numa apresentação, bastam 1, 2, 3 e 6. Defeito de causa desconhecida: compare
com o irmão que funciona e ache o fato barato que divide as causas. O nó ainda
falta se pede duas frases ou se a solução acrescenta um nome sem apagar nenhum.
A tentativa que falhou só entra com o caso em que quebra.

## Calibrar

Com o nó, escreva para si três linhas ([Padrões](padroes.md#calibrar-antes-de-montar)):
altura, profundidade e distância. Depois, a origem, na altura escolhida.

## Antes de entregar

- **A objeção mais forte,** em uma frase, conferida na fonte. Vai na resposta do
  chat, com o que não deu para conferir como limite.
- **A página, vista:** o [check](../scripts/check.mjs) e os screenshots dele.
  Depois, cinco segundos só na primeira tela: de que se trata e o que responde?
- **A distância:** cada tema da lista tem a sua parte; nenhuma parte fora dela.
- **Visto e lido:** o que foi observado rodando, separado do que foi lido. No
  cartão, no `d-src`; nas outras formas, na resposta do chat.
- **O acervo:** se a forma de explicar foi excepcional, registre pelo
  [Acervo](acervo.md); se não, siga sem comentar.
