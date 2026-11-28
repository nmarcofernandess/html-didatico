# Peças das figuras dos boards

As figuras dos boards são os componentes do [kit](../kit/componentes.md), escolhidos
pela pergunta do quadro como em qualquer documento
([Padrões](../padroes.md#a-forma-segue-o-conteúdo)). O que muda no board:

- É marcação pronta, sem script: abas (`d-tabs`), conferência (`d-check`) e peças
  que se mexem ficam paradas. Mostre o estado que a frase discute.
- Um quadro, uma cena; mesmo caso e mesmo número em todas as figuras da decisão.
- Campo e valor recusado: `w-win` com `w-field` e `w-msg`. Linhas com status:
  `w-list` e `w-item` (`tag`, `tagtone`). Curva no tempo com faixa: `w-line` com
  `w-pt` (`band`, `min`, `max`). Dois lados: `d-cols n="2"`. Tabela de fatos:
  `table class="table"` dentro da `w-fig`, só com as colunas do quadro.
- Status segue a regra do sistema e as faixas reais do catálogo antes de virar
  `tag`. Número com vírgula decimal (`5,5`, `1.000`).
- `<div>` imitando card, modal ou campo não entra: falta componente, ele entra no
  kit antes do board.
