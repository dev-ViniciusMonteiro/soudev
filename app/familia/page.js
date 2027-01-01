import Link from 'next/link'
import ArvoreAnimada from '@/components/familia/ArvoreAnimada'
import Cena from '@/components/familia/Cena'
import MaquinaDoTempo from '@/components/familia/MaquinaDoTempo'
import { capitulos, fontes } from '@/lib/familia'
import { openGraph } from '@/lib/seo'
import { site } from '@/lib/site'
import './familia.css'

const title = 'A família Monteiro, de hoje até 1844'
const description = 'Sete gerações da minha família contadas de trás para frente: a estrada com o nome do meu avô, o Carnaval na hora errada, a travessia da Itália e as raízes em Bragança.'

// Página de família: abre para quem tem o link ou vem pelo rodapé, mas fica fora dos buscadores (como /felizanonovo).
export const metadata = {
  title,
  description,
  alternates: { canonical: '/familia' },
  openGraph: openGraph({ type: 'article', title, description, url: '/familia' }),
  robots: { index: false, follow: false },
}

export default function Familia() {
  return (
    <main className="fam" id="topo-familia">
      <div className="container fam-topo">
        <nav className="breadcrumb" aria-label="Você está em">
          <Link href="/">Início</Link>
          <span aria-hidden="true">/</span>
          <span>Família</span>
        </nav>
        <h1>A gente vem de longe</h1>
        <p className="lead">
          Sete gerações dos Monteiro de Itapira, contadas ao contrário: começa em mim e desce até 1844. Cada passo para baixo é uma raiz mais funda.
        </p>
        <ArvoreAnimada />
      </div>

      <MaquinaDoTempo>
        {capitulos.map((c, i) => (
          <section key={c.id} id={c.id} data-ano={c.ano} className={`fam-cap${i % 2 ? ' inverte' : ''}`} style={{ '--camada': `var(--c${i})` }} data-escuro={i > 4 ? '' : undefined}>
            <div className="container fam-cap-dentro">
              <Cena tipo={c.cena} />
              <div className="fam-cap-texto">
                <p className="fam-selo">{c.selo}</p>
                <h2>{c.titulo}</h2>
                {c.texto.map((t) => <p key={t.slice(0, 30)}>{t}</p>)}
              </div>
            </div>
          </section>
        ))}
      </MaquinaDoTempo>

      <section className="fam-fim">
        <div className="container">
          <h2>E tudo isso deu na gente</h2>
          <p>
            Uma viúva que segurou a casa com sete filhos, uma moça que atravessou o oceano, um negociante compadre de meio mundo e um folião que não aceitava chuva. Quem é da família carrega um pouco de cada um.
          </p>
          <p>Falta muita história aqui. Se você é da família e tem uma foto, um apelido ou um causo, me conta.</p>
          <div className="fam-acoes">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Mandar uma história</a>
            <a href="#topo-familia" className="btn">Subir de volta para 2026</a>
          </div>

          <details className="fam-fontes">
            <summary>De onde saiu tudo isso</summary>
            <p>
              Certidões e livros de igreja digitalizados, jornais e crônicas de Itapira. As cartas de 1934 e 1936 estão em “Os Deuses de Itapira”, de Carlos Rodrigues Brandão. O parentesco de Jerônimo e Isabel vem da árvore pública do FamilySearch e ainda não foi conferido em documento. Parentes vivos não são citados pelo nome.
            </p>
            <ul>
              {fontes.map(([nome, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{nome}</a></li>)}
            </ul>
          </details>
        </div>
      </section>
    </main>
  )
}
