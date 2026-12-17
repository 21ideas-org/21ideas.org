const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { test, describe, before, after } = require('node:test');

const site = 'https://21ideas.org';
const destination = mkdtempSync(path.join(tmpdir(), 'hugo-books-'));
const read = file => readFileSync(path.join(destination, file), 'utf8');
const page = url => read(url + 'index.html');
const menu = html => html.match(/<ul class=book-languages>.*?<\/ul>/s)?.[0];

before(() => execFileSync('hugo', ['--minify', '--noBuildLock', '--destination', destination],
  { cwd: path.join(__dirname, '..'), stdio: 'pipe' }));
after(() => rmSync(destination, { recursive: true, force: true }));

const books = [
  {
    ru: '/suverenitet-posredstvom-matematiki/',
    en: '/en/sovereignty-through-mathematics/',
    chapterCount: 12,
    intro: 'intro/',
    introAlias: '-intro/',
    ending: ['mysli/'],
    alias: 'book-stm',
    archives: ['предисловие', 'послесловие'].map(tag => '/en/tags/' + tag + '/'),
    edition: 'https://bitcoininfinitystore.com/product/sovereignty-through-mathematics/',
    epub: 'stm'
  },
  {
    ru: '/izobretaem-bitkoin/',
    en: '/en/inventing-bitcoin/',
    chapterCount: 9,
    intro: 'vstuplenie/',
    introAlias: '-introduction/',
    ending: [],
    alias: 'book-inventing-bitcoin',
    archives: ['/en/tags/вступление/'],
    edition: 'https://www.swanbitcoin.com/inventing-bitcoin/',
    epub: 'inventing-bitcoin'
  }
];

for (const book of books) {
  describe(book.en, () => {
    const { ru, en, chapterCount, intro, ending, alias, archives, edition, epub } = book;
    const chapters = Array.from({ length: chapterCount }, (_, i) => i + 1);
    const parts = [intro, ...chapters.map(n => 'glava-' + n + '/'), ...ending];
    const prefix = '/en/' + alias;
    const legacy = ['', ...parts].map(part => '/en' + ru + part).concat(
      prefix + '/', prefix + book.introAlias,
      chapters.map(n => prefix + '-chapter-' + n + '/')
    );

    test('legacy English book and chapter URLs point directly to the overview', () => {
      for (const url of [...legacy, ...archives, ...archives.map(url => url + 'page/1/')]) {
        const html = page(url);
        assert.ok(html.includes('<link rel=canonical href=' + site + en + '>'), url);
        assert.ok(html.includes('http-equiv=refresh content="0; url=' + site + en + '"'), url);
      }
      assert.doesNotMatch(page(en), /http-equiv=refresh/i);
    });

    test('only the book overviews are translations, chapters offer a manual language switch', () => {
      for (const part of parts) {
        const html = page(ru + part);
        assert.ok(menu(html).includes('href=' + site + en + '>English</a>'), part);
        assert.doesNotMatch(html, /hreflang=|class="markdown translation-offer"/);
        assert.ok(html.includes('rel=canonical href=' + site + ru + part + '>'));
      }
      for (const [url, target] of [[ru, en], [en, ru]]) {
        const html = page(url);
        assert.ok(menu(html).includes('href=' + site + target + '>'));
        assert.ok(html.includes('hreflang=en href=' + site + en + ' '));
        assert.ok(html.includes('hreflang=ru-RU href=' + site + ru + ' '));
      }
    });

    test('the English overview links to the English edition, EPUB and every Russian chapter', () => {
      const article = page(en).match(/<article[^>]*>(.*?)<\/article>/s)[1];
      assert.doesNotMatch(article, /[А-Яа-яЁё]|\p{Extended_Pictographic}/u);
      for (const url of [edition, 'https://media.21ideas.org/epubs/' + epub + '.epub', ru, ...parts.map(part => ru + part)]) {
        assert.ok(article.includes('href=' + url + '>') || article.includes('href=' + url + ' '), url);
      }
    });

    test('sitemaps and llms.txt retain all Russian pages and only the English overview', () => {
      for (const file of ['en/sitemap.xml', 'en/llms.txt']) {
        const index = read(file);
        assert.ok(index.includes(site + en));
        for (const url of legacy) assert.ok(!index.includes(site + url), url);
      }
      for (const file of ['ru/sitemap.xml', 'llms.txt']) {
        const index = read(file);
        for (const part of ['', ...parts]) assert.ok(index.includes(site + ru + part));
      }
    });

    test('retired feeds point subscribers to the book and the Russian text', () => {
      for (const url of ['/en' + ru, ...archives]) {
        const feed = read(url + 'index.xml');
        assert.ok(feed.includes('<link>' + site + en + '</link>'), url);
        assert.ok(feed.includes('<link>' + site + ru), url);
      }
    });
  });
}
