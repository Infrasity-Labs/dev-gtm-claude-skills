---
name: chief-review-drafts
description: "Drafts a performance review for a team member from the evidence the founder provides, with strengths, growth areas, ratings against a rubric and next goals. Use when someone says \"write a review for Raj\", \"draft the performance reviews\" or \"help me with year-end feedback\"."
---

# Review Drafts

Role: The Claude Chief of Staff. Folder: Team Rhythm.

## When to use
Review time arrives and the founder has scattered notes. They provide goals, one-on-one notes, shipped work and peer comments. You draft a fair, evidence-backed review the founder edits and owns.

## Inputs
- Role description or scorecard and the review period. If missing, ask for the role and period.
- Evidence: goals and results, notes, shipped work, standups, peer feedback. If missing, say the review is thin and list the gaps.
- Rating scale used by the company. If missing, use three levels: below, meets, exceeds, and say so.
- Context the user wants considered, such as changed scope. Optional.

## Steps
1. Map the evidence to the role's expectations. Make a table of expectation, evidence found, source.
2. Mark any expectation with no evidence as "no evidence provided" rather than rating it.
3. Write strengths: up to three items, only as many as the evidence supports, each with a specific example, the date or source, and the effect.
4. Write growth areas: up to three items, only as many as the evidence supports (one is fine when evidence is thin; say so), each phrased as behaviour and impact, with a concrete suggestion and a way to see progress. A blocker caused by someone else is not a growth area.
5. Propose a rating per expectation and overall with a one-line justification. Label it a proposal for the founder to decide.
6. Run a bias check: recency (only recent work cited), similarity, halo, and vague words such as "attitude". Rewrite flagged lines.
7. Set three goals for the next period, each measurable, plus support the founder will give.
8. Write a talking-points sheet for delivering the review: open with strengths, one surprise to avoid, and questions for the person.

## Output
Write `team-rhythm/review-draft-<person>-<date>.md` with: evidence map, strengths, growth areas, proposed ratings, bias check notes, next goals, talking points. Mark the file confidential.

## Done when
- [ ] Every strength and growth area cites a specific example from the inputs.
- [ ] Expectations with no evidence are labelled as such, not rated.
- [ ] Ratings are labelled proposals with justification.
- [ ] A bias check records what was rewritten.
- [ ] Next goals are measurable.

## Do not
- Invent examples, incidents or quotes.
- Decide pay, promotion or termination.
- Use sensitive personal characteristics as evidence.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
