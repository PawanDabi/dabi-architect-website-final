// Black-and-white pictures turn to colour on hover, and should do so gradually
import { expect, test, type Locator } from '@playwright/test'
import { openScreen } from './helpers'

const SCREENS = [
  '/',
  '/services',
  '/about',
  '/projects',
  '/project?id=commercial-office',
  '/project?id=glass-pavilion',
  '/project-pictures?id=commercial-office',
  '/project-pictures?id=glass-pavilion',
  '/contact',
]

test.skip(({ viewport }) => viewport!.width < 1000, 'phones have no hover')

for (const path of SCREENS) {
  test(`${path}: no picture snaps into colour`, async ({ page }) => {
    await openScreen(page, path)
    // openScreen reduces motion; hover timing has to be checked with it on
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    const snapping = await page.$$eval('img', (images) =>
      images
        .filter((image) => {
          const style = getComputedStyle(image)
          return style.filter.includes('grayscale') && !/\b(filter|all)\b/.test(style.transitionProperty)
        })
        .map((image) => `${image.closest('[class]')?.className}: ${image.getAttribute('src')}`),
    )
    expect(snapping).toEqual([])
  })
}

const grey = (image: Locator) =>
  image.evaluate((el) => Number(getComputedStyle(el).filter.match(/grayscale\(([\d.]+)/)?.[1]))

for (const [name, path, card] of [
  ['gallery', '/project?id=commercial-office', '.gallery-stack-card'],
  ['pictures page', '/project-pictures?id=commercial-office', '.pp-stack__card'],
]) {
  test(`${name}: colour comes in gradually on hover`, async ({ page }) => {
    await page.goto(path)
    await expect(page.locator('.preloader')).toBeHidden({ timeout: 15_000 })
    const target = page.locator(card).first()
    await target.scrollIntoViewIfNeeded()
    const image = target.locator('img')
    await expect.poll(() => grey(image)).toBe(1)

    await target.hover()
    // ask the browser for the fade it is running, rather than racing the clock
    const seconds = await image.evaluate((el) => {
      const fade = el.getAnimations().find((a) => (a as CSSTransition).transitionProperty === 'filter')
      return Number(fade?.effect?.getTiming().duration ?? 0) / 1000
    })
    expect(seconds, 'length of the fade into colour').toBeGreaterThanOrEqual(1)
    await expect.poll(() => grey(image)).toBe(0)
  })
}
