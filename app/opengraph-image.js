import { ogSize, renderOg } from '@/lib/og'
import { totalDeProjetos } from '@/lib/projetos'

export const alt = 'Vinicius Monteiro Orlandi, Tech Lead e desenvolvedor full stack'
export const size = ogSize
export const contentType = 'image/png'

export default function Image() {
  return renderOg({
    title: 'Desenvolvedor full stack e Tech Lead',
    subtitle: `${totalDeProjetos} projetos no ar: sistemas, apps, jogos e ferramentas para usar agora.`,
    rodape: 'Mais de 8 anos de experiência · Atende todo o Brasil',
  })
}
