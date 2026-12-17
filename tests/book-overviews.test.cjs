const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readdirSync, readFileSync, rmSync } = require('node:fs');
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

const numbered = (count, prefix = 'glava-') =>
  Array.from({ length: count }, (_, i) => prefix + (i + 1) + '/');
const chapterAliases = (prefix, count) => numbered(count, prefix + '-chapter-');

const books = [
  {
    ru: '/suverenitet-posredstvom-matematiki/',
    en: '/en/sovereignty-through-mathematics/',
    parts: ['intro/', ...numbered(12), 'mysli/'],
    aliases: ['book-stm/', 'book-stm-intro/', ...chapterAliases('book-stm', 12)],
    tags: ['предисловие', 'послесловие'],
    edition: 'https://bitcoininfinitystore.com/product/sovereignty-through-mathematics/',
    epub: 'stm'
  },
  {
    ru: '/izobretaem-bitkoin/',
    en: '/en/inventing-bitcoin/',
    parts: ['vstuplenie/', ...numbered(9)],
    aliases: ['book-inventing-bitcoin/', 'book-inventing-bitcoin-introduction/',
      ...chapterAliases('book-inventing-bitcoin', 9)],
    tags: ['вступление'],
    edition: 'https://www.swanbitcoin.com/inventing-bitcoin/',
    epub: 'inventing-bitcoin'
  },
  {
    ru: '/vojna-za-razmer-bloka/',
    en: '/en/the-blocksize-war/',
    parts: numbered(21),
    aliases: ['book-the-blocksize-war/', ...chapterAliases('book-the-blocksize-war', 21)],
    edition: 'https://farside.co.uk/the-blocksize-war/'
  },
  {
    ru: '/suverennaya-lichnost/',
    en: '/en/the-sovereign-individual/',
    parts: [...numbered(11), 'rezyume/'],
    aliases: ['books-sovereign-individual/', ...chapterAliases('book-sovereign-individual', 11),
      'book-sovereign-individual-implications-and-strategies/'],
    edition: 'https://www.simonandschuster.com/books/The-Sovereign-Individual/James-Dale-Davidson/9781439144732',
    extraLinks: ['https://www.kobo.com/us/en/ebook/the-sovereign-individual-1',
      'https://play.google.com/store/books/details?id=gxDADwAAQBAJ'],
    epub: 'suverennaya-lichnost'
  },
  {
    ru: '/21-sposob/',
    en: '/en/21-ways/',
    parts: ['vvedenie/', 'glava-0/', 'glava-01/', 'glava-1-bitcoin-eto-ideya/',
      'glava-2-bitcoin-eto-vremya/', 'glava-3-bitcoin-volshebnye-internet-dengi/',
      'glava-6-bitcoin-eto-cifrovaya-redkost/'],
    aliases: ['books-21-ways/', 'books-21-ways-intro/',
      ...['0', '0-1', '1', '2', '3', '6'].map(id => 'books-21-ways-chapter-' + id + '/')],
    tags: ['идея', 'время', 'деньги', 'редкость', 'vvedenie'],
    edition: 'https://21-ways.com/'
  },
  {
    ru: '/bychij-kejs-dlya-bitcoin/',
    en: '/en/the-bullish-case-for-bitcoin/',
    parts: ['predislovie/', 'prolog/', ...numbered(5), 'epilog/'],
    aliases: ['books-bc4b/', 'books-bc4b-foreword/', 'books-bc4b-prologue/',
      ...chapterAliases('books-bc4b', 5), 'books-bc4b-epilogue/'],
    edition: 'https://www.bullishcaseforbitcoin.com/'
  },
  {
    ru: '/cena/',
    en: '/en/the-price-of-tomorrow/',
    parts: ['ob-avtore/', 'predislovie/', 'vvedenie/', ...numbered(10, '')],
    formerParts: ['predislovie/', 'vvedenie/', '1/', '2/'],
    edition: 'https://www.jeffbooth.ca/books',
    epub: 'price-of-tomorrow'
  }
];

