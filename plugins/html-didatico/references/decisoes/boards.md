# Boards · a decisão no canvas de Design

Saída de [Decisão](../decisao.md) no canvas de Design do Claude, com o design
system HTML Didático instalado ([canvas](canvas.md)); sem canvas, o HTML com uma
aba por decisão. Escolha visual pontual (dois ícones) é [maquete](../playbooks/maquete.md).

## O que se entrega

1. **Mapa** (`MAPA.arquivo`): como decidir em três passos e as decisões em grupos
   (**Mudam o sistema**, **Ficam como estão**, **Arrumação**), cada uma com a
   recomendação curta e o link; embaixo, "Já decidido" (data, lei, origem).
2. **Um board por decisão** (`D01`…), vertical:

| Quadro | Mostra |
|---|---|
| O que acontece | A situação com o caso real |
| Hoje | Como o sistema faz, na tela que a pessoa usa, conferido na fonte |
| Com a recomendação | Como fica se aceitar |
| Sua resposta | Opções, a recomendada, "Responda no chat: 1A ou 1B", num `<d-answer>` |

Se a recomendação é manter, o quadro 2 é "Hoje, que é a recomendação" e o 3 "Se
fosse a outra opção". Estado atual não conferido não vira quadro "Hoje". Cada
quadro: título, **uma frase** com o líder em negrito e uma figura no estado que a
prova. As telas são do design system do produto, instalado no canvas ao lado do
HTML Didático; print real entra como imagem; wireframe só sem design system.

## Como fazer

1. Escreva as decisões no [formato](formato.md) do motor, com as figuras pelas
   [peças](pecas.md). Componente que falta entra no kit.
2. Confira em HTML: `node <plugin>/references/decisoes/gerar.mjs <decisoes.mjs> --html <pasta>`,
   rode o check que ele imprime e olhe os screenshots.
3. Gere no canvas: `node <plugin>/references/decisoes/gerar.mjs <decisoes.mjs> <canvas>/project`.
   O motor valida, pré-renderiza cada board com o kit (Playwright), escreve a
   cópia do kit em `project/ds/hd/`, atualiza o `canvas.json` e lista os arquivos
   a publicar.
4. Publique e confira como em [canvas](canvas.md); versione o arquivo de decisões
   e o `project/` na pasta do trabalho, com push.

| Sintoma | Faça |
|---|---|
| Board sem estilo | Publique o `project/ds/hd/components/bundle.css` que o motor listou |
| Componente cru | O nome não existe no kit; confira em [componentes](../kit/componentes.md) |
| Board recusado por ser de outra página | `PREFIXO` e `MAPA.arquivo` próprios por assunto |
| Board antigo no canvas | Mande o arquivo listado pelo motor como `null` no publish |
| Board cortado | Ajuste `ALTURAS` até "Sua resposta" aparecer inteira |

Só leitura no produto. Copy dos boards passa por `strings-safadas` quando
disponível. Canvas feitos com o motor antigo abrem com a cópia própria dele.
