import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const DIST = path.join(process.cwd(), 'dist');
const pages = readdirSync(DIST, { recursive: true }).map(String).filter((file) => file.endsWith('.html'));
const read = (file) => readFileSync(path.join(DIST, file), 'utf8');

/** Public repositories the site may link to. Add one here only after making it public. */
const PUBLIC_REPOS = new Set([
  'laboratorio_de_controle_ii_chuveiro',
  'controledigitalUFMG',
  'MinewBLE',
  'CarPlatooning',
  'SpaceInavders',
]);

test('every local file referenced by a page exists in the build', () => {
  for (const page of pages) {
    const urls = [...read(page).matchAll(/(?:src|href)="(\/[^"#?]*)"/g)].map((m) => m[1]);
    const sets = [...read(page).matchAll(/srcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
    for (const url of [...urls, ...sets]) {
      const target = path.join(DIST, url, url.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync(target), `${page} points to missing ${url}`);
    }
  }
});

test('GitHub links only point to the profile or to public repositories', () => {
  for (const page of pages) {
    for (const [, repo] of read(page).matchAll(/github\.com\/pedroivovasconcelos\/([\w.-]+)/g)) {
      assert.ok(PUBLIC_REPOS.has(repo), `${page} links to ${repo}, which is not on the public list`);
    }
  }
});

test('both home pages have the same sections and share image', () => {
  const ids = (html) => [...html.matchAll(/<section[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids(read('index.html')), ids(read(path.join('pt-br', 'index.html'))));
  assert.ok(existsSync(path.join(DIST, 'img', 'share.png')));
});

test('each image has alternative text and dimensions', () => {
  for (const page of pages) {
    for (const [tag] of read(page).matchAll(/<img\b[^>]*>/g)) {
      assert.match(tag, /\balt(?:=|[\s>])/, `${page}: ${tag}`);
      assert.match(tag, /\bwidth="\d+"/, `${page}: ${tag}`);
      assert.match(tag, /\bheight="\d+"/, `${page}: ${tag}`);
    }
  }
});

test('each clip ships in both formats, stays light and has a still behind it', () => {
  let count = 0;
  for (const page of pages) {
    for (const [, clip] of read(page).matchAll(/data-clip="([^"]+)"/g)) {
      count += 1;
      for (const type of ['webm', 'mp4']) {
        const file = path.join(DIST, `${clip}.${type}`);
        assert.ok(existsSync(file), `${page} points to missing ${clip}.${type}`);
        assert.ok(statSync(file).size < 2_000_000, `${clip}.${type} is over 2 MB`);
      }
      assert.ok(existsSync(path.join(DIST, 'img', `${path.basename(clip)}-720.webp`)), `${clip} has no still`);
    }
  }
  assert.ok(count > 0, 'no clips found');
});
