# Escolher pela pergunta

O plugin só entra quando pedem um HTML: "HTML didático", "um HTML disso", uma
forma pelo nome (cartão, aula, board, maquete, montagem, prova) ou a skill
invocada. "Me mostra", "me explica", "como funciona", "decide comigo" e
"organiza isso" sem pedir HTML se respondem no chat, sem arquivo: um HTML que
ninguém pediu atrapalha.

Pedido o HTML sem a forma, a entrada HTML Didático escolhe por esta tabela.
Forma nomeada governa; se o conteúdo conflita (chamar proposta de prova), diga a
diferença sem fabricar evidência.

| Na mesa | Entrada | Sai | Siga |
|---|---|---|---|
| Uma dúvida, um defeito, um exemplo da conversa | [Cartão](../skills/cartao/SKILL.md) | Uma página: a pergunta, o caso em uma linha, até três telas | [Cartão](playbooks/cartao.md) |
| Um assunto inteiro: como funciona, como faço, onde estamos | [Aula](../skills/aula/SKILL.md) | Explicação, passo a passo, mural ou aula em quadros | [Didático](playbooks/didatico.md), [Aula](playbooks/aula.md) |
| Uma escolha aberta, uma fila de perguntas de spec, "como ficaria" | [Decidir](../skills/decidir/SKILL.md) | Opções no mesmo caso, a recomendada, "Responda no chat" | [Decisão](decisao.md) |
| Como peças se compõem: árvore, children, slots, props | [Montagem](../skills/montagem/SKILL.md) | Do primitivo ao consumidor, com contratos | [Montagem](playbooks/montagem.md) |
| A evidência de que funciona | [Prova](../skills/prova/SKILL.md) | Pelo renderer do projeto; sem ele, verificação planejada e preenchida | [Prova](playbooks/prova.md) |
| Explicar em texto, com a skill invocada | [Explicar](../skills/explicar/SKILL.md) | Texto no chat | [Reconstruir significado](clareza.md) |

A menor forma que responde é a certa: conversa longa não transforma dúvida em
aula. Até três telas do mesmo caso cabem num cartão.

## Fronteiras

- Dúvidas de produto dentro de uma aula viram a tab Dúvidas, não outro documento.
- "Um board por decisão", "como está e como ficaria" ou códigos de decisão de uma
  spec: Decidir, boards no canvas de Design; sem canvas, o HTML com uma aba por
  decisão.
- Wireframe de tela e maquete, mesmo sem alternativa: Decidir.
- Blueprint: Decidir se a pergunta é onde ficam as regiões; Montagem se é como
  as peças se compõem.
- Wireframe de prova é Prova. Explicação que cita um pack continua explicação.

O ciclo: um cartão que virou assunto pede aula; uma aula que abriu escolha pede
decisão; a resposta vira lei e volta para a aula. Em pedido misto, um documento
principal. Pergunte só quando duas leituras mudam a entrega, e sobre o
resultado, nunca sobre o formato.
