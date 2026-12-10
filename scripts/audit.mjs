/**
 * Full site audit: layout, text clipping, console/network health and SEO,
 * across every built route at desktop and mobile viewports.
 *
 * Usage: BASE=http://localhost:4321 node scripts/audit.mjs
 */
import { chromium } from '@playwright/test';

const BASE = process.env.BASE || 'http://localhost:4321';

const ROUTES = [
  '/',
  '/brand/',
  '/blog/',
  '/blog/eligiusmc-hexagonal-packets/',
  '/blog/nayra-ui-design-system/',
  '/en/',
  '/en/blog/',
  '/en/blog/eligiusmc-hexagonal-packets/',
  '/en/blog/nayra-ui-design-system/',
  '/no-existe/',
];

const VIEWPORTS = [
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'laptop-1440', width: 1440, height: 900 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-360', width: 360, height: 800 },
];

const issues = [];
const add = (sev, route, vp, cat, msg) => issues.push({ sev, route, vp, cat, msg });

/* ---------------------------------------------------------------- in-page */

const PAGE_PROBE = () => {
  const out = { clip: [], overflow: [], brokenImg: [], headings: [], links: [], seo: {}, overlap: [] };

  /* --- text clipped by an overflow:hidden box --- */
  const SR_ONLY = (el) =>
    el.classList.contains('sr-only') ||
    el.classList.contains('sr-only-focusable') ||
    /sr-only/.test(el.className || '') ||
    el.closest('[aria-hidden="true"]') !== null;

  // A text node is clipped when its own box, or the box of an ancestor that
  // actually clips (overflow hidden/clip), cannot contain it. Stop at the
  // first scrollable ancestor: content reachable by scrolling is not clipped.
  const clipAncestor = (el) => {
    let a = el.parentElement;
    while (a && a !== document.body) {
      const cs = getComputedStyle(a);
      if (cs.overflowX === 'auto' || cs.overflowX === 'scroll' || cs.overflowY === 'auto' || cs.overflowY === 'scroll') return null;
      if (cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.overflowY === 'hidden' || cs.overflowY === 'clip') return a;
      a = a.parentElement;
    }
    return null;
  };

  document.querySelectorAll('body *').forEach((el) => {
    if (SR_ONLY(el)) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return;
    if (cs.position === 'fixed') return;

    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;

    const hasOwnText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());

    if (hasOwnText) {
      const dw = el.scrollWidth - el.clientWidth;
      const dh = el.scrollHeight - el.clientHeight;
      const selfClipsX = (cs.overflowX === 'hidden' || cs.overflowX === 'clip') && dw > 1;
      const selfClipsY = (cs.overflowY === 'hidden' || cs.overflowY === 'clip') && dh > 1;

      // Text sticking out past the clipping ancestor's content box.
      let past = 0;
      const anc = clipAncestor(el);
      if (anc) {
        const acs = getComputedStyle(anc);
        const ar = anc.getBoundingClientRect();
        const padR = parseFloat(acs.paddingRight) || 0;
        past = Math.round(r.right - (ar.right - padR));
      }

      const sel = el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : '');

      if (selfClipsX) out.clip.push({ d: `self-x+${dw}`, sel, text: (el.textContent || '').trim().slice(0, 70) });
      else if (selfClipsY) out.clip.push({ d: `self-y+${dh}`, sel, text: (el.textContent || '').trim().slice(0, 70) });
      else if (past > 2) out.clip.push({ d: `past-ancestor+${past}`, sel, text: (el.textContent || '').trim().slice(0, 70) });
    }

    /* --- element past the viewport edge --- */
    if (r.right > window.innerWidth + 1 || r.left < -1) {
      // Skip anything a scrollable ancestor already handles.
      let s = el.parentElement, scrollable = false;
      while (s && s !== document.body) {
        const sc = getComputedStyle(s);
        if (sc.overflowX === 'auto' || sc.overflowX === 'scroll') { scrollable = true; break; }
        s = s.parentElement;
      }
      if (scrollable) return;
      if (cs.position === 'absolute' && el.hasAttribute('aria-hidden')) return;
      out.overflow.push({
        sel: el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.') : ''),
        left: Math.round(r.left), right: Math.round(r.right), iw: window.innerWidth,
      });
    }
  });

  /* --- images --- */
  document.querySelectorAll('img').forEach((img) => {
    if (!img.complete || img.naturalWidth === 0) {
      out.brokenImg.push({ src: img.getAttribute('src'), alt: img.getAttribute('alt') });
    }
  });

  /* --- headings --- */
  let prev = 0;
  document.querySelectorAll('h1,h2,h3,h4,h5,h6').forEach((h) => {
    const lvl = +h.tagName[1];
    if (lvl === 1) out.headings.push({ lvl, text: h.textContent.trim().slice(0, 60) });
    if (prev && lvl > prev + 1) out.headings.push({ skip: `${prev}->${lvl}`, text: h.textContent.trim().slice(0, 50) });
    prev = lvl;
  });

  /* --- links --- */
  document.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    const txt = (a.textContent || '').trim();
    const img = a.querySelector('img[alt]');
    if (!txt && !img && !a.getAttribute('aria-label')) {
      out.links.push({ href, reason: 'no accessible name' });
    }
    if (href === '#' || href === '') out.links.push({ href, reason: 'placeholder href' });
  });

  /* --- SEO --- */
  const g = (s) => document.querySelector(s)?.getAttribute('content') || '';
  const gText = (s) => document.querySelector(s)?.textContent || '';
  out.seo = {
    title: document.title,
    titleLen: document.title.length,
    desc: g('meta[name="description"]'),
    descLen: g('meta[name="description"]').length,
    robots: g('meta[name="robots"]'),
    canonical: document.querySelector('link[rel="canonical"]')?.href || '',
    htmlLang: document.documentElement.lang,
    htmlClass: document.documentElement.className,
    og: {
      type: g('meta[property="og:type"]'),
      url: g('meta[property="og:url"]'),
      title: g('meta[property="og:title"]'),
      desc: g('meta[property="og:description"]'),
      image: g('meta[property="og:image"]'),
      siteName: g('meta[property="og:site_name"]'),
      locale: g('meta[property="og:locale"]'),
    },
    twitter: {
      card: g('meta[name="twitter:card"]'),
      title: g('meta[name="twitter:title"]'),
      image: g('meta[name="twitter:image"]'),
    },
    hreflang: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => l.lang + '=' + l.href),
    jsonLd: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => {
      try { return JSON.parse(s.textContent); } catch (e) { return { PARSE_ERROR: String(e.message).slice(0, 80) }; }
    }),
    imgNoAlt: [...document.querySelectorAll('img:not([alt])')].length,
    h1Count: document.querySelectorAll('h1').length,
    viewport: document.querySelector('meta[name="viewport"]')?.content || '',
    favicons: [...document.querySelectorAll('link[rel~="icon"], link[rel="shortcut icon"]')].map((l) => l.href),
  };

  /* --- overlapping interactive elements --- */
  const inter = [...document.querySelectorAll('a[href], button, input, select, textarea')].filter((el) => {
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && cs.pointerEvents !== 'none';
  });
  for (let i = 0; i < inter.length; i++) {
    for (let j = i + 1; j < inter.length; j++) {
      const a = inter[i].getBoundingClientRect(), b = inter[j].getBoundingClientRect();
      if (a.width === 0 || b.width === 0) continue;
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 8 && oy > 8) {
        // Ignore parent/child relationships.
        if (inter[i].contains(inter[j]) || inter[j].contains(inter[i])) continue;
        out.overlap.push({
          a: inter[i].tagName + ':' + (inter[i].textContent || '').trim().slice(0, 24),
          b: inter[j].tagName + ':' + (inter[j].textContent || '').trim().slice(0, 24),
          ox: Math.round(ox), oy: Math.round(oy),
        });
      }
    }
  }

  return out;
};

