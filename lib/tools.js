// Catálogo das ferramentas. Cada entrada alimenta a página, as meta tags, o sitemap e os dados estruturados.
// title: até ~50 caracteres (o nome do site é somado depois). description: até ~155 caracteres.

export const categories = [
  { id: 'golpes', name: 'Contra golpes', description: 'Confira sites, boletos, telefones e empresas antes de pagar ou passar seus dados.' },
  { id: 'saude', name: 'Saúde e treino', description: 'Treino com correção de postura pela câmera e cálculos de saúde.' },
  { id: 'emergencia', name: 'Emergência e clima', description: 'Telefones de emergência, hospitais e farmácias perto de você e alertas de clima.' },
  {
    id: 'pdf',
    name: 'PDF e imagem',
    description: 'Converta, junte, comprima e edite arquivos PDF e imagens sem enviar nada para servidores.',
  },
  {
    id: 'trabalho',
    name: 'Trabalho e finanças',
    description: 'Calculadoras trabalhistas e financeiras atualizadas com as tabelas de INSS e IRRF de 2026.',
  },
  { id: 'dia', name: 'Dia a dia', description: 'Calculadoras rápidas para resolver contas do cotidiano.' },
  { id: 'texto', name: 'Texto e segurança', description: 'Conte caracteres, transforme textos e crie senhas fortes.' },
  { id: 'geradores', name: 'Geradores e documentos', description: 'QR Code, Pix, recibos, orçamentos e dados válidos para testes.' },
  { id: 'cultura', name: 'Filmes e séries', description: 'Busque e descubra filmes e séries, com recomendações e onde assistir no streaming.' },
  { id: 'comer', name: 'Restaurantes e comida', description: 'Ache restaurantes, lanchonetes, cafés e bares perto de você, por tipo de comida.' },
  { id: 'grupos', name: 'Família, festas e grupos', description: 'Árvore da família, mesas de casamento, votação, lista de presentes, experiências e tarefas da casa.' },
  { id: 'eventos', name: 'Eventos e ingressos', description: 'Encontre shows, festas, jogos e eventos por cidade e data, com link para comprar o ingresso.' },
]

