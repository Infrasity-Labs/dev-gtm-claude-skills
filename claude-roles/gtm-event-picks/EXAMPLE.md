# Example run: Event Picks

A recorded run of `/gtm-event-picks` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Which conferences and meetups should we go to in the next six months? We have a small budget and a lot of invitations. Should we sponsor anything? Find meetups for backend engineers and tell me which talks to submit.

## The result

# Event picks, 2027 H1 (community/event-picks-2026-12-29.md)

Product: Lattice (FICTIONAL, product-brief.md). ICP: backend engineers and platform leads at 20-300 engineer companies, PostgreSQL and MySQL. 1.0 launches in six weeks (about 2027-02-09, derived from the brief).
**Stated assumptions (the sample files give none):** budget 3,000 USD and 6 days per quarter, founder based in the United States, speaking topics proposed below. Airfare, hotel and meals are **estimates** (no travel page opened); tickets use prices published on the page linked. "Not read" means the page was not opened far enough to see it; "not published" means the page was opened and shows no price.
Window: 2027-01-01 to 2027-06-30. All pages below were fetched on 2026-12-29; 23 events were opened.

## 1. Event table (scored)
Score columns, 0 to 2 each: I = ICP density, S = speaking opportunity, M = ease of meeting people, C = cost to budget (2 = cheap), T = timing near the 1.0 launch (2 = within about ten weeks after launch). Total /10. Scores are my judgement from the published facts in the row; ICP density for events whose attendee profile is not published is capped at 1.

