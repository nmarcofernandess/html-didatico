---
name: montagem
description: "Só quando pedem pelo nome a montagem, a anatomia ou o blueprint de componentes em HTML, ou invocam esta skill. Desenha como componentes se montam: primitivos, features, consumidores, árvore, slots, props. Perguntas sobre props ou types sem pedir esse HTML se respondem no chat."
---

# Montagem

O nó é a fronteira: o que a peça entrega e o que o consumidor compõe. Siga o
[playbook Montagem](../../references/playbooks/montagem.md): investigue mapas,
patterns, imports, JSX, tipos e consumidores até a fronteira real e desenhe do
primitivo ao consumidor, com os contratos ao lado. Confira cada relação e API na
fonte ou marque a lacuna; não invente API para fechar o desenho.

A montagem não comprova runtime. Onde ficam as regiões da tela é Decidir;
resultado de execução é Prova.

Toda entrega segue o [Núcleo](../../references/nucleo.md) e os [Padrões](../../references/padroes.md); HTML só sai depois do [check](../../scripts/check.mjs) e dos screenshots dele.
