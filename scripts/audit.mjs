import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';
const browser = await chromium.launch();

// 1. code blocks must scroll inside their own box, not widen the page
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.goto(BASE + '/blog/eligiusmc-hexagonal-packets/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO: ' + e.message));
await page.waitForTimeout(1200);

const code = await page.evaluate(() => {
  const pres = [...document.querySelectorAll('pre')];
  return {
    preCount: pres.length,
    scrolls: pres.map((p) => ({
      overflowX: getComputedStyle(p).overflowX,
      clientW: p.clientWidth,
      scrollW: p.scrollWidth,
      willScroll: p.scrollWidth > p.clientWidth,
    })),
    pageScrollsHorizontally: document.documentElement.scrollWidth > window.innerWidth + 1,
    scrollW: document.documentElement.scrollWidth,
    innerW: window.innerWidth,
  };
});
console.log('=== CODE BLOCKS (390px) ===');
console.log(JSON.stringify(code, null, 1));

// 2. touch targets across the site
for (const [label, path] of [
  ['HOME', '/'],
  ['BLOG', '/blog/'],
  ['BRAND', '/brand/'],
]) {
  const c2 = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const p2 = await c2.newPage();
  await p2.goto(BASE + path, { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + path + ': ' + e.message));
  await p2.waitForTimeout(1200);
  const res = await p2.evaluate(() => {
    const small = [];
    document.querySelectorAll('a, button').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width) return;
      if (r.height < 44 || r.width < 44) small.push((el.textContent.trim().slice(0, 18) || el.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
    });
    return {
      smallCount: small.length,
      small: small.slice(0, 8),
      overflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      bg: getComputedStyle(document.body).backgroundColor,
      icons: document.querySelectorAll('svg[viewBox="0 0 256 256"]').length,
    };
  });
  console.log('=== ' + label + ' 390 ===');
  console.log(JSON.stringify(res));
  await c2.close();
}

await browser.close();
