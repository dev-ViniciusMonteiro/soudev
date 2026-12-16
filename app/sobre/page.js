import Image from 'next/image'
import Link from 'next/link'
import { curriculo as cv } from '@/lib/curriculo'
import { gruposDeProjetos, totalDeProjetos } from '@/lib/projetos'
import { SITE_ID, openGraph, pessoa, trilha } from '@/lib/seo'
import { SITE_URL, jsonLd, site } from '@/lib/site'
import './sobre.css'

const title = 'Quem é Vinicius Monteiro Orlandi, desenvolvedor full stack'
const description = `Tech Lead e desenvolvedor full stack em Mogi Guaçu/SP, com mais de 8 anos de experiência e ${totalDeProjetos} projetos no ar. Veja a lista completa, formação e contato.`

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/sobre' },
  openGraph: openGraph({ type: 'profile', title, description, url: '/sobre' }),
}

const contagem = gruposDeProjetos.map((g) => `${g.itens.length} em ${g.nome.toLowerCase()}`).join(', ')

const fatos = [
  ['Nome', cv.nome],
  ['Atuação', site.role],
  ['Empresa atual', cv.empresa.nome],
  ['Experiência', 'Mais de 8 anos'],
  ['Onde fica', 'Mogi Guaçu/SP, com atendimento online para todo o Brasil'],
  ['Formação', `${cv.formacao[0][0]}, ${cv.formacao[0][1]} (${cv.formacao[0][2]})`],
  ['Projetos no ar', `${totalDeProjetos}, todos abertos para testar neste site`],
]

const faq = [
  ['Quem é Vinicius Monteiro Orlandi?', `${site.bio} Trabalha na ${cv.empresa.nome} e publica neste site os seus projetos pessoais.`],
  ['Quantos projetos pessoais Vinicius Monteiro tem no ar?', `São ${totalDeProjetos} projetos publicados em ${SITE_URL.replace('https://', '')}: ${contagem}. Todos abrem no navegador. Os jogos que partem de projetos de código aberto ou feitos em grupo têm os créditos na própria página.`],
  ['Com quais tecnologias ele trabalha?', `${cv.competencias[0][1]}, além de cloud (AWS, Azure e Oracle), e-commerce e IA generativa.`],
  ['Ele desenvolve sites, sistemas e apps sob encomenda?', 'Sim. Faz sites, sistemas e apps sob medida, coloca projetos no ar, implanta IA em empresas e dá aulas de programação. O orçamento é grátis e o atendimento é online para todo o Brasil, ou presencial em Mogi Guaçu/SP.'],
  ['Como entrar em contato?', `Pelo e-mail ${cv.email}, pelo LinkedIn ou pelo Instagram ${site.instagramHandle}.`],
]

export default function Sobre() {
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: title,
      description,
      url: `${SITE_URL}/sobre`,
      inLanguage: 'pt-BR',
      dateModified: site.updated,
      isPartOf: { '@id': SITE_ID },
      mainEntity: pessoa,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `Projetos de ${site.name}`,
      numberOfItems: totalDeProjetos,
      itemListElement: gruposDeProjetos.flatMap((g) => g.itens).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nome, url: `${SITE_URL}${p.href}` })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    trilha([['Sobre', '/sobre']]),
  ]

  return (
    <main className="container tool-page">
      <nav className="breadcrumb" aria-label="Você está em">
        <Link href="/">Início</Link>
        <span aria-hidden="true">/</span>
        <span>Sobre</span>
      </nav>

      <header className="sobre-topo">
        <Image src="/vinicius-rosto.jpg" alt={`Foto de ${cv.nome}`} width={192} height={192} priority className="sobre-foto" />
        <div>
          <h1>{cv.nome}</h1>
          <p className="lead">
            {site.role} no Brasil, com mais de 8 anos de experiência e {totalDeProjetos} projetos no ar.
          </p>
          <p className="sobre-acoes">
            <Link href="/servicos" className="btn btn-primary">Pedir um orçamento</Link>
            <Link href="/curriculo" className="btn btn-ghost">Ver o currículo</Link>
          </p>
        </div>
      </header>

      <section className="tool-info">
        <h2>Em resumo</h2>
        <dl className="sobre-fatos">
          {fatos.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="tool-info prose">
        <h2>O que eu faço</h2>
        <p>{cv.resumo}</p>
        <p>
          Fora do trabalho, crio e publico projetos próprios: sistemas de gestão, apps, jogos e ferramentas do dia a dia. Todos estão
          listados abaixo e dá para abrir e testar cada um.
        </p>
        <p>
          {[...cv.links.filter(([nome]) => nome !== 'Currículo online'), ['Instagram', site.instagram]].map(([nome, url], i) => (
            <span key={url}>
              {i > 0 && ' · '}
              <a href={url} target="_blank" rel="me noopener noreferrer">{nome}</a>
            </span>
          ))}
        </p>
      </section>

      <section id="projetos" className="tool-info">
        <h2>Todos os {totalDeProjetos} projetos</h2>
        {gruposDeProjetos.map((g) => (
          <div key={g.id} className="sobre-grupo">
            <h3>
              <Link href={g.href}>{g.nome}</Link> <span className="muted">({g.itens.length})</span>
            </h3>
            <ul>
              {g.itens.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} prefetch={false}>{p.nome}</Link>
                  <span>{p.texto}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="tool-info">
        <h2>Perguntas frequentes</h2>
        <div className="faq">
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
    </main>
  )
}
