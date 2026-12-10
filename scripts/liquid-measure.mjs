import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';

/**
 * Is the card translucent like the documentation's example, or a solid panel?
 *
 * A solid card paints its own fill: its interior is uniform and clearly
 * differs from the page behind it. Translucent glass shows the backdrop
 * through it, so the interior tracks the backdrop's colour and varies with it.
 */
const check = async (page, sel, label) => {
  const el = await page.$(sel);
  if (!el) return `${label}: NOT FOUND`;
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(1600);
  const b = await el.boundingBox();
  if (!b || b.width < 60) return `${label}: too small`;

  const y = Math.round(b.y + b.height * 0.7);
  const shot = await page.screenshot({ clip: { x: Math.round(b.x), y, width: Math.round(b.width), height: 1 } });
  const src = 'data:image/png;base64,' + shot.toString('base64');

  // Backdrop just to the left of the card, same height.
  const bx = Math.max(0, Math.round(b.x) - 40);
  const bshot = await page.screenshot({ clip: { x: bx, y, width: 40, height: 1 } });
  const bsrc = 'data:image/png;base64,' + bshot.toString('base64');

  const read = async (u) => {
    const i = new Image();
    i.src = u;
    await i.decode();
    const c = document.createElement('canvas');
    c.width = i.width;
    c.height = i.height;
    const x = c.getContext('2d');
    x.drawImage(i, 0, 0);
    const step = Math.max(1, Math.floor(i.width / 9));
    const o = [];
    for (let k = 0; k < i.width; k += step) o.push(Array.from(x.getImageData(k, 0, 1, 1).data).slice(0, 3));
    return o;
  };

  const inside = await page.evaluate(read, src);
  const outside = await page.evaluate(read, bsrc);

  const n = inside.map((c) => c[0] + c[1] + c[2]);
  const inner = n.slice(1, -1);
  const spread = Math.max(...inner) - Math.min(...inner);
  const mid = inside[Math.floor(inside.length / 2)];
  const bd = outside[Math.floor(outside.length / 2)];
  const delta = Math.abs(mid[0] - bd[0]) + Math.abs(mid[1] - bd[1]) + Math.abs(mid[2] - bd[2]);

  const verdict =
    spread > 14 ? 'TRANSLUCENT + varies (doc-like)' : delta < 25 ? 'translucent, flat backdrop' : 'SOLID panel';

  return `${label}: mid=${mid.join(',')} backdrop=${bd.join(',')} spread=${spread} delta=${delta}\n    ${verdict}\n    inside : ${inside.map((c) => c.join(',')).join(' | ')}`;
};

const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();

await p.goto(BASE + '/blog/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
await p.waitForTimeout(2500);
await p.evaluate(() => window.scrollBy(0, 420));
await p.waitForTimeout(2200);
console.log(await check(p, '[data-glass-host]', 'BLOG CARD '));

await p.goto(BASE + '/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
await p.waitForTimeout(2500);
await p.evaluate(() => document.getElementById('projects')?.scrollIntoView({ block: 'center' }));
await p.waitForTimeout(2200);
console.log(await check(p, '#projects [data-glass-host]', 'PROJ CARD '));

await br.close();
