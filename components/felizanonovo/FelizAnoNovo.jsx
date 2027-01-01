'use client'

/*
 * DIREITOS AUTORAIS: as fotos de /public/felizanonovo/2015 são fotografias particulares da Família União
 * (noite de Natal de 24/12/2015). Todos os direitos reservados. É proibido copiar, baixar, reproduzir, editar,
 * publicar ou usar essas imagens, inclusive para treinar inteligência artificial, sem autorização por escrito
 * da família (Lei 9.610/1998). Elas aparecem neste site apenas para a família relembrar o momento.
 */

// Página de Ano Novo: fogos de artifício em canvas, mensagem e galeria de fotos de 2015 com frases aleatórias.
import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { avisoDireitos, fotos2015 } from '@/lib/felizanonovo-fotos'
import { frases } from '@/lib/felizanonovo-frases'

const embaralhar = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
const src = (n, mini) => `/felizanonovo/2015/${n}${mini ? '-p' : ''}.webp`

function useFogos(canvasRef, ativo) {
  const disparar = useRef(null)
  useEffect(() => {
    const cv = canvasRef.current
    if (!cv || !ativo) return
    const ctx = cv.getContext('2d')
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0, h = 0, raf = 0, ultimo = 0, proximo = 0
    const foguetes = [], faiscas = []
    const ajustar = () => { const d = Math.min(window.devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0) }
    ajustar(); window.addEventListener('resize', ajustar)
    const explodir = (x, y, cor) => {
      const n = calmo ? 40 : 70 + Math.floor(Math.random() * 40), forca = 2.2 + Math.random() * 2.4, dourado = Math.random() < 0.35
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.1, v = forca * (0.55 + Math.random() * 0.45)
        faiscas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, dec: 0.009 + Math.random() * 0.012, cor: dourado ? 45 : cor + Math.random() * 30 - 15, luz: dourado ? 70 : 62, pisca: Math.random() < 0.3 })
      }
    }
    const lancar = (alvoX, alvoY) => {
      const x = alvoX ?? w * (0.12 + Math.random() * 0.76), ty = alvoY ?? h * (0.12 + Math.random() * 0.33)
      foguetes.push({ x: x + (Math.random() - 0.5) * 60, y: h + 10, tx: x, ty, cor: Math.floor(Math.random() * 360), rastro: [] })
    }
    disparar.current = (x, y) => lancar(x, y)
    const quadro = (t) => {
      raf = requestAnimationFrame(quadro)
      const dt = Math.min(t - ultimo, 50); ultimo = t
      if (t > proximo) { lancar(); if (!calmo && Math.random() < 0.3) lancar(); proximo = t + (calmo ? 2200 : 550 + Math.random() * 700) }
      ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      const k = dt / 16.7
      for (let i = foguetes.length - 1; i >= 0; i--) {
        const f = foguetes[i]; const dx = f.tx - f.x, dy = f.ty - f.y
        f.x += dx * 0.045 * k; f.y += dy * 0.045 * k
        ctx.fillStyle = `hsl(${f.cor},100%,75%)`; ctx.beginPath(); ctx.arc(f.x, f.y, 1.8, 0, 7); ctx.fill()
        if (Math.abs(dy) < 6) { explodir(f.x, f.y, f.cor); foguetes.splice(i, 1) }
      }
      for (let i = faiscas.length - 1; i >= 0; i--) {
        const p = faiscas[i]
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.035 * k; p.x += p.vx * k; p.y += p.vy * k; p.vida -= p.dec * k
        if (p.vida <= 0) { faiscas.splice(i, 1); continue }
        const alfa = p.pisca && Math.random() < 0.4 ? p.vida * 0.3 : p.vida
        ctx.fillStyle = `hsla(${p.cor},100%,${p.luz}%,${alfa})`; ctx.beginPath(); ctx.arc(p.x, p.y, 1.7, 0, 7); ctx.fill()
      }
    }
    raf = requestAnimationFrame(quadro)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', ajustar); disparar.current = null }
  }, [canvasRef, ativo])
  return disparar
}

