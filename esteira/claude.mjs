// Chama o Claude Code por linha de comando (-p), sempre com as travas ligadas.
// - dontAsk: tudo que não está na lista liberada é negado (nada de "perguntar" e travar).
// - restricted: ignora as configurações do usuário e prende leitura e escrita à pasta de trabalho.
// - nenhum agente recebe terminal: build, testes, git e publicação são do servidor (ti.mjs).
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { estado, registrar, salvar } from './banco.mjs'

const local = path.join(os.homedir(), '.local', 'bin', process.platform === 'win32' ? 'claude.exe' : 'claude')
const BIN = process.env.ESTEIRA_CLAUDE ? process.env.ESTEIRA_CLAUDE.split('|') : [fs.existsSync(local) ? local : 'claude']
const TEMPO_MAX = 40 * 60e3
const vivos = new Map()

export function matar(pid) {
  if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(pid), '/T', '/F'], { windowsHide: true })
  else try { process.kill(pid, 'SIGKILL') } catch {}
}
export function pararAgentes(cartaoId = null) {
  for (const [pid, v] of vivos) if (!cartaoId || v.cartaoId === cartaoId) { v.parado = true; matar(pid) }
}

/** Quem está rodando agora, para o painel mostrar a equipe. */
export const emExecucao = () => [...vivos.values()].map((v) => ({ agente: v.agente, cartaoId: v.cartao, inicio: v.inicio }))

const ACAO = { Read: 'lendo', Edit: 'editando', Write: 'criando', Glob: 'procurando', Grep: 'procurando', WebSearch: 'pesquisando', WebFetch: 'abrindo' }

/** Roda um agente e devolve { ok, dados, sessao, motivo }. motivo: 'parado' | 'limite' | 'erro'. */
export function rodarAgente({ agente, prompt, cwd, ferramentas, liberadas = [], negadas = [], esquema, sessao = null, cartao = null }) {
  const cfg = estado.config.agentes[agente]
  const anterior = sessao ? estado.sessoes[sessao] || 0 : 0
  const args = [
    ...BIN.slice(1), '-p', '--output-format', 'stream-json', '--verbose', '--model', cfg.modelo,
    '--restricted', '--strict-mcp-config', '--disable-slash-commands', '--permission-mode', 'dontAsk',
    '--tools', ferramentas.join(','), '--json-schema', JSON.stringify(esquema),
    '--max-budget-usd', String(estado.config.limites.porEtapa + anterior),
  ]
  if (liberadas.length) args.push('--allowedTools', liberadas.join(','))
  if (negadas.length) args.push('--disallowedTools', negadas.join(','))
  if (sessao) args.push('--resume', sessao)

  const env = { ...process.env }
  for (const k of Object.keys(env)) if (/^CLAUDE(CODE|_CODE)/.test(k)) delete env[k]

  return new Promise((resolve) => {
    const inicio = Date.now()
    const p = spawn(BIN[0], args, { cwd, env, windowsHide: true })
    const info = { cartaoId: cartao?.id || agente, parado: false, agente, inicio, cartao: cartao?.id || null }
    if (p.pid) vivos.set(p.pid, info)
    salvar()
    let resto = '', erros = '', fim = null, ultimo = ''
    const relogio = setTimeout(() => { erros += ' Passou do tempo máximo.'; matar(p.pid) }, TEMPO_MAX)
    p.stdout.setEncoding('utf8')
    p.stdout.on('data', (d) => {
      resto += d
      const linhas = resto.split('\n')
      resto = linhas.pop()
      for (const l of linhas) {
        let m
        try { m = JSON.parse(l) } catch { continue }
        if (m.type === 'result') fim = m
        if (m.type !== 'assistant') continue
        for (const b of m.message?.content || []) {
          if (b.type !== 'tool_use' || !ACAO[b.name]) continue
          const i = b.input || {}
          const alvo = i.file_path ? path.relative(cwd, i.file_path) : i.query || i.url || i.pattern || ''
          const texto = `${ACAO[b.name]} ${alvo}`
          if (texto !== ultimo) registrar(agente, texto, cartao?.id)
          ultimo = texto
        }
      }
    })
    p.stderr.on('data', (d) => (erros += d))
    p.on('error', (e) => (erros += e.message))
    p.stdin.on('error', () => {})
    p.on('close', () => {
      clearTimeout(relogio)
      vivos.delete(p.pid)
      // O custo do Claude Code é acumulado por sessão: ao retomar, conta só a diferença.
      const total = fim?.total_cost_usd || 0
      const custo = Math.max(0, total - anterior)
      const u = fim?.usage || {}
      const tokens = (u.input_tokens || 0) + (u.output_tokens || 0) + (u.cache_creation_input_tokens || 0)
      if (fim?.session_id) estado.sessoes[fim.session_id] = total
      const dados = fim?.structured_output ?? null
      const ok = Boolean(fim && !fim.is_error && dados)
      estado.execucoes.push({ em: Date.now(), agente, cartaoId: cartao?.id || null, custo, tokens, cache: u.cache_read_input_tokens || 0, seg: Math.round((Date.now() - inicio) / 1000), ok })
      if (estado.execucoes.length > 5000) estado.execucoes.shift()
      if (cartao) { cartao.custo += custo; cartao.tokens += tokens }
      salvar()
      const motivo = ok ? null : info.parado ? 'parado' : /budget/.test(fim?.subtype || '') ? 'limite' : 'erro'
      const detalhe = ok ? '' : motivo === 'limite' ? 'A etapa chegou ao limite de gasto.' : String(fim?.result || erros || 'O agente terminou sem resposta.').slice(0, 600)
      resolve({ ok, dados, sessao: fim?.session_id || sessao, motivo, detalhe })
    })
    p.stdin.end(prompt)
  })
}
