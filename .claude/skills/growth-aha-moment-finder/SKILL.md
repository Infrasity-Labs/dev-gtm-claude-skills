---
name: growth-aha-moment-finder
description: "Produces an aha moment analysis that finds which early user action best predicts retention or conversion, and proposes the activation definition. Use when asked to \"find our aha moment\", \"define activation\" or \"which action predicts paying\"."
---

# Aha Moment Finder

Role: The Claude Head of Growth. Folder: Activation.

## When to use
A team has a vague activation definition and event data on early behaviour. They want evidence for what to push new users towards, and an honest statement of how strong that evidence is.

## Inputs
- A user-level or account-level dataset with early actions and an outcome (retained at week 4, converted to paid). Usually an analytics or warehouse export. Missing: ask for the closest export; if none, produce a hypothesis list and the query to run.
- The current activation definition. Missing: state the assumption.
- Product brief for the candidate actions.

## Steps
1. List candidate actions from the data and the product: install, first plan, first shadow run, first applied migration, second run, invite a teammate, connect a second database, visit pricing.
2. For each candidate compute: share of users who did it within a window (24 hours, 7 days), the outcome rate among those who did versus did not, and the count behind each number. Show a small table. If the data has no per-action timestamps, windows cannot be computed: use the export period, say so, and list timestamps as an instrumentation need.
3. Check confounding: users who do many things do everything. Compare the action while holding another action constant where counts allow, or note it cannot be done at this sample size.
4. State the sample size per cell. If a cell has fewer than about 30 users, label the finding "directional only" and do not choose on it.
5. Pick the activation definition as an action plus a window plus a threshold, for example "2 shadow runs in 7 days". If every cell is directional, base it on the product value moment and label it a hypothesis. Check it is reached by a meaningful share of signups (at least 10 percent, or say why not) and early enough to intervene.
6. Write 3 interventions that push users to that action (checklist, default, email, sample data) and which existing skill output covers them.
7. List what to instrument next if the data is thin, and a re-test date.
8. Summarise the proposed definition, its evidence strength (strong, directional, hypothesis) and the caveats in chat.

## Output
Write `activation/aha-moment-finder-<date>.md` with: Data used and caveats; Candidate action table (reach, outcome with, outcome without, n); Confounding check; Proposed activation definition; Evidence strength; Interventions; Instrumentation and re-test plan.

## Done when
- [ ] Each candidate action shows counts for both groups, not only a percentage.
- [ ] Small samples are labelled directional only.
- [ ] The activation definition has an action, a window and a threshold.
- [ ] Confounding is addressed or its limits are stated.
- [ ] Evidence strength is stated honestly.

## Do not
- Do not claim causation from correlation.
- Do not invent data when none is given; give the query instead.
- Do not choose an action reached by under 10 percent of users as the activation step without saying why.
- Do not hide small sample sizes.
