import Link from 'next/link'
import ListaEnigmas from '@/components/enigmas/ListaEnigmas'
import { STATUS, acervos, conquistasIA, conversas, enigmas } from '@/lib/enigmas'
import { labLinearA } from '@/lib/enigmas-lab'
import { openGraph } from '@/lib/seo'
import { SITE_URL, jsonLd } from '@/lib/site'
import './enigmas.css'

const title = 'Enigmas da Antiguidade: escritas nunca decifradas e o que a IA já leu'
const description = `Ranking de ${enigmas.length} escritas e símbolos antigos que ninguém conseguiu ler, como Linear A, Indo, Rongorongo e o Disco de Festo, além de um laboratório com análises por computador.`

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/enigmas' },
  openGraph: openGraph({ title, description, url: '/enigmas' }),
}

export default function EnigmasPage() {
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Enigmas da Antiguidade, do mais importante para o menos',
    numberOfItems: enigmas.length,
    itemListElement: enigmas.map((e, i) => ({ '@type': 'ListItem', position: i + 1, name: e.nome, url: `${SITE_URL}/enigmas/${e.slug}` })),
  }
  const f = labLinearA.formula
  return (
    <main className="container tool-page eg">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
      <p className="breadcrumb"><Link href="/">← Início</Link></p>
      <span className="eg-sobretitulo">Arqueologia + computação</span>
      <h1>Enigmas da Antiguidade</h1>
      <p className="lead">
        Escritas que ninguém consegue ler, orações gravadas em pedra e símbolos com milhares de anos. Abaixo estão os
        <strong> {enigmas.length} maiores mistérios, do mais importante para o menos</strong>, com tudo o que se sabe de cada um.
        Também tem um <strong>laboratório</strong> com análises por computador que fizemos aqui.
      </p>

      <Link href="/enigmas/linear-a#laboratorio" className="eg-destaque-lab">
        <span className="eg-destaque-rotulo">Do laboratório</span>
        <strong>A oração minoica segue sempre a mesma ordem</strong>
        <span>
          Analisamos as {labLinearA.geral.inscricoes.toLocaleString('pt-BR')} inscrições em Linear A. As palavras da fórmula religiosa
          aparecem em {f.inscricoes} vasos de {f.sitios.length} santuários diferentes, e a ordem entre elas se repetiu em
          {' '}{f.aFavor} de {f.aFavor + f.contra} comparações. É sinal de um texto fixo e recitado, como uma reza. Ver a análise →
        </span>
      </Link>

      <Link href="/enigmas/voynich#laboratorio" className="eg-destaque-lab eg-destaque-2">
        <span className="eg-destaque-rotulo">Do laboratório</span>
        <strong>O Voynich não é rabisco: o vocabulário muda com o assunto</strong>
        <span>
          Comparamos o manuscrito com português, latim e textos embaralhados. Ele tem a estatística de uma língua, e páginas escritas pelo
          mesmo escriba usam palavras diferentes quando o desenho muda de plantas para remédios. Ver a análise →
        </span>
      </Link>

      <Link href="/enigmas/rongorongo#laboratorio" className="eg-destaque-lab eg-destaque-3">
        <span className="eg-destaque-rotulo">Do laboratório</span>
        <strong>As tábuas da Ilha de Páscoa copiam textos umas das outras</strong>
        <span>
          Em 11.663 glifos, 45 trechos de 10 glifos ou mais se repetem em tábuas diferentes, e uma fórmula curta aparece em 5 textos
          distintos. Com os glifos embaralhados, isso nunca acontece. Ver a análise →
        </span>
      </Link>

      <h2 className="eg-h2">O ranking</h2>
      <ListaEnigmas enigmas={enigmas} status={STATUS} />

      <section className="eg-secao">
        <h2 className="eg-h2">Textos que existem, mas quase ninguém leu</h2>
        <p className="muted">É aqui que estão as descobertas de verdade: montanhas de textos guardados em museus, esperando leitura.</p>
        <div className="eg-tabela-rolagem">
          <table className="eg-tabela">
            <thead><tr><th>Acervo</th><th>Tamanho</th><th>Quanto já foi lido</th></tr></thead>
            <tbody>
              {acervos.map((a) => (
                <tr key={a.nome}><td>{a.nome}{a.deus && <span className="eg-deus eg-mini">Deus</span>}</td><td>{a.tamanho}</td><td>{a.lido}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="eg-secao">
        <h2 className="eg-h2">Conversas escritas da Antiguidade</h2>
        <p className="muted">Cartas, bilhetes e recados de pessoas comuns, que mostram como se falava há milhares de anos.</p>
        <div className="eg-grade">
          {conversas.map((c) => (
            <article key={c.nome} className="eg-mini-cartao">
              <h3>{c.nome}</h3>
              <p className="eg-onde">{c.epoca}{c.deus && <span className="eg-deus eg-mini">Deus</span>}</p>
              <p>{c.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="eg-secao">
        <h2 className="eg-h2">O que a IA já ajudou a ler</h2>
        <p className="muted">
          Até hoje, nenhuma escrita antiga desconhecida foi decifrada por IA. A IA está ajudando a ler o que estava ilegível,
          a juntar fragmentos, a datar e a traduzir mais rápido.
        </p>
        <div className="eg-grade">
          {conquistasIA.map((c) => (
            <article key={c.nome} className="eg-mini-cartao">
              <h3>{c.nome}</h3>
              <p className="eg-onde">{c.ano}{c.deus && <span className="eg-deus eg-mini">Deus</span>}</p>
              <p>{c.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <p className="eg-nota">
        Conteúdo revisado com o que se sabia até meados de 2026. Imagens do Wikimedia Commons, com autor e licença em cada página.
        O ranking considera o peso histórico, a quantidade de texto que espera leitura e o quanto cada descoberta mudaria o que sabemos.
      </p>
    </main>
  )
}
