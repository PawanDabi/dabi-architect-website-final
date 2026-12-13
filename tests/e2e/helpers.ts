import { expect, type Page, type TestInfo } from '@playwright/test'

/** Set SHOTS to keep screenshots somewhere that survives the next test run */
const SHOTS = process.env.SHOTS ?? 'test-results/screens'

/** Collects anything the page reports as broken while a test runs */
export function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('response', (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`)
  })
  return errors
}

/** Opens a page with motion reduced, past the intro, with everything loaded */
export async function openScreen(page: Page, path: string) {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(path)
  await expect(page.locator('.preloader')).toBeHidden()
  await expect(page.locator('.nav')).toBeVisible()

  // walk down the page so reveal animations and lazy images all run
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  const step = page.viewportSize()!.height / 2
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
    await page.waitForTimeout(60)
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(500)
}

export async function shot(page: Page, info: TestInfo, name: string, fullPage = true) {
  await page.screenshot({ path: `${SHOTS}/${info.project.name}-${name}.png`, fullPage })
}

interface DomNode {
  nodeId: number
  nodeType: number
  nodeName: string
  nodeValue: string
  attributes?: string[]
  children?: DomNode[]
  pseudoElements?: DomNode[]
}

/**
 * Asks Chrome which font file it really drew each piece of text with, and
 * returns every piece that was not drawn in Vonca. Icons are left out: they
 * are pictures that happen to be delivered as a font.
 */
export async function textNotInVonca(page: Page) {
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('DOM.enable')
  await cdp.send('CSS.enable')
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 })

  const found: { nodeId: number; where: string; text: string; pseudoIds: number[] }[] = []
  const walk = (node: DomNode) => {
    const attributes = node.attributes ?? []
    const classAt = attributes.indexOf('class')
    const className = classAt >= 0 ? attributes[classAt + 1] : ''
    if (['HEAD', 'SCRIPT', 'STYLE', 'OPTION'].includes(node.nodeName)) return
    if (className.includes('material-symbols-outlined')) return

    const text = (node.children ?? [])
      .filter((child) => child.nodeType === 3)
      .map((child) => child.nodeValue.trim())
      .join(' ')
      .trim()
    const where = `${node.nodeName.toLowerCase()}.${className}`
    const pseudoIds = node.pseudoElements?.map((pseudo) => pseudo.nodeId) ?? []
    if (node.nodeType === 1 && (text || pseudoIds.length)) {
      found.push({ nodeId: node.nodeId, where, text, pseudoIds })
      pseudoIds.forEach((nodeId) => found.push({ nodeId, where: `${where} (pseudo)`, text: '', pseudoIds: [nodeId] }))
    }
    node.children?.forEach(walk)
  }
  walk(root as DomNode)

  // Vonca has no arrow character, so a → may come from the fallback font
  const countArrows = (value: string) => [...value].filter((c) => c === '→').length

  const wrong: string[] = []
  for (const item of found) {
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId: item.nodeId })
    // icons count towards their button's glyphs; brokenIcons() checks those
    const others = fonts.filter((font) => !/^(Vonca|Material Symbols)/.test(font.familyName))
    if (!others.length) continue

    let arrows = countArrows(item.text)
    for (const nodeId of item.pseudoIds) {
      const { computedStyle } = await cdp.send('CSS.getComputedStyleForNode', { nodeId })
      arrows += countArrows(computedStyle.find((style) => style.name === 'content')?.value ?? '')
    }
    const otherGlyphs = others.reduce((sum, font) => sum + font.glyphCount, 0)
    if (otherGlyphs > arrows) {
      wrong.push(`${item.where} "${item.text.slice(0, 40)}" -> ${others.map((f) => f.familyName).join(', ')}`)
    }
  }
  await cdp.detach()
  return wrong
}

/** Form fields hold their text where the check above cannot look */
export async function fieldsNotInVonca(page: Page) {
  return page.$$eval('input, textarea, select', (fields) =>
    fields
      .filter((field) => !getComputedStyle(field).fontFamily.replace(/["']/g, '').startsWith('Vonca'))
      .map((field) => `${field.tagName.toLowerCase()}[name=${field.getAttribute('name')}]`),
  )
}

/** Visible text that sticks out past the side of the screen */
export async function textOffScreen(page: Page) {
  return page.evaluate(() => {
    // these move or scroll sideways by design
    const moving = '.proj-testimonials__track, .pp-tabs, .chat-bubble, .nav__overlay, .enq-toast'
    const out: string[] = []
    for (const el of document.querySelectorAll<HTMLElement>('body *')) {
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())
      if (!hasText || el.closest(moving) || !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue
      const range = document.createRange()
      range.selectNodeContents(el)
      const box = range.getBoundingClientRect()
      if (box.width && (box.right > window.innerWidth + 1 || box.left < -1)) {
        out.push(`${el.tagName.toLowerCase()}.${el.className} "${el.textContent!.trim().slice(0, 40)}"`)
      }
    }
    return out
  })
}

/**
 * Icons are written as words ("arrow_forward") that the icon font turns into a
 * picture. If another font takes over, the word itself shows up.
 */
export async function brokenIcons(page: Page) {
  return page.$$eval('.material-symbols-outlined', (icons) =>
    icons
      .filter((icon) => !getComputedStyle(icon).fontFamily.includes('Material Symbols'))
      .map((icon) => icon.textContent),
  )
}

export async function expectVoncaEverywhere(page: Page) {
  expect.soft(await textNotInVonca(page), 'text drawn in another font').toEqual([])
  expect.soft(await fieldsNotInVonca(page), 'form fields in another font').toEqual([])
  expect.soft(await brokenIcons(page), 'icons that lost their icon font').toEqual([])
}
