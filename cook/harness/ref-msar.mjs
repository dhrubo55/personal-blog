// Stills of the second reference (msar.dev), used only to judge the hand-drawn parts.
//   node cook/harness/ref-msar.mjs  -> cook/refs/M01.png (top), M02.png (tools), M03.png (how I work)
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';
import path from 'node:path';

const refs = path.resolve(import.meta.dirname, '..', 'refs');
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto('https://msar.dev/', { waitUntil: 'networkidle0', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
await wait(1500);
await page.screenshot({ path: path.join(refs, 'M01.png') });

// Scroll in steps so scroll-triggered parts are revealed before each still.
async function scrollToText(text) {
  const target = await page.evaluate(needle => {
    const el = [...document.querySelectorAll('h1,h2,h3')].find(h => h.textContent.toLowerCase().includes(needle));
    return el ? Math.round(el.getBoundingClientRect().top + scrollY - 80) : null;
  }, text);
  if (target === null) return false;
  let y = await page.evaluate(() => scrollY);
  while (y < target) {
    y = Math.min(target, y + 300);
    await page.evaluate(top => window.scrollTo(0, top), y);
    await wait(120);
  }
  await wait(1200);
  return true;
}

if (await scrollToText('tools')) await page.screenshot({ path: path.join(refs, 'M02.png') });
if (await scrollToText('how i work')) await page.screenshot({ path: path.join(refs, 'M03.png') });
await browser.close();
console.log('wrote msar stills');
