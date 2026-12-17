# SEO change log

## SEO-001 · Page modification dates

**Verified locally · 2026-12-17 · Deployment pending**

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

After deployment, check both language sitemaps and the Article metadata
for `/posts/faketoshi-hearing/` against the deployed source history.
The expected date at `8b5090fc` is 2024-09-28.

## SEO-000 · Baseline audit

**Completed · 2026-12-16**

The [audited release](https://github.com/21ideas-org/21ideas.org/commit/8b5090fcc7ef0d32d78a10925d22de4329cf72b2)
had 926 distinct URLs in 929 sitemap entries. All 927 dated entries shared
one timestamp. All 51 Article records had the same dateModified.
