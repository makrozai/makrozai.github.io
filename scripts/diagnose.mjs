import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

const failed = [];
page.on('requestfailed', (r) => failed.push(r.url().slice(0, 120) + ' :: ' + r.failure()?.errorText));

await page.goto(BASE + '/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
await page.waitForTimeout(2500);

const res = await page.evaluate(async () => {
  await document.fonts.ready;
  const h1 = document.querySelector('h1');
  const body = document.querySelector('p');
  const faces = [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`);
  return {
    spaceGroteskLoaded: document.fonts.check('700 48px "Space Grotesk"'),
    interLoaded: document.fonts.check('400 16px "Inter"'),
    faces,
    h1Family: h1 ? getComputedStyle(h1).fontFamily : null,
    h1Resolved: h1 ? getComputedStyle(h1).fontFamily.split(',').slice(0, 2).join(',') : null,
    bodyFamily: body ? getComputedStyle(body).fontFamily : null,
    // The rendered width differs between Space Grotesk and Segoe UI — a
    // measurable proxy for "did the webfont actually get used".
    h1Width: h1 ? Math.round(h1.getBoundingClientRect().width) : null,
    loadedURLs: performance.getEntriesByType('resource')
      .filter((r) => r.name.includes('/fonts/'))
      .map((r) => r.name.split('/').pop()),
  };
});
console.log('=== FONT VERIFICATION ===');
console.log(JSON.stringify(res, null, 1));
console.log('failed requests: ' + (failed.length ? failed.join(' | ') : 'none'));
await browser.close();
