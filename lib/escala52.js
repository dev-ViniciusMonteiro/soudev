// Escala 5x2: cada pessoa trabalha 5 dias e folga 2 por semana, com rodízio de folgas.
// Lógica pura, sem React: validação, montagem da grade de 4 semanas, cobertura e custo.

import { parseNumber } from './br'

export const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
export const DIAS_LONGOS = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo']
export const DOMINGO = 6
export const SEMANAS = 4
export const DIAS_TRABALHO = 5
/** Mês de 5 semanas: a mesma conta que dá 200 h mensais para 40 h semanais (inclui o descanso remunerado). */
export const SEMANAS_POR_MES = 5
export const ADICIONAL_HORA_EXTRA = 0.5

export const TRABALHA = 'T'
export const FOLGA = 'F'
export const FECHADO = 'X'

export const LIMITES = {
  funcionarios: [1, 30],
  horasAbertas: [1, 24],
  minimo: [1, 30],
  carga: [1, 44],
}

const dentro = (n, [min, max]) => Number.isFinite(n) && n >= min && n <= max

/**
 * Confere o formulário (valores em texto, como vêm dos campos).
 * Devolve { ok, erros: { campo: mensagem }, dados } com os números já convertidos.
 */
export function validar(f) {
  const erros = {}

  const funcionarios = parseNumber(f.funcionarios)
  if (!Number.isInteger(funcionarios) || !dentro(funcionarios, LIMITES.funcionarios)) {
    erros.funcionarios = 'Informe o número de funcionários: um número inteiro de 1 a 30.'
  }

  const dias = Number(f.dias)
  if (dias !== 6 && dias !== 7) erros.dias = 'Escolha se o negócio abre 6 ou 7 dias por semana.'

  const diaFechado = dias === 6 ? Number(f.diaFechado) : -1
  if (dias === 6 && !(Number.isInteger(diaFechado) && diaFechado >= 0 && diaFechado <= 6)) {
    erros.diaFechado = 'Escolha o dia da semana em que o negócio fica fechado.'
  }

  const horasAbertas = parseNumber(f.horasAbertas)
  if (!dentro(horasAbertas, LIMITES.horasAbertas)) erros.horasAbertas = 'Informe quantas horas o negócio fica aberto por dia: de 1 a 24.'

  const minimo = parseNumber(f.minimo)
  if (!Number.isInteger(minimo) || !dentro(minimo, LIMITES.minimo)) {
    erros.minimo = 'Informe as pessoas mínimas por dia: um número inteiro de 1 a 30.'
  }

  const carga = parseNumber(f.carga)
  if (!dentro(carga, LIMITES.carga)) erros.carga = 'Informe a carga semanal de cada pessoa: de 1 a 44 horas.'

  const textoSalario = String(f.salario ?? '').trim()
  const salario = textoSalario ? parseNumber(textoSalario) : 0
  if (textoSalario && !(Number.isFinite(salario) && salario > 0 && salario <= 1_000_000)) {
    erros.salario = 'O salário é opcional, mas, se informado, precisa ser um valor maior que zero (ex.: 2.000,00).'
  }

  const ok = Object.keys(erros).length === 0
  return { ok, erros, dados: ok ? { funcionarios, dias, diaFechado, horasAbertas, minimo, carga, salario } : null }
}

/** Reparte `total` itens entre `semanas` de forma espalhada: true nas semanas que recebem um. */
const espalhar = (semana, total) => (semana * total) % SEMANAS < total

/**
 * Monta a grade: grade[pessoa][semana][dia] = 'T' (trabalha), 'F' (folga) ou 'X' (fechado).
 *
 * Em cada semana as folgas são repartidas igualmente entre os dias abertos (no máximo 1 de
 * diferença entre os dias). Os dias que recebem uma folga a mais giram de semana para semana.
 * O domingo, quando aberto, vai primeiro para quem folgou menos domingos até ali, e recebe a
 * folga a mais nas semanas necessárias para cada pessoa folgar ao menos um domingo no mês.
 * Na hora de escolher a outra folga, a escala prefere dias colados (folga de dois dias seguidos).
 */
