'use client'

import { useEffect, useRef, useState } from 'react'

// Contador de ano que volta no tempo conforme a leitura desce, e revelação dos capítulos ao entrarem na tela.
export default function MaquinaDoTempo({ children }) {
  const ref = useRef(null)
  const [ano, setAno] = useState(2026)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const raiz = ref.current
    const caps = [...raiz.querySelectorAll('[data-ano]')]
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!calmo) raiz.classList.add('com-efeito')

    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return
        e.target.classList.add('visto')
        io.unobserve(e.target)
      }),
      { rootMargin: '0px 0px -18% 0px' },
    )
    caps.forEach((c) => io.observe(c))

    let pedido = 0
    const mede = () => {
      pedido = 0
      const meio = window.innerHeight * 0.45
      const r = raiz.getBoundingClientRect()
      setVisivel(r.top < meio && r.bottom > meio)
      // O ano corre entre um capítulo e o seguinte, como um odômetro andando para trás.
      const i = caps.findLastIndex((c) => c.getBoundingClientRect().top <= meio)
      if (i < 0) return setAno(Number(caps[0].dataset.ano))
      const c = caps[i].getBoundingClientRect()
      const de = Number(caps[i].dataset.ano)
      const ate = Number(caps[i + 1]?.dataset.ano ?? de)
      const avanco = Math.max(0, ((meio - c.top) / c.height - 0.72) / 0.28)
      setAno(Math.round(de + (ate - de) * Math.min(1, avanco)))
    }
    const rola = () => { pedido ||= requestAnimationFrame(mede) }
    mede()
    window.addEventListener('scroll', rola, { passive: true })
    window.addEventListener('resize', rola)
    return () => {
      io.disconnect()
      cancelAnimationFrame(pedido)
      window.removeEventListener('scroll', rola)
      window.removeEventListener('resize', rola)
    }
  }, [])

  return (
    <div className="fam-historia" ref={ref}>
      <div className={`fam-ano${visivel ? ' visivel' : ''}`} aria-hidden="true">{ano}</div>
      {children}
    </div>
  )
}
