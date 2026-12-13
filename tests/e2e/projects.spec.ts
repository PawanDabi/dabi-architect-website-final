// Checks every folder in src/projects, so a new project is tested just by adding it
import { expect, test, type Page } from '@playwright/test'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { openScreen, watchErrors } from './helpers'

const ROOT = 'src/projects'
const IDS = readdirSync(ROOT, { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && !entry.name.startsWith('_'))
  .map((entry) => entry.name)

// the rest (location, year, client and so on) is left off the page when blank
const REQUIRED = ['title', 'category', 'description', 'whatWeDid']

/** Waits for every picture on the page and returns the ones that did not load */
async function brokenImages(page: Page) {
  return page.$$eval('main img, section img', async (images) => {
    const broken: string[] = []
    for (const image of images as HTMLImageElement[]) {
      image.loading = 'eager'
      await image.decode().catch(() => broken.push(image.getAttribute('src') ?? '(no source)'))
    }
    return broken
  })
}

test.skip(({ viewport }) => viewport!.width < 1000, 'the folders are the same on every screen size')

for (const id of IDS) {
  test(`${id}: folder is complete`, () => {
    const folder = join(ROOT, id)
    const info = JSON.parse(readFileSync(join(folder, 'project.json'), 'utf8'))
    const files = readdirSync(folder)

    expect(id, 'folder names are lowercase words joined with dashes').toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    expect.soft(REQUIRED.filter((field) => !info[field]), 'fields missing from project.json').toEqual([])
    expect.soft(['residential', 'commercial', 'restoration']).toContain(info.category)
    for (const name of ['cover', 'hero']) {
      expect.soft(files.some((file) => file.startsWith(`${name}.`)), `${name} image`).toBe(true)
    }
    for (const { photo } of info.gallery ?? []) {
      const found = [folder, ...(info.samplePhotos ? [join(ROOT, '_sample')] : [])].some((base) =>
        existsSync(join(base, 'gallery', photo)),
      )
      expect.soft(found, `gallery photo ${photo}`).toBe(true)
    }
  })

  test(`${id}: pages open with all their pictures`, async ({ page }) => {
    const errors = watchErrors(page)
    const info = JSON.parse(readFileSync(join(ROOT, id, 'project.json'), 'utf8'))

    await openScreen(page, `/project?id=${id}`)
    await expect(page.locator('.proj-detail-hero__title')).toHaveText(info.title)
    expect.soft(await brokenImages(page), 'broken pictures on the project page').toEqual([])

    const pictures = page.getByRole('link', { name: /Project Pictures/ })
    if (await pictures.count()) {
      await pictures.click()
      await expect(page.locator('.pp-section').first()).toBeAttached()
      expect.soft(await brokenImages(page), 'broken pictures on the pictures page').toEqual([])
    }
    expect.soft(errors, 'errors and failed requests').toEqual([])
  })
}
