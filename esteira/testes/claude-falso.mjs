// Faz o papel do Claude Code nos testes da esteira: responde roteiros fixos, sem rede e sem gastar nada.
// De propósito: a 1ª versão do código quebra o build, e o validador abre um bug na 1ª rodada.
import fs from 'node:fs'
import path from 'node:path'

const arg = (n) => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1] }
const prompt = fs.readFileSync(0, 'utf8')
const memoria = path.join(process.env.ESTEIRA_DIR, 'falso.json')
const m = fs.existsSync(memoria) ? JSON.parse(fs.readFileSync(memoria, 'utf8')) : { chamadas: [], validacoes: 0, custo: {} }
const sessao = arg('--resume') || `s${m.chamadas.length + 1}`

const gravar = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s) }
const trocar = (f, a, b) => { const s = fs.readFileSync(f, 'utf8'); if (!s.includes(a)) throw new Error(`não achei em ${f}: ${a}`); fs.writeFileSync(f, s.replace(a, b)) }
const COMP = 'components/tools/DobroTeste.jsx'
const pronto = (resumo) => ({ status: 'pronto', resumo })

const ROTEIRO = [
  ['analista de negócio', 'analista', () => ({
    panorama: 'Mercado de teste.',
    acoesDoVinicius: [{ titulo: 'Criar conta de afiliado?', porque: 'Só você pode.' }],
    ideias: [5, 2].map((n) => ({
      titulo: `Ideia nota ${n}`, tipo: 'ferramenta', resumo: 'Resumo <img src=x onerror=alert(1)>', problema: 'P.', publico: 'Todos.', porqueAgora: 'Agora.', diferencial: 'D.', foraDaCaixa: 'F.',
      concorrentes: [{ nome: 'X', falha: 'lento' }], fontes: [{ titulo: 'Fonte ruim', url: 'javascript:alert(1)' }, { titulo: 'Fonte', url: 'https://exemplo.com' }],
      monetizacao: { modelo: 'Anúncio', como: 'c', primeiroPasso: 'p' }, marketing: { palavrasChave: ['a'], canais: ['b'], gancho: 'g', postLinkedin: 'post', titulosVideo: [] },
      notas: { demanda: n, monetizacao: n, inovacao: n, facilidade: n, encaixe: n }, riscos: [],
    })),
  })],
  ['Você é o PO', 'po', () => ({
    veredito: 'fazer', justificativa: 'Vale a pena.', ganho: 'Tráfego.', nome: 'Dobro Teste', slug: 'dobro-teste', tipo: 'ferramenta', historia: 'Como pessoa, quero dobrar um número.',
    criterios: ['Mostra o dobro'], foraDoEscopo: [], risco: 'baixo', motivoRisco: 'Só no navegador.', complexidade: 'baixa', prioridade: 'media', motivoPrioridade: 'Pode esperar.', estrategia: 'unico', motivoEstrategia: 'Pequeno.',
    tarefas: [{ id: 'T1', titulo: 'Tela', descricao: 'd', arquivos: [COMP], grupo: 0 }],
    cenarios: [{ id: 'C1', titulo: 'Dobra 21', passos: ['digita 21'], esperado: '42' }, { id: 'C2', titulo: 'Celular', passos: ['tela pequena'], esperado: 'cabe' }],
    perguntas: ['Qual a cor?'],
  })],
  ['Você é desenvolvedor sênior', 'dev', () => {
    if (!prompt.includes('Resposta: azul')) throw new Error('a resposta do painel não chegou ao dev')
    gravar(COMP, `'use client'\nimport { useState } from 'react'\nexport default function DobroTeste() {\n  const [v, setV] = useState('')\n  return <div><label>Número <input value={v} onChange={(e) => setV(e.target.value)} /></label><output>{Number(v) * 2}</output></div\n}\n`)
    const reg = fs.readFileSync('components/ToolRenderer.jsx', 'utf8')
    const modelo = reg.match(/^.*['"]?calculadora-de-odds-poker['"]?.*$/m)[0]
    trocar('components/ToolRenderer.jsx', modelo, `${modelo}\n${modelo.replace('calculadora-de-odds-poker', 'dobro-teste').replace(/import\(['"].*?['"]\)/, "import('./tools/DobroTeste')")}`)
    const tools = fs.readFileSync('lib/tools.js', 'utf8')
    const i = tools.lastIndexOf('\n  {', tools.indexOf("slug: 'calculadora-de-odds-poker'"))
    const bloco = tools.slice(i, tools.indexOf('\n  },', i) + 5)
    fs.writeFileSync('lib/tools.js', tools.slice(0, i) + bloco.replace("'calculadora-de-odds-poker'", "'dobro-teste'") + tools.slice(i))
    return pronto('Criei a tela.')
  }],
  ['você é o QA', 'qa', () => {
    const spec = prompt.match(/Escreva (\S+)/)[1]
    gravar(spec, `import { test, expect } from '@playwright/test'\nimport { novaEvidencia } from './evidencia.js'\ntest('dobro', async ({ page }, info) => {\n  const ev = novaEvidencia('ferramenta', 'dobro-teste', 'Dobro Teste')\n  let ok = false\n  try {\n    await page.goto('/ferramentas/dobro-teste')\n    await page.getByLabel('Número').fill('21')\n    await expect(page.locator('output')).toHaveText('42')\n    await ev.print(page, info, 'C1 · Dobra 21', 'Mostra 42')\n    await page.setViewportSize({ width: 390, height: 844 })\n    await ev.print(page, info, 'C2 · Celular', 'Cabe na tela')\n    ok = true\n  } finally { ev.salvar(ok) }\n})\n`)
    return pronto('Escrevi os testes.')
  }],
  ['reprovou em: build', 'corrigir', () => { trocar(COMP, '</div\n', '</div>\n'); return pronto('Fechei a tag.') }],
  ['reprovou em: banner', 'corrigir-banner', () => {
    const f = 'scripts/banners/ferramentas.mjs'
    const linha = fs.readFileSync(f, 'utf8').split('\n').find((l) => l.includes("'calculadora-de-odds-poker'"))
    trocar(f, linha, `${linha}\n${linha.replace("'calculadora-de-odds-poker'", "'dobro-teste'")}`)
    return pronto('Criei a entrada do banner.')
  }],
  ['O validador encontrou', 'bugs', () => { trocar(COMP, 'Número ', 'Número  '); return pronto('Corrigi o bug.') }],
  ['testou e pediu este ajuste', 'ajuste', () => { fs.appendFileSync(COMP, '// ajustado\n'); return pronto('Ajustei.') }],
  ['Você é o validador final', 'validador', () => {
    const prints = [...prompt.matchAll(/public\/testes\/img\/\S+/g)].map((x) => x[0])
    if (prints.length < 2 || prints.some((p) => !fs.existsSync(p))) throw new Error('prints faltando')
    return m.validacoes++ ? { aprovado: true, parecer: 'Tudo certo.', nota: 9, bugs: [] } : { aprovado: false, parecer: 'Há um erro.', nota: 5, bugs: [{ titulo: 'Rótulo', gravidade: 'bloqueante', detalhe: 'd', arquivo: COMP }] }
  }],
]

const achado = ROTEIRO.find(([t]) => prompt.includes(t))
let dados = null, erro = null
try {
  if (!achado) throw new Error(`sem roteiro para: ${prompt.slice(0, 120)}`)
  dados = achado[2]()
} catch (e) { erro = e.message }
m.custo[sessao] = (m.custo[sessao] || 0) + 0.1
m.chamadas.push({ papel: achado?.[1], sessao, erro })
fs.writeFileSync(memoria, JSON.stringify(m))
console.log(JSON.stringify({ type: 'assistant', message: { content: [{ type: 'tool_use', name: 'Read', input: { file_path: path.resolve('package.json') } }] } }))
console.log(JSON.stringify({ type: 'result', subtype: erro ? 'error' : 'success', is_error: Boolean(erro), result: erro || 'ok', session_id: sessao, total_cost_usd: m.custo[sessao], structured_output: dados, usage: { input_tokens: 10, output_tokens: 5 } }))
