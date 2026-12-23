'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

const FILTROS = [
  ['todos', 'Todos'],
  ['deus', 'Ligados a Deus'],
  ['misterio', 'Mistério total'],
  ['parcial', 'Lido em parte'],
]

// Lista ranqueada dos enigmas com filtro. A posição no ranking não muda quando se filtra.
export default function ListaEnigmas({ enigmas, status }) {
  const [filtro, setFiltro] = useState('todos')
  const visiveis = enigmas
    .map((e, i) => ({ ...e, posicao: i + 1 }))
    .filter((e) => filtro === 'todos' || (filtro === 'deus' ? e.deus : e.status === filtro))
  return (
    <>
      <div className="eg-filtros" role="group" aria-label="Filtrar enigmas">
        {FILTROS.map(([id, nome]) => (
          <button key={id} type="button" aria-pressed={filtro === id} className={filtro === id ? 'ativo' : ''} onClick={() => setFiltro(id)}>
            {nome}
          </button>
        ))}
        <span className="eg-contagem">{visiveis.length} de {enigmas.length}</span>
      </div>
      <ol className="eg-lista">
        {visiveis.map((e) => (
          <li key={e.slug}>
            <Link href={`/enigmas/${e.slug}`} className="eg-cartao">
              <div className="eg-cartao-img">
                {e.imagem ? (
                  <Image src={e.imagem.src} alt={e.legenda} fill sizes="(max-width: 720px) 100vw, 380px" />
                ) : (
                  <span className="eg-sem-img" aria-hidden="true">?</span>
                )}
                <span className="eg-posicao">#{e.posicao}</span>
              </div>
              <div className="eg-cartao-corpo">
                <div className="eg-selos">
                  <span className={`eg-status eg-${e.status}`}>{status[e.status].nome}</span>
                  {e.deus && <span className="eg-deus">Ligado a Deus</span>}
                  {e.laboratorio && <span className="eg-lab">Laboratório</span>}
                </div>
                <h3>{e.nome}</h3>
                <p className="eg-onde">{e.local} · {e.epoca}</p>
                <p>{e.resumo}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </>
  )
}
