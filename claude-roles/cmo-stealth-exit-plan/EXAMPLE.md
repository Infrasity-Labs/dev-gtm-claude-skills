# Example run: Stealth Exit Plan

A recorded run of `/cmo-stealth-exit-plan` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lattice Cloud, our hosted tier, has only been used by our design partners so far. The open source CLI is already public. We want to take Cloud public together with Lattice 1.0 on 2027-02-09 without a flop and without upsetting the partners who helped us. Plan how we come out of stealth.

## The result

# Stealth exit plan: Lattice Cloud, public with 1.0 on 2027-02-09

Written 2026-12-29. All Lattice facts are FICTIONAL sample data. Nothing was installed, opened or measured; statuses marked "unknown" mean the inputs did not say. Scope: the private part is Lattice Cloud (hosted dashboards, approvals, audit log). The open source CLI (Apache-2.0, 1,900 stars per the brief) is already public. Active Cloud users, waitlist size and open bugs were not given, so no number for them appears below.

## Readiness gates table

Unknown counts as a blocker for the stage that needs it. Owners are Person A (founder, marketing), Person B (founder, engineering), Person C (engineer, docs and support).

| # | Gate (how to check it) | Status | Evidence | Needed by |
|---|---|---|---|---|
| 1 | Install from a clean machine reaches a first successful `lattice apply` (fresh VM, follow the docs only, record the time) | unknown | Users report about 25 minutes (brief); no clean machine test recorded | Invite |
| 2 | First run time is at or under the team's target (proposed 10 minutes; test with 3 people who have not seen it) | fail | 25 minutes reported, needs Go 1.21 build and a self-made shadow database (quickstart sample) | Open beta |
| 3 | Docs cover install and the main task (plan, shadow run, apply) | pass | Quickstart exists with install, init, write migration, plan, apply (sample); troubleshooting only says "see the FAQ" | Invite |
| 4 | Pricing and terms are live on public pages | unknown | Pricing is in the brief; no input says it is published or that terms exist | Invite |
| 5 | Support route exists with an owner and a response time | unknown | README has a Discord badge; no owner or response time given | Invite |
| 6 | Privacy page and security page exist, with a security contact | unknown | Not in any input | Open beta |
| 7 | Security review done, outcome recorded | unknown | Not in the brief; the partner call notes list "security review outcome" as not discussed | Open beta |
| 8 | Status page or incident plan exists | unknown | Not in any input | Open beta |
| 9 | Billing for the 3 month pilot works end to end | pass (one partner) | Call notes: pilot "matches our billing record" for the partner of 2026-12-10 | Invite |
| 10 | Written permission on file for every partner to be named | fail | One partner gave verbal permission on 2026-12-10 for an anonymised description only; no written permission for anyone; 10 others have no record | Any public naming |
| 11 | Open beta cap mechanism exists (limit on new workspaces) | unknown | Not in any input | Open beta |
| 12 | Public repo files complete (see Public repo checklist) | fail | README is marketing heavy and long; LICENSE stated in README; contributing is only "PRs welcome"; other files unknown | Public launch |

Blockers right now: gates 1, 4, 5 for Invite; 2, 6, 7, 8, 11 for Open beta; 10 and 12 for public launch. Question for the team (the one the plan needs answered first): how many Cloud users are active today and what are the top 3 open problems?

## Stage plan (entry, audience, message, exit metric)

Thresholds are proposals for the team to confirm, not facts about Lattice.

