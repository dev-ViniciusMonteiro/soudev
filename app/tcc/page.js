import Link from 'next/link'
import { openGraph, trilha } from '@/lib/seo'
import { SITE_URL, jsonLd } from '@/lib/site'
import './tcc.css'

const title = 'TCC: aplicativo de análise de saúde canina com inteligência artificial'
const description =
  'Meu TCC de Ciência da Computação (UNIFAJ, 2021) e sua continuação: anamnese do cão por foto e perguntas com IA, que indica quando é hora de procurar o veterinário. Com o sistema Help Your Dog para testar.'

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

const fluxoV2 = [
  ['Sinais de alerta', 'O tutor marca se há algum sinal de emergência. Se houver, o sistema já manda procurar o veterinário.'],
  ['Foto guiada', 'O tutor escolhe a região (pele, olho, ouvido, boca, pata, ferida, fezes, vômito ou corpo) e recebe dicas de como fotografar.'],
  ['Leitura da imagem', 'Uma IA de visão descreve o que vê, avalia se a foto serve e cria perguntas específicas para aquele caso.'],
  ['Anamnese', 'Perguntas da IA + perguntas fixas (apetite, água, disposição, vômito/diarreia, dor e há quanto tempo).'],
  ['Resultado e ficha', 'Urgência em 3 níveis, o que observar, cuidados seguros e uma ficha de anamnese para levar à consulta.'],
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

      <aside className="tcc-sistema" aria-label="Sistema criado a partir do TCC">
        <span className="tcc-sistema-icone" aria-hidden="true">🐶</span>
        <div>
          <p className="tcc-sistema-rotulo">Sistema criado a partir deste TCC</p>
          <h2>Help Your Dog: anamnese do cão por foto</h2>
          <p>Tire uma foto, responda perguntas rápidas e veja se é hora de ir ao veterinário, com uma ficha pronta para a consulta. Grátis, no celular.</p>
        </div>
        <Link href="/pet" className="btn btn-primary">Abrir o sistema</Link>
      </aside>

      <nav className="tcc-sumario" aria-label="Sumário">
        <p className="rotulo">Sumário</p>
        <ol>
          <li><a href="#parte-1">Parte 1 — O TCC original (2021): triagem por perguntas</a></li>
          <li><a href="#parte-2">Parte 2 — Anamnese veterinária assistida por imagem (2026)</a></li>
          <li><a href="#referencias">Referências</a></li>
        </ol>
      </nav>

      <h2 id="parte-1" className="tcc-parte">Parte 1 — O TCC original (2021)</h2>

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
          <strong>A continuação:</strong> em 2026 o projeto virou um sistema de verdade, com foco em <strong>fotos</strong> além das
          perguntas. Veja a <a href="#parte-2">Parte 2</a> ou <Link href="/pet">abra o Help Your Dog</Link>.
        </p>
      </section>

      <h2 id="parte-2" className="tcc-parte">Parte 2 — Anamnese veterinária assistida por imagem</h2>
      <p className="lead">
        Continuação do trabalho: a mesma proposta de pré-atendimento, agora com a foto como principal entrada. Esta parte descreve a
        teoria por trás do <Link href="/pet">Help Your Dog</Link> e como ele foi construído.
      </p>

      <section className="tool-info prose">
        <h2>2.1 O que é anamnese e por que ela importa</h2>
        <p>
          <strong>Anamnese</strong> é a entrevista que o veterinário faz com o tutor antes do exame: o que mudou, desde quando, se o cão
          come, bebe, vomita, sente dor, se tem vacinas em dia. Como o animal não fala, a anamnese depende do que o tutor observa e
          consegue contar. Ela orienta o exame físico e a escolha de exames, e boa parte do raciocínio clínico começa nela.
        </p>
        <p>
          <strong>Triagem</strong> é outra coisa: decidir <em>a urgência</em> do atendimento, não a doença. Em pronto-atendimento,
          animais com risco de vida (falta de ar, convulsão, sangramento, intoxicação) passam na frente. O TCC de 2021 se apoiava nesse
          processo; o sistema novo faz as duas coisas: uma <strong>triagem</strong> (urgência) e uma <strong>anamnese organizada</strong>{' '}
          (ficha para a consulta).
        </p>
      </section>

      <section className="tool-info prose">
        <h2>2.2 Por que usar imagem</h2>
        <p>
          Na versão de 2021, a entrada eram perguntas de sim ou não. O limite disso é que o tutor precisa saber <em>nomear</em> o que vê:
          “a pele está eritematosa?” é uma pergunta que quase ninguém responde bem. Uma foto registra o que o tutor não sabe descrever:
          cor, tamanho e forma de uma lesão, secreção no olho, aspecto das fezes, postura do corpo.
        </p>
        <p>Muitas queixas comuns em cães são visíveis:</p>
        <div className="tcc-numeros">
          <div><strong>Pele e pelo</strong><span>vermelhidão, falhas, crostas, caroços, parasitas visíveis</span></div>
          <div><strong>Olhos e ouvidos</strong><span>secreção, olho vermelho ou opaco, cera escura, inchaço</span></div>
          <div><strong>Boca</strong><span>tártaro, gengiva pálida, vermelha ou amarelada</span></div>
          <div><strong>Fezes e vômito</strong><span>sangue, muco, cor e consistência</span></div>
        </div>
        <p>
          A foto não substitui o exame: não mostra febre, dor à palpação ou o que acontece dentro do corpo. Por isso ela é combinada com
          perguntas, e não usada sozinha.
        </p>
      </section>

      <section className="tool-info prose">
        <h2>2.3 Da rede neural do TCC à visão computacional</h2>
        <p>
          A Parte 1 propunha uma rede neural que recebe as respostas e devolve “precisa ou não de veterinário”. Para imagem, a família de
          redes mais usada são as <strong>redes neurais convolucionais</strong> (CNNs): camadas de filtros que aprendem a reconhecer
          bordas, depois texturas, depois formas, até chegar a padrões como “lesão com crosta”. Foi uma CNN que, em 2017, classificou
          lesões de pele humana com desempenho comparável ao de dermatologistas (Esteva et al.).
        </p>
        <p>
          Treinar uma CNN própria exige milhares de fotos de cães <strong>rotuladas por veterinários</strong>, e esse conjunto de dados
          aberto praticamente não existe para cães. Por isso a primeira versão usa outro caminho:
        </p>
        <ul>
          <li>
            <strong>Modelos multimodais de linguagem e visão:</strong> modelos grandes, já treinados com bilhões de imagens e textos, que
            recebem uma foto e uma instrução e respondem em texto. Eles não foram feitos para veterinária, mas conseguem
            <em> descrever</em> o que aparece (“área avermelhada sem pelo, com crostas nas bordas”), que é exatamente o que falta ao tutor.
          </li>
          <li>
            <strong>Saída estruturada:</strong> o modelo é instruído a responder num formato fixo (o que vê, se a foto é avaliável,
            perguntas a fazer, urgência sugerida), para o sistema conseguir tratar a resposta como dado, e não como texto solto.
          </li>
        </ul>
        <p>
          O plano de longo prazo retoma a ideia original do TCC: com fotos doadas pelos tutores (com consentimento) e rotuladas por
          veterinários, treinar um modelo próprio, menor, que rode no celular.
        </p>
      </section>

      <section className="tool-info">
        <h2>2.4 Como o sistema funciona</h2>
        <ol className="tcc-fluxo">
          {fluxoV2.map(([t, d]) => (
            <li key={t}>
              <div><b>{t}</b><span>{d}</span></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="tool-info prose">
        <h2>2.5 Triagem híbrida: regras fixas + IA</h2>
        <p>
          Um modelo de IA pode errar ou “inventar” uma resposta com confiança. Em saúde, o erro mais grave é dizer que está tudo bem
          quando não está (falso negativo). Por isso o sistema combina duas fontes e fica sempre com a <strong>mais urgente</strong>:
        </p>
        <div className="tcc-tabela" role="table" aria-label="Fontes da triagem">
          <div role="row" className="cab"><span role="columnheader">Fonte</span><span role="columnheader">O que faz</span><span role="columnheader">Pode baixar a urgência?</span></div>
          <div role="row"><span role="cell">Regras fixas</span><span role="cell">Sinais de alerta (falta de ar, convulsão, veneno, filhote com vômito...) levam direto a “veterinário hoje”</span><span role="cell">Não</span></div>
          <div role="row"><span role="cell">IA de visão</span><span role="cell">Descreve a foto, sugere perguntas e uma urgência</span><span role="cell">Não: só pode subir</span></div>
          <div role="row"><span role="cell">Resultado</span><span role="cell">urgência = a maior entre as duas</span><span role="cell">—</span></div>
        </div>
        <p>
          O resultado tem três níveis: <strong>vermelho</strong> (veterinário hoje), <strong>amarelo</strong> (consulta em poucos
          dias) e <strong>verde</strong> (observar em casa). Na dúvida, o sistema escolhe o nível mais alto.
        </p>
      </section>

      <section className="tool-info prose">
        <h2>2.6 Ética, segurança e privacidade</h2>
        <ul>
          <li><strong>Não é diagnóstico:</strong> o sistema fala em “pode ser” e indica a urgência; quem examina, diagnostica e receita é o médico-veterinário.</li>
          <li><strong>Sem remédio:</strong> qualquer frase da IA que cite remédio, dose, pomada ou colírio é descartada antes de chegar ao tutor.</li>
          <li><strong>Fotos não são guardadas:</strong> passam pela IA e são descartadas. Só um contador anônimo limita o uso diário.</li>
          <li><strong>Limites conhecidos:</strong> foto escura, borrada ou de longe piora a análise; o modelo não foi validado clinicamente.</li>
        </ul>
      </section>

      <section className="tool-info prose">
        <h2>2.7 Próximos passos da pesquisa</h2>
        <ol>
          <li><strong>Validação com veterinários:</strong> comparar a urgência do sistema com a de profissionais nos mesmos casos, medindo principalmente quantos casos graves o sistema deixa passar (sensibilidade).</li>
          <li><strong>Base de dados própria:</strong> com consentimento, guardar fotos e o desfecho da consulta para criar um conjunto rotulado de cães brasileiros.</li>
          <li><strong>Modelo próprio:</strong> treinar uma CNN leve com essa base, como propunha o TCC, para rodar no próprio celular.</li>
          <li><strong>Outros animais:</strong> depois dos cães, gatos.</li>
        </ol>
        <p><Link href="/pet" className="btn btn-primary">Testar o Help Your Dog</Link></p>
      </section>

      <section id="referencias" className="tool-info prose">
        <h2>Referências</h2>
        <ul>
          <li>Kaminski, J. et al. Evolution of facial muscle anatomy in dogs. PNAS, 2019.</li>
          <li>Kujala, M. V. et al. Human empathy, personality and experience affect the emotion ratings of dog and human facial expressions. PLOS ONE, 2017.</li>
          <li>Davenport, T.; Kalakota, R. The potential for artificial intelligence in healthcare. Future Healthcare Journal, 2019.</li>
          <li>Lobo, L. C. Inteligência artificial e medicina. Revista Brasileira de Educação Médica, 2017.</li>
          <li>Rauber, T. Redes neurais artificiais, 2005.</li>
          <li>LeCun, Y.; Bengio, Y.; Hinton, G. Deep learning. Nature, 2015.</li>
          <li>Esteva, A. et al. Dermatologist-level classification of skin cancer with deep neural networks. Nature, 2017.</li>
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
