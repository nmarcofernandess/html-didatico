---
name: montagem
description: "Só quando pedem pelo nome a montagem, a anatomia ou o blueprint de componentes em HTML, ou invocam esta skill. Desenha como componentes se montam: primitivos, features, consumidores, árvore, slots, props. Perguntas sobre props ou types sem pedir esse HTML se respondem no chat."
---

# Montagem

1. **Núcleo.** Siga o [Núcleo](../../references/nucleo.md). O nó aqui é a
   fronteira: o que a peça entrega e o que o consumidor compõe.
2. **Playbook.** Leia o [playbook Montagem](../../references/playbooks/montagem.md)
   e abra sua receita exemplar. Investigue mapas, patterns, imports, JSX, tipos e
   consumidores do componente específico até a fronteira real.
3. **Desenho.** Apresente do primitivo ao consumidor: árvore de arquivos,
   montagem progressiva à esquerda e contratos e valores à direita. Diferencie
   import de renderização, origem de children e slots, e hooks de caixas de UI.
   Identifique deltas localmente. O arquivo cumpre o
   [contrato HTML](../../references/html-portatil.md).
4. **Entrega.** Confira cada relação e API contra a fonte, ou marque a lacuna e a
   proposta. Diga o que foi visto rodando, o que foi lido e a objeção mais forte.
   Rode o [check](../../scripts/check.mjs) e olhe os screenshots antes de entregar. Não invente APIs para
   fechar o desenho.

A montagem desenhada não comprova runtime. Se a pergunta é onde ficam as regiões
da tela, use Decidir; para resultados de execução, Prova. Veja o
[roteamento](../../references/roteamento.md).

Toda entrega cumpre os [Padrões](../../references/padroes.md): a forma segue o
conteúdo, a abertura situa quem não viu a conversa e a página em HTML só sai
depois de vista, com o [check](../../scripts/check.mjs) rodado. Entregue, avalie
o [Acervo](../../references/acervo.md).
