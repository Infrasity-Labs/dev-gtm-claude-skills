# Example run: Case Studies

A recorded run of `/gtm-case-studies` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Lumen Robotics is our happiest customer. I interviewed Priya Nair last week. Get me a case study out of it, including the ask email and everything I need to get it approved. Nothing is approved yet.

## The result

# Case study pack: Lumen Robotics (file: first-customers/case-study-lumen-robotics-2026-12-29.md)

Based on sample data (FICTIONAL: Lattice, Lumen Robotics, Priya Nair, Maya Ortiz). No outside-world claims, no URLs. Interview notes are the sample dated 2026-12-22. Permission status: nothing is approved. Every element below is marked PENDING APPROVAL until Priya Nair confirms in writing.

## 1. Story angle
- Buyer problem: reviewers could not see lock risk from the SQL, so risky migrations were judged by reading.
- Trigger: two lock incidents between February and July 2026; the longer one degraded the fleet telemetry API for 9 minutes.
- Decision: keep Flyway to apply migrations, add Lattice for the lock report, reject a second schema language.
- Result: no lock incident since the August 2026 rollout, a lock report on every migration, review time on a risky migration from roughly 40 minutes to roughly 10.
- Headline result (measurable): review time down from roughly 40 to roughly 10 minutes on a risky migration. Source: Priya Nair's own estimate, customer-stated, not measured (fact F12). The stronger claim, no lock incident since August 2026 (F10), needs a check against Lumen's incident record before it goes in a headline. The draft headline therefore carries both and marks both pending.

## 2. Ask email (114 words including subject and signature) PENDING SEND
Subject: Can we feature Lumen Robotics? You approve every word

Hi Priya,

Thank you for the interview on 22 December. Your story is exactly what other engineering teams need to read, so I would like to turn it into a case study. It would take about 15 minutes to confirm a few facts, plus your review of the draft. I would use it on our website and in sales conversations.

You approve every word, number, quote, and the use of your name and logo, in writing, before anything is published. If you prefer to stay unnamed, we can publish an anonymous version.

May I send you the draft by 2027-01-08?

Maya Ortiz, founder, Lattice

## 3. Interview guide (10 questions)
The interview on 2026-12-22 already covered most of these. The guide is kept for the follow-up call and for the next customer. Status per question from the notes:
1. Before: how did a schema change reach production, and what went wrong? Answered (F3, F4, F5).
2. How did you find the tool? Answered, source of the blog post unknown (F16). Follow up: which post?
3. Why now? Answered, quote Q1.
4. Who was involved in the decision and the trial? Answered (F6). Follow up: who signed the purchase.
5. What alternatives did you consider, and why not? Answered (F15).
6. What was the first week like? Answered (F7).
7. What is the specific result, with numbers? Partly answered (F10 to F12). Follow up: how was the 40 and 10 minutes estimated, which incident record shows no lock incident, who can confirm.
8. What surprised you? Answered, quote Q2.
9. Who is it not for? Answered (F18).
10. What advice would you give a peer? Answered, quote Q3.
Gaps to close on the 15 minute follow up: exact incident dates (F4), how many migrations in the last 30 days had a lock report against the 140 runs (F11), the exact job title (F17), and which record is right on the start date (F9).

