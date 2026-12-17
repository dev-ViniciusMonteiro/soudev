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
const ABAS = [['quadro', 'Quadro'], ['pendencias', 'Pendências'], ['metricas', 'Métricas'], ['ajustes', 'Agenda e ajustes'], ['atividade', 'Atividade']]
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

let S = null
let log = []
let aba = 'quadro'
let aberto = null
let verDescartadas = false
const rascunho = {}

const dinheiro = (v) => `US$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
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
  partes.push(`hoje ${dinheiro(S.gastoHoje)} de ${dinheiro(S.config.limites.porDia)}`)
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
  return h('button', { className: 'cartao', 'data-k': `c-${c.id}`, onclick: () => abrirCartao(c.id) },
    h('b', {}, c.story?.nome || c.titulo),
    ultimo && h('div', { className: 'agora' }, `${AGENTE[ultimo.quem] || ultimo.quem}: ${ultimo.texto.slice(0, 90)}`),
    h('div', { className: 'pe' }, selos(c), h('span', { className: 'mini suave' }, [c.id, c.pontos && c.etapa === 'ideia' ? `nota ${c.pontos}` : '', c.custo ? dinheiro(c.custo) : ''].filter(Boolean).join(' · '))))
}

function telaQuadro() {
  const fora = S.cartoes.filter((c) => c.etapa === 'descartada')
  return [
    h('div', { className: 'quadro' }, RAIAS.map(([id, nome, etapas]) => {
      const cs = S.cartoes.filter((c) => etapas.includes(c.etapa))
      if (id === 'ideia') cs.sort((a, b) => (b.pontos ?? 101) - (a.pontos ?? 101))
      if (id === 'no-ar') cs.reverse()
      return h('section', { className: 'raia', 'aria-label': nome }, h('h2', {}, nome, h('span', { className: 'suave' }, String(cs.length))), cs.map(cartaoDoQuadro),
        id === 'ideia' && !cs.length && h('p', { className: 'mini suave' }, 'Escreva uma ideia ou peça para o analista buscar.'))
    })),
    fora.length > 0 && h('div', {}, h('button', { className: 'texto', onclick: () => { verDescartadas = !verDescartadas; pintar() } }, `${verDescartadas ? 'Esconder' : 'Ver'} descartadas (${fora.length})`),
      verDescartadas && h('div', { className: 'grade' }, fora.map(cartaoDoQuadro))),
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
  const custo = media(noAr.map((c) => c.custo))
  const bugs = S.cartoes.flatMap((c) => c.bugs).filter((b) => b.gravidade === 'bloqueante').length
  const semana = Date.now() - 7 * 864e5
  const num = (rotulo, valor, nota) => h('div', { className: 'bloco numero' }, h('span', { className: 'suave' }, rotulo), h('strong', {}, valor), nota && h('span', { className: 'mini suave' }, nota))

  const dias = Array.from({ length: 14 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - 13 + i)
    return { d, v: S.execucoes.filter((x) => new Date(x.em).toDateString() === d.toDateString()).reduce((s, x) => s + x.custo, 0) }
  })
  const max = Math.max(...dias.map((x) => x.v), 0.01)
  const rotulo = (x) => `${x.d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}: ${dinheiro(x.v)}`

  return h('div', {},
    h('div', { className: 'grade' },
      num('No ar pela esteira', String(noAr.length), `${noAr.filter((c) => c.publicacao?.em > semana).length} nos últimos 7 dias`),
      num('Tempo até publicar', tempo === null ? 'sem dados' : tempo < 1 ? `${Math.round(tempo * 60)} min` : `${tempo.toFixed(1).replace('.', ',')} h`, 'média, do início do código ao ar'),
      num('Custo por projeto', custo === null ? 'sem dados' : dinheiro(custo), 'média dos que estão no ar'),
      num('Passou no primeiro teste', testados.length ? `${deUmaVez} de ${testados.length}` : 'sem dados'),
      num('Bugs pegos pelo validador', String(bugs), 'antes de ir ao ar')),
    h('section', { className: 'bloco' }, h('h2', {}, 'Gasto por dia'),
      h('p', { className: 'mini suave' }, `Últimos 14 dias, maior valor ${dinheiro(max === 0.01 ? 0 : max)}. É o preço equivalente na API: na assinatura, isso consome a sua cota, não vira cobrança.`),
      h('div', { className: 'barras', role: 'img', 'aria-label': `Gasto por dia. ${dias.map(rotulo).join('; ')}` }, dias.map((x) => h('div', { className: 'col', title: rotulo(x) }, h('i', { estilo: { height: `${(x.v / max) * 100}%` } })))),
      h('div', { className: 'datas', 'aria-hidden': 'true' }, dias.map((x, i) => h('span', {}, i % 2 ? '' : String(x.d.getDate()))))),
    h('section', { className: 'bloco rolagem' }, h('h2', {}, 'Por agente'),
      h('table', {}, h('thead', {}, h('tr', {}, h('th', {}, 'Agente'), ['Execuções', 'Falhas', 'Tokens novos', 'Do cache', 'Tempo médio', 'Gasto'].map((t) => h('th', { className: 'n' }, t)))),
        h('tbody', {}, ['analista', 'po', 'dev', 'validador'].map((a) => {
          const x = S.execucoes.filter((e) => e.agente === a)
          const soma = (k) => x.reduce((s, e) => s + (e[k] || 0), 0)
          return h('tr', {}, h('td', {}, AGENTE[a]), [x.length, x.filter((e) => !e.ok).length, soma('tokens').toLocaleString('pt-BR'), soma('cache').toLocaleString('pt-BR'), x.length ? `${Math.round(soma('seg') / x.length)} s` : '0 s', dinheiro(soma('custo'))].map((v) => h('td', { className: 'n' }, String(v))))
        }))),
      h('p', { className: 'mini suave' }, 'A TI não aparece porque é código comum: build, testes e publicação não gastam tokens.')))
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
        num('porDia', 'Gasto por dia (US$)', 0.5, 500, 0.5), num('porEtapa', 'Gasto por etapa (US$)', 0.2, 100, 0.1), num('ideiasPorBusca', 'Ideias por busca', 1, 8),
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
    cabecalho(s?.nome || c.titulo, `${c.id} · ${NOME_ETAPA[c.etapa]} · ${c.custo ? dinheiro(c.custo) : 'sem gasto ainda'}`),
    h('div', { className: 'corpo' },
      h('div', { className: 'linha' }, selos(c),
        podeIniciar && h('button', { className: 'forte', onclick: () => mandar('iniciar', { id: c.id }, 'Na frente da fila') }, c.etapa === 'ideia' ? 'Iniciar: mandar para o PO' : 'Iniciar agora'),
        c.rodando && c.rodando !== 'publicacao' && h('button', { onclick: () => mandar('parar', { id: c.id }, 'Parando') }, 'Parar'),
        c.publicacao && linkSeguro(c.publicacao.url) && h('a', { href: c.publicacao.url, target: '_blank', rel: 'noreferrer noopener' }, 'Abrir no site'),
        c.etapa === 'descartada' && !c.publicacao && h('button', { onclick: () => mandar('recuperar', { id: c.id }, 'Voltou para Ideias') }, 'Trazer de volta')),
      p && h('div', { className: 'bloco', estilo: { margin: 0 } }, blocoPendencia(p, true)),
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

/* ---------- Atualização ---------- */

const TELAS = { quadro: telaQuadro, pendencias: telaPendencias, metricas: telaMetricas, ajustes: telaAjustes, atividade: telaAtividade }
function pintar(trocouAba = false) {
  if (!S) return
  pintarTopo()
  // Os ajustes só são redesenhados ao entrar na aba, para não apagar o que você está mudando.
  if (aba !== 'ajustes' || trocouAba) trocar($('#tela'), [TELAS[aba]()].flat())
  if (aberto) pintarCartao()
}
let agendado = null
const pintarLogo = () => (agendado ??= setTimeout(() => { agendado = null; pintar() }, 400))

const fonte = new EventSource('/eventos')
fonte.addEventListener('estado', (e) => { const primeira = !S; S = JSON.parse(e.data); pintar(primeira) })
fonte.addEventListener('historico', (e) => { log = JSON.parse(e.data); pintarLogo() })
fonte.addEventListener('atividade', (e) => { log.push(JSON.parse(e.data)); if (log.length > 400) log.shift(); pintarLogo() })
fonte.onerror = () => ($('#estado').textContent = 'Sem conexão com o servidor. Rode npm run esteira para ligar.')
