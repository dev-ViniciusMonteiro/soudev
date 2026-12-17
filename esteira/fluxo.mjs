// O fluxo dos cartões: ideia → refinamento → refinado → pronto → desenvolvimento → teste → validação → publicação → no ar.
// Duas filas: "pensar" (analista e PO) e "fazer" (dev, QA, validação e publicação), com um cartão por vez em cada.
import { REPO, SITE, TRABALHO, VAZIO, cartao, classificar, estado, ordemFila, gastoHoje, mover, novoCartao, pedir, registrar, salvar } from './banco.mjs'
import * as A from './agentes.mjs'
import { pararAgentes, rodarAgente } from './claude.mjs'
import * as ti from './ti.mjs'

const LER = ['Read', 'Glob', 'Grep']
const SEM_SEGREDO = ['Read(./.env*)', 'Read(**/.env*)']
const filas = { pensar: null, fazer: null }
export const ocupacao = () => ({ ...filas })
const paradas = new Set()

/** Já virou pendência ou pausa: interrompe o cartão sem repetir o aviso. */
class Esperar extends Error {}

const OPCOES_FALHA = ['Tentar de novo', 'Tentar com minha orientação', 'Descartar']
function falhou(c, titulo, texto) {
  pedir(c, 'falha', titulo, texto, OPCOES_FALHA)
  throw new Esperar()
}

async function agente(c, dados) {
  const r = await rodarAgente({ cartao: c, ...dados })
  if (dados.agente === 'dev' && r.sessao) c.sessaoDev = r.sessao
  if (r.ok) return r
  if (r.motivo === 'parado') throw new Esperar()
  falhou(c, r.motivo === 'limite' ? 'A etapa chegou ao limite de gasto' : 'O agente parou com erro', r.detalhe)
}

/* ---------- 1. Analista ---------- */

async function catalogo() {
  const texto = await (await fetch(`${SITE}/llms.txt`)).text()
  const itens = [...texto.matchAll(/^- \[(.+?)\]\(\S+?\/(?:apps|ferramentas|jogos|sistemas|4dev|catalogo|jornal|vinicut)\S*\): (.+)$/gm)]
  if (!itens.length) throw new Error('Não consegui ler o catálogo do site.')
  return itens.map((m) => `- ${m[1]}: ${m[2].slice(0, 70)}`).join('\n')
}

const PESOS = { demanda: 3, monetizacao: 3, inovacao: 2, facilidade: 1.5, encaixe: 1.5 }
const pontuar = (n) => Math.round((Object.entries(PESOS).reduce((s, [k, p]) => s + n[k] * p, 0) / 55) * 100)

export async function buscarIdeias(foco = '') {
  if (filas.pensar) throw new Error('O analista ou o PO já está trabalhando. Espere terminar.')
  filas.pensar = 'analista'
  registrar('analista', 'Começou a pesquisar o mercado')
  salvar()
  try {
    const vistas = estado.cartoes.slice(-60).map((c) => `- ${c.titulo}${c.etapa === 'descartada' ? ` (descartada${c.motivoDescarte ? `: ${c.motivoDescarte}` : ''})` : ''}`).join('\n')
    const r = await rodarAgente({
      agente: 'analista',
      cwd: VAZIO,
      ferramentas: ['WebSearch', 'WebFetch'],
      liberadas: ['WebSearch', 'WebFetch'],
      esquema: A.esquemaAnalista,
      prompt: A.promptAnalista({ catalogo: await catalogo(), foco, vistas, quantidade: estado.config.limites.ideiasPorBusca }),
    })
    if (!r.ok) {
      if (r.motivo !== 'parado') pedir(null, 'aviso', 'A busca de ideias não terminou', r.detalhe, ['Entendi'])
      return
    }
    const novos = r.dados.ideias
      .map((i) => novoCartao({ titulo: i.titulo, resumo: i.resumo, origem: 'analista', analise: i, pontos: pontuar(i.notas) }))
      .sort((a, b) => b.pontos - a.pontos)
    for (const a of r.dados.acoesDoVinicius.slice(0, 3)) pedir(null, 'analista', a.titulo, a.porque, ['Enviar resposta', 'Ignorar'])
    registrar('analista', `Trouxe ${novos.length} ideias. ${r.dados.panorama}`)
    if (estado.config.automacao.refinarMelhor && novos[0]) mover(novos[0], 'refinamento', 'Melhor nota da busca: foi sozinha para o PO')
  } catch (e) {
    pedir(null, 'aviso', 'A busca de ideias não terminou', e.message, ['Entendi'])
  } finally {
    filas.pensar = null
    salvar()
  }
}
export const pararBusca = () => pararAgentes('analista')

