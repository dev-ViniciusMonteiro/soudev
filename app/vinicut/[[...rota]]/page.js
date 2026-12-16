import Vinicut from '@/components/vinicut/Vinicut'
import { appGratis, metaDescricao, openGraph } from '@/lib/seo'
import { jsonLd } from '@/lib/site'

const description = 'Recados, depoimentos, amigos e comunidades — só texto, de brincadeira, no estilo Orkut. Entre só com usuário e senha.'

export const metadata = {
  title: 'Vinicut: rede social com cara de Orkut',
  description: metaDescricao(description),
  alternates: { canonical: '/vinicut' },
  openGraph: openGraph({ title: 'Vinicut', description: 'A rede social de brincadeira com cara de Orkut.', url: '/vinicut' }),
}

export default function VinicutPage() {
  return (
    <>
      <Vinicut />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(appGratis({ nome: 'Vinicut', descricao: description, url: '/vinicut', categoria: 'SocialNetworkingApplication' }))} />
    </>
  )
}
