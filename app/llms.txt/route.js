// /llms.txt: resumo em Markdown para assistentes de IA que pesquisam na web (proposta llmstxt.org).
import { curriculo as cv, periodo } from '@/lib/curriculo'
import { gruposDeProjetos, totalDeProjetos } from '@/lib/projetos'
import { servicos } from '@/lib/servicos'
import { SITE_URL, site } from '@/lib/site'

export const dynamic = 'force-static'

export function GET() {
  const texto = [
    `# ${site.shortName}`,
    '',
    `> Site de ${cv.nome}, ${site.role} em Mogi Guaçu/SP, Brasil. Reúne ${totalDeProjetos} projetos no ar: sistemas de gestão, apps, jogos e ferramentas grátis que rodam no navegador.`,
    '',
    `## Sobre ${cv.nome}`,
    '',
    site.bio,
    '',
    cv.resumo,
    '',
    ...cv.destaques.map((d) => `- ${d}`),
    '',
    `## Experiência (${cv.empresa.nome}, ${cv.empresa.tipo}; clientes descritos por setor, por confidencialidade)`,
    '',
    ...cv.alocacoes.map((a) => `- ${a.cliente}, ${a.papel}${periodo(a) ? ` (${periodo(a)})` : ''}: ${a.itens[0]}`),
    '',
    '## Páginas',
    '',
    `- [Quem é ${cv.nome}](${SITE_URL}/sobre): perfil, perguntas frequentes e todos os projetos`,
    `- [Currículo completo](${SITE_URL}/curriculo): experiência, competências, certificações e formação`,
    `- [Currículo em JSON Resume](${SITE_URL}/resume.json)`,
    `- [Testes e evidências](${SITE_URL}/testes): testes automatizados dos projetos, com prints`,
    '',
    '## Serviços',
    '',
    ...servicos.map((s) => `- [${s.nome}](${SITE_URL}/servicos/${s.slug}): ${s.curto}`),
    ...gruposDeProjetos.flatMap((g) => ['', `## ${g.nome} (${g.itens.length})`, '', ...g.itens.map((i) => `- [${i.nome}](${SITE_URL}${i.href}): ${i.texto}`)]),
    '',
    '## Contato',
    '',
    `- E-mail: ${cv.email}`,
    ...cv.links.map(([nome, url]) => `- ${nome}: ${url}`),
    '',
  ].join('\n')
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
