# Arquivo de decisões

Um módulo ES (`decisoes.mjs`) lido pelo motor ([gerar.mjs](gerar.mjs)). Exemplo-ouro:
[numeros-e-unidades.mjs](exemplos/numeros-e-unidades.mjs); copie a forma, nunca o
conteúdo.

| Export | Obrigatório | O que é |
|---|---|---|
| `PAGINA` | sim | `{ id, nome, depois_de }`: página do canvas, criada depois de `depois_de` se faltar |
| `MAPA` | sim | `{ arquivo, titulo, titulo_canvas, olho, data, depois, onde, pergunta, links }`: arquivo do mapa (`.dc.html`), título da capa e do canvas, produto e assunto, data dd/mm/aaaa, o que acontece depois das respostas, a origem (`onde`, `pergunta`) e no máximo um link `[[rótulo, arquivo]]` |
| `DECISOES` | sim | As decisões, na ordem do mapa (muda, fica, arruma) |
| `JA_DECIDIDO` | não | `[[data, lei, origem]]` |
| `ALTURAS` | não | `{ mapa: 1700, D01: 3100 }`; padrão 3000, mapa 2200 |
| `PREFIXO`, `LARGURA` | não | `'D'` e `1400` |

```js
{
  short: 'Faixa do Triglicerídeos sem jejum',          // linha do mapa e título no canvas
  kind: 'muda',                                        // muda | fica | arruma
  q: 'Triglicerídeos sem jejum: desejável abaixo de 150 ou de 175 mg/dL?',
  rec: 'Desejável abaixo de 175 mg/dL.',               // recomendação curta, no mapa
  quadros: [                                           // [título, frase, figura]; 2 ou 3
    ['O que acontece', 'São dois exames: sem jejum e em jejum de 12h.', `<w-fig cap="…">…</w-fig>`],
    ['Hoje', 'Os dois usam a mesma faixa. 160 mg/dL dá <b>Limítrofe alto</b>.', `<w-fig cap="…">…</w-fig>`],
    ['Com a recomendação', 'Sem jejum, abaixo de 175. O mesmo 160 dá <b>Adequado</b>.', `<w-fig cap="…">…</w-fig>`],
  ],
  opts: [['A · Faixa própria sem jejum', 'Desejável abaixo de 175 mg/dL, pelo Consenso Brasileiro de 2016.'],
         ['B · Uma faixa só', 'Manter 150 nos dois até a curadoria revisar.']],
  pick: 0,                                             // índice da recomendada
}
```

A figura é uma `w-fig` do kit ou um `d-cols` com uma `w-fig` por lado; frase e
opções são HTML (`<b>` no líder, `&lt;` para menor). O motor confere os campos
obrigatórios, a data, `kind`, opções "A · …", "B · …" em ordem, `pick`, 2 ou 3
quadros, leis em três colunas, `{{` em nenhum texto, componente desconhecido e
board de outra página; o check, na saída `--html`, confere o resto.

Escrevendo: `q` com o caso e as saídas; opção pelo que faz; frase do quadro com o
líder em negrito e o número real, uma frase; valores da fonte do produto; datas
absolutas; caneta só no dado do quadro.
