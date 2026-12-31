# Example run: Press List

A recorded run of `/launch-press-list` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> We launch Lattice 1.0 with the new shadow run feature in about six weeks (sample launch date 2027-03-10). We are three people and have no PR agency. Who should we pitch? Build a press list, and go beyond the usual tech press: newsletters, practitioner blogs, podcasts. I need evidence of what each person wrote recently.

## The result

# Press list: Lattice 1.0 "shadow run" (2026-12-29)

Based on sample data for the product (Lattice is fictional). Every outside-world fact below comes from a page opened in this run; the URL is given. Agency outlets: none supplied, so agency overlap was **not checked** (every row says so). Scope: English-language, global (assumed, none given). Nothing was sent and no login was used.

## Search log

Queries run (web search), each followed by opening the result pages listed under Sources:
1. "database schema migrations newsletter engineering weekly Postgres" -> Postgres Weekly, Ardent Performance Computing survey, devopshacks.dev, Datadog, Supabase pages.
2. "Atlas schema migration tool Ariga review blog 2026" -> atlasgo.io, revisit.tech, encore.dev, other comparison pages.
3. "podcast database migrations platform engineering guest episode 2026" -> Changelog #684 (via Ship It index), SE Radio 741 via podcast index.
4. "Postgres.FM episode schema changes migrations zero downtime" -> postgres.fm (the zero-downtime episode is from 2023, too old, so only context).
5. "Hacker News schema migrations Postgres lock risk 2026 blog post" -> seanlobjoit.com (25 May 2026), hackernoon.com (5 Dec 2026), appcoding.com (5 Oct 2026).
6. "InfoQ news database schema migration tool open source release 2026" and "Flyway OR Liquibase new release 2026 ..." -> no InfoQ or New Stack piece about a migration tool found (the search tool returned synthesized answers, so only pages I fetched myself are used as evidence).

Direct page opens: cooperpress.com (contact, advertise), postgresweekly.com issue 678, golangweekly.com issue 629, console.dev (home, about, selection criteria, advertise), changelog.com (684, contact, guest guide, news submit), postgres.fm (home, Cliffs and Walls), scalingpostgres.com, sreweekly.com (home, about), pragmaticengineer contact page, hakibenita.com, ardentperf.com, seanlobjoit.com, kousigan.com, revisit.tech, devopshacks.dev, hackernoon.com, se-radio.net (home, search), thenewstack.io (search page, article page), infoq.com write page, planet.postgresql.org and its policy, dbweekly.com, gotime.fm, dataengineeringweekly.com, hackernewsletter.com, devopsish.com, atlasgo.io, bytebase.com, encore.dev.

Blocked or unreadable: se-radio.net/contact and /team (HTTP 403 Cloudflare), thenewstack.io contributions and contact pages (403 on direct fetch; the reader view returned only site chrome), podcastrex.com (403). These are marked "not verified" below. Reddit search (old.reddit.com and www.reddit.com search.json for r/PostgreSQL) returned a login or block page (403 or a "Welcome to Reddit" shell), so no Reddit-sourced candidate is listed: Reddit not verified.

## Ranked table

Score = fit + reach + openness, each 0 to 2 (fit: covered similar news in the last 12 months; reach: to backend and platform engineers; openness: stated or visible willingness to hear from outsiders). Audience size is quoted only when the outlet states it.

### Tier 1 (9 names; total >= 3, fit >= 1, date, route and rules verified)

