'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

// Conversa com o Claudinho, o assistente virtual do Vinicius (worker POST /assistente).
// O histórico fica no banco do worker; aqui só guardamos o id da conversa e o que aparece na tela.

const API = (process.env.NEXT_PUBLIC_IDEIAS_API || '').replace(/\/$/, '')
const CHAVE = 'claudinho-v1'
const INTRO = {
  de: 'bot',
  texto: 'Oi! 👋 Eu sou o Claudinho, o assistente virtual do Vinicius. Posso te contar sobre a experiência dele, te ajudar a achar algo no site ou mostrar como ele pode tirar seu projeto do papel. Pergunta aí!',
}
const SUGESTOES = ['Quem é o Vinicius?', 'Quais serviços ele faz?', 'Por que contratar ele?']

// Deixa os links clicáveis no texto do Claudinho.
function comLinks(texto) {
  return texto.split(/(https?:\/\/[^\s)]+)/g).map((p, i) => {
    if (!/^https?:\/\//.test(p)) return p
    const url = p.replace(/[.,!?]+$/, '')
    const resto = p.slice(url.length)
    return (
      <span key={i}>
        <a href={url} target={url.includes('souvini.com.br') ? undefined : '_blank'} rel="noopener noreferrer">{url.replace(/^https?:\/\/(www\.)?/, '')}</a>
        {resto}
      </span>
    )
  })
}

export default function ChatClaudinho({ focar = false }) {
  const pathname = usePathname()
  const [msgs, setMsgs] = useState([INTRO])
  const [conversa, setConversa] = useState('')
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)
  const honeypot = useRef('')
  const caixaRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(CHAVE) || 'null')
      if (Array.isArray(d?.msgs) && d.msgs.length) setMsgs(d.msgs)
      if (d?.conversa) setConversa(d.conversa)
    } catch {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem(CHAVE, JSON.stringify({ msgs: msgs.slice(-40), conversa })) } catch {}
  }, [msgs, conversa])

  useEffect(() => {
    const c = caixaRef.current
    if (c) c.scrollTop = c.scrollHeight
  }, [msgs, enviando])

  useEffect(() => {
    if (focar) setTimeout(() => inputRef.current?.focus(), 80)
  }, [focar])

  async function enviar(msgTexto) {
    const msg = (msgTexto ?? texto).trim()
    if (!msg || enviando || honeypot.current) return
    setMsgs((m) => [...m, { de: 'eu', texto: msg }])
    setTexto('')
    setEnviando(true)
    try {
      if (!API) throw new Error('sem api')
      const r = await fetch(`${API}/assistente`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensagem: msg, conversa: conversa || undefined, pagina: pathname, website: honeypot.current }),
      })
      const d = await r.json().catch(() => ({}))
      if (d.conversa) setConversa(d.conversa)
      setMsgs((m) => [...m, { de: 'bot', texto: d.resposta || d.error || 'Ops, tive um soluço aqui 😅 Tenta de novo?' }])
    } catch {
      setMsgs((m) => [...m, { de: 'bot', texto: 'Ops, não consegui responder agora 😅 Tenta de novo daqui a pouquinho?' }])
    } finally {
      setEnviando(false)
    }
  }

  function recomecar() {
    setMsgs([INTRO])
    setConversa('')
  }

  return (
    <>
      <div className="bi-msgs" ref={caixaRef} aria-live="polite">
        {msgs.map((m, i) => (
          <div key={i} className={`bi-msg ${m.de === 'eu' ? 'bi-eu' : 'bi-bot'}`}>{m.de === 'bot' ? comLinks(m.texto) : m.texto}</div>
        ))}
        {enviando && <div className="bi-msg bi-bot bi-digitando" aria-label="Claudinho está digitando">…</div>}
        {msgs.length === 1 && !enviando && (
          <div className="bi-sugestoes">
            {SUGESTOES.map((s) => (
              <button key={s} type="button" onClick={() => enviar(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <form className="bi-form" onSubmit={(e) => { e.preventDefault(); enviar() }}>
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="bi-hp" onChange={(e) => { honeypot.current = e.target.value }} />
        <div className="bi-linha">
          <textarea
            ref={inputRef}
            className="bi-input"
            placeholder="Pergunte sobre o Vinicius…"
            value={texto}
            maxLength={800}
            rows={1}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                enviar()
              }
            }}
          />
          <button type="submit" className="bi-send" disabled={enviando || !texto.trim()} aria-label="Enviar">
            {enviando ? '…' : '➤'}
          </button>
        </div>
        <div className="bi-rodape">
          <span>IA pode errar. Conversas são salvas para o Vinicius responder melhor.</span>
          {msgs.length > 1 && <button type="button" onClick={recomecar}>Nova conversa</button>}
        </div>
      </form>
    </>
  )
}