| Rank | Event | URL (opened) | Date | Location | Cost (published, else labelled) | Audience | CFP deadline | I | S | M | C | T | Score /10 | Decision |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Percona Live Bay Area 2027 | https://www.perconalive.com/ | 2027-05-11 to 05-13 | Mountain View, CA | Early bird $227 to 2027-02-15, standard $527 (https://www.perconalive.com/registration/) | Engineers, DBAs, SREs, architects; MySQL, PostgreSQL, MongoDB, MariaDB, Valkey | CFP open until 2027-03-05 | 2 | 2 | 2 | 1 | 1 | 8 | GO |
| 2 | devopsdays Atlanta 2027 | https://devopsdays.org/events/2027-atlanta/welcome/ | 2027-04-20 to 04-21 | Atlanta, GA | Price not published on the pages opened | Practitioners; 2027 theme dataSecOps (data platform pressure) | CFP closes 2027-01-19 (https://devopsdays.org/speaking/) | 2 | 2 | 1 | 1 | 2 | 8 | MAYBE (only if talk accepted) |
| 3 | POSETTE: An Event for Postgres 2027 | https://posetteconf.com/2027/ | 2027-03-30 to 03-31 | Virtual | Free (page says 'free & virtual') | Postgres experts, developers, users, contributors; run by the Postgres team at Microsoft | CFP open; deadline 2027-01-03 per https://ics.postgresql.life/ | 1 | 2 | 0 | 2 | 2 | 7 | GO (online, talk) |
| 4 | Postgres Meetup for All (online) | https://www.meetup.com/postgres-meetup-for-all/ | Recurring, next 2027-01-13 17:00 UTC | Online | No price shown on page (assumed free, not verified) | Postgres practitioners worldwide; 1,373 members listed | Rolling CFP stated on page | 1 | 2 | 1 | 2 | 1 | 7 | GO (online, talk) |
| 5 | devopsdays Nashville 2027 | https://www.dodnashville.com/ | 2027-05-20 to 05-21 | Murfreesboro, TN (MTSU) | $125 incl. breakfast and lunch (early bird code until 2027-02-04) | Middle Tennessee DevOps practitioners | CFP closes 2027-01-31 (https://www.dodnashville.com/speakers.html) | 1 | 2 | 1 | 2 | 1 | 7 | MAYBE |
| 6 | PgDay Boston 2027 | https://2027.pgdayboston.org/ | 2027-04-10 | Boston, MA (Tufts) | Not read (registration page not opened) | Postgres users; run by the United States PostgreSQL Association | CFP 2027-01-15 per https://ics.postgresql.life/ (CFP page 404) | 1 | 2 | 1 | 1 | 2 | 7 | MAYBE (online CFP only, then decide) |
| 7 | devopsdays Houston 2027 | https://devopsdays.org/events/2027-houston/welcome/ | 2027-04-13 to 04-14 | Houston, TX | Price not published on the pages opened | DevOps practitioners; profile not published | CFP closes 2027-02-05 (https://devopsdays.org/speaking/) | 1 | 2 | 1 | 1 | 2 | 7 | SKIP (budget days) |
| 8 | PlatformCon Live Day New York | https://platformcon.com/ | 2027-06-24 | New York, NY | Super early bird $99 vs $499 as listed on the page | Platform engineering teams (page: 'Learn from experts building platforms'); attendee mix not published | Not verified (CFP page not opened) | 2 | 0 | 1 | 2 | 1 | 6 | GO |
| 9 | devopsdays Raleigh 2027 | https://devopsdays.org/events/2027-raleigh/welcome/ | 2027-04-27 to 04-28 | Raleigh, NC | Price not published on the pages opened | DevOps practitioners; profile not published | Not in the open-CFP list at https://devopsdays.org/speaking/ (closed or not open) | 1 | 1 | 1 | 1 | 2 | 6 | SKIP (CFP date unverified, budget days) |
| 10 | devopsdays Austin 2027 | https://devopsdays.org/events/2027-austin/welcome/ | 2027-05-11 to 05-12 | Austin, TX | Price not published on the pages opened | DevOps practitioners; page text still says 2026 in one sentence (organizer typo risk) | CFP closes 2027-02-26 (https://devopsdays.org/speaking/) | 1 | 2 | 1 | 1 | 1 | 6 | SKIP (same days as Percona Live) |
| 11 | PGConf.dev 2027 | https://2027.pgconf.dev | 2027-05-11 to 05-14 | Montreal, QC | Individual $350, corporate $550, student $75 | ~300 attendees; PostgreSQL contributors, extension maintainers, developers | CFP closes 2027-01-12 (https://www.postgresql.org/about/news/pgconfdev-2027-call-for-proposals-is-open-3451/) | 1 | 1 | 2 | 1 | 1 | 6 | - |
| 12 | PG DATA 2027 | https://ics.postgresql.life/ | 2027-06-11 to 06-12 | Chicago, IL (UIC) | Not read | Event page not opened; audience not verified | CFP 2027-01-11 per calendar | 1 | 2 | 1 | 1 | 1 | 6 | - |
| 13 | pgDay Paris 2027 | https://www.postgresql.org/about/news/pgday-paris-2027-a-postgresql-rendezvous-in-paris-3455/ | 2027-03-18 | Paris, France | Early bird until 2027-02-18; amount not read | Postgres users, developers, contributors | CFP closes 2027-01-10 | 1 | 2 | 1 | 0 | 2 | 6 | - |
| 14 | PGConf.de 2027 | https://www.postgresql.org/about/news/pgconfde-2027-cfp-is-open-3473/ | 2027-04-13 to 04-14 | Essen, Germany | Not read | Postgres users, DBAs, developers | CFP closes 2027-01-11 | 1 | 2 | 1 | 0 | 2 | 6 | - |
| 15 | Nordic PGDay 2027 | https://2027.nordicpgday.org/ | 2027-03-16 | Stockholm, Sweden | EUR 110 early bird (30 tickets, to 2027-02-16), EUR 150 normal, EUR 65 student | Postgres community in the Nordics | CFP closes 2027-01-08 | 1 | 2 | 1 | 0 | 2 | 6 | - |
| 16 | SCaLE 24x | https://www.socallinuxexpo.org/scale/24x | 2027-04-01 to 04-04 | Pasadena, CA | Ticket price not read; free booths offered to open source projects (page) | Linux and open source community | Main CFP closed 2026-11-01 | 1 | 0 | 2 | 1 | 2 | 6 | - |
| 17 | KubeCon + CloudNativeCon Europe 2027 | https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/ | 2027-03-15 to 03-18 | Barcelona, Spain | Individual EUR 875 standard to 2027-02-04, EUR 1,145 late; corporate EUR 1,610 / 2,035; plus 21% VAT (https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/register/) | Cloud native adopters and technologists | CFP closed 2026-10-11 | 1 | 0 | 2 | 0 | 2 | 5 | SKIP (cost, CFP closed) |
| 18 | PyCon US 2027 | https://us.pycon.org/2027/ | 2027-05-12 to 05-18 | Long Beach, CA | Early bird individual $439, corporate $849 to 2027-02-15; regular $489 / $899 | Python community | CFP closed 2026-12-19 | 1 | 0 | 2 | 0 | 1 | 4 | - |
| 19 | Open Source Summit North America 2027 | https://events.linuxfoundation.org/open-source-summit-north-america/ | 2027-05-17 to 05-19 | Vancouver, BC | Price not read (registration page showed no rates) | Open source developers | Not read | 1 | 0 | 2 | 0 | 1 | 4 | - |
| 20 | CERN PGDay 2027 | https://www.postgresql.org/about/event/cern-pgday-2027-2604/ | 2027-02-12 | Meyrin (Geneva), Switzerland | Not read | Postgres users; research setting | Not read | 1 | 0 | 1 | 0 | 2 | 4 | - |
| 21 | FOSDEM 2027 | https://fosdem.org/2027/ | 2027-01-30 to 01-31 | Brussels, Belgium | Not stated on the pages opened | Open source contributors; developer rooms | Not read | 1 | 0 | 1 | 1 | 1 | 4 | - |
| 22 | Illinois Prairie PostgreSQL User Group (Chicago) | https://ics.postgresql.life/ | 2027-01-13 23:30 UTC | Chicago, IL (in person and online) | Not read | Postgres users; topic: connection pooling | Not read | 1 | 0 | 1 | 1 | 1 | 4 | - |
| 23 | FOSDEM PGDay 2027 | https://www.postgresql.org/about/events/ | 2027-01-28 to 01-29 | Brussels, Belgium | Not read | Postgres community | Not read | 1 | 0 | 1 | 0 | 1 | 3 | - |

