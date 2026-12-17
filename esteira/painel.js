// Painel da esteira. Tudo é montado com createElement: textos que vieram da internet nunca viram HTML.
const $ = (s) => document.querySelector(s)
function h(tag, props = {}, ...filhos) {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(props || {})) {
    if (v === null || v === undefined || v === false) continue
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v)
    else if (k === 'estilo') Object.assign(e.style, v)
    else if (k in e && !k.includes('-') && k !== 'list') e[k] = v
    else e.setAttribute(k, v === true ? '' : v)
  }
  e.append(...filhos.flat(Infinity).filter((f) => f !== null && f !== undefined && f !== false && f !== ''))
  return e
}

const RAIAS = [
  ['ideia', 'Ideias', ['ideia']],
  ['refinamento', 'Em refinamento', ['refinamento']],
  ['refinado', 'Refinado', ['refinado']],
  ['pronto', 'Pronto para desenvolvimento', ['pronto']],
  ['desenvolvimento', 'Desenvolvimento', ['desenvolvimento']],
  ['teste', 'Em teste', ['teste', 'validacao']],
  ['publicacao', 'Publicação', ['publicacao']],
  ['no-ar', 'No ar', ['no-ar']],
]
const NOME_ETAPA = { ...Object.fromEntries(RAIAS.map((r) => [r[0], r[1]])), teste: 'Em teste (QA)', validacao: 'Em teste (validador)', descartada: 'Descartada' }
const AGENTE = { analista: 'Analista', po: 'PO', dev: 'Dev e QA', qa: 'QA', validador: 'Validador', ti: 'TI', esteira: 'Esteira' }
const ABAS = [['quadro', 'Quadro'], ['equipe', 'Equipe'], ['pendencias', 'Pendências'], ['metricas', 'Métricas'], ['ajustes', 'Agenda e ajustes'], ['atividade', 'Atividade']]
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']
const PRIO = { alta: 'Alta', media: 'Média', baixa: 'Baixa' }
const COMPLEX = { baixa: 'Simples', media: 'Média', alta: 'Complexa' }
const PESO = { alta: 3, media: 2, baixa: 1 }
// Mesma ordem que o servidor usa para escolher o próximo cartão.
const ordemFila = (a, b) => (b.furarFila ? 1 : 0) - (a.furarFila ? 1 : 0) || (PESO[b.prioridade] || 2) - (PESO[a.prioridade] || 2) || a.criadoEm - b.criadoEm
const ATIVAS = ['refinamento', 'refinado', 'pronto', 'desenvolvimento', 'teste', 'validacao', 'publicacao']
const mesmoDia = (a, b = Date.now()) => new Date(a).toDateString() === new Date(b).toDateString()
function duracao(ms) {
  const m = ms / 60e3
  if (m < 1) return 'menos de 1 min'
  if (m < 60) return `${Math.round(m)} min`
  if (m < 48 * 60) return `${(m / 60).toFixed(1).replace('.', ',')} h`
  return `${Math.round(m / 1440)} dias`
}

let S = null
let log = []
let aba = 'quadro'
let aberto = null
let verDescartadas = false
const rascunho = {}
let graficosAbertos = new Set(JSON.parse(localStorage.getItem('esteira-graficos') || '["etapas","prioridade"]'))
// Os gráficos de custo abrem sozinhos na primeira vez que aparecem.
if (!localStorage.getItem('esteira-graficos-custo')) {
  graficosAbertos.add('custo-projeto').add('custo-dia')
  localStorage.setItem('esteira-graficos-custo', '1')
  localStorage.setItem('esteira-graficos', JSON.stringify([...graficosAbertos]))
}

