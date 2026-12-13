import { expect, test } from '@playwright/test'
import { watchErrors } from './helpers'

test('intro plays, then the top-left name and slogan appear', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')

  const intro = page.locator('.preloader')
  await expect(intro).toBeVisible()
  await expect(intro.locator('.lockup__letter').last()).toHaveCSS('opacity', '1', { timeout: 10_000 })
  await expect(intro).toBeHidden({ timeout: 10_000 })

  const logo = page.getByRole('link', { name: 'Dabi Architects. Beyond Form. Into Living.' })
  await expect(logo).toBeVisible()
  await expect(logo.locator('.lockup__letter').last()).toHaveCSS('opacity', '1', { timeout: 10_000 })
  expect(errors).toEqual([])
})
