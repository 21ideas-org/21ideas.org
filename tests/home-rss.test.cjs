const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { test } = require('node:test');

test('home feeds list each language’s publications by publish date, regardless of navigation weight', t => {
  const source = mkdtempSync(path.join(tmpdir(), 'home-rss-'));
  t.after(() => rmSync(source, { recursive: true, force: true }));
  const baseURL = 'https://21ideas.org/';
  writeFileSync(path.join(source, 'hugo.json'), JSON.stringify({
    baseURL, defaultContentLanguage: 'ru',
    languages: { ru: { contentDir: 'content.ru' }, en: { contentDir: 'content.en' } },
    outputs: { home: ['RSS'] }
  }));
  for (const lang of ['ru', 'en']) {
    const dir = path.join(source, 'content.' + lang);
    mkdirSync(dir);
    writeFileSync(path.join(dir, 'old.md'), '---\ntitle: Old\nweight: 1\ndate: 2024-01-01\n---\n');
    writeFileSync(path.join(dir, 'new.md'), '---\ntitle: New\nweight: 9\ndate: 2023-01-01\npublishDate: 2024-01-02\n---\n');
  }
  execFileSync('hugo', ['--minify', '--source', source, '--layoutDir', path.join(__dirname, '..', 'layouts')],
    { stdio: 'pipe' });

  for (const prefix of ['', 'en/']) {
    const feed = readFileSync(path.join(source, 'public', prefix, 'index.xml'), 'utf8');
    const items = feed.match(/<item>.*?<\/item>/gs) || [];
    const link = baseURL + prefix;
    assert.deepEqual(items.map(item => item.match(/<link>(.*?)<\/link>/)[1]), [link + 'new/', link + 'old/']);
    assert.deepEqual(items.map(item => item.match(/<guid>(.*?)<\/guid>/)[1]), [link + 'new/', link + 'old/']);
    assert.deepEqual(items.map(item => item.match(/<pubDate>(.*?)<\/pubDate>/)[1]),
      ['Tue, 02 Jan 2024 00:00:00 +0000', 'Mon, 01 Jan 2024 00:00:00 +0000']);
  }
});
