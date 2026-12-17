import { test, expect } from '@playwright/test'
import { novaEvidencia } from './evidencia.js'

// Prompt Certo: escolhe o objetivo e as opções, confere o prompt exato, a trava de identidade,
// o limite do texto livre, o idioma, a cópia (com e sem permissão) e o uso no celular sem rede.

const URL = '/ferramentas/prompt-certo-foto-ia'
const NOME = 'Prompt Certo: pedido de IA para sua foto'

const TRAVA_ROSTO =
  'Importante: mantenha o rosto, os traços e a expressão da pessoa da foto enviada, sem alterar a identidade. Mesmo formato de rosto, olhos, nariz, boca, tom de pele e idade aparente: ela precisa ser reconhecida de imediato.'
const TRAVA_COMODO_EN =
  'Important: keep the room structure from the uploaded photo. Same layout, walls, windows, doors, floor and ceiling, in the same place and with the same camera perspective.'
const AVISO = 'O resultado depende da IA que você usar. Envie sua foto direto na IA, nada passa por este site.'

// Requisições que não vêm da ferramenta: código do próprio Next, anúncio e métricas da página.
const DE_FORA_DA_FERRAMENTA = /\/_next\/|[?&]_rsc=|googlesyndication|doubleclick|google-analytics|googletagmanager|adtrafficquality|googleadservices|gstatic|fundingchoices/

