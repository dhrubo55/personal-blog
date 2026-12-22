// Run separately with the pinned Hugo on PATH. Only disposable content is copied.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';

function preview(t, files, flags = [], failure) {
  const dir = mkdtempSync(join(tmpdir(), 'writing-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const source = join(dir, 'content');
  const output = join(dir, 'site');
  cpSync('content', source, { recursive: true });
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(source, path)), { recursive: true });
    writeFileSync(join(source, path), content);
  }
  const build = spawnSync('hugo', ['--contentDir', source, '--destination', output, '--minify', ...flags], { encoding: 'utf8' });
  const log = build.stdout + build.stderr;
  if (failure) {
    assert.notEqual(build.status, 0);
    assert.match(log, failure);
    return;
  }
  assert.equal(build.status, 0, log);
  return path => readFileSync(join(output, path), 'utf8');
}

const sample = (fields, body = '') => '---\ntitle: Sample\ndate: 2025-12-01\n' + fields + '\n---\n' + body;

test('eligible investigation links both ways without changing the alias', t => {
  const read = preview(t, {
    'posts/retiring-database-triggers.md': sample('', '[Return](/case-studies/#database-cleanup-and-migration)')
  });
  assert.ok(read('projects/index.html').includes('/case-studies/'));
  assert.ok(read('case-studies/index.html').includes('/posts/retiring-database-triggers/'));
  assert.ok(read('posts/retiring-database-triggers/index.html').includes('/case-studies/#database-cleanup-and-migration'));
});

test('Atlas story works independently of the database investigation', t => {
  const read = preview(t, {
    'posts/java-atlas-retrospective.md': readFileSync('content/posts/java-atlas-retrospective.md', 'utf8').replace('draft: true', 'draft: false')
  });
  assert.ok(read('java/100daysofjava/graph/index.html').includes('/posts/java-atlas-retrospective/'));
  assert.ok(read('posts/java-atlas-retrospective/index.html').includes('/java/100daysofjava/graph/'));
  assert.equal(JSON.parse(read('java/100daysofjava/graph/index.json')).nodes.length, 101);
});

test('preview flags cannot reveal excluded posts in discovery', t => {
  const files = {'posts/unclassified.md': sample(''), 'posts/empty-topic.md': sample('topics: ["  "]')};
  const exclusions = ['searchHidden: true', 'robotsNoIndex: true', 'draft: true', 'publishDate: 2099-01-01', 'expiryDate: 2025-12-02'];
  exclusions.forEach((flag, i) => files['posts/withheld-' + i + '.md'] = sample(flag + '\ntopics: ["JVM & Performance"]'));
  const read = preview(t, files, ['-D', '-F', '-E']);
  for (const path of ['index.json', 'topics/index.html', 'blog/index.html', 'posts/java/100daysofjava/day66/index.html']) {
    assert.ok(!read(path).includes('withheld-'), path);
  }
  assert.ok(read('index.json').includes('/posts/unclassified/'));
  assert.ok(!read('topics/index.html').includes('/posts/empty-topic/'));
  assert.ok(!read('index.json').includes('java-atlas-retrospective'));
});

const guide = (sources, fields = '') => '---\ntitle: Test guide\n' + fields + '\nsteps: ' +
  JSON.stringify(sources.map(source => ({ source, goal: 'Read the example.' }))) + '\n---\n';
const member = 'posts/day-60-generating-jvm-heap-dump-programmatically.md';

for (const [reason, sources] of Object.entries({
  empty: [], missing: ['posts/absent.md'], repeated: [member, member], excluded: ['posts/hidden.md'],
  draft: ['posts/day95.md'], wrongType: ['projects.md']
})) {
  test('reject ' + reason + ' guide step', t => {
    preview(t, {
      'guides/broken.md': guide(sources), 'posts/hidden.md': sample('searchHidden: true')
    }, ['-D'], new RegExp('broken.*' + (sources.at(-1) || 'empty')));
  });
}

test('one article can have two continuations and unpublished guides stay out', t => {
  const read = preview(t, {
    'guides/another.md': guide([member]),
    'guides/unlisted.md': guide([], 'robotsNoIndex: true')
  });
  const html = read('posts/java/100daysofjava/day60/index.html');
  assert.ok(html.includes('/guides/another/#checklist') && html.includes('/guides/java-memory-leak/'));
  for (const path of ['index.json', 'blog/index.html', '404.html', 'java/100daysofjava/graph/index.html']) {
    assert.ok(!read(path).includes('/guides/unlisted/'));
  }
});

