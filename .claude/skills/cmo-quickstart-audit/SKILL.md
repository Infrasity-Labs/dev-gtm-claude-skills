---
name: cmo-quickstart-audit
description: "Walks through a product quickstart as a new user, times each step, records friction and failures, and returns a prioritised fix list aimed at reaching a first success in under 10 minutes. Use when someone says 'our onboarding is too slow', 'audit the quickstart' or 'why do users not reach hello world'."
---

# Quickstart Audit

Role: The Claude Devtool CMO. Folder: Docs & Onboarding.

## When to use
New users report a long time to first success, or activation is low versus signups. The user has a quickstart page or doc and, ideally, access to run it. The skill produces evidence, not opinions.

## Inputs
- Quickstart text or URL. If missing, find it in the product docs and record the URL.
- Time to first success and activation numbers if known. If missing, note unknown.
- Whether you can execute the steps. If not, perform a desk walkthrough and label every timing 'estimate'.

## Steps
1. Define the first success event in one line (for example 'first migration applied to a database'). If the doc has none, choose one and say so.
2. Walk the quickstart step by step as a person with only the page. For each step record: action, prerequisite it assumes, time (measured or 'estimate'), what could fail and the visible error or confusion.
3. Count the moves before first success: commands, files to write, accounts to create, decisions the user must make with no default, and external things they must prepare. Mark each as essential or removable.
4. Check the page against 8 friction tests: install in one command, working default config, sample data included, copy-paste commands, expected output shown, error help next to risky steps, link to next step, version stated.
5. Open the quickstarts of 2 comparable tools and record their steps to first success with URLs, to calibrate. If a page states a duration, label it as the vendor's claim unless you timed it. Do not copy their content.
6. Rank fixes by minutes saved (label as estimate unless measured) and effort: remove, default, automate, explain. Rank removals above explanations. Propose the target flow as a numbered list of 5 to 7 steps with estimated time.
7. Write 3 measurable follow-ups, for example time to first success measured by 5 new users, drop-off by step if telemetry exists, and support questions per week.

## Output
Write `docs-and-onboarding/quickstart-audit-<date>.md` with sections: First success definition, Step-by-step walkthrough table (step, time, risk), Friction test scorecard, Peer quickstarts (URLs), Prioritised fixes, Target flow, Measurement plan.

## Done when
- [ ] The first success event is defined.
- [ ] Each step has an action, a time labelled measured or estimate, and a failure risk.
- [ ] The friction scorecard covers the 8 tests with pass or fail and evidence.
- [ ] Fixes are ranked with minutes saved and effort.
- [ ] A target flow of 5 to 7 steps is proposed.

## Do not
- Do not invent timings; label estimates.
- Do not rewrite the whole documentation site.
- Do not blame the user for friction.
- Do not recommend adding more explanation when removing a step would be better.
