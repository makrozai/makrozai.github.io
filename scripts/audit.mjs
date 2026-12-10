import { chromium } from '@playwright/test';

const browser = await chromium.launch();

const AUDIT = `(() => {
  const ctx = document.createElement('canvas').getContext('2d');
  // canvas normalizes any CSS color (oklab, color-mix, ...) to rgba()
  const norm = (s) => { ctx.fillStyle = '#000'; ctx.fillStyle = s; const v = ctx.fillStyle; return v === '#000000' && s !== '#000' ? null : v; };
  const nums = (s) => (s.match(/[\\d.]+/g) || []).map(Number);

  const lum = (r, g, b) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126*f(r) + 0.7152*f(g) + 0.0722*f(b); };
  const ratio = (a, b) => { const la = lum(...a), lb = lum(...b); const [hi, lo] = la > lb ? [la, lb] : [lb, la]; return +((hi + 0.05) / (lo + 0.05)).toFixed(2); };

  const backdropOf = (el) => {
    let n = el;
    while (n) {
      const m = nums(getComputedStyle(n).backgroundColor);
      if (m.length >= 3 && (m.length < 4 || m[3] > 0.5)) return m.slice(0, 3);
      n = n.parentElement;
    }
    return [37, 13, 58];
  };
  const over = (fg, bd) => { const a = fg.length > 3 ? fg[3] : 1; return [ fg[0]*a + bd[0]*(1-a), fg[1]*a + bd[1]*(1-a), fg[2]*a + bd[2]*(1-a) ]; };

  const out = { url: location.pathname, vw: window.innerWidth };
  const fails = [], passes = [];
  const seen = new Set();

  document.querySelectorAll('p,h1,h2,h3,h4,a,span,li,code,button').forEach((el) => {
    if (!el.textContent.trim() || el.children.length > 0) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const raw = norm(cs.color);
    if (!raw) return;
    const bd = backdropOf(el);
    const fg = over(nums(raw), bd);
    const size = parseFloat(cs.fontSize);
    const weight = parseInt(cs.fontWeight) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const cr = ratio(fg, bd);
    const need = large ? 3 : 4.5;
    const key = raw + '|' + size;
    if (seen.has(key)) return;
    seen.add(key);
    const rec = { t: el.textContent.trim().slice(0, 24), size: +size.toFixed(1), ratio: cr, need };
    (cr >= need ? passes : fails).push(rec);
  });

  out.failCount = fails.length;
  out.passCount = passes.length;
  out.fails = fails.slice(0, 12);

  out.overflow = document.documentElement.scrollW > window.innerWidth + 1;
  out.scrollW = document.documentElement.scrollWidth;
  out.overflowers = [...document.querySelectorAll('*')]
    .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
    .slice(0, 6)
    .map((el) => (el.tagName.toLowerCase() + '.' + ([...el.classList].find(c=>c)||'')).slice(0, 40));

  const w = {};
  document.querySelectorAll('main section, main > div, article, header nav, footer > div, h1, .prose').forEach((el) => {
    const cls = [...el.classList].find((c) => c.startsWith('max-w-')) || el.tagName.toLowerCase();
    (w[cls] = w[cls] || new Set()).add(Math.round(el.getBoundingClientRect().width));
  });
  out.widths = Object.fromEntries(Object.entries(w).map(([k, v]) => [k, [...v]]));

  const small = [];
  document.querySelectorAll('a, button').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    if (r.height < 44 || r.width < 44) small.push((el.textContent.trim().slice(0,16) || el.tagName) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  });
  out.smallTargets = small.slice(0, 10);
  out.smallCount = small.length;

  out.glassHosts = document.querySelectorAll('[data-glass-host]').length;
  out.canvases = document.querySelectorAll('canvas').length;
  out.sections = document.querySelectorAll('main section').length;
  out.bodyBg = getComputedStyle(document.body).backgroundColor;
  return out;
})()`;

for (const [label, url, vp] of [
  ['HOME 1440', 'https://makrozai.github.io/', { width: 1440, height: 900 }],
  ['HOME 390', 'https://makrozai.github.io/', { width: 390, height: 844 }],
  ['BLOG 1440', 'https://makrozai.github.io/blog/', { width: 1440, height: 900 }],
  ['POST 390', 'https://makrozai.github.io/blog/eligiusmc-hexagonal-packets/', { width: 390, height: 844 }],
]) {
  const c = await browser.newContext({ viewport: vp });
  const p = await c.newPage();
  await p.goto(url, { waitUntil: 'networkidle' }).catch(() => {});
  await p.waitForTimeout(1200);
  const res = await p.evaluate(AUDIT);
  console.log('\n===== ' + label + ' =====');
  console.log(JSON.stringify(res, null, 1));
  await c.close();
}
await browser.close();
