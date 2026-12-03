import { expect, test } from '@playwright/test'

for (const width of [320, 375, 390, 768, 1024, 1440, 1920, 2560]) {
  test('layout e recursos a ' + width + ' px', async ({ page, request }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
    await page.setViewportSize({ width, height: 850 })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Sua próxima história começa aqui.' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Qual é a sua próxima aventura?' })).toBeVisible()
    const resources = await page.locator('img').evaluateAll((images) => [...new Set(images.map((image) => image.getAttribute('src')).filter(Boolean))])
    await Promise.all(resources.map(async (asset) => expect((await request.get(asset!)).ok(), asset!).toBeTruthy()))
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(await page.locator('h1').evaluate((heading) => heading.scrollWidth - heading.clientWidth)).toBeLessThanOrEqual(1)
    if (width <= 860) await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeVisible()
    else await expect(page.getByRole('navigation', { name: 'Principal', exact: true })).toBeVisible()
    expect(errors).toEqual([])
  })
}

test('menu móvel, foco, navegação e exibição por categoria', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Abrir menu' })
  await menu.click()
  await expect(page.getByRole('dialog', { name: 'Menu principal' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.getByRole('dialog').getByRole('link', { name: 'Experiências', exact: true }).click()
  await expect(page).toHaveURL(/#experiencias$/)
  await expect(page.getByRole('dialog')).toHaveCount(0)
  const experience = page.getByRole('button', { name: 'Luxo & Bem-estar', exact: true })
  await experience.click()
  await expect(experience).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText('Ilhas tranquilas', { exact: false })).toBeVisible()
  await page.getByRole('navigation', { name: 'Experiências no rodapé' }).getByRole('link', { name: 'Viagens Românticas' }).click()
  await expect(page.getByRole('button', { name: 'Viagens Românticas' })).toHaveAttribute('aria-expanded', 'true')
})

test('sliders, galeria de destino e preparação do formulário', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Reproduzir slides' })).toBeVisible()
  await page.getByRole('button', { name: 'Próxima imagem' }).click()
  await expect(page.getByText('Skógafoss / Islândia')).toBeVisible()
  await page.getByRole('button', { name: 'Imagem anterior' }).click()
  await expect(page.getByText('Dolomitas / Itália')).toBeVisible()
  const next = page.getByRole('button', { name: 'Próximos destinos' })
  await next.click()
  await expect.poll(() => page.locator('#destination-rail').evaluate((rail) => rail.scrollLeft)).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Destinos anteriores' }).click()
  const card = page.getByRole('button', { name: 'Explorar Itália' })
  await card.click()
  const dialog = page.getByRole('dialog', { name: 'Itália' })
  await expect(dialog.getByRole('heading', { name: 'Experiências sugeridas' })).toBeVisible()
  await dialog.getByRole('button', { name: 'Próxima foto' }).click()
  await expect(dialog.getByText('2 / 3')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(card).toBeFocused()
  await card.click()
  await dialog.getByRole('link', { name: 'Solicitar planejamento' }).click()
  await expect(page.getByLabel('Destino de interesse')).toHaveValue('Itália')
})

test('quiz, formulário, cópia e diário', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Avançar' }).click()
  await expect(page.getByRole('alert')).toHaveText('Selecione uma opção para continuar.')
  await page.getByText('Praia e descanso', { exact: true }).click()
  await page.getByRole('button', { name: 'Avançar' }).click()
  await page.getByText('Casal', { exact: true }).click()
  await page.getByRole('button', { name: 'Avançar' }).click()
  await page.getByText('Entre três e seis meses', { exact: true }).click()
  await page.getByRole('button', { name: 'Avançar' }).click()
  await page.getByText('Acima de R$ 20.000', { exact: true }).click()
  await page.getByRole('button', { name: 'Ver meus destinos' }).click()
  await expect(page.getByRole('heading', { name: 'Destinos para a sua próxima história' })).toBeVisible()
  await expect(page.getByText('Praia e descanso', { exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Planejar viagem para Maldivas' }).click()
  await expect(page.getByLabel('Destino de interesse')).toHaveValue('Maldivas')
  await page.getByRole('button', { name: 'Começar minha jornada' }).click()
  await expect(page.getByLabel('Nome', { exact: true })).toBeFocused()
  await page.getByLabel('Nome', { exact: true }).fill('Viajante Teste')
  await page.getByLabel('E-mail', { exact: true }).fill('viajante@example.com')
  await page.getByLabel('Telefone', { exact: true }).fill('11 99999-0000')
  await page.getByLabel('Quantidade de viajantes').fill('2')
  const year = new Date().getFullYear() + 1
  await page.getByLabel('Data prevista').fill(year + '-05-14')
  await page.getByLabel('Mensagem', { exact: true }).fill('Queremos alguns dias de descanso.')
  await page.getByRole('button', { name: 'Começar minha jornada' }).click()
  const result = page.getByLabel('Resumo da solicitação')
  await expect(result).toHaveValue(/Destino: Maldivas/)
  await page.getByRole('button', { name: 'Copiar resumo' }).click()
  await expect(page.getByRole('status')).toHaveText('Resumo copiado.')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Queremos alguns dias de descanso.')
  await page.getByRole('button', { name: 'Ler história — Itália além dos cartões-postais' }).click()
  await expect(page.getByRole('dialog', { name: 'Itália além dos cartões-postais' })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Uma manhã no mercado' })).toBeVisible()
  await page.getByRole('button', { name: 'Fechar' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
})

test('introdução por sessão e controle de reprodução com movimento', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('atlas-intro-seen'))).toBe('1')
  await expect(page.locator('.intro')).not.toHaveClass(/intro-active/)
  await expect(page.locator('html')).toHaveClass(/\blenis\b/)
  await page.getByRole('button', { name: 'Pausar reprodução' }).click()
  await expect(page.getByRole('button', { name: 'Reproduzir slides' })).toBeVisible()
  await page.reload()
  await expect(page.locator('.intro')).not.toHaveClass(/intro-active/)
  await expect(page.getByRole('button', { name: 'Pausar reprodução' })).toBeVisible()
})

test('carrossel responde a um gesto de arrastar no celular', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  try {
    const page = await context.newPage()
    await page.goto('/')
    const rail = page.locator('#destination-rail')
    await rail.scrollIntoViewIfNeeded()
    const box = (await rail.boundingBox())!
    const session = await context.newCDPSession(page)
    const y = Math.round(box.y + Math.min(box.height / 2, 150))
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 315, y }] })
    for (const x of [294, 268, 229, 187, 137, 92, 50]) {
      await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] })
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await expect.poll(() => rail.evaluate((node) => node.scrollLeft)).toBeGreaterThan(80)
  } finally {
    await context.close()
  }
})
