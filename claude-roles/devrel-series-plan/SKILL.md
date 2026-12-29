---
name: devrel-series-plan
description: "Plans a connected content series (6 to 10 pieces) with sequencing, formats, owners, effort and success measures. Use when asked for a \"content calendar\", \"series plan\" or \"what should we publish for the 1.0 launch\"."
---

# Series Plan

Role: The Claude Head of DevRel. Folder: Content.

## When to use
The team has pains, personas and some content, and needs a sequenced plan rather than one-off posts. Typical trigger: a release, a quarter plan or a hire arriving. Works for a 3-person team with limited hours.

## Inputs
- Pain map or list of questions developers ask. If missing, use the top 5 questions in the inputs available.
- Product brief and launch dates.
- Capacity: hours per week and who can write or code. If missing, assume 8 hours per week for one person.
- Existing content list. If missing, ask for the blog and docs URLs and inventory them.

## Steps
1. Inventory existing content (URL, topic, date, status) from the sources provided; mark what is stale or unmaintained.
2. Define the series theme in one sentence tied to a developer outcome and a business goal (for example reduce time to first success, support the 1.0 launch).
3. Brainstorm 12 to 15 topic candidates from pains and community questions. Score each 1 to 3 on demand evidence, product fit and effort. Keep the 6 to 10 best, with demand evidence cited.
4. Assign a format (tutorial, use-case post, walkthrough, video, talk, comparison) and funnel stage to each piece. Sequence so earlier pieces unlock later ones and a launch piece lands the week before the release.
5. Estimate hours per piece against capacity and flag what does not fit. Cut or move items rather than overcommitting.
6. For each piece add: working title, reader, promise, key keyword or question, distribution channels, internal links and one success measure (for example signups with a utm tag, docs visits).
7. Add a weekly calendar table with owner, due date, and review step (engineer run-through), plus a refresh rule for older posts.

## Output
One file `content/series-plan-<date>.md` with: Theme and goals, Content inventory, Scored candidates, Final series table, Weekly calendar, Capacity check, Measurement plan.

## Done when
- [ ] The series has 6 to 10 pieces with format, reader and funnel stage.
- [ ] Each topic cites its demand evidence from the inputs.
- [ ] The calendar fits the stated capacity or lists what was cut.
- [ ] Every piece has a distribution channel and a success measure.
- [ ] An inventory of existing content is included.

## Do not
- Do not plan more than the team can ship.
- Do not choose topics because they sound good without demand evidence.
- Do not set numeric targets that have no baseline; use the baseline from the inputs or mark it unknown.
- Do not forget refresh of existing posts.
