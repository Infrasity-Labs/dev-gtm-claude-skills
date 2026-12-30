# Example run: Syndication

A recorded run of `/content-syndication` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Should we syndicate "How to run a zero-downtime Postgres migration" on dev.to, Hashnode or Medium? Set up canonical URLs and tell me how to avoid hurting our rankings. I will publish myself. Today is 2026-12-29.

## The result

# Syndication plan for "How to run a zero-downtime Postgres migration"

Based on sample data: the post, Lattice and the URL on lattice-sample.example are FICTIONAL. Platform facts come from pages opened on 2026-12-29. Nothing was published and no canonical was set or verified.

## 1. Is the original indexed? (step 1)

I searched the exact title together with the sample host. The search tool returned a synthesized answer, not a result list, and it claimed "I found your reference". Its cited sources were other sites, including an unrelated site called "Lattice" at lattice.kynguyen.cc, none on lattice-sample.example. I did not treat that as a match. The sample host also does not resolve (a request to the post URL returned nothing).

Status: indexing NOT VERIFIED, and canonical tag, RSS and sitemap on the original NOT VERIFIED (page unreachable). Every date below is therefore conditional on a human confirming indexing in Search Console URL inspection for https://lattice-sample.example/blog/postgres-zero-downtime-migrations.

Pre-condition: the post has stale lines that must be fixed on the ORIGINAL before any copy exists, so copies do not spread them: "Postgres 14 is the newest version" (line 7; Postgres Weekly #678 of Dec 16, 2026 reports Postgres 19 released in November, https://postgresweekly.com/issues/678?layout=bare), "The --safe flag is on by default" next to an example that passes --safe (line 15), "Lattice is the fastest migration tool available" (line 15, no evidence), and "Updated: never" (line 5).

## 2. Platform table

| Platform | Policy or help URL opened | Canonical support and how | Key policy line | Decision |
|---|---|---|---|---|
| DEV | https://dev.to/p/editor_guide , https://dev.to/terms | Yes. Front matter field `canonical_url`: "link for the canonical version of the content". Tags: "max of four". | Terms section 11: "Users must make a good-faith effort to share content that is on-topic, of high-quality, and is not designed primarily for the purposes of promotion or creating backlinks." and "Posts must contain substantial content - they may not merely reference an external link that contains the full post." | PUBLISH a shorter, rewritten version with `canonical_url` set and a link back. Not a teaser, because of the substantial-content rule. |
| Hashnode | https://townhall.hashnode.com/increase-your-custom-blog-traffic-by-republishing-on-hashnode , https://hashnode.com/blog/hashnode-cli | Yes. Hashnode's own blog: "before publishing the article, you set the canonical URL" (the original-URL option); CLI flag `--original-article-url`; RSS importer "also sets the canonical URL". | The CLI needs Node 20 and "a publication on Hashnode Pro". No promotion policy found on the pages opened: policy NOT VERIFIED. docs.hashnode.com and support.hashnode.com could not be reached from here. | PUBLISH in full, canonical set via the original-URL option in the editor. Re-check Hashnode's current rules page before publishing. |
| Medium | https://help.medium.com/hc/en-us/articles/360033930293-Set-a-canonical-link , https://help.medium.com/hc/en-us/articles/360051846853-Can-I-republish-content-from-my-own-blog , https://help.medium.com/hc/en-us/articles/217991468-About-SEO-and-Medium | Yes. Story settings: three dots, More settings, Advanced Settings, "This story was originally published elsewhere", then "Save canonical link". "Only the story's author can set a canonical link." The import tool adds the source as canonical automatically. | Republishing your own blog is allowed "as long as you have the rights to do so". Medium limits what search engines can index and says it "can take days to weeks to hit the thresholds required to be indexed". | SKIP in wave 1. Low expected search value and an unverifiable indexing outcome. Revisit at the 30-day check. |

Canonical is a signal, not a command. Google (https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls) calls rel="canonical" "a strong signal that the specified URL should become canonical" and says none of the methods are required. For Hashnode, its own blog says that once the original URL is added, "search engines know that the original article is on your blog".

## 3. Adaptation drafts

### DEV (shorter rewrite)

```
---
title: Adding an index to a live Postgres table without blocking writes
published: false
description: A short guide: why a plain CREATE INDEX blocks writes, and the three-command flow to do it safely.
tags: postgres, database, devops, opensource
canonical_url: https://lattice-sample.example/blog/postgres-zero-downtime-migrations
ai_disclosure_level: <set honestly: no_ai, some_ai or fully_autonomous>
---

Originally published on the Lattice blog: https://lattice-sample.example/blog/postgres-zero-downtime-migrations
Disclosure: I work on Lattice, the open-source migration tool used below.

A plain CREATE INDEX blocks writes. On a busy table, use CREATE INDEX CONCURRENTLY instead.

Here is the flow with Lattice:

    lattice init --db postgres://localhost/app
    lattice plan add_index.sql
    lattice apply add_index.sql --safe

[Add the corrected version-support line and the verified flag behavior after the original post is fixed. Do not copy lines 7 and 15 from the current post.]

Full guide and options: https://lattice-sample.example/blog/postgres-zero-downtime-migrations
```

Tags are limited to four per the editor guide. Check that each tag exists on DEV. `published: false` keeps it a draft.

### Hashnode (full republish)

Title: same as the original. Set the original-URL (canonical) field to https://lattice-sample.example/blog/postgres-zero-downtime-migrations in article settings before publishing. Opening note:

> Originally published at https://lattice-sample.example/blog/postgres-zero-downtime-migrations. I work on Lattice, the open-source migration tool used in this post.

Body: the corrected original, code blocks unchanged, links absolute. The sample post has no site-only widgets; if the live page has any (newsletter box, banners), remove them.

### Medium

No draft in wave 1.

## 4. Verification steps (all "not run": nothing was published)

| Platform | How to verify after publishing |
|---|---|
| DEV | Open the live DEV post, view page source, search for `canonical`, confirm it points at the lattice-sample.example URL. Confirm the front matter shows `canonical_url`. |
| Hashnode | Open the published post, view page source, search for `canonical`, confirm the original URL. If it shows the Hashnode URL, edit the post and set the original URL again. |
| Medium (if used later) | Per Medium's help: after publishing, "right click on the page and choose View page source. Search for canonical, and the first result will show the link you imported from." |
| Original | Confirm a self-referential `rel="canonical"` in the head of the original (Google recommends this). NOT VERIFIED here: page unreachable. |

## 5. Timing

| Step | Condition | Earliest date |
|---|---|---|
| 0. Fix stale lines on the original, republish with a new Updated date | Human | D0 |
| 1. Confirm the original is indexed (Search Console URL inspection) | Gate: do not continue until it passes | D0 plus the days indexing takes (unknown; check, do not assume) |
| 2. DEV version live as a draft, then published | After the gate | gate day + 1 |
| 3. Hashnode full republish | After DEV, staggered | gate day + 4 |
| 4. Medium | Skipped in wave 1 | revisit D+30 |

The original always goes first. No copy before the gate.

## 6. Log template

| Platform | Copy URL | Date published | Canonical field set | Source shows canonical (verified by, date) | Query position check |
|---|---|---|---|---|---|
| | | | | | |

## 7. 30-day check

Baseline (based on sample data): the original ranks at average position 6.8 for "postgres zero downtime migration" with 410 clicks in the last 90 days (search-console-export.csv). At D+30 after the last copy:

1. Search the target query in a private window and in Search Console (query report for the original).
2. If a copy ranks above the original, ACTION: (a) view source on the copy and confirm canonical points at the original; fix if not; (b) if correct, shorten the copy to the code and a link back and update its intro; (c) if it still outranks the original after another 30 days, unpublish the copy.
3. If the original's position has not dropped versus baseline, keep the copies and decide on Medium.

## 8. Not verified in this run

Indexing of the original, canonical tag and RSS on the original, Hashnode's promotion policy, whether the DEV tags exist, and every post-publish canonical.
