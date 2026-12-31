---
name: gtm-job-post
description: "Writes a candid job post for a first GTM hire at a developer tool startup, with the mission, what the person will do, requirements, compensation, process and where to post it. Use when a founder says \"write the job post\", \"we are hiring our first salesperson\" or \"post this role\"."
---

# Job Post

Role: The Claude GTM Co-founder. Folder: First Hires.

## When to use
The scorecard exists, and the founder wants applicants who are a real fit. A good post at a startup tells the truth about the stage, the role and the pay, and gives candidates a task that shows their ability.

## Inputs
- The role scorecard (for example gtm-role-scorecard output). If missing, ask for the role, the mission and 3 outcomes.
- Company facts: stage, funding, team, product, customers. If missing, use the brief and avoid claims beyond it.
- Compensation range, location and remote policy, visa stance. If missing, ask; do not publish a post without a pay range.

## Steps
1. Open 5 job posts for comparable roles at devtool startups and record URLs. Note what is vague, what is compelling and what candidates would ask. Do not copy wording.
2. Write the title in plain words (for example "Founding Account Executive, Developer Infrastructure"), not an inflated title.
3. Write the opening paragraph: what the company does in one sentence, the stage in honest numbers from the input (team size, customers), and the problem this hire solves.
4. Write what you will do in the first 12 months as 4 to 5 outcomes, then a day in the week in 5 bullets, including the unglamorous work.
5. Write who you are: must-have skills (6 or fewer), nice-to-haves, and an explicit sentence encouraging people with non-standard backgrounds to apply, without lowering the bar.
6. Write compensation: base range, variable, equity range and the benefits; location and timezone overlap; state if the numbers are to be confirmed before publishing.
7. Write the hiring process: steps and timeline (for example intro call, a work sample of 2 hours with pay or time limits stated, a founder conversation, references, offer within 5 working days of the last step). Describe the work sample in the post.
8. Write where to post and how: the company careers page, relevant job boards and communities that allow job posts (open the rules pages, cite URLs), a short announcement post and a message to ask the network for referrals.
9. Check the text for bias and jargon: remove "rockstar", "ninja", "fast-paced"; keep the post itself (opening to apply instructions, including the short work sample description) under 600 words; the comparison notes, distribution list and referral message do not count.

## Output
Write `first-hires/job-post-<date>.md` with the job post (title to apply instructions), the work sample description, the distribution list with rules URLs and the referral message.

## Done when
- [ ] The post has a plain title, honest stage facts and 4 to 5 outcomes.
- [ ] Compensation range and location policy are included or flagged as required before publishing.
- [ ] The hiring process steps, work sample and timeline are described.
- [ ] Distribution channels are cited with rules URLs and a referral message exists.
- [ ] The post is under 600 words and has no exaggerating phrases.

## Do not
- Hide the pay or inflate the stage.
- Invent funding, customers or perks.
- Ask for unpaid long projects.
- Use exclusionary or hype language.
