# Componentes do kit

Gerado de `kit.js` por `scripts/montar.mjs`; não edite à mão. A aparência mora em `kit.css`.
Escreva o documento com estes componentes: cada um vira a marcação semântica que o kit veste.
Props são atributos; sem valor, valem como ligadas (`mark`, `on`). Filhos entram onde a tabela diz.

Valem em qualquer `w-*`: `mark` (a caneta contorna ou realça; em `w-code`, escolhe as linhas), `pin="1"`
(número magenta no canto), `click` com `x`/`y` opcionais (cursor sobre o alvo). Em `d-part`, qualquer filho com
`slot="fig"`, componente ou não, vai para a coluna da figura, junto de `w-fig` e `table.table`; em `d-band`,
`slot="aside"` vai para a direita.

## Documento

O chassi: capa, partes, abas, avisos e o pé. Monta a página; não desenha o produto.

### `<d-doc>`

A página inteira. Com card, vira cartão: uma pergunta, uma página.

- `card`: cartão de uma página, mais largo, sem trilho nem abas

### `<d-cover>`

A capa: o rótulo do documento. O filho é o título.

- `kind`: a forma: Cartão, Aula, Explicação, Passo a passo, Decidir, Prova, Montagem, Maquete
- `subject`: produto e assunto
- `ref`: código ou revisão do documento (EF-QS-001 · rev. 1.10)
- `date`: dd/mm/aaaa
- `sub`: o caso em uma linha, com os números
- `lead`: o que o leitor consegue no fim

```html
<d-cover kind="Cartão" subject="DietFlow · Cálculo" date="22/11/2026" sub="Ana nasceu em 15/11/1980; o Cálculo é de 05/11/2025.">Que data vale num Cálculo retroativo?</d-cover>
```

### `<d-origin>`

A origem: logo abaixo da capa, situa quem chega sem ter visto a conversa. Onde estamos, a pergunta real e o que se pede de quem lê. Filhos: li com term, um termo interno cada, definido na primeira aparição.

- `where`: onde estamos: o sistema, a frente e o estado, com a data
- `q`: a pergunta real em jogo, com o caso
- `ask`: o que se pede de quem lê: decidir, conferir, aprender a fazer
- `li term`: o termo interno, como a página o usa; o texto do li o define

```html
<d-origin where="DietFlow, testes do módulo Dieta em 27/11/2026: a ficha ainda está em construção." q="Dá para rodar os testes do módulo agora sem afrouxar teste e sem a feature regredir?" ask="Conferir o recorte e decidir o que entra na rodada."><li term="Full">a suíte que roda todos os proofs de módulo em sequência</li></d-origin>
```

### `<d-part>`

Uma parte: um assunto, um título, uma figura. Com answer, vira quadro de aula: o numeral, a pergunta, a resposta em uma linha, a figura em largura total e a regra que fica. Sem answer, a figura (w-fig, tabela ou slot="fig") vai para a coluna da direita.

- `title`: o título da parte, de preferência a pergunta do leitor
- `answer`: a resposta em uma linha, com **o trecho que decide** em negrito; liga o quadro
- `rule`: a regra que o quadro deixa, em uma frase, depois da figura
- `n`: o marcador do quadro quando não é o número do passo (A, B, C)
- `kicker`: o sobretítulo, número e estado da parte ("01 · Aberta · muda o sistema"); o título diz a pergunta ou a conclusão
- `id`: âncora
- `wide`: empilha texto e figura em largura total
- `desk`: empilha e abre a figura até a largura de um desktop, para a tela de produto inteira, uma por linha

```html
<d-part title="O que separa um exame do outro?" answer="A **régua**: a faixa que diz se o número está bom." rule="Mudou a régua, é outro exame."><w-fig cap="160 mg/dL em duas réguas"><w-ruler label="Triglicerídeos" tags="sem jejum" max="300" unit="mg/dL" cut="175" value="160" verdict="dentro do desejável" tone="ok"></w-ruler></w-fig></d-part>
```

### `<d-steps>`

