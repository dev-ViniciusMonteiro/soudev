import { test, expect } from '@playwright/test'
import { novaEvidencia } from './evidencia.js'

// Pipa no Fio (H-005): controle de um toque, Desafio do dia com semente, link de desafio (#d=semente.pontos.apelido),
// link malicioso ignorado, compartilhar, tela de celular e recorde no localStorage (inclusive bloqueado).
//
// Para chegar a N pontos sem depender de reflexo, o teste liga um "piloto" dentro da página que aperta e solta
// Espaço de verdade (eventos de teclado no window, o mesmo caminho do jogador), mirando o meio da folga do próximo
// obstáculo. Ao chegar na pontuação pedida, ele mira de propósito nos fios do próximo obstáculo para perder ali.
// O piloto também anota cada obstáculo que aparece (tipo, posição e folga) para comparar fases.

const JOGO = '/jogar/pipa-no-fio/index.html'
const URL_JOGO = /\/jogar\/pipa-no-fio\/index\.html/

/** Liga o piloto: joga até `alvo` pontos e então bate no próximo obstáculo. */
async function pilotar(alvo, frame) {
  await frame.evaluate((alvo) => {
    window.__piloto?.parar()
    let apertado = false
    let ativo = true
    const tecla = (tipo) => window.dispatchEvent(new KeyboardEvent(tipo, { code: 'Space', key: ' ', bubbles: true }))
    const anotar = (p) => {
      if (!window.__vistos || window.__vistos.semente !== p.semente || window.__vistos.partida !== p) window.__vistos = { semente: p.semente, partida: p, lista: [] }
      for (const o of p.obstaculos) window.__vistos.lista[o.i] = { tipo: o.tipo, x: o.x, topo: o.topo, base: o.base }
    }
    const laco = () => {
      if (!ativo) return
      const p = partida
      if (!p || (estado !== 'jogando' && estado !== 'pronto')) {
        if (apertado) tecla('keyup')
        ativo = false
        return
      }
      // Parada esperando o primeiro toque: aperta para soltar a pipa (como o jogador faria).
      if (estado === 'pronto') {
        if (!apertado) (tecla('keydown'), (apertado = true))
        requestAnimationFrame(laco)
        return
      }
      anotar(p)
      const ob = p.obstaculos.find((o) => o.dir >= p.dist - PIPA.raio)
      const mira = p.pontos >= alvo ? (ob ? ob.topo - 60 : 0) : ob ? (ob.topo + ob.base) / 2 : 280
      const quer = p.pipa.y + p.pipa.vy * 0.08 > mira
      if (quer && !apertado) (tecla('keydown'), (apertado = true))
      else if (!quer && apertado) (tecla('keyup'), (apertado = false))
      requestAnimationFrame(laco)
    }
    window.__piloto = { parar() { ativo = false; if (apertado) tecla('keyup') } }
    requestAnimationFrame(laco)
  }, alvo)
}

/** Os 3 primeiros obstáculos anotados pelo piloto. */
const tresPrimeiros = (frame) => frame.evaluate(() => window.__vistos.lista.slice(0, 3))

/** Mede, por ~350 ms, a menor velocidade vertical da pipa (negativa = subindo) enquanto `acao` acontece. */
async function menorVyDurante(frame, acao) {
  const medir = frame.evaluate(() => new Promise((res) => {
    let min = Infinity
    const t0 = performance.now()
    const f = () => {
      if (partida) min = Math.min(min, partida.pipa.vy)
      if (performance.now() - t0 < 350) requestAnimationFrame(f)
      else res(min)
    }
    requestAnimationFrame(f)
  }))
  await acao()
  return medir
}

const estadoDe = (frame) => frame.evaluate(() => estado)
const pipaY = (frame) => frame.evaluate(() => partida.pipa.y)

/** Espera a tela de fim e devolve a semente mostrada em "Fase N". */
async function esperarFim(frame, pontos, timeout = 120000) {
  await expect(frame.getByRole('heading', { level: 2 })).toBeVisible({ timeout })
  await expect(frame.getByLabel('Pontos da partida')).toHaveText(String(pontos))
  const fase = await frame.getByText(/^Fase \d+$/).textContent()
  return Number(fase.replace('Fase ', ''))
}

