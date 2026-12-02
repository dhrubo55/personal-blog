// Checks which hand-written system fonts this machine has and renders one
// sample line in each, on the page's dark background.
//   node cook/harness/hand-fonts.mjs <out.png>
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const out = process.argv[2];
const families = ['Ink Free', 'Segoe Print', 'Segoe Script', 'Bradley Hand ITC', 'Lucida Handwriting', 'MV Boli', 'Gabriola', 'Sitka Heading'];
const row = family => `<p><small>${family}</small><span style="font-family:'${family}',monospace">much of my recent work · forward deployed · me · Telemagic’s team</span></p>`;
const html = `<!doctype html><meta charset="utf-8"><style>
  body { margin: 0; padding: 28px 36px; background: #1b1f2a; color: #e8e7ed; font: 14px "Segoe UI", sans-serif; }
  p { display: grid; grid-template-columns: 170px 1fr; align-items: baseline; margin: 0 0 14px; }
  small { color: #9da2b5; }
  span { font-size: 20px; }
</style>${families.map(row).join('')}`;

const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 980, height: 420, deviceScaleFactor: 2 });
await page.setContent(html);
const present = await page.evaluate(list => {
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;font-size:72px;white-space:nowrap';
  probe.textContent = 'mmmmmmmmmlli Telemagic';
  document.body.append(probe);
  probe.style.fontFamily = 'monospace';
  const base = probe.getBoundingClientRect().width;
  return list.map(name => {
    probe.style.fontFamily = `'${name}', monospace`;
    return `${name}: ${probe.getBoundingClientRect().width !== base ? 'present' : 'missing'}`;
  });
}, families);
console.log(present.join('\n'));
await page.screenshot({ path: out });
await browser.close();
