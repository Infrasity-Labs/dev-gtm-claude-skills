---
name: gtm-case-studies
description: "Plans, interviews for and writes a customer case study for a developer product, using verified results and approved quotes. Use when a founder says \"write a case study\", \"get a customer story out of Acme\" or \"we need references\"."
---

# Case Studies

Role: The Claude GTM Co-founder. Folder: First Customers.

## When to use
A customer has reached a real result and is willing to be featured, or the founder is about to ask. The founder needs the ask, the interview and the written story to be approved and factual.

## Inputs
- Customer, the result achieved and the evidence (usage data, a quote, a before and after). If missing, ask for the best candidate and what changed for them.
- Interview notes or transcript if the interview happened. If not, produce steps 1 to 3 and 7, and write step 5 as a skeleton with [to confirm] for every missing fact and no quotes, marked DRAFT PENDING INTERVIEW.
- Our own records for the customer (customer list, usage data). If our records disagree with each other or with the customer, mark the fact needs confirmation.
- Permission status for name, logo, quotes and numbers. If unknown, mark every item pending approval.

## Steps
1. Pick the story angle: the buyer's problem, the trigger, the decision, the result. Choose one headline result that is measurable (time saved, incidents avoided, migrations shipped) and note its source and whether it is measured or an estimate.
2. Write the ask email to the customer in under 120 words (count them), stating the time needed (a 30 minute call plus a review, or a short follow-up call plus a review if the interview already happened), what you will do with it, and that they approve every word. Offer an anonymous version as an option.
3. Write the interview guide with 10 questions: before state, how they found the tool, why now, who was involved, alternatives considered, what the first week was like, the specific result with numbers, what surprised them, who it is not for, advice to a peer. If the interview happened, mark each question answered or open and list the follow-up gaps.
4. Build the fact sheet: each claim, number, quote, who said it and the evidence; mark each verified (from our own records), customer-stated or needs confirmation. Give every number and quote its own row.
5. Draft the case study at 600 to 900 words: headline with the result, a summary box (company, size, stack, result), challenge, solution, results, a quote, and a closing call to action. Use their words and quotes exactly. Every number in the draft must have a fact sheet row, and an estimate is written as an estimate. Count the words.
6. Create derivative assets: a 3 sentence version for the sales deck, 2 quotes for the site and a short social post for the customer to share. Build them only from fact sheet items and mark them pending approval.
7. Prepare the approval pack: the draft, the fact sheet and a checkbox list for the customer (name, logo, numbers, quotes), and a date for sign off. Record any condition the customer attached, and do not trade promises for approval.

## Output
Write `first-customers/case-study-<customer>-<date>.md` with the ask email, interview guide, fact sheet, the draft case study, derivative assets and the approval pack. Mark unapproved elements clearly.

## Done when
- [ ] The ask email is under 120 words and states time and approval rights.
- [ ] The interview guide has 10 questions.
- [ ] The fact sheet marks every claim verified, customer-stated or needing confirmation.
- [ ] The draft case study is between 600 and 900 words and every number appears in the fact sheet.
- [ ] An approval checklist covers name, logo, numbers and quotes.

## Do not
- Invent quotes or results or round them up.
- Publish a name or logo without written approval.
- Attribute your own words to the customer.
- Write a story with no number or no before state.
