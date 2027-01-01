'use client'

import { useEffect, useRef, useState } from 'react'
import { casais } from '@/lib/familia'

const porId = Object.fromEntries(casais.map((c) => [c.id, c]))
const geracao = (id, g = 0) => {
  const filho = casais.find((c) => c.pais.includes(id))
  return filho ? geracao(filho.id, g + 1) : g
}
const comGeracao = casais.map((c) => ({ ...c, g: geracao(c.id) }))
// Cada raiz sai do rótulo do casal mais novo e desce até os pais dele.
const ligacoes = comGeracao.flatMap((c) =>
  c.pais.map((p) => {
    const a = porId[p]
    const y0 = c.y + 24 + c.rotulo.length * 26
    const y1 = a.y - 22
    const m = (y0 + y1) / 2
    return { id: `${c.id}-${p}`, g: c.g, misterio: a.misterio, d: `M${c.x} ${y0}C${c.x} ${m} ${a.x} ${m} ${a.x} ${y1}` }
  }),
)
const PASSO = 0.55

export default function ArvoreAnimada() {
  const ref = useRef(null)
  // parada: árvore inteira (também é o que sai do servidor); espera: escondida até aparecer na tela; cresce: animando
  const [fase, setFase] = useState('parada')
  const [rodada, setRodada] = useState(0)
  const [ativo, setAtivo] = useState('eu')

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setFase('espera')
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setFase('cresce')
        io.disconnect()
      },
      { threshold: 0.15 },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const c = porId[ativo]
  return (
    <div className={`fam-arvore fam-${fase}`} ref={ref}>
      <svg key={rodada} viewBox="0 0 720 1010" role="group" aria-label="Árvore genealógica: eu no topo e as gerações mais antigas embaixo">
        {ligacoes.map((l) => (
          <path key={l.id} d={l.d} pathLength="1" className={`fam-raiz${l.misterio ? ' misterio' : ''}`} style={{ '--t': `${l.g * PASSO + 0.25}s`, strokeWidth: Math.max(2.5, 9 - l.g * 1.3) }} />
        ))}
        {ligacoes.filter((l) => !l.misterio).map((l, i) => (
          <circle key={l.id} r="4" className="fam-seiva" style={{ offsetPath: `path("${l.d}")`, animationDelay: `${4.2 + (i % 5) * 0.5}s` }} />
        ))}
        {comGeracao.map((n) => (
          <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
            <g
              className={`fam-no${ativo === n.id ? ' ativo' : ''}${n.misterio ? ' misterio' : ''}`}
              style={{ '--t': `${n.g * PASSO}s` }}
              role="button"
              tabIndex={0}
              aria-pressed={ativo === n.id}
              aria-label={`${n.nome}, ${n.quando}`}
              onClick={() => setAtivo(n.id)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                setAtivo(n.id)
              }}
            >
              <rect x="-72" y="-34" width="144" height={54 + n.rotulo.length * 28} fill="transparent" />
              <circle r="17" className="fam-no-aro" />
              {n.misterio ? <text y="8" className="fam-no-duvida">?</text> : <circle r="8" className="fam-no-miolo" />}
              {n.rotulo.map((t, i) => <text key={t} y={42 + i * 26} className="fam-no-nome">{t}</text>)}
            </g>
          </g>
        ))}
      </svg>

      <div className="fam-ficha" aria-live="polite">
        <div key={ativo}>
          <p className="fam-ficha-quando">{c.quando}</p>
          <h3>{c.nome}</h3>
          <p>{c.texto}</p>
          {c.capitulo && <a href={`#${c.capitulo}`}>Ler esta parte da história</a>}
        </div>
        <button type="button" className="btn" onClick={() => { setFase('cresce'); setRodada((r) => r + 1) }}>
          Ver a árvore crescer de novo
        </button>
      </div>
    </div>
  )
}
