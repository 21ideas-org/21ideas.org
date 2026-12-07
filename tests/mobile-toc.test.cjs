const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

test('Hugo renders the mobile table of contents only when enabled and populated', () => {
  const destination = mkdtempSync(path.join(tmpdir(), '21ideas-mobile-toc-'));
  try {
    execFileSync('hugo', ['--minify', '--noBuildLock', '--destination', destination], {
      cwd: path.join(__dirname, '..'), stdio: 'pipe'
    });

    const hiddenOn = ['', 'en', 'books', 'en/feedback', 'whitepaper', 'en/whitepaper'];
    const visibleOn = new Map([
      ['glossary', /<a href=["']?#a["']?>/],
      ['posts', /<a href=["']?\/tags\//],
      ['tags', /<a href=["']?\/tags\//],
      ['tags/bitcoin', /<a href=["']?\/tags\//]
    ]);

    for (const route of [...hiddenOn, ...visibleOn.keys()]) {
      const html = readFileSync(path.join(destination, route, 'index.html'), 'utf8');
      const header = html.match(/<header class=book-header>(.*?)<\/header>/s)?.[1];
      const page = `/${route ? `${route}/` : ''}`;
      assert.ok(header, `${page} renders the mobile header`);
      assert.match(header, /<label for=menu-control>/, `${page} retains the site menu`);

      const expectedLink = visibleOn.get(route);
      if (expectedLink) {
        assert.match(html, /\bid=toc-control\b/, `${page} renders the toggle`);
        assert.match(header, /<label for=toc-control><img src=\/svg\/toc\.svg\b/, `${page} renders its icon`);
        assert.match(header.match(/<aside\b.*?<\/aside>/s)?.[0] ?? '', expectedLink, `${page} renders navigation links`);
      } else {
        assert.doesNotMatch(html, /\bid=toc-control\b/, `${page} omits the toggle`);
        assert.doesNotMatch(header, /\bfor=toc-control\b|\/svg\/toc\.svg\b|<aside\b/, `${page} omits the icon and panel`);
      }
    }
  } finally {
    rmSync(destination, { recursive: true, force: true });
  }
});
