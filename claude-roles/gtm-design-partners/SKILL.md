---
name: gtm-design-partners
description: "Designs and runs a design partner program for a developer product: selection criteria, the deal, a candidate shortlist and an outreach and feedback cadence. Use when a founder says \"find design partners\", \"how do I get my first ten customers\" or \"set up a design partner program\"."
---

# Design Partners

Role: The Claude GTM Co-founder. Folder: First Customers.

## When to use
The product works but has few users. The founder wants 5 to 10 teams who will use it for real, give weekly feedback and become references, in exchange for access and influence.

## Inputs
- Product brief and current design partners if any. If missing, ask how many exist and what they do. Existing partners are not scored; this program recruits the next cohort.
- Candidate sources: signups, community and inbound contacts, the account list from gtm-account-list. If none exist, ask where users come from.
- Paying customers (`customer-list.md`), used only to exclude them from the candidate list.
- ICP from gtm-buyer-profile. If missing, draft the criteria from the brief.
- What the founder can give: roadmap influence, direct support, price lock. If missing, assume direct Slack or Discord access and a price lock.

## Steps
1. Define what you need to learn in the next 90 days as three questions (for example does shadow run replace manual review, what blocks production use, what would they pay).
2. Write 5 selection criteria (fits ICP, live problem now, a named owner who will talk weekly, will run it on real work, agrees to a reference and to share approved usage data) and 5 reject criteria (friend doing a favor, unsupported database, outside the ICP size, no named person, refuses data or a reference).
3. Score every candidate 0 to 2 on five items (ICP fit, evidence of a live problem, named person, has run the tool on real work, budget or decision signal), total 10. Remove anyone who hits a reject criterion and list them separately with the reason. Rank the rest, keep 10 to 15 as the shortlist, and recruit the top 5 to 8. Write the evidence for each row, quoted from the inputs, and mark inferred or self-reported evidence as "confirm on a call". If fewer than 10 candidates pass, show all of them, say how many are missing and add a sourcing plan. Never invent candidates.
4. Write the deal on one page: what they commit (weekly 30 minute call, usage data they approve, a written reference at the end if goals are met), what you commit (response time, a written yes, no or later on each request, price lock for 12 months) and the fee, because paid partners are more committed. Use the price in the brief (for example the flat pilot price), not a new one, and say if the fee is waived and why.
5. Write the outreach message for the shortlist, disclosing that you are the founder and what the program is, in under 120 words. Count the words.
6. Plan the cadence with dates: kickoff, weekly check-in agenda (what did you run, what broke, what is missing), a monthly summary to all partners, a day 45 production checkpoint and a graduation review at day 90.
7. Create a feedback log structure: date, partner, quote, theme, product impact, decision. Write the rule for resolving conflicting feedback (serve the ICP, not the loudest voice).
8. Define success with numbers and a date, for example how many partners reach a production run, convert to paying and give a reference by day 90. Say these are targets, not forecasts.

## Output
Write `first-customers/design-partners-<date>.md` with the learning questions, criteria, scored shortlist, excluded list, the one-page deal, outreach message, cadence, feedback log template, success metrics and a gaps note.

## Done when
- [ ] Three learning questions and 5 selection plus 5 reject criteria are written.
- [ ] The shortlist has at least 10 candidates with the evidence for each.
- [ ] The deal states what each side commits and the fee or the reason for none.
- [ ] The cadence includes weekly agenda and the day 90 graduation review.
- [ ] The success metrics have numbers and a timeframe.

## Do not
- Recruit friends who will not use it.
- Promise roadmap items that are not committed.
- Invent existing partners, candidates, numbers or quotes.
- Treat feature requests from one partner as a roadmap.
