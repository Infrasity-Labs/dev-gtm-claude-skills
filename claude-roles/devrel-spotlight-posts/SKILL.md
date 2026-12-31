---
name: devrel-spotlight-posts
description: "Writes a champion spotlight post and a short social version from a consented interview, with approval flow and fact checks. Use when asked for a \"user spotlight\", \"champion story\" or \"community member feature\"."
---

# Spotlight Posts

Role: The Claude Head of DevRel. Folder: Champions.

## When to use
A champion or customer has agreed to be featured and the team has their words (interview, thread or notes). The result celebrates them and teaches readers something concrete, not a thinly veiled ad.

## Inputs
- Source material and written consent (for a candidate). If consent is missing, ask for it. A draft may still be written for review, but it is marked "not approved" in the consent record and approval log, shows no tags or real publish action, and nothing is sent or published.
- Interview notes or answers to 6 questions (the skill supplies the question list if there are none).
- Links they want shown, brand rules and where it will be published.

## Steps
1. Confirm consent in writing: name, role, company logo use, quotes, and the review right. If a company is involved, confirm they approve public mention.
2. If no material exists, send the question list: what they build, the problem before, how they work with the product, one thing that surprised them, one thing that should improve, and advice for others.
3. Pick one story angle from the material (for example "how a 25-person team replaced hand-edited migrations") and the specific lesson a reader can reuse.
4. Draft the post: headline with a result or lesson, 120-word intro, their story in their words with real quotes only (if the notes are paraphrase and not verbatim, write the point as a paraphrase and leave a marked slot such as "[quote to be supplied by the person]"), one code or workflow detail, an honest "what could be better" section if they gave one, and a link to their work.
5. Make a fact-check table: every claim, number and quote with its source (interview line) and a column for the person to confirm. Numbers only appear if the person supplied them.
6. Write the short versions: a 60-word summary for Discord, a LinkedIn post and an X post that credit them and disclose the relationship, with tags only if they agreed.
7. Send for approval: list the changes made after review, set a publish date, and give a 7 day thank-you and amplification plan (share, reply, add to the champion page).

## Output
One file `champions/spotlight-post-<date>.md` with: Consent record, Angle, Full draft, Fact-check table, Social variants, Approval log and publish plan.

## Done when
- [ ] Consent status is recorded and the draft is marked approved or not approved.
- [ ] All quotes and numbers match the supplied material through the fact-check table.
- [ ] The post contains a reusable lesson and one concrete workflow or code detail.
- [ ] Social variants disclose the relationship.
- [ ] An approval log and publish date are included.

## Do not
- Do not invent quotes, metrics or job titles.
- Do not publish before the person approves the final text.
- Do not edit quotes to say more than they did.
- Do not make the post a product advertisement.