## 4. Fact sheet
Status key: verified = from Lattice's own records (here the sample files); customer-stated = said by Priya in the interview and not independently checked; needs confirmation = must be checked before publishing. A claim can be customer-stated AND need confirmation.
| ID | Claim | Who said it and evidence | Status |
|---|---|---|---|
| F1 | 75 engineers | Priya in the interview; lead export row for Lumen also says 75 | verified |
| F2 | PostgreSQL | Lead export; interview header | verified |
| F3 | About 35 migrations a month before Lattice | Priya | customer-stated |
| F4 | Two lock incidents between February and July 2026 | Priya | customer-stated, needs confirmation (exact dates) |
| F5 | The longer incident degraded the fleet telemetry API for 9 minutes | Priya | customer-stated, needs confirmation |
| F6 | Trial run by three backend engineers and one SRE, then all 8 seats | Priya | customer-stated |
| F7 | First successful run took about half a day because staging access needed an approval | Priya, paraphrase | customer-stated |
| F8 | 8 seats | Customer list, Team plan | verified |
| F9 | Rollout in August 2026 | Priya, and the customer list start date 2026-08-01. Conflict: the lead export shows a signup on 2026-11-20 with outcome "open" | needs confirmation (our own records disagree) |
| F10 | No lock incident since the rollout | Priya | customer-stated, needs confirmation against Lumen's incident record |
| F11 | A lock report on every migration before merge | Priya | customer-stated, needs confirmation (140 runs is not the same as migrations) |
| F12 | Review time on a risky migration down from roughly 40 minutes to roughly 10 | Priya, her estimate, not measured | customer-stated, needs confirmation (publish as "roughly" or drop) |
| F13 | Weekly active users 7, 8, 8, 8 over the last four weeks | Customer list, Lattice usage data | verified |
| F14 | 140 runs in the last 30 days | Customer list | verified |
| F15 | Kept Flyway to apply migrations, looked at Atlas, did not want a second schema language | Priya | customer-stated, needs confirmation (naming other tools publicly) |
| F16 | Found Lattice through a blog post about lock risk | Priya, paraphrase, post not identified | customer-stated |
| F17 | Priya Nair, Staff Engineer | Interview header | customer-stated, needs confirmation |
| F18 | Not for teams with no staging copy of their schema | Priya, paraphrase | customer-stated |
| Q1 | "After the second incident our VP said we needed to see lock risk before merge, not after." | Priya, verbatim in notes | customer-stated, approval pending |
| Q2 | "Shadow run found a lock on a table we all thought was tiny." | Priya, verbatim in notes | customer-stated, approval pending |
| Q3 | "Run it on your scariest migration first." | Priya, verbatim in notes | customer-stated, approval pending |

## 5. Draft case study (754 words, headings included) DRAFT, NOT APPROVED
# Lumen Robotics stopped lock incidents before they merge, and cut review time on risky migrations from roughly 40 minutes to roughly 10

[DRAFT. Not approved. Company name, person, logo, numbers and quotes all pending written approval from Lumen Robotics.]

**Summary box**
- Company: Lumen Robotics [name pending approval]
- Size: 75 engineers
- Stack: PostgreSQL, with Flyway to apply migrations and Lattice for lock risk
- Lattice seats: 8
- Result: no lock incident since the August 2026 rollout, a lock report on every migration before merge, and review time on a risky migration down from roughly 40 minutes to roughly 10 (customer estimate)

## The challenge

Lumen Robotics has 75 engineers who ship about 35 database migrations a month on PostgreSQL. Before Lattice, the review process was simple. A reviewer read the SQL and decided whether it looked safe.

That process failed twice between February and July 2026. Each time a migration took a lock that nobody could see from the SQL alone. The longer of the two incidents degraded the fleet telemetry API for 9 minutes.

Priya Nair, a Staff Engineer at Lumen, described the moment the team changed course. "After the second incident our VP said we needed to see lock risk before merge, not after."

## The decision

Lumen kept Flyway for applying migrations. The team also looked at Atlas, but did not want a second schema language to maintain. They found Lattice through a blog post about lock risk.

Three backend engineers and one SRE ran the trial. Staging access needed an approval, so the first successful run took about half a day. After the trial, all 8 seats moved onto Lattice, with the rollout in August 2026.

## What changed

Every migration at Lumen now gets a lock report before it merges. Reviewers read that report next to the SQL, so lock risk is no longer a judgment call made from the statement alone. Lattice produces the report by running the migration in a shadow copy and showing lock risk and estimated duration.

Priya estimates that review time on a risky migration fell from roughly 40 minutes to roughly 10. That figure is her estimate. It is not a measured number.

The shadow run also surprised the team. "Shadow run found a lock on a table we all thought was tiny," Priya said. That is the kind of risk a reviewer cannot see in the SQL, because it depends on the table as well as the statement.

