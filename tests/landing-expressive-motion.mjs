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
const flowStart = 300;
const flowEnd = 1620;
const pauseDuration = 2000;
const cycleDuration = flowEnd - flowStart + pauseDuration;

try {
  await check('the diagram repeats automatically with a two-second quiet interval', async () => {
    const { context, page } = await open();
    try {
      const loops = await page.locator('.motion-sketch-packet').evaluateAll(elements => elements.flatMap(el => el.getAnimations()).filter(a => a.effect.getTiming().iterations === Infinity).length);
      assert.equal(loops, 3, 'All three markers should loop without a hover');
      await page.waitForFunction(() => {
        const marker = document.querySelector('.motion-sketch-packet--read');
        return marker.getAnimations().some(a => a.effect.getComputedTiming().currentIteration >= 1) && Number(getComputedStyle(marker).opacity) > .8;
      }, null, { timeout: 7500 });
      await page.evaluate(() => {
        window.flowLoops = document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity);
        for (const animation of window.flowLoops) animation.pause();
      });
      const visiblePause = await page.evaluate(() => {
        const ranges = window.flowLoops.map(animation => {
          const frames = animation.effect.getKeyframes();
          const first = frames.findIndex(frame => Number(frame.opacity) > 0);
          const last = frames.findLastIndex(frame => Number(frame.opacity) > 0);
          const duration = animation.effect.getTiming().duration;
          return { start: frames[first - 1].computedOffset * duration, end: frames[last + 1].computedOffset * duration };
        });
        return window.flowLoops[0].effect.getTiming().duration - (Math.max(...ranges.map(range => range.end)) - Math.min(...ranges.map(range => range.start)));
      });
      assert.ok(Math.abs(visiblePause - pauseDuration) < .01, `The visible pause should remain two seconds, got ${visiblePause}ms`);
      for (const time of [flowEnd + 100, cycleDuration + flowStart - 100]) {
        await page.evaluate(time => { for (const animation of window.flowLoops) animation.currentTime = time; }, time);
        assert.equal(await page.locator('.motion-sketch-packet, .motion-sketch-feedback').evaluateAll(elements => elements.every(el => Number(getComputedStyle(el).opacity) === 0)), true, 'The diagram should rest between cycles');
      }
      for (const time of [900, cycleDuration + 900]) {
        await page.evaluate(time => { for (const animation of window.flowLoops) animation.currentTime = time; }, time);
        assert.ok(await page.locator('.motion-sketch-packet--read').evaluate(el => Number(getComputedStyle(el).opacity) > .8), 'The next cycle should repeat the same visible flow');
      }
      for (const [time, end] of [[426, false], [714, true]]) {
        await page.evaluate(time => { for (const animation of window.flowLoops) animation.currentTime = time; }, time);
        const sample = await page.evaluate(end => {
          const marker = document.querySelector('.motion-sketch-packet--request');
          const guide = document.querySelector('.motion-sketch-guide');
          const length = guide.getTotalLength();
          const endpoint = guide.getPointAtLength(end ? length : 0);
          const linear = guide.getPointAtLength(length * (end ? .9 : .1));
          const style = getComputedStyle(marker);
          const position = new DOMMatrixReadOnly(style.transform);
          return {
            distance: Math.hypot(position.e - endpoint.x, position.f - endpoint.y),
            linearDistance: Math.hypot(linear.x - endpoint.x, linear.y - endpoint.y),
            opacity: Number(style.opacity)
          };
        }, end);
        assert.ok(sample.distance < sample.linearDistance * .5, 'Markers should accelerate and settle gently');
        assert.ok(sample.opacity > 0 && sample.opacity < .9, 'Markers should fade smoothly at both ends');
      }
      assert.equal(await page.locator('.motion-sketch-browser').evaluate(el => el.getAnimations().length), 0, 'The browser node should remain still after its entrance');
    } finally { await context.close(); }
  });

  await check('the intro enters once while only request feedback loops', async () => {
    const { context, page, errors } = await open();
    try {
      assert.equal(await page.locator('body').getAttribute('data-motion-variant'), 'expressive');
      const samples = await page.evaluate(() => window.entranceSamples);
      assert.ok(samples.some(a => a.id === 'hero-title'), 'The headline should enter');
      const diagram = samples.filter(a => a.target?.startsWith('motion-sketch-') && a.timing.iterations === 1);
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
        if (animation.timing.iterations === Infinity) {
          assert.match(animation.target, /motion-sketch-(?:packet|feedback)/, 'Only the flow markers and acknowledgements may loop');
          assert.equal(animation.timing.duration, cycleDuration);
        } else {
          assert.equal(animation.timing.iterations, 1, 'Page and node entrances must not loop');
          assert.ok(animation.timing.duration + animation.timing.delay <= 1100, 'The intro should finish promptly');
        }
        for (const frame of animation.frames) {
          assert.ok(Object.keys(frame).every(key => ['offset', 'computedOffset', 'easing', 'composite', 'opacity', 'transform', 'filter'].includes(key)), `Unexpected animated property: ${JSON.stringify(frame)}`);
        }
      }
      await page.screenshot({ path: `${output}/desktop-in-motion.png` });
      await settled(page);
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().iterations !== Infinity && a.playState === 'running').length), 0, 'The intro should settle completely');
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
      for (const time of [450, 1450]) {
        await page.evaluate(time => { for (const animation of window.frozenFlow) animation.currentTime = time; }, time);
        const opacity = await page.locator('.motion-sketch-browser .motion-sketch-feedback').evaluate(el => Number(getComputedStyle(el).opacity));
        assert.ok(opacity > .8, `The frontend acknowledgement should be visible at ${time}ms, got ${opacity}`);
      }
    } finally { await context.close(); }
  });

  await check('the diagram itself controls playback without a separate pause button', async () => {
    const { context, page } = await open();
    try {
      await settled(page);
      await page.locator('#theme-toggle').click();
      await page.waitForTimeout(250);
      const control = page.getByRole('button', { name: 'Pause diagram animation', exact: true });
      assert.equal(await control.count(), 1, 'The diagram should remain keyboard accessible');
      assert.equal(await control.locator('svg.stack-sketch').count(), 1, 'The artwork itself should be the playback target');
      assert.equal(await page.locator('.sketch-motion-toggle').count(), 0, 'The separate pause button should be removed');
      assert.equal((await page.locator('.landing-sketch').innerText()).includes('Pause animation'), false);
      await control.click();
      assert.equal(await page.getByRole('button', { name: 'Resume diagram animation', exact: true }).isVisible(), true);
      assert.equal(await runningCount(page), 0);
      await page.waitForTimeout(cycleDuration + 200);
      assert.equal(await runningCount(page), 0, 'Manual pause must persist across a complete cycle');
      await page.getByRole('button', { name: 'Resume diagram animation', exact: true }).focus();
      await page.keyboard.press('Space');
      assert.equal(await page.getByRole('button', { name: 'Pause diagram animation', exact: true }).isVisible(), true);
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity && a.playState === 'running').length), 6);
      await page.getByRole('button', { name: 'Pause diagram animation', exact: true }).click({ clickCount: 4, delay: 20 });
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity).length), 6, 'Rapid toggles must not add duplicate loops');
      assert.equal(await page.locator('.motion-sketch-browser').evaluate(el => el.getAnimations().length), 0, 'Resuming must not rebuild the diagram');
      await page.keyboard.press('Enter');
      assert.equal(await runningCount(page), 0, 'Enter should pause the diagram');
      await page.keyboard.press('Enter');
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity && a.playState === 'running').length), 6);
      await page.keyboard.press('Tab');
      assert.equal(await runningCount(page), 0, 'Keyboard navigation should pause the diagram');
    } finally { await context.close(); }
  });

  await check('offscreen loops stay paused and resume when the diagram returns', async () => {
    const { context, page } = await open();
    try {
      await settled(page);
      await page.locator('#work').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector('.motion-sketch-packet').getAnimations().every(a => a.playState === 'paused' && a.currentTime === 0));
      await page.waitForTimeout(cycleDuration + 200);
      assert.equal(await page.locator('.motion-sketch-packet').first().evaluate(el => el.getAnimations().every(a => a.currentTime === 0)), true);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForFunction(() => document.querySelector('.motion-sketch-packet').getAnimations().every(a => a.playState === 'running'));
    } finally { await context.close(); }
  });

  await check('visibility and page lifecycle events suspend and restore the existing loop', async () => {
    const { context, page } = await open();
    try {
      await settled(page);
      // Emulate the document visibility boundary, which headless tabs keep visible.
      await page.evaluate(() => {
        Object.defineProperty(document, 'hidden', { configurable: true, value: true });
        document.dispatchEvent(new Event('visibilitychange'));
      });
      assert.equal(await runningCount(page), 0);
      assert.equal(await page.locator('.motion-sketch-packet').first().evaluate(el => el.getAnimations().every(a => a.currentTime === 0)), true);
      await page.evaluate(() => {
        Object.defineProperty(document, 'hidden', { configurable: true, value: false });
        document.dispatchEvent(new Event('visibilitychange'));
        document.dispatchEvent(new Event('visibilitychange'));
      });
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity && a.playState === 'running').length), 6);
      await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true })));
      assert.equal(await runningCount(page), 0);
      await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity && a.playState === 'running').length), 6);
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
      assert.equal((await page.evaluate(() => window.entranceSamples)).filter(a => a.timing.iterations !== Infinity).length, 0);
      await page.waitForFunction(() => document.querySelector('.motion-sketch-packet').getAnimations().every(a => a.playState === 'paused'));
      await page.locator('.combined-top-link').click();
      await page.waitForFunction(() => document.querySelector('.motion-sketch-packet').getAnimations().every(a => a.playState === 'running'));
    } finally { await context.close(); }
  });

  await check('reduced motion is static at load and when changed during an entrance', async () => {
    const reduced = await open({ reducedMotion: 'reduce' });
    try {
      assert.equal(await pendingCount(reduced.page), 0);
      assert.equal(await runningCount(reduced.page), 0);
      assert.equal((await reduced.page.evaluate(() => window.entranceSamples)).filter(a => a.timing.iterations !== Infinity).length, 0);
      assert.equal(await reduced.page.locator('h1').evaluate(el => getComputedStyle(el).opacity), '1');
      assert.equal(await reduced.page.locator('.sketch-playback').isDisabled(), true);
      assert.equal(await reduced.page.getByRole('button', { name: 'System diagram', exact: true }).count(), 0, 'A static reduced-motion diagram should not be announced as a disabled control');
      await reduced.page.emulateMedia({ reducedMotion: 'no-preference' });
      await reduced.page.waitForFunction(() => document.querySelector('.motion-sketch-packet')?.getAnimations().some(a => a.playState === 'running'));
      assert.equal(await reduced.page.getByRole('button', { name: 'Pause diagram animation', exact: true }).count(), 1);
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
        const control = page.getByRole('button', { name: 'Pause diagram animation', exact: true });
        assert.equal(await control.isVisible(), true);
        assert.equal(await control.locator('svg.stack-sketch').count(), 1);
        assert.equal(await page.locator('.sketch-motion-toggle').count(), 0);
        await page.screenshot({ path: `${output}/mobile-${width}-diagram.png` });
        await page.locator('.lp-ccards').scrollIntoViewIfNeeded();
        await settled(page);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth), false);
        await page.screenshot({ path: `${output}/mobile-${width}-contact.png` });
        assert.deepEqual(errors, []);
      } finally { await context.close(); }
    });
  }

  await check('printing shows all content and preserves the visitors pause choice', async () => {
    const { context, page } = await open();
    try {
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('.lp-job').first().evaluate(el => getComputedStyle(el).opacity), '1', 'Offscreen entries must be visible in print media');
      await page.evaluate(() => {
        window.addEventListener('beforeprint', () => {
          window.printMotionState = {
            running: document.getAnimations().filter(a => a.playState === 'running').length,
            diagramVisible: document.querySelector('.stack-sketch').getBoundingClientRect().height > 0
          };
        });
      });
      await page.pdf({ path: `${output}/print-check.pdf`, printBackground: true });
      assert.equal(await pendingCount(page), 0, 'Native printing should reveal all remaining content');
      assert.deepEqual(await page.evaluate(() => window.printMotionState), { running: 0, diagramVisible: true });
      await page.emulateMedia({ media: 'screen' });
      assert.equal(await page.evaluate(() => document.getAnimations().filter(a => a.effect.getTiming().iterations === Infinity && a.playState === 'running').length), 6, 'A previously running loop should resume after printing');
      await page.getByRole('button', { name: 'Pause diagram animation', exact: true }).click();
      await page.pdf({ path: `${output}/print-paused-check.pdf` });
      assert.equal(await runningCount(page), 0, 'A manually paused loop should stay paused after printing');
      assert.equal(await page.getByRole('button', { name: 'Resume diagram animation', exact: true }).isVisible(), true);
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
