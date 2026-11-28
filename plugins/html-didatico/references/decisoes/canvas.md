# Canvas: criar, publicar, conferir

**Onde mora.** No canvas existente do assunto (leia-o antes com `Artifact read`;
a versão viva pode ser mais nova) ou, sem canvas, num novo: `Artifact quickstart`
com `intent: "design"`.

**O design system HTML Didático.** Os boards são marcação do kit, vestida pelo
`bundle.css` do [design system](https://claude.ai/artifact/4qkdmqk1fvJZK58isz2Uqa).
Instale ou atualize num publish só, como manda
`artifact-type/reference/design-system-components.md` do canvas:

```
files:
  "project/ds/hd/components/bundle.css": { "artifact": "https://claude.ai/artifact/4qkdmqk1fvJZK58isz2Uqa", "path": "project/components/bundle.css" }
  "project/ds/hd/tokens.json":           { "artifact": "https://claude.ai/artifact/4qkdmqk1fvJZK58isz2Uqa", "path": "project/tokens.json" }
  "project/canvas.json": com o registro
    { "title": "HTML Didático", "namespace": "hd", "artifact": "https://claude.ai/artifact/4qkdmqk1fvJZK58isz2Uqa",
      "version": "<versão que a ferramenta informa>", "copiedAt": "<agora>" }
```

Sem `bundle.js`: a marcação chega montada. O motor recusa canvas sem esse
registro. Quando o kit muda, o design system é republicado e a cópia do canvas é
atualizada com os mesmos dois arquivos.

**Fontes versionadas.** Baixe o `project/` para a pasta do trabalho, com
`project/ds/` e `artifact-type/` no `.gitignore`, e o arquivo de decisões em
`gerador/decisoes.mjs`.

**Publicar.**

```
Artifact publish
  url: <canvas>
  root: <pasta que contém project/>
  file_path: <root>/project/canvas.json
  files: { "project/<mapa>.dc.html": …, "project/D01.dc.html": …, … }
```

O motor imprime a lista exata; páginas que apontam para a nova mudam no mesmo
publish.

**Conferir.** Abra o canvas no navegador do app em `#play-D01` e siga "Próxima"
(sair pela seta ‹, nunca Escape): figuras desenhadas, líder visível, sem código
de nota. Um board no celular (`resize_window` `mobile`, depois `desktop`). No modo
canvas, nenhum artboard corta "Sua resposta"; o frame é de outra origem, então
ajuste `ALTURAS` por ali.