| Stage | Entry criteria | Who is allowed | What is said | Exit metric |
|---|---|---|---|---|
| 0 Private (now) | Current state | 11 design partners | Nothing public about Cloud | Gates for Invite are green: 1, 3, 4, 5, 9 |
| 1 Invite | Go/hold #1 passed (2027-01-15); partner messages sent; permission requests out | Design partners from 2027-01-18; waitlist from 2027-01-25 (size unknown, measure it first) | Honest beta: 1.0 release candidate, SQLite beta, quickstart slow | At least 7 of 11 partners complete a successful apply on the RC; zero open P1 bugs for 5 days; every reported security issue acknowledged |
| 2 Open beta with a limit | Go/hold #2 passed (2027-02-01); gates 2, 6, 7, 8, 11 green | Anyone, capped at a proposed first 100 new workspaces (3 people can support about that many; confirm) | Open beta from 2027-02-02, announced in own community and docs only | Activation (first successful apply per new signup) not below the current 13.7% (41 of 300, monthly-funnel.csv 2026-12; a monthly ratio, so also track a 7 day figure from day 1); zero open P1 bugs for 7 days; first response under 4 business hours |
| 3 Public launch | Go/hold #3 passed (2027-02-08); gate 10 and 12 green | Everyone | 1.0 plus Cloud announcement via Show HN, Product Hunt, a newsletter tip (see launch plan) | 24 hour, 7 day, 30 day reviews from the launch plan (2027-02-10, 02-16, 03-11) |

## Narrative

Why we built it: Lattice began in 2023 as a weekend project (README sample) to make database migrations safer; the lock risk report and the shadow copy are the core of that idea. What changed: 1.0 adds shadow run, and Lattice Cloud adds hosted dashboards, approvals and an audit log for teams that want review steps. What we learned from early users, using only facts we are free to use: getting to a first run takes about 25 minutes by user reports, which is too long, and our README mixes planned features with shipped ones. We are fixing both before launch. We do not use any partner quote or number in this narrative, because none is approved for publishing. A partner who gave an anonymised description (a financial services company with about 120 engineers) did so verbally; we use that only if she confirms in writing.

Permission handling (in writing):
- Written request to each partner, asking four separate yes or no questions: (a) may we name your company, (b) may we quote a named person, (c) may we show your logo, (d) may we publish specific numbers. Attach the exact text we want to publish. State that no is fine, that nothing changes for them, and that they can withdraw later. Ask for a reply by 2027-01-15.
- Tracker (an answer counts only when the partner has replied in writing; this plan cannot record answers):

| Partner | Naming | Quote | Logo | Numbers | Status |
|---|---|---|---|---|---|
| Partner 1 (the 2026-12-10 call) | no (not agreed) | no (two quotes not approved) | no | no | Verbal: anonymised description only; she is checking with legal; written confirmation needed |
| Partners 2 to 11 | not asked | not asked | not asked | not asked | Request to be sent 2027-01-04 |

- Until a yes is on file: partners appear as "a design partner" and nothing identifies them.

## Telling order with drafted messages

Order: design partners first (personal message), then waitlist, then community and newsletters, then public channels. No public statement goes out before partners have been told. Each message is about 80 words and says what stage the product is in. Waitlist size is unknown, so no count is quoted anywhere.

1. Design partners, personal message from Person A, 2027-01-18:
"Hi [name], [Person A] from Lattice. You are one of our 11 design partners, so you hear this first: we open Lattice Cloud to the public on 9 February 2027, together with Lattice 1.0. From 18 January you can try the 1.0 release candidate, including shadow run. It is not final: SQLite support is beta and our quickstart is still too slow. I am also sending a separate note asking if we may name or quote you. The answer can be no and nothing changes."

2. Waitlist, 2027-01-25 (assumes a waitlist exists; if none, skip):
"Hi, you asked to hear about Lattice Cloud. Lattice is an open source tool that tries a database migration in a shadow copy and reports lock risk before it applies the change. From 2 February 2027 we open a limited beta, with a cap on new workspaces. Expect rough edges: SQLite is beta, and support comes from a team of three. Pricing is 40 USD per seat per month, with a 3 month pilot at a flat 600 USD. Reply with anything that breaks."

3. Community (own Discord, repo, docs banner), 2027-02-02:
"Lattice Cloud is in open beta from 2 February 2027, limited to a set number of new workspaces. The open source CLI (Apache-2.0) stays free. Cloud adds hosted dashboards, approvals and an audit log. This is a beta from a team of three, so expect bugs and slower answers than a large vendor. Please report problems in the repo issues or here, and tell us where the quickstart loses you. We read all of it. Public launch with Lattice 1.0 is planned for 9 February."