| # | Name / outlet | Type | Evidence (URL, date) | What they covered | Contact route | Rules read | Score F/R/O | Angle (from what they wrote) | Agency overlap |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Peter Cooper, Go Weekly (Cooperpress) | newsletter | https://golangweekly.com/issues/629 , 18 Dec 2026 | Final issue of 2026 looks back at "the top Go tools of 2026 and the biggest tools and launches"; also a story on AI SDKs adding 75 MB to a Go binary | editor@cooperpress.com (https://cooperpress.com/contact , "Editorial") | Contact page says email the team; no pitch rules stated. Cooperpress says its newsletters reach over 450,000 developers in total (https://cooperpress.com/advertise ; figure is for all Cooperpress titles, not Go Weekly alone). Paid slots exist but are separate | 2/2/2 = 6 | Binary-size story: Lattice is a single Go binary (sample). Offer the measured binary size and install steps as a "tool worth a look" for the January issues (they return 8 Jan 2027) | not checked |
| 2 | Peter Cooper, Postgres Weekly (Cooperpress) | newsletter | https://postgresweekly.com/issues/678 , 16 Dec 2026 | Year-end issue on "Postgres 19's bumpy year" and best of 2026; links a Bytebase article on Postgres 19 features | editor@cooperpress.com (same page) | Same as above; returns 6 Jan 2027 | 1/2/2 = 5 | Postgres 19 was released 19 Nov 2026 (https://www.postgresql.org/about/news/postgresql-19-released-3449/). Angle: "run your migration against a shadow copy before it meets the new major version", with lock-risk output as the demo | not checked |
| 3 | Adam Stacoviak, Changelog Interviews / Changelog (Changelog Media) | podcast + news | https://changelog.com/podcast/684 , published 25 Aug 2026 | Sam Lambert (PlanetScale CEO) on agents shipping schema changes through deploy requests, rolling back a large table, and whether to open source it | https://changelog.com/contact (request an episode, submit news, editors@changelog.com) | Read https://changelog.com/news/submit : not interested in how-tos or "commercial products/services; sponsorship is your path"; submission needs a (free) sign-in, so I did not submit. Guest guide read: https://changelog.com/guest | 2/2/1 = 5 | The episode debated open-sourcing the "crown jewels". Angle: a three-person open-core team (Apache-2.0 core, hosted tier, sample facts) explaining why the safety logic is open. Pitch as an episode request, not a product announcement | not checked |
| 4 | David Mytton, Console | newsletter | https://console.dev/ , issue of 17 Dec 2026 | Weekly reviews of 2 to 3 devtools with "what we like / what we don't like" | hello@console.dev (https://console.dev/about) | Read https://console.dev/selection-criteria : favours tools whose primary user is a developer, with self-service signup and part of regular development flow. Advertising is a separate paid page (https://console.dev/advertise). Console states 30k+ subscribers on its home page | 1/2/1 = 4 | Their format forces trade-offs. Angle: be upfront that SQLite support is beta and show the self-serve first run. Fit scored 1 because no migration tool review was found (their tool search for "migration" returned Deno 2 and DNSControl, both from 2023 and 2024) | not checked |
| 5 | Nikolay and Michael, Postgres FM | podcast | https://postgres.fm/episodes/cliffs-and-walls , 18 Dec 2026 | "Hard walls vs performance cliffs", locks, invalid indexes, PG 19 REPACK (CONCURRENTLY) | Message via YouTube or social accounts, or their Google doc (https://postgres.fm/) | Home page says "Suggestions and questions are very welcome". Weekly show; no pitch rules stated | 1/2/2 = 5 | Topic suggestion, not a product pitch: "can you estimate lock risk and duration of a DDL change on a shadow copy before running it?" Their 2023 zero-downtime episode (https://postgres.fm/episodes/zero-downtime-migrations) is older than 12 months, so used only as context | not checked |
| 6 | Jeremy Schneider, Ardent Performance Computing (Planet PostgreSQL blog) | blog | https://ardentperf.com/2026/03/25/database-schema-migrations-in-2026-survey , 25 Mar 2026 | Survey of how major open source projects run schema migrations; names three tool categories (app frameworks, DB-agnostic such as Liquibase, Flyway, Sqitch, Atlas, DB-specific such as pgroll) | schneider @ ardentperf.com listed on https://ardentperf.com/about/ (the page also lists a phone number; not used) | No pitch rules; the page is consulting-oriented. Blog states "Join 78 other subscribers" | 2/1/1 = 4 | Lattice sits in his category 2 (DB-agnostic) and adds a shadow run. Ask for a read of the method, not for coverage | not checked |
| 7 | Sean Lobjoit, personal blog | blog | https://www.seanlobjoit.com/posts/2026-05-25-your-database-schema-is-not-zero-downtime , 25 May 2026 | Why a blue-green or canary deploy does not protect the schema migration; ALTER TABLE ... ADD COLUMN ... NOT NULL DEFAULT on a 50-million-row Postgres table | sean@perpetualsquared.com (https://www.seanlobjoit.com/contact , "consulting, speaking, or just to talk shop") | No pitch rules. No audience size stated | 2/0/1 = 3 | His example is exactly what a shadow run is for: replay the statement on a copy and show the lock window. Offer him the shadow run on his own example | not checked |
| 8 | Kousigan A, kousigan.com | blog | https://www.kousigan.com/blog/ai-generated-database-migrations , 17 Oct 2026 (updated 24 Dec 2026) | How to review a migration a coding agent wrote: existing rows, old code still running, Postgres locks, what rollback cannot restore | contact@kousigan.com (https://www.kousigan.com/about/ , "email works best") | About page invites email about AI, coding with it and projects "I think I would like". No audience size stated | 2/0/2 = 4 | Series "AI-Assisted Engineering". Angle: shadow run as a review step for agent-written migrations | not checked |
| 9 | Haki Benita, hakibenita.com | blog | https://hakibenita.com/ , posts dated 9 Jul 2026 and 24 Feb 2026 | Postgres performance and an incident where row locks with joins gave surprising results | me@hakibenita.com shown in obfuscated form on https://hakibenita.com/pages/about | About page: available occasionally for consultancy; no pitch rules; he also appears on postgres.fm per his page. No audience size stated | 1/1/1 = 3 | He writes up incidents in detail. Angle: a lock-risk report as a way to catch the incident class before it ships. Fit scored 1: no migration-tool post in the last 12 months was seen | not checked |

