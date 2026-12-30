// Todos os projetos publicados no site, por tipo. Fonte única da contagem (home, /sobre, /servicos)
// e das listas lidas por buscadores e IAs (sitemap, /llms.txt, dados estruturados).
import { apps } from '@/lib/apps'
import { bannerDaFerramenta, bannerDoApp, bannerDoJogo, bannerDoSistema } from '@/lib/banners'
import { devTools } from '@/lib/dev/ferramentas'
import { games } from '@/lib/games'
import { nichos } from '@/lib/sistemas/nichos'
import { tools } from '@/lib/tools'

// Apps com rota própria (fora de /apps/[slug]).
export const appsComRota = [
  { slug: 'catalogo', nome: 'Catálogo digital', href: '/catalogo', curto: 'Monte a vitrine da sua loja arrastando blocos, compartilhe o link e receba pedidos no WhatsApp. Grátis até 20 produtos.' },
  { slug: 'jornal', nome: 'Meu Jornal', href: '/jornal', curto: 'Crie seu jornalzinho com cara de jornal de papel: escreva matérias, escolha a manchete, arraste para priorizar e compartilhe o link.' },
  { slug: 'pet', nome: 'Help Your Dog', href: '/pet', curto: 'Triagem do cachorro por foto e perguntas: diz se é hora de ir ao veterinário e monta a ficha para a consulta. Nasceu do meu TCC.' },
  { slug: 'vinicut', nome: 'Vinicut', href: '/vinicut', curto: 'A rede social do site, com a cara do Orkut: perfil, recados, comunidades e depoimentos.' },
]

export const gruposDeProjetos = [
  {
    id: 'sistemas',
    nome: 'Sistemas de gestão',
    href: '/sistemas',
    itens: nichos.map((n) => ({ nome: n.nome, texto: n.curto, href: `/sistemas/${n.slug}`, banner: bannerDoSistema(n.slug) })),
  },
  {
    id: 'apps',
    nome: 'Apps',
    href: '/apps',
    itens: [
      ...apps.map((a) => ({ nome: a.nome, texto: a.curto, href: `/apps/${a.slug}`, banner: bannerDoApp(a.slug) })),
      ...appsComRota.map((a) => ({ nome: a.nome, texto: a.curto, href: a.href })),
    ],
  },
  {
    id: 'jogos',
    nome: 'Jogos',
    href: '/jogos',
    itens: games.map((g) => ({ nome: g.name, texto: g.short, href: `/jogos/${g.slug}`, banner: bannerDoJogo(g.slug) })),
  },
  {
    id: '4dev',
    nome: 'Ferramentas para programadores',
    href: '/4dev',
    itens: devTools.map((t) => ({ nome: t.nome, texto: t.curto, href: `/4dev/${t.slug}` })),
  },
  {
    id: 'ferramentas',
    nome: 'Ferramentas online',
    href: '/ferramentas',
    itens: tools.map((t) => ({ nome: t.name, texto: t.short, href: `/ferramentas/${t.slug}`, banner: bannerDaFerramenta(t.slug) })),
  },
]

export const totalDeProjetos = gruposDeProjetos.reduce((s, g) => s + g.itens.length, 0)
