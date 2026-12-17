# SEO change log

## SEO-002 · Duplicate output paths

**2026-12-17 · Verified locally · Production check pending**

Reserved `/calendar/` for the Bitcoin calendar and linked the digest directly
from the Russian menu. Removed the hidden copy of the monetary standards
article, fixed the malformed English `pow` tag and kept the common sense
alias on chapter 14 only.

The [output path test](../tests/output-paths.test.cjs) reported eight duplicate
targets on `18973315`. Two clean builds with `hugo --minify --printPathWarnings`
reported none. Combined language sitemaps went from 929 entries to 926 with
the same 926 unique URLs. Russian RSS went from 369 entries to 368 distinct
GUIDs without duplicates. All 25 tests passed.

After deployment, verify both legacy article redirects, the calendar and
digest destinations, the four English PoW listings and sitemap uniqueness.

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
