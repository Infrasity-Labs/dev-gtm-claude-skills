---
name: gtm-persona-notes
description: "Writes short working notes on each person in a developer product buying group: the champion, the economic buyer and the blocker, covering what they care about, what they fear and what proof they need. Use when asked \"who am I really selling to\", \"write personas\" or \"why does the champion say yes but the deal stalls\"."
---

# Persona Notes

Role: The Claude GTM Co-founder. Folder: ICP.

## When to use
The founder knows the company type to target but keeps losing deals between the engineer who likes the product and the person who pays or approves. They need role-level notes that shape outreach, calls and proposals.

## Inputs
- ICP or buyer profile (for example gtm-buyer-profile output). If missing, ask for the typical titles of the user and the signer.
- Call notes, emails or lost-deal reasons if any. If none, label all notes hypotheses.
- Optional: pricing and security posture, since blockers often come from there.

## Steps
1. List the buying group for this product: champion (daily user), technical evaluator, economic buyer, and blockers (security, procurement, a team whose workflow changes). Use titles seen in the evidence, not generic ones. If the evidence shows one person doing two jobs, merge the roles and say so.
2. For each role open 2 to 3 public sources by people in that role (conference talks, blog posts, community threads, job posts for that team) to learn the language they use. A page counts if the role-holder wrote it or is quoted verbatim in it; say which, and note when the page is vendor-written. Record URLs. Quote at most one short phrase per source, verbatim, attributed by title and company, not by personal name. If no source exists for a role, say so and label that role a hypothesis.
3. For each role write: goal in their words, the metric they are judged on, their fear if this goes wrong, the objection they will raise first, the proof that answers it, and where they spend their reading time. Describe each trait as an observable behaviour (what they review, approve, block or ask for), not an adjective.
4. Map the journey: who learns about the product first, who tests it, who asks for budget, who can veto. Write the handoff artefact the champion needs at each stage (a one-page summary, a security answer sheet, an ROI note).
5. Write 3 sample sentences per role that the founder can use in an email or call, and 3 phrases to avoid.
6. Tag each note evidence (from a call, a quote or a URL) or hypothesis, and list how to test each hypothesis on the next call.

## Output
Write `icp/persona-notes-<date>.md` with one section per role (goal, metric, fear, first objection, proof, reading habits, sample sentences, avoid) followed by the buying journey table and a Hypotheses to test list with Sources.

## Done when
- [ ] Notes cover at least champion, economic buyer and one blocker.
- [ ] Each role has a first objection and a specific proof item that answers it.
- [ ] Every note is tagged evidence or hypothesis, and evidence cites a call or a URL.
- [ ] The journey table names the handoff artefact for each stage.
- [ ] No role description uses vague words without an observable behaviour attached.

## Do not
- Invent quotes or attribute statements to named real people.
- Write cartoon personas with names, ages and stock photos.
- Assume the champion can sign.
- Copy persona text from generic marketing blogs.
