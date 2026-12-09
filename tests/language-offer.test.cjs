const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { after, before, test } = require('node:test');
const vm = require('node:vm');

const destination = mkdtempSync(path.join(tmpdir(), '21ideas-language-'));
const page = url => readFileSync(path.join(destination, url, 'index.html'), 'utf8');
const offer = (html, lang) => html.match(new RegExp(`class="markdown translation-offer" data-lang=${lang}[\\s\\S]*?</div>`))?.[0];

// Runs the page's inline language script against a mocked browser.
function visit(url, { languages, storage, hash = '' }) {
  const html = page(url);
  const script = html.split('</head>')[0].match(/<script>(\(function\(\)\{if\(\/bot[\s\S]*?)<\/script>/)[1];
  const attributes = {};
  let onClick;
  const location = {
    href: `https://21ideas.org/${url ? `${url}/` : ''}${hash}`,
    replace: () => assert.fail('the script must not redirect')
  };
  const document = {
    documentElement: {
      lang: html.match(/<html lang=([a-z-]+)/)[1],
      setAttribute: (name, value) => { attributes[name] = value; },
      removeAttribute: name => { delete attributes[name]; }
    },
    addEventListener: (type, listener) => { if (type === 'click') onClick = listener; }
  };
  const localStorage = {
    getItem: key => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, String(value))
  };
  vm.runInNewContext(script, { document, localStorage, location, navigator: { languages, userAgent: 'Mozilla/5.0' }, URL });
  return {
    location,
    get offer() { return attributes['data-offer']; },
    click: target => onClick({ target: { closest: () => target } })
  };
}

before(() => {
  execFileSync('hugo', ['--minify', '--noBuildLock', '--destination', destination], {
    cwd: path.join(__dirname, '..'), stdio: 'pipe'
  });
});

after(() => rmSync(destination, { recursive: true, force: true }));

test('Hugo renders translation offers only for pages with translations', () => {
  assert.match(offer(page(''), 'en'), /This site is also available in English\. <a href=\/en\/>Read in English<\/a>/);
  assert.match(offer(page('coldcard'), 'en'), /This page is also available in English\. <a href=\/en\/coldcard\/>Read in English<\/a>/);
  assert.match(offer(page('en/coldcard'), 'ru'), /Эта страница доступна и на русском\. <a href=\/coldcard\/>Читать на русском<\/a>/);
  assert.equal(offer(page('pgp-verify'), 'en'), undefined);
});

test('a saved language offers the homepage translation without redirecting', () => {
  const home = visit('en', { languages: ['en-US'], storage: new Map([['lang', 'ru']]), hash: '#study-bitcoin' });
  assert.equal(home.location.href, 'https://21ideas.org/en/#study-bitcoin');
  assert.equal(home.offer, 'ru');
});

test('dismissing an offer keeps the saved language and hides the offer on later pages', () => {
  const storage = new Map([['lang', 'en']]);
  const article = visit('coldcard', { languages: ['en-US'], storage });
  assert.equal(article.offer, 'en');
  article.click({ tagName: 'BUTTON' });
  assert.equal(article.offer, undefined);
  assert.equal(storage.get('lang'), 'en');
  assert.equal(visit('', { languages: ['en-US'], storage }).offer, undefined);
});
