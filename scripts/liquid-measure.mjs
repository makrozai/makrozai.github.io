import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';

const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: 1440, height: 900 } });
const p = await ctx.newPage();

await p.goto(BASE + '/blog/', { waitUntil: 'networkidle' }).catch((e) => console.log('GOTO ' + e.message));
await p.waitForTimeout(2500);
await p.evaluate(() => window.scrollBy(0, 420));
await p.waitForTimeout(2500);

const canvasBand = () =>
  p.evaluate(() => {
    const canvas = document.querySelector('[data-glass-host] canvas');
    if (!canvas) return null;
    const c = canvas.getContext('2d');
    if (!c) return null;
    const w = canvas.width, h = canvas.height;
    const at = (x, y) => Array.from(c.getImageData(x, y, 1, 1).data);
    const mid = Math.floor(h / 2);
    return [0.2, 0.5, 0.8].map((f) => at(Math.floor(w * f), mid).join(','));
  });

const inject = (css) =>
  p.evaluate((style) => {
    const main = document.querySelector('main');
    main.style.position = 'relative';
    const el = document.createElement('div');
    el.id = '__probe';
    el.style.cssText = 'position:absolute; inset:0; z-index:0; pointer-events:none; ' + style;
    main.insertBefore(el, main.firstChild);
    [...main.children].forEach((n) => {
      if (n.id !== '__probe') { n.style.position = 'relative'; n.style.zIndex = '1'; }
    });
  }, css);

const redraw = async () => {
  await p.evaluate(() => window.scrollBy(0, -80));
  await p.waitForTimeout(300);
  await p.evaluate(() => window.scrollBy(0, 80));
  await p.waitForTimeout(1200);
  await p.hover('[data-glass-host]').catch(() => {});
  await p.waitForTimeout(900);
};

const remove = () => p.evaluate(() => document.getElementById('__probe')?.remove());

console.log('baseline            :', JSON.stringify(await canvasBand()));

await inject('background:#ff3d7f;');
await redraw();
const solid = await canvasBand();
console.log('solid #ff3d7f      :', JSON.stringify(solid));
console.log('  -> picked up      :', solid.some((c) => c.startsWith('255,61,127')) ? 'YES' : 'NO');
await remove();
await redraw();

await inject('background:linear-gradient(90deg,#ff3d7f,#ffd60a);');
await redraw();
const grad = await canvasBand();
console.log('gradient           :', JSON.stringify(grad));
console.log('  -> picked up      :', grad.some((c) => { const [r, g] = c.split(',').map(Number); return r > 150 || g > 150; }) ? 'YES' : 'NO');
await remove();

await br.close();
