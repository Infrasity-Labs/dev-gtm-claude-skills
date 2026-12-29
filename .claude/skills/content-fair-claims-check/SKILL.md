---
name: content-fair-claims-check
description: "Audits a comparison or marketing page for unsupported, unfair or legally risky claims about competitors and returns a claim-by-claim verdict with fixes. Use when asked \"fact check this comparison\", \"is this claim fair\" or \"review before we publish the vs page\"."
---

# Fair Claims Check

Role: The Claude Content Engineer. Folder: Comparisons.

## When to use
A comparison draft exists and must be safe to publish. The reviewer checks that each claim is true, current, sourced and not misleading. This is an editorial check, not legal advice.

## Inputs
- The page draft (for example the versus page output). If missing, ask for it.
- Product brief and docs for own claims.
- The rules that apply: advertising standards in your market. If unknown, use the principle of being truthful, substantiated and not misleading.

## Steps
1. Extract every claim that states a fact or a judgment about the product or a competitor, including the title, headings and implied claims (for example "why teams are switching"). Number them with the sentence.
2. Classify each: verifiable fact, number, comparative (faster, cheaper, safer), superlative, opinion, or implied claim.
3. Open the primary source for each competitor claim (docs, pricing, repo, release page) and record URL and date. Mark confirmed, outdated, contradicted, not found. If the claim does not name an edition, check every edition and say which one makes it true. If a source does not load or shows no price, the status is "not found", never a guess.
4. For own claims ask for the evidence in the repo or docs. A number needs a method: what was run, on what, and how to reproduce. If no repo, docs or benchmark is available, mark "evidence missing" and list what to ask the owner for; the product brief alone is not evidence. Check own claims against the brief too: flag any claim the brief contradicts or says is unreleased.
5. Check fairness: same edition compared, same date, context not removed, weaknesses of the product shown, naming accurate.
6. Rewrite risky claims into supportable versions: add a scope, a date, a source link, or turn into labelled opinion. Remove those that cannot be supported.
7. Return a verdict per claim (keep, fix, remove) and an overall publish decision, with the list of must-fix items.

## Output
Write `comparisons/fair-claims-check-<date>.md` with a claim table (number, text, type, source URL, verdict, rewrite), a short fairness findings list (edition, date, missing context, missing product weaknesses, disclosure), the overall decision with the must-fix list, and a Not verified list. State that it is not legal advice.

## Done when
- [ ] Every factual or comparative claim in the draft appears in the table.
- [ ] Each verdict cites an opened source or says the evidence is missing.
- [ ] Rewrites are given for every fix.
- [ ] Own performance claims are either supported by a reproducible method or removed.
- [ ] The overall decision is publish, publish after fixes, or do not publish.

## Do not
- Do not accept a claim because it is in the product brief; require evidence.
- Do not give legal conclusions.
- Do not soften a false claim into a vague one; remove it.
- Do not check against outdated copies of competitor pages.
