import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';

const sample = async (page, sel, label) => {
  const el = await page.$(sel);
  if (!el) return `${label}: NOT FOUND`;
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  const b = await el.boundingBox();
  if (!b || b.width < 40) return `${label}: small`;
  // Three horizontal lines: upper, middle and lower interior.
  const out = [];
  for (const f of [0.25, 0.5, 0.75]) {
    const y = Math.round(b.y + b.height * f);
    const shot = await page.screenshot({ clip: { x: Math.round(b.x) + 6, y, width: Math.round(b.width) - 12, height: 1 } });
    const src = 'data:image/png;base64,' + shot.toString('base64');
    const s = await page.evaluate(async (u) => {
      const i = new Image();
      i.src = u;
      await i.decode();
      const c = document.createElement('canvas');
      c.width = i.width;
      c.height = i.height;
      const x = c.getContext('2d');
      x.drawImage(i, 0, 0);
      const st = Math.max(1, Math.floor(i.width / 7));
      const o = [];
      for (let k = 0; k < i.width; k += st) o.push(Array.from(x.getImageData(k, 0, 1, 1).data).slice(0, 3));
      return o;
    }, src);
    const nums = s.map((c) => c[0] + c[1] + c[2]);
    // Colour character: violet means blue > red; grey means red ≈ green ≈ blue.
    const mid = s[Math.floor(s.length / 2)];
    const violet = mid[2] - mid[0];
    out.push(`  y=${Math.round(f * 100)}%  spread=${Math.max(...nums) - Math.min(...nums)}  mid=${mid.join(',')}  blue-red=${violet} ${violet > 10 ? 'VIOLET' : violet < -10 ? 'WARM' : 'GREY'}`);
  }
  return `${label}:\n${out.join('\n')}`;
};

const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();

await p.goto(BASE + '/blog/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
await p.waitForTimeout(2500);
await p.evaluate(() => window.scrollBy(0, 420));
await p.waitForTimeout(2500);
console.log(await sample(p, '[data-glass-host]', 'BLOG CARD'));

// Navbar for reference: what a "good" liquid surface measures as.
const navSample = await p.evaluate(() => {
  const nav = document.querySelector('header nav');
  const cs = getComputedStyle(nav);
  return { bg: cs.backgroundImage.slice(0, 120), blur: cs.backdropFilter };
});
console.log('NAVBAR:', JSON.stringify(navSample));

await br.close();
