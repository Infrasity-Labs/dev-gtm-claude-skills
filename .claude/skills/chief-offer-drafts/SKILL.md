---
name: chief-offer-drafts
description: "Drafts an offer package for a founder to review: offer letter outline, compensation options, a call script, and an objection plan. Use when someone says \"draft the offer\", \"prepare the offer call\" or \"how do I close this candidate\"."
---

# Offer Drafts

Role: The Claude Chief of Staff. Folder: Hiring.

## When to use
A candidate has passed the bar and the founder must make an offer. They provide the role, the budget and the candidate's signals. You draft the offer materials and flag legal and tax matters for professional review.

## Inputs
- Role, level, location, start date and the budget band. If missing, ask; never invent compensation.
- Candidate signals: current compensation if shared, competing offers, motivations, concerns, from notes. If missing, say "no signals provided".
- Company equity policy and benefits as provided. If missing, leave them as "to be confirmed by the founder".
- Cash runway from `cash.csv` if the user wants the cost view. Optional.

## Steps
1. Summarise the candidate's motivations and concerns from the notes in five lines, with quotes where available.
2. Lay out two or three compensation packages within the stated band, for example more cash versus more equity, with the monthly company cost and fully loaded annual cost labelled as an estimate with the loading assumption stated.
3. Check affordability if cash data was provided: state whether burn is gross spend or net of revenue, recompute it from the columns, and report any gap between the ledger and the closing balance. Then give extra monthly cost as a percent of monthly burn, and runway change in months. Show the arithmetic.
4. Write the offer letter outline: role, start date, compensation, equity terms as provided, contingencies, expiry date. Mark a line "legal review required" for anything contractual.
5. Write the call script: opener, the offer in one sentence, how to pause, three motivations to tie back to, and a request for a decision date.
6. List the likely objections (cash, equity, title, remote, timing) with a prepared response and the maximum flexibility the user has authorised. If none, leave "to be set by the founder".
7. Write the follow-up email to send after the call with the offer summary and a clear deadline.

## Output
Write `hiring/offer-draft-<role-slug>-<date>.md` with: candidate summary, package options with costs, affordability check, offer letter outline, call script, objection plan, follow-up email, items needing legal or tax review.

## Done when
- [ ] Package options stay within the user's stated band.
- [ ] Costs show assumptions and arithmetic.
- [ ] The offer letter outline flags contractual items for legal review.
- [ ] The call script includes a requested decision date.
- [ ] The objection plan has a response per likely objection.

## Do not
- Present a draft as a legally binding offer.
- Pressure with false deadlines or fake competing offers.
- Invent compensation or equity numbers outside the provided band.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
