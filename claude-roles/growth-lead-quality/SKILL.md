---
name: growth-lead-quality
description: "Produces a paid lead quality review that scores leads from each campaign by fit and activation, finds junk sources and writes the exclusion and form changes to cut them. Use when asked to \"check lead quality\", \"why are paid leads not converting\" or \"qualified lead definition\"."
---

# Lead Quality

Role: The Claude Head of Growth. Folder: Paid.

## When to use
Paid campaigns produce signups, but sales says they do not fit and activation is low. The team has the lead list with source and a few outcomes, and needs a clear definition of qualified.

## Inputs
- A lead export with source, campaign, email domain, company size or role, activation and outcome (for aggregates for account fields). Missing: ask for the export; without row level data, work from campaign totals and say so.
- The ideal customer profile.
- Sales qualified definition. Missing: propose one and mark it a proposal.

## Steps
1. Write the qualified lead definition as a checklist with 3 to 5 criteria across fit (company size, role, database type), intent (visited pricing or security pages, team size) and activity (ran a shadow run). Include what is disqualifying (personal email, students, competitors).
2. Classify every lead or account: fit A, B or C by the criteria; show the counts. Use only fields that exist; mark absent fields. If the account file has no source field, say the classification sample is not tied to campaigns.
3. Build the quality table by campaign: leads, share fit A or B, activation rate, sales-qualified rate, paid count, and the cost per fit lead. Add sample sizes. If row-level source data is missing, say fit share and cost per fit lead cannot be computed and show activation rate, sales-qualified rate and cost per activated as labelled stand-ins.
4. Identify junk patterns: personal email domains, a single geo or ASN spike, duplicate signups, bot-like timing, campaigns with high signups and no activation. Do not attempt to identify individuals; work at the pattern level.
5. Recommend actions per pattern: audience exclusions, negative keywords, tighter targeting, a role or company-size field only if it is worth the form friction, email domain filters at signup with an override path, and bot protection.
6. Define the feedback loop: weekly sync with sales on qualified decisions, offline conversion import to platforms using the qualified event, not the signup.
7. Set the targets for the next cycle as hypotheses: share of fit A or B, and the cost per fit lead.
8. Return the review.

## Output
Write `paid/lead-quality-<date>.md` with: Qualified lead definition; Classification counts; Campaign quality table; Junk patterns; Recommended exclusions and form changes; Feedback loop; Next cycle targets.

## Done when
- [ ] The qualified definition has 3 to 5 explicit criteria and disqualifiers.
- [ ] The campaign quality table includes counts and cost per fit lead or states why it cannot be computed.
- [ ] Each junk pattern has a specific action.
- [ ] A feedback loop to ad platforms using the qualified event is described.
- [ ] Missing fields are labelled as missing.

## Do not
- Do not identify or profile individuals beyond the pattern level.
- Do not drop the open source audience as unqualified without an argument.
- Do not scrape lead data from behind logins.
- Do not use personal data fields that the user did not provide.
