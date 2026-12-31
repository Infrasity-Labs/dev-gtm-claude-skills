---
name: ai-search-exec-summary
description: "Writes a one-page executive summary of AI search performance for a founder or VP: headline, three numbers, risks and decisions needed. Use when asked for an \"exec summary\", \"board update on AI search\" or \"explain AI visibility to my CEO\"."
---

# Exec Summary

Role: The Claude AI Search Lead. Folder: Reporting.

## When to use
A leader wants to know in two minutes whether the AI search work is helping and what decision is needed. It reads existing reports (30-Day Readout, Mention vs Cite, Prompt Scorecard) and translates them, without adding new data.

## Inputs
- At least one report or tracking history. If none, ask for one; do not write a summary from nothing.
- Business context: current goal (launch, pipeline, signups) from the brief, such as the <product> 1.0 launch in six weeks.
- The decisions pending (budget, headcount, content priorities). If unknown, suggest options and mark them as proposals.

## Steps
1. Read the source reports and note the date range, prompt count and engines. Keep those for the footer.
2. Pick three numbers: mention rate, owned citation rate (observable engines only) and number of Tier 2 or 3 prompts lost. Show raw counts beside each, with the previous period. Copy each number from a source report and name the report; compute nothing new. If a report lacks a number or a prior period, write "not available" rather than deriving it.
3. Write the headline in one sentence, in plain words, that says whether visibility is up, flat or down and whether the brand is named or also linked.
4. Write "Why it matters" in two sentences tied to the business goal, avoiding any claimed revenue effect unless supplied data links them.
5. List two risks (for example wrong facts in answers, a rival gaining citations, crawl blocks) with evidence and the severity.
6. List up to three decisions needed, each with the recommended option, cost level and what will be measured.
7. Add a "What we cannot say" line: sample size, engine coverage, variance.
8. Check length: fits one page, under 350 words in the body, no jargon without explanation.

## Output
Write `reporting/exec-summary-<date>.md` with: Headline, Three numbers table, Why it matters, Risks, Decisions needed, What we cannot say, and a footer with period, prompts and engines.

## Done when
- [ ] The body is under 350 words and has a one-sentence headline.
- [ ] Numbers include raw counts and trace to a supplied report.
- [ ] Mentions and citations are both reported separately.
- [ ] Up to three decisions each have a recommendation.
- [ ] A "what we cannot say" line is present.

## Do not
- Add numbers that are not in the source reports.
- Claim pipeline or revenue impact without data.
- Hide a worsening metric.