/* ---------- 2. PO ---------- */

async function refinar(c, repetir = true) {
  registrar('po', 'Avaliando a ideia e escrevendo a story', c.id)
  const r = await agente(c, { agente: 'po', cwd: REPO, ferramentas: LER, negadas: SEM_SEGREDO, esquema: A.esquemaPO, prompt: A.promptPO(c) })
  c.story = r.dados
  classificar(c)
  if (repetir && c.story.veredito === 'fazer' && c.story.tipo !== 'melhoria' && (await fetch(SITE + A.rotaDe(c)).catch(() => null))?.ok) {
    c.recados.push(`O slug "${c.story.slug}" já existe no site: use outro ou mude para melhoria.`)
    return refinar(c, false)
  }
  const fazer = c.story.veredito === 'fazer'
  mover(c, 'refinado', fazer ? 'O PO recomenda fazer' : 'O PO recomenda não fazer')
  pedir(c, 'aprovar', fazer ? `Aprovar a story: ${c.story.nome}` : `O PO não recomenda: ${c.titulo}`, c.story.justificativa, ['Aprovar', 'Pedir ajustes', 'Descartar'], { perguntas: c.story.perguntas })
}

/* ---------- 3 e 4. Desenvolvimento e QA ---------- */

export const ESCREVER = {
  ferramentas: [...LER, 'Edit', 'Write'],
  liberadas: ['Edit(./**)', 'Write(./**)'],
  negadas: [...SEM_SEGREDO, 'Edit(./.git)', 'Write(./.git)', ...['esteira', 'node_modules', '.git', 'workers'].flatMap((p) => [`Edit(./${p}/**)`, `Write(./${p}/**)`])],
}

/** Conversa com a sessão de desenvolvimento do cartão (a mesma do começo ao fim: o contexto já foi pago). */
async function dev(c, prompt) {
  const r = await agente(c, { agente: 'dev', cwd: TRABALHO, ...ESCREVER, esquema: A.esquemaDev, prompt, sessao: c.sessaoDev })
  if (r.dados.status === 'pergunta' && r.dados.pergunta) {
    await ti.guardar(c, 'pausado para pergunta')
    pedir(c, 'pergunta', 'O desenvolvedor precisa de uma decisão', r.dados.pergunta, [...new Set([...(r.dados.opcoes || []).slice(0, 4), 'Decida você'])])
    throw new Esperar()
  }
  registrar('dev', r.dados.resumo, c.id)
  return r
}

/** Grupos que podem mesmo rodar juntos: pelo menos dois e sem nenhum arquivo em comum. */
export function gruposParalelos(story, max) {
  if (story.estrategia !== 'paralelo' || max < 2) return null
  const grupos = new Map()
  for (const x of story.tarefas) if (x.grupo > 0) grupos.set(x.grupo, [...(grupos.get(x.grupo) || []), x])
  if (grupos.size < 2 || grupos.size > max) return null
  const donos = new Map()
  for (const [n, ts] of grupos) {
    for (const a of ts.flatMap((x) => x.arquivos)) {
      if (donos.has(a) && donos.get(a) !== n) return null
      donos.set(a, n)
    }
  }
  return [...grupos.values()]
}

async function emParalelo(c, grupos) {
  const rs = await Promise.all(
    grupos.map((g) => {
      const outros = grupos.filter((o) => o !== g).flat().flatMap((x) => x.arquivos)
      return rodarAgente({ agente: 'dev', cartao: c, cwd: TRABALHO, ...ESCREVER, esquema: A.esquemaDev, prompt: A.promptDev(c, g.map((x) => x.id), outros) })
    }),
  )
  const ruim = rs.find((r) => !r.ok)
  if (ruim?.motivo === 'parado') throw new Esperar()
  if (ruim) falhou(c, 'Um dos agentes paralelos parou', ruim.detalhe)
  c.sessaoDev = rs[0].sessao
  await dev(c, A.promptIntegrar(c, rs.map((r) => [r.dados.resumo, r.dados.pergunta].filter(Boolean).join(' Dúvida: ')).join(' | ')))
}

