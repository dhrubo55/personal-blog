import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';

const output = resolve(process.argv[2] || process.env.HUGO_OUTPUT || 'public');
const html = readFileSync(join(output, 'index.html'), 'utf8');
const plain = html.replace(/<[^>]+>/g, ' ').replaceAll('&amp;', '&').replace(/\s+/g, ' ');
const section = id => html.search(new RegExp(`<section\\b[^>]*\\bid=["']?${id}(?:["'\\s>])`));

test('the selected hero and all six sections appear once in the requested order', () => {
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  const positions = ['hero-title', 'about', 'stack', 'work', 'writing', 'contact'].map(id => {
    const position = id === 'hero-title' ? html.indexOf('hero-title') : section(id);
    assert.ok(position >= 0, `Missing selected section: ${id}`);
    return position;
  });
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  const ids = [...html.matchAll(/\bid=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)].map(m => m[1] || m[2] || m[3]);
  assert.equal(new Set(ids).size, ids.length, 'Duplicate anchors break navigation');
  for (const text of ['Hey,', 'Full-stack software engineer.', 'A little about me', 'Across the stack', "where I've worked", 'writing & other things', "let's talk"]) {
    assert.ok(plain.includes(text), `Missing selected copy: ${text}`);
  }
});

test('the sketch uses only frontend, services and data labels, and RSS is in the top navigation', () => {
  const sketch = html.match(/<svg\b[^>]*class=["']?stack-sketch["']?[^>]*>([\s\S]*?)<\/svg>/)?.[1] || '';
  const labels = [...sketch.matchAll(/<text\b[^>]*>(.*?)<\/text>/g)].map(m => m[1]);
  assert.deepEqual(labels, ['frontend', 'services', 'data']);
  const navigation = html.match(/<nav\b[^>]*class=["']?landing-nav["']?[^>]*>([\s\S]*?)<\/nav>/)?.[1] || '';
  assert.match(navigation, /href=["']?\/index\.xml["']?[^>]*>RSS<\/a>/);
});

test('each technology badge has a locally served SVG logo and a readable name', () => {
  const start = section('stack');
  const stack = html.slice(start, section('work'));
  const images = [...stack.matchAll(/<img\b[^>]*src=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)].map(m => m[1] || m[2] || m[3]);
  assert.equal(images.length, 13, 'All 13 technology badges need logos');
  for (const path of images) {
    assert.match(path, /^\/tech\/[a-z-]+\.svg$/);
    assert.match(readFileSync(join(output, path.slice(1)), 'utf8'), /<svg\b/);
  }
  for (const name of ['JavaScript', 'TypeScript', 'Vue 3', 'AngularJS', 'Java', 'Spring Boot', 'Erlang', 'MySQL', 'PostgreSQL', 'Docker', 'Git', 'Google Vertex AI', 'Gemini']) {
    assert.ok(stack.includes(name), `Missing technology label: ${name}`);
  }
});

test('the chosen timeline, writing list, notebook links and contact cards survive the combination', () => {
  for (const value of ['Cefalo', 'Brain Station 23', 'Welldev', 'Telemagic', '68 million record cleanup', '8 write triggers', '4 unused tables', 'Java Learning Atlas']) {
    assert.ok(plain.includes(value), `Missing selected content: ${value}`);
  }
  assert.equal((html.match(/class=["']?lp-post(?:["'\s>])/g) || []).length, 4);
  assert.equal((html.match(/class=["']?lp-ccard(?:["'\s>])/g) || []).length, 3);
  for (const detail of ['AbbViePro', 'role-based access controls', 'transaction history', 'service provisioning', 'Chatbot interfaces', 'REST APIs with Spring Boot and PostgreSQL', 'shared Storybook component library', 'Jest']) {
    assert.ok(plain.includes(detail), `Missing earlier-role detail: ${detail}`);
  }
  for (const path of ['blog/index.html', 'page/2/index.html', 'java/100daysofjava/graph/index.html', 'case-studies/index.html', 'about/index.html', 'resume.pdf', 'index.xml']) {
    assert.ok(existsSync(join(output, path)), `Existing destination missing: ${path}`);
  }
});

test('homepage links and assets resolve in the production build', () => {
  for (const match of html.matchAll(/\b(?:href|src)=(?:"([^"]+)"|'([^']+)'|([^\s>]+))/g)) {
    const href = match[1] || match[2] || match[3];
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const path = decodeURIComponent(href.split(/[?#]/)[0]).slice(1);
    assert.ok(existsSync(join(output, path)) || existsSync(join(output, path, 'index.html')), `Unresolved home asset/link: ${href}`);
  }
});

test('paginated archives retain the skip link used by their shared footer script', () => {
  const archive = readFileSync(join(output, 'page/2/index.html'), 'utf8');
  assert.match(archive, /class=["']?skip-link(?:["'\s>])/);
  assert.match(archive, /href=["']?#main-content(?:["'\s>])/);
  const main = archive.match(/<main\b[^>]*>/)?.[0] || '';
  assert.match(main, /id=["']?main-content(?:["'\s>])/);
  assert.match(main, /tabindex=["']?-1(?:["'\s>])/);
});

test('the writing list leads to Chaos Surfer and its public signup page', () => {
  const start = section('newsletter');
  assert.ok(start > section('writing') && start < section('contact'), 'Newsletter must follow writing and precede contact');
  const writing = html.slice(section('writing'), start);
  const entry = writing.match(/<a\b[^>]*href=["']?#newsletter["']?[^>]*>.*?<\/a>/s)?.[0] || '';
  assert.match(entry, /Chaos Surfer/);
  const newsletter = html.slice(start, section('contact'));
  assert.match(newsletter, /<h2\b[^>]*>Chaos Surfer<\/h2>/);
  const link = newsletter.match(/<a\b[^>]*class=["']?lp-newsletter__link["']?[^>]*>.*?<\/a>/s)?.[0] || '';
  assert.match(link, /href=["']?https:\/\/chaossurf\.substack\.com\/subscribe["'\s>]/);
  assert.match(link, /Subscribe on Substack/);
});

test('About and the Java retrospective link to the Chaos Surfer publication', () => {
  for (const path of ['about/index.html', 'posts/posts/java/100daysofjava/day100-capstone.md/index.html']) {
    const page = readFileSync(join(output, path), 'utf8');
    assert.match(page, /<a\b[^>]*href=["']?https:\/\/chaossurf\.substack\.com\/["']?[^>]*>Chaos Surfer<\/a>/, path);
  }
});
