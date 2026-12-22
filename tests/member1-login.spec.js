import { test, expect } from '@playwright/test'

test('login validates empty fields', async ({ page }) => {
  await page.goto('/login')

  await page.getByRole('button', { name: 'Sign In' }).click()
  await expect(page.getByText('Please fill in all fields.')).toBeVisible()
})

test('reporter login redirects to reporter dashboard', async ({ page }) => {
  await page.goto('/login')

  await page.locator('#login-email').fill('reporter@demo.com')
  await page.locator('#login-password').fill('demo123')
  await page.getByRole('button', { name: 'Sign In' }).click()

  await expect(page).toHaveURL(/\/reporter\/dashboard/)
})
