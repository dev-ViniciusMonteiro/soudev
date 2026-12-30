import Link from 'next/link'
import { openGraph, trilha } from '@/lib/seo'
import { SITE_URL, jsonLd } from '@/lib/site'
import './tcc.css'

const title = 'TCC: aplicativo de análise de saúde canina com inteligência artificial'
const description =
  'Meu TCC de Ciência da Computação (UNIFAJ, 2021): um app de pré-atendimento para cães que, por perguntas de triagem e uma rede neural, indica quando é hora de procurar o veterinário.'

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/tcc' },
  openGraph: openGraph({ type: 'article', title, description, url: '/tcc' }),
}

const ficha = [
  ['Título', 'Desenvolvimento de aplicação móvel para análise de saúde canina através de inteligência artificial'],
  ['Curso', 'Bacharelado em Ciência da Computação, Centro Universitário de Jaguariúna (UNIFAJ)'],
  ['Ano', '2021'],
  ['Autores', 'Gustavo Carlini, Vinicius Faccini de Oliveira e Vinicius Monteiro Orlandi'],
  ['Orientação', 'Prof. Vandeir Aniceto Pinheiro'],
  ['Palavras-chave', 'Inteligência artificial, redes neurais, cachorro'],
]

const fluxo = [
  ['Tela do app (React)', 'Busca as perguntas de triagem e mostra cada uma com resposta sim ou não.'],
  ['API “Help your dog” (Node + Express)', 'Recebe as respostas e cuida da regra de negócio.'],
  ['API “IA Python”', 'Passa as respostas pela rede neural e devolve se o cão precisa de veterinário, com uma taxa de acerto.'],
  ['API “BD” (Sequelize + mysql2)', 'Guarda perguntas, respostas e resultado no MySQL, com consultas protegidas contra SQL injection.'],
  ['Resultado na tela', 'O dono vê se é hora de procurar ajuda especializada.'],
]

const pilha = ['React.js', 'Node.js', 'Express', 'Fetch/Ajax', 'Python', 'MySQL 8', 'Sequelize', 'dotenv', 'Docker', 'API REST']