### Tier 2 (viable, but something is missing or the fit is weaker)

| # | Name / outlet | Type | Evidence (URL, date) | Contact route | Rules / gap | Score F/R/O | Agency overlap |
|---|---|---|---|---|---|---|---|
| 10 | Creston Jamison, Scaling Postgres | newsletter / video | https://scalingpostgres.com/episodes/447-dangers-of-repack-concurrently/ , date **not shown** on page (content links to a January 2027 workshop, so it is recent; exact date not verified) | https://www.rubytreesoftware.com/contact/ (linked from the site) | Site says "over a thousand engineers". Held out of tier 1 because the date is not shown | 1/1/1 = 3 | not checked |
| 11 | SRE Weekly (editor not named on the pages I read) | newsletter | https://sreweekly.com/ issue 549, 28 Dec 2026 (items on sharding and database filters) | Email the editor at "first name at this domain" per https://sreweekly.com/about-sre-weekly-2/ (name not stated on that page, so no address is given here) | Says it does not accept embargoed or pre-release content and wants submissions from humans, not agents. Use only for launch-day links | 1/1/1 = 3 | not checked |
| 12 | Manoj Shukla, revisit.tech | blog | https://revisit.tech/blog/schema-migrations-in-2026-revisit-atlas-flyway-and-liquibase-before-you-ship-another-alter , 14 Oct 2026 | Contact route **not shown** (only an authors page https://revisit.tech/authors/admin) | Compares Atlas, Flyway, Liquibase, so fit is 2; held out of tier 1 for the missing route | 2/0/0 = 2 | not checked |
| 13 | Akhil, HackerNoon | blog platform | https://hackernoon.com/our-postgresql-migration-took-14-milliseconds-in-ci-and-19-minutes-in-production , 5 Dec 2026 | Author public LinkedIn link on https://hackernoon.com/about/akhil ; no email shown | HackerNoon is a contributor platform (https://hackernoon.com/new): Lattice would write a story, not be covered | 2/1/0 = 3 | not checked |
| 14 | DevOpsHacks | blog | https://devopshacks.dev/library/run-schema-migrations-in-ci-cd , search tool said 5 days old; **date not shown** on the page text I read | Contact form https://devopshacks.dev/contact | Site invites ideas for posts; no author name shown | 2/0/1 = 3 | not checked |
| 15 | Robert Blumen (host), SE Radio | podcast | https://se-radio.net/?s=schema (search page, episode 741 "Sahil Walia on Schema Changes and Data Migrations", 7 Oct 2026, host Robert Blumen) | **not verified**: contact and team pages returned HTTP 403 | Guest-proposal rules not read | 2/2/0 = 4 | not checked |
| 16 | Cynthia Dunlop, The New Stack | news | https://thenewstack.io/tiket-postgres-scylladb-migration/ , 15 Dec 2026 (a database replacement story, adjacent to schema migrations) | **not verified**: contributions and contact pages returned 403 | Site shows a "Contributions" page; rules not read | 1/2/0 = 3 | not checked |
| 17 | Hacker Newsletter | newsletter | https://hackernewsletter.com/ ("links are curated by hand from the popular Hacker News site") | No pitch route on the page; reached only indirectly via a Hacker News post | No recent migration item seen | 1/1/0 = 2 | not checked |
| 18 | Planet PostgreSQL | aggregator | https://www.postgresql.org/about/policies/planet-postgresql/ , policy updated 2 Oct 2025 | Submit a blog from a community account in the author's name | Not press: only for Postgres-specific posts on our own blog | 1/2/1 = 4 (as a syndication channel only) | not checked |

