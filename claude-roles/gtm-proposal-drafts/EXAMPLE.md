# Example run: Proposal Drafts

A recorded run of `/gtm-proposal-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Dev at Northwind said 600 is nothing and he can approve the pilot. Write the proposal so I can send it with the pilot outline.

## The result

# Proposal: Lattice Cloud pilot for Northwind Freight (FICTIONAL, based on sample data)

Prepared 2026-12-29 for Dev Rao, Head of Platform, Northwind Freight. From Maya Ortiz, founder, Lattice. Draft for legal review before sending.

## Executive summary (for the VP of Engineering and anyone reading alone)
1. Problem, in Dev's words: an index build on the orders table "held a lock for eleven minutes" and "Checkout was degraded"; "the reviewer could not see the lock risk from the SQL."
2. Offer: Lattice will provide Northwind Freight's platform team with a three month Lattice Cloud pilot, including shadow runs of risky migrations on a copy of your schema, starting after your security review and not before the 15th, for a flat 600 USD excluding tax.
3. Goal agreed on the call: "every risky migration gets a lock report before it merges" and "no lock incident for a quarter."
4. Constraints respected: no production data is needed (a copy of the schema only) and security reviews a one page note before anything starts.
5. Decision: Dev can approve this on the team card (under the 10k a year threshold). Any later contract over 10k a year goes to the VP of Engineering.

## 1. The problem and the outcome you asked for
Six weeks before the call, an index build on the orders table held a lock for eleven minutes and checkout was degraded. Four engineers and Dev were involved, "lost most of the night" rolling back by hand. The cost in money was not quantified on the call, so none is stated here. The team has about 30 migrations a month, "maybe two or three are scary", and those are reviewed "by gut feel." You asked for: "Every risky migration gets a lock report before it merges. No lock incident for a quarter."

## 2. The proposal in one sentence
Lattice will provide Northwind Freight's platform team with a three month Lattice Cloud pilot, including a shadow run of risky migrations on a copy of your schema, starting once your security review is complete and not before the 15th, for a flat 600 USD.

## 3. Scope
Included:
- Lattice open source core (Apache-2.0) and Lattice Cloud (hosted dashboards, approvals, audit log) for 3 months.
- Lock risk and estimated duration reports, and shadow runs, for migrations you choose to run through Lattice.
- Databases: PostgreSQL and MySQL are supported; SQLite is in beta. Your database engine was not discussed on the call: to confirm.
- Seats: the pilot is a flat fee. The number of seats was not discussed: to confirm (open item).
- Onboarding help from Maya during the first two weeks (proposed).

Excluded:
- Any production data access. Shadow runs use a copy of your schema only.
- Databases other than PostgreSQL, MySQL and SQLite beta.
- Custom integrations, a support SLA, and anything after the three months unless converted (see section 4).

Northwind provides:
- A named technical contact (proposed: Dev Rao or a person he names).
- A copy of the schema (no production data) and a window for a first shadow run.
- The security reviewer's contact for the one page note.
- A decision on seats and which team members get access.

## 4. Success criteria (reviewed on day 90 of the pilot)
1. Every migration your team classifies as risky during the pilot has a Lattice lock report attached before it merges (target 100 percent; baseline per Sam, "two or three" risky of about 30 a month).
2. No lock-related checkout incident during the pilot (the goal you stated: "No lock incident for a quarter").
3. At least one shadow run completed on a copy of your schema within 10 business days of the pilot start (proposed target).
4. A short joint review of what the reports caught or missed, with a written yes or no on continuing.
Review date: day 90 after the start date. The start date is not fixed yet; illustrative example: if the pilot starts on 2027-01-19 the review is on 2027-04-19. The real date is set on acceptance.
If met: conversion to Lattice Cloud at 40 USD per seat per month (list price), annual term proposed, no pilot credit offered unless Maya agrees one in exchange for a longer term (not offered here). Illustration only: 10 seats for 12 months is 4,800 USD per year, under the 10k threshold you mentioned; above 10k a year the VP of Engineering signs.

## 5. Price
| Item | Unit | Quantity | Price | Total |
|---|---|---|---|---|
| Lattice open source core | Apache-2.0 license | n/a | 0 USD | 0 USD |
| Lattice Cloud pilot | flat fee for 3 months | 1 | 600 USD | 600 USD |
| **Total** | | | | **600 USD** |

Prices exclude taxes. Billing: one invoice on acceptance (proposed terms, payment net 30, for legal review). Pilot credit: none. Valid for 30 days from the date sent (proposed).

## 6. Security, legal and data
- License: the core is Apache-2.0 (from the product brief).
- Data: the shadow run needs only a copy of your schema, as discussed on the call.
- Security note: the one page note you asked for is not yet available. It will be sent on Friday so that you can put it on the Thursday agenda.
- Certifications (for example SOC 2): none are claimed. Data processing agreement and an SLA: not yet available.
- Legal review: all terms in this document are standard terms proposed by Lattice and are subject to legal review by both parties.

## 7. Timeline (calendar dates not fixed; all steps proposed except where you stated them)
| Step | Who | When |
|---|---|---|
| Send pilot outline and this proposal | Maya | On the day of the call (call date not given) |
| Send one page security note | Maya | Friday (you stated) |
| Security note on agenda | Dev | The Thursday after (you stated) |
| First shadow run on a schema copy | Maya and Dev | After the 15th and after security review (proposed) |
| Pilot start | Both | First business day after security approval, not before the 15th (proposed) |
| Review | Both | Day 90 after start |

Acceptance: reply "approved" to the cover email (Dev can approve under 10k a year on the team card), or sign the order form.

## Appendix: FAQ for the evaluator
- Does it need production data? No, a schema copy is enough for a shadow run.
- What if a check fails when applying? Lattice applies a migration with automatic rollback if checks fail (product brief).
- Which databases? PostgreSQL and MySQL; SQLite in beta.
- Does it replace Flyway? Not verified in this draft: to be answered on the technical call; the call notes record only that Flyway is the current process.
- What if we stop after the pilot? The Apache-2.0 core remains available under its license; Cloud features (dashboards, approvals, audit log) end with the pilot unless converted.

## Cover email (about 70 words)
> Subject: Lattice pilot proposal for Northwind
>
> Hi Dev, attached is the pilot proposal: three months of Lattice Cloud for a flat 600 USD, aimed at your goal that "every risky migration gets a lock report before it merges." Success criteria and the day 90 review are in section 4. The security note follows on Friday for your Thursday agenda. If the scope looks right, reply "approved" and I will send the invoice. Maya

## Assumptions and open items
- Number of seats, database engine and version: not discussed; to confirm.
- Start date and review date: depend on the security review and the month of "the 15th" (not stated).
- Payment terms, validity, annual conversion term: proposed standard terms; legal review needed before sending.
- Security note, DPA, SLA and certifications: not yet available; none claimed.
- Fit with Flyway: not verified.
- The VP of Engineering has not been contacted; a conversion above 10k a year needs that signature.
