const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');
function build(t, args = []) {
  const destination = mkdtempSync(path.join(tmpdir(), 'hugo-links-'));
  t.after(() => rmSync(destination, { recursive: true, force: true }));
  execFileSync('hugo', ['--noBuildLock', '--destination', destination, ...args], {
    cwd: root, stdio: 'pipe'
  });
  return destination;
}

function reader(destination) {
  return file => readFileSync(path.join(destination, file), 'utf8');
}

function hrefs(html) {
  return [...html.matchAll(/<a\s[^>]*?\bhref=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)]
    .map(m => (m[1] ?? m[2] ?? m[3]).replaceAll('&amp;', '&'));
}

test('internal links use the trailing slash of published sitemap pages', t => {
  const read = reader(build(t, ['--minify']));
  const pages = new Set();
  for (const lang of ['ru', 'en']) {
    for (const [, loc] of read(lang + '/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
      pages.add(new URL(loc).pathname);
    }
  }
  assert.ok(pages.has('/') && pages.has('/en/'));
  const failures = [];
  for (const page of pages) {
    for (const href of hrefs(read(decodeURIComponent(page) + 'index.html'))) {
      const target = href.split(/[?#]/, 1)[0];
      if (target.startsWith('/') && pages.has(target + '/')) failures.push(page + ' → ' + href);
    }
  }
  assert.equal(failures.length, 0, failures.length + ' links missing a slash: ' + failures.slice(0, 4).join(', '));
});

test('Markdown changes only known page paths and preserves query strings and fragments', t => {
  const source = mkdtempSync(path.join(tmpdir(), 'links-source-'));
  t.after(() => rmSync(source, { recursive: true, force: true }));
  const write = (file, text) => {
    mkdirSync(path.dirname(path.join(source, file)), { recursive: true });
    writeFileSync(path.join(source, file), text);
  };
  write('hugo.toml', 'theme = "hugo-book"\nbaseURL = "https://21ideas.org/"\n');
  write('layouts/home.html', '{{ .Content }}');
  write('layouts/page.html', '{{ .Content }}');
  write('content/nested/post.md', '---\nurl: /guide/\naliases: [/old/]\n---\nExample');
  const unchanged = ['/guide/', '/guide/#top', '#top', '?a=1', '/old', '/missing',
    '/image.webp', '/index.xml', '/llms.txt', 'https://example.org/guide', '//example.org/guide',
    'mailto:reader@example.org', 'bitcoin:example', 'lightning:example'];
  const inputs = ['/guide', '/guide?b=2&a=1#top', '/guide#part%202', ...unchanged];
  write('content/_index.md', inputs.map(url => '[link](' + url + ')').join('\n\n'));
  const read = reader(build(t, ['--source', source, '--themesDir', path.join(root, 'themes')]));
  assert.deepEqual(hrefs(read('index.html')), ['/guide/', '/guide/?b=2&a=1#top', '/guide/#part%202', ...unchanged]);
});

test('sitemap pages bypass internal Hugo aliases and Vestnik links reach their headings', async t => {
  const destination = build(t, ['--minify']);
  const read = reader(destination);
  const origin = 'https://21ideas.org';
  const aliases = new Set();
  for (const file of readdirSync(destination, { recursive: true })) {
    if (!file.endsWith('/index.html')) continue;
    const redirect = read(file).includes('<meta http-equiv=refresh content="0; url=' + origin + '/');
    if (redirect) aliases.add('/' + path.dirname(file));
  }
  assert.ok(aliases.has('/practice/bitcoin-noda'));
  assert.ok(aliases.has('/posts/vestnik-02'));

  await t.test('links resolve without alias pages', () => {
    const failures = [];
    for (const lang of ['ru', 'en']) {
      for (const [, loc] of read(lang + '/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const page = decodeURIComponent(new URL(loc).pathname);
        for (const href of hrefs(read(page + 'index.html'))) {
          const url = new URL(href, loc);
          if (url.origin !== origin) continue;
          const target = decodeURIComponent(url.pathname).replace(/\/$/, '');
          if (aliases.has(target)) failures.push(page + ' → ' + href);
        }
      }
    }
    assert.equal(failures.length, 0, failures.length + ' links to aliases: ' + failures.slice(0, 4).join(', '));
  });

  await t.test('all five issue 825769 contents links point to local headings', () => {
    const html = read('vestnik/825769/index.html');
    const contents = html.match(/<h3 id=в-печать>.*?<\/h3>(.*?)<h1 /s);
    assert.ok(contents);
    const links = hrefs(contents[1]).map(decodeURIComponent);
    const headings = new Set([...html.matchAll(/<h[1-6] id=([^ >]+)/g)].map(m => '#' + m[1]));
    assert.equal(links.length, 5);
    assert.equal(new Set(links).size, 5);
    for (const link of links) assert.ok(headings.has(link), link);
  });
});
