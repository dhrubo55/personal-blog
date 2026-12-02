// Fixed-camera still renderer for the cook loop.
//   node cook/harness/shots.mjs ref                      -> cook/refs/R01..R05.png (kiriti.dev)
//   node cook/harness/shots.mjs local 01 [baseUrl]       -> cook/stills/r01/S01..S05.png (+ light variants)
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const [mode = 'local', round = '01', base = 'http://localhost:1414/'] = process.argv.slice(2);
const cook = path.resolve(import.meta.dirname, '..');
const isRef = mode === 'ref';
const url = isRef ? 'https://kiriti.dev/' : base;
const workSelector = isRef ? '.home-work' : '.landing-work';
const outDir = isRef ? path.join(cook, 'refs') : path.join(cook, 'stills', `r${round}`);
const prefix = isRef ? 'R' : 'S';
await mkdir(outDir, { recursive: true });

const desktop = { width: 1440, height: 900, deviceScaleFactor: 1 };
const mobile = { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true };

const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ['--hide-scrollbars'] });

async function open(viewport, theme) {
  const page = await browser.newPage();
  await page.setViewport(viewport);
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
  if (!isRef) await page.evaluateOnNewDocument(value => localStorage.setItem('pref-theme', value), theme);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  return page;
}

async function shoot(page, name, scroll) {
  const y = await page.evaluate(scroll);
  await page.evaluate(top => window.scrollTo(0, top), y);
  await new Promise(resolve => setTimeout(resolve, 250));
  await page.screenshot({ path: path.join(outDir, `${name}.png`) });
}

async function set(theme, suffix) {
  const page = await open(desktop, theme);
  await shoot(page, `${prefix}01${suffix}`, () => 0);
  await shoot(page, `${prefix}02${suffix}`, new Function(`return Math.max(0, Math.round(document.querySelector('${workSelector}').getBoundingClientRect().top + scrollY - 40))`));
  await shoot(page, `${prefix}03${suffix}`, () => document.documentElement.scrollHeight);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: path.join(outDir, `${prefix}05${suffix}.png`), fullPage: true });
  await page.close();
  const phone = await open(mobile, theme);
  await shoot(phone, `${prefix}04${suffix}`, () => 0);
  if (!isRef) {
    await phone.evaluate(() => window.scrollTo(0, 0));
    await phone.screenshot({ path: path.join(outDir, `${prefix}06${suffix}.png`), fullPage: true });
  }
  await phone.close();
}

await set('dark', '');
if (!isRef) await set('light', 'L');
await browser.close();
console.log(`wrote ${outDir}`);