Passos numerados de verdade: cada d-part de dentro ganha o seu número. Com rail, abre um trilho.

- `rail`: trilho no topo com um atalho por passo (quatro passos ou mais)

### `<d-pager>`

A navegação de uma série de páginas (um board por decisão, as aulas de um curso): o índice à esquerda, a anterior e a próxima à direita. Cada prop é rótulo|endereço.

- `up`: o índice da série: Mapa|Decisoes.dc.html
- `prev`: a página anterior: Anterior|D01.dc.html
- `next`: a próxima, em tinta cheia: Próxima|D03.dc.html
- `label`: o nome da navegação para leitor de tela, quando a página tem duas (padrão: Páginas da série)

```html
<d-pager up="Mapa|#mapa" prev="Anterior|#d01" next="Próxima|#d03"></d-pager>
```

### `<d-tabs>`

Camadas do mesmo documento para leitores diferentes. Filhos: d-tab.

- `sub`: abas dentro de uma aba (as dúvidas de uma aula)

### `<d-tab>`

Uma aba de d-tabs. O id vira endereço: #id abre a aba.

- `label`: o nome na aba
- `id`: âncora (padrão: o rótulo sem acento)

### `<d-note>`

Aviso: uma condição que muda o resultado. O rótulo diz o tipo.

- `tone`: warn | err | ok; mark só quando o aviso é o próprio assunto da parte (a proposta)
- `label`: o tipo do aviso, em palavras

```html
<d-note tone="warn" label="Antes de gerar">A demanda vazia gera uma escala vazia.</d-note>
```

### `<d-check>`

Conferência que o leitor marca. Filhos: li, um item cada.

- `title`: o que se confere

```html
<d-check title="Antes de gerar"><li>Setor com horário</li><li>Equipe com contrato</li></d-check>
```

### `<d-path>`

Onde a coisa fica no produto, do menu até a tela. Separe os níveis com ›.

- `label`: o que vem antes (padrão: Onde)

```html
<d-path>Setores › Novo Setor › Regime</d-path>
```

### `<d-cols>`

Coisas equivalentes lado a lado, como uma comparação. Empilham no celular.

- `n`: 2 ou 3 colunas

### `<d-band>`

Faixa preta: um caminho alternativo. Uma por documento, no máximo. slot="aside" vai para a direita.

- `title`: o título da faixa

### `<d-closing>`

O fecho com carimbo: o único gesto de festa. Diz o que o leitor conseguiu.

- `stamp`: o que o carimbo diz, em até três palavras

```html
<d-closing stamp="Escala no ar">O rodízio já roda sozinho.</d-closing>
```

### `<d-src>`

De onde vem o fato e até onde a conferência foi, em uma linha.

- só filhos

```html
<d-src>Conferido em dev em 22/11/2026, nas figuras 2 e 3.</d-src>
```

### `<d-foot>`

O pé: fecha o rótulo com fio grosso.

- `left`: produto e assunto
- `right`: o documento e a data

```html
<d-foot left="DietFlow · Cálculo" right="Data clínica · 22/11/2026"></d-foot>
```

### `<d-answer>`

Sua resposta: as opções com a recomendada, um comentário e o botão que copia a resposta com a pergunta junto. Filhos: li, uma opção cada; o texto do li diz o que a opção faz.

- `ref`: o identificador da pergunta, como a página o mostra (padrão: Decisão N no painel duvida-N, Dúvida N dentro da aba Dúvidas, Pergunta N fora deles)
- `q`: a pergunta completa (padrão: o título da primeira parte do painel)
- `li code`: o código da opção: 1A
- `li label`: o rótulo da opção: A · Sem teto
- `li rec`: a opção recomendada
- `study`: pergunta que a evidência responde: as opções são aceitar ou contestar a conclusão, sem recomendada

```html
<d-answer ref="Decisão 1" q="B12 de 1.000 mcg: o campo aceita, avisa ou recusa?"><li code="1A" label="A · Sem teto" rec>O limite diário e o aviso de milhar protegem.</li><li code="1B" label="B · Aviso acima de 999 mcg">Aceita e avisa uma vez.</li></d-answer>
```

