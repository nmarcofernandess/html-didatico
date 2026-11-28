# HTML portátil

Contrato de todo HTML do plugin (Cartão, Aula, Decidir, Montagem e a Prova sem
renderer). Renderer oficial de um projeto mantém o contrato dele.

- Um arquivo: `lang`, UTF-8, viewport, título descritivo, CSS e JS inline. O
  `kit.js` embutido monta os componentes; além dele, só o script de um
  protótipo. Sem build, fetch, módulos, iframe local, biblioteca ou CDN.
- Fontes embutidas no kit ou do sistema; nada de fonte externa. Imagens
  embutidas; prints de prova podem ser assets relativos entregues juntos.
  Caminho absoluto do computador não é portátil.
- Cor só por token do kit, que tem os dois temas.
- Cabeçalhos semânticos, links descritivos, foco visível, teclado nos controles.
- Funciona por `file://`, de outra pasta. Sem pedido, screenshots e relatórios
  de verificação ficam fora da pasta da entrega: o entregue é o HTML.

O [check](../scripts/check.mjs) renderiza em 390, 768 e 1280 px, nos dois temas,
clica cada controle e mede texto pequeno, contraste, cortes, vazamento,
densidade e componente que não existe no kit. Conserte toda FALHA; conserte ou
justifique cada AVISO; olhe os screenshots e compare com o exemplo-ouro. Check
estrutural não é aceite humano.
