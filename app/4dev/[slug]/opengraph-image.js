import { ogSize, renderOg } from '@/lib/og'
import { devTools, getDevTool } from '@/lib/dev/ferramentas'

export const alt = 'Projeto de Vinicius Monteiro Orlandi'
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return devTools.map((item) => ({ slug: item.slug }))
}

export default async function Image({ params }) {
  const { slug } = await params
  const item = getDevTool(slug)
  return renderOg({ badge: item?.sigla, title: item?.nome ?? 'Vinicius Monteiro', subtitle: item?.curto })
}
