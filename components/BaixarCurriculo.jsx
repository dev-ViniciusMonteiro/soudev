'use client'

import { useState } from 'react'
import { track } from '@/lib/analytics'
import { downloadBlob } from '@/lib/client'
import { curriculo as cv, periodo } from '@/lib/curriculo'

const ARQUIVO = 'Vinicius-Monteiro-Tech-Lead-Fullstack'

// Word em uma coluna, só texto e títulos padrão: é o formato que os ATS (Gupy, Workday, Greenhouse) leem melhor.
async function gerarDocx() {
  const { AlignmentType, Document, HeadingLevel, Packer, Paragraph, TextRun } = await import('docx')
  const titulo = (texto) => new Paragraph({ text: texto, heading: HeadingLevel.HEADING_2, spacing: { before: 240, after: 80 } })
  const item = (texto) => new Paragraph({ text: texto, bullet: { level: 0 } })
  const linha = (forte, data) =>
    new Paragraph({ spacing: { before: 120 }, children: [new TextRun({ text: forte, bold: true }), ...(data ? [new TextRun({ text: `  |  ${data}` })] : [])] })

  const doc = new Document({
    styles: { default: { document: { run: { font: 'Calibri', size: 21 } } } },
    sections: [
      {
        children: [
          new Paragraph({ text: cv.nome, heading: HeadingLevel.TITLE, alignment: AlignmentType.LEFT }),
          new Paragraph({ children: [new TextRun({ text: cv.titulo, bold: true })] }),
          new Paragraph({ text: [cv.local, cv.email, ...cv.links.map(([, url]) => url)].join('  |  ') }),
          titulo('Resumo'),
          new Paragraph({ text: cv.resumo }),
          ...cv.destaques.map(item),
          titulo('Experiência'),
          linha(`${cv.empresa.nome}: ${cv.empresa.cargo}`, periodo(cv.empresa)),
          new Paragraph({ text: 'Consultoria de tecnologia (CLT). Cargo atual e principais projetos em clientes de grande porte (nomes omitidos por confidencialidade):' }),
          ...cv.alocacoes.flatMap((a) => [
            linha(`${a.cliente}: ${a.papel}`, periodo(a)),
            ...a.itens.map(item),
            ...(a.stack.length ? [new Paragraph({ children: [new TextRun({ text: `Tecnologias: ${a.stack.join(', ')}`, italics: true })] })] : []),
          ]),
          titulo('Experiência anterior'),
          ...cv.anteriores.flatMap((a) => [linha(`${a.empresa}: ${a.papel}`, periodo(a)), ...a.itens.map(item)]),
          titulo('Competências'),
          ...cv.competencias.map(([grupo, itens]) => new Paragraph({ children: [new TextRun({ text: `${grupo}: `, bold: true }), new TextRun(itens)] })),
          titulo('Certificações'),
          ...cv.certificacoes.map(item),
          titulo('Formação'),
          ...cv.formacao.map(([curso, escola, ano]) => linha(`${curso}, ${escola}`, ano)),
          titulo('Idiomas'),
          new Paragraph({ text: cv.idiomas.map(([idioma, nivel]) => `${idioma}: ${nivel}`).join('  |  ') }),
        ],
      },
    ],
  })
  return Packer.toBlob(doc)
}

export function BaixarCurriculo() {
  const [gerando, setGerando] = useState(null)

  const word = async () => {
    setGerando('docx')
    try {
      downloadBlob(await gerarDocx(), `${ARQUIVO}.docx`)
      track('curriculo_download', { formato: 'docx' })
    } finally {
      setGerando(null)
    }
  }

  // PDF montado no navegador (pdf-lib): download direto, A4 igual em todo aparelho, sem passar pela impressão.
  const pdf = async () => {
    setGerando('pdf')
    try {
      const { gerarCurriculoPdf } = await import('@/lib/curriculo-pdf')
      downloadBlob(new Blob([await gerarCurriculoPdf()], { type: 'application/pdf' }), `${ARQUIVO}.pdf`)
      track('curriculo_download', { formato: 'pdf' })
    } catch {
      // Se algo falhar, ainda dá para salvar pela impressão do navegador (o CSS de impressão continua pronto).
      const antes = document.title
      document.title = ARQUIVO
      window.print()
      document.title = antes
    } finally {
      setGerando(null)
    }
  }

  return (
    <div className="cv-acoes cv-sem-impressao">
      <button type="button" className="btn btn-primary" onClick={pdf} disabled={!!gerando}>
        {gerando === 'pdf' ? 'Gerando PDF…' : 'Baixar PDF'}
      </button>
      <button type="button" className="btn btn-ghost" onClick={word} disabled={!!gerando}>
        {gerando === 'docx' ? 'Gerando…' : 'Baixar Word (.docx)'}
      </button>
      <a className="btn btn-ghost" href="/resume.json" target="_blank" rel="noopener">
        JSON Resume
      </a>
      <a className="btn btn-ghost" href="#contato" onClick={() => track('curriculo_contato')}>
        Entrar em contato
      </a>
    </div>
  )
}
