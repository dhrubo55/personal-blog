// Hover and keyboard-focus states for the cook loop.
//   node cook/harness/states.mjs <outDir> [theme=dark]
// Writes small 2x clips: chip hover, note hover, "more" link hover, post row hover,
// keyboard focus on a hero link and on a post link.
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const [outDir, theme = 'dark'] = process.argv.slice(2);
await mkdir(outDir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
await page.evaluateOnNewDocument(value => localStorage.setItem('pref-theme', value), theme);
await page.goto('http://localhost:1414/', { waitUntil: 'networkidle0', timeout: 60000 });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function clip(name, containerSelector) {
  const box = await page.evaluate(sel => {
    const r = document.querySelector(sel).getBoundingClientRect();
    return { x: r.left + scrollX, y: r.top + scrollY, width: r.width, height: r.height };
  }, containerSelector);
  await page.screenshot({ path: path.join(outDir, `${name}.png`), clip: { x: Math.max(0, box.x - 16), y: box.y - 16, width: box.width + 32, height: box.height + 32 } });
}

async function hover(name, target, container) {
  const el = await page.$(target);
  await el.scrollIntoView();
  await el.hover();
  await wait(350);
  await clip(name, container);
}

// Chips and notes are not links and have no hover state (round 3).
await hover('hover-more', '.landing-entry .landing-more', '.landing-entry-body p:last-child');
await hover('hover-post', '.landing-post:nth-child(2) .entry-link', '.landing-posts');

await page.mouse.move(5, 5);
await page.evaluate(() => window.scrollTo(0, 0));
await page.focus('.landing-links a');
await page.keyboard.press('Tab');
await wait(200);
await clip('focus-hero-link', '.landing-hero .landing-links');
await page.focus('.landing-more-row a');
await page.keyboard.down('Shift');
await page.keyboard.press('Tab');
await page.keyboard.up('Shift');
await wait(200);
await clip('focus-post', '.landing-posts');
await browser.close();
console.log(`wrote ${outDir}`);
