// Simulador do IRPF anual: declaração de 2027, ano-base 2026.
// Funções puras, sem estado e sem acesso a rede. A tela fica em components/tools/SimuladorIr2027.jsx.
import { parseNumber } from './br'
import { round2 } from './trabalhista'

/* ---------- Constantes (atualize só aqui) ---------- */

export const ANO_BASE = 2026
export const ANO_DECLARACAO = 2027
export const MAX_FONTES = 5
export const MAX_DEPENDENTES = 30

// Tabela progressiva anual do ano-calendário 2026: a mensal de 2026 (Lei 15.191/2025) × 12,
// como consta no anexo da Lei 15.270/2025.
export const TABELA_ANUAL = [
  { ate: 29145.6, aliquota: 0, deducao: 0 },
  { ate: 33919.8, aliquota: 0.075, deducao: 2185.92 },
  { ate: 45012.6, aliquota: 0.15, deducao: 4729.91 },
  { ate: 55976.16, aliquota: 0.225, deducao: 8105.85 },
  { ate: Infinity, aliquota: 0.275, deducao: 10904.66 },
]

// Redutor anual da Lei 15.270/2025 (art. 3º-B da Lei 9.250/1995), aplicado na declaração de ajuste:
// zera o imposto para rendimentos tributáveis de até R$ 60.000 no ano (R$ 5.000 por mês) e diminui
// de forma linear até R$ 88.200 (R$ 7.350 por mês): redução = 8.429,73 − 0,095575 × rendimentos.
export const REDUTOR_ANUAL = { isencaoAte: 60000, gradualAte: 88200, constante: 8429.73, fator: 0.095575 }

// Deduções da declaração. O limite do desconto simplificado é o da declaração de 2026;
// confira quando a Receita publicar as regras da declaração de 2027.
export const DESCONTO_SIMPLIFICADO = { percentual: 0.2, limite: 17640 }
export const DEDUCAO_DEPENDENTE_ANUAL = 2275.08
export const LIMITE_INSTRUCAO_POR_PESSOA = 3561.5
export const LIMITE_PGBL = 0.12

/* ---------- Validação ---------- */

export const fonteVazia = () => ({ nome: '', rendimento: '', inss: '', ir: '' })

const vazio = (valor) => String(valor ?? '').trim() === ''

// Converte um campo em número. Vazio vira 0 quando o campo é opcional.
function lerValor(texto, rotulo, { obrigatorio = false } = {}) {
  if (vazio(texto)) return obrigatorio ? { erro: `Informe ${rotulo}.` } : { valor: 0 }
  const valor = parseNumber(texto)
  if (!Number.isFinite(valor)) return { erro: `${primeiraMaiuscula(rotulo)} não é um número válido. Use só números, como 54.000,00.` }
  if (valor < 0) return { erro: `${primeiraMaiuscula(rotulo)} não pode ser negativo.` }
  return { valor: round2(valor) }
}

const primeiraMaiuscula = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1)

const nomeDaFonte = (fonte, indice) => (fonte.nome?.trim() ? `da fonte ${indice + 1} (${fonte.nome.trim()})` : `da fonte ${indice + 1}`)

// Recebe os textos do formulário e devolve { dados, erros }. erros é um mapa campo -> mensagem;
// as chaves das fontes são "fonte-<índice>-<campo>". dados só vem preenchido quando não há erro.
export function validarEntradas({ fontes = [], dependentes = '', pensao = '', pgbl = '', medicas = '', instrucao = '' }) {
  const erros = {}
  const lidas = fontes.slice(0, MAX_FONTES).map((fonte, i) => {
    const de = nomeDaFonte(fonte, i)
    const rendimento = lerValor(fonte.rendimento, `o rendimento tributável ${de}`, { obrigatorio: true })
    const inss = lerValor(fonte.inss, `o INSS retido ${de}`)
    const ir = lerValor(fonte.ir, `o IR retido ${de}`)
    if (rendimento.erro) erros[`fonte-${i}-rendimento`] = rendimento.erro
    else if (rendimento.valor === 0) erros[`fonte-${i}-rendimento`] = `O rendimento tributável ${de} precisa ser maior que zero. Remova a fonte se ela não teve rendimento.`
    if (inss.erro) erros[`fonte-${i}-inss`] = inss.erro
    if (ir.erro) erros[`fonte-${i}-ir`] = ir.erro
    if (!rendimento.erro && !inss.erro && inss.valor > rendimento.valor) erros[`fonte-${i}-inss`] = `O INSS retido ${de} não pode ser maior que o rendimento.`
    if (!rendimento.erro && !ir.erro && ir.valor > rendimento.valor) erros[`fonte-${i}-ir`] = `O IR retido ${de} não pode ser maior que o rendimento.`
    return { nome: fonte.nome?.trim() || `Fonte ${i + 1}`, rendimento: rendimento.valor, inss: inss.valor, ir: ir.valor }
  })
  if (!lidas.length) erros.fontes = 'Adicione pelo menos uma fonte de renda.'

  let qtdDependentes = 0
  if (!vazio(dependentes)) {
    const n = parseNumber(dependentes)
    if (!Number.isInteger(n) || n < 0) erros.dependentes = 'O número de dependentes precisa ser um número inteiro, zero ou mais.'
    else if (n > MAX_DEPENDENTES) erros.dependentes = `Informe no máximo ${MAX_DEPENDENTES} dependentes.`
    else qtdDependentes = n
  }

  const globais = { pensao: 'a pensão alimentícia paga', pgbl: 'a contribuição ao PGBL', medicas: 'as despesas médicas', instrucao: 'as despesas com instrução' }
  const valores = { pensao, pgbl, medicas, instrucao }
  const deducoes = {}
  for (const [campo, rotulo] of Object.entries(globais)) {
    const lido = lerValor(valores[campo], rotulo)
    if (lido.erro) erros[campo] = lido.erro
    else deducoes[campo] = lido.valor
  }

  if (Object.keys(erros).length) return { dados: null, erros }
  return { dados: { fontes: lidas, dependentes: qtdDependentes, ...deducoes }, erros }
}

