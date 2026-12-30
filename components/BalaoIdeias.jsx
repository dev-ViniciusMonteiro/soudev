'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import ChatClaudinho from './ChatClaudinho'

// Claudinho, o assistente virtual do Vinicius (antes era a caixa "Tem uma ideia?").
// Aparece na home, nas categorias e nas páginas sobre o Vinicius. Nas páginas de produto
// (os /*/[slug]), no currículo (que tem a conversa embutida), convite, vinicut etc. fica escondido.
const MOSTRAR_EM = ['/', '/ferramentas', '/sistemas', '/apps', '/jogos', '/sobre', '/servicos', '/tcc', '/testes']
const mostrar = (p) => MOSTRAR_EM.includes(p) || p.startsWith('/servicos/')

export default function BalaoIdeias() {
  const pathname = usePathname()
  const [aberto, setAberto] = useState(false)

  // Esc fecha
  useEffect(() => {
    if (!aberto) return
    const h = (e) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [aberto])

  if (!mostrar(pathname)) return null

  return (
    <div className="balao-ideias">
      {aberto && (
        <section className="bi-painel" role="dialog" aria-label="Conversar com o Claudinho, assistente do Vinicius">
          <header className="bi-head">
            <div>
              <strong>Claudinho 🤖</strong>
              <span>Assistente virtual do Vinicius</span>
            </div>
            <button type="button" className="bi-x" onClick={() => setAberto(false)} aria-label="Fechar">×</button>
          </header>
          <ChatClaudinho focar />
        </section>
      )}

      <button
        type="button"
        className={`bi-fab ${aberto ? 'bi-fab-aberto' : ''}`}
        onClick={() => setAberto((v) => !v)}
        aria-label={aberto ? 'Fechar conversa' : 'Conversar com o Claudinho'}
      >
        <span aria-hidden="true">{aberto ? '×' : '🤖'}</span>
        {!aberto && <span className="bi-fab-txt">Fale com o Claudinho</span>}
      </button>
    </div>
  )
}
