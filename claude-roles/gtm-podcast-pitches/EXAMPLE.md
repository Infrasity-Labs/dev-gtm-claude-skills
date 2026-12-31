# Example run: Podcast Pitches

A recorded run of `/gtm-podcast-pitches` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Get us on podcasts. Find shows that reach heads of platform and backend engineers and draft pitches I can send. I do not want to pitch the product, I want to tell stories that are useful. Remote audio only, English, I am fine with video if needed.

## The result

# Podcast pitches (2026-12-29)

Lattice and Maya Ortiz are FICTIONAL (from `product-brief.md`). Show facts come from pages opened on 2026-12-29. Nothing was sent. I read show notes for episodes; I did not listen to audio. Open Source Startup Podcast (ossstartup.com) and The Backend Engineering Show could not be loaded and are not in the table (not verified).

## 1. Three angles (about the listener's problem, not the product)

**Angle A: The lock risk a code review cannot see.** Premise: reviewers read SQL, but the risk in a migration is how long it holds a lock, which the SQL does not show. Talking points (backed by the sample discovery call with a platform lead at a 140 engineer company, not named):
1. An index build held a lock for eleven minutes and degraded checkout; four engineers and the lead rolled it back by hand.
2. After the incident they added a checklist; "people skip it". About 30 migrations a month, two or three are scary, reviewed by gut feel.
3. What a shadow copy can show and what it cannot: the customer could not share production data, so durations are estimates.

**Angle B: A free core and a paid cloud at three people.** Premise: what it is like to run an Apache-2.0 migration tool with a hosted paid version. Talking points (from the brief):
1. The core is free; Lattice Cloud is 40 USD per seat per month; pilots are a flat 600 USD for three months, which a platform lead said they can approve on a team card.
2. The funnel: 5,200 docs visits, 310 signups, 42 activated, 6 paying teams in a month (sample numbers).
3. 1,900 GitHub stars and 11 design partners do not equal revenue: what we learned about the gap.

**Angle C: Our quickstart took 25 minutes.** Premise: a postmortem on time to first success. Talking points (from the brief):
1. Users report about 25 minutes from install to first successful run for a four step quickstart.
2. How to time your own onboarding on a clean machine and what to cut first (to be filled after the founder runs the timing; no results are claimed here).
3. Why 1.0 is being scheduled six weeks out with the quickstart on the list.

## 2. Show table (14 shows, all pages opened)

| Show | URL | Audience (as stated) | Frequency | Last episode | Guest format | Pitch route | Fit (1-5) | Decision |
|---|---|---|---|---|---|---|---|---|
| Postgres FM | https://postgres.fm/ | PostgreSQL users and DBAs (show page: weekly podcast about all things PostgreSQL) | weekly | 2026-12-18 ("Cliffs and Walls") | hosts' discussion, some guests | Suggestions welcome via YouTube, social accounts or a Google doc named on the home page (no formal guest form) | 5 | Top 8 (#1) |
| Kubernetes Bytes | https://www.kubernetesbytes.com/contact | Kubernetes, cloud native and platform engineering practitioners (contact page) | every 1 to 5 weeks (Oct 26, Nov 9, Dec 13, Dec 23 listed) | 2026-12-23 | guest conversation about 45 minutes, audio and video | Guest pitch form or kubernetesbytes@gmail.com: speaker, technical topic, link to a talk, project or write-up | 4 | Top 8 (#2) |
| DevOps Paradox | https://devopsparadox.com/ | DevOps engineers, SREs, platform engineers, engineering leaders (contact page) | weekly | 2026-12-23 (#382) | two hosts, guests occasionally | Email Darin with topic, background and links (https://devopsparadox.com/contact/) | 4 | Top 8 (#3) |
| Adventures in DevOps | https://adventuresindevops.com/docs/guests | DevOps practitioners (guest page) | weekly (Fridays) | 2026-12-18 ("The Theory of Execution") | guest with a technical, opinionated story; no self-promotion | Guest Request form linked on site; rules page says self-promotion is cut from the episode | 4 | Top 8 (#4) |
| Data Engineering Podcast | https://www.dataengineeringpodcast.com/custompage/guest-info | data engineers (show page) | weekly per the guest page (Oct 20 and Nov 1 listed) | 2026-11-01 (E520) | host interview, founders appear | Topic proposal form, then scheduling by link (guest-info page) | 3 | Top 8 (#5), adjacent audience |
| The Business of Open Source | https://www.emilyomier.com/podcast/ | open source founders and leaders (show page) | irregular (Aug 10, Aug 18, Sep 10, Sep 16, 2026; gap before that) | 2026-09-16 | host interview | No guest policy found; contact page offers email or form. Host also sells consulting (Work with Me); not pay to play per anything I read, but not verified | 4 | Top 8 (#6) |
| The Changelog | https://changelog.com/podcast | software developers (show tagline: technical interviews, news) | several per month | 2026-12-17 (#696) | interviews with builders | Signed-in Request an episode form (listener request); no direct pitch policy found | 3 | Top 8 (#7) |
| Platform Engineering Podcast (Massdriver) | https://www.massdriver.cloud/podcast | platform engineers and leads (show page) | irregular (Jul 15, Dec 11, Dec 22 2026) | 2026-12-22 (ep 54) | vendor hosted; guests are mostly founders and leaders | No guest policy found; generic Contact Us page | 3 | Top 8 (#8) |
| Talking Postgres | https://talkingpostgres.com/ | Postgres developers (show page, Microsoft hosted) | roughly monthly (Aug 14, Sep 18, Oct 16, Nov 6, Dec 11) | 2026-12-11 (ep 46) | guests are Postgres contributors | No guest route found on the page (only a Bluesky account link) | 3 | Not in top 8: no pitch route |
| Code Story | https://codestory.co/guest-intake/ | startup CTOs and technical founders (intake page) | daily to weekly (Dec 15, 16, 17 listed) | 2026-12-17 | host interview | Apply form; page says 'Fees may apply for certain packages' | 3 | Excluded: possible pay to play |
| Software Engineering Radio | http://se-radio.net/about/content-guidelines | software engineers | weekly (Dec 2, 11, 16 listed) | 2026-12-16 | one topic per episode, hands-on guests; CEOs usually a poor fit | Topic proposal (guidelines page) | 2 | Excluded: guidelines say CEOs and executives are usually not a fit; propose a topic with a hands-on engineer later |
| Software Engineering Daily | https://softwareengineeringdaily.com/ | software engineers | about weekly or more (Dec 17, 22, 24 listed) | 2026-12-24 | interview | No guest route found on the pages opened | 2 | Excluded: no route found |
| The Developers' Bakery | https://thebakery.dev/guest | Android and mobile developers (episode titles) | about monthly | 2026-12-12 (#107) | hosts and guests | Be a guest page exists | 1 | Excluded: audience mismatch (mobile) |
| Dev Interrupted | https://devinterrupted.com/podcast/ | engineering leaders (show page) | not verified | not verified | vendor (LinearB) hosted | No guest route found | 2 | Excluded: route and dates not verified |

