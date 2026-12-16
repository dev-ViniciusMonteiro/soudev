import Catalogo from '@/components/catalogo/Editor'
import { appGratis, metaDescricao, openGraph } from '@/lib/seo'
import { jsonLd } from '@/lib/site'

const title = 'Catálogo digital grátis com pedido pelo WhatsApp'
const description =
  'Crie grátis o catálogo da sua loja: cadastre até 20 produtos com foto e preço, monte a página arrastando os blocos e compartilhe o link. O cliente faz o pedido direto no seu WhatsApp.'

export const metadata = {
  title,
  description: metaDescricao(description),
  alternates: { canonical: '/catalogo' },
  openGraph: openGraph({ title, description, url: '/catalogo' }),
}

export default function CatalogoPage() {
  return (
    <>
      <Catalogo />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(appGratis({ nome: 'Catálogo digital', descricao: description, url: '/catalogo', categoria: 'BusinessApplication' }))} />
    </>
  )
}
