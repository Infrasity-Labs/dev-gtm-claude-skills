# Example run: Niche Map

A recorded run of `/creators-niche-map` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Before we pick creators for the Lattice pilot, map the creator niches around migration tooling and tell us where to start.

## The result

# Niche map for Lattice (date 2026-12-29)

Based on the fictional brief (Lattice, FICTIONAL). The creators are REAL, from the channel-finder sample run, found by live search on 2026-12-29. No campaign goal was given, so the default is assumed: trials.

Scoring rule (one line): each niche gets 1 to 5 on buyer match (5 = the titles are about migrations for backend engineers), content depth (5 = long technical content), sponsor readiness (5 = sponsor evidence URL found, 1 = none found) and cost likelihood (5 = mostly small channels under about 2K views per video, 1 = large reach); total is the sum out of 20. Creator counts are what one run found on the first page of searches (estimates, not market size).

| Niche | Why buyers watch | Creators found (estimate) | View range | Sponsor activity | Scores buyer/depth/sponsor/cost = total |
|---|---|---|---|---|---|
| N1 Migration tool comparisons and tutorials | Developers choosing or learning Flyway, Liquibase, Alembic, Atlas; this is the exact buying moment | LearnITGuide, Raccoon Bytes, programmerCave, thedbadmin, JNation (5 in this run, estimated from the first page) | 2026 videos found: 58 to 1.3K views; older ones reach 36K (estimated from the first page) | none found: the descriptions of the videos read carry no sponsor line | 5/4/1/5 = 15 |
| N2 Postgres operations and internals | Engineers who run Postgres in production and want scaling, locking and upgrade news | Postgres Weekly, Postgres FM, Scaling Postgres, DBMS Digest, Born To Code, StarCode Kh (6) | video views 242 to 327 (two videos); newsletter and podcast reach not verified, Scaling Postgres self-reports over 1,000 engineers | Postgres Weekly issue 678 (2026-12-16) is labelled 'Together with' Tiger Data: https://postgresweekly.com/issues/678 | 4/5/4/3 = 16 |
| N3 Go tooling and community | Go developers who adopt single-binary CLIs; Lattice is written in Go | Go Weekly, Cup o' Go (2; the 2026 Go video search found no Go migration video) | no 2026 Go video found; older Go migration videos reach 18K (2024) and 95K (2020) | Go Weekly issue 629 (2026-12-18) lists Tiger Data and CodeAF by AgentField AI as sponsors: https://golangweekly.com/issues/629 | 4/3/4/3 = 14 |
| N4 Platform engineering | Platform leads, a named decision maker in the brief, follow platform practice and tooling | Platform Engineering channel, Virtual Elephant, Adora Nwodo, Platform Engineering Monthly, Syntasso newsletter, Tech Tutorials with Piyush (6) | video views 997 to 18K (estimated from the first page) | none found in the pages opened | 4/3/2/3 = 12 |
| N5 Backend architecture and engineering general | Backend engineers reading system design and database design; broad reach, loose topic match | ByteByteGo, BackendBytes, Software Engineering Radio (3) | not verified (newsletters and podcast) | ByteByteGo archive shows a post marked '(Sponsored)' and a 'Sponsoring ByteByteGo' link: https://blog.bytebytego.com/archive | 3/4/5/1 = 13 |
| N6 Vendor and peer dev-tool channels | Developers using adjacent tools (pgroll, Prisma, Liquibase, Atlas); peers or partners, not paid creators | Xata, Convex, Prisma (3 in this run) | video views 131 to 2.1K | not applicable: these are vendors; no sponsorship pattern to evidence (none found) | 5/4/1/2 = 12 |
| N7 ORM and TypeScript ecosystem | Developers who run migrations through Prisma or Drizzle; stack differs from Go and Postgres | Codepoint, Modern Code Academy (2 plus Prisma as dual) | video views 184 to 319 | none found | 3/3/1/5 = 12 |
| N8 Python backend ecosystem (FastAPI, Django, Alembic) | Python developers learning SQLAlchemy and Alembic; large tutorial audience, many learners | Corey Schafer, Uplatz (2 here); BugBytes was checked in the audience-check test and has no recent migration video | video views 1.1K to 30K (2026 videos) | none found: the BugBytes descriptions promote the creator's own Udemy course, Corey Schafer's links to Patreon | 3/4/1/4 = 12 |

## Example URLs opened per niche (three each)
- N1 Migration tool comparisons and tutorials: https://www.youtube.com/watch?v=sR2inxAhJhY; https://www.youtube.com/watch?v=hWeClrQoi5c; https://www.youtube.com/watch?v=KjPlcXkk7xY
- N2 Postgres operations and internals: https://postgres.fm/episodes/cliffs-and-walls; https://www.scalingpostgres.com/episodes/410-postgres-traffic-cop/; https://postgresweekly.com/issues/678
- N3 Go tooling and community: https://golangweekly.com/issues/629; https://www.cupogo.dev/episodes/go-contributions-in-the-llm-era-and-interview-with-creator-of-gomodel; https://www.youtube.com/watch?v=fA8QK69zwlw
- N4 Platform engineering: https://www.youtube.com/watch?v=zB7VGF-GhMg; https://www.youtube.com/watch?v=Xmd3WGDI-U4; https://pemonthly.com/archive
- N5 Backend architecture and engineering general: https://blog.bytebytego.com/p/the-different-database-shapes-and; https://se-radio.net/2026/10/se-radio-741-sahil-walia-on-schema-changes-and-data-migrations/; https://backendbytes.com/
- N6 Vendor and peer dev-tool channels: https://www.youtube.com/watch?v=Gd0xX2_caPI; https://www.youtube.com/watch?v=wGu44rOIa4U; https://www.youtube.com/watch?v=SBSS2R_W2tU
- N7 ORM and TypeScript ecosystem: https://www.youtube.com/watch?v=lWwLcCQG8Ns; https://www.youtube.com/watch?v=PxNb8KCZnks; https://www.youtube.com/watch?v=wGu44rOIa4U
- N8 Python backend ecosystem (FastAPI, Django, Alembic): https://www.youtube.com/watch?v=e8NnDz8uT7o; https://www.youtube.com/watch?v=qtalBxlXh_0; https://www.youtube.com/watch?v=i9RX03zFDHU

