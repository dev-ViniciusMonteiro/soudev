'use client'

import { useId, useRef, useState } from 'react'
import { Field, Notice, NumberInput, Rows, Stats } from '../ui'
import { brl, fmt } from '@/lib/br'
import {
  ANO_BASE,
  ANO_DECLARACAO,
  DEDUCAO_DEPENDENTE_ANUAL,
  DESCONTO_SIMPLIFICADO,
  LIMITE_INSTRUCAO_POR_PESSOA,
  MAX_FONTES,
  REDUTOR_ANUAL,
  calcularIrpfAnual,
  fonteVazia,
  validarEntradas,
} from '@/lib/irpf-anual'
import './simulador-ir.css'

const GLOBAIS_INICIAIS = { dependentes: '0', pensao: '', pgbl: '', medicas: '', instrucao: '' }
const CAMPOS_FONTE = [
  ['rendimento', 'Rendimento tributável no ano (R$)', 'Salários, férias e outros rendimentos tributáveis do ano, sem o 13º.'],
  ['inss', 'INSS retido no ano (R$)', 'Contribuição previdenciária oficial.'],
  ['ir', 'IR retido na fonte no ano (R$)', 'Imposto que a empresa já descontou.'],
]

const temValor = (texto) => String(texto ?? '').trim() !== '' && String(texto).trim() !== '0'

function textoDoRedutor(r) {
  if (r.impostoTabela === 0) return 'A base de cálculo ficou na faixa isenta da tabela, então não há imposto para reduzir.'
  if (r.faixaRedutor === 'isento') return `Como o rendimento tributável do ano ficou em até ${brl(REDUTOR_ANUAL.isencaoAte)}, o redutor zera o imposto.`
  if (r.faixaRedutor === 'gradual') {
    return `Entre ${brl(REDUTOR_ANUAL.isencaoAte)} e ${brl(REDUTOR_ANUAL.gradualAte)} o redutor diminui aos poucos: ${fmt(REDUTOR_ANUAL.constante)} − ${fmt(REDUTOR_ANUAL.fator, 6)} × ${fmt(r.rendimento)} = ${brl(r.redutor)}.`
  }
  return `Acima de ${brl(REDUTOR_ANUAL.gradualAte)} de rendimento no ano não há redutor: vale só a tabela progressiva.`
}

