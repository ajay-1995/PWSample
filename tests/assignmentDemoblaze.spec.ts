import {test, expect } from '@playwright/test'

test.describe('Demo Blaze Test', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demoblaze.com/')
    })

test('Move to Element and click Test', async ({ page }) => {
        await page.getByRole('button', { name: 'Log in' }).click()
        // await page.getByRole('link', { name: 'Log in' }).click()
         await page.waitForTimeout(2000)
})
})


