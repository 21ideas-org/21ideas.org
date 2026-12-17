const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

function alternates(markup) {
  const links = [];
  for (const [tag] of markup.matchAll(/<(?:xhtml:)?link\b[^>]*>/gi)) {
    // Hugo minifies HTML attributes but keeps XML attributes quoted.
    const attr = name => tag.match(new RegExp('\\s' + name + '="?([^"\\s>]+)'))?.[1];
    if (attr('hreflang')) {
      assert.equal(attr('rel'), 'alternate');
      links.push([attr('hreflang'), attr('href')]);
    }
  }
  return links.sort();
}

test('HTML and sitemaps agree on reciprocal hreflang links including self', () => {
  const destination = mkdtempSync(path.join(tmpdir(), 'hugo-hreflang-'));
  try {
    execFileSync('hugo', ['--minify', '--noBuildLock', '--destination', destination], {
      cwd: path.join(__dirname, '..'), stdio: 'pipe'
    });
    const pages = new Map();
    for (const [dir, locale] of [['ru', 'ru-RU'], ['en', 'en']]) {
      const xml = readFileSync(path.join(destination, dir, 'sitemap.xml'), 'utf8');
      for (const [entry] of xml.matchAll(/<url>[\s\S]*?<\/url>/g)) {
        const url = entry.match(/<loc>([^<]+)<\/loc>/)[1];
        const links = alternates(entry);
        if (links.length) {
          assert.deepEqual(links.map(([lang]) => lang), ['en', 'ru-RU'], url);
          assert.equal(links.find(([lang]) => lang === locale)[1], url);
        }
        pages.set(url, links);
      }
    }

    assert.ok([...pages.values()].some(links => links.length));
    assert.ok([...pages.values()].some(links => !links.length));
    const mismatches = [];
    for (const [url, expected] of pages) {
      for (const [, target] of expected) {
        assert.equal(new URL(target).protocol, 'https:');
        assert.deepEqual(pages.get(target), expected, target);
      }
      const file = path.join(destination, decodeURIComponent(new URL(url).pathname), 'index.html');
      const head = readFileSync(file, 'utf8').split('</head>', 1)[0];
      const actual = alternates(head);
      if (JSON.stringify(actual) !== JSON.stringify(expected)) mismatches.push(url);
    }
    assert.equal(mismatches.length, 0,
      `Hreflang mismatch on ${mismatches.length} pages: ${mismatches.slice(0, 3).join(', ')}`);
  } finally {
    rmSync(destination, { recursive: true, force: true });
  }
});
