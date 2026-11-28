# Canvas: criar, publicar, conferir

**Onde mora.** No canvas existente do assunto (leia-o antes com `Artifact read`;
a versão viva pode ser mais nova) ou, sem canvas, num novo: `Artifact quickstart`
com `intent: "design"`.

**O design system HTML Didático.** Os boards são marcação do kit, vestida pelo
`kit.css` deste pacote. O motor escreve a cópia em `project/ds/hd/components/bundle.css`
e registra `hd` no `canvas.json`; ela entra no mesmo publish dos boards. Nada vem
de link nem de outro artifact.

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
