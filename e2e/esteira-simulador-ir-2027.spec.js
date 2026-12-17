import { test, expect } from '@playwright/test'
import { novaEvidencia } from './evidencia.js'

// Simulador do IR 2027 (ano-base 2026): fontes de renda, deduções, tabela anual, redutor da Lei 15.270/2025 e saldo.
// Valores esperados calculados à mão com a tabela anual 2026 e o redutor 8.429,73 − 0,095575 × rendimento.

const URL = '/ferramentas/simulador-ir-2027'
const esc = (texto) => texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
// brl() usa espaço não separável depois do R$, por isso \s.
const reais = (valor) => new RegExp(`^R\\$\\s${esc(valor)}$`)
const menos = (valor) => new RegExp(`^−\\sR\\$\\s${esc(valor)}$`)
const contem = (texto) => new RegExp(esc(texto).replace(/ /g, '\\s'))

test('Ferramenta · Simulador do IR 2027 (ano-base 2026)', async ({ page }, info) => {
  info.annotations.push({
    type: 'O que este teste faz',
    description:
      'Simula uma fonte isenta com restituição, dois empregos que somados saem da isenção, renda acima do teto do redutor, entradas inválidas, o limite de 1 a 5 fontes e a tela de celular, conferindo cada valor em reais.',
  })
  const ev = novaEvidencia('ferramenta', 'simulador-ir-2027', 'Simulador do IR 2027 (ano-base 2026)')
  const erros = []
  page.on('pageerror', (e) => erros.push(String(e)))

  const fonte = (n) => page.getByRole('group', { name: `Fonte ${n}` })
  const fontes = page.getByRole('group', { name: /^Fonte \d/ })
  const rendimento = (n) => fonte(n).getByLabel('Rendimento tributável no ano')
  const inss = (n) => fonte(n).getByLabel('INSS retido no ano')
  const irRetido = (n) => fonte(n).getByLabel('IR retido na fonte no ano')
  const adicionar = page.getByRole('button', { name: 'Adicionar fonte' })
  const saldoTitulo = page.locator('.ir-saldo > span')
  const saldoValor = page.locator('.ir-saldo > strong')
  const stat = (rotulo) => page.locator('.stat').filter({ hasText: rotulo }).locator('strong')
  const linha = (rotulo) => page.locator('.tool-result .rows').first().locator('.row').filter({ hasText: rotulo }).locator('strong')
  const avisos = page.locator('.tool-result .notice.warn')
  const erroGeral = page.locator('.tool-result .notice.error')
  const legal = page.locator('.ir-legal')

  const abrir = async () => {
    await page.goto(URL)
    await expect(fonte(1)).toBeVisible({ timeout: 30000 })
    await page.addStyleTag({ content: '.cookie-banner,nextjs-portal{display:none!important}' }).catch(() => {})
  }

  let ok = false
  try {
    await test.step('C1 · Uma fonte isenta, com retido e restituição', async () => {
      await abrir()
      await expect(page.getByRole('heading', { level: 1 })).toContainText('Simulador do IR 2027')
      await expect(fontes).toHaveCount(1)
      await expect(page.locator('.ir-saldo')).toHaveCount(0)
      await rendimento(1).fill('54.000,00')
      await inss(1).fill('4.000,00')
      await irRetido(1).fill('600,00')
      await expect(page.getByLabel('Dependentes')).toHaveValue('0')

      await expect(saldoTitulo).toHaveText('Restituição')
      await expect(saldoValor).toHaveText(reais('600,00'))
      await expect(stat('Rendimento total')).toHaveText(reais('54.000,00'))
      await expect(stat('Imposto devido')).toHaveText(reais('0,00'))
      await expect(stat('Imposto já retido')).toHaveText(reais('600,00'))
      // Simplificado (20% = 10.800) vence o INSS (4.000); base 43.200 dá 1.750,09 pela tabela, zerado pelo redutor.
      await expect(linha('Dedução usada: Desconto simplificado')).toHaveText(menos('10.800,00'))
      await expect(linha('Base de cálculo')).toHaveText(reais('43.200,00'))
      await expect(linha('Imposto pela tabela anual (faixa de 15%)')).toHaveText(reais('1.750,09'))
      await expect(linha('Redutor da Lei 15.270/2025')).toHaveText(menos('1.750,09'))
      await expect(linha('Imposto devido')).toHaveText(reais('0,00'))
      await expect(linha('Imposto já retido na fonte')).toHaveText(menos('600,00'))
      await expect(page.locator('.tool-result .rows').first().locator('.row.total')).toHaveText(/Restituição\s*R\$\s600,00/)
      await expect(page.locator('.ir-explica')).toContainText(contem('ficou em até R$ 60.000,00, o redutor zera o imposto'))
      await expect(page.locator('.tool-result')).not.toContainText('Imposto a pagar')
      await expect(avisos).toHaveCount(0)
      await expect(legal).toContainText('Estimativa sem valor oficial')
      await expect(legal).toContainText('Lei 15.270/2025')
      await expect(legal).toContainText('ano-base 2026')
      await ev.print(page, info, 'C1 · Uma fonte isenta, com retido e restituição', 'R$ 54 mil no ano: imposto de R$ 1.750,09 zerado pelo redutor e restituição dos R$ 600,00 retidos')
    })

    await test.step('C2 · Dois empregos que somados saem da isenção', async () => {
      await abrir()
      await rendimento(1).fill('40.000,00')
      await irRetido(1).fill('0')
      await adicionar.click()
      await expect(fontes).toHaveCount(2)
      await expect(rendimento(2)).toBeFocused()
      await rendimento(2).fill('40.000,00')
      await irRetido(2).fill('0')

      await expect(stat('Rendimento total')).toHaveText(reais('80.000,00'))
      await expect(linha('Dedução usada: Desconto simplificado')).toHaveText(menos('16.000,00'))
      await expect(linha('Base de cálculo')).toHaveText(reais('64.000,00'))
      await expect(linha('Imposto pela tabela anual (faixa de 27,5%)')).toHaveText(reais('6.695,34'))
      // Redutor parcial: 8.429,73 − 0,095575 × 80.000 = 783,73.
      await expect(linha('Redutor da Lei 15.270/2025')).toHaveText(menos('783,73'))
      await expect(linha('Imposto devido')).toHaveText(reais('5.911,61'))
      await expect(stat('Imposto devido')).toHaveText(reais('5.911,61'))
      await expect(stat('Imposto já retido')).toHaveText(reais('0,00'))
      await expect(saldoTitulo).toHaveText('Imposto a pagar')
      await expect(saldoValor).toHaveText(reais('5.911,61'))
      await expect(page.locator('.ir-explica')).toContainText(contem('8.429,73 − 0,095575 × 80.000 = R$ 783,73'))
      await expect(avisos).toHaveCount(1)
      await expect(avisos).toContainText(contem('cada fonte sozinha fica abaixo de R$ 60.000,00'))
      await expect(avisos).toContainText(contem('os rendimentos são somados (R$ 80.000,00)'))
      await expect(avisos).toContainText(contem('imposto devido de R$ 5.911,61 mesmo com cada salário isento'))
      await ev.print(page, info, 'C2 · Dois empregos que somados saem da isenção', 'R$ 40 mil + R$ 40 mil: redutor parcial de R$ 783,73, R$ 5.911,61 a pagar e o aviso de que cada fonte sozinha seria isenta')
    })

    await test.step('C3 · Rendimento acima do teto do redutor', async () => {
      await abrir()
      await rendimento(1).fill('120.000,00')
      await inss(1).fill('10.000,00')
      await irRetido(1).fill('9.000,00')

      await expect(stat('Rendimento total')).toHaveText(reais('120.000,00'))
      // Simplificado no teto (17.640) vence o INSS (10.000): base 102.360 × 27,5% − 10.904,66 = 17.244,34.
      await expect(linha('Dedução usada: Desconto simplificado (20%)')).toHaveText(menos('17.640,00'))
      await expect(linha('Base de cálculo')).toHaveText(reais('102.360,00'))
      await expect(linha('Imposto pela tabela anual (faixa de 27,5%)')).toHaveText(reais('17.244,34'))
      await expect(linha('Redutor da Lei 15.270/2025')).toHaveText(menos('0,00'))
      await expect(linha('Imposto devido')).toHaveText(reais('17.244,34'))
      await expect(linha('Imposto já retido na fonte')).toHaveText(menos('9.000,00'))
      await expect(saldoTitulo).toHaveText('Imposto a pagar')
      await expect(saldoValor).toHaveText(reais('8.244,34'))
      await expect(page.locator('.ir-explica')).toContainText(contem('Acima de R$ 88.200,00 de rendimento no ano não há redutor'))
      await expect(avisos).toHaveCount(0)

      await page.getByText('Comparar desconto simplificado e deduções legais').click()
      const escolhido = page.locator('.ir-modelo.escolhido')
      await expect(escolhido).toHaveCount(1)
      await expect(escolhido).toContainText('Desconto simplificado')
      await expect(escolhido).toContainText('Melhor opção')
      await expect(escolhido).toContainText(contem('Imposto devido: R$ 17.244,34'))
      const legais = page.locator('.ir-modelo').filter({ hasText: 'Deduções legais' })
      await expect(legais).toContainText(contem('Dedução: R$ 10.000,00'))
      await expect(legais).toContainText(contem('Imposto devido: R$ 19.345,34'))
      await expect(page.locator('.ir-detalhes')).toContainText(contem('muda o imposto em R$ 2.101,00'))
      await ev.print(page, info, 'C3 · Rendimento acima do teto do redutor', 'R$ 120 mil: sem redutor, simplificado escolhido (R$ 17.244,34 contra R$ 19.345,34) e R$ 8.244,34 a pagar após os R$ 9.000 retidos')
    })

    await test.step('C4 · Entrada inválida', async () => {
      await abrir()
      await rendimento(1).fill('abc')
      await irRetido(1).fill('R$ -500')

      await expect(erroGeral).toHaveCount(1)
      await expect(erroGeral).toHaveAttribute('role', 'alert')
      await expect(erroGeral).toContainText('O rendimento tributável da fonte 1 não é um número válido')
      await expect(erroGeral).toContainText('Há mais 1 campo(s) para corrigir')
      await expect(fonte(1).locator('.ir-erro')).toHaveText([
        'O rendimento tributável da fonte 1 não é um número válido. Use só números, como 54.000,00.',
        'O IR retido da fonte 1 não pode ser negativo.',
      ])
      await expect(rendimento(1)).toHaveAttribute('aria-invalid', 'true')
      await expect(irRetido(1)).toHaveAttribute('aria-invalid', 'true')
      await expect(inss(1)).not.toHaveAttribute('aria-invalid', 'true')
      await expect(page.locator('.ir-saldo')).toHaveCount(0)
      await expect(page.locator('.stats')).toHaveCount(0)
      await expect(page.locator('main')).not.toContainText('NaN')
      await expect(legal).toBeVisible()
      await ev.print(page, info, 'C4 · Entrada inválida', 'Com "abc" no rendimento e R$ -500 no IR retido, a tela mostra os dois erros em português e nenhum saldo')

      await rendimento(1).fill('54.000,00')
      await irRetido(1).fill('600,00')
      await expect(erroGeral).toHaveCount(0)
      await expect(fonte(1).locator('.ir-erro')).toHaveCount(0)
      await expect(saldoTitulo).toHaveText('Restituição')
      await expect(saldoValor).toHaveText(reais('600,00'))
      await expect(page.locator('main')).not.toContainText('NaN')
      await ev.print(page, info, 'C4 · Entrada inválida corrigida', 'Depois de corrigir para R$ 54.000 e R$ 600, os erros somem e aparece a restituição de R$ 600,00')
    })

    await test.step('C5 · Adicionar e remover fontes (limites)', async () => {
      await abrir()
      await expect(page.getByRole('button', { name: 'Remover fonte 1' })).toBeDisabled()
      await rendimento(1).fill('11.000')
      for (let n = 2; n <= 5; n++) {
        await adicionar.click()
        await expect(fontes).toHaveCount(n)
        await rendimento(n).fill(`${10 + n}.000`)
      }
      await expect(adicionar).toBeDisabled()
      await expect(page.getByText('Limite de 5 fontes atingido.')).toBeVisible()
      await adicionar.click({ force: true })
      await expect(fontes).toHaveCount(5)
      await expect(stat('Rendimento total')).toHaveText(reais('65.000,00'))
      await ev.print(page, info, 'C5 · Limite de 5 fontes', 'Com 5 fontes o botão de adicionar fica desativado e aparece o aviso de limite')

      await page.getByRole('button', { name: 'Remover fonte 3' }).click()
      await expect(fontes).toHaveCount(4)
      await expect(rendimento(1)).toHaveValue('11.000')
      await expect(rendimento(2)).toHaveValue('12.000')
      await expect(rendimento(3)).toHaveValue('14.000')
      await expect(rendimento(4)).toHaveValue('15.000')
      await expect(stat('Rendimento total')).toHaveText(reais('52.000,00'))
      await expect(adicionar).toBeEnabled()

      for (const n of [4, 3, 2]) await page.getByRole('button', { name: `Remover fonte ${n}` }).click()
      await expect(fontes).toHaveCount(1)
      await expect(rendimento(1)).toHaveValue('11.000')
      await expect(page.getByRole('button', { name: 'Remover fonte 1' })).toBeDisabled()
      await expect(stat('Rendimento total')).toHaveText(reais('11.000,00'))
      await expect(saldoTitulo).toHaveText('Sem imposto a pagar')
      await expect(saldoValor).toHaveText(reais('0,00'))
      await ev.print(page, info, 'C5 · Adicionar e remover fontes (limites)', 'Removida a fonte 3, as outras mantêm os valores; com 1 fonte o botão Remover fica desativado')
    })

    await test.step('C6 · Tela de celular', async () => {
      await page.setViewportSize({ width: 390, height: 844 })
      await abrir()
      await rendimento(1).fill('70.000,00')
      await adicionar.click()
      await rendimento(2).fill('30.000,00')

      // 100.000 − 17.640 = 82.360 × 27,5% − 10.904,66 = 11.744,34, sem redutor.
      await expect(stat('Rendimento total')).toHaveText(reais('100.000,00'))
      await expect(linha('Redutor da Lei 15.270/2025')).toHaveText(menos('0,00'))
      await expect(saldoTitulo).toHaveText('Imposto a pagar')
      await expect(saldoValor).toHaveText(reais('11.744,34'))
      await expect(avisos).toHaveCount(1)
      await expect(avisos).toContainText(contem('os rendimentos são somados (R$ 100.000,00)'))
      await expect(avisos).toContainText('ficar sem o redutor da Lei 15.270/2025')

      const largura = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, tela: window.innerWidth }))
      expect(largura.doc).toBeLessThanOrEqual(largura.tela)

      for (const alvo of [adicionar, rendimento(2), page.getByRole('button', { name: 'Remover fonte 2' })]) {
        const caixa = await alvo.boundingBox()
        expect(caixa.x).toBeGreaterThanOrEqual(0)
        expect(caixa.x + caixa.width).toBeLessThanOrEqual(390)
        expect(caixa.height).toBeGreaterThanOrEqual(36)
      }
      const botao = await adicionar.boundingBox()
      expect(botao.width).toBeGreaterThan(300)

      for (const bloco of [page.locator('.ir-saldo'), avisos, legal]) {
        await bloco.scrollIntoViewIfNeeded()
        await expect(bloco).toBeInViewport()
        const caixa = await bloco.boundingBox()
        expect(caixa.x).toBeGreaterThanOrEqual(0)
        expect(caixa.x + caixa.width).toBeLessThanOrEqual(390)
      }
      await page.locator('.ir-saldo').scrollIntoViewIfNeeded()
      await ev.print(page, info, 'C6 · Tela de celular', 'Em 390 px: R$ 70 mil + R$ 30 mil dão R$ 11.744,34 a pagar, com o aviso de soma e o aviso legal legíveis e sem rolagem horizontal')

      await page.setViewportSize({ width: 375, height: 667 })
      const estreita = await page.evaluate(() => ({ doc: document.documentElement.scrollWidth, tela: window.innerWidth }))
      expect(estreita.doc).toBeLessThanOrEqual(estreita.tela)
    })

    await test.step('Sem erro de JavaScript', async () => {
      expect(erros, erros.join(' | ')).toHaveLength(0)
    })
    ok = true
  } finally {
    ev.salvar(ok)
  }
})