Ties and the final decision follow budget and days, not score alone. PlatformCon ranks 8 but is a go because it is the only event whose page targets platform teams (our buyers) and costs 99 USD at the listed super early price; Atlanta ranks 2 but its price is not published and it needs about 3 extra days, so it is a maybe.
Calendar source for several rows: https://ics.postgresql.life/ (opened) and https://www.postgresql.org/about/events/ (opened). Meetup pages beyond Postgres Meetup for All were not opened.

## 2. Go, maybe, skip (top 10 plus notable skips)
- **GO in person (2):** Percona Live Bay Area (May 11-13) and PlatformCon Live Day New York (Jun 24).
- **GO online or free (2):** POSETTE (virtual, free, Mar 30-31; CFP deadline 2027-01-03, so submit this week) and Postgres Meetup for All (online, rolling CFP).
- **MAYBE:** devopsdays Atlanta (submit by 2027-01-19; attend only if accepted and days remain), devopsdays Nashville ($125; same rule), PgDay Boston (submit by 2027-01-15 per calendar; attend only if accepted).
- **SKIP:** devopsdays Houston, Raleigh (not in the open-CFP list), Austin (Austin overlaps Percona Live on May 11-12); KubeCon EU (individual EUR 875 standard plus 21 percent VAT per https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/register/, CFP closed 2026-10-11, Barcelona travel); PGConf.dev (May 11-14 overlaps Percona; attendees are PostgreSQL contributors, a weak buyer fit); PyCon US (CFP closed 2026-12-19, overlap week); Open Source Summit NA, FOSDEM and the European PG days (cost and days vs buyer density).
- **Sponsorship:** none recommended. Published sponsor tiers were not read for any chosen event (pgDay Paris page says two levels, Partner and Supporter, with no prices on the page opened), so no spend can be justified yet. SCaLE offers free booth space to open source projects per its page; not chosen because of the days budget. Revisit after the first talk is accepted.

## 3. Budget fit (Q2 2027: Apr-Jun; estimates labelled)
| Item | Published price | Estimates (assumed) | Subtotal | Days |
|---|---|---|---|---|
| Percona Live, Mountain View (3 event days + 1 travel) | 227 USD early bird to 2027-02-15 (standard 527 USD) | airfare 500, lodging 3 nights x 250 = 750, meals 150 | 1,627 USD | 4 |
| PlatformCon Live Day NYC (1 event day + 1 travel) | 99 USD super early (regular 499 USD, as listed) | travel 300, lodging 1 night 250, meals 50 | 699 USD | 2 |
| **Total** | | | **2,326 USD** | **6** |

Fits 3,000 USD and 6 days. A maybe event (Atlanta, about 3 days, price not published) would exceed the days limit, so it is attended only if the founder trades it for part of Percona Live or the budget is raised. Q1 (Jan-Mar) is online only: 0 USD tickets, about 1 day of speaking prep. If the 227 USD early bird is missed, the Percona ticket is 527 USD, which still fits (total 2,626 USD).