Checks: active means an episode in the last 6 months. Every show with a verified last-episode date had one within 6 months of 2026-12-29; The Business of Open Source is the oldest (2026-09-16). Pay to play: Code Story's guest page says fees may apply for certain packages, so it is excluded; no other show page I read mentioned guest fees, but absence on a page is not proof. Dev Interrupted dates were not verified.

## 3. Fit check (two recent episode notes per top candidate, notes read, not listened)

- Postgres FM: Dec 4 REPACK CONCURRENTLY (lock_timeout vs autovacuum, final ACCESS EXCLUSIVE swap); Dec 18 "Cliffs and Walls". Tone: technical, benchmark heavy; guests appear. The hosts accept suggestions informally.
- Kubernetes Bytes: Dec 13 developer platform and AI agents (guest a maintainer of an open source platform); Dec 23 production AI apps at Rakuten. Takes practitioner and maintainer guests.
- DevOps Paradox: ep 379 build vs buy (hosts argue); ep 381 monthly releases. Opinionated two host banter, practitioners wanted.
- Adventures in DevOps: ep 285 (SQL, data platforms, guest Eric Tschetter); ep 290 on LLMs in regulated industries (guest Allan MacGregor). Wants strong opinions; no self promotion.
- Data Engineering Podcast: E520 (founder of Tilores) and E519 (Amazon logistics data). Founder guests do appear; audience is data engineering, an adjacent fit.
- The Business of Open Source: Sep 10 Novu open source GTM; Sep 16 Adam Jacob on when to quit. Open source founders are the core guests.
- The Changelog: #696 (engineer and founder of a dev tool) and #695 (founder of Detail). Dev tool founders appear.
- Platform Engineering Podcast: ep 54 (CEO of RWX) and ep 53 (guest host Kelsey Hightower on separating CI from CD). Founders and execs appear; vendor hosted.

## 4. Ranking (audience match, guest fit, effort; top 8 chosen)

1 Postgres FM, 2 Kubernetes Bytes, 3 DevOps Paradox, 4 Adventures in DevOps, 5 Data Engineering Podcast, 6 The Business of Open Source, 7 The Changelog, 8 Platform Engineering Podcast. Talking Postgres is 9th (no route). None of the eight is pay to play on the pages read, and all had an episode in the last 4 months (Business of Open Source: 2026-09-16, the oldest).

## 5. The 8 pitches (each under 150 words, drafts, not sent)

