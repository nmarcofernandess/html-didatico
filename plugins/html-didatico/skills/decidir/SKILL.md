---
name: decidir
description: "Só quando pedem pelo nome decisões em HTML, boards de decisão, maquete ou wireframe de tela, ou invocam esta skill. Põe cada decisão na mesa: a pergunta, as opções no mesmo caso, a recomendada e 'Responda no chat'. Revisar spec, escolher entre A e B ou listar perguntas abertas, sem pedir HTML ou board, se responde no chat."
---

# Decidir

Quem decide olha o caso e responde no chat. A entrega pergunta; nada é aplicado
antes da resposta.

1. **Núcleo.** Siga o [Núcleo](../../references/nucleo.md): entenda o assunto na
   fonte, recolha o que já foi decidido e ache o nó, que aqui é a pergunta com o
   caso e as saídas.
2. **Gramática.** Siga [Decisão](../../references/decisao.md): levante as
   decisões, apure o estado atual na fonte e escreva cada uma com a pergunta, o
   que acontece, as opções comparadas no mesmo caso e a resposta com a
   recomendada. As telas, a atual e a de cada opção, saem do design system
   real do produto (`w-ds`), e o print real, quando há, entra em `w-shot`;
   wireframe só sem design system que se ache. A resposta é um `<d-answer>`, e
   o texto copiado leva o identificador, a pergunta completa, o rótulo e o
   comentário, como manda [Padrões](../../references/padroes.md).
3. **Saída.** A [tabela de saídas](../../references/decisao.md#a-saída) escolhe
   pelo host e pela pergunta: no canvas de Design do Claude, os
   [boards](../../references/decisoes/boards.md); sem canvas, o HTML com uma aba por decisão, de
   `node scripts/montar.mjs --novo decidir <destino.html>`; pergunta de layout,
   a [maquete](../../references/playbooks/maquete.md).
4. **Entrega.** O que [Decisão](../../references/decisao.md#na-resposta-do-chat)
   pede na resposta do chat.

Maquete aprovada expressa intenção de produto; não comprova implementação.
Dúvida dentro de um assunto que também precisa ser ensinado é a tab Dúvidas de
uma Aula. Veja o [roteamento](../../references/roteamento.md).

Toda entrega cumpre os [Padrões](../../references/padroes.md): a forma segue o
conteúdo, a abertura situa quem não viu a conversa e a página em HTML só sai
depois de vista, com o [check](../../scripts/check.mjs) rodado. Entregue, avalie
o [Acervo](../../references/acervo.md).
