import { ogSize, renderOg } from '@/lib/og'
import { apps, getApp } from '@/lib/apps'

export const alt = 'Projeto de Vinicius Monteiro Orlandi'
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return apps.map((item) => ({ slug: item.slug }))
}

export default async function Image({ params }) {
  const { slug } = await params
  const item = getApp(slug)
  return renderOg({ title: item?.nome ?? 'Vinicius Monteiro', subtitle: item?.curto })
}
