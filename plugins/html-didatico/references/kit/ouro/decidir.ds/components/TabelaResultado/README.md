Tabela de resultado de exames: um card com título e uma linha por exame (Exame, Valor, Status).

**O consumidor fornece** — `titulo` e `linhas`: cada linha com `id`, `exame`, `valor` (texto com a unidade), `status`
(o rótulo do chip; sem status, a célula mostra "—") e `tom` (`success`, `warning`). `grupo: true` faz da linha o
cabeçalho de um composto; `sub: true` recua a linha como item dele. Cada linha sai com `data-linha="<id>"`, para
marcar a mudança numa opção (`muda="[data-linha=hdl]"`).
