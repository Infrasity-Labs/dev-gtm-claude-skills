---
name: devrel-cfp-abstracts
description: "Writes conference CFP submissions: titles, abstracts, outlines, speaker bio and organiser notes tailored to one event. Use when asked to \"write a CFP\", \"submit a talk\" or \"abstract for this conference\"."
---

# CFP Abstracts

Role: The Claude Head of DevRel. Folder: Talks & Events.

## When to use
An event with an open call for proposals is chosen (see the event shortlist) and a speaker has a topic or story. Use it to produce a submission that reads as useful learning, not a product pitch.

## Inputs
- Event name, CFP URL and submission form fields. If no URL, ask for it; fetch the page and read the guidelines, tracks, talk lengths and review criteria.
- Speaker details and talk idea. If missing, propose 3 ideas from the pain map.
- Real experience and data the speaker can share. If missing, say which claims need evidence.

## Steps
1. Open the CFP page and record its URL. Extract: tracks, formats, lengths, audience level, vendor or sales pitch policy, anonymised review or not, deadline and notification date.
2. Read 3 talks from the last edition if the site lists them, record URLs, and note what gets accepted: topics, titles, style.
3. Write 3 title options (under 70 characters) that name a problem or lesson. No product name unless the event welcomes it.
4. Write the abstract within the event limit. If the page states no character or word limit, say so, keep the abstract under 1,500 characters and tell the user to check the form. Cover the problem the audience has, the experience behind the talk, what they will learn (3 takeaways written as skills), and the level. Follow the event rule on vendor content and state the speaker affiliation in the bio.
5. Write the organiser-only notes: outline in 5 to 7 timed sections, demo or code involved, what the speaker brings that is new, links to past talks or posts, and technical needs.
6. Write a bio of 60 words and a short version of 25 words, in third person, with the employer disclosed.
7. Check against the event's own review criteria from the CFP page (use relevance, novelty, speaker fit and clarity if none are listed). Score the draft 1 to 5 on each with a sentence, and fix anything below 4 by cutting or narrowing the claim. If a low score can only be fixed with facts the speaker has not supplied (past talks, real incidents), keep the score honest and list exactly what the speaker must add.

## Output
One file `talks-and-events/cfp-abstracts-<date>.md` with: Event rules summary (with URL), Title options, Abstract, Organiser notes and outline, Bios, Self-review table, Submission checklist with deadline.

## Done when
- [ ] Event rules and policy on vendor talks are summarised with the CFP URL.
- [ ] Three title options and one abstract fit the stated length limits.
- [ ] Abstract has three learner-focused takeaways and states audience level.
- [ ] The outline is timed to the stated slot and bios disclose affiliation.
- [ ] A self-review against the event criteria is included.

## Do not
- Do not disguise a product pitch as a talk or hide the affiliation.
- Do not promise live demos or data the speaker does not have.
- Do not exceed character limits or skip required form fields.
- Do not invent past talks, credentials or attendance numbers.
