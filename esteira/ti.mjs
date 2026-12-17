// Equipe de TI: git, build, testes, publicação e conferência no ar. É código comum, sem IA: não gasta tokens e
// nenhum agente consegue "dizer" que passou. Tudo acontece numa cópia do repositório (worktree) fora da sua pasta.
import { spawn } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { DIR, EVIDENCIAS, LOGS, REPO, SITE, TRABALHO, hoje, registrar } from './banco.mjs'
import { evidenciaDe, rotaDe, specDe } from './agentes.mjs'
import { matar } from './claude.mjs'

const PORTA = Number(process.env.ESTEIRA_PORTA_TESTE || 3190)
const LOCAL = `http://localhost:${PORTA}`
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
export class Falha extends Error {
  constructor(tipo, detalhe) {
    super(`${tipo}: ${detalhe}`)
    this.tipo = tipo
    this.detalhe = detalhe
  }
}

// Código escrito por agente roda no build e nos testes: ele não recebe as variáveis (nem chaves) do seu usuário.
const PERMITIDAS = /^(path|pathext|systemroot|systemdrive|windir|comspec|temp|tmp|home|homedrive|homepath|userprofile|appdata|localappdata|programfiles.*|programdata|number_of_processors|processor_architecture|os|lang)$/i
const ambiente = (mais = {}) => ({
  ...Object.fromEntries(Object.entries(process.env).filter(([k]) => PERMITIDAS.test(k))),
  CI: '1',
  NEXT_TELEMETRY_DISABLED: '1',
  NEXT_PUBLIC_SITE_URL: SITE,
  ...mais,
})

const ativos = new Set()
export const pararProcessos = () => {
  for (const pid of ativos) matar(pid)
}

function rodar(cmd, args, { cwd = TRABALHO, env, limite = 10 * 60e3, shell = false } = {}) {
  return new Promise((resolve) => {
    const p = spawn(cmd, args, { cwd, env: env || ambiente(), windowsHide: true, shell })
    if (p.pid) ativos.add(p.pid)
    let saida = ''
    const junta = (d) => {
      saida = (saida + d).slice(-400000)
    }
    p.stdout.on('data', junta)
    p.stderr.on('data', junta)
    p.on('error', (e) => junta(e.message))
    const relogio = setTimeout(() => {
      junta('\nPassou do tempo máximo.')
      matar(p.pid)
    }, limite)
    p.on('close', (codigo) => {
      clearTimeout(relogio)
      ativos.delete(p.pid)
      resolve({ ok: codigo === 0, saida: saida.replace(/\x1b\[[0-9;]*m/g, '') })
    })
  })
}

// O git usa o ambiente normal: precisa das suas credenciais para o push.
async function tentarGit(args, cwd = TRABALHO) {
  return rodar('git', args, { cwd, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }, limite: 3 * 60e3 })
}
async function git(args, cwd = TRABALHO) {
  const r = await tentarGit(args, cwd)
  if (!r.ok) throw new Falha('git', `git ${args[0]}: ${r.saida.slice(-600)}`)
  return r.saida.trim()
}
const node = (args, op) => rodar(process.execPath, args, op)
const npm = (args) => rodar('npm', args, { shell: process.platform === 'win32' })
const ramo = (c) => `esteira/${c.id.toLowerCase()}`
const fimDe = (s, n = 3500) => (s.length > n ? `…${s.slice(-n)}` : s)
const semAvisos = (s) => s.split('\n').filter((l) => l && !l.startsWith('warning:'))

/* ---------- Pasta de trabalho ---------- */

async function dependencias() {
  const lock = crypto.createHash('sha1').update(fs.readFileSync(path.join(TRABALHO, 'package-lock.json'))).digest('hex')
  const marca = path.join(DIR, 'dependencias.txt')
  if (fs.existsSync(path.join(TRABALHO, 'node_modules')) && fs.existsSync(marca) && fs.readFileSync(marca, 'utf8') === lock) return
  registrar('ti', 'Instalando dependências na cópia isolada')
  const r = await npm(['ci', '--no-audit', '--no-fund'])
  if (!r.ok) throw new Falha('dependências', fimDe(r.saida))
  fs.writeFileSync(marca, lock)
}

