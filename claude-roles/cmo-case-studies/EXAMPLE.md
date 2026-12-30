# Example run: Case Studies

A recorded run of `/cmo-case-studies` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Turn my call with our design partner into a case study for the site. They liked Lattice. I need proof that engineers will believe before 1.0.

## The result

# Case study draft: anonymised fintech (FICTIONAL design partner, test sample)

**Permission status (recorded 2026-12-10, call at 41:10, sample notes):** The customer contact agreed only to an anonymised description ("a fintech with about 120 engineers") and internal use. She did NOT agree to be named, to be quoted by name, or to have numbers published; she needs to check with legal. Therefore: this draft is anonymised, every number and quote is marked "needs approval", and nothing may be published until written approval arrives. No customer name is used in this document.

Source of all facts: `design-partner-call-notes.md` (FICTIONAL, all names and numbers invented). Product facts: `product-brief.md` (FICTIONAL).

---

## Draft (status: NEEDS APPROVAL, do not publish)

### Headline
"A fintech with about 120 engineers moved database migration review from days to hours [pending approval of the number and its basis]."

### Summary box
| | |
|---|---|
| Company | A fintech (anonymised, as agreed) |
| Size | About 120 engineers, 9 backend squads |
| Stack | PostgreSQL 15 on AWS RDS, Go services, GitHub Actions |
| Result (customer statement, needs approval) | Migration review time "from about two days to a few hours"; no lock incidents in the weeks since rollout [pending: how many weeks, see follow-up Q2] |

### The problem
The team ran SQL migrations through a homegrown script in a CI job. The customer states there were two incidents last year where an `ALTER TABLE` took a lock on a hot table. [pending: dates and duration, see follow-up Q1] After the second incident the VP of engineering asked for a review step before migrations reach production.

### Why they chose Lattice (alternatives considered)
They looked at Flyway and Atlas. Their view: Flyway "did the versioning part fine but we still had to build the safety checks ourselves", and Atlas looked "more than we needed for a one-database setup". These are the customer's opinions, not our claims, and she has not approved publishing comparisons. [needs approval: the opinions about Flyway and Atlas; we recommend softening to "evaluated Flyway and Atlas" if she prefers]. They chose Lattice for the lock-risk report in `lattice plan`, the shadow copy run before apply, and because a single Go binary fits their CI image.

### How they implemented it
- Pilot on 2 squads for 3 weeks in November, then rollout to all 9 squads. [pending: exact start and end dates, see Q3]
- They used the Lattice Cloud pilot (3 months, flat 600 USD, per our brief and billing record).
- Setup: a Lattice config pointing at PostgreSQL, a 3 second lock timeout and a separate shadow database. Customer comment: it took "an afternoon" to get the shadow database going [needs approval as a quote].

### Results
- Review time per migration: "from about two days to a few hours". This is the customer's rough impression, not a dashboard figure, so we will present it as a customer statement or not at all. [pending: Q4]
- Incidents: "no lock incidents so far", said about 5 weeks after rollout. [pending: Q2 to pin the period]
- Not available: cost savings, migrations per month, rollback usage, security review outcome. We do not state them.

