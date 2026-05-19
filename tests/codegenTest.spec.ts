import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).click();
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Automation Testing');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Playwright');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Do Samples');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await expect(page.getByText('Automation Testing')).toBeVisible();
  await page.getByText('Playwright').click();
  await page.getByText('Do Samples').click();
  await expect(page.getByRole('listitem').filter({ hasText: 'Automation Testing' }).getByLabel('Toggle Todo')).not.toBeChecked();
  await page.getByRole('listitem').filter({ hasText: 'Playwright' }).getByLabel('Toggle Todo').check();
  await page.getByRole('listitem').filter({ hasText: 'Do Samples' }).getByLabel('Toggle Todo').check();
});