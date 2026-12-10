import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';

const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();

for (const [label, url, scroll] of [
  ['BLOG', BASE + '/blog/', 420],
  ['HOME projects', BASE + '/', 'projects'],
]) {
  await p.goto(url, { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
  await p.waitForTimeout(1500);
  if (scroll) await p.evaluate((s) => (typeof s === 'number' ? window.scrollBy(0, s) : document.getElementById(s)?.scrollIntoView({ block: 'center' })), scroll).catch(() => {});
  await p.waitForTimeout(2200);

  const r = await p.evaluate(() => {
    const card = document.querySelector('[data-glass-host]');
    if (!card) return 'no card';
    const cs = getComputedStyle(card);
    return {
      backgroundColor: cs.backgroundColor,
      backgroundImage: cs.backgroundImage.slice(0, 110),
      border: cs.borderColor,
    };
  });
  console.log(`\n=== ${label} ===`);
  console.log(JSON.stringify(r, null, 1));

  // Composited colour through the middle of the card.
  const el = await p.$('[data-glass-host]');
  const b = await el.boundingBox();
  const y = Math.round(b.y + b.height * 0.75);
  const shot = await p.screenshot({ clip: { x: Math.round(b.x) + 6, y, width: Math.round(b.width) - 12, height: 1 } });
  const src = 'data:image/png;base64,' + shot.toString('base64');
  const px = await p.evaluate(async (u) => {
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
  const nums = px.map((c) => c[0] + c[1] + c[2]);
  const mid = px[Math.floor(px.length / 2)];
  console.log(`  interior y=75%: mid=${mid.join(',')} blue-red=${mid[2] - mid[0]} ${mid[2] - mid[0] > 10 ? 'VIOLET' : 'GREY'}  spread=${Math.max(...nums) - Math.min(...nums)}`);
}

await br.close();
