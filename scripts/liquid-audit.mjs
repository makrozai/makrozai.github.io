import { chromium } from '@playwright/test';

/**
 * Coherence audit against the liquid-glass skill rules.
 *
 * The skill's division of labour (its "Glass on the controls, plain panels"
 * rule): buttons, tabs, sliders, menus and selects are glass; layout panels
 * (sidebars, inspectors, timelines) are plain elements with their own
 * background. Content cards over colour/imagery/motion are GlassCard.
 *
 * This script inventories, per view:
 *   liquid  -> elements carrying data-glass-host (real LiquidGlass, hydrated)
 *   bespoke -> elements using our own .glass CSS class (hand-rolled look)
 *   plain   -> interactive elements that look like controls but are neither
 */
const BASE = process.env.BASE || 'http://localhost:4321';

const AUDIT = `(() => {
  const out = { url: location.pathname };

  const describe = (el) => {
    const cls = [...el.classList].join(' ').slice(0, 70);
    return (el.tagName.toLowerCase() + ' "' + el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 22) + '" [' + cls + ']');
  };

  out.liquid = [...document.querySelectorAll('[data-glass-host]')].map(describe);
  out.liquidCount = out.liquid.length;
  out.canvasCount = document.querySelectorAll('canvas').length;

  out.bespokeGlass = [...document.querySelectorAll('.glass')].map(describe);
  out.bespokeCount = out.bespokeGlass.length;

  // Interactive elements that are neither real glass nor a plain text link.
  out.plainControls = [...document.querySelectorAll('button, a[class*="rounded-full"], a[class*="px-"]')]
    .filter((el) => !el.closest('[data-glass-host]'))
    .filter((el) => {
      const cs = getComputedStyle(el);
      return cs.borderRadius !== '0px' || /bg-|border/.test(el.className);
    })
    .map(describe);
  out.plainControlCount = out.plainControls.length;

  out.emojiIcons = [...document.querySelectorAll('body *')]
    .filter((el) => el.children.length === 0 && /\\p{Extended_Pictographic}/u.test(el.textContent || ''))
    .map((el) => el.textContent.trim().slice(0, 20))
    .slice(0, 8);

  return out;
})()`;

const browser = await chromium.launch();
const views = [
  ['HOME', '/'],
  ['BLOG', '/blog/'],
  ['POST', '/blog/eligiusmc-hexagonal-packets/'],
  ['BRAND', '/brand/'],
];

for (const [label, path] of views) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(BASE + path, { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
  await page.waitForTimeout(1800);
  // hydrate everything visible
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);

  const res = await page.evaluate(AUDIT);
  console.log('\n==================== ' + label + ' ====================');
  console.log(`LIQUID (data-glass-host): ${res.liquidCount}   canvases: ${res.canvasCount}`);
  console.log(`BESPOKE (.glass CSS):     ${res.bespokeCount}`);
  console.log(`PLAIN CONTROLS:           ${res.plainControlCount}`);
  if (res.emojiIcons.length) console.log(`EMOJI AS ICONS:           ${res.emojiIcons.join(' | ')}`);
  console.log('--- liquid ---');
  res.liquid.forEach((x) => console.log('  + ' + x));
  console.log('--- bespoke ---');
  res.bespokeGlass.forEach((x) => console.log('  ~ ' + x));
  console.log('--- plain controls ---');
  res.plainControls.forEach((x) => console.log('  - ' + x));
  await ctx.close();
}
await browser.close();
