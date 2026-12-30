# Example run: Domain List

A recorded run of `/ai-search-domain-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Roll the cited pages up into domains. Which sites do the AI engines lean on for our category, how could we get on them, and which five do we start with?

## The result

# Domain List: Lattice, 2026-12-29

Role: The Claude AI Search Lead. Brand: Lattice (FICTIONAL), owned domain `lattice-sample.example` (brief). Chained from an earlier sample run (4 prompts; 9 real sample-log URLs, all on fictional .example domains and unopenable; 40 proxy URLs from web search, all read). Real counts come from `answers-log.md` (FICTIONAL, captured 2026-12-14), so they are "based on sample data".

Method note (data origin): real-citation rows are ranked first; proxy rows (web search results for the same prompts, 2026-12-29) are ranked after them and are **proxy: search results, not AI citations**, so none is called influential. Merging: subdomains merged (documentation.red-gate.com into red-gate.com); the two subreddits kept separate; `db-migrate.readthedocs.io` kept as its own site; github.com kept as one domain with repos in Notes. Brand-presence searches used a synthesized hosted web search because other search providers were rate-limited, so every "no" is weak evidence.

## Ranked domains (top 15 opened or labelled not opened)
| Rank | Domain | Prompts | Engines | Type | Access route | Policy or contact URL | Brand present | Notes |
|---|---|---|---|---|---|---|---|---|
| 1 | lattice-sample.example | 2 (P1, P3) | 2 (ChatGPT, Perplexity) | vendor (own domain), from URL (real) | Owned | not opened (ENOTFOUND) | yes (cited in the log; site not opened) | Brand's own domain; pages blog/auto-rollback and docs/shadow-run. Not a target. |
| 2 | flyway-docs.example | 2 (P1, P3) | 1 (ChatGPT) | vendor docs (competitor Flyway), from URL (real) | Not accessible (not opened: `getaddrinfo ENOTFOUND`, fictional domain) | not opened | unknown (not opened) | Cited by ChatGPT on 2 prompts. Competitor docs; route would be Not accessible even if opened, but that is not verified. |
| 3 | devtoolsweekly.example | 1 (P1) | 2 (ChatGPT, Perplexity) | comparison or listicle, from URL (real) | Not accessible (not opened: `getaddrinfo ENOTFOUND`, fictional domain) | not opened | unknown (not opened) | Highest-influence third-party domain in the log (two engines). Open next. |
| 4 | stackcompare.example | 1 (P2) | 2 (ChatGPT, Perplexity) | comparison or listicle, from URL (real) | Not accessible (not opened: `getaddrinfo ENOTFOUND`, fictional domain) | not opened | unknown (not opened); Perplexity named Lattice as an alternative with no link | Two engines. Open next. |
| 5 | atlas-docs.example | 1 (P3) | 1 (Perplexity) | vendor docs (competitor Atlas), from URL (real) | Not accessible (not opened: `getaddrinfo ENOTFOUND`, fictional domain) | not opened | unknown (not opened) | Competitor docs. |
| 6 | reddit.example/r/devops | 1 (P1) | 1 (Perplexity) | community thread, from URL (real) | Not accessible (not opened: `getaddrinfo ENOTFOUND`, fictional domain) | not opened | unknown (not opened); the answer citing it named Lattice | Sub-section kept separate. Subreddit rules unknown; open before any participation. |
| 7 | reddit.example/r/golang | 1 (P2) | 1 (Perplexity) | community thread, from URL (real) | Not accessible (not opened: `getaddrinfo ENOTFOUND`, fictional domain) | not opened | unknown (not opened); the answer citing it named Lattice as an alternative | Sub-section kept separate. Subreddit rules unknown. |
| 8 | github.com | 2 (P1, P3) | proxy: 1 | repository host (proxy) | Owned (our repo and README); outside repos are other people's projects | https://github.com/ (opened; links to GitHub terms, partners and community discussions) | no (weak evidence: synthesized web search for site:github.com; it surfaced unrelated projects also named Lattice) | 6 proxy URLs: pgmp, safe-migrate, pg-migration-guard, mig, pg-migration-lint (P1), nhost RECOVERY.md (P3). Name collision risk with other 'Lattice' projects (search results only, not opened). |
| 9 | atlasgo.io | 2 (P2, P3) | proxy: 1 | vendor (competitor Atlas): guides and docs (proxy) | Not accessible (competitor-owned marketing and docs pages, no submission route seen) | https://atlasgo.io/ (opened) | no (weak evidence) | 5 proxy URLs; 3 are vendor comparison guides in the P2 top 10. These pages carry a stated disclosure that Atlas wrote them. |
| 10 | red-gate.com | 2 (P3, P4) | proxy: 1 | vendor (competitor Flyway): docs, blog, hub (proxy) | Not accessible (competitor-owned; hub has community programs but no pitch route for rivals seen) | https://www.red-gate.com/hub/community/ (opened), https://www.red-gate.com/our-company/contact-us/ (link seen on homepage, not opened) | no (weak evidence; search returned unrelated R 'lattice' articles) | 4 proxy URLs on documentation.red-gate.com and www.red-gate.com (subdomains merged). |
| 11 | neon.com | 2 (P1, P3) | proxy: 1 | vendor (Postgres host): guides and FAQs (proxy) | Listing or submission form (community guides by pull request) | https://neon.com/docs/community/contribution-guide (opened, last updated Dec 8, 2026) and https://neon.com/docs/community/community-intro (opened) | no (weak evidence) | Community guides must be about Neon or Postgres. A Lattice guide only qualifies if Lattice runs against a Neon database, which the brief does not state; test before pitching. |
| 12 | scrydata.com | 1 (P4) | proxy: 1 | vendor (Postgres migration testing) (proxy) | Partnership (only a contact email is published; no submission policy found) | https://www.scrydata.com/ (opened; mailto link only) | no (weak evidence) | 2 proxy URLs, both on shadow or migration testing. Not a competitor listing; adjacent product. |
| 13 | andrew.ooo | 1 (P2) | proxy: 1 | publisher (independent blog, agent-written under human supervision) (proxy) | Owned (influence by keeping our own docs, pricing and changelog clear and dated; no pitch route) | https://andrew.ooo/editorial-policy/ (opened) and https://andrew.ooo/about/ (opened) | no (weak evidence) | Policy says facts come from vendor docs and it carries no sponsored or paid placements; the only contact is corrections by email. Do not pitch. |
| 14 | db-migrate.readthedocs.io | 1 (P3) | proxy: 1 | reference (docs for another migration tool) (proxy) | Not accessible (project docs; contributions are code pull requests to db-migrate) | https://db-migrate.readthedocs.io/en/stable/Developers/contributing/ (opened) | no (weak evidence) | Low relevance: Node tool, no competitor named. |
| 15 | stitchdb.com | 1 (P1) | proxy: 1 | vendor blog (hosted Postgres) (proxy) | Not accessible (no submission or contributor route found) | https://stitchdb.com/contact (opened; legal contact details only) | no (weak evidence) | Comparison page lists Flyway, Liquibase, Atlas, Alembic, not Lattice. |

## Ranks 16 to 25 (proxy only, routes provisional, brand presence not searched)
| Rank | Domain | Prompts | Type | Access route | Policy or contact URL |
|---|---|---|---|---|---|
| 16 | varcore.dev | 1 (P2) | independent blog (proxy) | Editorial pitch (opened: article suggestions accepted by email; sponsored content is labelled, so pitch editorially) | https://varcore.dev/contact/, https://varcore.dev/editorial-guidelines/ |
| 17 | badilhost.com | 1 (P2) | comparison (cost) (proxy) | Editorial pitch (provisional, policy not opened) | n/a |
| 18 | techtalks.community | 1 (P1) | comparison or listicle (proxy) | Editorial pitch (provisional, policy not opened) | n/a |
| 19 | gregale.dev | 1 (P3) | vendor docs (a deploy tool) (proxy) | Not accessible (provisional, policy not opened) | n/a |
| 20 | butlermindhub.com | 1 (P2) | comparison or listicle (proxy) | Editorial pitch (provisional, policy not opened) | n/a |
| 21 | bigiron.cc | 1 (P2) | comparison or listicle (proxy) | Editorial pitch (provisional, policy not opened) | n/a |
| 22 | dylansummerville.com | 1 (P4) | independent blog, different topic (shadow writes) (proxy) | Not accessible (provisional; topic mismatch) | n/a |
| 23 | migrax.org | 1 (P3) | vendor docs (another tool) (proxy) | Not accessible (provisional, policy not opened) | n/a |
| 24 | prisma.io | 1 (P4) | vendor docs (ORM) (proxy) | Not accessible (provisional, policy not opened) | n/a |
| 25 | revisit.tech | 1 (P2) | independent blog (proxy) | Editorial pitch (provisional, policy not opened) | n/a |

Ranking rule used: real citations by prompts, engines, URLs; then proxy domains by prompts, URLs, best search position, newest visible date, then alphabetical. Other proxy domains not listed (8 more, such as dev.to, pgfence.com, armordb.org) fall below rank 25. dev.to (opened homepage and https://dev.to/code-of-conduct) would be Community participation, but its posting and promotion rules were not read.

## First wave of five (all proxy candidates, influence unconfirmed)
No real-citation domain has a verified access route, because none could be opened. So the five below were chosen from opened proxy domains and none of them is shown to influence AI answers.
1. **neon.com**, Listing or submission form. Two proxy prompts (P1, P3). Route is documented (pull request to the community guides, https://neon.com/docs/community/contribution-guide). Only worth it if a true Lattice-on-Neon guide can be written; test the combination first.
2. **github.com**, Owned. Two proxy prompts, six repo pages that overlap Lattice's lock-risk and rollback pitch. Action: make the Lattice README's first paragraph answer "how do I run a Postgres schema migration safely", with repo topics. No outreach needed. Check the name collision with other projects called Lattice.
3. **varcore.dev**, Editorial pitch. A comparison article was in the P2 top 10, and the contact page says it reads topic suggestions (https://varcore.dev/contact/). Send one specific, factual, disclosed suggestion; do not buy a sponsored slot as a way to get editorial coverage (its guidelines label sponsored content).
4. **scrydata.com**, Partnership. Two pages on shadow database testing sit at search positions 1 and 2 for P4, which is the topic of Lattice's shadow run. Only a contact email exists, so the first message is an introduction with disclosure and no request for a mention.
5. **andrew.ooo**, Owned. P2 position 1 and the newest page (Published December 28, 2026). Its editorial policy says it sources facts from vendor docs and takes no paid or sponsored placements, so the action is to keep Lattice's docs, pricing and changelog dated and explicit. Do not pitch.

## Open next (high influence in the log, access unverified)
devtoolsweekly.example (2 engines, P1), stackcompare.example (2 engines, P2), flyway-docs.example (P1, P3), reddit.example/r/devops and r/golang (read each subreddit's rules, then follow the Rules Check skill). These could not be opened here; open them with real domains before deciding routes. Do not contact any of them on the strength of this run.

## Excluded on purpose
atlasgo.io and red-gate.com: competitor-owned, no submission route seen. stitchdb.com: no route found. db-migrate.readthedocs.io: only code contributions to db-migrate.
