// História da família Monteiro (lado materno), contada do mais novo para o mais antigo.
// Só entram nomes de quem já se foi: parentes vivos aparecem sem nome. Cada fato tem documento ou publicação em `fontes`.

// Árvore de ponta-cabeça: x e y no desenho de 720 x 1010. `pais` aponta para os casais da geração de cima no tempo.
export const casais = [
  { id: 'eu', x: 360, y: 50, rotulo: ['Eu'], nome: 'Vinicius', quando: 'Hoje', texto: 'O galho mais novo desta história. É daqui que a gente começa a descer.', pais: ['mae'], capitulo: 'hoje' },
  { id: 'mae', x: 360, y: 165, rotulo: ['Minha mãe'], nome: 'Minha mãe', quando: 'Hoje', texto: 'É por ela que eu sou Monteiro. Tudo que aparece daqui para baixo é a família dela.', pais: ['rubens'], capitulo: 'hoje' },
  { id: 'rubens', x: 360, y: 300, rotulo: ['Rubens', 'e Ivodette'], nome: 'Rubens Ubirajara Monteiro e Ivodette Franco Monteiro', quando: 'Meus avós', texto: 'Ele nasceu em Itapira em 15 de agosto de 1932. Hoje é nome de estrada.', pais: ['laudelino', 'franco'], capitulo: 'estrada' },
  { id: 'laudelino', x: 300, y: 445, rotulo: ['Laudelino', 'e Ilda'], nome: 'Laudelino Pires Monteiro e Ilda Salles', quando: 'Meus bisavós', texto: 'Casaram em Itapira em 12 de fevereiro de 1927. Ele era o famoso Laú do Simplício.', pais: ['simplicio', 'cezidio'], capitulo: 'laudelino' },
  { id: 'franco', x: 590, y: 445, rotulo: ['João', 'e Eliza'], nome: 'João Franco e Eliza', quando: 'Meus bisavós', texto: 'Pais da vó Ivodette. Deles só temos os nomes: a próxima investigação é aqui.', pais: [], misterio: true },
  { id: 'simplicio', x: 185, y: 605, rotulo: ['Simplício', 'e Belisária'], nome: 'Simplício Pires Monteiro e Belisária Maria da Silveira', quando: 'Meus trisavós', texto: 'Ele, negociante vindo de Bragança. Casaram em 24 de janeiro de 1882, no ano em que o trem chegou.', pais: ['francisco', 'moraes'], capitulo: 'trem' },
  { id: 'cezidio', x: 510, y: 605, rotulo: ['Cezídio', 'e Antônia'], nome: 'Cezídio Marques Salles e Antônia Coppo', quando: 'Meus trisavós', texto: 'Ele de Limeira, ela de Veggiano, na Itália. Casaram em 28 de fevereiro de 1905.', pais: ['manoel', 'jacomo'], capitulo: 'antonia' },
  { id: 'francisco', x: 85, y: 770, rotulo: ['Francisco', 'e Anna'], nome: 'Francisco Pires Monteiro e Anna Francisca de Jesus', quando: 'Meus tetravós', texto: 'Já aparecem como padrinhos nos livros de batismo de Bragança em 1844.', pais: [], capitulo: 'raizes' },
  { id: 'moraes', x: 268, y: 770, rotulo: ['Francisco Luiz', 'e Maria Salomé'], nome: 'Francisco Luiz de Moraes e Maria Salomé da Silveira', quando: 'Meus tetravós', texto: 'Pais da Belisária.', pais: ['jeronimo'], capitulo: 'raizes' },
  { id: 'manoel', x: 452, y: 770, rotulo: ['Manoel', 'e Francisca'], nome: 'Manoel Gonçalves Marques e Francisca Maria das Dores', quando: 'Meus tetravós', texto: 'Casaram em Limeira em 19 de fevereiro de 1876.', pais: ['jose', 'salles'], capitulo: 'limeira' },
  { id: 'jacomo', x: 635, y: 770, rotulo: ['Jácomo', 'e Fortunata'], nome: 'Jácomo Coppo e Fortunata', quando: 'Meus tetravós', texto: 'Os pais italianos da Antônia. Ele morreu em 1918, aos 67 anos.', pais: ['daniel'], capitulo: 'antonia' },
  { id: 'jeronimo', x: 185, y: 930, rotulo: ['Jerônimo', 'e Isabel'], nome: 'Jerônimo Gonçalves Lopes e Isabel Maria Pinheiro', quando: 'Pais dos meus tetravós', texto: 'Avós da Belisária. Isabel morreu em abril de 1880.', pais: [], capitulo: 'raizes' },
  { id: 'jose', x: 362, y: 930, rotulo: ['José', 'e Anna Maria'], nome: 'José Gonçalves Marques e Anna Maria de Jesus', quando: 'Pais dos meus tetravós', texto: 'Os nomes deles sobreviveram numa única linha da certidão de casamento do filho.', pais: [], capitulo: 'limeira' },
  { id: 'salles', x: 528, y: 930, rotulo: ['Manoel Fco.', 'e Maria Fca.'], nome: 'Manoel Francisco de Salles e Maria Francisca de Campos', quando: 'Pais dos meus tetravós', texto: 'Pais da Francisca. É deles que vem o sobrenome Salles.', pais: [], capitulo: 'limeira' },
  { id: 'daniel', x: 668, y: 930, rotulo: ['Daniel'], nome: 'Daniel Coppo', quando: 'Pai do meu tetravô', texto: 'Do lado de lá do oceano, na região de Pádua.', pais: [], capitulo: 'raizes' },
]