## 4. Talk proposals
**A. Percona Live Bay Area 2027 (CFP until 2027-03-05, https://www.perconalive.com/)**
- Title: Rehearse the ALTER: using a shadow copy to see lock risk and duration before production
- Why this audience: page says the program covers MySQL and PostgreSQL for engineers, DBAs, SREs and architects and that every session follows "show the work".
- Abstract (167 words): Most schema-change outages are not caused by bad SQL. They come from a correct statement run at the wrong moment: an ALTER TABLE waits behind one long transaction and every query behind it queues. This talk shows a repeatable way to rehearse a migration before it touches production: plan it, run it against a shadow copy, read the lock risk and estimated duration, and apply it with automatic rollback if checks fail. We use PostgreSQL and MySQL examples built on the vendors' published online DDL rules, for instance which MySQL 8.4 column changes are INSTANT and which rebuild the table, and where tools such as gh-ost fit when a rebuild is unavoidable. The speaker works on Lattice, an open-source (Apache-2.0) migration tool, and will say so on the first slide and keep the demo tool-neutral where possible. Attendees leave with a checklist of questions for every migration, a way to compare rehearsal estimates with what production actually did, and the cases where a rehearsal cannot be trusted.

**B. POSETTE 2027 (virtual, CFP 2027-01-03, https://posetteconf.com/2027/)**
- Title: What does your ALTER TABLE wait for? Lock queues and lock_timeout in PostgreSQL
- Why: free, virtual, Postgres users; a vendor-neutral lock explainer built on https://www.postgresql.org/docs/current/runtime-config-client.html and https://www.postgresql.org/docs/current/sql-altertable.html (both opened in this sample run).
- Abstract (146 words): An ALTER TABLE that looks harmless can still stall a busy Postgres database. Most forms of ALTER TABLE take an ACCESS EXCLUSIVE lock, so the statement waits for existing transactions, and while it waits, new queries line up behind it. This session explains that queue in plain terms and shows how lock_timeout makes a migration give up instead of blocking everyone, using the PostgreSQL documentation as the reference. We cover how to pick a timeout, how to retry safely, how to check for long-running transactions before you start, and how to rehearse the change on a copy first. The speaker works on an open-source migration tool and will disclose that; the examples use plain SQL and run on any Postgres. You will leave with a short pre-flight checklist for production migrations and a way to talk about lock risk with your team before the change window.
Disclosure of the speaker's affiliation is built into both abstracts. Lattice is FICTIONAL, so the talks are drafts for a test, not submissions.

## 5. Event plans
**Percona Live (GO, in person).** Goal: 10 conversations with named targets and 4 booked 20-minute calls. Named targets are drawn from the published speaker list on https://www.perconalive.com/ (roles shown there include a Senior SRE and a Data Engineering Lead) and from design-partner introductions, not from scraping. Pre-event outreach (3 weeks out): short note to each target saying what you will present or ask, offering coffee on day 1 or 2, and mentioning affiliation; email the 11 design partners to ask who attends. Follow-up within 48 hours: thank-you message that names the topic discussed, one useful link (a runbook or the relevant docs section), and an offer of a call; log each contact in the sheet below.
**PlatformCon Live Day NYC (GO, in person).** Goal: 6 conversations with platform leads, 2 booked calls. Pre-event: ask design partners for introductions to platform leads known to attend. Follow-up within 48 hours: same template, plus a pointer to the 1.0 shadow-run write-up.
**POSETTE (GO, online).** Goal: one accepted talk, or a rejection with feedback. If accepted, answer every question and comment on the talk within 48 hours and invite viewers to the quickstart.
**Postgres Meetup for All (GO, online).** Goal: one speaking slot in Q1 (rolling CFP per the page). Follow-up within 48 hours: post the slides and the checklist to the group and reply to questions.
**Maybe events (Atlanta, Nashville, Boston).** Plan only if a talk is accepted: goal 5 conversations each, same 48 hour follow-up.

## 6. Measurement sheet (fill in after each event; no ROI is assumed)
| Event | Actual cost (USD) | Days away | Conversations | Booked calls | Signups with source | Cost per conversation | Notes |
|---|---|---|---|---|---|---|---|
| Percona Live | | | target 10 | target 4 | | cost / conversations | |
| PlatformCon NYC | | | target 6 | target 2 | | | |
| POSETTE | | | viewer questions answered | | | | |
| Meetup for All | | | | | | | |

Count a conversation only if both sides spoke for 5 minutes or more and a name and company were recorded. Signups need a source tag (UTM on any link used at the event).
