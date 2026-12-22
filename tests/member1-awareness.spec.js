import { test, expect } from '@playwright/test'

test('public Awareness page renders main actions', async ({ page }, testInfo) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: /Your Voice Matters/i })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Login' }).first()).toBeVisible()
  await expect(page.getByRole('link', { name: 'Register' }).first()).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Understanding Harassment' })).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath('awareness-desktop.png'), fullPage: true })
})

test('public Awareness page fits a mobile viewport', async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')

  await expect(page.locator('.awareness-page')).toBeVisible()
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(hasHorizontalOverflow).toBe(false)
  await page.screenshot({ path: testInfo.outputPath('awareness-mobile.png'), fullPage: true })
})
