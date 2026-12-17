const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, readdirSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { test, before, after } = require('node:test');

const output = mkdtempSync(path.join(tmpdir(), 'hugo-navigation-'));
const read = file => readFileSync(path.join(output, file), 'utf8');
const page = url => read(url + 'index.html');
const article = url => page(url).match(/<article[^>]*>(.*?)<\/article>/s)[1];
const site = 'https://21ideas.org';
const routes = {
  '/en/': ['intro', 'start', 'theory', 'practice', 'rabbithole', 'feedback', 'contribute'],
  '/en/intro/': ['start', 'theory', 'practice', 'rabbithole'],
  '/en/start/': ['start/start', 'whitepaper', 'privacy/best-practices'],
  '/en/rabbithole/': ['books', 'inventing-bitcoin', 'the-blocksize-war']
};

before(() => execFileSync('hugo', ['--minify', '--noBuildLock', '--destination', output], {
  cwd: path.join(__dirname, '..'), stdio: 'pipe'
}));
after(() => rmSync(output, { recursive: true, force: true }));

for (const [url, destinations] of Object.entries(routes)) {
  test(url + ' leads to published English resources', () => {
    const body = article(url);
    assert.doesNotMatch(body, /[а-яё]|podcasts?|audiobooks?|videos?|yet to come live|\p{Extended_Pictographic}/iu);
    const links = [...body.matchAll(/<a\s[^>]*?href="?([^" >]+)/g)]
      .map(m => new URL(m[1], site + url)).filter(link => link.origin === site)
      .map(link => link.pathname).filter(target => target !== url);
    for (const dest of destinations) assert.ok(links.includes('/en/' + dest + '/'), dest);
    for (const target of new Set(links)) {
      assert.ok(target.startsWith('/en/'), target);
      assert.ok(page(target).includes('rel=canonical href=' + site + target + '>'), target);
      assert.doesNotMatch(article(target), /not yet available in English|yet to come live/i);
    }
  });
}

test('English discovery surfaces exclude the Russian media sections', () => {
  const index = read('en/llms.txt');
  const full = read('en/llms-full.txt');
  const search = JSON.parse(read(readdirSync(output).find(f => /^en\.search-data.*\.json$/.test(f))));
  const xml = read('en/sitemap.xml');
  assert.ok(full.includes('[Introduction](https://21ideas.org/en/intro/)'));
  assert.ok(page('/en/docs/example/').includes('url=' + site + '/en/intro/'));
  for (const url of ['/en/start/', '/en/rabbithole/']) {
    assert.ok(index.includes('(' + site + url + '): '));
  }
  for (const url of ['/en/start/', '/en/intro/', '/en/rabbithole/']) {
    const entry = search.find(item => item.href === url);
    assert.ok(entry?.content.trim(), url);
    assert.doesNotMatch(entry.content, /[а-яё]/i);
  }
  for (const slug of ['videos', 'pods', 'audiobooks']) {
    const url = '/en/' + slug + '/';
    for (const text of [index, full, xml, read('en/index.xml')]) assert.ok(!text.includes(site + url), url);
    assert.ok(!search.some(item => item.href === url));
    assert.ok(!page('/' + slug + '/').includes('hreflang=en'));
  }
  assert.ok(!article('/en/the-blocksize-war/').includes('href=/audiobooks/'));
});

test('retired media and tag URLs still lead to the Russian originals', () => {
  for (const [slug, tags] of Object.entries({
    videos: ['видео', 'теория', 'видеоматериалы', 'биткоин-видео'],
    audiobooks: ['аудиокниги'],
    pods: ['подкасты', 'ностр'],
    'tags/экономика': ['экономика']
  })) {
    const target = '/' + slug + '/';
    const archives = tags.map(tag => '/en/tags/' + tag + '/');
    if (!slug.startsWith('tags/')) archives.push('/en/' + slug + '/');
    assert.ok(page(target).includes('rel=canonical href=' + site + encodeURI(target) + '>'));
    for (const url of archives) {
      for (const suffix of url.includes('/tags/') ? ['', 'page/1/'] : ['']) {
        assert.ok(page(url + suffix).includes('http-equiv=refresh content="0; url=' + site + encodeURI(target) + '"'), url);
      }
      assert.ok(read(url + 'index.xml').includes('<link>' + site + encodeURI(target) + '</link>'));
    }
  }
});
