---
name: cmo-messaging-doc
description: "Produces a messaging document with positioning statement, value pillars with proof, objection answers and ready-to-use copy for homepage, README and launch posts. Use when someone says 'write our messaging', 'we cannot explain what we do' or 'tighten our positioning'."
---

# Messaging Doc

Role: The Claude Devtool CMO. Folder: Positioning.

## When to use
The team describes the product three different ways across the site, README and sales calls. They have a product brief and ideally an ICP. This skill gives them one source of truth that every writer can copy from.

## Inputs
- Product brief. If missing, ask for the product category, main capability and top two competitors.
- ICP or target reader. If missing, state the assumption (for example 'backend engineers and platform leads') and carry on.
- Competitor names. If missing, use the three most cited in the brief and research them.
- Existing homepage or README copy, if any, to extract current claims.

## Steps
1. Collect every current claim about the product from the brief and any copy supplied. Mark each claim as provable (with a link, number or demo) or unproven.
2. Open the homepage or docs intro of 2 or 3 named competitors and record their headline and sub-headline with URLs. You need this to avoid saying the same thing.
3. Fill the positioning statement: 'For [ICP] who [pain], [product] is a [category] that [key benefit]. Unlike [alternative], it [differentiator].' The differentiator must be provable in a demo within 2 minutes.
4. Write 3 value pillars. For each: a 6 word headline, one sentence of explanation, one proof item (number, demo step, docs link) and one technical detail a developer will check. Drop any pillar with no proof and list it under 'claims to earn'.
5. Write the objection list (at least 5): trust, switching cost, lock-in, security, price, 'we can script this ourselves'. Give a short honest answer for each, including where the product is not the right choice.
6. Produce copy blocks: a 10 word tagline, a 25 word description for GitHub and directories, a 50 word description for a launch post, a 2 sentence cold intro and a homepage hero (headline plus sub-headline plus primary call to action).
7. List banned words (for example 'seamless', 'revolutionary', 'enterprise-grade' with no proof) and replace each with a concrete statement.
8. Re-read every sentence and confirm that a developer could test it.

## Output
Write `positioning/messaging-doc-<date>.md` with sections: Positioning statement, Competitor headlines (URLs), Pillars table (headline, explanation, proof, technical detail), Claims to earn, Objections and answers, Copy blocks (tagline, 25 words, 50 words, hero, cold intro), Banned words.

## Done when
- [ ] The positioning statement names the ICP, the pain, the category and a differentiator that can be demoed.
- [ ] Each of the 3 pillars has a proof item and a technical detail; unproven pillars are moved to Claims to earn.
- [ ] At least 5 objections have honest answers, including one that says when not to buy.
- [ ] All five copy blocks exist and respect their word limits.
- [ ] Competitor headlines are quoted with the URL of the page opened.

## Do not
- Do not claim benchmarks, customer counts or security certifications that are not in the inputs.
- Do not use superlatives such as 'best' or 'fastest' without a cited test.
- Do not quote competitor pages you did not open.
- Do not write copy that only works for non-technical readers.
