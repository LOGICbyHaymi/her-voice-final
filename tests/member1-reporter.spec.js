import { test, expect } from '@playwright/test'

const reporterSession = {
  id: 'u4',
  name: 'Akosua Boateng',
  email: 'reporter@demo.com',
  role: 'reporter',
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript((session) => {
    localStorage.setItem('hv_session', JSON.stringify(session))
  }, reporterSession)
})

test('submit complaint validates required and future-date fields', async ({ page }) => {
  await page.goto('/reporter/submit')

  await page.getByRole('button', { name: 'Submit Complaint' }).click()
  await expect(page.getByText('Title is required.')).toBeVisible()
  await expect(page.getByText('Description is required.')).toBeVisible()

  await page.locator('#complaint-title').fill('Test complaint')
  await page.locator('#complaint-description').fill('This is a sufficiently detailed test complaint description.')
  await page.locator('#incident-date').fill('2999-01-01')
  await page.getByRole('button', { name: 'Submit Complaint' }).click()

  await expect(page.getByText('Incident date cannot be in the future.')).toBeVisible()
})

test('my complaints search filters by title', async ({ page }) => {
  await page.goto('/reporter/complaints')

  await expect(page.getByText('My Complaint History')).toBeVisible()
  await page.getByLabel('Search complaints').fill('unwanted physical')
  await expect(page.getByText('Unwanted physical contact in lab session')).toBeVisible()
  await expect(page.getByText('Inappropriate comments during lecture')).not.toBeVisible()
})