### What is next
[pending: the customer's plans; not discussed on the call. Q7]

### Technical appendix
Config the customer shared for internal use (NOT approved for publication; the hostname must be generalised before any use):
```
driver: postgres
lock_timeout: 3s
shadow_dsn: postgres://<shadow-host>/app_shadow
```
Architecture note (from the call): Lattice runs in the CI job before apply; plan and lock-risk report are reviewed, then the migration is applied. [pending: whether the report is posted on the pull request, Q5]

### Quotes (2 selected, both need approval)
1. "The lock report caught a table rewrite on a column type change before it reached prod." Attribution: [pending: she agreed only to "a fintech with about 120 engineers"; ask whether "Head of Platform, fintech company" is acceptable].
2. "It took us an afternoon to get the shadow database going." Same attribution question.

---

## Claims and numbers table
| # | Claim | Source in notes | Type | Approval status |
|---|---|---|---|---|
| 1 | About 120 engineers, 9 backend squads | 02:30 | Customer statement | Anonymised description approved (41:10); squad count needs approval |
| 2 | PostgreSQL 15 on AWS RDS, Go services, GitHub Actions | 02:30 | Customer statement | Needs approval |
| 3 | Homegrown migration script run from CI before Lattice | 05:15 | Customer statement | Needs approval |
| 4 | Two lock incidents last year on a hot table | 05:15 | Customer statement; no dates or duration given | Needs approval; Q1 |
| 5 | VP engineering asked for a review step after the second incident | 09:40 | Customer statement | Needs approval |
| 6 | Looked at Flyway and Atlas; opinions about each | 12:20 | Customer opinions | Needs approval, do not publish the opinions without it |
| 7 | Chose Lattice for lock-risk report, shadow copy run, single Go binary | 16:05 | Customer statement | Needs approval |
| 8 | Pilot on 2 squads for 3 weeks in November, then all 9 squads | 21:30 | Customer statement | Needs approval; Q3 |
| 9 | Lattice Cloud pilot, 3 months, flat 600 USD | 21:30 | Matches our billing record | Needs approval to mention customer used it |
| 10 | Review time from about two days to a few hours | 27:45 | Customer impression, no dashboard | Needs approval; Q4; may not be publishable as a metric |
| 11 | No lock incidents so far, after 5 weeks | 27:45 | Customer statement | Needs approval; Q2 |
| 12 | Config snippet (driver, lock_timeout 3s, shadow_dsn) | 33:00 | Shared in Slack for internal use only | Not approved for publication |
| 13 | Quote: "The lock report caught a table rewrite on a column type change before it reached prod." | 36:20 | Verbatim from recording | Not approved |
| 14 | Quote: "It took us an afternoon to get the shadow database going." | 38:00 | Verbatim from recording | Not approved |

## Follow-up questions (gaps are asked, not filled)
1. When were the two lock incidents, and how long did each last? Was there customer impact?
2. "No lock incidents so far" after 5 weeks: counted from the start of the pilot or from the full rollout? Can you give an exact period?
3. Exact dates of the 3 week pilot and of the full rollout?
4. How did you measure review time before and after (a dashboard, ticket timestamps)? Can we state "from about two days to a few hours", or give a specific, sourced number?
5. Is the lock report posted on the pull request or read in the CI log? Which CI steps run Lattice?
6. Roughly how many migrations per month do you run, and have you used automatic rollback?
7. What is next for your team with Lattice (more databases, Lattice Cloud approvals)?
8. May we name the company and the person? In what words may we describe the company and the role?

## Customer review checklist
- [ ] Company description wording: "a fintech with about 120 engineers" or other?
- [ ] Naming: do you agree to be named, in writing? (currently no)
- [ ] Every number in the claims table above, one by one
- [ ] Both quotes, their exact wording and attribution
- [ ] Opinions about Flyway and Atlas: publish, soften or remove
- [ ] Config snippet: publishable after removing the hostname?
- [ ] Legal sign-off: who at your company signs, and by when

## Approval email (DRAFT for the Lattice founder to send; not sent)
Subject: Please review our draft of your Lattice story

Hi Maya,

Thank you for the call on 10 December. You told us you would check with legal, so nothing is published and we will not publish anything without your written OK. The draft is attached. For now it describes you only as "a fintech with about 120 engineers".

Please confirm, correct or strike each item:
1. About 120 engineers across 9 backend squads.
2. PostgreSQL 15 on AWS RDS, Go services, GitHub Actions.
3. Two lock incidents on a hot table last year (we need the dates and duration, see questions).
4. Pilot on 2 squads for 3 weeks in November, then all 9 squads.
5. Review time "from about two days to a few hours": is this fair to publish, and how was it measured?
6. "No lock incidents so far", after about 5 weeks: from which date?
7. Quote A: "The lock report caught a table rewrite on a column type change before it reached prod."
8. Quote B: "It took us an afternoon to get the shadow database going."
9. Your opinions about Flyway and Atlas: publish, soften or remove?
10. The config snippet in the appendix, with the hostname removed.
11. Whether we may name your company and you, and the exact job title to use.

Reply "approved", with edits, or "no" for each line. You can withdraw approval at any time before publication.

Thanks,
[Lattice founder name: to fill]

## Derived assets (all "after approval", none to be used yet)
1. Tweet length proof point (AFTER APPROVAL): "A fintech with about 120 engineers uses Lattice to see lock risk before a migration reaches prod. [approved number and quote here]"
2. Homepage quote (AFTER APPROVAL): "The lock report caught a table rewrite on a column type change before it reached prod." - [attribution as approved]
3. Sales slide (AFTER APPROVAL): problem (two lock incidents on a hot table), solution (lock-risk report plus shadow run), rollout (2 squads then 9), result (only approved figures).
4. README line (AFTER APPROVAL): "Used by a fintech with about 120 engineers to review migration lock risk in CI." Add the company name only if consent to naming is given in writing.
5. Docs link (AFTER APPROVAL): a "How teams roll out Lattice" link in the quickstart pointing to the published case study.