for (const book of books) {
  describe(book.en, () => {
    const { ru, en, parts, formerParts = parts, aliases = [], tags = [], edition, epub } = book;
    const archives = tags.map(tag => '/en/tags/' + tag + '/');
    const legacy = ['', ...formerParts].map(part => '/en' + ru + part)
      .concat(aliases.map(alias => '/en/' + alias));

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

    test('the English overview links to the English edition, available EPUB and every Russian chapter', () => {
      const article = page(en).match(/<article[^>]*>(.*?)<\/article>/s)[1];
      assert.doesNotMatch(article, /[А-Яа-яЁё]|\p{Extended_Pictographic}/u);
      const links = [edition, ...(book.extraLinks || []), ru, ...parts.map(part => ru + part)];
      if (epub) links.push('https://media.21ideas.org/epubs/' + epub + '.epub');
      for (const url of links) {
        assert.ok(article.includes('href=' + url + '>') || article.includes('href=' + url + ' ') ||
          article.includes('href="' + url + '"'), url);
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

test('the English catalog links to each overview and accepts the old book tag', () => {
  const catalog = page('/en/books/').match(/<article[^>]*>(.*?)<\/article>/s)[1];
  for (const { en } of books) assert.ok(catalog.includes('href=' + en + '>'), en);
  for (const suffix of ['', 'page/1/']) {
    assert.ok(page('/en/tags/книга/' + suffix).includes('http-equiv=refresh content="0; url=' + site + '/en/books/"'));
  }
  assert.ok(read('/en/tags/книга/index.xml').includes('<link>' + site + '/en/books/</link>'));
});

test('each Blocksize War chapter links to the same original as the English overview', () => {
  const overview = page('/en/the-blocksize-war/');
  for (let n = 1; n <= 21; n++) {
    const chapter = page('/vojna-za-razmer-bloka/glava-' + n + '/');
    const original = chapter.match(/href=(https:\/\/farside\.co\.uk\/the-blocksize-war-chapter-\d+-[^ >]+)/)?.[1];
    assert.ok(original?.includes('chapter-' + n + '-'), 'chapter ' + n);
    assert.ok(overview.includes('href=' + original + '>'), original);
  }
});

describe('Bitcoin whitepaper', () => {
  const en = '/en/whitepaper/';
  const ru = '/whitepaper/';
  const title = 'Bitcoin: A Peer-to-Peer Electronic Cash System';

  test('the English whitepaper links to the original PDF, Satoshi’s email and Bitcoin Calendar', () => {
    const html = page(en);
    const article = html.match(/<article[^>]*>(.*?)<\/article>/s)[1];
    assert.ok(html.includes('<h1>' + title + '</h1>'));
    assert.match(html, /<meta name=description content="[^"]*Bitcoin whitepaper/);
    assert.doesNotMatch(article, /[а-яё]|Russian|bitcoin_ru|href=\/whitepaper\//i);
    assert.doesNotMatch(html.match(/<meta name=description [^>]+>/)[0], /Russian/i);
    const calendar = 'https://bitcoin-calendar.org/en/events/';
    for (const url of ['https://media.21ideas.org/epubs/whitepaper.pdf',
      'https://www.metzdowd.com/pipermail/cryptography/2008-November/014832.html',
      calendar + '2008-08-20/satoshis-first-email-to-adam-back',
      calendar + '2008-08-22/satoshi-reaches-out-to-wei-dai',
      calendar + '2009-01-12/first-bitcoin-transaction',
      calendar + '2008-10-31/bitcoin-whitepaper-day',
      calendar + '2008-11-07/hal-finneys-response-to-the-bitcoin-launch-announcement',
      calendar + '2013-04-06/bitcoin-whitepaper-embedded-onchain']) {
      assert.ok(article.includes('href=' + url + '>'), url);
    }
    for (const url of [ru, en]) {
      assert.ok(page(url).includes('rel=canonical href=' + site + url + '>'));
      assert.ok(page(url).includes('hreflang=en href=' + site + en + ' '));
      assert.ok(page(url).includes('hreflang=ru-RU href=' + site + ru + ' '));
    }
  });

  test('the catalog, search and llms.txt surface the English page', () => {
    const catalog = page('/en/books/').match(/<article[^>]*>(.*?)<\/article>/s)[1];
    assert.ok(catalog.includes('href=' + en + '>'));
    assert.ok(!catalog.includes('href=' + ru + '>'));
    const file = readdirSync(destination).find(name => name.startsWith('en.search-data.') && name.endsWith('.json'));
    const entry = JSON.parse(read(file)).find(item => item.href === en);
    assert.match(entry.title, /Bitcoin/);
    assert.match(entry.content, /Hal Finney/);
    assert.doesNotMatch(entry.content, /[а-яё]/i);
    const line = read('en/llms.txt').split('\n').find(line => line.includes('(' + site + en + ')'));
    assert.match(line, /Bitcoin whitepaper/);
    assert.doesNotMatch(line, /[а-яё]|Russian/i);
  });

  test('old single-item tags retain their URLs and feeds', () => {
    for (const tag of ['сатоши', 'основы', 'криптовалюта']) {
      const url = '/en/tags/' + tag + '/';
      for (const suffix of ['', 'page/1/']) {
        assert.ok(page(url + suffix).includes('http-equiv=refresh content="0; url=' + site + en + '"'));
      }
      assert.ok(read(url + 'index.xml').includes('<link>' + site + en + '</link>'));
    }
    for (const tag of ['whitepaper', 'bitcoin', 'satoshi']) {
      assert.ok(read('en/tags/' + tag + '/index.xml').includes('<link>' + site + en + '</link>'));
    }
  });
});
