// Prompt Certo: monta pedidos para IAs de imagem a partir de um objetivo e de algumas opções.
// Tudo é texto montado aqui no navegador: nenhuma foto passa pelo site.

export const LIMITE_LIVRE = 200

export const IDIOMAS = [
  ['pt', 'Português'],
  ['en', 'Inglês'],
]

// Trava de identidade: vai em todo prompt com pessoa.
export const TRAVA_ROSTO = {
  pt: 'Importante: mantenha o rosto, os traços e a expressão da pessoa da foto enviada, sem alterar a identidade. Mesmo formato de rosto, olhos, nariz, boca, tom de pele e idade aparente: ela precisa ser reconhecida de imediato.',
  en: 'Important: keep the face, facial features and expression of the person in the uploaded photo, without changing their identity. Same face shape, eyes, nose, mouth, skin tone and apparent age: they must be instantly recognizable.',
}

// Em "decorar ambiente" a trava protege o cômodo, não o rosto.
export const TRAVA_COMODO = {
  pt: 'Importante: mantenha a estrutura do cômodo da foto enviada. Mesmo layout, paredes, janelas, portas, piso e teto, no mesmo lugar e na mesma perspectiva da câmera.',
  en: 'Important: keep the room structure from the uploaded photo. Same layout, walls, windows, doors, floor and ceiling, in the same place and with the same camera perspective.',
}

const op = (id, pt, en) => ({ id, pt, en })