export const tools = [
  {
    slug: 'pdf-para-word',
    name: 'PDF para Word e Word para PDF',
    title: 'PDF para Word e Word para PDF Online Grátis',
    description:
      'Converta PDF em Word (.docx) editável e Word em PDF grátis, sem cadastro e sem enviar arquivos. Funciona no navegador do celular ou do computador.',
    short: 'Extraia o texto de um PDF para .docx ou transforme um Word em PDF.',
    badge: 'DOC',
    category: 'pdf',
    keywords: ['pdf para word', 'word para pdf', 'converter pdf em word', 'converter pdf em docx', 'transformar word em pdf'],
    intro:
      'Converta PDF em documento do Word editável e documentos .docx em PDF direto no navegador. O arquivo é processado no seu computador e não é enviado a nenhum servidor.',
    steps: [
      'Escolha a direção da conversão: PDF → Word ou Word → PDF.',
      'Clique em escolher arquivo ou arraste o documento para a área indicada.',
      'No PDF → Word, o arquivo .docx é baixado automaticamente quando a conversão termina.',
      'No Word → PDF, confira a prévia e clique em “Salvar como PDF”.',
    ],
    about: [
      'Converter PDF para Word é útil quando você precisa editar um contrato, currículo, trabalho escolar ou qualquer documento que só tem em PDF. A ferramenta lê o texto de cada página e monta um arquivo .docx que abre no Microsoft Word, Google Docs e LibreOffice, preservando as quebras de linha e de página.',
      'O caminho inverso também é simples: carregue um arquivo do Word e salve como PDF para enviar por e-mail, anexar em sites de vagas ou imprimir sem desconfigurar. Como tudo roda no seu navegador, documentos sigilosos não passam por servidores de terceiros.',
    ],
    faq: [
      ['O PDF convertido mantém a formatação?', 'O conversor preserva o texto e as quebras de linha e de página. Layouts complexos, tabelas e imagens não são reproduzidos, porque o objetivo é ter o texto editável.'],
      ['Funciona com PDF escaneado?', 'Não. PDFs escaneados são imagens e precisam de OCR. A ferramenta funciona com PDFs que têm texto selecionável.'],
      ['Como salvo o Word em PDF?', 'Depois de carregar o .docx, clique em “Salvar como PDF” e escolha “Salvar como PDF” no destino da janela de impressão.'],
      ['Preciso instalar algum programa?', 'Não. Funciona em qualquer navegador moderno, no computador ou no celular, sem instalar nada.'],
    ],
  },
  {
    slug: 'juntar-pdf',
    name: 'Juntar PDF',
    title: 'Juntar PDF Online Grátis: Unir Arquivos PDF',
    description:
      'Junte vários arquivos PDF em um só, na ordem que quiser. Grátis, sem cadastro, sem marca d’água e sem enviar seus arquivos para a internet.',
    short: 'Una vários PDFs em um só arquivo, na ordem que você quiser.',
    badge: 'PDF',
    category: 'pdf',
    keywords: ['juntar pdf', 'unir pdf', 'mesclar pdf', 'juntar arquivos pdf', 'combinar pdf'],
    intro:
      'Junte dois ou mais arquivos PDF em um único documento. Reordene os arquivos antes de unir. Tudo acontece no seu navegador, sem upload e sem limite de uso.',
    steps: [
      'Clique em “Adicionar PDFs” ou arraste os arquivos para a área indicada.',
      'Use as setas para colocar os arquivos na ordem final.',
      'Clique em “Juntar PDFs” e o arquivo unido será baixado.',
    ],
    about: [
      'Juntar PDF é a forma mais prática de reunir documentos para inscrições, processos, concursos e envios para RH: RG, comprovante de residência, certidões e declarações em um único arquivo. Você escolhe a ordem e recebe um PDF pronto para anexar.',
      'Diferente de muitos sites, aqui não há marca d’água, cadastro ou limite diário. Os arquivos são lidos e unidos no seu próprio dispositivo, o que deixa o processo mais rápido e mantém seus documentos pessoais privados.',
    ],
    faq: [
      ['Existe limite de arquivos?', 'Não há limite fixo. O que limita é a memória do seu dispositivo, então arquivos muito grandes podem demorar mais.'],
      ['Meus arquivos ficam salvos em algum lugar?', 'Não. Os arquivos são lidos e unidos localmente. Nada sai do seu computador.'],
      ['PDFs protegidos por senha funcionam?', 'PDFs com senha de abertura precisam ser desbloqueados antes de serem unidos.'],
      ['Funciona no celular?', 'Sim. Basta escolher os arquivos salvos no celular, organizar a ordem e juntar.'],
    ],
  },
  {
    slug: 'jpg-para-pdf',
    name: 'JPG para PDF e PDF para JPG',
    title: 'JPG para PDF e PDF para JPG Online Grátis',
    description:
      'Transforme fotos JPG, PNG ou WebP em PDF ou converta cada página de um PDF em imagem JPG. Grátis, rápido, sem cadastro e sem upload.',
    short: 'Transforme imagens em PDF ou cada página de um PDF em imagem.',
    badge: 'JPG',
    category: 'pdf',
    keywords: ['jpg para pdf', 'pdf para jpg', 'imagem para pdf', 'png para pdf', 'foto para pdf', 'converter pdf em imagem'],
    intro:
      'Converta fotos JPG, PNG ou WebP em um PDF organizado, ou extraia cada página de um PDF como imagem JPG de alta qualidade. Rápido, gratuito e privado.',
    steps: [
      'Escolha “Imagens → PDF” ou “PDF → JPG”.',
      'Adicione as imagens (e organize a ordem) ou selecione o PDF.',
      'Escolha o tamanho da página e a margem, se quiser.',
      'Baixe o PDF gerado ou as imagens de cada página.',
    ],
    about: [
      'Transformar foto em PDF é essencial para enviar documentos fotografados com o celular: RG, CNH, comprovantes e atestados. Cada imagem vira uma página no tamanho A4, centralizada e ajustada automaticamente na orientação certa.',
      'Já a conversão de PDF para JPG ajuda a postar uma página em redes sociais, inserir em apresentações ou enviar por WhatsApp como imagem. As páginas são renderizadas em alta resolução, prontas para leitura e impressão.',
    ],
    faq: [
      ['Quais formatos de imagem são aceitos?', 'JPG, PNG e WebP. Cada imagem vira uma página do PDF, na ordem escolhida.'],
      ['Qual a qualidade das imagens geradas do PDF?', 'As páginas são renderizadas em resolução dupla, o suficiente para leitura e impressão comum.'],
      ['Posso juntar várias fotos em um PDF só?', 'Sim. Adicione quantas imagens quiser, ordene com as setas e gere um único PDF.'],
    ],
  },
  {
    slug: 'comprimir-pdf',
    name: 'Comprimir PDF',
    title: 'Comprimir PDF Online Grátis: Reduzir Tamanho',
    description:
      'Diminua o tamanho de arquivos PDF para enviar por e-mail ou anexar em sites com limite de MB. Grátis, sem cadastro e sem enviar o arquivo.',
    short: 'Reduza o tamanho de PDFs para enviar por e-mail ou anexar em sites.',
    badge: 'ZIP',
    category: 'pdf',
    keywords: ['comprimir pdf', 'diminuir tamanho pdf', 'reduzir pdf', 'compactar pdf', 'pdf menor'],
    intro:
      'Diminua o tamanho de arquivos PDF para caber em limites de upload de sites, concursos e e-mails. Escolha o nível de compressão e compare o antes e depois.',
    steps: [
      'Escolha o nível de compressão: leve, recomendada ou forte.',
      'Selecione o PDF que deseja reduzir.',
      'Compare o tamanho antes e depois e baixe o PDF comprimido.',
    ],
    about: [
      'Muitos sites de inscrição, prefeituras, universidades e sistemas de RH aceitam anexos de no máximo 1, 2 ou 5 MB. Comprimir o PDF resolve isso em segundos, principalmente em documentos escaneados ou cheios de fotos.',
      'A compressão otimiza cada página como imagem, o que reduz muito o tamanho de digitalizações. Se o resultado não compensar, a ferramenta avisa, e você pode tentar o nível forte ou manter o original.',
    ],
    faq: [
      ['Como a compressão funciona?', 'Cada página é convertida em imagem otimizada. Isso reduz bastante PDFs com fotos e escaneamentos. Em contrapartida, o texto deixa de ser selecionável.'],
      ['E se o arquivo ficar maior?', 'Em PDFs que só têm texto, a compressão pode não ajudar. A ferramenta avisa quando o resultado não compensa.'],
      ['A qualidade fica ruim?', 'No nível recomendado o documento continua legível. Use o nível leve quando a qualidade for mais importante que o tamanho.'],
    ],
  },
  {
    slug: 'remover-fundo',
    name: 'Remover fundo de imagem',
    title: 'Remover Fundo de Imagem Grátis com IA',
    description:
      'Tire o fundo de fotos automaticamente com inteligência artificial e baixe em PNG transparente ou fundo branco. Grátis, sem cadastro e sem upload.',
    short: 'Tire o fundo de fotos automaticamente com inteligência artificial.',
    badge: 'IA',
    category: 'pdf',
    keywords: ['remover fundo', 'tirar fundo de foto', 'fundo transparente', 'remover fundo de imagem', 'png sem fundo'],
    intro:
      'Remova o fundo de fotos de produtos, retratos e logos com IA que roda no seu próprio navegador. Baixe em PNG transparente ou com fundo branco.',
    steps: [
      'Selecione uma foto em JPG, PNG ou WebP.',
      'Aguarde a IA recortar o fundo (a primeira vez demora um pouco mais).',
      'Escolha fundo transparente, branco ou colorido e baixe a imagem.',
    ],
    about: [
      'Remover o fundo de uma imagem é indispensável para fotos de produtos em lojas virtuais, marketplaces, catálogos, fotos de perfil e montagens. A inteligência artificial identifica a pessoa ou o objeto principal e recorta automaticamente, sem precisar de Photoshop.',
      'O modelo de IA é executado no seu dispositivo, então suas fotos não são enviadas para nenhum servidor. Depois de baixado na primeira utilização, ele fica em cache e as próximas remoções são mais rápidas.',
    ],
    faq: [
      ['Minha foto é enviada para algum servidor?', 'Não. O modelo de IA é baixado uma vez e a imagem é processada no seu dispositivo.'],
      ['Por que a primeira vez demora mais?', 'Na primeira utilização o navegador baixa o modelo de IA (algumas dezenas de MB). Depois ele fica em cache.'],
      ['Posso trocar o fundo por uma cor?', 'Sim. Escolha fundo branco ou uma cor personalizada antes de baixar.'],
    ],
  },
  {
    slug: 'calculadora-rescisao',
    name: 'Calculadora de rescisão',
    title: 'Calculadora de Rescisão 2026: Cálculo CLT',
    description:
      'Calcule sua rescisão CLT 2026: saldo de salário, aviso prévio, 13º, férias + 1/3, multa de 40% do FGTS e descontos de INSS e IR. Grátis e rápido.',
    short: 'Estime as verbas rescisórias, multa do FGTS e o valor líquido.',
    badge: 'CLT',
    category: 'trabalho',
    keywords: ['calculadora de rescisão', 'cálculo rescisão clt', 'acerto trabalhista', 'calcular rescisão 2026', 'verbas rescisórias'],
    intro:
      'Calcule a rescisão do contrato de trabalho CLT: saldo de salário, aviso prévio proporcional, 13º e férias proporcionais, 1/3 de férias, descontos de INSS e IRRF e multa do FGTS. Usa as tabelas de 2026.',
    steps: [
      'Informe o último salário bruto e as datas de admissão e do último dia trabalhado.',
      'Escolha o motivo da saída e como foi o aviso prévio.',
      'Indique se há férias vencidas e, se souber, o saldo do FGTS.',
      'Veja na hora as verbas, os descontos, o líquido e o valor do FGTS para saque.',
    ],
    about: [
      'A calculadora de rescisão mostra quanto você deve receber ao sair de um emprego com carteira assinada. Ela considera o motivo do desligamento (sem justa causa, pedido de demissão, acordo ou justa causa), o aviso prévio proporcional ao tempo de casa e a projeção do aviso indenizado no 13º e nas férias.',
      'Os descontos de INSS e Imposto de Renda usam as tabelas progressivas de 2026, já com a isenção de IR para quem ganha até R$ 5 mil. O resultado também estima a multa de 40% (ou 20% no acordo) e o valor disponível para saque do FGTS. Use para conferir o termo de rescisão (TRCT) que a empresa apresentar.',
    ],
    faq: [
      ['O cálculo tem valor oficial?', 'Não. É uma estimativa para conferência. Convenções coletivas, horas extras, adicionais e médias podem alterar o valor final.'],
      ['Como é calculado o aviso prévio?', 'São 30 dias mais 3 dias por ano completo trabalhado, até o limite de 90 dias (Lei 12.506/2011).'],
      ['Quem tem direito à multa de 40% do FGTS?', 'Quem foi dispensado sem justa causa. No acordo entre as partes a multa é de 20% e o saque é de até 80% do saldo.'],
      ['Qual o prazo para a empresa pagar a rescisão?', 'Até 10 dias corridos após o término do contrato, independentemente do tipo de aviso prévio.'],
    ],
  },
  {
    slug: 'calculadora-salario-liquido',
    name: 'Calculadora de salário líquido',
    title: 'Calculadora de Salário Líquido 2026',
    description:
      'Calcule seu salário líquido 2026 com descontos de INSS e Imposto de Renda, já com a isenção de IR até R$ 5 mil. Grátis, simples e atualizado.',
    short: 'Descubra quanto cai na conta depois do INSS e do Imposto de Renda.',
    badge: 'R$',
    category: 'trabalho',
    keywords: ['salário líquido', 'calcular salário líquido 2026', 'calculadora salário líquido', 'desconto inss irrf', 'quanto vou receber'],
    intro:
      'Calcule o salário líquido a partir do bruto com as tabelas progressivas de INSS e IRRF de 2026, incluindo a nova isenção de IR para quem ganha até R$ 5 mil.',
    steps: [
      'Digite o salário bruto mensal.',
      'Informe o número de dependentes para o Imposto de Renda.',
      'Adicione outros descontos e marque o vale-transporte, se houver.',
      'Confira o salário líquido e o detalhamento de cada desconto.',
    ],
    about: [
      'O salário líquido é o valor que de fato cai na sua conta depois dos descontos obrigatórios. Os principais são o INSS, calculado de forma progressiva por faixas, e o Imposto de Renda Retido na Fonte (IRRF), que considera dependentes e o desconto simplificado.',
      'Desde 2026, a Lei 15.270/2025 zera o Imposto de Renda para quem recebe até R$ 5.000 por mês e reduz o imposto gradualmente até R$ 7.350. A calculadora já aplica essa regra e escolhe automaticamente a dedução mais vantajosa.',
    ],
    faq: [
      ['Quem ganha até R$ 5 mil paga Imposto de Renda?', 'Desde 2026, a redução da Lei 15.270/2025 zera o IR para rendimentos tributáveis de até R$ 5.000 por mês e reduz o imposto de forma gradual até R$ 7.350.'],
      ['O que é o desconto simplificado?', 'É uma dedução fixa que substitui as deduções legais quando é mais vantajosa. A calculadora escolhe automaticamente a melhor opção.'],
      ['Como funciona o desconto do INSS?', 'É progressivo: cada faixa do salário tem sua alíquota (7,5%, 9%, 12% e 14%), até o teto da Previdência.'],
    ],
  },
  {
    slug: 'simulador-ir-2027',
    name: 'Simulador do IR 2027',
    title: 'Simulador do IR 2027 (ano-base 2026): Pagar ou Restituir',
    description:
      'Simule o IR 2027 somando seus empregos: veja se terá imposto a pagar ou restituição, com a isenção até R$ 60 mil por ano da Lei 15.270/2025.',
    short: 'Some seus empregos e descubra se a declaração de 2027 vai dar imposto a pagar ou restituição.',
    badge: 'IR',
    category: 'trabalho',
    keywords: [
      'simulador imposto de renda 2027',
      'IR 2027 ano-base 2026',
      'restituição imposto de renda 2027',
      'isenção IR 5 mil declaração',
      'dois empregos imposto de renda',
      'redutor lei 15.270',
      'calcular imposto a pagar declaração',
    ],
    intro:
      'Informe o que você recebeu, o INSS e o IR retidos em cada emprego, além das suas deduções, e veja na hora se a declaração de 2027 (ano-base 2026) deve dar imposto a pagar ou restituição, já com a isenção e o redutor anual da Lei 15.270/2025.',
    steps: [
      'Pegue o informe de rendimentos de cada empresa e preencha uma fonte para cada um: rendimento tributável, INSS e IR retido no ano.',
      'Use Adicionar fonte se teve mais de um emprego ou trocou de empresa no ano (até 5 fontes).',
      'Informe dependentes, pensão alimentícia, PGBL, despesas médicas e de instrução, se tiver.',
      'Veja o saldo em destaque e o passo a passo: dedução escolhida, imposto pela tabela, redutor e imposto já retido.',
    ],
    about: [
      'Em 2026 passou a valer a Lei 15.270/2025: quem recebe até R$ 5.000 por mês não tem mais Imposto de Renda retido, e entre R$ 5.000 e R$ 7.350 o desconto diminui aos poucos. Na declaração anual a regra é a mesma, só que somando o ano: o imposto é zerado para rendimentos tributáveis de até R$ 60.000 e o redutor cai de forma linear até R$ 88.200 (redução de R$ 8.429,73 menos 9,5575% do rendimento). Acima disso vale só a tabela progressiva anual, de isento até R$ 29.145,60 a 27,5% acima de R$ 55.976,16.',
      'A armadilha está em quem tem mais de uma fonte de renda. Cada empresa calcula o imposto como se fosse a única, então dois salários de R$ 4.000 por mês podem passar o ano inteiro sem retenção. Na declaração, porém, os rendimentos são somados: R$ 96.000 no ano já ficam acima de R$ 88.200 e geram imposto a pagar. O simulador soma as fontes, mostra o redutor aplicado e avisa quando isso acontece.',
      'O cálculo compara automaticamente o desconto simplificado (20% dos rendimentos, com teto) com as deduções legais (INSS, dependentes, pensão judicial, PGBL até 12%, saúde e instrução com limite por pessoa) e usa a mais vantajosa. É uma estimativa sem valor oficial: não inclui 13º salário, rendimentos isentos ou de tributação exclusiva, ganho de capital nem o imposto mínimo de altas rendas. Tudo é calculado no seu navegador e nada é enviado ou guardado.',
    ],
    faq: [
      ['Quem ganha até R$ 5 mil por mês ainda paga IR na declaração?', 'Não, se esse for o total do ano. Pela Lei 15.270/2025, o imposto da declaração é zerado para rendimentos tributáveis de até R$ 60.000 no ano-base 2026. Quem tem duas fontes precisa somar as duas.'],
      ['Tenho dois empregos e nenhum descontou IR. Vou pagar imposto?', 'Pode ser. Cada empresa vê só o salário dela, mas na declaração os rendimentos são somados. Se o total passar de R$ 60.000 no ano, parte do imposto deixa de ser zerada, e acima de R$ 88.200 o redutor some.'],
      ['Como funciona o redutor entre R$ 60.000 e R$ 88.200?', 'O imposto é calculado pela tabela anual e depois diminuído em R$ 8.429,73 menos 0,095575 × o rendimento tributável do ano. Com R$ 80.000, por exemplo, o redutor é de R$ 783,73.'],
      ['Simplificado ou deduções legais: qual é melhor?', 'Depende das suas despesas. O simplificado abate 20% dos rendimentos, até o teto; as deduções legais somam INSS, dependentes, saúde, instrução, pensão e PGBL. O simulador calcula os dois e mostra o que dá menos imposto.'],
      ['Onde encontro os valores para preencher?', 'No informe de rendimentos que cada empresa entrega até o fim de fevereiro: total dos rendimentos, contribuição previdenciária oficial (INSS) e imposto de renda retido na fonte.'],
      ['O resultado é oficial?', 'Não. É uma estimativa para planejamento. O valor final é o calculado pelo programa da Receita Federal na declaração de 2027.'],
    ],
    privacy: 'O cálculo é feito no seu navegador. Os valores digitados não são enviados nem guardados.',
  },
  {
    slug: 'calculadora-ferias-13',
    name: 'Calculadora de férias e 13º salário',
    title: 'Calculadora de Férias e 13º Salário 2026',
    description:
      'Calcule férias com 1/3, venda de 10 dias (abono) e o 13º salário com 1ª e 2ª parcelas e descontos de INSS e IR. Tabelas 2026, grátis.',
    short: 'Calcule férias com 1/3, abono pecuniário e as parcelas do 13º.',
    badge: '13º',
    category: 'trabalho',
    keywords: ['calcular férias', 'cálculo 13 salário', 'abono pecuniário', 'calculadora de férias', 'décimo terceiro 2026'],
    intro:
      'Calcule o valor das férias com o terço constitucional, a venda de 10 dias (abono pecuniário) e o 13º salário com primeira e segunda parcelas e os descontos de INSS e IRRF.',
    steps: [
      'Informe o salário bruto e o número de dependentes.',
      'Na aba Férias, escolha os dias e se vai vender 10 dias.',
      'Na aba 13º salário, escolha os meses trabalhados no ano.',
      'Veja o valor bruto, os descontos e o líquido de cada pagamento.',
    ],
    about: [
      'As férias são pagas com acréscimo de um terço do salário e podem ter até 10 dias convertidos em dinheiro, o chamado abono pecuniário, que é isento de INSS e Imposto de Renda. A calculadora mostra quanto você recebe em cada cenário.',
      'O 13º salário é pago em duas parcelas: a primeira, sem descontos, até 30 de novembro, e a segunda, com INSS e IRRF, até 20 de dezembro. Quem trabalhou menos de 12 meses recebe proporcionalmente aos meses com 15 dias ou mais de trabalho.',
    ],
    faq: [
      ['Quando são pagas as parcelas do 13º?', 'A primeira parcela até 30 de novembro, sem descontos. A segunda até 20 de dezembro, já com INSS e IRRF.'],
      ['O abono de férias tem desconto?', 'Não. O abono pecuniário e seu 1/3 são isentos de INSS e de Imposto de Renda.'],
      ['Quando as férias devem ser pagas?', 'Até 2 dias antes do início do período de descanso.'],
    ],
  },
  {
    slug: 'juros-compostos',
    name: 'Calculadora de juros compostos',
    title: 'Calculadora de Juros Compostos com Aportes',
    description:
      'Simule investimentos com juros compostos e aportes mensais. Veja o total investido, os juros e a evolução ano a ano. Taxa mensal ou anual. Grátis.',
    short: 'Simule investimentos com aportes mensais e veja a evolução.',
    badge: 'J%',
    category: 'trabalho',
    keywords: ['juros compostos', 'simulador de investimento', 'calculadora juros compostos', 'calcular rendimento', 'aporte mensal'],
    intro:
      'Simule quanto seu dinheiro rende com juros compostos e aportes mensais. Informe a taxa ao mês ou ao ano e acompanhe a evolução do patrimônio ano a ano.',
    steps: [
      'Informe o valor inicial e quanto pretende investir por mês.',
      'Digite a taxa de juros e escolha se ela é mensal ou anual.',
      'Defina o período em meses ou anos.',
      'Veja o valor final e a tabela com a evolução do patrimônio.',
    ],
    about: [
      'Os juros compostos são os “juros sobre juros”: o rendimento de cada mês passa a render também nos meses seguintes. Com aportes regulares e tempo, o efeito é exponencial, e a parte dos juros pode superar o valor que você investiu.',
      'Use a calculadora para comparar cenários: Tesouro Direto, CDB, poupança ou a meta de aposentadoria. A taxa anual é convertida em mensal de forma equivalente, e a tabela mostra quanto foi investido e quanto veio de juros em cada período.',
    ],
    faq: [
      ['Qual a fórmula dos juros compostos?', 'M = C × (1 + i)^n, somada ao valor futuro dos aportes mensais. A taxa anual é convertida para mensal de forma equivalente.'],
      ['A simulação considera imposto e inflação?', 'Não. O resultado é bruto, útil para comparar cenários.'],
      ['Qual a diferença para juros simples?', 'Nos juros simples o rendimento incide só sobre o valor inicial. Nos compostos, incide sobre o saldo acumulado, por isso cresce mais rápido.'],
    ],
  },
  {
    slug: 'calculadora-porcentagem',
    name: 'Calculadora de porcentagem',
    title: 'Calculadora de Porcentagem Online',
    description:
      'Calcule porcentagem fácil: quanto é X% de um valor, aumento, desconto e variação percentual. Resultado na hora, grátis e direto no navegador.',
    short: 'Quanto é X% de Y, aumentos, descontos e variação percentual.',
    badge: '%',
    category: 'dia',
    keywords: ['calculadora de porcentagem', 'quanto é x% de y', 'calcular desconto', 'calcular porcentagem', 'variação percentual'],
    intro:
      'Resolva qualquer conta de porcentagem: quanto é X% de um valor, que porcentagem um número representa, aplicar aumento ou desconto e calcular variação percentual.',
    steps: [
      'Escolha o tipo de cálculo no quadro correspondente.',
      'Preencha os dois valores.',
      'O resultado aparece na hora, com a explicação da conta.',
    ],
    about: [
      'Porcentagem aparece o tempo todo: descontos em lojas, reajuste de salário e aluguel, gorjeta, juros, notas e metas. Esta calculadora reúne as quatro contas mais usadas em uma só página, com resultado instantâneo.',
      'Você pode descobrir quanto é 15% de R$ 200, que percentual 45 representa de 300, aplicar um desconto de 20% em um preço ou ver quanto um valor subiu ou caiu de um mês para outro.',
    ],
    faq: [
      ['Como calcular um desconto?', 'Multiplique o valor por (1 − desconto/100). Exemplo: 20% de desconto em R$ 150 dá 150 × 0,8 = R$ 120.'],
      ['Como calcular variação percentual?', '(valor final − valor inicial) ÷ valor inicial × 100.'],
      ['Como calcular quanto é X% de um número?', 'Multiplique o número pela porcentagem e divida por 100. Exemplo: 15% de 200 = 200 × 15 ÷ 100 = 30.'],
    ],
  },
  {
    slug: 'correcao-exercicios-camera',
    name: 'Correção de exercícios pela câmera',
    title: 'Personal pela Câmera: Corrija Seus Exercícios',
    description:
      'Treine com correção em tempo real pela câmera: 16 exercícios, entre eles agachamento, flexão, ponte, abdominal e polichinelo, com contagem e correção por voz. Grátis.',
    short: 'Conta repetições e corrige sua postura em tempo real, por voz.',
    badge: 'TREINO',
    category: 'saude',
    keywords: ['corrigir postura exercício', 'personal trainer online grátis', 'contador de repetições', 'como fazer agachamento correto', 'flexão de braço correta', 'treino em casa com câmera', 'corrigir agachamento', 'prancha abdominal tempo', 'ponte de glúteo correta', 'abdominal correto', 'contador de polichinelo', 'treino em casa sem equipamento'],
    intro:
      'Escolha o exercício, posicione o celular ou o notebook e treine: a câmera acompanha 33 pontos do seu corpo, conta as repetições e avisa na hora, na tela e por voz, quando a postura sai do lugar. São 16 exercícios: agachamento, afundo, ponte de glúteo, stiff, cadeirinha, flexão, rosca bíceps, desenvolvimento, elevação lateral, remada curvada, mergulho no banco, prancha, abdominal, escalador, polichinelo e corrida estacionária.',
    steps: [
      'Escolha o exercício e leia como posicionar a câmera (de lado ou de frente).',
      'Apoie o celular no chão ou numa mesa, a uns 2 a 3 metros, com o corpo inteiro aparecendo.',
      'Toque em "Ligar a câmera e começar" e permita o uso da câmera.',
      'Faça o exercício: o esqueleto fica verde quando está certo e vermelho onde precisa corrigir.',
      'Toque em "Terminar" para ver quantas repetições foram corretas e o que melhorar.',
    ],
    about: [
      'A ferramenta usa um modelo de inteligência artificial do Google (MediaPipe Pose) que roda dentro do navegador e encontra ombros, cotovelos, quadril, joelhos e tornozelos em cada quadro do vídeo. Com esses pontos, calculamos os ângulos das articulações, como o do joelho no agachamento e o do cotovelo na flexão, para contar cada repetição e conferir a amplitude, o alinhamento do corpo, a velocidade e os erros mais comuns de cada exercício.',
      'O vídeo não é gravado nem enviado para nenhum servidor: tudo é processado no seu aparelho. As correções seguem as orientações mais aceitas de execução, mas não substituem um profissional de educação física. Se sentir dor, pare o exercício. Quem tem lesão, problema cardíaco ou está começando deve procurar orientação antes de treinar.',
    ],
    faq: [
      ['O vídeo da câmera é gravado ou enviado?', 'Não. O vídeo é analisado ao vivo no seu navegador e nada é gravado nem enviado para servidores.'],
      ['Onde coloco o celular?', 'Para a maioria dos exercícios (agachamento, flexão, ponte, abdominal, prancha, remada), de lado para você. Para elevação lateral, desenvolvimento e polichinelo, de frente. Cada exercício mostra a posição certa antes de começar. Deixe a uns 2 a 3 metros, na altura do quadril, com o corpo inteiro aparecendo e boa iluminação.'],
      ['Por que algumas repetições não contam?', 'A repetição só conta quando você chega na amplitude mínima do exercício, como descer até perto de 90° no agachamento. Se o corpo sair da imagem, a contagem pausa até você aparecer de novo.'],
      ['Funciona no celular?', 'Sim, no Chrome, Safari ou Edge atualizados. Em celulares mais simples a análise pode ficar mais lenta; nesse caso, melhore a iluminação e use a câmera traseira apoiada.'],
      ['Substitui um personal trainer?', 'Não. Ajuda a perceber erros comuns e a manter a regularidade, mas um profissional avalia seu caso, sua carga e seus limites.'],
    ],
    privacy: 'O vídeo da câmera é analisado ao vivo no seu navegador e nunca é gravado nem enviado. O detector de movimento (MediaPipe, do Google) é baixado uma vez e roda no seu aparelho.',
  },
  {
    slug: 'calculadora-imc',
    name: 'Calculadora de IMC',
    title: 'Calculadora de IMC: Índice de Massa Corporal',
    description:
      'Calcule seu IMC (Índice de Massa Corporal) com peso e altura, veja a classificação da OMS e a faixa de peso ideal para sua altura. Grátis.',
    short: 'Calcule seu Índice de Massa Corporal e a faixa de peso saudável.',
    badge: 'IMC',
    category: 'saude',
    keywords: ['calculadora imc', 'índice de massa corporal', 'peso ideal', 'calcular imc', 'tabela imc'],
    intro:
      'Calcule o IMC (Índice de Massa Corporal) com peso e altura e veja a classificação da OMS e a faixa de peso considerada saudável para sua altura.',
    steps: ['Informe seu peso em quilos.', 'Informe sua altura em centímetros ou metros.', 'Veja o IMC, a classificação e a faixa de peso saudável.'],
    about: [
      'O IMC é o indicador mais usado para avaliar se o peso está adequado à altura em adultos. Ele é obtido dividindo o peso (kg) pela altura (m) ao quadrado e classificado pela Organização Mundial da Saúde em faixas: abaixo do peso, normal, sobrepeso e obesidade graus I, II e III.',
      'Além do resultado, a calculadora mostra a faixa de peso considerada saudável para a sua altura (IMC entre 18,5 e 24,9). Lembre que o IMC não diferencia músculo de gordura e não substitui a avaliação de um profissional de saúde.',
    ],
    faq: [
      ['Como o IMC é calculado?', 'Peso em quilos dividido pela altura em metros ao quadrado.'],
      ['O IMC serve para todo mundo?', 'É uma referência para adultos. Não diferencia massa muscular de gordura e não substitui avaliação profissional.'],
      ['Qual o IMC ideal?', 'Para adultos, a OMS considera peso normal o IMC entre 18,5 e 24,9.'],
    ],
  },
  {
    slug: 'regra-de-tres',
    name: 'Regra de três',
    title: 'Calculadora de Regra de Três Simples',
    description:
      'Resolva regra de três simples direta ou inversamente proporcional com passo a passo. Calculadora grátis, rápida e fácil de usar.',
    short: 'Resolva regra de três simples, direta ou inversa, com o passo a passo.',
    badge: '3x',
    category: 'dia',
    keywords: ['regra de três', 'calculadora regra de 3', 'proporção', 'regra de três inversa', 'regra de três simples'],
    intro:
      'Calcule regra de três simples diretamente ou inversamente proporcional e veja a conta montada passo a passo.',
    steps: [
      'Escolha se as grandezas são diretamente ou inversamente proporcionais.',
      'Preencha os três valores conhecidos.',
      'Veja o valor de X e a conta montada passo a passo.',
    ],
    about: [
      'A regra de três é usada para descobrir um valor desconhecido a partir de uma proporção: receitas, conversão de medidas, preço por quantidade, consumo de combustível e muito mais. Se 2 kg custam R$ 10, quanto custam 5 kg? É regra de três direta.',
      'Quando uma grandeza aumenta e a outra diminui, como mais pessoas trabalhando e menos dias para terminar uma tarefa, a regra é inversa. A calculadora resolve os dois casos e mostra o raciocínio.',
    ],
    faq: [
      ['Quando a regra de três é inversa?', 'Quando uma grandeza aumenta e a outra diminui. Exemplo: mais trabalhadores, menos dias para terminar uma obra.'],
      ['Como montar uma regra de três direta?', 'A está para B assim como C está para X. Multiplique cruzado: X = (B × C) ÷ A.'],
    ],
  },
  {
    slug: 'calculadora-datas',
    name: 'Dias entre datas e idade',
    title: 'Calcular Dias Entre Datas, Dias Úteis e Idade',
    description:
      'Conte quantos dias há entre duas datas, calcule dias úteis, some prazos e descubra a idade exata em anos, meses e dias. Grátis e rápido.',
    short: 'Conte dias, dias úteis, some prazos e calcule idade exata.',
    badge: 'DIA',
    category: 'dia',
    keywords: ['dias entre datas', 'calcular idade', 'contar dias úteis', 'somar dias', 'quantos dias faltam'],
    intro:
      'Calcule quantos dias, semanas e meses existem entre duas datas, conte dias úteis, some ou subtraia dias de uma data e descubra a idade exata.',
    steps: [
      'Escolha a aba: dias entre datas, somar dias ou calcular idade.',
      'Preencha as datas (e a quantidade de dias, se for somar).',
      'Veja o resultado em dias corridos, dias úteis, semanas, meses e anos.',
    ],
    about: [
      'Contar dias entre datas é útil para prazos de entrega, contratos, boletos, gravidez, viagens e contagem regressiva para eventos. A ferramenta mostra o total de dias corridos, os dias úteis (sem fins de semana e feriados nacionais fixos) e a diferença em anos, meses e dias.',
      'Também dá para somar ou subtrair dias de uma data, em dias corridos ou úteis, para saber quando vence um prazo. E a calculadora de idade mostra a idade exata, os dias de vida e quanto falta para o próximo aniversário.',
    ],
    faq: [
      ['Os dias úteis consideram feriados?', 'São descontados sábados, domingos e feriados nacionais fixos. Feriados móveis e municipais não entram na conta.'],
      ['Como calcular quantos dias faltam para uma data?', 'Use a aba “Dias entre datas” com a data de hoje como inicial e a data desejada como final.'],
    ],
  },
  {
    slug: 'contador-caracteres',
    name: 'Contador de caracteres e palavras',
    title: 'Contador de Caracteres e Palavras Online',
    description:
      'Conte caracteres com e sem espaço, palavras, frases e linhas em tempo real. Converta para maiúsculas, minúsculas e remova acentos. Grátis.',
    short: 'Conte caracteres, palavras e linhas e transforme o texto.',
    badge: 'Aa',
    category: 'texto',
    keywords: ['contador de caracteres', 'contador de palavras', 'converter maiúsculas', 'contar caracteres', 'remover acentos'],
    intro:
      'Conte caracteres com e sem espaço, palavras, frases e parágrafos em tempo real. Veja limites de redes sociais e converta para maiúsculas, minúsculas ou remova acentos.',
    steps: [
      'Cole ou digite o texto na caixa.',
      'Acompanhe a contagem de caracteres, palavras, frases e linhas em tempo real.',
      'Use os botões para transformar o texto e copie o resultado.',
    ],
    about: [
      'O contador de caracteres ajuda a respeitar limites de redações, trabalhos acadêmicos, formulários, anúncios, títulos e descrições para o Google e posts em redes sociais como X, Instagram e LinkedIn. As barras mostram quanto do limite de cada plataforma você já usou.',
      'A ferramenta também converte o texto para MAIÚSCULAS, minúsculas, palavras capitalizadas ou tipo frase, remove acentos, espaços extras e quebras de linha. Tudo acontece no navegador, sem salvar o que você escreve.',
    ],
    faq: [
      ['Qual o limite de caracteres de uma meta description?', 'O recomendado é até cerca de 155 a 160 caracteres para não ser cortada no Google.'],
      ['Espaços contam como caracteres?', 'Sim, no total de caracteres. A ferramenta também mostra a contagem sem espaços.'],
    ],
  },
  {
    slug: 'gerador-senha',
    name: 'Gerador de senha forte',
    title: 'Gerador de Senha Forte e Segura Online',
    description:
      'Gere senhas fortes e aleatórias com letras, números e símbolos, do tamanho que precisar. Criadas no seu navegador, nunca salvas ou enviadas.',
    short: 'Crie senhas seguras e aleatórias com o tamanho que precisar.',
    badge: '***',
    category: 'texto',
    keywords: ['gerador de senha', 'senha forte', 'criar senha segura', 'gerar senha aleatória', 'senha segura'],
    intro:
      'Gere senhas fortes e aleatórias com letras, números e símbolos usando a criptografia do próprio navegador. As senhas não são salvas nem enviadas.',
    steps: [
      'Escolha o tamanho da senha.',
      'Marque os tipos de caracteres: maiúsculas, minúsculas, números e símbolos.',
      'Copie uma das senhas geradas ou gere novas.',
    ],
    about: [
      'Senhas fracas ou repetidas são a principal porta de entrada de invasões em e-mails, redes sociais e bancos. Uma senha longa e aleatória, diferente para cada serviço, é a forma mais simples de se proteger.',
      'O gerador usa o gerador criptográfico do navegador (crypto.getRandomValues) e mostra a força da senha em bits de entropia. Combine com um gerenciador de senhas para não precisar decorar nenhuma delas.',
    ],
    faq: [
      ['As senhas são realmente aleatórias?', 'Sim. Usamos crypto.getRandomValues, o gerador criptográfico do navegador.'],
      ['Qual tamanho de senha é seguro?', 'Para a maioria das contas, 16 caracteres ou mais com tipos variados já são muito fortes.'],
      ['As senhas ficam salvas no site?', 'Não. Elas são criadas no seu dispositivo e não são armazenadas nem enviadas.'],
    ],
  },
  {
    slug: 'quem-esta-no-meu-wifi',
    name: 'Central do Wi-Fi: quem está no meu Wi-Fi',
    title: 'Quem está no meu Wi-Fi? Descubra os aparelhos conectados e proteja sua rede',
    description:
      'Cole a lista de aparelhos conectados do seu roteador e descubra o fabricante e o tipo de cada um pelo endereço MAC. Dê apelidos, veja quem é novo, aprenda a bloquear no seu roteador e faça um check-up de segurança do Wi-Fi.',
    short: 'Descubra quem é cada aparelho conectado, veja os novos e faça o check-up de segurança.',
    badge: 'WiFi',
    category: 'texto',
    keywords: ['quem está no meu wifi', 'ver dispositivos conectados no wifi', 'descobrir fabricante pelo mac', 'bloquear aparelho no wifi', 'segurança do wifi', 'alguém usando meu wifi'],
    intro:
      'Descubra quem está usando o seu Wi-Fi: cole a lista de aparelhos conectados do roteador e veja o fabricante e o tipo de cada um. Marque o que é seu, ache os desconhecidos e saiba como bloqueá-los. Tudo no seu navegador.',
    steps: [
      'Abra o painel ou o app do seu roteador e vá em "Dispositivos conectados" (o guia mostra onde fica em cada marca).',
      'Copie a lista e cole na Central do Wi-Fi.',
      'Veja o fabricante e o tipo de cada aparelho, dê apelidos e marque como conhecido, "não sei" ou bloquear.',
      'Da próxima vez, cole de novo: os aparelhos novos aparecem destacados.',
    ],
    about: [
      'Cada aparelho de rede tem um endereço MAC, e os 6 primeiros caracteres dele indicam o fabricante, numa lista mantida pelo IEEE. Com isso dá para saber se um aparelho desconhecido é um celular Samsung, uma TV LG, um Echo da Amazon ou uma lâmpada inteligente.',
      'Celulares mais novos usam endereço privado (aleatório) por padrão, que esconde o fabricante. Por segurança, nenhum site consegue escanear a sua rede sozinho: por isso a lista vem do roteador. O bloqueio também é feito no roteador, e o jeito mais garantido de tirar todo mundo é trocar a senha do Wi-Fi.',
    ],
    faq: [
      ['O site consegue ver minha rede sozinho?', 'Não. Por segurança, os navegadores não deixam sites escanearem a rede da sua casa. Você copia a lista do roteador e o site analisa.'],
      ['A minha lista é enviada para algum lugar?', 'Não. A análise é feita no seu navegador e os apelidos ficam guardados só neste aparelho.'],
      ['Por que aparece "endereço privado"?', 'Celulares novos (Android e iPhone) inventam um endereço por rede para proteger a privacidade. Aí o fabricante não aparece, mas quase sempre é um celular.'],
      ['Como bloqueio um aparelho?', 'No painel do roteador, em "Controle de acesso" ou "Filtro MAC". Se não tiver certeza, troque a senha do Wi-Fi: todos caem e só volta quem souber a nova.'],
      ['Dá para ver o que a pessoa acessa?', 'Não por aqui. E as conversas e páginas são criptografadas: nem o roteador vê o conteúdo.'],
    ],
  },
  {
    slug: 'gerador-qr-code',
    name: 'Gerador de QR Code e Pix',
    title: 'Gerador de QR Code Grátis: Pix, Wi-Fi e Link',
    description:
      'Crie QR Code grátis e sem validade para links, Wi-Fi, WhatsApp e Pix copia e cola com valor. Personalize as cores e baixe em PNG ou SVG.',
    short: 'QR Code para links, Wi-Fi, WhatsApp e Pix copia e cola.',
    badge: 'QR',
    category: 'geradores',
    keywords: ['gerador de qr code', 'qr code pix', 'qr code wifi', 'pix copia e cola', 'criar qr code grátis'],
    intro:
      'Crie QR Codes grátis e sem prazo de validade para links, textos, redes Wi-Fi, WhatsApp e cobranças Pix com valor. Baixe em PNG ou SVG.',
    steps: [
      'Escolha o tipo: link ou texto, Pix, Wi-Fi ou WhatsApp.',
      'Preencha os dados. O QR Code é atualizado na hora.',
      'Personalize as cores e o tamanho, se quiser.',
      'Baixe em PNG ou SVG ou copie o código Pix copia e cola.',
    ],
    about: [
      'O QR Code leva o cliente direto para o seu site, cardápio, Instagram ou WhatsApp, e é perfeito para cartões de visita, embalagens, cardápios e cartazes. Os códigos gerados aqui são estáticos: não expiram e não dependem de nenhum serviço para continuar funcionando.',
      'Para quem vende, o QR Code Pix gera a cobrança no padrão BR Code do Banco Central, com chave, nome, cidade e valor opcional, além do código “Pix copia e cola”. Também dá para criar um QR Code de Wi-Fi para os clientes se conectarem sem digitar a senha.',
    ],
    faq: [
      ['O QR Code expira?', 'Não. O QR Code é estático: a informação fica no próprio desenho e funciona para sempre.'],
      ['O QR Code Pix é seguro?', 'Ele segue o padrão BR Code do Banco Central. Confira sempre a chave e o nome do recebedor ao pagar.'],
      ['Posso usar o QR Code em material impresso?', 'Sim. Baixe em SVG ou em PNG de 2048 px para imprimir com nitidez em qualquer tamanho.'],
    ],
  },
  {
    slug: 'gerador-recibo',
    name: 'Gerador de recibo e orçamento',
    title: 'Gerador de Recibo e Orçamento em PDF Grátis',
    description:
      'Faça recibos de pagamento com valor por extenso e orçamentos com itens, desconto e validade. Preencha online e salve em PDF grátis.',
    short: 'Monte recibos e orçamentos profissionais e salve em PDF.',
    badge: 'REC',
    category: 'geradores',
    keywords: ['gerador de recibo', 'modelo de recibo', 'fazer orçamento pdf', 'recibo de pagamento', 'modelo de orçamento'],
    intro:
      'Preencha os dados e gere recibos de pagamento com valor por extenso ou orçamentos com itens, desconto e validade. Salve em PDF ou imprima.',
    steps: [
      'Escolha entre Recibo e Orçamento.',
      'Preencha os dados. A prévia do documento é atualizada na hora.',
      'Clique em “Salvar em PDF / Imprimir” e escolha “Salvar como PDF”.',
    ],
    about: [
      'O gerador de recibo é ideal para autônomos, MEIs, prestadores de serviço e proprietários de imóveis: aluguel, serviços, sinal de pagamento e vendas entre pessoas. O valor por extenso é escrito automaticamente, evitando erros.',
      'O gerador de orçamento monta uma proposta com lista de itens, quantidades, valores, desconto, observações e validade. O documento sai limpo e profissional, pronto para enviar ao cliente em PDF pelo WhatsApp ou e-mail.',
    ],
    faq: [
      ['O recibo tem validade jurídica?', 'Um recibo assinado serve como comprovante de pagamento. Para MEI e empresas, a nota fiscal continua obrigatória quando exigida.'],
      ['Como salvo em PDF?', 'Clique em “Salvar em PDF” e escolha “Salvar como PDF” como destino na janela de impressão.'],
      ['Meus dados ficam salvos?', 'Não. Tudo é preenchido e gerado no seu navegador.'],
    ],
  },
  {
    slug: 'gerador-cpf',
    name: 'Gerador e validador de CPF',
    title: 'Gerador de CPF Válido e Validador de CPF',
    description:
      'Gere CPF válido para testes de software, escolha o estado de emissão, gere em lote e valide CPFs pelo dígito verificador. Grátis.',
    short: 'Gere CPFs válidos para testes de software e valide números.',
    badge: 'CPF',
    category: 'geradores',
    keywords: ['gerador de cpf', 'validar cpf', 'cpf para teste', 'gerar cpf válido', 'validador de cpf'],
    intro:
      'Gere números de CPF válidos para testes de sistemas e formulários, escolha o estado de emissão e valide CPFs pelo dígito verificador.',
    steps: [
      'Escolha a quantidade e, se quiser, o estado de emissão.',
      'Marque se quer os números com ou sem pontuação.',
      'Copie um CPF ou a lista inteira.',
      'Para validar, digite um CPF no campo de validação.',
    ],
    about: [
      'Desenvolvedores, testadores (QA) e analistas precisam de CPFs válidos para testar cadastros, formulários e integrações sem usar dados de pessoas reais. O gerador cria números que passam no cálculo dos dígitos verificadores, em lote e com ou sem máscara.',
      'O nono dígito do CPF indica a região fiscal de emissão, e você pode escolher o estado. O validador confere se um número é válido pela regra oficial do dígito verificador. Ele não consulta a situação cadastral na Receita Federal.',
    ],
    faq: [
      ['Os CPFs gerados são de pessoas reais?', 'São números aleatórios que só passam no cálculo do dígito verificador. Use apenas para testes, nunca para fraude ou cadastro real.'],
      ['Como funciona a validação do CPF?', 'Os dois últimos dígitos são calculados a partir dos nove primeiros com pesos decrescentes e módulo 11.'],
    ],
  },
  {
    slug: 'gerador-cnpj',
    name: 'Gerador e validador de CNPJ',
    title: 'Gerador de CNPJ Alfanumérico e Validador',
    description:
      'Gere e valide CNPJ numérico e o novo CNPJ alfanumérico da Receita Federal (2026). Em lote, com ou sem máscara, para testes de sistemas.',
    short: 'CNPJ numérico e o novo CNPJ alfanumérico para testes.',
    badge: 'PJ',
    category: 'geradores',
    keywords: ['gerador de cnpj', 'cnpj alfanumérico', 'validar cnpj', 'gerar cnpj válido', 'validador cnpj alfanumérico'],
    intro:
      'Gere e valide CNPJs no formato numérico tradicional e no novo formato alfanumérico adotado pela Receita Federal a partir de julho de 2026. Ideal para adaptar e testar sistemas.',
    steps: [
      'Escolha o formato: numérico ou alfanumérico.',
      'Defina a quantidade, se é matriz (0001) e se quer pontuação.',
      'Copie um CNPJ ou a lista inteira.',
      'Para validar, digite um CNPJ numérico ou alfanumérico no campo de validação.',
    ],
    about: [
      'A partir de julho de 2026, a Receita Federal passou a emitir CNPJs alfanuméricos: as 12 primeiras posições podem ter letras e números, e os dígitos verificadores continuam numéricos. Sistemas de cadastro, ERPs, e-commerces e bancos de dados precisam aceitar o novo formato.',
      'Use o gerador para criar massas de teste nos dois formatos e o validador para conferir a regra de cálculo: o valor de cada caractere é o código ASCII menos 48, com os mesmos pesos e o módulo 11 do CNPJ tradicional.',
    ],
    faq: [
      ['O que muda no CNPJ alfanumérico?', 'As 12 primeiras posições podem ter letras e números. Os dois dígitos verificadores continuam numéricos, calculados com o valor ASCII de cada caractere menos 48.'],
      ['Os CNPJs antigos continuam válidos?', 'Sim. Os CNPJs numéricos existentes não mudam. O formato novo vale para novas inscrições.'],
      ['Os CNPJs gerados são de empresas reais?', 'Não. São números aleatórios válidos apenas pelo dígito verificador, para uso em testes.'],
    ],
  },
  {
    slug: 'dividir-pdf',
    name: 'Dividir PDF',
    title: 'Dividir PDF Online Grátis: Separar Páginas',
    description:
      'Separe um PDF em vários arquivos, extraia páginas específicas ou divida a cada N páginas. Grátis, sem cadastro e sem enviar o arquivo.',
    short: 'Extraia páginas ou separe um PDF em vários arquivos.',
    badge: 'CUT',
    category: 'pdf',
    keywords: ['dividir pdf', 'separar pdf', 'extrair páginas pdf', 'separar páginas do pdf', 'cortar pdf'],
    intro:
      'Divida um PDF em vários arquivos ou extraia só as páginas que você precisa. Escolha intervalos como “1-3, 5”, separe página por página ou a cada N páginas, tudo no navegador.',
    steps: [
      'Selecione o arquivo PDF.',
      'Escolha o modo: extrair páginas, separar todas ou dividir a cada N páginas.',
      'Informe as páginas ou o intervalo, se for o caso.',
      'Clique em dividir e baixe os arquivos gerados.',
    ],
    about: [
      'Dividir PDF é útil para enviar só uma parte de um documento grande: um capítulo de apostila, uma página de contrato, o comprovante dentro de um extrato ou cada holerite em um arquivo separado. Você escolhe as páginas e recebe um novo PDF na hora.',
      'O processamento acontece no seu navegador, sem upload, e o PDF resultante mantém o texto selecionável e a qualidade original, porque as páginas são copiadas e não convertidas em imagem.',
    ],
    faq: [
      ['Como informo as páginas?', 'Use números e intervalos separados por vírgula, por exemplo: 1-3, 5, 8-10.'],
      ['A qualidade do PDF muda?', 'Não. As páginas são copiadas do original, sem compressão nem conversão.'],
      ['Posso separar cada página em um arquivo?', 'Sim. Use o modo “Separar todas as páginas” e cada página vira um PDF.'],
    ],
  },
  {
    slug: 'assinar-pdf',
    name: 'Assinar PDF',
    title: 'Assinar PDF Online Grátis: Assinatura Digitalizada',
    description:
      'Desenhe ou digite sua assinatura e posicione no PDF em qualquer página. Grátis, sem cadastro e sem enviar o documento para a internet.',
    short: 'Desenhe sua assinatura e coloque no PDF onde quiser.',
    badge: 'ASS',
    category: 'pdf',
    keywords: ['assinar pdf', 'assinatura em pdf', 'colocar assinatura no pdf', 'assinar documento online', 'assinatura digitalizada'],
    intro:
      'Assine documentos PDF desenhando com o mouse ou o dedo, ou digitando o seu nome. Clique na página para posicionar a assinatura e baixe o PDF assinado, sem enviar o arquivo para nenhum servidor.',
    steps: [
      'Desenhe sua assinatura no quadro ou digite o seu nome.',
      'Selecione o PDF que deseja assinar.',
      'Clique na página, no lugar onde a assinatura deve ficar. Ajuste o tamanho se precisar.',
      'Clique em “Baixar PDF assinado”.',
    ],
    about: [
      'Assinar PDF sem imprimir economiza tempo em contratos de aluguel, declarações, autorizações, propostas e documentos escolares. A assinatura é inserida como imagem na posição escolhida e o restante do documento continua igual, com o texto selecionável.',
      'Como tudo roda no seu navegador, documentos sigilosos não passam por servidores de terceiros. Importante: esta é uma assinatura digitalizada (imagem). Ela não equivale a uma assinatura digital com certificado ICP-Brasil, exigida em alguns processos oficiais.',
    ],
    faq: [
      ['A assinatura tem validade jurídica?', 'Assinaturas digitalizadas são aceitas em muitos acordos entre particulares. Processos que exigem certificado digital ICP-Brasil ou gov.br precisam desse tipo de assinatura.'],
      ['Posso assinar várias páginas?', 'Sim. Clique em cada página onde a assinatura deve aparecer. Para remover uma, clique sobre ela.'],
      ['Funciona no celular?', 'Sim. Dá para desenhar a assinatura com o dedo e tocar na página para posicioná-la.'],
    ],
  },
  {
    slug: 'heic-para-jpg',
    name: 'HEIC para JPG',
    title: 'Converter HEIC para JPG Online Grátis',
    description:
      'Converta fotos HEIC do iPhone para JPG em lote, direto no navegador. Grátis, sem cadastro, sem limite e sem enviar suas fotos.',
    short: 'Converta fotos do iPhone (HEIC) para JPG em lote.',
    badge: 'HEIC',
    category: 'pdf',
    keywords: ['heic para jpg', 'converter heic', 'heic to jpg', 'foto iphone para jpg', 'abrir arquivo heic'],
    intro:
      'Converta fotos HEIC e HEIF do iPhone para JPG, o formato que abre em qualquer computador, site ou aplicativo. Converta várias de uma vez sem enviar as fotos para a internet.',
    steps: [
      'Selecione uma ou várias fotos .heic ou .heif.',
      'Escolha a qualidade do JPG.',
      'Aguarde a conversão e baixe as fotos uma a uma ou todas de uma vez.',
    ],
    about: [
      'O iPhone salva fotos no formato HEIC, que ocupa menos espaço, mas não abre em muitos programas do Windows, sites de inscrição e sistemas de empresas. Converter para JPG resolve o problema e mantém uma ótima qualidade.',
      'A conversão acontece no seu dispositivo: as fotos não são enviadas para nenhum servidor, o que é importante para imagens pessoais e documentos fotografados.',
    ],
    faq: [
      ['O que é um arquivo HEIC?', 'É o formato de imagem padrão do iPhone desde o iOS 11. Ele ocupa cerca de metade do espaço de um JPG com qualidade parecida.'],
      ['A qualidade da foto diminui?', 'Na qualidade alta a diferença é imperceptível. Você pode escolher uma qualidade menor para arquivos mais leves.'],
      ['Tem limite de fotos?', 'Não. O limite é só a memória do seu dispositivo.'],
    ],
  },
  {
    slug: 'calculadora-horas-extras',
    name: 'Calculadora de horas extras',
    title: 'Calculadora de Horas Extras 2026 com DSR',
    description:
      'Calcule horas extras de 50% e 100%, adicional noturno e o reflexo no DSR a partir do salário e da jornada. Grátis, rápido e atualizado.',
    short: 'Horas extras de 50% e 100%, adicional noturno e reflexo no DSR.',
    badge: 'HE',
    category: 'trabalho',
    keywords: ['calculadora de horas extras', 'calcular hora extra', 'hora extra 50%', 'hora extra 100%', 'dsr sobre horas extras'],
    intro:
      'Calcule o valor das horas extras de 50% e 100%, do adicional noturno e do reflexo no descanso semanal remunerado (DSR) a partir do salário e da jornada mensal.',
    steps: [
      'Informe o salário bruto e a jornada mensal (220 horas para 44h semanais).',
      'Digite a quantidade de horas extras a 50%, a 100% e as horas noturnas.',
      'Informe os dias úteis e os domingos e feriados do mês para o DSR.',
      'Veja o valor da hora, de cada adicional e o total a receber.',
    ],
    about: [
      'A hora extra é paga com acréscimo mínimo de 50% sobre a hora normal em dias úteis e, em geral, 100% em domingos e feriados. O valor da hora é o salário dividido pela jornada mensal: 220 horas para quem trabalha 44 horas por semana, 200 para 40 horas e 180 para 36 horas.',
      'As horas extras habituais também geram reflexo no DSR (descanso semanal remunerado), calculado dividindo o total de extras pelos dias úteis e multiplicando pelos domingos e feriados do mês. A calculadora soma tudo para você conferir o holerite. Convenções coletivas podem prever percentuais maiores.',
    ],
    faq: [
      ['Como calcular o valor da hora?', 'Divida o salário mensal pela jornada mensal. Exemplo: R$ 2.200 ÷ 220 = R$ 10 por hora.'],
      ['Quanto vale a hora extra de 50%?', 'A hora normal mais metade. Com hora de R$ 10, a extra de 50% vale R$ 15.'],
      ['O que é o adicional noturno?', 'Para trabalho urbano entre 22h e 5h, é um acréscimo de no mínimo 20% sobre a hora normal.'],
    ],
  },
  {
    slug: 'escala-5x2-montador-folgas',
    name: 'Escala 5x2: montador de folgas',
    title: 'Escala 5x2: Montador de Folgas e Rodízio',
    description:
      'Monte uma escala 5x2 de 4 semanas com rodízio de folgas e domingos, veja a cobertura que falta e o custo de contratar ou pagar hora extra. Grátis.',
    short: 'Escala 5x2 de 4 semanas com folgas em rodízio, lacuna de cobertura e custo para cobrir.',
    badge: '5x2',
    category: 'trabalho',
    keywords: ['escala 5x2', 'montar escala de folgas', 'escala de trabalho 5x2', 'rodízio de folgas', 'escala de domingos', 'fim da escala 6x1', 'escala para comércio'],
    intro:
      'Para quem tem um pequeno negócio aberto 6 ou 7 dias por semana: informe a equipe, o horário e quantas pessoas precisam estar em cada dia, e receba uma escala 5x2 de 4 semanas com as folgas em rodízio, os dias que ficam descobertos e quanto custa cobrir a diferença.',
    steps: [
      'Informe quantos funcionários você tem, se o negócio abre 6 ou 7 dias e quantas horas fica aberto por dia.',
      'Diga quantas pessoas precisam trabalhar em cada dia e a carga semanal de cada uma (padrão de 40 horas).',
      'Se quiser, informe o salário, os nomes da equipe e a semana de início.',
      'Clique em Montar escala e veja a grade, a lacuna de cobertura e o custo para cobrir. Baixe em PNG ou salve em PDF.',
    ],
    about: [
      'Na escala 5x2 cada pessoa trabalha 5 dias e folga 2 por semana. A ferramenta reparte as folgas igualmente entre os dias abertos, com no máximo uma pessoa de diferença de um dia para outro, gira de semana para semana os dias que ficam com uma folga a mais e reveza os domingos: quem folgou menos domingos tem a vez. Sempre que dá, a segunda folga fica colada à primeira, para a pessoa ter dois dias seguidos de descanso. Quando o negócio fecha um dia, esse dia já conta como uma das folgas de todos.',
      'A conta da cobertura é direta: a demanda é o mínimo de pessoas × os dias abertos, e o disponível é o número de funcionários × 5 dias. Se a demanda passar do disponível, a diferença é a lacuna em dias-pessoa, e cada dia-pessoa vale um turno (a carga semanal ÷ 5). Com o salário informado, a ferramenta compara contratar mais gente com pagar hora extra a 50%, usando a hora normal de salário ÷ (carga semanal × 5), a mesma conta das 200 horas mensais para 40 horas semanais. Para conferir horas extras com DSR e adicional noturno, use a calculadora de horas extras do soudev.',
      'É uma simulação para planejar, não um parecer jurídico. Convenções coletivas podem ter regras próprias de folga, domingo, feriado e hora extra, e a emenda constitucional que acaba com a escala 6x1 muda as regras de jornada e descanso: confira a vigência e as regras de transição no texto oficial. Tudo é calculado no seu navegador; nenhum dado da equipe é enviado.',
    ],
    faq: [
      ['O que é a escala 5x2?', 'É a escala em que cada pessoa trabalha 5 dias e folga 2 por semana. Num negócio que abre todos os dias, as folgas precisam se revezar para nenhum dia ficar vazio.'],
      ['Quantos funcionários preciso para abrir 7 dias?', 'Divida a demanda pelos 5 dias de cada pessoa. Para ter 2 pessoas em cada um dos 7 dias são 14 dias-pessoa por semana, então 3 funcionários (15 dias-pessoa) já cobrem, e 4 dão folga de sobra.'],
      ['Como os domingos são revezados?', 'A cada semana, a folga de domingo vai para quem folgou menos domingos até ali. Nas 4 semanas, a diferença de domingos trabalhados entre as pessoas é de no máximo 1. No comércio, a lei pede que a folga caia no domingo pelo menos uma vez a cada 3 semanas, e a ferramenta avisa quando isso não acontece.'],
      ['Como é calculado o custo da hora extra?', 'A hora normal é o salário ÷ (carga semanal × 5). Com R$ 2.000 e 40 horas, a hora vale R$ 10 e a hora extra a 50% vale R$ 15. As horas que faltam por semana são multiplicadas por 5 semanas para chegar ao mês.'],
      ['A escala vale para o fim da 6x1?', 'Ela já usa 2 folgas por semana, que é a proposta do fim da escala 6x1. Mesmo assim, confira a vigência e as regras de transição da emenda e a convenção coletiva da sua categoria antes de aplicar.'],
      ['Os dados da minha equipe são enviados?', 'Não. A escala é montada no seu navegador, e os nomes e números ficam guardados só neste aparelho.'],
    ],
    privacy: 'A escala é calculada no seu navegador. Os dados do formulário, inclusive os nomes da equipe, ficam salvos só no armazenamento local deste aparelho; nada é enviado para servidores.',
  },
  {
    slug: 'calculadora-seguro-desemprego',
    name: 'Calculadora de seguro-desemprego',
    title: 'Calculadora Seguro-Desemprego 2026: Valor e Parcelas',
    description:
      'Calcule o valor e o número de parcelas do seguro-desemprego 2026 pela média dos últimos salários. Tabela atualizada, grátis e rápido.',
    short: 'Valor da parcela e quantas parcelas você recebe em 2026.',
    badge: 'SD',
    category: 'trabalho',
    keywords: ['calculadora seguro desemprego', 'seguro desemprego 2026', 'valor seguro desemprego', 'parcelas seguro desemprego', 'tabela seguro desemprego'],
    intro:
      'Descubra quanto vai receber de seguro-desemprego em 2026 e em quantas parcelas, com base na média dos três últimos salários, no tempo trabalhado e no número de vezes que já pediu o benefício.',
    steps: [
      'Informe os salários brutos dos três meses anteriores à dispensa.',
      'Escolha quantas vezes você já solicitou o seguro-desemprego.',
      'Informe quantos meses trabalhou com carteira assinada nos últimos 36 meses.',
      'Veja o valor de cada parcela, a quantidade de parcelas e o total.',
    ],
    about: [
      'O seguro-desemprego é pago a quem foi dispensado sem justa causa. O valor da parcela é calculado sobre a média dos salários dos três meses anteriores à dispensa, em três faixas: até R$ 2.222,17 recebe 80% da média, na faixa seguinte o valor é R$ 1.777,74 mais metade do que passar disso, e acima de R$ 3.703,99 recebe o teto de R$ 2.518,65. Nenhuma parcela é menor que o salário mínimo.',
      'A quantidade de parcelas, de 3 a 5, depende de quantas vezes você já pediu o benefício e de quantos meses trabalhou. Na primeira solicitação, por exemplo, é preciso ter trabalhado pelo menos 12 dos últimos 18 meses. O pedido pode ser feito pela Carteira de Trabalho Digital ou pelo portal gov.br entre 7 e 120 dias após a dispensa.',
    ],
    faq: [
      ['Qual o valor máximo do seguro-desemprego em 2026?', 'O teto é de R$ 2.518,65 por parcela. O mínimo é o salário mínimo de R$ 1.621,00.'],
      ['Quem tem direito?', 'Trabalhadores dispensados sem justa causa, inclusive na rescisão indireta, que cumpram o tempo mínimo de trabalho e não tenham outra renda suficiente.'],
      ['Quem pede demissão recebe?', 'Não. Pedido de demissão e dispensa por justa causa não dão direito ao seguro-desemprego. No acordo entre as partes também não há direito.'],
    ],
  },
  {
    slug: 'simulador-financiamento',
    name: 'Simulador de financiamento',
    title: 'Simulador de Financiamento SAC e Price',
    description:
      'Simule financiamento de imóvel ou veículo nas tabelas SAC e Price: valor das parcelas, juros totais e a tabela de amortização. Grátis.',
    short: 'Parcelas, juros e tabela de amortização nos sistemas SAC e Price.',
    badge: 'FIN',
    category: 'trabalho',
    keywords: ['simulador de financiamento', 'tabela price', 'tabela sac', 'simular financiamento imobiliário', 'calcular parcela financiamento'],
    intro:
      'Simule um financiamento de imóvel, carro ou empréstimo e compare os sistemas SAC e Price: valor da primeira e da última parcela, total de juros e a tabela completa de amortização.',
    steps: [
      'Informe o valor do bem e da entrada.',
      'Digite a taxa de juros (ao mês ou ao ano) e o prazo em meses.',
      'Compare o resumo dos sistemas SAC e Price lado a lado.',
      'Abra a tabela de amortização para ver todas as parcelas.',
    ],
    about: [
      'Na Tabela Price as parcelas são fixas do começo ao fim, o que facilita o planejamento. No SAC (Sistema de Amortização Constante), a amortização é igual todo mês e as parcelas começam maiores e vão diminuindo, o que resulta em menos juros no total. Financiamentos imobiliários costumam usar SAC, e veículos e empréstimos, Price.',
      'O simulador calcula o valor financiado (bem menos entrada), converte a taxa anual em mensal de forma equivalente e mostra quanto você vai pagar de juros em cada sistema. A simulação não inclui seguros, taxas administrativas e correção pela TR ou IPCA, que entram no Custo Efetivo Total (CET) informado pelo banco.',
    ],
    faq: [
      ['Qual é melhor: SAC ou Price?', 'O SAC paga menos juros no total, mas tem parcelas iniciais maiores. A Price tem parcelas fixas e menores no começo, com mais juros no total.'],
      ['O que é amortização?', 'É a parte da parcela que reduz a dívida. O restante da parcela são os juros do período.'],
      ['A simulação inclui seguros e taxas?', 'Não. Seguros obrigatórios, tarifas e correção monetária fazem parte do CET informado pelo banco.'],
    ],
  },
  {
    slug: 'consulta-cep',
    name: 'Consulta CEP',
    title: 'Consulta CEP Grátis: Buscar CEP e Endereço',
    description:
      'Consulte o endereço completo de um CEP ou descubra o CEP de uma rua pelo nome, cidade e estado. Grátis, rápido e sem cadastro.',
    short: 'Busque o endereço pelo CEP ou o CEP pelo endereço.',
    badge: 'CEP',
    category: 'dia',
    keywords: ['consulta cep', 'buscar cep', 'descobrir cep', 'cep pelo endereço', 'qual meu cep'],
    intro:
      'Digite um CEP para ver rua, bairro, cidade, estado e DDD, ou busque o CEP de um endereço pelo nome da rua, da cidade e do estado.',
    steps: [
      'Para buscar o endereço, digite o CEP com 8 números.',
      'Para descobrir o CEP, escolha o estado e digite a cidade e o nome da rua.',
      'Copie o endereço ou o CEP encontrado.',
    ],
    about: [
      'A consulta de CEP ajuda a preencher cadastros, calcular frete, conferir endereços de entrega e descobrir o CEP correto de uma rua. O resultado mostra logradouro, bairro, cidade, estado, DDD e o código IBGE do município.',
      'Os dados vêm da base pública do ViaCEP, que é atualizada a partir das informações dos Correios. Cidades pequenas costumam ter um CEP único para todo o município, por isso a busca por rua pode não trazer resultados nelas.',
    ],
    faq: [
      ['Como descobrir o CEP de uma rua?', 'Use a aba “Buscar CEP pelo endereço”, escolha o estado e digite a cidade e pelo menos 3 letras do nome da rua.'],
      ['Por que meu CEP não foi encontrado?', 'Ele pode ser novo, estar digitado errado ou pertencer a uma cidade com CEP único. Confira os 8 números.'],
      ['A consulta é gratuita?', 'Sim, sem limite e sem cadastro.'],
    ],
    privacy: 'O CEP ou endereço digitado é consultado na base pública do ViaCEP. Nenhum outro dado é enviado.',
  },
  {
    slug: 'sorteador',
    name: 'Sorteador de nomes e números',
    title: 'Sorteador Online: Sortear Nomes e Números',
    description:
      'Sorteie números, nomes ou participantes de sorteios do Instagram e divida pessoas em grupos. Aleatório de verdade, grátis e sem cadastro.',
    short: 'Sorteie números, nomes ou divida pessoas em grupos.',
    badge: 'SOR',
    category: 'dia',
    keywords: ['sorteador', 'sortear nomes', 'sortear números', 'sorteio instagram', 'dividir em grupos'],
    intro:
      'Sorteie números em um intervalo, escolha ganhadores em uma lista de nomes ou comentários do Instagram e divida pessoas em grupos de forma aleatória e justa.',
    steps: [
      'Escolha o modo: números, nomes ou grupos.',
      'Informe o intervalo ou cole a lista, uma pessoa por linha.',
      'Defina quantos resultados quer e se pode repetir.',
      'Clique em sortear e copie o resultado.',
    ],
    about: [
      'O sorteador é ideal para rifas, amigo secreto, ordem de apresentação, escolha de vencedores de promoções e sorteios no Instagram. Cole a lista de participantes, remova duplicados com um clique e sorteie quantos ganhadores precisar.',
      'O resultado usa o gerador criptográfico do navegador (crypto.getRandomValues), o que garante que cada participante tem a mesma chance. Também dá para dividir uma turma ou equipe em grupos equilibrados.',
    ],
    faq: [
      ['O sorteio é realmente aleatório?', 'Sim. Usamos o gerador criptográfico do navegador, o mesmo tipo usado para criar senhas seguras.'],
      ['Como faço um sorteio do Instagram?', 'Copie os nomes ou @ dos comentários, cole na lista (um por linha), marque “remover duplicados” e sorteie.'],
      ['Posso sortear sem repetir?', 'Sim. Por padrão, um número ou nome sorteado não se repete.'],
    ],
  },
  {
    slug: 'verificar-site-confiavel',
    name: 'Verificar se site é confiável',
    title: 'Site Confiável? Verifique Loja Antes de Comprar',
    description:
      'Descubra se um site ou loja é golpe: veja há quanto tempo existe, quem é o dono do domínio, a situação do CNPJ e sinais de site falso. Grátis.',
    short: 'Veja a idade do site, o dono, o CNPJ e sinais de golpe.',
    badge: 'SITE',
    category: 'golpes',
    keywords: ['site confiável', 'verificar site', 'site é golpe', 'loja confiável', 'consultar site golpe', 'como saber se um site é confiável'],
    intro:
      'Cole o link da loja ou do site que você recebeu. Mostramos há quanto tempo o domínio existe, quem é o dono (em sites .br), a situação do CNPJ na Receita e sinais típicos de site falso, como imitação de marcas famosas e de órgãos do governo.',
    steps: [
      'Cole o endereço do site ou o link recebido por mensagem.',
      'Se a loja mostrar um CNPJ no rodapé, digite-o também (opcional).',
      'Clique em verificar e veja o resultado e os sinais encontrados.',
      'Em caso de alerta, não pague e não informe dados pessoais.',
    ],
    about: [
      'Lojas falsas costumam ser criadas poucos dias antes de aparecerem em anúncios e somem em seguida. Por isso a data de registro do domínio é um dos sinais mais fortes: consultamos o registro oficial (registro.br para sites .br e o protocolo RDAP para os demais) e mostramos a idade do site.',
      'Também conferimos se o endereço imita marcas conhecidas (Mercado Livre, Magalu, Amazon, bancos, Correios) ou órgãos públicos sem terminar em .gov.br, se usa terminações baratas comuns em golpes e se o CNPJ informado existe e está ativo na Receita Federal. Nenhuma verificação automática garante 100%: use o resultado junto com o bom senso.',
    ],
    faq: [
      ['Como saber se um site é golpe?', 'Desconfie de site criado há poucas semanas, de preço muito abaixo do mercado, de pagamento só por Pix ou boleto, de CNPJ inexistente ou inativo e de endereço que imita uma marca famosa.'],
      ['O site passou na verificação. Posso comprar tranquilo?', 'Não há garantia total. Pesquise a reputação (Reclame Aqui), prefira cartão de crédito, que permite contestar a compra, e desconfie de pressa e de ofertas boas demais.'],
      ['Por que não aparece o dono de sites .com?', 'Sites internacionais costumam esconder os dados do titular. Em sites .br o registro mostra o CPF ou CNPJ do responsável.'],
      ['Caí em um golpe. O que fazer?', 'Avise o banco imediatamente (Pix pode ser contestado pelo MED em até 80 dias), registre boletim de ocorrência on-line e guarde comprovantes e conversas.'],
    ],
    privacy: 'O endereço é consultado no registro público de domínios (registro.br/RDAP) e o CNPJ na BrasilAPI. Nada é guardado.',
  },
  {
    slug: 'conferir-boleto',
    name: 'Conferir boleto falso',
    title: 'Conferir Boleto: Veja se é Falso Antes de Pagar',
    description:
      'Cole a linha digitável e descubra o banco que vai receber, o valor e o vencimento, e se o código foi alterado. Evite o golpe do boleto falso.',
    short: 'Veja banco, valor e vencimento e se o código foi alterado.',
    badge: 'BOL',
    category: 'golpes',
    keywords: ['conferir boleto', 'boleto falso', 'verificar boleto', 'consultar boleto pela linha digitável', 'boleto adulterado', 'como saber se boleto é verdadeiro'],
    intro:
      'Digite ou cole os números do boleto. A ferramenta lê o código como o banco lê: mostra qual banco vai receber o dinheiro, o valor e o vencimento, e confere os dígitos verificadores para descobrir se o código foi digitado errado ou adulterado.',
    steps: [
      'Copie a linha digitável do boleto (47 números) ou da conta de consumo (48 números).',
      'Cole no campo e, se quiser, informe o valor que você esperava pagar.',
      'Clique em conferir e veja banco, valor, vencimento e alertas.',
      'Antes de pagar, confira também o nome do beneficiário no app do banco.',
    ],
    about: [
      'No golpe do boleto falso, o criminoso troca o código de barras para que o dinheiro caia na conta dele, em outro banco, e às vezes altera o valor. Os três primeiros números da linha digitável indicam o banco que vai receber: se ele não for o banco da empresa que te cobrou, desconfie.',
      'Também verificamos os dígitos verificadores de cada bloco pelo padrão Febraban: se não conferem, o código foi digitado errado ou montado de forma fraudulenta. Funciona com boletos bancários e com contas de água, luz, telefone, tributos e multas. A leitura é feita no seu navegador.',
    ],
    faq: [
      ['Como saber se um boleto é verdadeiro?', 'Confira se o banco recebedor (os 3 primeiros números) é o banco da empresa, se o valor e o vencimento estão certos e, no app do banco, se o beneficiário e o CNPJ são da empresa que te cobrou.'],
      ['Os dígitos conferem. O boleto é seguro?', 'Significa que o código não foi alterado depois de gerado, mas um golpista pode gerar um boleto válido no nome dele. O mais importante é o nome do beneficiário na tela de pagamento.'],
      ['Recebi boleto por WhatsApp ou e-mail. O que faço?', 'Prefira gerar a 2ª via direto no site ou app oficial da empresa, digitando o endereço você mesmo.'],
      ['Qual a diferença entre 47 e 48 números?', 'Boletos de bancos têm 47 números. Contas de consumo, impostos e multas (arrecadação) têm 48 e começam com 8.'],
    ],
    privacy: 'A leitura do boleto é feita no seu navegador. Só o código do banco (3 números) é consultado na BrasilAPI para mostrar o nome.',
  },
  {
    slug: 'verificar-arquivo-virus',
    name: 'Verificar arquivo com vírus',
    title: 'Verificar Vírus em Arquivo: ZIP, EXE, PDF e APK',
    description:
      'Descubra se um arquivo baixado é vírus ou golpe: analise ZIP, EXE, PDF, Word, Excel e APK sem enviar o arquivo. Veja macros, scripts e programas disfarçados.',
    short: 'Analise ZIP, EXE, PDF, Office e APK atrás de vírus e golpes.',
    badge: 'VÍRUS',
    category: 'golpes',
    keywords: ['verificar vírus em arquivo', 'arquivo é vírus', 'analisar arquivo online', 'verificar zip vírus', 'scanner de vírus online', 'verificar exe', 'pdf com vírus', 'apk falso', 'como saber se um arquivo tem vírus'],
    intro:
      'Escolha o arquivo que você baixou ou recebeu por e-mail ou WhatsApp. A ferramenta abre o arquivo no seu navegador, sem enviá-lo para lugar nenhum, e procura sinais de vírus e golpe: programa disfarçado de PDF, macros, scripts escondidos, comandos perigosos, ZIP com senha e apps falsos de banco. Também consulta bases de vírus conhecidos.',
    steps: [
      'Clique em "Escolher arquivo" ou arraste o arquivo (pode ser ZIP, EXE, PDF, documento, APK, imagem ou script).',
      'Espere a análise: arquivos ZIP são abertos e cada arquivo de dentro é verificado.',
      'Veja o resultado e a lista de sinais encontrados.',
      'Se der "Perigoso", não abra: apague o arquivo e não passe senhas para quem enviou.',
    ],
    about: [
      'Golpistas mandam vírus disfarçados de boleto, nota fiscal, comprovante, currículo e intimação. Os truques mais comuns são programas com nome de PDF ("fatura.pdf.exe"), ZIP com senha para escapar do antivírus do e-mail, documentos do Word e Excel com macros, atalhos do Windows que rodam comandos e APKs falsos de banco que pedem acessibilidade para controlar o celular. A ferramenta reconhece o tipo real de cada arquivo pelo conteúdo, não pelo nome, e procura esses sinais.',
      'Tudo é analisado no seu próprio navegador: o arquivo nunca é enviado. Só a impressão digital do arquivo (o código SHA-256, que não permite reconstruir o conteúdo) é consultada em bases públicas de arquivos conhecidos. Para uma segunda opinião, use o botão do VirusTotal, que busca o resultado de dezenas de antivírus pela mesma impressão digital, também sem enviar o arquivo.',
    ],
    faq: [
      ['Como saber se um arquivo tem vírus?', 'Desconfie de arquivos que você não pediu, de "PDF" ou "boleto" que na verdade é .exe, .scr, .js ou .lnk, de ZIP com senha e de documentos que pedem para "habilitar conteúdo". Analise aqui e, se tiver dúvida, não abra.'],
      ['Meu arquivo é enviado para algum servidor?', 'Não. A análise é feita no seu navegador. Só a impressão digital SHA-256 é consultada em bases de vírus conhecidos; com ela não dá para ver nem reconstruir o arquivo.'],
      ['Deu "Nenhum sinal encontrado". Posso abrir tranquilo?', 'Nenhuma análise automática pega 100% dos vírus, principalmente os novos. Se o arquivo veio de alguém que você não conhece ou de uma mensagem com pressa e ameaça, não abra mesmo assim.'],
      ['Por que um programa normal aparece como "Atenção"?', 'Todo programa (.exe, .msi, .apk) pode fazer qualquer coisa no aparelho. Mesmo sem sinais de vírus, só abra se baixou do site oficial de quem fez o programa.'],
      ['Já abri o arquivo. E agora?', 'Desconecte da internet, rode a verificação completa do antivírus, troque suas senhas usando outro aparelho e avise o banco se informou dados. No celular, desinstale o app e revise as permissões de acessibilidade.'],
      ['Dá para verificar arquivos RAR e 7z?', 'O navegador não abre esses formatos. Extraia no seu computador, sem abrir nada, e envie aqui os arquivos de dentro. Mesmo assim consultamos a impressão digital do RAR ou 7z.'],
    ],
    privacy: 'O arquivo é analisado no seu navegador e nunca é enviado. Só a impressão digital SHA-256 é consultada em bases públicas de arquivos conhecidos (CIRCL e MalwareBazaar). Nada é guardado.',
  },
  {
    slug: 'consulta-ddd',
    name: 'Consulta DDD e número de telefone',
    title: 'Consulta DDD: de Onde é Esse Número?',
    description:
      'Descubra o estado e as cidades de um DDD ou número de telefone, identifique números do exterior e veja os golpes mais comuns por ligação e WhatsApp.',
    short: 'Estado e cidades do DDD e alerta de números suspeitos.',
    badge: 'DDD',
    category: 'golpes',
    keywords: ['consulta ddd', 'de onde é esse número', 'ddd de qual estado', 'número estrangeiro whatsapp golpe', 'ddd cidades'],
    intro:
      'Digite um DDD ou o número completo que te ligou ou mandou mensagem. Mostramos o estado e as cidades do DDD, se é celular ou fixo, e avisamos quando o número é do exterior, um 0800/0900 ou um número de empresa que costuma ser falsificado em golpes.',
    steps: [
      'Digite o DDD (2 números) ou o telefone completo, com ou sem +55.',
      'Clique em consultar.',
      'Veja o estado, as cidades e os alertas sobre o número.',
    ],
    about: [
      'Golpes por telefone e WhatsApp estão entre os mais comuns no Brasil: falsa central do banco, falso parente com número novo, falsas vagas de emprego e prêmios. Saber de onde vem o número ajuda a desconfiar: um DDD de outro estado ou um código de país estrangeiro (+62, +84, +1) oferecendo renda extra é sinal clássico de golpe.',
      'Os dados de DDD vêm da base pública da Anatel, via BrasilAPI. Lembre-se de que o número exibido pode ser falsificado: mesmo que pareça o do banco, nunca informe senha ou códigos por telefone.',
    ],
    faq: [
      ['Como saber de onde é um número de telefone?', 'Os dois primeiros números depois do +55 são o DDD, que indica o estado e a região. Digite-os aqui para ver as cidades.'],
      ['Recebi mensagem de número estrangeiro oferecendo emprego. É golpe?', 'Quase sempre. Vagas para curtir vídeos ou avaliar produtos terminam pedindo depósito para liberar saques. Não responda e bloqueie.'],
      ['O banco me ligou de um número 4004. É seguro?', 'Golpistas conseguem exibir números oficiais na tela. Desligue e ligue você para o número que está no verso do seu cartão.'],
    ],
    privacy: 'Apenas o DDD (2 números) é consultado na BrasilAPI. O número completo não sai do seu navegador.',
  },
  {
    slug: 'consulta-cnpj',
    name: 'Consulta CNPJ',
    title: 'Consulta CNPJ Grátis: Dados da Empresa',
    description:
      'Consulte qualquer CNPJ: razão social, situação na Receita, data de abertura, atividade, endereço, telefone e sócios. Grátis e sem cadastro.',
    short: 'Situação, abertura, atividade, endereço e sócios.',
    badge: 'CNPJ',
    category: 'golpes',
    keywords: ['consulta cnpj', 'consultar cnpj', 'cnpj receita federal', 'situação cadastral cnpj', 'sócios de uma empresa'],
    intro:
      'Digite o CNPJ e veja os dados públicos da empresa na Receita Federal: razão social, nome fantasia, situação cadastral, data de abertura, atividade principal, endereço, contatos e quadro de sócios, com alertas para empresas inativas ou recém-abertas.',
    steps: [
      'Digite o CNPJ com ou sem pontuação.',
      'Clique em consultar.',
      'Confira a situação, a data de abertura e os sócios.',
      'Copie o resumo se precisar.',
    ],
    about: [
      'Consultar o CNPJ antes de fechar negócio, contratar um serviço ou comprar em uma loja desconhecida evita muitos golpes: empresa baixada, inapta ou aberta há poucas semanas é um sinal de alerta, assim como atividade que não combina com o que está sendo vendido.',
      'Os dados vêm do Cadastro Nacional da Pessoa Jurídica, divulgado pela Receita Federal e disponibilizado pela BrasilAPI. A consulta é gratuita e não precisa de cadastro.',
    ],
    faq: [
      ['O que significa situação "inapta" ou "baixada"?', 'Baixada é empresa encerrada. Inapta é a que deixou de entregar declarações à Receita. Em ambos os casos ela não deveria estar vendendo nem emitindo notas.'],
      ['Dá para ver os sócios de uma empresa?', 'Sim. O quadro de sócios e administradores é público, com nome e qualificação (o CPF aparece parcialmente oculto).'],
      ['Os dados são atualizados?', 'São os dados públicos mais recentes divulgados pela Receita Federal, que podem ter alguns dias de atraso.'],
    ],
    privacy: 'O CNPJ digitado é consultado na BrasilAPI (dados públicos da Receita Federal). Nada é guardado.',
  },
  {
    slug: 'socorro-perto-de-mim',
    name: 'Socorro perto de mim',
    title: 'Hospital, UPA e Farmácia Perto de Mim',
    description:
      'Em uma emergência, veja os telefones úteis (SAMU, Bombeiros, Polícia, CVV) e os hospitais, UPAs, farmácias e delegacias mais próximos com rota.',
    short: 'Telefones de emergência e hospitais, UPAs e farmácias perto.',
    badge: 'SOS',
    category: 'emergencia',
    keywords: ['hospital mais próximo', 'upa perto de mim', 'farmácia 24 horas perto de mim', 'telefones de emergência', 'pronto socorro perto'],
    intro:
      'Ligue com um toque para SAMU, Bombeiros, Polícia, Defesa Civil, CVV e outros serviços de emergência, e encontre os hospitais, UPAs, farmácias, delegacias e quartéis de bombeiros mais próximos de você, com distância, telefone e rota no mapa.',
    steps: [
      'Em emergência grave, toque no número do SAMU (192) ou dos Bombeiros (193).',
      'Toque em "Usar minha localização" ou digite o endereço.',
      'Escolha o tipo de lugar: hospitais e UPAs, farmácias, polícia ou bombeiros.',
      'Toque em "Rota" para abrir o caminho no mapa ou em "Ligar".',
    ],
    about: [
      'Nos momentos de susto ninguém lembra o número do SAMU ou onde fica a UPA mais próxima. Esta página reúne os telefones de emergência do Brasil, que funcionam de graça de qualquer telefone, e uma busca dos serviços de saúde e segurança mais perto de você.',
      'Os lugares vêm do OpenStreetMap, o mapa colaborativo mundial. Alguns podem faltar ou estar com horário desatualizado; por isso também deixamos atalhos para buscar no Google Maps. Sua localização é usada só para a busca e não é guardada.',
    ],
    faq: [
      ['Qual a diferença entre SAMU (192) e Bombeiros (193)?', 'O SAMU atende emergências médicas (mal súbito, infarto, AVC, acidentes com feridos). Os Bombeiros atendem incêndios, resgates, afogamentos e desabamentos, e também socorrem vítimas.'],
      ['Ligar para esses números é grátis?', 'Sim. Os números de emergência são gratuitos e funcionam de celular sem crédito.'],
      ['Alguém tomou remédio ou produto de limpeza por engano. O que fazer?', 'Ligue para o Disque-Intoxicação (0800 722 6001) ou para o SAMU (192). Não provoque vômito sem orientação.'],
      ['Preciso conversar com alguém agora.', 'O CVV atende pelo 188, de graça, 24 horas, e também por chat no site cvv.org.br.'],
    ],
    privacy: 'Sua localização é usada só no seu navegador para buscar lugares próximos no OpenStreetMap. Nada é guardado.',
  },
  {
    slug: 'alerta-clima',
    name: 'Alerta de clima',
    title: 'Alerta de Clima: Calor, Chuva, UV e Ar Seco',
    description:
      'Veja os alertas de hoje e dos próximos dias para sua cidade: calor extremo, chuva forte, tempestade, índice UV, ar seco, qualidade do ar e o que fazer.',
    short: 'Calor, chuva forte, UV, ar seco e qualidade do ar hoje.',
    badge: 'CLIMA',
    category: 'emergencia',
    keywords: ['alerta de clima', 'alerta de calor', 'índice uv hoje', 'qualidade do ar hoje', 'chuva forte hoje', 'umidade do ar baixa'],
    intro:
      'Digite sua cidade ou use a localização para ver a previsão de hoje e dos próximos 2 dias com alertas claros: calor extremo, frio, índice UV, chuva forte, tempestade, vento, ar seco, poluição e fumaça de queimadas, sempre com orientação do que fazer para se proteger.',
    steps: [
      'Digite o nome da cidade ou toque em "Usar minha localização".',
      'Veja as condições de agora e os alertas ordenados por gravidade.',
      'Siga as orientações e compartilhe com quem mora com você.',
    ],
    about: [
      'Ondas de calor, tempo muito seco e tempestades causam internações e mortes todos os anos, principalmente entre idosos, crianças e pessoas com doenças crônicas. Esta ferramenta transforma a previsão do tempo em alertas práticos: quando beber mais água, quando evitar o sol, quando não sair por causa de alagamentos.',
      'A previsão vem do Open-Meteo, que reúne modelos meteorológicos globais, incluindo qualidade do ar e vazão de rios (indicador experimental). Para avisos oficiais, cadastre seu CEP na Defesa Civil enviando um SMS para 40199.',
    ],
    faq: [
      ['Qual umidade do ar é perigosa?', 'Abaixo de 30% já pede cuidado; abaixo de 20% é estado de alerta e abaixo de 12% é emergência, segundo os critérios da Defesa Civil.'],
      ['O que é índice UV alto?', 'De 6 a 7 é alto, de 8 a 10 muito alto e 11 ou mais é extremo. A partir de 8, a pele queima em poucos minutos sem proteção.'],
      ['Como receber alertas oficiais de enchente e deslizamento?', 'Envie seu CEP por SMS para 40199. O serviço da Defesa Civil é gratuito.'],
    ],
    privacy: 'A cidade ou localização é enviada apenas ao Open-Meteo para buscar a previsão. Nada é guardado.',
  },
  {
    slug: 'tabela-fipe',
    name: 'Tabela FIPE',
    title: 'Tabela FIPE: Preço de Carros, Motos e Caminhões',
    description:
      'Consulte o preço médio FIPE de carros, motos e caminhões por marca, modelo e ano, e compare com o valor do anúncio para não pagar caro nem cair em golpe.',
    short: 'Preço médio de veículos e comparação com o anúncio.',
    badge: 'FIPE',
    category: 'trabalho',
    keywords: ['tabela fipe', 'consulta fipe', 'preço fipe carro', 'tabela fipe moto', 'valor do carro usado'],
    intro:
      'Escolha marca, modelo e ano para ver o preço médio do veículo na Tabela FIPE do mês, e digite o valor do anúncio para saber se está caro, justo ou barato demais (o que pode ser golpe).',
    steps: [
      'Escolha o tipo: carro, moto ou caminhão.',
      'Selecione a marca, filtre e escolha o modelo.',
      'Escolha o ano e o combustível para ver o preço FIPE.',
      'Opcional: digite o preço do anúncio para comparar.',
    ],
    about: [
      'A Tabela FIPE é a referência de preço médio de veículos usados no Brasil, usada por lojas, seguradoras e financiamentos e atualizada todo mês pela Fundação Instituto de Pesquisas Econômicas. Ela ajuda a negociar a compra ou a venda de um carro usado.',
      'Um preço muito abaixo da FIPE é a principal isca do golpe do carro anunciado na internet: o criminoso pede sinal ou reserva antes da visita e some. Nunca pague antes de ver o veículo e a documentação pessoalmente.',
    ],
    faq: [
      ['O preço FIPE é o valor que vou pagar?', 'É uma média nacional de anúncios. O valor real varia com quilometragem, estado de conservação, opcionais, cor e região.'],
      ['Com que frequência a tabela muda?', 'Todo mês. O mês de referência aparece no resultado.'],
      ['O anúncio está 30% abaixo da FIPE. Vale a pena?', 'Desconfie. Pode ser golpe ou carro com problema (leilão, sinistro, débitos). Peça o laudo cautelar e consulte multas e restrições.'],
    ],
    privacy: 'As escolhas são consultadas na API pública da Tabela FIPE (Parallelum). Nada é guardado.',
  },
  {
    slug: 'comparador-investimentos',
    name: 'Comparador de investimentos',
    title: 'Poupança, CDB, LCI ou Tesouro: Qual Rende Mais?',
    description:
      'Compare poupança, CDB, LCI/LCA, Tesouro Selic e Tesouro IPCA+ com a Selic, o CDI e a inflação de hoje, já descontando o imposto. Veja qual rende mais.',
    short: 'Poupança, CDB, LCI e Tesouro com taxas de hoje.',
    badge: 'INV',
    category: 'trabalho',
    keywords: ['qual investimento rende mais', 'poupança ou cdb', 'simulador cdb', 'tesouro selic ou cdb', 'quanto rende 10 mil'],
    intro:
      'Informe quanto quer investir e por quanto tempo. Buscamos as taxas oficiais do Banco Central (Selic, CDI, IPCA e poupança) e mostramos quanto você teria no final em cada investimento, já descontando imposto de renda e taxas, e quanto ganhou acima da inflação.',
    steps: [
      'Digite o valor e o prazo em meses.',
      'Ajuste, se quiser, quanto o CDB e a LCI pagam (% do CDI) e a taxa do Tesouro IPCA+.',
      'Compare o valor final líquido e o ganho real de cada opção.',
    ],
    about: [
      'Muita gente deixa o dinheiro na poupança por costume, mas com a Selic alta outras aplicações seguras costumam render bem mais. A comparação considera o imposto de renda regressivo (de 22,5% a 15% conforme o prazo), a isenção de LCI, LCA e poupança e a taxa de custódia da B3 nos títulos do Tesouro.',
      'As taxas vêm direto do Banco Central e são atualizadas a cada acesso. CDB, LCI e LCA são garantidos pelo FGC até R$ 250 mil por instituição, e o Tesouro Direto pelo governo federal.',
    ],
    faq: [
      ['Poupança ou CDB: qual rende mais?', 'Com a Selic acima de 8,5% ao ano, um CDB que paga 100% do CDI rende mais que a poupança mesmo depois do imposto, na maioria dos prazos.'],
      ['O que é ganho real?', 'É o rendimento acima da inflação. Se for negativo, o dinheiro perdeu poder de compra no período.'],
      ['Os valores são garantidos?', 'É uma simulação com as taxas de hoje mantidas constantes. As taxas mudam ao longo do tempo.'],
    ],
    privacy: 'As taxas são buscadas no Banco Central. Os valores digitados não saem do seu navegador.',
  },
  {
    slug: 'conversor-moedas',
    name: 'Conversor de moedas',
    title: 'Conversor de Moedas: Dólar e Euro Hoje',
    description:
      'Converta dólar, euro, peso e outras moedas para real com a cotação de hoje e veja quanto uma compra sai de verdade no cartão internacional, com IOF.',
    short: 'Dólar, euro e outras moedas hoje, com IOF do cartão.',
    badge: 'US$',
    category: 'trabalho',
    keywords: ['conversor de moedas', 'dólar hoje', 'euro hoje', 'cotação do dólar', 'quanto custa no cartão internacional iof'],
    intro:
      'Veja a cotação do dia do dólar, do euro, da libra, dos pesos da América do Sul e de outras moedas, converta valores nos dois sentidos e calcule quanto uma compra em moeda estrangeira vai sair no cartão de crédito, com spread do banco e IOF.',
    steps: [
      'Escolha a moeda e digite o valor.',
      'Escolha o sentido: da moeda para real ou de real para a moeda.',
      'Veja a conversão e quanto sai no cartão internacional ou em espécie.',
    ],
    about: [
      'A cotação que aparece no noticiário é a comercial, usada entre bancos. Para quem viaja ou compra em sites do exterior, o valor final é maior: no cartão entram o spread do banco e o IOF de 3,5%, e na compra de moeda em espécie vale a cotação turismo, também com IOF.',
      'As cotações vêm da AwesomeAPI, com dados de mercado atualizados ao longo do dia.',
    ],
    faq: [
      ['Qual a diferença entre dólar comercial e turismo?', 'O comercial é usado em operações entre empresas e bancos. O turismo é o preço da moeda em espécie para o consumidor, um pouco mais caro.'],
      ['Quanto é o IOF no cartão internacional?', '3,5% sobre o valor da compra convertido em reais.'],
      ['O valor exato da fatura vai ser esse?', 'É uma estimativa. O banco usa a cotação dele no dia do fechamento ou da compra, conforme o contrato do cartão.'],
    ],
    privacy: 'As cotações são buscadas na AwesomeAPI. Os valores digitados não saem do seu navegador.',
  },
  {
    slug: 'calculadora-dias-uteis',
    name: 'Calculadora de dias úteis',
    title: 'Calculadora de Dias Úteis com Feriados',
    description:
      'Conte os dias úteis entre duas datas ou some um prazo em dias úteis, descontando fins de semana e feriados nacionais, inclusive Carnaval e Sexta-feira Santa.',
    short: 'Conte ou some dias úteis descontando os feriados.',
    badge: 'ÚTIL',
    category: 'dia',
    keywords: ['calculadora de dias úteis', 'contar dias úteis', 'somar dias úteis', 'prazo em dias úteis', 'dias úteis entre datas'],
    intro:
      'Calcule quantos dias úteis existem entre duas datas ou em que dia termina um prazo de N dias úteis, descontando sábados, domingos e todos os feriados nacionais, inclusive os que mudam de data todo ano, e os feriados da sua cidade.',
    steps: [
      'Escolha contar entre datas ou somar dias úteis.',
      'Informe as datas ou a quantidade de dias.',
      'Decida se Carnaval e Corpus Christi contam como folga.',
      'Opcional: adicione feriados estaduais ou municipais.',
    ],
    about: [
      'Prazos de pagamento, entrega, devolução, processos e licenças costumam ser contados em dias úteis. Esquecer um feriado móvel como a Sexta-feira Santa ou o Carnaval muda o resultado, por isso calculamos todos os feriados nacionais a partir da data da Páscoa de cada ano, sem depender de tabelas.',
      'Carnaval e Corpus Christi são pontos facultativos nacionais: na maioria das empresas e repartições não há expediente, mas você pode escolher contá-los como dias úteis. Feriados estaduais e municipais podem ser adicionados à mão.',
    ],
    faq: [
      ['Sábado é dia útil?', 'Para a maioria dos prazos, não. Esta calculadora considera de segunda a sexta, exceto feriados.'],
      ['A data inicial entra na contagem?', 'Não. A contagem começa no dia seguinte e inclui a data final, como na maioria dos prazos legais.'],
      ['O Dia da Consciência Negra é feriado?', 'Sim, 20 de novembro é feriado nacional desde 2024.'],
    ],
  },
  {
    slug: 'feriados',
    name: 'Feriados do ano',
    title: 'Feriados Nacionais do Ano e Feriadões',
    description:
      'Veja todos os feriados nacionais e pontos facultativos do ano com o dia da semana, os feriadões possíveis e quantos dias faltam para o próximo.',
    short: 'Lista de feriados, feriadões e o próximo feriado.',
    badge: 'FER',
    category: 'dia',
    keywords: ['feriados 2026', 'próximo feriado', 'feriados nacionais', 'feriadão', 'calendário de feriados'],
    intro:
      'Confira a lista completa de feriados nacionais e pontos facultativos do ano, com o dia da semana, quais viram feriadão ou permitem enforcar a sexta ou a segunda, quantos dias faltam para o próximo e um arquivo para adicionar tudo à sua agenda.',
    steps: [
      'Escolha o ano.',
      'Veja a lista com dias da semana e feriadões.',
      'Toque em "Adicionar à agenda" para salvar no celular.',
    ],
    about: [
      'O Brasil tem feriados de data fixa, como Tiradentes e Natal, e móveis, que dependem da Páscoa: Carnaval, Sexta-feira Santa e Corpus Christi. Desde 2024, o Dia Nacional de Zumbi e da Consciência Negra (20 de novembro) também é feriado nacional.',
      'Feriados que caem na segunda ou sexta formam fins de semana prolongados; os de terça e quinta permitem enforcar um dia. Feriados estaduais e municipais variam e não aparecem na lista.',
    ],
    faq: [
      ['Carnaval é feriado?', 'Nacionalmente é ponto facultativo. Algumas cidades e estados decretam feriado, como o Rio de Janeiro.'],
      ['Quando é o próximo feriado?', 'O destaque no topo mostra o próximo feriado e quantos dias faltam.'],
      ['Como colocar os feriados na agenda do celular?', 'Toque em "Adicionar à agenda (.ics)" e abra o arquivo: Google Agenda, Outlook e o calendário do iPhone importam todos de uma vez.'],
    ],
  },
  {
    slug: 'consulta-isbn',
    name: 'Consulta ISBN',
    title: 'Consulta ISBN: Encontre o Livro pelo Código',
    description:
      'Digite o ISBN e veja título, autores, editora, ano, número de páginas, sinopse e capa do livro, além da referência pronta no formato ABNT.',
    short: 'Título, autor, editora e sinopse pelo ISBN.',
    badge: 'ISBN',
    category: 'dia',
    keywords: ['consulta isbn', 'buscar livro por isbn', 'isbn do livro', 'referência abnt livro', 'descobrir livro pelo código'],
    intro:
      'Digite o ISBN de 10 ou 13 números que fica na contracapa do livro e veja título, autores, editora, ano, número de páginas, assuntos, sinopse e capa, com uma referência simplificada no formato ABNT pronta para copiar.',
    steps: [
      'Encontre o ISBN na contracapa ou na ficha catalográfica.',
      'Digite com ou sem traços.',
      'Veja os dados do livro e copie a referência.',
    ],
    about: [
      'O ISBN (International Standard Book Number) é o código único de cada edição de um livro. Com ele dá para identificar a obra exata, conferir a edição antes de comprar um livro usado e montar referências bibliográficas para trabalhos escolares.',
      'Os dados vêm da BrasilAPI, que consulta bases como a CBL (Câmara Brasileira do Livro), Mercado Editorial, Google Books e Open Library.',
    ],
    faq: [
      ['Onde fica o ISBN do livro?', 'Na contracapa, perto do código de barras, e na ficha catalográfica, nas primeiras páginas.'],
      ['ISBN de 10 ou de 13 números?', 'Os dois funcionam. Desde 2007 os livros usam o ISBN de 13 números, que começa com 978 ou 979.'],
      ['A referência ABNT está completa?', 'É uma versão simplificada (autor, título, local, editora e ano). Confira as regras exigidas pelo seu professor.'],
    ],
    privacy: 'O ISBN é consultado na BrasilAPI. Nada é guardado.',
  },
  {
    slug: 'simulador-urna-eletronica',
    name: 'Simulador de urna eletrônica',
    title: 'Simulador de Urna Eletrônica (Fictício)',
    description:
      'Simulador educativo e fictício do fluxo de votação: vote, veja a contabilização, o registro embaralhado, o boletim de urna, o hash e a assinatura digital.',
    short: 'Veja o passo a passo do voto e o caminho dos dados, com candidatos fictícios.',
    badge: 'URNA',
    category: 'dia',
    keywords: ['simulador urna eletrônica', 'como funciona a urna', 'fluxo de votação', 'boletim de urna', 'simulador de voto'],
    intro:
      'Simule o fluxo de votação e acompanhe o caminho dos dados em tempo real: o voto vira contagem, entra no registro embaralhado, gera o boletim de urna e recebe hash e assinatura digital. Material educativo com candidatos, partidos e seção inventados. Não é a urna real, não usa dados oficiais e não tem ligação com a Justiça Eleitoral.',
    steps: [
      'Clique em “Abrir (Zerésima)” para iniciar a seção com tudo zerado.',
      'Clique em “Habilitar eleitor” para liberar a urna, como faz o mesário.',
      'Digite os números no teclado e use CONFIRMA, CORRIGE e BRANCO ao longo dos cargos.',
      'Acompanhe nos painéis a contabilização, o registro embaralhado e o log.',
      'Clique em “Encerrar (BU)” para gerar o boletim com hash e assinatura.',
      'Em “Editar candidatos” você muda nomes, números, partidos e a seção.',
    ],
    about: [
      'O simulador mostra, de forma visual, como um voto percorre o processo: ao confirmar, ele incrementa um contador público, é guardado isolado por cargo num registro embaralhado (para que a sequência de votos de uma pessoa não possa ser remontada) e, no fim, entra na soma do boletim de urna. A identificação do eleitor acontece antes, no terminal do mesário, e nunca viaja junto com o voto — por isso o voto é secreto.',
      'No encerramento, o boletim é resumido num hash SHA-256 e assinado com uma chave ECDSA gerada no seu próprio navegador. Isso ilustra por que qualquer alteração de um único número mudaria o hash e quebraria a assinatura, e como terceiros conseguem refazer a conta e conferir o resultado.',
      'É um modelo para aprender o conceito. Reproduz o comportamento e os formatos públicos do processo, não o código-fonte, os resultados oficiais nem as chaves criptográficas reais. Todos os nomes, números e partidos são fictícios.',
    ],
    faq: [
      ['Este simulador tem dados reais de eleição?', 'Não. Tudo é fictício e inventado, serve só para estudo. Ele não baixa, não mostra e não analisa resultados oficiais.'],
      ['Tem ligação com o TSE ou a Justiça Eleitoral?', 'Nenhuma. É um projeto educativo independente, sem vínculo, marca ou endosso de qualquer órgão.'],
      ['O voto é mesmo secreto na simulação?', 'A identificação do eleitor fica separada do voto, e os votos são guardados embaralhados, exatamente para ilustrar como o sigilo é preservado.'],
      ['Posso trocar os candidatos?', 'Sim. Em “Editar candidatos” você muda números, nomes, partidos e os dados da seção. Editar reinicia a votação para manter os totais coerentes.'],
      ['A assinatura digital é de verdade?', 'A criptografia é real (SHA-256 e ECDSA P-256), mas a chave é gerada no seu navegador só para a demonstração. As chaves da urna real são da Justiça Eleitoral.'],
    ],
    privacy: 'Tudo roda no seu navegador, com dados fictícios. Nada é enviado para servidores.',
  },
  {
    slug: 'gerador-de-curriculo',
    name: 'Gerador de currículo',
    title: 'Gerador de Currículo Grátis com Modelos',
    description:
      'Monte seu currículo grátis com vários modelos, dicas em cada campo e atalhos de IA. Baixe em PDF ou Word, sem cadastro e sem enviar seus dados.',
    short: 'Crie um currículo profissional com modelos prontos, dicas e download em PDF ou Word.',
    badge: 'CV',
    category: 'trabalho',
    keywords: ['gerador de currículo', 'criar currículo grátis', 'modelo de currículo', 'currículo primeiro emprego', 'fazer currículo online'],
    intro:
      'Crie um currículo bonito e bem escrito direto no navegador. Escolha entre vários modelos, preencha seguindo as dicas de cada campo, veja a prévia ao vivo e baixe em PDF (visual) ou Word (melhor para sistemas de triagem). Ideal para o primeiro emprego: o exemplo já vem preenchido para você entender o que colocar. Tudo acontece no seu dispositivo, sem cadastro e sem enviar seus dados.',
    steps: [
      'Na aba Conteúdo, troque os dados do exemplo pelos seus, seguindo a dica de cada campo.',
      'Na aba Modelo e cores, escolha o visual e a cor de destaque.',
      'Use a aba Melhorar com IA para gerar o resumo, descrever experiências e simular entrevistas.',
      'Acompanhe a prévia ao vivo ao lado.',
      'Clique em Baixar PDF para a versão visual ou Baixar Word para enviar em processos com triagem automática.',
    ],
    about: [
      'Um bom currículo abre portas, principalmente para quem está começando. Esta ferramenta foi feita para ser didática: cada campo traz uma explicação do que escrever e uma recomendação, e o exemplo vem preenchido em nível de entrada, com projetos, cursos e experiências que qualquer pessoa pode adaptar. Quem ainda não teve emprego formal aprende a valorizar projetos pessoais, estágios, trabalho voluntário e atividades do curso.',
      'Você escolhe entre modelos clássicos (os mais lidos por sistemas automáticos de triagem, os ATS) e modelos modernos com barra lateral e foto, muda a cor de destaque e vê o resultado na hora. O download em Word gera um arquivo em uma coluna, o formato que as plataformas de vagas leem melhor; o PDF mantém o visual escolhido para enviar direto a pessoas.',
      'Os atalhos de IA montam prompts prontos com os seus dados para você usar no ChatGPT, Claude ou Gemini: escrever o resumo, melhorar as descrições com verbos de ação, adaptar o currículo a uma vaga e até treinar entrevista. A IA ajuda a escrever melhor o que é seu — nunca invente experiências, e sempre revise o resultado.',
    ],
    faq: [
      ['É grátis mesmo? Precisa de cadastro?', 'É grátis e sem cadastro. Tudo roda no seu navegador e nada é enviado para servidores.'],
      ['Qual formato enviar, PDF ou Word?', 'Para vagas em plataformas com triagem automática (ATS), prefira o Word no modelo Clássico, que é lido mais facilmente. Para enviar direto a uma pessoa por e-mail ou WhatsApp, o PDF mantém o visual.'],
      ['Não tenho experiência. O que coloco?', 'Use projetos pessoais, trabalhos do curso, estágios, voluntariado e freelas. A ferramenta traz dicas em cada campo mostrando como descrever isso com valor.'],
      ['Meus dados ficam guardados?', 'Ficam só no seu navegador, para você não perder o que digitou. Você pode salvar um arquivo JSON para continuar depois em outro dispositivo.'],
      ['Preciso pagar pela IA?', 'A ferramenta só monta o texto do prompt. Você usa no assistente de sua preferência (ChatGPT, Claude ou Gemini), nas condições gratuitas ou pagas de cada um.'],
    ],
    privacy: 'Seu currículo é montado e salvo apenas no seu navegador. Nenhum dado, foto ou arquivo é enviado para servidores.',
  },
  {
    slug: 'buscar-filmes-e-series',
    name: 'Buscar filmes e séries',
    title: 'Buscar Filmes e Séries: Onde Assistir no Streaming',
    description:
      'Busque e descubra filmes e séries. Filtre por gênero, década e nota, veja o elenco e as recomendações e descubra onde assistir em cada streaming no Brasil.',
    short: 'Pesquise filmes e séries com filtros, recomendações e onde assistir.',
    badge: '🎬',
    category: 'cultura',
    keywords: ['buscar filmes', 'onde assistir', 'buscar séries', 'recomendação de filmes', 'filmes por streaming', 'o que assistir'],
    intro:
      'Pesquise filmes e séries num só lugar. Vá do simples ao avançado: busque pelo nome ou descubra títulos por gênero, década, nota mínima e, principalmente, por onde assistir (Netflix, Prime Video, Max, Disney+ e outros serviços no Brasil). Veja sinopse, elenco, trailer e recomendações parecidas. Os dados vêm da TMDB.',
    steps: [
      'Escolha a aba Filmes ou Séries.',
      'Busque pelo nome ou use os filtros para descobrir títulos.',
      'Em “Onde assistir”, selecione os serviços de streaming que você tem.',
      'Clique em um resultado para ver sinopse, elenco, trailer e onde assistir.',
      'Use as recomendações “Você também pode gostar” para continuar explorando.',
    ],
    about: [
      'Este buscador reúne filmes e séries com uma busca que vai além do básico. Além de pesquisar pelo nome, você descobre títulos combinando filtros como gênero, década, nota mínima e ordenação, o que ajuda a responder pedidos específicos, como “séries de comédia dos anos 2000 bem avaliadas”.',
      'O diferencial é o “onde assistir”: escolha os serviços de streaming que você assina e veja o que está disponível neles, ou abra um título para conferir em quais plataformas ele está para assinar, alugar ou comprar no Brasil. As informações de disponibilidade são da TMDB em parceria com o JustWatch e mudam conforme os catálogos.',
      'Cada filme ou série traz sinopse, nota, elenco, trailer e recomendações de títulos parecidos. É uma forma rápida de decidir o que assistir em seguida.',
    ],
    faq: [
      ['De onde vêm as informações?', 'Os dados de filmes e séries vêm da TMDB (The Movie Database), com a disponibilidade de streaming do JustWatch.'],
      ['O “onde assistir” é confiável?', 'Mostra as plataformas registradas para o Brasil, mas catálogos mudam com frequência. Confira no serviço antes de assinar.'],
      ['Posso buscar por streaming específico?', 'Sim. Use “Onde assistir” e selecione um ou mais serviços para ver o que está disponível neles.'],
      ['Dá para filtrar por gênero e época?', 'Sim. Combine gênero, década, nota mínima e ordenação para descobrir títulos sob medida.'],
      ['É grátis?', 'Sim, a ferramenta é grátis e sem cadastro.'],
    ],
    privacy: 'As buscas passam por um servidor próprio que apenas repassa a consulta à TMDB. Não guardamos suas buscas.',
  },
  {
    slug: 'buscar-eventos',
    name: 'Buscar eventos',
    title: 'Buscar Eventos e Ingressos: Shows, Festas e Jogos por Cidade',
    description:
      'Encontre shows, festas, peças, jogos, cursos e eventos por cidade e tipo. Abra a busca já preenchida na Sympla, no Eventbrite, no Google e no Ticketmaster, com link para comprar o ingresso.',
    short: 'Procure eventos por cidade e tipo direto na Sympla, Eventbrite, Google e Ticketmaster.',
    badge: '🎫',
    category: 'eventos',
    keywords: ['buscar eventos', 'shows perto de mim', 'comprar ingresso', 'eventos na minha cidade', 'agenda de shows', 'eventos hoje'],
    intro:
      'Procure eventos por cidade e tipo (shows, esportes, teatro, infantil, festas, cursos) e abra a busca já preenchida nas maiores plataformas: Sympla, Eventbrite, Google e Ticketmaster. É grátis, não precisa de cadastro e o ingresso é comprado na própria plataforma.',
    steps: [
      'Digite o que procura (ex.: um artista, time, peça ou curso) e a cidade.',
      'Escolha o tipo de evento, se quiser.',
      'Clique na plataforma onde quer buscar (Sympla costuma ter mais eventos do Brasil).',
      'A busca abre já preenchida; clique no evento para comprar o ingresso lá.',
    ],
    about: [
      'Este buscador junta num só lugar os atalhos para as maiores plataformas de eventos do Brasil e do mundo. Você preenche o que procura e a cidade, e cada botão abre aquela plataforma com a busca já montada.',
      'Por que atalhos e não uma lista única? As plataformas brasileiras (Sympla, Eventbrite) não oferecem uma busca pública por API, então a forma mais honesta e completa de achar eventos — principalmente no Brasil — é ir direto na fonte, com a busca pronta. A Sympla costuma ter a maior cobertura nacional.',
      'É grátis e sem cadastro: nada do que você digita é enviado ou guardado; os botões só montam o link da busca.',
    ],
    faq: [
      ['Precisa de cadastro ou pagar?', 'Não. A ferramenta é grátis e não pede cadastro. O ingresso é comprado na plataforma do evento.'],
      ['Por que abre em outro site?', 'Porque Sympla e Eventbrite não permitem buscar o catálogo por API. Então abrimos a busca já preenchida direto nelas, que é onde os eventos estão.'],
      ['Qual plataforma tem mais eventos do Brasil?', 'A Sympla costuma ter a maior cobertura nacional de shows, festas e cursos.'],
      ['Vocês guardam minhas buscas?', 'Não. Os botões apenas montam o link da busca no seu navegador; nada é enviado para um servidor nosso.'],
    ],
    privacy: 'Nada do que você digita é enviado ou guardado. Os botões apenas montam o link da busca e abrem a plataforma escolhida (sites de terceiros).',
  },
  {
    slug: 'gerador-de-convite',
    name: 'Gerador de convite',
    title: 'Gerador de Convite Grátis: Aniversário, Casamento e Festa',
    description:
      'Crie convites grátis de aniversário, casamento, chá e festas. Monte, baixe a imagem e compartilhe por um link que já abre o convite pronto, sem cadastro.',
    short: 'Monte convites de festa e compartilhe por link ou imagem, sem cadastro.',
    badge: '🎉',
    category: 'geradores',
    keywords: ['gerador de convite', 'convite de aniversário', 'convite de casamento', 'convite online grátis', 'convite digital', 'criar convite'],
    intro:
      'Crie convites digitais grátis para aniversário, casamento, chá de bebê, chá de panela, formatura, batizado e qualquer festa. Escolha o tipo e o tema, preencha os dados e veja a prévia na hora. Compartilhe por um link que já abre o convite montado (os dados ficam no próprio link, sem precisar de cadastro ou servidor) ou baixe a imagem para enviar no WhatsApp.',
    steps: [
      'Escolha o tipo de convite e um tema de cores.',
      'Preencha título, data, horário, local e a mensagem.',
      'Veja a prévia atualizando ao lado.',
      'Opcional: coloque um telefone para o botão “Confirmar presença” pelo WhatsApp.',
      'Clique em “Copiar link” para compartilhar, ou “Baixar imagem” para salvar.',
    ],
    about: [
      'Este gerador cria convites bonitos e simples para qualquer comemoração, direto no navegador. Você escolhe entre vários tipos (aniversário, infantil, casamento, bodas, chá de bebê, chá de panela, chá revelação, formatura, batizado e festa em geral) e vários temas de cores, e o convite é montado na hora.',
      'O diferencial é o compartilhamento: em vez de precisar de um site com login, os dados do convite ficam guardados dentro do próprio link. Quando você copia o link e manda para alguém, a pessoa abre e vê o convite completo, com botões para confirmar presença no WhatsApp e ver como chegar no mapa. Nada é salvo em servidor.',
      'Dá para baixar o convite como imagem (PNG) para postar nos stories ou enviar em grupos. Tudo é grátis, sem marca d’água e sem cadastro.',
    ],
    faq: [
      ['Como funciona o compartilhamento por link?', 'Os dados do convite são codificados dentro do próprio endereço (a parte depois de “?c=”). Quem abre o link vê o convite montado, sem precisar de conta nem de servidor.'],
      ['Preciso pagar ou me cadastrar?', 'Não. É grátis, sem cadastro e sem marca d’água.'],
      ['Os convidados conseguem confirmar presença?', 'Sim, se você preencher um telefone no campo de confirmação. O convite ganha um botão que abre o WhatsApp já com a confirmação.'],
      ['Posso editar o convite depois?', 'Sim. Enquanto estiver no mesmo navegador, seus dados ficam salvos. Para mudar um convite já enviado, edite aqui e compartilhe o novo link.'],
      ['O link ficou muito grande. É normal?', 'Pode acontecer com textos longos, porque tudo vai dentro do link. Encurte a mensagem ou use um encurtador de links se precisar.'],
    ],
    privacy: 'O convite é montado só no seu navegador e os dados ficam dentro do link que você gera. Nada é enviado nem guardado em servidores.',
  },
  {
    slug: 'medir-objeto-na-foto',
    name: 'Medir objeto na foto',
    title: 'Medir Objeto na Foto com uma Moeda de Referência',
    description:
      'Descubra o tamanho de um objeto pela foto usando uma referência de tamanho conhecido, como uma moeda, cartão ou folha A4. Grátis e no navegador.',
    short: 'Meça o tamanho de um objeto na foto usando uma moeda ou cartão como referência.',
    badge: '📏',
    category: 'dia',
    keywords: ['medir objeto na foto', 'medir pela foto', 'tamanho pela moeda', 'régua pela câmera', 'medir sem régua'],
    intro:
      'Descubra o tamanho de qualquer objeto usando uma foto, sem régua. Coloque ao lado do objeto algo de tamanho conhecido — uma moeda, um cartão de banco ou uma folha A4 —, marque essa referência e depois arraste sobre o objeto para ver a medida em centímetros, milímetros ou polegadas. Tudo acontece no seu navegador.',
    steps: [
      'Fotografe o objeto de frente, com a referência (moeda, cartão ou A4) do lado, no mesmo plano.',
      'Envie a foto e escolha qual referência você usou.',
      'Arraste sobre a referência para marcar o tamanho conhecido.',
      'Arraste sobre o objeto para ver o tamanho; repita para medir outras partes.',
      'Troque a unidade (cm, mm ou polegadas) quando quiser.',
    ],
    about: [
      'Esta ferramenta mede objetos por comparação: sabendo o tamanho real de uma referência que aparece na foto, ela calcula o tamanho do objeto pela proporção de pixels. É útil para saber o tamanho de uma peça, uma ferramenta, uma joia, um machucado, um móvel pequeno ou qualquer coisa quando você não tem uma régua à mão.',
      'Use referências comuns e precisas: a moeda de R$ 1,00 tem 27 mm de diâmetro, um cartão de banco tem 85,6 mm no lado maior e uma folha A4 tem 297 mm × 210 mm. Quanto maior e mais nítida a referência na foto, melhor a precisão.',
      'Para um resultado bom, fotografe de frente (a câmera paralela ao objeto) e mantenha a referência no mesmo plano do que você quer medir. Fotos tiradas em ângulo distorcem as proporções e erram a medida. Nada é enviado para servidores: a imagem fica só no seu aparelho.',
    ],
    faq: [
      ['Preciso de uma régua?', 'Não. Basta colocar na foto algo de tamanho conhecido, como uma moeda ou um cartão, para servir de referência.'],
      ['Qual referência dá o melhor resultado?', 'Quanto maior e mais nítida, melhor. Um cartão de banco ou uma folha A4 costumam dar mais precisão que uma moeda pequena.'],
      ['Por que a medida às vezes erra?', 'Quase sempre por causa do ângulo. A câmera precisa estar de frente e a referência no mesmo plano do objeto; fotos inclinadas distorcem.'],
      ['Minha foto é enviada para algum lugar?', 'Não. Tudo é processado no seu navegador e nada é enviado para servidores.'],
      ['Funciona no celular?', 'Sim. Dá para tirar a foto na hora e arrastar o dedo para marcar a referência e medir.'],
    ],
    privacy: 'A foto é processada só no seu navegador. Nenhuma imagem é enviada para servidores.',
  },
  {
    slug: 'restaurantes-perto-de-mim',
    name: 'Restaurantes perto de mim',
    title: 'Restaurantes Perto de Mim: Comida por Região',
    description:
      'Ache restaurantes, lanchonetes, cafés, bares e padarias perto de você ou de uma região, filtrando por tipo de comida. Grátis, com mapa aberto.',
    short: 'Ache restaurantes e lugares para comer perto de você, por tipo de comida.',
    badge: '🍽️',
    category: 'comer',
    keywords: ['restaurantes perto de mim', 'onde comer perto', 'comida por região', 'lanchonete perto', 'restaurante por tipo de comida'],
    intro:
      'Ache rápido onde comer: escolha o tipo (restaurante, lanche, pizza, japonesa, churrascaria, café, bar, padaria, sorveteria e mais) e o mapa do Google aparece aqui na página com os lugares, perto da sua localização ou na cidade/bairro que você digitar. Para rota e detalhes, abra no app do Google Maps com um toque.',
    steps: [
      'Toque em “Usar minha localização” ou digite a cidade/bairro.',
      'Escolha o tipo de comida nos botões.',
      'O mapa aparece aqui na página, com os lugares marcados.',
      'Toque em “Abrir no Google Maps” para ver nota, fotos, horário e traçar a rota.',
      'Precisa de algo específico? Use o campo “Procurar outra coisa”.',
    ],
    about: [
      'Em vez de depender de uma base limitada, esta ferramenta monta a busca certa e abre no Google Maps, que tem o catálogo mais completo de lugares para comer, com avaliações, fotos e horários atualizados. Você escolhe o tipo de comida e a região, e já cai na lista pronta no mapa.',
      'Dá para usar a sua localização (para ver o que está perto) ou digitar uma cidade/bairro para pesquisar em outro lugar — útil para planejar uma viagem ou um passeio. Há atalhos para as buscas mais comuns (pizza, hambúrguer, marmita, self-service, açaí, padaria…) e um campo livre para procurar qualquer coisa.',
      'É grátis, sem cadastro e não guarda nada. Sua localização, se você permitir, é usada apenas no seu navegador para centralizar a busca no mapa.',
    ],
    faq: [
      ['Como funciona?', 'A ferramenta monta a busca do Google Maps com o tipo de comida e a sua região e mostra o mapa aqui na página. Para rota e detalhes completos, um botão abre o app do Google Maps.'],
      ['Preciso pagar ou me cadastrar?', 'Não. É grátis e sem cadastro.'],
      ['Mostra avaliações e fotos?', 'Sim, porque a busca abre no Google Maps, que tem nota, fotos, horários e rota de cada lugar.'],
      ['Minha localização é enviada para algum servidor?', 'Não. Ela é usada só no seu navegador para centralizar a busca no mapa.'],
      ['Posso procurar em outra cidade?', 'Sim. Digite a cidade ou o bairro no campo indicado antes de escolher o tipo de comida.'],
    ],
    privacy: 'A ferramenta apenas abre a busca no Google Maps. Sua localização, se permitida, é usada só no seu navegador para centralizar a busca; nada é enviado nem guardado.',
  },
  {
    slug: 'prompt-certo-foto-ia',
    name: 'Prompt Certo: pedido de IA para sua foto',
    title: 'Prompt para Foto com IA: Monte e Copie Grátis',
    description:
      'Monte um prompt pronto para foto com IA: anos 80, foto profissional, restaurar, caricatura e mais, com a trava para não mudar seu rosto. Copie e cole.',
    short: 'Escolha o objetivo, ajuste as opções e copie um prompt que não muda o seu rosto.',
    badge: 'IA',
    category: 'geradores',
    keywords: ['prompt para foto com ia', 'prompt foto anos 80', 'prompt foto profissional ia', 'prompt restaurar foto antiga', 'prompt caricatura ia', 'prompt sem mudar o rosto', 'trend de foto com ia', 'prompt chatgpt foto', 'prompt gemini foto'],
    intro:
      'Quer entrar na trend da foto com IA sem a pessoa da imagem virar outra? Escolha o que quer fazer, ajuste estilo, roupa, fundo e cores, e copie um prompt pronto em português ou inglês, já com a trava que pede para a IA manter o seu rosto.',
    steps: [
      'Escolha o objetivo: foto anos 80, foto profissional, restaurar foto antiga, caricatura, foto em família, transformar em desenho ou decorar ambiente.',
      'Ajuste as opções de cada objetivo. Todas já vêm com um valor padrão que funciona.',
      'Se quiser, escreva um detalhe extra de até 200 caracteres e escolha o idioma do prompt.',
      'Clique em Copiar prompt, envie a sua foto na IA de imagem que você usa e cole o texto.',
    ],
    about: [
      'O erro mais comum nas trends de foto com IA é o rosto sair diferente: a IA “melhora” os traços, muda a idade ou o formato do nariz e a pessoa deixa de se reconhecer. Por isso todo prompt montado aqui termina com uma trava de identidade, que pede para manter o rosto, os traços, a expressão, o tom de pele e a idade aparente de quem está na foto enviada. Em decorar ambiente, a trava muda de alvo e pede para manter a estrutura do cômodo: layout, paredes, janelas, portas, piso e teto.',
      'Cada objetivo tem de 2 a 4 opções com um padrão escolhido para dar certo de primeira, e o texto é escrito como um pedido completo: o que fazer, com que estilo, roupa, fundo e cores, e o que não mexer. Na restauração, por exemplo, o prompt proíbe a IA de inventar detalhes; na foto em família, pede para não acrescentar nem tirar ninguém. O prompt em inglês é útil porque algumas IAs seguem melhor instruções nesse idioma.',
      'O site só monta o texto. A foto é enviada direto na IA que você escolher (ChatGPT, Gemini ou outra que aceite imagem), e o resultado depende dela: se não ficar bom, peça de novo ou troque uma opção. Use fotos suas ou de quem autorizou.',
    ],
    faq: [
      ['Em qual IA eu colo o prompt?', 'Em qualquer IA de imagem que aceite enviar uma foto e escrever um pedido, como o ChatGPT e o Gemini. Envie a foto primeiro e depois cole o prompt na mesma mensagem.'],
      ['Por que a IA mudou o meu rosto mesmo com a trava?', 'A trava aumenta muito a chance de manter a pessoa, mas cada IA tem limites. Use uma foto nítida, de frente e com boa luz, e, se o rosto mudar, peça de novo dizendo “mantenha o rosto exatamente como na foto”.'],
      ['Prompt em português ou em inglês?', 'As IAs mais conhecidas entendem bem os dois. Comece em português; se a IA ignorar algum detalhe, troque o idioma do prompt para inglês e tente de novo.'],
      ['Para que serve o detalhe extra?', 'Para pedir o que as opções não cobrem, como “camisa azul” ou “com óculos de grau”. São até 200 caracteres, e quebras de linha viram espaço para o prompt ficar limpo.'],
      ['A minha foto passa por este site?', 'Não. Aqui você só monta e copia o texto. A foto vai direto da sua galeria para a IA que você escolher.'],
      ['Dá para usar foto de outra pessoa?', 'Só com autorização. Transformar a foto de alguém sem permissão pode ferir o direito de imagem, e muitas IAs recusam pedidos com pessoas famosas.'],
    ],
    privacy: 'O prompt é montado no seu navegador e copiado direto para a sua área de transferência. Nenhuma foto é enviada nem gerada por este site, e nada do que você escolhe ou escreve sai do aparelho.',
  },
  {
    slug: 'calculadora-de-odds-poker',
    name: 'Calculadora de odds de poker',
    title: "Calculadora de Odds de Poker (Texas Hold'em): chance de vencer, outs e se vale pagar",
    description:
      "Calculadora de odds de Texas Hold'em grátis: clique nas suas cartas e nas da mesa, informe quantos jogadores estão na mão e quem correu, e veja a chance de vencer, os outs, as pot odds e se vale continuar. Para estudar poker.",
    short: 'Clique nas cartas e veja a chance de vencer, os outs e se vale continuar na mão.',
    badge: 'A♠',
    category: 'geradores',
    keywords: ['calculadora de odds poker', 'calculadora de poker', 'probabilidade poker', 'chance de ganhar no poker', 'outs poker', 'pot odds', 'equity poker', 'texas holdem calculadora'],
    intro:
      "Estude poker com a matemática certa: escolha as suas 2 cartas e as da mesa, marque quantos jogadores estão na mesa e quem correu, e veja na hora a sua chance de levar o pote, os outs e a sugestão de pagar, aumentar ou correr.",
    steps: [
      'Toque nas suas 2 cartas no baralho e depois nas cartas da mesa (flop, turn e river).',
      'Ajuste quantos jogadores estão na mesa e toque em quem correu.',
      'Se quiser, informe o pote e quanto falta pagar para ver as pot odds.',
      'Veja a chance de vencer, os outs destacados em verde e a sugestão para a jogada.',
    ],
    about: [
      'A chance de vencer (equity) é calculada simulando dezenas de milhares de mãos: as cartas que faltam saem ao acaso e as suas cartas são comparadas com as dos adversários que continuam. Os resultados batem com as tabelas clássicas, como o par de ases vencendo cerca de 85% contra uma mão qualquer.',
      'Quem continua numa mão costuma ter cartas melhores que a média. Por isso dá para dizer que os adversários só jogam mãos razoáveis, boas ou fortes. A sugestão compara a sua chance com o preço da aposta (pot odds): se pagar custa 20 para disputar 120, você precisa vencer mais de 1 em cada 6 vezes.',
    ],
    faq: [
      ['O que são outs?', 'São as cartas que ainda podem sair e melhoram a sua mão. Com 9 outs no flop, a regra rápida diz que você tem cerca de 36% de chance de acertar até o river (outs × 4).'],
      ['O que são pot odds?', 'É a comparação entre o que você paga e o que pode ganhar. Pagar 20 num pote de 100 exige vencer pelo menos 20 / 120 = 17% das vezes para ter lucro a longo prazo.'],
      ['A calculadora acerta sempre?', 'A matemática sim, mas o poker tem informação escondida: posição, blefe e o estilo de cada jogador. Use a sugestão como base de estudo, não como regra cega.'],
      ['Posso usar durante um jogo online?', 'A maioria das salas de poker online proíbe ferramentas de ajuda em tempo real. Use para estudar mãos depois do jogo ou em partidas entre amigos.'],
    ],
  },
  {
    slug: 'cronometro-de-poker',
    name: 'Cronômetro de poker',
    title: 'Cronômetro de Poker: Relógio e Caixa de Torneio e Cash',
    description:
      'Relógio de blinds para torneio e cash (temas, logo, HTML offline) e caixa da noite: jogadores, fichas, rebuy, add-on, consumo, entradas e saídas, com gráficos.',
    short: 'Relógio de blinds + caixa da noite: rebuy, consumo, entradas e saídas, com gráficos. Tudo local.',
    badge: '♠️',
    category: 'geradores',
    keywords: ['cronômetro de poker', 'relógio de torneio de poker', 'timer de blinds', 'caixa de poker', 'controle de rebuy', 'gestão de torneio de poker'],
    intro:
      'Duas ferramentas em uma. No Relógio, crie um cronômetro profissional para o seu poker caseiro: torneio com níveis de blinds que sobem, antes e pausas, ou cash game com o tempo de sessão, com temas, sua logo e um HTML que roda offline. Na Mesa & Caixa, controle a noite: jogadores, fichas, buy-in, rebuy, add-on, consumo por pessoa, entradas e saídas do caixa e gráficos — tudo salvo no navegador e com download dos dados. Os jogadores ativos e a premiação acumulada aparecem automaticamente no relógio.',
    steps: [
      'Dê um nome, escolha o modo (torneio ou cash) e um tema.',
      'Opcional: envie a sua logo.',
      'No torneio, use “Gerar estrutura” (blind inicial, minutos, nº de níveis, aumento e pausas) e ajuste os níveis na tabela.',
      'Veja a prévia ao lado funcionando de verdade.',
      'Clique em “Baixar HTML” para salvar e rodar offline, ou “Abrir em nova aba” para usar em tela cheia.',
    ],
    about: [
      'O cronômetro serve para controlar o tempo de cada nível de blinds num torneio: quando o tempo acaba, ele passa para o próximo nível, avisa com um som e já mostra os próximos blinds. Você monta a estrutura em segundos com o gerador (blind inicial, duração, quantos níveis, de quanto sobem e a cada quantos níveis entra uma pausa) e refina o que quiser na tabela, inclusive adicionando antes e intervalos.',
      'No modo cash game, ele vira um relógio de sessão, com o tempo decorrido e um aviso opcional a cada X minutos (útil para cobrança por tempo de mesa). Dá para escolher o visual entre vários temas, como roxo e preto com texto branco, dourado, claro ou minimalista, e incluir a sua logo no topo.',
      'O melhor: a ferramenta gera um arquivo HTML único, com tudo embutido (estrutura, tema e logo). Você baixa esse arquivo e ele roda sozinho no navegador, sem internet — ideal para deixar numa TV ou notebook na mesa. Durante o jogo funcionam o teclado (espaço para pausar, setas para trocar de nível, F para tela cheia) e os botões na tela.',
    ],
    faq: [
      ['Funciona sem internet?', 'Sim. Depois de baixar o HTML, ele roda offline em qualquer navegador, inclusive numa smart TV com navegador ou num notebook na mesa.'],
      ['Posso usar a minha logo?', 'Pode. Envie a imagem e ela aparece no topo do relógio e fica embutida no arquivo baixado. Também dá para deixar sem logo.'],
      ['Dá para mudar as cores?', 'Sim, há vários temas (roxo e preto, dourado, verde, azul, vermelho, claro e preto minimalista).'],
      ['Serve para cash game?', 'Serve. No modo cash, ele mostra o tempo de sessão e pode avisar a cada X minutos para a cobrança por tempo.'],
      ['Como controlo durante o jogo?', 'Pelo teclado (espaço pausa, setas trocam de nível, F coloca em tela cheia) ou pelos botões na tela. Dá para somar ou tirar 1 minuto do nível atual.'],
      ['A aba Mesa & Caixa controla o quê?', 'Jogadores (com buy-in, rebuy e add-on), fichas em jogo e stack médio, consumo por pessoa, premiação e caixa da casa, entradas e saídas, com gráficos da noite.'],
      ['Esses dados somem se eu fechar?', 'Não. Tudo fica salvo neste navegador, por noite, e você pode baixar em JSON ou CSV. Em “Nova noite”, a atual vai para o histórico.'],
    ],
    privacy: 'Tudo é montado e salvo no seu navegador. A logo e a configuração ficam dentro do HTML do relógio que você baixa, e os dados da mesa ficam no armazenamento local do navegador; nada é enviado para servidores.',
  },
  {
    slug: 'tarefas-do-dia',
    name: 'Tarefas do dia',
    title: 'Lista de Tarefas do Dia e Rotina Grátis',
    description:
      'Organize suas tarefas do dia e sua rotina diária, com progresso e sequência (streak). Salva no navegador, sem cadastro e sem perder nada.',
    short: 'Controle as tarefas do dia e a rotina que se repete, com progresso e streak.',
    badge: '✅',
    category: 'dia',
    keywords: ['lista de tarefas', 'tarefas do dia', 'to-do list grátis', 'controle de rotina', 'checklist diário', 'hábitos diários'],
    intro:
      'Organize o que precisa fazer hoje em um só lugar: tarefas de rotina (que se repetem todo dia, com contagem de dias seguidos) e tarefas avulsas para datas específicas. Marque como concluídas, acompanhe o progresso do dia e navegue entre os dias. Tudo fica salvo no seu navegador, sem cadastro, e não se perde.',
    steps: [
      'Adicione tarefas de rotina (ex.: treinar, estudar, beber água) — elas aparecem todo dia.',
      'Adicione tarefas avulsas que valem só para o dia escolhido.',
      'Marque as concluídas e veja a barra de progresso.',
      'Use as setas para ver outros dias; a sequência (🔥) conta os dias seguidos.',
    ],
    about: [
      'Esta lista separa o que é rotina do que é pontual. As tarefas de rotina se repetem automaticamente todos os dias e guardam uma sequência (streak): quanto mais dias seguidos você conclui, maior o número do fogo — um empurrãozinho para manter o hábito. As tarefas avulsas ficam presas ao dia em que você as criou, úteis para compromissos e recados daquele dia.',
      'Você navega entre os dias para planejar o amanhã ou conferir o que fez ontem, e a barra de progresso mostra quanto do dia já foi concluído. É simples de propósito: abrir e usar, sem configuração.',
      'Tudo é salvo apenas no seu navegador (armazenamento local), sem cadastro e sem enviar nada para servidores. Como fica no dispositivo, trocar de navegador ou limpar os dados recomeça a lista.',
    ],
    faq: [
      ['Preciso criar conta?', 'Não. É grátis, sem cadastro, e salva automaticamente no seu navegador.'],
      ['Qual a diferença entre rotina e tarefa avulsa?', 'A rotina se repete todos os dias (com sequência de dias seguidos). A avulsa vale só para o dia em que foi criada.'],
      ['Como funciona a sequência (🔥)?', 'Conta quantos dias seguidos, até o dia que você está vendo, aquela tarefa de rotina foi concluída.'],
      ['Meus dados ficam salvos?', 'Ficam no seu navegador. Não saem do aparelho; por isso, limpar os dados do navegador ou trocar de dispositivo recomeça a lista.'],
      ['Funciona no celular?', 'Sim, funciona no navegador do celular e do computador.'],
    ],
    privacy: 'Suas tarefas ficam salvas apenas no seu navegador (armazenamento local). Nada é enviado para servidores.',
  },
  {
    slug: 'controle-financeiro-mensal',
    name: 'Controle financeiro mensal',
    title: 'Controle Financeiro Mensal Grátis: Gastos e Orçamento',
    description:
      'Organize receitas e despesas do mês, marque as fixas, veja saldo, gasto por categoria com orçamento e a projeção do mês. Salva no navegador, sem cadastro.',
    short: 'Lance receitas e despesas do mês, com fixas, orçamento por categoria e projeção de gastos.',
    badge: '💰',
    category: 'trabalho',
    keywords: ['controle financeiro', 'organizar finanças', 'controle de gastos mensal', 'orçamento doméstico', 'planilha de gastos grátis'],
    intro:
      'Organize o seu dinheiro do mês em um só lugar: lance receitas e despesas, marque as que são fixas (que se repetem todo mês), veja o saldo na hora, o gasto por categoria com orçamento e uma projeção de quanto o mês deve fechar pelo ritmo atual de gastos. Navegue entre os meses e acompanhe a evolução. Tudo fica salvo no seu navegador, sem cadastro.',
    steps: [
      'Escolha o mês e adicione receitas e despesas (descrição, categoria e valor).',
      'Marque como “fixo” o que se repete todo mês (aluguel, salário, assinaturas).',
      'Veja o saldo, o gasto por categoria e a projeção do mês.',
      'Opcional: defina um orçamento por categoria para receber o alerta de estouro.',
      'Baixe um backup em JSON ou o mês em CSV quando quiser.',
    ],
    about: [
      'Este controle separa o que é fixo do que é variável. As receitas e despesas marcadas como fixas se repetem automaticamente nos meses seguintes, então você cadastra uma vez (aluguel, internet, salário) e só lança o que muda. O resumo mostra receitas, despesas e saldo do mês na hora.',
      'A projeção ajuda a não se perder: com base no ritmo de gastos variáveis até hoje, mais as despesas fixas, ela estima quanto o mês deve fechar — um aviso antecipado se você estiver gastando rápido demais. O gasto por categoria, com orçamento opcional, mostra onde o dinheiro está indo e avisa quando uma categoria estoura o limite.',
      'Também dá para navegar pelos meses e ver a evolução das despesas dos últimos seis. Tudo é salvo apenas no seu navegador (armazenamento local), sem cadastro e sem enviar nada para servidores; você pode baixar um backup em JSON ou exportar o mês em CSV para abrir no Excel.',
    ],
    faq: [
      ['Precisa de conta ou internet?', 'Não. Funciona grátis no navegador e salva tudo localmente no seu aparelho.'],
      ['O que é um lançamento “fixo”?', 'É o que se repete todo mês, como aluguel, salário ou assinaturas. Você cadastra uma vez e ele aparece automaticamente nos próximos meses.'],
      ['Como funciona a projeção do mês?', 'Ela pega o ritmo dos seus gastos variáveis até o dia de hoje e soma às despesas fixas para estimar quanto o mês deve fechar.'],
      ['Dá para definir um limite de gastos?', 'Sim. Em “Definir orçamento” você coloca um valor por categoria e a barra avisa (fica vermelha) quando você estoura.'],
      ['Meus dados estão seguros?', 'Ficam só no seu navegador, não vão para servidores. Por isso, faça o backup em JSON para não perder ao limpar o navegador ou trocar de aparelho.'],
    ],
    privacy: 'Seus lançamentos ficam salvos apenas no seu navegador (armazenamento local). Nada é enviado para servidores; use o backup em JSON para guardar ou transferir.',
  },
  {
    slug: 'controle-de-caixa-mercado',
    name: 'Controle de caixa (PDV)',
    title: 'Controle de Caixa de Mercado Grátis (PDV Local)',
    description:
      'Frente de caixa (PDV) para mercado: produtos, vendas por forma de pagamento com troco, sangria, estoque, fechamento e relatórios. Local e exportável.',
    short: 'PDV de mercado: produtos, vendas, troco, estoque, sangria e fechamento de caixa. Tudo local.',
    badge: '🧾',
    category: 'trabalho',
    keywords: ['controle de caixa', 'pdv grátis', 'frente de caixa', 'caixa de mercado', 'sistema de vendas', 'fechamento de caixa'],
    intro:
      'Um controle de caixa (PDV) completo e grátis para mercadinho, bar, lanchonete ou feira, direto no navegador. Cadastre os produtos, abra o caixa com o fundo de troco, registre as vendas escolhendo a forma de pagamento (com cálculo de troco no dinheiro), faça sangria e suprimento, dê baixa no estoque automaticamente e feche o caixa com a conferência. Veja relatórios do dia e exporte tudo para planilha. Nada é enviado a servidores.',
    steps: [
      'Em Produtos, cadastre itens com preço e estoque (já vêm alguns de exemplo).',
      'Na aba Caixa, abra o caixa informando o fundo de troco.',
      'Clique nos produtos para montar a venda, escolha a forma de pagamento e finalize (o troco é calculado).',
      'Use sangria/suprimento para retiradas e reforços, e feche o caixa conferindo o dinheiro.',
      'Abra a “Tela do cliente” e arraste para um 2º monitor/TV virado ao cliente, mostrando os itens e o total ao vivo.',
      'Em Relatórios veja o faturamento, formas de pagamento e mais vendidos; exporte em CSV/JSON em Configurar.',
    ],
    about: [
      'A ferramenta segue os padrões de um controle de caixa de verdade: abertura com fundo de troco, vendas por forma de pagamento com troco, sangria (retirada) e suprimento (reforço), baixa de estoque e fechamento com conferência (dinheiro esperado x contado, mostrando a diferença). É pensada para ser clara: cada aba cuida de uma parte (Caixa, Produtos, Relatórios e Configurar).',
      'Dá para adaptar ao seu negócio: mude o nome da loja, as formas de pagamento (inclusive criar “Fiado” e outras), ligue ou desligue o controle de estoque e cadastre seus produtos com categoria e código. No caixa, além dos produtos, você lança itens avulsos e aplica desconto na venda.',
      'Tudo fica salvo no seu navegador, sem cadastro e sem mensalidade. Você pode exportar os produtos e as vendas em CSV (para abrir no Excel ou Google Planilhas) e baixar um backup completo em JSON para restaurar depois ou levar para outro computador.',
    ],
    faq: [
      ['Serve para qual tipo de negócio?', 'Mercadinho, bar, lanchonete, feira, bazar — qualquer venda no balcão. É um PDV simples e local.'],
      ['Preciso de leitor de código de barras?', 'Não é obrigatório. Você vende clicando nos produtos ou buscando pelo nome/código. Se tiver um leitor que funciona como teclado, dá para usar no campo de busca.'],
      ['Como funciona o fechamento de caixa?', 'Ao fechar, o sistema mostra o dinheiro esperado (fundo + vendas em dinheiro + suprimentos − sangrias), você informa o valor contado e ele calcula a diferença.'],
      ['Os dados ficam salvos?', 'Sim, no seu navegador. Faça o backup em JSON de vez em quando, porque limpar o navegador ou trocar de aparelho apaga os dados locais.'],
      ['Consigo usar minha planilha?', 'Você exporta produtos e vendas em CSV para abrir na sua planilha. A importação é pelo backup JSON gerado aqui.'],
      ['Tem a tela virada pro cliente?', 'Tem. O botão “Tela do cliente” abre uma janela que você joga em um segundo monitor ou TV: ela mostra os itens e o total ao vivo e, ao finalizar, exibe o troco e um agradecimento.'],
    ],
    privacy: 'Produtos, vendas e configurações ficam salvos apenas no seu navegador (armazenamento local). Nada é enviado para servidores; use o backup em JSON e os CSV para guardar ou transferir.',
  },
  {
    slug: 'como-funcionam-os-golpes',
    name: 'Como os golpes funcionam',
    title: 'Como os Golpes Funcionam: Exemplos de Phishing',
    description:
      'Veja exemplos falsos e educativos de golpes (login clonado, falsa promoção, prêmio e banco) e aprenda a identificar os sinais. Nada é coletado.',
    short: 'Exemplos falsos de golpes (phishing) que ensinam a reconhecer e se proteger. Seguro e educativo.',
    badge: '🛡️',
    category: 'golpes',
    keywords: ['como funcionam os golpes', 'exemplos de phishing', 'página falsa golpe', 'identificar golpe internet', 'golpe do pix', 'reconhecer phishing'],
    intro:
      'Aprenda a reconhecer golpes vendo como eles aparecem na prática. Esta ferramenta mostra exemplos falsos e educativos — login clonado de rede social, falsa promoção, prêmio no Pix, aviso de banco e o golpe do falso parente no WhatsApp — e, ao interagir, revela os sinais que entregam cada um e como se proteger. Tudo é fictício e seguro: as marcas são inventadas, nada é coletado e os campos não funcionam.',
    steps: [
      'Escolha um tipo de golpe na lista.',
      'Veja a tela falsa como ela apareceria na vida real (repare na URL e nos detalhes).',
      'Interaja como você faria (clicar, “entrar”) ou peça para mostrar os sinais.',
      'Leia os sinais que entregam o golpe e as dicas de proteção.',
      'Repita com os outros exemplos para treinar o olho.',
    ],
    about: [
      'Golpes na internet funcionam imitando algo em que você confia — a tela de login da sua rede social, uma promoção de uma loja conhecida, um aviso do banco — e criando pressa para você agir sem pensar. Esta ferramenta recria esse visual de forma segura, com marcas fictícias e um aviso permanente de que é falso, para você aprender a desconfiar nos momentos certos.',
      'Cada exemplo destaca os sinais clássicos: o endereço (URL) que não é o oficial, a pressa e as ameaças, o prêmio bom demais, o pedido de senha, código do aplicativo ou dados do cartão, e os pedidos de dinheiro urgentes por mensagem. Depois, mostra como se proteger em cada caso.',
      'É uma ferramenta de conscientização, não um ataque: os formulários não enviam nem guardam nada, não há logos nem domínios reais, e o objetivo é único — ajudar você e sua família a não cair em golpes. Nenhum dado seu é coletado.',
    ],
    faq: [
      ['Isso é um golpe de verdade?', 'Não. É uma simulação educativa. As marcas são inventadas, as páginas não são reais e nenhum dado é coletado ou enviado.'],
      ['Posso digitar meus dados para testar?', 'Não precisa e não deve. Os campos são inertes (não funcionam) de propósito. Nunca digite dados reais em páginas que chegam por link.'],
      ['Qual o sinal mais importante?', 'O endereço do site (a URL). Golpes usam endereços parecidos, mas diferentes do oficial. Na dúvida, não faça login por link: abra o app ou digite o site você mesmo.'],
      ['O banco pode me pedir a senha por link?', 'Não. Banco não pede senha, código do aplicativo (token) nem dados do cartão por link, SMS ou telefone.'],
      ['Como ensinar isso para um familiar?', 'Mostre cada exemplo com ele, deixe que “caia” no ambiente seguro e leia junto os sinais. Ver o golpe acontecer ensina mais que só avisar.'],
    ],
    privacy: 'É uma simulação educativa. Não há logos nem sites reais, os campos não funcionam e nada é coletado ou enviado para servidores.',
  },
  {
    slug: 'arvore-genealogica',
    name: 'Árvore da família',
    title: 'Árvore Genealógica Online Grátis e Interativa',
    description: 'Monte a árvore genealógica da sua família com parentescos, datas e histórias de cada pessoa e compartilhe por link com os parentes. Grátis e sem cadastro.',
    short: 'Monte a árvore da família com histórias de cada pessoa e mande o link para os parentes.',
    badge: '🌳',
    category: 'grupos',
    keywords: ['árvore genealógica', 'árvore genealógica online', 'árvore da família', 'genealogia', 'fazer árvore genealógica grátis'],
    intro: 'Monte a árvore da sua família tocando nas pessoas para acrescentar pai, mãe, cônjuge, filhos e irmãos. Cada pessoa tem datas e um espaço para histórias, receitas e lembranças. Compartilhe por link para os parentes verem e completarem.',
    steps: [
      'Toque numa pessoa (ou em “Começar por mim”) para abrir a ficha dela.',
      'Use os botões para acrescentar pai, mãe, cônjuge, filhos e irmãos.',
      'Escreva as datas e a história de cada um: de onde veio, o que fazia, um causo da família.',
      'Toque em Compartilhar e mande o link no grupo da família.',
    ],
    about: [
      'A árvore se organiza sozinha por gerações: avós em cima, pais no meio e filhos e netos embaixo, com os casais lado a lado e as linhas ligando cada filho aos pais. Dá para aproximar e afastar para ver famílias grandes.',
      'O mais valioso de uma árvore são as histórias. Por isso cada pessoa tem um campo para lembranças, apelidos, profissões e receitas — aquilo que se perde quando ninguém escreve.',
      'Para compartilhar, a árvore inteira vai compactada dentro do próprio link: nada fica guardado em servidor. Quem recebe pode copiar a árvore para o próprio celular, completar o que sabe e mandar o link de volta.',
    ],
    faq: [
      ['Precisa de cadastro?', 'Não. A árvore fica salva no seu navegador e o compartilhamento é feito por link.'],
      ['Os parentes conseguem editar?', 'Quem abre o link vê a árvore e pode tocar em “Copiar para mim e editar”. Depois é só gerar um novo link e mandar de volta.'],
      ['Dá para colocar fotos?', 'Nesta versão cada pessoa aparece com as iniciais coloridas. As fotos ficariam pesadas demais para caber no link.'],
      ['Tem limite de pessoas?', 'Não há limite fixo. Famílias com dezenas de pessoas funcionam bem; use o zoom para ver tudo.'],
    ],
    privacy: 'A árvore fica salva só no seu navegador. Ao compartilhar, os dados vão dentro do link e não passam por nenhum servidor.',
  },
  {
    slug: 'organizador-de-mesas',
    name: 'Organizador de mesas',
    title: 'Organizador de Mesas para Casamento e Festas Grátis',
    description: 'Distribua os convidados nas mesas do casamento ou da festa arrastando os nomes, com organização automática por grupo e link para cada convidado achar o seu lugar.',
    short: 'Arraste os convidados para as mesas do casamento ou da festa e compartilhe o mapa.',
    badge: '🪑',
    category: 'grupos',
    keywords: ['organizar mesas casamento', 'mapa de mesas', 'distribuição de convidados', 'planta de mesas festa', 'seating chart'],
    intro: 'Cole a lista de convidados, crie as mesas redondas ou compridas e arraste cada nome para o seu lugar. A organização automática mantém famílias e grupos juntos, e o link deixa cada convidado procurar o nome e ver a mesa.',
    steps: [
      'Cole os nomes dos convidados (um por linha) e escolha o grupo de cada um.',
      'Crie as mesas e ajuste quantos lugares cada uma tem.',
      'Arraste os nomes para as mesas (no celular, toque no nome e depois na mesa) ou use “Organizar automático”.',
      'Compartilhe o link: o convidado digita o nome e vê onde vai sentar.',
    ],
    about: [
      'Cada mesa mostra os lugares em volta, coloridos pelo grupo do convidado (família da noiva, do noivo, amigos, trabalho), então dá para ver de relance se os grupos ficaram juntos. Mesas cheias demais ficam marcadas em vermelho.',
      'A organização automática coloca quem ainda está sem lugar mantendo cada grupo na mesma mesa sempre que possível, e enchendo primeiro as mesas com mais espaço. Depois é só fazer os ajustes finos arrastando.',
      'O mapa pronto pode ser copiado como lista por mesa (para o cerimonial e o buffet) ou compartilhado por link para os convidados. O link carrega o mapa dentro dele, sem servidor.',
    ],
    faq: [
      ['Funciona no celular?', 'Sim. No celular, toque num nome para selecionar e depois toque na mesa.'],
      ['Como tiro alguém de uma mesa?', 'Toque no lugar ocupado na mesa ou arraste o nome de volta para “Sem mesa”.'],
      ['Precisa de cadastro?', 'Não. Tudo fica salvo no seu navegador.'],
      ['Se eu mudar o mapa, o link muda?', 'Sim: gere o link de novo depois das mudanças, porque o mapa vai dentro dele.'],
    ],
    privacy: 'A lista de convidados fica salva só no seu navegador. Ao compartilhar, o mapa vai dentro do link, sem servidor.',
  },
  {
    slug: 'decida-por-nos',
    name: 'Decida por Nós',
    title: 'Votação Online Grátis para Grupos (Sem Cadastro)',
    description: 'Crie uma votação para o grupo decidir viagem, restaurante, presente ou data. Todo mundo vota pelo link, sem cadastro, e o resultado aparece ao vivo.',
    short: 'Votação para o grupo decidir viagem, restaurante, presente ou data, com resultado ao vivo.',
    badge: '🗳️',
    category: 'grupos',
    keywords: ['votação online', 'enquete online grátis', 'criar votação', 'enquete para grupo', 'decidir em grupo'],
    intro: 'Chega de enquete perdida no grupo do WhatsApp. Escreva a pergunta e as opções, mande o link e cada pessoa vota uma vez, sem cadastro. O resultado aparece ao vivo, com o vencedor destacado e um resumo pronto para colar no grupo.',
    steps: [
      'Escreva a pergunta e as opções (ou comece de um modelo: viagem, restaurante, presente, data).',
      'Escolha se pode marcar mais de uma, se os votos são anônimos e se aceita sugestões.',
      'Mande o link no grupo. Cada pessoa vota pelo celular.',
      'Acompanhe ao vivo, encerre a votação e copie o resultado.',
    ],
    about: [
      'Cada pessoa vota uma vez por aparelho e pode trocar o voto enquanto a votação estiver aberta. Para não influenciar, o resultado só aparece para quem já votou.',
      'Você pode permitir que o grupo sugira novas opções, deixar os votos anônimos ou mostrar quem votou em quê, e marcar um prazo. Só quem criou a votação (o seu navegador guarda a chave) pode encerrar, mudar as regras ou apagar.',
      'Não há cadastro, e-mail ou anúncio dentro da votação. Os votos ficam guardados apenas para a votação funcionar.',
    ],
    faq: [
      ['Precisa de cadastro?', 'Não, nem para criar nem para votar.'],
      ['Dá para votar duas vezes?', 'Cada aparelho tem um voto. A pessoa pode trocar o voto, mas não somar.'],
      ['Como encerro a votação?', 'Abra a votação no mesmo navegador em que criou e toque em “Encerrar votação”.'],
      ['Quanto tempo fica no ar?', 'A votação fica disponível enquanto for usada; depois de um ano parada, é apagada.'],
    ],
    privacy: 'Os votos e nomes ficam guardados só para a votação funcionar. Não pedimos e-mail nem telefone.',
  },
  {
    slug: 'lista-de-experiencias',
    name: 'Lista de experiências',
    title: 'Lista de Desejos e Experiências para a Vida (Bucket List)',
    description: 'Crie a sua lista de experiências: lugares para conhecer, aventuras, coisas para aprender e metas do ano. Marque o que já viveu e compartilhe o progresso.',
    short: 'Lugares, aventuras e metas para viver: marque o que já fez e compartilhe o progresso.',
    badge: '✨',
    category: 'grupos',
    keywords: ['bucket list', 'lista de desejos', 'coisas para fazer antes de morrer', 'metas do ano', 'lista de experiências'],
    intro: 'Anote o que você quer viver: lugares, aventuras, coisas para aprender, metas do ano e momentos com quem você ama. Use as ideias prontas para começar, marque cada experiência vivida com a data e um comentário e compartilhe o seu progresso.',
    steps: [
      'Escolha uma categoria e escreva o que quer viver (ou toque nas ideias prontas).',
      'Quando realizar, marque, coloque a data e conte como foi.',
      'Acompanhe o anel de progresso e quantas você viveu neste ano.',
      'Compartilhe a lista: os amigos veem o progresso e podem criar a deles a partir da sua.',
    ],
    about: [
      'Uma lista escrita transforma “um dia eu faço” em plano. As experiências ficam separadas por tipo — lugares, aventuras, aprender, corpo e saúde, família e amigos, criar algo e metas do ano — e cada uma guarda quando e como foi vivida.',
      'As ideias prontas ajudam a começar sem travar diante da página em branco, e somem conforme você adiciona.',
      'Para compartilhar, a lista vai dentro do link, sem servidor. Quem recebe vê o seu progresso e pode copiar a lista (desmarcada) para começar a própria.',
    ],
    faq: [
      ['Precisa de cadastro?', 'Não. A lista fica salva no seu navegador.'],
      ['Os outros veem os meus comentários?', 'Só se você compartilhar o link. Quem copia a sua lista recebe os itens desmarcados, sem os comentários.'],
      ['Dá para usar como metas do ano?', 'Sim: use a categoria “Metas do ano” e acompanhe quantas foram cumpridas no ano.'],
    ],
    privacy: 'A lista fica salva só no seu navegador. Ao compartilhar, os dados vão dentro do link, sem servidor.',
  },
  {
    slug: 'lista-de-presentes',
    name: 'Lista de presentes',
    title: 'Lista de Presentes Online Grátis (Chá de Bebê, Casamento)',
    description: 'Crie a lista de presentes do chá de bebê, casamento, chá de casa nova ou aniversário. Os convidados reservam pelo link e ninguém dá presente repetido.',
    short: 'Lista de presentes para chá de bebê, casamento e aniversário, sem presente repetido.',
    badge: '🎁',
    category: 'grupos',
    keywords: ['lista de presentes', 'lista de presentes online', 'lista chá de bebê', 'lista de casamento grátis', 'lista chá de casa nova'],
    intro: 'Monte a lista com os presentes, valores aproximados e links das lojas, e mande o link para os convidados. Cada um escolhe o que vai dar e o item some para os outros: nada de três liquidificadores. Funciona para chá de bebê, casamento, casa nova, aniversário e Natal.',
    steps: [
      'Escolha a ocasião para começar com uma lista sugerida e ajuste os presentes.',
      'Coloque o valor aproximado, a quantidade e, se quiser, o link da loja.',
      'Mande o link: cada convidado escreve o nome e toca em “Vou dar este”.',
      'Acompanhe o que já foi escolhido (ou ligue o modo surpresa para não saber quem vai dar).',
    ],
    about: [
      'Itens com quantidade (como fraldas ou cotas da lua de mel) podem ser escolhidos por várias pessoas até completar. Se duas pessoas tentam o mesmo presente ao mesmo tempo, só a primeira fica com ele.',
      'Os convidados não veem quem escolheu o quê, só o que ainda está disponível. Quem organiza vê os nomes, a menos que ligue o modo surpresa.',
      'Não é uma loja: o dinheiro não passa pelo site. O convidado compra onde quiser (o link da loja é só uma sugestão) ou usa a chave Pix, se você colocar.',
    ],
    faq: [
      ['Os convidados precisam de cadastro?', 'Não. Basta abrir o link e escrever o nome.'],
      ['O site cobra alguma coisa?', 'Não. Nenhum dinheiro passa pelo site.'],
      ['Como edito a lista depois?', 'Abra o link no mesmo navegador em que criou: aparece “Editar lista”.'],
      ['O convidado pode desistir?', 'Sim, ele mesmo pode desmarcar e o presente volta a ficar disponível.'],
    ],
    privacy: 'A lista e os nomes de quem reservou ficam guardados só para a lista funcionar. Não pedimos e-mail nem telefone.',
  },
  {
    slug: 'divisao-de-tarefas',
    name: 'Divisão de tarefas',
    title: 'Divisão de Tarefas da Casa para Família e República',
    description: 'Divida as tarefas de casa, república ou família de forma justa, com responsáveis, frequência e pontos. Todos marcam pelo mesmo link e o placar mostra quem fez mais.',
    short: 'Divida as tarefas da casa de forma justa, com pontos e placar para família ou república.',
    badge: '🧹',
    category: 'grupos',
    keywords: ['divisão de tarefas domésticas', 'tarefas de casa', 'escala de limpeza república', 'quadro de tarefas família', 'rodízio de tarefas'],
    intro: 'Coloque quem mora na casa e as tarefas (diárias, semanais e mensais) e deixe o app dividir de forma justa, pesando quantas vezes cada tarefa acontece e o quanto ela é chata. Todos usam o mesmo link para marcar o que fizeram e o placar mostra quem está mandando bem.',
    steps: [
      'Dê um nome à casa, coloque as pessoas e escolha tarefas iniciais (república ou família).',
      'As tarefas já saem divididas de forma equilibrada; ajuste em “Organizar”.',
      'Mande o link: cada pessoa escolhe quem é e marca as tarefas feitas.',
      'Veja o placar da semana e do mês.',
    ],
    about: [
      'A divisão justa considera a carga semanal de cada tarefa: tirar o lixo todo dia pesa mais que limpar a geladeira uma vez por mês, e tarefas chatas valem mais pontos. O botão “Dividir de forma justa” redistribui tudo de novo quando alguém entra ou sai.',
      'Qualquer pessoa da casa pode marcar o que fez, mesmo que a tarefa seja de outra pessoa — o ponto vai para quem fez de verdade.',
      'Não há cadastro: a casa inteira usa o mesmo link. O histórico das tarefas feitas fica guardado por alguns meses.',
    ],
    faq: [
      ['Precisa de cadastro?', 'Não. Cada pessoa abre o link e escolhe o próprio nome.'],
      ['Como funciona o placar?', 'Cada tarefa feita soma os pontos dela para quem marcou. O placar mostra a semana e o mês.'],
      ['Dá para trocar as tarefas depois?', 'Sim, qualquer pessoa da casa pode reorganizar em “Organizar”. Só quem criou pode apagar a casa.'],
    ],
    privacy: 'Os nomes e tarefas da casa ficam guardados só para a divisão funcionar. Não pedimos e-mail nem telefone.',
  },
]

export const getTool = (slug) => tools.find((tool) => tool.slug === slug)
