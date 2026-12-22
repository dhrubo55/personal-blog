// Run separately with the pinned Hugo on PATH. Only disposable content is copied.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

function preview(t, files, flags = [], failure) {
  const dir = mkdtempSync(join(tmpdir(), 'writing-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const source = join(dir, 'content');
  const output = join(dir, 'site');
  cpSync('content', source, { recursive: true });
  for (const [path, content] of Object.entries(files)) writeFileSync(join(source, path), content);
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
