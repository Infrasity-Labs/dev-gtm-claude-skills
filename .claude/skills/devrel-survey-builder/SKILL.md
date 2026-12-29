---
name: devrel-survey-builder
description: "Builds a short developer survey with question wording, answer scales, distribution plan and an analysis sheet layout. Use when asked to \"send a developer survey\", \"measure satisfaction\" or \"validate the interview themes at scale\"."
---

# Survey Builder

Role: The Claude Head of DevRel. Folder: Developer Research.

## When to use
You have early qualitative signals (interviews, support threads) and need to size them across a larger group, or you need a recurring pulse on developer experience. The audience is Discord members, newsletter readers, GitHub users or customers.

## Inputs
- Research question or interview themes. If missing, ask what decision the survey should inform.
- Audience and channels with estimated reachable size. If unknown, state an assumption and note that response rate is unknown.
- Survey tool (Google Forms, Typeform, Tally). If missing, assume Google Forms.
- Product brief for terminology.

## Steps
1. Write the decision the survey informs in one sentence and list the 3 to 5 numbers or answers that would change what the team does. Cut any question that does not map to one of them.
2. Draft 10 to 14 questions, max 6 minutes to complete: 3 screening or segment questions (role, stack, company size band), 1 task-frequency question, 2 to 3 closed pain questions with a 5-point scale (anchor labels written out), 1 ranked or pick-top-2 list of obstacles built from interview themes plus an "Other" box, and 2 optional open text questions.
3. Check wording against rules: one idea per question, no leading or double-barrelled phrasing, neutral scale anchors, time frames ("in the last 3 months"), and no jargon the audience would not use. List each rewrite you made and why.
4. Add a consent and disclosure header: who runs it, how answers are used, whether anonymous, and an optional email field for follow-up interviews kept separate from answers.
5. Write the distribution plan per channel (newsletter, Discord channel, GitHub discussion, in-docs banner), with the post copy for each, a send date and one reminder. Tell the user to check each community rules on surveys first and to disclose the company in every post.
6. Set sample guidance: state how many responses are enough for directional reads (for example 30 or more per segment) and say results below that are anecdotes, not statistics.
7. Define the analysis sheet: one row per response, column per question, a pivot plan for each key number, and how open text will be coded into themes.

## Output
One file `developer-research/survey-builder-<date>.md` with sections: Decision and key numbers, Questions (numbered, with scale), Wording fixes, Consent header, Distribution plan with copy, Sample guidance, Analysis sheet layout.

## Done when
- [ ] Each question maps to a named decision or key number.
- [ ] The survey has 10 to 14 questions with written scale anchors and an estimated completion time.
- [ ] A consent header names the sender and data use.
- [ ] Distribution copy exists for at least 2 channels and mentions affiliation disclosure.
- [ ] An analysis layout and a minimum-sample warning are included.

## Do not
- Do not fabricate response data or benchmark figures for "typical" satisfaction scores.
- Do not ask for personal data you do not need.
- Do not push the survey into communities that ban surveys or self-promotion.
- Do not write questions that suggest the answer you want.
