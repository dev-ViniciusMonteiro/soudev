'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Field, NumberInput } from '../ui'
import { brl, fmt } from '@/lib/br'
import { track } from '@/lib/analytics'
import { downloadBlob } from '@/lib/client'
import {
  DIAS,
  DIAS_LONGOS,
  DOMINGO,
  FECHADO,
  FOLGA,
  SEMANAS,
  SEMANAS_POR_MES,
  TRABALHA,
  calcular,
  dataDoDia,
  nomesDaEquipe,
  segundaDaSemana,
  validar,
} from '@/lib/escala52'

const CHAVE = 'soudev-escala-5x2'
const INICIAL = { funcionarios: '4', dias: '7', diaFechado: '6', horasAbertas: '10', minimo: '2', carga: '40', salario: '', nomes: '', inicio: '' }
const CAMPOS = ['funcionarios', 'dias', 'diaFechado', 'horasAbertas', 'minimo', 'carga', 'salario']
const ROTULO = { [TRABALHA]: 'trabalha', [FOLGA]: 'folga', [FECHADO]: 'fechado' }
const LETRA = { [TRABALHA]: 'T', [FOLGA]: 'F', [FECHADO]: '–' }

const AVISO =
  'Simulação: esta escala é um ponto de partida e não substitui orientação jurídica nem a convenção coletiva da sua categoria, que pode ter regras próprias de folga, domingo e hora extra. A emenda constitucional que acaba com a escala 6x1 muda as regras de jornada e descanso: confira a vigência e as regras de transição no texto oficial antes de aplicar.'

const ddmm = (data) => data.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })
const qtd = (n, um, varios) => `${fmt(n)} ${n === 1 ? um : varios}`
const horas = (n) => `${fmt(n, 1)} h`

/** Frases do resumo, usadas na tela, na imagem e na impressão. */
function frases(r) {
  const { dados, lacuna, sobra, horasFaltando, demanda, disponivel, turno, diasAbaixo, custo } = r
  const linhas = [
    `Demanda: ${dados.minimo} × ${dados.dias} dias = ${qtd(demanda, 'dia-pessoa', 'dias-pessoa')} por semana. Disponível: ${dados.funcionarios} × 5 = ${disponivel}. Turno de ${horas(turno)}.`,
    lacuna > 0
      ? `Lacuna: faltam ${qtd(lacuna, 'dia-pessoa', 'dias-pessoa')} por semana, ou ${horas(horasFaltando)} (${lacuna} × ${horas(turno)}).`
      : sobra > 0
        ? `Cobertura completa: sobram ${qtd(sobra, 'dia-pessoa', 'dias-pessoa')} por semana.`
        : 'Cobertura completa, na medida certa: nenhum dia-pessoa sobrando.',
  ]
  if (diasAbaixo.length) linhas.push(`${qtd(diasAbaixo.length, 'dia fica', 'dias ficam')} abaixo do mínimo de ${dados.minimo} nas 4 semanas (destacados na grade).`)
  if (custo && lacuna > 0) {
    linhas.push(`Opção 1, contratar ${qtd(custo.contratar, 'pessoa', 'pessoas')}: ${brl(custo.custoContratar)} por mês em salário, sem encargos.`)
    linhas.push(`Opção 2, hora extra a 50%: ${horas(custo.horasExtrasMes)} por mês × ${brl(custo.horaExtra)} = ${brl(custo.custoHoraExtra)} por mês.`)
  } else if (custo) {
    linhas.push(`Hora normal de ${brl(custo.hora)} e hora extra a 50% de ${brl(custo.horaExtra)}: não há custo extra para cobrir a escala.`)
  }
  return linhas
}

