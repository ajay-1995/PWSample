import { test, expect } from '@playwright/test'

test.describe('Autowait Test....', () => {
    test.beforeAll(async() => {
       // test.setTimeout(60000);
    })

    test('Auto Wait', async ({ page }) => {
        //test.setTimeout(60000)
        test.setTimeout(60000)
        await page.goto('http://uitestingplayground.com/ajax')
        await page.locator('#ajaxButton').click()

        const txtElem = page.locator('.bg-success')
        const txtMsg = await txtElem.textContent({ timeout: 20000 })
       // console.log(txtMsg)
      //  await expect(txtElem).toHaveText('Data loaded with AJAX get request', { timeout: 20000})

      // expect(txtMsg).toContain('Data loaded with AJAX get request')
      // expect(txtMsg).toBe('Data loaded with AJAX get request', { timeout: 20000 })

      await expect(txtElem).toHaveText('Data loaded with AJAX get request.')
      await page.waitForTimeout(2000)
})  

test('Waiting for Network response', async ({ page }) => {
    test.setTimeout(80000)
    await page.goto('http://uitestingplayground.com/')

    await page.getByRole('link',{ name: 'Load Delay'}).click()

    //await page.getByRole('button', {name: 'Button Appearing After Dealy'}).click()
    page.waitForLoadState('domcontentloaded')
    await page.getByRole('button').click()

})
    })