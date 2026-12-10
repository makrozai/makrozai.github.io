import { test, expect } from '@playwright/test';

const BASE = '';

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
  expect(bg).toBe('rgb(13, 10, 22)'); // #0d0a16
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

test('blog lists real project articles, not placeholders', async ({ page }) => {
  await page.goto(`${BASE}/blog/`);

  const cards = page.locator('h2');
  await expect(cards).toHaveCount(2);
  await expect(page.getByRole('heading', { name: /Eligiusmc/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /nayra-ui/ })).toBeVisible();

  // The old fictional posts must be gone.
  await expect(page.getByText(/Integrando DeepSeek/)).toHaveCount(0);
  await expect(page.getByText(/Futuro del Frontend/)).toHaveCount(0);
});

test('blog article renders with BlogPosting schema and paired hreflang', async ({ page }) => {
  await page.goto(`${BASE}/blog/eligiusmc-hexagonal-packets/`);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Eligiusmc');

  const jsonLd = await page.evaluate(() => {
    const nodes = [...document.querySelectorAll('script[type="application/ld+json"]')];
    return nodes.map((n) => JSON.parse(n.textContent ?? '{}'));
  });
  const posting = jsonLd.find((d) => d['@type'] === 'BlogPosting');
  expect(posting).toBeTruthy();
  expect(posting.datePublished).toBe('2026-06-12');

  const enHref = await page
    .locator('link[rel="alternate"][hreflang="en"]')
    .getAttribute('href');
  expect(enHref).toContain('/en/blog/eligiusmc-hexagonal-packets/');
});

test('Spanish and English blog share the same slug', async ({ page }) => {
  const es = await page.goto(`${BASE}/blog/nayra-ui-design-system/`);
  const en = await page.goto(`${BASE}/en/blog/nayra-ui-design-system/`);
  expect(es?.status()).toBe(200);
  expect(en?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('English alternate is reachable', async ({ page }) => {
  const response = await page.goto(`${BASE}/en/`);
  expect(response?.status()).toBe(200);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Scalable systems');
});

test('brand manual documents palette, logo rules and the mascot', async ({ page }) => {
  const response = await page.goto(`${BASE}/brand/`);
  expect(response?.status()).toBe(200);

  await expect(page.getByRole('heading', { level: 1 })).toContainText('makrozai');

  // Every official colour is documented. The palette renders each hex as a
  // <code>, and the contrast table repeats it in a <td>, so assert on the
  // first occurrence rather than requiring a unique match.
  for (const hex of ['#fffaca', '#eb99ff', '#b342e8', '#5e1d89', '#0d0a16']) {
    await expect(page.getByText(hex, { exact: true }).first()).toBeVisible();
  }

  // Usage rules and the mascot story.
  await expect(page.getByRole('heading', { name: 'Reglas de uso' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: 'Nix' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 3, name: 'Nix' })).toBeVisible();
  // The mascot story now appears twice — as the card title and as the
  // paragraph — so match the first occurrence.
  await expect(page.getByText(/gato espacial/).first()).toBeVisible();
});

test('unknown route returns the 404 page', async ({ page }) => {
  const response = await page.goto(`${BASE}/no-existe/`);
  expect(response?.status()).toBe(404);
  await expect(page.getByText('404')).toBeVisible();
});
