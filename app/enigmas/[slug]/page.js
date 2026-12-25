import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import LabLinearA from '@/components/enigmas/LabLinearA'
import LabVoynich from '@/components/enigmas/LabVoynich'
import LabRongorongo from '@/components/enigmas/LabRongorongo'
import LabIndo from '@/components/enigmas/LabIndo'
import { STATUS, enigmas, getEnigma } from '@/lib/enigmas'
import { metaDescricao, openGraph } from '@/lib/seo'
import { SITE_URL, jsonLd } from '@/lib/site'
import '../enigmas.css'

export const dynamicParams = false
export function generateStaticParams() {
  return enigmas.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const e = getEnigma(slug)
  if (!e) return {}
  const title = `${e.nome}: o que se sabe e por que ninguém decifrou`
  return {
    title: { absolute: `${title} | Enigmas da Antiguidade` },
    description: metaDescricao(e.resumo),
    alternates: { canonical: `/enigmas/${e.slug}` },
    openGraph: openGraph({ title, description: metaDescricao(e.resumo), url: `/enigmas/${e.slug}` }),
  }
}

export default async function EnigmaPage({ params }) {
  const { slug } = await params
  const e = getEnigma(slug)
  if (!e) notFound()
  const posicao = enigmas.indexOf(e) + 1
  const url = `${SITE_URL}/enigmas/${e.slug}`
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${e.nome}: o que se sabe e por que ninguém decifrou`,
      description: e.resumo,
      url,
      inLanguage: 'pt-BR',
      ...(e.imagem ? { image: `${SITE_URL}${e.imagem.src}` } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Enigmas', item: `${SITE_URL}/enigmas` },
        { '@type': 'ListItem', position: 3, name: e.nome, item: url },
      ],
    },
  ]
  const anterior = enigmas[posicao - 2]
  const proximo = enigmas[posicao]
  return (
    <main className="container tool-page eg eg-pagina">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <p className="breadcrumb"><Link href="/">Início</Link> / <Link href="/enigmas">Enigmas</Link></p>
      <div className="eg-selos">
        <span className="eg-ranking">#{posicao} de {enigmas.length}</span>
        <span className={`eg-status eg-${e.status}`}>{STATUS[e.status].nome}</span>
        {e.deus && <span className="eg-deus">Ligado a Deus</span>}
      </div>
      <h1>{e.nome}</h1>
      <p className="eg-onde">{e.local} · {e.epoca}</p>
      <p className="lead">{e.resumo}</p>

      {e.imagem && (
        <figure className="eg-figura">
          <div className="eg-figura-img">
            <Image src={e.imagem.src} alt={e.legenda} fill priority sizes="(max-width: 860px) 100vw, 820px" />
          </div>
          <figcaption>
            {e.legenda} Imagem: {e.imagem.autor}, {e.imagem.licenca}, via{' '}
            <a href={e.imagem.pagina} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
          </figcaption>
        </figure>
      )}

      <dl className="eg-numeros">
        {e.numeros.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>

      <section className="eg-bloco">
        <h2>O que já se sabe</h2>
        <ul>{e.sabe.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
      <section className="eg-bloco">
        <h2>Teorias</h2>
        <ul>{e.teorias.map((s) => <li key={s}>{s}</li>)}</ul>
      </section>
      <section className="eg-bloco">
        <h2>Por que é tão difícil</h2>
        <p>{e.dificil}</p>
      </section>
      <section className="eg-bloco">
        <h2>Computadores e IA</h2>
        <p>{e.ia}</p>
        <p className="muted">{STATUS[e.status].nome}: {STATUS[e.status].texto}</p>
      </section>

      {e.laboratorio && e.slug === 'linear-a' && <LabLinearA />}
      {e.laboratorio && e.slug === 'voynich' && <LabVoynich />}
      {e.laboratorio && e.slug === 'rongorongo' && <LabRongorongo />}
      {e.laboratorio && e.slug === 'vale-do-indo' && <LabIndo />}

      <nav className="eg-navegacao" aria-label="Outros enigmas">
        {anterior ? <Link href={`/enigmas/${anterior.slug}`}>← #{posicao - 1} {anterior.nome}</Link> : <span />}
        <Link href="/enigmas">Ver o ranking</Link>
        {proximo ? <Link href={`/enigmas/${proximo.slug}`}>#{posicao + 1} {proximo.nome} →</Link> : <span />}
      </nav>
    </main>
  )
}
