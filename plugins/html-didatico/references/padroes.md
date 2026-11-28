# Padrões · o que vale em todas as formas

Cada padrão nasceu de uma entrega real que falhou. Regra que só vale numa forma
mora no playbook dela; regra nova que atravessa as formas entra aqui (ou nasce
como candidata no [acervo](acervo.md)). O [check](../scripts/check.mjs) mede o
que é mensurável e diz o que reprova; o resto é leitura.

## A forma segue o conteúdo

O que a parte precisa mostrar escolhe a forma dela. "Texto de um lado, figura do
outro" é uma forma entre várias: preencher esse molde parte por parte dá um
documento arrumado que não ensina.

| A pergunta | A forma | No kit |
|---|---|---|
| Como é a tela? O que a pessoa vê e faz? | A tela real inteira, com o estado dito | `d-part desk` + `w-fig state`; `w-shot` (print) ou `w-ds` (design system do produto) |
| O que acontece quando troco? | Uma peça que o leitor mexe | `w-states` |
| Como o número é calculado? | Uma conta com as entradas do caso | `w-sim`, fórmula copiada da fonte |
| A regra vale em todas as situações? Qual opção? | A matriz inteira, gerada da fonte, com o caso marcado | `w-matrix` + `d-src` (script, commit, data) |
| Em que ordem? Por que deu esse valor? | Fluxo, camadas, linha do tempo | `w-flow`, `w-layers`, `w-timeline` |
| Como as coisas se ligam? Onde mora cada uma? | Esquema, árvore | `w-box`, `w-tree`, `w-files` |
| Quanto pesa? | Os números na mesma escala | `w-bars`, `w-stat` |
| O que o sistema disse? | A mensagem literal | `w-msg`, `w-toast` |

- **A menor forma.** Uma dúvida é uma página. Abas só separam trabalhos
  diferentes do leitor (aprender, testar, responder, consultar leis); uma
  pergunta não tem barra de abas.
- **Um caso atravessa a página,** com os mesmos números. Número de figura vem do
  sistema, com a origem dita.
- **Comparação nunca com um exemplo só:** a matriz mostra todos.
- **Tela de produto entra inteira,** uma por linha, com `state` (main, dev com o
  commit, proposto). Lado a lado só o que é pequeno de verdade (três versões de
  um botão) e as telas do cartão.
- **Esquema só quando há fluxo.**

## Três segundos

Numa passada de olho se vê de que se trata e o que a página responde.

- A página responde à pergunta com o que foi lido no sistema; recontar a
  conversa não é resposta.
- Toda frase tem objeto concreto: "isolar a falha" não diz qual falha.
- Estado vem com a consequência ("o lint parou" diz nada a quem lê).
- Termo técnico vem com o que ele faz, na primeira aparição.
- O desenho fala uma vez; o texto não repete a figura.
- Nada de "veja em": o fato aparece aqui; a fonte vai no `d-src`.
- Depois de pronto, corte de 30% a 40% da prosa.

## Página vista antes da entrega

Nenhum HTML sai sem ter sido aberto: o check renderiza em 390, 768 e 1280, nos
dois temas, e clica cada controle. Depois, olhe os screenshots que ele grava.
Cor fora de token é o que some no tema escuro.

## Abertura ancorada

A origem situa quem chega sem a conversa: onde estamos, a pergunta real e o que
se pede de quem lê, na altura do assunto. Nem o fundamento genérico quando o
tema não é esse, nem o meio da conversa ("o último Full parou no lint").

- Teste do estranho: título, caso e origem fazem sentido daqui a um mês.
- Título diz o assunto; slogan e metáfora não.
- Termo interno (suíte, módulo, gate) ganha um `li term` na origem.

No kit: `<d-origin where q ask>` logo abaixo da capa. No cartão, a capa é a
origem (título = pergunta, `sub` = caso, `subject` = onde). Nos boards, `MAPA.onde`
e `MAPA.pergunta`. Em Explicar, as duas primeiras frases.

## Calibrar antes de montar

Três linhas para si, fora do documento:

- **Altura:** até que pergunta ou decisão a entrega sobe; a de quem pediu, com a
  decisão que ela destrava.
- **Profundidade:** o que um dev olha para verificar o trabalho e ver o
  repositório de forma transversal (dono, o que roda, o que cobre, o que fica de
  fora), sem código salvo quando a linha é a prova.
- **Distância:** a lista de temas que fecham a pergunta. Tema fora da lista fica
  fora; tema sem parte é buraco.

## Escopo transversal

Pergunta sobre um recorte de um conjunto: a primeira figura mostra o conjunto
inteiro com o recorte em `mark`, e a legenda diz quantos são o todo e o recorte.
As partes seguintes abrem profundidade só no recorte.

## Figura desenha, tabela ordena

A pergunta de cada parte se responde com desenho de componentes `w-*`. Tabela é
ficha de valores curtos já explicados (a regra no fecho, Leis, Roadmap).

- Célula diz um valor, um estado ou um nome; a frase vai para a figura ou para a
  legenda.
- Toda aba, fora de Leis e Roadmap, tem ao menos um desenho; com três figuras ou
  mais, desenhos são maioria.
- Casos com o mesmo atributo: `w-list` com `tag`. Casos contra critérios:
  `w-matrix` com `who`. O que contém o quê: `w-box`. Escala: `w-layers`.

## Resposta copiável leva a origem

Todo texto feito para colar se entende sem a página:

```
<identificador> · <pergunta completa>
Resposta: <rótulo da opção> [<código>]
Comentário: <texto>
```

Comentário só quando existe; item comentado sem opção sai com
`Resposta: nenhuma opção marcada`; vários itens na ordem da página, separados por
linha em branco. Só o kit escreve isso: `<d-answer ref q>` (um `li` por opção com
`code`, `label` e `rec` na recomendada) e `<d-answers>`; ninguém escreve botão de
copiar à mão. Sem script (board no canvas), a resposta mostra a tabela e os
códigos, e quem decide digita no chat. Veja [os componentes](kit/componentes.md#d-answer).

## Produto durável

O HTML é salvo e citado. O estado leva data e revisão (`date` e `ref` na capa,
commit, branch); a explicação não depende de nada que só existia na conversa.
