# Example run: Proposal Drafts

A recorded run of `/chief-proposal-drafts` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Write the proposal for Brightline today. Lee needs it by Thursday 2027-02-04.

## The result

# Proposal draft: Brightline Payments, prepared 2027-02-01 (draft for founder review, based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or any account was opened. All data is FICTIONAL sample data for Lattice and its fictional buyer. Price and cost figures are sample inputs, not market data. No competitor prices were used or verified.

Nothing has been sent. The founder reviews first.

## 1. Your situation
Lee Park told us: "We have 36 backend engineers across three teams and every schema change goes through a manual review that takes days." And: "Our DBAs will want the lock risk numbers per migration before they trust anything." You run PostgreSQL in production and MySQL in two legacy services, and you have budget approval this quarter.

## 2. Outcomes and how we measure them
Outcome: schema changes reviewed in less time with lock risk shown per migration before anyone applies it. Success measure: average review time per migration and the share of migrations with a lock estimate before apply. Baseline: not yet measured at Brightline (to be captured in the first two weeks); the target is to be agreed with Lee.

## 3. Scope
Included: Lattice Cloud for 36 seats for 12 months, including hosted dashboards, approvals and audit log; rollout planned team by team (level of onboarding support: founder to confirm); PostgreSQL production use and MySQL for the two legacy services.
Excluded: SQLite (beta), custom integrations, any security certification claims not confirmed below, work outside Lattice Cloud.
Assumptions: Brightline provides a staging database copy and a named reviewer for security; the 36 seats are the 36 backend engineers; the contract starts 2027-03-15.
Needed from you: the security review owner, a staging copy, DBA contacts for the lock risk review.
Roadmap note: the shadow run feature in Lattice 1.0 is planned; no date is promised in this proposal.

## 4. Timeline (starting from the proposed start 2027-03-15)
| Date | Step |
|---|---|
| 2027-02-04 | Proposal sent |
| 2027-02-09 | Security review call (calendar-next-week.csv, if confirmed) |
| 2027-02-25 | Acceptance by this date to hold the price and start date |
| 2027-03-15 | Start: onboarding of the first team on PostgreSQL |
| 2027-03-29 | Second and third teams onboarded (proposed) |
| 2027-04-15 | First review of results against the success measure (proposed) |

## 5. Pricing
| Option | Scope and term | Arithmetic | Total |
|---|---|---|---|
| A. Pilot | one team, 12 seats, 3 months | flat pilot price | 600 USD |
| B. Full, billed monthly | 36 seats, 12 months | 36 x 40 x 12 | 17,280 USD (1,440 per month) |
| C. Full, prepaid | 36 seats, 12 months, 10 percent prepay discount | 17,280 x 0.90 | 15,552 USD |

List price 40 USD per seat per month (Lattice product brief). Price valid until 2027-02-25 (proposed expiry, founder to confirm). No other discounts are offered in this draft.

## 6. Security and risk
Security review: your team asked "do you have a SOC 2 report?" and no answer is recorded. This proposal makes no certification claim. Open questions for Brightline: which security questionnaire format you use, who owns it, and your data residency needs. Facts the founder must supply before sending: security status, data handling description, support response commitments.

## 7. Next steps and acceptance
Reply by email to accept an option by 2027-02-25. Next: security review call, then order form. Terms (payment schedule, cancellation): to be set by the founder.

## 8. Cover email (under 120 words)
Subject: Lattice Cloud proposal for Brightline
Hi Lee, thank you for the time last week. The proposal is attached: 36 seats on Lattice Cloud for 12 months, with approvals and audit log, at 15,552 USD prepaid (17,280 USD at list), plus a one-team pilot at 600 USD if you want to start smaller. I have listed the open security questions in section 6 and I would like to set up the review call. Pricing holds until 2027-02-25. Please tell me what else your DBAs and CTO need to decide. Thanks, [founder]

## 9. Pre-send checklist (facts not confirmed)
- [ ] Security status and answer to the SOC 2 question.
- [ ] Contract terms: payment, cancellation, term length.
- [ ] Price expiry date 2027-02-25 (proposed).
- [ ] Level of onboarding support to promise.
- [ ] Whether the 12 seat pilot cap is acceptable.
- [ ] Whether the security review call on 2027-02-09 is booked.
- [ ] Timeline dates after 2027-03-15 (proposed).
- [ ] Decision maker: CTO name unknown.
- [ ] That 10 percent prepay discount is authorised for this buyer.
