import fs from 'node:fs'
import { test, expect } from '@playwright/test'
import { novaEvidencia } from './evidencia.js'

// Escala 5x2: montador de folgas. Grade de 4 semanas, cobertura, custo, erros, exportação PNG/PDF, celular e rodízio de domingos.

const URL = '/ferramentas/escala-5x2-montador-folgas'
const reais = (valor) => new RegExp(`R\\$\\s${valor.replace('.', '\\.')}`)

// Antes de a página carregar: registra o texto desenhado no canvas (para provar o conteúdo do PNG)
// e o HTML enviado ao iframe de impressão, trocando o print() do iframe por um registro.
const SONDA = () => {
  window.__textosCanvas = []
  window.__impressoes = []
  const fillText = CanvasRenderingContext2D.prototype.fillText
  CanvasRenderingContext2D.prototype.fillText = function (texto, ...resto) {
    window.__textosCanvas.push(String(texto))
    return fillText.call(this, texto, ...resto)
  }
  // O documento do iframe usa o Document.prototype do próprio iframe, então a sonda entra no
  // momento em que o iframe é anexado e troca o write() e o print() daquele iframe.
  const appendChild = Node.prototype.appendChild
  Node.prototype.appendChild = function (filho) {
    const resultado = appendChild.call(this, filho)
    if (filho instanceof HTMLIFrameElement) {
      try {
        const janela = filho.contentWindow
        const doc = janela.document
        const write = doc.write.bind(doc)
        let registro = null
        doc.write = (...partes) => {
          registro = registro || { html: '', imprimiu: false }
          if (!window.__impressoes.includes(registro)) window.__impressoes.push(registro)
          registro.html += partes.join('')
          return write(...partes)
        }
        janela.print = () => {
          if (registro) registro.imprimiu = true
        }
      } catch {
        // iframe de outra origem (anúncio): não interessa
      }
    }
    return resultado
  }
}

async function preencher(page, { funcionarios, dias = '7', horas, minimo, carga = '40', salario = '' }) {
  await page.getByLabel('Número de funcionários').fill(funcionarios)
  await page.getByLabel('Dias de funcionamento por semana').selectOption(dias)
  await page.getByLabel('Horas abertas por dia').fill(horas)
  await page.getByLabel('Pessoas mínimas por dia').fill(minimo)
  await page.getByLabel('Carga semanal de cada pessoa').fill(carga)
  await page.getByLabel('Salário mensal').fill(salario)
}

const montar = (page) => page.getByRole('button', { name: 'Montar escala' }).click()
const grade = (page) => page.getByRole('region', { name: /Grade da escala/ })

// Matriz [pessoa][semana][dia] com 'trabalha' / 'folga' / 'fechado', lida do texto acessível de cada célula.
const lerGrade = (page) =>
  page.locator('table.e52-tabela tbody tr').evaluateAll((linhas) =>
    linhas.map((tr) => {
      const celulas = [...tr.querySelectorAll('td.e52-c')].map((td) => td.querySelector('.e52-sr').textContent.trim())
      return [0, 1, 2, 3].map((w) => celulas.slice(w * 7, w * 7 + 7))
    }),
  )

const lerCobertura = (page) =>
  page.locator('table.e52-tabela tfoot td.e52-cob').evaluateAll((tds) => tds.map((td) => td.firstChild.textContent.trim()))

function conferirCincoPorDois(matriz) {
  for (const pessoa of matriz) {
    expect(pessoa).toHaveLength(4)
    for (const semana of pessoa) {
      expect(semana).toHaveLength(7)
      expect(semana.filter((c) => c === 'trabalha')).toHaveLength(5)
      expect(semana.filter((c) => c !== 'trabalha')).toHaveLength(2)
    }
  }
}