async function desenvolver(c) {
  if (c.sessaoDev) await dev(c, `Continue de onde parou e termine a story.${c.recados.length ? ` Recado do Vinicius: ${c.recados.at(-1)}` : ''}`)
  else {
    const grupos = gruposParalelos(c.story, estado.config.limites.paralelos)
    registrar('dev', grupos ? `${grupos.length} agentes em paralelo, sem arquivos em comum` : 'Um agente só: menos contexto, menos gasto', c.id)
    if (grupos) await emParalelo(c, grupos)
    else await dev(c, A.promptDev(c))
  }
  await ti.guardar(c, 'desenvolvimento')
  mover(c, 'teste', 'Código pronto: o mesmo agente virou QA')
}

async function conferirSensiveis(c) {
  const s = await ti.sensiveis(c)
  if (!s.length) return
  await ti.guardar(c, 'esperando decisão')
  const texto = s.map((x) => `${x.apagado ? 'Apagado' : 'Alterado'}: ${x.arquivo}`).join('\n')
  pedir(c, 'sensivel', 'A mudança toca em arquivos sensíveis', `${texto}\n\nEles afetam o site inteiro. Posso seguir?`, ['Permitir', 'Desfazer essa parte'], { arquivos: s.map((x) => x.arquivo) })
  throw new Esperar()
}

/** Verifica e, se reprovar, devolve o erro para a mesma sessão, até o limite de tentativas. */
async function verificarECorrigir(c) {
  const max = estado.config.limites.tentativas
  for (let i = 1; ; i++) {
    await conferirSensiveis(c)
    c.testes.rodadas++
    try {
      await ti.verificar(c)
      c.testes.primeira ??= true
      await ti.guardar(c, 'verificado')
      registrar('qa', `${c.story.cenarios.length} cenários aprovados, todos com evidência`, c.id)
      return salvar()
    } catch (e) {
      if (!(e instanceof ti.Falha)) throw e
      if (paradas.has(c.id)) throw new Esperar()
      // Problema da máquina, não do código: não adianta gastar tokens tentando corrigir.
      if (['servidor', 'navegador', 'git', 'dependências'].includes(e.tipo)) throw e
      c.testes.primeira ??= false
      if (i >= max) {
        await ti.guardar(c, 'reprovado')
        falhou(c, `Ainda reprova em ${e.tipo} depois de ${i} tentativas`, e.detalhe.slice(-1500))
      }
      registrar('qa', `Reprovou em ${e.tipo}: corrigindo na mesma sessão (${i} de ${max})`, c.id)
      await dev(c, A.promptCorrigir(e.tipo, e.detalhe))
    }
  }
}

async function testar(c) {
  if (!c.qaEscrito) {
    await dev(c, A.promptQA(c))
    c.qaEscrito = true
  }
  await verificarECorrigir(c)
  mover(c, 'validacao', 'Testes aprovados')
}

/* ---------- 5. Validador ---------- */