export async function preparar(c) {
  await git(['fetch', 'origin', 'main'], REPO)
  if (!fs.existsSync(path.join(TRABALHO, '.git'))) {
    await git(['worktree', 'prune'], REPO)
    await git(['worktree', 'add', '--detach', TRABALHO, 'origin/main'], REPO)
  }
  await tentarGit(['merge', '--abort'])
  await git(['checkout', '-f', '-B', ramo(c), 'origin/main'])
  await git(['clean', '-fd'])
  await dependencias()
}

/** Volta para o ramo do cartão (outro cartão pode ter usado a pasta enquanto este esperava você). */
export async function abrir(c) {
  if (!fs.existsSync(path.join(TRABALHO, '.git'))) throw new Falha('git', 'A cópia isolada não existe mais. Descarte e recomece este cartão.')
  await tentarGit(['merge', '--abort'])
  if ((await git(['rev-parse', '--abbrev-ref', 'HEAD'])) === ramo(c)) return
  await git(['checkout', '-f', ramo(c)])
  await git(['clean', '-fd'])
  await dependencias()
}

export async function guardar(c, nota) {
  await git(['add', '-A'])
  if (semAvisos(await git(['status', '--porcelain'])).length) await git(['commit', '-q', '-m', `wip ${c.id}: ${nota}`])
  // Complexidade medida no código de verdade, a cada vez que o trabalho é guardado.
  const base = await git(['merge-base', 'HEAD', 'origin/main'])
  c.medida = contarLinhas(await git(['diff', '--numstat', '--no-renames', base, 'HEAD']))
}

// Arquivos gerados ou de controle não contam como código escrito.
const GERADOS = /^(public\/(testes|banners)\/|public\/versao\.json$|package(-lock)?\.json$|lib\/site\.js$)/
/** Conta o que mudou: arquivos e linhas de código, e linhas de teste à parte. */
export function contarLinhas(numstat) {
  const m = { arquivos: 0, mais: 0, menos: 0, linhasTeste: 0, arquivosTeste: 0 }
  for (const l of semAvisos(numstat)) {
    const [a, d, arq] = l.split('\t')
    if (!arq || a === '-' || GERADOS.test(arq)) continue
    if (/^e2e\//.test(arq)) { m.linhasTeste += Number(a); m.arquivosTeste++; continue }
    m.arquivos++
    m.mais += Number(a)
    m.menos += Number(d)
  }
  return m
}

/** Para o que já foi publicado antes desta medição existir: mede pelo commit no ar. */
export async function medirPublicado(c) {
  const r = await tentarGit(['show', '--numstat', '--format=', '--no-renames', c.publicacao.commit], REPO)
  if (r.ok) c.medida = contarLinhas(r.saida)
}

export async function descartar(c) {
  if (!fs.existsSync(path.join(TRABALHO, '.git'))) return
  const atual = await tentarGit(['rev-parse', '--abbrev-ref', 'HEAD'])
  if (atual.saida.trim() === ramo(c)) await tentarGit(['checkout', '-f', '--detach', 'origin/main'])
  await tentarGit(['branch', '-D', ramo(c)], REPO)
}

/** [['M', 'lib/apps.js'], ...] em relação à main. */
export async function alterados() {
  await git(['add', '-A'])
  const base = await git(['merge-base', 'HEAD', 'origin/main'])
  return semAvisos(await git(['diff', '--cached', '--name-status', '--no-renames', base])).map((l) => l.split('\t'))
}

const SENSIVEIS = [
  /^package(-lock)?\.json$/, /^[^/]*\.config\.\w+$/, /^vercel\.json$/, /^\./, /^AGENTS\.md$/,
  /^(workers|esteira)\//, /^scripts\/(?!banners\/(conteudo|ferramentas)\.mjs$)/, /^e2e\/(?!esteira-)/,
  /^app\/(layout|robots|sitemap|manifest)\.js$/, /^app\/(api|curriculo|privacidade)\//,
  /^lib\/(site|seo|analytics|curriculo)\.js$/, /^components\/(CookieConsent|Analytics|AdSlot)\.jsx$/,
]
/** Arquivos sensíveis ou apagados que você ainda não liberou. */
export async function sensiveis(c) {
  return (await alterados())
    .filter(([s, a]) => (s === 'D' || SENSIVEIS.some((r) => r.test(a))) && !c.liberados.includes(a))
    .map(([s, a]) => ({ arquivo: a, apagado: s === 'D' }))
}

/* ---------- Verificação: build, páginas, banner, testes e evidências ---------- */

async function construir(c) {
  registrar('ti', 'Build do site completo', c.id)
  let r
  for (let i = 0; i < 2; i++) {
    r = await npm(['run', 'build'])
    // O Next às vezes encerra o build com erro só para recomendar uma atualização: tenta mais uma vez.
    if (r.ok || !/SecurityFatalError/.test(r.saida)) break
  }
  fs.writeFileSync(path.join(LOGS, `${c.id}-build.log`), r.saida)
  if (r.ok) return
  const i = r.saida.search(/Build error|Failed to compile|error during build|Error:/i)
  throw new Falha('build', i >= 0 ? r.saida.slice(i, i + 3500) : fimDe(r.saida))
}

const livre = () =>
  new Promise((r) => {
    const s = net.createServer()
    s.once('error', () => r(false))
    s.listen(PORTA, () => s.close(() => r(true)))
  })

async function ligarSite() {
  for (let i = 0; i < 10 && !(await livre()); i++) await espera(500)
  if (!(await livre())) throw new Falha('servidor', `A porta ${PORTA} está ocupada por outro programa.`)
  const p = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORTA)], { cwd: TRABALHO, env: ambiente(), windowsHide: true, stdio: 'ignore' })
  ativos.add(p.pid)
  const desligar = () => {
    ativos.delete(p.pid)
    matar(p.pid)
  }
  for (let i = 0; i < 60; i++) {
    try {
      if ((await fetch(LOCAL)).ok) return desligar
    } catch {}
    await espera(500)
  }
  desligar()
  throw new Falha('servidor', 'O site não abriu depois do build.')
}

