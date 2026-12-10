import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';

const CHAIN = `(() => {
  const card = document.querySelector('#projects [data-glass-host]');
  if (!card) return 'no card';
  const props = ['transform', 'filter', 'backdropFilter', 'perspective', 'willChange', 'contain', 'isolation', 'mixBlendMode', 'opacity', 'zIndex', 'position'];
  const out = [];
  let n = card;
  while (n && n !== document.documentElement) {
    const cs = getComputedStyle(n);
    const row = { el: n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + '.' + ([...n.classList].slice(0, 2).join('.') || '-') };
    for (const p of props) { const v = cs[p]; if (v && v !== 'none' && v !== 'auto' && v !== 'normal' && v !== '0') row[p] = v; }
    out.push(row);
    n = n.parentElement;
  }
  return out;
})()`;

const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();
await p.goto(BASE + '/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
await p.waitForTimeout(2500);
await p.evaluate(() => document.getElementById('projects')?.scrollIntoView({ block: 'center' }));
await p.waitForTimeout(2200);
console.log('=== ANCESTOR CHAIN (project card) ===');
console.log(JSON.stringify(await p.evaluate(CHAIN), null, 1));

await p.goto(BASE + '/brand/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
await p.waitForTimeout(2500);
await p.evaluate(() => window.scrollBy(0, 900));
await p.waitForTimeout(2200);
console.log('=== ANCESTOR CHAIN (brand card) ===');
const brandChain = await p.evaluate(`(() => {
  const card = document.querySelector('main [data-glass-host]');
  if (!card) return 'no card';
  const props = ['transform', 'filter', 'backdropFilter', 'perspective', 'willChange', 'contain', 'isolation', 'mixBlendMode', 'opacity', 'zIndex', 'position'];
  const out = []; let n = card;
  while (n && n !== document.documentElement) {
    const cs = getComputedStyle(n);
    const row = { el: n.tagName.toLowerCase() + (n.id ? '#' + n.id : '') + '.' + ([...n.classList].slice(0, 2).join('.') || '-') };
    for (const p2 of props) { const v = cs[p2]; if (v && v !== 'none' && v !== 'auto' && v !== 'normal' && v !== '0') row[p2] = v; }
    out.push(row); n = n.parentElement;
  }
  return out;
})()`);
console.log(JSON.stringify(brandChain, null, 1));

await br.close();