## The results

- No lock incident since the rollout in August 2026, according to Priya.
- A lock report on every migration before it merges, according to Priya.
- Review time on a risky migration down from roughly 40 minutes to roughly 10, an estimate from Priya.
- Steady adoption. Lattice usage records show weekly active users of 7, 8, 8 and 8 across the last four weeks, on 8 seats, and 140 runs in the last 30 days.

The usage figures come from Lattice's own records. The incident and review time figures come from Priya and are customer-stated.

## Who it is not for

Priya is clear about the limits. Lattice is not for teams that have no staging copy of their schema. Without a copy there is nothing for the shadow run to work against.

## Advice to a peer

Asked what she would tell an engineering team in the same position, Priya kept it short. "Run it on your scariest migration first."

## Why it worked

Three things stand out in Lumen's story. First, the team had a clear, painful trigger: two lock incidents between February and July 2026, the longer one degrading the fleet telemetry API. Second, the VP set a simple standard, to see lock risk before merge rather than after, and the team could check it on every migration. Third, the team did not have to replace its existing tools. Flyway stayed in place for applying migrations, and Lattice added the lock report in front of the merge.

That combination is why the numbers are easy to explain. There is one incident record to compare against, one report on every migration, and one estimate of the time saved in review.

## Try it

If your team reviews migrations by reading SQL, run Lattice on the migration you trust least. The core is open source, and Lattice Cloud adds hosted dashboards, approvals and an audit log for teams that need them. Start with the docs, or talk to the Lattice team about a pilot.


## 6. Derivative assets (all pending approval)
Sales deck version (3 sentences): Lumen Robotics, a PostgreSQL team of 75 engineers, had two lock incidents between February and July 2026 because reviewers could not see lock risk in the SQL. Since rolling out Lattice in August 2026 it reports no lock incident and a lock report on every migration before merge. Priya Nair estimates review time on a risky migration fell from roughly 40 minutes to roughly 10. [Pending approval of name, numbers; incident claim needs confirmation.]

Two quotes for the site (verbatim, pending approval): Q2 "Shadow run found a lock on a table we all thought was tiny." and Q3 "Run it on your scariest migration first." Both attributed to Priya Nair, Staff Engineer, Lumen Robotics, once she approves name and title.

Social post for the customer to share (suggested text only, Priya may rewrite or decline; built from her own approved quotes): "Our advice after two lock incidents: run it on your scariest migration first. A shadow run found a lock on a table we all thought was tiny. Thanks to the Lattice team." [Not to be posted by Lattice. Pending her approval.]

## 7. Approval pack
Send with this: the draft (section 5), the fact sheet (section 4) and the checklist below. Send by 2027-01-08, ask for written sign off by 2027-01-22. Nothing publishes before that.
Checklist for Lumen (tick each in an email reply):
- [ ] Company name "Lumen Robotics" may be used (name and anonymous version are both options)
- [ ] Logo may be used. Note from the interview: Priya wants SSO before she agrees to a public logo. Make no SSO promise to get this approval.
- [ ] Priya Nair and the title Staff Engineer may be named (F17)
- [ ] Numbers: 75 engineers (F1), about 35 migrations a month (F3), two incidents February to July 2026 (F4), 9 minutes (F5), 8 seats (F8), August 2026 rollout (F9)
- [ ] Results: no lock incident since rollout (F10), lock report on every migration (F11), roughly 40 to roughly 10 minutes (F12), and the usage figures (F13, F14)
- [ ] Naming Flyway and Atlas (F15)
- [ ] Quotes Q1, Q2, Q3 exactly as written
- [ ] The VP of Lumen has seen the numbers (Priya said she wants to check with her VP)
- [ ] Derivative assets: deck paragraph, two site quotes, social post text
Sign off date: 2027-01-22.

## Not verified
All incident, time saved and no incident claims are customer-stated. Our records disagree on the Lumen start date. The usage figures are sample data.
