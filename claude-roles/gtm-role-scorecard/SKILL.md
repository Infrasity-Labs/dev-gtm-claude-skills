---
name: gtm-role-scorecard
description: "Defines a first GTM hire with a role scorecard: mission, outcomes, competencies, must-haves and red flags, plus the decision of which role to hire first. Use when a founder says \"who should my first GTM hire be\", \"write the scorecard\" or \"do I need a salesperson or a DevRel\"."
---

# Role Scorecard

Role: The Claude GTM Co-founder. Folder: First Hires.

## When to use
The founder has been doing all GTM work and has some repeatable motion. Before posting a job they must decide which role fits, what success looks like in 12 months and how they will judge candidates.

## Inputs
- Current GTM motion and what the founder does each week. If missing, ask what takes most hours and what works.
- Budget for salary and the time to first results needed. If missing, assume one hire, a compensation band to be researched, and a 6 month runway window.
- What the founder dislikes or is weak at. If missing, ask.

## Steps
1. Audit the founder's week: list GTM activities, hours, results and whether the activity is repeatable. Mark those that only the founder can do (sales to the first 10 customers, positioning decisions) and those that can be handed off.
2. Compare candidate roles for the first hire: founding account executive, developer advocate, growth or content marketer, solutions or sales engineer, customer success or technical writer. For each list what it solves for this product, when it fails and what it needs to be in place. Pick one first role, with a reasoned argument.
3. Write the mission in one sentence and 3 outcomes for 12 months with numbers that are derived from the current baseline (for example booked calls per month, qualified pipeline, activated accounts), each with how it is measured. If a baseline is unknown, write it as an assumption and add "measure in the first 60 days" instead of guessing.
4. Write the competencies: 6 to 8 with a definition, what good looks like at this stage, and how it can be assessed (a work sample, a reference, a structured question). Include technical credibility with developers, comfort with ambiguity and writing.
5. Write the must-haves and nice-to-haves, and 6 red flags (for example can only work with a big team, no examples of building a pipeline from nothing).
6. Research the market compensation: open at least 3 public job posts or compensation pages for similar roles and record URLs with the stated ranges; if none is published, say not verified. Propose a range and an equity band to confirm with an advisor.
7. Define the first 90 days success markers and the stop rule if the hire does not work.

## Output
Write `first-hires/role-scorecard-<date>.md` with the founder time audit, the role comparison and the chosen role, mission, outcomes, competencies table, must-haves, red flags, the compensation research with URLs and the 90 day markers.

## Done when
- [ ] The founder time audit separates hand-off activities from founder-only ones.
- [ ] At least 4 roles are compared and one is chosen with reasons.
- [ ] Three outcomes have numbers and measures.
- [ ] Six to eight competencies each have how they will be assessed.
- [ ] Compensation research cites at least 3 opened pages or says not verified.

## Do not
- Write a generic job description.
- Invent compensation data.
- Hire for a role the motion cannot yet support.
- List 20 must-haves that nobody has.
