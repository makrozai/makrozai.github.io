import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';
const browser = await chromium.launch();

for (const [label, vp] of [
  ['DESKTOP 1440', { width: 1440, height: 900 }],
  ['MOBILE 390', { width: 390, height: 844 }],
]) {
  const ctx = await browser.newContext({ viewport: vp, isMobile: vp.width < 500, hasTouch: vp.width < 500 });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
  await page.waitForTimeout(2500);

  const res = await page.evaluate(() => {
    const r = (el) => { const b = el.getBoundingClientRect(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
    const hero = document.querySelector('main > section');
    const eyebrow = hero?.querySelector('p');
    const h1 = hero?.querySelector('h1');
    const lead = hero?.querySelector('p.mg-rise:nth-of-type(2)') || hero?.querySelectorAll('p')[1];
    const btnWrap = hero?.querySelector('.mg-rise[style*="270ms"]') || hero?.querySelector('div.mg-rise');
    const btns = [...(btnWrap?.querySelectorAll('button, a') || [])];
    const nix = hero?.querySelector('img');
    const nav = document.querySelector('header nav');
    const dl = hero?.querySelector('dl');

    return {
      eyebrow: eyebrow ? r(eyebrow) : null,
      h1: h1 ? r(h1) : null,
      lead: lead ? r(lead) : null,
      buttonsWrap: btnWrap ? r(btnWrap) : null,
      buttons: btns.map((b) => ({ text: b.textContent.trim().slice(0, 12), ...r(b), display: getComputedStyle(b).display, justify: getComputedStyle(btnWrap).justifyContent })),
      nix: nix ? r(nix) : null,
      navBottom: nav ? Math.round(nav.getBoundingClientRect().bottom) : null,
      metrics: dl ? r(dl) : null,
      heroH: hero ? Math.round(hero.getBoundingClientRect().height) : null,
      viewportH: window.innerHeight,
    };
  });
  console.log('\n===== ' + label + ' =====');
  console.log(JSON.stringify(res, null, 1));
  if (res.nix && res.navBottom !== null) {
    console.log(`gap nav-bottom -> nix-top: ${res.nix.y - res.navBottom}px`);
  }
  if (res.buttons.length === 2) {
    const [a, b] = res.buttons;
    console.log(`buttons: same height = ${a.h === b.h} (${a.h} vs ${b.h}); y offset = ${b.y - a.y}; stacked = ${b.y > a.y + a.h}`);
    console.log(`left edge vs h1 left: btn=${a.x} h1=${res.h1?.x}  aligned=${a.x === res.h1?.x}`);
  }
  await ctx.close();
}
await browser.close();
