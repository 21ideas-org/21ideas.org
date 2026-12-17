const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { test, before, after } = require('node:test');

const output = mkdtempSync(path.join(tmpdir(), 'hugo-vestnik-'));
const read = file => readFileSync(path.join(output, file), 'utf8');
const archive = 'https://21ideas.org/vestnik/';
const gm = 'https://gm.21ideas.org/';
const issues = ['24-03', '825769'];
const items = xml => xml.match(/<item>.*?<\/item>/gs) || [];

before(() => execFileSync('hugo', ['--noBuildLock', '--minify', '--destination', output], {
  cwd: path.join(__dirname, '..'), stdio: 'pipe'
}));
after(() => rmSync(output, { recursive: true, force: true }));

test('archive and both issues point readers to the current digest', () => {
  for (const dir of ['', ...issues.map(id => id + '/')]) {
    const html = read('vestnik/' + dir + 'index.html');
    assert.match(html, /Выпуск Вестника завершён/);
    assert.ok(html.includes('href=' + gm + 'rss.xml'));
    assert.ok(html.includes('href=' + gm + '>'));
  }
  assert.match(read('vestnik/index.html'), /<title>Биткоин-вестник — архив/);
  const index = read('llms.txt');
  assert.match(index, /^## Биткоин-вестник — архив/m);
  for (const id of issues) assert.ok(index.includes(archive + id + '/'));
});

for (const prefix of ['', 'en/']) {
  test('RSS menu and subscriptions use the right language for /' + prefix, () => {
    assert.ok(read(prefix + 'index.html').includes('href=/' + prefix + 'rss/ title=RSS'));
    assert.ok(read(prefix + 'llms.txt').includes('](' + gm + prefix + ')'));
    const page = read(prefix + 'rss/index.html');
    for (const url of [gm + prefix + 'rss.xml', 'https://21ideas.org/' + prefix + 'index.xml',
      'https://21ideas.org/posts/index.xml']) assert.ok(page.includes('href=' + url + '>'), url);
    assert.doesNotMatch(page, /выпусках Вестника|en\/posts\/index.xml/);
    if (prefix) assert.match(page, /<title>RSS feeds/);
  });
}

test('only the archive feed contains one stable closing notice', () => {
  const xml = read('vestnik/index.xml');
  assert.match(xml, /<channel><title>Биткоин-вестник — архив/);
  const entries = items(xml);
  assert.equal(entries.length, 3);
  assert.ok(entries[0].includes('<guid isPermaLink="false">21ideas-vestnik-archive-2026-12-17</guid>'));
  assert.ok(entries[0].includes('href="' + gm + 'rss.xml"'));
  assert.ok(entries[0].includes('href="' + archive + '"'));
  assert.ok(entries[0].includes('<pubDate>Thu, 17 Dec 2026 00:00:00 +0000</pubDate>'));
  for (const file of ['index.xml', 'en/index.xml', 'posts/index.xml']) {
    assert.doesNotMatch(read(file), /21ideas-vestnik-archive/);
  }
});

test('both feeds retain original issue identities and use standalone summaries', () => {
  for (const file of ['index.xml', 'vestnik/index.xml']) {
    const entries = items(read(file));
    for (const [i, id] of issues.entries()) {
      const url = archive + id + '/';
      const matches = entries.filter(item => item.includes('<guid>' + url + '</guid>'));
      assert.equal(matches.length, 1, url);
      const [item] = matches;
      assert.ok(item.includes('<link>' + url + '</link>'));
      assert.ok(item.includes('<pubDate>Sun, ' + [21, 14][i] + ' Jan 2024 00:00:00 +0000</pubDate>'));
      assert.match(item, /Важнейшие Биткоин-события недели/);
      assert.doesNotMatch(item, /href=/);
    }
  }
});