### `<d-answers>`

Copiar respostas: junta as respostas da página, na ordem, num texto só, com a prévia exata do que vai ser copiado. Uma por documento, depois das decisões.

- `title`: o título (padrão: Copiar respostas)

```html
<d-answers></d-answers>
```

## Tela

O wireframe do produto: janela, campo, lista, botão, mensagem. Traço preto, contexto em cinza.

### `<w-fig>`

A moldura de toda figura: papel quadriculado, a legenda na plaqueta de cima e, quando há, a fonte na última linha.

- `cap`: a legenda: curta, o que a figura mostra, com o dado do caso
- `state`: de que estado é a tela: main, dev · f0b29b2, proposto, wireframe
- `src`: de onde vem o dado da figura, em uma linha
- `bleed`: a tela continua para fora da moldura
- `h`: altura do recorte com bleed (ex.: 17rem)

### `<w-win>`

Uma janela do produto em wireframe: barra com o nome da tela e o corpo.

- `title`: o nome da tela, como no produto
- `icon`: ícone à direita da barra
- `tone`: warn | err: cor do ícone da barra
- `heading`: título dentro do corpo
- `nav`: menu lateral: Item|Item|Item
- `on`: o item ativo do menu

```html
<w-win title="Cálculo" icon="calendar-blank" heading="Dados do Paciente"><w-text lines="2"></w-text></w-win>
```

### `<w-stack>`

Uma pilha: peças uma embaixo da outra, tratadas como uma coluna. Serve para pôr duas pilhas lado a lado em d-cols.

- só filhos

```html
<w-stack><w-box title="Bloco"></w-box><w-box title="Slot" kind="slot"></w-box></w-stack>
```

### `<w-grid>`

Campos curtos lado a lado.

- `cols`: quantas colunas (padrão 2)

```html
<w-grid><w-field label="Abre" value="06h"></w-field><w-field label="Fecha" value="22h"></w-field></w-grid>
```

### `<w-text>`

Barras no lugar das palavras que a história não usa. Variam de largura sozinhas.

- `lines`: quantas linhas (padrão 1)
- `w`: largura da primeira, em %

```html
<w-text lines="3"></w-text>
```

### `<w-field>`

Campo: rótulo em cima, o valor na caixa.

- `label`: o rótulo do produto
- `value`: o que está escrito
- `unit`: unidade à direita
- `icon`: ícone à direita
- `state`: focus | caret
- `tone`: warn | err
- `hint`: a linha abaixo do campo
- `ph`: barra no lugar do valor (largura em %)

```html
<w-field label="Peso" value="62 kg" state="focus"></w-field>
```

### `<w-list>`

Uma lista de linhas separadas por fio. Filhos: w-item.

- só filhos

### `<w-item>`

Uma linha de lista: nome, metadado e uma etiqueta. Filhos entram no fim (um botão).

- `title`: o nome
- `meta`: a linha de baixo
- `tag`: etiqueta à direita
- `tagtone`: ok | warn | err | ink | mark
- `icon`: ícone à esquerda
- `on`: linha selecionada
- `off`: linha que não vale mais
- `tone`: ok | warn | err no nome
- `bar`: barra no lugar do nome (largura em %)

```html
<w-list><w-item title="10/11/2021" meta="62 kg · 1,65 m" tag="selecionada" tagtone="ink" on></w-item><w-item bar="46"></w-item></w-list>
```

### `<w-btn>`

Botão. O primário é o preto; um por tela.

- `kind`: primary | ghost | danger
- `icon`: ícone antes do texto
- `off`: desabilitado

```html
<w-btn kind="primary" click>Importar</w-btn>
```

### `<w-seg>`

Controle segmentado: escolha entre poucas opções, todas à vista.

- `options`: Opção|Opção|Opção
- `on`: a escolhida

```html
<w-seg options="5x2|6x1" on="6x1"></w-seg>
```

### `<w-chip>`

Etiqueta curta de estado.

- `tone`: ok | warn | err | ink

```html
<w-chip tone="ok">Adequado</w-chip>
```

