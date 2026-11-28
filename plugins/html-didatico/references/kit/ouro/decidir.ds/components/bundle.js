/* Design system de exemplo do html-didatico: dois componentes React para o exemplo-ouro de decisão.
   Lê window.React e expõe window.Exemplo, como o bundle de um design system de produto. */
(function () {
  var h = window.React.createElement
  function Chip(p) { return h('span', { className: 'ex-chip ex-' + (p.color || 'default') }, p.children) }
  function TabelaResultado(p) {
    var linhas = p.linhas || []
    return h('div', { className: 'ex-card' },
      p.titulo ? h('p', { className: 'ex-titulo' }, p.titulo) : null,
      h('table', { className: 'ex-tabela' },
        h('thead', null, h('tr', null, h('th', null, 'Exame'), h('th', null, 'Valor'), h('th', null, 'Status'))),
        h('tbody', null, linhas.map(function (l) {
          return h('tr', { key: l.id, className: l.grupo ? 'ex-grupo' : l.sub ? 'ex-sub' : '', 'data-linha': l.id },
            h('td', null, l.exame),
            h('td', { className: 'ex-num' }, l.valor || '—'),
            h('td', null, l.status ? h(Chip, { color: l.tom }, l.status) : h('span', { className: 'ex-vazio' }, '—')))
        }))))
  }
  window.Exemplo = { Chip: Chip, TabelaResultado: TabelaResultado }
})()
