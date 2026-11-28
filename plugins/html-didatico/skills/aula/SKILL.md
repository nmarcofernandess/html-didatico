---
name: aula
description: "Só quando pedem pelo nome uma aula, um manual, um passo a passo, um quickstart ou um mural em HTML, ou invocam esta skill. Ensina um assunto inteiro em HTML portátil, em quadros. 'Como funciona' ou 'me ensina' sem pedir HTML se responde no chat."
---

# Aula

Um assunto inteiro de pé: quem lê uma vez sai sabendo explicar.

1. A pergunta do leitor escolhe a anatomia em [Conteúdo](../../references/conteudo.md#2-leitor-e-pergunta):
   passo a passo, explicação, mural ou aula em quadros. O processo é o do
   [playbook didático](../../references/playbooks/didatico.md); assunto em
   construção, com dúvidas e decisões, soma o [playbook Aula](../../references/playbooks/aula.md).
2. O arquivo nasce de `node scripts/montar.mjs --novo <aula|starter> <destino.html>`
   (raiz do plugin); só o corpo muda, com os [componentes](../../references/kit/componentes.md).
3. Cada pergunta ganha a forma em que a resposta se vê, feita de componentes `w-*`,
   e passa pela [leitura pela figura](../../references/visual/design.md#leitura-pela-figura).
4. Entregue um HTML só e, na resposta, o visto, o lido e a objeção mais forte.

Decisões abertas dentro do assunto viram a tab Dúvidas; fora de uma aula, são de
Decidir.

Toda entrega segue o [Núcleo](../../references/nucleo.md) e os [Padrões](../../references/padroes.md); HTML só sai depois do [check](../../scripts/check.mjs) e dos screenshots dele.
