// Painel local da esteira: npm run esteira → http://localhost:4777
// Só responde neste computador e só aceita comandos vindos do próprio painel.
import { spawn } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { COMPLEXIDADES, DIR, EVIDENCIAS, PRIORIDADES, SITE, aoMudar, atividade, cartao, estado, gastoHoje, novoCartao, registrar, salvar } from './banco.mjs'
import { buscarIdeias, dentroDaJanela, descartar, girar, iniciar, ocupacao, parar, pararBusca, pausarTudo, proximaBusca, responder } from './fluxo.mjs'
import { TIPOS } from './agentes.mjs'
import { emExecucao, pararAgentes } from './claude.mjs'
import { medirPublicado, pararProcessos } from './ti.mjs'

const PORTA = Number(process.env.ESTEIRA_PORTA || 4777)
const HOSTS = [`localhost:${PORTA}`, `127.0.0.1:${PORTA}`]
const clientes = new Set()

/** Medições de tempo de cada cartão, a partir do que aconteceu de verdade. */
function medicoes(c) {
  const agora = Date.now()
  const espera = estado.pendencias.filter((p) => p.cartaoId === c.id && p.status !== 'cancelada')
    .reduce((s, p) => s + ((p.resposta?.em ?? (p.status === 'aberta' ? agora : p.em)) - p.em), 0)
  const ex = estado.execucoes.filter((e) => e.cartaoId === c.id)
  const agentes = {}
  for (const e of ex) agentes[e.agente] = (agentes[e.agente] || 0) + e.seg * 1000
  const agentesMs = Object.values(agentes).reduce((s, v) => s + v, 0)
  const dev = c.historico.find((x) => x.etapa === 'desenvolvimento')?.em
  const noAr = c.historico.findLast((x) => x.etapa === 'no-ar')?.em
  const fim = noAr ?? (c.etapa === 'descartada' ? c.historico.at(-1).em : agora)
  return {
    totalMs: fim - c.criadoEm,
    entregaMs: dev ? fim - dev : null,
    esperaMs: espera,
    agentes,
    agentesMs,
    // Tempo de máquina (build, testes, publicação): só existe para o que rodou depois desta medição.
    tiMs: c.ocupadoMs ? Math.max(0, c.ocupadoMs - (agentes.dev || 0) - (agentes.validador || 0)) : null,
    execucoes: ex.length,
    falhas: ex.filter((e) => !e.ok).length,
    tokens: ex.reduce((s, e) => s + (e.tokens || 0) + (e.cache || 0), 0),
  }
}

const retrato = () => ({
  medicoes: Object.fromEntries(estado.cartoes.map((c) => [c.id, medicoes(c)])),
  limiteAtingido: gastoHoje() >= estado.config.limites.porDia,
  cartoes: estado.cartoes,
  pendencias: estado.pendencias.filter((p) => p.status === 'aberta'),
  respondidas: estado.pendencias.filter((p) => p.status === 'respondida').slice(-30),
  execucoes: estado.execucoes.slice(-1500),
  config: estado.config,
  filas: ocupacao(),
  agentes: emExecucao(),
  gastoHoje: gastoHoje(),
  naJanela: dentroDaJanela(estado.config.janela),
  site: SITE,
  tipos: TIPOS,
})

let aviso = null
const enviar = (evento, dados) => {
  for (const r of clientes) r.write(`event: ${evento}\ndata: ${JSON.stringify(dados)}\n\n`)
}
aoMudar((tipo, dados) => {
  if (tipo === 'atividade') return enviar('atividade', dados)
  aviso ??= setTimeout(() => {
    aviso = null
    enviar('estado', retrato())
  }, 200)
})
setInterval(() => clientes.forEach((r) => r.write(': vivo\n\n')), 25000).unref()

/* ---------- Validação do que chega do painel ---------- */

