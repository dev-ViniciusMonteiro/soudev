// Estado da esteira: um JSON só, fora do repositório (e do OneDrive), gravado de forma atômica.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

export const DIR = process.env.ESTEIRA_DIR || path.join(os.homedir(), '.soudev-esteira')
export const REPO = process.env.ESTEIRA_REPO || path.resolve(import.meta.dirname, '..')
export const TRABALHO = path.join(DIR, 'trabalho')
export const EVIDENCIAS = path.join(DIR, 'evidencias')
export const LOGS = path.join(DIR, 'logs')
export const VAZIO = path.join(DIR, 'vazio')
export const SITE = (process.env.ESTEIRA_SITE || 'https://soudev.vercel.app').replace(/\/$/, '')
for (const d of [DIR, EVIDENCIAS, LOGS, VAZIO]) fs.mkdirSync(d, { recursive: true })

const ARQ = path.join(DIR, 'estado.json')

export const CONFIG_PADRAO = {
  pausado: false,
  // Busca de ideias: em dias e hora marcados, ou a cada N horas.
  agenda: { ativa: false, modo: 'dias', dias: [1, 4], hora: '09:00', aCadaHoras: 72, proxima: null, foco: '' },
  // Fora da janela os agentes não começam nada novo (a etapa em andamento termina).
  janela: { ativa: false, de: '08:00', ate: '23:00' },
  automacao: { refinarMelhor: true, desenvolverPronto: true, publicarBaixoRisco: false },
  limites: { porDia: 10, porEtapa: 5, ideiasPorBusca: 4, tentativas: 3, rodadasValidacao: 2, paralelos: 2 },
  agentes: {
    analista: { modelo: 'sonnet', instrucoes: '' },
    po: { modelo: 'sonnet', instrucoes: '' },
    dev: { modelo: 'opus', instrucoes: '' },
    validador: { modelo: 'sonnet', instrucoes: '' },
  },
}

const mesclar = (base, novo) => {
  if (novo === undefined) return structuredClone(base)
  if (!base || typeof base !== 'object' || Array.isArray(base)) return novo
  const r = { ...base }
  for (const k of Object.keys(base)) r[k] = mesclar(base[k], novo?.[k])
  return r
}

function carregar() {
  let e = {}
  if (fs.existsSync(ARQ)) {
    try {
      e = JSON.parse(fs.readFileSync(ARQ, 'utf8'))
    } catch {
      // Arquivo corrompido: guarda o original e tenta a cópia do dia anterior.
      fs.copyFileSync(ARQ, `${ARQ}.corrompido-${Date.now()}`)
      try { e = JSON.parse(fs.readFileSync(`${ARQ}.copia`, 'utf8')) } catch { e = {} }
    }
  }
  return {
    seq: e.seq || 0,
    cartoes: e.cartoes || [],
    pendencias: e.pendencias || [],
    execucoes: e.execucoes || [],
    sessoes: e.sessoes || {},
    respostas: e.respostas || [],
    config: mesclar(CONFIG_PADRAO, e.config),
  }
}

export const estado = carregar()
const ouvintes = new Set()
export const aoMudar = (f) => ouvintes.add(f)

let ultimaCopia = 0
export function salvar() {
  const texto = JSON.stringify(estado)
  fs.writeFileSync(`${ARQ}.tmp`, texto)
  fs.renameSync(`${ARQ}.tmp`, ARQ)
  if (Date.now() - ultimaCopia > 3600e3) {
    fs.writeFileSync(`${ARQ}.copia`, texto)
    ultimaCopia = Date.now()
  }
  for (const f of ouvintes) f('estado')
}

/* ---------- Atividade (log) ---------- */

export const atividade = []
export function registrar(quem, texto, cartaoId = null) {
  const l = { em: Date.now(), quem, texto: String(texto).slice(0, 400), cartaoId }
  atividade.push(l)
  if (atividade.length > 400) atividade.shift()
  fs.appendFile(path.join(LOGS, `${hoje()}.log`), `${new Date(l.em).toISOString()} [${quem}] ${cartaoId || ''} ${l.texto}\n`, () => {})
  for (const f of ouvintes) f('atividade', l)
}

export const hoje = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const gastoHoje = () => estado.execucoes.filter((x) => hoje(new Date(x.em)) === hoje()).reduce((s, x) => s + x.custo, 0)

/* ---------- Cartões e pendências ---------- */

export const cartao = (id) => estado.cartoes.find((c) => c.id === id)

/* ---------- Prioridade e complexidade ---------- */

export const PRIORIDADES = ['alta', 'media', 'baixa']
export const COMPLEXIDADES = ['baixa', 'media', 'alta']
const PESO = { alta: 3, media: 2, baixa: 1 }

/** Complexidade estimada pelo tamanho da story ou, antes dela, pela facilidade que o analista deu. */
function estimarComplexidade(c) {
  const s = c.story
  if (s?.complexidade) return s.complexidade
  if (s) return s.tarefas.length >= 4 || s.risco === 'alto' ? 'alta' : s.tarefas.length <= 2 && s.risco === 'baixo' ? 'baixa' : 'media'
  const f = c.analise?.notas?.facilidade
  return f ? (f >= 4 ? 'baixa' : f === 3 ? 'media' : 'alta') : null
}

/** Preenche o que falta. O que você escolheu no painel nunca é trocado pelos agentes. */
export function classificar(c) {
  if (!c.prioridadeManual) c.prioridade = c.story?.prioridade || c.prioridade || (c.pontos == null ? 'media' : c.pontos >= 75 ? 'alta' : c.pontos >= 60 ? 'media' : 'baixa')
  if (!c.complexidadeManual) c.complexidade = estimarComplexidade(c) || c.complexidade || null
}

/** Ordem da fila: o que você mandou iniciar, depois prioridade, depois o mais antigo. */
export const ordemFila = (a, b) => (b.furarFila ? 1 : 0) - (a.furarFila ? 1 : 0) || (PESO[b.prioridade] || 2) - (PESO[a.prioridade] || 2) || a.criadoEm - b.criadoEm

export function novoCartao(dados) {
  const c = {
    id: `H-${String(++estado.seq).padStart(3, '0')}`,
    titulo: 'Sem título', resumo: '', origem: 'voce', etapa: 'ideia', analise: null, story: null,
    agendadoPara: null, rodando: null, bloqueio: null, sessaoDev: null, recados: [], liberados: [],
    bugs: [], evidencias: [], custo: 0, tokens: 0, testes: { rodadas: 0, primeira: null }, rodadasValidacao: 0,
    publicacao: null, criadoEm: Date.now(), historico: [],
    ...dados,
  }
  classificar(c)
  estado.cartoes.push(c)
  mover(c, c.etapa, 'Criado')
  return c
}

export function mover(c, etapa, nota = '') {
  c.etapa = etapa
  c.historico.push({ em: Date.now(), etapa, nota })
  salvar()
}

export function pedir(c, tipo, titulo, texto, opcoes, extra = {}) {
  const p = { id: `P-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, cartaoId: c?.id || null, tipo, titulo, texto, opcoes, status: 'aberta', em: Date.now(), ...extra }
  estado.pendencias.push(p)
  if (c) c.bloqueio = p.id
  registrar('esteira', `Precisa de você: ${titulo}`, c?.id)
  salvar()
  return p
}

// Nada fica "rodando" depois de o servidor cair: o cartão volta para a fila na mesma etapa.
for (const c of estado.cartoes) {
  c.rodando = null
  classificar(c)
}
