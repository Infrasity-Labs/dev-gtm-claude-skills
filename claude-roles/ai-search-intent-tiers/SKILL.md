---
name: ai-search-intent-tiers
description: "Classifies a prompt list into awareness, evaluation and decision tiers and picks which to track weekly versus monthly. Use when asked to \"tier our prompts\", \"which prompts matter most\" or \"sort prompts by buying intent\"."
---

# Intent Tiers

Role: The Claude AI Search Lead. Folder: Prompt Research.

## When to use
Someone already has a long prompt list (from Prompt Finder, Buyer Questions or their own spreadsheet) and cannot track everything. They need a defensible way to decide which prompts get weekly attention and what outcome each tier should aim for.

## Inputs
- A prompt list as a file or pasted text. If missing, say so and ask for it, or run the Prompt Finder method first for a small set.
- Product brief to know whether the product is a category leader or a challenger.
- Optional: current tracking results, to see which tiers are already won.

## Steps
1. Read the list and count rows. If under 20, warn that tiers will be thin.
2. Define the tiers in the output, in plain words: Tier 1 Awareness (problem and concept questions, no tool named), Tier 2 Evaluation (best tool, alternatives, comparisons, "X vs Y"), Tier 3 Decision (pricing, fit for my stack, does X support Y, migration from Z, reviews).
3. Classify each prompt with these tests, in this order, first match wins: (a) asks about price, licence, plan limits, compatibility, whether a named product supports or does something, switching from or to a named product, or a named product's weakness -> Tier 3; (b) names a product, or asks for a choice among tools (best, alternatives, "X vs Y", "is there a tool that") -> Tier 2; (c) otherwise Tier 1. A plain how-to that merely names a tool is Tier 2. Write one short reason per row.
4. Sanity check: pick 10 rows with a fixed random seed (write the seed) and read each against the tests. If more than 2 disagree with common sense, fix the rule order or wording and reclassify every row; say what changed.
5. Assign a desired result per tier: Tier 1 aims for brand-neutral citation of your educational page; Tier 2 for a mention in the list; Tier 3 for a mention with correct facts and a citation to your own page.
6. Choose a tracking cadence: Tier 3 and Tier 2 prompts weekly, Tier 1 monthly. Cap the weekly set at 20 to 30 prompts and state the cut line.
7. Flag tier mismatches in strategy, for example no Tier 3 pages exist for pricing questions.

## Output
Write `prompt-research/intent-tiers-<date>.md` with: tier definitions, a table `Prompt`, `Tier`, `Reason`, `Cadence`, `Target outcome`, a count per tier, the weekly set marked, and a "Strategy flags" section.

## Done when
- [ ] Every input prompt appears exactly once with a tier and a reason.
- [ ] Tier definitions and the classification rule order are stated in the file.
- [ ] The weekly set is 20 to 30 prompts (or all prompts if fewer) and the cut line is explained.
- [ ] At least two strategy flags are listed, or the file says none were found and why.

## Do not
- Tier by gut feel without writing the reason.
- Drop Tier 1 entirely; it is cheaper to win and feeds the others.
- Claim a tier's volume or revenue impact without data.
