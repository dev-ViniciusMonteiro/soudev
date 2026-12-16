import { ogSize, renderOg } from '@/lib/og'
import { getNicho, nichos } from '@/lib/sistemas/nichos'

export const alt = 'Projeto de Vinicius Monteiro Orlandi'
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return nichos.map((item) => ({ slug: item.slug }))
}

export default async function Image({ params }) {
  const { slug } = await params
  const item = getNicho(slug)
  return renderOg({ title: item?.nome ?? 'Vinicius Monteiro', subtitle: item?.curto })
}