### `<w-toggle>`

Interruptor com o rótulo do produto.

- `on`: ligado

```html
<w-toggle on>Lembrete por e-mail</w-toggle>
```

### `<w-avatar>`

Iniciais de uma pessoa.

- só filhos

```html
<w-avatar>AS</w-avatar>
```

### `<w-kv>`

Uma linha de ficha: rótulo à esquerda, valor ao lado.

- `k`: o rótulo
- `v`: o valor
- `num`: valor numérico, alinhado à direita

```html
<w-kv k="Lipídios" v="35,8 g"></w-kv><w-kv k="Valor energético" v="1.610 kcal" mark></w-kv>
```

### `<w-msg>`

Mensagem do sistema, com o texto literal que o produto mostra.

- `tone`: warn | err | ok
- `title`: a primeira linha, em negrito

```html
<w-msg tone="warn" title="Acima de 999 mcg">Confira se não seria mg.</w-msg>
```

### `<w-toast>`

Aviso que aparece por cima e some.

- `icon`: ícone (padrão: check)

```html
<w-toast>Escala gerada para dezembro</w-toast>
```

### `<w-menu>`

Menu aberto, com o item de que a parte fala.

- `items`: Item|Item|Item
- `on`: o item em foco

```html
<w-menu items="Duplicar|Arquivar|Excluir" on="Arquivar"></w-menu>
```

### `<w-term>`

Saída de terminal: poucas linhas, reais e curtas.

- só filhos

```html
<w-term>$ node scripts/check.mjs cartao.html
<span class="term__dim">0 falhas · 1 aviso</span></w-term>
```

### `<w-shot>`

Um print real da tela, numa moldura. Sem src, o espaço hachurado diz que o print falta.

- `src`: o arquivo do print
- `alt`: o que o print mostra
- `ratio`: proporção do espaço vazio (padrão 16/10)

```html
<w-shot alt="Prescrição com o checkbox antes do card"></w-shot>
```

### `<w-ds>`

A tela no design system real do produto, isolada do kit. O DS entra uma vez por montar.mjs --ds (template data-ds). Com componente, o bundle do produto desenha a tela com as props de um <script type="application/json"> filho; sem componente, os filhos são a marcação do produto (DS só com CSS). Opção: de aponta a tela de hoje, o JSON e um <style> filho trazem só o que muda, e muda marca na tela o que mudou; opção igual à base é erro. Vai dentro de w-fig, que diz o estado.

- `ds`: o nome do design system, igual ao data-ds do template
- `title`: o nome da tela, como no produto
- `w`: a largura da tela em px (390 no celular); sem w, a da figura
- `componente`: o componente do bundle que desenha a tela (leia o README dele antes das props)
- `de`: numa opção, o id da w-ds de hoje de onde ela parte
- `muda`: numa opção, os seletores do que mudou, marcados pela caneta

```html
<w-ds ds="exemplo" title="Resultado"><p class="x-row"><span>HDL-Colesterol</span><b>38 mg/dL</b><span class="x-chip">Baixo</span></p></w-ds>
```

### `<w-states>`

Uma transição que o leitor mexe: um botão por estado e, embaixo, a cena daquele estado. Filhos: w-state.

- `label`: o nome do controle, como no produto
- `on`: o estado que abre (padrão: o primeiro)

```html
<w-states label="Regime" on="6x1"><w-state name="5x2"><w-matrix cols="7" head="D|S|T|Q|Q|S|S"><w-cell off>F</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell off>F</w-cell></w-matrix></w-state><w-state name="6x1"><w-matrix cols="7" head="D|S|T|Q|Q|S|S"><w-cell off>F</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell></w-matrix></w-state></w-states>
```

### `<w-state>`

Um estado de w-states: a cena que aparece quando o leitor escolhe o botão.

- `name`: o nome do estado, como no produto

## Caneta

Quem explica: marca, pino e chamada em magenta. Valem em qualquer componente (mark, pin, click).

### `<w-callout>`

Chamada: o nome, um fio tracejado e o que ele diz ou vira. Com mark, é a caneta.

