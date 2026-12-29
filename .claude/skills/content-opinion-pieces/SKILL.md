---
name: content-opinion-pieces
description: "Drafts a sharp, defensible opinion post for a technical audience, with a clear thesis, steelmanned counterarguments and evidence. Use when asked \"write a hot take that is still credible\", \"opinion piece on X\" or \"contrarian post for our blog\"."
---

# Opinion Pieces

Role: The Claude Content Engineer. Folder: Founder Voice.

## When to use
The founder or team holds a real position, such as migrations should be tested against production-sized data, and wants to publish it. An opinion piece earns attention only when it is specific, supported and fair to the other side.

## Inputs
- The position and who holds it. If missing, ask for the claim in one sentence.
- Evidence available: incidents, experiments, data, public references.
- Audience and channel. Assume backend engineers, blog first and community second.

## Steps
1. State the thesis as a falsifiable claim ("A down migration that never runs in CI is not a rollback plan"). Test it: can someone reasonably disagree? If not, sharpen it.
2. List the strongest counterarguments, as the best opponent would. Open 3 to 5 sources that make them: posts, docs, threads. Record the URLs.
3. Collect evidence for the thesis: a real incident, a reproducible experiment, cited public data. Run any experiment you can (for example a local database) and report the exact version, command and result, labelled as run on your machine. Mark anything you did not run as proposed. Never fabricate a story or borrow the founder's incident as your own.
4. Outline: the scene or claim, the common belief, why it fails with evidence, the steelman of the other side and where it holds, what to do instead, what would change your mind.
5. Draft with a direct headline, short paragraphs, no insults of named people or products. If a product is criticised, apply the fair claims standard and cite the source.
6. Add a disclosure where the thesis benefits the product ("we make a tool in this space").
7. Create a risk review: lines that could be quoted out of context, claims that need sign-off, and a plan for replying to critics.

## Output
Write `founder-voice/opinion-piece-<date>.md` with thesis, draft, counterargument sources with URLs, evidence list marking run or proposed, disclosure line and risk review.

## Done when
- [ ] The thesis is a single falsifiable sentence near the top.
- [ ] At least 3 opposing sources were opened and the strongest counterargument is steelmanned.
- [ ] Evidence is real or labelled proposed, never invented.
- [ ] The piece states what would change the author mind.
- [ ] A disclosure line is included where the product benefits.

## Do not
- Do not attack individuals or misrepresent named tools.
- Do not inflate with fake statistics.
- Do not claim consensus you did not check.
- Do not drop the other side to be louder.
