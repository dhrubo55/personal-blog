// Render the shot list from the local Hugo server.
// Usage: node cook/harness/stills.mjs rNN [base=http://127.0.0.1:1515/] [only=S01,S03]
import { launch } from 'chrome-launcher';
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const round = process.argv[2] ?? 'r01';
const base = process.argv[3] ?? 'http://127.0.0.1:1515/';
const only = process.argv[4]?.split(',');
const out = join('cook', 'stills', round);
mkdirSync(out, { recursive: true });

const D = { width: 1280, height: 800 };
const M = { width: 390, height: 844 };
const shots = [
  { id: 'S01', vp: D, theme: 'dark', at: null },
  { id: 'S02', vp: D, theme: 'dark', at: '#about-me' },
  { id: 'S03', vp: D, theme: 'dark', at: '#work' },
  { id: 'S04', vp: D, theme: 'dark', at: '#how-i-work' },
  { id: 'S05', vp: D, theme: 'dark', at: '#writing' },
  { id: 'S06', vp: D, theme: 'dark', at: '#say-hi' },
  { id: 'S07', vp: M, theme: 'dark', at: null },
  { id: 'S08', vp: M, theme: 'dark', at: '#work' },
  { id: 'S09', vp: D, theme: 'light', at: null },
].filter((s) => !only || only.includes(s.id));

const chrome = await launch({ chromePath: process.env.CHROME_PATH, chromeFlags: ['--headless=new', '--no-first-run', '--hide-scrollbars'] });
const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}`, defaultViewport: null });
const report = [];
try {
  for (const s of shots) {
    const page = await browser.newPage();
    const mobile = s.vp.width < 700;
    await page.setViewport({ ...s.vp, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: s.theme }]);
    await page.evaluateOnNewDocument((t) => { try { localStorage.setItem('pref-theme', t); } catch {} }, s.theme);
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(base, { waitUntil: 'networkidle0', timeout: 60000 });
    await page.evaluate(() => document.fonts.ready);
    if (s.at) {
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
      }, s.at);
      await new Promise((r) => setTimeout(r, 1200));
    } else {
      await new Promise((r) => setTimeout(r, 3200));
    }
    const metrics = await page.evaluate(() => ({
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
      fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family),
    }));
    await page.screenshot({ path: join(out, `${s.id}.png`) });
    report.push({ id: s.id, ...metrics, fonts: [...new Set(metrics.fonts)].join('|'), errors });
    await page.close();
  }
} finally {
  await browser.disconnect();
  try { await chrome.kill(); } catch { /* temp profile cleanup can race on Windows */ }
}
for (const r of report) console.log(JSON.stringify(r));