- `label`: o nome à esquerda
- `strong`: nome em tinta forte
- `pin`: em vez do nome, o número do pino

```html
<w-callout label="Calendário">data passada: 05/11/2025</w-callout><w-callout label="Idade" strong mark>44 na data, 46 no dia</w-callout>
```

## Esquema

O blueprint: fluxo, barras, matriz, arquivos, código, camadas, linha do tempo e composição.

### `<w-sim>`

Uma conta que o leitor mexe: as entradas (w-knob) e os resultados (w-out), recalculados a cada mudança. A fórmula é copiada da fonte e a fonte vai no d-src da parte.

- `title`: o nome da conta

```html
<w-sim title="Índice de massa corporal"><w-knob name="peso" label="Peso" unit="kg" min="40" max="140" step="0.5" value="62"></w-knob><w-knob name="altura" label="Altura" unit="m" min="1.4" max="2.1" step="0.01" value="1.65"></w-knob><w-out name="imc" label="IMC" unit="kg/m²" digits="1" expr="peso / (altura * altura)" strong></w-out><w-out label="Faixa (OMS, adulto)" expr="imc < 18.5 ? 'Baixo peso' : imc < 25 ? 'Eutrofia' : imc < 30 ? 'Sobrepeso' : 'Obesidade'"></w-out></w-sim>
```

### `<w-knob>`

Uma entrada de w-sim: régua para número, lista para escolha.

- `name`: o nome da variável na conta
- `label`: o rótulo, como no produto
- `value`: o valor inicial: o do caso
- `min`: o menor valor
- `max`: o maior valor
- `step`: o passo
- `unit`: a unidade
- `options`: em vez da régua, uma escolha: Opção|Opção

### `<w-out>`

Um resultado de w-sim. A expressão usa os nomes das entradas e dos resultados de cima.

- `expr`: a conta, em JavaScript: tmb * 0.1
- `name`: o nome, para os resultados de baixo usarem
- `label`: o rótulo
- `unit`: a unidade
- `digits`: casas decimais (padrão 0)
- `strong`: o resultado de que a parte fala

### `<w-flow>`

Uma sequência de estados ou ações. As setas entram sozinhas entre os w-node.

- só filhos

```html
<w-flow><w-node>Pedido</w-node><w-node on sub="com o kit">Composição</w-node><w-node>Check</w-node></w-flow>
```

### `<w-node>`

Um estado do fluxo.

- `sub`: a linha de baixo
- `on`: o estado de que a parte fala
- `off`: existe e não roda
- `back`: a seta que chega aqui é de volta (tracejada)

### `<w-bars>`

Quantidades que se comparam. O número fica escrito; a altura só reforça. Filhos: w-val.

- `max`: o valor que enche a barra (padrão: o maior)

```html
<w-bars><w-val n="12">Seg</w-val><w-val n="31" mark>Qua</w-val><w-val n="20">Sex</w-val><w-val n="0" off>Dom</w-val></w-bars>
```

### `<w-val>`

Uma barra de w-bars. O filho é o rótulo embaixo.

- `n`: o número escrito em cima
- `unit`: a unidade
- `off`: existe e está vazio

### `<w-matrix>`

Uma matriz pequena: semana, escala, permissões. Filhos: w-cell.

- `cols`: quantas colunas
- `head`: cabeçalho: A|B|C (comece com | para deixar o canto vazio)

```html
<w-matrix cols="7" head="D|S|T|Q|Q|S|S"><w-cell off>F</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell mark>F</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell><w-cell on>T</w-cell></w-matrix>
```

### `<w-cell>`

Uma célula de w-matrix.

- `on`: preenchida
- `off`: vazia de propósito
- `who`: a coluna do nome

### `<w-files>`

Os arquivos que a explicação usa. Filhos: w-file.

- só filhos

```html
<w-files><w-file path="kit/kit.css" note="tokens e aparência" mark></w-file><w-file path="kit/kit.js" note="os componentes"></w-file></w-files>
```

### `<w-file>`

