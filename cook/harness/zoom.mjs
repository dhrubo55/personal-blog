// Close-up and motion checks for the cook loop.
//   node cook/harness/zoom.mjs <out.png> <selector> [theme=dark] [width=1440] [motion=off|on] [scrollBy=0]
// Clips the element matching <selector> at 2x. With motion=on, reduced motion is
// not emulated and the page is scrolled so the element sits at the viewport
// bottom plus scrollBy pixels (to catch scroll-driven states mid-way).
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const [out, selector, theme = 'dark', width = '1440', motion = 'off', scrollBy = '0'] = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
const w = Number(width);
await page.setViewport({ width: w, height: w < 761 ? 844 : 900, deviceScaleFactor: 2, isMobile: w < 761, hasTouch: w < 761 });
await page.emulateMediaFeatures([
  { name: 'prefers-color-scheme', value: theme },
  { name: 'prefers-reduced-motion', value: motion === 'on' ? 'no-preference' : 'reduce' },
]);
await page.evaluateOnNewDocument(value => localStorage.setItem('pref-theme', value), theme);
await page.goto('http://localhost:1414/', { waitUntil: 'networkidle0', timeout: 60000 });
await page.evaluate(() => document.fonts.ready);

if (motion === 'on') {
  // Viewport shot: element top placed scrollBy pixels above the viewport bottom.
  await page.evaluate((sel, by) => {
    const top = document.querySelector(sel).getBoundingClientRect().top + scrollY;
    window.scrollTo(0, Math.max(0, top - innerHeight + by));
  }, selector, Number(scrollBy));
  await new Promise(resolve => setTimeout(resolve, 1200));
  await page.screenshot({ path: out });
} else {
  // Clip coordinates are document coordinates, so add the scroll offset.
  const box = await page.evaluate(sel => {
    const r = document.querySelector(sel).getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height };
  }, selector);
  const pad = 24;
  await page.screenshot({
    path: out,
    clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: Math.min(w, box.width + pad * 2), height: box.height + pad * 2 },
  });
}
await browser.close();
console.log(`wrote ${out}`);
