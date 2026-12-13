import { expect, test } from '@playwright/test'
import { expectVoncaEverywhere, openScreen, shot, textOffScreen, watchErrors } from './helpers'

const SCREENS = [
  { name: 'home', path: '/' },
  { name: 'services', path: '/services' },
  { name: 'about', path: '/about' },
  { name: 'projects', path: '/projects' },
  { name: 'project-detail', path: '/project?id=commercial-office' },
  { name: 'project-pictures', path: '/project-pictures?id=commercial-office' },
  { name: 'contact', path: '/contact' },
]

for (const screen of SCREENS) {
  test(`${screen.name}: Vonca everywhere, nothing broken`, async ({ page }, info) => {
    const errors = watchErrors(page)
    await openScreen(page, screen.path)
    await shot(page, info, screen.name)

    await expectVoncaEverywhere(page)
    expect.soft(await textOffScreen(page), 'text past the edge of the screen').toEqual([])
    expect.soft(errors, 'errors and failed requests').toEqual([])
  })
}

test('contact: enquiry form and thank-you message', async ({ page }, info) => {
  await openScreen(page, '/contact')
  await page.getByRole('button', { name: /Begin Enquiry/ }).click()
  await page.getByPlaceholder('Your first name').fill('Test')
  await page.getByPlaceholder('Your last name').fill('Visitor')
  await page.getByPlaceholder('your@email.com').fill('visitor@example.com')
  await page.getByPlaceholder('+44 (0)').fill('0000000000')
  await page.locator('select[name=project_type]').selectOption('interior')
  await page.getByPlaceholder('City or country').fill('Indore')
  await page.locator('select[name=budget]').selectOption('tbd')
  await page.getByPlaceholder(/Describe your vision/).fill('Checking the font on this form.')
  await page.waitForTimeout(900)
  await page.locator('.enq-flip').scrollIntoViewIfNeeded()
  await shot(page, info, 'contact-form', false)
  await expectVoncaEverywhere(page)

  await page.getByRole('button', { name: /Send Enquiry/ }).click()
  await expect(page.locator('.enq-toast')).toHaveClass(/visible/)
  await page.waitForTimeout(900)
  await shot(page, info, 'contact-thanks', false)
  await expectVoncaEverywhere(page)
})

test('project detail: details and materials pop-ups', async ({ page }, info) => {
  await openScreen(page, '/project?id=commercial-office')
  await page.getByRole('button', { name: /Project Details/ }).click()
  await page.waitForTimeout(900)
  await shot(page, info, 'project-popup', false)
  await expectVoncaEverywhere(page)
  await page.keyboard.press('Escape')

  await page.getByRole('button', { name: /Materials Used/ }).click()
  await expect(page.locator('.modal__title')).toHaveText('Materials Used')
  await expect(page.locator('.modal__spec-box').first()).toBeVisible()
  await page.waitForTimeout(900)
  await shot(page, info, 'project-materials', false)
  await expectVoncaEverywhere(page)
  await page.getByRole('button', { name: 'close' }).click()
  await expect(page.locator('.modal-overlay')).not.toHaveClass(/open/)

  await expect(page.getByText('Project Gallery')).toHaveCount(0)
})

test('phone menu', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'the menu button only shows on small screens')
  await openScreen(page, '/')
  await page.getByRole('button', { name: 'Toggle navigation' }).click()
  await expect(page.locator('.nav__overlay')).toHaveClass(/open/)
  await page.waitForTimeout(900)
  await shot(page, info, 'menu', false)
  await expectVoncaEverywhere(page)
  expect(await textOffScreen(page)).toEqual([])
})
