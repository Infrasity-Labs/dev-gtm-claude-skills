# Example run: Pricing Options

A recorded run of `/chief-pricing-options` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Give me pricing options for Brightline. They want all 36 engineers on Lattice Cloud for 12 months. Package a pilot and a rollout.

## The result

# Pricing options: Brightline Payments, 2027-02-01 (based on sample data)

Scope note: this works only on the files and text the user provided (the-claude-chief-of-staff). No inbox, calendar, bank, CRM or any account was opened. All data is FICTIONAL sample data for Lattice and its fictional buyer. Price and cost figures are sample inputs, not market data. No competitor prices were used or verified.

## 1. Buyer need
Brightline has 36 backend engineers on three teams. Lee Park (Head of Platform): "We have 36 backend engineers across three teams and every schema change goes through a manual review that takes days." Also: "Our DBAs will want the lock risk numbers per migration before they trust anything." They want approvals and audit log, 12 months, start 2027-03-15, and have budget approval this quarter. Value metric: seats (list 40 USD per seat per month).

## 2. Options
| | Option 1 Pilot | Option 2 Core | Option 3 Full |
|---|---|---|---|
| Scope | one team, 12 seats (proposed seat cap) | all 36 seats | all 36 seats |
| Term | 3 months | 6 months, billed monthly | 12 months |
| Excluded | the other two teams; 12 month commitment | 12 month price protection | nothing beyond standard terms |
| List price | 12 x 40 x 3 = 1,440 | 36 x 40 x 6 = 8,640 | 36 x 40 x 12 = 17,280 |
| Offered price | 600 flat (standard pilot price in the brief) | 8,640 (no discount) | 15,552 prepaid, 10 percent off (17,280 x 0.90) |
| Cost to serve | 540 | 3,240 | 6,480 |
| Gross margin | 60 / 600 = 10.00 percent | 5,400 / 8,640 = 62.50 percent | 9,072 / 15,552 = 58.33 percent |

Cost to serve arithmetic: cloud 6 USD per seat per month plus support (1.5 hours per month per 10 seats at 60 USD per hour = 9 USD per seat per month) = 15 USD per seat per month. Pilot 15 x 12 x 3 = 540. Core 15 x 36 x 6 = 3,240. Full 15 x 36 x 12 = 6,480.
Margin flag: every option is below the proposed 70 percent threshold (a proposal, not company policy). At list price the margin is (40 - 15) / 40 = 62.50 percent, so the threshold cannot be met on these cost assumptions. The pilot margin is 10.00 percent: treat it as an acquisition cost (pilot fee 600 vs list 1,440 for the same scope).
The 12 seat pilot cap is a proposal to make the pilot margin computable; confirm before quoting.

## 3. Discount rules (from the founder's sample policy) and floor
- Up to 10 percent for 12 month prepay: Option 3 uses it (15,552).
- Case study rights are worth a further 5 percent: 17,280 x 0.85 = 14,688 (34.00 USD per seat per month), only if Brightline agrees in writing.
- Floor: 30 USD per seat per month = 36 x 30 x 12 = 12,960 for 36 seats and 12 months. The floor is above cost to serve (15 USD per seat per month), so it does not go below cost. Margin at the floor = (30 - 15) / 30 = 50.00 percent.
- Proposed (not policy): the 600 pilot fee is credited against Option 3 if signed within 30 days.

## 4. Anchor and expected choice
Show Option 3 at list (17,280) first: it matches what Lee asked for (36 engineers, 12 months) and anchors the conversation, then present the 10 percent prepay. Expected buy: Option 3 prepaid at 15,552, because Lee has budget approval this quarter that slips to Q3 and a 36-seat rollout is what he described. Option 1 is the fallback if the security review stalls the full commitment.

## 5. One-sentence explanations
1. Pilot: prove the lock risk numbers on one team for 3 months before committing.
2. Core: all 36 engineers on a flexible 6 month term.
3. Full: all 36 engineers for a year at the best rate, with approvals and audit log.

## 6. Discovery questions (budget without asking directly)
1. "What does the manual schema review cost you in engineering hours per month today?"
2. "What was the approved budget earmarked for: tooling, headcount, or something else?"
3. "If Lattice worked, what would you stop paying for or doing?"

Competitor prices: none used (not verified, not needed).
