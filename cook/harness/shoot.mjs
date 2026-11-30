// Capture a page as a full-page image plus viewport-sized slices.
// Usage: node cook/harness/shoot.mjs --url URL --out DIR --name NAME
//          [--width 1280] [--height 800] [--scheme dark|light] [--theme dark|light]
// --theme sets PaperMod's localStorage "pref-theme" before load (local site only).
import { launch } from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, cur, i, all) => {
    if (cur.startsWith('--')) acc.push([cur.slice(2), all[i + 1]?.startsWith('--') || all[i + 1] === undefined ? 'true' : all[i + 1]]);
    return acc;
  }, []),
);
const url = args.url;
const out = args.out;
const name = args.name ?? 'page';
const width = Number(args.width ?? 1280);
const height = Number(args.height ?? 800);
const scheme = args.scheme ?? 'dark';
mkdirSync(out, { recursive: true });

const chrome = await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ['--headless=new', '--no-first-run', '--hide-scrollbars'] });
const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}`, defaultViewport: null });
try {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1, isMobile: width < 700, hasTouch: width < 700 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }]);
  if (args.theme) {
    await page.evaluateOnNewDocument((t) => { try { localStorage.setItem('pref-theme', t); } catch {} }, args.theme);
  }
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  // Walk the page so scroll-triggered content is revealed, then return to top.
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += Math.floor(height / 2)) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await new Promise((r) => setTimeout(r, 120));
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise((r) => setTimeout(r, 600));
  const fullHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: join(out, `${name}-full.png`), fullPage: true });
  let i = 0;
  for (let y = 0; y < fullHeight; y += height) {
    i += 1;
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await new Promise((r) => setTimeout(r, 400));
    await page.screenshot({ path: join(out, `${name}-${String(i).padStart(2, '0')}.png`) });
  }
  console.log(JSON.stringify({ url, width, height, scheme, fullHeight, slices: i }));
} finally {
  await browser.disconnect();
  try { await chrome.kill(); } catch { /* temp profile cleanup can race on Windows */ }
}