export default function SimuladorIr2027() {
  const uid = useId()
  const proximoId = useRef(2)
  const addRef = useRef(null)
  const [fontes, setFontes] = useState(() => [{ id: 1, ...fonteVazia() }])
  const [globais, setGlobais] = useState(GLOBAIS_INICIAIS)
  const [aviso, setAviso] = useState('')

  const mudarFonte = (id, campo, valor) => setFontes((lista) => lista.map((f) => (f.id === id ? { ...f, [campo]: valor } : f)))
  const mudarGlobal = (campo, valor) => setGlobais((atual) => ({ ...atual, [campo]: valor }))

  const adicionar = () => {
    if (fontes.length >= MAX_FONTES) return
    const id = proximoId.current++
    setFontes((lista) => [...lista, { id, ...fonteVazia() }])
    setAviso(`Fonte ${fontes.length + 1} adicionada.`)
    // Leva o foco para o rendimento da nova fonte.
    requestAnimationFrame(() => document.getElementById(`${uid}-${id}-rendimento`)?.focus())
  }

  const remover = (id) => {
    if (fontes.length <= 1) return
    const indice = fontes.findIndex((f) => f.id === id)
    setFontes((lista) => lista.filter((f) => f.id !== id))
    setAviso(`Fonte ${indice + 1} removida. Restam ${fontes.length - 1}.`)
    requestAnimationFrame(() => addRef.current?.focus())
  }

  const limpar = () => {
    proximoId.current = 2
    setFontes([{ id: 1, ...fonteVazia() }])
    setGlobais(GLOBAIS_INICIAIS)
    setAviso('Formulário limpo.')
  }

  const intocado = fontes.every((f) => !f.nome.trim() && !temValor(f.rendimento) && !temValor(f.inss) && !temValor(f.ir)) && Object.values(globais).every((v) => !temValor(v))
  const { dados, erros } = validarEntradas({ fontes, ...globais })
  const listaErros = Object.values(erros)
  const r = dados ? calcularIrpfAnual(dados) : null

  const erroDe = (chave) => (intocado ? '' : erros[chave] || '')
  const propsErro = (chave) => {
    const erro = erroDe(chave)
    return erro ? { 'aria-invalid': true, 'aria-describedby': `${uid}-${chave}-erro` } : {}
  }
  const mensagemErro = (chave) => {
    const erro = erroDe(chave)
    return erro ? <small id={`${uid}-${chave}-erro`} className="ir-erro">{erro}</small> : null
  }

  let resultado
  if (intocado) {
    resultado = <Notice>Informe o rendimento tributável do ano na fonte 1 para ver se você terá imposto a pagar ou restituição.</Notice>
  } else if (!r) {
    resultado = (
      <Notice kind="error">
        {listaErros.length === 1 ? listaErros[0] : `${listaErros[0]} Há mais ${listaErros.length - 1} campo(s) para corrigir.`}
      </Notice>
    )
  } else {
    const titulo = r.situacao === 'pagar' ? 'Imposto a pagar' : r.situacao === 'restituir' ? 'Restituição' : 'Sem imposto a pagar'
    const nomeModelo = r.escolhido === 'simplificado' ? 'Desconto simplificado (20%)' : 'Deduções legais'
    const itensLegais = [
      ['INSS retido', r.legais.itens.inss],
      [`Dependentes (${dados.dependentes} × ${brl(DEDUCAO_DEPENDENTE_ANUAL)})`, r.legais.itens.dependentes],
      ['Pensão alimentícia', r.legais.itens.pensao],
      [`Previdência privada PGBL${r.legais.limitado.pgbl ? ' (limitada a 12%)' : ''}`, r.legais.itens.pgbl],
      ['Despesas médicas', r.legais.itens.medicas],
      [`Instrução${r.legais.limitado.instrucao ? ' (limitada ao teto)' : ''}`, r.legais.itens.instrucao],
    ].filter(([, valor]) => valor > 0)

    resultado = (
      <>
        <div className={`ir-saldo ir-saldo-${r.situacao}`} role="status" aria-live="polite">
          <span>{titulo}</span>
          <strong>{r.situacao === 'zero' ? brl(0) : brl(r.valorSaldo)}</strong>
          <small>
            {r.situacao === 'pagar' && 'O imposto devido no ano é maior do que o que já foi retido. A diferença é paga na declaração, à vista ou em cotas.'}
            {r.situacao === 'restituir' && 'Foi retido mais imposto do que o devido no ano. A diferença volta para você na restituição.'}
            {r.situacao === 'zero' && 'O imposto retido cobre exatamente o imposto devido no ano.'}
          </small>
        </div>

        {r.armadilha === 'soma' && (
          <Notice kind="warn">
            Atenção à soma dos rendimentos: cada empresa calcula a retenção como se fosse a sua única fonte, mas na declaração os
            rendimentos são somados ({brl(r.rendimento)}). O total pode cair numa faixa maior da tabela e
            {r.faixaRedutor === 'gradual' ? ' ter um redutor menor' : ' ficar sem o redutor da Lei 15.270/2025'}, por isso é comum sobrar imposto a
            pagar na declaração.
          </Notice>
        )}

        {r.armadilha === 'isentas' && (
          <Notice kind="warn">
            Atenção à soma dos rendimentos: cada fonte sozinha fica abaixo de {brl(REDUTOR_ANUAL.isencaoAte)} no ano (R$ 5.000 por mês) e por isso
            pode não ter retido imposto. Na declaração, porém, os rendimentos são somados ({brl(r.rendimento)}), e o total passa do limite da
            isenção.{' '}
            {r.devido > 0
              ? `Por isso aparece imposto devido de ${brl(r.devido)} mesmo com cada salário isento.`
              : 'Neste caso as deduções ainda zeram o imposto, mas qualquer aumento de renda pode gerar imposto a pagar.'}
          </Notice>
        )}

        <Stats
          items={[
            ['Rendimento total', brl(r.rendimento)],
            ['Imposto devido', brl(r.devido)],
            ['Imposto já retido', brl(r.retido)],
          ]}
        />

        <Rows
          title="Como chegamos nesse valor"
          rows={[
            { label: 'Rendimentos tributáveis', value: brl(r.rendimento) },
            { label: `Dedução usada: ${nomeModelo}`, value: `− ${brl(r.deducao)}` },
            { label: 'Base de cálculo', value: brl(r.base) },
            { label: `Imposto pela tabela anual (faixa de ${fmt(r.aliquota * 100, 1)}%)`, value: brl(r.impostoTabela) },
            { label: 'Redutor da Lei 15.270/2025', value: `− ${brl(r.redutor)}` },
            { label: 'Imposto devido', value: brl(r.devido) },
            { label: 'Imposto já retido na fonte', value: `− ${brl(r.retido)}` },
          ]}
          total={{ label: titulo, value: brl(r.valorSaldo) }}
        />

        <div className="ir-explica">
          <h2 className="tool-subtitle">Isenção e redutor</h2>
          <p>{textoDoRedutor(r)}</p>
          <p>
            Alíquota efetiva: {fmt(r.aliquotaEfetiva * 100, 2)}% do rendimento total.
          </p>
        </div>

        <details className="ir-detalhes">
          <summary>Comparar desconto simplificado e deduções legais</summary>
          <div className="ir-modelos">
            {[
              ['simplificado', 'Desconto simplificado', `20% dos rendimentos, até ${brl(DESCONTO_SIMPLIFICADO.limite)}`],
              ['legais', 'Deduções legais', 'INSS, dependentes, pensão, PGBL, saúde e instrução'],
            ].map(([chave, nome, nota]) => (
              <div key={chave} className={r.escolhido === chave ? 'ir-modelo escolhido' : 'ir-modelo'}>
                <strong>
                  {nome}
                  {r.escolhido === chave && <span className="ir-selo">Melhor opção</span>}
                </strong>
                <small>{nota}</small>
                <span>Dedução: {brl(r.modelos[chave].deducao)}</span>
                <span>Imposto devido: {brl(r.modelos[chave].devido)}</span>
              </div>
            ))}
          </div>
          {itensLegais.length > 0 && (
            <Rows title="Deduções legais informadas" rows={itensLegais.map(([label, valor]) => ({ label, value: brl(valor) }))} total={{ label: 'Total das deduções legais', value: brl(r.legais.total) }} />
          )}
          {r.economia > 0 && (
            <p className="muted small">
              Escolher o modelo certo muda o imposto em {brl(r.economia)}. Na declaração real, o programa da Receita também compara os dois.
            </p>
          )}
        </details>

        {r.fontes.length > 1 && (
          <Rows
            title="Por fonte de renda"
            rows={r.fontes.map((f, i) => ({ label: `${i + 1}. ${f.nome}`, value: `${brl(f.rendimento)} · IR retido ${brl(f.ir)}` }))}
          />
        )}
      </>
    )
  }

  return (
    <div className="tool-split ir">
      <div className="tool-form">
        <p className="ir-sr" aria-live="polite">{aviso}</p>

        <div className="ir-fontes">
          {fontes.map((fonte, indice) => (
            <fieldset key={fonte.id} className="ir-fonte">
              <legend className="ir-fonte-topo">
                <span>Fonte {indice + 1}{fonte.nome.trim() ? `: ${fonte.nome.trim()}` : ''}</span>
              </legend>
              <button
                type="button"
                className="btn btn-ghost ir-remover"
                onClick={() => remover(fonte.id)}
                disabled={fontes.length <= 1}
                aria-label={`Remover fonte ${indice + 1}`}
                title={fontes.length <= 1 ? 'É preciso ter pelo menos uma fonte' : `Remover fonte ${indice + 1}`}
              >
                Remover
              </button>
              <Field label="Nome (opcional)">
                <input
                  type="text"
                  value={fonte.nome}
                  maxLength={40}
                  placeholder="Ex.: Empresa A"
                  autoComplete="off"
                  onChange={(event) => mudarFonte(fonte.id, 'nome', event.target.value)}
                />
              </Field>
              <div className="ir-fonte-campos">
                {CAMPOS_FONTE.map(([campo, rotulo, dica]) => {
                  const chave = `fonte-${indice}-${campo}`
                  return (
                    <Field key={campo} label={rotulo} hint={indice === 0 ? dica : undefined}>
                      <NumberInput
                        id={`${uid}-${fonte.id}-${campo}`}
                        value={fonte[campo]}
                        placeholder="0,00"
                        onChange={(event) => mudarFonte(fonte.id, campo, event.target.value)}
                        {...propsErro(chave)}
                      />
                      {mensagemErro(chave)}
                    </Field>
                  )
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="actions">
          <button ref={addRef} type="button" className="btn btn-ghost" onClick={adicionar} disabled={fontes.length >= MAX_FONTES}>
            + Adicionar fonte
          </button>
          <span className="muted small">
            {fontes.length >= MAX_FONTES ? `Limite de ${MAX_FONTES} fontes atingido.` : `${fontes.length} de ${MAX_FONTES} fontes`}
          </span>
        </div>

        <fieldset className="ir-fonte ir-globais">
          <legend className="ir-fonte-topo">
            <span>Deduções do ano (valem para o total)</span>
          </legend>
          <div className="ir-fonte-campos">
            <Field label="Dependentes" hint={`${brl(DEDUCAO_DEPENDENTE_ANUAL)} por dependente.`}>
              <NumberInput value={globais.dependentes} inputMode="numeric" onChange={(event) => mudarGlobal('dependentes', event.target.value)} {...propsErro('dependentes')} />
              {mensagemErro('dependentes')}
            </Field>
            <Field label="Pensão alimentícia paga (R$)" hint="Só a fixada por decisão judicial ou escritura.">
              <NumberInput value={globais.pensao} placeholder="0,00" onChange={(event) => mudarGlobal('pensao', event.target.value)} {...propsErro('pensao')} />
              {mensagemErro('pensao')}
            </Field>
            <Field label="Previdência privada PGBL (R$)" hint="Dedutível até 12% dos rendimentos tributáveis.">
              <NumberInput value={globais.pgbl} placeholder="0,00" onChange={(event) => mudarGlobal('pgbl', event.target.value)} {...propsErro('pgbl')} />
              {mensagemErro('pgbl')}
            </Field>
            <Field label="Despesas médicas (R$)" hint="Sem limite, com comprovante. Descontado o reembolso.">
              <NumberInput value={globais.medicas} placeholder="0,00" onChange={(event) => mudarGlobal('medicas', event.target.value)} {...propsErro('medicas')} />
              {mensagemErro('medicas')}
            </Field>
            <Field label="Despesas com instrução (R$)" hint={`Até ${brl(LIMITE_INSTRUCAO_POR_PESSOA)} por pessoa (você e cada dependente).`}>
              <NumberInput value={globais.instrucao} placeholder="0,00" onChange={(event) => mudarGlobal('instrucao', event.target.value)} {...propsErro('instrucao')} />
              {mensagemErro('instrucao')}
            </Field>
          </div>
        </fieldset>

        <div className="actions">
          <button type="button" className="btn btn-ghost" onClick={limpar} disabled={intocado}>
            Limpar tudo
          </button>
        </div>
      </div>

      <div className="tool-result">
        {resultado}
        <p className="notice ir-legal">
          <strong>Estimativa sem valor oficial.</strong> Simulação da declaração de {ANO_DECLARACAO}, ano-base {ANO_BASE}, com a tabela
          progressiva anual e o redutor da Lei 15.270/2025 (imposto zerado até {brl(REDUTOR_ANUAL.isencaoAte)} de rendimentos no ano e
          redução gradual até {brl(REDUTOR_ANUAL.gradualAte)}). Não considera 13º salário, rendimentos isentos ou exclusivos, ganho de capital
          nem o imposto mínimo de altas rendas. Confira sempre no programa da Receita Federal. Os valores ficam só no seu navegador.
        </p>
      </div>
    </div>
  )
}
