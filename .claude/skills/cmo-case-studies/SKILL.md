---
name: cmo-case-studies
description: "Produces a customer case study from an interview or notes, with problem, approach, measured results, quotes and a permission checklist, in a developer-credible format. Use when someone says 'write a case study', 'turn this customer call into a story' or 'we need proof for the site'."
---

# Case Studies

Role: The Claude Devtool CMO. Folder: Website.

## When to use
A design partner or paying team is happy and the company needs proof that engineers believe. The user has call notes, a transcript or answers from the customer. Every number and quote must be approved by the customer.

## Inputs
- Interview transcript, notes or written answers. If missing, produce an interview guide with 12 questions as the only output and stop; do not draft a case study.
- Customer name and permission status. If the status is missing or partial, write the draft anonymised (for example 'a 120 engineer fintech') only within what the customer agreed to, and mark everything else 'needs approval'. Never write a guessed name as if it were consent.
- Product facts.

## Steps
1. Check permission first: has the customer agreed to be named, quoted and have numbers published? Record who and when. If not, use an anonymised version and mark it 'needs approval'.
2. Extract facts from the notes with quotes and timestamps: team size, stack, the situation before, why they looked, what they tried, why they chose this, how rollout went, and measured results. Separate customer claims from verified metrics.
3. Find the numbers that matter (time per migration, incidents, review time) with before and after and their source (customer dashboard, their statement). Never compute or infer values that the customer did not give; put each gap in a 'Follow-up questions' list in the output and leave the draft text marked '[pending: <question>]'.
4. Write the structure: a headline with the result, a summary box (company, size, stack, result), The problem, Why they chose it (including alternatives considered), How they implemented it (commands, configuration, timeline), Results, What is next, and a technical appendix with a snippet or an architecture note.
5. Choose 2 or 3 direct quotes that are specific and technical, copied verbatim from the notes. Add name and role only as approved; if attribution is not approved, write '[attribution pending]' and ask in the approval email. A config snippet shared for internal use may appear in the appendix only marked 'not approved for publication', with hostnames replaced by placeholders.
6. Write a customer review checklist and an approval email: every number, quote and claim listed for confirmation. The email is a draft for the user to send; do not send it.
7. Derive 5 reusable assets: a tweet length proof point, a homepage quote, a sales slide, a README line and a docs link, all marked 'after approval'.

## Output
Write `website/case-study-<customer-slug>-<date>.md` with the permission status at the top, the draft, a claims and numbers table (claim, source in the notes with timestamp, approval status), follow-up questions, the approval email and the derived assets.

## Done when
- [ ] Permission status is recorded at the top.
- [ ] Every number and quote maps to a source in the notes in the claims table.
- [ ] The structure includes the alternatives considered and a technical appendix.
- [ ] The approval email lists each claim to confirm.
- [ ] Missing data is asked for as follow-up questions, not filled.

## Do not
- Do not invent customers, quotes or metrics.
- Do not publish before the customer approves.
- Do not exaggerate results or imply causality that the customer did not state.
- Do not name the customer without written consent.