/** Abre todas as páginas do sitemap: pega o que a mudança quebrou em outro lugar. */
async function abrirPaginas(base) {
  const xml = await (await fetch(`${base}/sitemap.xml`)).text()
  const rotas = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  if (!rotas.length) throw new Falha('páginas', 'O sitemap está vazio.')
  const ruins = []
  const abrirUma = async (r) => {
    for (let i = 0; ; i++) {
      try {
        const x = await fetch(base + r)
        await x.arrayBuffer()
        if (x.ok) return
        if (i) return ruins.push(`${r} respondeu ${x.status}`)
      } catch (e) {
        if (i) return ruins.push(`${r}: ${e.message}`)
      }
      await espera(1500)
    }
  }
  for (let i = 0; i < rotas.length; i += 8) await Promise.all(rotas.slice(i, i + 8).map(abrirUma))
  if (ruins.length) throw new Falha('páginas', ruins.slice(0, 15).join('\n'))
  return rotas.length
}

const PASTA_BANNER = { app: 'apps', ferramenta: 'ferramentas', sistema: 'sistemas', jogo: 'jogos' }
async function gerarBanner(c) {
  const pasta = PASTA_BANNER[c.story.tipo]
  if (!pasta) return false
  const arq = path.join(TRABALHO, 'public', 'banners', pasta, `${c.story.slug}.webp`)
  if (fs.existsSync(arq)) return false
  registrar('ti', 'Gerando o banner a partir da tela real', c.id)
  await node(['scripts/banners/gerar.mjs', '--capturar', LOCAL, c.story.slug], { limite: 120e3 })
  const r = await node(['scripts/banners/gerar.mjs', c.story.slug], { limite: 120e3 })
  if (!fs.existsSync(arq)) throw new Falha('banner', `O banner não foi gerado. Confira a entrada '${c.story.slug}' em scripts/banners.\n${fimDe(r.saida, 800)}`)
  return true
}