4. Public, 2027-02-09 (base text for the channel posts, which have their own rules):
"Lattice 1.0 is out, and Lattice Cloud is open to everyone. Lattice is an open source command line tool (Apache-2.0) for PostgreSQL and MySQL migrations. It plans a migration, tries it in a shadow copy, shows lock risk and estimated duration, and applies it with automatic rollback if checks fail. Cloud adds hosted dashboards, approvals and an audit log at 40 USD per seat per month. SQLite support is beta. We are a team of three, and we want your honest feedback."

## Public repo checklist

Facts and decisions:
- Licence: core stays Apache-2.0 (README sample). Lattice Cloud is paid and proprietary (brief). Say so in the README.
- Repo visibility: already public per the brief (1,900 stars); no change.
- Pricing disclosure date: publish the pricing page by 2027-01-25, before the waitlist invite, with the 40 USD per seat per month and the 3 month 600 USD pilot.

GitHub's community profile checks for README, CODE_OF_CONDUCT, LICENSE and CONTRIBUTING (https://docs.github.com/en/communities/setting-up-your-project-for-healthy-contributions/about-community-profiles-for-public-repositories, opened 2026-12-29). A security policy file is added by this plan and was not checked on that page.

- [ ] README: rewrite to one plain sentence on what it is, a short quickstart, shipped features only, planned features in a separate roadmap (README sample is long and mixes them)
- [ ] LICENSE file present (README states Apache-2.0; confirm the file)
- [ ] CONTRIBUTING file (the sample has only "PRs welcome")
- [ ] CODE_OF_CONDUCT file (status unknown)
- [ ] SECURITY file with a contact address and a response time (status unknown)
- [ ] Issue templates for bugs and feature requests
- [ ] Release binaries so the quickstart needs no Go build
- [ ] Say "no account needed for the CLI" at the top (users cannot tell today)

## Risk plan

| Situation | Owner | Response time (proposal) | Action |
|---|---|---|---|
| Support load above capacity during beta | Person C | First reply within 1 business day in beta, 4 hours in launch week | Pause new invites by lowering the workspace cap; tell people the queue is long |
| Negative public feedback | Person A | Public reply within 24 hours | Answer with facts, thank, log the issue |
| Security issue reported or discovered | Person B | Acknowledge within 24 hours | Triage, fix or mitigate, tell affected users, publish a note after the fix; stop invites if serious |
| Outage of hosted Cloud | Person B | Status update within 30 minutes | Use the status page or incident plan (gate 8) |
| A partner learns of the announcement from the public | Person A | Before it happens | Telling order above; partners are told on 2027-01-18 |
| Billing error on a pilot | Person A | 1 business day | Fix, refund if needed, tell the customer |

## Dated sequence

| Date | Event | Owner | Evidence reviewed |
|---|---|---|---|
| 2026-12-29 | This plan; gates audited; unknowns assigned | A | Inputs listed above |
| 2027-01-04 (Mon) | Send written permission requests to all 11 partners | A | Exact publish texts attached |
| 2027-01-15 (Fri) | Go/hold #1: Invite stage. Present: A, B, C | A decides | Gates 1, 3, 4, 5, 9; permission replies received |
| 2027-01-18 (Mon) | Partners told personally and given the release candidate | A | Go/hold #1 minutes |
| 2027-01-25 (Mon) | Waitlist invited; pricing page live | A, C | Partner feedback week 1; P1 bug count |
| 2027-02-01 (Mon) | Go/hold #2: Open beta with a cap. Present: A, B, C | A decides | Gates 2, 6, 7, 8, 11; partner exit metric (7 of 11 successful applies) |
| 2027-02-02 (Tue) | Open beta starts; community post | A, C | Go/hold #2 minutes |
| 2027-02-08 (Mon) | Go/hold #3: public launch. Present: A, B, C | A decides | Beta exit metrics; gates 10 and 12; launch go/no-go list |
| 2027-02-09 (Tue) | Public launch | A, B, C | Go/hold #3 minutes |
| 2027-02-16, 2027-03-11 | 7 day and 30 day reviews | A | Launch plan review metrics |

A hold at any meeting moves the next date by one week and the public date follows; the public date is never fixed ahead of the evidence.