export function montarEscala({ funcionarios: n, dias, diaFechado = DOMINGO }) {
  const fechado = dias === 6 ? diaFechado : -1
  const abertos = [0, 1, 2, 3, 4, 5, 6].filter((d) => d !== fechado)
  const domingoAberto = fechado !== DOMINGO
  const outros = abertos.filter((d) => d !== DOMINGO)
  const folgasNoAberto = fechado >= 0 ? 1 : 2

  const totalFolgas = n * folgasNoAberto
  const base = Math.floor(totalFolgas / abertos.length)
  const extra = totalFolgas % abertos.length
  const semanasDomingoExtra = domingoAberto && extra > 0 ? Math.min(SEMANAS, Math.max(0, n - SEMANAS * base)) : 0

  const domingosDeFolga = Array(n).fill(0)
  const grade = Array.from({ length: n }, () => [])
  let anterior = Array.from({ length: n }, () => new Set())
  let cursor = 0
  let vezDomingo = 0

  const colado = (d, folgas) => [(d + 1) % 7, (d + 6) % 7].some((v) => folgas.has(v) || v === fechado)

  for (let w = 0; w < SEMANAS; w++) {
    // Quantas folgas cada dia recebe nesta semana.
    const cota = Array(7).fill(0)
    for (const d of abertos) cota[d] = base
    let sobra = extra
    if (domingoAberto && sobra > 0 && espalhar(w, semanasDomingoExtra)) {
      cota[DOMINGO]++
      sobra--
    }
    for (let j = 0; j < sobra; j++) cota[outros[(cursor + j) % outros.length]]++
    cursor = (cursor + sobra) % outros.length

    const folgas = Array.from({ length: n }, () => new Set())

    // Domingo: quem folgou menos domingos vai primeiro; empate gira a partir de quem vem na vez.
    if (domingoAberto && cota[DOMINGO] > 0) {
      const giro = (p) => (p - vezDomingo + n) % n
      const ordem = [...Array(n).keys()].sort((a, b) => domingosDeFolga[a] - domingosDeFolga[b] || giro(a) - giro(b))
      for (const p of ordem.slice(0, cota[DOMINGO])) {
        folgas[p].add(DOMINGO)
        domingosDeFolga[p]++
      }
      vezDomingo = (vezDomingo + cota[DOMINGO]) % n
      cota[DOMINGO] = 0
    }

    // Demais folgas: cada pessoa pega o dia com mais folgas sobrando (guloso de Gale-Ryser, que
    // sempre fecha a conta), e no empate prefere o dia colado à outra folga e depois o da semana anterior.
    // Quem já tem folga no domingo escolhe primeiro, para conseguir sábado ou segunda.
    const ordem = [...Array(n).keys()].sort((a, b) => folgas[b].size - folgas[a].size || ((a - w + n) % n) - ((b - w + n) % n))
    for (const p of ordem) {
      while (folgas[p].size < folgasNoAberto) {
        const livres = outros.filter((d) => !folgas[p].has(d))
        const comCota = livres.filter((d) => cota[d] > 0)
        const candidatos = comCota.length ? comCota : livres
        const giro = (d) => (d - 2 * p - w + 70) % 7
        candidatos.sort(
          (a, b) =>
            cota[b] - cota[a] ||
            Number(colado(b, folgas[p])) - Number(colado(a, folgas[p])) ||
            Number(anterior[p].has(b)) - Number(anterior[p].has(a)) ||
            giro(a) - giro(b),
        )
        const dia = candidatos[0]
        folgas[p].add(dia)
        cota[dia] = Math.max(0, cota[dia] - 1)
      }
    }

    for (let p = 0; p < n; p++) {
      grade[p][w] = Array.from({ length: 7 }, (_, d) => (d === fechado ? FECHADO : folgas[p].has(d) ? FOLGA : TRABALHA))
    }
    anterior = folgas
  }

  return { grade, abertos, fechado, domingoAberto }
}

