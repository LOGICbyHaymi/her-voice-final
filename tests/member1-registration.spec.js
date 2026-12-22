import { test, expect } from '@playwright/test'

test('registration validates required fields and password confirmation', async ({ page }) => {
  await page.goto('/register')

  await page.getByRole('button', { name: 'Create Account' }).click()
  await expect(page.getByText('Full name is required.')).toBeVisible()
  await expect(page.getByText('Email is required.')).toBeVisible()
  await expect(page.getByText('Password is required.')).toBeVisible()

  await page.getByLabel('Full Name').fill('Test Reporter')
  await page.getByLabel('Email Address').fill('reporter.test@example.com')
  await page.locator('#register-password').fill('secret123')
  await page.locator('#register-confirm').fill('secret456')
  await page.getByRole('button', { name: 'Create Account' }).click()

  await expect(page.getByText('Passwords do not match.')).toBeVisible()
})

test('registration page fits a mobile viewport', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/register')

  await expect(page.getByRole('heading', { name: 'Create an Account' })).toBeVisible()
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  )
  expect(hasHorizontalOverflow).toBe(false)
})
