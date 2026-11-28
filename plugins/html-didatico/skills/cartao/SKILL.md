---
name: cartao
description: "Só quando pedem um cartão de HTML didático pelo nome ou invocam esta skill. Uma página de HTML: a pergunta, o caso em uma linha e até três telas do produto em que a resposta se vê. 'Me mostra' ou 'não entendi' sem pedir HTML se responde no chat."
---

# Cartão

Uma dúvida, uma página. Siga o [playbook Cartão](../../references/playbooks/cartao.md):
conte a explicação em poucas frases, marque as telas que elas citam e desenhe essas
telas no mesmo caso, com os [componentes](../../references/kit/componentes.md), a
partir de `node scripts/montar.mjs --novo cartao <destino.html>` (raiz do plugin).

Chamado pelo nome, o cartão governa. Conteúdo que pede mais de três telas ou dois
casos: diga na entrega e proponha a Aula; escolha aberta é de Decidir.

Toda entrega segue o [Núcleo](../../references/nucleo.md) e os [Padrões](../../references/padroes.md); HTML só sai depois do [check](../../scripts/check.mjs) e dos screenshots dele.