/** Monta a escala e calcula cobertura, lacuna e custo a partir dos dados já validados. */
export function calcular(dados) {
  const { funcionarios: n, dias, horasAbertas, minimo, carga, salario } = dados
  const escala = montarEscala(dados)
  const { grade, fechado, domingoAberto } = escala

  // Pessoas trabalhando em cada dia de cada semana (null quando fechado).
  const cobertura = Array.from({ length: SEMANAS }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => (d === fechado ? null : grade.reduce((t, linha) => t + (linha[w][d] === TRABALHA ? 1 : 0), 0))),
  )

  const diasAbaixo = []
  cobertura.forEach((semana, w) =>
    semana.forEach((pessoas, d) => {
      if (pessoas !== null && pessoas < minimo) diasAbaixo.push({ semana: w, dia: d, pessoas, faltam: minimo - pessoas })
    }),
  )

  const turno = carga / DIAS_TRABALHO
  const demanda = minimo * dias
  const disponivel = n * DIAS_TRABALHO
  const lacuna = Math.max(0, demanda - disponivel)
  const sobra = Math.max(0, disponivel - demanda)
  const horasFaltando = lacuna * turno

  const domingosTrabalhados = domingoAberto ? grade.map((linha) => linha.filter((semana) => semana[DOMINGO] === TRABALHA).length) : null

  // Maior sequência de domingos trabalhados seguidos, contando que a escala de 4 semanas se repete.
  const domingosSeguidos = domingoAberto
    ? grade.map((linha) => {
        const trabalha = linha.map((semana) => semana[DOMINGO] === TRABALHA)
        if (trabalha.every(Boolean)) return Infinity
        let maior = 0
        let atual = 0
        for (let i = 0; i < SEMANAS * 2; i++) {
          atual = trabalha[i % SEMANAS] ? atual + 1 : 0
          maior = Math.max(maior, atual)
        }
        return maior
      })
    : null

  // Quantas pessoas por dia são precisas para ter alguém em todo o horário aberto.
  const turnosParaCobrir = Math.ceil(horasAbertas / turno - 1e-9)

  let custo = null
  if (salario > 0) {
    const hora = salario / (carga * SEMANAS_POR_MES)
    const horaExtra = hora * (1 + ADICIONAL_HORA_EXTRA)
    const contratar = Math.ceil(lacuna / DIAS_TRABALHO)
    const horasExtrasMes = horasFaltando * SEMANAS_POR_MES
    custo = {
      hora,
      horaExtra,
      contratar,
      custoContratar: contratar * salario,
      horasExtrasMes,
      custoHoraExtra: horasExtrasMes * horaExtra,
    }
  }

  return {
    ...escala,
    dados,
    cobertura,
    diasAbaixo,
    turno,
    demanda,
    disponivel,
    lacuna,
    sobra,
    horasFaltando,
    domingosTrabalhados,
    domingosSeguidos,
    turnosParaCobrir,
    custo,
  }
}

/** Nomes da equipe: um por linha; o que faltar vira "Funcionário N". */
export function nomesDaEquipe(texto, n) {
  const linhas = String(texto ?? '')
    .split(/\r?\n/)
    .map((nome) => nome.trim().slice(0, 24))
  return Array.from({ length: n }, (_, i) => linhas[i] || `Funcionário ${i + 1}`)
}

/** Segunda-feira da semana da data (AAAA-MM-DD), ou null se a data for inválida. */
export function segundaDaSemana(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso ?? ''))) return null
  const data = new Date(`${iso}T12:00:00`)
  if (Number.isNaN(data.getTime())) return null
  data.setDate(data.getDate() - ((data.getDay() + 6) % 7))
  return data
}

/** Data de um dia da escala (semana 0-3, dia 0-6) a partir da segunda-feira inicial. */
export function dataDoDia(inicio, semana, dia) {
  if (!inicio) return null
  const data = new Date(inicio)
  data.setDate(data.getDate() + semana * 7 + dia)
  return data
}