### Pitch 1: Postgres FM
Send via: the hosts (Nikolay and Michael) through the channels the show page names
Episode referenced and opened: the 4 December 2026 episode "Postgres 19 REPACK (CONCURRENTLY): RIP pg_repack?" (https://postgres.fm/episodes/postgres-19-repack-concurrently-rip-pg_repack)
Word count: 128

```
Subject: Topic idea: the lock risk a code review cannot see

Hi Nik and Michael,

I read the notes of your 4 December episode with Kirk on REPACK (CONCURRENTLY), especially the part about the final ACCESS EXCLUSIVE swap and lock_timeout.

Angle: why lock risk in an ordinary migration is invisible in review, and what a shadow copy can and cannot show. I build Lattice, an open source (Apache-2.0) migration tool, and I recently talked with a platform lead after a lock incident.

- A real eleven minute index build lock, anonymised
- Why checklists get skipped
- Where shadow copies mislead without production data

I can do remote audio in English. I disclose that I build a migration tool; the topic stands without it.

Maya Ortiz, founder, Lattice
```

### Pitch 2: Kubernetes Bytes
Send via: the guest pitch form or kubernetesbytes@gmail.com
Episode referenced and opened: the 13 December 2026 episode "Your Developer Platform Has a Third User: AI Agents" (https://www.kubernetesbytes.com/episodes/your-developer-platform-has-a-third-user-ai-agents)
Word count: 120

```
Subject: Guest pitch: the schema change nobody on the platform team can review

Hi Bhavin and Ryan,

Your 13 December episode with Yashod Perera on developer platforms made me think about the one workflow platform teams still review by gut feel: database schema changes.

Topic: how a platform team can make migration risk visible before merge. Credibility: I am the founder of Lattice, an open source Go tool for PostgreSQL and MySQL migrations, and 11 design partner teams have shaped it.

- One lock incident and why the reviewer saw nothing
- Why checklists fail
- Running a migration on a copy first

Links: github.com/lattice-sample/lattice (fictional). I disclose that I build the tool. Remote audio, English, video fine.

Maya Ortiz
```

### Pitch 3: DevOps Paradox
Send via: Darin Pope by email (address on the contact page)
Episode referenced and opened: episode 379 "AI Changed the Build vs. Buy Math", 2 December 2026 (https://devopsparadox.com/episodes/ai-changed-the-build-vs-buy-math-379/)
Word count: 127

```
Subject: Guest idea: free core, paid cloud, three people

Hi Darin,

Episode 379 on build versus buy made me want to offer the other side: what it is like to be the vendor whose free core competes with a team's own build.

Topic: running an Apache-2.0 core with a paid cloud as a three person company. I founded Lattice, a migration tool: the core is free, the hosted version is 40 USD per seat per month, and pilots are 600 USD flat for three months.

- What we charge for and why
- What users build themselves instead
- Why pilots are a flat 600 USD, not per seat

I will say the product name once, at the end, if you ask. Remote audio, English.

Maya Ortiz
```

### Pitch 4: Adventures in DevOps
Send via: the Guest Request form linked from the site
Episode referenced and opened: episode 285 "SQL is the worst DSL, except for all the other ones", 18 September 2026 (https://adventuresindevops.com/episodes/285-dsl-are-the-worst-except-for-sql-ironies-of-ai-automation)
Word count: 123

```
Subject: Guest request: a migration checklist is not a safety system

Hi Warren and Will,

The notes for episode 285 centre on database layer on-call pain, and that is where my rant lives.

Position I can defend: a migration checklist is not a safety system, because the risk it checks is invisible in a diff. I know of a team whose checklist was skipped before an eleven minute lock on a production table.

- The incident, anonymised
- Why reviewers cannot see lock time
- What I would automate and what I would not

I read your page: no self-promotion. This is about the topic. I build an open source migration tool, which I will say once. Remote audio, English.

Maya Ortiz, founder
```

### Pitch 5: Data Engineering Podcast
Send via: the topic proposal form on the Be Our Guest page
Episode referenced and opened: episode 520 with Steven Renwick of Tilores, 1 November 2026 (https://www.dataengineeringpodcast.com/episodepage/entity-resolution-at-scale-graphs-llms-and-real-world-data-messiness)
Word count: 113

```
Subject: Topic proposal: schema changes that break the pipeline before the data does

Hi Tobias,

I enjoyed episode 520, where a founder walked through the messy realities of one data problem.

Topic: how schema migrations on operational PostgreSQL and MySQL databases lock tables and disrupt downstream pipelines, and how to preview that risk. I founded Lattice, an open source migration tool with 11 design partners.

- A lock incident and its blast radius
- Previewing lock time on a shadow copy
- What a copy cannot tell you

Honest limit: this is the operational database side of data work, so tell me if it is outside your scope. Remote audio, English.

Maya Ortiz
```

### Pitch 6: The Business of Open Source
Send via: Emily Omier via the contact page (email or form)
Episode referenced and opened: "Open Source as a GTM Strategy with Dima Grossman of Novu", 10 September 2026 (https://www.emilyomier.com/podcast/open-source-as-a-gtm-strategy-with-dima-grossman-of-novu)
Word count: 120

```
Subject: Guest idea: the open source funnel with real numbers

Hi Emily,

Your episode with Dima Grossman of Novu, on open source as a go to market strategy, is close to my daily work.

Topic: what an open source funnel looks like for a seed stage developer tool. Lattice has 1,900 GitHub stars, 310 signups a month, 42 activated and 6 paying teams (my own numbers, which I will confirm before recording).

- Where activation breaks: a 25 minute quickstart
- Free core versus paid cloud
- What I would not copy from bigger projects

I note your Work With Me page: this is a topic pitch, not a service inquiry. I build the tool. Remote audio, English.

Maya Ortiz
```

### Pitch 7: The Changelog (Changelog Interviews)
Send via: the signed-in Request an episode form (changelog.com/request/podcast)
Episode referenced and opened: Changelog Interviews #696 "Cooking for other cooks" with Lucas F. Costa, 17 December 2026 (https://changelog.com/podcast/696)
Word count: 123

```
Request text: Maya Ortiz, founder of Lattice, an open source database migration tool.

I would love to hear a conversation about what building dev tools for other engineers teaches you, after #696 on cooking for other cooks.

My angle: our quickstart takes users 25 minutes to a first success, which is our bug. What a seed stage tool founder learns when she times her own onboarding step by step, and what she changes.

- The timed teardown
- Why users give up before the second run
- What an open source core owes its users

I build the tool and say so. Remote audio, English, video fine.

(Note: this form asks listeners to request episodes; a direct guest pitch route was not found.)
```

### Pitch 8: Platform Engineering Podcast (Massdriver)
Send via: the Contact Us page on massdriver.cloud (no guest policy was found)
Episode referenced and opened: episode 54 "CI/CD Was Broken Before AI" with Dan Manges, 22 December 2026 (https://www.massdriver.cloud/podcast/ci-cd-was-broken-before-ai-dan-manges)
Word count: 122

```
Subject: Guest idea: the change pipeline platform teams forget, the database

Hi Cory,

Episode 54 with Dan Manges on CI and what changes when agents write the code made me think of the step that pipelines handle worst: the schema migration.

Topic: making database change risk visible in a platform team's merge process. I founded Lattice, an open source tool that runs a migration on a shadow copy and reports lock risk and duration. 11 design partners use it.

- An eleven minute lock, anonymised
- Why code review cannot see it
- Where this belongs in a pipeline

I know your show is vendor hosted, and so is my tool. Topic first, product only if asked. Remote audio, English.

Maya Ortiz
```

## 6. Guest sheet (one page)

- Name: Maya Ortiz, founder, Lattice (FICTIONAL).
- Bio (from the brief only): Maya founded Lattice, an open source (Apache-2.0) command line tool in Go that plans database migrations, runs them in a shadow copy, shows lock risk and estimated duration, and applies them with automatic rollback. Supports PostgreSQL and MySQL, SQLite in beta. Three people, seed stage, 11 design partners (sample).
- Topics: A, B and C above.
- Headshot link: [to be supplied by the founder; none given, not invented].
- Links: github.com/lattice-sample/lattice and lattice-sample.example (both fictional).
- Logistics: remote audio, English, video fine; time zone not stated, ask the founder.
- Sample questions: (1) Why can't a reviewer see lock risk in a diff? (2) What does a shadow copy miss when it has no production data? (3) What do you charge for, and what stays free? (4) What did you cut first when onboarding took 25 minutes? (5) What would you tell a team with no migration process?

## 7. Follow-up and stop rule

Follow-up (send 14 days after the first message, one only):
"Hi [host], a short nudge on my note about [topic]. If the timing is wrong, no problem. I can send a two line outline or a written Q and A instead. Thanks for the show either way. Maya"
Stop rule: if there is no reply to the second message (the follow-up), stop. Do not send a third. Log the show as closed and revisit after 6 months, only with a new topic.

## 8. Recording prep

- Talking points: pick one angle per show; the three points from the angle list are the spine.
- Three stories: (1) the eleven minute lock and the skipped checklist; (2) the funnel numbers and what broke in activation (confirm figures first); (3) the 25 minute quickstart and the timing fix.
- Product mention: only if asked or at the end, in one sentence with the repo link. Say plainly that you build it.
- Confirm the facts that came from sample files before recording (11 partners, stars, funnel numbers).
- Do not name the customer from the incident.
