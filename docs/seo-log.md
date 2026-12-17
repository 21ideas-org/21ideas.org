# SEO change log

## SEO-004 · Nested documentation in llms.txt

**2026-12-17 · Verified locally · Production check pending**

The old template stopped after two levels. Both language indexes now walk
sections recursively. Skip links marked bookHidden, bookSearchExclude or
bookHref, but keep eligible children under hidden menu sections.

| Index | Eligible docs before | Eligible docs after | Total links before → after |
| --- | ---: | ---: | ---: |
| RU | 9/306 | 306/306 | 94 → 397 |
| EN | 4/237 | 237/237 | 36 → 269 |

The [coverage test](../tests/llms.test.cjs) failed on `211c6496` and passed
after the fix. All 666 links were unique and in their respective language
sitemaps. All 27 omitted legacy links had bookHidden set. Language follows
Hugo site membership. Some English-site titles still contain Cyrillic.
All 27 tests passed. HTML, sitemaps and both llms-full.txt files were
byte-identical across builds.

After deployment, compare both live indexes with the tested files and
verify their links against the live sitemaps and published pages.

## SEO-003 · Complete hreflang sets

**Completed · 2026-12-17 · Verified in production**

Translated pages listed only the other language in HTML. The head template
now includes the current page as well, matching the existing `ru-RU` and `en`
sitemap links. Untranslated pages still omit hreflang.

The [regression test](../tests/hreflang.test.cjs) found 666 mismatches on
`a075be27` and none after the fix. All 333 pairs had reciprocal HTTPS links
including self. All 260 untranslated pages retained zero language links.
The sitemap index and both language sitemaps were byte-identical across
builds. All 926 canonical URLs and 51 Article dateModified values stayed
unchanged. All 26 tests passed, including duplicate output detection.

[PR #651](https://github.com/21ideas-org/21ideas.org/pull/651) merged as
`211c6496`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50015612232),
the live sitemap index and both language sitemaps matched the tested build
byte for byte. The first pass found 59 pages with incomplete language links.
All 59 passed on recheck at the original URLs. All 926 pages returned HTTP
200 with matching canonicals. All 666 translated pages matched the reciprocal
sitemap sets including self, and the other 260 had no hreflang links.

## SEO-002 · Duplicate output paths

**Completed · 2026-12-17 · Verified in production**

Reserved `/calendar/` for the Bitcoin calendar and linked the digest directly
from the Russian menu. Removed the hidden copy of the monetary standards
article, fixed the malformed English `pow` tag and kept the common sense
alias on chapter 14 only.

The [output path test](../tests/output-paths.test.cjs) reported eight duplicate
targets on `18973315`. Two clean builds with `hugo --minify --printPathWarnings`
reported none. Combined language sitemaps went from 929 entries to 926 with
the same 926 unique URLs. Russian RSS went from 369 entries to 368 distinct
GUIDs without duplicates. All 25 tests passed.

[PR #650](https://github.com/21ideas-org/21ideas.org/pull/650) merged as
`a075be27`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50011560961),
the live sitemaps and Russian RSS matched the local sets of 926 URLs and
368 GUIDs with no duplicates. Both legacy article pages had the expected
canonical and meta refresh targets. The calendar redirect and direct digest
menu link led to separate destinations that returned HTTP 200. The English
PoW page and feed listed the same four articles, and page 1 redirected
to the tag page.

## SEO-001 · Page modification dates

**Completed · 2026-12-17 · Verified in production**

The Pages checkout exposed only the tip commit to Hugo. Set
[`fetch-depth: 0`](../.github/workflows/hugo.yml) so Hugo can read file history.
Git dates include maintenance edits such as image conversions.

Built `8b5090fc` with Hugo Extended 0.164.0 and `hugo --minify`. Compared
against `07b42749`, where the only subsequent content change was chapter 8 audio.

| Check | One commit | Full history |
| --- | ---: | ---: |
| Distinct timestamps across 927 dated sitemap entries | 1 | 65 |
| Distinct dateModified values across 51 articles | 1 | 9 |
| Unique sitemap URLs whose dates changed between releases | 924 | 6 |
| Article dates changed between releases | 51 | 0 |

Only chapter 8 and five related indexes changed dates. All 616 individual
page URLs matched `git log -1 --format=%aI -- <source>`, including all 51
Article dates at day precision. Both builds had 926 unique sitemap URLs
and 1,502 HTML files. All 24 release tests and 21 working-branch tests passed.

Repeated full builds produced identical dates. Two known output collisions
varied independently of history depth (`/sravnenie-monetarnyh-standartov/`
and `/en/tags/pow/`). Hugo also warned about unavailable X embeds.

[PR #649](https://github.com/21ideas-org/21ideas.org/pull/649) merged into
`main` as `18973315`. After the [Pages build](https://github.com/21ideas-org/21ideas.org/actions/runs/50007012168)
succeeded, the live sitemap index and both language sitemaps matched the local
build byte for byte. All 616 individual page URLs had matching Git dates.
All 51 live articles returned HTTP 200 and their dateModified values matched
Git, including 2024-09-28 for `/posts/faketoshi-hearing/`.

## SEO-000 · Baseline audit

**Completed · 2026-12-16**

The [audited release](https://github.com/21ideas-org/21ideas.org/commit/8b5090fcc7ef0d32d78a10925d22de4329cf72b2)
had 926 distinct URLs in 929 sitemap entries. All 927 dated entries shared
one timestamp. All 51 Article records had the same dateModified.
