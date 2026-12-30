import { SITE_URL, site } from '@/lib/site'
import { gruposDeProjetos } from '@/lib/projetos'
import { servicos } from '@/lib/servicos'
import { enigmas } from '@/lib/enigmas'

// Só páginas indexáveis e canônicas. O Google ignora changeFrequency e priority; o que conta é o lastModified ser
// verdadeiro: atualize site.updated quando o conteúdo mudar.
export default function sitemap() {
  const lastModified = new Date(`${site.updated}T00:00:00Z`)
  const pagina = (caminho, imagem) => ({
    url: `${SITE_URL}${caminho}`,
    lastModified,
    ...(imagem ? { images: [`${SITE_URL}${imagem}`] } : {}),
  })
  return [
    pagina('', '/banner-vinicius.jpg'),
    pagina('/sobre', '/vinicius-rosto.jpg'),
    pagina('/curriculo'),
    pagina('/tcc'),
    pagina('/servicos'),
    ...servicos.map((s) => pagina(`/servicos/${s.slug}`)),
    ...gruposDeProjetos.flatMap((g) => [pagina(g.href), ...g.itens.map((i) => pagina(i.href, i.banner))]),
    pagina('/sistemas/planilha'),
    pagina('/enigmas', '/enigmas/linear-a.png'),
    ...enigmas.map((e) => pagina(`/enigmas/${e.slug}`, e.imagem?.src)),
    pagina('/testes'),
    pagina('/privacidade'),
  ]
}
