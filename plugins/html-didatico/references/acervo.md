# Acervo · a forma de explicar que merece virar padrão

Quando uma entrega acerta uma forma de explicar que vale além do caso, ela vira
candidata no acervo do repositório. A curadoria decide depois se vira padrão,
exemplo-ouro ou componente; até lá, nada muda no plugin.

Registre só quando as três valem, no máximo uma por entrega, e na dúvida não:

1. **Destravou:** quem pediu entendeu ou decidiu por causa da forma.
2. **Serve a outro assunto:** a figura, a ordem ou o componente explicaria um caso
   de outro produto.
3. **Ainda não existe** em [Padrões](padroes.md) nem nos [componentes](kit/componentes.md).

Um arquivo `AAAA-MM-DD-<assunto>.md`, sem dado pessoal, de paciente ou cliente,
sem segredo nem código privado:

```markdown
---
data: 2026-11-27
forma: aula
assunto: <produto · assunto>
artifact: <link, caminho ou "sem link">
plugin: html-didatico <versão>
---

# <o que a entrega explicou, em uma linha>

**A pergunta.** **O que funcionou** (para outra pessoa reproduzir). **Por que
funcionou.** **Regra candidata** (uma frase). **Onde entraria.**
```

Para onde vai: `acervo/candidatos/` na branch `acervo` de
[nmarcofernandess/html-didatico](https://github.com/nmarcofernandess/html-didatico/tree/acervo/acervo/candidatos),
fora do pacote, sem versão nem PR. Com git e escrita, commit `acervo: <assunto>`
só desse arquivo e `git push origin acervo` (crie a branch de `main` se faltar);
com API do GitHub, o mesmo caminho e mensagem; sem escrita, o arquivo num bloco
no fim da resposta, com a linha "Candidata ao acervo do html-didático". No chat,
uma linha. O registro nunca atrasa a entrega.