function Galeria({ aoFechar }) {
  const [ordem, setOrdem] = useState(frases)
  const [frase, setFrase] = useState(0)
  const [aberta, setAberta] = useState(null)
  const toque = useRef(null)
  useEffect(() => { setOrdem(embaralhar(frases)) }, [])
  useEffect(() => { const id = setInterval(() => setFrase((f) => (f + 1) % frases.length), 7000); return () => clearInterval(id) }, [])
  const mover = useCallback((d) => setAberta((a) => (a === null ? a : (a + d + fotos2015.length) % fotos2015.length)), [])
  useEffect(() => {
    const tecla = (e) => { if (e.key === 'Escape') { if (aberta !== null) setAberta(null); else aoFechar() } if (e.key === 'ArrowRight') mover(1); if (e.key === 'ArrowLeft') mover(-1) }
    window.addEventListener('keydown', tecla); return () => window.removeEventListener('keydown', tecla)
  }, [aberta, aoFechar, mover])
  const foto = aberta !== null ? fotos2015[aberta] : null
  return (
    <div className="fa-galeria" onContextMenu={(e) => e.target.tagName === 'IMG' && e.preventDefault()} role="dialog" aria-modal="true" aria-label="Momentos de 2015">
      <header className="fa-gal-topo">
        <div>
          <p className="fa-gal-sobre">Noite de Natal · 24/12/2015</p>
          <h2>Momentos de 2015</h2>
        </div>
        <button className="fa-fechar" onClick={aoFechar} aria-label="Fechar a galeria">✕</button>
      </header>
      <p className="fa-frase" key={frase} aria-live="polite">“{ordem[frase]}”</p>
      <div className="fa-grade">
        {fotos2015.map((f, i) => (
          <button key={f.n} className="fa-mini" onClick={() => setAberta(i)} aria-label={`Abrir foto ${i + 1}`}>
            <img src={src(f.n, true)} alt="" width={f.w} height={f.h} loading="lazy" draggable={false} />
          </button>
        ))}
      </div>
      <p className="fa-gal-rodape">Com carinho, em memória de quem esteve com a gente e hoje está com Deus.</p>
      <p className="fa-direitos">{avisoDireitos}</p>
      {foto && createPortal(
        <div className="fa-luz" onClick={() => setAberta(null)}
          onTouchStart={(e) => (toque.current = e.touches[0].clientX)}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - (toque.current ?? 0); if (Math.abs(d) > 50) mover(d < 0 ? 1 : -1) }}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={src(foto.n)} alt={`Foto ${aberta + 1} de ${fotos2015.length}`} width={foto.w} height={foto.h} draggable={false} />
            <figcaption>“{ordem[aberta % ordem.length]}”<span>{aberta + 1} de {fotos2015.length} · © Família União, todos os direitos reservados</span></figcaption>
          </figure>
          <button className="fa-seta fa-esq" onClick={(e) => { e.stopPropagation(); mover(-1) }} aria-label="Foto anterior">‹</button>
          <button className="fa-seta fa-dir" onClick={(e) => { e.stopPropagation(); mover(1) }} aria-label="Próxima foto">›</button>
          <button className="fa-fechar fa-fechar-luz" onClick={() => setAberta(null)} aria-label="Fechar a foto">✕</button>
        </div>,
        document.body,
      )}
    </div>
  )
}

export default function FelizAnoNovo() {
  const canvas = useRef(null)
  const [galeria, setGaleria] = useState(false)
  const disparar = useFogos(canvas, !galeria)
  useEffect(() => { document.documentElement.classList.add('fa-ativo'); return () => document.documentElement.classList.remove('fa-ativo') }, [])
  const tocar = (e) => { if (e.target.closest('button, a')) return; disparar.current?.(e.clientX, e.clientY) }
  return (
    <div className="fa-tela" onClick={tocar}>
      <canvas ref={canvas} className="fa-fogos" aria-hidden="true" />
      <div className="fa-mensagem">
        <p className="fa-familia">Família União</p>
        <p className="fa-desejamos">Desejamos a todos um</p>
        <h1 className="fa-feliz">Feliz <span>2027</span></h1>
        <p className="fa-dica">Toque na tela para soltar mais fogos ✨</p>
      </div>
      <div className="fa-botoes">
        <button className="fa-botao" onClick={() => setGaleria(true)}>
          <span className="fa-botao-icone" aria-hidden="true">📸</span>
          Relembrar momentos de 2015
        </button>
        <Link href="/familia" className="fa-botao">
          <span className="fa-botao-icone" aria-hidden="true">🌳</span>
          Árvore genealógica da família
        </Link>
      </div>
      {galeria && <Galeria aoFechar={() => setGaleria(false)} />}
    </div>
  )
}
