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

test('mobile navigation opens by keyboard and Escape restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Toggle navigation' });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Trade', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Trade', exact: true }).click();
  await expect(page.getByLabel('Amount in INR')).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(toggle).toHaveCount(0);
});

for (const width of [320, 768, 1280]) {
  test(`converter remains usable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.getByLabel('Amount in INR').fill('9007199254740991');
    await expect(page.getByLabel('Estimated ETH')).not.toHaveValue('');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.locator('#dropdown-basic').click();
    await page.getByText('Bitcoin', { exact: true }).click();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: `/tmp/neo-fi-${width}.png`, fullPage: true });
  });
}

test('production bundle loads without runtime exceptions or duplicate CDN scripts', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await expect(page).toHaveTitle('NeoFi | INR conversion demo');
  await page.getByLabel('Amount in INR').fill('150757.99');
  await expect(page.getByLabel('Estimated ETH')).toHaveValue('1');
  await expect(page.locator('script[src*="cdn.jsdelivr.net"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});