const numero = (v, min, max, nome) => {
  const n = Number(v)
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${nome}: use um valor de ${min} a ${max}.`)
  return n
}
const hora = (v) => {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(v)) throw new Error('Hora inválida.')
  return v
}
const texto = (v, max) => String(v ?? '').trim().slice(0, max)
const achar = (id) => {
  const c = cartao(id)
  if (!c) throw new Error('Cartão não encontrado.')
  return c
}

function configurar(n) {
  const c = structuredClone(estado.config)
  const a = n.agenda
  c.agenda = {
    ativa: a.ativa === true,
    modo: a.modo === 'horas' ? 'horas' : 'dias',
    dias: [...new Set((a.dias || []).map(Number))].filter((d) => d >= 0 && d <= 6),
    hora: hora(a.hora),
    aCadaHoras: numero(a.aCadaHoras, 1, 720, 'Intervalo da busca'),
    foco: texto(a.foco, 400),
    proxima: null,
  }
  if (c.agenda.ativa && c.agenda.modo === 'dias' && !c.agenda.dias.length) throw new Error('Escolha pelo menos um dia para a busca.')
  const mudou = ['ativa', 'modo', 'hora', 'aCadaHoras'].some((k) => c.agenda[k] !== estado.config.agenda[k]) || String(c.agenda.dias) !== String(estado.config.agenda.dias)
  c.agenda.proxima = mudou ? proximaBusca(c.agenda) : estado.config.agenda.proxima
  c.janela = { ativa: n.janela.ativa === true, de: hora(n.janela.de), ate: hora(n.janela.ate) }
  for (const k of Object.keys(c.automacao)) c.automacao[k] = n.automacao[k] === true
  c.limites = {
    porDia: numero(n.limites.porDia, 0.5, 500, 'Limite por dia'),
    porEtapa: numero(n.limites.porEtapa, 0.2, 100, 'Limite por etapa'),
    ideiasPorBusca: Math.round(numero(n.limites.ideiasPorBusca, 1, 8, 'Ideias por busca')),
    tentativas: Math.round(numero(n.limites.tentativas, 1, 6, 'Tentativas')),
    rodadasValidacao: Math.round(numero(n.limites.rodadasValidacao, 1, 5, 'Rodadas do validador')),
    paralelos: Math.round(numero(n.limites.paralelos, 1, 3, 'Agentes em paralelo')),
  }
  for (const k of Object.keys(c.agentes)) {
    const m = n.agentes[k].modelo
    if (!['haiku', 'sonnet', 'opus'].includes(m)) throw new Error('Modelo inválido.')
    c.agentes[k] = { modelo: m, instrucoes: texto(n.agentes[k].instrucoes, 2000) }
  }
  estado.config = c
  salvar()
  girar()
}

const COMANDOS = {
  buscar: (d) => {
    if (estado.config.pausado) throw new Error('A esteira está pausada.')
    if (ocupacao().pensar) throw new Error('O analista ou o PO já está trabalhando.')
    buscarIdeias(texto(d.foco, 400) || estado.config.agenda.foco)
  },
  pararBusca,
  ideia: (d) => {
    const titulo = texto(d.titulo, 120)
    if (!titulo) throw new Error('Dê um título para a ideia.')
    const c = novoCartao({ titulo, resumo: texto(d.resumo, 4000), analise: TIPOS.includes(d.tipo) ? { tipo: d.tipo } : null })
    if (d.refinar) iniciar(c)
  },
  iniciar: (d) => iniciar(achar(d.id)),
  parar: (d) => parar(achar(d.id)),
  descartar: (d) => descartar(achar(d.id), texto(d.motivo, 300)),
  recuperar: (d) => {
    const c = achar(d.id)
    if (c.etapa !== 'descartada' || c.publicacao) throw new Error('Este cartão não pode voltar.')
    Object.assign(c, { etapa: 'ideia', sessaoDev: null, qaEscrito: false, story: null, evidencias: [], bugs: [], liberados: [], liberadoPublicar: false, ajuste: null, rodadasValidacao: 0, testes: { rodadas: 0, primeira: null } })
    c.historico.push({ em: Date.now(), etapa: 'ideia', nota: 'Recuperada por você' })
    salvar()
  },
  agendar: (d) => {
    const c = achar(d.id)
    if (c.rodando || !['ideia', 'refinamento', 'pronto'].includes(c.etapa)) throw new Error('Só dá para agendar o que ainda não começou.')
    const q = d.quando ? new Date(d.quando).getTime() : null
    if (q !== null && !(q > Date.now())) throw new Error('Escolha um horário no futuro.')
    c.agendadoPara = q
    salvar()
    girar()
  },
  classificar: (d) => {
    const c = achar(d.id)
    if (d.prioridade !== undefined) {
      if (!PRIORIDADES.includes(d.prioridade)) throw new Error('Prioridade inválida.')
      Object.assign(c, { prioridade: d.prioridade, prioridadeManual: true })
      registrar('esteira', `Você mudou a prioridade para ${d.prioridade === 'media' ? 'média' : d.prioridade}`, c.id)
    }
    if (d.complexidade !== undefined) {
      if (!COMPLEXIDADES.includes(d.complexidade)) throw new Error('Complexidade inválida.')
      Object.assign(c, { complexidade: d.complexidade, complexidadeManual: true })
    }
    salvar()
    girar()
  },
  responder: (d) => responder(d.id, d.opcao, d.texto, d.respostas),
  pausar: (d) => pausarTudo(d.sim === true),
  config: (d) => configurar(d.config),
}

/* ---------- HTTP ---------- */

const SEGURANCA = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'no-referrer',
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'self'; img-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
}
const ARQUIVOS = { '/': ['painel.html', 'text/html; charset=utf-8'], '/painel.js': ['painel.js', 'text/javascript; charset=utf-8'] }

const servidor = http.createServer(async (req, res) => {
  const sair = (codigo, corpo, tipo = 'application/json; charset=utf-8') => {
    res.writeHead(codigo, { ...SEGURANCA, 'Content-Type': tipo })
    res.end(tipo.startsWith('application/json') ? JSON.stringify(corpo) : corpo)
  }
  // Barra sites que apontem um domínio deles para 127.0.0.1 (DNS rebinding).
  if (!HOSTS.includes(req.headers.host)) return sair(403, { erro: 'Acesso só pelo painel local.' })
  const { pathname } = new URL(req.url, `http://${req.headers.host}`)

  if (req.method === 'GET') {
    if (ARQUIVOS[pathname]) return sair(200, fs.readFileSync(path.join(import.meta.dirname, ARQUIVOS[pathname][0])), ARQUIVOS[pathname][1])
    const ev = pathname.match(/^\/evidencia\/(H-\d+)\/([\w-]+\.jpg)$/)
    if (ev) {
      const arq = path.join(EVIDENCIAS, ev[1], ev[2])
      return fs.existsSync(arq) ? sair(200, fs.readFileSync(arq), 'image/jpeg') : sair(404, { erro: 'Não encontrada.' })
    }
    if (pathname === '/eventos') {
      res.writeHead(200, { ...SEGURANCA, 'Content-Type': 'text/event-stream', Connection: 'keep-alive' })
      res.write(`event: estado\ndata: ${JSON.stringify(retrato())}\n\nevent: historico\ndata: ${JSON.stringify(atividade.slice(-200))}\n\n`)
      clientes.add(res)
      return req.on('close', () => clientes.delete(res))
    }
    return sair(404, { erro: 'Não encontrado.' })
  }

  // Outro site aberto no navegador não consegue mandar comandos: exige a origem do painel e JSON.
  const origemOk = HOSTS.some((h) => req.headers.origin === `http://${h}`)
  if (req.method !== 'POST' || !origemOk || req.headers['content-type'] !== 'application/json') return sair(403, { erro: 'Comando recusado.' })
  const comando = pathname.match(/^\/api\/(\w+)$/)?.[1]
  if (!Object.hasOwn(COMANDOS, comando || '')) return sair(404, { erro: 'Comando desconhecido.' })
  try {
    let corpo = ''
    for await (const p of req) {
      corpo += p
      if (corpo.length > 100000) throw new Error('Texto grande demais.')
    }
    COMANDOS[comando](JSON.parse(corpo || '{}'))
    sair(200, { ok: true })
  } catch (e) {
    sair(400, { erro: e.message })
  }
})

servidor.on('error', (e) => {
  console.error(e.code === 'EADDRINUSE' ? `A esteira já está aberta em http://localhost:${PORTA}` : e.message)
  process.exit(1)
})
servidor.listen(PORTA, '127.0.0.1', () => {
  console.log(`Esteira em http://localhost:${PORTA}  (dados em ${DIR})`)
  registrar('esteira', 'Painel ligado')
  // Mede pelo commit o que foi ao ar antes da medição existir.
  for (const c of estado.cartoes) if (c.publicacao?.commit && !c.medida) medirPublicado(c).then(salvar).catch(() => {})
  if (process.argv.includes('--abrir') && process.platform === 'win32') spawn('explorer', [`http://localhost:${PORTA}`], { detached: true, stdio: 'ignore' }).unref()
  setInterval(girar, 15000)
  girar()
})

const fechar = () => {
  pararAgentes()
  pararProcessos()
  process.exit(0)
}
process.on('SIGINT', fechar)
process.on('SIGTERM', fechar)
process.on('unhandledRejection', (e) => registrar('esteira', `Erro interno: ${e?.message || e}`))
