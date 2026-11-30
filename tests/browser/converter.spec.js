import { test, expect } from '@playwright/test';

test('switching tokens retains entered INR and uses the selected rate', async ({ page }) => {
  await page.goto('/');
  await page.locator('input[type=number]').fill('150757.99');
  await expect(page.locator('input[readonly]')).toHaveValue('1');
  await page.locator('#dropdown-basic').click();
  await page.getByText('Bitcoin', { exact: true }).click();
  await expect(page.locator('input[type=number]')).toHaveValue('150757.99');
  await expect(page.locator('input[readonly]')).toHaveValue(String(150757.99 / 2330685.5));
  await page.locator('#dropdown-basic').click();
  await page.getByText('Ethereum', { exact: true }).click();
  await expect(page.locator('input[readonly]')).toHaveValue('1');
});
