import { test, expect } from '@playwright/test';

const BASE = '/makrozai';

test('home renders real HTML with brand identity', async ({ page }) => {
  const response = await page.goto(`${BASE}/`);
  expect(response?.status()).toBe(200);

  await expect(page).toHaveTitle(/Marco Condori/);

  // Static HTML: the H1 must be present before any JS runs.
  const h1 = page.getByRole('heading', { level: 1 });
  await expect(h1).toBeVisible();
  await expect(h1).toContainText('Sistemas Escalables');

  // Brand colors are applied through the design tokens.
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(37, 13, 58)'); // #250d3a
});

test('home hydrates the LiquidGlass islands', async ({ page }) => {
  await page.goto(`${BASE}/`);

  const islands = page.locator('astro-island');
  await expect(islands.first()).toBeAttached();

  // The glass layer mounts once React hydrates the ProjectCards island.
  await expect(page.locator('[data-glass-host]').first()).toBeAttached({ timeout: 15_000 });
});

test('blog index is served as static HTML', async ({ page }) => {
  const response = await page.goto(`${BASE}/blog/`);
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('English alternate is reachable', async ({ page }) => {
  const response = await page.goto(`${BASE}/en/`);
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Scalable systems');
});

test('unknown route returns the 404 page', async ({ page }) => {
  const response = await page.goto(`${BASE}/no-existe/`);
  expect(response?.status()).toBe(404);
  await expect(page.getByText('404')).toBeVisible();
});
