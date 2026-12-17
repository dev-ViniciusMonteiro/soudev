'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { Field, Notice } from '../ui'
import { track } from '@/lib/analytics'
import { IDIOMAS, LIMITE_LIVRE, OBJETIVOS, OBJETIVO_PADRAO, acharObjetivo, montarPrompt, valoresPadrao } from '@/lib/promptsFoto'
import './prompt-certo.css'

const capitalizar = (texto) => texto.charAt(0).toUpperCase() + texto.slice(1)

export default function PromptCerto() {
  const [objetivoId, setObjetivoId] = useState(OBJETIVO_PADRAO)
  // Guarda as escolhas de cada objetivo, para não perder nada ao trocar e voltar.
  const [escolhas, setEscolhas] = useState(() => Object.fromEntries(OBJETIVOS.map((item) => [item.id, valoresPadrao(item)])))
  const [livre, setLivre] = useState('')
  const [idioma, setIdioma] = useState('pt')
  // estado: '', 'ok' ou 'manual'. Vale só para o texto que foi copiado:
  // qualquer mudança no prompt apaga o aviso anterior.
  const [ultimaCopia, setUltimaCopia] = useState({ estado: '', texto: '' })
  const saidaRef = useRef(null)
  const timerRef = useRef(null)

  const objetivo = acharObjetivo(objetivoId)
  const valores = escolhas[objetivo.id]
  const prompt = useMemo(() => montarPrompt({ objetivo: objetivo.id, valores, livre, idioma }), [objetivo.id, valores, livre, idioma])
  const copia = ultimaCopia.texto === prompt ? ultimaCopia.estado : ''

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const mudarCampo = (campoId, opcaoId) =>
    setEscolhas((atual) => ({ ...atual, [objetivo.id]: { ...atual[objetivo.id], [campoId]: opcaoId } }))

  const restaurarPadrao = () => {
    setEscolhas((atual) => ({ ...atual, [objetivo.id]: valoresPadrao(objetivo) }))
    setLivre('')
  }

  const selecionarTexto = () => {
    const campo = saidaRef.current
    if (!campo) return
    campo.focus()
    campo.select()
    campo.setSelectionRange(0, campo.value.length)
  }

  const copiar = async () => {
    clearTimeout(timerRef.current)
    try {
      if (!navigator.clipboard?.writeText) throw new Error('sem clipboard')
      await navigator.clipboard.writeText(prompt)
      setUltimaCopia({ estado: 'ok', texto: prompt })
      track('copy_result', { action_label: 'prompt-certo', objetivo: objetivo.id, idioma })
      timerRef.current = setTimeout(() => setUltimaCopia({ estado: '', texto: '' }), 2200)
    } catch {
      selecionarTexto()
      setUltimaCopia({ estado: 'manual', texto: prompt })
    }
  }

  return (
    <div className="pc">
      <fieldset className="pc-grupo">
        <legend className="field-label">1. O que você quer fazer com a sua foto?</legend>
        <div className="pc-objetivos">
          {OBJETIVOS.map((item) => (
            <label key={item.id} className={item.id === objetivo.id ? 'pc-objetivo ativo' : 'pc-objetivo'}>
              <input
                type="radio"
                name="pc-objetivo"
                value={item.id}
                checked={item.id === objetivo.id}
                onChange={() => setObjetivoId(item.id)}
              />
              <span className="pc-objetivo-emoji" aria-hidden="true">{item.emoji}</span>
              <span className="pc-objetivo-texto">
                <strong>{item.nome}</strong>
                <small>{item.resumo}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="tool-split pc-split">
        <div className="tool-form">
          <div className="pc-cabeca">
            <h2 className="tool-subtitle">2. Ajuste as opções</h2>
            <button type="button" className="btn btn-ghost pc-btn" onClick={restaurarPadrao}>
              Voltar ao padrão
            </button>
          </div>

          {objetivo.campos.map((campo) => (
            <Field key={`${objetivo.id}-${campo.id}`} label={campo.rotulo} hint={campo.exemplo}>
              <select className="pc-input" aria-label={campo.rotulo} value={valores[campo.id]} onChange={(event) => mudarCampo(campo.id, event.target.value)}>
                {campo.opcoes.map((opcao) => (
                  <option key={opcao.id} value={opcao.id}>
                    {`${capitalizar(opcao.pt)}${opcao.id === campo.padrao ? ' (padrão)' : ''}`}
                  </option>
                ))}
              </select>
            </Field>
          ))}

          <Field
            label="Detalhe extra (opcional)"
            hint={
              <span className="pc-contador">
                <span>Ex.: camisa azul, sorrindo, óculos de grau.</span>
                <span aria-live="polite">
                  {livre.length}/{LIMITE_LIVRE}
                </span>
              </span>
            }
          >
            <textarea
              className="pc-input"
              aria-label="Detalhe extra (opcional)"
              rows={2}
              maxLength={LIMITE_LIVRE}
              value={livre}
              placeholder="Escreva algo que as opções não cobrem"
              onChange={(event) => setLivre(event.target.value.slice(0, LIMITE_LIVRE))}
            />
          </Field>

          <fieldset className="pc-grupo">
            <legend className="field-label">Idioma do prompt</legend>
            <div className="pc-idiomas">
              {IDIOMAS.map(([id, nome]) => (
                <label key={id} className={id === idioma ? 'pc-idioma ativo' : 'pc-idioma'}>
                  <input type="radio" name="pc-idioma" value={id} checked={id === idioma} onChange={() => setIdioma(id)} />
                  <span>{nome}</span>
                </label>
              ))}
            </div>
            {idioma === 'en' && (
              <small className="field-hint">Algumas IAs seguem melhor pedidos em inglês. O detalhe extra vai do jeito que você escreveu.</small>
            )}
          </fieldset>
        </div>

        <div className="tool-result">
          <h2 className="tool-subtitle">3. Copie e cole na IA</h2>
          <label className="field">
            <span className="field-label">Seu prompt pronto</span>
            <textarea
              ref={saidaRef}
              className="pc-saida"
              aria-label="Seu prompt pronto"
              readOnly
              value={prompt}
              rows={9}
              lang={idioma === 'en' ? 'en' : 'pt-BR'}
              onFocus={(event) => event.target.select()}
            />
          </label>

          <button type="button" className="btn btn-primary pc-btn pc-copiar" onClick={copiar} data-ga="copy">
            {copia === 'ok' ? 'Copiado!' : 'Copiar prompt'}
          </button>
          <span className="pc-oculto" role="status">
            {copia === 'ok' ? 'Prompt copiado para a área de transferência.' : ''}
          </span>

          {copia === 'manual' && (
            <Notice kind="warn">
              O navegador bloqueou a cópia automática. O texto já está selecionado: aperte Ctrl+C (no celular, toque e segure e escolha Copiar).
            </Notice>
          )}

          <Notice>O resultado depende da IA que você usar. Envie sua foto direto na IA, nada passa por este site.</Notice>

          <ol className="pc-passos muted small">
            <li>Abra a IA de imagem que você usa (ChatGPT, Gemini ou outra que aceite foto).</li>
            <li>Envie a sua foto lá, na própria IA.</li>
            <li>Cole este prompt e peça a imagem. Se não gostar, peça de novo ou mude uma opção aqui.</li>
          </ol>
        </div>
      </div>
    </div>
  )
}