export const OBJETIVOS = [
  {
    id: 'anos-80',
    nome: 'Foto anos 80',
    emoji: '📼',
    resumo: 'Visual retrô com roupa, cabelo e cor da época.',
    trava: 'rosto',
    campos: [
      {
        id: 'estilo',
        rotulo: 'Estilo da foto',
        exemplo: 'Ex.: retrato de estúdio com fundo de laser, como nos álbuns de escola.',
        padrao: 'estudio',
        opcoes: [
          op('estudio', 'retrato de estúdio com fundo de laser colorido', 'studio portrait with a colorful laser background'),
          op('album', 'foto de álbum de família com flash direto', 'family album snapshot with direct flash'),
          op('disco', 'capa de disco pop', 'pop music album cover'),
          op('formatura', 'foto de formatura', 'graduation photo'),
        ],
      },
      {
        id: 'roupa',
        rotulo: 'Roupa',
        exemplo: 'Ex.: jaqueta jeans com ombreiras.',
        padrao: 'jeans',
        opcoes: [
          op('jeans', 'jaqueta jeans com ombreiras', 'denim jacket with shoulder pads'),
          op('blazer', 'blazer colorido com ombreiras', 'bright blazer with shoulder pads'),
          op('academia', 'collant, polaina e faixa na cabeça', 'leotard, leg warmers and headband'),
          op('estampada', 'camisa estampada com gola grande', 'patterned shirt with a big collar'),
        ],
      },
      {
        id: 'cabelo',
        rotulo: 'Cabelo',
        exemplo: 'Ex.: volumoso com permanente.',
        padrao: 'volume',
        opcoes: [
          op('volume', 'volumoso com permanente', 'big permed hair'),
          op('franja', 'franja alta com laquê', 'teased bangs with hairspray'),
          op('mullet', 'corte mullet', 'mullet haircut'),
          op('atual', 'o mesmo cabelo da foto', 'the same hair as in the photo'),
        ],
      },
      {
        id: 'tom',
        rotulo: 'Cor e acabamento',
        exemplo: 'Ex.: cores fortes com grão de filme.',
        padrao: 'saturada',
        opcoes: [
          op('saturada', 'cores fortes com grão de filme', 'saturated colors with film grain'),
          op('desbotada', 'cores desbotadas de foto revelada', 'faded colors of a developed print'),
          op('neon', 'luz neon rosa e azul', 'pink and blue neon light'),
        ],
      },
    ],
    texto: {
      pt: (v) => [
        `Transforme a foto enviada em uma foto dos anos 80, no estilo ${v.estilo}.`,
        `Roupa: ${v.roupa}. Cabelo: ${v.cabelo}. Cor e acabamento: ${v.tom}, com a textura de uma foto analógica da época.`,
      ],
      en: (v) => [
        `Turn the uploaded photo into a 1980s photo, styled as a ${v.estilo}.`,
        `Outfit: ${v.roupa}. Hair: ${v.cabelo}. Colors: ${v.tom}, with the texture of an analog photo from that era.`,
      ],
    },
  },
  {
    id: 'profissional',
    nome: 'Foto profissional',
    emoji: '💼',
    resumo: 'Foto de perfil para LinkedIn, currículo ou crachá.',
    trava: 'rosto',
    campos: [
      {
        id: 'uso',
        rotulo: 'Para usar em',
        exemplo: 'Ex.: perfil do LinkedIn.',
        padrao: 'linkedin',
        opcoes: [
          op('linkedin', 'perfil do LinkedIn', 'a LinkedIn profile'),
          op('curriculo', 'currículo', 'a résumé'),
          op('cracha', 'crachá da empresa', 'a company ID badge'),
          op('site', 'site ou portfólio', 'a website or portfolio'),
        ],
      },
      {
        id: 'roupa',
        rotulo: 'Roupa',
        exemplo: 'Ex.: blazer escuro e camisa clara.',
        padrao: 'blazer',
        opcoes: [
          op('blazer', 'blazer escuro e camisa clara', 'dark blazer and light shirt'),
          op('social', 'camisa social sem gravata', 'dress shirt without a tie'),
          op('terno', 'terno e gravata', 'suit and tie'),
          op('casual', 'roupa casual arrumada', 'smart casual outfit'),
        ],
      },
      {
        id: 'fundo',
        rotulo: 'Fundo',
        exemplo: 'Ex.: escritório claro e desfocado.',
        padrao: 'cinza',
        opcoes: [
          op('cinza', 'cinza neutro de estúdio', 'neutral gray studio backdrop'),
          op('escritorio', 'escritório claro', 'bright office'),
          op('branco', 'branco liso', 'plain white'),
          op('tijolo', 'parede de tijolos desfocada', 'blurred brick wall'),
        ],
      },
      {
        id: 'enquadramento',
        rotulo: 'Enquadramento',
        exemplo: 'Ex.: do peito para cima.',
        padrao: 'peito',
        opcoes: [
          op('peito', 'do peito para cima', 'chest up'),
          op('ombros', 'rosto e ombros', 'head and shoulders'),
          op('meio', 'meio corpo', 'waist up'),
        ],
      },
    ],
    texto: {
      pt: (v) => [
        `Transforme a foto enviada em uma foto profissional para ${v.uso}.`,
        `Roupa: ${v.roupa}. Fundo: ${v.fundo}, desfocado. Enquadramento: ${v.enquadramento}, postura natural, luz suave de estúdio e foco nítido, como num ensaio fotográfico profissional.`,
      ],
      en: (v) => [
        `Turn the uploaded photo into a professional headshot for ${v.uso}.`,
        `Outfit: ${v.roupa}. Background: ${v.fundo}, softly blurred. Framing: ${v.enquadramento}, natural posture, soft studio lighting and sharp focus, like a professional photo shoot.`,
      ],
    },
  },
  {
    id: 'restaurar',
    nome: 'Restaurar foto antiga',
    emoji: '🖼️',
    resumo: 'Tira riscos e manchas e, se quiser, colore.',
    trava: 'rosto',
    campos: [
      {
        id: 'reparo',
        rotulo: 'O que corrigir',
        exemplo: 'Ex.: riscos, manchas e rasgos.',
        padrao: 'tudo',
        opcoes: [
          op('tudo', 'riscos, manchas, rasgos e desbotamento', 'scratches, stains, tears and fading'),
          op('riscos', 'riscos, manchas e rasgos', 'scratches, stains and tears'),
          op('amarelado', 'o desbotamento e o amarelado', 'fading and yellowing'),
          op('borrada', 'o desfoque e a baixa resolução', 'blur and low resolution'),
        ],
      },
      {
        id: 'cor',
        rotulo: 'Cor',
        exemplo: 'Ex.: colorir com cores naturais da época.',
        padrao: 'colorir',
        opcoes: [
          op('colorir', 'colorir com cores naturais e realistas da época', 'colorize with natural, realistic period colors'),
          op('pb', 'manter em preto e branco', 'keep it black and white'),
          op('sepia', 'manter o tom sépia original', 'keep the original sepia tone'),
        ],
      },
      {
        id: 'acabamento',
        rotulo: 'Acabamento',
        exemplo: 'Ex.: fiel ao original, sem retocar a pele.',
        padrao: 'fiel',
        opcoes: [
          op('fiel', 'fiel ao original, sem retocar a pele', 'faithful to the original, no skin retouching'),
          op('nitido', 'nítido como uma foto atual', 'as sharp as a modern photo'),
        ],
      },
    ],
    texto: {
      pt: (v) => [
        `Restaure a foto antiga enviada. Corrija ${v.reparo}. Cor: ${v.cor}. Acabamento: ${v.acabamento}.`,
        'Não invente detalhes que não existem na foto original e não mude roupas, fundo nem pose.',
      ],
      en: (v) => [
        `Restore the uploaded old photo. Fix ${v.reparo}. Color: ${v.cor}. Finish: ${v.acabamento}.`,
        'Do not invent details that are not in the original photo and do not change clothes, background or pose.',
      ],
    },
  },
  {
    id: 'caricatura',
    nome: 'Caricatura',
    emoji: '😜',
    resumo: 'Cabeça grande e traço divertido, sem perder a pessoa.',
    trava: 'rosto',
    campos: [
      {
        id: 'estilo',
        rotulo: 'Estilo do traço',
        exemplo: 'Ex.: desenho digital colorido.',
        padrao: 'digital',
        opcoes: [
          op('digital', 'desenho digital colorido', 'colorful digital illustration'),
          op('lapis', 'traço de lápis em preto e branco', 'black and white pencil drawing'),
          op('revista', 'charge de revista de humor', 'humor magazine cartoon'),
          op('3d', 'boneco 3D de animação', '3D animated character'),
        ],
      },
      {
        id: 'exagero',
        rotulo: 'Exagero',
        exemplo: 'Ex.: médio, cabeça grande e corpo pequeno.',
        padrao: 'medio',
        opcoes: [
          op('leve', 'leve', 'subtle'),
          op('medio', 'médio', 'moderate'),
          op('forte', 'forte', 'strong'),
        ],
      },
      {
        id: 'fundo',
        rotulo: 'Fundo',
        exemplo: 'Ex.: algo ligado ao trabalho ou ao hobby da pessoa.',
        padrao: 'liso',
        opcoes: [
          op('liso', 'fundo liso colorido', 'plain colored background'),
          op('hobby', 'cenário ligado ao trabalho ou ao hobby da pessoa', "a scene related to the person's job or hobby"),
          op('branco', 'fundo branco, pronto para imprimir', 'white background, ready to print'),
        ],
      },
    ],
    texto: {
      pt: (v) => [
        `Crie uma caricatura da pessoa da foto enviada, em ${v.estilo}, com exagero ${v.exagero}: cabeça grande e corpo pequeno. ${v.fundo.charAt(0).toUpperCase()}${v.fundo.slice(1)}.`,
        'O exagero é só nas proporções: os traços que fazem a pessoa ser reconhecida continuam os mesmos.',
      ],
      en: (v) => [
        `Create a caricature of the person in the uploaded photo, as a ${v.estilo}, with ${v.exagero} exaggeration: big head and small body. ${v.fundo.charAt(0).toUpperCase()}${v.fundo.slice(1)}.`,
        'Exaggerate only the proportions: the features that make the person recognizable stay the same.',
      ],
    },
  },
  {
    id: 'familia',
    nome: 'Foto em família',
    emoji: '👨‍👩‍👧',
    resumo: 'Ensaio em família com cenário e roupas combinando.',
    trava: 'rosto',
    todas: true,
    campos: [
      {
        id: 'cenario',
        rotulo: 'Cenário',
        exemplo: 'Ex.: praia ao pôr do sol.',
        padrao: 'sala',
        opcoes: [
          op('sala', 'sala de estar aconchegante', 'cozy living room'),
          op('praia', 'praia ao pôr do sol', 'beach at sunset'),
          op('jardim', 'jardim florido', 'flower garden'),
          op('estudio', 'estúdio com fundo neutro', 'studio with a neutral backdrop'),
        ],
      },
      {
        id: 'roupa',
        rotulo: 'Roupas',
        exemplo: 'Ex.: todos de jeans e camiseta branca.',
        padrao: 'claros',
        opcoes: [
          op('claros', 'roupas combinando em tons claros', 'matching outfits in light tones'),
          op('jeans', 'jeans e camiseta branca', 'jeans and white T-shirts'),
          op('festa', 'roupas de festa', 'party outfits'),
          op('natal', 'roupas de Natal', 'Christmas outfits'),
          op('mesmas', 'as mesmas roupas da foto', 'the same clothes as in the photo'),
        ],
      },
      {
        id: 'clima',
        rotulo: 'Clima da foto',
        exemplo: 'Ex.: ensaio de estúdio profissional.',
        padrao: 'ensaio',
        opcoes: [
          op('ensaio', 'ensaio fotográfico profissional', 'professional photo shoot'),
          op('espontanea', 'foto espontânea e natural', 'candid, natural photo'),
          op('classico', 'retrato clássico de família', 'classic family portrait'),
        ],
      },
    ],
    texto: {
      pt: (v) => [
        `Transforme a foto enviada em uma foto de família. Cenário: ${v.cenario}. Roupas: ${v.roupa}. Clima: ${v.clima}.`,
        'Mantenha todas as pessoas da foto, sem adicionar nem remover ninguém, na mesma ordem e com luz natural e realista.',
      ],
      en: (v) => [
        `Turn the uploaded photo into a family photo. Setting: ${v.cenario}. Outfits: ${v.roupa}. Mood: ${v.clima}.`,
        'Keep everyone from the photo, without adding or removing anyone, in the same order, with natural and realistic lighting.',
      ],
    },
  },
  {
    id: 'desenho',
    nome: 'Transformar em desenho',
    emoji: '🎨',
    resumo: 'Anime, aquarela, quadrinhos ou animação 3D.',
    trava: 'rosto',
    campos: [
      {
        id: 'estilo',
        rotulo: 'Estilo do desenho',
        exemplo: 'Ex.: anime japonês.',
        padrao: '3d',
        opcoes: [
          op('3d', 'animação 3D de cinema', '3D animated movie'),
          op('anime', 'anime japonês', 'Japanese anime'),
          op('aquarela', 'pintura em aquarela', 'watercolor painting'),
          op('quadrinhos', 'história em quadrinhos', 'comic book'),
          op('lapis', 'desenho a lápis', 'pencil sketch'),
        ],
      },
      {
        id: 'fundo',
        rotulo: 'Fundo',
        exemplo: 'Ex.: o mesmo fundo da foto, no estilo escolhido.',
        padrao: 'mesmo',
        opcoes: [
          op('mesmo', 'o mesmo fundo da foto, redesenhado no mesmo estilo', 'the same background as the photo, redrawn in the same style'),
          op('liso', 'fundo liso', 'plain background'),
          op('fantasia', 'cenário de fantasia', 'fantasy scenery'),
        ],
      },
      {
        id: 'cores',
        rotulo: 'Cores',
        exemplo: 'Ex.: cores vivas.',
        padrao: 'vivas',
        opcoes: [
          op('vivas', 'vivas', 'vibrant'),
          op('pastel', 'suaves, em tons pastel', 'soft pastel'),
          op('pb', 'em preto e branco', 'black and white'),
        ],
      },
    ],
    texto: {
      pt: (v) => [
        `Transforme a foto enviada em um desenho no estilo ${v.estilo}. Fundo: ${v.fundo}. Cores ${v.cores}.`,
        'Mantenha a pose, a roupa e a composição da foto.',
      ],
      en: (v) => [
        `Turn the uploaded photo into a ${v.estilo} style illustration. Background: ${v.fundo}. Colors: ${v.cores}.`,
        'Keep the pose, the outfit and the composition of the photo.',
      ],
    },
  },
  {
    id: 'ambiente',
    nome: 'Decorar ambiente',
    emoji: '🛋️',
    resumo: 'Veja o seu cômodo com outra decoração.',
    trava: 'comodo',
    campos: [
      {
        id: 'comodo',
        rotulo: 'Cômodo',
        exemplo: 'Ex.: sala.',
        padrao: 'sala',
        opcoes: [
          op('sala', 'sala', 'living room'),
          op('quarto', 'quarto', 'bedroom'),
          op('cozinha', 'cozinha', 'kitchen'),
          op('escritorio', 'escritório em casa', 'home office'),
          op('varanda', 'varanda', 'balcony'),
        ],
      },
      {
        id: 'estilo',
        rotulo: 'Estilo',
        exemplo: 'Ex.: escandinavo com madeira clara.',
        padrao: 'minimalista',
        opcoes: [
          op('minimalista', 'moderno e minimalista', 'modern minimalist'),
          op('escandinavo', 'escandinavo com madeira clara', 'Scandinavian with light wood'),
          op('industrial', 'industrial', 'industrial'),
          op('plantas', 'aconchegante com plantas', 'cozy with plants'),
          op('classico', 'clássico', 'classic'),
        ],
      },
      {
        id: 'paleta',
        rotulo: 'Cores',
        exemplo: 'Ex.: tons neutros (bege, branco e cinza).',
        padrao: 'neutros',
        opcoes: [
          op('neutros', 'tons neutros (bege, branco e cinza)', 'neutral tones (beige, white and gray)'),
          op('terrosos', 'tons terrosos', 'earthy tones'),
          op('vivas', 'cores vivas', 'bold colors'),
          op('pb', 'preto e branco', 'black and white'),
        ],
      },
      {
        id: 'mudancas',
        rotulo: 'O que pode mudar',
        exemplo: 'Ex.: móveis, tapete e iluminação.',
        padrao: 'moveis-luz',
        opcoes: [
          op('moveis', 'só os móveis e os objetos de decoração', 'only furniture and decor items'),
          op('moveis-luz', 'móveis, tapete, cortinas e iluminação', 'furniture, rug, curtains and lighting'),
          op('pintura', 'móveis, iluminação e a cor das paredes', 'furniture, lighting and wall paint color'),
        ],
      },
    ],
    texto: {
      pt: (v) => [
        `Redecore o cômodo da foto enviada (${v.comodo}) no estilo ${v.estilo}, com ${v.paleta}.`,
        `Pode mudar: ${v.mudancas}. Resultado em foto realista, como numa revista de decoração, com luz natural.`,
      ],
      en: (v) => [
        `Redecorate the room in the uploaded photo (${v.comodo}) in a ${v.estilo} style, with ${v.paleta}.`,
        `You may change: ${v.mudancas}. Make it a realistic photo, like in an interior design magazine, with natural light.`,
      ],
    },
  },
]

