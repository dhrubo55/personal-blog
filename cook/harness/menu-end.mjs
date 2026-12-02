// Phone header with the menu row at its start and scrolled to its end.
//   node cook/harness/menu-end.mjs <outDir>
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';
import path from 'node:path';

const outDir = process.argv[2];
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.evaluateOnNewDocument(() => localStorage.setItem('pref-theme', 'dark'));
await page.goto('http://localhost:1414/', { waitUntil: 'networkidle0', timeout: 60000 });
const clip = { x: 0, y: 0, width: 390, height: 140 };
await page.screenshot({ path: path.join(outDir, 'menu-start.png'), clip });
const info = await page.evaluate(() => {
  const menu = document.querySelector('.menu');
  menu.scrollLeft = menu.scrollWidth;
  const last = menu.querySelector('li:last-of-type').getBoundingClientRect();
  return { scrollLeft: menu.scrollLeft, scrollWidth: menu.scrollWidth, clientWidth: menu.clientWidth, lastRight: Math.round(last.right), cueOpacity: getComputedStyle(menu, '::after').opacity, pageOverflow: document.documentElement.scrollWidth - innerWidth };
});
await new Promise(resolve => setTimeout(resolve, 200));
info.cueOpacityAtEnd = await page.evaluate(() => getComputedStyle(document.querySelector('.menu'), '::after').opacity);
await page.screenshot({ path: path.join(outDir, 'menu-end.png'), clip });
console.log(JSON.stringify(info));
await browser.close();
