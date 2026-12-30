'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import ChatClaudinho from './ChatClaudinho'

// Claudinho, o assistente virtual do Vinicius (antes era a caixa "Tem uma ideia?").
// Aparece na home, nas categorias e nas páginas sobre o Vinicius. Nas páginas de produto
// (os /*/[slug]), no currículo (que tem a conversa embutida), convite, vinicut etc. fica escondido.
// No celular abre em tela cheia, no estilo do WhatsApp.
const MOSTRAR_EM = ['/', '/ferramentas', '/sistemas', '/apps', '/jogos', '/sobre', '/servicos', '/tcc', '/testes']
const mostrar = (p) => MOSTRAR_EM.includes(p) || p.startsWith('/servicos/')

export default function BalaoIdeias() {
  const pathname = usePathname()
  const [aberto, setAberto] = useState(false)

  // Esc fecha; no celular trava o scroll da página enquanto o chat está aberto
  useEffect(() => {
    if (!aberto) return
    const h = (e) => e.key === 'Escape' && setAberto(false)
    window.addEventListener('keydown', h)
    const celular = window.matchMedia('(max-width: 640px)').matches
    const antes = document.body.style.overflow
    if (celular) document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', h)
      document.body.style.overflow = antes
    }
  }, [aberto])

  // Altura real da tela visível (encolhe quando o teclado do celular abre)
  useEffect(() => {
    if (!aberto || !window.visualViewport) return
    const vv = window.visualViewport
    const ajusta = () => {
      document.documentElement.style.setProperty('--cl-altura', `${vv.height}px`)
      document.documentElement.style.setProperty('--cl-topo', `${vv.offsetTop}px`)
    }
    ajusta()
    vv.addEventListener('resize', ajusta)
    vv.addEventListener('scroll', ajusta)
    return () => {
      vv.removeEventListener('resize', ajusta)
      vv.removeEventListener('scroll', ajusta)
    }
  }, [aberto])

  if (!mostrar(pathname)) return null

  return (
    <div className={`balao-ideias ${aberto ? 'bi-aberto' : ''}`}>
      {aberto && (
        <section className="bi-painel cl-painel" role="dialog" aria-label="Conversa com o Claudinho">
          <ChatClaudinho onFechar={() => setAberto(false)} />
        </section>
      )}

      <button
        type="button"
        className={`bi-fab ${aberto ? 'bi-fab-aberto' : ''}`}
        onClick={() => setAberto((v) => !v)}
        aria-label={aberto ? 'Fechar conversa' : 'Conversar com o Claudinho'}
      >
        <span aria-hidden="true">{aberto ? '×' : '💬'}</span>
        {!aberto && <span className="bi-fab-txt">Fale com o Claudinho</span>}
        {!aberto && <span className="bi-fab-online" aria-hidden="true" />}
      </button>
    </div>
  )
}
