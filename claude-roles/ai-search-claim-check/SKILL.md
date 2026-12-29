---
name: ai-search-claim-check
description: "Fact-checks claims AI answers make about the brand and its rivals against primary sources, and lists the pages to fix. Use when asked to \"check what AI says about us\", \"are these AI claims true\" or \"AI got our pricing wrong\"."
---

# Claim Check

Role: The Claude AI Search Lead. Folder: Competitor Watch.

## When to use
Answers sometimes state wrong pricing, wrong database support, an old licence, or invented features. Wrong claims lose deals silently. The user has captured answers and wants each claim checked and traced to the page it probably came from.

## Inputs
- Captured answer sentences (Mention Tracker output or pasted answers with ids from `answers-log.md`). A log that only names brands has no claims to check: ask the user for at least 5 answers with sentences.
- Primary sources: the brand's brief and docs, and the rivals' official pages (found and opened during the run).
- Optional: answer citations to trace the origin. Prompt tier labels: if missing, state the assumption that comparison and "best tool" prompts are Tier 3 (decision stage) and how-to or definition prompts are lower.

## Steps
1. Extract every factual claim about the brand and rivals: price, licence, supported platforms, features, limits, maturity, launch dates. Number them and keep the sentence, engine and prompt. Do not extract opinions as facts, but keep them with the verdict Opinion.
2. For brand claims, check against the brief or the brand's docs and record the source. If the brand's site cannot be opened (offline), say "checked against the brief only".
3. For rival claims, open the rival's official docs, pricing page, licence file or release notes and record each URL. Mark each claim Correct, Incorrect, Outdated, Unverifiable or Opinion. Outdated means it was true once and the opened page shows a change.
4. For each Incorrect or Outdated claim, trace the likely source: the pages the engine cited, and a web search for the false phrase. Open them. Mark the origin "confirmed" only if an opened page says it, else "unknown". Cited URLs that cannot be opened count as unknown.
5. Rank errors by harm: wrong price, licence or compatibility on a Tier 3 prompt ranks highest. Include errors in a rival's favour or against it.
6. Plan the fix per error with an owner role and a page: update the brand's own page to state the fact plainly, request a correction from a third party with a public source, or add a FAQ answer. Rival errors that favour the brand are noted, not exploited. Draft the correction text (50 to 90 words) for the top three errors about the brand or its category.
7. Record a retest date (about 3 weeks out) and the exact prompt and engine to confirm whether the answer changed.

## Output
Write `competitor-watch/claim-check-<date>.md` with a table `#`, `Claim`, `Engine`, `About`, `Verdict`, `Source URL`, `Likely origin`, `Harm`, `Fix`, then the correction drafts and the retest plan.

## Done when
- [ ] Every claim has a verdict from the five defined values.
- [ ] Verdicts other than Opinion and Unverifiable cite an opened URL.
- [ ] Incorrect claims have a fix with an owner and page.
- [ ] Three correction drafts are included.
- [ ] A retest prompt and date are set.

## Do not
- Judge a rival's claim from memory.
- Claim that a page caused an answer without evidence.
- Ask third parties to remove accurate criticism.
