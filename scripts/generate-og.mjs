/**
 * Renders scripts/og-template.html to public/og-default.png (1200x630).
 * Run: node scripts/generate-og.mjs
 */
import { chromium } from '@playwright/test';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { readFile } from 'node:fs/promises';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const template = resolve(root, 'scripts/og-template.html');
const output = resolve(root, 'public/og-default.png');

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(await readFile(template, 'utf8'), { waitUntil: 'load' });
await page.screenshot({ path: output, type: 'png' });
await browser.close();

console.log(`OG image written to ${output}`);
