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

test('invalid amounts recover and demo pricing is explicit', async ({ page }) => {
  await page.goto('/');
  const amount = page.getByLabel('Amount in INR');
  const estimate = page.getByLabel('Estimated ETH');
  await amount.fill('-1');
  await expect(amount).toHaveAttribute('aria-invalid', 'true');
  await expect(estimate).toHaveValue('');
  await expect(page.getByRole('alert')).toContainText('non-negative');
  await amount.fill('0.5');
  await expect(amount).toHaveAttribute('aria-invalid', 'false');
  await expect(estimate).toHaveValue(String(0.5 / 150757.99));
  await amount.fill('');
  await expect(estimate).toHaveValue('0');
  await expect(page.getByText('Demo price per ETH')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Buy (demo only)' })).toBeDisabled();
});