export const OBJETIVO_PADRAO = OBJETIVOS[0].id

export function acharObjetivo(id) {
  return OBJETIVOS.find((objetivo) => objetivo.id === id) || OBJETIVOS[0]
}

export function valoresPadrao(objetivo) {
  return Object.fromEntries(objetivo.campos.map((campo) => [campo.id, campo.padrao]))
}

// Texto livre: no máximo 200 caracteres, sem quebras de linha nem espaços repetidos.
export function limparLivre(texto) {
  return String(texto ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, LIMITE_LIVRE)
    .trim()
}

function comPonto(texto) {
  return /[.!?…]$/.test(texto) ? texto : `${texto}.`
}

export function montarPrompt({ objetivo: objetivoId, valores = {}, livre = '', idioma = 'pt' } = {}) {
  const objetivo = acharObjetivo(objetivoId)
  const lingua = idioma === 'en' ? 'en' : 'pt'
  const escolhidos = {}
  for (const campo of objetivo.campos) {
    const opcao =
      campo.opcoes.find((item) => item.id === valores[campo.id]) ||
      campo.opcoes.find((item) => item.id === campo.padrao) ||
      campo.opcoes[0]
    escolhidos[campo.id] = opcao[lingua]
  }

  const linhas = [...objetivo.texto[lingua](escolhidos)]
  const extra = limparLivre(livre)
  if (extra) linhas.push(comPonto(`${lingua === 'en' ? 'Extra detail' : 'Detalhe extra'}: ${extra}`))

  if (objetivo.trava === 'comodo') {
    linhas.push(TRAVA_COMODO[lingua])
  } else {
    linhas.push(TRAVA_ROSTO[lingua])
    if (objetivo.todas) linhas.push(lingua === 'en' ? 'This applies to every person in the photo.' : 'Isso vale para cada pessoa da foto.')
  }

  return linhas.map((linha) => linha.trim()).filter(Boolean).join('\n')
}