## Known creators assigned to one niche (dual fits flagged)
- N1: LearnITGuide Tutorials, Raccoon Bytes, programmerCave, thedbadmin (dual N2), JNation (conference channel)
- N2: Postgres Weekly, Postgres FM, Scaling Postgres, DBMS Digest, Born To Code, StarCode Kh
- N3: Go Weekly, Cup o' Go
- N4: Platform Engineering (channel), Virtual Elephant, Adora Nwodo, Platform Engineering Monthly, Syntasso newsletter, Tech Tutorials with Piyush
- N5: ByteByteGo, BackendBytes, Software Engineering Radio (dual N1, episode 741 on schema changes)
- N6: Xata (dual N2, pgroll for Postgres), Convex, Prisma (dual N7)
- N7: Codepoint (dual N1), Modern Code Academy
- N8: Corey Schafer (dual N1, Alembic), Uplatz (dual N1, Alembic)
All 29 creators from the long list appear above.

## Decision
- Lead niche: N2 Postgres operations and internals (16 of 20, the highest). Reason: the brief names PostgreSQL first, and this niche is the only one with both sponsor evidence (Postgres Weekly 678) and depth. Goal is trials, so readers of weekly Postgres sources are actively tooling up.
- Test niche: N1 Migration tool comparisons and tutorials (15 of 20). Reason: closest buyer match and the cheapest likely cost, but no sponsor evidence was found, so test it with one or two small paid videos before committing more.
- Skip for now: N7 ORM and TypeScript ecosystem (12 of 20, with N6 and N8). Reason: the brief positions Lattice as a Go binary for PostgreSQL and MySQL, not for Prisma or Drizzle schema workflows, and no sponsor evidence was found. N6 is peer outreach, not paid, so treat it separately.

## Five creators to vet first (lead niche N2)
1. Scaling Postgres (episode 410 links a 2026 schema migrations survey)
2. Postgres FM (weekly, latest episode 2026-12-18)
3. Postgres Weekly (issue 678, sponsor slots exist per the issue)
4. DBMS Digest (week of 2026-12-21 covers migration tooling news)
5. Born To Code (zero-downtime Postgres video, 2026-04-29, small view counts suggest a lower price, which is an assumption and not verified)

Not verified: any price, any sponsor rate, newsletter subscriber counts; all view ranges are from the pages listed.

## URLs opened
- https://backendbytes.com/
- https://blog.bytebytego.com/archive
- https://blog.bytebytego.com/p/the-different-database-shapes-and
- https://changelog.com/gotime/214
- https://danolivo.github.io/dbms-digest/digests/2026-12-21.html
- https://golangweekly.com/issues/629
- https://pemonthly.com/
- https://pemonthly.com/archive
- https://postgres.fm/
- https://postgres.fm/episodes/cliffs-and-walls
- https://postgresweekly.com/issues/678
- https://se-radio.net/2026/10/se-radio-741-sahil-walia-on-schema-changes-and-data-migrations/
- https://www.bugbytes.io/
- https://www.cupogo.dev/episodes/go-contributions-in-the-llm-era-and-interview-with-creator-of-gomodel
- https://www.scalingpostgres.com/about/
- https://www.scalingpostgres.com/episodes/410-postgres-traffic-cop/
- https://www.syntasso.io/newsletter
- https://www.youtube.com/watch?v=0CYkrGIJkpw
- https://www.youtube.com/watch?v=Gd0xX2_caPI
- https://www.youtube.com/watch?v=KjPlcXkk7xY
- https://www.youtube.com/watch?v=PxNb8KCZnks
- https://www.youtube.com/watch?v=SBSS2R_W2tU
- https://www.youtube.com/watch?v=Xmd3WGDI-U4
- https://www.youtube.com/watch?v=e8NnDz8uT7o
- https://www.youtube.com/watch?v=fA8QK69zwlw
- https://www.youtube.com/watch?v=gg7AX1iRnmg
- https://www.youtube.com/watch?v=hWeClrQoi5c
- https://www.youtube.com/watch?v=i9RX03zFDHU
- https://www.youtube.com/watch?v=lWwLcCQG8Ns
- https://www.youtube.com/watch?v=nXIgTQuhydA
- https://www.youtube.com/watch?v=qtalBxlXh_0
- https://www.youtube.com/watch?v=s6ylH4wxk20
- https://www.youtube.com/watch?v=sR2inxAhJhY
- https://www.youtube.com/watch?v=wGu44rOIa4U
- https://www.youtube.com/watch?v=zB7VGF-GhMg
- https://www.youtube.com/watch?v=zG1wLenvc2M