/** FNV-1a de 32 bits, igual ao do jogo, para conferir a semente do dia. */
function fnv(txt) {
  let h = 0x811c9dc5
  for (let i = 0; i < txt.length; i++) {
    h ^= txt.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

test('Jogo · Pipa no Fio', async ({ page, browser, context }, info) => {
  test.setTimeout(420000)
  info.annotations.push({ type: 'O que este teste faz', description: 'Joga a Pipa no Fio no PC e no celular: controle de um toque, mesma fase no Desafio do dia, link de desafio com meta e “Você bateu!”, link malicioso ignorado, compartilhar com link copiado, tela de 390/360 px e paisagem, e recorde salvo (e não salvo com o armazenamento bloqueado).' })
  const ev = novaEvidencia('jogo', 'pipa-no-fio', 'Pipa no Fio')
  const base = info.project.use.baseURL
  const erros = []
  const vigiar = (p) => p.on('pageerror', (e) => erros.push(String(e)))
  vigiar(page)
  const fases12345 = {}
  let ok = false
  try {
    await test.step('C1 · Um toque sobe e soltar desce', async () => {
      // O jogo está no catálogo e a página dele abre com o nome certo.
      await page.goto('/jogos')
      await expect(page.locator('a[href="/jogos/pipa-no-fio"]').first()).toBeVisible()
      await page.goto('/jogos/pipa-no-fio')
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pipa no Fio')
      await page.addStyleTag({ content: '.cookie-banner,nextjs-portal{display:none!important}' }).catch(() => {})
      await page.getByRole('button', { name: /Clique para jogar/ }).click()
      const jogo = page.frameLocator('iframe[title="Jogo Pipa no Fio"]')
      await jogo.getByRole('button', { name: /^Livre/ }).click()
      await expect.poll(() => page.frame({ url: URL_JOGO })).not.toBeNull()
      const frame = page.frame({ url: URL_JOGO })
      expect(await estadoDe(frame)).toBe('pronto')
      await expect(jogo.getByLabel('Pontos', { exact: true })).toHaveText('0')

      const y0 = await pipaY(frame)
      await page.keyboard.down('Space')
      await page.waitForTimeout(1000)
      const y1 = await pipaY(frame)
      expect(await estadoDe(frame)).toBe('jogando')
      expect(y0 - y1, 'segurando Espaço a pipa sobe').toBeGreaterThan(120)

      await page.keyboard.up('Space')
      await page.waitForTimeout(1000)
      const y2 = await pipaY(frame)
      expect(await estadoDe(frame)).toBe('jogando')
      expect(y2 - y1, 'soltando a pipa desce').toBeGreaterThan(120)

      const vy = await menorVyDurante(frame, () => jogo.getByLabel(/^Pipa no Fio\. Toque/).click())
      expect(vy, 'o clique dá impulso para cima').toBeLessThanOrEqual(-150)
      await expect(jogo.getByLabel('Pontos', { exact: true })).toHaveText('0')

      await pilotar(1, frame)
      await expect(jogo.getByLabel('Pontos', { exact: true })).toHaveText('1', { timeout: 20000 })
      await esperarFim(jogo, 1)
      await ev.print(page, info, 'C1 · Um toque sobe e soltar desce', 'Segurar Espaço subiu a pipa mais de 120 unidades em 1 s, soltar fez descer, o clique deu impulso para cima e o placar foi de 0 a 1 no primeiro obstáculo.')
    })

    await test.step('C2 · Desafio do dia tem a mesma fase em duas partidas', async () => {
      await page.goto(JOGO)
      await page.getByRole('button', { name: /^Desafio do dia/ }).click()
      const frame = page.mainFrame()
      const data = await page.evaluate(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` })
      const sementeDia = fnv('pipa-no-fio:' + data)
      expect(await page.evaluate(() => partida.semente)).toBe(sementeDia)

      await pilotar(3, frame)
      const semente1 = await esperarFim(page, 3)
      const primeira = await tresPrimeiros(frame)
      expect(semente1).toBe(sementeDia)
      expect(primeira).toHaveLength(3)
      for (const o of primeira) expect(['fio', 'antena', 'caixa']).toContain(o.tipo)

      await page.getByRole('button', { name: 'Jogar de novo' }).click()
      await pilotar(3, frame)
      const semente2 = await esperarFim(page, 3)
      expect(semente2).toBe(sementeDia)
      expect(await tresPrimeiros(frame)).toEqual(primeira)
      await expect(page.getByText(/^Melhor de hoje: 3/)).toBeVisible()
      await ev.print(page, info, 'C2 · Desafio do dia tem a mesma fase em duas partidas', `Duas partidas do dia ${data} (fase ${sementeDia}) com os mesmos 3 primeiros obstáculos: ${primeira.map((o) => `${o.tipo} folga ${o.topo}-${o.base}`).join(', ')}.`)
      const textoDia = primeira.map((o) => `${o.tipo} folga ${o.topo}-${o.base}`).join(', ')

      // No Livre a fase muda a cada partida.
      await page.getByRole('button', { name: 'Menu' }).click()
      await page.getByRole('button', { name: /^Livre/ }).click()
      await pilotar(0, frame)
      const livre1 = await esperarFim(page, 0)
      const obsLivre1 = await tresPrimeiros(frame)
      await page.getByRole('button', { name: 'Jogar de novo' }).click()
      await pilotar(0, frame)
      const livre2 = await esperarFim(page, 0)
      expect(livre2).not.toBe(livre1)
      expect(await tresPrimeiros(frame)).not.toEqual(obsLivre1)
      await ev.print(page, info, 'C2 · Desafio do dia tem a mesma fase em duas partidas', `Desafio do dia repetiu ${textoDia}; no Livre as fases ${livre1} e ${livre2} tiveram obstáculos diferentes.`)
    })

    await test.step('C3 · Link de desafio carrega a fase e mostra a meta', async () => {
      await page.goto('about:blank')
      await page.goto(`${JOGO}#d=12345.23.Ju`)
      const frame = page.mainFrame()
      await expect(page.getByText('Bata os 23 de Ju', { exact: true })).toBeVisible()
      await expect(page.getByText('Mesma fase do seu amigo · fase 12345', { exact: true })).toBeVisible()
      await ev.print(page, info, 'C3 · Link de desafio carrega a fase e mostra a meta', 'O link #d=12345.23.Ju abre com “Bata os 23 de Ju” e a fase 12345.')

      // Perder antes dos 23: só o placar, sem mensagem de vitória.
      await page.getByRole('button', { name: 'Aceitar desafio' }).click()
      expect(await page.evaluate(() => partida.semente)).toBe(12345)
      await pilotar(2, frame)
      expect(await esperarFim(page, 2)).toBe(12345)
      fases12345.pc = await tresPrimeiros(frame)
      await expect(page.getByText(/Você bateu/)).toHaveCount(0)

      // Passar dos 23: aparece “Você bateu!” na hora e na tela de fim.
      await page.getByRole('button', { name: 'Jogar de novo' }).click()
      await pilotar(24, frame)
      await expect(page.getByText('Você bateu!', { exact: true })).toBeVisible({ timeout: 150000 })
      await expect(page.getByLabel('Pontos', { exact: true })).toHaveText('24')
      await ev.print(page, info, 'C3 · Link de desafio carrega a fase e mostra a meta', 'Ao fazer 24 pontos na fase 12345 aparece “Você bateu!”.')
      await esperarFim(page, 24)
      await expect(page.getByText('Você bateu! Passou os 23 de Ju.', { exact: true })).toBeVisible()
      await ev.print(page, info, 'C3 · Link de desafio carrega a fase e mostra a meta', 'Fim da partida com 24 pontos: “Você bateu! Passou os 23 de Ju.”; perdendo com 2 pontos antes, não apareceu mensagem de vitória.')
    })

    await test.step('C4 · Link inválido ou malicioso é ignorado', async () => {
      const dialogos = []
      const consoleErros = []
      page.on('dialog', (d) => { dialogos.push(d.message()); d.dismiss().catch(() => {}) })
      page.on('console', (m) => { if (m.type() === 'error') consoleErros.push(m.text()) })

      await page.goto('about:blank')
      await page.goto(`${JOGO}#d=abc.-5.<img src=x onerror=alert(1)>`)
      await expect(page.getByRole('heading', { name: 'Pipa no Fio' })).toBeVisible()
      await expect(page.getByText(/Bata o/)).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'Aceitar desafio' })).toHaveCount(0)
      await expect(page.locator('img')).toHaveCount(0)
      await ev.print(page, info, 'C4 · Link inválido ou malicioso é ignorado', 'Com #d=abc.-5.<img src=x onerror=alert(1)> o jogo abre o menu normal: sem “Bata os”, sem imagem injetada e sem alerta.')
      await page.getByRole('button', { name: /^Livre/ }).click()
      await expect(page.getByText('Livre', { exact: true })).toBeVisible()
      expect(await page.evaluate(() => partida.modo)).toBe('livre')

      await page.goto('about:blank')
      await page.goto(`${JOGO}#d=999.20.NomeMuitoGrandeComMaisDeDozeLetras`)
      await expect(page.getByRole('heading', { name: 'Pipa no Fio' })).toBeVisible()
      await expect(page.getByText(/Bata o/)).toHaveCount(0)
      await expect(page.getByRole('button', { name: 'Aceitar desafio' })).toHaveCount(0)
      expect(dialogos).toEqual([])
      expect(consoleErros, consoleErros.join(' | ')).toEqual([])
      await ev.print(page, info, 'C4 · Link inválido ou malicioso é ignorado', 'Com apelido de mais de 12 letras o link inteiro é ignorado e abre o modo Livre normal; nenhum erro no console.')
    })

    await test.step('C5 · Compartilhar o resultado depois de perder', async () => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write'])
      await page.goto('about:blank')
      await page.goto(JOGO)
      await page.getByRole('button', { name: /^Livre/ }).click()
      await pilotar(5, page.mainFrame())
      const semente = await esperarFim(page, 5)
      await page.getByLabel('Seu apelido no link (opcional)').fill('Vi')
      await page.getByRole('button', { name: 'Compartilhar' }).click()
      await expect(page.getByText('Link copiado', { exact: true })).toBeVisible()
      const copiado = await page.evaluate(() => navigator.clipboard.readText())
      expect(copiado).toBe(`${new URL(page.url()).origin}${JOGO}#d=${semente}.5.Vi`)
      await ev.print(page, info, 'C5 · Compartilhar o resultado depois de perder', `Com 5 pontos e apelido Vi, o Compartilhar mostra “Link copiado” e copia ${copiado}.`)

      const amigo = await context.newPage()
      vigiar(amigo)
      await amigo.goto(copiado)
      await expect(amigo.getByText('Bata os 5 de Vi', { exact: true })).toBeVisible()
      await ev.print(amigo, info, 'C5 · Compartilhar o resultado depois de perder', 'O link copiado abre com “Bata os 5 de Vi”.')
      await amigo.close()
    })

    await test.step('C6 · Tela de celular de 360x640', async () => {
      const cel = await browser.newContext({ baseURL: base, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
      const m = await cel.newPage()
      vigiar(m)
      try {
        await m.setViewportSize({ width: 390, height: 844 })
        await m.goto('/jogos/pipa-no-fio')
        await m.addStyleTag({ content: '.cookie-banner,nextjs-portal{display:none!important}' }).catch(() => {})
        await m.getByRole('button', { name: /Clique para jogar/ }).tap()
        const jogo = m.frameLocator('iframe[title="Jogo Pipa no Fio"]')
        await jogo.getByRole('button', { name: /^Livre/ }).tap()
        await expect.poll(() => m.frame({ url: URL_JOGO })).not.toBeNull()
        const frame = m.frame({ url: URL_JOGO })
        expect(await m.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
        const caixa = await m.locator('iframe[title="Jogo Pipa no Fio"]').boundingBox()
        expect(caixa.x).toBeGreaterThanOrEqual(0)
        expect(caixa.x + caixa.width).toBeLessThanOrEqual(390)
        const medidas = await frame.evaluate(() => ({ canvas: document.getElementById('tela').getBoundingClientRect().width, janela: innerWidth, toque: getComputedStyle(document.getElementById('tela')).touchAction }))
        expect(Math.abs(medidas.canvas - medidas.janela)).toBeLessThanOrEqual(1)
        expect(medidas.toque).toBe('none')

        const tela = jogo.getByLabel(/^Pipa no Fio\. Toque/)
        await tela.tap()
        expect(await estadoDe(frame)).toBe('jogando')
        for (let i = 0; i < 3; i++) {
          const vy = await menorVyDurante(frame, () => tela.tap())
          expect(vy, `toque ${i + 1} faz a pipa subir`).toBeLessThanOrEqual(-150)
        }

        // Arrastar o dedo sobre o canvas não rola nada.
        const rolagemAntes = await m.evaluate(() => scrollY)
        const cdp = await cel.newCDPSession(m)
        await cdp.send('Input.synthesizeScrollGesture', { x: Math.round(caixa.x + caixa.width / 2), y: Math.round(caixa.y + caixa.height / 2), yDistance: 250, gestureSourceType: 'touch', speed: 800 })
        expect(await m.evaluate(() => scrollY)).toBe(rolagemAntes)
        expect(await frame.evaluate(() => scrollY)).toBe(0)
        await ev.print(m, info, 'C6 · Tela de celular de 360x640', 'Em 390x844 o jogo cabe na largura sem rolagem lateral, cada um dos 3 toques fez a pipa subir e arrastar o dedo sobre o canvas não rolou a página.')

        // 360x640 em pé: mesma fase 12345 do PC.
        await m.setViewportSize({ width: 360, height: 640 })
        await m.goto(`${JOGO}#d=12345.23.Ju`)
        expect(await m.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
        await expect(m.getByRole('button', { name: 'Aceitar desafio' })).toBeInViewport({ ratio: 1 })
        await m.getByRole('button', { name: 'Aceitar desafio' }).tap()
        await pilotar(2, m.mainFrame())
        await esperarFim(m, 2)
        expect(await tresPrimeiros(m.mainFrame())).toEqual(fases12345.pc)
        await ev.print(m, info, 'C6 · Tela de celular de 360x640', 'Em 360x640 a fase 12345 tem os mesmos 3 primeiros obstáculos do PC e a tela de fim cabe inteira.')

        // Girou para paisagem: tudo continua visível e jogável.
        await m.setViewportSize({ width: 640, height: 360 })
        for (const nome of ['Compartilhar', 'Jogar de novo', 'Menu']) await expect(m.getByRole('button', { name: nome })).toBeInViewport({ ratio: 1 })
        await expect(m.getByLabel('Seu apelido no link (opcional)')).toBeInViewport({ ratio: 1 })
        await m.getByRole('button', { name: 'Jogar de novo' }).tap()
        expect(await m.evaluate(() => ({ w: document.getElementById('tela').clientWidth, h: document.getElementById('tela').clientHeight }))).toEqual({ w: 640, h: 360 })
        await pilotar(1, m.mainFrame())
        await esperarFim(m, 1)
        await ev.print(m, info, 'C6 · Tela de celular de 360x640', 'Em paisagem 640x360 o canvas ocupa 640x360, a partida roda e o painel de fim aparece inteiro.')
      } finally {
        await cel.close()
      }
    })

    await test.step('C7 · Recorde fica salvo e sobrevive a localStorage bloqueado', async () => {
      const limpo = await browser.newContext({ baseURL: base })
      const p = await limpo.newPage()
      vigiar(p)
      try {
        await p.goto(JOGO)
        await expect(p.getByText('Recorde: 0', { exact: true })).toBeVisible()
        await p.getByRole('button', { name: /^Livre/ }).click()
        await pilotar(7, p.mainFrame())
        await esperarFim(p, 7)
        await expect(p.getByText('Novo recorde: 7!', { exact: true })).toBeVisible()
        await p.reload()
        await expect(p.getByText('Recorde: 7', { exact: true })).toBeVisible()
        await expect(p.getByText(/bloqueou o armazenamento/)).toBeHidden()
        await ev.print(p, info, 'C7 · Recorde fica salvo e sobrevive a localStorage bloqueado', 'Depois de 7 pontos no Livre e de recarregar a página, a tela inicial mostra “Recorde: 7”.')
      } finally {
        await limpo.close()
      }

      const bloqueado = await browser.newContext({ baseURL: base })
      await bloqueado.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', { configurable: true, get() { throw new DOMException('bloqueado', 'SecurityError') } })
      })
      const b = await bloqueado.newPage()
      vigiar(b)
      try {
        await b.goto(JOGO)
        await expect(b.getByText('Este navegador bloqueou o armazenamento: dá para jogar, mas o recorde não fica salvo.', { exact: true })).toBeVisible()
        await b.getByRole('button', { name: /^Livre/ }).click()
        await pilotar(2, b.mainFrame())
        await esperarFim(b, 2)
        await expect(b.getByRole('button', { name: 'Compartilhar' })).toBeVisible()
        await b.reload()
        await expect(b.getByText('Recorde: 0', { exact: true })).toBeVisible()
        await ev.print(b, info, 'C7 · Recorde fica salvo e sobrevive a localStorage bloqueado', 'Com o localStorage bloqueado o jogo abre, avisa, roda uma partida até o fim (2 pontos) e, ao recarregar, o recorde continua 0.')
      } finally {
        await bloqueado.close()
      }
    })

    await test.step('Sem erro de JavaScript', async () => {
      expect(erros, erros.join(' | ')).toHaveLength(0)
    })
    ok = true
  } finally {
    ev.salvar(ok)
  }
})
