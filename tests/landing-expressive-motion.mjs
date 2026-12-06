// Uses the local Playwright Core setup documented in tests/landing-motion.mjs.
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const { chromium } = await import('../.tools/motion-polish/node_modules/playwright-core/index.mjs');
const url = process.argv[2] || 'http://127.0.0.1:1320/';
const output = resolve('.tools/motion-expressive/evidence');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
async function check(name, run) {
  try { await run(); results.push({ name, passed: true }); console.log(`PASS ${name}`); }
  catch (error) { results.push({ name, passed: false, error: error.message }); console.error(`FAIL ${name}: ${error.message}`); }
}
async function open(options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 960 }, colorScheme: 'light', ...options });
  await context.route('**/*', route => {
    const request = new URL(route.request().url());
    return request.origin === new URL(url).origin || ['fonts.googleapis.com', 'fonts.gstatic.com'].includes(request.hostname) ? route.continue() : route.abort();
  });
  await context.addInitScript(() => {
    window.entranceSamples = [];
    document.addEventListener('DOMContentLoaded', () => {
      window.entranceSamples = document.getAnimations().filter(animation => !(animation instanceof CSSTransition) && !(animation instanceof CSSAnimation)).map(animation => ({
        target: animation.effect.target.getAttribute('class'),
        id: animation.effect.target.id,
        timing: animation.effect.getTiming(),
        frames: animation.effect.getKeyframes()
      }));
    });
  });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  return { context, page, errors };
}
const pendingCount = page => page.locator('.expressive-pending').count();
const runningCount = page => page.evaluate(() => document.getAnimations().filter(animation => animation.playState === 'running').length);
const settled = page => page.waitForTimeout(1200);