export const capitulos = [
  {
    id: 'hoje', ano: 2026, selo: 'Hoje', cena: 'folha', titulo: 'Começa por mim',
    texto: [
      'Eu sou o Vinicius e faço software em Mogi Guaçu. Mas, antes da minha primeira linha de código, seis gerações já tinham trabalhado, casado, atravessado oceano, comprado briga com a polícia e saído no Carnaval na hora errada.',
      'Esta é a família da minha mãe, os Monteiro de Itapira. Aperta o cinto: daqui em diante a gente só anda para trás.',
    ],
  },
  {
    id: 'ilka', ano: 2025, selo: '2025', cena: 'sol', titulo: 'Ilka, 95 anos de mundo',
    texto: [
      'Irmã mais velha do meu avô, Ilka nasceu em 17 de setembro de 1929 e se despediu em julho de 2025. Em 1948 tinha casado com João Becchelli.',
      'Faça a conta do que cabe nisso: ela viu chegar a televisão, o homem na Lua e a internet. Dos oito filhos da casa, foi a primeira a abrir o caminho.',
    ],
  },
  {
    id: 'estrada', ano: 2023, selo: '2023', cena: 'estrada', titulo: 'Meu avô virou estrada',
    texto: [
      'A Lei 6.259, de 2023, colocou no mapa de Itapira a Estrada Municipal Rubens Ubirajara Monteiro, na Tapera Grande.',
      'Muita gente deixa saudade. O vô Rubens deixou saudade e endereço.',
    ],
  },
  {
    id: 'ilda', ano: 1945, selo: '1945', cena: 'casa', titulo: 'Ilda segura a casa',
    texto: [
      'Em abril de 1945 o Laudelino morreu, e minha bisavó Ilda, a Wilda das nossas conversas, ficou com sete filhos. A mais velha tinha 15 anos. A caçula ainda era pequenininha. Meu avô, com 12, era o único menino.',
      'Não tem lei nem placa com o nome dela. Devia ter. Se existe alguém aqui para contar esta história, é porque a Ilda segurou a casa de pé.',
    ],
  },
  {
    id: 'protesto', ano: 1934, selo: '1934', cena: 'carta', titulo: 'Assinado: Laudelino',
    texto: [
      'Em fevereiro de 1934 a polícia impediu uma procissão em Itapira. Teve carta de protesto, e embaixo dela estava o nome do meu bisavô. Em 1936 ele assinou outra.',
      'Décadas depois, um antropólogo foi estudar a religião da cidade e encontrou as cartas. O Laudelino entrou para a história com letra e assinatura.',
    ],
  },
  {
    id: 'rubens', ano: 1932, selo: '1932', cena: 'estrela', titulo: 'Nascido no meio de uma revolução',
    texto: [
      'São Paulo estava em guerra com o governo federal, e Itapira ficava bem na frente de batalha do leste. Foi nesse agosto, no dia 15, que o Rubens resolveu nascer.',
      'Com um começo desses, virar estrada foi só questão de tempo.',
    ],
  },
  {
    id: 'hirondina', ano: 1929, selo: '1929', cena: 'andorinha', titulo: 'Hirondina',
    texto: [
      'A irmã da Ilda casou com João do Amaral em 26 de outubro de 1929, e o Laudelino foi testemunha. Quinze dias depois ela partiu, aos 20 anos.',
      'O nome dela lembra andorinha, “hirondelle” em francês. Foi um voo curto, e por isso mesmo ela está aqui: nesta família ninguém fica sem ser contado.',
    ],
  },
  {
    id: 'laudelino', ano: 1927, selo: '1927', cena: 'cinema', titulo: 'Laú do Simplício casa com a Ilda',
    texto: [
      'Em 12 de fevereiro de 1927, o moço do comércio e a filha da italiana disseram sim. Dali vieram oito filhos, e um deles é o meu avô.',
      'Todo mundo na cidade conhecia o Laú. Um cronista antigo lembrou dele na porta do Cine Recreio, com amigos de apelidos como Padeirão e João Mamangava, desistindo da sessão porque o filme era “uma bomba”. Crítico de cinema, antes de inventarem a nota por estrelinhas.',
    ],
  },
  {
    id: 'carnaval', ano: 1914, selo: '1914', cena: 'carnaval', titulo: 'O Carnaval da hora errada',
    texto: [
      'Choveu os três dias de folia. Laudelino, com uns 20 anos, não se conformou: saiu com os amigos na Quarta-feira de Cinzas. O padre tentou impedir e não conseguiu.',
      'No grupo ia um tal de Menotti Del Picchia, que depois seria um dos nomes da Semana de Arte Moderna. Um deles arrastava um banco quebrado pela rua, piada com o Banco de Custeio Rural, que tinha falido no ano anterior. Meme, versão 1914.',
    ],
  },
  {
    id: 'banda', ano: 1907, selo: '1907', cena: 'musica', titulo: 'Entra a banda',
    texto: [
      'A irmã do Laudelino, Francisca Eugênia, casou em 12 de dezembro de 1907 com Alfredo Ceragioli, italiano da Toscana, comerciante e músico da Banda Lyra Itapirense.',
      'Festa de família com banda própria. Não dá para competir.',
    ],
  },
  {
    id: 'antonia', ano: 1905, selo: '1905', cena: 'navio', titulo: 'Antônia atravessou o oceano',
    texto: [
      'Antônia Coppo nasceu em Veggiano, pertinho de Pádua, na Itália. Ainda menina ou mocinha, veio parar do outro lado do mundo. Aos 17 anos, em 28 de fevereiro de 1905, casou em Itapira com Cezídio Marques Salles, de 23.',
      'Foi mãe da Ilda, da Hirondina e do Argemiro. Ficou viúva cedo e viveu até 1978, com 89 anos. Quando alguém da família teimar em alguma coisa, já sabe de quem puxou.',
    ],
  },
  {
    id: 'trem', ano: 1882, selo: '1882', cena: 'trem', titulo: 'O ano do trem e do casamento',
    texto: [
      'A cidade ainda se chamava Penha do Rio do Peixe quando os trilhos chegaram. No mesmo ano, em 24 de janeiro, Simplício Pires Monteiro, negociante vindo de Bragança, casou com Belisária Maria da Silveira.',
      'Tiveram pelo menos sete filhos. E o Simplício vivia nos livros da igreja como padrinho e testemunha dos outros: era compadre de meio mundo.',
    ],
  },
  {
    id: 'limeira', ano: 1876, selo: '1876', cena: 'pena', titulo: 'Uma folha, seis nomes',
    texto: [
      'Limeira, 19 de fevereiro de 1876. Manoel Gonçalves Marques casa com Francisca Maria das Dores, e alguém anota tudo à mão, com pena e tinta.',
      'Nessa única folha estavam guardados também os pais dos dois: José e Anna Maria, Manoel Francisco e Maria Francisca. Ficaram 150 anos esperando alguém ler. Lemos.',
    ],
  },
  {
    id: 'raizes', ano: 1844, selo: '1844', cena: 'raiz', titulo: 'As raízes mais fundas',
    texto: [
      'O registro mais antigo que achamos é de Bragança: a partir de 1844, Francisco Pires Monteiro e Anna Francisca de Jesus aparecem nos livros como padrinhos. O primeiro Monteiro desta história surge cuidando do filho de outra pessoa.',
      'Da mesma época são Jerônimo e Isabel, avós da Belisária, e, lá na Itália, Daniel Coppo, avô da Antônia. Nenhum deles imaginava Mogi Guaçu, muito menos um site.',
    ],
  },
]

export const fontes = [
  ['Casamento de Laudelino e Ilda, 1927 (FamilySearch)', 'https://www.familysearch.org/ark:/61903/1:1:XSMQ-3D7X'],
  ['Casamento de Hirondina, 1929 (FamilySearch)', 'https://www.familysearch.org/ark:/61903/3:1:3Q9M-CS6V-4V9Q'],
  ['Casamento de Cezídio e Antônia, 1905 (FamilySearch)', 'https://www.familysearch.org/ark:/61903/3:1:939F-H83R-M'],
  ['Casamento de Manoel e Francisca, 1876 (FamilySearch)', 'https://www.familysearch.org/ark:/61903/3:1:939N-3BQ5-Z'],
  ['Carnaval de 1914 (blog Itapira Histórico e Cultural)', 'http://marciocarlosblog.blogspot.com/2012/02/'],
  ['Crônicas de João Torrecillas: Laú, o Cine Recreio e a banda', 'http://marciocarlosblog.blogspot.com/2011/09/'],
  ['Registros da semana, agosto de 2025 (Gazeta Itapirense)', 'https://www.gazetaitapirense.com.br/proclamas-de-casamento-nascimentos-e-falecimentos-registrados-em-itapira-22/'],
]
