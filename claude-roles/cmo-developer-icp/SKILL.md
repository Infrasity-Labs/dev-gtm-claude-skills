---
name: cmo-developer-icp
description: "Produces a one-page developer ideal customer profile with buyer, user and champion roles, triggers, and evidence. Use when someone says 'who are we actually selling to', 'define our ICP' or 'who should we target first'."
---

# Developer ICP

Role: The Claude Devtool CMO. Folder: Positioning.

## When to use
A founder or marketer is about to spend on content, launches or outreach and cannot say in one paragraph which developers and which buyers matter most. They have a product brief and some usage or signup data. The ICP decides every later channel choice.

## Inputs
- Product brief. If missing, ask for a 5 line description of what the product does and who uses it today.
- Customer evidence: design partner names or roles, paying teams, support threads, sales call notes. If none exists, state that the ICP is a hypothesis and mark every claim 'unvalidated'.
- Signup or usage data by company size or role if available. If missing, skip the data cut and say so.
- Optional: 3 to 5 public job posts or community threads from the target segment, found with web search.

## Steps
1. Read the brief and list the product's job in one sentence: 'Developers use X to avoid Y'. Write down the pain it removes and the manual alternative people use today.
2. Separate three roles: the daily user (writes code with it), the champion (brings it into the team) and the economic buyer (signs the budget). Name a real job title for each, taken from the brief or from job posts you opened.
3. List 4 to 6 trigger events that make a team look for this tool now (for example an outage, a compliance audit, a team passing 20 engineers, a platform migration). Mark each as 'from customer evidence' or 'hypothesis'.
4. Search the web for where this segment talks: 3 communities, 3 newsletters or podcasts, 3 search phrases. Open each page and record its URL and one line on why it fits. If a page is blocked (login wall, bot check) or inactive, do not list it as a gathering place; put it under 'Tried but not opened' and replace it. Check that podcasts and newsletters are still active.
5. Define firmographic filters (company size, stack, cloud, regulated or not) and negative filters (who is a bad fit and why, such as teams that want a GUI only).
6. Score 3 candidate segments from 1 to 5 on pain intensity, reachability, ability to pay and speed to first value. Show the numbers and the reason for each. Pick one primary and one secondary segment.
7. Write the one-paragraph ICP statement, then 5 validation questions to ask in the next 5 customer calls to confirm or kill it.
8. Save the file and list which claims are evidence-backed and which are assumptions.

## Output
Write `positioning/developer-icp-<date>.md` with sections: ICP statement (one paragraph), Roles table (user, champion, buyer, title, what each cares about), Triggers (with evidence tag), Segment scorecard (table with scores and reasons), Where they gather (URLs), Disqualifiers, Validation questions, Assumptions to test.

## Done when
- [ ] The ICP names a user, a champion and a buyer with job titles, and each is tied to a different concern.
- [ ] Every trigger event is tagged as evidence or hypothesis.
- [ ] The segment scorecard shows numeric scores with a reason per score and a clear primary segment.
- [ ] Every community or newsletter listed has an opened URL.
- [ ] At least 4 disqualifiers and 5 validation questions are present.

## Do not
- Do not invent customers, quotes or market sizes. Use the supplied numbers only when labelled as supplied data.
- Do not describe the ICP as 'all developers' or 'any engineering team'.
- Do not list communities you did not open.
- Do not merge user and buyer into one persona.
