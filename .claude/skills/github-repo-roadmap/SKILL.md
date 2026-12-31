---
name: github-repo-roadmap
description: "Builds a 90-day roadmap of repo work (READMEs, examples, releases, contributor setup) ranked by adoption impact. Use when someone says \"plan our GitHub work\", \"repo roadmap for next quarter\" or \"what should we ship in our repos\"."
---

# Repo Roadmap

Role: The Claude GitHub Marketer. Folder: Repo Strategy.

## When to use
The audit and use-case map exist or can be quickly derived, and the team needs a sequenced, capacity-aware plan. A repo roadmap is a marketing plan: each item states the adoption metric it should move.

## Inputs
- Repo audit and use-case map if available; otherwise run the shortened versions (open each repo, list gaps). Say which you did.
- Capacity: people and hours per week, per person. Ask once; if unknown assume 6 hours per week from one person.
- Date anchors: the next release or launch. Convert it to a week number.

## Steps
1. List candidate work items from the audit and use-case map: README rewrite, quickstart fix, example repos, snippet tests, topics, release notes, good first issues, awesome-list submissions.
2. For each item estimate effort in hours (S under 4, M 4 to 16, L over 16) and name the adoption metric it moves (clone to first run, stars per week, referral visits, activated users, or another metric you define). Mark estimates as estimates. Give each item an impact score 1 to 5 and show impact divided by hours.
3. Rank by impact divided by effort, then pull forward anything that must land before the anchor date (README, quickstart, upgrade guide, release notes, docs for the headline feature). Mark these items "anchor".
4. Fill three 30-day blocks (count each as 4 weeks, so weeks 1-4, 5-8, 9-12) within capacity. Hours available per block = sum of each person's weekly hours x 4. Usable hours = available x 0.8 (20 percent slack). Show used against usable per block and per person. Check the weeks before the anchor on their own too, when the anchor falls inside a block.
5. Add one measurable target per block with a baseline taken from provided numbers; if no baseline exists, make the first task "measure the baseline".
6. Name an owner role for each item (maintainer, DevRel, contributor) and its dependency.
7. List what is explicitly not on the roadmap and why.

## Output
Write `repo-strategy/repo-roadmap-<date>.md`: Assumptions, Ranked item table (item, effort, metric, owner, dependency), Three 30-day blocks with hour totals, Targets and baselines, Not doing, Risks.

## Done when
- [ ] Every item has effort, a named metric, an owner and a dependency.
- [ ] Hours per block do not exceed capacity minus the 20 percent slack, and the arithmetic is shown.
- [ ] Items required for the anchor date are scheduled before it.
- [ ] Targets have baselines or a first task to measure them.

## Do not
- Do not promise outcomes (for example "+500 stars"); set targets as hypotheses.
- Do not schedule more than one large item per person per block.
- Do not add items with no metric.
