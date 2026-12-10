import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';
const browser = await chromium.launch();

// --- desktop: links inline, no hamburger ---
const dctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const dpage = await dctx.newPage();
const errs = [];
dpage.on('pageerror', (e) => errs.push(String(e.message).slice(0, 200)));
await dpage.goto(BASE + '/', { waitUntil: 'networkidle' }).catch((e) => errs.push('GOTO ' + e.message));
await dpage.waitForTimeout(2500);

const desktop = await dpage.evaluate(() => {
  const burger = document.getElementById('mg-menu-open');
  const inline = document.querySelector('header nav > div');
  const hero = document.querySelector('main > section');
  return {
    burgerHidden: burger ? getComputedStyle(burger).display === 'none' : null,
    inlineLinksVisible: inline ? getComputedStyle(inline).display !== 'none' : null,
    inlineLinkCount: inline ? inline.querySelectorAll('a').length : 0,
    navH: Math.round(document.querySelector('header nav').getBoundingClientRect().height),
    heroH: hero ? Math.round(hero.getBoundingClientRect().height) : null,
    h3: document.querySelectorAll('#projects h3').length,
  };
});
console.log('=== DESKTOP 1440 ===');
console.log(JSON.stringify(desktop, null, 1));

// scroll to projects to confirm hydration persists
await dpage.evaluate(() => document.getElementById('projects')?.scrollIntoView({ block: 'center' }));
await dpage.waitForTimeout(2000);
const after = await dpage.evaluate(() => document.querySelectorAll('#projects h3').length);
console.log(`hydration after scroll: ${after} cards  ${after === desktop.h3 && after > 0 ? 'PASS' : 'FAIL'}`);
await dctx.close();

// --- mobile: overlay targets ---
const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mpage = await mctx.newPage();
mpage.on('pageerror', (e) => errs.push(String(e.message).slice(0, 200)));
await mpage.goto(BASE + '/', { waitUntil: 'networkidle' }).catch((e) => errs.push('GOTO ' + e.message));
await mpage.waitForTimeout(2000);
await mpage.click('#mg-menu-open');
await mpage.waitForTimeout(600);
const mobile = await mpage.evaluate(() => {
  const menu = document.getElementById('mg-menu');
  const all = [...menu.querySelectorAll('a, button')];
  return {
    targets: all.map((el) => {
      const r = el.getBoundingClientRect();
      return `${(el.textContent.trim() || el.getAttribute('aria-label') || 'btn').slice(0, 14)} ${Math.round(r.width)}x${Math.round(r.height)}`;
    }),
    failing: all.filter((el) => { const r = el.getBoundingClientRect(); return r.height < 44 || r.width < 44; }).length,
  };
});
console.log('=== MOBILE OVERLAY TARGETS ===');
console.log(JSON.stringify(mobile, null, 1));
await mctx.close();

console.log('pageerrors: ' + (errs.length ? errs.join(' | ') : 'none'));
await browser.close();
