import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.env.HUGO_OUTPUT || 'public';
const read = path => readFileSync(join(root, path), 'utf8');
const page = path => read(join(path, 'index.html'));
const links = html => Array.from(html.matchAll(/\bhref=["']?([^"'\s>]+)/g), m => m[1].replace(/^https:\/\/mohibul\.me/, ''));
const atlas = '/java/100daysofjava/graph/';

function checkStory(from, slug, back = from) {
  const path = '/posts/' + slug + '/';
  const visible = existsSync(join(root, path, 'index.html'));
  assert.equal(links(page(from)).includes(path), visible);
  if (visible) assert.ok(links(page(path)).includes(back));
}

test('case study alias resolves and only an available investigation is linked', () => {
  assert.ok(links(page('/projects/')).includes('/case-studies/'));
  checkStory('/case-studies/', 'retiring-database-triggers', '/case-studies/#database-cleanup-and-migration');
});

const graph = JSON.parse(read(atlas + 'index.json'));
test('Atlas preserves the day series independently of the retrospective', () => {
  checkStory(atlas, 'java-atlas-retrospective');
  assert.equal(graph.nodes.length, 101);
  assert.deepEqual(graph.nodes.filter(n => n.day === 100).map(n => n.url).sort(), [
    '/posts/posts/java/100daysofjava/day100-capstone.md/',
    '/posts/posts/java/100daysofjava/day100-spliterator/'
  ]);
});

const day = n => '/posts/' + (n >= 88 ? 'posts/' : '') + 'java/100daysofjava/day' + n + '/';
const writing = page('/blog/');
const index = JSON.parse(read('index.json'));

test('discovery works independently of guides and retains Atlas labels', () => {
  const topics = page('/topics/');
  for (const path of ['/topics/', atlas, '/til/']) assert.ok(links(writing).includes(path));
  assert.ok(!links(writing).includes('/search/'));
  for (const html of [read('404.html'), page('/tags/'), page('/categories/'), page('/search/')]) {
    for (const path of ['/blog/', '/topics/']) assert.ok(links(html).includes(path));
  }
  assert.ok(read('404.html').includes('href=/search/'));
  for (const html of [writing, page('/search/')]) {
    assert.equal(html.match(/<input\b[^>]*type=["']?search\b/g)?.length, 1);
    assert.equal(html.match(/<script\b[^>]*assets\/js\/search\./g)?.length, 1);
    assert.ok(html.includes('id=searchResults') && html.includes('role=status'));
  }
  assert.ok(writing.indexOf('id=searchInput') < writing.indexOf('class=guide-list'));
  assert.ok(!writing.includes('../index.json') && !page(day(66)).includes('assets/js/search.'));
  assert.equal(index.length, new Set(index.map(x => x.permalink)).size);
  assert.ok(index.some(x => x.permalink === '/case-studies/'));
  assert.match(index.find(x => x.permalink === day(66)).content, /heap dump/i);
  for (const node of graph.nodes) {
    assert.ok(links(topics).includes(node.url), node.url);
    assert.ok(index.find(x => x.permalink === node.url).topics.includes(node.topic), node.title);
  }
  assert.equal(graph.nodes.find(n => n.day === 99).topic, 'I/O & Networking');
  const related = links(page(day(66)).match(/<nav class=related[^>]*>(.*?)<\/nav>/s)?.[1] || '');
  assert.equal(related.length, 2);
  assert.ok(!related.includes(day(66)));
  for (const path of related) assert.ok(page(path).includes('post-single'));
});

function guideRoute(slug, days) {
  const guide = '/guides/' + slug + '/';
  for (const html of [writing, page(atlas), read('404.html')]) assert.ok(links(html).includes(guide), guide);
  const steps = links(page(guide)).filter(x => days.map(day).includes(x));
  assert.deepEqual(steps, days.map(day));
  assert.ok(page(guide).includes('id=checklist'));
  steps.forEach((path, i) => {
    const html = page(path);
    const continuation = links(html.match(/<nav class=continuation[^>]*>(.*?)<\/nav>/s)?.[1] || '');
    assert.ok(continuation.includes(guide) && continuation.includes(steps[i + 1] || guide + '#checklist'), path);
    assert.ok(html.includes('class=form') && html.includes('class=paginav'));
    const related = links(html.match(/<nav class=related[^>]*>(.*?)<\/nav>/s)?.[1] || '');
    assert.ok(!related.some(link => continuation.includes(link)));
  });
}

test('memory guide closes the loop from the real Day 66 path', () => {
  guideRoute('java-memory-leak', [66, 60, 68, 67, 63]);
});

test('corrections and version limits are distinct from a technical review', () => {
  const loop = page(day(6));
  assert.equal(loop.split('<main')[1].match(/Update, May 2026/g)?.length, 1);
  assert.ok(loop.includes('July 1, 2021') && !loop.includes('Reviewed on'));
  const audio = page(day(88));
  const note = audio.indexOf('Historical example');
  assert.ok(note > 0 && note < audio.indexOf('class=toc') && note < audio.indexOf('<pre'));
  assert.ok(links(audio).includes('https://docs.cloud.google.com/gemini/platform/models/model-versions?hl=en'));
  assert.ok(links(audio).includes('/case-studies/#production-call-intelligence'));
  assert.ok(audio.includes('April 29, 2025') && !audio.includes('Reviewed on'));
});

test('guide order uses published sources independently of Atlas topics', () => {
  guideRoute('java-concurrency', [95, 96, 97, 98, 99]);
  guideRoute('java-ai-workflow', [88, 92]);
  assert.ok(page(day(98)).includes('https://openjdk.org/jeps/491'));
  assert.ok(page(day(99)).includes('890f9d0'));
});

const note = '/posts/stale-summary-example/';
test('a short note appears once in each dated collection and the notes index', () => {
  for (const html of [writing, page('/til/')]) assert.equal(links(html).filter(x => x === note).length, 1);
  assert.equal(index.filter(x => x.permalink === note).length, 1);
  assert.ok(writing.includes('Short note'));
  for (const [file, tag] of [['index.xml', 'guid'], ['atom.xml', 'id']]) {
    const feed = read(file);
    assert.equal(feed.split('<' + tag + '>https://mohibul.me' + note + '</' + tag + '>').length, 2);
    assert.ok(!feed.includes('<' + tag + '>https://mohibul.me/til/'));
  }
});

const site = 'https://mohibul.me';
function checkCard(url) {
  const html = page(url);
  const posting = Array.from(html.matchAll(/<script type=["']?application\/ld\+json["']?>(.*?)<\/script>/gs),
    m => JSON.parse(m[1])).find(obj => obj['@type'] === 'BlogPosting');
  assert.equal(posting.url, site + url);
  assert.match(posting.image, /^https:\/\/mohibul\.me\/cards\/.*\.png$/);
  for (const tag of ['og:image', 'twitter:image']) {
    const match = html.match(new RegExp(tag + '["\\x27]? content=["\\x27]?([^"\\x27 >]+)', 'g'));
    assert.equal(match?.length, 1);
    assert.ok(match[0].endsWith(posting.image), url);
  }
  const png = readFileSync(join(root, new URL(posting.image).pathname));
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  const cite = html.match(/<p class=citation>(.*?)<\/p>/s)?.[1] || '';
  assert.ok(cite.includes(posting.author.name) && cite.includes(posting.datePublished.slice(0, 10)), url);
  assert.deepEqual(links(cite), [url]);
  assert.equal(html.split('Cite this article').length, 2);
  assert.ok(!html.split('<body')[1].includes(posting.image));
  return posting.image;
}

test('social cards, structured data and selectable citations agree', () => {
  const paths = index.map(x => x.permalink).filter(path => path.startsWith('/posts/'));
  assert.ok(paths.includes(note) && paths.includes(day(99)) && paths.includes(day(88)));
  assert.equal(new Set(paths.map(checkCard)).size, paths.length);
});

test('correction links encode only the article URL and keep the address readable', () => {
  for (const path of [day(7), day(88), note]) {
    const html = page(path);
    const href = links(html).find(x => x.startsWith('mailto:') && x.includes('?subject='));
    assert.match(href, /https%3a%2f%2f/i, path);
    const mail = new URL(href);
    assert.equal(mail.pathname, 'mohibulhassan100@gmail.com');
    assert.deepEqual([...mail.searchParams], [['subject', 'Correction for ' + site + path]]);
    assert.ok(html.includes('Suggest a correction') && html.includes('>' + mail.pathname + '<'));
    assert.ok(html.includes('class=form') && html.includes('class=paginav'));
  }
  if (!existsSync(join(root, 'ai/index.html'))) {
    assert.ok(!links(page('/about/')).includes('/ai/') && !links(page(day(88))).includes('/ai/'));
  }
});