test('review dates are explicit and bounded by publication and today', t => {
  const read = preview(t, { 'posts/review.md': sample('reviewedOn: "2025-12-03"') });
  assert.ok(read('posts/review/index.html').includes('Reviewed on December 3, 2025'));
  for (const date of ['2025-02-30', '2025-11-30', '2099-01-01']) {
    preview(t, { 'posts/review.md': sample('reviewedOn: "' + date + '"') }, [], /reviewedOn/);
  }
});

test('a draft note is absent from the notes list, feeds and discovery', t => {
  const read = preview(t, { 'posts/private-note.md': sample('draft: true\nformat: til') }, ['-D']);
  for (const path of ['blog/index.html', 'til/index.html', 'index.json', 'index.xml', 'atom.xml']) {
    assert.ok(!read(path).includes('/posts/private-note/'), path);
  }
  assert.ok(!read('posts/private-note/index.html').includes('/cards/private-note'));
});

test('explicit images win and a changed headline invalidates only its own card', t => {
  const files = {
    'posts/cover.md': sample('cover: { image: /icons/apple-touch-icon.png }\nimages: [/icons/favicon-32x32.png]'),
    'posts/image.md': sample('images: [/icons/favicon-32x32.png]'),
    'posts/bundle/index.md': sample(''),
    'posts/bundle/featured.png': readFileSync('static/icons/favicon-16x16.png')
  };
  const first = preview(t, files);
  for (const [path, suffix] of [['cover', 'icons/apple-touch-icon.png'], ['image', 'icons/favicon-32x32.png'], ['bundle', 'posts/bundle/featured.png']]) {
    const html = first('posts/' + path + '/index.html');
    assert.ok(html.includes('"image":"https://mohibul.me/' + suffix + '"'), path);
    assert.equal(html.split('content="https://mohibul.me/' + suffix + '"').length, 3);
  }
  assert.ok(first('about/index.html').includes('/icons/android-chrome-512x512.png'));
  const path = 'posts/stale-summary-example.md';
  const second = preview(t, { ...files, [path]: readFileSync('content/' + path, 'utf8').replace('already be stale', 'be out of date') });
  const changes = JSON.parse(first('index.json')).filter(item => item.permalink.startsWith('/posts/')).filter(item => {
    const image = read => read(item.permalink + 'index.html').match(/"image":"([^"]+)"/)?.[1];
    return image(first) !== image(second);
  });
  assert.deepEqual(changes.map(x => x.permalink), ['/posts/stale-summary-example/']);
});

test('article punctuation cannot introduce another mail recipient', t => {
  const read = preview(t, {
    'posts/punctuation.md': sample('').replace('Sample', '"Why? &bcc=other@example.invalid #1"')
  });
  const html = read('posts/punctuation/index.html');
  const href = html.match(/mailto:[^"'\s>]+\?subject=[^"'\s>]+/)?.[0];
  assert.ok(href && !href.includes('bcc'));
  assert.equal(new URL(href).searchParams.get('subject'), 'Correction for https://mohibul.me/posts/punctuation/');
});

test('withholding a guide also removes inline references and member links', t => {
  const path = 'guides/java-concurrency.md';
  const read = preview(t, {
    [path]: readFileSync('content/' + path, 'utf8').replace('weight: 2', 'draft: true')
  });
  for (const path of ['posts/posts/java/100daysofjava/day99/index.html', 'blog/index.html', 'index.json', '404.html']) {
    assert.ok(!read(path).includes('/guides/java-concurrency/'), path);
  }
});

test('topics with colliding punctuation have separate destinations and populated terms still work', t => {
  const read = preview(t, {
    'posts/sharp.md': sample('topics: ["C#"]\ntags: ["language"]'),
    'posts/plus.md': sample('topics: ["C++"]')
  });
  const html = read('topics/index.html');
  const ids = Array.from(html.matchAll(/<h2 id=["']?([^"'\s>]+)/g), m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(html.includes('C#') && html.includes('C++'));
  assert.ok(read('tags/index.html').includes('/tags/language/'));
});
