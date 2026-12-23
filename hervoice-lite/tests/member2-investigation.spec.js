import { test, expect } from '@playwright/test'

const investigatorSession = {
  id: 'investigator-test',
  name: 'Test Investigator',
  email: 'investigator@demo.com',
  role: 'investigator',
}

function createComplaint(id, referenceNumber, title, status, investigatorAccepted = false) {
  return {
    id,
    referenceNumber,
    reporterId: 'reporter-test',
    title,
    description: 'A seeded test complaint for the investigator workflow.',
    incidentDate: '2026-01-10',
    submittedAt: '2026-01-11T09:00:00.000Z',
    status,
    assignedInvestigatorId: investigatorSession.id,
    investigatorAccepted,
    acceptedAt: null,
    forwardedToPresident: false,
    approvedAt: null,
  }
}

async function seedInvestigatorData(page, complaints) {
  await page.addInitScript(({ session, data }) => {
    localStorage.setItem('hv_session', JSON.stringify(session))
    localStorage.setItem('hervoice-lite-data', JSON.stringify(data))
  }, {
    session: investigatorSession,
    data: { users: [], complaints, investigationReports: [], activityLogs: [] },
  })
}

test('investigator dashboard searches assigned cases by title and reference', async ({ page }) => {
  await seedInvestigatorData(page, [
    createComplaint('case-1', 'HVL-2026-0011', 'Research lab interview', 'ASSIGNED TO INVESTIGATOR'),
    createComplaint('case-2', 'HVL-2026-0012', 'Library report review', 'INVESTIGATION IN PROGRESS', true),
  ])
  await page.goto('/investigator/dashboard')

  await expect(page.getByText('Research lab interview')).toBeVisible()
  await expect(page.getByText('Library report review')).toBeVisible()

  const search = page.getByRole('searchbox', { name: 'Search assigned investigations' })
  await search.fill('Research lab')
  await expect(page.getByText('Research lab interview')).toBeVisible()
  await expect(page.getByText('Library report review')).toHaveCount(0)

  await search.fill('HVL-2026-0012')
  await expect(page.getByText('Library report review')).toBeVisible()
  await expect(page.getByText('Research lab interview')).toHaveCount(0)
})

test('investigator accepts a case, begins investigation, validates and submits a report', async ({ page }) => {
  await seedInvestigatorData(page, [
    createComplaint('case-1', 'HVL-2026-0021', 'Investigation workflow test', 'ASSIGNED TO INVESTIGATOR'),
  ])
  await page.goto('/investigator/complaints/case-1')

  await page.getByRole('button', { name: 'Accept Case' }).click()
  await expect(page.getByRole('heading', { name: 'Accept This Case?' })).toBeVisible()
  await page.getByRole('button', { name: 'Accept Case' }).first().click()
  await expect(page.getByText('Case accepted. You may now begin your investigation.')).toBeVisible()

  await page.getByRole('button', { name: 'Begin Investigation' }).click()
  await expect(page.getByRole('heading', { name: 'Investigation Report' })).toBeVisible()

  await page.getByRole('button', { name: 'Submit Final Report to Gender Affairs' }).click()
  await expect(page.getByText('Please provide an investigation summary (at least 20 characters).')).toBeVisible()
  await expect(page.getByText('Please provide detailed findings (at least 20 characters).')).toBeVisible()
  await expect(page.getByText('Please provide a recommendation (at least 20 characters).')).toBeVisible()

  await page.locator('textarea').nth(0).fill('The investigation reviewed the reported event and gathered accounts.')
  await page.locator('textarea').nth(1).fill('The collected evidence supports the reported sequence of events.')
  await page.locator('textarea').nth(2).fill('Refer the case for the appropriate university review and action.')
  await page.getByRole('button', { name: 'Submit Final Report to Gender Affairs' }).click()

  await expect(page.getByText('Investigation report submitted successfully.')).toBeVisible()
  const savedData = await page.evaluate(() => JSON.parse(localStorage.getItem('hervoice-lite-data')))
  expect(savedData.complaints[0].status).toBe('REPORT SUBMITTED')
  expect(savedData.investigationReports).toHaveLength(1)
  expect(savedData.activityLogs).toHaveLength(3)
})