test('Ferramenta · Escala 5x2: montador de folgas', async ({ page }, info) => {
  info.annotations.push({
    type: 'O que este teste faz',
    description:
      'Monta escalas 5x2 de 4 semanas, confere 5 dias de trabalho por pessoa e semana, a cobertura, a lacuna em dias-pessoa e horas, o custo de contratar contra hora extra, os erros de entrada, o PNG e a impressão, o layout no celular e o rodízio de domingos.',
  })
  const ev = novaEvidencia('ferramenta', 'escala-5x2-montador-folgas', 'Escala 5x2: montador de folgas')
  const erros = []
  page.on('pageerror', (e) => erros.push(String(e)))
  const pedidos = []
  page.on('request', (req) => pedidos.push(`${req.method()} ${req.url()} ${req.postData() || ''}`))
  await page.addInitScript(SONDA)
  let ok = false
  try {
    await test.step('C1 · Escala básica com lacuna', async () => {
      await page.goto(URL)
      await expect(page.getByRole('button', { name: 'Montar escala' })).toBeVisible({ timeout: 30000 })
      await page.addStyleTag({ content: '.cookie-banner,nextjs-portal{display:none!important}' }).catch(() => {})

      // aviso de simulação visível desde o início, citando a emenda sem cravar data
      const aviso = page.getByRole('note').filter({ hasText: 'Simulação.' })
      await expect(aviso).toBeVisible()
      await expect(aviso).toContainText('não substitui orientação jurídica nem a convenção coletiva')
      await expect(aviso).toContainText('emenda constitucional que acaba com a escala 6x1')
      expect(await aviso.textContent()).not.toMatch(/\d{1,2}\/\d{1,2}(\/\d{2,4})?|\b20\d\d\b/)

      await preencher(page, { funcionarios: '4', horas: '10', minimo: '2' })
      await page.getByLabel('Nomes da equipe').fill('Ana\nBruno\nCarla\nZuleica')
      const pedidosAntes = pedidos.length
      await montar(page)

      await expect(grade(page)).toBeVisible()
      await expect(page.locator('table.e52-tabela tbody tr')).toHaveCount(4)
      await expect(page.locator('table.e52-tabela tbody th')).toHaveText(['Ana', 'Bruno', 'Carla', 'Zuleica'])
      await expect(page.locator('table.e52-tabela thead th[scope="colgroup"]')).toHaveText(['Semana 1', 'Semana 2', 'Semana 3', 'Semana 4'])
      conferirCincoPorDois(await lerGrade(page))

      const numeros = page.locator('.e52-numeros > div')
      await expect(numeros.nth(0)).toContainText('Demanda por semana14 dias-pessoa2 pessoas × 7 dias')
      await expect(numeros.nth(1)).toContainText('Disponível por semana20 dias-pessoa4 × 5 dias')
      await expect(numeros.nth(2)).toContainText('Lacuna por semanaNenhumaTurno de 8 h')
      await expect(page.locator('.e52-status')).toHaveText(
        'Cobertura completa: todos os dias têm pelo menos 2 pessoas e ainda sobram 6 dias-pessoa por semana, que reforçam os dias mais cheios.',
      )

      // nenhum dia destacado e nenhum dia com menos de 2 pessoas
      await expect(page.locator('table.e52-tabela td.e52-abaixo')).toHaveCount(0)
      await expect(page.getByRole('heading', { name: 'Dias com menos gente que o mínimo' })).toHaveCount(0)
      const cobertura = (await lerCobertura(page)).map(Number)
      expect(cobertura).toHaveLength(28)
      for (const pessoas of cobertura) expect(pessoas).toBeGreaterThanOrEqual(2)
      // a soma da cobertura de cada semana tem de ser os 20 dias-pessoa disponíveis
      for (let w = 0; w < 4; w++) expect(cobertura.slice(w * 7, w * 7 + 7).reduce((a, b) => a + b, 0)).toBe(20)

      // sem salário: só a cobertura, com o convite para informar o salário
      await expect(page.getByText('Informe o salário mensal para comparar o custo de contratar com o de pagar hora extra.')).toBeVisible()
      await expect(page.getByRole('heading', { name: 'Quanto custa cobrir a lacuna' })).toHaveCount(0)

      // botão para o currículo do desenvolvedor, onde a pessoa pode mandar mensagem (pedido do Vinicius),
      // sem a chamada "quero essa escala no meu sistema", que está fora do escopo da story
      const contato = page.getByRole('complementary', { name: 'Quem fez esta ferramenta' })
      await expect(contato).toContainText('Ferramenta feita por Vinicius Monteiro')
      await expect(contato.getByRole('link', { name: 'Ver currículo e falar comigo', exact: true })).toHaveAttribute('href', '/curriculo#contato')
      await expect(page.getByText(/escala dentro do sistema|no meu sistema|no seu sistema/i)).toHaveCount(0)

      // nenhum dado da equipe sai do navegador
      const depois = pedidos.slice(pedidosAntes)
      expect(depois.filter((p) => p.includes('Zuleica')), depois.join('\n')).toHaveLength(0)

      await ev.print(page, info, 'C1 · Escala básica com lacuna', '4 pessoas, 7 dias, mínimo 2: grade de 4 semanas com 5 dias de trabalho por pessoa, 14 contra 20 dias-pessoa, cobertura completa e nenhum dia destacado; link do currículo leva a /curriculo#contato, sem chamada de venda')
    })

    await test.step('C2 · Equipe pequena com custo', async () => {
      await page.getByLabel('Nomes da equipe').fill('')
      await preencher(page, { funcionarios: '2', horas: '12', minimo: '1', salario: '2.000' })
      await montar(page)
      await expect(page.locator('table.e52-tabela tbody tr')).toHaveCount(2)
      conferirCincoPorDois(await lerGrade(page))
      const numeros = page.locator('.e52-numeros > div')
      await expect(numeros.nth(0)).toContainText('7 dias-pessoa')
      await expect(numeros.nth(1)).toContainText('10 dias-pessoa')
      await expect(page.locator('.e52-status')).toContainText('sobram 3 dias-pessoa por semana')
      await expect(page.getByText(/Hora normal de R\$\s10,00 \(R\$\s2\.000,00 ÷ 200 h\) e hora extra a 50% de R\$\s15,00/)).toBeVisible()
      await expect(page.locator('table.e52-tabela td.e52-abaixo')).toHaveCount(0)

      await page.getByLabel('Pessoas mínimas por dia').fill('2')
      await montar(page)
      await expect(numeros.nth(0)).toContainText('14 dias-pessoa')
      await expect(numeros.nth(2)).toContainText('Lacuna por semana4 dias-pessoa32 h (turno de 8 h)')
      await expect(page.locator('.e52-status')).toContainText('Faltam 4 dias-pessoa por semana, ou 32 h (4 × 8 h).')

      // 14 de demanda e 10 disponíveis: 4 dias por semana com 1 pessoa, 16 destaques em 4 semanas
      await expect(page.locator('table.e52-tabela tfoot td.e52-abaixo')).toHaveCount(16)
      await expect(page.locator('.e52-lista li')).toHaveCount(4)

      const opcoes = page.locator('.e52-opcao')
      await expect(opcoes).toHaveCount(2)
      await expect(opcoes.nth(0).locator('strong')).toHaveText(reais('2.000,00'))
      await expect(opcoes.nth(0)).toContainText('1 pessoa a mais')
      await expect(opcoes.nth(1).locator('strong')).toHaveText(reais('2.400,00'))
      await expect(opcoes.nth(1)).toContainText('32 h por semana × 5 semanas = 160 h por mês')
      await expect(opcoes.nth(1)).toContainText(/Hora normal de R\$\s10,00/)
      await expect(opcoes.nth(1)).toContainText(/hora extra de R\$\s15,00/)
      await expect(page.locator('.e52-resultado').getByRole('link', { name: 'calculadora de horas extras', exact: true })).toHaveAttribute('href', '/ferramentas/calculadora-horas-extras')
      await ev.print(page, info, 'C2 · Equipe pequena com custo', '2 pessoas e mínimo 2: lacuna de 4 dias-pessoa (32 h), 16 dias destacados, hora de R$ 10 e extra de R$ 15; contratar R$ 2.000 contra R$ 2.400 de hora extra')
    })

    await test.step('C3 · Entrada inválida', async () => {
      const alerta = page.getByRole('alert').filter({ hasText: 'Confira os dados para montar a escala' })
      const funcionarios = page.getByLabel('Número de funcionários')
      const mensagem = 'Informe o número de funcionários: um número inteiro de 1 a 30.'

      for (const valor of ['0', '', '31', '-3', '2,5', 'abc']) {
        await funcionarios.fill(valor)
        await montar(page)
        await expect(alerta).toBeVisible()
        await expect(alerta.locator('li')).toHaveText([mensagem])
        await expect(funcionarios).toHaveAttribute('aria-invalid', 'true')
        await expect(funcionarios).toBeFocused()
        await expect(grade(page)).toHaveCount(0)
        await expect(page.getByRole('button', { name: 'Baixar imagem (PNG)' })).toHaveCount(0)
      }

      // os outros campos também barram zero, negativo, vazio e acima do limite
      await funcionarios.fill('31')
      await page.getByLabel('Horas abertas por dia').fill('25')
      await page.getByLabel('Pessoas mínimas por dia').fill('0')
      await page.getByLabel('Carga semanal de cada pessoa').fill('')
      await page.getByLabel('Salário mensal').fill('-100')
      await montar(page)
      await expect(alerta.locator('li')).toHaveText([
        mensagem,
        'Informe quantas horas o negócio fica aberto por dia: de 1 a 24.',
        'Informe as pessoas mínimas por dia: um número inteiro de 1 a 30.',
        'Informe a carga semanal de cada pessoa: de 1 a 44 horas.',
        'O salário é opcional, mas, se informado, precisa ser um valor maior que zero (ex.: 2.000,00).',
      ])
      await expect(grade(page)).toHaveCount(0)
      await ev.print(page, info, 'C3 · Entrada inválida', '31 funcionários, 25 h abertas, mínimo 0, carga vazia e salário negativo: mensagens em português para cada campo e nenhuma grade')

      await page.getByLabel('Carga semanal de cada pessoa').fill('45')
      await montar(page)
      await expect(alerta.locator('li').nth(3)).toHaveText('Informe a carga semanal de cada pessoa: de 1 a 44 horas.')
      await expect(grade(page)).toHaveCount(0)
    })

    await test.step('C4 · Exportar imagem e PDF', async () => {
      await preencher(page, { funcionarios: '4', horas: '10', minimo: '2' })
      await page.getByLabel('Nomes da equipe').fill('Ana\nBruno\nCarla\nZuleica')
      await montar(page)
      await expect(page.getByRole('alert').filter({ hasText: 'Confira os dados' })).toHaveCount(0)
      await expect(page.locator('table.e52-tabela tbody tr')).toHaveCount(4)

      await page.evaluate(() => {
        window.__textosCanvas.length = 0
      })
      const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Baixar imagem (PNG)' }).click()])
      expect(download.suggestedFilename()).toBe('escala-5x2.png')
      const png = fs.readFileSync(await download.path())
      expect(png.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a')
      // 2× de 40 + 200 (nomes) + 28 dias × 40 + 3 × 12 entre semanas + 90 (domingos) = 3052 px de largura
      expect(png.readUInt32BE(16)).toBe(3052)
      expect(png.readUInt32BE(20)).toBeGreaterThan(900)
      const textos = await page.evaluate(() => window.__textosCanvas)
      expect(textos).toContain('Escala 5x2 · 4 semanas')
      expect(textos).toContain('Pessoas no dia')
      expect(textos).toEqual(expect.arrayContaining(['Ana', 'Bruno', 'Carla', 'Zuleica', 'Semana 1', 'Semana 4']))
      expect(textos.filter((t) => t === 'T')).toHaveLength(4 * 4 * 5)
      expect(textos.filter((t) => t === 'F')).toHaveLength(4 * 4 * 2)
      const textoCorrido = textos.join(' ')
      expect(textoCorrido).toContain('Simulação: esta escala é um ponto de partida e não substitui orientação jurídica')
      expect(textoCorrido).toContain('emenda constitucional que acaba com a escala 6x1')
      expect(textoCorrido).toContain('Cobertura completa: sobram 6 dias-pessoa por semana.')

      await page.getByRole('button', { name: 'Imprimir / salvar PDF' }).click()
      const daEscala = () => page.evaluate(() => window.__impressoes.filter((r) => r.html.includes('e52-doc')).map((r) => ({ ...r })))
      await expect.poll(async () => (await daEscala()).length).toBe(1)
      await expect.poll(async () => (await daEscala())[0].imprimiu).toBe(true)
      const { html } = (await daEscala())[0]
      expect(html).toContain('size:A4 landscape')
      expect(html).toContain('class="e52-resultado')
      expect(html).toContain('Escala 5x2 · 4 semanas')
      expect(html).toContain('Zuleica')
      expect(html).toContain('emenda constitucional que acaba com a escala 6x1')
      for (const fora of ['site-header', 'site-footer', '<nav', 'Montar escala', 'Baixar imagem', 'Ver currículo', 'adsbygoogle']) {
        expect(html, `a impressão não pode ter "${fora}"`).not.toContain(fora)
      }

      // mostra a folha como ela sai na impressão
      const folha = await page.context().newPage()
      folha.on('pageerror', (e) => erros.push(String(e)))
      await folha.setViewportSize({ width: 1123, height: 794 })
      await folha.emulateMedia({ media: 'print' })
      await folha.setContent(html)
      await expect(folha.locator('table.e52-tabela tbody tr')).toHaveCount(4)
      await expect(folha.locator('.e52-so-impressao')).toBeVisible()
      await ev.print(folha, info, 'C4 · Exportar imagem e PDF', 'PNG de 3052 px com grade, nomes e aviso de simulação; a impressão abre em A4 deitado só com a escala e o aviso, sem menu, anúncio nem rodapé')
      await folha.close()
    })

    await test.step('C5 · Celular 360px', async () => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.reload()
      await expect(page.getByRole('button', { name: 'Montar escala' })).toBeVisible({ timeout: 30000 })
      await page.addStyleTag({ content: '.cookie-banner,nextjs-portal{display:none!important}' }).catch(() => {})
      await preencher(page, { funcionarios: '4', horas: '10', minimo: '2' })
      await montar(page)
      await expect(page.locator('table.e52-tabela tbody tr')).toHaveCount(4)

      for (const largura of [390, 360]) {
        await page.setViewportSize({ width: largura, height: 844 })
        const pagina = await page.evaluate(() => ({ rola: document.documentElement.scrollWidth, tela: document.documentElement.clientWidth }))
        expect(pagina.rola, `rolagem horizontal da página em ${largura}px`).toBeLessThanOrEqual(pagina.tela)

        // os campos ocupam a largura do formulário
        const form = await page.locator('form.tool-form').boundingBox()
        for (const rotulo of ['Número de funcionários', 'Horas abertas por dia', 'Salário mensal']) {
          const caixa = await page.getByLabel(rotulo).boundingBox()
          expect(caixa.width, rotulo).toBeGreaterThanOrEqual(form.width - 2)
        }

        // botões tocáveis e dentro da tela
        for (const nome of ['Montar escala', 'Baixar imagem (PNG)', 'Imprimir / salvar PDF']) {
          const botao = page.getByRole('button', { name: nome })
          const caixa = await botao.boundingBox()
          expect(caixa.height, nome).toBeGreaterThanOrEqual(44)
          expect(caixa.x).toBeGreaterThanOrEqual(0)
          expect(caixa.x + caixa.width, nome).toBeLessThanOrEqual(largura)
        }
        const curriculo = await page.getByRole('link', { name: 'Ver currículo e falar comigo', exact: true }).boundingBox()
        expect(curriculo.height).toBeGreaterThanOrEqual(44)
        expect(curriculo.x + curriculo.width).toBeLessThanOrEqual(largura)
      }

      // só a grade rola para o lado
      const regiao = grade(page)
      const medida = await regiao.evaluate((el) => ({ rola: el.scrollWidth, tela: el.clientWidth }))
      expect(medida.rola).toBeGreaterThan(medida.tela)
      await regiao.evaluate((el) => {
        el.scrollLeft = 400
      })
      expect(await regiao.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
      expect(await page.evaluate(() => window.scrollX)).toBe(0)
      await regiao.scrollIntoViewIfNeeded()
      await ev.print(page, info, 'C5 · Celular 360px', 'Em 390 e 360 px a página não rola para o lado; só a grade rola, os campos ocupam a largura toda e os botões têm 44 px de altura')
      await page.setViewportSize({ width: 1280, height: 900 })
    })

    await test.step('C6 · Rodízio de domingos', async () => {
      await page.getByLabel('Nomes da equipe').fill('')
      await preencher(page, { funcionarios: '5', horas: '10', minimo: '2' })
      await montar(page)
      await expect(page.locator('table.e52-tabela tbody tr')).toHaveCount(5)
      const matriz = await lerGrade(page)
      conferirCincoPorDois(matriz)

      const domingos = matriz.map((pessoa) => pessoa.filter((semana) => semana[6] === 'trabalha').length)
      for (const total of domingos) expect(total).toBeLessThan(4)
      expect(Math.max(...domingos) - Math.min(...domingos)).toBeLessThanOrEqual(1)
      // a coluna "Domingos trabalhados" bate com a grade
      await expect(page.locator('table.e52-tabela tbody td.e52-tot')).toHaveText(domingos.map((n) => `${n} de 4`))
      // as folgas ficam equilibradas entre os dias: no máximo 1 pessoa de diferença em cada semana
      const cobertura = (await lerCobertura(page)).map(Number)
      for (let w = 0; w < 4; w++) {
        const semana = cobertura.slice(w * 7, w * 7 + 7)
        expect(Math.max(...semana) - Math.min(...semana)).toBeLessThanOrEqual(1)
        expect(semana.reduce((a, b) => a + b, 0)).toBe(25)
      }
      await expect(page.locator('table.e52-tabela td.e52-abaixo')).toHaveCount(0)
      await page.locator('table.e52-tabela thead th.e52-dom').first().scrollIntoViewIfNeeded()
      await ev.print(page, info, 'C6 · Rodízio de domingos', `5 pessoas: domingos trabalhados ${domingos.join(', ')} de 4; ninguém trabalha todos e a diferença é no máximo 1; cada linha tem 5 dias por semana`)
    })

    await test.step('Fecha 1 dia: o dia fechado conta como folga', async () => {
      await preencher(page, { funcionarios: '6', dias: '6', horas: '9', minimo: '4' })
      await page.getByLabel('Dia em que fecha').selectOption({ label: 'Segunda' })
      await montar(page)
      const matriz = await lerGrade(page)
      expect(matriz).toHaveLength(6)
      conferirCincoPorDois(matriz)
      for (const pessoa of matriz) for (const semana of pessoa) expect(semana[0]).toBe('fechado')
      const cobertura = await lerCobertura(page)
      for (let w = 0; w < 4; w++) expect(cobertura[w * 7]).toBe('–')
      // 4 × 6 = 24 de demanda contra 30 disponíveis
      await expect(page.locator('.e52-status')).toContainText('sobram 6 dias-pessoa por semana')
      await expect(page.locator('table.e52-tabela td.e52-abaixo')).toHaveCount(0)
    })

    await test.step('Sem erro de JavaScript', async () => {
      expect(erros, erros.join(' | ')).toHaveLength(0)
    })
    ok = true
  } finally {
    ev.salvar(ok)
  }
})
