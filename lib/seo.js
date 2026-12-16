// SEO: identidade do autor e metadados compartilhados por todas as páginas.
// Todas apontam para a MESMA pessoa (@id): é assim que buscadores e IAs ligam os projetos a quem fez.
import { curriculo as cv } from '@/lib/curriculo'
import { SITE_URL, site } from '@/lib/site'

export const PESSOA_ID = `${SITE_URL}/#vinicius`
export const SITE_ID = `${SITE_URL}/#site`

/** Referência curta ao autor, para o author/provider/publisher de cada página. */
export const autor = { '@type': 'Person', '@id': PESSOA_ID, name: site.name, url: `${SITE_URL}/sobre` }

/** Perfil completo (home, /sobre e /curriculo). Só fatos que também aparecem no currículo. */
export const pessoa = {
  '@type': 'Person',
  '@id': PESSOA_ID,
  name: site.name,
  alternateName: ['Vinicius Monteiro', site.shortName, site.instagramHandle],
  givenName: 'Vinicius',
  familyName: 'Monteiro Orlandi',
  jobTitle: site.role,
  description: site.bio,
  url: `${SITE_URL}/sobre`,
  image: `${SITE_URL}/vinicius-rosto.jpg`,
  email: `mailto:${cv.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Mogi Guaçu', addressRegion: 'SP', addressCountry: 'BR' },
  sameAs: [...cv.links.map(([, url]) => url).filter((url) => !url.includes('/curriculo')), site.instagram],
  worksFor: { '@type': 'Organization', name: cv.empresa.nome },
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Desenvolvedor full stack',
    occupationLocation: { '@type': 'Country', name: 'Brasil' },
    skills: cv.competencias.map(([, itens]) => itens).join(', '),
  },
  alumniOf: cv.formacao.map(([, escola]) => ({ '@type': 'CollegeOrUniversity', name: escola.split(',')[0] })),
  hasCredential: cv.certificacoes.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c })),
  knowsAbout: ['Desenvolvimento web', 'Desenvolvimento full stack', 'E-commerce', 'Inteligência artificial', 'Node.js', 'TypeScript', 'React', 'Next.js', 'C# (.NET)', 'AWS', 'Azure', 'Salesforce Commerce Cloud', 'Oracle Integration Cloud'],
  knowsLanguage: ['pt-BR', 'en'],
}

/** Trilha de navegação: [['Apps', '/apps'], ['Treino', '/apps/treino']] (o Início entra sozinho). */
export const trilha = (itens) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', ''], ...itens].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${href}` })),
})

/** Corta a descrição no tamanho que o Google mostra: frases inteiras quando dá, senão na última palavra. */
export function metaDescricao(texto, max = 160) {
  if (texto.length <= max) return texto
  const frases = texto.slice(0, max + 1).match(/^.*[.!?](?=\s)/s)?.[0]
  if (frases && frases.length >= 80) return frases
  return `${texto.slice(0, max - 1).replace(/\s+\S*$/, '').replace(/[,;:(]$/, '')}…`
}

/**
 * openGraph completo. O Next troca o objeto inteiro em cada página (não mistura com o do layout), então sem isto
 * a página perde og:site_name, og:locale e og:image. Com imagem=false, vale o opengraph-image.js da própria pasta.
 */
export const openGraph = ({ title, description, url, type = 'website', imagem = true }) => ({
  type,
  title,
  description,
  url,
  siteName: site.shortName,
  locale: 'pt_BR',
  ...(imagem ? { images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${site.name}, ${site.role}` }] } : {}),
})

/** Dados estruturados de um app que só desenha a tela no navegador: o HTML do servidor sai com isto para os robôs lerem. */
export const appGratis = ({ nome, descricao, url, categoria }) => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: nome,
    description: descricao,
    url: `${SITE_URL}${url}`,
    applicationCategory: categoria,
    operatingSystem: 'Qualquer navegador',
    inLanguage: 'pt-BR',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
    author: autor,
  },
  trilha([['Apps', '/apps'], [nome, url]]),
]
