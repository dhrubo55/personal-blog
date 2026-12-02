// Measured checks for the cook loop (local page only).
//   node cook/harness/measure.mjs
// Prints: layout numbers, colors and WCAG contrast per theme, overflow on a
// phone viewport, the number of a.entry-link anchors, and banned characters.
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const url = 'http://localhost:1414/';
const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true, args: ['--hide-scrollbars'] });

async function open(viewport, theme) {
  const page = await browser.newPage();
  await page.setViewport(viewport);
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: theme }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
  await page.evaluateOnNewDocument(value => localStorage.setItem('pref-theme', value), theme);
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
  return page;
}

const probe = () => {
  const lum = rgb => {
    const [r, g, b] = rgb.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const parse = c => c.match(/[\d.]+/g).slice(0, 3).map(Number);
  const ratio = (a, b) => { const [x, y] = [lum(parse(a)), lum(parse(b))].sort((m, n) => n - m); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
  const cs = sel => { const el = document.querySelector(sel); return el ? getComputedStyle(el) : null; };
  const bg = getComputedStyle(document.body).backgroundColor;
  const text = {
    h1: '.landing-hero h1', heroBody: '.landing-hero-copy > p', link: '.landing-hero-copy a', entryMeta: '.landing-entry-head p',
    entryBody: '.landing-entry-body p', noteBody: '.landing-note p', chip: '.landing-stack li', postDate: '.landing-post time', footer: '.footer',
  };
  const contrast = {};
  for (const [name, sel] of Object.entries(text)) {
    const s = cs(sel);
    if (!s) { contrast[name] = 'missing'; continue; }
    const own = document.querySelector(sel).closest('.landing-note, .landing-stack li');
    // Chips and notes may have no fill of their own; then the page background is the surface.
    const ownBg = own ? getComputedStyle(own).backgroundColor : bg;
    const surface = /^rgba\(.*,\s*0\)$/.test(ownBg) || ownBg === 'transparent' ? bg : ownBg;
    contrast[name] = `${s.color} on ${surface} = ${ratio(s.color, surface)}`;
  }
  const rect = sel => { const el = document.querySelector(sel); if (!el) return null; const r = el.getBoundingClientRect(); return { x: Math.round(r.left), w: Math.round(r.width), h: Math.round(r.height) }; };
  const landingText = document.querySelector('.landing').innerText;
  return {
    bg,
    rule: cs('.landing-section').borderTopColor,
    marker: getComputedStyle(document.querySelector('.landing-mark'), '::after').backgroundColor,
    contrast,
    sizes: {
      h1: cs('.landing-hero h1').fontSize, h2: cs('.landing-section > h2').fontSize, h3: cs('.landing-entry-head h3').fontSize,
      heroBody: `${cs('.landing-hero-copy > p').fontSize}/${cs('.landing-hero-copy > p').lineHeight}`,
      entryBody: `${cs('.landing-entry-body p').fontSize}/${cs('.landing-entry-body p').lineHeight}`, meta: cs('.landing-entry-head p').fontSize,
    },
    boxes: { landing: rect('.landing'), header: rect('.header-nav'), entryHead: rect('.landing-entry-head'), entryBody: rect('.landing-entry-body'), sketch: rect('.landing-sketch') },
    pageHeight: document.documentElement.scrollHeight,
    overflowX: document.documentElement.scrollWidth - innerWidth,
    entryLinks: [...document.querySelectorAll('a')].filter(a => a.getAttribute('class') === 'entry-link').length,
    emDashesInLanding: (landingText.match(/—/g) || []).length,
    smallTapTargets: [...document.querySelectorAll('.landing a:not(.entry-link)')].filter(a => a.getBoundingClientRect().height < 24).length,
  };
};

for (const theme of ['dark', 'light']) {
  const page = await open({ width: 1440, height: 900, deviceScaleFactor: 1 }, theme);
  console.log(`== desktop ${theme}`);
  console.log(JSON.stringify(await page.evaluate(probe), null, 1));
  await page.close();
}
const phone = await open({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'dark');
const p = await phone.evaluate(probe);
console.log('== phone dark');
console.log(JSON.stringify({ overflowX: p.overflowX, pageHeight: p.pageHeight, smallTapTargets: p.smallTapTargets, boxes: p.boxes }, null, 1));
await browser.close();