export default function Tcc() {
  const structured = [
    {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline: title,
      name: 'Desenvolvimento de aplicação móvel para análise de saúde canina através de inteligência artificial',
      description,
      url: `${SITE_URL}/tcc`,
      inLanguage: 'pt-BR',
      datePublished: '2021',
      author: [{ '@type': 'Person', name: 'Gustavo Carlini' }, { '@type': 'Person', name: 'Vinicius Faccini de Oliveira' }, { '@type': 'Person', name: 'Vinicius Monteiro Orlandi' }],
      sourceOrganization: { '@type': 'CollegeOrUniversity', name: 'Centro Universitário de Jaguariúna (UNIFAJ)' },
      keywords: 'inteligência artificial, redes neurais, cachorro, saúde canina, triagem veterinária',
    },
    trilha([['TCC', '/tcc']]),
  ]

  return (
    <main className="container tool-page">
      <nav className="breadcrumb" aria-label="Você está em">
        <Link href="/">Início</Link>
        <span aria-hidden="true">/</span>
        <span>TCC</span>
      </nav>

      <header>
        <h1>Meu TCC: um app que ajuda a saber quando o cachorro precisa de veterinário</h1>
        <p className="lead">
          Trabalho de conclusão do curso de Ciência da Computação. A ideia: qualquer pessoa com um celular responde perguntas sobre o cão
          e uma rede neural indica se é hora de buscar ajuda especializada, para o dono não deixar a ida ao veterinário para tarde demais.
        </p>
      </header>

      <section className="tool-info">
        <h2>Ficha do trabalho</h2>
        <dl className="tcc-ficha">
          {ficha.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd>{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="tool-info prose">
        <h2>O problema</h2>
        <div className="tcc-numeros">
          <div><strong>46,1%</strong><span>dos domicílios brasileiros têm ao menos um cão (PNS/IBGE)</span></div>
          <div><strong>~34 mi</strong><span>de cães convivendo com famílias no Brasil</span></div>
          <div><strong>~80%</strong><span>dos brasileiros usam smartphone (GSMA, 2019)</span></div>
        </div>
        <p>
          Cuidar de um cão inclui perceber sinais de que algo não vai bem. Isso não é simples: o cachorro se comunica pelo corpo, pelo
          latido e pelas expressões do rosto, e na correria do dia a dia muitos sinais passam despercebidos. Quando o dono percebe, às
          vezes a doença já avançou.
        </p>
        <p>
          Ao mesmo tempo, a inteligência artificial já ajuda médicos a detectar doenças em pessoas, como tumores em exames de imagem. O
          trabalho leva essa ideia para a saúde animal, sem substituir o veterinário: o objetivo é dizer <em>quando</em> procurá-lo.
        </p>
      </section>

      <section className="tool-info prose">
        <h2>A proposta</h2>
        <p>
          O ponto de partida é a <strong>triagem</strong>, que é o que o veterinário faz quando o cão chega à clínica. Catalogamos
          perguntas baseadas nesse processo, cada uma com um grau de urgência, numa planilha. Essas mesmas perguntas aparecem no app e
          viram a entrada da rede neural.
        </p>
        <p>
          A rede é treinada de forma supervisionada: para cada conjunto de respostas já se sabe a saída esperada (precisa ou não de
          veterinário). Assim ela aprende quais combinações de sintomas pedem atenção.
        </p>
      </section>

      <section className="tool-info">
        <h2>Como o sistema funciona</h2>
        <ol className="tcc-fluxo">
          {fluxo.map(([t, d]) => (
            <li key={t}>
              <div><b>{t}</b><span>{d}</span></div>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: 14 }}>Cada parte roda no seu próprio container Docker, o que facilita escalar o sistema.</p>
        <ul className="tcc-pilha" aria-label="Tecnologias usadas">
          {pilha.map((p) => <li key={p}>{p}</li>)}
        </ul>
      </section>

      <section className="tool-info prose">
        <h2>Até onde o trabalho chegou</h2>
        <p>
          O artigo descreve a estrutura completa (telas, APIs, banco e containers) e a base de perguntas. O treinamento da rede neural
          ficou registrado como etapa em andamento, a ser detalhada depois.
        </p>
        <p className="tcc-aviso">
          <strong>O próximo passo:</strong> estou retomando o projeto para virar um app de verdade, começando por cães, com foco em
          analisar <strong>fotos</strong> além das perguntas. Como no TCC, ele vai indicar a urgência de procurar um veterinário, não
          dar diagnóstico.{' '}
          <Link href="/pet">Experimente o Help Your Dog</Link>.
        </p>
      </section>

      <section className="tool-info prose">
        <h2>Principais referências</h2>
        <ul>
          <li>Kaminski, J. et al. Evolution of facial muscle anatomy in dogs. PNAS, 2019.</li>
          <li>Kujala, M. V. et al. Human empathy, personality and experience affect the emotion ratings of dog and human facial expressions. PLOS ONE, 2017.</li>
          <li>Davenport, T.; Kalakota, R. The potential for artificial intelligence in healthcare. Future Healthcare Journal, 2019.</li>
          <li>Lobo, L. C. Inteligência artificial e medicina. Revista Brasileira de Educação Médica, 2017.</li>
          <li>Rauber, T. Redes neurais artificiais, 2005.</li>
          <li>IBGE, Pesquisa Nacional de Saúde, via Correio Braziliense, 2020; GSMA, Economia Móvel na América Latina, 2019.</li>
        </ul>
        <p>
          <Link href="/sobre">Saiba mais sobre mim</Link> ou <Link href="/curriculo">veja meu currículo</Link>.
        </p>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(structured)} />
    </main>
  )
}
