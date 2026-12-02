// Type test for the cook loop: renders the same sample lines in each candidate
// system font so the closest match to the reference can be picked by eye.
//   node cook/harness/fonts.mjs <out.png>
// Also prints which families this machine really has (width differs from the fallback).
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const out = process.argv[2];
const serifs = ['Georgia', 'Sitka Heading', 'Sitka Display', 'Sitka Text', 'Sitka', 'Constantia', 'Palatino Linotype', 'Cambria'];
const sans = ['Segoe UI', 'Segoe UI Variable Text', 'Segoe UI Variable Display', 'Inter'];
const row = family => `<section><small>${family}</small>
  <h1 style="font-family:'${family}',monospace">Hi, I’m Mohibul.</h1>
  <h2 style="font-family:'${family}',monospace">Where I’ve worked</h2>
  <h3 style="font-family:'${family}',monospace">Brain Station 23 · Day 98 of 100DaysOfJava</h3></section>`;
const body = family => `<section><small>${family}</small>
  <p style="font-family:'${family}',monospace">Through Cefalo I work as a forward deployed engineer with Telemagic, as part of their engineering team. 2022 to present.</p></section>`;
const html = `<!doctype html><meta charset="utf-8"><style>
  body { margin: 0; padding: 24px 32px; background: #1b1f2a; color: #ecebe6; display: grid; grid-template-columns: 1fr 1fr; gap: 6px 40px; }
  section { border-top: 1px solid #353a4b; padding: 8px 0 10px; }
  small { color: #7f8496; font: 12px 'Segoe UI', sans-serif; }
  h1, h2, h3 { margin: 4px 0 0; font-weight: 400; font-variant-numeric: lining-nums; }
  h1 { font-size: 44px; letter-spacing: -0.025em; line-height: 1.15; }
  h2 { font-size: 29px; letter-spacing: -0.012em; }
  h3 { font-size: 26px; letter-spacing: -0.01em; }
  p { margin: 4px 0 0; font-size: 17px; line-height: 1.7; color: #e4e3de; }
</style>${serifs.map(row).join('')}${sans.map(body).join('')}`;

const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: 'load' });
const present = await page.evaluate(families => {
  const probe = document.createElement('span');
  probe.textContent = 'Brain Station 23 mmmmiiii';
  probe.style.cssText = 'position:absolute;visibility:hidden;font-size:40px;white-space:nowrap';
  document.body.append(probe);
  probe.style.fontFamily = 'monospace';
  const base = probe.getBoundingClientRect().width;
  const found = {};
  for (const family of families) {
    probe.style.fontFamily = `'${family}', monospace`;
    found[family] = probe.getBoundingClientRect().width !== base;
  }
  probe.remove();
  return found;
}, [...serifs, ...sans]);
console.log(JSON.stringify(present));
await page.screenshot({ path: out, fullPage: true });
await browser.close();
