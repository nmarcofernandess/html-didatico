# Montagem · como um componente se compõe

Uma folha técnica, do primitivo ao consumidor: o desenho à esquerda, os contratos
à direita; ao descer, o leitor reconhece as mesmas peças numa composição maior.
Parta do [montagem-ouro](../kit/ouro/montagem.html)
(`node scripts/montar.mjs --novo montagem <destino.html>`); copie a forma, nunca
nomes nem props sem conferir.

## Investigue de fora para dentro

Comece pelo componente específico e siga imports, JSX e tipos até a fronteira
real (HTML, primitivo do design system, biblioteca externa). Leia antes o que o
projeto mantém sobre si (mapa, patterns, contexto) e cruze com exports e
consumidores atuais; registre branch, commit e data. Documento descreve intenção;
símbolo implementado comprova existência. Para cada peça: símbolo e origem, papel
nesta montagem, o que renderiza (JSX, slot, `children`, condição), contrato
(props, variants, defaults, valores usados), dados e comportamento, estado da
evidência e fonte com linhas. Biblioteca que não se lê é desenhada como fronteira,
sem inventar internos. O papel é relativo; pasta `shared` não comprova reuso.

## Diferencie as relações

| Relação | Na folha |
|---|---|
| A renderiza B | B dentro de A, no slot e na condição do código |
| Consumidor passa B em `children` | O slot de A contém B, com quem forneceu |
| A importa B | Lista ou ligação `import`, sem contenção |
| Hook ou helper alimenta A | Contrato lateral, não caixa de UI |
| Provider transmite contexto | Provider, valor e leitor confirmados; não é prop |

Cada encaixe é comprovado no JSX. `prop` é prop; `herdado` só com provider e
leitor achados. Portal, fragment e render prop mantêm a topologia real.

## A página

Uma folha contínua, sem abas: cabeçalho curto (componente, recorte, revisão),
árvore só dos arquivos usados (`w-files`), montagem progressiva em faixas
(primitivos → composição → feature → consumidor) com `w-box` aninhados, e o
registro de fontes. Ao lado de cada faixa, o contrato separa **declarado**,
**valor deste consumidor** e **delta proposto**, com nomes e tipos exatos;
tipo não achado é `tipo não confirmado`. `w-code` traz o recorte literal.

As marcas são as do kit: contínua existe, `kind="slot"` é slot ou condição,
`kind="new"` (a caneta) é proposta, tracejado com "não confirmado" é o que falta
provar. Só o delta leva a caneta. Em proposta sobre base existente, o cabeçalho
diz que é proposta e cada mudança é marcada no lugar.

## Limite

Leitura de código comprova estrutura, não runtime; a folha não autoriza
implementar, criar wrapper ou mudar API. Diga quais verificações foram feitas,
quais falharam e quais não rodaram. Se o resultado parece mindmap, ponha
`children` e slots dentro das bordas; catálogo, acrescente a montagem até o
consumidor; prancha de layouts, é Decidir.
