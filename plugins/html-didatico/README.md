# HTML Didático

Uma entrada automática e seis diretas:

| Nome | Entrada |
|---|---|
| HTML Didático | [html-didatico](skills/html-didatico/SKILL.md): pedem um HTML sem nomear a forma; ela escolhe e monta. |
| Cartão | [cartao](skills/cartao/SKILL.md): uma dúvida em uma página, com as telas do caso. |
| Aula | [aula](skills/aula/SKILL.md): explicação, passo a passo, mural e aula em quadros. |
| Decidir | [decidir](skills/decidir/SKILL.md): boards no canvas de Design, HTML com uma aba por decisão, ou maquete. |
| Montagem | [montagem](skills/montagem/SKILL.md): árvore, children, slots e contratos. |
| Prova | [prova](skills/prova/SKILL.md): evidência pelo renderer oficial, ou fluxo manual permitido. |
| Explicar | [explicar](skills/explicar/SKILL.md): texto no chat, sem arquivo. |

Use o namespace `html-didatico` seguido do ID; os metadados Codex estão em
`agents/openai.yaml` de cada entrada. O plugin só entra quando pedem um HTML ou
invocam a skill.

O [núcleo](references/nucleo.md) vale para as sete; [roteamento](references/roteamento.md),
[padrões](references/padroes.md), [conteúdo](references/conteudo.md),
[decisão](references/decisao.md), [design](references/visual/design.md) e
[HTML portátil](references/html-portatil.md) são compartilhados, e os playbooks
ficam em `references/playbooks/`.

Todo HTML usa um design system só: `d-*` para o documento e `w-*` para a figura
([referência](references/kit/componentes.md), [folha de peças](references/kit/pecas.html)).
Cria-se o arquivo por cópia
(`node scripts/montar.mjs --novo <cartao|aula|decidir|prova|montagem|maquete|starter> <destino.html>`),
escreve-se só o corpo e roda-se o [check](scripts/check.mjs). Os
[exemplos-ouro](references/kit/ouro/) são o padrão de qualidade.

Instale pela última tag do repositório
[nmarcofernandess/html-didatico](https://github.com/nmarcofernandess/html-didatico)
pelo marketplace do host; confira versão, origem e as sete skills, e recarregue a
sessão.