Um arquivo: o caminho em mono e para que serve.

- `path`: o caminho
- `note`: para que serve
- `dir`: é pasta
- `i`: recuo (nível)
- `off`: existe e não é usado

### `<w-line>`

Uma série no tempo: pontos ligados por linha, com a faixa de referência. Filhos: w-pt.

- `band`: a faixa de referência: 70-99
- `min`: o piso do eixo (padrão: um pouco abaixo do menor)
- `max`: o teto do eixo
- `unit`: a unidade da faixa

```html
<w-line band="70-99" unit="mg/dL" min="60" max="115"><w-pt n="94">03/06</w-pt><w-pt n="102">15/07</w-pt><w-pt n="99">02/08</w-pt><w-pt off mark>27/08</w-pt></w-line>
```

### `<w-pt>`

Um ponto de w-line. O filho é o rótulo do eixo (a data).

- `n`: o valor (sem n: o ponto existe e não plota)
- `off`: não entra na linha
- `mark`: o ponto de que a parte fala

### `<w-crit>`

Um critério de prova com o resultado: cumprido, falhou ou não se aplica (e por quê).

- `status`: ok | err | na
- `why`: a justificativa (obrigatória em na)

```html
<w-crit status="ok">Checkbox no fluxo, antes do visual</w-crit><w-crit status="na" why="a porta só oferece seleção e Importar">Ações individuais</w-crit>
```

### `<w-tree>`

Onde cada responsabilidade mora: listas aninhadas com code e um texto curto.

- só filhos

```html
<w-tree><ul><li><code>kit.js</code><span>os componentes</span><ul><li class="is-mark"><code>w-field</code><span>o campo</span></li></ul></li></ul></w-tree>
```

### `<w-code>`

O trecho literal da fonte, com número de linha. Escreva < como &lt;.

- `from`: o número da primeira linha
- `mark`: linhas marcadas pela caneta, contadas a partir de from: 3,4
- `wrap`: quebra linha longa em vez de rolar (o recuo da quebra fica pendurado)

```html
<w-code from="40" mark="41">const max = 999
if (v > max) return erro</w-code>
```

### `<w-layers>`

O que acontece antes de quê. Numeram sozinhas. Filhos: w-layer.

- só filhos

```html
<w-layers><w-layer tag="roda" tagtone="ok">Digitação</w-layer><w-layer tag="falta" tagtone="warn" mark>Aviso de milhar</w-layer><w-layer off>Limite diário</w-layer></w-layers>
```

### `<w-layer>`

Uma camada.

- `sub`: a linha de baixo
- `tag`: o estado
- `tagtone`: ok | warn | err | ink
- `off`: existe e não roda

### `<w-timeline>`

O caso real em datas absolutas. Filhos: w-when.

- só filhos

```html
<w-timeline><w-when date="15/11/1980">Ana nasce</w-when><w-when date="05/11/2025" mark>Data do Cálculo: 44 anos</w-when><w-when date="22/11/2026" tone="warn">Cálculo aberto: 46</w-when></w-timeline>
```

### `<w-when>`

Uma data da linha do tempo. A cor do topo é o dado.

- `date`: dd/mm/aaaa
- `tone`: ok | warn | err
- `on`: tinta forte

### `<w-stat>`

O único número grande da cena.

- `n`: o número
- `unit`: a unidade

```html
<w-stat n="1.610" unit="kcal">valor energético total</w-stat>
```

### `<w-tag>`

Selo de categoria: o nome de um papel, na cor dele. A página define até três papéis e a ausência, e repete as cores em toda figura.

- `role`: 1 | 2 | 3: as categorias do assunto; 0: a ausência (não se aplica, não se escreve)

```html
<w-tag role="1">Nome</w-tag> <w-tag role="2">Preparo</w-tag> <w-tag role="3">Comentário</w-tag> <w-tag role="0">Não se escreve</w-tag>
```

### `<w-card>`

Ficha de um registro, fonte ou endereço: quem é, de onde vem, o código e o nome. Filhos: w-slot (os eixos que ele declara), w-it, w-plate.

