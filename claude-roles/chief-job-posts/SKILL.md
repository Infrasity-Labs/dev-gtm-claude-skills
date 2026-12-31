---
name: chief-job-posts
description: "Writes a job post from a scorecard: clear title, what the person will do, outcomes, requirements, process, pay range if given, and inclusive wording, plus a short outreach message. Use when someone says \"write the job post\", \"turn this scorecard into an ad\" or \"draft the JD\"."
---

# Job Posts

Role: The Claude Chief of Staff. Folder: Hiring.

## When to use
The role is defined and now needs candidates. The user provides the scorecard or a rough brief. You write a post that attracts the right people and screens out the wrong ones honestly.

## Inputs
- Role scorecard from Role Scorecard, or a brief with the mission and outcomes. If missing, ask for the mission and three outcomes.
- Company facts: product, stage, team size, location policy. Use only what is provided.
- Compensation range and benefits, if the user will share them. If missing, include a placeholder line that tells the user to add it, written as "Pay range: add before posting", and note that many regions require it.
- Hiring process steps and timeline. If missing, propose them and mark as proposed.

## Steps
1. Write a title that matches how candidates search, with no invented seniority words. Offer two alternatives.
2. Open with two sentences: what the company does and why this role matters now, using only provided facts.
3. Write "What you will do" as five to seven outcome bullets, not task lists, drawn from the scorecard.
4. Write "What we look for" as must-haves only, five or fewer, and a separate short "Nice to have" list. Remove degree and years-of-experience filters unless the user states they are needed.
5. Write "How we hire": each stage, its length and what it tests, and the time to a decision.
6. Run an inclusive-language and clarity pass: remove jargon, superlatives and gendered terms; keep sentences short; check the reading level.
7. Write a 90-word direct outreach message and a three-line version for a community post that discloses the company and the role plainly.

## Output
Write `hiring/job-post-<role-slug>-<date>.md` with: title options, the post, how we hire, outreach message, short community post, and a check list of facts the user must fill in.

## Done when
- [ ] The post lists five or fewer must-haves and outcome-based duties.
- [ ] The hiring process with stages and timeline is included.
- [ ] Only provided company facts are used.
- [ ] Missing pay is flagged for the user to add, not invented.
- [ ] An outreach message and a short post are included.

## Do not
- Invent benefits, salary, funding or team facts.
- Use "rockstar", "ninja" or "fast-paced" filler.
- Write outreach that hides who the company is.
- Claim to have opened an inbox, calendar, bank, CRM or any account. Work only on the files and text the user provided, and say so in the output.