/* ----------------------------------------------------------------- runner */

const browser = await chromium.launch();

for (const vp of VIEWPORTS) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });

  for (const route of ROUTES) {
    const page = await ctx.newPage();
    const consoleErrs = [];
    const failed = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrs.push(m.text().slice(0, 160)); });
    page.on('pageerror', (e) => consoleErrs.push('PAGEERROR ' + String(e.message).slice(0, 160)));
    page.on('requestfailed', (r) => failed.push(r.url().slice(0, 120) + ' :: ' + (r.failure()?.errorText || '')));

    let res = null;
    try {
      res = await page.goto(BASE + route, { waitUntil: 'networkidle', timeout: 30000 });
    } catch (e) {
      add('HIGH', route, vp.name, 'nav', 'navigation failed: ' + e.message.slice(0, 100));
      await page.close();
      continue;
    }
    await page.waitForTimeout(600);

    // Walk the whole page first so lazy-loaded images have actually fetched.
    await page.evaluate(async () => {
      const h = document.documentElement.scrollHeight;
      for (let y = 0; y < h; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(900);

    const status = res?.status() ?? 0;
    const expected404 = route === '/no-existe/';
    if (expected404) {
      if (status !== 404) add('MED', route, vp.name, 'http', `expected 404, got ${status}`);
    } else if (status !== 200) {
      add('HIGH', route, vp.name, 'http', `status ${status}`);
    }

    const r = await page.evaluate(PAGE_PROBE);

    /* horizontal scroll */
    const hs = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
    if (hs.sw > hs.iw + 1) add('HIGH', route, vp.name, 'layout', `horizontal scroll: scrollWidth ${hs.sw} > innerWidth ${hs.iw}`);

    /* clipped text */
    r.clip.forEach((c) => add('HIGH', route, vp.name, 'clip', `[${c.d}] ${c.sel} :: "${c.text}"`));

    /* elements past the viewport (skip the atmosphere layer, which is meant to bleed) */
    r.overflow.filter((o) => !o.sel.includes('aria-hidden')).slice(0, 6).forEach((o) =>
      add('MED', route, vp.name, 'overflow', `${o.sel} right=${o.right} vs iw=${o.iw}`));

    /* broken images */
    r.brokenImg.forEach((i) => add('HIGH', route, vp.name, 'img', `broken: ${i.src} (alt=${i.alt})`));

    /* overlaps */
    r.overlap.forEach((o) => add('MED', route, vp.name, 'overlap', `${o.a} X ${o.b} (${o.ox}x${o.oy}px)`));

    /* console / network — the 404 route is expected to log a 404 */
    consoleErrs.slice(0, 5).forEach((m) => {
      if (expected404 && /404/.test(m)) return;
      add('MED', route, vp.name, 'console', m);
    });
    failed.slice(0, 5).forEach((m) => add('HIGH', route, vp.name, 'net', 'failed request: ' + m));

    /* headings */
    if (r.headings.some((h) => h.lvl === 1 && h.text)) {
      const h1s = r.headings.filter((h) => h.lvl === 1);
      if (h1s.length > 1) add('MED', route, vp.name, 'a11y', `${h1s.length} h1 elements`);
    } else if (status === 200 && !expected404) {
      add('HIGH', route, vp.name, 'a11y', 'no h1 on page');
    }
    r.headings.filter((h) => h.skip).forEach((h) => add('LOW', route, vp.name, 'a11y', `heading skip ${h.skip}: "${h.text}"`));

    /* links */
    r.links.forEach((l) => add('MED', route, vp.name, 'link', `${l.reason}: ${l.href}`));

    /* SEO — only for real pages, and only once (desktop) to avoid duplicates */
    if (vp.name === 'desktop-1920' && !expected404) {
      const s = r.seo;
      const need = (cond, cat, msg) => { if (!cond) add('HIGH', route, vp.name, 'seo', msg); };

      need(s.title, 'seo', 'missing <title>');
      need(s.title && s.title.length >= 20 && s.title.length <= 70, 'seo', `title length ${s.titleLen} (want 20-70): "${s.title}"`);
      need(s.desc, 'seo', 'missing meta description');
      need(s.descLen >= 70 && s.descLen <= 165, 'seo', `description length ${s.descLen} (want 70-165)`);
      need(s.canonical, 'seo', 'missing canonical');
      need(s.canonical.includes(new URL(BASE + route).pathname.replace(/\/$/, '')) || route === '/', 'seo', `canonical mismatch: ${s.canonical}`);
      need(s.htmlLang, 'seo', 'missing <html lang>');
      const ogFields = {
        'og:type': s.og.type, 'og:url': s.og.url, 'og:title': s.og.title,
        'og:description': s.og.desc, 'og:image': s.og.image,
        'og:site_name': s.og.siteName, 'og:locale': s.og.locale,
      };
      const ogMissing = Object.keys(ogFields).filter((k) => !ogFields[k]);
      need(ogMissing.length === 0, 'seo', 'missing og tags: ' + ogMissing.join(', '));
      need(s.twitter.card === 'summary_large_image', 'seo', `twitter:card = "${s.twitter.card}"`);
      need(s.jsonLd.length > 0, 'seo', 'no JSON-LD structured data');
      s.jsonLd.forEach((j) => { if (j.PARSE_ERROR) add('HIGH', route, vp.name, 'seo', 'JSON-LD parse error: ' + j.PARSE_ERROR); });
      need(s.h1Count === 1, 'seo', `h1 count = ${s.h1Count}`);
      need(s.imgNoAlt === 0, 'seo', `${s.imgNoAlt} <img> without alt`);
      need(s.viewport.includes('width=device-width'), 'seo', 'missing/incorrect viewport meta');
      need(s.hreflang.length >= 2, 'seo', `hreflang alternates: ${s.hreflang.length}`);
      need(s.favicons.length > 0, 'seo', 'no favicon declared');
      need(s.htmlClass.includes('dark'), 'seo', '<html> missing class="dark"');
    }

    await page.close();
  }
  await ctx.close();
}

await browser.close();

/* ---------------------------------------------------------------- report */

const bySev = { HIGH: [], MED: [], LOW: [] };
issues.forEach((i) => bySev[i.sev].push(i));

console.log('\n' + '='.repeat(72));
console.log(`AUDIT  ${ROUTES.length} routes x ${VIEWPORTS.length} viewports`);
console.log('='.repeat(72));
console.log(`HIGH ${bySev.HIGH.length}   MED ${bySev.MED.length}   LOW ${bySev.LOW.length}`);

for (const sev of ['HIGH', 'MED', 'LOW']) {
  if (!bySev[sev].length) continue;
  console.log(`\n--- ${sev} (${bySev[sev].length}) ---`);
  // Deduplicate identical messages across viewports when the message says so.
  const seen = new Map();
  bySev[sev].forEach((i) => {
    const key = i.cat + ' | ' + i.msg;
    if (!seen.has(key)) seen.set(key, []);
    seen.get(key).push(i.route + '@' + i.vp);
  });
  for (const [key, where] of seen) {
    console.log(`  [${key.split(' | ')[0]}] ${key.split(' | ').slice(1).join(' | ')}`);
    console.log(`      at ${where.slice(0, 6).join(', ')}${where.length > 6 ? ` (+${where.length - 6} more)` : ''}`);
  }
}
console.log('\n' + '='.repeat(72));
process.exit(bySev.HIGH.length ? 1 : 0);
