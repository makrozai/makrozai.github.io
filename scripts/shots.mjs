import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const OUT = process.env.SHOT_DIR;
mkdirSync(OUT, { recursive: true });

const shots = [
  ['home-desktop', 'https://makrozai.github.io/', { width: 1440, height: 900 }, false],
  ['home-mobile', 'https://makrozai.github.io/', { width: 390, height: 844 }, true],
  ['blog-desktop', 'https://makrozai.github.io/blog/', { width: 1440, height: 900 }, false],
  ['blog-mobile', 'https://makrozai.github.io/blog/', { width: 390, height: 844 }, true],
  ['brand-desktop', 'https://makrozai.github.io/brand/', { width: 1440, height: 900 }, false],
  ['post-desktop', 'https://makrozai.github.io/blog/eligiusmc-hexagonal-packets/', { width: 1440, height: 900 }, false],
];

const browser = await chromium.launch();

for (const [name, url, viewport, mobile] of shots) {
  const ctx = await browser.newContext({
    viewport,
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle' }).catch(() => {});
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
  console.log(`shot ${name}`);
  await ctx.close();
}

await browser.close();
