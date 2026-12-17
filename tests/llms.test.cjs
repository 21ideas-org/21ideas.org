const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
const hugo = (...args) => execFileSync('hugo', [...args, '--noBuildLock'], {
  cwd: root, encoding: 'utf8', stdio: 'pipe'
});

test('llms.txt covers public docs at every depth in the correct language', () => {
  const destination = mkdtempSync(path.join(tmpdir(), 'hugo-llms-'));
  try {
    hugo('--minify', '--destination', destination);
    // Use Hugo's flat inventory, independent of the template's section traversal.
    const inventory = hugo('list', 'published');
    for (const lang of ['ru', 'en']) {
      const xml = readFileSync(path.join(destination, lang, 'sitemap.xml'), 'utf8');
      const sitemap = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]));
      const file = path.join(destination, lang === 'ru' ? '' : lang, 'llms.txt');
      const lines = readFileSync(file, 'utf8').split('\n');
      const links = new Set();
      for (const line of lines) {
        if (!line.startsWith('- ')) continue;
        const match = line.match(/^- \[.+?\]\((https:\/\/[^\s)]+)\)/);
        assert.ok(match, line);
        const url = match[1];
        assert.ok(sitemap.has(url), url);
        assert.ok(!links.has(url), url);
        links.add(url);
      }

      const missing = [];
      const excluded = [];
      let count = 0;
      for (const row of inventory.split('\n')) {
        if (!row.endsWith(',page,docs')) continue;
        // Path is the first field. Read permalink from the end to skip quoted titles.
        const url = row.split(',').at(-3);
        if (!sitemap.has(url)) continue;
        const source = row.match(/^("[^"]+"|[^,]+),/)[1].replace(/^"|"$/g, '');
        const metadata = readFileSync(path.join(root, source), 'utf8').split(/^---\s*$/m)[1];
        if (/^book(?:(?:hidden|searchexclude):\s*true\b|href:\s*\S)/im.test(metadata)) {
          if (links.has(url)) excluded.push(url);
        } else {
          count++;
          if (!links.has(url)) missing.push(url);
        }
      }
      assert.ok(count > 0);
      assert.equal(missing.length, 0, lang + ' missing docs: ' + missing.slice(0, 3).join(', '));
      assert.deepEqual(excluded, []);
      let depth = 0;
      for (const line of lines.filter(line => line.startsWith('#'))) {
        assert.match(line, /^#{1,6} \S/);
        const level = line.indexOf(' ');
        assert.ok(level <= depth + 1, line);
        depth = level;
      }
    }
  } finally {
    rmSync(destination, { recursive: true, force: true });
  }
});
