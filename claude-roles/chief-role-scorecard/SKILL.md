---
name: chief-role-scorecard
description: "Builds a hiring scorecard for a role: mission, outcomes at 12 months, competencies with a 1 to 4 scale, must-haves, red flags and interview coverage. Use when someone says \"define the role before we hire\", \"make a scorecard for the staff engineer\" or \"what are we really hiring for\"."
---

# Role Scorecard

Role: The Claude Chief of Staff. Folder: Hiring.

## When to use
The founder wants to open a role but the need is fuzzy. They provide the business goals and the team gap. You write the scorecard that every interviewer will use and that the job post will draw from.

## Inputs
- Business context: goals, what is not getting done, stage, team size. If missing, ask what breaks without this hire.
- Role title, level, location rules and budget band. If missing, ask once; do not invent a salary.
- Examples of people who have succeeded here or a peer role. Optional.
- Interview stages the company can run. If missing, propose four.

## Steps
1. Write the mission of the role in one sentence tied to a company goal, and the problem it solves in the next 12 months.
2. Define three to five outcomes at 12 months, each measurable, and the 90-day milestone for each.
3. List five to seven competencies. For each give a definition, what a 1, 2, 3 and 4 looks like in observable behaviour, and the signal to look for.
4. Separate must-haves (a candidate who lacks one is out) from nice-to-haves. Keep must-haves to five or fewer.
5. List red flags as behaviours observable in interviews, not traits.
6. Map competencies to interview stages so each one is covered by at least two interviewers and no interviewer covers all of them.
7. Add a decision rule: minimum average, no score below 2 on a must-have, and who decides on a split.

## Output
Write `hiring/role-scorecard-<role-slug>-<date>.md` with: mission, outcomes with 90-day milestones, competency table with the 1 to 4 scale, must-haves, nice-to-haves, red flags, interview map, decision rule, assumptions.

## Done when
- [ ] Outcomes are measurable and have a 90-day milestone.
- [ ] Each competency has behavioural anchors for levels 1 to 4.
- [ ] Must-haves are five or fewer.
- [ ] Every competency is covered by two or more interviewers in the interview map.
- [ ] The decision rule is explicit.

## Do not
- List generic traits such as "team player" without behavioural anchors.
- Invent a salary or equity figure.
- Write requirements that screen on pedigree rather than evidence of outcomes.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
