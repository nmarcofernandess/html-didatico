// html-didatico · kit em Node
// A fonte única do kit (references/kit/kit.css, kit.js, sprite.svg), o registro de componentes lido sem DOM
// e o molde do documento autocontido. montar.mjs e o motor dos boards (references/decisoes/gerar.mjs) usam daqui.

import { existsSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, extname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

export const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const ler = p => readFileSync(resolve(raiz, p), 'utf8')
// As faces embutidas vêm antes dos tokens: o documento sai autocontido, sem pedir fonte à rede.
export const css = (ler('references/kit/fontes.css') + ler('references/kit/kit.css')).trimEnd()
export const js = ler('references/kit/kit.js').trimEnd()
export const sprite = ler('references/kit/sprite.svg').trim()

// O registro roda em Node do mesmo jeito que no navegador, sem DOM: só os metadados e as funções puras.
const ctx = { window: {}, queueMicrotask }
vm.runInNewContext(js, ctx)
export const HD = ctx.window.HD

export const INI = '/* ══ KIT ══ não edite daqui até o fim do kit; mude references/kit/kit.css e rode scripts/montar.mjs */'
export const FIM = '/* ══ FIM DO KIT ══ */'
const pagina = '\n/* ── DESTA PÁGINA ── só o que este documento tem de único, sempre com os tokens do kit. */\n'

// ── O design system do produto, embutido por script: a IA escreve só o nome do componente e as props ──
// A pasta é a do DS onde a IA está (os arquivos do DS no Claude, salvos pelo Artifact; ou o build do repositório do
// produto): bundle.css e tokens.json, e bundle.js quando os componentes são JavaScript, na raiz ou em components/.
// O plugin não guarda DS de produto nenhum; só o React 18 que o bundle lê de window, para rodar offline.
export const DS_INI = '<!-- ══ DS DO PRODUTO ══ gerado por montar.mjs --ds; não edite, monte de novo -->'
export const DS_FIM = '<!-- ══ FIM DO DS ══ -->'
const semFimDeScript = t => t.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--')
const lerJSON = f => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null)
const achar = (pasta, nome) => [resolve(pasta, nome), resolve(pasta, 'components', nome)].find(existsSync)
// tokens.json → variáveis CSS: valor simples vai para :root; valor por tema, o claro em :root e o escuro no tema escuro.
const tokensParaCSS = tk => {
  const claro = [], escuro = []
  for (const grupo of Object.values(tk ?? {})) for (const t of (grupo && Array.isArray(grupo.tokens) ? grupo.tokens : [])) {
    if (!t?.name || t.value == null) continue
    if (typeof t.value === 'object') {
      const c = t.value.light ?? Object.values(t.value)[0]
      if (c != null) claro.push(`--${t.name}:${c}`)
      if (t.value.dark != null) escuro.push(`--${t.name}:${t.value.dark}`)
    } else claro.push(`--${t.name}:${t.value}`)
  }
  const tipo = tk?.type ?? {}
  for (const [k, v] of Object.entries(tipo.families ?? {})) claro.push(`--font-${k}:${v}`)
  for (const g of tipo.groups ?? []) for (const st of g.styles ?? []) {
    if (st.name && st.fontSize) claro.push(`--text-${st.name}:${st.fontWeight ?? 400} ${st.fontSize}/${st.lineHeight ?? 'normal'} var(--font-${g.family ?? 'sans'})`)
  }
  const e = escuro.join(';')
  return `:root{${claro.join(';')}}` + (e ? `@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){${e}}}:root[data-theme="dark"]{${e}}` : '')
}
const MIME = { '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf' }
export const montarDS = (pasta, refArg) => {
  const tokens = lerJSON(resolve(pasta, 'tokens.json')), info = lerJSON(resolve(pasta, 'design-system.json')) ?? {}
  const css = achar(pasta, 'bundle.css'), jsF = achar(pasta, 'bundle.js')
  if (!css && !tokens) throw new Error(`${pasta} não parece um design system: falta bundle.css e tokens.json`)
  const ns = info.namespace ?? (jsF && readFileSync(jsF, 'utf8').match(/"namespace":"([^"]+)"/)?.[1])
  const nome = (ns ?? info.title ?? 'produto').toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const ref = refArg ?? tokens?.meta?.ref ?? info.ref
  if (!ref) throw new Error('o DS não diz de qual commit é (tokens.json meta.ref): passe --ds-ref <branch@commit>')
  const react = (info.libraries ?? []).find(l => l.name === 'react')?.version
  if (jsF && react && !String(react).startsWith('18')) throw new Error(`o bundle pede React ${react}; o kit embute o React 18`)
  const fontes = (tokens?.type?.fonts ?? []).map(f => {
    const arq = f.file && resolve(pasta, f.file)
    if (!arq || !existsSync(arq)) return ''
    const b64 = readFileSync(arq).toString('base64')
    return `@font-face{font-family:"${f.family}";src:url(data:${MIME[extname(arq)] ?? 'font/woff2'};base64,${b64});font-weight:${f.weight ?? 'normal'};font-style:${f.style ?? 'normal'};font-display:swap}`
  }).filter(Boolean).join('\n')
  const estilo = [tokens ? tokensParaCSS(tokens) : '', css ? readFileSync(css, 'utf8') : ''].join('\n').replace(/<\/style/gi, '<\\/style')
  const scripts = jsF ? [ler('references/kit/react18/react.production.min.js'), ler('references/kit/react18/react-dom.production.min.js'), readFileSync(jsF, 'utf8')] : []
  return {
    nome, ref, ns,
    bloco: `${DS_INI}\n${fontes ? `<style data-ds-fontes>\n${fontes}\n</style>\n` : ''}<template data-ds="${nome}"${ns ? ` data-ns="${ns}"` : ''} data-ref="${ref}"><style>\n${estilo}\n</style></template>\n${scripts.map(t => `<script>\n${semFimDeScript(t)}\n</script>`).join('\n')}\n${DS_FIM}`,
  }
}