async function testar(c, base) {
  const spec = specDe(c)
  const arq = path.join(TRABALHO, spec)
  if (!fs.existsSync(arq)) throw new Falha('testes', `O arquivo ${spec} não existe.`)
  if (/\b(test|describe)\.(skip|fixme|only)\b/.test(fs.readFileSync(arq, 'utf8'))) throw new Falha('testes', 'O teste usa skip, fixme ou only.')
  const r = await node(['node_modules/@playwright/test/cli.js', 'test', spec, '--reporter=list'], { env: ambiente({ E2E_BASE: base }) })
  fs.writeFileSync(path.join(LOGS, `${c.id}-testes.log`), r.saida)
  if (/Executable doesn't exist/.test(r.saida)) throw new Falha('navegador', 'Falta o navegador de testes. Rode: npx playwright install chromium')
  if (!r.ok) throw new Falha('testes', fimDe(r.saida))
}

function colherEvidencias(c) {
  const ev = evidenciaDe(c)
  const arq = path.join(TRABALHO, 'public', 'testes', 'dados', `${ev.tipo}-${ev.slug}.json`)
  if (!fs.existsSync(arq)) throw new Falha('evidências', `O teste não salvou evidências em ${ev.tipo}-${ev.slug}.json.`)
  const passos = JSON.parse(fs.readFileSync(arq, 'utf8')).passos.filter((p) => p.img)
  const faltam = c.story.cenarios.filter((s) => !passos.some((p) => new RegExp(`^${s.id}\\b`).test(p.titulo)))
  if (faltam.length) throw new Falha('evidências', `Sem print dos cenários: ${faltam.map((s) => `${s.id} (${s.titulo})`).join(', ')}.`)
  const destino = path.join(EVIDENCIAS, c.id)
  fs.mkdirSync(destino, { recursive: true })
  return passos.map((p) => {
    const nome = path.basename(p.img)
    fs.copyFileSync(path.join(TRABALHO, 'public', 'testes', 'img', nome), path.join(destino, nome))
    return { cenario: p.titulo.match(/^C\d+/)?.[0] || null, titulo: p.titulo, detalhe: p.detalhe, img: nome, em: Date.now() }
  })
}

/** Tudo que precisa passar antes de seguir. Lança Falha com o que corrigir. */
export async function verificar(c) {
  await construir(c)
  let desligar = await ligarSite()
  try {
    if (await gerarBanner(c)) {
      desligar()
      desligar = await ligarSite()
    }
    const n = await abrirPaginas(LOCAL)
    registrar('ti', `${n} páginas abriram. Rodando os cenários no navegador`, c.id)
    await testar(c, LOCAL)
    c.evidencias = colherEvidencias(c)
  } finally {
    desligar()
  }
}

/* ---------- Publicação ---------- */

/** Junta a main mais nova ao ramo. Devolve { mudou, conflitos }. */
export async function juntar(c) {
  await guardar(c, 'antes de publicar')
  await git(['fetch', 'origin', 'main'])
  if ((await git(['merge-base', 'HEAD', 'origin/main'])) === (await git(['rev-parse', 'origin/main']))) return { mudou: false, conflitos: [] }
  registrar('ti', 'A main mudou: juntando para verificar tudo de novo', c.id)
  const r = await tentarGit(['merge', '--no-edit', 'origin/main'])
  const conflitos = r.ok ? [] : semAvisos(await git(['diff', '--name-only', '--diff-filter=U']))
  if (!r.ok && !conflitos.length) throw new Falha('git', fimDe(r.saida, 800))
  if (r.ok) await dependencias()
  return { mudou: true, conflitos }
}

export async function concluirJuncao(c, conflitos) {
  const sobra = conflitos.filter((a) => fs.existsSync(path.join(TRABALHO, a)) && /^(<{7}|>{7}) /m.test(fs.readFileSync(path.join(TRABALHO, a), 'utf8')))
  if (sobra.length) {
    await tentarGit(['merge', '--abort'])
    throw new Falha('conflito', `Ainda há conflito com a main em: ${sobra.join(', ')}`)
  }
  await guardar(c, 'junção com a main')
  await dependencias()
}

const novaVersao = (v, menor) => {
  const [a, b, d] = v.split('.').map(Number)
  return menor ? `${a}.${b + 1}.0` : `${a}.${b}.${d + 1}`
}

/** Um commit só em cima da main, com versão nova, e push. Nunca força. */
export async function publicar(c) {
  await git(['reset', '--soft', 'origin/main'])
  const ler = (arq) => fs.readFileSync(path.join(TRABALHO, arq), 'utf8')
  const gravar = (arq, s) => fs.writeFileSync(path.join(TRABALHO, arq), s)
  const naMain = JSON.parse((await git(['show', 'origin/main:package.json'])).replace(/^[^{]*/, '')).version
  const atual = JSON.parse(ler('package.json')).version
  const versao = novaVersao(naMain, c.story.tipo !== 'melhoria')
  const troca = (s) => s.replace(`"version": "${atual}"`, `"version": "${versao}"`)
  gravar('package.json', troca(ler('package.json')))
  // O package-lock repete a versão do projeto nas duas primeiras ocorrências.
  gravar('package-lock.json', troca(troca(ler('package-lock.json'))))
  gravar('lib/site.js', ler('lib/site.js').replace(/updated: '[\d-]+'/, `updated: '${hoje()}'`))
  // O site conta qual versão está no ar: é assim que a TI sabe que subiu de verdade.
  gravar('public/versao.json', JSON.stringify({ versao, historia: c.id, titulo: c.story.nome, em: new Date().toISOString() }))

  await git(['add', '-A'])
  await git(['commit', '-q', '-m', `${c.story.tipo === 'melhoria' ? 'Melhoria' : 'Novo'}: ${c.story.nome} (${c.id}, v${versao})\n\n${c.resumo.slice(0, 300)}\n\nCo-Authored-By: Claude <noreply@anthropic.com>`])
  const commit = await git(['rev-parse', 'HEAD'])
  registrar('ti', `Enviando a versão ${versao}`, c.id)
  await git(['push', 'origin', 'HEAD:main'])
  c.publicacao = { versao, commit, url: SITE + rotaDe(c), em: Date.now(), conferido: false }
}

async function noAr(teste, minutos = 12) {
  for (const fim = Date.now() + minutos * 60e3; Date.now() < fim; await espera(10000)) {
    try {
      const r = await fetch(`${SITE}/versao.json?t=${Date.now()}`, { cache: 'no-store' })
      if ((r.ok || r.status === 404) && teste(r.ok ? await r.json() : null)) return true
    } catch {}
  }
  return false
}

/** Confirma que a versão subiu e que funciona no ar, com os mesmos cenários do QA. */
export async function conferir(c) {
  registrar('ti', 'Esperando a Vercel publicar', c.id)
  if (!(await noAr((v) => v?.versao === c.publicacao.versao))) throw new Falha('publicação', 'A versão nova não apareceu no ar em 12 minutos. O deploy pode ter falhado: nesse caso o site segue na versão anterior. Veja o painel da Vercel.')
  const n = await abrirPaginas(SITE)
  registrar('ti', `Versão ${c.publicacao.versao} no ar, ${n} páginas abrindo. Repetindo os cenários em produção`, c.id)
  try {
    await testar(c, SITE)
  } finally {
    await tentarGit(['checkout', '-f', '--', '.'])
    await tentarGit(['clean', '-fd'])
  }
  c.publicacao.conferido = true
  if (SITE.startsWith('https://')) {
    const r = await node(['scripts/indexnow.mjs', rotaDe(c), '/sobre'], { limite: 60e3 })
    registrar('ti', r.ok ? 'Buscadores avisados' : 'Não consegui avisar os buscadores (não afeta o site)', c.id)
  }
}

export async function reverter(c) {
  await git(['fetch', 'origin', 'main'])
  await git(['checkout', '-f', '--detach', 'origin/main'])
  const r = await tentarGit(['revert', '--no-edit', c.publicacao.commit])
  if (!r.ok) {
    await tentarGit(['revert', '--abort'])
    throw new Falha('reversão', 'Já há mudanças por cima desta versão: a reversão automática não é segura.')
  }
  await git(['push', 'origin', 'HEAD:main'])
  registrar('ti', 'Reversão enviada, esperando a Vercel', c.id)
  if (!(await noAr((v) => v?.versao !== c.publicacao.versao))) throw new Falha('reversão', 'Enviei a reversão, mas a versão antiga ainda não voltou ao ar. Veja o painel da Vercel.')
  await abrirPaginas(SITE)
}