## Do-not-pitch list

| Outlet | Reason | Page that shows it |
|---|---|---|
| DB Weekly (Cooperpress) | No longer published (archive only) | https://dbweekly.com/ |
| Go Time podcast (Changelog) | "Not currently in production" (archive only). Its /contact path on gotime.fm returned an unrelated spam page when fetched, so do not use it | https://gotime.fm/ |
| App Coding | Runs a "Sponsored Post" model, author not named, contact address hidden behind an email-protection script | https://appcoding.com/contact/ |
| Atlas blog (Ariga) | Competitor-owned | https://atlasgo.io/blog/2026/11/17/atlas-v1-4 |
| Bytebase blog | Competitor-owned vendor content | https://www.bytebase.com/blog/top-open-source-postgres-migration-tools/ |
| Encore articles | Vendor content marketing (author Ivan Cernja, 2 Nov 2026) | https://encore.dev/articles/database-migration-tools |
| The Pragmatic Engineer (Gergely Orosz) | Contact page accepts "industry news or observations" but no migration or database piece was found in this run, so there is no evidence of fit | https://blog.pragmaticengineer.com/contact/ |
| Data Engineering Weekly | Warehouse and data-pipeline focus; no schema-migration piece verified | https://dataengineeringweekly.com/ |
| DevOps'ish (Chris Short) | Latest issues (27 Dec 2026) cover Kubernetes and security; no related piece found | https://www.devopsish.com/ |
| InfoQ | Write-for page opened, but no migration-tool news item was found in this run | https://www.infoq.com/write-for-infoq/ |

## Tracker (for Pitch Emails)

| # | Target | Tier | Route used | Pitch type | Status | Date contacted | Follow-up due | Outcome | Notes |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Go Weekly | 1 | editor@cooperpress.com | news link | not started | | | | send after 1.0 is public; they return 8 Jan 2027 |
| 2 | Postgres Weekly | 1 | editor@cooperpress.com | news link | not started | | | | they return 6 Jan 2027 |
| 3 | Changelog | 1 | contact page, episode request | guest request | not started | | | | no commercial-product framing |
| 4 | Console | 1 | hello@console.dev | tool review request | not started | | | | state SQLite is beta |
| 5 | Postgres FM | 1 | social message / Google doc | topic suggestion | not started | | | | suggestion, not product pitch |
| 6 | Jeremy Schneider | 1 | schneider @ ardentperf.com | feedback request | not started | | | | no phone use |
| 7 | Sean Lobjoit | 1 | sean@perpetualsquared.com | briefing offer | not started | | | | |
| 8 | Kousigan A | 1 | contact@kousigan.com | briefing offer | not started | | | | |
| 9 | Haki Benita | 1 | me@hakibenita.com (as shown on his about page) | briefing offer | not started | | | | confirm the address spelling on the page |
| 10 to 18 | Tier 2 list | 2 | see table | varies | not started | | | | resolve "not shown" and "not verified" items first |

## What was not verified

- Audience sizes other than those quoted above.
- SE Radio and The New Stack rules and contact routes (blocked pages).
- Exact date of Scaling Postgres 447 and the DevOpsHacks post.
- Whether any listed person has covered a migration tool launch specifically; fit scores say how close the piece is, not that they cover launches.
