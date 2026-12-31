---
name: gtm-buyer-profile
description: "Produces a one-page ideal customer profile (ICP) for a developer product, with firmographics, triggers, disqualifiers and the evidence behind each claim. Use when a founder says \"who should I sell to first\", \"define our ICP\" or \"we get signups but nobody pays\"."
---

# Buyer Profile

Role: The Claude GTM Co-founder. Folder: ICP.

## When to use
A founder selling a developer product without a GTM team has signups, design partners or a few customers but no written view of who to chase. Use it before outbound, pricing or hiring decisions, and again whenever win and loss patterns change.

## Inputs
- Product brief or README. If missing, ask for a 3 sentence description of what it does and who uses it.
- Any customer evidence: paying teams, design partners, closed-lost reasons, signup export, call notes. If none, state that the profile is a hypothesis and mark every claim "assumed".
- Current pricing and sales motion (self-serve, founder-led). If unknown, assume founder-led and say so.
- Optional: the 3 best and 3 worst customers by name or description.

## Steps
1. Read the brief and list what the product replaces, what it integrates with and who gets paged when the problem occurs.
2. Build an evidence table from the customer data. Pick best customers by usage and engagement (weekly active users, runs, champion status), not by contract size, and worst by churn risk, stall or no activation. For each, record company size, engineering headcount, stack, who championed, who signed, trigger event, time to first value. Mark gaps "unknown", never fill them. If two sources disagree (for example dates in a lead export and a customer list), show both values, flag the conflict and do not reconcile it.
3. Find the common traits of the best customers and the common traits of the worst (churned, stalled, never activated). A trait counts only if it appears in at least 2 accounts; otherwise label it a hunch. State the count (for example "2 of 3") next to each trait.
4. Write the ICP in four blocks: firmographics (size band, industry, stack), technographics (tools they already run, found via job posts, public repos or call notes), triggers (at least 3 observable events that create urgency, such as an outage, a compliance audit, a platform team forming, a migration), and the buying group (champion, economic buyer, blocker, each as a job title).
5. Write 5 disqualifiers: facts that mean "do not spend founder time" (for example too small to have a platform owner, unsupported database, procurement cycle longer than your runway).
6. Open 3 to 5 public pages (competitor customer pages, job posts, community threads) to sanity check that the profile exists in numbers. Record every URL and what the page actually says; vendor-published case studies are marketing, so note that. If it cannot be confirmed write "not verified".
7. Name the one segment to attack first and the one adjacent segment to ignore for 90 days, with a reason each.
8. List the 5 questions that would most change this profile and how to answer each in the next 2 weeks (calls, data pulls).

## Output
Write `icp/buyer-profile-<date>.md` with sections: Summary (3 lines), Evidence table, ICP (the four blocks), Disqualifiers, First segment and ignored segment, Open questions, Sources (URLs). Each claim is tagged evidence, hunch or assumed.

## Done when
- [ ] The profile names one first segment, not a list of everyone.
- [ ] Every claim is tagged evidence, hunch or assumed, and evidence claims cite a named account or URL.
- [ ] At least 5 disqualifiers and 3 triggers are written in observable terms.
- [ ] The buying group names champion, economic buyer and likely blocker titles.
- [ ] Open questions section has 5 items each with a way to answer it.

## Do not
- Invent customer counts, revenue or company names.
- Describe the market as "any company with a database".
- Treat a single anecdote as a pattern.
- Use persona adjectives (innovative, data-driven) in place of observable traits.
