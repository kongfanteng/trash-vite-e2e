import { test, expect } from '@playwright/test'

test('测试计数功能', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: '计数' }).click()
  await page.getByRole('button', { name: '计数' }).click()
  await page.getByRole('link', { name: 'About' }).click()
  await expect(page.getByTestId('counter-count')).toHaveText('2')
  await page.goBack()
  await page.getByRole('button', { name: '计数' }).click()
  await page.getByRole('button', { name: '计数' }).click()
  await page.getByRole('link', { name: 'About' }).click()
  await expect(page.getByTestId('counter-count')).toHaveText('4')
})