- `title`: quem é, em serifa (Quem mede)
- `meta`: de onde vem, em mono (LOINC · dicionário dos laboratórios)
- `code`: o código ou o nome grande
- `word`: o code é palavra, não número
- `name`: o nome por extenso ou a citação
- `strong`: sombra seca: é o sujeito da figura
- `role`: a cor do papel no selo de dentro

```html
<w-card title="Quem mede" meta="LOINC · dicionário dos laboratórios" code="1558-6" name="Fasting glucose in Serum or Plasma" strong><w-slot label="componente">Glicose</w-slot><w-slot label="condição" on>após jejum</w-slot><w-slot label="escala" off>não diz</w-slot></w-card>
```

### `<w-slot>`

Um eixo de uma ficha: o rótulo e o que o registro diz dele.

- `label`: o nome do eixo
- `on`: o eixo de que a parte fala
- `off`: o registro não diz

### `<w-bar>`

Barra de tinta: a coisa única para onde as fichas de cima convergem. O filho é o nome.

- `left`: o que ela é, em mono
- `right`: a consequência, em mono
- `arrows`: quantas setas descem até ela

```html
<w-bar left="O pedido do nutricionista" right="uma linha que serve aos três" arrows="3">Glicemia de Jejum</w-bar>
```

### `<w-fork>`

Bifurcação: uma entrada de um lado, as várias do outro. Filhos: w-entry; o primeiro é a origem.

- `from`: o rótulo da coluna de origem
- `to`: o rótulo da coluna de destino

```html
<w-fork from="TUSS · quem paga" to="LOINC · quem mede"><w-entry code="40302040">Glicose</w-entry><w-entry code="1558-6">em jejum</w-entry><w-entry code="1521-4">2 h após a refeição</w-entry><w-entry code="2345-7">sem condição declarada</w-entry></w-fork>
```

### `<w-entry>`

Uma entrada de registro: o código em mono e o nome.

- `code`: o código

### `<w-ruler>`

Régua: uma faixa com o corte, o valor do caso e o veredito. Empilhe duas com o mesmo valor para mostrar que a leitura muda.

- `label`: o que se mede
- `tags`: as condições desta régua: sem jejum|em jejum
- `min`: início da escala (padrão 0)
- `max`: fim da escala
- `unit`: a unidade
- `cut`: o ponto de corte
- `value`: o valor do caso; sem ele, a régua só mostra o corte
- `inv`: o lado bom é o de cima do corte
- `verdict`: o que a régua diz do valor
- `tone`: ok | err: a cor do veredito

```html
<w-ruler label="Triglicerídeos" tags="sem jejum" max="300" unit="mg/dL" cut="175" value="160" verdict="dentro do desejável" tone="ok"></w-ruler><w-ruler label="Triglicerídeos" tags="em jejum de 12 h" max="300" unit="mg/dL" cut="150" value="160" verdict="acima do desejável" tone="err"></w-ruler>
```

### `<w-plate>`

Plaquinha: o nome mínimo de uma coisa. A base e, em cor, só o trecho que a distingue do padrão.

- `base`: a parte comum do nome
- `mark`: o trecho que distingue, em cor
- `none`: no lugar de mark, quando nada distingue (nada foge)
- `note`: o tipo da distinção, em mono (condição, método)
- `role`: a cor do papel (padrão 1)

```html
<w-plate base="Glicemia" mark="de Jejum" note="condição"></w-plate><w-plate base="HDL-Colesterol" none="nada foge"></w-plate>
```

### `<w-pills>`

Fila de pílulas: o padrão que ninguém escreve. Com strike, o que nunca se escreve, riscado. O filho é a frase ao lado.

- `label`: o nome da fila
- `items`: as pílulas: sangue|uma coleta|sem jejum
- `strike`: os itens saem riscados, em vermelho

```html
<w-pills label="O padrão" items="sangue|uma coleta|qualquer hora|sem jejum"></w-pills>
```

### `<w-zone>`

Zona: o território de uma categoria, com o selo e o que cai nela. Em w-quad é a célula; lado a lado em w-grid são as gavetas. Filhos: w-it, w-plate.

