---
name: decidir
description: "Só quando pedem pelo nome decisões em HTML, boards de decisão, maquete ou wireframe de tela, ou invocam esta skill. Põe cada decisão na mesa: a pergunta, as opções no mesmo caso, a recomendada e 'Responda no chat'. Revisar spec, escolher entre A e B ou listar perguntas abertas, sem pedir HTML ou board, se responde no chat."
---

# Decidir

Quem decide olha o caso e responde no chat; nada é aplicado antes da resposta.

1. Siga [Decisão](../../references/decisao.md): levante as decisões, apure o estado
   atual na fonte e escreva cada uma com a pergunta, o que acontece, as opções no
   mesmo caso e a resposta com a recomendada, num `<d-answer>`. As telas, a atual e
   a de cada opção, saem do design system do produto (`w-ds`, montado com
   `--ds`) e dos prints reais (`w-shot`); a opção sempre muda a tela de hoje.
2. A [saída](../../references/decisao.md#a-saída) vem do host e da pergunta: no
   canvas de Design, os [boards](../../references/decisoes/boards.md); sem canvas,
   `node scripts/montar.mjs --novo decidir <destino.html> --ds <pasta do DS>`; pergunta de layout, a
   [maquete](../../references/playbooks/maquete.md).
3. Na resposta do chat, o que [Decisão](../../references/decisao.md#o-ciclo-e-a-resposta-do-chat) pede.

Dúvida dentro de um assunto que também precisa ser ensinado é a tab Dúvidas de
uma Aula.

Toda entrega segue o [Núcleo](../../references/nucleo.md) e os [Padrões](../../references/padroes.md); HTML só sai depois do [check](../../scripts/check.mjs) e dos screenshots dele.
