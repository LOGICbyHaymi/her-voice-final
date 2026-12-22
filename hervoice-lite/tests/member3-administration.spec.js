import { test, expect } from '@playwright/test'

const presidentSession = {
  id: 'president-test',
  name: 'Test President',
  email: 'president@demo.com',
  role: 'president',
}

test('president can search pending and approved reviews by title or case reference', async ({ page }) => {
  await page.addInitScript(({ session, data }) => {
    localStorage.setItem('hv_session', JSON.stringify(session))
    localStorage.setItem('hervoice-lite-data', JSON.stringify(data))
  }, {
    session: presidentSession,
    data: {
      users: [
        { id: 'investigator-test', name: 'Test Investigator', role: 'investigator' },
      ],
      complaints: [
        {
          id: 'pending-case',
          referenceNumber: 'HVL-2026-3101',
          title: 'Library review pending',
          description: 'Pending report test complaint.',
          incidentDate: '2026-01-10',
          submittedAt: '2026-01-11T09:00:00.000Z',
          status: 'AWAITING PRESIDENTIAL APPROVAL',
          assignedInvestigatorId: 'investigator-test',
          forwardedToPresident: true,
        },
        {
          id: 'approved-case',
          referenceNumber: 'HVL-2026-3102',
          title: 'Laboratory review approved',
          description: 'Approved report test complaint.',
          incidentDate: '2026-01-12',
          submittedAt: '2026-01-13T09:00:00.000Z',
          status: 'RECOMMENDATION APPROVED',
          assignedInvestigatorId: 'investigator-test',
          forwardedToPresident: true,
          approvedAt: '2026-01-20T09:00:00.000Z',
        },
      ],
      investigationReports: [
        {
          id: 'pending-report',
          complaintId: 'pending-case',
          investigatorId: 'investigator-test',
          summary: 'Pending report summary for review.',
          findings: 'Evidence was collected for the pending report.',
          recommendation: 'Review the submitted recommendation.',
          submittedAt: '2026-01-15T09:00:00.000Z',
        },
        {
          id: 'approved-report',
          complaintId: 'approved-case',
          investigatorId: 'investigator-test',
          summary: 'Approved report summary for review.',
          findings: 'Evidence was collected for the approved report.',
          recommendation: 'The recommendation was approved.',
          submittedAt: '2026-01-16T09:00:00.000Z',
        },
      ],
      activityLogs: [],
    },
  })

  await page.goto('/president/dashboard')
  await expect(page.getByText('Library review pending')).toBeVisible()
  await expect(page.getByText('Laboratory review approved')).toBeVisible()

  const search = page.getByRole('searchbox', { name: 'Search presidential reviews' })
  await search.fill('HVL-2026-3102')
  await expect(page.getByText('Laboratory review approved')).toBeVisible()
  await expect(page.getByText('Library review pending')).toHaveCount(0)
  await expect(page.getByText('No matching reports awaiting approval')).toBeVisible()

  await search.fill('library')
  await expect(page.getByText('Library review pending')).toBeVisible()
  await expect(page.getByText('Laboratory review approved')).toHaveCount(0)
})