async function validar(c) {
  registrar('validador', 'Revisando código e evidências com olhar de fora', c.id)
  const arquivos = (await ti.alterados()).map(([, a]) => a)
  const ev = A.evidenciaDe(c)
  const prints = c.evidencias.map((e) => `public/testes/img/${e.img}`)
  const r = await agente(c, { agente: 'validador', cwd: TRABALHO, ferramentas: LER, negadas: SEM_SEGREDO, esquema: A.esquemaValidador, prompt: A.promptValidador(c, arquivos.filter((a) => !/^public\/(testes|banners)\//.test(a)), prints, ev) })
  c.parecer = { nota: r.dados.nota, texto: r.dados.parecer }
  const graves = r.dados.bugs.filter((b) => b.gravidade === 'bloqueante')
  for (const b of c.bugs) if (b.gravidade === 'bloqueante') b.status = 'corrigido'
  c.bugs.push(...r.dados.bugs.map((b) => ({ ...b, status: 'aberto', em: Date.now() })))
  if (!graves.length && r.dados.aprovado) {
    registrar('validador', `Aprovado com nota ${r.dados.nota}`, c.id)
    return mover(c, 'publicacao', `Validador aprovou (nota ${r.dados.nota})`)
  }
  const problemas = graves.length ? graves : [{ gravidade: 'bloqueante', titulo: 'Não aprovado', detalhe: r.dados.parecer, arquivo: '' }]
  c.rodadasValidacao++
  registrar('validador', `Abriu ${problemas.length} bug(s)`, c.id)
  salvar()
  if (c.rodadasValidacao > estado.config.limites.rodadasValidacao) falhou(c, 'O validador continua reprovando', problemas.map((b) => `${b.titulo}: ${b.detalhe}`).join('\n'))
  await dev(c, A.promptBugs(problemas))
  mover(c, 'teste', `${problemas.length} bug(s) corrigido(s): testa e valida de novo`)
}

/* ---------- 6. TI ---------- */

const OPCOES_NO_AR = ['Desfazer a publicação', 'Conferir de novo', 'Manter no ar']

async function publicar(c) {
  if (!c.publicacao) {
    const sozinho = estado.config.automacao.publicarBaixoRisco && c.story.risco === 'baixo' && !c.liberados.length
    if (!c.liberadoPublicar && !sozinho) {
      pedir(c, 'publicar', `Publicar ${c.story.nome}?`, `Testes e validação aprovados${c.parecer ? ` (nota ${c.parecer.nota} de 10)` : ''}. ${c.parecer?.texto || ''}`, ['Publicar', 'Pedir ajuste', 'Descartar'])
      throw new Esperar()
    }
    const j = await ti.juntar(c)
    if (j.conflitos.length) {
      await dev(c, A.promptConflito(j.conflitos))
      await ti.concluirJuncao(c, j.conflitos)
    }
    if (j.mudou) await verificarECorrigir(c)
    await ti.publicar(c)
    salvar()
  }
  try {
    await ti.conferir(c)
  } catch (e) {
    if (!(e instanceof ti.Falha)) throw e
    pedir(c, 'reverter', `Problema no ar: ${c.story.nome}`, e.detalhe.slice(-1500), OPCOES_NO_AR)
    throw new Esperar()
  }
  mover(c, 'no-ar', `Versão ${c.publicacao.versao} conferida no ar`)
  registrar('ti', `${c.story.nome} está no ar e funcionando`, c.id)
  await ti.descartar(c)
}

/* ---------- Motor ---------- */

const PASSOS = { desenvolvimento: desenvolver, teste: testar, validacao: validar, publicacao: publicar }
const podeGastar = () => !estado.config.pausado && gastoHoje() < estado.config.limites.porDia

function tratar(c, e) {
  if (paradas.has(c.id)) {
    c.pausadoPorVoce = true
    return registrar('esteira', 'Parado por você', c.id)
  }
  if (e instanceof Esperar || c.bloqueio) return
  console.error(e)
  pedir(c, 'falha', e instanceof ti.Falha ? `Parou em: ${e.tipo}` : 'Erro inesperado', String(e.detalhe || e.message).slice(-1500), OPCOES_FALHA)
}

async function ocupar(fila, c, trabalho) {
  filas[fila] = c.id
  const inicio = Date.now()
  try {
    await trabalho()
  } catch (e) {
    tratar(c, e)
  } finally {
    paradas.delete(c.id)
    // Tempo medido com o cartão ocupando a esteira (agentes + build, testes e publicação).
    c.ocupadoMs = (c.ocupadoMs || 0) + (Date.now() - inicio)
    c.rodando = null
    filas[fila] = null
    salvar()
  }
}

const processarPO = (c) => ocupar('pensar', c, async () => {
  c.rodando = 'refinamento'
  salvar()
  await refinar(c)
})

const processar = (c) => ocupar('fazer', c, async () => {
  c.rodando = c.etapa
  salvar()
  if (c.etapa === 'pronto') {
    await ti.preparar(c)
    mover(c, 'desenvolvimento', 'Começou')
  } else await ti.abrir(c)
  if (c.ajuste) {
    const texto = c.ajuste
    await dev(c, A.promptAjuste(texto))
    c.ajuste = null
  }
  while (PASSOS[c.etapa] && podeGastar()) {
    c.rodando = c.etapa
    salvar()
    await PASSOS[c.etapa](c)
  }
})

const desfazer = (c) => ocupar('fazer', c, async () => {
  c.rodando = 'publicacao'
  salvar()
  try {
    await ti.reverter(c)
  } catch (e) {
    if (!(e instanceof ti.Falha)) throw e
    pedir(c, 'reverter', `Não consegui desfazer: ${c.story.nome}`, e.detalhe, OPCOES_NO_AR)
    return
  }
  c.motivoDescarte = `Revertida depois da versão ${c.publicacao.versao}`
  mover(c, 'descartada', 'Publicação desfeita: o site voltou à versão anterior')
})

/* ---------- Suas decisões ---------- */

const EXIGE_TEXTO = ['Pedir ajustes', 'Pedir ajuste', 'Tentar com minha orientação', 'Enviar resposta']

export function responder(id, opcao, texto = '', respostas = []) {
  const p = estado.pendencias.find((x) => x.id === id && x.status === 'aberta')
  if (!p) throw new Error('Esta pendência já foi respondida.')
  if (!p.opcoes.includes(opcao)) throw new Error('Opção inválida.')
  texto = String(texto).trim().slice(0, 4000)
  const c = p.cartaoId ? cartao(p.cartaoId) : null
  if (EXIGE_TEXTO.includes(opcao) && !texto) throw new Error('Escreva a sua resposta antes de enviar.')
  if (c?.rodando) throw new Error('O cartão ainda está rodando. Tente em alguns segundos.')
  if (opcao === 'Desfazer a publicação' && filas.fazer) throw new Error('Outro cartão está usando a pasta de trabalho. Tente quando ele terminar.')

  p.status = 'respondida'
  p.resposta = { opcao, texto, em: Date.now() }
  if (c) {
    c.bloqueio = null
    c.pausadoPorVoce = false
    ;(p.perguntas || []).forEach((q, i) => {
      const r = String(respostas[i] || '').trim().slice(0, 1000)
      if (r) c.recados.push(`${q} Resposta: ${r}`)
    })
  }
  if (opcao === 'Descartar') return descartar(c, texto)

  if (p.tipo === 'analista' && opcao === 'Enviar resposta') estado.respostas.push({ pergunta: p.titulo, resposta: texto, em: Date.now() })
  if (p.tipo === 'aprovar') {
    if (texto) c.recados.push(texto)
    if (opcao === 'Aprovar') mover(c, 'pronto', 'Você aprovou')
    else mover(c, 'refinamento', 'Você pediu ajustes')
  }
  if (p.tipo === 'pergunta') {
    const r = `${p.texto} Resposta: ${opcao}${texto ? `. ${texto}` : ''}`
    c.recados.push(r)
    if (c.etapa !== 'desenvolvimento') c.ajuste = r
  }
  if (p.tipo === 'falha') {
    if (texto) {
      c.recados.push(texto)
      if (c.sessaoDev && c.etapa !== 'desenvolvimento') c.ajuste = texto
    }
    c.rodadasValidacao = 0
  }
  if (p.tipo === 'sensivel') {
    if (opcao === 'Permitir') c.liberados.push(...p.arquivos)
    else c.ajuste = `Desfaça as mudanças nestes arquivos (deixe o conteúdo original) e resolva de outro jeito: ${p.arquivos.join(', ')}. ${texto}`
  }
  if (p.tipo === 'publicar') {
    if (opcao === 'Publicar') c.liberadoPublicar = true
    else {
      c.ajuste = texto
      c.rodadasValidacao = 0
      mover(c, 'teste', 'Você pediu um ajuste')
    }
  }
  if (p.tipo === 'reverter') {
    if (opcao === 'Manter no ar') mover(c, 'no-ar', 'Você manteve no ar mesmo com o aviso')
    if (opcao === 'Desfazer a publicação') desfazer(c)
  }
  salvar()
  girar()
}

export function descartar(c, motivo = '') {
  if (c.rodando) throw new Error('Pare o cartão antes de descartar.')
  if (c.etapa === 'no-ar') throw new Error('Este projeto já está no ar.')
  for (const p of estado.pendencias) if (p.cartaoId === c.id && p.status === 'aberta') p.status = 'cancelada'
  c.bloqueio = null
  c.motivoDescarte = motivo
  mover(c, 'descartada', motivo || 'Descartada por você')
  if (c.sessaoDev && !filas.fazer) ti.descartar(c).catch(() => {})
}

/** Botão Iniciar: passa na frente da fila e cancela o agendamento. */
export function iniciar(c) {
  if (c.rodando) throw new Error('Já está rodando.')
  if (c.bloqueio) throw new Error('Este cartão espera uma resposta sua em Pendências.')
  c.agendadoPara = null
  c.pausadoPorVoce = false
  c.furarFila = true
  if (c.etapa === 'ideia') mover(c, 'refinamento', 'Você mandou para o PO')
  salvar()
  girar()
}

export function parar(c) {
  if (!c.rodando) throw new Error('Este cartão não está rodando.')
  if (c.rodando === 'publicacao') throw new Error('A publicação não pode ser cortada no meio. Se algo der errado, você poderá desfazer.')
  paradas.add(c.id)
  pararAgentes(c.id)
  if (filas.fazer === c.id) ti.pararProcessos()
}

export function pausarTudo(sim) {
  estado.config.pausado = sim
  registrar('esteira', sim ? 'Tudo pausado (uma publicação em andamento termina antes)' : 'Esteira ligada')
  if (sim) {
    pararBusca()
    for (const c of estado.cartoes) if (c.rodando && c.rodando !== 'publicacao') parar(c)
  } else for (const c of estado.cartoes) c.pausadoPorVoce = false
  salvar()
  girar()
}

/* ---------- Relógio ---------- */

const minutos = (s) => {
  const [h, m] = s.split(':').map(Number)
  return h * 60 + m
}

export function proximaBusca(a, agora = new Date()) {
  if (!a.ativa) return null
  if (a.modo === 'horas') return agora.getTime() + a.aCadaHoras * 3600e3
  for (let i = 0; i < 8; i++) {
    const d = new Date(agora)
    d.setDate(d.getDate() + i)
    d.setHours(0, minutos(a.hora), 0, 0)
    if (d > agora && a.dias.includes(d.getDay())) return d.getTime()
  }
  return null
}

export function dentroDaJanela(j, agora = new Date()) {
  if (!j.ativa) return true
  const m = agora.getHours() * 60 + agora.getMinutes()
  const de = minutos(j.de)
  const ate = minutos(j.ate)
  return de <= ate ? m >= de && m < ate : m >= de || m < ate
}

let avisouLimite = ''
export function girar() {
  const { config } = estado
  if (config.pausado || !dentroDaJanela(config.janela)) return
  if (!podeGastar()) {
    const dia = new Date().toDateString()
    if (avisouLimite !== dia) registrar('esteira', 'Limite de gasto do dia atingido: continuo amanhã ou quando você aumentar')
    avisouLimite = dia
    return
  }
  const agora = Date.now()
  for (const c of estado.cartoes) {
    if (!c.agendadoPara || c.agendadoPara > agora || c.rodando || c.bloqueio) continue
    c.agendadoPara = null
    c.furarFila = true
    if (c.etapa === 'ideia') mover(c, 'refinamento', 'Chegou a hora agendada')
    else salvar()
  }
  const livres = (etapa) => estado.cartoes.filter((c) => c.etapa === etapa && !c.rodando && !c.bloqueio && !c.pausadoPorVoce && !c.agendadoPara).sort(ordemFila)

  if (!filas.pensar) {
    const a = config.agenda
    const [po] = livres('refinamento')
    if (a.ativa && a.proxima && a.proxima <= agora) {
      a.proxima = proximaBusca(a)
      buscarIdeias(a.foco)
    } else if (po) processarPO(po)
  }
  if (!filas.fazer) {
    const c = ['publicacao', 'validacao', 'teste', 'desenvolvimento'].flatMap(livres)[0] || livres('pronto').find((x) => x.furarFila || config.automacao.desenvolverPronto)
    if (c) {
      c.furarFila = false
      processar(c)
    }
  }
}