const med = (c) => S.medicoes?.[c.id] || { agentes: {}, agentesMs: 0, esperaMs: 0, totalMs: 0, entregaMs: null, tiMs: null, execucoes: 0, falhas: 0, tokens: 0 }
const msHoje = (a) => S.execucoes.filter((e) => (!a || e.agente === a) && mesmoDia(e.em)).reduce((s, e) => s + e.seg * 1000, 0)
const ms = (v) => (v ? duracao(v) : '0 min')
/** Custo equivalente na API (o plano não cobra por isso; é o que a trava do dia conta). */
const usd = (v) => `US$ ${(v || 0).toFixed(2).replace('.', ',')}`
const custoDe = (filtro) => S.execucoes.filter(filtro).reduce((s, e) => s + (e.custo || 0), 0)
const custoCartao = (c) => custoDe((e) => e.cartaoId === c.id)
const custoHoje = () => S.gastoHoje ?? custoDe((e) => mesmoDia(e.em))
/** Complexidade medida no que foi feito: tamanho do código, correções e bugs. */
function medida(c) {
  const m = c.medida
  if (!m) return null
  const correcoes = Math.max(0, c.testes.rodadas - 1) + c.rodadasValidacao
  const bugs = c.bugs.filter((b) => b.gravidade === 'bloqueante').length
  const pontos = (m.mais + m.menos) / 150 + m.arquivos / 2 + correcoes + bugs
  return { ...m, correcoes, bugs, pontos: Math.round(pontos * 10) / 10, nivel: pontos < 4 ? 'baixa' : pontos < 9 ? 'media' : 'alta' }
}
const complexidadeDe = (c) => medida(c)?.nivel || c.complexidade
const quando = (t) => new Date(t).toLocaleString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
const horaDe = (t) => new Date(t).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const linkSeguro = (u) => (/^https?:\/\//i.test(u) ? u : null)

let relogioAviso
function avisar(texto) {
  // Popover: aparece por cima até das janelas abertas.
  const a = $('#aviso')
  a.textContent = texto
  if (a.matches(':popover-open')) a.hidePopover()
  a.showPopover()
  clearTimeout(relogioAviso)
  relogioAviso = setTimeout(() => a.hidePopover(), 6000)
}
async function mandar(comando, dados = {}, ok = '') {
  try {
    const r = await fetch(`/api/${comando}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) })
    const j = await r.json()
    if (!r.ok) throw new Error(j.erro)
    if (ok) avisar(ok)
    return true
  } catch (e) {
    avisar(e instanceof TypeError ? 'O servidor da esteira não respondeu. Ele está ligado?' : e.message)
    return false
  }
}

/** Campo que guarda o que você digitou mesmo quando a tela se atualiza sozinha. */
const campo = (chave, tag, props) => h(tag, { ...props, 'data-k': chave, value: rascunho[chave] ?? props.value ?? '', oninput: (e) => (rascunho[chave] = e.target.value) })
const limpar = (prefixo) => Object.keys(rascunho).forEach((k) => k.startsWith(prefixo) && delete rascunho[k])

function trocar(alvo, ...conteudo) {
  const ativo = document.activeElement
  const k = alvo.contains(ativo) ? ativo.dataset.k : null
  const sel = k && 'selectionStart' in ativo ? [ativo.selectionStart, ativo.selectionEnd] : null
  const rolagem = [alvo.scrollTop, alvo.querySelector('.quadro')?.scrollLeft || 0]
  alvo.replaceChildren(...conteudo.flat().filter(Boolean))
  alvo.scrollTop = rolagem[0]
  const q = alvo.querySelector('.quadro')
  if (q) q.scrollLeft = rolagem[1]
  if (k) {
    const novo = alvo.querySelector(`[data-k="${CSS.escape(k)}"]`)
    novo?.focus({ preventScroll: true })
    if (novo && sel && sel[0] !== null) try { novo.setSelectionRange(...sel) } catch {}
  }
}

/* ---------- Topo ---------- */

function pintarTopo() {
  const { pensar, fazer } = S.filas
  const partes = []
  if (S.config.pausado) partes.push('Pausada')
  else if (!S.naJanela) partes.push(`Fora do horário de trabalho (volta às ${S.config.janela.de})`)
  if (pensar) partes.push(pensar === 'analista' ? 'Analista pesquisando' : `PO refinando ${pensar}`)
  if (fazer) partes.push(`Trabalhando em ${fazer}`)
  if (!partes.length) partes.push(S.config.agenda.ativa && S.config.agenda.proxima ? `Livre. Próxima busca: ${quando(S.config.agenda.proxima)}` : 'Livre. Busca automática desligada')
  partes.push(`hoje: ${ms(msHoje())} de agentes`)
  partes.push(S.limiteAtingido ? `Trava do dia atingida: ${usd(custoHoje())} de ${usd(S.config.limites.porDia)}` : `custo ${usd(custoHoje())} de ${usd(S.config.limites.porDia)} da trava`)
  $('#estado').textContent = partes.join(' · ')
  trocar($('#acoes'),
    h('button', { className: 'forte', onclick: janelaIdeia }, 'Nova ideia'),
    pensar === 'analista'
      ? h('button', { onclick: () => mandar('pararBusca', {}, 'Parando a busca') }, 'Parar busca')
      : h('button', { disabled: Boolean(pensar) || S.config.pausado, onclick: janelaBusca }, 'Buscar ideias'),
    h('button', { onclick: () => mandar('pausar', { sim: !S.config.pausado }) }, S.config.pausado ? 'Ligar esteira' : 'Pausar tudo'))
  trocar($('#abas'), ABAS.map(([id, nome]) =>
    h('button', { role: 'tab', 'aria-selected': String(aba === id), onclick: () => { aba = id; pintar(true) } }, id === 'pendencias' && S.pendencias.length ? `${nome} (${S.pendencias.length})` : nome)))
  document.title = S.pendencias.length ? `(${S.pendencias.length}) Esteira · soudev` : 'Esteira · soudev'
}

/* ---------- Quadro ---------- */

function selos(c) {
  const r = []
  if (c.prioridade && !['no-ar', 'descartada'].includes(c.etapa)) r.push(h('span', { className: `selo prio-${c.prioridade}` }, `Prioridade ${PRIO[c.prioridade].toLowerCase()}`))
  if (c.bloqueio) r.push(h('span', { className: 'selo atencao' }, 'Precisa de você'))
  if (c.rodando) r.push(h('span', { className: 'selo' }, 'Trabalhando'))
  if (c.pausadoPorVoce) r.push(h('span', { className: 'selo' }, 'Parado'))
  if (c.agendadoPara) r.push(h('span', { className: 'selo' }, `Agendado: ${quando(c.agendadoPara)}`))
  if (c.etapa === 'validacao') r.push(h('span', { className: 'selo' }, 'Validador'))
  if (c.story?.risco === 'alto' && c.etapa !== 'no-ar') r.push(h('span', { className: 'selo ruim' }, 'Risco alto'))
  if (c.publicacao?.conferido) r.push(h('span', { className: 'selo bom' }, `v${c.publicacao.versao} conferida`))
  return r
}

function cartaoDoQuadro(c) {
  const ultimo = c.rodando ? log.findLast((l) => l.cartaoId === c.id) : null
  return h('button', { className: `cartao borda-${c.etapa === 'no-ar' ? 'fim' : c.prioridade || 'media'}`, 'data-k': `c-${c.id}`, onclick: () => abrirCartao(c.id) },
    h('b', {}, c.story?.nome || c.titulo),
    ultimo && h('div', { className: 'agora' }, `${AGENTE[ultimo.quem] || ultimo.quem}: ${ultimo.texto.slice(0, 90)}`),
    h('div', { className: 'pe' }, selos(c), h('span', { className: 'mini suave' }, [c.id, complexidadeDe(c) ? `${COMPLEX[complexidadeDe(c)].toLowerCase()}${medida(c) ? ' (medida)' : ''}` : '', c.pontos && c.etapa === 'ideia' ? `nota ${c.pontos}` : '', med(c).agentesMs ? `${duracao(med(c).agentesMs)} de agente` : '', custoCartao(c) ? usd(custoCartao(c)) : ''].filter(Boolean).join(' · '))))
}

function telaQuadro() {
  const fora = S.cartoes.filter((c) => c.etapa === 'descartada')
  return [
    faixaEquipe(),
    h('div', { className: 'quadro' }, RAIAS.map(([id, nome, etapas]) => {
      const cs = S.cartoes.filter((c) => etapas.includes(c.etapa))
      if (id === 'no-ar') cs.reverse()
      else cs.sort((a, b) => ordemFila(a, b) || (b.pontos ?? 101) - (a.pontos ?? 101))
      return h('section', { className: 'raia', 'aria-label': nome }, h('h2', {}, nome, h('span', { className: 'suave' }, String(cs.length))), cs.map(cartaoDoQuadro),
        id === 'ideia' && !cs.length && h('p', { className: 'mini suave' }, 'Escreva uma ideia ou peça para o analista buscar.'))
    })),
    fora.length > 0 && h('div', {}, h('button', { className: 'texto', onclick: () => { verDescartadas = !verDescartadas; pintar() } }, `${verDescartadas ? 'Esconder' : 'Ver'} descartadas (${fora.length})`),
      verDescartadas && h('div', { className: 'grade' }, fora.map(cartaoDoQuadro))),
    graficos(),
  ]
}

/* ---------- Pendências ---------- */

function blocoPendencia(p, noCartao = false) {
  const c = S.cartoes.find((x) => x.id === p.cartaoId)
  const k = `p-${p.id}`
  const escolha = rascunho[`${k}-op`] ?? ''
  const enviar = async (ev) => {
    ev.preventDefault()
    if (!rascunho[`${k}-op`]) return avisar('Escolha uma opção antes de enviar.')
    const respostas = (p.perguntas || []).map((_, i) => rascunho[`${k}-q${i}`] || '')
    if (await mandar('responder', { id: p.id, opcao: rascunho[`${k}-op`], texto: rascunho[`${k}-texto`] || '', respostas }, 'Resposta enviada')) limpar(k)
  }
  return h('form', { className: noCartao ? 'pilha' : 'bloco pilha', onsubmit: enviar },
    h('div', {}, h('h3', { estilo: { fontSize: '16px' } }, p.titulo), h('div', { className: 'mini suave' }, `${c ? `${c.id} · ` : ''}${quando(p.em)}`)),
    h('p', { className: 'pre' }, p.texto),
    !noCartao && c && h('div', {}, h('button', { type: 'button', className: 'texto', onclick: () => abrirCartao(c.id) }, p.tipo === 'publicar' ? 'Ver evidências e parecer' : 'Ver o cartão completo')),
    (p.perguntas || []).map((q, i) => h('label', { className: 'campo' }, q, campo(`${k}-q${i}`, 'textarea', { placeholder: 'Se deixar vazio, o agente decide pelo caminho mais seguro' }))),
    h('div', { className: 'linha', role: 'radiogroup', 'aria-label': 'Sua decisão' }, p.opcoes.map((o) =>
      h('label', { className: 'marca' }, h('input', { type: 'radio', name: `${k}${noCartao ? '-c' : ''}`, checked: escolha === o, 'data-k': `${k}-${o}`, onchange: () => (rascunho[`${k}-op`] = o) }), o))),
    p.tipo !== 'aviso' && h('label', { className: 'campo' }, 'Comentário', campo(`${k}-texto`, 'textarea', { placeholder: 'Opcional. Obrigatório ao pedir ajuste ou dar orientação' })),
    h('div', {}, h('button', { className: 'forte' }, 'Enviar')))
}

function telaPendencias() {
  return h('div', { className: 'estreito' },
    S.pendencias.length ? S.pendencias.map((p) => blocoPendencia(p)) : h('p', { className: 'vazio' }, 'Nada esperando por você.'),
    S.respondidas.length > 0 && h('details', {}, h('summary', {}, 'Últimas respostas'),
      h('ul', {}, [...S.respondidas].reverse().map((p) => h('li', {}, `${quando(p.resposta.em)}: ${p.titulo} → ${p.resposta.opcao}${p.resposta.texto ? ` (${p.resposta.texto})` : ''}`)))))
}

/* ---------- Métricas ---------- */

function telaMetricas() {
  const noAr = S.cartoes.filter((c) => c.etapa === 'no-ar')
  const testados = S.cartoes.filter((c) => c.testes.primeira !== null)
  const deUmaVez = testados.filter((c) => c.testes.primeira).length
  const horas = (c) => {
    const ini = c.historico.find((x) => x.etapa === 'desenvolvimento')?.em
    const fim = c.historico.findLast((x) => x.etapa === 'no-ar')?.em
    return ini && fim ? (fim - ini) / 3600e3 : null
  }
  const media = (l) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : null)
  const tempo = media(noAr.map(horas).filter((x) => x !== null))
  const agenteMedio = media(noAr.map((c) => med(c).agentesMs).filter(Boolean))
  const esperaMedia = media(noAr.map((c) => med(c).esperaMs))
  const linhasMedias = media(noAr.map((c) => c.medida && c.medida.mais + c.medida.menos).filter((x) => x != null))
  const bugs = S.cartoes.flatMap((c) => c.bugs).filter((b) => b.gravidade === 'bloqueante').length
  const semana = Date.now() - 7 * 864e5
  const num = (rotulo, valor, nota) => h('div', { className: 'bloco numero' }, h('span', { className: 'suave' }, rotulo), h('strong', {}, valor), nota && h('span', { className: 'mini suave' }, nota))

  return h('div', {},
    h('div', { className: 'grade' },
      num('No ar pela esteira', String(noAr.length), `${noAr.filter((c) => c.publicacao?.em > semana).length} nos últimos 7 dias`),
      num('Tempo até publicar', tempo === null ? 'sem dados' : tempo < 1 ? `${Math.round(tempo * 60)} min` : `${tempo.toFixed(1).replace('.', ',')} h`, 'média, do início do código ao ar'),
      num('Trabalho de agente por projeto', agenteMedio === null ? 'sem dados' : duracao(agenteMedio), 'média dos que estão no ar'),
      num('Custo por projeto', (() => { const l = noAr.map(custoCartao).filter(Boolean); return l.length ? usd(media(l)) : 'sem dados' })(), 'média dos que estão no ar'),
      num('Esperando você por projeto', esperaMedia === null ? 'sem dados' : ms(esperaMedia), 'média, somando todas as decisões'),
      num('Linhas alteradas por projeto', linhasMedias === null ? 'sem dados' : String(Math.round(linhasMedias)), 'média, sem contar testes'),
      num('Passou no primeiro teste', testados.length ? `${deUmaVez} de ${testados.length}` : 'sem dados'),
      num('Bugs pegos pelo validador', String(bugs), 'antes de ir ao ar')),
    h('section', { className: 'bloco rolagem' }, h('h2', {}, 'Por agente'),
      h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Agente'), ['Execuções', 'Falhas', 'Tokens novos', 'Do cache', 'Tempo médio', 'Tempo total', 'Custo'].map((t) => h('th', { className: 'n' }, t)))),
        h('tbody', {}, ['analista', 'po', 'dev', 'validador'].map((a) => {
          const x = S.execucoes.filter((e) => e.agente === a)
          const soma = (k) => x.reduce((s, e) => s + (e[k] || 0), 0)
          return h('tr', {}, h('td', {}, AGENTE[a]), [x.length, x.filter((e) => !e.ok).length, soma('tokens').toLocaleString('pt-BR'), soma('cache').toLocaleString('pt-BR'), x.length ? duracao((soma('seg') / x.length) * 1000) : '–', ms(soma('seg') * 1000), usd(soma('custo'))].map((v) => h('td', { className: 'n' }, String(v))))
        }))),
      h('p', { className: 'mini suave' }, 'A TI não aparece porque é código comum: build, testes e publicação não gastam tokens. Custo é o equivalente na API que o Claude informa; no seu plano ele só consome a cota.')),
    graficos())
}

/* ---------- Agenda e ajustes ---------- */

function telaAjustes() {
  const c = structuredClone(S.config)
  const marca = (o, k, texto, nota) => h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: o[k], onchange: (e) => (o[k] = e.target.checked) }), h('span', {}, texto, nota && h('div', { className: 'mini suave' }, nota)))
  const entrada = (o, k, texto, props) => h('label', { className: 'campo' }, texto, h('input', { ...props, value: o[k], oninput: (e) => (o[k] = e.target.value) }))
  const num = (k, texto, min, max, step = 1) => entrada(c.limites, k, texto, { type: 'number', min, max, step })
  const modelo = { haiku: 'Haiku (mais barato)', sonnet: 'Sonnet (equilibrado)', opus: 'Opus (mais capaz)' }
  return h('form', { className: 'estreito', onsubmit: (e) => { e.preventDefault(); mandar('config', { config: c }, 'Ajustes salvos') } },
    h('section', { className: 'bloco pilha' }, h('h2', {}, 'Busca automática de ideias'),
      marca(c.agenda, 'ativa', 'Ligar a busca automática', 'Funciona enquanto a esteira estiver aberta neste computador. Se estava desligada na hora marcada, busca assim que abrir.'),
      h('div', { className: 'grade' },
        h('label', { className: 'campo' }, 'Frequência', h('select', { onchange: (e) => (c.agenda.modo = e.target.value) }, h('option', { value: 'dias', selected: c.agenda.modo === 'dias' }, 'Em dias da semana'), h('option', { value: 'horas', selected: c.agenda.modo === 'horas' }, 'A cada tantas horas'))),
        entrada(c.agenda, 'hora', 'Horário (dias da semana)', { type: 'time', required: true }),
        entrada(c.agenda, 'aCadaHoras', 'Intervalo em horas', { type: 'number', min: 1, max: 720 })),
      h('div', { className: 'linha', role: 'group', 'aria-label': 'Dias da busca' }, DIAS.map((d, i) => h('label', { className: 'marca' }, h('input', { type: 'checkbox', checked: c.agenda.dias.includes(i), onchange: (e) => (c.agenda.dias = e.target.checked ? [...c.agenda.dias, i] : c.agenda.dias.filter((x) => x !== i)) }), d))),
      entrada(c.agenda, 'foco', 'Foco das buscas', { type: 'text', maxLength: 400, placeholder: 'Opcional. Ex.: ferramentas para pequenos negócios' })),
    h('section', { className: 'bloco pilha' }, h('h2', {}, 'Horário de trabalho dos agentes'),
      marca(c.janela, 'ativa', 'Só começar trabalho dentro do horário', 'O que já começou termina.'),
      h('div', { className: 'grade' }, entrada(c.janela, 'de', 'Das', { type: 'time', required: true }), entrada(c.janela, 'ate', 'Até', { type: 'time', required: true }))),
    h('section', { className: 'bloco pilha' }, h('h2', {}, 'O que anda sozinho'),
      marca(c.automacao, 'refinarMelhor', 'Mandar a melhor ideia de cada busca para o PO'),
      marca(c.automacao, 'desenvolverPronto', 'Desenvolver o que estiver pronto', 'Desligado, você clica em Iniciar em cada cartão.'),
      marca(c.automacao, 'publicarBaixoRisco', 'Publicar sem perguntar quando o risco é baixo', 'Só vale se testes e validador aprovaram e nenhum arquivo sensível mudou. Risco médio ou alto sempre pergunta.')),
    h('section', { className: 'bloco pilha' }, h('h2', {}, 'Limites'),
      h('div', { className: 'grade' },
        num('porDia', 'Trava de segurança por dia (uso da cota, em US$ da API)', 0.5, 500, 0.5), num('porEtapa', 'Trava de segurança por etapa', 0.2, 100, 0.1), num('ideiasPorBusca', 'Ideias por busca', 1, 8),
        num('tentativas', 'Tentativas de correção', 1, 6), num('rodadasValidacao', 'Rodadas do validador', 1, 5), num('paralelos', 'Agentes em paralelo', 1, 3))),
    h('section', { className: 'bloco pilha' }, h('h2', {}, 'Agentes'),
      Object.keys(c.agentes).map((a) => h('div', { className: 'pilha' }, h('h3', {}, AGENTE[a]),
        h('label', { className: 'campo' }, 'Modelo', h('select', { onchange: (e) => (c.agentes[a].modelo = e.target.value) }, Object.entries(modelo).map(([v, t]) => h('option', { value: v, selected: c.agentes[a].modelo === v }, t)))),
        h('label', { className: 'campo' }, 'Instruções extras', h('textarea', { maxLength: 2000, value: c.agentes[a].instrucoes, oninput: (e) => (c.agentes[a].instrucoes = e.target.value) }))))),
    h('button', { className: 'forte' }, 'Salvar ajustes'))
}

const linhasLog = (ls) => h('ul', { className: 'log' }, ls.map((l) => h('li', {}, h('span', { className: 'suave' }, horaDe(l.em)), h('span', {}, AGENTE[l.quem] || l.quem), h('span', {}, l.cartaoId ? `${l.cartaoId}: ${l.texto}` : l.texto))))
const telaAtividade = () => h('div', { className: 'bloco' }, log.length ? linhasLog([...log].reverse()) : h('p', { className: 'vazio' }, 'Nenhuma atividade desde que o painel ligou.'))

/* ---------- Janelas ---------- */

const cabecalho = (titulo, sub) => h('div', { className: 'cab' }, h('div', {}, h('h2', {}, titulo), sub && h('div', { className: 'mini suave' }, sub)), h('button', { onclick: () => $('#janela').close() }, 'Fechar'))
function abrirJanela(...conteudo) {
  trocar($('#janela'), ...conteudo)
  if (!$('#janela').open) $('#janela').showModal()
}
$('#janela').addEventListener('close', () => (aberto = null))

function janelaIdeia() {
  aberto = null
  const enviar = (refinar) => async () => {
    if (await mandar('ideia', { titulo: rascunho['i-titulo'], resumo: rascunho['i-resumo'], tipo: rascunho['i-tipo'], refinar }, refinar ? 'Ideia enviada ao PO' : 'Ideia guardada')) {
      limpar('i-')
      $('#janela').close()
    }
  }
  const tipo = campo('i-tipo', 'select', {})
  tipo.append(h('option', { value: '' }, 'O PO decide'), ...S.tipos.map((t) => h('option', { value: t }, t)))
  tipo.value = rascunho['i-tipo'] || ''
  abrirJanela(cabecalho('Nova ideia'), h('div', { className: 'corpo' },
    h('label', { className: 'campo' }, 'Título', campo('i-titulo', 'input', { type: 'text', maxLength: 120, placeholder: 'Ex.: Simulador de aluguel ou financiamento' })),
    h('label', { className: 'campo' }, 'O que você imagina', campo('i-resumo', 'textarea', { maxLength: 4000, placeholder: 'Para quem é, o que faz, o que não pode faltar' })),
    h('label', { className: 'campo' }, 'Tipo', tipo),
    h('div', { className: 'linha' }, h('button', { className: 'forte', onclick: enviar(true) }, 'Guardar e iniciar'), h('button', { onclick: enviar(false) }, 'Só guardar'))))
}

function janelaBusca() {
  aberto = null
  abrirJanela(cabecalho('Buscar ideias agora', 'O analista pesquisa o mercado e traz ideias com fontes, monetização e divulgação.'), h('div', { className: 'corpo' },
    h('label', { className: 'campo' }, 'Foco desta busca', campo('b-foco', 'input', { type: 'text', maxLength: 400, placeholder: 'Opcional. Ex.: algo para o Carnaval' })),
    h('div', {}, h('button', { className: 'forte', onclick: async () => { if (await mandar('buscar', { foco: rascunho['b-foco'] }, 'Analista começou')) { limpar('b-'); $('#janela').close() } } }, 'Começar busca'))))
}

const secao = (titulo, ...c) => h('section', {}, h('h3', {}, titulo), ...c)
const lista = (l) => h('ul', {}, l.map((x) => h('li', {}, x)))

function detalheAnalise(a) {
  if (!a?.monetizacao) return null
  const n = a.notas
  return h('details', { open: !S.cartoes.find((c) => c.id === aberto)?.story, 'data-d': 'analise' }, h('summary', {}, 'Análise de negócio e marketing'), h('div', { className: 'corpo', estilo: { padding: '12px 0 0' } },
    secao('Por que agora', h('p', {}, a.porqueAgora)),
    secao('Problema e público', h('p', {}, `${a.problema} ${a.publico}`)),
    secao('Diferencial', h('p', {}, a.diferencial), h('p', {}, a.foraDaCaixa)),
    secao('Como ganhar dinheiro', h('p', {}, `${a.monetizacao.modelo}: ${a.monetizacao.como}`), h('p', {}, `Primeiro passo: ${a.monetizacao.primeiroPasso}`)),
    secao('Notas de 1 a 5', h('p', {}, `Demanda ${n.demanda}, monetização ${n.monetizacao}, inovação ${n.inovacao}, facilidade ${n.facilidade}, encaixe ${n.encaixe}`)),
    a.concorrentes.length > 0 && secao('Concorrentes', lista(a.concorrentes.map((x) => `${x.nome}: ${x.falha}`))),
    secao('Divulgação', h('p', {}, a.marketing.gancho), h('p', { className: 'mini suave' }, `Palavras-chave: ${a.marketing.palavrasChave.join(', ')}. Canais: ${a.marketing.canais.join(', ')}.`),
      h('p', { className: 'pre bloco' }, a.marketing.postLinkedin), h('div', {}, h('button', { onclick: () => navigator.clipboard.writeText(a.marketing.postLinkedin).then(() => avisar('Texto copiado')) }, 'Copiar texto do LinkedIn'))),
    a.riscos.length > 0 && secao('Riscos', lista(a.riscos)),
    secao('Fontes', lista(a.fontes.map((f) => (linkSeguro(f.url) ? h('a', { href: f.url, target: '_blank', rel: 'noreferrer noopener' }, f.titulo) : f.titulo))))))
}

function detalheStory(s) {
  return s && [
    secao('Story', h('p', {}, s.historia), h('p', { className: 'mini suave' }, `${s.tipo} · risco ${s.risco}: ${s.motivoRisco}`), h('p', {}, `Ganho: ${s.ganho}`)),
    secao('Critérios de aceite', lista(s.criterios)),
    secao('Tarefas', h('p', { className: 'mini suave' }, `${s.estrategia === 'paralelo' ? 'Em paralelo' : 'Um agente só'}: ${s.motivoEstrategia}`),
      h('ol', {}, s.tarefas.map((x) => h('li', {}, h('b', {}, x.titulo), x.grupo ? ` (grupo ${x.grupo})` : '', h('div', { className: 'mini suave' }, x.arquivos.join(', ')))))),
    s.foraDoEscopo.length > 0 && secao('Fica para depois', lista(s.foraDoEscopo)),
  ]
}

function pintarCartao() {
  const c = S.cartoes.find((x) => x.id === aberto)
  if (!c) return
  const s = c.story
  const p = S.pendencias.find((x) => x.id === c.bloqueio)
  const podeIniciar = !c.rodando && !c.bloqueio && (c.etapa === 'ideia' || c.agendadoPara || c.pausadoPorVoce || (c.etapa === 'pronto' && !c.furarFila))
  const podeAgendar = !c.rodando && !c.bloqueio && ['ideia', 'refinamento', 'pronto'].includes(c.etapa)
  const abertos = new Map([...$('#janela').querySelectorAll('[data-d]')].map((d) => [d.dataset.d, d.open]))
  abrirJanela(
    cabecalho(s?.nome || c.titulo, `${c.id} · ${NOME_ETAPA[c.etapa]} · ${med(c).agentesMs ? `${duracao(med(c).agentesMs)} de agentes` : 'nenhum agente trabalhou ainda'}`),
    h('div', { className: 'corpo' },
      h('div', { className: 'linha' }, selos(c),
        podeIniciar && h('button', { className: 'forte', onclick: () => mandar('iniciar', { id: c.id }, 'Na frente da fila') }, c.etapa === 'ideia' ? 'Iniciar: mandar para o PO' : 'Iniciar agora'),
        c.rodando && c.rodando !== 'publicacao' && h('button', { onclick: () => mandar('parar', { id: c.id }, 'Parando') }, 'Parar'),
        c.publicacao && linkSeguro(c.publicacao.url) && h('a', { href: c.publicacao.url, target: '_blank', rel: 'noreferrer noopener' }, 'Abrir no site'),
        c.etapa === 'descartada' && !c.publicacao && h('button', { onclick: () => mandar('recuperar', { id: c.id }, 'Voltou para Ideias') }, 'Trazer de volta')),
      p && h('div', { className: 'bloco', estilo: { margin: 0 } }, blocoPendencia(p, true)),
      !['no-ar', 'descartada'].includes(c.etapa) && classificacao(c),
      c.resumo && h('p', { className: 'pre' }, c.resumo),
      podeAgendar && secao('Agendar', h('div', { className: 'linha' },
        h('div', {}, campo(`a-${c.id}`, 'input', { type: 'datetime-local', 'aria-label': 'Data e hora para começar' })),
        h('button', { onclick: () => (rascunho[`a-${c.id}`] ? mandar('agendar', { id: c.id, quando: rascunho[`a-${c.id}`] }, 'Agendado') : avisar('Escolha a data e a hora.')) }, 'Agendar início'),
        c.agendadoPara && h('button', { onclick: () => mandar('agendar', { id: c.id, quando: null }, 'Agendamento cancelado') }, 'Cancelar agendamento'))),
      detalheStory(s),
      s && secao('Cenários de teste e evidências', s.cenarios.map((x) => {
        const ev = c.evidencias.filter((e) => e.cenario === x.id)
        return h('div', { className: 'pilha' }, h('p', {}, h('b', {}, `${x.id} · ${x.titulo} `), ev.length ? h('span', { className: 'selo bom' }, 'Aprovado com evidência') : h('span', { className: 'selo' }, 'Ainda sem evidência')),
          h('p', { className: 'mini suave' }, `${x.passos.join(' → ')}. Esperado: ${x.esperado}`),
          h('div', { className: 'fotos' }, ev.map((e) => {
            const url = `/evidencia/${c.id}/${e.img}?v=${e.em || 0}`
            return h('figure', {}, h('a', { href: url, target: '_blank' }, h('img', { src: url, alt: e.titulo, loading: 'lazy' })), h('figcaption', {}, e.detalhe || e.titulo))
          })))
      })),
      medicoesDoCartao(c),
      c.parecer && secao('Parecer do validador', h('p', {}, `Nota ${c.parecer.nota} de 10. ${c.parecer.texto}`)),
      c.bugs.length > 0 && secao('Bugs', h('ul', {}, c.bugs.map((b) => h('li', {}, h('span', { className: `selo ${b.status === 'corrigido' ? 'bom' : b.gravidade === 'bloqueante' ? 'ruim' : ''}` }, b.status === 'corrigido' ? 'Corrigido' : b.gravidade === 'bloqueante' ? 'Bloqueante' : 'Leve'), ` ${b.titulo}: ${b.detalhe}`)))),
      detalheAnalise(c.analise),
      h('details', { 'data-d': 'historico' }, h('summary', {}, 'Histórico'), h('ul', {}, c.historico.map((x) => h('li', {}, `${quando(x.em)} · ${NOME_ETAPA[x.etapa]}${x.nota ? `: ${x.nota}` : ''}`)))),
      h('details', { 'data-d': 'log' }, h('summary', {}, 'O que os agentes fizeram'), linhasLog(log.filter((l) => l.cartaoId === c.id).reverse())),
      !c.rodando && !['descartada', 'no-ar'].includes(c.etapa) && !c.publicacao && h('div', {}, h('button', { className: 'perigo', onclick: () => { if (confirm(`Descartar "${s?.nome || c.titulo}"? O código feito até aqui é apagado.`)) mandar('descartar', { id: c.id }, 'Descartado') } }, 'Descartar cartão'))))
  for (const d of $('#janela').querySelectorAll('[data-d]')) if (abertos.has(d.dataset.d)) d.open = abertos.get(d.dataset.d)
}
function abrirCartao(id) {
  aberto = id
  $('#janela').replaceChildren()
  pintarCartao()
}

function classificacao(c) {
  const grupo = (campoNome, titulo, valores, atual, manual) => h('div', { className: 'pilha', estilo: { gap: '4px' } },
    h('span', { className: 'mini' }, h('b', {}, titulo), ' ', h('span', { className: 'suave' }, manual ? '(escolhida por você)' : c.story ? '(sugerida pelo PO)' : '(estimada pela análise)')),
    h('div', { className: 'segmentos', role: 'radiogroup', 'aria-label': titulo }, Object.entries(valores).map(([v, nome]) =>
      h('button', { type: 'button', role: 'radio', 'aria-checked': String(atual === v), onclick: () => atual !== v && mandar('classificar', { id: c.id, [campoNome]: v }, `${titulo}: ${nome.toLowerCase()}`) }, nome))))
  const pos = filaDev().findIndex((x) => x.id === c.id)
  return h('div', { className: 'linha', estilo: { gap: '18px', alignItems: 'flex-end' } },
    grupo('prioridade', 'Prioridade', PRIO, c.prioridade, c.prioridadeManual),
    grupo('complexidade', 'Complexidade estimada', COMPLEX, c.complexidade, c.complexidadeManual),
    medida(c) && h('span', { className: 'mini' }, h('b', {}, 'Medida: '), `${COMPLEX[medida(c).nivel].toLowerCase()} (${medida(c).pontos} pontos)`),
    pos >= 0 && h('span', { className: 'mini suave' }, pos === 0 ? 'É o próximo do dev.' : `É o ${pos + 1}º na fila do dev.`),
    c.story?.motivoPrioridade && h('p', { className: 'mini suave', estilo: { flexBasis: '100%' } }, `PO: ${c.story.motivoPrioridade}`))
}

function medicoesDoCartao(c) {
  const m = med(c)
  const x = medida(c)
  if (!m.execucoes && !x) return null
  const item = (rotulo, valor, nota) => h('div', { className: 'bloco numero', estilo: { margin: 0, padding: '10px 12px' } }, h('span', { className: 'mini suave' }, rotulo), h('strong', { estilo: { fontSize: '20px' } }, valor), nota && h('span', { className: 'mini suave' }, nota))
  const fim = ['no-ar', 'descartada'].includes(c.etapa)
  return secao('Medições',
    h('h3', { className: 'mini suave' }, 'Tempo'),
    h('div', { className: 'grade' },
      item(fim ? 'Do começo ao fim' : 'Desde que foi criado', duracao(m.totalMs)),
      m.entregaMs !== null && item(fim ? 'Do início do código ao ar' : 'Desde o início do código', duracao(m.entregaMs)),
      item('Agentes trabalhando', ms(m.agentesMs), Object.entries(m.agentes).map(([a, v]) => `${AGENTE[a]} ${ms(v)}`).join(' · ')),
      item('Build, testes e publicação', m.tiMs === null ? 'sem medição' : ms(m.tiMs), m.tiMs === null ? 'rodou antes desta medição existir' : ''),
      item('Esperando você', ms(m.esperaMs), 'soma das decisões pedidas')),
    h('h3', { className: 'mini suave' }, 'Custo'),
    h('div', { className: 'grade' },
      item('Custo total', usd(custoCartao(c)), 'equivalente na API; o plano não cobra à parte'),
      ...['po', 'dev', 'validador'].map((a) => custoDe((e) => e.cartaoId === c.id && e.agente === a) > 0 && item(AGENTE[a], usd(custoDe((e) => e.cartaoId === c.id && e.agente === a)), `${S.execucoes.filter((e) => e.cartaoId === c.id && e.agente === a).length} execuções`))),
    h('h3', { className: 'mini suave' }, 'Complexidade'),
    h('div', { className: 'grade' },
      item('Estimada', c.complexidade ? COMPLEX[c.complexidade] : '–', c.complexidadeManual ? 'por você' : c.story ? 'pelo PO' : 'pela análise'),
      item('Medida', x ? COMPLEX[x.nivel] : 'ainda sem código', x ? `${String(x.pontos).replace('.', ',')} pontos` : ''),
      x && item('Código alterado', `${x.arquivos} arquivos`, `+${x.mais} −${x.menos} linhas`),
      x && item('Testes escritos', `${x.linhasTeste} linhas`, `${x.arquivosTeste} arquivo(s)`),
      item('Correções', String(x ? x.correcoes : Math.max(0, c.testes.rodadas - 1) + c.rodadasValidacao), `${c.testes.rodadas} rodadas de teste, ${c.bugs.filter((b) => b.gravidade === 'bloqueante').length} bugs bloqueantes`),
      item('Execuções de agente', String(m.execucoes), `${m.falhas} falhas · ${m.tokens.toLocaleString('pt-BR')} tokens`)))
}

/* ---------- Equipe ---------- */

const livre = (c) => !c.rodando && !c.bloqueio && !c.pausadoPorVoce && !c.agendadoPara
/** O que o dev pega, na ordem do servidor: termina o que já começou antes de começar algo novo. */
function filaDev() {
  const etapas = ['publicacao', 'validacao', 'teste', 'desenvolvimento']
  const emCurso = etapas.flatMap((e) => S.cartoes.filter((c) => c.etapa === e && livre(c)).sort(ordemFila))
  const prontos = S.cartoes.filter((c) => c.etapa === 'pronto' && livre(c) && (c.furarFila || S.config.automacao.desenvolverPronto)).sort(ordemFila)
  return [...emCurso, ...prontos]
}

function faseDoDev(c) {
  if (c.etapa === 'desenvolvimento') return 'Programando'
  if (c.etapa === 'teste') return c.qaEscrito ? `Corrigindo o que o teste pegou (rodada ${c.testes.rodadas} de ${S.config.limites.tentativas})` : 'Escrevendo os testes (QA)'
  if (c.etapa === 'validacao') return `Corrigindo bugs do validador (rodada ${c.rodadasValidacao})`
  if (c.etapa === 'publicacao') return 'Resolvendo conflito com a main'
  return 'Trabalhando'
}

function equipe() {
  const vivos = S.agentes || []
  const achar = (id) => S.cartoes.find((c) => c.id === id)
  const nome = (c) => (c ? `${c.id} · ${c.story?.nome || c.titulo}` : '')
  const desde = (ms) => `há ${duracao(Date.now() - ms)}`
  const esperando = (etapas) => S.cartoes.filter((c) => etapas.includes(c.etapa) && c.bloqueio)
  const fazer = achar(S.filas.fazer)
  const tiOcupada = fazer && !vivos.some((v) => v.cartaoId === fazer.id)
  const papel = (id, rotulo, modelo, agora, fila, presos) => ({ id, rotulo, modelo, agora, fila, presos })
  const rodando = (a) => vivos.filter((v) => v.agente === a)
  const um = (a, texto) => {
    const r = rodando(a)
    if (!r.length) return null
    const c = achar(r[0].cartaoId)
    return { c, texto: typeof texto === 'function' ? texto(c, r) : texto, desde: Math.min(...r.map((x) => x.inicio)) }
  }
  return [
    papel('analista', 'Analista', S.config.agentes.analista.modelo, um('analista', 'Pesquisando ideias na web'), [], []),
    papel('po', 'PO', S.config.agentes.po.modelo, um('po', 'Escrevendo a story'), S.cartoes.filter((c) => c.etapa === 'refinamento' && livre(c)).sort(ordemFila), esperando(['refinado'])),
    papel('dev', 'Dev e QA', S.config.agentes.dev.modelo, um('dev', (c, r) => (r.length > 1 ? `${r.length} agentes em paralelo` : faseDoDev(c))), filaDev(), esperando(['pronto', 'desenvolvimento', 'teste'])),
    papel('validador', 'Validador', S.config.agentes.validador.modelo, um('validador', 'Revisando código e prints'), S.cartoes.filter((c) => c.etapa === 'validacao' && livre(c)).sort(ordemFila), esperando(['validacao'])),
    papel('ti', 'TI', null, tiOcupada ? { c: fazer, texto: { teste: 'Rodando build e testes', validacao: 'Rodando build e testes', publicacao: 'Publicando e conferindo no ar', pronto: 'Preparando a pasta de trabalho', desenvolvimento: 'Guardando o trabalho' }[fazer.etapa] || 'Trabalhando', desde: fazer.historico.at(-1)?.em || Date.now() } : null,
      S.cartoes.filter((c) => c.etapa === 'publicacao' && livre(c)).sort(ordemFila), esperando(['publicacao', 'no-ar'])),
  ].map((p) => ({ ...p, nome, desde }))
}

function faixaEquipe() {
  return h('div', { className: 'faixa', role: 'group', 'aria-label': 'Equipe agora' }, equipe().map((p) => {
    const estado = p.agora ? 'ocupado' : p.presos.length ? 'preso' : 'livre'
    const texto = p.agora ? `${p.agora.c ? `${p.agora.c.id} · ` : ''}${p.agora.texto}` : p.presos.length ? `${p.presos.length} esperando você` : p.fila.length ? `Livre · ${p.fila.length} na fila` : 'Livre'
    return h('button', { className: `pessoa ${estado}`, onclick: () => { aba = 'equipe'; pintar(true) } }, h('b', {}, p.rotulo), h('span', {}, texto))
  }))
}

function telaEquipe() {
  const hojeDe = (a) => S.execucoes.filter((e) => e.agente === a && mesmoDia(e.em))
  const MODELO = { haiku: 'Haiku', sonnet: 'Sonnet', opus: 'Opus' }
  const item = (c, extra, n) => h('li', {}, h('button', { className: 'texto', onclick: () => abrirCartao(c.id) }, `${n ? `${n}. ` : ''}${c.id} · ${c.story?.nome || c.titulo}`),
    h('span', { className: 'mini suave' }, [c.prioridade && `prioridade ${PRIO[c.prioridade].toLowerCase()}`, complexidadeDe(c) && COMPLEX[complexidadeDe(c)].toLowerCase(), extra].filter(Boolean).join(' · ')))
  return h('div', {},
    h('p', { className: 'mini suave', estilo: { marginBottom: '12px' } }, 'Cada papel pega um cartão por vez. O dev termina o que já começou antes de abrir algo novo e, entre os novos, vai pela prioridade. Mude a prioridade dentro do cartão.'),
    h('div', { className: 'grade equipe' }, equipe().map((p) => {
      const ex = hojeDe(p.id)
      const soma = (k) => ex.reduce((s, e) => s + (e[k] || 0), 0)
      const ultimo = log.findLast((l) => l.quem === p.id || (p.id === 'dev' && l.quem === 'qa'))
      return h('section', { className: 'bloco pilha', estilo: { margin: 0 } },
        h('div', { className: 'linha', estilo: { justifyContent: 'space-between' } }, h('h2', {}, p.rotulo),
          h('span', { className: `selo ${p.agora ? 'bom' : p.presos.length ? 'atencao' : ''}` }, p.agora ? 'Trabalhando' : p.presos.length ? 'Esperando você' : 'Livre')),
        p.agora
          ? h('div', {}, p.agora.c && h('button', { className: 'texto', estilo: { padding: 0 }, onclick: () => abrirCartao(p.agora.c.id) }, p.nome(p.agora.c)), h('div', {}, h('b', {}, p.agora.texto)), h('div', { className: 'mini suave' }, `Começou ${p.desde(p.agora.desde)}`))
          : h('p', { className: 'suave' }, p.fila.length ? 'Livre. Vai pegar o primeiro da fila assim que puder.' : 'Livre. Nada na fila.'),
        ultimo && h('p', { className: 'mini suave' }, `Última ação (${horaDe(ultimo.em)}): ${ultimo.texto.slice(0, 140)}`),
        h('div', { className: 'mini' }, p.id === 'ti' ? 'Build, testes e publicação: código comum, sem gastar tokens.' : `${MODELO[p.modelo]} · hoje: ${ms(soma('seg') * 1000)} trabalhando, ${ex.length} execuções, ${ex.filter((e) => !e.ok).length} falhas${ex.length ? `, ${duracao((soma('seg') / ex.length) * 1000)} em média` : ''}`),
        p.presos.length > 0 && h('div', {}, h('h3', {}, 'Esperando a sua resposta'), h('ul', { className: 'fila' }, p.presos.map((c) => item(c, NOME_ETAPA[c.etapa])))),
        h('div', {}, h('h3', {}, `Fila (${p.fila.length})`), p.fila.length ? h('ol', { className: 'fila' }, p.fila.slice(0, 6).map((c, i) => item(c, p.id === 'dev' ? NOME_ETAPA[c.etapa] : '', i + 1))) : h('p', { className: 'mini suave' }, 'Vazia.')))
    })))
}

/* ---------- Gráficos ---------- */

function barrasH(itens, fmt, rotuloGrafico) {
  const max = Math.max(...itens.map((i) => i.v), 1e-9)
  return h('div', { className: 'hbar', role: 'list', 'aria-label': rotuloGrafico }, itens.map((i) =>
    h('div', { className: i.abrir ? 'hb clica' : 'hb', role: 'listitem', tabIndex: i.abrir ? 0 : null, 'data-dica': i.dica || `${i.rotulo}: ${fmt(i.v)}`, onclick: i.abrir, onkeydown: i.abrir && ((e) => e.key === 'Enter' && i.abrir()) },
      h('span', { className: 'hb-r' }, i.rotulo),
      h('span', { className: 'hb-t' }, i.v > 0 && h('i', { estilo: { width: `${Math.max((i.v / max) * 100, 1.5)}%` } })),
      h('span', { className: 'hb-v' }, fmt(i.v)))))
}

function grafico(id, titulo, destaque, ...conteudo) {
  return h('details', { className: 'bloco grafico', open: graficosAbertos.has(id), ontoggle: (e) => {
    e.target.open ? graficosAbertos.add(id) : graficosAbertos.delete(id)
    localStorage.setItem('esteira-graficos', JSON.stringify([...graficosAbertos]))
  } }, h('summary', {}, h('span', { className: 'g-tit' }, titulo), h('span', { className: 'g-dest' }, destaque)), h('div', { className: 'g-corpo' }, ...conteudo))
}

function graficos() {
  const ativos = S.cartoes.filter((c) => ATIVAS.includes(c.etapa))
  const IDS = ['etapas', 'prioridade', 'custo-projeto', 'custo-dia', 'custo-agente', 'dia', 'agente', 'projeto', 'complexidade', 'tempo']
  const num = (v) => String(v)

  // 1. Cartões por etapa
  const porEtapa = RAIAS.map(([id, nome, etapas]) => ({ rotulo: nome, v: S.cartoes.filter((c) => etapas.includes(c.etapa)).length }))
  porEtapa.push({ rotulo: 'Descartadas', v: S.cartoes.filter((c) => c.etapa === 'descartada').length })

  // 2. Prioridade × complexidade (só o que está em andamento ou nas ideias)
  const abertos = S.cartoes.filter((c) => !['no-ar', 'descartada'].includes(c.etapa))
  const linhas = ['alta', 'media', 'baixa']
  const colunas = ['baixa', 'media', 'alta']
  const cel = (p, x) => abertos.filter((c) => c.prioridade === p && complexidadeDe(c) === x)
  const maxCel = Math.max(1, ...linhas.flatMap((p) => colunas.map((x) => cel(p, x).length)))
  const semComplex = abertos.filter((c) => !complexidadeDe(c)).length
  const mapa = h('div', { className: 'mapa', role: 'table', 'aria-label': 'Cartões abertos por prioridade e complexidade' },
    h('div', { role: 'row', className: 'mapa-l' }, h('span', { role: 'columnheader' }), colunas.map((x) => h('span', { role: 'columnheader', className: 'mini suave' }, COMPLEX[x]))),
    linhas.map((p) => h('div', { role: 'row', className: 'mapa-l' }, h('span', { role: 'rowheader', className: 'mini suave' }, `Prioridade ${PRIO[p].toLowerCase()}`),
      colunas.map((x) => {
        const cs = cel(p, x)
        const f = cs.length / maxCel
        return h('span', { role: 'cell', className: `mapa-c${f > 0.5 ? ' forte' : ''}`, 'data-dica': cs.length ? cs.map((c) => `${c.id} · ${c.story?.nome || c.titulo}`).join('\n') : 'Nenhum cartão',
          estilo: cs.length ? { background: `color-mix(in srgb, var(--barra) ${Math.round(18 + 72 * f)}%, var(--painel))` } : {} }, String(cs.length))
      }))))

  // 3. Tempo de agentes por dia (medido: duração de cada execução)
  const dias = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - 13 + i)
    const ex = S.execucoes.filter((x) => mesmoDia(x.em, d))
    const porAg = ['analista', 'po', 'dev', 'validador'].map((a) => [a, ex.filter((e) => e.agente === a).reduce((s, e) => s + e.seg * 1000, 0)]).filter(([, v]) => v > 0)
    return { d, v: ex.reduce((s, x) => s + x.seg * 1000, 0), porAg, n: ex.length }
  })
  const maxDia = Math.max(...dias.map((x) => x.v), 1)
  const dicaDia = (x) => `${x.d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}: ${ms(x.v)} em ${x.n} execuções${x.porAg.map(([a, v]) => `\n${AGENTE[a]}: ${ms(v)}`).join('')}`
  const total14 = dias.reduce((s, x) => s + x.v, 0)

  // 4. Tempo por agente
  const porAgente = ['analista', 'po', 'dev', 'validador'].map((a) => {
    const ex = S.execucoes.filter((e) => e.agente === a)
    const v = ex.reduce((s, e) => s + e.seg * 1000, 0)
    return { rotulo: AGENTE[a], v, dica: `${AGENTE[a]}: ${ms(v)} em ${ex.length} execuções, ${ex.length ? duracao(v / ex.length) : '–'} cada em média (${ex.filter((e) => !e.ok).length} falhas)` }
  })
  const totalAgentes = porAgente.reduce((s, x) => s + x.v, 0)

  // 5. Tempo por projeto: agentes + máquina, com a espera por você no detalhe
  const projetos = S.cartoes.map((c) => [c, med(c)]).filter(([, m]) => m.agentesMs > 0)
    .map(([c, m]) => ({ c, m, v: m.agentesMs + (m.tiMs || 0) })).sort((a, b) => b.v - a.v).slice(0, 8)
    .map(({ c, m, v }) => ({ rotulo: `${c.id} · ${c.story?.nome || c.titulo}`, v, abrir: () => abrirCartao(c.id),
      dica: `${c.id} · ${NOME_ETAPA[c.etapa]}\nAgentes: ${ms(m.agentesMs)}${Object.entries(m.agentes).map(([a, x]) => `\n  ${AGENTE[a]}: ${ms(x)}`).join('')}\nBuild, testes e publicação: ${m.tiMs === null ? 'sem medição' : ms(m.tiMs)}\nEsperando você: ${ms(m.esperaMs)}\nDo começo ao fim: ${duracao(m.totalMs)}` }))

  // 5b. Complexidade medida por projeto
  const medidos = S.cartoes.filter((c) => medida(c)).map((c) => ({ c, x: medida(c) })).sort((a, b) => b.x.pontos - a.x.pontos).slice(0, 8)
  const acertos = medidos.filter(({ c, x }) => c.complexidade === x.nivel).length
  const complexos = medidos.map(({ c, x }) => ({
    rotulo: `${c.id} · ${COMPLEX[x.nivel]}`, v: x.pontos, abrir: () => abrirCartao(c.id),
    dica: `${c.id} · ${c.story?.nome || c.titulo}\nMedida: ${COMPLEX[x.nivel].toLowerCase()} (${x.pontos} pontos)\nEstimada: ${c.complexidade ? COMPLEX[c.complexidade].toLowerCase() : '–'}\n${x.arquivos} arquivos, +${x.mais} −${x.menos} linhas\n${x.linhasTeste} linhas de teste\n${x.correcoes} correções, ${x.bugs} bugs bloqueantes`,
  }))

  // Custo: o que mais custou
  const caros = S.cartoes.map((c) => ({ c, v: custoCartao(c) })).filter((x) => x.v > 0)
    .map(({ c, v }) => ({ rotulo: `${c.id} · ${c.story?.nome || c.titulo}`, v, abrir: () => abrirCartao(c.id),
      dica: `${c.id} · ${NOME_ETAPA[c.etapa]}: ${usd(v)}${['po', 'dev', 'validador'].map((a) => [a, custoDe((e) => e.cartaoId === c.id && e.agente === a)]).filter(([, x]) => x > 0).map(([a, x]) => `\n${AGENTE[a]}: ${usd(x)}`).join('')}` }))
  const buscas = custoDe((e) => !e.cartaoId)
  if (buscas > 0) caros.push({ rotulo: 'Busca de ideias (analista)', v: buscas, dica: `Analista procurando ideias: ${usd(buscas)} em ${S.execucoes.filter((e) => !e.cartaoId).length} buscas` })
  caros.sort((a, b) => b.v - a.v)
  const topoCaros = caros.slice(0, 8)
  const custoTotal = caros.reduce((s, x) => s + x.v, 0)
  const custoDias = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - 13 + i)
    const ex = S.execucoes.filter((x) => mesmoDia(x.em, d))
    return { d, v: ex.reduce((s, x) => s + (x.custo || 0), 0), porAg: ['analista', 'po', 'dev', 'validador'].map((a) => [a, ex.filter((e) => e.agente === a).reduce((s, e) => s + (e.custo || 0), 0)]).filter(([, v]) => v > 0) }
  })
  const trava = S.config.limites.porDia
  const maxCustoDia = Math.max(trava, ...custoDias.map((x) => x.v))
  const dicaCusto = (x) => `${x.d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}: ${usd(x.v)} de ${usd(trava)} da trava${x.porAg.map(([a, v]) => `\n${AGENTE[a]}: ${usd(v)}`).join('')}`
  const custoAgentes = ['analista', 'po', 'dev', 'validador'].map((a) => {
    const ex = S.execucoes.filter((e) => e.agente === a)
    const v = ex.reduce((s, e) => s + (e.custo || 0), 0)
    return { rotulo: AGENTE[a], v, dica: `${AGENTE[a]}: ${usd(v)} em ${ex.length} execuções, ${ex.length ? usd(v / ex.length) : '–'} cada em média` }
  }).sort((a, b) => b.v - a.v)

  // 6. Tempo médio em cada etapa
  const SUA_VEZ = ['refinado', 'publicacao']
  const tempos = ATIVAS.map((etapa) => {
    const ds = []
    for (const c of S.cartoes) c.historico.forEach((x, i) => {
      if (x.etapa !== etapa || c.historico[i - 1]?.etapa === etapa) return
      const prox = c.historico.slice(i + 1).find((y) => y.etapa !== etapa)
      ds.push((prox?.em ?? Date.now()) - x.em)
    })
    const v = ds.length ? ds.reduce((a, b) => a + b, 0) / ds.length / 3600e3 : 0
    return { rotulo: `${NOME_ETAPA[etapa]}${SUA_VEZ.includes(etapa) ? ' (sua vez)' : ''}`, v, dica: ds.length ? `${NOME_ETAPA[etapa]}: ${duracao(v * 3600e3)} em média, ${ds.length} passagens${SUA_VEZ.includes(etapa) ? '. Inclui o tempo esperando a sua decisão.' : ''}` : `${NOME_ETAPA[etapa]}: sem dados` }
  })
  const lenta = tempos.reduce((a, b) => (b.v > a.v ? b : a))

  const aberto = IDS.every((i) => graficosAbertos.has(i))
  return h('section', { className: 'graficos' },
    h('div', { className: 'linha', estilo: { justifyContent: 'space-between', margin: '22px 0 10px' } }, h('h2', {}, 'Como está tudo'),
      h('button', { onclick: () => { graficosAbertos = new Set(aberto ? [] : IDS); localStorage.setItem('esteira-graficos', JSON.stringify([...graficosAbertos])); pintar() } }, aberto ? 'Fechar todos' : 'Abrir todos')),
    h('div', { className: 'g-grade' },
      grafico('etapas', 'Cartões por etapa', `${ativos.length} em andamento`, barrasH(porEtapa, num, 'Cartões por etapa')),
      grafico('prioridade', 'Prioridade e complexidade', `${abertos.filter((c) => c.prioridade === 'alta').length} de prioridade alta`, mapa,
        h('p', { className: 'mini suave' }, `Cartões ainda não publicados. Usa a complexidade medida quando já existe código; antes disso, a estimada. O ideal é atacar primeiro o canto de cima à esquerda: prioridade alta e simples.${semComplex ? ` ${semComplex} sem complexidade definida.` : ''}`)),
      grafico('custo-projeto', 'O que mais custou', topoCaros.length ? `${topoCaros[0].rotulo.split(' · ')[0]}: ${usd(topoCaros[0].v)}` : 'sem dados',
        topoCaros.length ? barrasH(topoCaros, usd, 'O que mais custou') : h('p', { className: 'mini suave' }, 'Nenhum custo registrado ainda.'),
        h('p', { className: 'mini suave' }, `Total desde o começo: ${usd(custoTotal)}. Equivalente na API informado pelo Claude; no seu plano só consome a cota. Passe o mouse para ver por agente; clique para abrir.`)),
      grafico('custo-dia', 'Custo por dia', `hoje ${usd(custoDias.at(-1).v)} de ${usd(trava)}`,
        h('div', { className: 'barras trava', role: 'img', 'aria-label': `Custo por dia nos últimos 14 dias. ${custoDias.map((x) => dicaCusto(x).replace(/\n/g, ', ')).join('; ')}` },
          h('div', { className: 'linha-trava', estilo: { bottom: `${(trava / maxCustoDia) * 100}%` }, 'data-dica': `Trava do dia: ${usd(trava)}` }, h('span', { className: 'mini' }, `trava ${usd(trava)}`)),
          custoDias.map((x) => h('div', { className: 'col', tabIndex: 0, 'data-dica': dicaCusto(x) }, x.v > 0 && h('i', { className: x.v >= trava ? 'estourou' : '', estilo: { height: `${Math.max((x.v / maxCustoDia) * 100, 2)}%` } })))),
        h('div', { className: 'datas', 'aria-hidden': 'true' }, custoDias.map((x, i) => h('span', {}, i % 2 ? '' : String(x.d.getDate())))),
        h('p', { className: 'mini suave' }, 'A linha é a trava de segurança do dia: ao passar dela, a esteira para de começar trabalho novo até o dia seguinte. Barras escuras passaram da trava.')),
      grafico('custo-agente', 'Custo por agente', custoAgentes[0]?.v ? `maior: ${custoAgentes[0].rotulo}` : 'sem dados', barrasH(custoAgentes, usd, 'Custo por agente'),
        h('p', { className: 'mini suave' }, 'Desde o começo da esteira. Passe o mouse para ver a média por execução.')),
      grafico('dia', 'Tempo de agentes por dia', `hoje ${ms(dias.at(-1).v)}`,
        h('div', { className: 'barras', role: 'img', 'aria-label': `Tempo de agentes por dia nos últimos 14 dias. ${dias.map((x) => dicaDia(x).replace(/\n/g, ', ')).join('; ')}` },
          dias.map((x) => h('div', { className: 'col', tabIndex: 0, 'data-dica': dicaDia(x) }, x.v > 0 && h('i', { estilo: { height: `${Math.max((x.v / maxDia) * 100, 2)}%` } })))),
        h('div', { className: 'datas', 'aria-hidden': 'true' }, dias.map((x, i) => h('span', {}, i % 2 ? '' : String(x.d.getDate())))),
        h('p', { className: 'mini suave' }, `${ms(total14)} de agentes trabalhando em 14 dias. Medido do início ao fim de cada execução.`)),
      grafico('agente', 'Tempo por agente', ms(totalAgentes), barrasH(porAgente, ms, 'Tempo por agente'), h('p', { className: 'mini suave' }, 'Desde o começo da esteira. Passe o mouse para ver a média por execução.')),
      grafico('projeto', 'Tempo por projeto', projetos.length ? `maior: ${duracao(projetos[0].v)}` : 'sem dados', projetos.length ? barrasH(projetos, ms, 'Tempo por projeto') : h('p', { className: 'mini suave' }, 'Nenhum projeto rodou ainda.'),
        projetos.length > 0 && h('p', { className: 'mini suave' }, 'Agentes mais build, testes e publicação. Passe o mouse para ver a espera por você e o tempo do começo ao fim; clique para abrir.')),
      grafico('complexidade', 'Complexidade medida', medidos.length ? `estimativa certa em ${acertos} de ${medidos.length}` : 'sem dados',
        medidos.length ? barrasH(complexos, (v) => `${String(v).replace('.', ',')} pts`, 'Complexidade medida por projeto') : h('p', { className: 'mini suave' }, 'Aparece quando o dev guarda o primeiro código.'),
        h('p', { className: 'mini suave' }, 'Medida no código feito: cada 150 linhas alteradas vale 1 ponto, cada 2 arquivos 1 ponto, e cada correção ou bug bloqueante 1 ponto. Até 4 é simples, até 9 é média, acima disso é complexa. Testes e arquivos gerados não contam.')),
      grafico('tempo', 'Tempo em cada etapa', lenta.v ? `mais lenta: ${lenta.rotulo.replace(' (sua vez)', '')}` : 'sem dados', barrasH(tempos, (v) => (v ? duracao(v * 3600e3) : '–'), 'Tempo médio em cada etapa'),
        h('p', { className: 'mini suave' }, 'Média por passagem. As etapas marcadas "sua vez" medem quanto o cartão esperou a sua decisão.'))))
}

/* ---------- Dica ao passar o mouse ---------- */

const dica = document.createElement('div')
dica.id = 'dica'
dica.setAttribute('role', 'tooltip')
document.body.append(dica)
function mostrarDica(alvo, x, y) {
  dica.textContent = alvo.dataset.dica
  dica.style.display = 'block'
  const r = dica.getBoundingClientRect()
  dica.style.left = `${Math.min(Math.max(8, x - r.width / 2), innerWidth - r.width - 8)}px`
  dica.style.top = `${y - r.height - 12 < 8 ? y + 18 : y - r.height - 12}px`
}
document.addEventListener('pointermove', (e) => {
  const alvo = e.target.closest?.('[data-dica]')
  if (alvo) mostrarDica(alvo, e.clientX, e.clientY)
  else dica.style.display = 'none'
})
document.addEventListener('focusin', (e) => {
  const alvo = e.target.closest?.('[data-dica]')
  if (!alvo) return (dica.style.display = 'none')
  const r = alvo.getBoundingClientRect()
  mostrarDica(alvo, r.left + r.width / 2, r.top)
})

/* ---------- Atualização ---------- */

const TELAS = { quadro: telaQuadro, equipe: telaEquipe, pendencias: telaPendencias, metricas: telaMetricas, ajustes: telaAjustes, atividade: telaAtividade }
function pintar(trocouAba = false) {
  if (!S) return
  pintarTopo()
  // Os ajustes só são redesenhados ao entrar na aba, para não apagar o que você está mudando.
  if (aba !== 'ajustes' || trocouAba) trocar($('#tela'), [TELAS[aba]()].flat())
  if (aberto) pintarCartao()
}
let agendado = null
const pintarLogo = () => (agendado ??= setTimeout(() => { agendado = null; pintar() }, 400))

// Os tempos ("há 12 min") andam sozinhos, mas sem atrapalhar quem está digitando.
setInterval(() => { if (['quadro', 'equipe'].includes(aba) && !$('#janela').open) pintar() }, 30e3)

const fonte = new EventSource('/eventos')
fonte.addEventListener('estado', (e) => { const primeira = !S; S = JSON.parse(e.data); pintar(primeira) })
fonte.addEventListener('historico', (e) => { log = JSON.parse(e.data); pintarLogo() })
fonte.addEventListener('atividade', (e) => { log.push(JSON.parse(e.data)); if (log.length > 400) log.shift(); pintarLogo() })
fonte.onerror = () => ($('#estado').textContent = 'Sem conexão com o servidor. Rode npm run esteira para ligar.')
