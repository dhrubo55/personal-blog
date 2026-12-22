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