export const documento = ({ titulo, corpo, cssDaPagina = '', ds = '' }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<style>
${INI}
${css}
${FIM}
${pagina}${cssDaPagina}</style>
</head>
<body>
${sprite}
${ds ? ds + '\n' : ''}${corpo.trim()}
<script>
${js}
</script>
</body>
</html>
`

// Playwright é a mesma dependência do check: npm install em scripts/, depois npx playwright install chromium.
export const navegador = async () => {
  try {
    return await createRequire(resolve(raiz, 'scripts/package.json'))('playwright').chromium.launch()
  } catch {
    console.error(`Playwright não encontrado. Instale uma vez: cd ${resolve(raiz, 'scripts')} && npm install && npx playwright install chromium`)
    process.exit(1)
  }
}

// Pré-renderiza corpos escritos com componentes: o kit monta cada um num navegador e devolve a marcação
// semântica que ele gerou, sem script. É a mesma saída que a página teria com kit.js rodando.
export const preRenderizar = async corpos => {
  const browser = await navegador()
  const page = await browser.newPage()
  const erros = []
  page.on('pageerror', e => erros.push(e.message))
  const saidas = []
  for (const corpo of corpos) {
    await page.setContent(documento({ titulo: 'pré-render', corpo }), { waitUntil: 'load' })
    saidas.push(await page.evaluate(() => {
      // Qualquer d-*/w-* que sobrou é componente que o kit não conhece (um erro de digitação) ou que não montou.
      const soltos = [...document.body.querySelectorAll('*')].map(el => el.localName).filter(n => /^[dw]-/.test(n))
      if (soltos.length) throw new Error(`componente que o kit não conhece ou não montou: ${[...new Set(soltos)].join(', ')}`)
      for (const el of document.querySelectorAll('[data-ligado]')) el.removeAttribute('data-ligado')
      for (const s of document.querySelectorAll('body > script')) s.remove()
      return document.body.innerHTML.trim()
    }))
  }
  await browser.close()
  if (erros.length) throw new Error(`erro de script no pré-render: ${erros.join(' · ')}`)
  return saidas
}
