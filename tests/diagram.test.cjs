const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

test('Waystone diagrams have independent dark sources and light fallbacks', () => {
  const destination = mkdtempSync(path.join(tmpdir(), '21ideas-diagrams-'));
  try {
    execFileSync('hugo', ['--noBuildLock', '--destination', destination], {
      cwd: path.join(__dirname, '..'), stdio: 'pipe'
    });
    const read = name => readFileSync(path.join(destination, 'posts/waystone', name), 'utf8');
    const article = read('index.html').match(/<article class="markdown">([\s\S]*?)<\/article>/)[1];
    const diagrams = Array.from(article.matchAll(/<picture>([\s\S]*?)<\/picture>/g));
    assert.equal(diagrams.length, 9);
    for (const [, picture] of diagrams) {
      const name = picture.match(/<img src="([\w-]+)\.svg" alt="[^"]+"/)[1];
      assert.match(picture, /<source media="\(prefers-color-scheme: dark\)"/);
      assert.ok(picture.includes('srcset="/posts/waystone/' + name + '-dark.svg"'));
      const dark = read(name + '-dark.svg');
      assert.doesNotMatch(dark, /prefers-color-scheme/);
      assert.match(dark, /#e9ecef/);
      assert.match(read(name + '.svg'), /#333/);
    }
  } finally {
    rmSync(destination, { recursive: true, force: true });
  }
});
