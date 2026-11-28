# Documento didático · processo

A base de Cartão, Aula e do HTML de Decidir: um documento que alguém lê uma vez
e sai sabendo explicar.

1. **Entender e o nó,** pelo [Núcleo](../nucleo.md); **ficha e leitor,** por
   [Conteúdo](../conteudo.md). A pergunta do leitor escolhe a anatomia; uma
   dúvida em até três telas é [Cartão](cartao.md).
2. **Espinha.** Uma linha por pergunta: o que ensina e a representação. Mostre a
   espinha num bloco curto no começo da resposta e siga.
3. **Base.** `node scripts/montar.mjs --novo <cartao|aula|decidir|prova|montagem|maquete|starter> <destino.html>`,
   da raiz do plugin. O kit chega inteiro; ninguém o redigita.
4. **Página.** Copie a composição do exemplo-ouro da anatomia e escreva só o
   corpo, com os [componentes](../kit/componentes.md). O que o documento tem de
   único vai no bloco "desta página": até três regras, só tokens.
5. **Figuras,** pelo método de [Design](../visual/design.md), fechando com a
   [leitura pela figura](../visual/design.md#leitura-pela-figura).
6. **Vista.** `node scripts/check.mjs <arquivo.html>`; depois os screenshots de
   390, 1280 e do escuro contra o exemplo-ouro. Se o seu é o mais carregado, o
   mais vazio ou o mais chapado, esse é o próximo conserto. Uma inspeção, um
   lote de consertos, uma confirmação.
7. **Leitura,** pela revisão de Conteúdo e pelo Antes de entregar do Núcleo.

Na entrega: a anatomia, cada pergunta com a figura que a responde, visto e lido,
a objeção mais forte, o que a fonte não deu e os avisos do check que ficaram,
cada um com o motivo.

## Sistemas

"Explique o sistema em HTML" é uma aula que conta uma organização, nesta ordem
adaptável: onde mora (`w-files`), como funciona (`w-code` literal, `w-flow`), por
que é assim (pelas fontes), quem usa (`w-tree`, `w-box`), um caso real com datas
absolutas (`w-timeline`) e o que fazer. Títulos explicam ("Existe uma chave,
desligada no CI"); o que existe e não roda aparece tracejado (`off`). Anatomia
com children e slots é Montagem.
