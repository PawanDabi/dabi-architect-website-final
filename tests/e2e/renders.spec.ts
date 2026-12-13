// Renders are shown whole on the pictures page, on every screen size
import { expect, test } from '@playwright/test'
import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { openScreen } from './helpers'

const ROOT = 'src/projects'
const IDS = readdirSync(ROOT)
  .filter((name) => !name.startsWith('_') && existsSync(join(ROOT, name, 'renders')))

for (const id of IDS) {
  test(`${id}: no render is trimmed`, async ({ page }) => {
    await openScreen(page, `/project-pictures?id=${id}`)
    await expect(page.locator('#sec-renders img')).not.toHaveCount(0)

    const trimmed = await page.$$eval('#sec-renders img', async (images) => {
      const names: string[] = []
      for (const image of images as HTMLImageElement[]) {
        image.loading = 'eager'
        await image.decode()
        const sameShape = Math.abs(
          image.offsetWidth / image.offsetHeight - image.naturalWidth / image.naturalHeight,
        ) < 0.02
        // "contain" shows the whole picture whatever the shape of its box
        if (getComputedStyle(image).objectFit !== 'contain' && !sameShape) names.push(image.alt)
      }
      return names
    })
    expect(trimmed).toEqual([])
  })
}
