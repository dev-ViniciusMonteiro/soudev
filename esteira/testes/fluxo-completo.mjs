// Testa a esteira inteira sem gastar nada e sem tocar no site real: npm run esteira:testar
// Usa um Claude falso, um GitHub falso (repositório local) e uma Vercel falsa (next start na porta 3191).
import assert from 'node:assert/strict'
import { execFileSync, spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'

const REAL = path.resolve(import.meta.dirname, '../..')
const BASE = path.join(os.homedir(), '.soudev-esteira-teste')
const REMOTO = path.join(BASE, 'remoto.git')
const REPO = path.join(BASE, 'repo')
const DADOS = path.join(BASE, 'dados')
const PAINEL = 'http://localhost:4778'
const git = (cwd, ...a) => execFileSync('git', a, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim()
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const matar = (p) => p && (process.platform === 'win32' ? spawnSync('taskkill', ['/PID', String(p.pid), '/T', '/F']) : p.kill('SIGKILL'))
const passo = (t) => console.log(`✓ ${t}`)

if (path.basename(BASE) !== '.soudev-esteira-teste') throw new Error('pasta de teste inesperada')
fs.rmSync(BASE, { recursive: true, force: true, maxRetries: 5 })
fs.mkdirSync(BASE, { recursive: true })
git(BASE, 'clone', '-q', '--bare', '--branch', 'main', REAL, REMOTO)
git(BASE, 'clone', '-q', REMOTO, REPO)
git(REPO, 'config', 'user.name', 'Teste')
git(REPO, 'config', 'user.email', 'teste@exemplo.com')
// Leva junto o que você mudou nestes arquivos e ainda não commitou.
for (const f of ['playwright.config.js', 'scripts/banners/gerar.mjs']) fs.copyFileSync(path.join(REAL, f), path.join(REPO, f))
// O teste começa como se nada da esteira tivesse ido ao ar ainda.
fs.rmSync(path.join(REPO, 'public/versao.json'), { force: true })
git(REPO, 'add', '-A')
if (git(REPO, 'diff', '--cached', '--name-only')) git(REPO, 'commit', '-qm', 'mudanças locais')
git(REPO, 'push', '-q', 'origin', 'main')

/* Vercel falsa: publica o que chega na main do remoto. */
let no = null
let quebrado = true
const versaoNoRemoto = () => { try { return git(REMOTO, 'show', 'main:public/versao.json') } catch { return null } }
const vercel = http.createServer(async (req, res) => {
  const v = versaoNoRemoto()
  const url = new URL(req.url, 'http://x').pathname
  const fim = (c, t) => { res.writeHead(c); res.end(t) }
  if (url === '/versao.json') return v ? fim(200, v) : fim(404, '')
  if (url === '/llms.txt') return fim(200, '- [Racha Conta](http://x/apps/racha-conta): divide a conta\n')
  if (!v) return url === '/sitemap.xml' ? fim(200, '<loc>http://x/</loc>') : fim(url === '/' ? 200 : 404, '')
  if (quebrado && url === '/sobre') return fim(500, 'quebrado de propósito')
  if (!no) {
    no = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', '3191'], { cwd: path.join(DADOS, 'trabalho'), stdio: 'ignore' })
    await espera(5000)
  }
  http.get({ port: 3191, path: req.url, headers: req.headers }, (r) => { res.writeHead(r.statusCode, r.headers); r.pipe(res) }).on('error', () => (res.headersSent ? res.destroy() : fim(502, '')))
}).listen(5051)

const servidor = spawn(process.execPath, [path.join(REAL, 'esteira/servidor.mjs')], {
  stdio: ['ignore', 'inherit', 'inherit'],
  env: { ...process.env, ESTEIRA_DIR: DADOS, ESTEIRA_REPO: REPO, ESTEIRA_SITE: 'http://localhost:5051', ESTEIRA_PORTA: '4778', ESTEIRA_PORTA_TESTE: '3192', ESTEIRA_CLAUDE: `${process.execPath}|${path.join(REAL, 'esteira/testes/claude-falso.mjs')}` },
})

const estado = () => JSON.parse(fs.readFileSync(path.join(DADOS, 'estado.json'), 'utf8'))
const mandar = async (c, d = {}, cab = { Origin: PAINEL }) => {
  const r = await fetch(`${PAINEL}/api/${c}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...cab }, body: JSON.stringify(d) })
  return { status: r.status, ...(await r.json()) }
}
async function ate(nome, f, min = 8) {
  for (const fim = Date.now() + min * 60e3; Date.now() < fim; await espera(700)) {
    const e = estado()
    const r = f(e)
    if (r) { passo(nome); return r }
    const falha = e.pendencias.find((p) => p.status === 'aberta' && ['falha', 'aviso'].includes(p.tipo))
    if (falha) throw new Error(`${nome}: ${falha.titulo}\n${falha.texto}`)
  }
  throw new Error(`Demorou demais: ${nome}`)
}
const pendencia = (tipo) => (e) => e.pendencias.find((p) => p.status === 'aberta' && p.tipo === tipo)
async function responder(tipo, opcao, extra = {}) {
  const p = await ate(`pediu a sua decisão: ${tipo}`, pendencia(tipo))
  for (let i = 0; i < 20; i++) {
    const r = await mandar('responder', { id: p.id, opcao, ...extra })
    if (r.ok) return
    if (!/rodando|pasta de trabalho/.test(r.erro)) throw new Error(r.erro)
    await espera(500)
  }
}

try {
  for (let i = 0; i < 40; i++) { try { await fetch(PAINEL); break } catch { await espera(250) } }

  assert.equal((await mandar('buscar', {}, {})).status, 403)
  assert.equal((await mandar('buscar', {}, { Origin: 'http://site-malicioso.com' })).status, 403)
  const hostFalso = await new Promise((r) => http.get({ host: '127.0.0.1', port: 4778, path: '/', headers: { Host: 'site-malicioso.com' } }, (x) => { x.resume(); r(x.statusCode) }))
  assert.equal(hostFalso, 403)
  assert.equal((await fetch(`${PAINEL}/evidencia/H-001/..%2f..%2festado.jpg`)).status, 404)
  passo('comandos de fora do painel são recusados')

  assert.equal((await mandar('buscar')).status, 200)
  const c1 = await ate('a melhor ideia da busca foi para o PO', (e) => e.cartoes.find((c) => c.titulo === 'Ideia nota 5' && c.etapa === 'refinado'))
  assert.equal(estado().cartoes.find((c) => c.titulo === 'Ideia nota 2').etapa, 'ideia')
  await responder('aprovar', 'Aprovar', { respostas: ['azul'] })
  await responder('analista', 'Enviar resposta', { texto: 'Vou criar.' })

  await ate('validador aprovou depois do bug corrigido', pendencia('publicar'))
  let c = estado().cartoes.find((x) => x.id === c1.id)
  assert.equal(c.testes.primeira, false)
  assert.equal(c.bugs[0].status, 'corrigido')
  assert.deepEqual([...new Set(c.evidencias.map((e) => e.cenario))], ['C1', 'C2'])
  const foto = await fetch(`${PAINEL}/evidencia/${c.id}/${c.evidencias[0].img}`)
  assert.equal(foto.headers.get('content-type'), 'image/jpeg')
  assert.equal(versaoNoRemoto(), null)
  passo('nada foi publicado antes da sua aprovação')

  fs.writeFileSync(path.join(REPO, 'outro-trabalho.txt'), 'seu commit no meio do caminho')
  git(REPO, 'add', '.')
  git(REPO, 'commit', '-qm', 'Trabalho seu')
  git(REPO, 'push', '-q', 'origin', 'main')
  await responder('publicar', 'Publicar')
  await ate('percebeu a página quebrada no ar', pendencia('reverter'))
  assert.match(pendencia('reverter')(estado()).texto, /\/sobre respondeu 500/)
  assert.equal(git(REMOTO, 'show', 'main:outro-trabalho.txt'), 'seu commit no meio do caminho')
  assert.match(git(REMOTO, 'log', '-1', '--format=%s', 'main'), /Novo: Dobro Teste/)
  passo('o seu commit que entrou no meio foi preservado')

  matar(no); no = null
  await responder('reverter', 'Desfazer a publicação')
  await ate('a publicação foi desfeita', (e) => e.cartoes.find((x) => x.id === c1.id && x.etapa === 'descartada'))
  assert.equal(versaoNoRemoto(), null)
  assert.ok(!git(REMOTO, 'ls-tree', '-r', '--name-only', 'main').includes('DobroTeste.jsx'))

  quebrado = false
  assert.equal((await mandar('ideia', { titulo: 'Minha ideia', resumo: 'dobrar', refinar: true })).status, 200)
  await responder('aprovar', 'Aprovar', { respostas: ['azul'] })
  await responder('publicar', 'Pedir ajuste', { texto: 'mude um detalhe' })
  await responder('publicar', 'Publicar')
  c = await ate('segunda ideia no ar, conferida em produção', (e) => e.cartoes.find((x) => x.etapa === 'no-ar' && x.publicacao.conferido))
  assert.equal(JSON.parse(versaoNoRemoto()).versao, c.publicacao.versao)
  assert.equal(JSON.parse(git(REMOTO, 'show', 'main:package.json')).version, c.publicacao.versao)
  assert.ok(!git(REMOTO, 'show', '--stat', '--format=', 'main').includes('esteira/'))

  const { chamadas } = JSON.parse(fs.readFileSync(path.join(DADOS, 'falso.json'), 'utf8'))
  for (const id of new Set(chamadas.filter((x) => x.papel === 'qa').map((x) => x.sessao))) assert.ok(chamadas.some((x) => x.papel === 'dev' && x.sessao === id))
  passo('o QA usou a mesma sessão do desenvolvimento')
  assert.ok(Math.abs(estado().execucoes.reduce((s, x) => s + x.custo, 0) - chamadas.length * 0.1) < 1e-6)
  passo('o custo somou certo, sem contar a sessão em dobro')
  console.log('\nTudo certo.')
  if (process.argv.includes('--manter')) { console.log(`Painel de teste em ${PAINEL}`); await new Promise(() => {}) }
} catch (e) {
  console.error(`\nFALHOU: ${e.stack}`)
  process.exitCode = 1
} finally {
  matar(servidor)
  matar(no)
  vercel.close()
  vercel.closeAllConnections()
}
