import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';

const output = path.resolve(process.env.HUGO_OUTPUT || 'public');
const home = await readFile(path.join(output, 'index.html'), 'utf8');

test('homepage introduces Mohibul and offers work, writing, and contact', () => {
  assert.ok(/<h1[\s>][\s\S]*?Mohibul[\s\S]*?<\/h1>/.test(home), 'Homepage should introduce Mohibul by name');
  for (const section of ['about', 'work', 'writing', 'contact']) {
    assert.ok(new RegExp(`id=["']?${section}(?:["'\\s>])`).test(home), `Missing ${section} destination`);
  }
  assert.match(home, /mailto:mohibulhassan100@gmail\.com/);
  assert.match(home, /chaoscodeclarity\.substack\.com/);
});

test('production canonical uses the public domain', () => {
  assert.ok(/rel=["']?canonical["']?[^>]*href=["']?https:\/\/mohibul\.me\//.test(home), 'Canonical should point to mohibul.me');
});

test('homepage local links and assets resolve in production output', async () => {
  const targets = new Set([...home.matchAll(/(?:href|src)=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)].map(match => match[1] || match[2] || match[3]));
  for (const raw of targets) {
    if (/^(?:mailto:|tel:|data:|#)/.test(raw)) continue;
    const url = new URL(raw, 'https://mohibul.me/');
    if (url.hostname !== 'mohibul.me') continue;
    const local = decodeURIComponent(url.pathname);
    const target = path.join(output, local, local.endsWith('/') ? 'index.html' : '');
    await assert.doesNotReject(access(target), `Broken homepage destination: ${local}`);
    if (url.hash && local === '/') {
      const id = url.hash.slice(1);
      assert.match(home, new RegExp(`id=["']?${id}(?:["'\\s>])`), `Broken homepage anchor: ${id}`);
    }
  }
});

test('homepage uses the requested full-stack positioning without production case studies', () => {
  for (const text of ['Full-stack', 'JavaScript', 'TypeScript', 'Vue 3', 'AngularJS', 'Java', 'Spring Boot', 'MySQL', 'Erlang']) {
    assert.ok(home.includes(text), `Missing requested positioning: ${text}`);
  }
  assert.ok(!home.includes('/case-studies/'), 'Production case studies should not be featured');
});

test('selected writing contains three published articles', () => {
  const articles = [...home.matchAll(/class=(?:"landing-article"|'landing-article'|landing-article(?=[\s>]))/g)];
  assert.equal(articles.length, 3, 'Every selected writing slot should render a published article');
});

test('existing reading, learning, résumé, support, and feed routes survive', async () => {
  for (const route of ['blog/index.html', 'case-studies/index.html', 'java/100daysofjava/graph/index.html', 'resume.pdf', 'support/index.html', 'index.xml', 'atom.xml', 'llms.txt', 'page/2/index.html']) {
    await assert.doesNotReject(access(path.join(output, route)), `Missing existing route: ${route}`);
  }
});
