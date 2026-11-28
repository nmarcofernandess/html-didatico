# Maquete · pergunta de layout

Saída de [Decisão](../decisao.md) quando a pergunta é onde ficam as regiões e como
a interface se comportaria. Parta do [maquete-ouro](../kit/ouro/maquete.html)
(`node scripts/montar.mjs --novo maquete <destino.html>`); copie a forma, nunca os
dados. Declare `WIREFRAME · REV N`, o recorte, os estados e o que é proposta.

- Mostre hierarquia, regiões, navegação, ações e estados, com origem e destino
  das interações; controle demonstrativo é rotulado como simulação.
- A estrutura é wireframe do kit (`w-win`, `w-field`, `w-list`, `w-text`); a região
  em disputa leva a caneta e o resto recua em cinza. Copy real só quando conhecida.
- Quando o que se escolhe é a aparência da tela, e não onde as coisas moram, as
  telas saem no design system do produto (`w-ds`), como em toda decisão.
- Alternativas da mesma estrutura mantêm esqueleto, volume e viewport; destaque só
  a diferença e diga o custo de cada uma (cliques, visibilidade, reaprendizado).
- Fecho: a recomendada e "Responda no chat", num `<d-answer>` com `q`. Sem decisão
  pendente, registre o resultado sem fabricar pergunta; em nova revisão, "o que
  mudou".

Aprovar a maquete expressa intenção de produto: não comprova implementação nem
escolhe componentes. A implementação usa os componentes e patterns reais.
