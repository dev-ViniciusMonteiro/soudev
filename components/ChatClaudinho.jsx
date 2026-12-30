'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

// Conversa com o Claudinho, o assistente virtual do Vinicius (worker POST /assistente).
// Visual inspirado no WhatsApp: cabeçalho com "online", tiques de enviado/entregue/visto e "digitando…".
// O histórico de verdade fica no banco do worker; aqui guardamos só o id da conversa e o que aparece na tela.

const API = (process.env.NEXT_PUBLIC_IDEIAS_API || '').replace(/\/$/, '')
const CHAVE = 'claudinho-v2'
const agora = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const intro = () => ({
  de: 'bot',
  hora: agora(),
  texto: 'Oi! 👋 Eu sou o Claudinho, assistente do Vinicius. Posso te contar sobre a experiência dele, te ajudar a achar algo no site ou mostrar como ele pode tirar seu projeto do papel. Como posso te ajudar?',
})
const SUGESTOES = ['Quem é o Vinicius?', 'Quais serviços ele faz?', 'Por que contratar ele?']
const espera = (ms) => new Promise((r) => setTimeout(r, ms))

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

// Tiques do WhatsApp: 1 cinza (enviado), 2 cinzas (entregue), 2 azuis (visto).
function Tiques({ status }) {
  if (!status) return null
  const dois = status !== 'enviado'
  return (
    <svg className={`cl-tiques ${status === 'visto' ? 'cl-visto' : ''}`} viewBox="0 0 18 11" width="17" height="11" aria-label={status}>
      <path d="M1 6.2 4.2 9.4 11 1.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      {dois && <path d="M7.2 9.4 14 1.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
    </svg>
  )
}

export default function ChatClaudinho({ onFechar }) {
  const pathname = usePathname()
  const [msgs, setMsgs] = useState(() => [intro()])
  const [conversa, setConversa] = useState('')
  const [texto, setTexto] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const [digitando, setDigitando] = useState(false)
  const honeypot = useRef('')
  const caixaRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(CHAVE) || 'null')
      if (Array.isArray(d?.msgs) && d.msgs.length) setMsgs(d.msgs.map((m) => (m.status && m.status !== 'visto' ? { ...m, status: 'visto' } : m)))
      if (d?.conversa) setConversa(d.conversa)
    } catch {}
  }, [])

  useEffect(() => {
    try { localStorage.setItem(CHAVE, JSON.stringify({ msgs: msgs.slice(-40), conversa })) } catch {}
  }, [msgs, conversa])

  useEffect(() => {
    const c = caixaRef.current
    if (c) c.scrollTop = c.scrollHeight
  }, [msgs, digitando])

  useEffect(() => {
    // No celular não abre o teclado sozinho (a tela pula); no computador já foca.
    if (window.matchMedia('(min-width: 641px)').matches) setTimeout(() => inputRef.current?.focus(), 80)
  }, [])

  const marcar = (id, status) => setMsgs((m) => m.map((x) => (x.id === id ? { ...x, status } : x)))

  async function enviar(msgTexto) {
    const msg = (msgTexto ?? texto).trim()
    if (!msg || ocupado || honeypot.current) return
    const id = Date.now()
    setMsgs((m) => [...m, { id, de: 'eu', texto: msg, hora: agora(), status: 'enviado' }])
    setTexto('')
    setOcupado(true)
    const inicio = Date.now()
    try {
      const pedido = (API
        ? fetch(`${API}/assistente`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mensagem: msg, conversa: conversa || undefined, pagina: pathname, website: honeypot.current }),
          }).then((r) => r.json().catch(() => ({})))
        : Promise.resolve({})
      ).catch(() => ({}))
      await espera(350)
      marcar(id, 'entregue')
      await espera(700)
      marcar(id, 'visto')
      await espera(300)
      setDigitando(true)
      const d = await pedido
      // "digitando…" por pelo menos ~1,5 s, para parecer natural
      const falta = 2300 - (Date.now() - inicio)
      if (falta > 0) await espera(falta)
      if (d.conversa) setConversa(d.conversa)
      setMsgs((m) => [...m, { de: 'bot', texto: d.resposta || d.error || 'Ops, tive um soluço aqui 😅 Tenta de novo?', hora: agora() }])
    } catch {
      marcar(id, 'visto')
      setMsgs((m) => [...m, { de: 'bot', texto: 'Ops, não consegui responder agora 😅 Tenta de novo daqui a pouquinho?', hora: agora() }])
    } finally {
      setDigitando(false)
      setOcupado(false)
    }
  }

  function recomecar() {
    setMsgs([intro()])
    setConversa('')
  }

  return (
    <div className="cl-chat">
      <header className="cl-topo">
        <button type="button" className="cl-voltar" onClick={onFechar} aria-label="Fechar conversa">
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        <div className="cl-avatar" aria-hidden="true">🤖<span className="cl-online-dot" /></div>
        <div className="cl-quem">
          <strong>Claudinho</strong>
          <span className={digitando ? 'cl-status-digitando' : ''}>{digitando ? 'digitando…' : 'online'}</span>
        </div>
        {msgs.length > 1 && (
          <button type="button" className="cl-nova" onClick={recomecar} title="Começar nova conversa">Nova</button>
        )}
      </header>

      <div className="cl-msgs" ref={caixaRef} aria-live="polite">
        <div className="cl-aviso">As mensagens ficam salvas para o Vinicius poder te atender melhor.</div>
        {msgs.map((m, i) => (
          <div key={m.id || i} className={`cl-linha ${m.de === 'eu' ? 'cl-minha' : ''}`}>
            <div className={`cl-bolha ${m.de === 'eu' ? 'cl-eu' : 'cl-bot'}`}>
              <span className="cl-texto">{m.de === 'bot' ? comLinks(m.texto) : m.texto}</span>
              <span className="cl-meta">
                {m.hora}
                {m.de === 'eu' && <Tiques status={m.status} />}
              </span>
            </div>
          </div>
        ))}
        {digitando && (
          <div className="cl-linha">
            <div className="cl-bolha cl-bot cl-pontinhos" aria-label="Claudinho está digitando"><i /><i /><i /></div>
          </div>
        )}
        {msgs.length === 1 && !ocupado && (
          <div className="cl-sugestoes">
            {SUGESTOES.map((s) => (
              <button key={s} type="button" onClick={() => enviar(s)}>{s}</button>
            ))}
          </div>
        )}
      </div>

      <form className="cl-rodape" onSubmit={(e) => { e.preventDefault(); enviar() }}>
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="bi-hp" onChange={(e) => { honeypot.current = e.target.value }} />
        <textarea
          ref={inputRef}
          className="cl-input"
          placeholder="Mensagem"
          value={texto}
          maxLength={800}
          rows={1}
          enterKeyHint="send"
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && window.matchMedia('(min-width: 641px)').matches) {
              e.preventDefault()
              enviar()
            }
          }}
        />
        <button type="submit" className="cl-enviar" disabled={ocupado || !texto.trim()} aria-label="Enviar">
          <svg viewBox="0 0 24 24" width="22" height="22"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10.2 15 12 3.4 13.8z" fill="currentColor" /></svg>
        </button>
      </form>
    </div>
  )
}
