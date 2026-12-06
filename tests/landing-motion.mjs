// Setup: npm install --prefix .tools/motion-polish --no-audit --no-fund playwright-core@1.58.2
// Run with a Hugo preview: node tests/landing-motion.mjs http://127.0.0.1:1319/
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const { chromium } = await import('../.tools/motion-polish/node_modules/playwright-core/index.mjs');
const url = process.argv[2] || 'http://127.0.0.1:1319/';
const output = resolve(process.argv[3] || '.tools/motion-polish/evidence');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
async function check(name, run) {
  try { await run(); results.push({ name, passed: true }); console.log(`PASS ${name}`); }
  catch (error) { results.push({ name, passed: false, error: error.message }); console.error(`FAIL ${name}: ${error.message}`); }
}
async function open(options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, colorScheme: 'light', ...options });
  // Third-party analytics are outside this local interaction check.
  await context.route('**/*', route => {
    const request = new URL(route.request().url());
    return request.origin === new URL(url).origin || ['fonts.googleapis.com', 'fonts.gstatic.com'].includes(request.hostname) ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}
const style = (page, selector) => page.locator(selector).first().evaluate(el => {
  const s = getComputedStyle(el);
  return { transform: s.transform, opacity: Number(s.opacity), transition: s.transitionDuration, property: s.transitionProperty, display: s.display, backgroundSize: s.backgroundSize };
});
const settle = page => page.waitForTimeout(300);

try {
  await check('pointer feedback stays small and returns cleanly', async () => {
    const { context, page } = await open();
    try {
      await page.screenshot({ path: `${output}/desktop-light.png` });
      const button = '.landing-button';
      const initial = await style(page, button);
      await page.locator(button).hover();
      await settle(page);
      const hovered = await style(page, button);
      assert.notEqual(hovered.transform, initial.transform);
      const y = await page.locator(button).evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).m42);
      assert.ok(y >= -2 && y < 0, `Button lift should be at most 2px, got ${y}`);
      assert.equal(hovered.property, 'transform', 'Only the button transform should animate');
      await page.mouse.down();
      await settle(page);
      const scale = await page.locator(button).evaluate(el => new DOMMatrixReadOnly(getComputedStyle(el).transform).a);
      assert.ok(scale < 1 && scale >= 0.97, 'Press should give small tactile feedback');
      await page.mouse.move(0, 0);
      await page.mouse.up();
      await settle(page);
      assert.equal((await style(page, button)).transform, initial.transform);
      const card = '.lp-ccard';
      await page.locator(card).first().scrollIntoViewIfNeeded();
      const cardInitial = await style(page, `${card}:first-of-type`);
      await page.locator(card).first().hover();
      await settle(page);
      assert.notEqual((await style(page, `${card}:first-of-type`)).transform, cardInitial.transform);
      await page.screenshot({ path: `${output}/contact-hover.png` });
      await page.mouse.move(0, 0);
      await settle(page);
      assert.equal((await style(page, `${card}:first-of-type`)).transform, cardInitial.transform);
    } finally { await context.close(); }
  });

  await check('theme icons acknowledge pointer changes and survive rapid toggles', async () => {
    const { context, page } = await open();
    try {
      await page.locator('#theme-toggle').click();
      const active = await page.locator('#theme-toggle').evaluate(el => el.getAnimations({ subtree: true }).length);
      assert.ok(active > 0, 'Pointer theme changes should transition the icons');
      await settle(page);
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      assert.equal((await style(page, '.landing-sun')).opacity, 1);
      assert.equal((await style(page, '.landing-moon')).opacity, 0);
      await page.screenshot({ path: `${output}/desktop-dark.png` });
      await page.locator('#theme-toggle').click({ clickCount: 3, delay: 35 });
      await settle(page);
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
      assert.equal((await style(page, '.landing-moon')).opacity, 1);
      assert.equal(await page.locator('#theme-toggle').getAttribute('aria-label'), 'Switch to dark theme');
      assert.equal(await page.evaluate(() => localStorage.getItem('pref-theme')), 'light');
    } finally { await context.close(); }
  });

  await check('keyboard navigation and theme activation are immediate', async () => {
    const { context, page } = await open();
    try {
      await page.keyboard.press('Tab');
      assert.equal(await page.locator(':focus').textContent(), 'Skip to content');
      await page.keyboard.press('Enter');
      assert.equal(await page.locator(':focus').getAttribute('id'), 'main-content');
      await page.locator('#theme-toggle').focus();
      await page.keyboard.press('Space');
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      assert.equal(await page.locator('#theme-toggle').evaluate(el => el.getAnimations({ subtree: true }).length), 0);
      await page.locator('.lp-post').first().focus();
      assert.equal(await page.locator('.lp-title-ink').first().evaluate(el => el.getAnimations().length), 0);
      assert.equal((await style(page, '.lp-title-ink')).backgroundSize, '100% 100%');
    } finally { await context.close(); }
  });

  await check('back-to-top fades without creating an invisible focus target', async () => {
    const { context, page } = await open();
    try {
      const top = page.locator('.combined-top-link');
      assert.equal(await top.evaluate(el => el.inert), true);
      assert.equal((await style(page, '.combined-top-link')).opacity, 0);
      await top.evaluate(el => {
        window.topLinkTransitions = [];
        el.addEventListener('transitionrun', event => window.topLinkTransitions.push(event.propertyName));
      });
      await page.mouse.wheel(0, 800);
      await settle(page);
      assert.ok(await page.evaluate(() => window.topLinkTransitions.includes('opacity')), 'Pointer scrolling should fade the control in');
      assert.equal(await top.evaluate(el => el.inert), false);
      assert.equal((await style(page, '.combined-top-link')).opacity, 1);
      await top.focus();
      await page.evaluate(() => window.scrollTo(0, 0));
      await settle(page);
      assert.equal(await page.locator(':focus').getAttribute('class'), 'combined-top-link');
      assert.equal(await top.evaluate(el => el.inert), false, 'Do not remove a control while it has keyboard focus');
      await page.keyboard.press('Tab');
      await settle(page);
      assert.equal(await top.evaluate(el => el.inert), true);
      assert.equal((await style(page, '.combined-top-link')).opacity, 0);
      await page.mouse.wheel(0, 800);
      await settle(page);
      await top.click();
      await settle(page);
      assert.equal(await page.evaluate(() => window.scrollY), 0);
      await page.locator('h1').click();
      await settle(page);
      await page.evaluate(() => { window.topLinkTransitions = []; });
      await page.keyboard.press('PageDown');
      await settle(page);
      assert.equal((await style(page, '.combined-top-link')).opacity, 1);
      assert.deepEqual(await page.evaluate(() => window.topLinkTransitions), [], 'Keyboard scrolling should expose the control immediately');
    } finally { await context.close(); }
  });

  await check('reduced motion stays static, including pseudo-elements', async () => {
    const { context, page } = await open({ reducedMotion: 'reduce' });
    try {
      const initial = await style(page, '.landing-button');
      await page.locator('.landing-button').hover();
      assert.equal((await style(page, '.landing-button')).transform, initial.transform);
      await page.locator('#theme-toggle').click();
      assert.equal(await page.locator('#theme-toggle').evaluate(el => el.getAnimations({ subtree: true }).length), 0);
      assert.equal((await style(page, '.landing-sun')).opacity, 1);
      const card = page.locator('.lp-ccard').first();
      await card.scrollIntoViewIfNeeded();
      const before = await card.evaluate(el => getComputedStyle(el).transform);
      await card.hover();
      assert.equal(await card.evaluate(el => getComputedStyle(el).transform), before);
      const running = await page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running').length);
      assert.equal(running, 0);
      const pseudo = await card.evaluate(el => getComputedStyle(el, '::before').transitionDuration);
      assert.equal(pseudo, '0s');
    } finally { await context.close(); }
  });

  for (const width of [390, 320]) {
    await check(`${width}px touch layout keeps content available and avoids hover movement`, async () => {
      const { context, page } = await open({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
      try {
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
        const button = page.locator('.landing-button');
        assert.equal((await style(page, '.landing-button')).transition, '0s');
        assert.equal((await style(page, '.landing-button')).transform, 'none');
        await button.tap();
        assert.equal(new URL(page.url()).hash, '#writing');
        await page.locator('.lp-ccard').first().scrollIntoViewIfNeeded();
        const card = page.locator('.lp-ccard').first();
        assert.equal(await card.evaluate(el => getComputedStyle(el).transitionDuration), '0s');
        await page.screenshot({ path: `${output}/mobile-${width}-contact.png` });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.screenshot({ path: `${output}/mobile-${width}.png` });
      } finally { await context.close(); }
    });
  }

  await check('the page remains readable without JavaScript', async () => {
    const { context, page } = await open({ javaScriptEnabled: false });
    try {
      assert.ok(await page.locator('h1').isVisible());
      assert.ok(await page.locator('.lp-post').first().isVisible());
      assert.equal(await page.locator('#theme-toggle').isVisible(), false);
      assert.equal(await page.locator('.combined-top-link').isVisible(), false);
    } finally { await context.close(); }
  });
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
}
console.log(`${results.filter(r => r.passed).length}/${results.length} browser checks passed`);
if (results.some(r => !r.passed)) process.exitCode = 1;
