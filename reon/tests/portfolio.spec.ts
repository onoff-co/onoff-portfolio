import { expect, test } from '@playwright/test'

for (const width of [390, 820, 1440]) {
  test(`the Pages build renders at ${width}px without overflow or broken assets`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: 900 })
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => {
      if (new URL(response.url()).origin === new URL(baseURL!).origin && response.status() >= 400) {
        errors.push(`${response.status()} ${response.url()}`)
      }
    })

    await page.goto('./?capture')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('피부 본연의 생기를')
    await expect(page.locator('main > section')).toHaveCount(8)
    await expect(page.locator('.stage-img img.on, .step-ph img').first()).toHaveJSProperty('complete', true)
    const image = page.locator('.hero .poster')
    await expect(image).toHaveAttribute('src', '/onoff-portfolio/reon/assets/hero_poster.jpg')
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0)
    expect(await page.locator('html').evaluate((node) => node.scrollWidth)).toBe(width)
    expect(errors).toEqual([])
  })
}

test('mobile navigation works by keyboard and closes after moving to a section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('./')
  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.focus()
  await page.keyboard.press('Enter')
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Products' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.press('Enter')
  await page.getByRole('link', { name: 'Ingredients' }).click()
  await expect(page).toHaveURL(/#ingredients$/)
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('.step-body')).toHaveCount(4)
})

test('desktop product selector and philosophy panels work by keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./#line')
  const product = page.getByRole('button', { name: /Houttuynia Recovery Serum/ })
  await product.press('Enter')
  await expect(product).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('.stage-count b')).toHaveText('03')

  const philosophy = page.getByRole('button', { name: '02 Balance' })
  await philosophy.press('Enter')
  await expect(philosophy).toHaveAttribute('aria-expanded', 'true')
  await expect(page.getByText('균형을 지킵니다')).toBeVisible()
})

test('the brand film starts and returns to its play button after ending', async ({ page }) => {
  await page.goto('./?capture#film')
  const play = page.getByRole('button', { name: '브랜드 필름 재생' })
  const video = page.locator('#film video')
  await play.press('Enter')
  await expect(video).toHaveJSProperty('controls', true)
  await expect(video).toBeFocused()
  await expect.poll(() => video.evaluate((node: HTMLVideoElement) => node.currentTime)).toBeGreaterThan(0)
  await video.evaluate((node: HTMLVideoElement) => { node.currentTime = node.duration - 0.1 })
  await expect(play).toBeVisible()
  await expect(play).toBeFocused()
  await expect(video).toHaveJSProperty('controls', false)
})
