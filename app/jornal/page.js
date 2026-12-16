import Editor from '@/components/jornal/Editor'
import { appGratis, metaDescricao, openGraph } from '@/lib/seo'
import { jsonLd } from '@/lib/site'

const title = 'Meu Jornal: crie seu jornalzinho grátis, com cara de jornal de papel'
const description =
  'Crie de graça o seu próprio jornal com cara de jornal impresso antigo: escreva matérias, escolha a manchete, arraste para priorizar e compartilhe o link. Simples e limpo.'

export const metadata = {
  title,
  description: metaDescricao(description),
  alternates: { canonical: '/jornal' },
  openGraph: openGraph({ title, description, url: '/jornal' }),
}

export default function JornalPage() {
  return (
    <>
      <Editor />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(appGratis({ nome: 'Meu Jornal', descricao: description, url: '/jornal', categoria: 'DesignApplication' }))} />
    </>
  )
}
