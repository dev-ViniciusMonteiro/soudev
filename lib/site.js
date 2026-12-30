export const site = {
  name: 'Vinicius Monteiro Orlandi',
  shortName: 'Vinicius.dev',
  role: 'Forward Deployed Engineer (FDE) e desenvolvedor full stack',
  bio: 'Vinicius Monteiro Orlandi é Forward Deployed Engineer (FDE) e desenvolvedor full stack no Brasil, com mais de 8 anos de experiência em e-commerce, integrações, cloud e IA.',
  description:
    'Ferramentas online grátis: juntar e converter PDF, calculadora de rescisão e salário líquido 2026, QR Code Pix, recibo, gerador de CPF e CNPJ. Sem cadastro.',
  instagram: 'https://www.instagram.com/vinicius.d3v',
  instagramHandle: '@vinicius.d3v',
  // Data da última atualização de conteúdo (usada no sitemap). Atualize ao mudar as ferramentas.
  updated: '2026-12-17',
}

// Domínio oficial. soudev.vercel.app e souvini.com.br (sem www) redirecionam para cá com 301/308.
export const DOMINIO = 'https://www.souvini.com.br'
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_ENV === 'production' ? DOMINIO : vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000')
).replace(/\/$/, '')

export const jsonLd = (data) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })
