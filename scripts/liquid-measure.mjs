import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';

const BUTTONS = `(() => {
  const describe = (el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return {
      label: el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 26),
      tag: el.tagName.toLowerCase(),
      size: /\\b(h-8|h-10|h-12|h-16)\\b/.exec(el.className)?.[1] || '?',
      h: Math.round(r.height),
      w: Math.round(r.width),
      bg: cs.backgroundColor,
      image: cs.backgroundImage === 'none' ? 'none' : cs.backgroundImage.slice(0, 70),
      material: /material="(\\w+)"/.exec(el.outerHTML.slice(0, 400))?.[1] || (el.hasAttribute('data-glass-host') ? 'glass-host' : 'NONE'),
      glassHost: el.hasAttribute('data-glass-host'),
      canvas: !!el.querySelector('canvas'),
    };
  };
  // Every element that looks like a control and is not inside another control.
  const els = [...document.querySelectorAll('button, a')].filter((el) => {
    const cs = getComputedStyle(el);
    const pill = cs.borderRadius !== '0px' && parseFloat(cs.height) >= 32;
    return pill && !el.closest('nav') && !el.closest('#mg-menu');
  });
  return els.map(describe);
})()`;

const CARDS = `(() => {
  const cards = [...document.querySelectorAll('[data-glass-host]')].filter((e) => !e.matches('button, a'));
  return cards.slice(0, 4).map((c) => {
    const cs = getComputedStyle(c);
    return {
      box: Math.round(c.getBoundingClientRect().width) + 'x' + Math.round(c.getBoundingClientRect().height),
      bg: cs.backgroundColor,
      image: cs.backgroundImage === 'none' ? 'none' : cs.backgroundImage.slice(0, 70),
      border: cs.borderColor,
    };
  });
})()`;

const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();

for (const [label, url, scroll] of [
  ['HOME', BASE + '/', 'projects'],
  ['BLOG POST', BASE + '/blog/eligiusmc-hexagonal-packets/', null],
  ['BRAND', BASE + '/brand/', 700],
]) {
  await p.goto(url, { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
  await p.waitForTimeout(2000);
  if (scroll) await p.evaluate((s) => (typeof s === 'number' ? window.scrollBy(0, s) : document.getElementById(s)?.scrollIntoView({ block: 'center' })), scroll).catch(() => {});
  await p.waitForTimeout(2200);

  console.log(`\n############ ${label} — BUTTONS ############`);
  console.log(JSON.stringify(await p.evaluate(BUTTONS), null, 1));
  console.log(`--- CARDS ---`);
  console.log(JSON.stringify(await p.evaluate(CARDS), null, 1));
}

await br.close();