/** Desenha a escala num canvas para baixar em PNG. */
function desenharPng(r, nomes, inicio, endereco) {
  const FONTE = '"Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  const COR = { azul: '#0e359d', coral: '#e0434e', texto: '#0b1a3d', suave: '#55617f', linha: '#dfe5f2', azulSuave: '#eef2fb', coralSuave: '#fff0f1', abaixo: '#ffe1e3' }
  const n = nomes.length
  const pad = 40
  const nomeW = 200
  const cel = 40
  const vao = 12
  const linhaH = 34
  const domW = r.domingoAberto ? 90 : 0
  const W = pad * 2 + nomeW + SEMANAS * 7 * cel + (SEMANAS - 1) * vao + domW
  const resumo = frases(r)

  const medir = document.createElement('canvas').getContext('2d')
  const quebrar = (texto, largura, fonte) => {
    medir.font = fonte
    const saida = []
    let atual = ''
    for (const palavra of texto.split(' ')) {
      const teste = atual ? `${atual} ${palavra}` : palavra
      if (medir.measureText(teste).width > largura && atual) {
        saida.push(atual)
        atual = palavra
      } else atual = teste
    }
    if (atual) saida.push(atual)
    return saida
  }
  const fonteResumo = `16px ${FONTE}`
  const fonteAviso = `15px ${FONTE}`
  const linhasResumo = resumo.flatMap((frase) => quebrar(frase, W - pad * 2, fonteResumo))
  const linhasAviso = quebrar(AVISO, W - pad * 2 - 36, fonteAviso)

  const y0 = 170
  const yCobertura = y0 + n * linhaH + 6
  const yResumo = yCobertura + linhaH + 46
  const yAviso = yResumo + linhasResumo.length * 24 + 8
  const alturaAviso = linhasAviso.length * 21 + 26
  const H = yAviso + alturaAviso + 50

  const escala = 2
  const canvas = document.createElement('canvas')
  canvas.width = W * escala
  canvas.height = H * escala
  const ctx = canvas.getContext('2d')
  ctx.scale(escala, escala)
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, W, H)

  const caixa = (x, y, w, h, raio, preenchimento, borda) => {
    ctx.beginPath()
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, raio)
    else ctx.rect(x, y, w, h)
    if (preenchimento) {
      ctx.fillStyle = preenchimento
      ctx.fill()
    }
    if (borda) {
      ctx.strokeStyle = borda
      ctx.lineWidth = 1.5
      ctx.stroke()
    }
  }
  const texto = (t, x, y, fonte, cor, alinhamento = 'left') => {
    ctx.font = fonte
    ctx.fillStyle = cor
    ctx.textAlign = alinhamento
    ctx.fillText(t, x, y)
  }
  const xDia = (w, d) => pad + nomeW + w * (7 * cel + vao) + d * cel

  ctx.fillStyle = COR.azul
  ctx.fillRect(0, 0, W, 6)
  texto('Escala 5x2 · 4 semanas', pad, 58, `bold 30px ${FONTE}`, COR.azul)
  texto(meta(r), pad, 90, `16px ${FONTE}`, COR.suave)

  for (let w = 0; w < SEMANAS; w++) {
    const x = xDia(w, 0)
    const fim = dataDoDia(inicio, w, 6)
    const rotulo = inicio ? `Semana ${w + 1} · ${ddmm(dataDoDia(inicio, w, 0))} a ${ddmm(fim)}` : `Semana ${w + 1}`
    texto(rotulo, x + (7 * cel) / 2, 132, `bold 14px ${FONTE}`, COR.texto, 'center')
    for (let d = 0; d < 7; d++) {
      texto(DIAS[d], xDia(w, d) + cel / 2, 156, `bold 13px ${FONTE}`, d === DOMINGO ? COR.coral : COR.suave, 'center')
    }
  }
  if (domW) texto('Domingos', W - pad - domW / 2, 156, `bold 13px ${FONTE}`, COR.suave, 'center')

  nomes.forEach((nome, p) => {
    const y = y0 + p * linhaH
    if (p % 2 === 0) caixa(pad - 8, y, W - pad * 2 + 16, linhaH, 6, '#f8faff')
    texto(nome, pad, y + 22, `600 15px ${FONTE}`, COR.texto)
    for (let w = 0; w < SEMANAS; w++) {
      for (let d = 0; d < 7; d++) {
        const tipo = r.grade[p][w][d]
        const x = xDia(w, d) + 3
        if (tipo === TRABALHA) caixa(x, y + 4, cel - 6, linhaH - 8, 6, COR.azulSuave)
        else if (tipo === FOLGA) caixa(x, y + 4, cel - 6, linhaH - 8, 6, COR.coralSuave, '#ff9aa1')
        else caixa(x, y + 4, cel - 6, linhaH - 8, 6, '#eceff5')
        texto(LETRA[tipo], x + (cel - 6) / 2, y + 22, `bold 14px ${FONTE}`, tipo === TRABALHA ? COR.azul : tipo === FOLGA ? COR.coral : COR.suave, 'center')
      }
    }
    if (domW) texto(`${r.domingosTrabalhados[p]} de 4`, W - pad - domW / 2, y + 22, `bold 14px ${FONTE}`, COR.suave, 'center')
  })

  ctx.strokeStyle = COR.linha
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(pad - 8, yCobertura - 3)
  ctx.lineTo(W - pad + 8, yCobertura - 3)
  ctx.stroke()
  texto('Pessoas no dia', pad, yCobertura + 22, `bold 15px ${FONTE}`, COR.texto)
  r.cobertura.forEach((semana, w) =>
    semana.forEach((pessoas, d) => {
      const x = xDia(w, d) + 3
      const abaixo = pessoas !== null && pessoas < r.dados.minimo
      if (abaixo) caixa(x, yCobertura + 4, cel - 6, linhaH - 8, 6, COR.abaixo, COR.coral)
      texto(pessoas === null ? '–' : String(pessoas), x + (cel - 6) / 2, yCobertura + 22, `bold 15px ${FONTE}`, abaixo ? COR.coral : COR.texto, 'center')
    }),
  )

  texto('T = trabalha   F = folga   – = fechado   Número em vermelho = abaixo do mínimo', pad, yResumo - 18, `13px ${FONTE}`, COR.suave)
  linhasResumo.forEach((linha, i) => texto(linha, pad, yResumo + 8 + i * 24, fonteResumo, COR.texto))

  caixa(pad, yAviso, W - pad * 2, alturaAviso, 10, '#fff7e6', '#f5c26b')
  linhasAviso.forEach((linha, i) => texto(linha, pad + 18, yAviso + 26 + i * 21, fonteAviso, '#5c3d00'))

  texto(`${endereco}/ferramentas/escala-5x2-montador-folgas · simulação gerada no navegador`, pad, H - 20, `13px ${FONTE}`, COR.suave)
  return canvas
}

