# SEO change log

## SEO-014 · Using Bitcoin in English

**Approved and verified locally · Production check pending**

On `d5097624`, all 295 English sitemap pages linked to a placeholder
at /en/start/guide/. Translated Tony’s Russian guide, retaining all 17
headings and eight illustrations. Replaced the COLDCARD example and
image with Trezor and linked to Bitcoin Security Watcher for alerts.
Disclosed the sponsored Trezor link alongside a direct store link.
Linked to English Hodl Hodl and Electrum guides and OpenSats. Omitted
Russian-only references and the KuCoin recommendation. Clarified ATM
identification, Lightning support, backups, confirmations and price risk.
Updated the next steps in Start and Bitcoin Basics.

The guide now links to eight distinct internal destinations instead of
one. Verified the guide in the English search index and both llms files.
The original Russian article, all 827 sitemap URLs, 1,495 HTML paths,
317 feed paths, canonical and hreflang destinations were preserved.

The [guide checks](../tests/english-navigation.test.cjs) caught the
placeholder and missing links in earlier drafts. All 87 tests passed
after revision. After deployment, recheck both entry points, the legacy
alias, illustrations, referral disclosure, links and search results.

## SEO-013 · English navigation and reading lists

**Completed · 2026-12-17 · Verified in production**

On `12cd247f`, the English homepage and introduction sent readers to
seven Russian destinations. Start had no body text and Rabbithole still
announced a future launch. The four pages now link to English guides,
essays and books. The catalog link flags its remaining Russian entries.

Removed the three Russian media copies under /en/ and the audiobook
catalog link from The Blocksize War. Eight English tag archives lost
their last entries. All 19 former HTML paths, including pagination, now
redirect to the corresponding Russian collections. Eleven feed URLs
serve retirement notices. The Russian page bodies are unchanged.

The sitemap went from 838 to 827 pages. All 1,495 index.html paths and
317 index.xml paths remain available. The four pages have 19 internal
content links to English destinations and none to Russian pages.
The new [navigation checks](../tests/english-navigation.test.cjs) failed
on all six baseline cases. All 83 tests passed after the changes.

[PR #662](https://github.com/21ideas-org/21ideas.org/pull/662) merged as
`d5097624`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50105503919),
all 827 live sitemap URLs matched the tested build. Verified the four
English pages, their 19 internal links, the Russian media pages and the
English search index. Both English llms files matched the build. All
19 retired HTML paths pointed to the expected Russian destinations
and all 11 retired feeds linked to the corresponding collections.

## SEO-012 · English Bitcoin whitepaper overview

**Completed · 2026-12-17 · Verified in production**

On `005b4e95`, /en/whitepaper/ repeated the Russian article and the
English book catalog linked to /whitepaper/. Added seven historical facts
with links to the original PDF, six English Bitcoin Calendar cards and
Satoshi’s reply to Hal Finney. The catalog now
links to /en/whitepaper/. English search and llms.txt identify the paper
in English. The Russian article, both canonical URLs and the reciprocal
language links on the two whitepaper pages are unchanged.

The sitemap went from 841 to 838 pages. Three single-item English tag
archives (сатоши, основы, криптовалюта) and their page/1/ URLs now redirect
to the overview. The Russian tag pages no longer advertise those archives
as translations. All 317 feed paths remain available. No HTML paths were
lost. The English bitcoin tag gained a seventh page.

All three new [checks](../tests/book-overviews.test.cjs) failed on the
baseline. All 77 tests passed locally.

[PR #661](https://github.com/21ideas-org/21ideas.org/pull/661) merged as
`12cd247f`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50090200667),
the live sitemap matched all 838 expected URLs. Both whitepaper articles,
the English catalog entry, canonical and hreflang links matched the build.
Verified the final heading in the live English search index and checked
llms.txt. The PDF, all six Calendar cards and the email returned HTTP 200.
All six retired tag paths redirected to the overview and the three feeds
retained their item GUIDs.

## SEO-011 · Vestnik archive and daily digest subscriptions

**Completed · 2026-12-17 · Verified in production**

On `2b8ca835`, both RSS pages promised new Vestnik issues and all 841
menu buttons led to the Russian page. The updated pages link to the
Russian and English GM feeds respectively. All 309 English menu buttons
now open /en/rss/. All 532 Russian buttons still open /rss/.

Marked the January 2024 issues and section as archival, linked to GM
and updated both languages’ llms.txt. The two issues now use standalone
summaries. Unresolved fragments dropped from five to zero in each of
/index.xml and /vestnik/index.xml.