test('Ferramenta · Prompt Certo: pedido de IA para sua foto', async ({ page }, info) => {
  info.annotations.push({
    type: 'O que este teste faz',
    description:
      'Confere a página no catálogo, monta prompts de 4 objetivos com o texto exato esperado, corta o texto livre em 200 caracteres, troca para inglês, copia com e sem permissão da área de transferência e usa no celular sem nenhuma requisição de rede da ferramenta.',
  })
  const ev = novaEvidencia('ferramenta', 'prompt-certo-foto-ia', NOME)
  const erros = []
  page.on('pageerror', (e) => erros.push(String(e)))

  const prompt = page.getByLabel('Seu prompt pronto', { exact: true })
  const livre = page.getByLabel('Detalhe extra (opcional)', { exact: true })
  const copiar = page.getByRole('button', { name: /^(Copiar prompt|Copiado!)$/ })
  const objetivo = (nome) => page.getByRole('radio', { name: nome })
  const idioma = (nome) => page.getByRole('group', { name: 'Idioma do prompt' }).getByRole('radio', { name: nome, exact: true })
  const campo = (rotulo) => page.getByLabel(rotulo, { exact: true })
  // O que a pessoa vê ao colar num campo de texto: o Windows guarda as quebras como \r\n
  // na área de transferência, e todo campo de texto as converte de volta para \n.
  const colarNumCampo = async () => (await page.evaluate(() => navigator.clipboard.readText())).replace(/\r\n?/g, '\n')
  const esconderAvisos = () => page.addStyleTag({ content: '.cookie-banner,nextjs-portal{display:none!important}' }).catch(() => {})

  let ok = false
  try {
    await test.step('C1 · Gerar prompt de foto anos 80', async () => {
      // A ferramenta aparece na lista e na categoria "Geradores e documentos".
      await page.goto('/ferramentas')
      const categoria = page.locator('section#geradores')
      await expect(categoria.getByRole('heading', { level: 2 })).toHaveText('Geradores e documentos')
      await expect(categoria.locator(`a[href="${URL}"]`)).toHaveCount(1)
      await expect(categoria.locator(`a[href="${URL}"]`)).toContainText(NOME)

      await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
      await page.goto(URL)
      await expect(prompt).toBeVisible({ timeout: 30000 })
      await esconderAvisos()
      await expect(page).toHaveTitle(/Prompt para Foto com IA: Monte e Copie Grátis/)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(NOME)
      await expect(page.locator('.steps-list li')).toHaveCount(4)
      await expect(page.getByRole('heading', { name: 'Sobre a ferramenta' })).toBeVisible()
      await expect(page.locator('.faq details')).toHaveCount(6)
      await expect(page.locator('.privacy-note')).toContainText('Nenhuma foto é enviada nem gerada por este site')

      // 7 objetivos, idioma padrão em português, aviso exato.
      await expect(page.getByRole('radio')).toHaveCount(9) // 7 objetivos + 2 idiomas
      for (const nome of ['Foto anos 80', 'Foto profissional', 'Restaurar foto antiga', 'Caricatura', 'Foto em família', 'Transformar em desenho', 'Decorar ambiente']) {
        await expect(objetivo(nome)).toHaveCount(1)
      }
      await expect(idioma('Português')).toBeChecked()
      await expect(idioma('Inglês')).not.toBeChecked()
      await expect(page.getByText(AVISO, { exact: true })).toBeVisible()

      await objetivo('Foto anos 80').check()
      await expect(objetivo('Foto anos 80')).toBeChecked()
      // Anos 80 tem 4 campos, cada um com padrão e exemplo.
      await expect(campo('Estilo da foto')).toHaveValue('estudio')
      await expect(campo('Roupa')).toHaveValue('jeans')
      await expect(campo('Cabelo')).toHaveValue('volume')
      await expect(campo('Cor e acabamento')).toHaveValue('saturada')
      await expect(page.getByText('Ex.: jaqueta jeans com ombreiras.', { exact: true })).toBeVisible()

      const esperado = [
        'Transforme a foto enviada em uma foto dos anos 80, no estilo retrato de estúdio com fundo de laser colorido.',
        'Roupa: jaqueta jeans com ombreiras. Cabelo: volumoso com permanente. Cor e acabamento: cores fortes com grão de filme, com a textura de uma foto analógica da época.',
        TRAVA_ROSTO,
      ].join('\n')
      await expect(prompt).toHaveValue(esperado)

      await copiar.click()
      await expect(copiar).toHaveText('Copiado!')
      expect(await colarNumCampo()).toBe(esperado)
      await ev.print(page, info, 'C1 · Gerar prompt de foto anos 80', 'Prompt em português com estilo anos 80 e a trava de rosto; botão mostra "Copiado!" e o texto copiado é idêntico à prévia')
    })

    await test.step('C2 · Prompt muda ao alterar as opções', async () => {
      await page.evaluate(() => {
        window.__semRecarregar = true
      })
      await objetivo('Foto profissional').check()
      await expect(campo('Fundo')).toHaveValue('cinza')
      await campo('Fundo').selectOption({ label: 'Escritório claro' })
      await expect.poll(() => prompt.inputValue()).toContain('Fundo: escritório claro, desfocado.')
      await livre.fill('camisa azul')
      await expect(page.getByText('11/200', { exact: true })).toBeVisible()

      await expect(prompt).toHaveValue(
        [
          'Transforme a foto enviada em uma foto profissional para perfil do LinkedIn.',
          'Roupa: blazer escuro e camisa clara. Fundo: escritório claro, desfocado. Enquadramento: do peito para cima, postura natural, luz suave de estúdio e foco nítido, como num ensaio fotográfico profissional.',
          'Detalhe extra: camisa azul.',
          TRAVA_ROSTO,
        ].join('\n'),
      )
      expect(await page.evaluate(() => window.__semRecarregar)).toBe(true)
      // O botão "Copiado!" do cenário anterior não vale para o prompt novo.
      await expect(copiar).toHaveText('Copiar prompt')
      await ev.print(page, info, 'C2 · Prompt muda ao alterar as opções', 'Foto profissional com fundo "escritório claro" e "camisa azul" no prompt, atualizado sem recarregar e com a trava de rosto')
    })

    await test.step('C3 · Texto livre acima do limite', async () => {
      await objetivo('Caricatura').check()
      // O texto livre é o mesmo para todos os objetivos: limpa antes de colar.
      await livre.fill('')
      await expect(page.getByText('0/200', { exact: true })).toBeVisible()

      let colar = ''
      while (colar.length < 340) colar += 'linha de teste com quebra\n\n'
      colar += 'FIMDOTEXTO'
      expect(colar.length).toBeGreaterThanOrEqual(350)
      await livre.focus()
      await page.keyboard.insertText(colar)

      await expect(livre).toHaveValue(colar.slice(0, 200))
      await expect(page.getByText('200/200', { exact: true })).toBeVisible()

      const limpo = colar.slice(0, 200).replace(/\s+/g, ' ').trim()
      await expect(prompt).toHaveValue(
        [
          'Crie uma caricatura da pessoa da foto enviada, em desenho digital colorido, com exagero médio: cabeça grande e corpo pequeno. Fundo liso colorido.',
          'O exagero é só nas proporções: os traços que fazem a pessoa ser reconhecida continuam os mesmos.',
          `Detalhe extra: ${limpo}.`,
          TRAVA_ROSTO,
        ].join('\n'),
      )
      const valor = await prompt.inputValue()
      expect(valor).not.toContain('FIMDOTEXTO')
      expect(valor).not.toMatch(/\n\s*\n/)
      for (const linha of valor.split('\n')) expect(linha.trim()).toBe(linha)
      await ev.print(page, info, 'C3 · Texto livre acima do limite', '350 caracteres colados viram 200 (contador 200/200) e o prompt não tem linha em branco nem texto além do limite')
    })

    await test.step('C4 · Idioma em inglês e decorar ambiente', async () => {
      await livre.fill('')
      await objetivo('Decorar ambiente').check()
      await idioma('Inglês').check()
      await expect(idioma('Inglês')).toBeChecked()
      await expect(prompt).toHaveValue(
        [
          'Redecorate the room in the uploaded photo (living room) in a modern minimalist style, with neutral tones (beige, white and gray).',
          'You may change: furniture, rug, curtains and lighting. Make it a realistic photo, like in an interior design magazine, with natural light.',
          TRAVA_COMODO_EN,
        ].join('\n'),
      )
      const valor = await prompt.inputValue()
      expect(valor).not.toMatch(/face|rosto/i)

      // Voltando ao português a trava continua sendo a do cômodo.
      await idioma('Português').check()
      await expect
        .poll(() => prompt.inputValue())
        .toContain('Importante: mantenha a estrutura do cômodo da foto enviada. Mesmo layout, paredes, janelas, portas, piso e teto, no mesmo lugar e na mesma perspectiva da câmera.')
      expect(await prompt.inputValue()).not.toContain('rosto')
      await idioma('Inglês').check()
      await expect.poll(() => prompt.inputValue()).toContain(TRAVA_COMODO_EN)
      await ev.print(page, info, 'C4 · Idioma em inglês e decorar ambiente', 'Prompt em inglês para decorar a sala, com a trava de manter a estrutura do cômodo (layout, paredes, janelas) no lugar da trava de rosto')
      await idioma('Português').check()
    })

    await test.step('C5 · Cópia bloqueada pelo navegador', async () => {
      await objetivo('Transformar em desenho').check()
      await page.evaluate(() => {
        Object.defineProperty(navigator, 'clipboard', {
          configurable: true,
          value: { writeText: () => Promise.reject(new DOMException('Bloqueado', 'NotAllowedError')) },
        })
      })
      await copiar.click()
      await expect(copiar).toHaveText('Copiar prompt')
      await expect(page.getByText('O navegador bloqueou a cópia automática. O texto já está selecionado: aperte Ctrl+C', { exact: false })).toBeVisible()
      const selecao = await prompt.evaluate((el) => ({
        foco: document.activeElement === el,
        inicio: el.selectionStart,
        fim: el.selectionEnd,
        total: el.value.length,
      }))
      expect(selecao.foco).toBe(true)
      expect(selecao.inicio).toBe(0)
      expect(selecao.fim).toBe(selecao.total)
      expect(selecao.total).toBeGreaterThan(100)
      expect(await prompt.inputValue()).toBe(
        [
          'Transforme a foto enviada em um desenho no estilo animação 3D de cinema. Fundo: o mesmo fundo da foto, redesenhado no mesmo estilo. Cores vivas.',
          'Mantenha a pose, a roupa e a composição da foto.',
          TRAVA_ROSTO,
        ].join('\n'),
      )
      await ev.print(page, info, 'C5 · Cópia bloqueada pelo navegador', 'Sem permissão de cópia a página não quebra: o prompt fica todo selecionado e aparece o aviso para copiar com Ctrl+C')
    })

    await test.step('C6 · Uso no celular e sem rede', async () => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto(URL)
      await expect(prompt).toBeVisible({ timeout: 30000 })
      await esconderAvisos()
      // Deixa a página terminar de carregar antes de começar a vigiar a rede.
      await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {})

      const requisicoes = []
      page.on('request', (req) => requisicoes.push({ url: req.url(), metodo: req.method(), corpo: req.postData() || '' }))

      await objetivo('Restaurar foto antiga').check()
      await campo('Cor').selectOption({ label: 'Manter em preto e branco' })
      await campo('Acabamento').selectOption({ label: 'Nítido como uma foto atual' })
      const esperado = [
        'Restaure a foto antiga enviada. Corrija riscos, manchas, rasgos e desbotamento. Cor: manter em preto e branco. Acabamento: nítido como uma foto atual.',
        'Não invente detalhes que não existem na foto original e não mude roupas, fundo nem pose.',
        TRAVA_ROSTO,
      ].join('\n')
      await expect(prompt).toHaveValue(esperado)
      await copiar.click()
      await expect(copiar).toHaveText('Copiado!')
      expect(await colarNumCampo()).toBe(esperado)

      // Nenhuma requisição da ferramenta, e nada do prompt sai do aparelho.
      const daFerramenta = requisicoes.filter((r) => !DE_FORA_DA_FERRAMENTA.test(r.url))
      expect(daFerramenta.map((r) => `${r.metodo} ${r.url}`)).toEqual([])
      const comPrompt = requisicoes.filter((r) => /Restaure|preto e branco|preto%20e%20branco|mantenha/i.test(`${r.url} ${r.corpo}`))
      expect(comPrompt.map((r) => r.url)).toEqual([])

      // Sem rolagem horizontal.
      const largura = await page.evaluate(() => ({ conteudo: document.documentElement.scrollWidth, tela: window.innerWidth }))
      expect(largura.conteudo).toBeLessThanOrEqual(largura.tela)

      // Alvos de toque com pelo menos 44 px de altura.
      const alvos = [
        ['Copiar prompt', copiar],
        ['Voltar ao padrão', page.getByRole('button', { name: 'Voltar ao padrão' })],
        ['Detalhe extra', livre],
        ['O que corrigir', campo('O que corrigir')],
        ['Cor', campo('Cor')],
        ['Acabamento', campo('Acabamento')],
        ['Português', idioma('Português')],
        ['Inglês', idioma('Inglês')],
        ['Restaurar foto antiga', objetivo('Restaurar foto antiga')],
        ['Decorar ambiente', objetivo('Decorar ambiente')],
      ]
      for (const [nome, alvo] of alvos) {
        const caixa = await alvo.boundingBox()
        expect(caixa, `${nome} sem caixa`).not.toBeNull()
        expect(caixa.height, `${nome} com ${caixa.height}px de altura`).toBeGreaterThanOrEqual(44)
        expect(caixa.x + caixa.width, `${nome} passa da tela`).toBeLessThanOrEqual(390)
      }
      await prompt.scrollIntoViewIfNeeded()
      await ev.print(page, info, 'C6 · Uso no celular e sem rede', 'Em 390 px, restaurar foto em preto e branco: sem rolagem horizontal, alvos com 44 px ou mais e nenhuma requisição de rede ao montar ou copiar')
    })

    await test.step('Sem erro de JavaScript', async () => {
      expect(erros, erros.join(' | ')).toHaveLength(0)
    })
    ok = true
  } finally {
    ev.salvar(ok)
  }
})