function meta(r) {
  const { dados, fechado, turno } = r
  const aberto = dados.dias === 7 ? 'aberto todos os dias' : `aberto 6 dias (fecha ${DIAS_LONGOS[fechado]})`
  return `${qtd(dados.funcionarios, 'funcionário', 'funcionários')} · ${aberto} · ${horas(dados.horasAbertas)} por dia · mínimo de ${dados.minimo} por dia · carga de ${fmt(dados.carga)} h (turno de ${horas(turno)})`
}

export default function Escala52() {
  const [f, setF] = useState(INICIAL)
  const [montada, setMontada] = useState(false)
  const [ocupado, setOcupado] = useState(false)
  const [falha, setFalha] = useState('')
  const [carregou, setCarregou] = useState(false)
  const areaRef = useRef(null)

  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE) || 'null')
      if (salvo && typeof salvo === 'object') {
        const limpo = {}
        for (const chave of Object.keys(INICIAL)) {
          if (typeof salvo[chave] === 'string' && salvo[chave].length <= 2000) limpo[chave] = salvo[chave]
        }
        setF((atual) => ({ ...atual, ...limpo }))
      }
    } catch {
      // armazenamento indisponível: segue com os valores padrão
    }
    setCarregou(true)
  }, [])

  useEffect(() => {
    if (!carregou) return
    try {
      localStorage.setItem(CHAVE, JSON.stringify(f))
    } catch {
      // modo privado ou cota cheia: a escala funciona sem salvar
    }
  }, [f, carregou])

  const set = (chave) => (event) => setF((atual) => ({ ...atual, [chave]: event.target.value }))

  const validacao = useMemo(() => validar(f), [f])
  const r = useMemo(() => (montada && validacao.ok ? calcular(validacao.dados) : null), [montada, validacao])
  const nomes = useMemo(() => (r ? nomesDaEquipe(f.nomes, r.dados.funcionarios) : []), [r, f.nomes])
  const inicio = useMemo(() => segundaDaSemana(f.inicio), [f.inicio])
  const erros = montada ? validacao.erros : {}
  const listaErros = CAMPOS.filter((c) => erros[c]).map((c) => erros[c])

  const montar = (event) => {
    event.preventDefault()
    setMontada(true)
    setFalha('')
    if (!validacao.ok) {
      const primeiro = CAMPOS.find((c) => validacao.erros[c])
      document.getElementById(`e52-${primeiro}`)?.focus()
      return
    }
    track('escala52_montar')
    requestAnimationFrame(() => areaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  const baixarPng = async () => {
    if (!r) return
    setOcupado(true)
    setFalha('')
    try {
      const canvas = desenharPng(r, nomes, inicio, window.location.host)
      const blob = await new Promise((ok, erro) => canvas.toBlob((b) => (b ? ok(b) : erro(new Error('png'))), 'image/png'))
      downloadBlob(blob, 'escala-5x2.png')
      track('escala52_png')
    } catch {
      setFalha('Não foi possível gerar a imagem neste navegador. Use o botão de imprimir / salvar PDF.')
    } finally {
      setOcupado(false)
    }
  }

  const imprimir = () => {
    const area = areaRef.current
    if (!area) return
    setFalha('')
    try {
      const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Escala 5x2</title><style>${VARIAVEIS}${CSS}${CSS_DOC}</style></head><body class="e52-doc">${area.outerHTML}</body></html>`
      const frame = document.createElement('iframe')
      frame.setAttribute('aria-hidden', 'true')
      frame.setAttribute('tabindex', '-1')
      frame.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'
      document.body.appendChild(frame)
      const doc = frame.contentWindow.document
      doc.open()
      doc.write(html)
      doc.close()
      const ir = () => {
        frame.contentWindow.focus()
        frame.contentWindow.print()
        setTimeout(() => frame.remove(), 1000)
      }
      if (doc.readyState === 'complete') setTimeout(ir, 300)
      else frame.onload = () => setTimeout(ir, 300)
      track('escala52_pdf')
    } catch {
      window.print()
    }
  }

  const erroCampo = (campo, dica) => (erros[campo] ? <span className="e52-erro-campo">{erros[campo]}</span> : dica)

  return (
    <div className="e52">
      <style>{CSS}</style>

      <p className="e52-aviso" role="note">
        <strong>Simulação.</strong> {AVISO.replace(/^Simulação: e/, 'E')}
      </p>

      <form className="tool-form" onSubmit={montar} noValidate aria-label="Dados da equipe e do horário">
        <div className="grid-2">
          <Field label="Número de funcionários" hint={erroCampo('funcionarios', 'De 1 a 30 pessoas.')}>
            <NumberInput id="e52-funcionarios" inputMode="numeric" value={f.funcionarios} onChange={set('funcionarios')} aria-invalid={Boolean(erros.funcionarios)} />
          </Field>
          <Field label="Dias de funcionamento por semana" hint={erroCampo('dias')}>
            <select id="e52-dias" value={f.dias} onChange={set('dias')} aria-invalid={Boolean(erros.dias)}>
              <option value="7">7 dias (abre todos os dias)</option>
              <option value="6">6 dias (fecha 1 dia)</option>
            </select>
          </Field>
          {f.dias === '6' && (
            <Field label="Dia em que fecha" hint={erroCampo('diaFechado', 'Esse dia conta como uma das 2 folgas de todos.')}>
              <select id="e52-diaFechado" value={f.diaFechado} onChange={set('diaFechado')} aria-invalid={Boolean(erros.diaFechado)}>
                {DIAS_LONGOS.map((dia, i) => (
                  <option key={dia} value={String(i)}>
                    {dia[0].toUpperCase() + dia.slice(1)}
                  </option>
                ))}
              </select>
            </Field>
          )}
          <Field label="Horas abertas por dia" hint={erroCampo('horasAbertas', 'Ex.: 10 (das 9h às 19h).')}>
            <NumberInput id="e52-horasAbertas" value={f.horasAbertas} onChange={set('horasAbertas')} aria-invalid={Boolean(erros.horasAbertas)} />
          </Field>
          <Field label="Pessoas mínimas por dia" hint={erroCampo('minimo', 'Quantas pessoas precisam trabalhar em cada dia aberto.')}>
            <NumberInput id="e52-minimo" inputMode="numeric" value={f.minimo} onChange={set('minimo')} aria-invalid={Boolean(erros.minimo)} />
          </Field>
          <Field label="Carga semanal de cada pessoa (horas)" hint={erroCampo('carga', 'Padrão de 40 h. O turno é a carga ÷ 5 dias.')}>
            <NumberInput id="e52-carga" value={f.carga} onChange={set('carga')} aria-invalid={Boolean(erros.carga)} />
          </Field>
          <Field label="Salário mensal (R$, opcional)" hint={erroCampo('salario', 'Para comparar contratar com pagar hora extra.')}>
            <NumberInput id="e52-salario" value={f.salario} onChange={set('salario')} placeholder="Ex.: 2.000,00" aria-invalid={Boolean(erros.salario)} />
          </Field>
          <Field label="Semana que começa em (opcional)" hint="Mostra as datas na escala. Começa sempre na segunda-feira.">
            <input id="e52-inicio" type="date" value={f.inicio} onChange={set('inicio')} />
          </Field>
        </div>
        <Field label="Nomes da equipe (opcional, um por linha)" hint="Ficam só neste navegador. Sem nome, a linha vira “Funcionário 1”, “Funcionário 2”…">
          <textarea id="e52-nomes" rows={3} value={f.nomes} onChange={set('nomes')} placeholder={'Ana\nBruno\nCarla'} />
        </Field>
        <div className="e52-acoes">
          <button type="submit" className="btn btn-primary">
            Montar escala
          </button>
        </div>
      </form>

      {listaErros.length > 0 && (
        <div className="e52-erros" role="alert">
          <strong>Confira os dados para montar a escala:</strong>
          <ul>
            {listaErros.map((erro) => (
              <li key={erro}>{erro}</li>
            ))}
          </ul>
        </div>
      )}

      {r && (
        <>
          <section ref={areaRef} className="e52-resultado print-area" aria-labelledby="e52-titulo">
            <header className="e52-cabeca">
              <h2 id="e52-titulo">Escala 5x2 · 4 semanas</h2>
              <p>{meta(r)}</p>
            </header>

            <Grade r={r} nomes={nomes} inicio={inicio} />

            <ul className="e52-legenda" aria-label="Legenda">
              <li><span className="e52-chip e52-T">T</span> trabalha</li>
              <li><span className="e52-chip e52-F">F</span> folga</li>
              {r.fechado >= 0 && <li><span className="e52-chip e52-X">–</span> fechado</li>}
              <li><span className="e52-chip e52-abaixo">1</span> abaixo do mínimo</li>
            </ul>

            <Resumo r={r} nomes={nomes} />

            <p className="e52-aviso e52-so-impressao">{AVISO}</p>
          </section>

          <div className="e52-acoes">
            <button type="button" className="btn btn-primary" onClick={baixarPng} disabled={ocupado}>
              {ocupado ? 'Gerando imagem…' : 'Baixar imagem (PNG)'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={imprimir}>
              Imprimir / salvar PDF
            </button>
          </div>
          {falha && (
            <p className="e52-erros" role="alert">
              {falha}
            </p>
          )}
        </>
      )}

      {/* Pedido do Vinicius: link para o currículo, onde dá para mandar mensagem. Sem chamada de venda nem evento de conversão. */}
      <aside className="e52-cta" aria-label="Quem fez esta ferramenta">
        <p>Ferramenta feita por Vinicius Monteiro, desenvolvedor do soudev. Dúvidas ou sugestões? No currículo dá para mandar uma mensagem.</p>
        <Link href="/curriculo#contato" className="btn btn-ghost">
          Ver currículo e falar comigo
        </Link>
      </aside>
    </div>
  )
}

function Grade({ r, nomes, inicio }) {
  const { grade, cobertura, dados, domingoAberto, domingosTrabalhados } = r
  const semanas = [...Array(SEMANAS).keys()]
  const dias = [...Array(7).keys()]
  return (
    <div className="e52-rolagem" role="region" aria-label="Grade da escala (role para o lado)" tabIndex={0}>
      <table className="e52-tabela">
        <caption className="e52-sr">
          Escala 5x2 de 4 semanas: cada linha é uma pessoa e cada coluna um dia. A última linha mostra quantas pessoas trabalham em cada dia.
        </caption>
        <thead>
          <tr>
            <th rowSpan={2} scope="col" className="e52-nome">
              Equipe
            </th>
            {semanas.map((w) => (
              <th key={w} colSpan={7} scope="colgroup" className="e52-semana e52-ini">
                Semana {w + 1}
                {inicio && (
                  <small>
                    {ddmm(dataDoDia(inicio, w, 0))} a {ddmm(dataDoDia(inicio, w, 6))}
                  </small>
                )}
              </th>
            ))}
            {domingoAberto && (
              <th rowSpan={2} scope="col" className="e52-tot e52-ini">
                Domingos
                <small>trabalhados</small>
              </th>
            )}
          </tr>
          <tr>
            {semanas.map((w) =>
              dias.map((d) => (
                <th key={`${w}-${d}`} scope="col" className={`e52-diah${d === 0 ? ' e52-ini' : ''}${d === DOMINGO ? ' e52-dom' : ''}`}>
                  {DIAS[d]}
                  {inicio && <small>{dataDoDia(inicio, w, d).getDate()}</small>}
                </th>
              )),
            )}
          </tr>
        </thead>
        <tbody>
          {grade.map((linha, p) => (
            <tr key={p}>
              <th scope="row" className="e52-nome" title={nomes[p]}>
                {nomes[p]}
              </th>
              {semanas.map((w) =>
                dias.map((d) => {
                  const tipo = linha[w][d]
                  return (
                    <td key={`${w}-${d}`} className={`e52-c e52-${tipo}${d === 0 ? ' e52-ini' : ''}`}>
                      <span aria-hidden="true">{LETRA[tipo]}</span>
                      <span className="e52-sr">{ROTULO[tipo]}</span>
                    </td>
                  )
                }),
              )}
              {domingoAberto && <td className="e52-tot e52-ini">{domingosTrabalhados[p]} de 4</td>}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" className="e52-nome">
              Pessoas no dia
            </th>
            {semanas.map((w) =>
              dias.map((d) => {
                const pessoas = cobertura[w][d]
                const abaixo = pessoas !== null && pessoas < dados.minimo
                return (
                  <td key={`${w}-${d}`} className={`e52-cob${d === 0 ? ' e52-ini' : ''}${abaixo ? ' e52-abaixo' : ''}`}>
                    {pessoas === null ? '–' : pessoas}
                    {abaixo && <span className="e52-sr"> (abaixo do mínimo de {dados.minimo})</span>}
                  </td>
                )
              }),
            )}
            {domingoAberto && <td className="e52-ini" />}
          </tr>
        </tfoot>
      </table>
    </div>
  )
}

function Resumo({ r, nomes }) {
  const { dados, lacuna, sobra, horasFaltando, demanda, disponivel, turno, diasAbaixo, custo, turnosParaCobrir, domingoAberto } = r

  const porSemana = [...Array(SEMANAS).keys()]
    .map((w) => ({ w, dias: diasAbaixo.filter((item) => item.semana === w) }))
    .filter((item) => item.dias.length)

  // No comércio, a folga precisa cair no domingo ao menos uma vez a cada 3 semanas (Lei 10.101/2000).
  const semFolgaNoDomingo = domingoAberto ? nomes.filter((_, p) => r.domingosSeguidos[p] >= 3) : []

  return (
    <div className="e52-resumo">
      <div className="e52-numeros">
        <div>
          <span>Demanda por semana</span>
          <strong>{qtd(demanda, 'dia-pessoa', 'dias-pessoa')}</strong>
          <small>
            {dados.minimo} pessoa{dados.minimo === 1 ? '' : 's'} × {dados.dias} dias
          </small>
        </div>
        <div>
          <span>Disponível por semana</span>
          <strong>{qtd(disponivel, 'dia-pessoa', 'dias-pessoa')}</strong>
          <small>{dados.funcionarios} × 5 dias</small>
        </div>
        <div className={lacuna > 0 ? 'e52-num-falta' : 'e52-num-ok'}>
          <span>Lacuna por semana</span>
          <strong>{lacuna > 0 ? qtd(lacuna, 'dia-pessoa', 'dias-pessoa') : 'Nenhuma'}</strong>
          <small>{lacuna > 0 ? `${horas(horasFaltando)} (turno de ${horas(turno)})` : `Turno de ${horas(turno)}`}</small>
        </div>
      </div>

      {lacuna > 0 ? (
        <p className="e52-status e52-status-falta">
          Faltam {qtd(lacuna, 'dia-pessoa', 'dias-pessoa')} por semana, ou {horas(horasFaltando)} ({lacuna} × {horas(turno)}). Com 5 dias de
          trabalho por pessoa, não dá para cobrir o mínimo de {dados.minimo} em todos os dias.
        </p>
      ) : (
        <p className="e52-status e52-status-ok">
          Cobertura completa: todos os dias têm pelo menos {qtd(dados.minimo, 'pessoa', 'pessoas')}
          {sobra > 0 ? ` e ainda sobram ${qtd(sobra, 'dia-pessoa', 'dias-pessoa')} por semana, que reforçam os dias mais cheios.` : ', sem nenhuma sobra.'}
        </p>
      )}

      {porSemana.length > 0 && (
        <div className="e52-bloco">
          <h3>Dias com menos gente que o mínimo</h3>
          <ul className="e52-lista">
            {porSemana.map(({ w, dias }) => (
              <li key={w}>
                <strong>Semana {w + 1}:</strong> {dias.map((item) => `${DIAS_LONGOS[item.dia]} (${item.pessoas} de ${dados.minimo})`).join(', ')}
              </li>
            ))}
          </ul>
        </div>
      )}

      {custo ? (
        lacuna > 0 ? (
          <div className="e52-bloco">
            <h3>Quanto custa cobrir a lacuna</h3>
            <div className="e52-opcoes">
              <div className="e52-opcao">
                <span>Opção 1 · contratar</span>
                <strong>{brl(custo.custoContratar)}</strong>
                <p>
                  {qtd(custo.contratar, 'pessoa a mais', 'pessoas a mais')} com salário de {brl(dados.salario)}. Com{' '}
                  {dados.funcionarios + custo.contratar} pessoas a escala fecha o mínimo em todos os dias. Valor sem encargos (INSS patronal,
                  FGTS, férias e 13º), que aumentam o custo real.
                </p>
              </div>
              <div className="e52-opcao">
                <span>Opção 2 · hora extra a 50%</span>
                <strong>{brl(custo.custoHoraExtra)}</strong>
                <p>
                  {horas(horasFaltando)} por semana × {SEMANAS_POR_MES} semanas = {horas(custo.horasExtrasMes)} por mês. Hora normal de {brl(custo.hora)}{' '}
                  ({brl(dados.salario)} ÷ {fmt(dados.carga * SEMANAS_POR_MES)} h) e hora extra de {brl(custo.horaExtra)}. Dá cerca de{' '}
                  {horas(horasFaltando / dados.funcionarios)} extras por pessoa por semana.
                </p>
              </div>
            </div>
            <p className="e52-nota">
              Cobrir um turno inteiro com hora extra esbarra no limite de 2 horas extras por dia da CLT, e o trabalho no dia de descanso sem folga
              compensatória costuma ser pago em dobro. Use a opção 2 como piso de comparação. Para conferir o valor exato das horas extras, use a{' '}
              <Link href="/ferramentas/calculadora-horas-extras">calculadora de horas extras</Link>.
            </p>
          </div>
        ) : (
          <p className="e52-nota">
            Hora normal de {brl(custo.hora)} ({brl(dados.salario)} ÷ {fmt(dados.carga * SEMANAS_POR_MES)} h) e hora extra a 50% de {brl(custo.horaExtra)}.
            Como a equipe cobre o mínimo, não há custo extra para fechar a escala.
          </p>
        )
      ) : (
        <p className="e52-nota">Informe o salário mensal para comparar o custo de contratar com o de pagar hora extra.</p>
      )}

      {turnosParaCobrir > 1 && dados.minimo < turnosParaCobrir && (
        <p className="e52-nota">
          Com turno de {horas(turno)} e {horas(dados.horasAbertas)} abertas, uma pessoa não cobre o dia inteiro: para ter alguém do abrir ao fechar, são
          precisas pelo menos {turnosParaCobrir} pessoas por dia em horários escalonados.
        </p>
      )}

      {semFolgaNoDomingo.length > 0 && (
        <p className="e52-nota">
          Atenção aos domingos: {semFolgaNoDomingo.join(', ')} {semFolgaNoDomingo.length === 1 ? 'chega' : 'chegam'} a 3 ou mais domingos seguidos de
          trabalho quando a escala se repete. No comércio, a lei (Lei 10.101/2000) pede que a folga caia no domingo pelo menos uma vez a cada 3
          semanas; confira também a convenção da sua categoria. Para cumprir, cada pessoa precisa folgar 2 domingos a cada 4 semanas, o que
          costuma exigir mais gente ou um mínimo menor no domingo.
        </p>
      )}
    </div>
  )
}

// Cores do tema para o documento de impressão, que não carrega o CSS do site.
const VARIAVEIS = `:root{--text:#0b1a3d;--muted:#55617f;--panel:#fff;--panel-2:#eef2fb;--line:#dfe5f2;--line-strong:#c3cde4;--accent:#0e359d;--azul:#0e359d;--azul-suave:#eef2fb;--coral:#ff606a;--coral-escuro:#e0434e;--coral-suave:#fff0f1;--radius:12px;--radius-lg:18px}`

const CSS = `
.e52{position:relative;display:flex;flex-direction:column;gap:18px;min-width:0;max-width:100%}
.e52-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.e52-aviso{margin:0;padding:12px 14px;border-radius:var(--radius);background:#fff7e6;border:1px solid #f5c26b;color:#5c3d00;font-size:.9rem;line-height:1.5}
.e52-aviso strong{color:#3d2900}
.e52-so-impressao{display:none}
.e52-erros{margin:0;padding:12px 14px;border-radius:var(--radius);background:var(--coral-suave);border:1px solid #ff9aa1;color:#8a1c24;font-size:.92rem}
.e52-erros ul{margin:6px 0 0;padding-left:18px}
.e52-erro-campo{color:#b42330;font-weight:600}
.e52 [aria-invalid='true']{border-color:#e0434e;box-shadow:0 0 0 3px rgba(224,67,78,.15)}
.e52-acoes{display:flex;flex-wrap:wrap;gap:10px}
.e52-acoes .btn{flex:0 1 auto;min-height:44px}
.e52-resultado{display:flex;flex-direction:column;gap:16px;padding:18px;border:1px solid var(--line);border-radius:var(--radius-lg);background:var(--panel);min-width:0;scroll-margin-top:90px}
.e52-cabeca h2{margin:0;font-size:1.3rem;color:var(--azul)}
.e52-cabeca p{margin:4px 0 0;color:var(--muted);font-size:.9rem}
.e52-rolagem{position:relative;overflow-x:auto;max-width:100%;border:1px solid var(--line);border-radius:var(--radius);-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.e52-rolagem:focus-visible{outline:3px solid rgba(255,96,106,.55);outline-offset:2px}
.e52-tabela{border-collapse:separate;border-spacing:0;font-size:.85rem;min-width:100%;color:var(--text)}
.e52-tabela th,.e52-tabela td{text-align:center;padding:0;border-bottom:1px solid var(--line)}
.e52-tabela thead th{background:var(--panel-2);font-weight:700;padding:6px 4px;white-space:nowrap}
.e52-tabela small{display:block;font-weight:500;color:var(--muted);font-size:.72rem}
.e52-tabela .e52-ini{border-left:2px solid var(--line-strong)}
.e52-tabela .e52-dom{color:var(--coral-escuro)}
.e52-nome{position:sticky;left:0;z-index:1;background:var(--panel);text-align:left!important;padding:6px 10px!important;min-width:110px;max-width:170px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;border-right:1px solid var(--line)}
.e52-tabela thead .e52-nome,.e52-tabela tfoot .e52-nome{background:var(--panel-2);z-index:2}
.e52-c{min-width:34px;height:36px}
.e52-c>span[aria-hidden],.e52-chip{display:grid;place-items:center;margin:4px 3px;height:26px;border-radius:7px;font-weight:700;font-size:.8rem}
.e52-T>span[aria-hidden],.e52-chip.e52-T{background:var(--azul-suave);color:var(--azul)}
.e52-F>span[aria-hidden],.e52-chip.e52-F{background:var(--coral-suave);color:var(--coral-escuro);box-shadow:inset 0 0 0 1px #ff9aa1}
.e52-X>span[aria-hidden],.e52-chip.e52-X{background:repeating-linear-gradient(45deg,#f1f3f8 0 4px,#e6e9f1 4px 8px);color:var(--muted)}
.e52-tabela tfoot th,.e52-tabela tfoot td{font-weight:700;padding:8px 4px;background:var(--panel-2);border-bottom:0}
.e52-tabela td.e52-abaixo,.e52-chip.e52-abaixo{background:#ffe1e3;color:#b42330;box-shadow:inset 0 0 0 2px var(--coral-escuro)}
.e52-tot{font-weight:700;color:var(--muted);min-width:78px;padding:0 6px!important;white-space:nowrap}
.e52-legenda{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0;padding:0;list-style:none;font-size:.82rem;color:var(--muted)}
.e52-legenda li{display:flex;align-items:center;gap:6px}
.e52-chip{display:inline-grid;width:24px;height:22px;margin:0}
.e52-resumo{display:flex;flex-direction:column;gap:14px}
.e52-numeros{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
.e52-numeros>div{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel)}
.e52-numeros span{font-size:.82rem;color:var(--muted)}
.e52-numeros strong{font-size:1.2rem;color:var(--text)}
.e52-numeros small{font-size:.8rem;color:var(--muted)}
.e52-numeros .e52-num-falta{border-color:#ff9aa1;background:var(--coral-suave)}
.e52-numeros .e52-num-falta strong{color:#b42330}
.e52-numeros .e52-num-ok{border-color:#7fd3a0;background:#effaf3}
.e52-numeros .e52-num-ok strong{color:#14532d}
.e52-status{margin:0;padding:12px 14px;border-radius:var(--radius);font-weight:600;line-height:1.5}
.e52-status-ok{background:#effaf3;border:1px solid #7fd3a0;color:#14532d}
.e52-status-falta{background:var(--coral-suave);border:1px solid #ff9aa1;color:#8a1c24}
.e52-bloco h3{margin:0 0 8px;font-size:1rem;color:var(--text)}
.e52-lista{margin:0;padding-left:18px;font-size:.9rem;line-height:1.6;color:var(--text)}
.e52-opcoes{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.e52-opcao{display:flex;flex-direction:column;gap:4px;padding:14px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel)}
.e52-opcao span{font-size:.82rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}
.e52-opcao strong{font-size:1.5rem;color:var(--azul)}
.e52-opcao p{margin:0;font-size:.86rem;line-height:1.5;color:var(--muted)}
.e52-nota{margin:0;font-size:.88rem;line-height:1.55;color:var(--muted)}
.e52-nota a{color:var(--azul);font-weight:600}
.e52-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;padding:16px 18px;border-radius:var(--radius-lg);background:var(--azul-suave);border:1px solid rgba(14,53,157,.15)}
.e52-cta p{margin:0;flex:1 1 280px;font-size:.93rem;line-height:1.5;color:var(--text)}
.e52-cta .btn{min-height:44px}
@media (max-width:640px){
  .e52-resultado{padding:12px}
  .e52-acoes .btn,.e52-cta .btn{flex:1 1 100%}
  .e52-nome{min-width:96px;max-width:120px}
}
@media print{
  .e52-rolagem{overflow:visible;border:0}
  .e52-nome{position:static}
  .e52-so-impressao{display:block}
  .e52-tabela,.e52-resumo{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}
`

// Folha do documento de impressão: A4 deitado, tudo cabendo na largura.
const CSS_DOC = `
@page{size:A4 landscape;margin:10mm}
html,body{margin:0;background:#fff;color:#0b1a3d;font-family:"Segoe UI",Roboto,Helvetica,Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.e52-resultado{border:0;padding:0;gap:10px}
.e52-cabeca h2{font-size:16pt}
.e52-cabeca p{font-size:9pt}
.e52-rolagem{overflow:visible;border:0}
.e52-tabela{width:100%;font-size:7.5pt}
.e52-tabela thead th{padding:3px 1px}
.e52-nome{position:static;min-width:0;max-width:110px;padding:3px 6px!important}
.e52-c{min-width:0;height:22px}
.e52-c>span[aria-hidden]{height:16px;margin:2px 1px;font-size:7pt;border-radius:4px}
.e52-tot{min-width:0}
.e52-tabela tfoot th,.e52-tabela tfoot td{padding:4px 1px}
.e52-legenda,.e52-nota,.e52-lista,.e52-status,.e52-aviso{font-size:8.5pt}
.e52-numeros{grid-template-columns:repeat(3,1fr)}
.e52-numeros strong,.e52-opcao strong{font-size:12pt}
.e52-opcao p{font-size:8pt}
.e52-so-impressao{display:block}
.e52-tabela tr,.e52-bloco,.e52-numeros,.e52-aviso{break-inside:avoid}
`