- `role`: 1 | 2 | 3 | 0: a cor do papel
- `title`: o selo da zona
- `sub`: a frase que explica a zona
- `items`: o que cai nela, em etiquetas: Jejum 8 h|Repouso 30 min

```html
<w-zone role="2" title="Preparo" items="Jejum 8 h|Coleta das 7 h às 9 h|Repouso 30 min"></w-zone>
```

### `<w-it>`

Um item dentro de uma zona ou ficha: o que é, em negrito, e a que se refere. Com row, vira linha de ficha (nome à esquerda, valor à direita).

- `k`: o item
- `row`: linha de ficha: nome e valor
- `off`: o valor sai riscado: não se escreve
- `role`: a cor do valor

```html
<w-it k="de jejum">glicemia</w-it><w-it k="ultrassensível">PCR</w-it>
```

### `<w-quad>`

Quadrante: duas perguntas cruzadas. Filhos: uma w-zone por célula, linha a linha.

- `cols`: as colunas: vale **toda vez**|vale **só neste pedido**
- `rows`: as linhas, com a linha de baixo depois de dois-pontos: O paciente:cumpre|O laboratório:executa

```html
<w-quad cols="vale **toda vez**|vale **só neste pedido**" rows="O paciente:cumpre|O laboratório:executa"><w-zone role="2" title="Preparo" items="Jejum 8 h"></w-zone><w-zone role="3" title="Comentário" items="Colher no 3º dia"></w-zone><w-zone role="0" title="Não se escreve" items="tubo|centrífuga"></w-zone><w-zone role="3" title="Comentário" items="Com diluição"></w-zone></w-quad>
```

### `<w-stairs>`

Degraus: quem manda sobre quem. Cada w-step sobe um degrau; o último, em tinta cheia, vence.

- só filhos

```html
<w-stairs><w-step who="1 · o sistema" title="guarda o mínimo de consenso" chips="8 h" on="8 h">Pelo menos 8 h sem calorias.</w-step><w-step who="2 · o laboratório" title="manda nas horas da casa" chips="8 h|10 h|12 h">Vale a folha de coleta.</w-step><w-step who="3 · você" title="escreve o que quer diferente" chips="“Jejum de 12 h.”">No card de texto.</w-step></w-stairs>
```

### `<w-step>`

Um degrau de w-stairs.

- `who`: quem é, em mono
- `title`: o que ele faz
- `chips`: os valores dele: 8 h|10 h|12 h
- `on`: o valor em destaque

### `<w-algo>`

Escada de perguntas: a regra como algoritmo. Filhos: w-ask, na ordem; a primeira que der sim decide.

- `in`: o que entra na escada
- `end`: onde cai o que respondeu não a tudo: NÃO SE ESCREVE|É o padrão do exame.

```html
<w-algo in="uma informação sobre o exame" end="Não se escreve|É o padrão do exame."><w-ask q="Muda a régua?" hint="jejum, amostra, momento, método" out="Nome" note="É outro exame." role="1"></w-ask><w-ask q="O paciente perde a viagem se não souber?" out="Preparo" note="Campo do exame." role="2"></w-ask></w-algo>
```

### `<w-ask>`

Uma pergunta de w-algo e para onde vai o sim.

- `q`: a pergunta
- `hint`: como reconhecer o sim
- `out`: o destino do sim
- `note`: o que isso quer dizer
- `role`: a cor do destino
- `n`: o número (padrão: a ordem)

### `<w-box>`

Caixa de composição: quem contém quem. Contínua existe; tracejada é slot; magenta é proposta.

- `title`: o nome da peça
- `meta`: de onde vem (pacote, arquivo)
- `role`: selo do papel na hierarquia (P1, F2, E1, T1)
- `kind`: slot | new | off
- `row`: filhos lado a lado

```html
<w-box title="Busca" meta="ui/SmartAutocomplete.tsx"><w-box title="Autocomplete" kind="slot"></w-box><w-box title="Filtro por grupo" kind="new"></w-box></w-box>
```