/* ---------- Cálculo ---------- */

export function impostoPelaTabela(base) {
  const faixa = TABELA_ANUAL.find((item) => base <= item.ate)
  return { imposto: round2(Math.max(0, base * faixa.aliquota - faixa.deducao)), aliquota: faixa.aliquota }
}

// Valor do redutor da Lei 15.270/2025, limitado ao imposto calculado pela tabela.
export function redutorAnual(rendimentos, imposto) {
  const { isencaoAte, gradualAte, constante, fator } = REDUTOR_ANUAL
  if (imposto <= 0) return 0
  if (rendimentos <= isencaoAte) return round2(imposto)
  if (rendimentos <= gradualAte) return round2(Math.min(imposto, Math.max(0, constante - fator * rendimentos)))
  return 0
}

export function faixaDoRedutor(rendimentos) {
  if (rendimentos <= REDUTOR_ANUAL.isencaoAte) return 'isento'
  if (rendimentos <= REDUTOR_ANUAL.gradualAte) return 'gradual'
  return 'sem-redutor'
}

export function somarFontes(fontes) {
  return {
    rendimento: round2(fontes.reduce((soma, f) => soma + f.rendimento, 0)),
    inss: round2(fontes.reduce((soma, f) => soma + f.inss, 0)),
    retido: round2(fontes.reduce((soma, f) => soma + f.ir, 0)),
  }
}

export function deducoesLegais({ rendimento, inss, dependentes = 0, pensao = 0, pgbl = 0, medicas = 0, instrucao = 0 }) {
  const limitePgbl = round2(rendimento * LIMITE_PGBL)
  const limiteInstrucao = round2(LIMITE_INSTRUCAO_POR_PESSOA * (1 + dependentes))
  const itens = {
    inss,
    dependentes: round2(dependentes * DEDUCAO_DEPENDENTE_ANUAL),
    pensao,
    pgbl: Math.min(pgbl, limitePgbl),
    medicas,
    instrucao: Math.min(instrucao, limiteInstrucao),
  }
  return {
    itens,
    total: round2(Object.values(itens).reduce((soma, v) => soma + v, 0)),
    limitado: { pgbl: pgbl > limitePgbl, instrucao: instrucao > limiteInstrucao },
    limites: { pgbl: limitePgbl, instrucao: limiteInstrucao },
  }
}

export function descontoSimplificado(rendimento) {
  return round2(Math.min(rendimento * DESCONTO_SIMPLIFICADO.percentual, DESCONTO_SIMPLIFICADO.limite))
}

// Calcula a declaração a partir dos dados já validados por validarEntradas.
export function calcularIrpfAnual(dados) {
  const { fontes, dependentes = 0, pensao = 0, pgbl = 0, medicas = 0, instrucao = 0 } = dados
  const totais = somarFontes(fontes)
  const rendimento = totais.rendimento

  const legais = deducoesLegais({ rendimento, inss: totais.inss, dependentes, pensao, pgbl, medicas, instrucao })
  const simplificado = descontoSimplificado(rendimento)

  const modelo = (deducao) => {
    const base = round2(Math.max(0, rendimento - deducao))
    const tabela = impostoPelaTabela(base)
    const redutor = redutorAnual(rendimento, tabela.imposto)
    return { deducao, base, impostoTabela: tabela.imposto, aliquota: tabela.aliquota, redutor, devido: round2(tabela.imposto - redutor) }
  }
  const modelos = { simplificado: modelo(simplificado), legais: modelo(legais.total) }
  // A maior dedução sempre dá imposto menor ou igual. Em empate fica o simplificado, que não exige comprovantes.
  const escolhido = legais.total > simplificado ? 'legais' : 'simplificado'
  const usado = modelos[escolhido]

  const saldo = round2(usado.devido - totais.retido)
  const situacao = saldo > 0 ? 'pagar' : saldo < 0 ? 'restituir' : 'zero'

  // Armadilha de somar rendimentos (só com mais de uma fonte e total acima da isenção):
  // 'isentas' quando cada fonte sozinha ficaria isenta; 'soma' quando a soma só piora a faixa e o redutor.
  let armadilha = null
  if (fontes.length > 1 && rendimento > REDUTOR_ANUAL.isencaoAte) {
    armadilha = fontes.every((f) => f.rendimento <= REDUTOR_ANUAL.isencaoAte) ? 'isentas' : 'soma'
  }

  return {
    fontes,
    rendimento,
    inss: totais.inss,
    retido: totais.retido,
    legais,
    simplificado,
    modelos,
    escolhido,
    ...usado,
    economia: round2(Math.abs(modelos.simplificado.devido - modelos.legais.devido)),
    faixaRedutor: faixaDoRedutor(rendimento),
    aliquotaEfetiva: rendimento > 0 ? usado.devido / rendimento : 0,
    saldo,
    valorSaldo: Math.abs(saldo),
    situacao,
    armadilha,
  }
}
