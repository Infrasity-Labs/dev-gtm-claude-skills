---
name: growth-goal-tree
description: "Produces a goal tree that decomposes one top-line growth goal into driver metrics, owners, targets and the experiments that move each branch. Use when asked for a \"goal tree\", \"OKRs for growth\" or \"break this goal into drivers\"."
---

# Goal Tree

Role: The Claude Head of Growth. Folder: Growth Model.

## When to use
A head of growth or founder has one top-line target (for example paying teams or MRR) and needs every branch of the plan to roll up to it, with an owner and a lever on each leaf.

## Inputs
- The top-line goal with number and date. Missing: ask one question.
- Baseline metrics for the drivers (billing export). Missing: mark baseline "not measured" per leaf.
- The north star definition, if one exists (`growth-model/north-star-metric-*.md`).
- Team and owners available (even if one person owns three branches).

## Steps
1. Write the top-line goal as a formula, for example MRR = paying teams x seats x price. Confirm each term with the product brief pricing.
2. Split each term into the next level drivers until a leaf is something one person can change in a quarter. Typical branches: new teams (visits x signup rate x activation x team conversion), expansion (seats per team), retention (churn), price (plan mix).
3. For every leaf write: metric definition, baseline, target for the period, source of the number, owner. Targets must multiply back up to the goal; show the multiplication check at the top.
4. Attach 1 to 3 levers per leaf (an existing experiment idea, a launch, a page, an email flow, a budget). Mark which already exist as items in a backlog.
5. Mark sensitivity: change each leaf by 10 percent and compute the effect on the top-line. Rank leaves by impact so the team funds the top 3 branches first. Leaves that multiply in one chain give the same effect, so break ties by how far the plan asks each leaf to move versus its baseline, and say so. Keep leaves outside the chain (for example MRR per team) in their own line.
6. Identify conflicts (for example a signup rate target that lowers activation) and the guard metric for each.
7. Draw the tree as an indented text tree and a table of leaves; add a cadence (weekly review of leaf metrics, monthly of branches).
8. Summarise in chat: the three highest-leverage leaves, and what data is missing.

## Output
Write `growth-model/goal-tree-<date>.md` with: Goal formula; Indented tree; Leaf table (metric, baseline, target, source, owner, levers); Multiplication check; Sensitivity ranking; Guard metrics; Review cadence; Data gaps.

## Done when
- [ ] The tree is a formula whose leaf targets multiply to the top-line goal and the check is shown.
- [ ] Every leaf has an owner, a source and at least one lever.
- [ ] A sensitivity ranking orders leaves by effect on the top-line.
- [ ] Conflicting targets have a guard metric.
- [ ] Missing baselines are marked not measured.

## Do not
- Do not set leaf targets that do not reconcile to the goal.
- Do not add leaves that nobody can change within the period.
- Do not use vanity metrics as leaves.
- Do not invent baselines.