try {
  await check('option 2 runs a finite headline and illustration sequence', async () => {
    const { context, page, errors } = await open();
    try {
      assert.equal(await page.locator('body').getAttribute('data-motion-variant'), 'expressive');
      const samples = await page.evaluate(() => window.entranceSamples);
      assert.ok(samples.some(a => a.id === 'hero-title'), 'The headline should enter');
      const diagram = samples.filter(a => a.target?.startsWith('motion-sketch-'));
      assert.ok(diagram.length >= 3, 'The illustration should have a composed sequence');
      assert.ok(new Set(diagram.map(a => a.timing.delay)).size >= 3, 'Diagram stages should enter in order');
      for (const animation of diagram) {
        assert.ok(animation.timing.duration <= 280, 'The selected sketch should use Emil-led, sub-300ms movements');
      }
      const packets = samples.filter(a => a.target?.includes('motion-sketch-packet'));
      assert.equal(packets.length, 3, 'Request, data read and response should each trace a connection');
      for (const packet of packets) {
        assert.ok(packet.frames.length >= 12, 'Markers should follow the curved connections rather than a straight shortcut');
      }
      for (const animation of samples) {
        assert.equal(animation.timing.iterations, 1, 'Entrances must not loop');
        assert.ok(animation.timing.duration + animation.timing.delay <= 1100, 'The intro should finish promptly');
        for (const frame of animation.frames) {
          assert.ok(Object.keys(frame).every(key => ['offset', 'computedOffset', 'easing', 'composite', 'opacity', 'transform', 'filter'].includes(key)), `Unexpected animated property: ${JSON.stringify(frame)}`);
        }
      }
      await page.screenshot({ path: `${output}/desktop-in-motion.png` });
      await settled(page);
      assert.equal(await runningCount(page), 0, 'The intro should settle completely');
      assert.equal(await page.locator('h1').evaluate(el => getComputedStyle(el).opacity), '1');
      await page.screenshot({ path: `${output}/desktop-settled.png` });
      await page.locator('#theme-toggle').click();
      await page.waitForTimeout(250);
      await page.screenshot({ path: `${output}/desktop-dark.png` });
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  });

  await check('the frontend acknowledges both the send and the returning response', async () => {
    const { context, page } = await open();
    try {
      await page.evaluate(() => {
        window.frozenFlow = document.getAnimations();
        for (const animation of window.frozenFlow) animation.pause();
      });
      for (const time of [300, 970]) {
        await page.evaluate(time => { for (const animation of window.frozenFlow) animation.currentTime = time; }, time);
        const opacity = await page.locator('.motion-sketch-browser .motion-sketch-feedback').evaluate(el => Number(getComputedStyle(el).opacity));
        assert.ok(opacity > .8, `The frontend acknowledgement should be visible at ${time}ms, got ${opacity}`);
      }
    } finally { await context.close(); }
  });

  await check('hover replays the settled request flow without rebuilding or queuing it', async () => {
    const { context, page } = await open();
    try {
      await settled(page);
      await page.locator('#theme-toggle').click();
      await page.waitForTimeout(250);
      const sketch = page.locator('.landing-sketch');
      await sketch.hover();
      await page.waitForFunction(() => document.getAnimations().filter(a => a.effect.target.matches('.motion-sketch-packet')).length === 3);
      const wrappers = await sketch.locator('[class^="motion-sketch-"]').count();
      assert.equal(await page.locator('.motion-sketch-browser').evaluate(el => el.getAnimations().length), 0, 'Hover should replay the flow, not the node entrance');
      await page.mouse.move(0, 0);
      await sketch.hover();
      const packetCount = await page.evaluate(() => document.getAnimations().filter(a => a.effect.target.matches('.motion-sketch-packet')).length);
      assert.ok(packetCount <= 3, 'Rapid re-entry must not queue duplicate flows');
      assert.equal(await sketch.locator('[class^="motion-sketch-"]').count(), wrappers);
      await settled(page);
      assert.equal(await runningCount(page), 0);
      const hiddenPackets = await page.locator('.motion-sketch-packet').evaluateAll(elements => elements.every(el => getComputedStyle(el).opacity === '0'));
      assert.equal(hiddenPackets, true, 'The finished diagram should be still');
      await page.keyboard.press('Tab');
      await page.mouse.move(0, 0);
      await sketch.hover();
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.target.matches('.motion-sketch-packet')).length), 0, 'Keyboard use should keep the diagram static');
    } finally { await context.close(); }
  });

  await check('offscreen sections reveal once without moving their final layout', async () => {
    const { context, page } = await open();
    try {
      await settled(page);
      const job = page.locator('.lp-job').first();
      assert.equal(await job.evaluate(el => getComputedStyle(el).opacity), '0');
      const originalY = await job.evaluate(el => el.getBoundingClientRect().top + window.scrollY);
      const scroll = await job.evaluate(el => el.getBoundingClientRect().top - 160);
      await page.mouse.wheel(0, scroll);
      await page.waitForFunction(() => document.getAnimations().some(a => a.effect.target.matches('.lp-job')));
      await page.screenshot({ path: `${output}/experience-in-motion.png` });
      await settled(page);
      assert.equal(await job.evaluate(el => getComputedStyle(el).opacity), '1');
      const finalY = await job.evaluate(el => el.getBoundingClientRect().top + window.scrollY);
      assert.ok(Math.abs(finalY - originalY) < 1, 'Reveals must not alter document layout');
      await page.mouse.wheel(0, -2000);
      await page.waitForTimeout(250);
      await page.mouse.wheel(0, scroll);
      await page.waitForTimeout(150);
      assert.equal(await job.evaluate(el => el.getAnimations().length), 0, 'Revisiting a section must not replay its entrance');
    } finally { await context.close(); }
  });

  await check('keyboard input immediately reveals content and cancels entrances', async () => {
    const { context, page } = await open();
    try {
      await page.keyboard.press('Tab');
      assert.equal(await runningCount(page), 0);
      assert.equal(await pendingCount(page), 0, 'Keyboard input should reveal all pending content');
      assert.equal(await page.locator(':focus').textContent(), 'Skip to content');
      await page.keyboard.press('Enter');
      assert.equal(await page.locator(':focus').getAttribute('id'), 'main-content');
      await page.locator('.lp-post').first().focus();
      assert.equal(await page.locator('.lp-post').first().evaluate(el => getComputedStyle(el).opacity), '1');
    } finally { await context.close(); }
  });

  await check('anchor jumps show their destination immediately', async () => {
    const { context, page } = await open();
    try {
      await page.locator('.landing-button').click();
      assert.equal(new URL(page.url()).hash, '#writing');
      assert.equal(await pendingCount(page), 0, 'Anchor click should reveal all pending content');
      assert.equal(await page.locator('.lp-writing .lp-head').evaluate(el => getComputedStyle(el).opacity), '1');
      await page.goto(`${url}?deep-link-check#contact`, { waitUntil: 'domcontentloaded' });
      assert.equal(await pendingCount(page), 0);
      assert.equal((await page.evaluate(() => window.entranceSamples)).length, 0);
    } finally { await context.close(); }
  });

  await check('reduced motion is static at load and when changed during an entrance', async () => {
    const reduced = await open({ reducedMotion: 'reduce' });
    try {
      assert.equal(await pendingCount(reduced.page), 0);
      assert.equal((await reduced.page.evaluate(() => window.entranceSamples)).length, 0);
      assert.equal(await reduced.page.locator('h1').evaluate(el => getComputedStyle(el).opacity), '1');
    } finally { await reduced.context.close(); }
    const { context, page } = await open();
    try {
      assert.ok((await page.evaluate(() => window.entranceSamples)).length > 0);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.waitForTimeout(50);
      assert.equal(await runningCount(page), 0);
      assert.equal(await pendingCount(page), 0);
    } finally { await context.close(); }
  });

  for (const width of [390, 320]) {
    await check(`${width}px mobile keeps its layout and reveals the diagram when reached`, async () => {
      const { context, page, errors } = await open({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
      try {
        await settled(page);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
        await page.screenshot({ path: `${output}/mobile-${width}.png` });
        const sketch = page.locator('.landing-sketch');
        assert.equal(await sketch.evaluate(el => getComputedStyle(el).opacity), '0', 'The mobile diagram should wait until enough of it is in view');
        await sketch.scrollIntoViewIfNeeded();
        await page.waitForFunction(() => document.getAnimations().some(a => a.effect.target.getAttribute('class')?.startsWith('motion-sketch-')));
        await settled(page);
        assert.equal(await sketch.evaluate(el => getComputedStyle(el).opacity), '1');
        await page.screenshot({ path: `${output}/mobile-${width}-diagram.png` });
        await page.locator('.lp-ccards').scrollIntoViewIfNeeded();
        await settled(page);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
        await page.screenshot({ path: `${output}/mobile-${width}-contact.png` });
        assert.deepEqual(errors, []);
      } finally { await context.close(); }
    });
  }

  await check('printing shows offscreen content and finishes active entrances', async () => {
    const { context, page } = await open();
    try {
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('.lp-job').first().evaluate(el => getComputedStyle(el).opacity), '1', 'Offscreen entries must be visible in print media');
      await page.pdf({ path: `${output}/print-check.pdf`, printBackground: true });
      assert.equal(await pendingCount(page), 0, 'Native printing should reveal all remaining content');
      assert.equal(await runningCount(page), 0, 'Native printing should finish active entrances');
    } finally { await context.close(); }
  });

  await check('all content stays visible without JavaScript', async () => {
    const { context, page } = await open({ javaScriptEnabled: false });
    try {
      assert.equal(await pendingCount(page), 0);
      assert.equal(await page.locator('.lp-job').first().evaluate(el => getComputedStyle(el).opacity), '1');
      assert.equal(await page.locator('.landing-sketch').evaluate(el => getComputedStyle(el).opacity), '1');
      assert.ok(await page.locator('.lp-post').first().isVisible());
    } finally { await context.close(); }
  });
} finally {
  await browser.close();
  await writeFile(`${output}/results.json`, JSON.stringify(results, null, 2));
}
console.log(`${results.filter(r => r.passed).length}/${results.length} expressive checks passed`);
if (results.some(r => !r.passed)) process.exitCode = 1;