Compared all 317 feeds. Only the Vestnik feed gained a closing notice,
with a fixed publication date and GUID. Existing GUIDs, links and dates
are unchanged. The sitemap still contains 841 pages with unchanged
canonical and hreflang destinations. All five new [archive checks](../tests/vestnik-archive.test.cjs)
failed on the baseline. All 74 tests passed after the changes.

[PR #659](https://github.com/21ideas-org/21ideas.org/pull/659) merged as
`005b4e95`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50077142263),
all 841 live pages had the expected RSS menu destinations. Verified both
subscription pages, the archive and both issues. The live Vestnik feed
and both llms.txt files matched the tested build byte for byte. Across
317 feeds the notice appeared once, only in Vestnik. Existing GUIDs,
links and publication dates were preserved. Neither feed retained broken
issue fragments. Further RSS work is deferred to
[issue #660](https://github.com/21ideas-org/21ideas.org/issues/660).

## SEO-010 · Direct links to published pages

**Completed · 2026-12-17 · Verified in production**

On `07944055`, 25 sitemap pages linked to ten Hugo aliases 36 times.
Updated 31 links in 20 Markdown files, including five local links in
[Vestnik 825769](https://21ideas.org/vestnik/825769/). Three fragments
needed a leading hyphen to match the rendered headings. The external
calendar redirects are unchanged.

Compared 260,954 links across all 841 sitemap pages before committing.
Only the 36 expected destinations changed. All five contents links
resolve to distinct headings. All ten alias pages remain byte-identical
and their destinations returned HTTP 200 directly on the live site.
Both new [checks](../tests/canonical-links.test.cjs) failed on the original
content. All 69 tests passed after the fix. Git-based modification dates
can change for edited pages and related indexes.

[PR #658](https://github.com/21ideas-org/21ideas.org/pull/658) merged as
`2b8ca835`. All 841 live sitemap pages returned HTTP 200. The scan of
260,942 links found all 36 corrections and no links to the 619 internal
Hugo aliases. All ten redirects still pointed to the correct pages, and
all five fragments matched headings in the live issue.

## SEO-009 · Canonical internal links

**Completed · 2026-12-17 · Verified in production**

On `b86c7df7`, all 841 sitemap pages linked to at least one page without
its trailing slash. The Markdown render hook now checks the published
paths for both languages. Updated the shared RSS link and 34 raw HTML
links in the Russian library. The library edit affects Git-based lastmod.

Compared all 260,954 anchor destinations before and after. Only the 9,085
expected links to 504 page paths changed. No missing slashes remained.
Canonical and hreflang links, visible text and both languages’ llms.txt
and llms-full.txt files stayed unchanged. Links embedded in 138 feeds
changed without altering item URLs, GUIDs, titles or publication dates.
All 66 tests passed, including the [link checks](../tests/canonical-links.test.cjs).

[PR #657](https://github.com/21ideas-org/21ideas.org/pull/657) merged as
`07944055`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50065379350),
all 841 live sitemap pages returned HTTP 200 without redirects, including
all 504 corrected destinations. The scan found all 9,085 expected fixes
among 260,942 live links and no root-relative links missing a trailing
slash for a sitemap page. Only X embeds on three pages differed from
the local link lists. Legacy alias cleanup is separate.

## SEO-008 · English chapters of 21 Ways

**Deferred · [Issue #656](https://github.com/21ideas-org/21ideas.org/issues/656)**

Keep links to Gigi’s published chapters until local hosting is revisited.

## SEO-007 · Five English book overviews

**Completed · 2026-12-17 · Verified in production**

Starting from `63c9fb7e`, replaced 57 Russian-language pages under /en/
with five English overviews. All 66 Russian book pages remain. The 61
child pages use manual language fallback. The English catalog links to
all five overviews. The English editions remain on external sites. Hosting English chapters
of 21 Ways was deferred to issue #656.

| Book | RU pages | Former EN pages | Older aliases |
| --- | ---: | ---: | ---: |
| The Blocksize War | 22 | 22 | 22 |
| The Sovereign Individual | 13 | 13 | 13 |
| 21 Ways | 8 | 8 | 8 |
| The Bullish Case for Bitcoin | 9 | 9 | 9 |
| The Price of Tomorrow | 14 | 5 | 0 |

Old BitMEX links led to the blog homepage. The 21 Russian chapters now
link to the corresponding English chapters on Farside Investors. These
link edits updated Git-based modification dates.

Sitemap entries fell from 899 to 841, including six retired English tag
archives. All 109 old book URLs and 12 archive URLs use HTML redirects.
Eleven old feeds retain notices. Five pagination URLs disappeared with
no remaining links in the built HTML. All 64 tests passed locally.

[PR #655](https://github.com/21ideas-org/21ideas.org/pull/655) merged as
`b86c7df7`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50056316645),
all 37 book checks passed on live files across seven books. Verified 160
book redirects, 18 archive redirects, 85 manual chapter fallbacks and
117 additional internal destinations. Search, sitemaps and llms.txt
listed 92 Russian pages and seven English overviews. Sitemaps and feeds
matched the tested build. Direct automated requests to Farside returned
403. All 21 linked chapter pages were confirmed via the web index.

## SEO-006 · English overview for Inventing Bitcoin

**Completed · 2026-12-17 · Verified in production**

On `4caa90d7` all 11 English files were identical to their Russian counterparts.
The overview links to [Swan's free copy](https://www.swanbitcoin.com/inventing-bitcoin/)
and the Russian translation. No English EPUB is hosted. The ten Russian
child pages use the existing manual language fallback. Their article bodies
and the Russian overview body were unchanged.

| Book pages in each sitemap, search index and llms.txt | Before | After |
| --- | ---: | ---: |
| RU | 11 | 11 |
| EN | 11 | 1 |

All 22 legacy book paths and both retired introduction archive paths lead
directly to the overview via HTML redirects. Both old feeds retain notices.
The sitemap count fell from 910 to 899 including the retired archive.
Four pagination URLs disappeared across three tags, with no remaining
links in generated HTML.

The [shared book checks](../tests/book-overviews.test.cjs) initially passed
for Sovereignty Through Mathematics and failed all five Inventing Bitcoin
cases. All 37 tests passed after the changes.

[PR #654](https://github.com/21ideas-org/21ideas.org/pull/654) merged as
`63c9fb7e`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50047146821),
all five Inventing Bitcoin checks passed against live files. Both llms.txt
files matched the local build. Search, sitemaps and llms.txt listed 11 RU
pages and one EN overview. Only lastmod differed from the pre-commit
sitemaps, with all 14 changed page dates matching `05bf58ae`. Swan offered
the free copy and the Russian EPUB responded to a range request.

## SEO-005 · English overview for Bitcoin: Sovereignty Through Mathematics

**Completed · 2026-12-17 · Verified in production**

On `f38419c5` all 15 English book pages duplicated the Russian Markdown
bodies. One English overview now links to the original edition and the
Russian translation. The 15 previous English paths and 14 older aliases
use direct HTML redirects. Only the two overviews share hreflang links.
All 14 Russian child pages use the parent translation for manual navigation
without offering a chapter translation. Eight audio players remain available.
The twelve numbered chapter titles follow the
[Bitcoin Infinity Academy episode list](https://www.bitcoininfinityshow.com/episodes/).

| Book pages in each sitemap, search index and llms.txt | Before | After |
| --- | ---: | ---: |
| RU | 15 | 15 |
| EN | 15 | 1 |

Combined sitemap entries fell from 926 to 910, including two retired
English tag archives that only listed this book. Their HTML paths and
page-one aliases lead to the overview. Three retired feeds retain a final
notice. Three other tag archives lost their last pagination page, with
no links to those pages in the generated HTML.

Four initial [book tests](../tests/book-overviews.test.cjs) failed on the
baseline. All 32 tests passed after the change, including a fifth check
for retired feeds. The store and EPUB returned HTTP 200.

[PR #653](https://github.com/21ideas-org/21ideas.org/pull/653) merged as
`4caa90d7`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50043862880),
all five book checks passed against live files, including 29 direct HTML
redirects, four archive redirects, chapter language menus, translation
offers and three retired feeds. Live sitemaps and llms.txt matched the
tested build. The search indexes referenced by the live scripts contained
15 RU pages and one EN overview. All eight audio files, the EPUB and the
store responded to range requests.

## SEO-004 · Nested documentation in llms.txt

**Completed · 2026-12-17 · Verified in production**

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

[PR #652](https://github.com/21ideas-org/21ideas.org/pull/652) merged as
`f38419c5`. After the [Pages deployment](https://github.com/21ideas-org/21ideas.org/actions/runs/50021279272),
the public URLs initially served the previous indexes. On recheck without
query parameters, both llms.txt files and both language sitemaps matched
the tested build byte for byte. All 397 RU and 269 EN links were unique,
appeared in the corresponding sitemap and returned HTTP 200 with matching
canonical URLs and no meta refresh redirects.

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
